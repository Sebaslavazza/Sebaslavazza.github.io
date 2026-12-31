__d(
  function (g, _r, _i, _a, _m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return z;
        },
      }));
    var t = _r(_d[0]),
      r = e(t),
      i = e(_r(_d[1])),
      l = e(_r(_d[2])),
      o = e(_r(_d[3])),
      n = e(_r(_d[4])),
      a = _r(_d[5]),
      s = _r(_d[6]),
      d = _r(_d[7]),
      c = _r(_d[8]),
      u = _r(_d[9]),
      f = _r(_d[10]),
      h = _r(_d[11]),
      p = _r(_d[12]),
      m = _r(_d[13]),
      x = _r(_d[14]),
      C = _r(_d[15]),
      b = _r(_d[16]),
      j = _r(_d[17]),
      y = _r(_d[18]),
      w = _r(_d[19]),
      LE9 = _r(_d[20]);
    const T = 9,
      k = 20,
      D = 84;
    function z(props) {
      const AN = !!props?.analisis,
        e = (0, a.useRouter)(),
        { center: k, employees: z, costs: R, connections: M } = (0, d.useCenter)(),
        FVA = (k?.franjas_ventaja ?? [])[0] ?? null,
        fvIn = (st) => {
          if (!FVA || !st) return null;
          const hh = +String(st).split(":")[0];
          return FVA.dias.includes(H.getDay()) && (FVA.ventanas ?? []).some((w) => hh >= w.desde && hh < w.hasta) ? FVA : null;
        },
        { laborPerMin: P } = (0, c.useServices)(),
        [H, F] = (0, t.useState)(new Date()),
        RGH = k?.reglas_horario ?? null,
        hClase = (st) => {
          const h9 = +String(st).split(":")[0];
          return RGH?.bd && (RGH.ad ?? []).includes(h9) ? "ad" : RGH?.bd && RGH.bd.includes(h9) ? "bd" : null;
        },
        tipoC = (q) => !!RGH && "servicio" === q.kind && (RGH.ad ?? []).includes(+String(q.start).split(":")[0]) && (RGH.c ?? []).includes(q.service_key),
        ptIn = (st, em) => (k?.para_ti ?? []).find((p) => p.date === (0, f.iso)(H) && p.start === st && (!p.emp || !em || p.emp === em)) ?? null,
        A = z.find((e) => e.is_owner),
        [I, _] = (0, t.useState)(!0),
        Y = A && I ? [A.id] : [],
        [E, V] = (0, t.useState)(null),
        { desde: $ } = (0, a.useLocalSearchParams)(),
        { me: B } = (0, C.useMe)(z),
        L = B ? [B.id] : Y,
        [O, W] = (0, t.useState)(null),
        [q, N] = (0, t.useState)("persona"),
        [U, J] = (0, t.useState)(AN ? "mes" : "dia"),
        [VW, setVW] = (0, t.useState)("equipo"),
        [X, G] = (0, t.useState)(!1),
        K = AN || "trimestre" === U || "ano" === U,
        [Q, Z] = (0, t.useState)(0),
        [ee, te] = (0, t.useState)(0),
        re = r.default.useRef(null),
        ie = (e) => {
          (Z(e), re.current?.scrollTo({ x: e * ee, animated: !0 }));
        },
        le = (0, f.iso)(H),
        oe = (0, f.iso)(new Date()),
        ne = new Date(H.getFullYear(), H.getMonth(), H.getDate() - ((H.getDay() + 6) % 7)),
        ae = (0, f.range)(U, H),
        se = "dia" === U ? le : ae.from,
        de = "dia" === U ? le : ae.to,
        ce = (0, u.useAppointments)(K ? oe : se, K ? oe : de, !0).rows,
        ue = (e) => {
          ((0, x.tap)(), F((0, f.shift)(U, "mes" === U || K ? new Date(H.getFullYear(), H.getMonth(), 1) : H, e)));
        },
        ge = (e) => {
          ((0, x.tap)(), F(e), J("dia"));
        },
        fe = z.filter((e) => !L.length || L.includes(e.id)),
        he = ce.filter((e) => fe.some((t) => t.id === e.employee_id)),
        pe = (0, t.useMemo)(
          () => ({
            laborPerMin: P,
            fixedPerMin: 0,
            resalePct: 50,
            svc: Object.fromEntries(
              R.map((e) => [e.service_key, { material: e.material_cost ?? 0, disposables: e.disposables_cost ?? 0 }]),
            ),
          }),
          [R, P],
        ),
        me = new Date(H.getFullYear(), H.getMonth(), H.getDate() - ((H.getDay() + 6) % 7)),
        xe = Array.from({ length: 7 }, (e, t) => new Date(me.getFullYear(), me.getMonth(), me.getDate() + t)),
        Ce = he.filter((e) => "servicio" === e.kind),
        be =
          ((0, f.fill)(he),
          he.filter((e) => "servicio" === e.kind || "venta" === e.kind).reduce((e, t) => e + (t.price ?? 0) + (t.product ?? 0), 0),
          he.filter((e) => "hueco" === e.kind).reduce((e, t) => e + t.minutes, 0)),
        je = Ce.reduce((e, t) => e + t.minutes, 0),
        ye =
          (Math.round((je + be) / (Ce.length ? je / Ce.length : 60)),
          (0, h.useAgendaAnalysis)(
            se,
            de,
            fe.map((e) => e.id),
          )),
        we = 60 * new Date().getHours() + new Date().getMinutes(),
        Te = (e) => {
          const [t, r] = e.split(":").map(Number);
          return ((60 * (t - T) + r) / 60) * D;
        };
      (0, m.params)(k);
      const VWP = "persona" === VW && fe.length > 1 ? fe[Math.min(Q, fe.length - 1)] : null,
        VWL = VWP ? he.filter((e2) => e2.employee_id === VWP.id) : he,
        VWT = VWP ? [VWP] : fe,
        LEG = () =>
          (0, w.jsx)(n.default, {
            style: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12, alignItems: "center" },
            children: ("mes" === U
              ? [
                  ["Muy llena", j.C.cabin, !1],
                  ["Llena", "#C27B92", !1],
                  ["A medias", "#E8C3CF", !1],
                  ["Con huecos", "#F6E8ED", !1],
                  ["Cerrado", j.C.faint, !1],
                ]
              : "semana" === U
                ? [
                    ["Tratamiento", j.C.cabin, !1],
                    ["Aparatolog\xeda", j.C.equip, !1],
                    ["Hueco libre", "#F3C9D3", !1],
                    ["Cerrado", j.C.surface2, !1],
                  ]
                : [
                    ["Tratamiento", j.C.cabin, !1],
                    ["Aparatolog\xeda", j.C.equip, !1],
                    ["Comida", j.C.line, !1],
                    ["Hueco", "transparent", !0],
                    ["Cerrado", j.C.faint, !1],
                  ]
            ).map(([e2, c2, d2]) =>
              (0, w.jsxs)(
                n.default,
                {
                  style: { flexDirection: "row", alignItems: "center", gap: 4 },
                  children: [
                    (0, w.jsx)(n.default, {
                      style: {
                        width: 10,
                        height: 10,
                        borderRadius: 3,
                        backgroundColor: c2,
                        opacity: "Cerrado" === e2 && "semana" !== U ? 0.45 : 1,
                        ...(d2 ? { borderWidth: 1, borderStyle: "dashed", borderColor: j.C.midRing } : {}),
                      },
                    }),
                    (0, w.jsx)(x.T, { size: 11, color: j.C.muted, children: e2 }),
                  ],
                },
                e2,
              ),
            ),
          });
      return (0, w.jsxs)(s.SafeAreaView, {
        edges: ["top"],
        style: { flex: 1, backgroundColor: j.C.bg },
        children: [
          (0, w.jsxs)(o.default, {
            contentContainerStyle: { paddingBottom: 120 },
            children: [
              (0, w.jsxs)(n.default, {
                style: { paddingHorizontal: 20, paddingTop: 8 },
                children: [
                  AN
                    ? (0, w.jsx)(l.default, {
                        onPress: () => {
                          ((0, x.tap)(), e.back());
                        },
                        hitSlop: 8,
                        style: { marginBottom: 6 },
                        children: (0, w.jsx)(x.T, { w: "semibold", size: 15, color: j.C.brand, children: "\u2039 Volver a An\xe1lisis" }),
                      })
                    : "inicio" === $
                    ? (0, w.jsx)(l.default, {
                        onPress: () => {
                          ((0, x.tap)(), e.setParams({ desde: void 0 }), e.navigate("/"));
                        },
                        hitSlop: 8,
                        style: { marginBottom: 6 },
                        children: (0, w.jsx)(x.T, { w: "semibold", size: 15, color: j.C.brand, children: "\u2039 Volver a Inicio" }),
                      })
                    : null,
                  (0, w.jsx)(n.default, {
                    style: { flexDirection: "row", alignItems: "center" },
                    children: (0, w.jsxs)(n.default, {
                      style: { flex: 1 },
                      children: [
                        (0, w.jsx)(x.T, {
                          size: 13,
                          color: j.C.muted,
                          children: AN
                            ? "An\xe1lisis \xb7 Agenda"
                            : "dia" === U
                              ? le === oe
                                ? "Hoy"
                                : le < oe
                                  ? ""
                                  : "Reservado"
                              : "semana" === U
                                ? "Semana de"
                                : "mes" === U
                                  ? "Mes"
                                  : "An\xe1lisis",
                        }),
                        (0, w.jsx)(x.T, {
                          w: "bold",
                          size: 24,
                          style: { letterSpacing: -0.5 },
                          children:
                            "dia" === U
                              ? `${f.DAYS[H.getDay()][0].toUpperCase() + f.DAYS[H.getDay()].slice(1)}, ${H.getDate()} de ${f.MONTHS[H.getMonth()]}`
                              : "semana" === U
                                ? `${ne.getDate()}\u2013${new Date(ne.getFullYear(), ne.getMonth(), ne.getDate() + 5).getDate()} ${f.MONTHS[new Date(ne.getFullYear(), ne.getMonth(), ne.getDate() + 5).getMonth()].slice(0, 3)}`
                                : "mes" === U
                                  ? `${f.MONTHS[H.getMonth()][0].toUpperCase() + f.MONTHS[H.getMonth()].slice(1)} ${H.getFullYear()}`
                                  : "trimestre" === U
                                    ? (() => {
                                        const q = 3 * Math.floor(H.getMonth() / 3);
                                        return `${f.MONTHS[q][0].toUpperCase() + f.MONTHS[q].slice(1)} \u2013 ${f.MONTHS[q + 2]} ${H.getFullYear()}`;
                                      })()
                                    : H.getFullYear() === new Date().getFullYear()
                                      ? `Lo que llevas de ${H.getFullYear()}`
                                      : `${H.getFullYear()}`,
                        }),
                      ],
                    }),
                  }),
                  A && !B
                    ? (0, w.jsx)(n.default, {
                        style: { flexDirection: "row", gap: 8, marginTop: 10 },
                        children: [
                          [!0, "Mi agenda"],
                          [!1, "Todo el equipo"],
                        ].map(([e, t]) =>
                          (0, w.jsx)(
                            l.default,
                            {
                              onPress: () => {
                                ((0, x.tap)(), _(e));
                              },
                              style: {
                                paddingHorizontal: 14,
                                paddingVertical: 7,
                                borderRadius: 999,
                                backgroundColor: I === e ? j.C.text : j.C.surface,
                              },
                              children: (0, w.jsx)(x.T, { w: "semibold", size: 13, color: I === e ? "#fff" : j.C.text, children: t }),
                            },
                            t,
                          ),
                        ),
                      })
                    : null,
                  !AN && "dia" === U ? (0, w.jsx)(LE9.ListaEspera, { fecha: H, huecos: he.filter((q) => "hueco" === q.kind) }) : null,
                  (0, w.jsx)(n.default, {
                    style: { flexDirection: "row", backgroundColor: j.C.surface, borderRadius: 12, padding: 3, marginTop: 12, ...j.shadow },
                    children: (AN ? ["mes", "trimestre", "ano"] : ["dia", "semana", "mes"]).map((e) =>
                      (0, w.jsx)(
                        l.default,
                        {
                          onPress: () => {
                            ((0, x.tap)(), J(e));
                          },
                          style: {
                            flex: 1,
                            paddingVertical: 8,
                            borderRadius: 9,
                            alignItems: "center",
                            backgroundColor: U === e ? j.C.brand : "transparent",
                          },
                          children: (0, w.jsx)(x.T, {
                            w: "semibold",
                            size: 13,
                            color: U === e ? "#fff" : j.C.muted,
                            children: { dia: "D\xeda", semana: "Semana", mes: "Mes", trimestre: "Trim.", ano: "A\xf1o" }[e],
                          }),
                        },
                        e,
                      ),
                    ),
                  }),
                  AN
                    ? null
                    : (0, w.jsxs)(n.default, {
                        style: {
                          flexDirection: "row",
                          backgroundColor: j.C.surface,
                          borderRadius: 14,
                          paddingVertical: 12,
                          marginTop: 10,
                          ...j.shadow,
                        },
                        children: [
                          ["Agenda llena", ye.ready && null != ye.stats?.fillPct ? `${Math.round(100 * (ye.stats.fillPct > 1 ? ye.stats.fillPct / 100 : ye.stats.fillPct))} %` : "\u2014"],
                          ["Horas libres", `${Math.round(be / 60)} h`],
                        ].map(([k1, v1], i1) =>
                          (0, w.jsxs)(
                            n.default,
                            {
                              style: { flex: 1, alignItems: "center", borderLeftWidth: i1 ? 1 : 0, borderColor: j.C.line },
                              children: [
                                (0, w.jsx)(x.T, { w: "bold", size: 20, children: v1 }),
                                (0, w.jsx)(x.T, { size: 12, color: j.C.muted, style: { marginTop: 1 }, children: k1 }),
                              ],
                            },
                            k1,
                          ),
                        ),
                      }),
                  "dia" !== U
                    ? (0, w.jsxs)(n.default, {
                        style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 10 },
                        children: [
                          (0, w.jsx)(l.default, {
                            onPress: () => ue(-1),
                            hitSlop: 10,
                            style: { paddingHorizontal: 8 },
                            children: (0, w.jsx)(x.T, { w: "bold", size: 20, color: j.C.faint, children: "\u2039" }),
                          }),
                          (0, w.jsx)(x.T, {
                            w: "semibold",
                            size: 13,
                            color: j.C.muted,
                            children: !0
                              ? ""
                              : "semana" === U
                                ? "Toca las flechas: semana anterior o siguiente"
                                : "mes" === U
                                  ? "Toca las flechas: mes anterior o siguiente"
                                  : "trimestre" === U
                                    ? "Trimestre anterior / siguiente"
                                    : "A\xf1o anterior / siguiente",
                          }),
                          (0, w.jsx)(l.default, {
                            onPress: () => ue(1),
                            hitSlop: 10,
                            style: { paddingHorizontal: 8 },
                            children: (0, w.jsx)(x.T, { w: "bold", size: 20, color: j.C.faint, children: "\u203a" }),
                          }),
                        ],
                      })
                    : null,
                  "dia" === U
                    ? (0, w.jsxs)(n.default, {
                        style: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12 },
                        children: [
                          (0, w.jsx)(l.default, {
                            onPress: () => {
                              ((0, x.tap)(), F(new Date(H.getFullYear(), H.getMonth(), H.getDate() - 7)));
                            },
                            hitSlop: 8,
                            children: (0, w.jsx)(x.T, { w: "bold", size: 20, color: j.C.faint, children: "\u2039" }),
                          }),
                          xe.map((e) => {
                            const t = (0, f.iso)(e),
                              r = t === le,
                              i = 0 === e.getDay();
                            return (0, w.jsxs)(
                              l.default,
                              {
                                onPress: () => {
                                  ((0, x.tap)(), F(e));
                                },
                                style: {
                                  flex: 1,
                                  alignItems: "center",
                                  paddingVertical: 8,
                                  borderRadius: 16,
                                  backgroundColor: r ? j.C.brand : j.C.surface,
                                  opacity: i ? 0.45 : 1,
                                  ...j.shadow,
                                },
                                children: [
                                  (0, w.jsx)(x.T, { size: 11, color: r ? "#fff" : j.C.muted, children: "DLMXJVS"[e.getDay()] }),
                                  (0, w.jsx)(x.T, { w: "bold", size: 17, color: r ? "#fff" : j.C.text, children: e.getDate() }),
                                  t !== oe || r
                                    ? null
                                    : (0, w.jsx)(n.default, {
                                        style: { width: 4, height: 4, borderRadius: 2, backgroundColor: j.C.brand, marginTop: 2 },
                                      }),
                                ],
                              },
                              t,
                            );
                          }),
                          (0, w.jsx)(l.default, {
                            onPress: () => {
                              ((0, x.tap)(), F(new Date(H.getFullYear(), H.getMonth(), H.getDate() + 7)));
                            },
                            hitSlop: 8,
                            children: (0, w.jsx)(x.T, { w: "bold", size: 20, color: j.C.faint, children: "\u203a" }),
                          }),
                        ],
                      })
                    : null,
                  AN
                    ? !B && ye.ready && se <= oe
                      ? (0, w.jsx)(p.AgendaFront, { s: ye.stats, idea: ye.idea, multiDay: !0 })
                      : null
                    : null,
                  (0, w.jsxs)(n.default, {
                    style: {
                      flexDirection: "row",
                      flexWrap: "wrap",
                      gap: 10,
                      marginTop: 10,
                      alignItems: "center",
                      display: "none",
                    },
                    children: [
                      [
                        ["Tratamiento", j.C.cabin],
                        ["Aparatolog\xeda", j.C.equip],
                        ["Comida", j.C.line],
                      ].map(([e, t]) =>
                        (0, w.jsxs)(
                          n.default,
                          {
                            style: { flexDirection: "row", alignItems: "center", gap: 4 },
                            children: [
                              (0, w.jsx)(n.default, { style: { width: 10, height: 10, borderRadius: 3, backgroundColor: t } }),
                              (0, w.jsx)(x.T, { size: 11, color: j.C.muted, children: e }),
                            ],
                          },
                          e,
                        ),
                      ),
                      (0, w.jsxs)(n.default, {
                        style: { flexDirection: "row", alignItems: "center", gap: 4 },
                        children: [
                          (0, w.jsx)(n.default, {
                            style: {
                              width: 10,
                              height: 10,
                              borderRadius: 3,
                              borderWidth: 1,
                              borderStyle: "dashed",
                              borderColor: j.C.midRing,
                            },
                          }),
                          (0, w.jsx)(x.T, { size: 11, color: j.C.muted, children: "Hueco" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              K || "dia" === U
                ? null
                : (0, w.jsxs)(n.default, {
                    style: { paddingHorizontal: 20 },
                    children: [
                      fe.length > 1
                        ? (0, w.jsx)(n.default, {
                            style: { flexDirection: "row", backgroundColor: j.C.surface, borderRadius: 12, padding: 3, marginTop: 12, ...j.shadow },
                            children: ["persona", "equipo"].map((e2) =>
                              (0, w.jsx)(
                                l.default,
                                {
                                  onPress: () => {
                                    ((0, x.tap)(), setVW(e2));
                                  },
                                  style: { flex: 1, paddingVertical: 8, borderRadius: 9, alignItems: "center", backgroundColor: VW === e2 ? j.C.text : "transparent" },
                                  children: (0, w.jsx)(x.T, {
                                    w: "semibold",
                                    size: 13,
                                    color: VW === e2 ? "#fff" : j.C.muted,
                                    children: "persona" === e2 ? "Por profesional" : "Todo el equipo",
                                  }),
                                },
                                e2,
                              ),
                            ),
                          })
                        : null,
                      "persona" === VW && fe.length > 1
                        ? (0, w.jsx)(o.default, {
                            horizontal: !0,
                            showsHorizontalScrollIndicator: !1,
                            style: { marginTop: 12, flexGrow: 0, flexShrink: 0, height: 44 },
                            contentContainerStyle: { gap: 8, alignItems: "center" },
                            children: fe.map((e2, t2) =>
                              (0, w.jsx)(
                                l.default,
                                {
                                  onPress: () => {
                                    ((0, x.tap)(), Z(t2));
                                  },
                                  style: {
                                    paddingHorizontal: 16,
                                    height: 38,
                                    justifyContent: "center",
                                    borderRadius: 19,
                                    backgroundColor: t2 === Q ? j.C.brand : j.C.surface,
                                    ...j.shadow,
                                  },
                                  children: (0, w.jsx)(x.T, { w: "semibold", size: 15, color: t2 === Q ? "#fff" : j.C.text, children: (0, y.firstName)(e2.name) }),
                                },
                                e2.id,
                              ),
                            ),
                          })
                        : null,
                      LEG(),
                    ],
                  }),
              K
                ? null
                : "mes" === U
                  ? (0, w.jsx)(v, { day: H, list: VWL, today: oe, onPick: ge })
                  : "semana" === U
                    ? (0, w.jsx)(S, { mon: ne, list: VWL, team: VWT, employees: z, today: oe, onPick: ge, onOpen: W })
                    : (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(n.default, {
                            style: {
                              flexDirection: "row",
                              backgroundColor: j.C.surface,
                              borderRadius: 12,
                              padding: 3,
                              marginHorizontal: 20,
                              marginTop: 12,
                              ...j.shadow,
                              display: fe.length > 1 ? "flex" : "none",
                            },
                            children: ["persona", "lista"].map((e) =>
                              (0, w.jsx)(
                                l.default,
                                {
                                  onPress: () => {
                                    ((0, x.tap)(), N(e));
                                  },
                                  style: {
                                    flex: 1,
                                    paddingVertical: 8,
                                    borderRadius: 9,
                                    alignItems: "center",
                                    backgroundColor: q === e ? j.C.text : "transparent",
                                  },
                                  children: (0, w.jsx)(x.T, {
                                    w: "semibold",
                                    size: 13,
                                    color: q === e ? "#fff" : j.C.muted,
                                    children: "persona" === e ? "Por profesional" : "Todo el equipo",
                                  }),
                                },
                                e,
                              ),
                            ),
                          }),
                          "persona" === q
                            ? (0, w.jsxs)(w.Fragment, {
                                children: [
                                  (0, w.jsx)(o.default, {
                                    horizontal: !0,
                                    showsHorizontalScrollIndicator: !1,
                                    style: { marginTop: 12, flexGrow: 0, flexShrink: 0, height: 44 },
                                    contentContainerStyle: { paddingHorizontal: 20, gap: 8, alignItems: "center" },
                                    children: fe.map((e, t) => {
                                      const r = t === Q,
                                        i = he.filter((t) => t.employee_id === e.id && "servicio" === t.kind).length;
                                      return (0, w.jsxs)(
                                        l.default,
                                        {
                                          onPress: () => {
                                            ((0, x.tap)(), ie(t));
                                          },
                                          style: {
                                            flexDirection: "row",
                                            alignItems: "center",
                                            gap: 6,
                                            paddingHorizontal: 16,
                                            height: 38,
                                            borderRadius: 19,
                                            backgroundColor: r ? j.C.brand : j.C.surface,
                                            ...j.shadow,
                                          },
                                          children: [
                                            (0, w.jsx)(x.T, {
                                              w: "semibold",
                                              size: 15,
                                              color: r ? "#fff" : j.C.text,
                                              children: (0, y.firstName)(e.name),
                                            }),
                                            (0, w.jsx)(n.default, {
                                              style: {
                                                minWidth: 20,
                                                height: 20,
                                                borderRadius: 12,
                                                backgroundColor: r ? "rgba(255,255,255,0.25)" : j.C.surface2,
                                                alignItems: "center",
                                                justifyContent: "center",
                                                paddingHorizontal: 5,
                                              },
                                              children: (0, w.jsx)(x.T, {
                                                w: "bold",
                                                size: 11,
                                                color: r ? "#fff" : j.C.muted,
                                                children: i,
                                              }),
                                            }),
                                          ],
                                        },
                                        e.id,
                                      );
                                    }),
                                  }),
                                  (0, w.jsx)(n.default, { style: { paddingHorizontal: 20 }, children: LEG() }),
                                  (0, w.jsx)(n.default, {
                                    style: { marginTop: 10, overflow: "hidden" },
                                    onLayout: (e) => te(e.nativeEvent.layout.width),
                                    children:
                                      ee > 0
                                        ? (0, w.jsx)(o.default, {
                                            ref: re,
                                            horizontal: !0,
                                            pagingEnabled: !0,
                                            showsHorizontalScrollIndicator: !1,
                                            onMomentumScrollEnd: (e) => Z(Math.round(e.nativeEvent.contentOffset.x / ee)),
                                            onScroll: (e) => {
                                              const t = Math.round(e.nativeEvent.contentOffset.x / ee);
                                              t !== Q && Z(t);
                                            },
                                            scrollEventThrottle: 64,
                                            children: fe.map((e) =>
                                              (0, w.jsx)(
                                                n.default,
                                                {
                                                  style: { width: ee, paddingBottom: 20, paddingRight: 16 },
                                                  children: (0, w.jsxs)(n.default, {
                                                    style: { flexDirection: "row" },
                                                    children: [
                                                      (0, w.jsx)(n.default, {
                                                        style: { width: 56, height: 924 },
                                                        children: Array.from({ length: 11 }, (e, t) =>
                                                          (0, w.jsxs)(
                                                            x.T,
                                                            {
                                                              size: 11,
                                                              color: j.C.faint,
                                                              style: { position: "absolute", top: t * D - 7, right: 0, paddingRight: 10 },
                                                              children: [T + t, ":00"],
                                                            },
                                                            t,
                                                          ),
                                                        ),
                                                      }),
                                                      (0, w.jsxs)(n.default, {
                                                        style: { flex: 1, height: 924 },
                                                        children: [
                                                          Array.from({ length: 11 }, (e, t) =>
                                                            (0, w.jsx)(
                                                              n.default,
                                                              {
                                                                style: {
                                                                  position: "absolute",
                                                                  left: 0,
                                                                  right: 0,
                                                                  top: t * D,
                                                                  height: 1,
                                                                  backgroundColor: j.C.line2,
                                                                },
                                                              },
                                                              t,
                                                            ),
                                                          ),
                                                          he
                                                            .filter((t) => t.employee_id === e.id && "venta" !== t.kind)
                                                            .map((e, t) => {
                                                              const r = "servicio" === e.kind && !!e.equipment,
                                                                i = (e.minutes / 60) * D - 4,
                                                                o =
                                                                  "comida" === e.kind
                                                                    ? j.C.surface2
                                                                    : "hueco" === e.kind
                                                                      ? "transparent"
                                                                      : r
                                                                        ? j.C.equip
                                                                        : j.C.cabin;
                                                              return (0, w.jsx)(
                                                                l.default,
                                                                {
                                                                  onPress: () => {
                                                                    ((0, x.tap)(), W(e));
                                                                  },
                                                                  style: {
                                                                    position: "absolute",
                                                                    left: 0,
                                                                    right: 0,
                                                                    top: Te(e.start) + 2,
                                                                    height: i,
                                                                    borderRadius: 16,
                                                                    backgroundColor: o,
                                                                    borderWidth: "hueco" === e.kind ? 1.5 : 0,
                                                                    borderStyle: "dashed",
                                                                    borderColor: j.C.midRing,
                                                                    padding: 12,
                                                                    flexDirection: "row",
                                                                    gap: 10,
                                                                  },
                                                                  children:
                                                                    "servicio" === e.kind
                                                                      ? (0, w.jsxs)(w.Fragment, {
                                                                          children: [
                                                                            (0, w.jsxs)(n.default, {
                                                                              style: { flex: 1 },
                                                                              children: [
                                                                                (0, w.jsx)(x.T, {
                                                                                  w: "bold",
                                                                                  size: 15,
                                                                                  color: "#fff",
                                                                                  numberOfLines: 1,
                                                                                  children: e.label,
                                                                                }),
                                                                                (0, w.jsxs)(x.T, {
                                                                                  size: 13,
                                                                                  color: "rgba(255,255,255,0.85)",
                                                                                  style: { marginTop: 2 },
                                                                                  children: [
                                                                                    e.start,
                                                                                    " \xb7 ",
                                                                                    e.minutes,
                                                                                    " min",
                                                                                    r ? " \xb7 con aparato" : "",
                                                                                    tipoC(e) ? " \xb7 \u26a0 tipo C en hora de alta demanda" : "",
                                                                                  ],
                                                                                }),
                                                                              ],
                                                                            }),
                                                                            (0, w.jsxs)(n.default, {
                                                                              style: { alignItems: "flex-end" },
                                                                              children: [
                                                                                (0, w.jsx)(x.T, {
                                                                                  w: "bold",
                                                                                  size: 15,
                                                                                  color: "#fff",
                                                                                  children: (0, y.eur)(e.price ?? 0),
                                                                                }),
                                                                                e.product
                                                                                  ? (0, w.jsx)(n.default, {
                                                                                      style: {
                                                                                        marginTop: 4,
                                                                                        backgroundColor: j.C.sale,
                                                                                        borderRadius: 999,
                                                                                        paddingHorizontal: 7,
                                                                                        paddingVertical: 2,
                                                                                      },
                                                                                      children: (0, w.jsx)(x.T, {
                                                                                        w: "bold",
                                                                                        size: 11,
                                                                                        color: "#3D2C1E",
                                                                                        children: "+ producto",
                                                                                      }),
                                                                                    })
                                                                                  : null,
                                                                              ],
                                                                            }),
                                                                          ],
                                                                        })
                                                                      : "comida" === e.kind
                                                                        ? (0, w.jsx)(x.T, {
                                                                            size: 13,
                                                                            color: j.C.muted,
                                                                            children: "Comida",
                                                                          })
                                                                        : (0, w.jsx)(n.default, {
                                                                            style: { flex: 1, flexDirection: "row", alignItems: "center" },
                                                                            children: (0, w.jsxs)(x.T, {
                                                                              w: "semibold",
                                                                              size: 13,
                                                                              color: ptIn(e.start, e.employee_id) || fvIn(e.start) ? j.C.brand : "ad" === hClase(e.start) ? j.C.up : "bd" === hClase(e.start) ? "#B7791F" : j.C.mid,
                                                                              style: { flex: 1 },
                                                                              children: ptIn(e.start, e.employee_id)
                                                                                ? ["Para Ti \xb7 ", e.start, " \xb7 ", ptIn(e.start, e.employee_id).oferta]
                                                                                : fvIn(e.start)
                                                                                ? ["Hueco con ventaja \xb7 ", e.start, " \xb7 ", fvIn(e.start).bono, " \u20ac"]
                                                                                : "ad" === hClase(e.start)
                                                                                ? ["Hueco \xb7 ", e.start, " \xb7 para los que m\xe1s dejan"]
                                                                                : "bd" === hClase(e.start)
                                                                                ? ["Hueco \xb7 ", e.start, " \xb7 para los que menos dejan"]
                                                                                : ["Hueco libre \xb7 ", e.start],
                                                                            }),
                                                                          }),
                                                                },
                                                                t,
                                                              );
                                                            }),
                                                          le === oe && we > 540 && we < 1200
                                                            ? (0, w.jsx)(n.default, {
                                                                style: {
                                                                  position: "absolute",
                                                                  left: -6,
                                                                  right: 0,
                                                                  top: ((we - 540) / 60) * D,
                                                                  height: 2,
                                                                  backgroundColor: j.C.low,
                                                                },
                                                                children: (0, w.jsx)(n.default, {
                                                                  style: {
                                                                    width: 8,
                                                                    height: 8,
                                                                    borderRadius: 4,
                                                                    backgroundColor: j.C.low,
                                                                    marginTop: -3,
                                                                  },
                                                                }),
                                                              })
                                                            : null,
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                },
                                                e.id,
                                              ),
                                            ),
                                          })
                                        : null,
                                  }),
                                ],
                              })
                            : (0, w.jsxs)(n.default, {
                                style: { marginTop: 0, paddingHorizontal: 20 },
                                children: [
                                  LEG(),
                                  (0, w.jsx)(n.default, { style: { height: 12 } }),
                                  [...he]
                                    .sort((e, t) => e.start.localeCompare(t.start) || e.employee_id.localeCompare(t.employee_id))
                                    .filter((e) => "comida" !== e.kind && "venta" !== e.kind)
                                    .map((e, t, r) => {
                                      const i = z.find((t) => t.id === e.employee_id),
                                        o = "servicio" === e.kind && !!e.equipment,
                                        a = (() => {
                                          const [t, r] = e.start.split(":").map(Number),
                                            i = 60 * t + r + e.minutes;
                                          return `${String(Math.floor(i / 60)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}`;
                                        })(),
                                        s = !t || r[t - 1].start.slice(0, 2) !== e.start.slice(0, 2);
                                      return (0, w.jsxs)(
                                        n.default,
                                        {
                                          children: [
                                            s
                                              ? (0, w.jsxs)(x.T, {
                                                  w: "bold",
                                                  size: 13,
                                                  color: j.C.muted,
                                                  style: { marginTop: t ? 16 : 0, marginBottom: 6 },
                                                  children: [e.start.slice(0, 2), ":00"],
                                                })
                                              : null,
                                            (0, w.jsxs)(l.default, {
                                              onPress: () => {
                                                ((0, x.tap)(), W(e));
                                              },
                                              style: {
                                                flexDirection: "row",
                                                alignItems: "center",
                                                gap: 12,
                                                backgroundColor: "hueco" === e.kind ? "transparent" : j.C.surface,
                                                borderRadius: 16,
                                                padding: 12,
                                                marginBottom: 8,
                                                borderWidth: "hueco" === e.kind ? 1.5 : 0,
                                                borderStyle: "dashed",
                                                borderColor: j.C.midRing,
                                                ...("hueco" === e.kind ? {} : j.shadow),
                                              },
                                              children: [
                                                (0, w.jsx)(n.default, {
                                                  style: {
                                                    width: 5,
                                                    alignSelf: "stretch",
                                                    borderRadius: 3,
                                                    backgroundColor: "hueco" === e.kind ? j.C.midRing : o ? j.C.equip : j.C.cabin,
                                                  },
                                                }),
                                                (0, w.jsxs)(n.default, {
                                                  style: { flex: 1 },
                                                  children: [
                                                    (0, w.jsx)(x.T, {
                                                      w: "bold",
                                                      size: 15,
                                                      numberOfLines: 1,
                                                      children: "hueco" === e.kind ? (ptIn(e.start, e.employee_id) ? `Para Ti \xb7 ${ptIn(e.start, e.employee_id).oferta}` : fvIn(e.start) ? `Hueco con ventaja \xb7 ${fvIn(e.start).bono} \u20ac` : "ad" === hClase(e.start) ? "Hueco \xb7 para los que m\xe1s dejan" : "bd" === hClase(e.start) ? "Hueco \xb7 para los que menos dejan" : "Hueco libre") : e.label,
                                                    }),
                                                    (0, w.jsxs)(x.T, {
                                                      size: 13,
                                                      color: j.C.muted,
                                                      style: { marginTop: 2 },
                                                      children: [
                                                        e.start,
                                                        "\u2013",
                                                        a,
                                                        " \xb7 ",
                                                        (0, y.firstName)(i?.name ?? ""),
                                                        o ? " \xb7 con aparato" : "",
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                "servicio" === e.kind
                                                  ? (0, w.jsxs)(n.default, {
                                                      style: { alignItems: "flex-end" },
                                                      children: [
                                                        (0, w.jsx)(x.T, { w: "bold", size: 15, children: (0, y.eur)(e.price ?? 0) }),
                                                        e.product
                                                          ? (0, w.jsx)(x.T, {
                                                              w: "bold",
                                                              size: 11,
                                                              color: j.C.sale,
                                                              children: "+ producto",
                                                            })
                                                          : null,
                                                      ],
                                                    })
                                                  : le >= oe
                                                    ? (0, w.jsx)(n.default, {
                                                        style: {
                                                          backgroundColor: j.C.text,
                                                          borderRadius: 999,
                                                          paddingHorizontal: 12,
                                                          paddingVertical: 7,
                                                        },
                                                        children: (0, w.jsx)(x.T, {
                                                          w: "bold",
                                                          size: 13,
                                                          color: "#fff",
                                                          children: "Llenar",
                                                        }),
                                                      })
                                                    : null,
                                              ],
                                            }),
                                          ],
                                        },
                                        t,
                                      );
                                    }),
                                  he.length
                                    ? null
                                    : (0, w.jsx)(x.T, {
                                        color: j.C.muted,
                                        style: { textAlign: "center", marginTop: 20 },
                                        children: "Cerrado o sin citas este d\xeda.",
                                      }),
                                ],
                              }),
                        ],
                      }),
            ],
          }),
          (0, w.jsxs)(i.default, {
            visible: !!O,
            transparent: !0,
            animationType: "slide",
            onRequestClose: () => W(null),
            children: [
              (0, w.jsx)(l.default, { style: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" }, onPress: () => W(null) }),
              O
                ? (() => {
                    const e = "servicio" === O.kind ? (0, m.apptCost)(O, pe) : null,
                      t = z.find((e) => e.id === O.employee_id);
                    return (0, w.jsxs)(n.default, {
                      style: {
                        backgroundColor: j.C.surface,
                        borderTopLeftRadius: 24,
                        borderTopRightRadius: 24,
                        padding: 20,
                        paddingBottom: 40,
                      },
                      children: [
                        (0, w.jsx)(n.default, {
                          style: {
                            alignSelf: "center",
                            width: 40,
                            height: 4,
                            borderRadius: 2,
                            backgroundColor: j.C.line,
                            marginBottom: 14,
                          },
                        }),
                        (0, w.jsx)(x.T, {
                          w: "bold",
                          size: 20,
                          children: "comida" === O.kind ? "Comida" : "hueco" === O.kind ? "Hueco sin cliente" : O.label,
                        }),
                        (0, w.jsxs)(x.T, {
                          size: 13,
                          color: j.C.muted,
                          style: { marginTop: 2 },
                          children: [
                            (0, y.firstName)(t?.name ?? ""),
                            " \xb7 ",
                            O.start,
                            " \xb7 ",
                            O.minutes,
                            " min",
                            O.equipment ? " \xb7 con aparato" : "",
                          ],
                        }),
                        e
                          ? (0, w.jsx)(n.default, {
                              style: { marginTop: 14 },
                              children: [
                                ["Precio", (0, y.eur)(O.price ?? 0), j.C.text],
                                ["Producto y tiempo", `\u2212 ${(0, y.eur)(e.product + e.time)}`, j.C.muted],
                                ["Te deja", (0, y.eur)(e.profit), e.profit >= 0 ? j.C.up : j.C.low],
                                ...(O.product ? [["+ producto vendido", (0, y.eur)(O.product), j.C.sale]] : []),
                              ].map(([e, t, r]) =>
                                (0, w.jsxs)(
                                  n.default,
                                  {
                                    style: {
                                      flexDirection: "row",
                                      justifyContent: "space-between",
                                      paddingVertical: 9,
                                      borderTopWidth: 1,
                                      borderColor: j.C.line2,
                                    },
                                    children: [
                                      (0, w.jsx)(x.T, { size: 15, color: j.C.muted, children: e }),
                                      (0, w.jsx)(x.T, { w: "bold", size: 15, color: r, children: t }),
                                    ],
                                  },
                                  e,
                                ),
                              ),
                            })
                          : "hueco" === O.kind
                            ? (0, w.jsxs)(x.T, {
                                size: 15,
                                color: j.C.muted,
                                style: { marginTop: 12 },
                                children: [O.minutes, " minutos sin cita."],
                              })
                            : (0, w.jsx)(x.T, {
                                size: 15,
                                color: j.C.muted,
                                style: { marginTop: 12 },
                                children: "La comida no cuenta como tiempo vendible.",
                              }),
                        A && O.employee_id === A.id && "servicio" === O.kind && O.date === oe
                          ? (0, w.jsx)(l.default, {
                              onPress: () => {
                                (0, x.tap)();
                                const e = O;
                                (W(null), V((0, b.chargeFromAppt)(e, 0, R)));
                              },
                              style: {
                                marginTop: 16,
                                backgroundColor: j.C.brand,
                                borderRadius: 999,
                                paddingVertical: 13,
                                alignItems: "center",
                              },
                              children: (0, w.jsx)(x.T, { w: "bold", size: 16, color: "#fff", children: "Cobrar esta cita" }),
                            })
                          : null,
                      ],
                    });
                  })()
                : null,
            ],
          }),
          A ? (0, w.jsx)(b.ChargeSheet, { empId: A.id, edit: E, setEdit: V }) : null,
        ],
      });
    }
    function S({ mon: e, list: t, team: r, today: i, onPick: o }) {
      const a = Array.from({ length: 6 }, (t, r) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + r)),
        s = (e) => {
          const [t, r] = e.split(":").map(Number);
          return 60 * (t - T) + r;
        },
        d = a.map((e) => {
          const r = (0, f.iso)(e),
            i = t.filter((e) => e.date === r);
          return {
            x: e,
            k: r,
            l: i,
            f: (0, f.fill)(i).pct,
            rev: i.filter((e) => "servicio" === e.kind || "venta" === e.kind).reduce((e, t) => e + (t.price ?? 0) + (t.product ?? 0), 0),
            gap: i.filter((e) => "hueco" === e.kind).reduce((e, t) => e + t.minutes, 0) / 60,
          };
        }),
        c = d.filter((e) => e.l.length),
        u = (c.filter((e) => e.k >= i).sort((e, t) => e.f - t.f)[0], [...c].sort((e, t) => t.f - e.f)[0], [T, 12, 15, 18, k]);
      return (0, w.jsxs)(n.default, {
        style: { marginTop: 12, paddingHorizontal: 20 },
        children: [
          (0, w.jsxs)(n.default, {
            style: { backgroundColor: j.C.surface, borderRadius: 20, paddingVertical: 8, ...j.shadow },
            children: [
              (0, w.jsxs)(n.default, {
                style: { flexDirection: "row", paddingHorizontal: 12, paddingTop: 4 },
                children: [
                  (0, w.jsx)(n.default, { style: { width: 46 } }),
                  (0, w.jsx)(n.default, {
                    style: { flex: 1, height: 14 },
                    children: u.map((e) =>
                      (0, w.jsxs)(
                        x.T,
                        {
                          size: 11,
                          color: j.C.faint,
                          style: {
                            position: "absolute",
                            left: ((60 * (e - T)) / 660) * 100 + "%",
                            marginLeft: e === k ? -16 : e === T ? 0 : -8,
                          },
                          children: [e, "h"],
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, w.jsx)(n.default, { style: { width: 62 } }),
                ],
              }),
              d.map(({ x: e, k: t, l: a, f: d, rev: c }) => {
                const u = !a.length,
                  h = t === i;
                return (0, w.jsxs)(
                  l.default,
                  {
                    onPress: () => !u && o(e),
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      borderTopWidth: 1,
                      borderColor: j.C.line2,
                      backgroundColor: h ? "#FBF3F5" : "transparent",
                      opacity: u ? 0.45 : 1,
                    },
                    children: [
                      (0, w.jsxs)(n.default, {
                        style: { width: 46 },
                        children: [
                          (0, w.jsx)(x.T, {
                            w: "semibold",
                            size: 11,
                            color: h ? j.C.brand : j.C.muted,
                            children: f.DAYS[e.getDay()].slice(0, 3).toUpperCase(),
                          }),
                          (0, w.jsx)(x.T, { w: "bold", size: 17, color: h ? j.C.brand : j.C.text, children: e.getDate() }),
                        ],
                      }),
                      (0, w.jsx)(n.default, {
                        style: { flex: 1, gap: 4 },
                        children: u
                          ? (0, w.jsx)(x.T, { size: 13, color: j.C.muted, children: "Cerrado" })
                          : r.map((e) =>
                              (0, w.jsx)(
                                n.default,
                                {
                                  style: {
                                    height: r.length > 3 ? 7 : 10,
                                    borderRadius: 3,
                                    backgroundColor: j.C.surface2,
                                    overflow: "hidden",
                                  },
                                  children: a
                                    .filter((t) => t.employee_id === e.id && "comida" !== t.kind && "venta" !== t.kind)
                                    .map((e, t) => {
                                      const r = (s(e.start) / 660) * 100,
                                        i = (e.minutes / 660) * 100;
                                      return (0, w.jsx)(
                                        n.default,
                                        {
                                          style: {
                                            position: "absolute",
                                            top: 0,
                                            bottom: 0,
                                            left: `${r}%`,
                                            width: `${i}%`,
                                            backgroundColor: "hueco" === e.kind ? "#F3C9D3" : e.equipment ? j.C.equip : j.C.cabin,
                                            borderRightWidth: 1,
                                            borderColor: "#fff",
                                          },
                                        },
                                        t,
                                      );
                                    }),
                                },
                                e.id,
                              ),
                            ),
                      }),
                      (0, w.jsx)(n.default, {
                        style: { width: 62, alignItems: "flex-end" },
                        children: u
                          ? null
                          : (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(x.T, { w: "bold", size: 13, children: (0, y.pct)(d) }),
                                (0, w.jsx)(x.T, { size: 11, color: j.C.muted, children: (0, y.eur)(c) }),
                              ],
                            }),
                      }),
                    ],
                  },
                  t,
                );
              }),
            ],
          }),
          (0, w.jsxs)(x.T, {
            size: 13,
            color: j.C.muted,
            style: { textAlign: "center", marginTop: 10 },
            children: [
              r.length > 1 ? `Cada l\xednea es una profesional (${r.map((e) => (0, y.firstName)(e.name)).join(", ")}). ` : "",
              "Toca un d\xeda para verlo entero.",
            ],
          }),
        ],
      });
    }
    function v({ day: e, list: t, today: r, onPick: i }) {
      const o = new Date(e.getFullYear(), e.getMonth(), 1),
        a = new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate(),
        s = (o.getDay() + 6) % 7,
        d = [...Array(s).fill(null), ...Array.from({ length: a }, (t, r) => new Date(e.getFullYear(), e.getMonth(), r + 1))];
      for (; d.length % 7;) d.push(null);
      (t.filter((e) => "servicio" === e.kind),
        t.filter((e) => "servicio" === e.kind || "venta" === e.kind).reduce((e, t) => e + (t.price ?? 0) + (t.product ?? 0), 0));
      return (0, w.jsx)(n.default, {
        style: { marginTop: 12, paddingHorizontal: 20 },
        children: (0, w.jsxs)(n.default, {
          style: { backgroundColor: j.C.surface, borderRadius: 20, padding: 12, ...j.shadow },
          children: [
            (0, w.jsx)(n.default, {
              style: { flexDirection: "row" },
              children: ["L", "M", "X", "J", "V", "S", "D"].map((e) =>
                (0, w.jsx)(
                  x.T,
                  { w: "semibold", size: 11, color: j.C.muted, style: { flex: 1, textAlign: "center", marginBottom: 6 }, children: e },
                  e,
                ),
              ),
            }),
            Array.from({ length: d.length / 7 }, (e, o) =>
              (0, w.jsx)(
                n.default,
                {
                  style: { flexDirection: "row", gap: 4, marginBottom: 4 },
                  children: d.slice(7 * o, 7 * o + 7).map((e, o) => {
                    if (!e) return (0, w.jsx)(n.default, { style: { flex: 1 } }, o);
                    const a = (0, f.iso)(e),
                      s = t.filter((e) => e.date === a),
                      d = s.filter((e) => "servicio" === e.kind).length,
                      c = (0, f.fill)(s).pct,
                      u = 0 === e.getDay() || (!s.length && a < r),
                      h = u ? "transparent" : c >= 90 ? j.C.cabin : c >= 75 ? "#C27B92" : c >= 50 ? "#E8C3CF" : "#F6E8ED",
                      p = !u && c >= 75 ? "#fff" : j.C.text;
                    return (0, w.jsxs)(
                      l.default,
                      {
                        onPress: () => !u && i(e),
                        style: {
                          flex: 1,
                          aspectRatio: 0.82,
                          borderRadius: 12,
                          backgroundColor: h,
                          padding: 5,
                          borderWidth: a === r ? 2 : 0,
                          borderColor: j.C.text,
                          opacity: u ? 0.4 : 1,
                        },
                        children: [
                          (0, w.jsx)(x.T, { w: "bold", size: 13, color: p, children: e.getDate() }),
                          !u && d ? (0, w.jsxs)(x.T, { size: 11, color: p, style: { marginTop: "auto" }, children: [d, " citas"] }) : null,
                        ],
                      },
                      o,
                    );
                  }),
                },
                o,
              ),
            ),
          ],
        }),
      });
    }
  },
  884,
  [11, 470, 194, 118, 26, 298, 290, 866, 885, 887, 870, 890, 895, 869, 296, 876, 909, 287, 896, 6, 897],
);
