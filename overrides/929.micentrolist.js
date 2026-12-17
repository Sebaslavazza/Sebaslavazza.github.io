__d(
  function (_g, r, _i, a, m, e, d) {
    "use strict";
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      Object.defineProperty(e, "GUIDE", {
        enumerable: !0,
        get: function () {
          return i;
        },
      }),
      (e.useGuide = function (n) {
        const { guia: u, revisar: c } = (0, o.useLocalSearchParams)(),
          l = (0, o.useRouter)(),
          { confirmSteps: p, center: y, employees: v, costs: f, fixed: b, connections: h } = (0, s.useCenter)(),
          g = (0, t.setupSteps)({ center: y, employees: v, costs: f, fixed: b, connections: h }),
          j = (o) => g.find((s) => s.key === ("objetivos" === o ? "objetivo" : o))?.ready ?? !0,
          k = i.findIndex((o) => !j(o.key)),
          x = i.findIndex((o) => o.key === n),
          T = "1" === u && x >= 0,
          q = "1" === c,
          P = i[x + 1],
          S = i[x - 1],
          L = (o) => l.replace(`${o.href}?guia=1${q ? "&revisar=1" : ""}`);
        return {
          active: T,
          review: q,
          n: x + 1,
          total: i.length,
          next: P,
          prev: S,
          steps: i,
          i: x,
          ready: j(n),
          left: ((_ = n), g.find((o) => o.key === ("objetivos" === _ ? "objetivo" : _))?.left),
          maxStep: k < 0 ? i.length - 1 : k,
          goTo: (o) => {
            i[o] && (o <= x || o <= (k < 0 ? i.length : k)) && L(i[o]);
          },
          goPrev: () => {
            S && L(S);
          },
          goNext: async (o) => {
            (o || j(n)) && (await p([n]), q ? l.replace("/revisar") : P ? L(P) : l.replace("/revisar"));
          },
        };
        var _;
      }));
    var o = r(d[0]),
      s = r(d[1]),
      t = r(d[2]);
    const i = [
      {
        key: "centro",
        href: "/ajustes",
        title: "Tu centro y tu horario",
        sub: "Ciudad, cabinas, horario, festivos y tu resumen del d\xeda",
      },
      { key: "conexiones", href: "/conexiones", title: "Conexiones", sub: "Tu agenda, tus cobros y los mensajes a clientas" },
      { key: "gastos", href: "/costes", title: "Tus gastos", sub: "Personal, gastos fijos y variables" },
      { key: "equipo", href: "/equipo", title: "Tu equipo", sub: "Sueldo, horario y acceso de cada persona" },
      { key: "productos", href: "/productos", title: "Tus productos", sub: "Lo que vendes, lo que usas en cabina y tus proveedores" },
      { key: "servicios", href: "/servicios", title: "Tus servicios", sub: "Tu coste por minuto y el precio de cada tratamiento" },
      { key: "aparatos", href: "/aparatos", title: "Tu aparatolog\xeda", sub: "Los aparatos que tienes y la calculadora para uno nuevo" },
      {
        key: "objetivos",
        href: "/objetivos",
        title: "Tus objetivos",
        sub: "Lo m\xednimo, lo que quieres ganar y las comisiones del equipo",
      },
    ];
  },
  929,
  [298, 866, 877],
);
