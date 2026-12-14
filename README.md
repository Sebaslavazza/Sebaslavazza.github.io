# Rentia · código

Reconstruido el 14/12/2026 a partir de las versiones publicadas (el código original se perdió al reiniciarse el espacio de trabajo).

- `base/` — bundles publicados de cada versión (demo, app real, propuesta) y su HTML.
- `overrides/` — módulos editados, formateados y legibles. Un archivo por módulo: `<id>.<nombre>.js` (común) o `<id>.<nombre>.<demo|app|prop>.js` (solo esa versión).
- `modules.json` — id de módulo → pista (ruta de la pantalla o lo que exporta). `diff.json` — módulos que cambian entre versiones.
- `tools.py open <id>` copia un módulo a `overrides/` para editarlo; `tools.py build <carpeta>` genera index.html, 404.html, app/index.html y propuesta/index.html (comprueba la sintaxis).

Pantallas principales: 916 Inicio · 909 Inicio de la empleada · 919 consejos · 884 Agenda · 1029 Informes por departamento.
Base de datos: Supabase `bodmmtmhlcorddztpykv` (migraciones hasta 0029 team_messages).
