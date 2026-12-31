__d(
  function (g, r, i, a, m, _e, d) {
    "use strict";
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.AgendaFront = function ({ s: e, idea: l0, multiDay: h }) {
        const UCX = (0, C9.useCenter)();
        // demo: muestra de un cambio de fondo cada vez, para revisarlos uno a uno
        const MU9 = UCX.center?.demo ? (LB9.DEMO_LIBRARY ?? []).find((q) => q.trigger_key === LB9.MUESTRA_AGENDA) : null,
          l = MU9
            ? {
                ...MU9,
                muestra: `MUESTRA PARA REVISAR \xb7 AGENDA ${{ agenda_saturada: 1, agenda_llena_poco: 2, agenda_punta_margen: 3, agenda_floja: 4 }[MU9.trigger_key] ?? ""} DE 17 \xb7 DATOS DE EJEMPLO`,
                title: MU9.title.replace("{espera}", "18").replace("{perHour}", "38 \u20ac").replace("{hourGoal}", "50 \u20ac").replace("{pct}", "45 %").replace("{mh}", "22 \u20ac").replace("{fill}", "55 %").replace("{mg}", "30 \u20ac"),
                stx: {
                  espera: 18,
                  excesoSem: 4,
                  hourGoal: 50,
                  peakLowMarginPct: 45,
                  peakCPct: 45,
                  fillPct: 55,
                  fillReal: e.fillPct,
                  durRes: { "limpieza facial profunda": { n: 70, min: 70 * 75 }, "facial antiedad con radiofrecuencia": { n: 32, min: 32 * 75 }, "pedicura completa": { n: 45, min: 45 * 70 }, "manicura semipermanente": { n: 120, min: 120 * 45 } },
                },
              }
            : l0 && "agenda_saturada" === l0.trigger_key && !(e.fillPct >= 85 && e.perHour >= e.hourGoal) && (e.leadDays ?? 0) <= 7 * (UCX.center?.espera_max_semanas ?? 1)
              ? null
              : l0;
        const j = null != e.perHour && e.perHour >= e.hourGoal,
          _y = [
            ["Clientas atendidas", `${e.served}/${e.possible}`],
            ["Agenda llena", (0, n.pct)(e.fillPct)],
            ["Anulaciones", String(e.cancels + e.noShows), `${(0, n.pct)(e.cancelPct)} de las citas`],
            [
              "Facturaci\xf3n por hora",
              null == e.perHour ? "\u2014" : (0, n.eur)(e.perHour),
              `objetivo ${(0, n.eur)(e.hourGoal)}`,
              null == e.perHour ? void 0 : j ? t.C.up : t.C.low,
            ],
            ["Antelaci\xf3n de reserva", null == e.leadDays ? "\u2014" : `${p(e.leadDays)} d\xedas`],
            ["Tiempo muerto", `${p(e.deadH)} h`, "huecos de 30 min o menos"],
            ...(h && e.bestDay && e.worstDay
              ? [
                  ["D\xeda m\xe1s lleno", e.bestDay.day, (0, n.pct)(e.bestDay.pct)],
                  ["D\xeda m\xe1s vac\xedo", e.worstDay.day, (0, n.pct)(e.worstDay.pct)],
                ]
              : []),
            ...(e.bestSlot && e.worstSlot
              ? [
                  ["Franja m\xe1s llena", b(e.bestSlot.slot), (0, n.pct)(e.bestSlot.pct)],
                  ["Franja m\xe1s vac\xeda", b(e.worstSlot.slot), (0, n.pct)(e.worstSlot.pct)],
                ]
              : []),
          ];
        const G = [
            {
              t: "Ocupaci\xf3n",
              big: (0, n.pct)(e.fillPct),
              bl: "agenda llena",
              rows: [
                ["Clientas atendidas", `${e.served} de ${e.possible}`],
                ["Tiempo muerto (huecos de 30 min o menos)", `${p(e.deadH)} h`],
              ],
            },
            {
              t: "Cu\xe1ndo se llena",
              rows: [
                ...(h && e.bestDay && e.worstDay
                  ? [
                      ["D\xeda m\xe1s lleno", `${e.bestDay.day} \xb7 ${(0, n.pct)(e.bestDay.pct)}`],
                      ["D\xeda m\xe1s vac\xedo", `${e.worstDay.day} \xb7 ${(0, n.pct)(e.worstDay.pct)}`],
                    ]
                  : []),
                ...(e.bestSlot && e.worstSlot
                  ? [
                      ["Franja m\xe1s llena", `${b(e.bestSlot.slot)} \xb7 ${(0, n.pct)(e.bestSlot.pct)}`],
                      ["Franja m\xe1s vac\xeda", `${b(e.worstSlot.slot)} \xb7 ${(0, n.pct)(e.worstSlot.pct)}`],
                    ]
                  : []),
              ],
            },
            {
              t: "Rentabilidad",
              big: null == e.perHour ? "\u2014" : (0, n.eur)(e.perHour),
              bl: "facturaci\xf3n por hora",
              bc: null == e.perHour ? void 0 : j ? t.C.up : t.C.low,
              rows: [["Objetivo", (0, n.eur)(e.hourGoal)]],
            },
            {
              t: "Fiabilidad",
              big: String(e.cancels + e.noShows),
              bl: `anulaciones y ausencias \xb7 ${(0, n.pct)(e.cancelPct)} de las citas`,
              rows: [["Antelaci\xf3n de reserva", null == e.leadDays ? "\u2014" : `${p(e.leadDays)} d\xedas`]],
            },
          ].filter((g2) => g2.big || g2.rows.length);
        return (0, u.jsxs)(o.default, {
          style: { marginTop: 12 },
          children: [
            (0, u.jsx)(c.StructuralCard, { idea: l && { ...l, ctx: { worstDay: e.worstDay, worstSlot: e.worstSlot, perHour: e.perHour, slots: e.slotsAll, days: e.daysAll, st: { ...e, ...(l.stx ?? {}) } } }, style: { marginBottom: 10 } }),
            (() => {
              const FV9 = (UCX.center?.franjas_ventaja ?? [])[0];
              if (!FV9 || !e.slotsAll?.length) return null;
              const hs = e.slotsAll.filter((q) => (FV9.ventanas ?? []).some((w) => q.h >= w.desde && q.h < w.hasta)),
                ds = (e.daysAll ?? []).filter((q) => FV9.dias.includes(q.d)),
                avg = (q) => (q.length ? q.reduce((x, y) => x + y.pct, 0) / q.length : 0),
                ok = hs.length && avg(hs) >= e.fillPct && (!ds.length || avg(ds) >= e.fillPct);
              return ok
                ? (0, u.jsxs)(o.default, {
                    style: { backgroundColor: "#fff", borderRadius: 16, padding: 14, marginBottom: 10, borderLeftWidth: 4, borderColor: t.C.up },
                    children: [
                      (0, u.jsx)(s.T, { w: "bold", size: 15, children: "Tu franja con ventaja ya se llena" }),
                      (0, u.jsx)(s.T, {
                        size: 13,
                        color: t.C.muted,
                        style: { marginTop: 4, lineHeight: 18 },
                        children: `Est\xe1 al ${Math.round(avg(hs))} %, por encima de la media de tu agenda (${Math.round(e.fillPct)} %). Ya no necesitas regalar ${FV9.bono} \u20ac: qu\xedtala.`,
                      }),
                      (0, u.jsx)(l9.default, {
                        onPress: async () => {
                          try {
                            await UCX.updateCenter({ franjas_ventaja: [] });
                          } catch {}
                        },
                        style: { alignSelf: "flex-start", marginTop: 10, backgroundColor: t.C.text, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 9 },
                        children: (0, u.jsx)(s.T, { w: "bold", size: 13, color: "#fff", children: "Quitar la franja" }),
                      }),
                    ],
                  })
                : null;
            })(),
            ...G.map((g2) =>
              (0, u.jsxs)(
                o.default,
                {
                  style: { backgroundColor: t.C.surface, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 10, ...t.shadow },
                  children: [
                    (0, u.jsx)(s.T, { w: "semibold", size: 11, color: t.C.muted, style: { letterSpacing: 1.1 }, children: g2.t.toUpperCase() }),
                    g2.big
                      ? (0, u.jsxs)(o.default, {
                          style: { flexDirection: "row", alignItems: "baseline", gap: 8, marginTop: 4, flexWrap: "wrap" },
                          children: [
                            (0, u.jsx)(s.T, { w: "bold", size: 26, color: g2.bc ?? t.C.text, children: g2.big }),
                            (0, u.jsx)(s.T, { size: 13, color: t.C.muted, children: g2.bl }),
                          ],
                        })
                      : null,
                    ...g2.rows.map(([k2, v2], i2) =>
                      (0, u.jsxs)(
                        o.default,
                        {
                          style: {
                            flexDirection: "row",
                            justifyContent: "space-between",
                            gap: 10,
                            paddingTop: 8,
                            marginTop: i2 || g2.big ? 8 : 6,
                            borderTopWidth: i2 || g2.big ? 1 : 0,
                            borderColor: t.C.line2,
                          },
                          children: [
                            (0, u.jsx)(s.T, { size: 14, color: t.C.muted, style: { flex: 1 }, children: k2 }),
                            (0, u.jsx)(s.T, { w: "semibold", size: 14, children: v2 }),
                          ],
                        },
                        k2,
                      ),
                    ),
                  ],
                },
                g2.t,
              ),
            ),
          ],
        });
      }),
      (_e.AgendaAnalisisFull = function ({ s: e, idea: l, periodLabel: b }) {
        const j = null != e.perHour && e.perHour >= e.hourGoal;
        return (0, u.jsxs)(o.default, {
          children: [
            (0, u.jsx)(c.StructuralCard, { idea: l, style: { marginBottom: 12 } }),
            (0, u.jsxs)(o.default, {
              style: {
                backgroundColor: t.C.surface,
                borderRadius: 16,
                paddingHorizontal: 14,
                paddingTop: 12,
                paddingBottom: 4,
                ...t.shadow,
              },
              children: [
                (0, u.jsx)(s.T, { w: "bold", size: 15, style: { marginBottom: 6 }, children: b }),
                (0, u.jsx)(h, {
                  l: "Clientas atendidas",
                  v: `${e.served} de ${e.possible}`,
                  sub: "Las que pod\xedas atender con tus horas",
                }),
                (0, u.jsx)(h, { l: "Agenda llena", v: (0, n.pct)(e.fillPct) }),
                (0, u.jsx)(h, {
                  l: "Anulaciones",
                  v: String(e.cancels + e.noShows),
                  sub: `${e.cancels} anuladas \xb7 ${e.noShows} no vinieron \xb7 ${(0, n.pct)(e.cancelPct)} de las citas`,
                }),
                (0, u.jsx)(h, {
                  l: "Facturaci\xf3n por hora",
                  v: null == e.perHour ? "\u2014" : (0, n.eur)(e.perHour),
                  sub: `Tu objetivo: ${(0, n.eur)(e.hourGoal)} la hora`,
                  color: null == e.perHour ? void 0 : j ? t.C.up : t.C.low,
                }),
                e.bestDay ? (0, u.jsx)(h, { l: "D\xeda m\xe1s lleno", v: e.bestDay.day, sub: `${(0, n.pct)(e.bestDay.pct)} lleno` }) : null,
                e.worstDay
                  ? (0, u.jsx)(h, { l: "D\xeda m\xe1s vac\xedo", v: e.worstDay.day, sub: `${(0, n.pct)(e.worstDay.pct)} lleno` })
                  : null,
                e.bestSlot
                  ? (0, u.jsx)(h, { l: "Franja m\xe1s llena", v: e.bestSlot.slot, sub: `${(0, n.pct)(e.bestSlot.pct)} llena` })
                  : null,
                e.worstSlot
                  ? (0, u.jsx)(h, { l: "Franja m\xe1s vac\xeda", v: e.worstSlot.slot, sub: `${(0, n.pct)(e.worstSlot.pct)} llena` })
                  : null,
                (0, u.jsx)(h, {
                  l: "Antelaci\xf3n de reserva",
                  v: null == e.leadDays ? "\u2014" : `${p(e.leadDays)} d\xedas`,
                  sub: "Con cu\xe1nto tiempo reservan de media",
                }),
                (0, u.jsx)(h, { l: "Tiempo muerto", v: `${p(e.deadH)} h`, sub: "Huecos de 30 minutos o menos entre citas" }),
              ],
            }),
          ],
        });
      }),
      r(d[0]));
    var e,
      l = r(d[1]),
      o = (e = l) && e.__esModule ? e : { default: e },
      s = r(d[2]),
      t = r(d[3]),
      n = r(d[4]),
      c = r(d[5]),
      u = r(d[6]),
      C9 = r(d[7]),
      LB9 = r(d[9]),
      l9 = (function (q) {
        return q && q.__esModule ? q : { default: q };
      })(r(d[8]));
    const p = (e) => e.toFixed(1).replace(".", ",").replace(",0", ""),
      b = (e) => e.replace(/^de (\d+) a (\d+) h$/, "$1\u2013$2 h");
    function h({ l: e, v: l, sub: n, color: c }) {
      return (0, u.jsxs)(o.default, {
        style: { flexDirection: "row", alignItems: "center", paddingVertical: 10, borderTopWidth: 1, borderTopColor: t.C.line2 },
        children: [
          (0, u.jsxs)(o.default, {
            style: { flex: 1, paddingRight: 10 },
            children: [
              (0, u.jsx)(s.T, { size: 14, children: e }),
              n ? (0, u.jsx)(s.T, { size: 12, color: t.C.muted, style: { marginTop: 1 }, children: n }) : null,
            ],
          }),
          (0, u.jsx)(s.T, { w: "bold", size: 15, color: c ?? t.C.text, children: l }),
        ],
      });
    }
  },
  895,
  [11, 26, 296, 287, 896, 897, 6, 866, 194, 892],
);
