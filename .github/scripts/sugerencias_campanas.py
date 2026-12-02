"""Datos de FactuSOL (solo lectura) para que la IA proponga 3 campañas flash por marca.

Uso: python3 sugerencias_campanas.py /ruta/01_AAAA.accdb [refs_web.json] > sugerencias.json

Criterio: productos con stock y poca venta en los últimos 90 días (más meses de
stock = más necesidad de moverlos). Se evita repetir el mismo producto en
distintos tamaños. refs_web.json (opcional) es una lista de referencias que
están en la web, para proponer solo productos que las clientas pueden pedir.
"""
import json
import logging
import sys
from collections import defaultdict
from datetime import datetime, timedelta

logging.disable(logging.CRITICAL)
from access_parser import AccessParser  # noqa: E402

MARCAS = {"ES": "Esthederm", "NA": "Natinuel", "CH": "Charme d'Orient"}
DIAS = 90


def tabla(db, nombre):
    t = db.parse_table(nombre)
    cols = list(t.keys())
    n = len(t[cols[0]]) if cols else 0
    return [{c: t[c][i] for c in cols} for i in range(n)]


def num(v):
    try:
        return float(v or 0)
    except (TypeError, ValueError):
        return 0.0


def propuesta(meses):
    if meses >= 12:
        return [{"descuento": "3+1", "condicion": "comprando 4 unidades", "desde_unidades": 4}]
    if meses >= 6:
        return [{"descuento": "10 %", "condicion": "comprando 3 unidades", "desde_unidades": 3}]
    return [{"descuento": "5 %", "condicion": "comprando 2 unidades", "desde_unidades": 2}]


def main(ruta, refs_path=None):
    db = AccessParser(ruta)
    refs_web = None
    if refs_path:
        with open(refs_path, encoding="utf-8") as f:
            refs_web = set(json.load(f))

    stock = {}
    for s in tabla(db, "F_STO"):
        if s["ALMSTO"] == "GEN" and (s["ARTSTO"] or "").strip():
            stock[s["ARTSTO"].strip()] = num(s["ACTSTO"])

    desc = {a["CODART"].strip(): (a["DESART"] or "").strip() for a in tabla(db, "F_ART") if a.get("CODART")}

    desde = datetime.now() - timedelta(days=DIAS)
    facturas = set()
    for f in tabla(db, "F_FAC"):
        try:
            fecha = datetime.fromisoformat(str(f["FECFAC"])[:19])
        except ValueError:
            continue
        if fecha >= desde:
            facturas.add((str(f["TIPFAC"]), f["CODFAC"]))

    ventas = defaultdict(float)
    for linea in tabla(db, "F_LFA"):
        if (str(linea["TIPLFA"]), linea["CODLFA"]) in facturas:
            ventas[(linea["ARTLFA"] or "").strip()] += num(linea["CANLFA"]) / 10000

    candidatos = defaultdict(list)
    for ref, st in stock.items():
        pref = ref[:2]
        if pref not in MARCAS or st < 4:
            continue
        if refs_web is not None and ref not in refs_web:
            continue
        v90 = max(ventas.get(ref, 0.0), 0.0)
        mensual = v90 / 3
        meses = st / mensual if mensual > 0 else 99
        candidatos[MARCAS[pref]].append(
            {"referencia": ref, "producto": desc.get(ref, ref), "stock": int(st), "vendidas_90d": int(v90), "meses_stock": round(meses, 1)}
        )

    salida = {}
    for marca, lista in candidatos.items():
        lentos = sorted(lista, key=lambda x: (-x["meses_stock"], -x["stock"]))
        vendidos = sorted([c for c in lista if c["vendidas_90d"] > 0], key=lambda x: -x["vendidas_90d"])
        for c in lista:
            meses_txt = "más de 2 años" if c["meses_stock"] >= 24 else f"{c['meses_stock']} meses"
            c["motivo"] = f"Stock {c['stock']} uds · vendidas {c['vendidas_90d']} en 90 días · cubre {meses_txt}"
            c["descuento_orientativo"] = propuesta(c["meses_stock"])
        salida[marca] = {"mas_stock_y_poca_venta": lentos[:12], "mas_vendidos_con_stock": vendidos[:6]}
    json.dump(salida, sys.stdout, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
