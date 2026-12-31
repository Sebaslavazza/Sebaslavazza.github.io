__d(
  function (_g, _r, _i, _a, _m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return T;
        },
      }));
    var r = _r(_d[0]),
      i = e(r),
      l = e(_r(_d[1])),
      o = e(_r(_d[2])),
      t = e(_r(_d[3])),
      s = _r(_d[4]),
      n = _r(_d[5]),
      a = _r(_d[6]),
      d = _r(_d[7]),
      c = _r(_d[8]),
      u = _r(_d[9]),
      m = _r(_d[10]),
      p = _r(_d[11]),
      h = _r(_d[12]),
      g = _r(_d[13]),
      x = _r(_d[14]),
      f = _r(_d[15]),
      b = _r(_d[16]),
      j = _r(_d[17]),
      y = _r(_d[18]),
      C = _r(_d[19]);
    (j.C.brand, j.C.shades[2], j.C.midRing, j.C.low);
    function T() {
      const e = (0, s.useRouter)(),
        {
          month: T,
          costs: _,
          setServiceArchived: w,
          center: v,
          saveService: z,
          updateCenter: k,
          fixed: P,
          equipment: S,
          employees: I,
        } = (0, a.useCenter)(),
        [H, A] = i.default.useState(v?.bono_mode ?? "por_sesion"),
        L = (0, C.jsxs)(t.default, {
          style: { marginTop: 20 },
          children: [
            (0, C.jsx)(g.T, {
              w: "bold",
              size: 20,
              style: { marginTop: 8, marginLeft: 4 },
              children: "\xbfC\xf3mo quieres contabilizar los bonos?",
            }),
            (0, C.jsx)(g.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 4, marginTop: 8 },
              children: [
                ["por_sesion", "En cada sesi\xf3n", "Recomendado: el dinero cuenta cuando haces el tratamiento"],
                ["al_cobrar", "Al venderlo", "Todo el bono cuenta el d\xeda que lo cobras"],
              ].map(([e, r, i], o) =>
                (0, C.jsxs)(
                  l.default,
                  {
                    onPress: () => {
                      (A(e), k({ bono_mode: e }).catch(() => {}));
                    },
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                      paddingVertical: 12,
                      borderTopWidth: o ? 1 : 0,
                      borderColor: j.C.line2,
                    },
                    children: [
                      (0, C.jsx)(t.default, {
                        style: {
                          width: 22,
                          height: 22,
                          borderRadius: 11,
                          borderWidth: 2,
                          borderColor: H === e ? j.C.brand : j.C.line,
                          alignItems: "center",
                          justifyContent: "center",
                        },
                        children:
                          H === e
                            ? (0, C.jsx)(t.default, { style: { width: 10, height: 10, borderRadius: 5, backgroundColor: j.C.brand } })
                            : null,
                      }),
                      (0, C.jsxs)(t.default, {
                        style: { flex: 1 },
                        children: [
                          (0, C.jsx)(g.T, { w: "medium", size: 15, children: r }),
                          (0, C.jsx)(g.T, { size: 13, color: j.C.muted, children: i }),
                        ],
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
        R = (0, x.useGuide)("servicios"),
        [V, F] = (0, r.useState)(v?.minute_rate ?? null),
        { rows: M, marginPerHour: q, laborPerMin: D, capacity: O } = (0, h.useServices)(),
        [B, G] = (0, r.useState)({ estrella: !0, potenciar: !0, revisar: !0, eliminar: !0 }),
        N = new Set(_.filter((e) => e.archived).map((e) => e.service_key)),
        E =
          (M.filter((e) => !N.has(e.key)),
          _.filter((e) => !e.archived && !e.bundle?.length && !M.some((r) => r.key === e.service_key)),
          _.filter((e) => e.archived)),
        W = () => e.push("/servicio-editar"),
        $ = (0, C.jsxs)(t.default, {
          children: [
            (0, C.jsx)(f.GuideTop, { g: R }),
            (0, C.jsx)(g.BackHeader, { below: (0, C.jsx)(f.GuidePrev, { g: R }) }),
            (0, C.jsxs)(t.default, {
              style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
              children: [
                (0, C.jsx)(g.T, { w: "bold", size: 34, children: "Tus servicios" }),
                (0, C.jsxs)(l.default, {
                  onPress: W,
                  accessibilityRole: "button",
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    backgroundColor: j.C.brand,
                    borderRadius: 999,
                    paddingHorizontal: 16,
                    height: 38,
                  },
                  children: [
                    (0, C.jsx)(g.T, { w: "bold", size: 17, color: "#fff", children: "+" }),
                    (0, C.jsx)(g.T, { w: "semibold", size: 15, color: "#fff", children: "A\xf1adir" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        Y = _.filter((e) => !e.archived && !e.bundle?.length);
      if (!Y.length)
        return (0, C.jsx)(n.SafeAreaView, {
          style: { flex: 1, backgroundColor: j.C.bg },
          children: (0, C.jsxs)(o.default, {
            contentContainerStyle: { padding: 16, paddingBottom: 120 },
            children: [
              $,
              (0, C.jsx)(g.T, {
                size: 15,
                color: j.C.muted,
                style: { marginTop: 4, marginBottom: 12 },
                children: "Tu cat\xe1logo de tratamientos: precio, duraci\xf3n y lo que gasta cada uno.",
              }),
              Y.length
                ? (0, C.jsx)(g.Card, {
                    style: { paddingHorizontal: 16, paddingVertical: 4 },
                    children: Y.map((r, i) =>
                      (0, C.jsxs)(
                        l.default,
                        {
                          onPress: () => e.push({ pathname: "/servicio-editar", params: { key: r.service_key } }),
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 12,
                            paddingVertical: 12,
                            borderTopWidth: i ? 1 : 0,
                            borderColor: j.C.line2,
                          },
                          children: [
                            (0, C.jsxs)(t.default, {
                              style: { flex: 1 },
                              children: [
                                (0, C.jsx)(g.T, { w: "semibold", numberOfLines: 1, children: r.label }),
                                (0, C.jsxs)(g.T, {
                                  size: 13,
                                  color: null != r.material_cost && r.price ? j.C.muted : j.C.low,
                                  children: [
                                    r.price ? `${(0, y.eur)(r.price)} \xb7 ${r.duration_min ?? "?"} min` : "Falta el precio",
                                    null == r.material_cost ? " \xb7 falta el escandallo" : "",
                                  ],
                                }),
                              ],
                            }),
                            (0, C.jsx)(g.T, { w: "semibold", size: 17, color: j.C.faint, children: "\u203a" }),
                          ],
                        },
                        r.service_key,
                      ),
                    ),
                  })
                : (0, C.jsx)(g.Empty, {
                    title: "A\xfan no hay servicios",
                    text: "A\xf1\xe1delos uno a uno o carga los t\xedpicos de tu negocio y aj\xfastalos.",
                    action: "A\xf1adir servicio",
                    onPress: W,
                  }),
              !Y.length && v
                ? (0, C.jsx)(l.default, {
                    onPress: async () => {
                      for (const [e, r, i, l] of (0, b.presetFor)(v.business_type).services)
                        await z({ label: String(e), price: Number(r), material_cost: null, duration_min: Number(l) });
                    },
                    style: { marginTop: 12, backgroundColor: j.C.surface, borderRadius: 20, padding: 16, alignItems: "center" },
                    children: (0, C.jsxs)(g.T, {
                      w: "semibold",
                      size: 15,
                      color: j.C.brand,
                      children: ["Cargar los tratamientos t\xedpicos de un ", String(v.business_type ?? "centro").toLowerCase()],
                    }),
                  })
                : null,
              (0, C.jsx)(t.default, { style: { marginTop: 18 }, children: (0, C.jsx)(p.ServiceParams, {}) }),
              L,
              (0, C.jsx)(f.GuideNext, { g: R }),
            ],
          }),
        });
      const U = (0, u.minuteCost)({ center: v, employees: I, fixed: P }, 75),
        K = Math.ceil(60 * U.costTax),
        J = Math.max(Math.round(60 * (V ?? 0)), K),
        Q = J / 60,
        X = (e) => {
          return (
            (e.material_cost ?? 0) +
            (e.disposables_cost ?? 0) +
            ((r = e.service_key), S.filter((e) => (0, c.eqKeys)(e).includes(r)).reduce((e, r) => e + (0, c.equipmentCostPerUse)(r), 0))
          );
          var r;
        },
        Z = (e) => (e.duration_min ? Math.ceil((0, u.proposedPrice)(Q, U.tax.pct, e.duration_min, X(e)) / 0.95) : null),
        ee = Y.filter((e) => !e.duration_min || null == e.material_cost || !e.price).length,
        re = Y.filter((e) => {
          const r = Z(e);
          return null != r && e.price && e.price < r;
        }).length,
        ie = (e) => {
          (F(e), k({ minute_rate: e }).catch(() => {}));
        },
        le = [...d.FAMILIES, "Otros"],
        oe = ({ c: r, first: i }) => {
          const o = Z(r),
            s = null == o || !r.price || r.price >= o;
          return (0, C.jsxs)(l.default, {
            onPress: () => e.push({ pathname: "/servicio-editar", params: { key: r.service_key } }),
            style: ({ pressed: e }) => ({ paddingVertical: 12, borderTopWidth: i ? 0 : 1, borderColor: j.C.line2, opacity: e ? 0.6 : 1 }),
            children: [
              (0, C.jsxs)(t.default, {
                style: { flexDirection: "row", alignItems: "center", gap: 10 },
                children: [
                  (0, C.jsx)(g.T, { w: "semibold", style: { flex: 1 }, numberOfLines: 1, children: r.label }),
                  (0, C.jsx)(g.T, {
                    w: "bold",
                    size: 16,
                    color: r.price ? (null == o ? j.C.text : s ? j.C.up : j.C.low) : j.C.low,
                    children: r.price ? (0, y.eur)(r.price) : "Falta el precio",
                  }),
                ],
              }),
              (0, C.jsxs)(t.default, {
                style: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 2 },
                children: [
                  (0, C.jsxs)(g.T, {
                    size: 13,
                    color: r.duration_min ? j.C.muted : j.C.low,
                    style: { flex: 1 },
                    children: [
                      r.duration_min ? `${r.duration_min} min` : "Falta la duraci\xf3n",
                      null == r.material_cost ? " \xb7 falta el escandallo" : "",
                    ],
                  }),
                  null != o ? (0, C.jsxs)(g.T, { size: 13, color: j.C.muted, children: ["M\xednimo: ", (0, y.eur)(o)] }) : null,
                ],
              }),
            ],
          });
        };
      return (0, C.jsx)(n.SafeAreaView, {
        style: { flex: 1, backgroundColor: j.C.bg },
        children: (0, C.jsxs)(o.default, {
          contentContainerStyle: { padding: 16, paddingBottom: 120 },
          children: [
            $,
            (0, C.jsxs)(g.T, {
              size: 15,
              color: j.C.muted,
              style: { marginTop: 4 },
              children: [Y.length, " servicios configuran tu cat\xe1logo."],
            }),
            (0, C.jsxs)(g.Card, {
              style: { padding: 16, marginTop: 14 },
              children: [
                (0, C.jsx)(g.T, { size: 15, color: j.C.muted, children: "Tu hora de trabajo te cuesta" }),
                (0, C.jsx)(g.T, { w: "bold", size: 34, style: { marginTop: 2 }, children: U.minutes ? (0, y.eur)(K) : "\u2014" }),
                (0, C.jsx)(g.T, {
                  size: 13,
                  color: j.C.muted,
                  style: { marginTop: 2 },
                  children: U.minutes
                    ? `Por debajo de esta cantidad est\xe1s perdiendo dinero. Con ${U.tax.name}.`
                    : "Falta el horario de tu equipo para calcularlo.",
                }),
                (0, C.jsx)(t.default, { style: { height: 1, backgroundColor: j.C.line2, marginVertical: 10 } }),
                (0, C.jsx)(g.T, { size: 15, color: j.C.muted, children: "Cada hora de tratamiento tiene que facturar al menos" }),
                (0, C.jsx)(g.T, { w: "bold", size: 34, style: { marginTop: 2 }, children: v?.minute_rate ? (0, y.eur)(J) : "\u2014" }),
                (0, C.jsx)(g.T, {
                  size: 13,
                  color: j.C.muted,
                  style: { marginTop: 2, lineHeight: 18 },
                  children: v?.minute_rate
                    ? "Sale de lo que quieres ganar y de c\xf3mo repartes cabina y venta (Objetivos del centro). El precio m\xednimo de cada tratamiento ya cubre el 5 % de descuento por pagar la pr\xf3xima cita por adelantado."
                    : "Se calcula al poner en Objetivos del centro cu\xe1nto quieres ganar.",
                }),
                (0, C.jsxs)(g.T, {
                  size: 13,
                  color: j.C.muted,
                  style: { marginTop: 10, lineHeight: 18 },
                  children: [
                    "Hacemos los c\xe1lculos con la agenda ocupada al ",
                    75,
                    " %. Si trabajas m\xe1s, tu beneficio simplemente aumenta.",
                  ],
                }),
                re > 0
                  ? (0, C.jsxs)(g.T, {
                      w: "semibold",
                      size: 13,
                      color: j.C.low,
                      style: { marginTop: 10 },
                      children: [re, " ", 1 === re ? "tratamiento est\xe1" : "tratamientos est\xe1n", " por debajo de su m\xednimo."],
                    })
                  : null,
                ee > 0 &&
                  (0, C.jsxs)(g.T, {
                    size: 13,
                    color: j.C.brand,
                    w: "semibold",
                    style: { marginTop: 10 },
                    children: ["A ", ee, " les falta precio, duraci\xf3n o escandallo: t\xf3calos para completarlos."],
                  }),
              ],
            }),
            (0, C.jsx)(g.T, { w: "bold", size: 20, style: { marginTop: 24, marginLeft: 4 }, children: "Cat\xe1logo de tratamientos" }),
            (0, C.jsx)(g.T, {
              size: 13,
              color: j.C.muted,
              style: { marginLeft: 4, marginTop: 2 },
              children: "Pica en cada tratamiento para modificar sus datos. El precio sale en verde si llega al m\xednimo y en rojo si no.",
            }),
            le.map((e) => {
              const r = Y.filter((r) => (0, d.familyGroup)(r.category, r.label) === e).sort((e, r) => e.label.localeCompare(r.label));
              return r.length
                ? (0, C.jsxs)(
                    t.default,
                    {
                      children: [
                        (0, C.jsxs)(t.default, {
                          style: { marginTop: 16, marginBottom: 8, paddingHorizontal: 4 },
                          children: [
                            (0, C.jsxs)(g.T, {
                              w: "bold",
                              size: 17,
                              children: [e, " ", (0, C.jsxs)(g.T, { size: 15, color: j.C.muted, children: ["\xb7 ", r.length] })],
                            }),
                            d.FAMILY_HINT[e] ? (0, C.jsx)(g.T, { size: 13, color: j.C.muted, children: d.FAMILY_HINT[e] }) : null,
                          ],
                        }),
                        (0, C.jsx)(g.Card, {
                          style: { paddingHorizontal: 16, paddingVertical: 2 },
                          children: r.map((e, r) => (0, C.jsx)(oe, { c: e, first: !r }, e.service_key)),
                        }),
                      ],
                    },
                    e,
                  )
                : null;
            }),
            E.length > 0 &&
              (0, C.jsxs)(C.Fragment, {
                children: [
                  (0, C.jsx)(g.T, {
                    w: "semibold",
                    size: 13,
                    color: j.C.muted,
                    style: { marginTop: 22, marginBottom: 8, marginLeft: 4 },
                    children: "Ya no se ofrecen",
                  }),
                  (0, C.jsx)(g.Card, {
                    style: { paddingHorizontal: 16, paddingVertical: 2 },
                    children: E.map((e, r) =>
                      (0, C.jsxs)(
                        t.default,
                        {
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                            paddingVertical: 12,
                            borderTopWidth: r ? 1 : 0,
                            borderColor: j.C.line2,
                          },
                          children: [
                            (0, C.jsx)(g.T, { color: j.C.muted, style: { flex: 1 }, numberOfLines: 1, children: e.label }),
                            (0, C.jsx)(l.default, {
                              onPress: () => w(e.service_key, !1),
                              hitSlop: 8,
                              children: (0, C.jsx)(g.T, { w: "semibold", size: 15, color: j.C.brand, children: "Recuperar" }),
                            }),
                          ],
                        },
                        e.service_key,
                      ),
                    ),
                  }),
                ],
              }),
            (0, C.jsx)(t.default, { style: { marginTop: 18 }, children: (0, C.jsx)(p.ServiceParams, {}) }),
            L,
            (0, C.jsx)(f.GuideNext, { g: R }),
          ],
        }),
      });
    }
  },
  1061,
  [11, 194, 118, 26, 298, 290, 866, 995, 886, 894, 913, 985, 885, 296, 929, 986, 260, 287, 896, 6],
);
