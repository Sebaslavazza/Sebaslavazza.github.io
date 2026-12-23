__d(
  function (_g, r, i, a, _m, _e, _d) {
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
    var t = r(_d[0]),
      s = e(r(_d[1])),
      o = e(r(_d[2])),
      l = e(r(_d[3])),
      n = e(r(_d[4])),
      d = r(_d[5]),
      c = r(_d[6]),
      u = r(_d[7]),
      h = r(_d[8]),
      g = r(_d[9]),
      p = r(_d[10]),
      m = r(_d[11]),
      f = r(_d[12]),
      x = r(_d[13]),
      b = r(_d[14]);
    const y = [
        ["1", "Lunes"],
        ["2", "Martes"],
        ["3", "Mi\xe9rcoles"],
        ["4", "Jueves"],
        ["5", "Viernes"],
        ["6", "S\xe1bado"],
        ["0", "Domingo"],
      ],
      C = (e) => {
        if (e?.hours) return e.hours;
        const t = e?.days_open ?? 6,
          s = e?.open_time?.slice(0, 5) ?? "09:30",
          o = e?.close_time?.slice(0, 5) ?? "20:00";
        return Object.fromEntries(y.map(([e]) => [e, ("0" === e && t < 7) || ("6" === e && t < 6) ? null : [s, o]]));
      },
      j = ({ label: e, value: t, onChange: s, placeholder: o, wide: d }) =>
        (0, b.jsxs)(n.default, {
          style: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderColor: f.C.line2 },
          children: [
            (0, b.jsx)(u.T, { w: "medium", size: 15, style: { flex: 1 }, children: e }),
            (0, b.jsx)(l.default, {
              value: t,
              onChangeText: s,
              placeholder: o,
              placeholderTextColor: f.C.faint,
              accessibilityLabel: e,
              autoCapitalize: "none",
              style: {
                width: d ? 190 : 150,
                textAlign: "right",
                fontFamily: f.F.semibold,
                fontSize: 16,
                color: f.C.text,
                backgroundColor: f.C.surface2,
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 8,
              },
            }),
          ],
        }),
      v = ({ value: e, onChange: t, label: s }) =>
        (0, b.jsx)(l.default, {
          value: e,
          onChangeText: (e) => t(e.replace(/[^\d:]/g, "").slice(0, 5)),
          accessibilityLabel: s,
          keyboardType: "numbers-and-punctuation",
          style: {
            width: 64,
            textAlign: "center",
            fontFamily: f.F.semibold,
            fontSize: 15,
            color: f.C.text,
            backgroundColor: f.C.surface2,
            borderRadius: 12,
            paddingVertical: 7,
          },
        }),
      _ = ({ title: e, sub: t, children: s }) =>
        (0, b.jsxs)(b.Fragment, {
          children: [
            e
              ? (0, b.jsx)(u.T, { w: "semibold", size: 13, color: f.C.muted, style: { marginTop: 18, marginLeft: 4 }, children: e })
              : (0, b.jsx)(n.default, { style: { height: 10 } }),
            t ? (0, b.jsx)(u.T, { size: 13, color: f.C.muted, style: { marginLeft: 4, marginTop: 2 }, children: t }) : null,
            (0, b.jsx)(u.Card, { style: { paddingHorizontal: 16, paddingVertical: 4, marginTop: 8 }, children: s }),
          ],
        });
    function w() {
      const { center: e, updateCenter: l, confirmSteps: w } = (0, c.useCenter)(),
        T = (0, p.useGuide)("centro"),
        [z, S] = (0, t.useState)(() => ({ ...e, hours: C(e) })),
        [D, F] = (0, t.useState)("idle"),
        k = (0, m.impuestoDe)(z.city),
        V = (0, m.islaDe)(z.city),
        $ = (0, t.useMemo)(() => (0, m.festivosDe)(z.city), [z.city]);
      if (!e) return null;
      const A = (e) => {
          (S((t) => ({ ...t, ...e })), F("idle"));
        },
        G = (e, t) => A({ hours: { ...z.hours, [e]: t } }),
        P = z.closed_dates ?? [];
      return (0, b.jsx)(d.SafeAreaView, {
        style: { flex: 1, backgroundColor: f.C.bg },
        children: (0, b.jsxs)(o.default, {
          contentContainerStyle: { padding: 16, paddingBottom: 40 },
          children: [
            (0, b.jsx)(g.GuideTop, { g: T }),
            (0, b.jsx)(u.BackHeader, { below: (0, b.jsx)(g.GuidePrev, { g: T }), title: "Tu centro y tu horario" }),
            (0, b.jsxs)(_, {
              title: "",
              children: [
                (0, b.jsx)(j, { label: "Nombre del centro", value: z.name ?? "", onChange: (e) => A({ name: e }) }),
                (0, b.jsx)(j, { label: "Ciudad", value: z.city ?? "", onChange: (e) => A({ city: e }), placeholder: "Las Palmas" }),
                (0, b.jsx)(j, { label: "Tel\xe9fono del centro", value: z.phone ?? "", onChange: (e) => A({ phone: e }), placeholder: "928 000 000" }),
                (0, b.jsx)(j, {
                  label: "Enlace de reservas online",
                  value: z.booking_url ?? "",
                  onChange: (e) => A({ booking_url: e }),
                  placeholder: "booksy.com/tu-centro",
                }),
                (0, b.jsx)(u.NumField, {
                  label: "Cabinas o puestos donde puedes atender a la vez",
                  value: z.seats ?? 1,
                  onChange: (e) => A({ seats: e }),
                }),
                (0, b.jsx)(u.NumField, {
                  label: "Semanas que, como mucho, quieres que tus clientas esperen para una cita",
                  value: z.espera_max_semanas ?? 1,
                  onChange: (e) => A({ espera_max_semanas: Math.max(1, e || 1) }),
                }),
                (0, b.jsx)(u.T, { size: 12, color: f.C.muted, style: { marginTop: -4, marginBottom: 8 }, children: "Te recomendamos no m\xe1s de 2: si esperan m\xe1s, muchas se van a otro centro. T\xfa decides." }),
                (0, b.jsx)(n.default, {
                  style: { paddingVertical: 12 },
                  children: (0, b.jsxs)(u.T, { w: "medium", size: 15, children: ["Tus precios llevan ", k.name, " (", k.pct, " %)"] }),
                }),
              ],
            }),
            (0, b.jsx)(_, {
              title: "\xbfQu\xe9 d\xedas abres y en qu\xe9 horario?",
              sub: "Toca un d\xeda para abrirlo o cerrarlo.",
              children: y.map(([e, t]) => {
                const o = z.hours[e];
                return (0, b.jsxs)(
                  n.default,
                  {
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                      paddingVertical: 9,
                      borderBottomWidth: 1,
                      borderColor: f.C.line2,
                    },
                    children: [
                      (0, b.jsxs)(s.default, {
                        onPress: () => {
                          ((0, u.tap)(), G(e, o ? null : ["09:30", "20:00"]));
                        },
                        style: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
                        children: [
                          (0, b.jsx)(n.default, {
                            style: {
                              width: 22,
                              height: 22,
                              borderRadius: 6,
                              backgroundColor: o ? f.C.brand : f.C.surface2,
                              alignItems: "center",
                              justifyContent: "center",
                            },
                            children: o ? (0, b.jsx)(u.T, { w: "bold", size: 13, color: "#fff", children: "\u2713" }) : null,
                          }),
                          (0, b.jsx)(u.T, { w: "medium", size: 15, color: o ? f.C.text : f.C.muted, children: t }),
                        ],
                      }),
                      o
                        ? (0, b.jsxs)(b.Fragment, {
                            children: [
                              (0, b.jsx)(v, { label: `${t} abre`, value: o[0], onChange: (t) => G(e, [t, o[1]]) }),
                              (0, b.jsx)(u.T, { color: f.C.muted, children: "a" }),
                              (0, b.jsx)(v, { label: `${t} cierra`, value: o[1], onChange: (t) => G(e, [o[0], t]) }),
                            ],
                          })
                        : (0, b.jsx)(u.T, { size: 13, color: f.C.muted, children: "Cerrado" }),
                    ],
                  },
                  e,
                );
              }),
            }),
            (0, b.jsxs)(_, {
              title: "\xbfQu\xe9 d\xedas cierras este a\xf1o por fiesta o vacaciones?",
              sub: V
                ? `Estos son los feriados en ${V}. A\xf1ade los dos de tu municipio y los d\xedas que vas a cerrar por vacaciones.`
                : "Estos son los feriados nacionales. A\xf1ade los de tu provincia, los dos de tu municipio y los d\xedas que vas a cerrar por vacaciones.",
              children: [
                (0, b.jsx)(n.default, {
                  style: { flexDirection: "row", flexWrap: "wrap", gap: 6, paddingVertical: 10 },
                  children: [...new Set([...$.map((e) => e[0]), ...P])]
                    .sort()
                    .filter((e) => e >= new Date().toISOString().slice(0, 10))
                    .map((t) => {
                      const o = P.length || z._touchedFest || e.closed_dates?.length ? P.includes(t) : $.some((e) => e[0] === t),
                        l = $.find((e) => e[0] === t)?.[1];
                      return (0, b.jsx)(
                        s.default,
                        {
                          onPress: () => {
                            (0, u.tap)();
                            const s = P.length || z._touchedFest || e.closed_dates?.length ? P : $.map((e) => e[0]);
                            A({ _touchedFest: !0, closed_dates: o ? s.filter((e) => e !== t) : [...s, t] });
                          },
                          style: {
                            paddingHorizontal: 12,
                            paddingVertical: 6,
                            borderRadius: 999,
                            backgroundColor: o ? f.C.brand : f.C.surface2,
                          },
                          children: (0, b.jsxs)(u.T, {
                            w: "semibold",
                            size: 13,
                            color: o ? "#fff" : f.C.text,
                            children: [t.slice(8, 10), "/", t.slice(5, 7), l ? ` \xb7 ${l}` : ""],
                          }),
                        },
                        t,
                      );
                    }),
                }),
                (0, b.jsx)(j, {
                  label: "A\xf1adir otro d\xeda",
                  value: z._newDay ?? "",
                  placeholder: "dd/mm/aaaa",
                  onChange: (e) => {
                    const t = e.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
                    if (t) {
                      const e = `${t[3]}-${t[2].padStart(2, "0")}-${t[1].padStart(2, "0")}`,
                        s = P.length || z._touchedFest ? P : $.map((e) => e[0]);
                      A({ _newDay: "", _touchedFest: !0, closed_dates: [...new Set([...s, e])] });
                    } else A({ _newDay: e });
                  },
                }),
              ],
            }),
            (0, b.jsx)(_, {
              title: "Tratamiento de cada estaci\xf3n",
              children: [
                (0, b.jsx)(u.T, {
                  size: 13,
                  color: f.C.muted,
                  style: { paddingTop: 10, lineHeight: 18 },
                  children: "El que propones a las clientas que llevan meses sin venir. Ll\xe1malo como quieras.",
                }),
                ...[
                  ["invierno", "Invierno", "Tratamiento Invierno"],
                  ["primavera", "Primavera", "Tratamiento Primavera"],
                  ["verano", "Verano", "Tratamiento Verano"],
                  ["oto\xf1o", "Oto\xf1o", "Tratamiento Oto\xf1o"],
                ].map(([k2, l2, ph]) =>
                  (0, b.jsx)(
                    j,
                    {
                      label: l2,
                      value: z.season_treatments?.[k2] ?? "",
                      onChange: (e) => A({ season_treatments: { ...(z.season_treatments ?? {}), [k2]: e } }),
                      placeholder: ph,
                    },
                    k2,
                  ),
                ),
              ],
            }),
            (0, b.jsx)(h.SummaryBlock, {}),
            (0, b.jsxs)(n.default, {
              style: { marginTop: 20 },
              children: [
                (0, b.jsx)(u.Button, {
                  label:
                    "saving" === D ? "Guardando\u2026" : "ok" === D ? "Guardado \u2713" : T.active ? "Guardar y seguir" : "Guardar cambios",
                  onPress: async () => {
                    F("saving");
                    try {
                      const t = Object.entries(z.hours).filter(([, e]) => e),
                        s = (0, m.festivosDe)(z.city).map((e) => e[0]),
                        o = e.closed_dates?.length || z._touchedFest ? P : s;
                      (await l({
                        name: z.name,
                        city: z.city,
                        phone: z.phone ?? null,
                        booking_url: z.booking_url ?? null,
                        espera_max_semanas: z.espera_max_semanas ?? 1,
                        season_treatments: z.season_treatments ?? null,
                        seats: z.seats,
                        hours: z.hours,
                        days_open: t.length,
                        open_time: t.map(([, e]) => e[0]).sort()[0] ?? "09:30",
                        close_time:
                          t
                            .map(([, e]) => e[1])
                            .sort()
                            .slice(-1)[0] ?? "20:00",
                        prices_include_tax: !0,
                        tax_pct: k.pct,
                        closed_dates: o,
                      }),
                        await w(["centro"]),
                        F("ok"),
                        (0, x.saved)("Centro guardado"),
                        T.active && T.goNext(!0));
                    } catch {
                      F("err");
                    }
                  },
                  disabled: "saving" === D,
                }),
                "err" === D &&
                  (0, b.jsx)(u.T, {
                    size: 13,
                    color: f.C.low,
                    style: { marginTop: 8, textAlign: "center" },
                    children: "No se pudo guardar. Int\xe9ntalo otra vez.",
                  }),
              ],
            }),
          ],
        }),
      });
    }
  },
  984,
  [11, 194, 118, 289, 26, 290, 866, 296, 985, 986, 929, 871, 287, 889, 6],
);
