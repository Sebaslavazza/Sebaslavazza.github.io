__d(
  function (g, r, i, a, m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.StructuralCard = function ({ idea: e0, style: y }) {
        const j = (0, c.useRouter)(),
          { employees: T, center: CK, updateCenter: UC } = (0, h.useCenter)(),
          [ED, SED] = (0, t.useState)(null),
          [FS, SFS] = (0, t.useState)(null),
          [_, S] = (0, t.useState)(null),
          [k, R] = (0, t.useState)(!1),
          [v, w] = (0, t.useState)(!1),
          [z, P] = (0, t.useState)(null),
          [OI, SOI] = (0, t.useState)(null),
          [CAL, SCAL] = (0, t.useState)(!1);
        if (!e0) return null;
        const ST = e0.ctx?.st ?? {},
          PH = ST.perHour ?? 50,
          CN = (ST.cancels ?? 0) + (ST.noShows ?? 0),
          ESP = ST.espera ?? ST.leadDays ?? 0,
          DO = CK?.days_open ?? 6,
          EM = (T ?? []).filter((q) => !q.is_owner && !1 !== q.active && (q.hours_week ?? 0) > 0),
          CH = EM.length ? EM.reduce((a9, q) => a9 + ((q.salary_gross ?? 1300) * (q.payments ?? 14) * (1 + (q.ss_company_pct ?? 31) / 100)) / ((q.hours_week ?? 40) * 52), 0) / EM.length : 13,
          AMP = (() => {
            const hDia = (ST.served ?? 0) / (4.3 * DO),
              hSem = Math.round((Math.max(0, ESP - 7) * hDia) / 8),
              hEq = Math.round(EM.length * 1.8),
              hEx = Math.min(hSem, hEq),
              bEx = Math.round(hEx * 4.3 * (0.8 * PH - 1.25 * CH)),
              hMj = Math.min(hSem, 20),
              cMj = Math.round(20 * 4.33 * CH),
              bMj = Math.round(hMj * 4.3 * 0.8 * PH - cMj);
            return { hDia, hSem, hEq, hEx, bEx, hMj, cMj, bMj, mj: hSem >= 15 };
          })(),
          PCT = ESP > 21 ? 5 : 3,
          CALC = {
            espera: () => CN * 0.5 * PH,
            adelantado: () => CN * 0.4 * PH,
            puntaA: () => (ST.possible ?? 0) * 0.3 * ((ST.peakLowMarginPct ?? 0) / 100) * PH * 0.4,
            huecos: () => (ST.deadH ?? 0) * PH * 0.5,
            ampliar: () => Math.max(AMP.bEx, AMP.mj ? AMP.bMj : 0),
            precios: () => ((ST.served ?? 0) * PH * PCT) / 100,
          },
          EST = (e0.options ?? []).map((q) => {
            const v9 = CALC[q.calc]?.();
            return v9 > 0 ? Math.round(v9 / 10) * 10 : null;
          }),
          BEST = EST.reduce((bi, v9, k) => (null != v9 && (bi < 0 || v9 > EST[bi]) ? k : bi), -1),
          DETX = { precios: `Con tanta demanda puedes subir un ${PCT} % sin perder clientas: poco, para que no se note.` };
        const e = e0.options && null != OI && e0.options[OI] ? { ...e0, ...e0.options[OI], title: e0.title } : e0;
        const O = e.action_kind ?? (e.target ? "ir" : e.message_template ? "difusion" : null),
          FV = (CK?.franjas_ventaja ?? [])[0] ?? null,
          DN = ["domingo", "lunes", "martes", "mi\xe9rcoles", "jueves", "viernes", "s\xe1bado"],
          DL = ["D", "L", "M", "X", "J", "V", "S"],
          FR = [
            ["ma\xf1ana", "Ma\xf1ana", 9, 13],
            ["mediodia", "Mediod\xeda", 13, 16],
            ["tarde", "Tarde", 16, 20],
          ],
          SL = (() => {
            const m9 = new Map((e.ctx?.slots ?? []).map((q) => [q.h, q.pct])),
              out = [];
            for (const [h9, p9] of [...m9].sort((a9, b9) => a9[0] - b9[0]))
              m9.has(h9 + 1) && out.push({ desde: h9, hasta: h9 + 2, pct: (p9 + m9.get(h9 + 1)) / 2 });
            return out.length ? out : FR.map((f) => ({ desde: f[2], hasta: f[3], pct: null }));
          })(),
          DY = (e.ctx?.days ?? []).filter((q) => q.d > 0),
          openF = () => {
            if (FV) return void SFS({ ...FV, ventanas: FV.ventanas ?? [], bono: Math.max(10, FV.bono) });
            const ws = [...SL].filter((q) => null != q.pct).sort((a9, b9) => a9.pct - b9.pct),
              w1 = ws[0] ?? SL[SL.length - 1],
              w2 = ws.find((q) => (q.hasta <= w1.desde || q.desde >= w1.hasta) && q.pct - w1.pct <= 5),
              ds = [...DY].sort((a9, b9) => a9.pct - b9.pct),
              d2 = ds[1] && ds[1].pct - ds[0].pct <= 5 ? [ds[0].d, ds[1].d] : ds[0] ? [ds[0].d] : [2];
            SFS({ dias: d2.sort(), ventanas: [w1, w2].filter(Boolean).map((q) => ({ desde: q.desde, hasta: q.hasta })), bono: 10, horas: 4 });
          },
          isDone = v || ("franja" === O && !!FV);
        return (0, C.jsxs)(u.default, {
          style: [{ backgroundColor: x.C.agendaBg, borderRadius: 16, padding: 14 }, y],
          children: [
            (0, C.jsx)(f.T, {
              w: "bold",
              size: 11,
              color: x.C.agendaInk,
              style: { letterSpacing: 0.6 },
              children: "IDEA DE CAMBIO DE FONDO",
            }),
            e0.muestra ? (0, C.jsx)(f.T, { size: 10, color: x.C.muted, style: { marginTop: 2, letterSpacing: 0.4 }, children: e0.muestra }) : null,
            (0, C.jsx)(f.T, { w: "bold", size: 16, style: { marginTop: 6 }, children: e.title }),
            e0.why ? (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: e0.why }) : null,
            (0, C.jsx)(f.T, { size: 14, w: e0.options ? "bold" : void 0, style: { marginTop: e0.options ? 10 : 4, lineHeight: 20 }, children: e0.action }),
            ...(e0.options ?? []).map((op, k) =>
              (0, C.jsxs)(
                o.default,
                {
                  onPress: () => ((0, f.tap)(), SOI(OI === k ? null : k), w(!1), SED(null)),
                  style: {
                    flexDirection: "row",
                    marginTop: 8,
                    padding: 10,
                    borderRadius: 12,
                    backgroundColor: OI === k || BEST === k ? "#fff" : "rgba(255,255,255,0.55)",
                    borderWidth: 1.5,
                    borderColor: OI === k ? x.C.agendaInk : BEST === k ? x.C.up : "transparent",
                  },
                  children: [
                    (0, C.jsx)(f.T, { w: "bold", size: 14, color: x.C.agendaInk, style: { width: 22 }, children: OI === k ? "\u2713" : "\u25cb" }),
                    (0, C.jsxs)(u.default, {
                      style: { flex: 1 },
                      children: [
                        BEST === k ? (0, C.jsx)(f.T, { w: "bold", size: 10, color: x.C.up, style: { letterSpacing: 0.5, marginBottom: 2 }, children: "RECOMENDADA CON TUS DATOS" }) : null,
                        (0, C.jsx)(f.T, { size: 14, w: OI === k || BEST === k ? "bold" : void 0, children: op.label }),
                        null != EST[k] ? (0, C.jsxs)(f.T, { size: 12, w: "bold", color: x.C.up, style: { marginTop: 2 }, children: ["+", (0, b9.eur)(EST[k]), " al mes"] }) : null,
                        (op.detail || DETX[op.calc]) && OI === k ? (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 3, lineHeight: 17 }, children: op.detail ?? DETX[op.calc] }) : null,
                      ],
                    }),
                  ],
                },
                "op" + k,
              ),
            ),
            O && e.button_label
              ? (0, C.jsx)(o.default, {
                  onPress: () => {
                    if (((0, f.tap)(), "franja" === O)) return void openF();
                    if ("calculo" === O) return void SCAL(!0);
                    if ("ir" === O && e.target) j.push(e.target);
                    else {
                      if ("equipo" === O) {
                        const t = T.filter((e) => !e.is_owner && !1 !== e.active);
                        return void P({
                          title: e.button_label || "Mensaje al equipo",
                          sub: "Puedes cambiar el texto antes de enviarlo.",
                          recipients: t.map((e) => ({ name: e.name, phone: e.phone, email: e.email })),
                          template: e.message_template ?? "",
                        });
                      }
                      (R(!1), S(ED ?? e.message_template ?? ""));
                    }
                  },
                  style: {
                    alignSelf: "flex-start",
                    marginTop: 12,
                    backgroundColor: isDone ? x.C.upBg : x.C.agendaInk,
                    borderRadius: 999,
                    paddingHorizontal: 16,
                    paddingVertical: 9,
                  },
                  children: (0, C.jsx)(f.T, {
                    w: "bold",
                    size: 13,
                    color: isDone ? x.C.up : "#fff",
                    children: isDone ? ("franja" === O ? "En tu agenda \u2713 \xb7 Modificar" : "Hecho \u2713 \xb7 Modificar") : `${e.button_label} \u203a`,
                  }),
                })
              : null,
            (0, C.jsx)(l.default, {
              visible: CAL,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SCAL(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SCAL(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "85%" },
                  children: (0, C.jsxs)(s.default, {
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Ampliar horas: el c\xe1lculo" }),
                      ...[
                        ["1 \xb7 Horas que necesitas", `Para bajar la espera de ${ESP} a 7 d\xedas en 2 meses necesitas ${AMP.hSem} h m\xe1s a la semana.`],
                        ["2 \xb7 Con horas extra de tu equipo", `Tu equipo puede hacer unas ${AMP.hEq} h extra a la semana (el m\xe1ximo legal son 80 h al a\xf1o por persona). ${AMP.hEx < AMP.hSem ? `Cubre ${AMP.hEx} de las ${AMP.hSem} h.` : "Cubre todas las horas."}`],
                        ["3 \xb7 Lo que te deja", `${AMP.hEx} h extra a la semana te dejan ${(0, b9.eur)(AMP.bEx)} al mes, pagando la hora extra a ${(0, b9.eur)(Math.round(1.25 * CH))} y descontando un 20 % de producto.`],
                        ...(AMP.mj ? [["Comparar \xb7 Una persona a media jornada", `20 h a la semana te cuestan ${(0, b9.eur)(AMP.cMj)} al mes con Seguridad Social. Cubre ${AMP.hMj} h y te deja ${(0, b9.eur)(AMP.bMj)} al mes.`]] : []),
                      ].map(([h9, t9], k9) =>
                        (0, C.jsxs)(u.default, { style: { marginTop: 14, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 }, children: [(0, C.jsx)(f.T, { w: "bold", size: 14, children: h9 }), (0, C.jsx)(f.T, { size: 13, style: { marginTop: 4, lineHeight: 19 }, children: t9 })] }, "c" + k9),
                      ),
                      (0, C.jsx)(f.T, {
                        size: 13,
                        w: "bold",
                        style: { marginTop: 14 },
                        children: AMP.mj ? (AMP.bMj > AMP.bEx ? "Te sale mejor sumar una persona a media jornada." : "Te salen mejor las horas extra del equipo.") : "Con horas extra del equipo es suficiente.",
                      }),
                      (0, C.jsx)(o.default, {
                        onPress: () => (SCAL(!1), w(!0)),
                        style: { marginTop: 16, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
                        children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Entendido" }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: null != _,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => (SED(_), S(null)),
              children: (0, C.jsx)(o.default, {
                onPress: () => (SED(_), S(null)),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: {
                    backgroundColor: x.C.bg,
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                    padding: 20,
                    paddingBottom: 34,
                    maxHeight: "85%",
                  },
                  children: (0, C.jsxs)(s.default, {
                    keyboardShouldPersistTaps: "handled",
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: e.button_label }),
                      (0, C.jsx)(f.T, {
                        size: 13,
                        color: x.C.muted,
                        style: { marginTop: 4 },
                        children:
                          e.sheet_sub
                            ? e.sheet_sub
                            : "copiar" === O
                            ? "Cambia lo que necesites y p\xe9galo en tu programa de agenda."
                            : "Cambia lo que necesites y env\xedalo a tu lista de difusi\xf3n, estados o redes.",
                      }),
                      (0, C.jsx)(d.default, {
                        value: _ ?? "",
                        onChangeText: S,
                        multiline: !0,
                        style: {
                          marginTop: 12,
                          minHeight: 120,
                          backgroundColor: x.C.surface,
                          borderRadius: 14,
                          padding: 12,
                          fontSize: 15,
                          color: x.C.text,
                          textAlignVertical: "top",
                        },
                      }),
                      (0, C.jsxs)(u.default, {
                        style: { flexDirection: "row", gap: 8, marginTop: 14 },
                        children: [
                          "copiar" !== O
                            ? (0, C.jsx)(o.default, {
                                onPress: () => {
                                  ((0, f.tap)(), n.default.openURL("https://wa.me/?text=" + encodeURIComponent(_ ?? "")), w(!0), SED(_), S(null));
                                },
                                style: {
                                  flex: 1,
                                  backgroundColor: x.C.brand,
                                  borderRadius: 999,
                                  paddingVertical: 12,
                                  alignItems: "center",
                                },
                                children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Enviar por WhatsApp" }),
                              })
                            : null,
                          (0, C.jsx)(o.default, {
                            onPress: async () => {
                              (0, f.tap)();
                              try {
                                (await p.setStringAsync(_ ?? ""), R(!0), w(!0));
                              } catch {}
                            },
                            style: {
                              flex: 1,
                              backgroundColor: "copiar" === O ? x.C.brand : x.C.surface,
                              borderRadius: 999,
                              paddingVertical: 12,
                              alignItems: "center",
                            },
                            children: (0, C.jsx)(f.T, {
                              w: "bold",
                              size: 14,
                              color: "copiar" === O ? "#fff" : x.C.text,
                              children: k ? "Copiado \u2713" : "Copiar texto",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(b.SendSheet, { req: z, onClose: () => P(null), onSent: () => w(!0) }),
            (() => {
              if (!FS) return null;
              const ph = e.ctx?.perHour ?? 45,
                gana = Math.max(0, Math.round(FS.horas * (ph - FS.bono) * 4.3)),
                cost = Math.round(FS.horas * FS.bono * 4.3),
                set = (o9) => SFS((q) => ({ ...q, ...o9 })),
                chip = (on, label, press, k) =>
                  (0, C.jsx)(
                    o.default,
                    {
                      onPress: press,
                      style: {
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        borderRadius: 999,
                        minWidth: 40,
                        alignItems: "center",
                        backgroundColor: on ? x.C.brand : x.C.surface,
                      },
                      children: (0, C.jsx)(f.T, { w: "semibold", size: 13, color: on ? "#fff" : x.C.text, children: label }),
                    },
                    k,
                  ),
                step = (val, d, fmt, min, max, k) =>
                  (0, C.jsxs)(
                    u.default,
                    {
                      style: { flexDirection: "row", alignItems: "center", gap: 10 },
                      children: [
                        chip(!1, "\u2212", () => set({ [k]: Math.max(min, val - d) }), "m"),
                        (0, C.jsx)(f.T, { w: "bold", size: 16, style: { minWidth: 56, textAlign: "center" }, children: fmt(val) }),
                        chip(!1, "+", () => set({ [k]: Math.min(max, val + d) }), "p"),
                      ],
                    },
                  ),
                lbl = (t9, s9) =>
                  (0, C.jsxs)(u.default, {
                    style: { marginTop: 16, marginBottom: 8 },
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 14, children: t9 }),
                      s9 ? (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 1 }, children: s9 }) : null,
                    ],
                  });
              return (0, C.jsx)(l.default, {
                visible: !0,
                transparent: !0,
                animationType: "slide",
                onRequestClose: () => SFS(null),
                children: (0, C.jsx)(o.default, {
                  onPress: () => SFS(null),
                  style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                  children: (0, C.jsx)(o.default, {
                    onPress: () => {},
                    style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "90%" },
                    children: (0, C.jsxs)(s.default, {
                      children: [
                        (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Franja con ventaja" }),
                        (0, C.jsx)(f.T, {
                          size: 13,
                          color: x.C.muted,
                          style: { marginTop: 4, lineHeight: 18 },
                          children: "Un horario fijo en el que tus clientas tienen siempre una bonificaci\xf3n. Decide si te compensa: se marca en tu agenda y puedes cambiarlo o quitarlo cuando quieras.",
                        }),
                        lbl("D\xedas"),
                        (0, C.jsx)(u.default, {
                          style: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
                          children: [1, 2, 3, 4, 5, 6].map((d9) =>
                            chip(FS.dias.includes(d9), DL[d9] + ((q) => (q ? ` ${Math.round(q.pct)} %` : ""))(DY.find((q) => q.d === d9)), () => set({ dias: FS.dias.includes(d9) ? FS.dias.filter((q) => q !== d9) : [...FS.dias, d9].sort() }), d9),
                          ),
                        }),
                        lbl("Horario", "Una franja, o dos si est\xe1n igual de vac\xedas. Entre par\xe9ntesis, lo llena que est\xe1 hoy"),
                        (0, C.jsx)(u.default, {
                          style: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
                          children: SL.map((w9) => {
                            const on = FS.ventanas.some((q) => q.desde === w9.desde),
                              clash = (q) => q.desde < w9.hasta && w9.desde < q.hasta && q.desde !== w9.desde;
                            return chip(
                              on,
                              `${w9.desde}\u2013${w9.hasta} h${null == w9.pct ? "" : ` (${Math.round(w9.pct)} %)`}`,
                              () =>
                                set({
                                  ventanas: on
                                    ? FS.ventanas.filter((q) => q.desde !== w9.desde)
                                    : [...FS.ventanas.filter((q) => !clash(q)), { desde: w9.desde, hasta: w9.hasta }].slice(-2),
                                }),
                              w9.desde,
                            );
                          }),
                        }),
                        lbl("Bonificaci\xf3n fija por cita", "En euros, que la clienta lo entiende mejor que un %"),
                        step(FS.bono, 5, (q) => `${q} \u20ac`, 10, 50, "bono"),
                        (0, C.jsx)(f.T, {
                          size: 12,
                          color: x.C.muted,
                          style: { marginTop: 6, lineHeight: 17 },
                          children: `Solo en tratamientos desde ${Math.ceil(FS.bono / 0.15)} \u20ac, para que la bonificaci\xf3n no pase del 15 % del precio. M\xednimo 10 \u20ac.`,
                        }),
                        lbl("Horas que esperas llenar a la semana"),
                        step(FS.horas, 1, (q) => `${q} h`, 1, 20, "horas"),
                        (0, C.jsxs)(u.default, {
                          style: { marginTop: 16, backgroundColor: x.C.surface, borderRadius: 14, padding: 14 },
                          children: [
                            (0, C.jsx)(f.T, { size: 13, color: x.C.muted, children: "Cu\xe1nto te aportar\xeda al mes" }),
                            (0, C.jsxs)(f.T, { w: "bold", size: 24, color: gana > 0 ? x.C.up : x.C.low, style: { marginTop: 2 }, children: ["+", gana, " \u20ac"] }),
                            (0, C.jsx)(f.T, {
                              size: 12,
                              color: x.C.muted,
                              style: { marginTop: 4, lineHeight: 17 },
                              children: `${FS.horas} h a la semana \xd7 ${Math.round(ph)} \u20ac/h que factura tu agenda, menos ${cost} \u20ac de bonificaciones al mes. Son horas que hoy est\xe1n vac\xedas.`,
                            }),
                          ],
                        }),
                        (0, C.jsx)(o.default, {
                          disabled: !FS.dias.length || !FS.ventanas.length,
                          onPress: async () => {
                            (0, f.tap)();
                            try {
                              await UC({ franjas_ventaja: [{ dias: FS.dias, ventanas: FS.ventanas, bono: FS.bono, horas: FS.horas, desde_precio: Math.ceil(FS.bono / 0.15) }] });
                            } catch {}
                            (w(!0), SFS(null));
                          },
                          style: {
                            marginTop: 18,
                            backgroundColor: FS.dias.length && FS.ventanas.length ? x.C.brand : x.C.line,
                            borderRadius: 999,
                            paddingVertical: 13,
                            alignItems: "center",
                          },
                          children: (0, C.jsx)(f.T, { w: "bold", size: 15, color: "#fff", children: FV ? "Guardar cambios" : "A\xf1adir a mi agenda" }),
                        }),
                        FV
                          ? (0, C.jsx)(o.default, {
                              onPress: async () => {
                                (0, f.tap)();
                                try {
                                  await UC({ franjas_ventaja: [] });
                                } catch {}
                                (w(!1), SFS(null));
                              },
                              style: { marginTop: 10, paddingVertical: 10, alignItems: "center" },
                              children: (0, C.jsx)(f.T, { w: "semibold", size: 14, color: x.C.low, children: "Quitar la franja" }),
                            })
                          : null,
                      ],
                    }),
                  }),
                }),
              });
            })(),
          ],
        });
      }));
    var t = r(_d[0]),
      n = e(r(_d[1])),
      l = e(r(_d[2])),
      o = e(r(_d[3])),
      s = e(r(_d[4])),
      d = e(r(_d[5])),
      u = e(r(_d[6])),
      c = r(_d[7]),
      p = (function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        return (
          e &&
            Object.keys(e).forEach(function (n) {
              if ("default" !== n) {
                var l = Object.getOwnPropertyDescriptor(e, n);
                Object.defineProperty(
                  t,
                  n,
                  l.get
                    ? l
                    : {
                        enumerable: !0,
                        get: function () {
                          return e[n];
                        },
                      },
                );
              }
            }),
          (t.default = e),
          t
        );
      })(r(_d[8])),
      f = r(_d[9]),
      b = r(_d[10]),
      h = r(_d[11]),
      x = r(_d[12]),
      C = r(_d[13]),
      b9 = r(_d[14]);
  },
  897,
  [11, 457, 470, 194, 118, 289, 26, 298, 898, 296, 907, 866, 287, 6, 896],
);
