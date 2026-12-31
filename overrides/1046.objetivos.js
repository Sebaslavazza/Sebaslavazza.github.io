__d(
  function (_g, r, _i, _a, m, _e, d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return y;
        },
      }));
    var i = r(d[0]),
      t = e(r(d[1])),
      s = e(r(d[2])),
      o = e(r(d[3])),
      a = r(d[4]),
      l = r(d[5]),
      n = r(d[6]),
      c = r(d[7]),
      u = r(d[8]),
      g = r(d[9]),
      h = r(d[10]),
      p = r(d[11]),
      x = r(d[12]),
      b = r(d[13]),
      j = r(d[14]);
    const f = (e, i, t) =>
      (0, j.jsxs)(o.default, {
        style: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
        children: [
          (0, j.jsx)(u.T, { size: 13, color: x.C.muted, children: e }),
          (0, j.jsx)(u.T, { w: t ? "bold" : "semibold", size: 13, color: t ? x.C.brand : x.C.text, children: i }),
        ],
      });
    function y() {
      const {
          center: e,
          employees: y,
          fixed: C,
          equipment: w,
          costs: T,
          updateCenter: v,
          confirmSteps: _,
          saveEmployee: z,
        } = (0, l.useCenter)(),
        M = (0, h.useGuide)("objetivos"),
        S = e ?? {},
        [B, V] = (0, i.useState)(!1),
        k = (0, n.commOf)(y),
        [I, $] = (0, i.useState)(k.cab || 5),
        [P, O] = (0, i.useState)(k.prod || 10),
        [q, D] = (0, i.useState)(k.bonusQ || 300),
        G = (0, n.teamTargets)(
          { center: { ...S, retail_share_pct: 0 }, employees: y, fixed: C, equipment: w, costs: T },
          S.target_profit ?? 3e3,
          { cab: 0, prod: 0, bonusQ: 0 },
        ),
        { fixedM: H, minimum: L } = G,
        W = (0, c.minuteCost)({ center: e, employees: y, fixed: C }),
        E = T.filter((e) => !e.archived && e.price && e.duration_min).map((e) => (e.price / e.duration_min) * 60),
        F = E.length ? E.reduce((e, i) => e + i, 0) / E.length : 60,
        R = E.length ? Math.max(...E) : F,
        A = 100 * Math.round((W.hours * F) / 100),
        N = 100 * Math.round((W.hours * R) / 100),
        [GP, SGP] = (0, i.useState)(S.target_profit ?? 3e3),
        [RS, SRS] = (0, i.useState)(S.retail_share_pct ?? 25),
        X = (0, n.pvprMedio)(S),
        Y = (0, n.sellers)(y),
        ie = y.filter((e) => !1 !== e.active).filter((e) => !e.is_owner),
        // De lo que quiere ganar a lo que tiene que facturar: se busca la facturaci\xf3n que deja ese beneficio
        calc9 = (T9) => {
          const Q9 = T9 * (1 - RS / 100),
            e9 = (T9 * RS) / 100,
            Z9 = Y.length ? e9 / Y.length : 0,
            c9 = ie.reduce((a9, w9) => {
              const s9 = G.shares[w9.id] ?? 0;
              return a9 + (I / 100) * Math.max(0, Q9 * s9 - L * s9) + (P / 100) * ((w9.hours_week ?? 0) > 0 ? Z9 : 0);
            }, 0),
            n9 = Q9 + e9 > L ? (q * ie.length) / 3 : 0;
          return { Q9, e9, Z9, pr: Q9 * G.kc + e9 * G.kr - H - c9 - n9 };
        },
        TT = (() => {
          let lo = 0,
            hi = 1e6;
          for (let k9 = 0; k9 < 60; k9++) {
            const md = (lo + hi) / 2;
            calc9(md).pr < GP ? (lo = md) : (hi = md);
          }
          return 100 * Math.ceil(hi / 100);
        })(),
        { Q9: Q, e9: ee, Z9: Z } = calc9(TT),
        J = X > 0 ? Math.round((Z / (n.WEEKS * X)) * 10) / 10 : 0,
        HMIN = W.hours > 0 ? Math.ceil(Q / W.hours) : null,
        re = (e) => {
          const i = G.shares[e.id] ?? 0,
            t = Q * i,
            s = (e.hours_week ?? 0) > 0 ? Z : 0,
            o = L * i;
          return { cabI: t, venI: s, ideal: t + s, com: e.is_owner ? 0 : (I / 100) * Math.max(0, t - o) + (P / 100) * s };
        },
        te = ie.reduce((e, i) => e + re(i).com, 0),
        se = ie.reduce((e, i) => e + (P / 100) * re(i).venI, 0),
        oe = te - se,
        ae = (e, i, s, a, l) =>
          (0, j.jsxs)(o.default, {
            style: { flexDirection: "row", alignItems: "center", gap: 4 },
            children: [
              (0, j.jsx)(t.default, {
                onPress: () => {
                  ((0, u.tap)(), l(Math.max(0, Math.round(100 * (e - i)) / 100)));
                },
                style: {
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: x.C.surface2,
                  alignItems: "center",
                  justifyContent: "center",
                },
                children: (0, j.jsx)(u.T, { w: "bold", size: 15, children: "\u2212" }),
              }),
              (0, j.jsx)(u.NumBox, {
                value: e,
                unit: a,
                min: 0,
                max: s,
                onChange: l,
                label: "valor",
                size: 14,
                boxStyle: { minWidth: 66, height: 32 },
              }),
              (0, j.jsx)(t.default, {
                onPress: () => {
                  ((0, u.tap)(), l(Math.min(s, Math.round(100 * (e + i)) / 100)));
                },
                style: {
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: x.C.surface2,
                  alignItems: "center",
                  justifyContent: "center",
                },
                children: (0, j.jsx)(u.T, { w: "bold", size: 15, children: "+" }),
              }),
            ],
          }),
        le = (e, i, t, s, a) =>
          (0, j.jsxs)(o.default, {
            style: { paddingVertical: 8 },
            children: [
              (0, j.jsxs)(o.default, {
                style: { flexDirection: "row", alignItems: "center", gap: 8 },
                children: [
                  (0, j.jsx)(u.T, { w: a ? "bold" : "medium", size: 14, style: { flex: 1 }, children: e }),
                  null != t ? (0, j.jsx)(u.T, { w: "bold", size: 15, style: { minWidth: 76, textAlign: "right" }, children: t }) : i,
                ],
              }),
              null != t && i
                ? (0, j.jsxs)(o.default, {
                    style: { flexDirection: "row", alignItems: "center", marginTop: 4, gap: 8 },
                    children: [i, s ? (0, j.jsx)(u.T, { size: 11, color: x.C.muted, style: { flex: 1 }, children: s }) : null],
                  })
                : s
                  ? (0, j.jsx)(u.T, { size: 11, color: x.C.muted, children: s })
                  : null,
            ],
          }),
        ne = Q + ee > L ? (q * ie.length) / 3 : 0,
        de = Q * G.kc + ee * G.kr - H - te - ne,
        ce = y,
        ue = (e) => (i) => {
          (e(i), V(!1));
        };
      return (0, j.jsx)(a.SafeAreaView, {
        style: { flex: 1, backgroundColor: x.C.bg },
        children: (0, j.jsxs)(s.default, {
          contentContainerStyle: { padding: 16, paddingBottom: 40 },
          children: [
            (0, j.jsx)(g.GuideTop, { g: M }),
            (0, j.jsx)(u.BackHeader, { below: (0, j.jsx)(g.GuidePrev, { g: M }), title: "Objetivos del centro" }),
            (0, j.jsxs)(u.Card, {
              style: { paddingHorizontal: 14, paddingVertical: 6, marginBottom: 18 },
              children: [
                le(
                  "\xbfCu\xe1nto quieres ganar al mes?",
                  (0, j.jsx)(u.NumBox, {
                    value: GP,
                    unit: " \u20ac",
                    min: 0,
                    max: 1e6,
                    onChange: ue(SGP),
                    label: "Beneficio que quieres ganar al mes",
                    size: 15,
                    boxStyle: { minWidth: 90, height: 34 },
                  }),
                  null,
                  "Lo que te queda despu\xe9s de pagar sueldos, gastos, producto y comisiones.",
                ),
                le(
                  "\xbfQu\xe9 parte de tu facturaci\xf3n quieres que sea venta de producto?",
                  ae(RS, 5, 80, " %", ue(SRS)),
                  null,
                  "M\xednimo recomendado: 25 % venta / 75 % cabina. Lo ideal: 50 % / 50 % o m\xe1s en venta. T\xfa decides seg\xfan c\xf3mo trabajes.",
                ),
                (0, j.jsx)(o.default, { style: { height: 1, backgroundColor: x.C.line, marginVertical: 8 } }),
                (0, j.jsx)(u.T, { size: 14, color: x.C.muted, children: "Para conseguirlo tienes que facturar" }),
                (0, j.jsx)(u.T, { w: "bold", size: 28, style: { marginTop: 2 }, children: `${(0, p.eur)(TT)} al mes` }),
                f("Cabina (tratamientos)", (0, p.eur)(Q)),
                f("Venta de producto", `${(0, p.eur)(ee)} \xb7 unas ${String(J).replace(".", ",")} unidades por persona a la semana`),
                (0, j.jsxs)(u.T, { size: 14, style: { marginTop: 8 }, children: ["Cada hora de tratamiento tiene que facturar al menos ", (0, j.jsx)(u.T, { w: "bold", size: 14, color: x.C.brand, children: HMIN ? (0, p.eur)(HMIN) : "\u2014" })] }),
                (0, j.jsx)(u.T, {
                  size: 12,
                  color: Q > N ? x.C.low : x.C.muted,
                  style: { marginTop: 6, marginBottom: 6, lineHeight: 17 },
                  children:
                    Q > N
                      ? `Con tus horas no llegas a esta cabina ni haciendo solo los tratamientos m\xe1s caros (m\xe1ximo ${(0, p.eur)(N)}): sube precios o vende m\xe1s.`
                      : Q > A
                        ? `Por encima de lo que da tu precio medio (${(0, p.eur)(A)}): tendr\xe1s que subir precios, hacer m\xe1s tratamientos de los caros o vender m\xe1s.`
                        : `Con la agenda al 75 % y tu precio medio puedes facturar ${(0, p.eur)(A)} en cabina: es alcanzable.`,
                }),
              ],
            }),
            (0, j.jsx)(u.T, {
              w: "semibold",
              size: 13,
              color: x.C.muted,
              style: { marginBottom: 8, marginLeft: 4 },
              children: "1 \xb7 M\xednimo para cubrir gastos (facturaci\xf3n de cabina)",
            }),
            (0, j.jsx)(u.Card, {
              style: { padding: 16 },
              children: (0, j.jsx)(u.T, { w: "bold", size: 28, children: H ? `${(0, p.eur)(L)} al mes` : "\u2014" }),
            }),
            ce.length
              ? (0, j.jsxs)(j.Fragment, {
                  children: [
                    (0, j.jsx)(u.T, {
                      w: "semibold",
                      size: 13,
                      color: x.C.muted,
                      style: { marginTop: 18, marginBottom: 8, marginLeft: 4 },
                      children: "Objetivo m\xednimo personal",
                    }),
                    (0, j.jsx)(u.Card, {
                      style: { paddingHorizontal: 16, paddingVertical: 2 },
                      children: ce.map((e, i) => {
                        const t = G.by[e.id];
                        return (0, j.jsxs)(
                          o.default,
                          {
                            style: {
                              flexDirection: "row",
                              alignItems: "center",
                              paddingVertical: 11,
                              borderTopWidth: i ? 1 : 0,
                              borderColor: x.C.line2,
                            },
                            children: [
                              (0, j.jsx)(u.T, { size: 15, style: { flex: 1 }, children: e.name }),
                              (0, j.jsx)(u.T, { w: "bold", size: 15, children: t ? (0, p.eur)(t.min) : "\u2014" }),
                            ],
                          },
                          e.id,
                        );
                      }),
                    }),
                  ],
                })
              : null,
            (0, j.jsx)(u.T, {
              w: "semibold",
              size: 13,
              color: x.C.muted,
              style: { marginTop: 18, marginBottom: 4, marginLeft: 4 },
              children: "2 \xb7 Comisiones y bonus del equipo",
            }),
            (0, j.jsx)(u.T, {
              size: 13,
              color: x.C.muted,
              style: { marginBottom: 8, marginLeft: 4, lineHeight: 18 },
              children:
                "La comisi\xf3n de servicios se paga una vez cubren su coste de empresa (m\xednimo personal); la de productos, desde el primer producto. El bonus es trimestral y se cobra al llegar al objetivo ideal trimestral.",
            }),
            (0, j.jsxs)(u.Card, {
              style: { paddingHorizontal: 14, paddingVertical: 6 },
              children: [
                (0, j.jsxs)(o.default, {
                  style: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
                  children: [
                    (0, j.jsx)(u.T, { w: "bold", size: 17, style: { flex: 1 }, children: "Total mensual cabina + venta" }),
                    (0, j.jsx)(u.T, { w: "bold", size: 22, children: (0, p.eur)(Q + ee) }),
                  ],
                }),
                (0, j.jsx)(o.default, { style: { height: 1, backgroundColor: x.C.line, marginVertical: 6 } }),
                le(
                  "Comisi\xf3n sobre servicios",
                  ae(I, 0.5, 20, " %", ue($)),
                  `\u2212 ${(0, p.eur)(oe)}`,
                  "Sobre lo que factura en cabina por encima de su m\xednimo personal (lo que cuesta a la empresa).",
                ),
                le(
                  "Comisi\xf3n sobre productos",
                  ae(P, 1, 30, " %", ue(O)),
                  `\u2212 ${(0, p.eur)(se)}`,
                  "Sobre toda su venta de producto, desde el primer producto.",
                ),
                le(
                  "Bonus trimestral",
                  ae(q, 25, 3e3, " \u20ac", ue(D)),
                  `\u2212 ${(0, p.eur)(ne)}`,
                  "Se cobra cada trimestre si llega a su objetivo ideal de los tres meses. Aqu\xed, repartido por meses.",
                ),
                (0, j.jsx)(o.default, { style: { height: 1, backgroundColor: x.C.line, marginVertical: 6 } }),
                (0, j.jsxs)(o.default, {
                  style: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
                  children: [
                    (0, j.jsx)(u.T, { w: "bold", size: 17, style: { flex: 1 }, children: "Beneficio mensual" }),
                    (0, j.jsx)(u.T, { w: "bold", size: 24, color: de >= 0 ? x.C.up : x.C.low, children: (0, p.eur)(de) }),
                  ],
                }),
              ],
            }),
            ce.length
              ? (0, j.jsxs)(j.Fragment, {
                  children: [
                    (0, j.jsx)(u.T, {
                      w: "semibold",
                      size: 13,
                      color: x.C.muted,
                      style: { marginTop: 18, marginBottom: 8, marginLeft: 4 },
                      children: "Objetivo ideal de cada persona",
                    }),
                    (0, j.jsx)(u.Card, {
                      style: { paddingHorizontal: 16, paddingVertical: 4 },
                      children: ce.map((e, i) => {
                        const { ideal: t, com: s } = re(e);
                        return (0, j.jsxs)(
                          o.default,
                          {
                            style: { paddingVertical: 12, borderTopWidth: i ? 1 : 0, borderColor: x.C.line2 },
                            children: [
                              (0, j.jsx)(u.T, { w: "semibold", size: 15, children: e.name }),
                              f("Objetivo ideal", (0, p.eur)(t), !0),
                              e.is_owner
                                ? (0, j.jsx)(u.T, {
                                    size: 12,
                                    color: x.C.muted,
                                    style: { marginTop: 4 },
                                    children: "Eres t\xfa: sin comisi\xf3n.",
                                  })
                                : (0, j.jsxs)(j.Fragment, {
                                    children: [
                                      f("Comisi\xf3n si llega", `${(0, p.eur)(s)} al mes`),
                                      f("Bonus trimestral", (0, p.eur)(q)),
                                      f(
                                        "Recibe al mes si lo consigue todo",
                                        (0, p.eur)((e.salary_gross ?? 0) * (e.prorated ? 1 : (e.payments ?? 14) / 12) + s + q / 3),
                                        !0,
                                      ),
                                      (0, j.jsx)(u.T, {
                                        size: 11,
                                        color: x.C.muted,
                                        children: "Sueldo bruto con pagas prorrateadas, m\xe1s comisi\xf3n y bonus repartido por meses.",
                                      }),
                                    ],
                                  }),
                            ],
                          },
                          e.id,
                        );
                      }),
                    }),
                  ],
                })
              : null,
            (0, j.jsx)(o.default, {
              style: { marginTop: 18 },
              children: (0, j.jsx)(u.Button, {
                label: B ? "Guardado \u2713" : M.active ? "Guardar y seguir" : "Guardar objetivos",
                onPress: async () => {
                  await v({ target_profit: Math.round(GP), retail_share_pct: RS, target_revenue: Math.round(Q + ee), target_cabin: Math.round(Q), retail_units_week: J, ...(HMIN ? { minute_rate: HMIN / 60 } : {}) });
                  for (const e of ce) {
                    const i = Math.round(re(e).ideal);
                    await z(
                      {
                        id: e.id,
                        target_monthly: i || null,
                        ...(e.is_owner ? {} : { commission_services_pct: I, commission_products_pct: P, bonus_ideal: q }),
                      },
                      { silent: !0 },
                    );
                  }
                  (await _(["objetivos", "objetivo"]), V(!0), (0, b.saved)("Objetivos guardados"), M.active && M.goNext(!0));
                },
              }),
            }),
          ],
        }),
      });
    }
  },
  1046,
  [11, 194, 118, 26, 290, 866, 867, 894, 296, 986, 929, 896, 287, 889, 6],
);
