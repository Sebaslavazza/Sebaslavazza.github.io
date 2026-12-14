"""Rentia: código reconstruido a partir de las versiones publicadas.

- base/<target>.bundle.js  : bundle original (minificado) de cada versión: demo, app (real), prop (propuesta)
- base/<target>.shell.html : el HTML sin el bundle (marcador __BUNDLE__)
- overrides/<id>.<nombre>.js            : módulo editado, igual para las tres versiones
- overrides/<id>.<nombre>.<target>.js   : módulo editado solo para esa versión (para los que difieren entre versiones)

Uso:
  python3 tools.py index              -> modules.json (id -> pista de nombre) y diff.json (ids que difieren entre versiones)
  python3 tools.py open <id> [name]   -> copia el módulo (formateado) a overrides/ para editarlo
  python3 tools.py build [out_dir]    -> genera index.html, 404.html, app/index.html, propuesta/index.html
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
TARGETS = ['demo', 'app', 'prop']
META = '<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">'
REDIRECT = '<script>var _p=location.pathname;if(_p.indexOf("/app/")===0&&_p!=="/app/")location.replace("/app/");if(_p.indexOf("/propuesta/")===0&&_p!=="/propuesta/")location.replace("/propuesta/")</script>'


DEPS = r'(?:\[[\d,]*\]|\{[^{}]*(?:\{[^{}]*\})?[^{}]*\})'


def read(p):
    return open(os.path.join(HERE, p), encoding='utf-8').read()


def split(src):
    """-> (prefijo, [(id, texto)], sufijo). El texto de cada módulo empieza en __d( y acaba tras ');\\n'."""
    starts = [m.start() for m in re.finditer(r'__d\(function', src)]
    mods = []
    for k, st in enumerate(starts):
        en = starts[k + 1] if k + 1 < len(starts) else len(src)
        body = src[st:en]
        m = re.search(r'\},(\d+),' + DEPS + r'\);?\s*$', body)
        if not m:  # último trozo: el módulo acaba antes del código de arranque
            m2 = list(re.finditer(r'\},(\d+),' + DEPS + r'\);', body))[-1]
            cut = m2.end()
            mods.append((int(m2.group(1)), body[:cut] + '\n'))
            return src[:starts[0]], mods, body[cut:].lstrip('\n')
        mods.append((int(m.group(1)), body))
    return src[:starts[0]], mods, ''


def index():
    base = {t: dict(split(read(f'base/{t}.bundle.js'))[1]) for t in TARGETS}
    diff = sorted(k for k in base['demo'] if any(base[t].get(k) != base['demo'][k] for t in TARGETS))
    demo = read('base/demo.bundle.js')
    routes = {}
    m = re.search(r'Object\.defineProperties\(\{\},\{("\./\(auth\).*?)\}\);function s', demo)
    names = re.findall(r'"\./([^"]+)":\{enumerable:!0,get:\(\)=>r\(d\[(\d+)\]\)\}', m.group(1))
    deps9 = [int(x) for x in re.search(r'\},9,\[([\d,]+)\]\);', demo).group(1).split(',')]
    for path, k in names:
        routes[deps9[int(k)]] = 'app/' + path
    out = {}
    for k, body in base['demo'].items():
        exp = re.findall(r'defineProperty\(\w+,"(\w+)",\{enumerable', body)
        hint = routes.get(k) or (','.join(exp[:6]) if exp else '')
        out[k] = {'name': hint, 'size': len(body), 'spanish': bool(re.search(r'\\x[ef][0-9a-f]|tus |centro|Cabina|empleada', body))}
    json.dump(out, open(os.path.join(HERE, 'modules.json'), 'w'), ensure_ascii=False, indent=0)
    json.dump(diff, open(os.path.join(HERE, 'diff.json'), 'w'))
    print(len(out), 'módulos;', len(diff), 'difieren entre versiones')


def overrides():
    res = {}
    for f in os.listdir(os.path.join(HERE, 'overrides')):
        if not f.endswith('.js'):
            continue
        parts = f[:-3].split('.')
        k = int(parts[0])
        tgt = parts[-1] if parts[-1] in TARGETS and len(parts) >= 3 else None
        res.setdefault(k, {})[tgt or '*'] = read('overrides/' + f)
    return res


def open_mod(k, name=None, target=None):
    diff = json.load(open(os.path.join(HERE, 'diff.json')))
    if k in diff and not target:
        sys.exit(f'El módulo {k} difiere entre versiones: ábrelo por versión (open {k} nombre demo|app|prop).')
    t = target or 'demo'
    body = dict(split(read(f'base/{t}.bundle.js'))[1])[k]
    name = name or json.load(open(os.path.join(HERE, 'modules.json')))[str(k)]['name'].replace('/', '_').replace('(', '').replace(')', '').replace('[', '').replace(']', '').replace('.tsx', '')[:40] or 'mod'
    fn = f'overrides/{k}.{name}' + (f'.{target}' if target else '') + '.js'
    p = os.path.join(HERE, fn)
    if os.path.exists(p):
        print('Ya existe', fn); return
    open(p, 'w', encoding='utf-8').write(body)
    subprocess.run([os.path.join(HERE, 'node_modules/.bin/prettier'), '--write', '--print-width', '140', p], check=True, capture_output=True)
    print(fn)


def build(out_dir):
    ov = overrides()
    diff = set(json.load(open(os.path.join(HERE, 'diff.json'))))
    for k, v in ov.items():
        if k in diff and '*' in v:
            sys.exit(f'El módulo {k} difiere entre versiones y tiene un override común: hazlo por versión.')
    html = {}
    for t in TARGETS:
        pre, mods, suf = split(read(f'base/{t}.bundle.js'))
        parts = [pre]
        for k, body in mods:
            o = ov.get(k, {})
            new = o.get(t) or o.get('*')
            if new is not None:
                new = new.rstrip() + '\n'
                # el código se mete dentro de <script>: no puede contener </script
                new = new.replace('</script', '<\\/script')
            parts.append(new if new is not None else body)
        parts.append(suf)
        js = ''.join(parts)
        # comprobación de sintaxis
        chk = subprocess.run([os.path.join(HERE, 'node_modules/.bin/esbuild'), '--log-level=error', '--loader=js'], input=js.encode(), capture_output=True)
        if chk.returncode:
            sys.exit(f'Error de sintaxis en {t}:\n' + chk.stderr.decode()[:3000])
        shell = read(f'base/{t}.shell.html')
        page = shell.replace('__BUNDLE__', js.replace('\\', '\\\\') if False else js, 1)
        if META not in page:
            page = page.replace('<head>', '<head>' + META, 1)
        html[t] = page
    os.makedirs(os.path.join(out_dir, 'app'), exist_ok=True)
    os.makedirs(os.path.join(out_dir, 'propuesta'), exist_ok=True)
    w = lambda p, s: open(os.path.join(out_dir, p), 'w', encoding='utf-8').write(s)
    w('index.html', html['demo'])
    w('404.html', html['demo'].replace('<head>', '<head>' + REDIRECT, 1))
    w('app/index.html', html['app'])
    w('propuesta/index.html', html['prop'])
    print('BUILT', {t: len(h) for t, h in html.items()})


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'index':
        index()
    elif cmd == 'open':
        open_mod(int(sys.argv[2]), sys.argv[3] if len(sys.argv) > 3 else None, sys.argv[4] if len(sys.argv) > 4 else None)
    elif cmd == 'build':
        build(sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'dist'))
    else:
        print(__doc__)
