__d(
  function (g, r, i, _a, _m, e, d) {
    "use strict";
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.agendaStats = function (l, o, c, u, h, CS) {
        const m = l.filter((t) => t.date >= o && t.date <= c && t.date <= h),
          p = m.filter((t) => "servicio" === t.kind),
          f = p.filter((t) => "cancelada" === t.status).length,
          y = p.filter((t) => "no_show" === t.status).length,
          _ = p.filter((t) => "cancelada" !== t.status && "no_show" !== t.status),
          D = m.filter((t) => "hueco" === t.kind),
          v = _.reduce((t, a) => t + a.minutes, 0),
          w = D.reduce((t, a) => t + a.minutes, 0),
          k = _.length ? v / _.length : 60,
          M = Math.round((v + w) / k),
          b = v + w ? (v / (v + w)) * 100 : 0,
          P = {},
          S = {},
          j = (t, a, n, s) => {
            const l = t[a] ?? (t[a] = [0, 0]);
            ((l[0] += n), (l[1] += s));
          };
        for (const t of [..._, ...D]) {
          const n = "servicio" === t.kind ? t.minutes : 0;
          j(P, new Date(t.date).getDay(), n, t.minutes);
          let s = a(t.start);
          const l = s + t.minutes;
          for (; s < l;) {
            const t = Math.floor(s / 60),
              a = Math.min(l, 60 * (t + 1));
            (j(S, t, n ? a - s : 0, a - s), (s = a));
          }
        }
        const x = (t, a) => {
            const n = Math.max(0, ...Object.values(t).map((t) => t[1]));
            return Object.entries(t)
              .filter(([, t]) => t[1] >= 60 && t[1] >= 0.2 * n)
              .map(([t, n]) => ({ k: +t, name: a(+t), pct: (n[0] / n[1]) * 100 }))
              .sort((t, a) => a.pct - t.pct);
          },
          H = x(P, (a) => t.DAYS[a]),
          O = x(S, s),
          L = n(o, c) >= 6,
          T = H.length ? H.reduce((t, a) => t + a.pct, 0) / H.length : 0,
          $ = _.filter((t) => t.booked_at).map((t) => Math.max(0, n(t.booked_at.slice(0, 10), t.date))),
          A = D.filter((t) => t.minutes <= 30).reduce((t, a) => t + a.minutes, 0),
          F = _.reduce((t, a) => t + (a.price ?? 0), 0),
          G = O.slice(0, 2).map((t) => t.k);
        let N = 0,
          Y = 0,
          YC = 0;
        // tratamientos que menos dejan: el tercio con menos margen por hora (precio menos producto del escandallo)
        const RT = {},
          MC = {};
        for (const c of CS ?? []) MC[c.service_key] = (c.material_cost ?? 0) + (c.disposables_cost ?? 0);
        for (const t of _) t.service_key && ((RT[t.service_key] = RT[t.service_key] ?? { m: 0, p: 0 }), (RT[t.service_key].m += t.minutes), (RT[t.service_key].p += (t.price ?? 0) - (MC[t.service_key] ?? 0)));
        const RK = Object.keys(RT).sort((x, y) => RT[x].p / RT[x].m - RT[y].p / RT[y].m),
          CK = new Set(RK.slice(0, Math.ceil(RK.length / 3)));
        for (const t of _) {
          const n = Math.floor(a(t.start) / 60);
          G.includes(n) && ((N += t.minutes), ((t.price ?? 0) / t.minutes) * 60 < u && (Y += t.minutes), CK.has(t.service_key) && (YC += t.minutes));
        }
        return {
          served: _.length,
          possible: M,
          fillPct: b,
          cancels: f,
          noShows: y,
          cancelPct: p.length ? ((f + y) / p.length) * 100 : 0,
          bestDay: L && H.length > 1 ? { day: H[0].name, pct: H[0].pct } : null,
          worstDay: L && H.length > 1 ? { day: H[H.length - 1].name, pct: H[H.length - 1].pct } : null,
          avgDayPct: T,
          bestSlot: O.length > 1 ? { slot: O[0].name, pct: O[0].pct } : null,
          worstSlot: O.length > 1 ? { slot: O[O.length - 1].name, pct: O[O.length - 1].pct } : null,
          slotsAll: O.map((t) => ({ h: t.k, pct: t.pct })),
          daysAll: H.map((t) => ({ d: t.k, pct: t.pct })),
          leadDays: $.length ? $.reduce((t, a) => t + a, 0) / $.length : null,
          durRes: (() => {
            const m = {};
            for (const t of _) t.service_key && ((m[t.service_key] = m[t.service_key] ?? { n: 0, min: 0 }), m[t.service_key].n++, (m[t.service_key].min += t.minutes));
            return m;
          })(),
          excesoSem: (() => {
            const h0 = new Date(h).getTime(),
              rc = l.filter((t) => "servicio" === t.kind && t.booked_at && "cancelada" !== t.status && h0 - new Date(t.booked_at).getTime() >= 0 && h0 - new Date(t.booked_at).getTime() <= 28 * 864e5),
              dem = rc.reduce((t, a) => t + a.minutes, 0) / 4,
              wk = Math.max(1, (new Date(c < h ? c : h).getTime() - new Date(o).getTime()) / 6048e5),
              cap = (v + w) / wk;
            return rc.length ? Math.max(0, (dem - cap) / 60) : 0;
          })(),
          deadH: A / 60,
          byEmp: (() => {
            const m9 = {};
            for (const t of _) t.employee_id && ((m9[t.employee_id] = m9[t.employee_id] ?? { busy: 0, free: 0 }), (m9[t.employee_id].busy += t.minutes));
            for (const t of D) t.employee_id && ((m9[t.employee_id] = m9[t.employee_id] ?? { busy: 0, free: 0 }), (m9[t.employee_id].free += t.minutes));
            return m9;
          })(),
          perHour: v ? (F / v) * 60 : null,
          hourGoal: u,
          // margen por hora: facturaci\xf3n menos producto del escandallo; el necesario aplica el mismo % de producto al m\xednimo por hora
          prodPct: F ? _.reduce((t, a) => t + (MC[a.service_key] ?? 0), 0) / F : 0.2,
          marginHour: v ? ((F - _.reduce((t, a) => t + (MC[a.service_key] ?? 0), 0)) / v) * 60 : null,
          marginGoal: u * (1 - (F ? _.reduce((t, a) => t + (MC[a.service_key] ?? 0), 0) / F : 0.2)),
          peakLowMarginPct: N ? (Y / N) * 100 : 0,
          peakCPct: N ? (YC / N) * 100 : 0,
          peakSlots: G.map(s),
        };
      }),
      (e.agendaFacts = function (t, a) {
        return {
          ok: {
            agenda_floja: t.served >= 10 && t.fillPct < 60,
            agenda_saturada: t.served >= 10 && ((t.fillPct >= 85 && null != t.perHour && t.perHour >= t.hourGoal) || (null != t.leadDays && t.leadDays > 7)),
            agenda_llena_poco: t.served >= 10 && t.fillPct >= 85 && null != t.marginHour && t.marginHour < t.marginGoal,
            agenda_punta_margen: t.served >= 10 && t.peakCPct >= 40,
            agenda_anulaciones: t.served >= 10 && t.cancelPct > 8,
            agenda_antelacion: t.served >= 10 && null != t.leadDays && t.leadDays < 3,
            agenda_dia_vacio: !!t.worstDay && t.avgDayPct - t.worstDay.pct >= 15,
            agenda_tiempo_muerto: t.deadH > 3 * Math.max(1, a),
          },
          vars: { fill: `${Math.round(t.fillPct ?? 0)} %`, mh: null != t.marginHour ? `${Math.round(t.marginHour)} \u20ac` : "\u2014", mg: `${Math.round(t.marginGoal ?? 0)} \u20ac`, pct: `${Math.round(t.peakCPct ?? 0)} %`, espera: null != t.leadDays ? String(Math.round(t.leadDays)) : "muchos", franja: t.peakSlots.join(" y ") || "tus horas m\xe1s llenas", dia: t.worstDay?.day ?? "d\xedas flojos" },
        };
      }));
    var t = r(d[0]);
    const a = (t) => {
        const [a, n] = t.split(":").map(Number);
        return 60 * a + n;
      },
      n = (t, a) => Math.round((new Date(a).getTime() - new Date(t).getTime()) / 864e5),
      s = (t) => `de ${t} a ${t + 1} h`;
  },
  891,
  [870],
);
