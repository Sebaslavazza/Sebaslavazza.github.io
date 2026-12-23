__d(
  function (g, _r, _i, _a, _m, _e, d) {
    "use strict";
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.loadSample = p),
      (_e.resetDemo = function () {
        for (const e of Object.keys(m)) delete m[e];
        (Object.assign(m, l()), u());
        try {
          globalThis.localStorage?.removeItem(h);
        } catch {}
      }),
      Object.defineProperty(_e, "demoClient", {
        enumerable: !0,
        get: function () {
          return I;
        },
      }));
    var e = _r(d[0]),
      t = _r(d[1]);
    const a = () => Math.random().toString(36).slice(2, 10),
      s = "demo-centro",
      r = ["2026-09-01", "2026-10-01", "2026-11-01"],
      o = [
        ["Limpieza facial profunda", 55, 6, 60, 70],
        ["Facial antiedad con radiofrecuencia", 85, 9, 60, 32],
        ["Manicura semipermanente", 25, 3, 45, 120],
        ["Pedicura completa", 35, 4, 60, 45],
        ["Depilaci\xf3n l\xe1ser piernas", 90, 2, 40, 38],
        ["Depilaci\xf3n cera axilas", 12, 1.5, 15, 60],
        ["Masaje relajante 60 min", 65, 3, 60, 40],
        ["Presoterapia", 30, 0.5, 40, 25],
        ["Lifting de pesta\xf1as", 45, 5, 50, 30],
        ["Dise\xf1o de cejas", 15, 1, 20, 55],
        ["Peeling qu\xedmico", 90, 14, 45, 8],
        ["Maderoterapia", 40, 2, 50, 10],
      ],
      i = [
        {
          name: "Laura Mart\xedn",
          role: "Esteticista",
          salary_gross: 1500,
          hours_week: 40,
          commission_services_pct: 5,
          share: 0.34,
          mix: [0, 1, 4, 10, 11],
        },
        {
          name: "Marta Ruiz",
          role: "Esteticista",
          salary_gross: 1400,
          hours_week: 40,
          commission_services_pct: 5,
          share: 0.28,
          mix: [2, 3, 5, 9],
        },
        {
          name: "Sara L\xf3pez",
          role: "Masajista",
          salary_gross: 1300,
          hours_week: 30,
          commission_services_pct: 5,
          share: 0.2,
          mix: [6, 7, 11, 0],
        },
        {
          name: "Nerea Gil",
          role: "T\xe9cnica de u\xf1as y pesta\xf1as",
          salary_gross: 1250,
          hours_week: 35,
          commission_services_pct: 5,
          share: 0.18,
          mix: [2, 8, 9, 5],
        },
      ];
    function n() {
      const t = {
          id: s,
          name: "Centro Demo",
          business_type: "centro_estetica",
          city: "Las Palmas",
          program: null,
          inbox_key: "demo1234",
          seats: 4,
          lista_espera: [
            { id: "le1", nombre: "Marta Su\xe1rez", telefono: "600111222", tratamiento: "Limpieza facial profunda", dias: [], franja: "cualquiera", alta: "2026-12-15" },
            { id: "le2", nombre: "Carmen Ruiz", telefono: "600333444", tratamiento: "Presoterapia", dias: [2, 4], franja: "tarde", alta: "2026-12-18" },
            { id: "le3", nombre: "Elena D\xedaz", telefono: "600555666", tratamiento: "Peeling qu\xedmico", dias: [], franja: "manana", alta: "2026-12-20" },
          ],
          days_open: 6,
          open_time: "09:30",
          close_time: "20:00",
          team_model: "empleadas",
          plan: "trial",
          target_profit: 4e3,
          modules: ["rentabilidad"],
          card_fee_pct: 1.2,
          card_share_pct: 80,
          platform_fee_pct: 0,
          platform_share_pct: 0,
          resale_cost_pct: 50,
          created_at: "2026-09-01",
          demo: !0,
          trial_ends_at: new Date(Date.now() + 7776e5).toISOString(),
          prices_include_tax: !0,
          tax_pct: 7,
          suppliers: [{ name: "Aliy\xe1", phone: null, email: null }],
          setup_confirmed: ["centro", "equipo", "servicios", "productos", "gastos", "objetivo", "avisos"],
          products: [
            { id: "p1", kind: "venta", name: "Aceite corporal", ref: "AC125", format: "Bote 125 ml", cost: 13.5, price: 27, stock: 4 },
            { id: "p2", kind: "venta", name: "Crema hidratante", ref: "CH50", format: "Tarro 50 ml", cost: 18.5, price: 39.9, stock: 6 },
            { id: "p3", kind: "venta", name: "S\xe9rum vitamina C", ref: "SVC30", format: "Frasco 30 ml", cost: 22, price: 46, stock: 2 },
            { id: "p4", kind: "venta", name: "Protector solar 50", ref: "PS50", format: "Tubo 50 ml", cost: 12, price: 24.5, stock: 9 },
            {
              id: "p5",
              kind: "cabina",
              name: "Mascarilla de cabina",
              ref: "MC500",
              format: "Bote 500 ml",
              cost: 42,
              price: null,
              stock: 2,
            },
            { id: "p6", kind: "cabina", name: "Cera tibia", ref: "CT800", format: "Lata 800 g", cost: 15, price: null, stock: 5 },
          ],
          purchases: [
            { id: "c1", date: "2026-10-20", product_id: "p5", qty: 1, cost: 42 },
            {
              id: "c2",
              date: "2026-12-01",
              product_id: "p5",
              qty: 1,
              cost: 42,
              unopened_before: 0,
              check: { theo: 310, real: 500, unit: "ml", pct: 0.61, services: 62, since: "2026-10-20" },
            },
            { id: "c3", date: "2026-11-10", product_id: "p6", qty: 2, cost: 15 },
          ],
        },
        n = i.map((e, t) => ({
          id: `e${t}`,
          center_id: s,
          name: e.name,
          role: e.role,
          salary_gross: e.salary_gross,
          payments: 14,
          ss_company_pct: 31,
          hours_week: e.hours_week,
          commission_services_pct: e.commission_services_pct,
          commission_products_pct: 10,
          bonus_ideal: 300,
          active: !0,
        })),
        c = [];
      r.forEach((t, a) => {
        const r = [0.9, 0.97, 1][a];
        i.forEach((n, l) => {
          const m = {};
          let u = 0,
            p = 0;
          o.forEach(([t, s, , , o], c) => {
            const _ = i.filter((e) => e.mix.includes(c));
            if (!n.mix.includes(c)) return;
            const h = Math.round(((o * r) / _.length) * (0.85 + ((l + c + a) % 4) * 0.08));
            h && ((m[(0, e.normalize)(t)] = [h, h * s, t]), (u += h * s), (p += h));
          });
          const _ = Math.round(0.62 * p);
          c.push({
            center_id: s,
            employee_id: `e${l}`,
            month: t,
            revenue: u,
            product_revenue: Math.round(0.07 * u),
            services_count: p,
            clients: _,
            repeat_clients: Math.round(_ * (0.48 + 0.05 * l)),
            services: m,
          });
        });
      });
      const l = o.map(([t, a, r, o]) => {
          return {
            center_id: s,
            service_key: (0, e.normalize)(t),
            label: t,
            price: a,
            material_cost: r,
            disposables_cost: 0.8,
            duration_min: o,
            category:
              ((i = t),
              /facial|peeling/i.test(i)
                ? "Facial"
                : /manicura|pedicura/i.test(i)
                  ? "Manos y pies"
                  : /depilaci/i.test(i)
                    ? "Depilaci\xf3n"
                    : /masaje|presoterapia|madero/i.test(i)
                      ? "Corporal"
                      : "Cejas y pesta\xf1as"),
            archived: !1,
            suggested_by: "ia",
          };
          var i;
        }),
        m = [
          ["Alquiler de local", 1800],
          ["Reparaciones", 60],
          ["Transporte de ventas", 30],
          ["Gastos bancarios", 35],
          ["Luz y agua", 380],
          ["Gestor\xeda", 150],
          ["Software y tel\xe9fono", 90],
          ["Seguro", 60],
          ["Limpieza", 200],
          ["Publicidad y marketing (redes, regalos a clientas)", 300],
          ["Formaci\xf3n", 80],
          ["Otros aprovisionamientos (t\xe9, caf\xe9, agua\u2026)", 40],
          ["Otros gastos (extraordinarios)", 0],
        ].map(([e, t]) => ({ id: a(), center_id: s, name: e, monthly_amount: t })),
        u = [
          {
            id: a(),
            center_id: s,
            name: "L\xe1ser de diodo",
            service_key: (0, e.normalize)("Depilaci\xf3n l\xe1ser piernas"),
            purchase_price: 0,
            monthly_payment: 690,
            months: 48,
            maintenance_monthly: 60,
            uses_per_month: 38,
            owned: !0,
            created_at: "2026-09-01",
          },
        ],
        p = [
          {
            id: a(),
            center_id: s,
            kind: "ventas",
            channel: "app",
            status: "procesado",
            summary: "4 personas",
            created_at: new Date().toISOString(),
          },
        ];
      return {
        centers: [t],
        employees: n,
        monthly_stats: c,
        service_costs: l,
        fixed_costs: m,
        equipment: u,
        uploads: p,
        material_purchases: [],
        center_members: [],
      };
    }
    const c = "rentia-demo-v3",
      l = () => ({
        connections: [],
        centers: [],
        employees: [],
        monthly_stats: [],
        service_costs: [],
        fixed_costs: [],
        equipment: [],
        uploads: [],
        material_purchases: [],
        center_members: [],
      });
    const m = (function () {
        try {
          const e = globalThis.localStorage?.getItem(c);
          if (e) return JSON.parse(e);
        } catch {}
        return l();
      })(),
      u = () => {
        try {
          globalThis.localStorage?.setItem(c, JSON.stringify(m));
        } catch {}
      };
    function p() {
      const e = n();
      for (const e of Object.keys(m)) delete m[e];
      (Object.assign(m, e), u());
    }
    class _ {
      filters = [];
      op = "select";
      one = !1;
      constructor(e) {
        ((this.t = e), (m[e] ??= []));
      }
      select() {
        return this;
      }
      eq(e, t) {
        return (this.filters.push([e, t]), this);
      }
      order(e, t) {
        return ((this.ord = [e, !1 !== t?.ascending]), this);
      }
      limit(e) {
        return ((this.lim = e), this);
      }
      single() {
        return ((this.one = !0), this);
      }
      insert(e) {
        return ((this.op = "insert"), (this.payload = e), this);
      }
      update(e) {
        return ((this.op = "update"), (this.payload = e), this);
      }
      delete() {
        return ((this.op = "delete"), this);
      }
      upsert(e, t) {
        return ((this.op = "upsert"), (this.payload = e), (this.conflict = t?.onConflict?.split(",")), this);
      }
      match = (e) => this.filters.every(([t, a]) => e[t] === a);
      run() {
        const e = m[this.t];
        if ("insert" === this.op || "upsert" === this.op) {
          const t =
              "centers" === this.t
                ? {
                    inbox_key: a(),
                    seats: 3,
                    days_open: 6,
                    open_time: "09:30",
                    close_time: "20:00",
                    team_model: "empleadas",
                    plan: "trial",
                    target_profit: null,
                    modules: ["rentabilidad"],
                    card_fee_pct: 1.2,
                    card_share_pct: 80,
                    platform_fee_pct: 0,
                    platform_share_pct: 0,
                    resale_cost_pct: 50,
                  }
                : "employees" === this.t
                  ? { active: !0, payments: 14, ss_company_pct: 31, hours_week: 40, commission_services_pct: 0, commission_products_pct: 0 }
                  : "service_costs" === this.t
                    ? { archived: !1, aliases: [] }
                    : {},
            s = (Array.isArray(this.payload) ? this.payload : [this.payload]).map((e) => ({
              id: a(),
              created_at: new Date().toISOString(),
              ...t,
              ...e,
            }));
          for (const t of s) {
            const a = this.conflict ? e.findIndex((e) => this.conflict.every((a) => e[a] === t[a])) : -1;
            a >= 0 ? (e[a] = { ...e[a], ...t, id: e[a].id }) : e.push(t);
          }
          return this.one ? s[0] : s;
        }
        if ("update" === this.op) return (e.filter(this.match).forEach((e) => Object.assign(e, this.payload)), null);
        if ("delete" === this.op) return ((m[this.t] = e.filter((e) => !this.match(e))), null);
        let t = e.filter(this.match).map((e) => ({ ...e }));
        if (this.ord) {
          const [e, a] = this.ord;
          t.sort((t, s) => (t[e] > s[e] ? 1 : t[e] < s[e] ? -1 : 0) * (a ? 1 : -1));
        }
        return (this.lim && (t = t.slice(0, this.lim)), this.one ? (t[0] ?? null) : t);
      }
      then(e, t) {
        return Promise.resolve()
          .then(() => {
            const e = this.run();
            return ("select" !== this.op && u(), { data: e, error: null });
          })
          .then(e, t);
      }
    }
    const h = "rentia-demo-user",
      f = () => {
        try {
          return globalThis.localStorage?.getItem(h) || null;
        } catch {
          return null;
        }
      },
      y = (e) => (e ? { user: { id: "demo", email: e }, access_token: "demo" } : null);
    let v = [];
    const b = (e) => {
        const t = y(f());
        v.forEach((a) => a(e, t));
      },
      k = async ({ email: e }) => {
        try {
          globalThis.localStorage?.setItem(h, e);
        } catch {}
        return (setTimeout(() => b("SIGNED_IN"), 0), { data: { session: y(e) }, error: null });
      };
    function S({ centerId: e, provider: t, key: a, disconnect: s }) {
      m.connections ??= [];
      const r = m.connections.find((a) => a.center_id === e && a.provider === t);
      if (((m.connections = m.connections.filter((a) => !(a.center_id === e && a.provider === t))), !s && r && "koibox" !== t))
        return (
          m.connections.push({ ...r, status: "activa", last_sync_at: new Date().toISOString(), last_summary: "1 informe recibido" }),
          u(),
          { ok: !0 }
        );
      if (!s && "__instant" === a)
        return (
          m.connections.push({
            center_id: e,
            provider: t,
            method: "api",
            status: "activa",
            last_sync_at: new Date().toISOString(),
            last_error: null,
            last_summary: "cobros de hoy recibidos",
          }),
          u(),
          { ok: !0 }
        );
      if (!s) {
        if ("koibox" === t && String(a ?? "").trim().length < 8)
          throw new Error("La clave no es v\xe1lida. C\xf3piala otra vez desde Koibox.");
        (m.connections.push({
          center_id: e,
          provider: t,
          method: "koibox" === t ? "api" : "email",
          status: "koibox" === t ? "activa" : "esperando",
          last_sync_at: null,
          last_error: null,
          last_summary: null,
        }),
          "koibox" === t && w(e));
      }
      return (u(), { ok: !0 });
    }
    function w(e) {
      const t = (m.connections ?? []).find((t) => t.center_id === e && "koibox" === t.provider);
      if (!t) return { skipped: !0 };
      const s = m.service_costs.filter((t) => t.center_id === e && !t.archived && !t.bundle?.length && t.price);
      let r = m.employees.filter((t) => t.center_id === e && !1 !== t.active);
      r.length ||
        ((r = ["Laura Mart\xedn", "Marta Ruiz", "Sara L\xf3pez"].map((t) => ({
          id: a(),
          center_id: e,
          name: t,
          active: !0,
          payments: 14,
          ss_company_pct: 31,
          hours_week: 40,
          commission_services_pct: 0,
          commission_products_pct: 0,
          created_at: new Date().toISOString(),
        }))),
        m.employees.push(...r));
      const o = new Date().toISOString().slice(0, 7) + "-01",
        i = new Date().getDate();
      return (
        r.forEach((t, a) => {
          const n = {};
          let c = 0,
            l = 0;
          s.forEach((e, t) => {
            if ((t + a) % r.length > 1 && r.length > 2) return;
            const s = Math.max(1, Math.round(((10 + ((7 * t + 3 * a) % 14)) * i) / 30));
            ((n[e.service_key] = [s, s * e.price, e.label]), (c += s * e.price), (l += s));
          });
          const u = Math.round(0.6 * l),
            p = {
              center_id: e,
              employee_id: t.id,
              month: o,
              revenue: c,
              product_revenue: Math.round(0.06 * c),
              services_count: l,
              clients: u,
              repeat_clients: Math.round(0.5 * u),
              services: n,
            },
            _ = m.monthly_stats.findIndex((e) => e.employee_id === t.id && e.month === o);
          _ >= 0 ? (m.monthly_stats[_] = p) : m.monthly_stats.push(p);
        }),
        Object.assign(t, {
          status: "activa",
          last_sync_at: new Date().toISOString(),
          last_error: null,
          last_summary: `${r.length} personas \xb7 ${s.length} servicios`,
        }),
        u(),
        { ok: !0 }
      );
    }
    function C(e, a) {
      if ("invoice" === e)
        return {
          facturas: [
            {
              proveedor: "Aliy\u0101",
              fecha: "14/03/2026",
              lineas: [
                { ref: "CH50", nombre: "Crema hidratante", formato: "50 ml", unidades: 6, coste_unidad: 18.5, tipo: "venta" },
                { ref: "SVC30", nombre: "S\xe9rum vitamina C", formato: "30 ml", unidades: 4, coste_unidad: 22, tipo: "venta" },
                { ref: "MC500", nombre: "Mascarilla de cabina", formato: "500 ml", unidades: 2, coste_unidad: 42, tipo: "cabina" },
              ],
            },
            {
              proveedor: "Cosm\xe9tica Sur",
              fecha: "02/09/2026",
              lineas: [
                { ref: "CC75", nombre: "Contorno de ojos", formato: "15 ml", unidades: 6, coste_unidad: 16, tipo: "venta" },
                { ref: "AM1000", nombre: "Aceite de masaje", formato: "1000 ml", unidades: 3, coste_unidad: 24, tipo: "cabina" },
                { ref: "CH50", nombre: "Crema hidratante", formato: "50 ml", unidades: 6, coste_unidad: 18.5, tipo: "venta" },
              ],
            },
          ],
        };
      if ("recommendations" === e)
        return {
          acciones: [
            {
              t: "Sube el facial antiedad de 85 \u20ac a 95 \u20ac",
              w: "+290 \u20ac al mes",
              q: "\xbfQu\xe9 pasa si subo el facial antiedad a 95 \u20ac?",
            },
            {
              t: "Empuja la depilaci\xf3n l\xe1ser: es tu servicio estrella",
              w: "+420 \u20ac al mes con 6 sesiones m\xe1s a la semana",
              q: "\xbfC\xf3mo vendo m\xe1s depilaci\xf3n l\xe1ser?",
            },
            {
              t: "Revisa el peeling qu\xedmico: el producto se come el margen",
              w: "+110 \u20ac al mes",
              q: "\xbfQu\xe9 hago con el peeling qu\xedmico?",
            },
          ],
        };
      if ("ask" === e)
        return {
          text: "Est\xe1s viendo la demo: aqu\xed la IA da respuestas de ejemplo. En la versi\xf3n real analiza tus datos y contesta cualquier pregunta sobre tu centro, tu equipo y tus servicios.",
        };
      if ("costs" === e) {
        const e = m.centers.find((e) => e.id === a.centerId),
          s = (0, t.presetFor)(e?.business_type ?? "Centro de est\xe9tica");
        return {
          servicios: s.services.map(([e, t, a, s]) => ({ nombre: e, precio: t, material: a, duracion_min: s })),
          gastos_fijos: s.fixed.map(([e, t]) => ({ nombre: e, importe: t })),
          nota: `Propuesta para ${(e?.business_type ?? "tu negocio").toLowerCase()}${e?.city ? ` en ${e.city}` : ""}. Cambia lo que no encaje.`,
        };
      }
      if ("map_columns" === e) throw new Error("sin IA");
      throw new Error(
        "En la versi\xf3n de prueba la IA no lee fotos ni PDF. Usa el informe o las n\xf3minas de ejemplo, o rellena los datos a mano.",
      );
    }
    const I = {
      from: (e) => new _(e),
      auth: {
        getSession: async () => ({ data: { session: y(f()) } }),
        onAuthStateChange: (e) => (
          v.push(e),
          {
            data: {
              subscription: {
                unsubscribe: () => {
                  v = v.filter((t) => t !== e);
                },
              },
            },
          }
        ),
        signOut: async () => {
          try {
            globalThis.localStorage?.removeItem(h);
          } catch {}
          return (setTimeout(() => b("SIGNED_OUT"), 0), { error: null });
        },
        signUp: async ({ email: e }) => ({ data: { user: { email: e }, session: null }, error: null }),
        signInWithPassword: k,
        resend: async () => ({ error: null }),
        resetPasswordForEmail: async () => ({ error: null }),
        verifyOtp: async ({ email: e, token: t }) =>
          /^\d{6}$/.test(t) ? k({ email: e }) : { data: null, error: { message: "C\xf3digo incorrecto" } },
        updateUser: async () => ({ data: {}, error: null }),
      },
      functions: {
        invoke: async (e, { body: t }) => {
          try {
            return "connect" === e
              ? { data: S(t), error: null }
              : "sync" === e
                ? { data: w(t.centerId), error: null }
                : "send" === e
                  ? { data: { sent: (t.messages ?? []).length, errors: [] }, error: null }
                  : { data: C(t.action, t), error: null };
          } catch (e) {
            return { data: null, error: e };
          }
        },
      },
      storage: { from: () => ({ upload: async () => ({ error: null }) }) },
    };
    try {
      const e = String(globalThis.location?.search ?? "");
      /[?&]ejemplo\b/.test(e) &&
        !globalThis.sessionStorage?.getItem("rentia-ejemplo-v3") &&
        (p(), globalThis.localStorage?.setItem(h, "ejemplo@rentia.app"), globalThis.sessionStorage?.setItem("rentia-ejemplo-v3", "1"));
    } catch {}
  },
  258,
  [259, 260],
);
