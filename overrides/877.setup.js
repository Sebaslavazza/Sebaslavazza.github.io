__d(
  function (g, r, i, a, m, _e, d) {
    "use strict";
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.setupSteps = function ({ center: t, employees: n, costs: s, fixed: l, connections: u }) {
        const c = t?.setup_confirmed ?? [],
          p = s.filter((e) => !e.archived),
          h = n.filter((e) => !(e.is_owner || (null != e.salary_gross && e.hours_week))),
          y = p.filter((e) => null == e.material_cost || null == e.price),
          f = l.map((e) => String(e.label ?? e.name ?? "").toLowerCase()),
          v = ["alquiler", "luz"].filter((e) => !f.some((o) => o.includes(e))),
          _ = [
            {
              key: "centro",
              title: "Tu centro y tu horario",
              why: "Ciudad (para el impuesto y los festivos), cabinas y el horario de cada d\xeda.",
              href: "/ajustes",
              done: c.includes("centro") && !(!t?.hours && !t?.open_time),
            },
            {
              key: "conexiones",
              title: "Conexiones",
              why: "Tu agenda, tu dat\xe1fono y banco, y WhatsApp o correo: as\xed los datos llegan solos.",
              href: "/conexiones",
              done: o(u, e.PROVIDERS) || c.includes("conexiones"),
              left: o(u, e.PROVIDERS) ? void 0 : "Falta conectar tu agenda",
            },
            {
              key: "equipo",
              title: "Tu equipo",
              why: "Sueldo y horario de cada persona: con sus horas se calcula tu coste por minuto.",
              href: "/equipo",
              done: c.includes("equipo") && n.length > 0 && !h.length,
              left: h.length ? `Falta el sueldo de ${h.length} de ${n.length}` : void 0,
            },
            {
              key: "gastos",
              title: "Tus gastos fijos",
              why: "Alquiler, luz, gestor\xeda\u2026 para calcular el beneficio real.",
              href: "/costes",
              done: c.includes("gastos") && l.length >= 2 && !v.length,
              left: v.length && l.length ? `Falta: ${v.join(", ")}` : void 0,
            },
            {
              key: "objetivo",
              title: "Tus objetivos",
              why: "Cu\xe1nto quieres ganar y c\xf3mo repartes cabina y venta: de ah\xed sale lo que tiene que facturar el centro y cada persona.",
              href: "/objetivos",
              done: (c.includes("objetivo") || c.includes("objetivos")) && !(!t?.target_revenue && !t?.target_profit),
            },
            {
              key: "productos",
              title: "Tus productos",
              why: "Lo que te cuesta y a cu\xe1nto vendes cada producto: para el margen de cada venta y el consumo de cabina.",
              href: "/productos",
              done: c.includes("productos") && (t?.products ?? []).length > 0,
              left: (t?.products ?? []).length ? void 0 : "A\xf1ade al menos un producto",
            },
            {
              key: "servicios",
              title: "Tus servicios y su escandallo",
              why: "Tu coste por minuto, y el precio, la duraci\xf3n y el escandallo de cada tratamiento.",
              href: "/servicios",
              done: c.includes("servicios") && p.length > 0 && !y.length,
              left: y.length ? `Faltan ${y.length} de ${p.length}` : void 0,
            },
            {
              key: "aparatos",
              title: "Tu aparatolog\xeda",
              why: "Los aparatos que tienes, para repartir su coste en cada tratamiento.",
              href: "/aparatos",
              done: c.includes("aparatos"),
            },
          ],
          b = {
            centro: !(!t?.city || (!t?.hours && !t?.open_time)),
            conexiones: !0,
            gastos: l.length >= 2 && n.length > 0 && n.every((e) => null != e.company_cost_monthly || null != e.salary_gross),
            objetivo: !(!t?.target_revenue && !t?.target_profit),
            productos: (t?.products ?? []).length > 0,
            servicios: p.length > 0 && !y.length,
            aparatos: !0,
            equipo: n.length > 0 && !h.length,
          };
        for (const e of _) e.ready = b[e.key] ?? !0;
        return (
          _.push({
            key: "final",
            title: "Revisi\xf3n final",
            why: "Repasa todos los pasos y da el ok para empezar.",
            href: "/revisar",
            done: c.includes("final") && _.every((e) => e.done),
          }),
          _
        );
      }),
      Object.defineProperty(_e, "setupProgress", {
        enumerable: !0,
        get: function () {
          return t;
        },
      }),
      Object.defineProperty(_e, "moneyEstimated", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    var e = r(d[0]);
    const o = (e, o) => e.some((e) => o.some((o) => o.id === e.provider) && "error" !== e.status);
    const t = (e) => ({
        done: e.filter((e) => e.done).length,
        total: e.length,
        pct: Math.round((e.filter((e) => e.done).length / e.length) * 100),
        next: e.find((e) => !e.done),
      }),
      n = (e) => e.some((e) => ["equipo", "servicios", "gastos"].includes(e.key) && !e.done);
  },
  877,
  [878],
);
