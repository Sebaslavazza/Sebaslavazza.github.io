__d(
  function (_g, r, _i, a, _m, _e, d) {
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
    var n = r(d[0]),
      t = e(r(d[1])),
      i = e(r(d[2])),
      s = e(r(d[3])),
      o = e(r(d[4])),
      l = r(d[5]),
      c = r(d[6]),
      m = r(d[7]),
      u = r(d[8]),
      p = r(d[9]),
      h = r(d[10]),
      g = r(d[11]),
      x = r(d[12]),
      C = r(d[13]),
      y = r(d[14]),
      j = r(d[15]),
      f = r(d[16]),
      b = r(d[17]);
    (x.C.up, x.C.upBg, x.C.mid, x.C.midBg, x.C.low, x.C.lowBg);
    function T() {
      const e = (0, j.useGuide)("aparatos"),
        { center: T, employees: z, fixed: v, equipment: _, saveEquipment: w, deleteEquipment: M, costs: q } = (0, m.useCenter)(),
        k = q.filter((e) => !e.archived && !e.bundle?.length),
        [B, P] = (0, n.useState)("renting"),
        [S, L] = (0, n.useState)([]),
        [V, A] = (0, n.useState)({ name: "", price: 15e3, payment: 450, cuotas: 48, maintenance: 60, months: 24, perUse: 15 }),
        F = (e) => (n) => A((t) => ({ ...t, [e]: n })),
        N = (e) => k.find((n) => n.service_key === e)?.label ?? e,
        U = "contado" === B ? V.price : V.payment * V.cuotas,
        H = ("renting" === B ? V.payment : U / Math.max(1, V.months)) + V.maintenance,
        E = 4.33 * (T?.days_open ?? 6),
        I = H / E,
        G = Math.ceil(H / Math.max(1, V.perUse)),
        R = H / Math.max(1, V.perUse) / E,
        W = "financiado" === B && V.cuotas < V.months,
        D = (0, p.minuteCost)({ center: T, employees: z, fixed: v }),
        O = (Math.max(Math.round(60 * (T?.minute_rate ?? 0)), Math.ceil(60 * D.costTax)), (e) => e.price ?? 0),
        $ = Math.ceil(V.perUse * (1 + D.tax.pct / 100)),
        K = _.filter((e) => !1 !== e.owned),
        [MQ, SMQ] = (0, n.useState)(null),
        [EID, SEID] = (0, n.useState)(null),
        SV9 = (0, n.useRef)(null),
        editar = (e9) => {
          const ren = (e9.monthly_payment ?? 0) > 0,
            Hm = (ren ? e9.monthly_payment : (e9.purchase_price ?? 0) / Math.max(1, e9.months ?? 24)) + (e9.maintenance_monthly ?? 0);
          (P(ren ? "renting" : "contado"),
            A({
              name: e9.name,
              price: e9.purchase_price ?? 0,
              payment: e9.monthly_payment ?? 0,
              cuotas: e9.months ?? 48,
              maintenance: e9.maintenance_monthly ?? 0,
              months: e9.months ?? 24,
              perUse: Math.max(1, Math.round(Hm / Math.max(1, e9.uses_per_month ?? 1))),
            }),
            L((0, u.eqKeys)(e9)),
            SEID(e9.id),
            setTimeout(() => SV9.current?.scrollToEnd?.({ animated: !0 }), 50));
        },
        [ML, SML] = (0, n.useState)([]),
        minPrecio = (e9, m9) => Math.ceil(m9 * (D.costTax ?? 0.3));
      return (0, b.jsx)(c.SafeAreaView, {
        style: { flex: 1, backgroundColor: x.C.bg },
        children: (0, b.jsxs)(i.default, {
          ref: SV9,
          contentContainerStyle: { padding: 16, paddingBottom: 40 },
          children: [
            (0, b.jsx)(f.GuideTop, { g: e }),
            (0, b.jsx)(g.BackHeader, {
              below: (0, b.jsx)(f.GuidePrev, { g: e }),
              title: "Tu aparatolog\xeda",
              sub: "Los aparatos que tienes y la calculadora para a\xf1adir uno nuevo. El an\xe1lisis de c\xf3mo rinden est\xe1 en Inicio \u203a Aparatolog\xeda.",
            }),
            (0, b.jsx)(g.T, { w: "bold", size: 17, style: { marginBottom: 8, marginLeft: 4 }, children: "Tus aparatos" }),
            (0, b.jsx)(g.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 2 },
              children: K.length
                ? K.map((e, n) =>
                    (0, b.jsxs)(
                      o.default,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                          paddingVertical: 12,
                          borderTopWidth: n ? 1 : 0,
                          borderColor: x.C.line2,
                        },
                        children: [
                          (0, b.jsxs)(o.default, {
                            style: { flex: 1 },
                            children: [
                              (0, b.jsx)(g.T, { w: "semibold", children: e.name }),
                              (0, b.jsxs)(g.T, {
                                size: 13,
                                color: x.C.muted,
                                children: [
                                  (0, u.eqKeys)(e).length ? (0, u.eqKeys)(e).map(N).join(", ") : "Sin tratamiento asignado",
                                  "\n",
                                  (0, C.eur)((0, u.equipmentCostPerUse)(e)),
                                  " por aplicaci\xf3n \xb7 m\xednimo ",
                                  Math.ceil(e.uses_per_month),
                                  " sesiones al mes",
                                ],
                              }),
                              (0, b.jsx)(t.default, {
                                onPress: () => (SMQ(e), SML(e.minis ?? [])),
                                hitSlop: 6,
                                style: { marginTop: 6, alignSelf: "flex-start", backgroundColor: x.C.brandTint, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
                                children: (0, b.jsx)(g.T, { w: "semibold", size: 12, color: x.C.brand, children: `Mini-servicios de 10\u201315 min: ${(e.minis ?? []).length} \u203a` }),
                              }),
                            ],
                          }),
                          (0, b.jsxs)(o.default, {
                            style: { alignItems: "flex-end", gap: 10 },
                            children: [
                              (0, b.jsx)(t.default, {
                                onPress: () => editar(e),
                                hitSlop: 8,
                                children: (0, b.jsx)(g.T, { w: "semibold", size: 13, color: x.C.brand, children: EID === e.id ? "Editando \u2193" : "Editar" }),
                              }),
                              (0, b.jsx)(t.default, {
                                onPress: () => M(e.id),
                                hitSlop: 8,
                                children: (0, b.jsx)(g.T, { size: 13, color: x.C.low, children: "Quitar" }),
                              }),
                            ],
                          }),
                        ],
                      },
                      e.id,
                    ),
                  )
                : (0, b.jsx)(g.T, {
                    size: 13,
                    color: x.C.muted,
                    style: { paddingVertical: 12 },
                    children: "A\xfan no has a\xf1adido ning\xfan aparato. Si no tienes, pulsa \xabPaso siguiente\xbb.",
                  }),
            }),
            MQ
              ? (0, b.jsxs)(g.Card, {
                  style: { padding: 16, marginTop: 12, borderWidth: 1.5, borderColor: x.C.brand },
                  children: [
                    (0, b.jsx)(g.T, { w: "bold", size: 16, children: `Mini-servicios con ${MQ.name}` }),
                    (0, b.jsx)(g.T, {
                      size: 13,
                      color: x.C.muted,
                      style: { marginTop: 4, lineHeight: 18 },
                      children: "Usos de 10\u201315 min para tratar algo concreto que a la clienta le interese, al terminar otro tratamiento. Pon todos los que permita el aparato: as\xed tienes opciones cuando lo presentas.",
                    }),
                    ...ML.map((q, k9) =>
                      (0, b.jsxs)(
                        o.default,
                        {
                          style: { marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderColor: x.C.line2 },
                          children: [
                            (0, b.jsx)(s.default, {
                              value: q.objetivo,
                              onChangeText: (v9) => SML(ML.map((z9, j9) => (j9 === k9 ? { ...z9, objetivo: v9 } : z9))),
                              placeholder: "Para qu\xe9: ej. piernas cansadas, inflamaci\xf3n, celulitis acuosa",
                              placeholderTextColor: x.C.faint,
                              style: { backgroundColor: x.C.surface2, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, color: x.C.text },
                            }),
                            (0, b.jsxs)(o.default, {
                              style: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" },
                              children: [
                                ...[10, 15].map((m9) =>
                                  (0, b.jsx)(
                                    t.default,
                                    {
                                      onPress: () => SML(ML.map((z9, j9) => (j9 === k9 ? { ...z9, min: m9 } : z9))),
                                      style: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: q.min === m9 ? x.C.brand : x.C.surface2 },
                                      children: (0, b.jsx)(g.T, { w: "semibold", size: 13, color: q.min === m9 ? "#fff" : x.C.text, children: `${m9} min` }),
                                    },
                                    "m" + m9,
                                  ),
                                ),
                                (0, b.jsx)(s.default, {
                                  value: String(q.precio ?? ""),
                                  onChangeText: (v9) => SML(ML.map((z9, j9) => (j9 === k9 ? { ...z9, precio: Number(v9.replace(",", ".")) || 0 } : z9))),
                                  keyboardType: "decimal-pad",
                                  style: { width: 64, backgroundColor: x.C.surface2, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, fontSize: 15, color: x.C.text },
                                }),
                                (0, b.jsx)(g.T, { size: 14, children: "\u20ac" }),
                                (0, b.jsx)(t.default, { onPress: () => SML(ML.filter((z9, j9) => j9 !== k9)), hitSlop: 6, children: (0, b.jsx)(g.T, { size: 13, color: x.C.low, children: "Quitar" }) }),
                              ],
                            }),
                            (0, b.jsx)(g.T, {
                              size: 12,
                              color: x.C.muted,
                              style: { marginTop: 4, lineHeight: 17 },
                              children: `Recomendado: 15\u201320 \u20ac (m\xe1s si el aparato lo requiere). No ocupa un hueco de agenda propio y el aparato ya lo pagan los tratamientos: solo cuenta el tiempo de la profesional, as\xed que por debajo de ${(0, C.eur)(minPrecio(MQ, q.min ?? 15))} pierdes dinero. Cada uso suma a las sesiones que necesita el aparato.`,
                            }),
                          ],
                        },
                        "mq" + k9,
                      ),
                    ),
                    (0, b.jsx)(t.default, {
                      onPress: () => SML([...ML, { objetivo: "", min: 15, precio: Math.max(15, minPrecio(MQ, 15)) }]),
                      style: { marginTop: 12, borderWidth: 1.5, borderColor: x.C.brand, borderRadius: 999, paddingVertical: 9, alignItems: "center" },
                      children: (0, b.jsx)(g.T, { w: "bold", size: 14, color: x.C.brand, children: "+ A\xf1adir mini-servicio" }),
                    }),
                    (0, b.jsxs)(o.default, {
                      style: { flexDirection: "row", gap: 10, marginTop: 12 },
                      children: [
                        (0, b.jsx)(o.default, {
                          style: { flex: 1 },
                          children: (0, b.jsx)(g.Button, {
                            label: "Guardar",
                            onPress: async () => {
                              try {
                                await w({ id: MQ.id, minis: ML.filter((q) => q.objetivo?.trim()) });
                                SMQ(null);
                              } catch (e9) {
                                (0, l.alert)("No se ha podido guardar", String(e9?.message ?? e9));
                              }
                            },
                          }),
                        }),
                        (0, b.jsx)(t.default, { onPress: () => SMQ(null), style: { justifyContent: "center", paddingHorizontal: 12 }, children: (0, b.jsx)(g.T, { size: 14, color: x.C.muted, children: "Cancelar" }) }),
                      ],
                    }),
                  ],
                })
              : null,
            (0, b.jsx)(g.T, {
              w: "bold",
              size: 17,
              style: { marginTop: 20, marginBottom: 8, marginLeft: 4 },
              children: EID ? `Editar ${V.name || "aparato"}` : "Calcular y/o a\xf1adir nueva aparatolog\xeda",
            }),
            (0, b.jsxs)(g.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 10 },
              children: [
                (0, b.jsx)(g.T, { size: 13, color: x.C.muted, children: "Nombre del aparato" }),
                (0, b.jsx)(s.default, {
                  value: V.name,
                  onChangeText: (e) => A((n) => ({ ...n, name: e })),
                  placeholder: "L\xe1ser de diodo",
                  placeholderTextColor: x.C.faint,
                  style: { fontSize: 16, paddingVertical: 8, color: x.C.text, borderBottomWidth: 1, borderColor: x.C.line2 },
                }),
              ],
            }),
            (0, b.jsx)(o.default, {
              style: { flexDirection: "row", backgroundColor: x.C.line, borderRadius: 12, padding: 3, gap: 2, marginTop: 10 },
              children: [
                ["renting", "Renting"],
                ["financiado", "Financiado"],
                ["contado", "Al contado"],
              ].map(([e, n]) =>
                (0, b.jsx)(
                  t.default,
                  {
                    onPress: () => P(e),
                    style: {
                      flex: 1,
                      paddingVertical: 9,
                      borderRadius: 12,
                      alignItems: "center",
                      backgroundColor: B === e ? x.C.surface : "transparent",
                    },
                    children: (0, b.jsx)(g.T, { w: "semibold", size: 14, color: B === e ? x.C.text : x.C.muted, children: n }),
                  },
                  e,
                ),
              ),
            }),
            (0, b.jsxs)(g.Card, {
              style: { paddingHorizontal: 16, paddingVertical: 4, marginTop: 10 },
              children: [
                "contado" === B
                  ? (0, b.jsx)(g.NumField, { label: "Precio de compra", value: V.price, suffix: "\u20ac", onChange: F("price") })
                  : (0, b.jsxs)(b.Fragment, {
                      children: [
                        (0, b.jsx)(g.NumField, { label: "Cuota mensual", value: V.payment, suffix: "\u20ac", onChange: F("payment") }),
                        (0, b.jsx)(g.NumField, { label: "N\xfamero de cuotas", value: V.cuotas, onChange: F("cuotas") }),
                      ],
                    }),
                (0, b.jsx)(g.NumField, {
                  label: "Mantenimiento y recambios",
                  value: V.maintenance,
                  suffix: "\u20ac",
                  hint: "al mes",
                  onChange: F("maintenance"),
                }),
                "renting" !== B
                  ? (0, b.jsxs)(b.Fragment, {
                      children: [
                        (0, b.jsx)(h.Lever, {
                          label: "Meses para amortizarlo",
                          value: V.months,
                          unit: " meses",
                          step: 6,
                          min: 6,
                          max: 84,
                          onChange: F("months"),
                        }),
                        (0, b.jsx)(g.T, {
                          size: 12,
                          color: x.C.muted,
                          style: { paddingBottom: 10, lineHeight: 17 },
                          children:
                            "Te recomendamos recuperar la inversi\xf3n antes de que acabe la garant\xeda (normalmente 2 a\xf1os). La ley permite amortizarlo en un m\xednimo de 7 a\xf1os, pero muchos aparatos se quedan anticuados antes.",
                        }),
                      ],
                    })
                  : (0, b.jsx)(g.T, {
                      size: 12,
                      color: x.C.muted,
                      style: { paddingBottom: 10 },
                      children: "En renting se amortiza en el tiempo del contrato.",
                    }),
              ],
            }),
            (0, b.jsxs)(g.Card, {
              style: { padding: 16, marginTop: 14 },
              children: [
                (0, b.jsxs)(g.T, {
                  size: 14,
                  color: x.C.muted,
                  children: ["Te cuesta ", (0, C.eur)(H), " al mes: ", (0, C.eur)(I), " cada d\xeda que abres."],
                }),
                (0, b.jsx)(h.Lever, {
                  label: "Coste por aplicaci\xf3n",
                  value: V.perUse,
                  unit: " \u20ac",
                  step: 1,
                  min: 1,
                  max: 200,
                  onChange: F("perUse"),
                }),
                (0, b.jsx)(g.T, { size: 14, color: x.C.muted, children: "Para amortizarlo tienes que hacer" }),
                (0, b.jsx)(g.T, {
                  w: "bold",
                  size: 26,
                  style: { marginTop: 2 },
                  children:
                    R < 1
                      ? "menos de 1 sesi\xf3n al d\xeda"
                      : `${(Math.ceil(10 * R) / 10).toString().replace(".", ",")} sesiones al d\xeda`,
                }),
                (0, b.jsxs)(g.T, {
                  size: 14,
                  color: x.C.muted,
                  children: ["unas ", G, " al mes", "renting" === B ? ` durante ${V.cuotas} meses` : ` durante ${V.months} meses`, "."],
                }),
                W
                  ? (0, b.jsxs)(g.T, {
                      size: 13,
                      color: x.C.mid,
                      style: { marginTop: 8 },
                      children: [
                        "Mientras pagas las cuotas sale cada mes ",
                        (0, C.eur)(V.payment + V.maintenance - H),
                        " m\xe1s de lo que cargas a los tratamientos.",
                      ],
                    })
                  : null,
              ],
            }),
            (0, b.jsx)(g.T, {
              w: "semibold",
              style: { marginTop: 16, marginLeft: 4 },
              children: "\xbfEn qu\xe9 tratamientos lo usar\xe1s?",
            }),
            (0, b.jsx)(g.T, {
              size: 13,
              color: x.C.muted,
              style: { marginBottom: 8, marginLeft: 4 },
              children:
                "A la izquierda, tu precio actual; a la derecha, c\xf3mo quedar\xeda sumando el coste del aparato. Marca los tratamientos en los que lo usar\xe1s.",
            }),
            (0, b.jsx)(g.Card, {
              style: { paddingHorizontal: 14, paddingVertical: 2 },
              children: k.map((e, n) => {
                const i = S.includes(e.service_key),
                  s = O(e);
                return (0, b.jsxs)(
                  t.default,
                  {
                    onPress: () => L((n) => (i ? n.filter((n) => n !== e.service_key) : [...n, e.service_key])),
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                      paddingVertical: 11,
                      borderTopWidth: n ? 1 : 0,
                      borderColor: x.C.line2,
                    },
                    children: [
                      (0, b.jsx)(o.default, {
                        style: {
                          width: 22,
                          height: 22,
                          borderRadius: 6,
                          borderWidth: 2,
                          borderColor: i ? x.C.brand : x.C.line,
                          backgroundColor: i ? x.C.brand : "transparent",
                          alignItems: "center",
                          justifyContent: "center",
                        },
                        children: i ? (0, b.jsx)(g.T, { w: "bold", size: 13, color: "#fff", children: "\u2713" }) : null,
                      }),
                      (0, b.jsx)(g.T, { size: 14, style: { flex: 1 }, numberOfLines: 1, children: e.label }),
                      (0, b.jsxs)(g.T, { size: 14, color: x.C.muted, children: [(0, C.eur)(s), " \u2192 "] }),
                      (0, b.jsx)(g.T, { w: "bold", size: 14, color: i ? x.C.brand : x.C.text, children: (0, C.eur)(s + $) }),
                    ],
                  },
                  e.service_key,
                );
              }),
            }),
            (0, b.jsx)(o.default, {
              style: { marginTop: 16 },
              children: (0, b.jsx)(g.Button, {
                label: EID ? "Guardar cambios" : "A\xf1adir a mis aparatos",
                onPress: async () => {
                  if (!V.name.trim()) return (0, l.alert)("Falta el nombre", "Ponle un nombre al aparato.");
                  try {
                    (await w({
                      ...(EID ? { id: EID } : {}),
                      name: V.name.trim(),
                      service_key: S[0] ?? null,
                      service_keys: S,
                      purchase_price: "renting" === B ? 0 : U,
                      monthly_payment: "renting" === B ? V.payment : 0,
                      months: "renting" === B ? V.cuotas : V.months,
                      maintenance_monthly: V.maintenance,
                      uses_per_month: Math.max(1, H / Math.max(1, V.perUse)),
                      owned: !0,
                    }),
                      (0, y.saved)(EID ? "Cambios guardados" : "A\xf1adido: su coste ya va en sus tratamientos"),
                      A((e) => ({ ...e, name: "" })),
                      L([]),
                      SEID(null));
                  } catch (e) {
                    (0, l.alert)("No se pudo guardar", e?.message ?? "");
                  }
                },
              }),
            }),
            (0, b.jsx)(g.T, {
              size: 12,
              color: x.C.muted,
              style: { marginTop: 6, textAlign: "center" },
              children: "Si solo quer\xedas calcularlo, no hace falta guardarlo.",
            }),
            (0, b.jsx)(f.GuideNext, { g: e }),
          ],
        }),
      });
    }
  },
  988,
  [11, 194, 118, 289, 26, 922, 290, 866, 886, 894, 913, 296, 287, 896, 889, 929, 986, 6],
);
