__d(
  function (g, r, i, a, m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.StructuralCard = function ({ idea: e, style: y }) {
        const j = (0, c.useRouter)(),
          { employees: T, center: CK, updateCenter: UC } = (0, h.useCenter)(),
          [ED, SED] = (0, t.useState)(null),
          [FS, SFS] = (0, t.useState)(null),
          [_, S] = (0, t.useState)(null),
          [k, R] = (0, t.useState)(!1),
          [v, w] = (0, t.useState)(!1),
          [z, P] = (0, t.useState)(null);
        if (!e) return null;
        const O = e.action_kind ?? (e.target ? "ir" : e.message_template ? "difusion" : null),
          FV = (CK?.franjas_ventaja ?? [])[0] ?? null,
          DN = ["domingo", "lunes", "martes", "mi\xe9rcoles", "jueves", "viernes", "s\xe1bado"],
          DL = ["D", "L", "M", "X", "J", "V", "S"],
          FR = [
            ["ma\xf1ana", "Ma\xf1ana", 9, 13],
            ["mediodia", "Mediod\xeda", 13, 16],
            ["tarde", "Tarde", 16, 20],
          ],
          openF = () => {
            if (FV) return void SFS({ ...FV });
            const wd = DN.indexOf(String(e.ctx?.worstDay?.day ?? "").toLowerCase().replace(/s$/, "")),
              mm = /(\d+)\D+(\d+)/.exec(e.ctx?.worstSlot?.slot ?? ""),
              h0 = mm ? +mm[1] : 16,
              fr = (FR.find((f) => h0 >= f[2] && h0 < f[3]) ?? FR[2])[0];
            SFS({ dias: wd > 0 ? [wd] : [2, 3], franja: fr, bono: 10, horas: 4 });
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
            (0, C.jsx)(f.T, { w: "bold", size: 16, style: { marginTop: 6 }, children: e.title }),
            (0, C.jsx)(f.T, { size: 14, style: { marginTop: 4, lineHeight: 20 }, children: e.action }),
            O && e.button_label
              ? (0, C.jsx)(o.default, {
                  onPress: () => {
                    if (((0, f.tap)(), "franja" === O)) return void openF();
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
                          "copiar" === O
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
              const fr = FR.find((f) => f[0] === FS.franja) ?? FR[2],
                ph = e.ctx?.perHour ?? 45,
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
                            chip(FS.dias.includes(d9), DL[d9], () => set({ dias: FS.dias.includes(d9) ? FS.dias.filter((q) => q !== d9) : [...FS.dias, d9].sort() }), d9),
                          ),
                        }),
                        lbl("Horario"),
                        (0, C.jsx)(u.default, {
                          style: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
                          children: FR.map((f9) => chip(FS.franja === f9[0], `${f9[1]} \xb7 ${f9[2]}\u2013${f9[3]} h`, () => set({ franja: f9[0] }), f9[0])),
                        }),
                        lbl("Bonificaci\xf3n fija por cita", "La misma siempre, para que la clienta la recuerde"),
                        step(FS.bono, 5, (q) => `${q} \u20ac`, 5, 50, "bono"),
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
                          disabled: !FS.dias.length,
                          onPress: async () => {
                            (0, f.tap)();
                            try {
                              await UC({ franjas_ventaja: [{ dias: FS.dias, franja: fr[0], desde: fr[2], hasta: fr[3], bono: FS.bono, horas: FS.horas }] });
                            } catch {}
                            (w(!0), SFS(null));
                          },
                          style: {
                            marginTop: 18,
                            backgroundColor: FS.dias.length ? x.C.brand : x.C.line,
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
      C = r(_d[13]);
  },
  897,
  [11, 457, 470, 194, 118, 289, 26, 298, 898, 296, 907, 866, 287, 6],
);
