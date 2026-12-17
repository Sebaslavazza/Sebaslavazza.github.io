__d(
  function (g, r, _i, a, _m, _e, d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return k;
        },
      }),
      r(d[0]));
    var s = e(r(d[1])),
      n = e(r(d[2])),
      o = e(r(d[3])),
      i = r(d[4]),
      t = r(d[5]),
      l = r(d[6]),
      c = r(d[7]),
      u = r(d[8]),
      p = r(d[9]);
    r(d[10]);
    var h = r(d[11]),
      m = r(d[12]),
      f = r(d[13]),
      x = r(d[14]),
      C = r(d[15]),
      b = r(d[16]),
      j = r(d[17]),
      y = r(d[18]),
      T = r(d[19]),
      w = r(d[20]),
      PA = r(d[21]);
    const z = {
        centro: "sliders",
        conexiones: "send",
        equipo: "team",
        servicios: "euro",
        gastos: "file",
        objetivos: "trend",
        avisos: "sliders",
      },
      I = {
        centro: ["centro"],
        conexiones: ["conexiones"],
        equipo: ["equipo"],
        servicios: ["servicios"],
        productos: ["productos"],
        aparatos: ["aparatos"],
        gastos: ["gastos"],
        objetivos: ["objetivo"],
        avisos: ["avisos"],
      };
    function k() {
      const e = (0, t.useRouter)(),
        { center: k, costs: v, fixed: P, connections: R } = (0, c.useCenter)(),
        B = (0, T.planInfo)(k),
        D = (0, h.useBigText)(),
        V = (0, x.useBio)(),
        { updateCenter: q } = (0, c.useCenter)(),
        E = (0, m.useRole)(),
        { employees: S } = (0, c.useCenter)(),
        H = "empleada" === E.kind ? S.find((e) => e.id === E.id) : null,
        L = (0, j.setupSteps)({ center: k, employees: S, costs: v, fixed: P, connections: R }),
        _ = (e) => (I[e] ?? [e]).some((e) => !L.find((s) => s.key === e)?.done),
        W = b.GUIDE.filter((e) => _(e.key)),
        $ = ({ q: e, children: s }) =>
          (0, w.jsxs)(h.Card, {
            style: { marginTop: 10, padding: 16 },
            children: [(0, w.jsx)(h.T, { w: "semibold", size: 15, children: e }), s],
          }),
        F = ({ on: e, onPress: n, disabled: i }) =>
          (0, w.jsx)(s.default, {
            disabled: i,
            onPress: () => {
              ((0, h.tap)(), n());
            },
            style: { flexDirection: "row", gap: 6, marginTop: 10, opacity: i ? 0.45 : 1 },
            children: [!0, !1].map((s) =>
              (0, w.jsx)(
                o.default,
                {
                  style: {
                    flex: 1,
                    paddingVertical: 9,
                    borderRadius: 12,
                    alignItems: "center",
                    backgroundColor: e === s ? y.C.brand : y.C.surface2,
                  },
                  children: (0, w.jsx)(h.T, { w: "semibold", size: 13, color: e === s ? "#fff" : y.C.text, children: s ? "S\xed" : "No" }),
                },
                String(s),
              ),
            ),
          });
      return (0, w.jsx)(l.SafeAreaView, {
        edges: ["top"],
        style: { flex: 1, backgroundColor: y.C.bg },
        children: (0, w.jsxs)(n.default, {
          contentContainerStyle: { padding: 16, paddingBottom: 120 },
          children: [
            (0, w.jsx)(h.T, { w: "bold", size: 34, style: { marginTop: 8 }, children: H ? "Yo" : "Mi centro" }),
            (0, w.jsx)(h.T, { size: 15, color: y.C.muted, style: { marginTop: 4 }, children: k?.name }),
            ...(H ? [] : (0, PA.pendientes)({ fixed: P }).mas).map((it) =>
              (0, w.jsxs)(
                s.default,
                {
                  onPress: () => {
                    ((0, h.tap)(), e.push(it.href));
                  },
                  style: {
                    marginTop: 16,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                    borderRadius: 20,
                    padding: 16,
                    backgroundColor: "#fff",
                    borderLeftWidth: 4,
                    borderColor: y.C.low,
                    ...y.shadow,
                  },
                  children: [
                    (0, w.jsxs)(o.default, {
                      style: { flex: 1 },
                      children: [
                        (0, w.jsx)(h.T, { w: "semibold", size: 11, color: y.C.low, style: { letterSpacing: 1.2 }, children: "PENDIENTE" }),
                        (0, w.jsx)(h.T, { w: "bold", size: 16, style: { marginTop: 4 }, children: it.titulo }),
                        (0, w.jsx)(h.T, { size: 13, color: y.C.muted, style: { marginTop: 2 }, children: it.detalle }),
                      ],
                    }),
                    (0, w.jsx)(o.default, {
                      style: { backgroundColor: y.C.low, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
                      children: (0, w.jsx)(h.T, { w: "bold", size: 13, color: "#fff", children: it.boton }),
                    }),
                  ],
                },
                it.key,
              ),
            ),
            H
              ? null
              : (0, w.jsxs)(s.default, {
                  onPress: () => {
                    (0, h.tap)();
                    const s = W[0] ?? b.GUIDE[0];
                    e.push(`${s.href}?guia=1`);
                  },
                  style: {
                    marginTop: 16,
                    borderRadius: 20,
                    padding: 16,
                    backgroundColor: W.length ? "#FBE9EC" : y.C.upBg,
                    borderWidth: 1.5,
                    borderColor: W.length ? y.C.low : y.C.upBg,
                  },
                  children: [
                    (0, w.jsx)(h.T, {
                      w: "bold",
                      size: 17,
                      color: W.length ? y.C.low : y.C.up,
                      children: W.length
                        ? "Completa tu centro \xb7 " + (1 === W.length ? "falta 1 paso" : `faltan ${W.length} pasos`)
                        : "Tu centro est\xe1 configurado \u2713",
                    }),
                    (0, w.jsx)(h.T, {
                      w: W.length ? "bold" : "regular",
                      size: 13,
                      color: W.length ? y.C.low : y.C.text,
                      style: { marginTop: 4 },
                      children: W.length
                        ? "Hasta que no est\xe9n todos los datos, no podr\xe1s empezar a trabajar con la app."
                        : "Puedes repasar la configuraci\xf3n paso a paso cuando quieras.",
                    }),
                    W.length
                      ? (0, w.jsxs)(h.T, {
                          size: 13,
                          style: { marginTop: 4 },
                          children: ["Falta: ", W.map((e) => e.title.toLowerCase()).join(", "), "."],
                        })
                      : null,
                    (0, w.jsx)(o.default, {
                      style: {
                        alignSelf: "flex-start",
                        marginTop: 10,
                        backgroundColor: W.length ? y.C.low : y.C.up,
                        borderRadius: 999,
                        paddingHorizontal: 16,
                        paddingVertical: 8,
                      },
                      children: (0, w.jsx)(h.T, {
                        w: "bold",
                        size: 13,
                        color: "#fff",
                        children: W.length ? "Seguir donde lo dej\xe9" : "Repasar paso a paso",
                      }),
                    }),
                  ],
                }),
            H
              ? null
              : (0, w.jsxs)(o.default, {
                  children: [
                    (0, w.jsxs)(s.default, {
                      onPress: () => {
                        ((0, h.tap)(), e.push("/plan"));
                      },
                      style: ({ pressed: e }) => ({
                        marginTop: 12,
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 12,
                        backgroundColor: e ? y.C.surface2 : y.C.surface,
                        borderRadius: 20,
                        paddingHorizontal: 16,
                        paddingVertical: 13,
                        borderWidth: B.urgent ? 1.5 : 0,
                        borderColor: y.C.low,
                      }),
                      children: [
                        (0, w.jsx)(o.default, {
                          style: {
                            width: 36,
                            height: 36,
                            borderRadius: 12,
                            backgroundColor: B.urgent ? "#FBE9EC" : y.C.brandTint,
                            alignItems: "center",
                            justifyContent: "center",
                          },
                          children: (0, w.jsx)(C.Icon, { name: "euro", color: B.urgent ? y.C.low : y.C.brand, size: 18 }),
                        }),
                        (0, w.jsxs)(o.default, {
                          style: { flex: 1 },
                          children: [
                            (0, w.jsx)(h.T, { w: "semibold", size: 15, children: "Tu plan" }),
                            (0, w.jsx)(h.T, { size: 13, color: B.urgent ? y.C.low : y.C.muted, children: B.title }),
                          ],
                        }),
                        (0, w.jsx)(C.Icon, { name: "chev", color: y.C.faint, size: 18 }),
                      ],
                    }),
                    (0, w.jsx)(h.T, {
                      w: "semibold",
                      size: 13,
                      color: y.C.muted,
                      style: { marginTop: 18, marginBottom: 8, marginLeft: 4 },
                      children: "Tu centro",
                    }),
                    (0, w.jsx)(h.Card, {
                      style: { paddingVertical: 2 },
                      children: b.GUIDE.map((n, i) =>
                        (0, w.jsxs)(
                          s.default,
                          {
                            onPress: () => e.push(n.href),
                            style: ({ pressed: e }) => ({
                              flexDirection: "row",
                              gap: 12,
                              alignItems: "center",
                              paddingHorizontal: 16,
                              paddingVertical: 13,
                              borderTopWidth: i ? 1 : 0,
                              borderColor: y.C.line2,
                              backgroundColor: e ? y.C.surface2 : "transparent",
                            }),
                            children: [
                              (0, w.jsx)(o.default, {
                                style: {
                                  width: 36,
                                  height: 36,
                                  borderRadius: 12,
                                  backgroundColor: y.C.brandTint,
                                  alignItems: "center",
                                  justifyContent: "center",
                                },
                                children: (0, w.jsx)(C.Icon, { name: z[n.key], color: y.C.brand, size: 18 }),
                              }),
                              (0, w.jsxs)(o.default, {
                                style: { flex: 1 },
                                children: [
                                  (0, w.jsx)(h.T, { w: "semibold", size: 15, children: n.title }),
                                  (0, w.jsx)(h.T, { size: 13, color: y.C.muted, children: n.sub }),
                                ],
                              }),
                              _(n.key)
                                ? (0, w.jsx)(o.default, { style: { width: 9, height: 9, borderRadius: 5, backgroundColor: y.C.low } })
                                : null,
                              (0, w.jsx)(C.Icon, { name: "chev", color: y.C.faint, size: 18 }),
                            ],
                          },
                          n.key,
                        ),
                      ).concat([
                        (0, w.jsxs)(
                          s.default,
                          {
                            onPress: () => e.push("/datos"),
                            style: ({ pressed: e }) => ({
                              flexDirection: "row",
                              gap: 12,
                              alignItems: "center",
                              paddingHorizontal: 16,
                              paddingVertical: 13,
                              borderTopWidth: 1,
                              borderColor: y.C.line2,
                              backgroundColor: e ? y.C.surface2 : "transparent",
                            }),
                            children: [
                              (0, w.jsx)(o.default, {
                                style: { width: 36, height: 36, borderRadius: 12, backgroundColor: y.C.brandTint, alignItems: "center", justifyContent: "center" },
                                children: (0, w.jsx)(h.T, { w: "bold", size: 16, color: y.C.brand, children: "\u21ea" }),
                              }),
                              (0, w.jsxs)(o.default, {
                                style: { flex: 1 },
                                children: [
                                  (0, w.jsx)(h.T, { w: "semibold", size: 15, children: "Subir datos" }),
                                  (0, w.jsx)(h.T, { size: 13, color: y.C.muted, children: "Ventas, n\xf3minas y facturas, tambi\xe9n con una foto" }),
                                ],
                              }),
                              (0, w.jsx)(C.Icon, { name: "chev", color: y.C.faint, size: 18 }),
                            ],
                          },
                          "datos",
                        ),
                      ]),
                    }),
                    (0, w.jsx)(h.T, {
                      w: "semibold",
                      size: 13,
                      color: y.C.muted,
                      style: { marginTop: 18, marginBottom: 8, marginLeft: 4 },
                      children: "Tu equipo",
                    }),
                    (0, w.jsxs)(h.Card, {
                      style: { paddingVertical: 2 },
                      children: [
                        (0, w.jsxs)(s.default, {
                          onPress: () => e.push("/ausencias"),
                          style: ({ pressed: e }) => ({
                            flexDirection: "row",
                            gap: 12,
                            alignItems: "center",
                            paddingHorizontal: 16,
                            paddingVertical: 13,
                            opacity: e ? 0.6 : 1,
                          }),
                          children: [
                            (0, w.jsx)(o.default, {
                              style: {
                                width: 36,
                                height: 36,
                                borderRadius: 12,
                                backgroundColor: y.C.brandTint,
                                alignItems: "center",
                                justifyContent: "center",
                              },
                              children: (0, w.jsx)(C.Icon, { name: "clock", color: y.C.brand, size: 18 }),
                            }),
                            (0, w.jsxs)(o.default, {
                              style: { flex: 1 },
                              children: [
                                (0, w.jsx)(h.T, { w: "semibold", size: 15, children: "Ausencias" }),
                                (0, w.jsx)(h.T, { size: 13, color: y.C.muted, children: "Vacaciones, bajas, permisos y formaci\xf3n" }),
                              ],
                            }),
                            (0, w.jsx)(C.Icon, { name: "chev", color: y.C.faint, size: 18 }),
                          ],
                        }),
                        (() => {
                          const n = (0, m.lastPreview)(),
                            i = S.find((e) => e.id === n) ?? S[0];
                          return i
                            ? (0, w.jsxs)(s.default, {
                                onPress: () => {
                                  ((0, h.tap)(), (0, m.setRole)({ kind: "empleada", id: i.id, preview: !0 }), e.replace("/"));
                                },
                                style: ({ pressed: e }) => ({
                                  flexDirection: "row",
                                  gap: 12,
                                  alignItems: "center",
                                  paddingHorizontal: 16,
                                  paddingVertical: 13,
                                  borderTopWidth: 1,
                                  borderColor: y.C.line2,
                                  opacity: e ? 0.6 : 1,
                                }),
                                children: [
                                  (0, w.jsx)(o.default, {
                                    style: {
                                      width: 36,
                                      height: 36,
                                      borderRadius: 12,
                                      backgroundColor: y.C.brandTint,
                                      alignItems: "center",
                                      justifyContent: "center",
                                    },
                                    children: (0, w.jsx)(C.Icon, { name: "team", color: y.C.brand, size: 18 }),
                                  }),
                                  (0, w.jsxs)(o.default, {
                                    style: { flex: 1 },
                                    children: [
                                      (0, w.jsxs)(h.T, {
                                        w: "semibold",
                                        size: 15,
                                        children: ["Ver la app como ", (0, f.firstName)(i.name)],
                                      }),
                                      (0, w.jsx)(h.T, { size: 13, color: y.C.muted, children: "Lo que ve tu equipo al entrar" }),
                                    ],
                                  }),
                                  (0, w.jsx)(C.Icon, { name: "chev", color: y.C.faint, size: 18 }),
                                ],
                              })
                            : null;
                        })(),
                      ],
                    }),
                  ],
                }),
            (0, w.jsx)(h.T, {
              w: "semibold",
              size: 13,
              color: y.C.muted,
              style: { marginTop: 18, marginLeft: 4 },
              children: "Tus preferencias",
            }),
            (0, w.jsx)($, {
              q: "\xbfQu\xe9 tama\xf1o de letra prefieres?",
              children: (0, w.jsx)(o.default, {
                style: { flexDirection: "row", gap: 6, marginTop: 10 },
                children: [
                  [!1, "Normal", 15],
                  [!0, "Grande", 19],
                ].map(([e, n, o]) =>
                  (0, w.jsx)(
                    s.default,
                    {
                      onPress: () => {
                        ((0, h.tap)(), (0, h.setBigText)(e));
                      },
                      style: {
                        flex: 1,
                        height: 44,
                        borderRadius: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: D === e ? y.C.brand : y.C.surface2,
                      },
                      children: (0, w.jsx)(h.T, {
                        w: "bold",
                        size: o,
                        color: D === e ? "#fff" : y.C.text,
                        style: { fontSize: o },
                        children: n,
                      }),
                    },
                    String(e),
                  ),
                ),
              }),
            }),
            (0, w.jsxs)($, {
              q: `\xbfPrefieres entrar con ${V.info.kind ?? "Face ID o huella"}?`,
              children: [
                (0, w.jsx)(F, {
                  on: V.on,
                  disabled: !V.info.available,
                  onPress: async () => {
                    V.on
                      ? await (0, x.setBioEnabled)(!1)
                      : (await (0, x.bioCheck)(`Activa ${V.info.kind}`)) && (await (0, x.setBioEnabled)(!0));
                  },
                }),
                V.info.available
                  ? null
                  : (0, w.jsx)(h.T, {
                      size: 13,
                      color: y.C.muted,
                      style: { marginTop: 6 },
                      children: "Disponible en la app instalada en el m\xf3vil.",
                    }),
              ],
            }),
            H
              ? (0, w.jsxs)(h.Card, {
                  style: { marginTop: 16, padding: 16 },
                  children: [
                    (0, w.jsx)(h.T, { w: "bold", size: 15, children: H.name }),
                    (0, w.jsxs)(h.T, {
                      size: 13,
                      color: y.C.muted,
                      style: { marginTop: 2 },
                      children: ["Puedes apuntar tus cobros. Lo dem\xe1s lo decide ", k?.name ?? "tu centro", "."],
                    }),
                  ],
                })
              : null,
            [].map(([n, i]) =>
              (0, w.jsxs)(
                o.default,
                {
                  children: [
                    (0, w.jsx)(h.T, {
                      w: "semibold",
                      size: 13,
                      color: y.C.muted,
                      style: { marginTop: 18, marginBottom: 8, marginLeft: 4 },
                      children: n,
                    }),
                    (0, w.jsx)(h.Card, {
                      style: { paddingVertical: 2 },
                      children: i.map(([n, i, t, l], c) =>
                        (0, w.jsxs)(
                          s.default,
                          {
                            onPress: () => e.push(n),
                            style: ({ pressed: e }) => ({
                              flexDirection: "row",
                              gap: 12,
                              alignItems: "center",
                              paddingHorizontal: 16,
                              paddingVertical: 13,
                              borderTopWidth: c ? 1 : 0,
                              borderColor: y.C.line2,
                              backgroundColor: e ? y.C.surface2 : "transparent",
                            }),
                            children: [
                              (0, w.jsx)(o.default, {
                                style: {
                                  width: 36,
                                  height: 36,
                                  borderRadius: 12,
                                  backgroundColor: y.C.brandTint,
                                  alignItems: "center",
                                  justifyContent: "center",
                                },
                                children: (0, w.jsx)(C.Icon, { name: i, color: y.C.brand, size: 18 }),
                              }),
                              (0, w.jsxs)(o.default, {
                                style: { flex: 1 },
                                children: [
                                  (0, w.jsx)(h.T, { w: "semibold", size: 15, children: t }),
                                  (0, w.jsx)(h.T, { size: 13, color: y.C.muted, children: l }),
                                ],
                              }),
                              (0, w.jsx)(C.Icon, { name: "chev", color: y.C.faint, size: 18 }),
                            ],
                          },
                          t,
                        ),
                      ),
                    }),
                  ],
                },
                n,
              ),
            ),
            u.DEMO
              ? (0, w.jsx)(s.default, {
                  onPress: () =>
                    (0, i.alert)("Empezar de cero", "Se borra todo lo que has a\xf1adido en esta prueba.", [
                      { text: "Cancelar", style: "cancel" },
                      {
                        text: "Borrar",
                        style: "destructive",
                        onPress: () => {
                          (0, p.resetDemo)();
                          const e = window.location.pathname.split("/")[1];
                          window.location.replace(["app", "propuesta"].includes(e) ? `/${e}/` : "/");
                        },
                      },
                    ]),
                  style: { alignItems: "center", padding: 16 },
                  children: (0, w.jsx)(h.T, { w: "semibold", size: 15, color: y.C.low, children: "Empezar la prueba de cero" }),
                })
              : (0, w.jsx)(s.default, {
                  onPress: () => u.supabase.auth.signOut(),
                  style: { alignItems: "center", padding: 16 },
                  children: (0, w.jsx)(h.T, { w: "semibold", size: 15, color: y.C.muted, children: "Cerrar sesi\xf3n" }),
                }),
          ],
        }),
      });
    }
  },
  921,
  [11, 194, 118, 26, 922, 298, 290, 866, 201, 258, 20, 296, 876, 896, 923, 882, 929, 877, 287, 918, 6, 919],
);
