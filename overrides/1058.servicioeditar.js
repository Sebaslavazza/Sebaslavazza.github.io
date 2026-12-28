__d(
  function (g, r, i, _a, m, _e, d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return w;
        },
      }));
    var a = r(d[0]),
      l = e(r(d[1])),
      o = e(r(d[2])),
      s = e(r(d[3])),
      t = e(r(d[4])),
      n = r(d[5]),
      c = r(d[6]),
      u = r(d[7]),
      p = r(d[8]),
      f = r(d[9]),
      x = r(d[10]),
      b = r(d[11]),
      h = r(d[12]),
      y = r(d[13]),
      j = r(d[14]),
      C = r(d[15]),
      T = r(d[16]),
      v = r(d[17]);
    const z = ["Facial", "Corporal", "Depilaci\xf3n", "Beauty", "Masajes", "Otros"];
    function w() {
      const { key: e } = (0, n.useLocalSearchParams)(),
        w = (0, n.useRouter)(),
        { costs: _, center: k, saveService: P, setServiceArchived: S, employees: D, fixed: V, equipment: R } = (0, u.useCenter)(),
        q = _.find((a) => a.service_key === e),
        [B, F] = (0, a.useState)({
          label: q?.label ?? "",
          category: q ? (z.includes(q.category ?? "") ? q.category : (0, j.familyGroup)(q.category, q.label)) : "",
          price: q?.price ?? 0,
          duration: q?.duration_min ?? 30,
          material: q?.material_cost ?? 0,
          disposables: q?.disposables_cost ?? 0,
          launch: q?.launch ?? !1,
          campaign: q?.campaign ?? null,
          complemento: q?.complemento ?? null,
        }),
        [H, M] = (0, a.useState)(
          () =>
            q?.escandallo ?? {
              products: q?.material_cost ? [{ name: "Producto (total actual)", price: q.material_cost, size: 1, use: 1, unit: "uds" }] : [],
              disposables: q?.disposables_cost
                ? [{ name: "Desechables (total actual)", price: q.disposables_cost, size: 1, use: 1, unit: "uds" }]
                : [],
            },
        ),
        [O, N] = (0, a.useState)(
          q?.category && !z.includes(q.category) && "Otros" === (0, j.familyGroup)(q.category, q.label) ? q.category : "",
        ),
        W = (0, f.impuestoDe)(k?.city),
        [G, I] = (0, a.useState)("idle"),
        [A, L] = (0, a.useState)(""),
        [E, $] = (0, a.useState)(!1),
        K = (e) => (a) => {
          (F((l) => ({ ...l, [e]: a })), I("idle"));
        },
        Q = z,
        U = (0, p.escCost)(H.products),
        J = (0, p.escCost)(H.disposables),
        X = (0, C.minuteCost)({ center: k, employees: D, fixed: V }),
        Y = (0, C.hourRate)(k, X.costTax) / 60,
        Z = q ? R.filter((e) => (0, T.eqKeys)(e).includes(q.service_key)).reduce((e, a) => e + (0, T.equipmentCostPerUse)(a), 0) : 0,
        ee = U + J,
        re = B.duration ? (0, C.proposedPrice)(Y, W.pct, B.duration, ee + Z) : 0,
        ae = B.price / (1 + W.pct / 100),
        le = ae - (X.cost * B.duration + ee + Z);
      return (0, v.jsx)(c.SafeAreaView, {
        style: { flex: 1, backgroundColor: b.C.bg },
        children: (0, v.jsxs)(o.default, {
          contentContainerStyle: { padding: 16, paddingBottom: 40 },
          keyboardShouldPersistTaps: "handled",
          children: [
            (0, v.jsx)(x.BackHeader, {
              title: q ? "Editar servicio" : "Nuevo servicio",
              sub: q ? q.label : "Con el precio, la duraci\xf3n y el material calculamos lo que te deja.",
            }),
            (0, v.jsxs)(x.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 4 },
              children: [
                (0, v.jsxs)(t.default, {
                  style: { paddingVertical: 10, borderBottomWidth: 1, borderColor: b.C.line2 },
                  children: [
                    (0, v.jsx)(x.T, { w: "medium", size: 15, children: "Nombre" }),
                    (0, v.jsx)(s.default, {
                      value: B.label,
                      onChangeText: K("label"),
                      placeholder: "Limpieza facial profunda",
                      placeholderTextColor: b.C.faint,
                      accessibilityLabel: "Nombre del servicio",
                      style: {
                        marginTop: 8,
                        fontFamily: b.F.semibold,
                        fontSize: 16,
                        color: b.C.text,
                        backgroundColor: b.C.surface2,
                        borderRadius: 12,
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                      },
                    }),
                  ],
                }),
                (0, v.jsxs)(t.default, {
                  style: { paddingVertical: 10 },
                  children: [
                    (0, v.jsx)(x.T, { w: "medium", size: 15, children: "Tipo" }),
                    (0, v.jsx)(t.default, {
                      style: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
                      children: Q.map((e) =>
                        (0, v.jsx)(
                          l.default,
                          {
                            onPress: () => K("category")(B.category === e ? "" : e),
                            style: {
                              paddingHorizontal: 12,
                              height: 32,
                              borderRadius: 999,
                              justifyContent: "center",
                              backgroundColor: B.category === e ? b.C.text : b.C.surface2,
                            },
                            children: (0, v.jsx)(x.T, {
                              w: "semibold",
                              size: 13,
                              color: B.category === e ? "#fff" : b.C.text,
                              children: e,
                            }),
                          },
                          e,
                        ),
                      ),
                    }),
                    "Otros" === B.category || (O && !z.includes(B.category))
                      ? (0, v.jsx)(s.default, {
                          value: O,
                          onChangeText: N,
                          placeholder: "\xbfQu\xe9 tipo?",
                          placeholderTextColor: b.C.faint,
                          style: {
                            marginTop: 8,
                            fontFamily: b.F.semibold,
                            fontSize: 15,
                            color: b.C.text,
                            backgroundColor: b.C.surface2,
                            borderRadius: 12,
                            paddingHorizontal: 12,
                            paddingVertical: 9,
                          },
                        })
                      : null,
                  ],
                }),
              ],
            }),
            q?.aliases?.length
              ? (0, v.jsxs)(t.default, {
                  style: { backgroundColor: b.C.surface, borderRadius: 16, padding: 12, marginTop: 10 },
                  children: [
                    (0, v.jsx)(x.T, { size: 13, color: b.C.muted, children: "En tu programa de caja tambi\xe9n aparece como" }),
                    (0, v.jsx)(t.default, {
                      style: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
                      children: q.aliases.map((e) =>
                        (0, v.jsx)(
                          t.default,
                          {
                            style: { backgroundColor: b.C.surface2, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
                            children: (0, v.jsx)(x.T, { size: 13, w: "semibold", children: e }),
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                })
              : null,
            (0, v.jsxs)(x.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 4, marginTop: 12 },
              children: [
                (0, v.jsx)(x.NumField, {
                  label: "Duraci\xf3n",
                  value: B.duration,
                  suffix: "min",
                  onChange: K("duration"),
                  hint: "cuenta tambi\xe9n preparar y limpiar la cabina",
                }),
                (0, v.jsxs)(t.default, {
                  style: { flexDirection: "row", alignItems: "center", paddingVertical: 12, borderTopWidth: 1, borderColor: b.C.line2 },
                  children: [
                    (0, v.jsxs)(t.default, {
                      style: { flex: 1 },
                      children: [
                        (0, v.jsx)(x.T, { w: "medium", size: 15, children: "Coste de producto por servicio" }),
                        (0, v.jsx)(x.T, { size: 12, color: b.C.muted, children: "rellena la tabla de abajo para calcularlo" }),
                      ],
                    }),
                    (0, v.jsx)(x.T, { w: "bold", size: 16, children: (0, h.eur)(ee) }),
                  ],
                }),
                (0, v.jsxs)(t.default, {
                  style: { flexDirection: "row", alignItems: "center", paddingVertical: 12, borderTopWidth: 1, borderColor: b.C.line2 },
                  children: [
                    (0, v.jsxs)(t.default, {
                      style: { flex: 1 },
                      children: [
                        (0, v.jsx)(x.T, { w: "medium", size: 15, children: "Precio m\xednimo" }),
                        (0, v.jsxs)(x.T, {
                          size: 12,
                          color: b.C.muted,
                          children: ["para cubrir gastos y mano de obra", Z ? ", con el aparato" : ""],
                        }),
                      ],
                    }),
                    (0, v.jsx)(x.T, { w: "bold", size: 16, children: re ? (0, h.eur)(re) : "\u2014" }),
                  ],
                }),
                (0, v.jsx)(x.NumField, {
                  label: "PVPR",
                  value: B.price,
                  suffix: "\u20ac",
                  onChange: K("price"),
                  hint: `el de tu carta, con ${W.name}`,
                }),
                (0, v.jsxs)(t.default, {
                  style: { flexDirection: "row", alignItems: "center", paddingVertical: 12, borderTopWidth: 1, borderColor: b.C.line2 },
                  children: [
                    (0, v.jsxs)(t.default, {
                      style: { flex: 1 },
                      children: [
                        (0, v.jsx)(x.T, { w: "medium", size: 15, children: "Margen" }),
                        (0, v.jsx)(x.T, { size: 12, color: b.C.muted, children: "lo que te queda despu\xe9s de todos los costes" }),
                      ],
                    }),
                    (0, v.jsx)(x.T, {
                      w: "bold",
                      size: 16,
                      color: B.price ? (le >= 0 ? b.C.up : b.C.low) : b.C.muted,
                      children: B.price ? `${(0, h.eur)(le)} \xb7 ${ae ? Math.round((le / ae) * 100) : 0} %` : "\u2014",
                    }),
                  ],
                }),
              ],
            }),
            (0, v.jsx)(x.T, {
              w: "semibold",
              size: 13,
              color: b.C.muted,
              style: { marginTop: 18, marginBottom: 8, marginLeft: 4 },
              children: "Tabla para calcular el coste de producto",
            }),
            (0, v.jsx)(x.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 4 },
              children: (0, v.jsx)(p.Escandallo, {
                value: H,
                onChange: M,
                catalog: (k?.products ?? []).filter((e) => "cabina" === e.kind),
              }),
            }),
(0, v.jsxs)(t.default, {
                  style: { marginTop: 18 },
                  children: [
                    (0, v.jsx)(l.default, {
                      onPress: () => F((o9) => o9 && { ...o9, complemento: o9.complemento ? null : { objetivo: "" } }),
                      style: { flexDirection: "row", alignItems: "center", gap: 10 },
                      children: [
                        (0, v.jsx)(t.default, {
                          style: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: B.complemento ? b.C.brand : b.C.line, backgroundColor: B.complemento ? b.C.brand : "transparent", alignItems: "center", justifyContent: "center" },
                          children: B.complemento ? (0, v.jsx)(x.T, { w: "bold", size: 13, color: "#fff", children: "\u2713" }) : null,
                        }),
                        (0, v.jsx)(x.T, { w: "bold", size: 15, children: "Complemento de 10\u201315 min" }),
                      ],
                    }),
                    (0, v.jsx)(x.T, {
                      size: 12,
                      color: b.C.muted,
                      style: { marginTop: 4, lineHeight: 17 },
                      children: "Mini-servicio con aparato que el equipo ofrece al terminar otro tratamiento, solo si a la clienta le interesa. Pon para qu\xe9 sirve.",
                    }),
                    B.complemento
                      ? (0, v.jsx)(s.default, {
                          value: B.complemento.objetivo ?? "",
                          onChangeText: (t9) => F((o9) => o9 && { ...o9, complemento: { objetivo: t9 } }),
                          placeholder: "Ej.: piernas cansadas, inflamaci\xf3n, celulitis acuosa",
                          style: { marginTop: 8, backgroundColor: b.C.surface2, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, color: b.C.text },
                        })
                      : null,
                  ],
                }),
(0, v.jsxs)(t.default, {
                  style: { marginTop: 18 },
                  children: [
                    (0, v.jsx)(x.T, { w: "bold", size: 15, children: "Lanzamiento y campa\xf1a" }),
                    (0, v.jsx)(x.T, {
                      size: 12,
                      color: b.C.muted,
                      style: { marginTop: 2, lineHeight: 17 },
                      children: "Elige una de las dos. Lanzamiento: lo recomienda el equipo y se avisa una vez a las clientas, sin descuento. Campa\xf1a: se ofrece a las clientas con un descuento o un regalo.",
                    }),
                    (0, v.jsx)(t.default, {
                      style: { flexDirection: "row", gap: 8, marginTop: 10, flexWrap: "wrap" },
                      children: [
                        ["launch", "Lanzamiento"],
                        ["campaign", "Campa\xf1a"],
                      ].map(([k9, n9]) => {
                        const on9 = "launch" === k9 ? !!B.launch : !!B.campaign;
                        return (0, v.jsx)(
                          l.default,
                          {
                            onPress: () =>
                              F((o9) => o9 && { ...o9, ...("launch" === k9 ? { launch: !o9.launch, campaign: o9.launch ? o9.campaign : null } : { campaign: o9.campaign ? null : { tipo: "descuento", valor: "" }, launch: !1 }) }),
                            style: {
                              paddingHorizontal: 14,
                              paddingVertical: 8,
                              borderRadius: 999,
                              borderWidth: 1.5,
                              borderColor: on9 ? b.C.brand : b.C.line,
                              backgroundColor: on9 ? b.C.brand : "transparent",
                            },
                            children: (0, v.jsx)(x.T, { w: "semibold", size: 13, color: on9 ? "#fff" : b.C.text, children: (on9 ? "\u2713 " : "") + n9 }),
                          },
                          k9,
                        );
                      }),
                    }),
                    B.campaign
                      ? (0, v.jsxs)(t.default, {
                          style: { marginTop: 10 },
                          children: [
                            (0, v.jsx)(t.default, {
                              style: { flexDirection: "row", gap: 8 },
                              children: [
                                ["descuento", "Descuento"],
                                ["regalo", "Regalo"],
                              ].map(([k8, n8]) =>
                                (0, v.jsx)(
                                  l.default,
                                  {
                                    onPress: () => F((o9) => o9 && { ...o9, campaign: { ...o9.campaign, tipo: k8 } }),
                                    style: {
                                      flex: 1,
                                      paddingVertical: 8,
                                      borderRadius: 10,
                                      alignItems: "center",
                                      backgroundColor: B.campaign.tipo === k8 ? b.C.text : b.C.surface2,
                                    },
                                    children: (0, v.jsx)(x.T, { w: "semibold", size: 13, color: B.campaign.tipo === k8 ? "#fff" : b.C.muted, children: n8 }),
                                  },
                                  k8,
                                ),
                              ),
                            }),
                            (0, v.jsx)(s.default, {
                              value: B.campaign.valor ?? "",
                              onChangeText: (t9) => F((o9) => o9 && { ...o9, campaign: { ...o9.campaign, valor: t9 } }),
                              placeholder: "descuento" === B.campaign.tipo ? "Ej.: 15 %" : "Ej.: una mascarilla de regalo",
                              style: {
                                marginTop: 8,
                                backgroundColor: b.C.surface2,
                                borderRadius: 12,
                                paddingHorizontal: 12,
                                paddingVertical: 10,
                                fontSize: 15,
                                color: b.C.text,
                              },
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
            "err" === G && (0, v.jsx)(x.T, { size: 15, color: b.C.low, style: { marginTop: 12, textAlign: "center" }, children: A }),
            (0, v.jsx)(t.default, {
              style: { marginTop: 16 },
              children: (0, v.jsx)(x.Button, {
                label: "saving" === G ? "Guardando\u2026" : q ? "Guardar cambios" : "A\xf1adir servicio",
                onPress: async () => {
                  if (!B.label.trim()) return (I("err"), void L("Pon el nombre del servicio."));
                  I("saving");
                  try {
                    (await P({
                      service_key: q?.service_key,
                      label: B.label,
                      category: ("Otros" === B.category ? O.trim() || "Otros" : B.category) || null,
                      price: B.price || null,
                      duration_min: B.duration || null,
                      material_cost: Math.round(100 * U) / 100,
                      disposables_cost: Math.round(100 * J) / 100,
                      escandallo: H,
                      launch: !!B.launch,
                      campaign: B.campaign ?? null,
                      complemento: B.complemento ?? null,
                    }),
                      (0, y.saved)("Tratamiento guardado"),
                      w.canGoBack() ? w.back() : w.replace("/servicios"));
                  } catch (e) {
                    (I("err"), L(e?.message ?? "No se pudo guardar."));
                  }
                },
                disabled: "saving" === G,
              }),
            }),
            q &&
              (0, v.jsx)(t.default, {
                style: { marginTop: 24, backgroundColor: b.C.surface, borderRadius: 20, padding: 16 },
                children: E
                  ? (0, v.jsxs)(v.Fragment, {
                      children: [
                        (0, v.jsx)(x.T, { w: "bold", size: 17, children: "\xbfDejar de ofrecerlo?" }),
                        (0, v.jsx)(x.T, {
                          size: 15,
                          color: b.C.muted,
                          style: { marginTop: 4 },
                          children:
                            "Desaparece de la lista, pero sus ventas pasadas se quedan en el historial. Puedes recuperarlo cuando quieras.",
                        }),
                        (0, v.jsxs)(t.default, {
                          style: { flexDirection: "row", gap: 10, marginTop: 14 },
                          children: [
                            (0, v.jsx)(t.default, {
                              style: { flex: 1 },
                              children: (0, v.jsx)(x.Button, { variant: "soft", label: "Cancelar", onPress: () => $(!1) }),
                            }),
                            (0, v.jsx)(l.default, {
                              onPress: async () => {
                                (await S(q.service_key, !0), w.replace("/servicios"));
                              },
                              style: {
                                flex: 1,
                                height: 52,
                                borderRadius: 16,
                                backgroundColor: b.C.low,
                                alignItems: "center",
                                justifyContent: "center",
                              },
                              children: (0, v.jsx)(x.T, { w: "bold", color: "#fff", children: "S\xed, quitarlo" }),
                            }),
                          ],
                        }),
                      ],
                    })
                  : (0, v.jsx)(l.default, {
                      onPress: () => $(!0),
                      style: { alignItems: "center" },
                      children: (0, v.jsx)(x.T, { w: "semibold", color: b.C.low, children: "Dejar de ofrecer este servicio" }),
                    }),
              }),
          ],
        }),
      });
    }
  },
  1058,
  [11, 194, 118, 289, 26, 298, 290, 866, 1059, 871, 296, 287, 896, 889, 995, 894, 886, 6],
);
