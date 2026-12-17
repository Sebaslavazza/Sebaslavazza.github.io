__d(
  function (_g, _r, _i, a, m, _e, _d) {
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
    var n = _r(_d[0]),
      o = e(_r(_d[1]));
    _r(_d[2]);
    var l = e(_r(_d[3])),
      r = e(_r(_d[4])),
      t = e(_r(_d[5])),
      s = e(_r(_d[6]));
    (_r(_d[7]), _r(_d[8]));
    var i = _r(_d[9]),
      d = _r(_d[10]),
      c = _r(_d[11]),
      u = _r(_d[12]),
      p = _r(_d[13]),
      g = _r(_d[14]),
      f = _r(_d[15]),
      x = _r(_d[16]),
      h = _r(_d[17]),
      b = _r(_d[18]),
      j = _r(_d[19]),
      C = _r(_d[20]),
      T = _r(_d[21]),
      y = _r(_d[22]);
    const k = {
        fontSize: 16,
        color: p.C.text,
        backgroundColor: p.C.surface2,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
      },
      w = ["name", "ref", "cost", "price", "stock", "format", "kind"];
    function z() {
      const e = (0, h.useGuide)("productos"),
        { center: z, updateCenter: v } = (0, c.useCenter)(),
        R = z?.products ?? [],
        [P, V] = (0, n.useState)("venta"),
        [S, D] = (0, n.useState)(""),
        [B, H] = (0, n.useState)(null),
        [L, $] = (0, n.useState)(null),
        [q, I] = (0, n.useState)(!1),
        [A, E] = (0, n.useState)(null),
        F = (0, d.useRouter)(),
        O = z?.stock_counted_on,
        _ =
          R.length > 0 &&
          (!O || Date.now() - new Date(O).getTime() > 31536e6) &&
          11 === new Date().getMonth() &&
          new Date().getDate() >= 20,
        [N, M] = (0, n.useState)(!1),
        [G, W] = (0, n.useState)({}),
        [U, Q] = (0, n.useState)(null),
        Y = (0, n.useMemo)(() => {
          const e = S.trim().toLowerCase();
          return R.filter((n) => n.kind === P && (!e || n.name.toLowerCase().includes(e) || (n.ref ?? "").toLowerCase().includes(e)));
        }, [R, P, S]),
        J = (e) => R.filter((n) => n.kind === e).length,
        K = R.filter((e) => "venta" === e.kind && null == e.price).length,
        X = R.filter((e) => null == e.cost).length,
        Z = async (e, n) => {
          try {
            (await v({ products: e }), n && (0, x.saved)(n));
          } catch (e) {
            (0, f.alert)("No se pudo guardar", e?.message ?? "");
          }
        },
        ee = async (e, n) => {
          const o = (0, T.mergeProducts)(R, e);
          await Z(o.list, `${n}: ${o.added} a\xf1adidos${o.updated ? `, ${o.updated} actualizados` : ""}`);
        },
        ne = L ? (0, T.toProducts)(L.data, L.map, L.kind) : [],
        oe = (e) =>
          $((n) => {
            if (!n) return n;
            const o = [-1, ...n.headers.map((e, n) => n)],
              l = o[(o.indexOf(n.map[e]) + 1) % o.length];
            return { ...n, map: { ...n.map, [e]: l } };
          });
      return (0, y.jsxs)(i.SafeAreaView, {
        style: { flex: 1, backgroundColor: p.C.bg },
        children: [
          (0, y.jsxs)(r.default, {
            contentContainerStyle: { padding: 16, paddingBottom: 40 },
            children: [
              (0, y.jsx)(b.GuideTop, { g: e }),
              (0, y.jsx)(u.BackHeader, {
                below: (0, y.jsx)(b.GuidePrev, { g: e }),
                title: "Tus productos",
                sub: "Informaci\xf3n esencial para calcular m\xe1rgenes y escandallos.",
              }),
              (0, y.jsx)(s.default, {
                style: { flexDirection: "row", backgroundColor: p.C.line, borderRadius: 12, padding: 3, gap: 2 },
                children: ["venta", "cabina"].map((e) =>
                  (0, y.jsx)(
                    l.default,
                    {
                      onPress: () => {
                        ((0, u.tap)(), V(e));
                      },
                      style: {
                        flex: 1,
                        paddingVertical: 9,
                        borderRadius: 10,
                        alignItems: "center",
                        backgroundColor: P === e ? p.C.surface : "transparent",
                      },
                      children: (0, y.jsxs)(u.T, {
                        w: "semibold",
                        size: 15,
                        color: P === e ? p.C.text : p.C.muted,
                        children: ["venta" === e ? "De venta" : "De cabina", " (", J(e), ")"],
                      }),
                    },
                    e,
                  ),
                ),
              }),
              R.length
                ? (0, y.jsxs)(y.Fragment, {
                    children: [
                      K || X
                        ? (0, y.jsxs)(u.T, {
                            size: 13,
                            color: p.C.low,
                            style: { marginTop: 10, marginLeft: 4 },
                            children: [
                              [X ? `${X} sin coste` : "", K ? `${K} de venta sin PVPR` : ""].filter(Boolean).join(" \xb7 "),
                              ". T\xf3calos para completarlos.",
                            ],
                          })
                        : null,
                      "venta" === P && R.some((e) => "venta" === e.kind && e.price)
                        ? (0, y.jsxs)(s.default, {
                            style: {
                              flexDirection: "row",
                              justifyContent: "space-between",
                              backgroundColor: p.C.surface,
                              borderRadius: 14,
                              paddingHorizontal: 16,
                              paddingVertical: 12,
                              marginTop: 10,
                            },
                            children: [
                              (0, y.jsx)(u.T, { w: "medium", size: 15, children: "PVPR medio" }),
                              (0, y.jsx)(u.T, { w: "bold", size: 15, children: (0, g.eur2)((0, C.pvprMedio)(z)) }),
                            ],
                          })
                        : null,
                      (0, y.jsx)(t.default, {
                        value: S,
                        onChangeText: D,
                        placeholder: "Busca por nombre o referencia",
                        style: [k, { marginTop: 10, backgroundColor: p.C.surface }],
                      }),
                      (0, y.jsxs)(u.Card, {
                        style: { paddingHorizontal: 16, paddingVertical: 2, marginTop: 10 },
                        children: [
                          Y.slice(0, 60).map((e, n) =>
                            (0, y.jsxs)(
                              l.default,
                              {
                                onPress: () => {
                                  ((0, u.tap)(), H(e));
                                },
                                style: {
                                  flexDirection: "row",
                                  alignItems: "center",
                                  paddingVertical: 11,
                                  borderTopWidth: n ? 1 : 0,
                                  borderColor: p.C.line2,
                                  gap: 10,
                                },
                                children: [
                                  (0, y.jsxs)(s.default, {
                                    style: { flex: 1 },
                                    children: [
                                      (0, y.jsx)(u.T, { w: "semibold", size: 15, numberOfLines: 1, children: e.name }),
                                      (0, y.jsx)(u.T, {
                                        size: 12,
                                        color: p.C.muted,
                                        numberOfLines: 1,
                                        children: [e.ref, e.format].filter(Boolean).join(" \xb7 ") || "\u2014",
                                      }),
                                    ],
                                  }),
                                  (0, y.jsxs)(s.default, {
                                    style: { alignItems: "flex-end" },
                                    children: [
                                      (0, y.jsxs)(u.T, {
                                        size: 13,
                                        color: null == e.cost ? p.C.low : p.C.text,
                                        children: [
                                          null == e.cost ? "Falta coste" : (0, g.eur2)(e.cost),
                                          "venta" === e.kind ? ` \u2192 ${null == e.price ? "?" : (0, g.eur2)(e.price)}` : "",
                                        ],
                                      }),
                                      null != e.stock
                                        ? (0, y.jsxs)(u.T, {
                                            size: 12,
                                            color: e.stock <= 2 ? p.C.low : p.C.muted,
                                            children: [e.stock, " uds"],
                                          })
                                        : null,
                                    ],
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                          Y.length
                            ? null
                            : (0, y.jsx)(u.T, {
                                size: 13,
                                color: p.C.muted,
                                style: { paddingVertical: 12 },
                                children: S ? "No hay ninguno con ese nombre." : `A\xfan no hay productos de ${P}.`,
                              }),
                          Y.length > 60
                            ? (0, y.jsxs)(u.T, {
                                size: 12,
                                color: p.C.muted,
                                style: { paddingVertical: 10 },
                                children: ["Y ", Y.length - 60, " m\xe1s: usa el buscador."],
                              })
                            : null,
                        ],
                      }),
                    ],
                  })
                : (0, y.jsx)(u.T, {
                    size: 14,
                    color: p.C.muted,
                    style: { marginTop: 12, marginLeft: 4, lineHeight: 20 },
                    children: "A\xfan no tienes productos. Elige abajo la forma m\xe1s c\xf3moda de cargarlos.",
                  }),
              R.length
                ? (0, y.jsxs)(y.Fragment, {
                    children: [
                      _
                        ? (0, y.jsxs)(l.default, {
                            onPress: () => {
                              ((0, u.tap)(), W(Object.fromEntries(R.map((e) => [e.id, e.stock ?? 0]))), M(!0));
                            },
                            style: { marginTop: 14, backgroundColor: "#FBEAEA", borderRadius: 16, padding: 14 },
                            children: [
                              (0, y.jsx)(u.T, { w: "bold", size: 15, color: p.C.low, children: "Toca el recuento anual de stock" }),
                              (0, y.jsx)(u.T, {
                                size: 13,
                                color: p.C.muted,
                                style: { marginTop: 2 },
                                children: "Una vez al a\xf1o: revisa las unidades que calcula Rentia y corrige las que no cuadren.",
                              }),
                            ],
                          })
                        : null,
                      (0, y.jsxs)(s.default, {
                        style: { flexDirection: "row", gap: 8, marginTop: 14 },
                        children: [
                          (0, y.jsx)(l.default, {
                            onPress: () => {
                              ((0, u.tap)(), F.push("/compras"));
                            },
                            style: { flex: 1, backgroundColor: p.C.brand, borderRadius: 999, paddingVertical: 11, alignItems: "center" },
                            children: (0, y.jsx)(u.T, { w: "semibold", size: 14, color: "#fff", children: "Registrar una compra" }),
                          }),
                          (0, y.jsx)(l.default, {
                            onPress: () => {
                              ((0, u.tap)(), W(Object.fromEntries(R.map((e) => [e.id, e.stock ?? 0]))), M(!0));
                            },
                            style: {
                              flex: 1,
                              backgroundColor: "#fff",
                              borderRadius: 999,
                              paddingVertical: 11,
                              alignItems: "center",
                              borderWidth: 1,
                              borderColor: p.C.line,
                            },
                            children: (0, y.jsx)(u.T, { w: "semibold", size: 14, children: "Recuento de stock" }),
                          }),
                        ],
                      }),
                      (0, y.jsx)(u.T, {
                        size: 12,
                        color: p.C.muted,
                        style: { marginTop: 6, marginLeft: 4, lineHeight: 17 },
                        children: "El stock se lleva solo: baja con cada venta del cobro y sube con cada compra.",
                      }),
                    ],
                  })
                : null,
              (0, y.jsx)(u.T, {
                w: "bold",
                size: 17,
                style: { marginTop: 22, marginBottom: 8, marginLeft: 4 },
                children: "A\xf1adir productos",
              }),
              [
                [
                  "Haz foto de tus facturas",
                  "Haz fotos de las facturas de compra de este a\xf1o o sube los PDF. Rentia crea tu cat\xe1logo y tus compras; t\xfa solo pones cu\xe1ntos te quedan y a qu\xe9 precio los vendes.",
                  "Hacer fotos de las facturas",
                  () => F.push("/facturas"),
                ],
                [
                  "Uno a uno",
                  "Si tienes pocos o te falta alguno.",
                  "A\xf1adir un producto",
                  () => H({ id: (0, T.uid)(), kind: P, name: "", cost: null, price: null, stock: null }),
                ],
              ].map(([e, n, o, r]) =>
                (0, y.jsxs)(
                  u.Card,
                  {
                    style: { padding: 16, marginBottom: 10 },
                    children: [
                      (0, y.jsx)(u.T, { w: "bold", size: 16, children: e }),
                      (0, y.jsx)(u.T, { size: 13, color: p.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: n }),
                      (0, y.jsx)(l.default, {
                        onPress: () => {
                          ((0, u.tap)(), r());
                        },
                        style: {
                          alignSelf: "flex-start",
                          marginTop: 12,
                          backgroundColor: p.C.brand,
                          borderRadius: 999,
                          paddingHorizontal: 16,
                          paddingVertical: 9,
                        },
                        children: (0, y.jsx)(u.T, { w: "semibold", size: 14, color: "#fff", children: o }),
                      }),
                    ],
                  },
                  e,
                ),
              ),
              (0, y.jsx)(j.ProductParams, {}),
              (0, y.jsx)(j.SuppliersBlock, {}),
              (0, y.jsx)(b.GuideNext, { g: e }),
            ],
          }),
          (0, y.jsxs)(o.default, {
            visible: !!L,
            transparent: !0,
            animationType: "slide",
            onRequestClose: () => $(null),
            children: [
              (0, y.jsx)(l.default, { style: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" }, onPress: () => $(null) }),
              L
                ? (0, y.jsx)(s.default, {
                    style: { backgroundColor: p.C.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: "88%" },
                    children: (0, y.jsxs)(r.default, {
                      contentContainerStyle: { padding: 20, paddingBottom: 36 },
                      children: [
                        (0, y.jsxs)(u.T, { w: "bold", size: 20, children: ["He encontrado ", ne.length, " productos"] }),
                        (0, y.jsx)(u.T, {
                          size: 13,
                          color: p.C.muted,
                          style: { marginTop: 2, marginBottom: 12 },
                          children: "Esto es lo que he entendido de cada columna. Si alguna no es, t\xf3cala para cambiarla.",
                        }),
                        w.map((e) =>
                          (0, y.jsxs)(
                            l.default,
                            {
                              onPress: () => {
                                ((0, u.tap)(), oe(e));
                              },
                              style: {
                                flexDirection: "row",
                                justifyContent: "space-between",
                                paddingVertical: 10,
                                borderTopWidth: 1,
                                borderColor: p.C.line2,
                              },
                              children: [
                                (0, y.jsx)(u.T, { size: 14, children: T.FIELD_LABEL[e] }),
                                (0, y.jsxs)(u.T, {
                                  w: "semibold",
                                  size: 14,
                                  color: L.map[e] >= 0 ? p.C.text : p.C.muted,
                                  children: [
                                    L.map[e] >= 0 ? `\xab${L.headers[L.map[e]] || "columna " + (L.map[e] + 1)}\xbb` : "No est\xe1",
                                    " \u203a",
                                  ],
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                        L.map.kind < 0
                          ? (0, y.jsxs)(y.Fragment, {
                              children: [
                                (0, y.jsx)(u.T, {
                                  w: "semibold",
                                  size: 14,
                                  style: { marginTop: 14, marginBottom: 6 },
                                  children: "\xbfEstos productos son\u2026?",
                                }),
                                (0, y.jsx)(s.default, {
                                  style: { flexDirection: "row", gap: 8 },
                                  children: ["venta", "cabina"].map((e) =>
                                    (0, y.jsx)(
                                      l.default,
                                      {
                                        onPress: () => $((n) => n && { ...n, kind: e }),
                                        style: {
                                          paddingHorizontal: 18,
                                          paddingVertical: 9,
                                          borderRadius: 999,
                                          backgroundColor: L.kind === e ? p.C.text : p.C.surface2,
                                        },
                                        children: (0, y.jsx)(u.T, {
                                          w: "semibold",
                                          size: 14,
                                          color: L.kind === e ? "#fff" : p.C.text,
                                          children: "venta" === e ? "De venta" : "De cabina",
                                        }),
                                      },
                                      e,
                                    ),
                                  ),
                                }),
                              ],
                            })
                          : null,
                        (0, y.jsx)(u.T, {
                          w: "semibold",
                          size: 14,
                          style: { marginTop: 16, marginBottom: 6 },
                          children: "As\xed quedan los primeros",
                        }),
                        ne
                          .slice(0, 3)
                          .map((e) =>
                            (0, y.jsxs)(
                              s.default,
                              {
                                style: { backgroundColor: p.C.surface2, borderRadius: 12, padding: 10, marginBottom: 6 },
                                children: [
                                  (0, y.jsx)(u.T, { w: "semibold", size: 14, numberOfLines: 1, children: e.name }),
                                  (0, y.jsx)(u.T, {
                                    size: 12,
                                    color: p.C.muted,
                                    children: [
                                      e.ref,
                                      e.format,
                                      null != e.cost ? `coste ${(0, g.eur2)(e.cost)}` : null,
                                      null != e.price ? `PVPR ${(0, g.eur2)(e.price)}` : null,
                                      null != e.stock ? `stock ${e.stock}` : null,
                                      e.kind,
                                    ]
                                      .filter(Boolean)
                                      .join(" \xb7 "),
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                        (0, y.jsx)(l.default, {
                          disabled: !ne.length || L.map.name < 0,
                          onPress: async () => {
                            (0, u.tap)();
                            const e = ne;
                            ($(null), await ee(e, "Archivo"));
                          },
                          style: {
                            marginTop: 14,
                            backgroundColor: ne.length && L.map.name >= 0 ? p.C.brand : p.C.line,
                            borderRadius: 999,
                            paddingVertical: 14,
                            alignItems: "center",
                          },
                          children: (0, y.jsxs)(u.T, {
                            w: "bold",
                            size: 16,
                            color: "#fff",
                            children: ["A\xf1adir ", ne.length, " productos"],
                          }),
                        }),
                      ],
                    }),
                  })
                : null,
            ],
          }),
          (0, y.jsxs)(o.default, {
            visible: !!B,
            transparent: !0,
            animationType: "slide",
            onRequestClose: () => H(null),
            children: [
              (0, y.jsx)(l.default, { style: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" }, onPress: () => H(null) }),
              B
                ? (0, y.jsx)(s.default, {
                    style: { backgroundColor: p.C.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: "88%" },
                    children: (0, y.jsxs)(r.default, {
                      contentContainerStyle: { padding: 20, paddingBottom: 36 },
                      children: [
                        (0, y.jsx)(u.T, { w: "bold", size: 20, children: B.name || "Nuevo producto" }),
                        (0, y.jsx)(s.default, {
                          style: { flexDirection: "row", gap: 8, marginTop: 12 },
                          children: ["venta", "cabina"].map((e) =>
                            (0, y.jsx)(
                              l.default,
                              {
                                onPress: () => H((n) => n && { ...n, kind: e }),
                                style: {
                                  paddingHorizontal: 16,
                                  paddingVertical: 8,
                                  borderRadius: 999,
                                  backgroundColor: B.kind === e ? p.C.text : p.C.surface2,
                                },
                                children: (0, y.jsx)(u.T, {
                                  w: "semibold",
                                  size: 14,
                                  color: B.kind === e ? "#fff" : p.C.text,
                                  children: "venta" === e ? "De venta" : "De cabina",
                                }),
                              },
                              e,
                            ),
                          ),
                        }),
                        [
                          ["name", "Nombre", "Crema hidratante"],
                          ["ref", "Ref.", "Opcional"],
                          ["format", "Formato", "Tarro 50 ml"],
                        ].map(([e, n, o]) =>
                          (0, y.jsxs)(
                            s.default,
                            {
                              style: { marginTop: 12 },
                              children: [
                                (0, y.jsx)(u.T, { w: "semibold", size: 13, color: p.C.muted, style: { marginBottom: 6 }, children: n }),
                                (0, y.jsx)(t.default, {
                                  value: B[e] ?? "",
                                  onChangeText: (n) => H((o) => o && { ...o, [e]: n }),
                                  placeholder: o,
                                  style: k,
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                        (0, y.jsxs)(s.default, {
                          style: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
                          children: [
                            [
                              ["cost", "Coste (\u20ac)"],
                              ...("venta" === B.kind ? [["price", "PVPR (\u20ac)"]] : []),
                              ["stock", "Stock"],
                            ].map(([e, n]) =>
                              (0, y.jsxs)(
                                s.default,
                                {
                                  style: { width: "47%", marginTop: 12 },
                                  children: [
                                    (0, y.jsx)(u.T, { w: "semibold", size: 13, color: p.C.muted, style: { marginBottom: 6 }, children: n }),
                                    (0, y.jsx)(t.default, {
                                      value: null == B[e] ? "" : String(B[e]).replace(".", ","),
                                      onChangeText: (n) => H((o) => o && { ...o, [e]: "" === n ? null : Number(n.replace(",", ".")) }),
                                      keyboardType: "decimal-pad",
                                      style: k,
                                    }),
                                  ],
                                },
                                e,
                              ),
                            ),
                            "venta" === B.kind
                              ? (0, y.jsxs)(s.default, {
                                  style: { width: "47%", marginTop: 12 },
                                  children: [
                                    (0, y.jsx)(u.T, {
                                      w: "semibold",
                                      size: 13,
                                      color: p.C.muted,
                                      style: { marginBottom: 6 },
                                      children: "Margen",
                                    }),
                                    (0, y.jsx)(s.default, {
                                      style: [k, { backgroundColor: p.C.surface }],
                                      children: (0, y.jsx)(u.T, {
                                        w: "bold",
                                        size: 16,
                                        color: B.cost && B.price ? p.C.text : p.C.muted,
                                        children:
                                          B.cost && B.price
                                            ? `${(0, g.eur2)(B.price - B.cost)} \xb7 ${Math.round(100 * (1 - B.cost / B.price))} %`
                                            : "\u2014",
                                      }),
                                    }),
                                  ],
                                })
                              : null,
                          ],
                        }),
                        "venta" === B.kind
                          ? (0, y.jsxs)(s.default, {
                              style: { marginTop: 18 },
                              children: [
                                (0, y.jsx)(u.T, { w: "bold", size: 15, children: "Ficha para el equipo" }),
                                (0, y.jsx)(u.T, {
                                  size: 12,
                                  color: p.C.muted,
                                  style: { marginTop: 2, lineHeight: 17 },
                                  children: "Opcional. Rellena el mensaje semanal al equipo cuando eliges este producto.",
                                }),
                                (0, y.jsx)(s.default, {
                                  style: { flexDirection: "row", gap: 8, marginTop: 10, flexWrap: "wrap" },
                                  children: [
                                    ["treatment_cream", "Crema de tratamiento"],
                                  ].map(([e, n]) =>
                                    (0, y.jsx)(
                                      l.default,
                                      {
                                        onPress: () => {
                                          ((0, u.tap)(), H((o) => o && { ...o, [e]: !o[e] }));
                                        },
                                        style: {
                                          paddingHorizontal: 14,
                                          paddingVertical: 8,
                                          borderRadius: 999,
                                          borderWidth: 1.5,
                                          borderColor: B[e] ? p.C.brand : p.C.line,
                                          backgroundColor: B[e] ? p.C.brand : "transparent",
                                        },
                                        children: (0, y.jsx)(u.T, { w: "semibold", size: 13, color: B[e] ? "#fff" : p.C.text, children: (B[e] ? "\u2713 " : "") + n }),
                                      },
                                      e,
                                    ),
                                  ),
                                }),
                                ...[
                                  ["para_quien", "\xbfPara qui\xe9n?", "Signos de piel y/o edad"],
                                  ["para_que", "\xbfPara qu\xe9?", "Resultado esperado"],
                                  ["modo_empleo", "Modo de empleo", "C\xf3mo se usa"],
                                  ["formula", "F\xf3rmula", "Activos esenciales"],
                                ].map(([e, n, o]) =>
                                  (0, y.jsxs)(
                                    s.default,
                                    {
                                      style: { marginTop: 12 },
                                      children: [
                                        (0, y.jsx)(u.T, { w: "semibold", size: 13, color: p.C.muted, style: { marginBottom: 6 }, children: n }),
                                        (0, y.jsx)(t.default, {
                                          value: B[e] ?? "",
                                          onChangeText: (n) => H((o) => o && { ...o, [e]: n }),
                                          placeholder: o,
                                          multiline: !0,
                                          style: [k, { minHeight: 56, textAlignVertical: "top" }],
                                        }),
                                      ],
                                    },
                                    e,
                                  ),
                                ),
                              ],
                            })
                          : null,
                        (0, y.jsxs)(s.default, {
                  style: { marginTop: 18 },
                  children: [
                    (0, y.jsx)(u.T, { w: "bold", size: 15, children: "Lanzamiento y campa\xf1a" }),
                    (0, y.jsx)(u.T, {
                      size: 12,
                      color: p.C.muted,
                      style: { marginTop: 2, lineHeight: 17 },
                      children: "Elige una de las dos. Lanzamiento: lo recomienda el equipo y se avisa una vez a las clientas, sin descuento. Campa\xf1a: se ofrece a las clientas con un descuento o un regalo.",
                    }),
                    (0, y.jsx)(s.default, {
                      style: { flexDirection: "row", gap: 8, marginTop: 10, flexWrap: "wrap" },
                      children: [
                        ["launch", "Lanzamiento"],
                        ["campaign", "Campa\xf1a"],
                      ].map(([k9, n9]) => {
                        const on9 = "launch" === k9 ? !!B.launch : !!B.campaign;
                        return (0, y.jsx)(
                          l.default,
                          {
                            onPress: () =>
                              H((o9) => o9 && { ...o9, ...("launch" === k9 ? { launch: !o9.launch, campaign: o9.launch ? o9.campaign : null } : { campaign: o9.campaign ? null : { tipo: "descuento", valor: "" }, launch: !1 }) }),
                            style: {
                              paddingHorizontal: 14,
                              paddingVertical: 8,
                              borderRadius: 999,
                              borderWidth: 1.5,
                              borderColor: on9 ? p.C.brand : p.C.line,
                              backgroundColor: on9 ? p.C.brand : "transparent",
                            },
                            children: (0, y.jsx)(u.T, { w: "semibold", size: 13, color: on9 ? "#fff" : p.C.text, children: (on9 ? "\u2713 " : "") + n9 }),
                          },
                          k9,
                        );
                      }),
                    }),
                    B.campaign
                      ? (0, y.jsxs)(s.default, {
                          style: { marginTop: 10 },
                          children: [
                            (0, y.jsx)(s.default, {
                              style: { flexDirection: "row", gap: 8 },
                              children: [
                                ["descuento", "Descuento"],
                                ["regalo", "Regalo"],
                              ].map(([k8, n8]) =>
                                (0, y.jsx)(
                                  l.default,
                                  {
                                    onPress: () => H((o9) => o9 && { ...o9, campaign: { ...o9.campaign, tipo: k8 } }),
                                    style: {
                                      flex: 1,
                                      paddingVertical: 8,
                                      borderRadius: 10,
                                      alignItems: "center",
                                      backgroundColor: B.campaign.tipo === k8 ? p.C.text : p.C.surface2,
                                    },
                                    children: (0, y.jsx)(u.T, { w: "semibold", size: 13, color: B.campaign.tipo === k8 ? "#fff" : p.C.muted, children: n8 }),
                                  },
                                  k8,
                                ),
                              ),
                            }),
                            (0, y.jsx)(t.default, {
                              value: B.campaign.valor ?? "",
                              onChangeText: (t9) => H((o9) => o9 && { ...o9, campaign: { ...o9.campaign, valor: t9 } }),
                              placeholder: "descuento" === B.campaign.tipo ? "Ej.: 15 %" : "Ej.: una mascarilla de regalo",
                              style: {
                                marginTop: 8,
                                backgroundColor: p.C.surface2,
                                borderRadius: 12,
                                paddingHorizontal: 12,
                                paddingVertical: 10,
                                fontSize: 15,
                                color: p.C.text,
                              },
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                        (0, y.jsx)(l.default, {
                          disabled: !B.name.trim(),
                          onPress: async () => {
                            (0, u.tap)();
                            const e = { ...B, name: B.name.trim() };
                            (H(null),
                              await Z(
                                R.some((n) => n.id === e.id) ? R.map((n) => (n.id === e.id ? e : n)) : [...R, e],
                                "Producto guardado",
                              ));
                          },
                          style: {
                            marginTop: 18,
                            backgroundColor: B.name.trim() ? p.C.brand : p.C.line,
                            borderRadius: 999,
                            paddingVertical: 14,
                            alignItems: "center",
                          },
                          children: (0, y.jsx)(u.T, { w: "bold", size: 16, color: "#fff", children: "Guardar" }),
                        }),
                        R.some((e) => e.id === B.id)
                          ? (0, y.jsx)(l.default, {
                              onPress: async () => {
                                const e = B.id;
                                (H(null),
                                  await Z(
                                    R.filter((n) => n.id !== e),
                                    "Producto quitado",
                                  ));
                              },
                              style: { alignItems: "center", paddingVertical: 12 },
                              children: (0, y.jsx)(u.T, { size: 14, color: p.C.low, children: "Quitar este producto" }),
                            })
                          : null,
                      ],
                    }),
                  })
                : null,
            ],
          }),
          (0, y.jsxs)(o.default, {
            visible: N,
            transparent: !0,
            animationType: "slide",
            onRequestClose: () => M(!1),
            children: [
              (0, y.jsx)(l.default, {
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" },
                onPress: () => {
                  (M(!1), Q(null));
                },
              }),
              (0, y.jsx)(s.default, {
                style: { backgroundColor: p.C.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: "88%" },
                children: (0, y.jsx)(r.default, {
                  contentContainerStyle: { padding: 20, paddingBottom: 36 },
                  children: U
                    ? (0, y.jsxs)(y.Fragment, {
                        children: [
                          (0, y.jsx)(u.T, { w: "bold", size: 20, children: "Recuento guardado \u2713" }),
                          (0, y.jsx)(u.T, {
                            size: 14,
                            style: { marginTop: 8, lineHeight: 20 },
                            children: U.units
                              ? `Faltan ${U.units} unidades que no se han vendido ni comprado: ${(0, g.eur2)(U.value)} de producto que no cuadra (mermas, testers, regalos o producto que desaparece).`
                              : "Todo cuadra con lo que calculaba Rentia.",
                          }),
                          (0, y.jsx)(l.default, {
                            onPress: () => {
                              (M(!1), Q(null));
                            },
                            style: {
                              marginTop: 16,
                              backgroundColor: p.C.brand,
                              borderRadius: 999,
                              paddingVertical: 12,
                              alignItems: "center",
                            },
                            children: (0, y.jsx)(u.T, { w: "bold", size: 15, color: "#fff", children: "Entendido" }),
                          }),
                        ],
                      })
                    : (0, y.jsxs)(y.Fragment, {
                        children: [
                          (0, y.jsx)(u.T, { w: "bold", size: 20, children: "Recuento de stock" }),
                          (0, y.jsx)(u.T, {
                            size: 13,
                            color: p.C.muted,
                            style: { marginTop: 2, marginBottom: 12 },
                            children: "Estas son las unidades que calcula Rentia. Cambia solo las que no cuadren.",
                          }),
                          R.map((e) =>
                            (0, y.jsxs)(
                              s.default,
                              {
                                style: {
                                  flexDirection: "row",
                                  alignItems: "center",
                                  gap: 10,
                                  paddingVertical: 8,
                                  borderTopWidth: 1,
                                  borderColor: p.C.line2,
                                },
                                children: [
                                  (0, y.jsxs)(s.default, {
                                    style: { flex: 1 },
                                    children: [
                                      (0, y.jsx)(u.T, { w: "semibold", size: 14, numberOfLines: 1, children: e.name }),
                                      (0, y.jsxs)(u.T, {
                                        size: 12,
                                        color: p.C.muted,
                                        children: [
                                          "venta" === e.kind ? "Venta" : "Cabina",
                                          null != e.stock ? ` \xb7 Rentia calcula ${e.stock}` : "",
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, y.jsx)(t.default, {
                                    value: null == G[e.id] ? "" : String(G[e.id]),
                                    onChangeText: (n) => W((o) => ({ ...o, [e.id]: Number(n) || 0 })),
                                    keyboardType: "number-pad",
                                    style: [k, { width: 70, textAlign: "right" }],
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                          (0, y.jsx)(l.default, {
                            onPress: async () => {
                              let e = 0,
                                n = 0;
                              const o = R.map((o) => {
                                const l = G[o.id];
                                if (null == l || null == o.stock) return { ...o, stock: l ?? o.stock };
                                const r = (o.stock ?? 0) - l;
                                return (r > 0 && ((e += r), (n += r * (o.cost ?? 0))), { ...o, stock: l });
                              });
                              (await v({ products: o, stock_counted_on: new Date().toISOString().slice(0, 10) }),
                                Q({ units: e, value: n }));
                            },
                            style: {
                              marginTop: 16,
                              backgroundColor: p.C.brand,
                              borderRadius: 999,
                              paddingVertical: 14,
                              alignItems: "center",
                            },
                            children: (0, y.jsx)(u.T, { w: "bold", size: 16, color: "#fff", children: "Guardar recuento" }),
                          }),
                        ],
                      }),
                }),
              }),
            ],
          }),
          A
            ? (0, y.jsx)(s.default, {
                style: {
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  bottom: 0,
                  backgroundColor: "rgba(255,255,255,0.7)",
                  alignItems: "center",
                  justifyContent: "center",
                },
                children: (0, y.jsx)(u.T, { w: "semibold", children: A }),
              })
            : null,
        ],
      });
    }
  },
  1054,
  [11, 470, 20, 194, 118, 289, 26, 997, 1004, 290, 298, 866, 296, 287, 896, 922, 889, 929, 986, 985, 867, 911, 6],
);
