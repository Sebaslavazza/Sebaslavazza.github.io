"""Genera pedidos/stock.json a partir de la base de datos de FactuSOL (fichero .accdb de la empresa 01).

Uso: python3 stock_desde_accdb.py /ruta/01_2026.accdb
Solo lee la tabla F_STO (existencias) del almacén GEN. No modifica la base de datos.
Publica solo si cada referencia tiene stock (true) o no (false), sin cantidades.
"""
import json
import logging
import os
import sys
from datetime import datetime, timezone

logging.disable(logging.CRITICAL)
from access_parser import AccessParser  # noqa: E402

SALIDA = os.path.join(os.path.dirname(__file__), "..", "..", "pedidos", "stock.json")


def main(ruta):
    db = AccessParser(ruta)
    t = db.parse_table("F_STO")
    n = len(t["ARTSTO"])
    stock = {}
    for i in range(n):
        art = (t["ARTSTO"][i] or "").strip()
        if not art or t["ALMSTO"][i] != "GEN":
            continue
        try:
            cant = float(t["ACTSTO"][i] or 0)
        except ValueError:
            cant = 0.0
        stock[art] = cant > 0
    salida = {
        "actualizado": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "origen": os.path.basename(ruta),
        "stock": dict(sorted(stock.items())),
    }
    try:
        with open(SALIDA, encoding="utf-8") as f:
            if json.load(f).get("stock") == salida["stock"]:
                print(f"Sin cambios ({len(stock)} referencias).")
                return
    except (OSError, ValueError):
        pass
    with open(SALIDA, "w", encoding="utf-8") as f:
        json.dump(salida, f, ensure_ascii=False, indent=0)
    print(f"Actualizado: {sum(stock.values())} con stock de {len(stock)} referencias.")


if __name__ == "__main__":
    main(sys.argv[1])
