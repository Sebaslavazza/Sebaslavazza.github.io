"""Lee el fichero que FactuSOL sube al SFTP (módulos web) y genera pedidos/stock.json.

Solo lectura en el SFTP: lista carpetas y descarga el fichero más reciente.
En el log solo se escriben nombres de ficheros y recuentos, nunca datos de clientes.
"""
import io
import json
import os
import re
import stat
import sys
import zipfile
from datetime import datetime, timezone

import paramiko

HOST = os.environ.get("FTP_HOST", "home610358684.1and1-data.host")
USER = os.environ.get("FTP_USER", "acc326041880")
PASS = os.environ.get("FTP_PASS", "")
PORT = int(os.environ.get("FTP_PORT", "22"))
CARPETAS = ["/basesdedatos", "/"]
SALIDA = "pedidos/stock.json"
COLS_STO = ["ARTSTO", "ALMSTO", "MINSTO", "MAXSTO", "ACTSTO", "DISSTO"]


def listar(sftp, carpeta):
    try:
        items = sftp.listdir_attr(carpeta)
    except IOError as e:
        print(f"  (no se puede leer {carpeta}: {e})")
        return []
    print(f"Contenido de {carpeta}:")
    for a in sorted(items, key=lambda x: x.st_mtime or 0, reverse=True)[:40]:
        tipo = "DIR " if stat.S_ISDIR(a.st_mode or 0) else "FILE"
        fecha = datetime.fromtimestamp(a.st_mtime or 0, timezone.utc).strftime("%Y-%m-%d %H:%M")
        print(f"  {tipo} {fecha}  {a.st_size or 0:>10}  {a.filename}")
    return items


def valores(texto):
    """Parte '(a,'b',3),(...)' en tuplas respetando comillas."""
    filas, fila, campo, dentro, i = [], [], "", None, 0
    nivel = 0
    while i < len(texto):
        c = texto[i]
        if dentro:
            if c == "\\" and i + 1 < len(texto):
                campo += texto[i + 1]; i += 2; continue
            if c == dentro:
                if i + 1 < len(texto) and texto[i + 1] == dentro:
                    campo += c; i += 2; continue
                dentro = None
            else:
                campo += c
        else:
            if c in "'\"":
                dentro = c
            elif c == "(":
                nivel += 1
                if nivel == 1:
                    fila, campo = [], ""
                else:
                    campo += c
            elif c == ")":
                nivel -= 1
                if nivel == 0:
                    fila.append(campo.strip()); filas.append(fila)
                else:
                    campo += c
            elif c == "," and nivel == 1:
                fila.append(campo.strip()); campo = ""
            elif nivel >= 1:
                campo += c
        i += 1
    return filas


def num(v):
    try:
        return float(str(v).replace(",", "."))
    except ValueError:
        return 0.0


def parsear_stock(sql):
    stock = {}
    patron = re.compile(r"(?:INSERT|REPLACE)\s+(?:IGNORE\s+)?INTO\s+`?F_STO`?\s*(\(([^)]*)\))?\s*VALUES\s*(.*?);\s*$",
                        re.I | re.S | re.M)
    n = 0
    for m in patron.finditer(sql):
        cols = [c.strip(" `") .upper() for c in m.group(2).split(",")] if m.group(2) else COLS_STO
        for fila in valores(m.group(3)):
            d = dict(zip(cols, fila))
            art = (d.get("ARTSTO") or "").strip()
            if not art:
                continue
            stock[art] = stock.get(art, 0.0) + num(d.get("ACTSTO", 0))
            n += 1
    # Formato alternativo: UPDATE F_STO SET ACTSTO=x WHERE ARTSTO='y'
    for m in re.finditer(r"UPDATE\s+`?F_STO`?\s+SET\s+(.*?)\s+WHERE\s+(.*?);", sql, re.I | re.S):
        sets = dict((k.strip().upper(), v.strip().strip("'\"")) for k, v in
                    (p.split("=", 1) for p in m.group(1).split(",") if "=" in p))
        w = re.search(r"ARTSTO\s*=\s*'([^']*)'", m.group(2), re.I)
        if w and "ACTSTO" in sets:
            stock[w.group(1)] = num(sets["ACTSTO"]); n += 1
    print(f"Filas de stock leídas: {n} · artículos: {len(stock)}")
    return stock


def main():
    if not PASS:
        print("Falta el secreto FTP_PASS en GitHub."); sys.exit(1)
    t = paramiko.Transport((HOST, PORT))
    t.connect(username=USER, password=PASS)
    sftp = paramiko.SFTPClient.from_transport(t)
    candidatos = []
    for carpeta in CARPETAS:
        for a in listar(sftp, carpeta):
            if stat.S_ISDIR(a.st_mode or 0):
                continue
            if re.search(r"\.(sql|txt|zip)$", a.filename, re.I) and (a.st_size or 0) > 0:
                candidatos.append((a.st_mtime or 0, carpeta.rstrip("/") + "/" + a.filename))
    candidatos.sort(reverse=True)
    stock, origen, fecha = {}, None, None
    for mtime, ruta in candidatos[:5]:
        buf = io.BytesIO(); sftp.getfo(ruta, buf); datos = buf.getvalue()
        if ruta.lower().endswith(".zip"):
            with zipfile.ZipFile(io.BytesIO(datos)) as z:
                datos = b"\n".join(z.read(n) for n in z.namelist())
        texto = datos.decode("utf-8", errors="replace")
        if "F_STO" not in texto.upper():
            print(f"{ruta}: no contiene stock (F_STO)")
            continue
        print(f"Usando {ruta}")
        stock = parsear_stock(texto)
        origen, fecha = ruta, datetime.fromtimestamp(mtime, timezone.utc).isoformat()
        break
    sftp.close(); t.close()
    if not stock:
        print("No se ha encontrado stock de FactuSOL en el SFTP. No se cambia nada.")
        return
    salida = {
        "actualizado": datetime.now(timezone.utc).isoformat(),
        "fichero": os.path.basename(origen),
        "fecha_fichero": fecha,
        "stock": {k: v > 0 for k, v in sorted(stock.items())},
    }
    try:
        with open(SALIDA, encoding="utf-8") as f:
            previo = json.load(f)
        if previo.get("stock") == salida["stock"]:
            print("El stock no ha cambiado. No se reescribe el fichero.")
            return
    except (OSError, ValueError):
        pass
    os.makedirs(os.path.dirname(SALIDA), exist_ok=True)
    with open(SALIDA, "w", encoding="utf-8") as f:
        json.dump(salida, f, ensure_ascii=False, indent=0)
    print(f"Escrito {SALIDA}: {sum(salida['stock'].values())} en stock de {len(stock)}")


if __name__ == "__main__":
    main()
