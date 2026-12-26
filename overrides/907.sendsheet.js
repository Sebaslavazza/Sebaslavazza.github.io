__d(
  function (g, _r, _i, a, m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.SendSheet = function ({ req: e, onClose: b, onSent: x }) {
        const C = (0, o.useRouter)(),
          { center: j, connections: y } = (0, d.useCenter)(),
          [T, w] = (0, n.useState)("whatsapp"),
          [z, v] = (0, n.useState)(""),
          [R, k] = (0, n.useState)({}),
          [S, A] = (0, n.useState)(!1),
          [E, O] = (0, n.useState)(null),
          [Xo, setXo] = (0, n.useState)({}),
          [Tm, setTm] = (0, n.useState)({});
        if (
          ((0, n.useEffect)(() => {
            e && (v(e.template), k({}), O(null), setXo({}), setTm(e.templates ?? {}), w(e.emailOnly ? "email" : "whatsapp"));
          }, [e]),
          !e)
        )
          return null;
        const P = y.some((e) => e.provider === T && "error" !== e.status),
          H = e.subject ?? j?.name ?? "Aviso",
          Sel = e.recipients.map((r, i) => i).filter((i) => !Xo[i]),
          B = Sel.filter((i) => R[i]).length,
          V = async (n) => {
            ((0, u.tap)(), await (0, c.openOne)(T, e.recipients[n], e.templates ? Tm[e.recipients[n].motivo] ?? "" : z, H), k((e) => ({ ...e, [n]: !0 })), x?.(1, e.recipients[n]));
          };
        return (0, f.jsxs)(t.default, {
          visible: !0,
          transparent: !0,
          animationType: "slide",
          onRequestClose: b,
          children: [
            (0, f.jsx)(l.default, { style: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" }, onPress: b }),
            (0, f.jsxs)(r.default, {
              style: {
                backgroundColor: p.C.surface,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                padding: 20,
                paddingBottom: 34,
                maxHeight: "88%",
              },
              children: [
                (0, f.jsx)(r.default, {
                  style: { alignSelf: "center", width: 40, height: 4, borderRadius: 2, backgroundColor: p.C.line, marginBottom: 12 },
                }),
                (0, f.jsx)(u.T, { w: "bold", size: 20, children: e.title }),
                e.sub ? (0, f.jsx)(u.T, { size: 13, color: p.C.muted, style: { marginTop: 2 }, children: e.sub }) : null,
                e.emailOnly
                  ? null
                  : (0, f.jsx)(r.default, {
                      style: { flexDirection: "row", backgroundColor: p.C.surface2, borderRadius: 12, padding: 3, marginTop: 12 },
                      children: ["whatsapp", "email"].map((e) =>
                        (0, f.jsx)(
                          l.default,
                          {
                            onPress: () => {
                              ((0, u.tap)(), w(e));
                            },
                            style: {
                              flex: 1,
                              paddingVertical: 9,
                              borderRadius: 9,
                              alignItems: "center",
                              backgroundColor: T === e ? "#fff" : "transparent",
                            },
                            children: (0, f.jsx)(u.T, {
                              w: "semibold",
                              size: 15,
                              color: T === e ? p.C.text : p.C.muted,
                              children: "whatsapp" === e ? "WhatsApp" : "Correo",
                            }),
                          },
                          e,
                        ),
                      ),
                    }),
                e.templates
                  ? (0, f.jsxs)(s.default, {
                      style: { maxHeight: 300, marginTop: 10 },
                      children: [
                        (0, f.jsx)(u.T, {
                          size: 12,
                          color: p.C.brand,
                          style: { marginBottom: 4 },
                          children: "Un mensaje por motivo. Puedes cambiarlo; lo que va entre llaves ({nombre}, {producto}\u2026) se rellena solo para cada clienta.",
                        }),
                        ...Object.keys(e.templates)
                          .filter((m) => e.recipients.some((rr) => rr.motivo === m))
                          .map((m) =>
                            (0, f.jsxs)(
                              r.default,
                              {
                                style: { marginTop: 8 },
                                children: [
                                  (0, f.jsx)(u.T, { w: "semibold", size: 12, color: p.C.muted, children: (e.labels?.[m] ?? m).toUpperCase() }),
                                  (0, f.jsx)(i.default, {
                                    value: Tm[m] ?? "",
                                    onChangeText: (t) => setTm((x) => ({ ...x, [m]: t })),
                                    multiline: !0,
                                    style: {
                                      marginTop: 4,
                                      fontFamily: p.F.regular,
                                      fontSize: 14,
                                      color: p.C.text,
                                      backgroundColor: p.C.surface2,
                                      borderRadius: 14,
                                      padding: 10,
                                      minHeight: 70,
                                      textAlignVertical: "top",
                                    },
                                  }),
                                ],
                              },
                              m,
                            ),
                          ),
                      ],
                    })
                  : null,
                e.templates ? null : (0, f.jsx)(u.T, { w: "semibold", size: 13, color: p.C.muted, style: { marginTop: 14 }, children: "MENSAJE" }),
                e.templates ? null : (0, f.jsxs)(u.T, {
                  size: 13,
                  color: p.C.brand,
                  style: { marginBottom: 6 },
                  children: ["Puedes cambiar el texto antes de enviarlo. ", "{nombre}", " se cambia por el nombre de cada clienta."],
                }),
                e.templates ? null : (0, f.jsx)(i.default, {
                  value: z,
                  onChangeText: v,
                  multiline: !0,
                  style: {
                    fontFamily: p.F.regular,
                    fontSize: 15,
                    color: p.C.text,
                    backgroundColor: p.C.surface2,
                    borderRadius: 16,
                    padding: 12,
                    minHeight: 84,
                    textAlignVertical: "top",
                  },
                }),
                (0, f.jsx)(s.default, {
                  style: { marginTop: 10, maxHeight: 260 },
                  children: e.recipients.map((e, n) =>
                    (0, f.jsxs)(
                      r.default,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 10,
                          paddingVertical: 10,
                          borderTopWidth: n ? 1 : 0,
                          borderColor: p.C.line2,
                        },
                        children: [
                          (0, f.jsx)(l.default, {
                            onPress: () => {
                              ((0, u.tap)(), setXo((x) => ({ ...x, [n]: !x[n] })));
                            },
                            hitSlop: 8,
                            style: {
                              width: 24,
                              height: 24,
                              borderRadius: 7,
                              borderWidth: 2,
                              borderColor: Xo[n] ? p.C.line : p.C.brand,
                              backgroundColor: Xo[n] ? "transparent" : p.C.brand,
                              alignItems: "center",
                              justifyContent: "center",
                            },
                            children: Xo[n] ? null : (0, f.jsx)(u.T, { w: "bold", size: 13, color: "#fff", children: "\u2713" }),
                          }),
                          (0, f.jsx)(r.default, {
                            style: {
                              opacity: Xo[n] ? 0.4 : 1,
                              width: 36,
                              height: 36,
                              borderRadius: 20,
                              backgroundColor: p.C.brandTint,
                              alignItems: "center",
                              justifyContent: "center",
                            },
                            children: (0, f.jsx)(u.T, {
                              w: "bold",
                              size: 13,
                              color: p.C.brand,
                              children: e.name
                                .split(" ")
                                .map((e) => e[0])
                                .slice(0, 2)
                                .join(""),
                            }),
                          }),
                          (0, f.jsxs)(r.default, {
                            style: { flex: 1 },
                            children: [
                              (0, f.jsx)(u.T, { w: "semibold", size: 15, children: e.name }),
                              e.note ? (0, f.jsx)(u.T, { size: 13, color: p.C.muted, numberOfLines: 1, children: e.note }) : null,
                            ],
                          }),
                          R[n]
                            ? (0, f.jsx)(u.T, { w: "bold", size: 13, color: p.C.up, children: "Enviado \u2713" })
                            : P || Xo[n]
                              ? null
                              : (0, f.jsx)(l.default, {
                                  onPress: () => V(n),
                                  style: {
                                    backgroundColor: "whatsapp" === T ? "#25D366" : p.C.text,
                                    borderRadius: 999,
                                    paddingHorizontal: 12,
                                    paddingVertical: 7,
                                  },
                                  children: (0, f.jsx)(u.T, {
                                    w: "bold",
                                    size: 13,
                                    color: "#fff",
                                    children: "whatsapp" === T ? "WhatsApp" : "Correo",
                                  }),
                                }),
                        ],
                      },
                      n,
                    ),
                  ),
                }),
                (0, f.jsx)(u.T, {
                  size: 12,
                  color: p.C.muted,
                  style: { marginTop: 6 },
                  children: `${Sel.length} de ${e.recipients.length} seleccionadas \xb7 toca la casilla para quitar o a\xf1adir`,
                }),
                P
                  ? (0, f.jsx)(l.default, {
                      onPress: async () => {
                        (A(!0), O(null));
                        try {
                          let n = 0;
                          if (e.templates)
                            for (const m of Object.keys(e.templates)) {
                              const g = Sel.map((i) => e.recipients[i]).filter((rr) => rr.motivo === m);
                              g.length && (n += await (0, c.sendAll)(j.id, T, g, Tm[m] ?? "", H));
                            }
                          else n = await (0, c.sendAll)(j.id, T, Sel.map((i) => e.recipients[i]), z, H);
                          (k(Object.fromEntries(Sel.map((i) => [i, !0]))),
                            O(`Enviados ${n} ${"whatsapp" === T ? "WhatsApp" : "correos"} \u2713`),
                            x?.(n));
                        } catch (e) {
                          O(e?.message ?? "No se ha podido enviar.");
                        } finally {
                          A(!1);
                        }
                      },
                      disabled: S || !Sel.length || B === Sel.length,
                      style: {
                        marginTop: 12,
                        backgroundColor: p.C.text,
                        borderRadius: 16,
                        paddingVertical: 15,
                        alignItems: "center",
                        opacity: S ? 0.6 : 1,
                      },
                      children: (0, f.jsx)(u.T, {
                        w: "bold",
                        size: 15,
                        color: "#fff",
                        children: S
                          ? "Enviando\u2026"
                          : Sel.length && B === Sel.length
                            ? "Enviados \u2713"
                            : `Enviar a ${1 === Sel.length ? e.recipients[Sel[0]].name.split(" ")[0] : `las ${Sel.length} seleccionadas`}`,
                      }),
                    })
                  : (0, f.jsxs)(r.default, {
                      style: { marginTop: 12, gap: 8 },
                      children: [
                        "email" === T && e.recipients.length > 1
                          ? (0, f.jsx)(l.default, {
                              onPress: async () => {
                                (0, u.tap)();
                                const n = Sel.map((i) => e.recipients[i].email).filter(Boolean);
                                (await h.default.openURL(
                                  (0, c.mailLink)(n, H, z.replace(/\{nombre\}/g, "").replace(/^Hola\s*,?/, "Hola,")),
                                ),
                                  k(Object.fromEntries(Sel.map((i) => [i, !0]))),
                                  x?.(Sel.length));
                              },
                              style: { backgroundColor: p.C.text, borderRadius: 16, paddingVertical: 14, alignItems: "center" },
                              children: (0, f.jsx)(u.T, {
                                w: "bold",
                                size: 15,
                                color: "#fff",
                                children: "Un correo para todas (en copia oculta)",
                              }),
                            })
                          : null,
                        (0, f.jsx)(l.default, {
                          onPress: () => {
                            (b(), C.push("/conexiones"));
                          },
                          style: { backgroundColor: p.C.surface2, borderRadius: 16, padding: 12 },
                          children: (0, f.jsxs)(u.T, {
                            size: 13,
                            style: { lineHeight: 18 },
                            children: [
                              (0, f.jsx)(u.T, { w: "bold", size: 13, children: "\xbfQuieres que se env\xeden solos? " }),
                              "Conecta ",
                              "whatsapp" === T ? "WhatsApp Business o Telegram" : "tu correo",
                              " en Conexiones y Rentia los manda todos de una vez \u203a",
                            ],
                          }),
                        }),
                      ],
                    }),
                E
                  ? (0, f.jsx)(u.T, {
                      size: 13,
                      color: E.includes("\u2713") ? p.C.up : p.C.low,
                      style: { marginTop: 8, textAlign: "center" },
                      children: E,
                    })
                  : null,
                !P && B
                  ? (0, f.jsxs)(u.T, {
                      size: 13,
                      color: p.C.muted,
                      style: { marginTop: 6, textAlign: "center" },
                      children: [B, " de ", e.recipients.length, " enviados"],
                    })
                  : null,
              ],
            }),
          ],
        });
      }));
    var n = _r(_d[0]),
      t = e(_r(_d[1])),
      l = e(_r(_d[2])),
      s = e(_r(_d[3])),
      i = e(_r(_d[4])),
      r = e(_r(_d[5])),
      o = _r(_d[6]),
      d = _r(_d[7]),
      c = _r(_d[8]),
      u = _r(_d[9]),
      p = _r(_d[10]),
      h = e(_r(_d[11])),
      f = _r(_d[12]);
  },
  907,
  [11, 470, 194, 118, 289, 26, 298, 866, 908, 296, 287, 457, 6],
);
