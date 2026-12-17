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
      u = r(d[8]);
    const p = [
        ["agenda", "An\xe1lisis de agenda", "Ocupaci\xf3n, huecos, franjas, anulaciones e ideas de cambio de fondo", c.C.brand, c.C.brandTint, "\u25a6"],
        [
          "facturacion",
          "Facturaci\xf3n, gastos y beneficio",
          "De d\xf3nde viene el dinero, a d\xf3nde va y lo que te queda",
          c.C.up,
          c.C.upBg,
          "\u20ac",
        ],
        [
          "cabina",
          "Tratamientos de cabina",
          "Qu\xe9 tratamientos te dejan m\xe1s por hora, bonos y clientas",
          c.C.cabin,
          c.C.brandTint,
          "C",
        ],
        ["venta", "Venta al p\xfablico", "Productos, marcas, recompra, stock y packs", c.C.sale, c.C.saleBg, "P"],
        ["aparatologia", "Aparatolog\xeda", "Uso, amortizaci\xf3n y horas paradas de tus aparatos", c.C.equip, c.C.equipBg, "A"],
        ["equipo", "El equipo", "Lo que factura y deja cada profesional, comisiones y formaci\xf3n", c.C.team, c.C.teamBg, "E"],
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
      const e = (0, i.useRouter)();
      return (0, u.jsx)(s.SafeAreaView, {
        edges: ["top"],
        style: { flex: 1, backgroundColor: c.C.bg },
        children: (0, u.jsxs)(t.default, {
          contentContainerStyle: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 120 },
          children: [
            (0, u.jsx)(l.T, { w: "bold", size: 30, style: { letterSpacing: -0.6 }, children: "Informes" }),
            (0, u.jsx)(l.T, {
              size: 15,
              color: c.C.muted,
              style: { marginTop: 4 },
              children: "El detalle de cada apartado, por d\xeda, semana, mes, trimestre o a\xf1o.",
            }),
            (0, u.jsx)(f, { icon: "\u25a6", title: "Tus informes", fg: c.C.brand, bg: c.C.brandTint }),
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
                      ],
                    }),
                    (0, u.jsx)(l.T, { w: "semibold", size: 20, color: c.C.faint, children: "\u203a" }),
                  ],
                },
                t,
              ),
            ),
            (0, u.jsx)(f, { icon: "\u21ea", title: "Tus datos", fg: c.C.muted, bg: c.C.surface2 }),
            (0, u.jsx)(n.default, {
              style: { backgroundColor: c.C.surface, borderRadius: 18, overflow: "hidden", ...c.shadow },
              children: [
                [
                  "/informe",
                  "Informe del mes",
                  "Resumen para guardar, imprimir o mandar a la gestor\xeda (PDF)",
                  "\u25a4",
                  c.C.brand,
                  c.C.brandTint,
                ],
                ["/cobros", "Cierre de caja", "Lo cobrado cada d\xeda con tarjeta, efectivo y Bizum", "\u20ac", c.C.up, c.C.upBg],
                ["/datos", "Subir datos", "Ventas, n\xf3minas y facturas, tambi\xe9n con una foto", "\u21ea", c.C.muted, c.C.surface2],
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
                      backgroundColor: e ? c.C.surface2 : "transparent",
                    }),
                    children: [
                      (0, u.jsx)(n.default, {
                        style: {
                          width: 36,
                          height: 36,
                          borderRadius: 12,
                          backgroundColor: b,
                          alignItems: "center",
                          justifyContent: "center",
                        },
                        children: (0, u.jsx)(l.T, { w: "bold", size: 15, color: f, children: p }),
                      }),
                      (0, u.jsxs)(n.default, {
                        style: { flex: 1 },
                        children: [
                          (0, u.jsx)(l.T, { w: "bold", size: 15, children: i }),
                          (0, u.jsx)(l.T, { size: 13, color: c.C.muted, style: { marginTop: 2 }, children: s }),
                        ],
                      }),
                      (0, u.jsx)(l.T, { w: "semibold", size: 20, color: c.C.faint, children: "\u203a" }),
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
  [11, 194, 118, 26, 298, 290, 296, 287, 6],
);
