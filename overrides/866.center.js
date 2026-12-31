__d(
  function (g, r, i, a, _m, _e, _d) {
    "use strict";
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "useCenter", {
        enumerable: !0,
        get: function () {
          return m;
        },
      }),
      (_e.CenterProvider = function ({ children: m }) {
        const [f, y] = (0, e.useState)(!0),
          [b, h] = (0, e.useState)([]),
          [w, v] = (0, e.useState)(null),
          [k, C] = (0, e.useState)([]),
          q = (0, e.useMemo)(() => k.filter((e) => !1 === e.active), [k]),
          [S, N] = (0, e.useState)([]),
          [E, M] = (0, e.useState)([]),
          [I, x] = (0, e.useState)([]),
          [P, O] = (0, e.useState)([]),
          [j, B] = (0, e.useState)([]),
          [D, $] = (0, e.useState)([]),
          [A, R] = (0, e.useState)(null),
          [T, z] = (0, e.useState)(null),
          F = b.find((e) => e.id === w) ?? null,
          K = (0, e.useMemo)(() => {
            const e = k.filter((e) => !1 !== e.active);
            if (!F) return e;
            const s = (0, t.teamTargets)({ center: { ...F, retail_share_pct: 0 }, employees: e, fixed: I, equipment: D, costs: E }),
              n = F.target_cabin ?? F.target_revenue ?? s.revenue,
              o = F.retail_units_week ?? 0,
              c = (0, t.pvprMedio)(F);
            return e.map((e) => ({
              ...e,
              target_monthly: Math.round(n * (s.shares[e.id] ?? 0) + ((e.hours_week ?? 0) > 0 ? o * t.WEEKS * c : 0)) || e.target_monthly,
              target_min: s.by[e.id]?.min ?? null,
            }));
          }, [k, F, I, D, E]),
          W = (0, e.useCallback)(async () => {
            const { data: e } = await s.supabase.from("centers").select("*").order("created_at"),
              t = e ?? [];
            (h(t), v((e) => (e && t.some((t) => t.id === e) ? e : (t[0]?.id ?? null))));
          }, []),
          G = (0, e.useCallback)(async (e) => {
            const [t, n, o, c, l, u, m] = await Promise.all([
              s.supabase.from("employees").select("*").eq("center_id", e).order("name"),
              s.supabase.from("monthly_stats").select("*").eq("center_id", e),
              s.supabase.from("service_costs").select("*").eq("center_id", e),
              s.supabase.from("fixed_costs").select("*").eq("center_id", e),
              s.supabase
                .from("uploads")
                .select("id,kind,channel,status,summary,created_at,file_path")
                .eq("center_id", e)
                .order("created_at", { ascending: !1 })
                .limit(5),
              s.supabase.from("equipment").select("*").eq("center_id", e).order("created_at"),
              s.supabase.from("connections").select("*").eq("center_id", e),
            ]);
            (B(m.data ?? []),
              $(
                (u.data ?? []).map((e) => ({
                  ...e,
                  purchase_price: Number(e.purchase_price),
                  monthly_payment: Number(e.monthly_payment),
                  maintenance_monthly: Number(e.maintenance_monthly),
                })),
              ),
              O(l.data ?? []),
              C(
                (t.data ?? []).map((e) => ({
                  ...e,
                  salary_gross: null == e.salary_gross ? null : Number(e.salary_gross),
                  company_cost_monthly: null == e.company_cost_monthly ? null : Number(e.company_cost_monthly),
                  hours_week: Number(e.hours_week),
                  ss_company_pct: Number(e.ss_company_pct),
                  commission_services_pct: Number(e.commission_services_pct),
                  commission_products_pct: Number(e.commission_products_pct),
                })),
              ));
            const p = (n.data ?? []).map((e) => ({
              ...e,
              month: d(e.month),
              revenue: Number(e.revenue),
              product_revenue: Number(e.product_revenue),
            }));
            (N(p),
              M(
                (o.data ?? []).map((e) => ({
                  ...e,
                  price: null == e.price ? null : Number(e.price),
                  material_cost: null == e.material_cost ? null : Number(e.material_cost),
                  disposables_cost: null == e.disposables_cost ? null : Number(e.disposables_cost),
                })),
              ),
              x((c.data ?? []).map((e) => ({ ...e, monthly_amount: Number(e.monthly_amount) }))));
            const _ = [...new Set(p.map((e) => e.month))].sort();
            R((e) => (e && _.includes(e) ? e : (_[_.length - 1] ?? null)));
          }, []);
        ((0, e.useEffect)(() => {
          W().finally(() => y(!1));
        }, [W]),
          (0, e.useEffect)(() => {
            w && G(w);
          }, [w, G]));
        const H = (0, e.useMemo)(() => [...new Set(S.map((e) => e.month))].sort(), [S]),
          J = (0, e.useCallback)(
            (e) =>
              k.filter(
                (t) =>
                  S.some((s) => s.employee_id === t.id && s.month === e) ||
                  (!1 !== t.active && (!t.started_on || t.started_on.slice(0, 7) <= e)),
              ),
            [k, S],
          ),
          L = (0, e.useCallback)((e) => (0, n.centerTotals)(e, J(e), S, E, I, F ?? _), [J, S, E, I, F]),
          Q = (0, e.useMemo)(() => (A && F ? L(A) : null), [A, F, L]),
          U = (0, e.useCallback)(async () => {
            (await W(), w && (await G(w)));
          }, [w, G, W]),
          V = (0, e.useCallback)(
            async (e) => {
              const { data: t, error: n } = await s.supabase.from("centers").insert(e).select().single();
              if (n) throw n;
              return (await W(), v(t.id), t);
            },
            [W],
          ),
          X = (0, e.useCallback)(
            async (e, t, n = E) => {
              if (!F) return;
              const l = (0, c.applyCatalog)(e, n);
              let u = [...k];
              for (const e of l) {
                let c = (0, o.matchEmployee)(e.name, u);
                if (!c) {
                  const { data: t, error: n } = await s.supabase
                    .from("employees")
                    .insert({ center_id: F.id, name: e.name })
                    .select()
                    .single();
                  if (n) throw n;
                  ((c = t), u.push(c));
                }
                const l = e.stats.map((e) => ({
                    ...e,
                    center_id: F.id,
                    employee_id: c.id,
                    month: p(e.month),
                    source: t,
                    updated_at: new Date().toISOString(),
                  })),
                  { error: m } = await s.supabase.from("monthly_stats").upsert(l, { onConflict: "employee_id,month" });
                if (m) throw m;
                const d = new Map();
                e.stats.forEach((e) => Object.entries(e.services).forEach(([e, t]) => d.set(e, t[2] ?? e)));
                const _ = new Set(n.map((e) => e.service_key)),
                  f = [...d].filter(([e]) => !_.has(e)).map(([e, t]) => ({ center_id: F.id, service_key: e, label: t }));
                f.length &&
                  (await s.supabase.from("service_costs").upsert(f, { onConflict: "center_id,service_key", ignoreDuplicates: !0 }));
              }
              (await s.supabase
                .from("uploads")
                .insert({ center_id: F.id, kind: "ventas", channel: "app", status: "procesado", summary: `${l.length} personas` }),
                await U());
              const m = l
                .flatMap((e) => e.stats.map((e) => e.month))
                .sort()
                .pop();
              m && R(m);
            },
            [F, k, E, U],
          ),
          Y = (0, e.useCallback)(
            async (e, t) => {
              const s = (0, c.unknownServices)(e, E);
              return s.length && E.length
                ? (z({
                    people: e,
                    source: t,
                    unknown: s.map((e) => {
                      const t = (0, c.detectBundle)(e.label, E);
                      return { ...e, bundle: t, suggestion: t ? null : (0, c.suggestMatch)(e.label, E) };
                    }),
                  }),
                  s.length)
                : (await X(e, t), 0);
            },
            [E, X],
          ),
          Z = (0, e.useCallback)(
            async (e) => {
              if (!F || !T) return;
              const t = E.map((e) => ({ ...e, aliases: [...(e.aliases ?? [])] }));
              for (const n of T.unknown) {
                const o = e[n.key] ?? { type: "new" };
                if ("same" === o.type) {
                  const e = t.find((e) => e.service_key === o.key);
                  if (!e) continue;
                  e.aliases = [...new Set([...(e.aliases ?? []), n.label])];
                  const { error: c } = await s.supabase
                    .from("service_costs")
                    .update({ aliases: e.aliases })
                    .eq("center_id", F.id)
                    .eq("service_key", e.service_key);
                  if (c) throw c;
                } else if ("pack" === o.type) {
                  const e = {
                      center_id: F.id,
                      service_key: n.key,
                      label: n.label,
                      bundle: o.items,
                      category: "Bonos y packs",
                      archived: !1,
                    },
                    { error: c } = await s.supabase.from("service_costs").upsert(e, { onConflict: "center_id,service_key" });
                  if (c) throw c;
                  t.push(e);
                } else {
                  const e = {
                      center_id: F.id,
                      service_key: n.key,
                      label: n.label,
                      price: n.count ? Math.round((n.revenue / n.count) * 100) / 100 : null,
                      archived: !1,
                    },
                    { error: o } = await s.supabase.from("service_costs").upsert(e, { onConflict: "center_id,service_key" });
                  if (o) throw o;
                  t.push(e);
                }
              }
              (await X(T.people, T.source, t), z(null));
            },
            [F, T, E, X],
          ),
          ee = (0, e.useCallback)(
            async (e) => {
              if (!F) return 0;
              let t = 0;
              for (const n of e) {
                if (!(n?.nombre && n.bruto_mes > 0)) continue;
                const e = (0, o.matchEmployee)(n.nombre, K),
                  c = {
                    center_id: F.id,
                    name: e?.name ?? n.nombre,
                    role: n.puesto || e?.role || null,
                    salary_gross: Math.round(n.bruto_mes),
                    payments: n.pagas_prorrateadas ? 12 : 14,
                    ss_company_pct: n.ss_empresa_eur ? Math.round((n.ss_empresa_eur / n.bruto_mes) * 1e3) / 10 : 31,
                    ...(n.horas_semana ? { hours_week: n.horas_semana } : {}),
                  },
                  l = e ? s.supabase.from("employees").update(c).eq("id", e.id) : s.supabase.from("employees").insert(c),
                  { error: u } = await l;
                u || t++;
              }
              return (
                await s.supabase
                  .from("uploads")
                  .insert({ center_id: F.id, kind: "nominas", channel: "app", status: "procesado", summary: `${t} n\xf3minas` }),
                await U(),
                t
              );
            },
            [F, K, U],
          ),
          te = (0, e.useCallback)(
            async (e) => {
              if (!F) return;
              const t = F.setup_confirmed ?? [],
                n = [...new Set([...t, ...e])];
              n.length !== t.length && (await s.supabase.from("centers").update({ setup_confirmed: n }).eq("id", F.id), await W());
            },
            [F, W],
          ),
          ae = (0, e.useCallback)(
            async (e) => {
              if (!F) return;
              const t = e.services
                .filter((e) => e.label.trim())
                .map((t) => ({
                  center_id: F.id,
                  service_key: t.key,
                  label: t.label.trim(),
                  price: t.price,
                  material_cost: t.material,
                  duration_min: t.duration,
                  suggested_by: e.by,
                }));
              if (t.length) {
                const { error: e } = await s.supabase.from("service_costs").upsert(t, { onConflict: "center_id,service_key" });
                if (e) throw e;
              }
              await s.supabase.from("fixed_costs").delete().eq("center_id", F.id);
              const n = e.fixed
                .filter((e) => e[0].trim())
                .map(([t, s, n, o, c]) => ({
                  center_id: F.id,
                  name: t.trim(),
                  monthly_amount: s,
                  period: n ?? "mes",
                  max_amount: o ?? null,
                  kind: c ?? "fijo",
                  source: e.by,
                }));
              if (n.length) {
                const { error: e } = await s.supabase.from("fixed_costs").insert(n);
                if (e) throw e;
              }
              (await U(), "ia" !== e.by && (await te(e.services.length ? ["gastos", "servicios"] : ["gastos"])));
            },
            [F, U, te],
          ),
          se = (0, e.useCallback)(
            async (e) => {
              if (!F) return;
              const { id: t, ...n } = e,
                o = t ? s.supabase.from("equipment").update(n).eq("id", t) : s.supabase.from("equipment").insert({ ...n, center_id: F.id }),
                { error: c } = await o;
              if (c) throw c;
              await U();
            },
            [F, U],
          ),
          re = (0, e.useCallback)(
            async (e) => {
              (await s.supabase.from("equipment").delete().eq("id", e), await U());
            },
            [U],
          ),
          ne = (0, e.useCallback)(
            async (e) => {
              if (!F) return;
              const { error: t } = await s.supabase.from("centers").update(e).eq("id", F.id);
              if (t) throw t;
              await W();
            },
            [F, W],
          ),
          oe = (0, e.useCallback)(
            async (e, t) => {
              if (!F) return;
              const { id: n, ...o } = e;
              (delete o.created_at, delete o.center_id);
              const c = n ? k.find((e) => e.id === n) : null;
              if (c && void 0 !== o.salary_gross && Number(o.salary_gross ?? 0) !== Number(c.salary_gross ?? 0)) {
                const e = c.salary_history?.length
                  ? c.salary_history
                  : [{ from: c.started_on ?? "2000-01-01", salary_gross: c.salary_gross ?? 0 }];
                o.salary_history = [...e, { from: new Date().toISOString().slice(0, 10), salary_gross: Number(o.salary_gross ?? 0) }];
              }
              const l = n
                  ? s.supabase.from("employees").update(o).eq("id", n)
                  : s.supabase.from("employees").insert({ ...o, center_id: F.id, active: !0 }),
                { error: u } = await l;
              if (u) throw u;
              (await U(), t?.silent || (await te(["equipo"])));
            },
            [F, U, te, k],
          ),
          ie = (0, e.useCallback)(
            async (e) => {
              if (!F) return "";
              const t = e.service_key || (0, n.normalize)(e.label),
                o = {
                  center_id: F.id,
                  service_key: t,
                  label: e.label.trim(),
                  price: e.price ?? null,
                  duration_min: e.duration_min ?? null,
                  material_cost: e.material_cost ?? null,
                  disposables_cost: e.disposables_cost ?? null,
                  category: e.category ?? null,
                  escandallo: e.escandallo ?? null,
                  launch: e.launch ?? null,
                  campaign: e.campaign ?? null,
                  complemento: e.complemento ?? null,
                  foto_ad: e.foto_ad ?? null,
                  archived: !1,
                  suggested_by: "manual",
                },
                { error: c } = await s.supabase.from("service_costs").upsert(o, { onConflict: "center_id,service_key" });
              if (c) throw c;
              return (await U(), await te(["servicios"]), t);
            },
            [F, U, te],
          ),
          ce = (0, e.useCallback)(
            async (e, t) => {
              if (!F) return;
              const { error: n } = await s.supabase
                .from("service_costs")
                .update({ archived: t })
                .eq("center_id", F.id)
                .eq("service_key", e);
              if (n) throw n;
              await U();
            },
            [F, U],
          ),
          le = (0, e.useCallback)(
            async (e, t) => {
              if (!F) return;
              const { data: n, error: o } = await s.supabase.functions.invoke("connect", { body: { centerId: F.id, provider: e, key: t } });
              if (o) throw o;
              if (n?.error) throw new Error(n.error);
              await U();
            },
            [F, U],
          ),
          ue = (0, e.useCallback)(
            async (e) => {
              F && (await s.supabase.functions.invoke("connect", { body: { centerId: F.id, provider: e, disconnect: !0 } }), await U());
            },
            [F, U],
          ),
          me = (0, e.useCallback)(async () => {
            if (!F) return;
            const { data: e, error: t } = await s.supabase.functions.invoke("sync", { body: { centerId: F.id } });
            if (t) throw t;
            if (e?.error) throw new Error(e.error);
            await U();
          }, [F, U]),
          de = (0, e.useRef)(!1);
        (0, e.useEffect)(() => {
          if (!F || de.current || T) return;
          const e = P.filter((e) => "pendiente" === e.status && "ventas" === e.kind && "email" === e.channel && e.file_path);
          e.length &&
            ((de.current = !0),
            (async () => {
              for (const t of e)
                try {
                  const { data: e, error: n } = await s.supabase.storage.from("uploads").download(t.file_path);
                  if (n || !e) throw n ?? new Error("sin archivo");
                  const { parseSalesBuffer: o } = await r(_d[8])(_d[7], _d.paths, "@/lib/parseReport"),
                    c = await o(await e.arrayBuffer(), F.id);
                  if ((await s.supabase.from("uploads").update({ status: "procesado" }).eq("id", t.id), await Y(c.people, "email"))) break;
                } catch {
                  await s.supabase.from("uploads").update({ status: "error" }).eq("id", t.id);
                }
              de.current = !1;
            })());
        }, [F, P, T, Y]);
        const pe = (0, e.useCallback)(
            async (e, t, n) => {
              const { error: o } = await s.supabase
                .from("employees")
                .update({ active: t, left_on: t ? null : (n ?? new Date().toISOString().slice(0, 10)) })
                .eq("id", e);
              if (o) throw o;
              await U();
            },
            [U],
          ),
          fe = {
            loading: f,
            centers: b,
            center: F,
            employees: K,
            formerEmployees: q,
            saveEmployee: oe,
            setEmployeeActive: pe,
            connections: j,
            connectProvider: le,
            disconnectProvider: ue,
            syncNow: me,
            saveService: ie,
            setServiceArchived: ce,
            stats: S,
            costs: E,
            fixed: I,
            uploads: P,
            equipment: D,
            months: H,
            month: A,
            setMonth: R,
            totals: Q,
            totalsFor: L,
            selectCenter: v,
            createCenter: V,
            refresh: U,
            saveImportedSales: X,
            stageImport: Y,
            pendingImport: T,
            confirmImport: Z,
            cancelImport: () => z(null),
            applyPayroll: ee,
            saveCosts: ae,
            saveEquipment: se,
            deleteEquipment: re,
            updateCenter: ne,
            confirmSteps: te,
          };
        return (0, l.jsx)(u.Provider, { value: fe, children: m });
      }));
    var e = r(_d[0]),
      t = r(_d[1]),
      s = r(_d[2]),
      n = r(_d[3]),
      o = r(_d[4]),
      c = r(_d[5]),
      l = r(_d[6]);
    const u = (0, e.createContext)(null),
      m = () => {
        const t = (0, e.useContext)(u);
        if (!t) throw new Error("useCenter fuera de CenterProvider");
        return t;
      },
      d = (e) => e.slice(0, 7),
      p = (e) => `${e}-01`;
    const _ = { card_fee_pct: 1.2, card_share_pct: 80, platform_fee_pct: 0, platform_share_pct: 0, resale_cost_pct: 50 };
  },
  866,
  { 0: 11, 1: 867, 2: 201, 3: 259, 4: 872, 5: 873, 6: 6, 7: 1028, 8: 874, paths: {} },
);
