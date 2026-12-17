__d(
  function (g, r, i, a, m, e, d) {
    "use strict";
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      Object.defineProperty(e, "default", {
        enumerable: !0,
        get: function () {
          return f;
        },
      }),
      r(d[0]));
    var t = r(d[1]),
      n = r(d[2]),
      o = r(d[3]),
      c = r(d[4]),
      u = r(d[5]),
      l = r(d[6]),
      s = r(d[7]),
      b = r(d[8]),
      AG = r(d[9]);
    const p = {
      cabina: ["Tratamientos de cabina", o.Cabina],
      facturacion: ["Facturaci\xf3n, gastos y beneficio", c.Facturacion],
      venta: ["Venta al p\xfablico", u.Venta],
      aparatologia: ["Aparatolog\xeda", s.Aparatologia],
      equipo: ["El equipo", l.Equipo],
    };
    function f() {
      const { tipo: o } = (0, t.useLocalSearchParams)();
      if ("agenda" === o) return (0, b.jsx)(AG.default, { analisis: !0 });
      const [c, u] = p[o] ?? p.cabina;
      return (0, b.jsx)(n.DetailShell, { title: c, area: o ?? "cabina", children: (t) => (0, b.jsx)(u, { c: t }) });
    }
  },
  1029,
  [11, 298, 913, 1030, 1031, 1032, 1033, 1034, 6, 884],
);
