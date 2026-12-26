__d(
  function (g, r, _i, a, m, _e, d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return b;
        },
      }),
      r(d[0]));
    var o = e(r(d[1])),
      t = e(r(d[2])),
      n = e(r(d[3])),
      i = r(d[4]),
      s = r(d[5]),
      l = r(d[6]),
      c = r(d[7]),
      u = r(d[8]),
      t9 = r(d[0]),
      CE9 = r(d[9]),
      AP9 = r(d[10]),
      SL9 = r(d[11]);
    const p = [
        ["agenda", "Agenda", "Ocupaci\xf3n, franjas, anulaciones y \u20ac/hora", c.C.brand, c.C.brandTint, "\u25a6"],
        [
          "cabina",
          "Tratamientos de cabina",
          "Rentables y no rentables, bonos y lanzamientos",
          c.C.cabin,
          c.C.brandTint,
          "C",
        ],
        ["aparatologia", "Aparatolog\xeda", "Uso, amortizaci\xf3n, horas paradas y lanzamientos", c.C.equip, c.C.equipBg, "A"],
        ["venta", "Venta al p\xfablico", "Stock, top 10, m\xe1rgenes, recompra, packs y lanzamientos", c.C.sale, c.C.saleBg, "P"],
        ["equipo", "Equipo", "Rentabilidad por profesional, comisiones y formaci\xf3n", c.C.team, c.C.teamBg, "E"],
        [
          "facturacion",
          "Rentabilidad",
          "Ingresos, gastos y m\xe1rgenes",
          c.C.up,
          c.C.upBg,
          "\u20ac",
        ],
      ],
      f = ({ icon: e, title: o, fg: t, bg: i }) =>
        (0, u.jsxs)(n.default, {
          style: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 22, marginBottom: 9, paddingHorizontal: 2 },
          children: [
            (0, u.jsx)(n.default, {
              style: { width: 24, height: 24, borderRadius: 8, backgroundColor: i, alignItems: "center", justifyContent: "center" },
              children: (0, u.jsx)(l.T, { w: "bold", size: 13, color: t, children: e }),
            }),
            (0, u.jsx)(l.T, { w: "bold", size: 17, children: o }),
          ],
        });
    function b() {
      const e = (0, i.useRouter)(),
        { center: CK9 } = (0, CE9.useCenter)(),
        [PR9, SPR9] = (0, t9.useState)("mes"),
        HOY9 = new Date(),
        iso9 = (d9) => `${d9.getFullYear()}-${String(d9.getMonth() + 1).padStart(2, "0")}-${String(d9.getDate()).padStart(2, "0")}`,
        MS9 = { mes: 1, trim: 3, ano: 12 }[PR9],
        DE9 = iso9("mes" === PR9 ? new Date(HOY9.getFullYear(), HOY9.getMonth(), 1) : "trim" === PR9 ? new Date(HOY9.getFullYear(), 3 * Math.floor(HOY9.getMonth() / 3), 1) : new Date(HOY9.getFullYear(), 0, 1)),
        AP = (0, AP9.useAppointments)(DE9, iso9(HOY9)).rows,
        GN9 = (0, SL9.ganadoRentia)(CK9, AP, DE9, iso9(HOY9), MS9),
        eur9 = (v9) => String(Math.round(v9)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " \u20ac",
        TXT9 = { mes: "este mes", trim: "este trimestre", ano: "este a\xf1o" }[PR9];
      return (0, u.jsx)(s.SafeAreaView, {
        edges: ["top"],
        style: { flex: 1, backgroundColor: c.C.bg },
        children: (0, u.jsxs)(t.default, {
          contentContainerStyle: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 120 },
          children: [
            (0, u.jsx)(l.T, { w: "bold", size: 30, style: { letterSpacing: -0.6 }, children: "An\xe1lisis" }),
            (0, u.jsx)(l.T, {
              size: 15,
              color: c.C.muted,
              style: { marginTop: 4 },
              children: "Los cambios de fondo que har\xe1n tu centro m\xe1s rentable.",
            }),
            (0, u.jsx)(n.default, {
              style: { alignSelf: "flex-start", marginTop: 12, marginBottom: 14, backgroundColor: c.C.brandTint, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
              children: (0, u.jsx)(l.T, { w: "semibold", size: 13, color: c.C.brand, children: "Tu hora de gesti\xf3n al mes" }),
            }),
            GN9.total > 0
              ? (0, u.jsxs)(n.default, {
                  style: { marginBottom: 12 },
                  children: [
                    (0, u.jsx)(l.T, { w: "bold", size: 15, children: `Gracias a Rentia has ganado +${eur9(GN9.total)} ${TXT9}` }),
                    (0, u.jsx)(n.default, {
                      style: { flexDirection: "row", gap: 6, marginTop: 8 },
                      children: [["mes", "Mes"], ["trim", "Trim."], ["ano", "A\xf1o"]].map(([k9, t9]) =>
                        (0, u.jsx)(
                          o.default,
                          {
                            onPress: () => ((0, l.tap)(), SPR9(k9)),
                            style: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999, backgroundColor: PR9 === k9 ? c.C.brand : c.C.surface },
                            children: (0, u.jsx)(l.T, { w: "semibold", size: 13, color: PR9 === k9 ? "#fff" : c.C.text, children: t9 }),
                          },
                          k9,
                        ),
                      ),
                    }),
                  ],
                })
              : null,
            p.map(([t, i, s, p, f, b]) =>
              (0, u.jsxs)(
                o.default,
                {
                  onPress: () => {
                    ((0, l.tap)(), e.push({ pathname: "/detalle/[tipo]", params: { tipo: t } }));
                  },
                  style: ({ pressed: e }) => ({
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                    backgroundColor: c.C.surface,
                    borderRadius: 18,
                    padding: 14,
                    marginBottom: 8,
                    borderLeftWidth: 5,
                    borderLeftColor: p,
                    opacity: e ? 0.85 : 1,
                    ...c.shadow,
                  }),
                  children: [
                    (0, u.jsx)(n.default, {
                      style: {
                        width: 36,
                        height: 36,
                        borderRadius: 12,
                        backgroundColor: f,
                        alignItems: "center",
                        justifyContent: "center",
                      },
                      children: (0, u.jsx)(l.T, { w: "bold", size: 15, color: p, children: b }),
                    }),
                    (0, u.jsxs)(n.default, {
                      style: { flex: 1 },
                      children: [
                        (0, u.jsx)(l.T, { w: "bold", size: 15, children: i }),
                        (0, u.jsx)(l.T, { size: 13, color: c.C.muted, style: { marginTop: 2 }, children: s }),
                        GN9[t] > 0
                          ? (0, u.jsx)(l.T, { size: 13, w: "bold", color: c.C.up, style: { marginTop: 3 }, children: `${"facturacion" === t ? "Total gracias a Rentia" : "Gracias a Rentia"}: +${eur9(GN9[t])} ${TXT9}` })
                          : null,
                      ],
                    }),
                    (0, u.jsx)(l.T, { w: "semibold", size: 20, color: c.C.faint, children: "\u203a" }),
                  ],
                },
                t,
              ),
            ),
            (0, u.jsx)(n.default, {
              style: { backgroundColor: c.C.brand, borderRadius: 18, overflow: "hidden", marginTop: 14, ...c.shadow },
              children: [
                [
                  "/informe",
                  "Informe del mes",
                  "Resumen para guardar, imprimir o mandar a la gestor\xeda (PDF)",
                  "\u25a4",
                  c.C.brand,
                  c.C.brandTint,
                ],
              ].map(([t, i, s, p, f, b], C) =>
                (0, u.jsxs)(
                  o.default,
                  {
                    onPress: () => {
                      ((0, l.tap)(), e.push(t));
                    },
                    style: ({ pressed: e }) => ({
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 12,
                      padding: 14,
                      borderTopWidth: C ? 1 : 0,
                      borderColor: "#F1E9E7",
                      opacity: e ? 0.85 : 1,
                    }),
                    children: [
                      (0, u.jsx)(n.default, {
                        style: {
                          width: 36,
                          height: 36,
                          borderRadius: 12,
                          backgroundColor: "rgba(255,255,255,0.2)",
                          alignItems: "center",
                          justifyContent: "center",
                        },
                        children: (0, u.jsx)(l.T, { w: "bold", size: 15, color: "#fff", children: p }),
                      }),
                      (0, u.jsxs)(n.default, {
                        style: { flex: 1 },
                        children: [
                          (0, u.jsx)(l.T, { w: "bold", size: 15, color: "#fff", children: i }),
                          (0, u.jsx)(l.T, { size: 13, color: "rgba(255,255,255,0.8)", style: { marginTop: 2 }, children: s }),
                        ],
                      }),
                      (0, u.jsx)(l.T, { w: "semibold", size: 20, color: "#fff", children: "\u203a" }),
                    ],
                  },
                  t,
                ),
              ),
            }),
          ],
        }),
      });
    }
  },
  920,
  [11, 194, 118, 26, 298, 290, 296, 287, 6, 866, 887, 892],
);
