__d(
  function (_g, r, _i, a, m, _e, d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "commissionOn", {
        enumerable: !0,
        get: function () {
          return x.commissionOn;
        },
      }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return b;
        },
      }));
    var n = r(d[0]),
      s = e(r(d[1])),
      t = e(r(d[2])),
      o = e(r(d[3])),
      i = r(d[4]),
      l = r(d[5]),
      c = r(d[6]),
      u = r(d[7]),
      p = r(d[8]),
      g = r(d[9]),
      h = r(d[10]),
      f = r(d[11]),
      j = r(d[12]);
    (r(d[13]), r(d[14]));
    var x = r(d[15]),
      y = r(d[16]),
      q9 = r(d[17]),
      TI9 = e(r(d[18]));
    function TDU9() {
      const { center: v, employees: x, updateCenter: UC } = (0, c.useCenter)(),
        CAT = q9.TAREAS_CAT ?? [],
        OFF = v?.tareas_off ?? [],
        SG = v?.seguimientos ?? [],
        TH = v?.tareas_hechas ?? [],
        EB = q9.ESTANT_BASE ?? {},
        ES = v?.estanterias ?? {},
        [ED9, SED9] = (0, n.useState)({}),
        rec = (f9) => (new Date() - new Date(f9)) / 864e5 < 7,
        nom = (id9) => (x ?? []).find((q) => q.id === id9)?.name ?? "",
        fd = (d9) => new Date(d9).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" }),
        HE = [
          ...SG.filter((q) => rec(q.fecha)).map((q) => ({ src: "seguimientos", id: q.id, emp: q.emp, fecha: q.fecha, tx: `Llamada de seguimiento (cita del ${fd(q.id.split("|")[0])})` })),
          ...TH.filter((q) => rec(q.fecha)).map((q) => ({ src: "tareas_hechas", id: q.id, emp: q.emp, fecha: q.fecha, tx: (CAT.find((c9) => c9.id === q.tipo)?.titulo ?? q.tipo) })),
        ].sort((a9, b9) => b9.fecha.localeCompare(a9.fecha)),
        box = { marginTop: 10, borderRadius: 18, padding: 14, backgroundColor: "#fff", ...g.shadow },
        TEMP = [["invierno", "Invierno"], ["primavera", "Primavera"], ["verano", "Verano"], ["otono", "Oto\xf1o"]];
      return (0, y.jsxs)(o.default, {
        style: { marginTop: 22 },
        children: [
          (0, y.jsx)(u.T, { w: "bold", size: 20, children: "Tareas del equipo" }),
          (0, y.jsx)(u.T, {
            size: 13,
            color: g.C.muted,
            style: { marginTop: 3, lineHeight: 18 },
            children: "Lo que cada persona hace en sus horas libres. Las tareas las propone Rentia: si a\xf1ade una nueva, aparece aqu\xed; si deja de proponer una, desaparece. T\xfa decides cu\xe1les se usan en tu centro.",
          }),
          ...CAT.map((t9) => {
            const on9 = !OFF.includes(t9.id);
            return (0, y.jsxs)(
              s.default,
              {
                onPress: async () => ((0, u.tap)(), await UC({ tareas_off: on9 ? [...OFF, t9.id] : OFF.filter((q) => q !== t9.id) })),
                style: { ...box, flexDirection: "row", alignItems: "center", gap: 12, opacity: on9 ? 1 : 0.6 },
                children: [
                  (0, y.jsxs)(o.default, {
                    style: { flex: 1 },
                    children: [
                      (0, y.jsx)(u.T, { w: "semibold", size: 15, children: t9.titulo }),
                      (0, y.jsx)(u.T, { size: 12, color: g.C.muted, style: { marginTop: 2, lineHeight: 17 }, children: t9.texto }),
                    ],
                  }),
                  (0, y.jsx)(u.T, { w: "bold", size: 13, color: on9 ? g.C.up : g.C.muted, children: on9 ? "Activa" : "Desactivada" }),
                ],
              },
              t9.id,
            );
          }),
          (0, y.jsx)(u.T, { w: "bold", size: 16, style: { marginTop: 18 }, children: "Hechas en los \xfaltimos 7 d\xedas" }),
          HE.length
            ? (0, y.jsx)(o.default, {
                style: box,
                children: HE.map((h9) =>
                  (0, y.jsxs)(
                    o.default,
                    {
                      style: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 7 },
                      children: [
                        (0, y.jsxs)(o.default, {
                          style: { flex: 1 },
                          children: [
                            (0, y.jsx)(u.T, { w: "semibold", size: 14, children: h9.tx }),
                            (0, y.jsx)(u.T, { size: 12, color: g.C.muted, children: `${nom(h9.emp)} \xb7 ${fd(h9.fecha)}` }),
                          ],
                        }),
                        (0, y.jsx)(s.default, {
                          onPress: async () => ((0, u.tap)(), await UC({ [h9.src]: (v?.[h9.src] ?? []).filter((q) => q.id !== h9.id) })),
                          children: (0, y.jsx)(u.T, { w: "semibold", size: 13, color: g.C.low, children: "Quitar" }),
                        }),
                      ],
                    },
                    h9.src + h9.id,
                  ),
                ),
              })
            : (0, y.jsx)(u.T, { size: 14, color: g.C.muted, style: { marginTop: 8 }, children: "Todav\xeda no han marcado ninguna." }),
          (0, y.jsx)(u.T, { w: "bold", size: 16, style: { marginTop: 18 }, children: "Estanter\xedas: lo m\xe1s visible en cada temporada" }),
          (0, y.jsx)(u.T, { size: 12, color: g.C.muted, style: { marginTop: 2, lineHeight: 17 }, children: "Es tu norma para el equipo. Viene una base; c\xe1mbiala si quieres." }),
          (0, y.jsx)(o.default, {
            style: box,
            children: TEMP.map(([k9, l9]) =>
              (0, y.jsxs)(
                o.default,
                {
                  style: { paddingVertical: 6 },
                  children: [
                    (0, y.jsx)(u.T, { w: "semibold", size: 13, children: l9 + (q9.estacionDe?.() === k9 ? " \xb7 ahora" : "") }),
                    (0, y.jsx)(TI9.default, {
                      value: ED9[k9] ?? ES[k9] ?? EB[k9] ?? "",
                      onChangeText: (t) => SED9({ ...ED9, [k9]: t }),
                      onBlur: async () => null != ED9[k9] && (await UC({ estanterias: { ...ES, [k9]: ED9[k9].trim() || EB[k9] } })),
                      multiline: !0,
                      style: { marginTop: 4, borderWidth: 1, borderColor: g.C.line, borderRadius: 10, padding: 8, fontSize: 14, color: g.C.text },
                    }),
                  ],
                },
                k9,
              ),
            ),
          }),
        ],
      });
    }
    function b() {
      const e = (0, i.useRouter)(),
        { employees: x, formerEmployees: b, totals: C, month: T, setEmployeeActive: _, center: v, saveEmployee: w } = (0, c.useCenter)(),
        [z, P] = (0, n.useState)("rent"),
        O = (0, f.useGuide)("equipo");
      return (0, y.jsx)(l.SafeAreaView, {
        style: { flex: 1, backgroundColor: g.C.bg },
        children: (0, y.jsxs)(t.default, {
          contentContainerStyle: { padding: 16, paddingBottom: 120 },
          children: [
            (0, y.jsx)(j.GuideTop, { g: O }),
            (0, y.jsx)(u.BackHeader, { below: (0, y.jsx)(j.GuidePrev, { g: O }) }),
            (0, y.jsx)(o.default, {
              style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
              children: (0, y.jsx)(u.T, { w: "bold", size: 30, children: "Equipo" }),
            }),
            (0, y.jsx)(u.T, {
              size: 15,
              color: g.C.muted,
              style: { marginTop: 4, marginBottom: 12 },
              children: "Los datos de cada persona, su horario y su acceso a la app. Con sus horas se calcula tu coste por hora.",
            }),
            (0, y.jsx)(u.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 4 },
              children: x.length
                ? x.map((n, t) =>
                    (0, y.jsxs)(
                      s.default,
                      {
                        onPress: () => e.push({ pathname: "/empleada", params: { id: n.id } }),
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 12,
                          paddingVertical: 13,
                          borderTopWidth: t ? 1 : 0,
                          borderColor: g.C.line2,
                        },
                        children: [
                          (0, y.jsx)(u.Avatar, { name: n.name }),
                          (0, y.jsxs)(o.default, {
                            style: { flex: 1 },
                            children: [
                              (0, y.jsx)(u.T, { w: "semibold", children: n.name }),
                              (0, y.jsx)(u.T, {
                                size: 13,
                                color: n.salary_gross ? g.C.muted : g.C.low,
                                children: n.salary_gross
                                  ? `N\xf3mina ${(0, h.eur)(n.salary_gross)} brutos \xb7 ${n.hours_week ?? 0} h a la semana`
                                  : "Falta su n\xf3mina",
                              }),
                            ],
                          }),
                          (0, y.jsx)(p.Icon, { name: "chev", color: g.C.faint, size: 18 }),
                        ],
                      },
                      n.id,
                    ),
                  )
                : (0, y.jsx)(u.T, {
                    size: 15,
                    color: g.C.muted,
                    style: { paddingVertical: 14 },
                    children: "A\xf1ade a cada persona que trabaja en el centro, tambi\xe9n a ti si atiendes clientas.",
                  }),
            }),
            (0, y.jsx)(u.T, {
              size: 13,
              color: g.C.muted,
              style: { marginTop: 10, marginLeft: 4, lineHeight: 18 },
              children: "Para dar de alta a una persona nueva, a\xf1\xe1dela en \xabTus gastos\xbb con su n\xf3mina.",
            }),
            (0, y.jsx)(TDU9, {}),
            (0, y.jsx)(j.GuideNext, { g: O }),
          ],
        }),
      });
    }
  },
  1036,
  [11, 194, 118, 26, 298, 290, 866, 296, 882, 287, 896, 929, 986, 913, 887, 867, 6, 909, 289],
);
