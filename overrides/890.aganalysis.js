__d(
  function (g, r, i, a, m, e, d) {
    "use strict";
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.useAgendaAnalysis = function (_, f, y) {
        const { center: h, employees: b, costs: D } = (0, n.useCenter)(),
          [M, k] = (0, t.useState)([]),
          w = (0, p.useLibrary)("agenda"),
          v = (0, o.iso)(new Date()),
          A = new Date();
        A.setDate(A.getDate() + 90);
        const E = f > (0, o.iso)(A) ? f : (0, o.iso)(A);
        (0, t.useEffect)(() => {
          if (!h) return;
          if (s.DEMO) return void k((0, o.demoAppointments)(_, E, b, D, h.days_open ?? 6, !0));
          let t = !0;
          return (
            (async () => {
              const n = [];
              for (let t = 0; t < 50; t++) {
                const { data: o } = await s.supabase
                  .from("appointments")
                  .select("employee_id,date,start,minutes,kind,status,price,product,equipment,label,service_key,booked_at")
                  .eq("center_id", h.id)
                  .gte("date", _)
                  .lte("date", E)
                  .order("date")
                  .range(1e3 * t, 1e3 * t + 999);
                if (
                  (n.push(...(o ?? []).map((t) => ({ ...t, price: Number(t.price ?? 0), product: Number(t.product ?? 0) }))),
                  !o || o.length < 1e3)
                )
                  break;
              }
              t && k(n);
            })(),
            () => {
              t = !1;
            }
          );
        }, [h?.id, _, E, b.length, D.length]);
        const O = Math.round(60 * (h?.minute_rate ?? l.REF_HOUR / 60)),
          j = y.join(",");
        return (0, t.useMemo)(() => {
          const t = y.length ? M.filter((t) => y.includes(t.employee_id)) : M,
            n = (0, u.agendaStats)(t, _, f, O, v, D),
            s = Math.max(1, Math.round((new Date(f).getTime() - new Date(_).getTime()) / 2592e6));
          return { stats: n, idea: (0, c.pick)(w, (0, u.agendaFacts)(n, s)), ready: M.length > 0 };
        }, [M, w, _, f, O, v, j, D]);
      }));
    var t = r(d[0]),
      n = r(d[1]),
      s = r(d[2]),
      o = r(d[3]),
      u = r(d[4]),
      c = r(d[5]),
      p = r(d[6]),
      l = r(d[7]);
  },
  890,
  [11, 866, 201, 870, 891, 892, 893, 894],
);
