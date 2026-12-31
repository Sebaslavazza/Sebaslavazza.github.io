__d(
  function (g, _r, _i, _a, _m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.useBonos = R),
      (_e.EmpleadaInicio = function ({ me: e, perms: r, kpi: t, tip: s }) {
        const m = (0, d.useRouter)(),
          T = (0, p.useRole)(),
          { center: y, costs: w } = (0, h.useCenter)(),
          v = (0, x.iso)(new Date()),
          { rows: k } = (0, f.useCharges)(v),
          R = k.filter((o) => o.employee_id === e.id),
          B = w.filter((e) => !e.archived),
          [_, M] = (0, o.useState)(null),
          [TB9, STB9] = (0, o.useState)("hoy"),
          [q, H] = (0, o.useState)(0),
          N = (() => {
            const e = new Date();
            return (e.setDate(e.getDate() + q), (0, x.iso)(e));
          })(),
          I = 0 === q,
          A = I
            ? "hoy"
            : 1 === q
              ? "ma\xf1ana"
              : -1 === q
                ? "ayer"
                : new Date(N).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }),
          { rows: E } = (0, u.useAppointments)(N, N, !0),
          F = E.filter((o) => o.employee_id === e.id && "servicio" === o.kind && "cancelada" !== o.status).sort((e, o) =>
            e.start.localeCompare(o.start),
          ),
          V = (e, o) => e.client ?? S[(7 * o + e.start.charCodeAt(1)) % S.length],
          $ = (e) => R.some((o) => o.time === e.start && o.service === e.label),
          O = R.reduce((e, o) => e + ("bono" === o.method ? 0 : o.amount + (o.product || 0)), 0);
        return (0, z.jsxs)(a.SafeAreaView, {
          edges: ["top"],
          style: { flex: 1, backgroundColor: C.C.bg },
          children: [
            (0, z.jsxs)(l.default, {
              contentContainerStyle: { padding: 18, paddingBottom: 140 },
              children: [
                !1 !== T.preview
                  ? (0, z.jsxs)(i.default, {
                      onPress: () => {
                        ((0, b.tap)(), (0, p.setRole)({ kind: "duena" }), m.replace("/acceso"));
                      },
                      style: {
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 8,
                        backgroundColor: C.C.text,
                        borderRadius: 16,
                        paddingHorizontal: 14,
                        paddingVertical: 11,
                        marginBottom: 14,
                      },
                      children: [
                        (0, z.jsxs)(b.T, {
                          size: 13,
                          color: "#fff",
                          style: { flex: 1 },
                          children: ["Est\xe1s viendo la app como ", (0, j.firstName)(e.name)],
                        }),
                        (0, z.jsx)(b.T, { w: "bold", size: 13, color: "#fff", children: "Volver a la vista de la due\xf1a \u203a" }),
                      ],
                    })
                  : null,
                (0, z.jsx)(b.T, { size: 13, color: C.C.muted, children: y?.name }),
                (0, z.jsxs)(b.T, { w: "bold", size: 26, children: ["Hola, ", (0, j.firstName)(e.name)] }),
                (0, z.jsx)(c.AccessChoice, { me: e }),
                (0, z.jsx)(n.default, {
                  style: { flexDirection: "row", gap: 8, marginTop: 14 },
                  children: [["hoy", "Hoy"], ["tareas", "Tareas"]].map(([k9, l9]) =>
                    (0, z.jsx)(
                      i.default,
                      {
                        onPress: () => ((0, b.tap)(), STB9(k9)),
                        style: { flex: 1, paddingVertical: 10, borderRadius: 999, alignItems: "center", backgroundColor: TB9 === k9 ? C.C.text : C.C.surface2 },
                        children: (0, z.jsx)(b.T, { w: "bold", size: 14, color: TB9 === k9 ? "#fff" : C.C.text, children: l9 }),
                      },
                      k9,
                    ),
                  ),
                }),
                ...("tareas" === TB9 ? [(0, z.jsx)(TAR9, { me: e }, "tar9")] : [
                r.facturacion && t
                  ? (0, z.jsxs)(n.default, {
                      style: { marginTop: 16, borderRadius: 26, padding: 16, backgroundColor: "#fff", ...C.shadow },
                      children: [
                        (0, z.jsx)(b.T, {
                          w: "semibold",
                          size: 11,
                          color: C.C.muted,
                          style: { letterSpacing: 1.4 },
                          children: `${t.label} \xb7 has facturado t\xfa`.toUpperCase(),
                        }),
                        (0, z.jsxs)(n.default, {
                          style: { flexDirection: "row", alignItems: "flex-end", marginTop: 8, gap: 12 },
                          children: [
                            (0, z.jsx)(b.T, {
                              size: 36,
                              style: { flex: 1, fontFamily: C.F.serif, letterSpacing: -0.8 },
                              numberOfLines: 1,
                              children: (0, j.eur)(t.revenue),
                            }),
                            (0, z.jsxs)(n.default, {
                              style: { alignItems: "flex-end", paddingLeft: 12, borderLeftWidth: 1, borderColor: C.C.line },
                              children: [
                                (0, z.jsx)(b.T, {
                                  w: "semibold",
                                  size: 10,
                                  color: C.C.muted,
                                  style: { letterSpacing: 1.2 },
                                  children: "TU COMISI\xd3N",
                                }),
                                (0, z.jsx)(b.T, {
                                  size: 24,
                                  color: C.C.brand,
                                  style: { fontFamily: C.F.serif, marginTop: 2 },
                                  numberOfLines: 1,
                                  children: (0, j.eur)(t.commission),
                                }),
                              ],
                            }),
                          ],
                        }),
                        null != t.dRev
                          ? (0, z.jsx)(n.default, {
                              style: {
                                alignSelf: "flex-start",
                                marginTop: 6,
                                backgroundColor: C.C.surface2,
                                borderRadius: 999,
                                paddingHorizontal: 10,
                                paddingVertical: 4,
                              },
                              children: (0, z.jsx)(b.T, {
                                w: "bold",
                                size: 12,
                                children:
                                  Math.abs(t.dRev) < 0.5
                                    ? `Igual que ${t.vsLabel}`
                                    : `${t.dRev > 0 ? "+" : "\u2212"}${Math.round(Math.abs(t.dRev))} % que ${t.vsLabel}`,
                              }),
                            })
                          : null,
                        (0, z.jsx)(n.default, {
                          style: { height: 8, borderRadius: 5, backgroundColor: C.C.line, marginTop: 14, overflow: "hidden" },
                          children: (0, z.jsx)(n.default, {
                            style: {
                              width: `${Math.min(100, Math.max(0, t.objPct))}%`,
                              height: 8,
                              borderRadius: 5,
                              backgroundColor: C.C.brand,
                            },
                          }),
                        }),
                        (0, z.jsx)(b.T, {
                          size: 13,
                          style: { marginTop: 8 },
                          children:
                            t.objective > t.revenue
                              ? (0, z.jsxs)(z.Fragment, {
                                  children: [
                                    "Te faltan ",
                                    (0, z.jsx)(b.T, { w: "bold", size: 13, children: (0, j.eur)(t.objective - t.revenue) }),
                                    " para tu objetivo (",
                                    (0, j.eur)(t.objective),
                                    ")",
                                  ],
                                })
                              : (0, z.jsx)(b.T, { w: "bold", size: 13, color: C.C.up, children: "\xa1Objetivo conseguido! \ud83c\udf89" }),
                        }),
                      ],
                    })
                  : null,
                s
                  ? (0, z.jsxs)(n.default, {
                      style: { marginTop: 14, backgroundColor: "#F1E2DA", borderRadius: 22, padding: 16 },
                      children: [
                        (0, z.jsxs)(b.T, {
                          w: "semibold",
                          size: 11,
                          color: C.C.muted,
                          style: { letterSpacing: 1.4 },
                          children: [s.semanal ? "CONSEJO DE LA SEMANA \xb7 " : "CONSEJO DEL D\xcdA \xb7 ", (D[s.area] ?? "").toUpperCase()],
                        }),
                        (0, z.jsx)(b.T, { w: "bold", size: 17, style: { marginTop: 6, lineHeight: 23 }, children: s.titulo }),
                        s.pasos
                          ? (0, z.jsx)(b.T, { size: 14, color: C.C.muted, style: { marginTop: 4, lineHeight: 20 }, children: s.pasos })
                          : null,
                      ],
                    })
                  : null,
                (0, z.jsxs)(n.default, {
                  style: { flexDirection: "row", alignItems: "center", marginTop: 22, marginBottom: 4 },
                  children: [
                    (0, z.jsxs)(b.T, { w: "bold", size: 17, style: { flex: 1 }, children: ["Tu agenda de ", A] }),
                    r.agenda
                      ? (0, z.jsxs)(n.default, {
                          style: { flexDirection: "row", gap: 16 },
                          children: [
                            (0, z.jsx)(i.default, {
                              onPress: () => {
                                ((0, b.tap)(), H((e) => e - 1));
                              },
                              hitSlop: 10,
                              children: (0, z.jsx)(b.T, { w: "bold", size: 18, color: C.C.muted, children: "\u2039" }),
                            }),
                            I
                              ? null
                              : (0, z.jsx)(i.default, {
                                  onPress: () => {
                                    ((0, b.tap)(), H(0));
                                  },
                                  hitSlop: 10,
                                  children: (0, z.jsx)(b.T, { w: "semibold", size: 13, color: C.C.brand, children: "Hoy" }),
                                }),
                            (0, z.jsx)(i.default, {
                              onPress: () => {
                                ((0, b.tap)(), H((e) => e + 1));
                              },
                              hitSlop: 10,
                              children: (0, z.jsx)(b.T, { w: "bold", size: 18, color: C.C.muted, children: "\u203a" }),
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                I
                  ? (0, z.jsx)(b.T, { size: 13, color: C.C.muted, style: { marginBottom: 10 }, children: "Pulsa una cita para cobrarla." })
                  : (0, z.jsx)(n.default, { style: { height: 8 } }),
                F.length
                  ? F.map((e, o) => {
                      const r = I && $(e),
                        t = V(e, o),
                        l = r ? R.find((o) => o.time === e.start && o.service === e.label) : null;
                      return (0, z.jsxs)(
                        i.default,
                        {
                          disabled: !I,
                          onPress: () => {
                            ((0, b.tap)(),
                              M(
                                l || {
                                  method: "tarjeta",
                                  service: e.label,
                                  amount: B.find((o) => o.label === e.label)?.price ?? Math.round(100 * (e.price ?? 0)) / 100,
                                  time: e.start,
                                  client: t,
                                  product: 0,
                                },
                              ));
                          },
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 12,
                            backgroundColor: r ? C.C.surface2 : "#fff",
                            borderRadius: 16,
                            padding: 14,
                            marginBottom: 8,
                            borderWidth: 1,
                            borderColor: C.C.line,
                          },
                          children: [
                            (0, z.jsx)(b.T, { w: "bold", size: 15, style: { width: 48 }, children: e.start }),
                            (0, z.jsxs)(n.default, {
                              style: { flex: 1 },
                              children: [
                                (0, z.jsx)(b.T, { w: "bold", size: 15, numberOfLines: 1, children: e.label }),
                                (0, z.jsx)(b.T, { size: 13, color: C.C.muted, children: t }),
                              ],
                            }),
                            r
                              ? (0, z.jsx)(b.T, { w: "semibold", size: 13, color: C.C.up, children: "Cobrada \u2713" })
                              : (0, z.jsx)(b.T, {
                                  w: "bold",
                                  size: 15,
                                  children: (0, j.eur)(B.find((o) => o.label === e.label)?.price ?? e.price ?? 0),
                                }),
                          ],
                        },
                        e.start + o,
                      );
                    })
                  : (0, z.jsxs)(b.T, {
                      size: 14,
                      color: C.C.muted,
                      children: ["No tienes citas ", "hoy" === A ? "hoy" : "este d\xeda", "."],
                    }),
                I
                  ? (0, z.jsx)(b.T, {
                      size: 12,
                      color: C.C.muted,
                      style: { marginTop: 4, lineHeight: 17 },
                      children: "Si llega una clienta sin reserva, ap\xfantala primero en la agenda y luego c\xf3brala aqu\xed.",
                    })
                  : null,
                (0, z.jsxs)(n.default, {
                  style: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", marginTop: 24, marginBottom: 8 },
                  children: [
                    (0, z.jsx)(b.T, { w: "bold", size: 17, children: "Tus cobros de hoy" }),
                    (0, z.jsx)(b.T, { w: "bold", size: 15, children: (0, j.eur)(O) }),
                  ],
                }),
                R.length
                  ? R.map((e) =>
                      (0, z.jsxs)(
                        i.default,
                        {
                          onPress: () => {
                            ((0, b.tap)(), M(e));
                          },
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 12,
                            backgroundColor: C.C.surface,
                            borderRadius: 16,
                            padding: 14,
                            marginBottom: 8,
                            ...C.shadow,
                          },
                          children: [
                            (0, z.jsx)(b.T, { w: "semibold", size: 13, color: C.C.muted, style: { width: 44 }, children: e.time }),
                            (0, z.jsxs)(n.default, {
                              style: { flex: 1 },
                              children: [
                                (0, z.jsx)(b.T, { w: "bold", size: 15, numberOfLines: 1, children: e.service }),
                                (0, z.jsxs)(b.T, {
                                  size: 12,
                                  color: C.C.muted,
                                  children: [
                                    P.find((o) => o[0] === e.method)?.[1],
                                    e.product ? ` \xb7 + ${(0, j.eur)(e.product)} producto` : "",
                                    e.client ? ` \xb7 ${e.client}` : "",
                                  ],
                                }),
                              ],
                            }),
                            (0, z.jsx)(b.T, {
                              w: "bold",
                              size: 15,
                              children: "bono" === e.method ? "Bono" : (0, j.eur)(e.amount + (e.product || 0)),
                            }),
                          ],
                        },
                        e.id,
                      ),
                    )
                  : (0, z.jsx)(b.T, { size: 14, color: C.C.muted, children: "Todav\xeda no has apuntado nada hoy." }),
                (0, z.jsx)(b.T, {
                  size: 12,
                  color: C.C.muted,
                  style: { marginTop: 18, textAlign: "center" },
                  children: "Solo ves y puedes cambiar tus propios cobros.",
                }),
                ]),
              ],
            }),
            (0, z.jsx)(L, { empId: e.id, edit: _, setEdit: M }),
          ],
        });
      }),
      (_e.ChargeSheet = L),
      Object.defineProperty(_e, "chargeFromAppt", {
        enumerable: !0,
        get: function () {
          return M;
        },
      }));
    var o = _r(_d[0]),
      r = e(o),
      t = e(_r(_d[1])),
      i = e(_r(_d[2])),
      l = e(_r(_d[3])),
      s = e(_r(_d[4])),
      n = e(_r(_d[5])),
      d = _r(_d[6]),
      a = _r(_d[7]),
      c = _r(_d[8]),
      u = _r(_d[9]),
      m = _r(_d[10]),
      p = _r(_d[11]),
      h = _r(_d[12]),
      f = _r(_d[13]),
      b = _r(_d[14]),
      x = _r(_d[15]),
      j = _r(_d[16]),
      C = _r(_d[17]),
      T = _r(_d[18]),
      y = _r(_d[19]),
      w = _r(_d[20]),
      z = _r(_d[21]);
    const v = [
        ["S\xe9rum antiedad", 48],
        ["Crema hidratante de d\xeda", 36],
        ["Protector solar SPF 50", 29],
        ["Contorno de ojos", 34],
        ["Aceite corporal", 27],
      ],
      S = [...new Set((0, y.sampleClients)(20).map((e) => e.name))];
    function k(e) {
      const o = (0, T.seeded)("ficha" + e.toLowerCase().trim());
      return {
        weeks: 2 + Math.floor(9 * o()),
        bono: o() < 0.55 ? 1 + Math.floor(5 * o()) : 0,
        prod: o() < 0.75 ? v[Math.floor(o() * v.length)] : null,
        prodWeeks: 5 + Math.floor(5 * o()),
        visits: 3 + Math.floor(20 * o()),
      };
    }
    function R() {
      const { center: e, costs: o, updateCenter: r } = (0, h.useCenter)(),
        t = e?.bonos;
      return {
        list:
          t ??
          S.map((e, r) => {
            const t = k(e).bono,
              i = o.filter((e) => !e.archived)[r % Math.max(1, o.length)];
            return t && i
              ? {
                  id: "b" + r,
                  client: e,
                  service: i.label,
                  total: 5,
                  used: 5 - t,
                  price: Math.round(5 * (i.price ?? 40) * 0.9),
                  sold_on: "2026-10-01",
                }
              : null;
          }).filter(Boolean),
        setList: (e) => r({ bonos: e }),
      };
    }
    const P = [
        ["tarjeta", "Tarjeta"],
        ["efectivo", "Efectivo"],
        ["bizum", "Bizum"],
        ["bono", "Sesi\xf3n de bono"],
      ],
      B = () => {
        const e = new Date();
        return `${String(e.getHours()).padStart(2, "0")}:${String(e.getMinutes()).padStart(2, "0")}`;
      },
      _ = {
        fontFamily: C.F.medium,
        fontSize: 16,
        color: C.C.text,
        backgroundColor: C.C.surface2,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 12,
      },
      D = { agenda: "Agenda", cabina: "Cabina", venta: "Venta", equipo: "Equipo", aparatologia: "Aparatolog\xeda" };
    const TCAT9 = [
        { id: "seguimiento", titulo: "Llamadas de seguimiento", texto: "Llamar a cada clienta 5\u20137 d\xedas despu\xe9s de su tratamiento para ver c\xf3mo va su piel." },
        { id: "fotos", titulo: "Fotos antes y despu\xe9s", texto: "En los tratamientos marcados, foto antes y despu\xe9s con permiso de la clienta." },
        { id: "estanterias", titulo: "Estanter\xedas", texto: "Reponer, limpiar y actualizar las estanter\xedas seg\xfan la temporada." },
        { id: "formacion", titulo: "Formaci\xf3n de la semana", texto: "Reuni\xf3n de formaci\xf3n semanal de 30 minutos." },
        { id: "redes", titulo: "Contenido para redes", texto: "Lo que la due\xf1a necesita grabar o fotografiar esta semana." },
      ],
      EST9 = {
        invierno: "manchas, envejecimiento y nutrici\xf3n facial y corporal",
        primavera: "sensibilidad, impurezas, preparaci\xf3n al sol y corporales adelgazantes",
        verano: "solares, hidratantes faciales y corporales y embellecedores",
        otono: "hidratantes faciales y corporales, manchas, envejecimiento y reafirmantes corporales",
      },
      estDe9 = (d9 = new Date()) => ["invierno", "invierno", "primavera", "primavera", "primavera", "verano", "verano", "verano", "otono", "otono", "otono", "invierno"][d9.getMonth()];
    ((_e.TAREAS_CAT = TCAT9), (_e.ESTANT_BASE = EST9), (_e.estacionDe = estDe9));
    function TAR9({ me: e }) {
      const { center: y, costs: w, updateCenter: UC9 } = (0, h.useCenter)(),
        dd = (k9) => {
          const t9 = new Date();
          return (t9.setDate(t9.getDate() - k9), (0, x.iso)(t9));
        },
        { rows: E9 } = (0, u.useAppointments)(dd(7), dd(5), !0),
        { rows: H9 } = (0, u.useAppointments)(dd(0), dd(0), !0),
        HC = y?.seguimientos ?? [],
        nm = (q, k9) => q.client ?? S[(7 * k9 + q.start.charCodeAt(1)) % S.length],
        SG = E9.filter((q) => q.employee_id === e.id && "servicio" === q.kind && "cancelada" !== q.status).filter((q) => q.date === dd(5) || !(y?.seguimientos ?? []).some((h9) => h9.id === `${q.date}|${q.start}|${q.employee_id}`)).sort((a9, b9) => (b9.date === dd(5)) - (a9.date === dd(5)) || (a9.date + a9.start).localeCompare(b9.date + b9.start)),
        idOf = (q) => `${q.date}|${q.start}|${q.employee_id}`,
        LZ = new Set((w ?? []).filter((q) => (q.foto_ad ?? q.launch) && !q.archived).map((q) => q.label)),
        OFF = y?.tareas_off ?? [],
        TH = y?.tareas_hechas ?? [],
        es9 = estDe9(),
        estTx = (y?.estanterias ?? {})[es9] || EST9[es9],
        estHecha = TH.some((h9) => "estanterias" === h9.tipo && h9.emp === e.id && (new Date() - new Date(h9.fecha)) / 864e5 < 7),
        FT = H9.filter((q) => q.employee_id === e.id && "servicio" === q.kind && "cancelada" !== q.status && LZ.has(q.label)),
        card = (ti, su, ch) =>
          (0, z.jsxs)(n.default, {
            style: { marginTop: 14, borderRadius: 22, padding: 16, backgroundColor: "#fff", ...C.shadow },
            children: [
              (0, z.jsx)(b.T, { w: "bold", size: 17, children: ti }),
              (0, z.jsx)(b.T, { size: 13, color: C.C.muted, style: { marginTop: 3, lineHeight: 18 }, children: su }),
              ...ch,
            ],
          }),
        fd = (d9) => new Date(d9).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
      return (0, z.jsxs)(n.default, {
        children: [
          OFF.includes("seguimiento") ? null : card(
            "Llamadas de seguimiento",
            "Llama a cada clienta 5\u20137 d\xedas despu\xe9s de su tratamiento para ver c\xf3mo va su piel. No es una llamada de venta.",
            SG.length
              ? SG.map((q, k9) => {
                  const dn = HC.some((h9) => h9.id === idOf(q));
                  return (0, z.jsxs)(
                    n.default,
                    {
                      style: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12, opacity: dn ? 0.5 : 1 },
                      children: [
                        (0, z.jsxs)(n.default, {
                          style: { flex: 1 },
                          children: [
                            (0, z.jsx)(b.T, { w: "semibold", size: 14, children: nm(q, k9) }),
                            (0, z.jsx)(b.T, { size: 12, color: q.date === dd(5) ? C.C.muted : C.C.low, children: `${q.label} \xb7 ${fd(q.date)}${q.date === dd(5) ? "" : " \xb7 atrasada"}` }),
                          ],
                        }),
                        dn
                          ? (0, z.jsx)(b.T, { w: "semibold", size: 13, color: C.C.up, children: "Hecha \u2713" })
                          : (0, z.jsx)(i.default, {
                              onPress: async () => {
                                (0, b.tap)();
                                await UC9({ seguimientos: [...HC, { id: idOf(q), fecha: (0, x.iso)(new Date()), emp: e.id }] });
                              },
                              style: { backgroundColor: C.C.brand, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
                              children: (0, z.jsx)(b.T, { w: "bold", size: 13, color: "#fff", children: "Llamada hecha" }),
                            }),
                      ],
                    },
                    idOf(q),
                  );
                })
              : [(0, z.jsx)(b.T, { size: 14, color: C.C.muted, style: { marginTop: 10 }, children: "Hoy no tienes llamadas pendientes." }, "v")],
          ),
          OFF.includes("fotos") ? null : card(
            "Fotos antes y despu\xe9s",
            "En los tratamientos marcados, haz foto antes y despu\xe9s a cada clienta, con su permiso. Es parte del tratamiento.",
            FT.length
              ? FT.map((q, k9) => (0, z.jsx)(b.T, { size: 14, style: { marginTop: 10 }, children: `${q.start} \xb7 ${nm(q, k9)} \xb7 ${q.label}` }, idOf(q)))
              : [(0, z.jsx)(b.T, { size: 14, color: C.C.muted, style: { marginTop: 10 }, children: "Hoy no tienes citas con foto." }, "v")],
          ),
          OFF.includes("estanterias") ? null : card("Estanter\xedas", "Una vez a la semana: reponer, limpiar y actualizar seg\xfan la temporada.", [
            (0, z.jsx)(b.T, { size: 14, style: { marginTop: 10, lineHeight: 20 }, children: `Esta temporada (${"otono" === es9 ? "oto\xf1o" : es9}), lo m\xe1s visible: ${estTx}.` }, "t"),
            estHecha
              ? (0, z.jsx)(b.T, { w: "semibold", size: 13, color: C.C.up, style: { marginTop: 10 }, children: "Hecho esta semana \u2713" }, "h")
              : (0, z.jsx)(
                  i.default,
                  {
                    onPress: async () => ((0, b.tap)(), await UC9({ tareas_hechas: [...TH, { id: `est|${(0, x.iso)(new Date())}|${e.id}`, tipo: "estanterias", emp: e.id, fecha: (0, x.iso)(new Date()) }] })),
                    style: { marginTop: 10, alignSelf: "flex-start", backgroundColor: C.C.brand, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
                    children: (0, z.jsx)(b.T, { w: "bold", size: 13, color: "#fff", children: "Hecho" }),
                  },
                  "b",
                ),
          ]),
          OFF.includes("formacion") ? null : card("Formaci\xf3n de la semana", "Reuni\xf3n de formaci\xf3n de 30 minutos cada semana.", [
            (0, z.jsx)(b.T, { size: 13, color: C.C.muted, style: { marginTop: 10 }, children: "Pendiente de montar." }, "p"),
          ]),
          OFF.includes("redes") ? null : card("Contenido para redes", "Lo que la due\xf1a necesita grabar o fotografiar esta semana para las redes del centro.", [
            (0, z.jsx)(b.T, { size: 13, color: C.C.muted, style: { marginTop: 10 }, children: "Pendiente de dar forma." }, "p"),
          ]),
        ],
      });
    }
    function L({ empId: e, edit: d, setEdit: a }) {
      const c = d,
        { center: u, updateCenter: p } = (0, h.useCenter)(),
        T = (0, x.iso)(new Date()),
        { add: y, update: v, remove: D } = (0, f.useCharges)(T),
        [L, M] = (0, o.useState)(null),
        [q, H] = (0, o.useState)(""),
        [N, I] = (0, o.useState)(!1),
        [A, E] = (0, o.useState)(5),
        [F, V] = (0, o.useState)(null);
      r.default.useEffect(() => {
        (M(null), H(""), I(!1), E(5), V(null));
      }, [c?.time, c?.service]);
      const { costs: $ } = (0, h.useCenter)(),
        { list: O, setList: W } = R(),
        U = $.find((e) => e.label === c?.service)?.price ?? Number(c?.amount) ?? 0,
        G = F ?? Math.round(U * A * 0.9),
        J = c ? (0, w.activeBono)(O, c.client, c.service) : null,
        K = J && J.service.toLowerCase() === (c?.service ?? "").toLowerCase() ? J : null,
        Q = (u?.products ?? []).filter((e) => "venta" === e.kind),
        X = c?.items ?? [],
        Y = (e) => a((o) => ({ ...o, items: e, product: Math.round(100 * e.reduce((e, o) => e + o.qty * o.price, 0)) / 100 })),
        Z = (e) => {
          const o = X.find((o) => o.product_id === e.id);
          Y(
            o
              ? X.map((o) => (o.product_id === e.id ? { ...o, qty: o.qty + 1 } : o))
              : [...X, { product_id: e.id, qty: 1, price: e.price ?? 0 }],
          );
        },
        ee = (e, o) => Y(o <= 0 ? X.filter((o) => o.product_id !== e) : X.map((r) => (r.product_id === e ? { ...r, qty: o } : r)));
      return (0, z.jsxs)(t.default, {
        visible: !!c,
        transparent: !0,
        animationType: "slide",
        onRequestClose: () => a(null),
        children: [
          (0, z.jsx)(i.default, { style: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" }, onPress: () => a(null) }),
          c
            ? (0, z.jsx)(n.default, {
                style: { backgroundColor: C.C.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: "88%" },
                children: (0, z.jsxs)(l.default, {
                  contentContainerStyle: { padding: 20, paddingBottom: 36 },
                  keyboardShouldPersistTaps: "handled",
                  children: [
                    (0, z.jsx)(b.T, { w: "bold", size: 20, children: c.id ? "Cambiar cobro" : "Nuevo cobro" }),
                    (0, z.jsxs)(n.default, {
                      style: { marginTop: 12, backgroundColor: C.C.surface2, borderRadius: 16, padding: 14 },
                      children: [
                        (0, z.jsx)(b.T, { w: "bold", size: 16, children: c.service }),
                        (0, z.jsxs)(b.T, { size: 13, color: C.C.muted, children: [c.time, " \xb7 ", c.client] }),
                      ],
                    }),
                    (0, z.jsx)(b.T, {
                      w: "semibold",
                      size: 13,
                      color: C.C.muted,
                      style: { marginTop: 14, marginBottom: 6 },
                      children: "Importe (\u20ac)",
                    }),
                    (0, z.jsx)(s.default, {
                      value: null != c.amount ? String(c.amount) : "",
                      onChangeText: (e) => a((o) => ({ ...o, amount: Number(e.replace(",", ".")) || 0 })),
                      keyboardType: "decimal-pad",
                      placeholder: "0",
                      style: _,
                    }),
                    (0, z.jsx)(b.T, {
                      w: "semibold",
                      size: 13,
                      color: C.C.muted,
                      style: { marginTop: 14, marginBottom: 6 },
                      children: "\xbfHa vendido alg\xfan producto?",
                    }),
                    (0, z.jsx)(n.default, {
                      style: { flexDirection: "row", gap: 8 },
                      children: [
                        [!0, "S\xed"],
                        [!1, "No"],
                      ].map(([e, o]) => {
                        const r = (L ?? Number(c.product) > 0) === e;
                        return (0, z.jsx)(
                          i.default,
                          {
                            onPress: () => {
                              ((0, b.tap)(), M(e), e || a((e) => ({ ...e, product: 0 })));
                            },
                            style: {
                              paddingHorizontal: 22,
                              paddingVertical: 9,
                              borderRadius: 999,
                              backgroundColor: r ? C.C.text : C.C.surface2,
                            },
                            children: (0, z.jsx)(b.T, { w: "semibold", size: 14, color: r ? "#fff" : C.C.text, children: o }),
                          },
                          o,
                        );
                      }),
                    }),
                    (L ?? Number(c.product) > 0)
                      ? (0, z.jsx)(n.default, {
                          style: { marginTop: 10 },
                          children: Q.length
                            ? (0, z.jsxs)(z.Fragment, {
                                children: [
                                  (0, z.jsx)(s.default, {
                                    value: q,
                                    onChangeText: H,
                                    placeholder: "Busca el producto por nombre o referencia",
                                    style: _,
                                  }),
                                  (0, z.jsx)(n.default, {
                                    style: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
                                    children: (0, m.searchProducts)(Q, q)
                                      .slice(0, 5)
                                      .map((e) =>
                                        (0, z.jsx)(
                                          i.default,
                                          {
                                            onPress: () => {
                                              ((0, b.tap)(), H(""), Z(e));
                                            },
                                            style: {
                                              paddingHorizontal: 12,
                                              paddingVertical: 7,
                                              borderRadius: 999,
                                              borderWidth: 1,
                                              borderColor: C.C.line,
                                              backgroundColor: "#fff",
                                            },
                                            children: (0, z.jsxs)(b.T, {
                                              w: "semibold",
                                              size: 13,
                                              children: [e.name, null != e.price ? ` \xb7 ${(0, j.eur2)(e.price)}` : ""],
                                            }),
                                          },
                                          e.id,
                                        ),
                                      ),
                                  }),
                                  X.map((e) => {
                                    const o = Q.find((o) => o.id === e.product_id);
                                    return (0, z.jsxs)(
                                      n.default,
                                      {
                                        style: {
                                          flexDirection: "row",
                                          alignItems: "center",
                                          gap: 8,
                                          marginTop: 8,
                                          backgroundColor: C.C.surface2,
                                          borderRadius: 12,
                                          padding: 10,
                                        },
                                        children: [
                                          (0, z.jsx)(b.T, {
                                            w: "semibold",
                                            size: 14,
                                            style: { flex: 1 },
                                            numberOfLines: 1,
                                            children: o?.name ?? "Producto",
                                          }),
                                          (0, z.jsx)(i.default, {
                                            onPress: () => ee(e.product_id, e.qty - 1),
                                            hitSlop: 8,
                                            children: (0, z.jsx)(b.T, { w: "bold", size: 18, color: C.C.muted, children: "\u2212" }),
                                          }),
                                          (0, z.jsx)(b.T, { w: "bold", size: 15, children: e.qty }),
                                          (0, z.jsx)(i.default, {
                                            onPress: () => ee(e.product_id, e.qty + 1),
                                            hitSlop: 8,
                                            children: (0, z.jsx)(b.T, { w: "bold", size: 18, color: C.C.muted, children: "+" }),
                                          }),
                                          (0, z.jsx)(b.T, {
                                            w: "semibold",
                                            size: 14,
                                            style: { width: 70, textAlign: "right" },
                                            children: (0, j.eur2)(e.qty * e.price),
                                          }),
                                        ],
                                      },
                                      e.product_id,
                                    );
                                  }),
                                  X.length
                                    ? (0, z.jsxs)(b.T, {
                                        w: "semibold",
                                        size: 14,
                                        style: { marginTop: 8, textAlign: "right" },
                                        children: ["Total producto: ", (0, j.eur2)(Number(c.product) || 0)],
                                      })
                                    : (0, z.jsx)(b.T, {
                                        size: 12,
                                        color: C.C.muted,
                                        style: { marginTop: 6 },
                                        children: "Elige los productos de tu cat\xe1logo.",
                                      }),
                                ],
                              })
                            : (0, z.jsx)(b.T, {
                                size: 13,
                                color: C.C.low,
                                children: "Primero hay que a\xf1adir los productos de venta en Mi centro \u203a Tus productos.",
                              }),
                        })
                      : null,
                    c.id
                      ? null
                      : (0, z.jsxs)(z.Fragment, {
                          children: [
                            (0, z.jsx)(b.T, {
                              w: "semibold",
                              size: 13,
                              color: C.C.muted,
                              style: { marginTop: 14, marginBottom: 6 },
                              children: "\xbfHa comprado un bono?",
                            }),
                            (0, z.jsx)(n.default, {
                              style: { flexDirection: "row", gap: 8 },
                              children: [
                                [!0, "S\xed"],
                                [!1, "No"],
                              ].map(([e, o]) =>
                                (0, z.jsx)(
                                  i.default,
                                  {
                                    onPress: () => {
                                      ((0, b.tap)(), I(e), e && "bono" === c?.method && a((e) => ({ ...e, method: "tarjeta" })));
                                    },
                                    style: {
                                      paddingHorizontal: 22,
                                      paddingVertical: 9,
                                      borderRadius: 999,
                                      backgroundColor: N === e ? C.C.text : C.C.surface2,
                                    },
                                    children: (0, z.jsx)(b.T, { w: "semibold", size: 14, color: N === e ? "#fff" : C.C.text, children: o }),
                                  },
                                  o,
                                ),
                              ),
                            }),
                            N
                              ? (0, z.jsxs)(n.default, {
                                  style: { marginTop: 10, backgroundColor: C.C.surface2, borderRadius: 14, padding: 12 },
                                  children: [
                                    (0, z.jsxs)(b.T, { size: 13, color: C.C.muted, children: ["Bono de ", c.service] }),
                                    (0, z.jsx)(n.default, {
                                      style: { flexDirection: "row", gap: 8, marginTop: 8 },
                                      children: [3, 5, 10].map((e) =>
                                        (0, z.jsx)(
                                          i.default,
                                          {
                                            onPress: () => {
                                              ((0, b.tap)(), E(e), V(null));
                                            },
                                            style: {
                                              paddingHorizontal: 14,
                                              paddingVertical: 7,
                                              borderRadius: 999,
                                              backgroundColor: A === e ? C.C.brand : "#fff",
                                            },
                                            children: (0, z.jsxs)(b.T, {
                                              w: "semibold",
                                              size: 13,
                                              color: A === e ? "#fff" : C.C.text,
                                              children: [e, " sesiones"],
                                            }),
                                          },
                                          e,
                                        ),
                                      ),
                                    }),
                                    (0, z.jsx)(b.T, {
                                      w: "semibold",
                                      size: 13,
                                      color: C.C.muted,
                                      style: { marginTop: 10, marginBottom: 6 },
                                      children: "Precio del bono (\u20ac)",
                                    }),
                                    (0, z.jsx)(s.default, {
                                      value: String(G),
                                      onChangeText: (e) => V("" === e ? 0 : Number(e.replace(",", "."))),
                                      keyboardType: "decimal-pad",
                                      style: [_, { backgroundColor: "#fff" }],
                                    }),
                                    (0, z.jsxs)(b.T, {
                                      size: 12,
                                      color: C.C.muted,
                                      style: { marginTop: 6 },
                                      children: ["Hoy gasta la primera sesi\xf3n: le quedar\xe1n ", A - 1, "."],
                                    }),
                                  ],
                                })
                              : null,
                          ],
                        }),
                    (0, z.jsx)(b.T, {
                      w: "semibold",
                      size: 13,
                      color: C.C.muted,
                      style: { marginTop: 14, marginBottom: 6 },
                      children: "C\xf3mo ha pagado",
                    }),
                    (0, z.jsx)(n.default, {
                      style: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
                      children: P.map(([e, o]) => {
                        const r = (c.method ?? "tarjeta") === e;
                        return (0, z.jsx)(
                          i.default,
                          {
                            onPress: () => {
                              ((0, b.tap)(), a((o) => ({ ...o, method: e })));
                            },
                            style: {
                              paddingHorizontal: 14,
                              paddingVertical: 9,
                              borderRadius: 999,
                              backgroundColor: r ? C.C.text : C.C.surface2,
                            },
                            children: (0, z.jsx)(b.T, { w: "semibold", size: 13, color: r ? "#fff" : C.C.text, children: o }),
                          },
                          e,
                        );
                      }),
                    }),
                    c.id || N || "bono" !== c.method
                      ? null
                      : K
                        ? (0, z.jsxs)(b.T, {
                            size: 13,
                            style: { marginTop: 8 },
                            children: [
                              "\ud83c\udf9f\ufe0f Bono de ",
                              K.service,
                              ": le quedan ",
                              (0, z.jsxs)(b.T, { w: "bold", size: 13, children: [(0, w.left)(K), " de ", K.total] }),
                              ". Se descuenta 1 al guardar.",
                            ],
                          })
                        : (0, z.jsxs)(b.T, {
                            size: 13,
                            color: C.C.low,
                            style: { marginTop: 8 },
                            children: [
                              J
                                ? `Su bono es de ${J.service}, no de este tratamiento.`
                                : "Esta clienta no tiene ning\xfan bono con sesiones.",
                              " Elige otra forma de pago o v\xe9ndele un bono.",
                            ],
                          }),
                    (() => {
                      const e = (c.client ?? "").trim().toLowerCase(),
                        o = S.find((o) => o.toLowerCase() === e),
                        r = e.length >= 2 && !o ? S.filter((o) => o.toLowerCase().includes(e)).slice(0, 4) : [];
                      if (r.length)
                        return (0, z.jsx)(n.default, {
                          style: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
                          children: r.map((e) =>
                            (0, z.jsx)(
                              i.default,
                              {
                                onPress: () => {
                                  ((0, b.tap)(), a((o) => ({ ...o, client: e })));
                                },
                                style: {
                                  paddingHorizontal: 12,
                                  paddingVertical: 7,
                                  borderRadius: 999,
                                  borderWidth: 1,
                                  borderColor: C.C.line,
                                },
                                children: (0, z.jsx)(b.T, { size: 13, children: e }),
                              },
                              e,
                            ),
                          ),
                        });
                      if (!o) return null;
                      const t = {
                          ...k(o),
                          bono: (() => {
                            const e = (0, w.activeBono)(O, o);
                            return e ? (0, w.left)(e) : 0;
                          })(),
                        },
                        l = t.prod
                          ? t.prod[0]
                              .toLowerCase()
                              .split(" ")
                              .filter((e) => e.length > 3)
                          : [],
                        s = t.prod
                          ? Q.find((e) => l.filter((o) => e.name.toLowerCase().includes(o)).length >= Math.min(2, l.length))
                          : null,
                        d = !!s && X.some((e) => e.product_id === s.id);
                      return (0, z.jsxs)(n.default, {
                        style: {
                          marginTop: 10,
                          backgroundColor: "#FFF6EA",
                          borderRadius: 16,
                          padding: 14,
                          borderWidth: 1,
                          borderColor: "#F5E2C6",
                        },
                        children: [
                          (0, z.jsxs)(b.T, {
                            w: "bold",
                            size: 14,
                            children: [(0, j.firstName)(o), " \xb7 ", t.visits, " visitas \xb7 \xfaltima hace ", t.weeks, " semanas"],
                          }),
                          t.bono
                            ? (0, z.jsxs)(b.T, {
                                size: 13,
                                style: { marginTop: 8 },
                                children: [
                                  "\ud83c\udf9f\ufe0f Le quedan ",
                                  (0, z.jsxs)(b.T, {
                                    w: "bold",
                                    size: 13,
                                    children: [t.bono, " ", 1 === t.bono ? "sesi\xf3n" : "sesiones"],
                                  }),
                                  " de su bono. ",
                                  (0, z.jsx)(b.T, {
                                    w: "semibold",
                                    size: 13,
                                    color: C.C.brand,
                                    children: "Ofr\xe9cele reservar la siguiente.",
                                  }),
                                ],
                              })
                            : null,
                          t.prod
                            ? (0, z.jsxs)(n.default, {
                                style: { marginTop: 8 },
                                children: [
                                  (0, z.jsxs)(b.T, {
                                    size: 13,
                                    children: [
                                      "\ud83e\uddf4 Compr\xf3 ",
                                      (0, z.jsx)(b.T, { w: "bold", size: 13, children: t.prod[0] }),
                                      " hace ",
                                      t.prodWeeks,
                                      " semanas: se le estar\xe1 acabando.",
                                    ],
                                  }),
                                  (0, z.jsx)(i.default, {
                                    onPress: () => {
                                      (0, b.tap)();
                                      const e = s;
                                      e ? (d ? ee(e.id, 0) : (M(!0), Z(e))) : (M(!0), H(t.prod[0].split(" ")[0]));
                                    },
                                    style: {
                                      alignSelf: "flex-start",
                                      marginTop: 8,
                                      backgroundColor: d ? C.C.upBg : C.C.text,
                                      borderRadius: 999,
                                      paddingHorizontal: 12,
                                      paddingVertical: 7,
                                    },
                                    children: (0, z.jsx)(b.T, {
                                      w: "bold",
                                      size: 12,
                                      color: d ? C.C.up : "#fff",
                                      children: d ? "A\xf1adido \u2713" : "Lo compra \xb7 a\xf1adir",
                                    }),
                                  }),
                                ],
                              })
                            : null,
                          t.bono || t.prod
                            ? null
                            : (0, z.jsx)(b.T, {
                                size: 13,
                                color: C.C.muted,
                                style: { marginTop: 6 },
                                children: "Nada pendiente. Preg\xfantale qu\xe9 crema usa en casa.",
                              }),
                        ],
                      });
                    })(),
                    (0, z.jsx)(i.default, {
                      onPress: async () => {
                        if (!d?.service) return;
                        let o = d;
                        !o.id && N
                          ? (await W([
                              ...O,
                              {
                                id: Math.random().toString(36).slice(2, 9),
                                client: o.client ?? "",
                                service: o.service ?? "",
                                total: A,
                                used: 1,
                                price: G,
                                sold_on: T,
                                employee_id: e,
                              },
                            ]),
                            (o = {
                              ...o,
                              amount: G,
                              bono_sale: !0,
                              unit: Math.round((G / A) * 100) / 100,
                              method: "bono" === o.method ? "tarjeta" : o.method,
                              note: [o.note, `Bono ${A} sesiones`].filter(Boolean).join(" \xb7 "),
                            }))
                          : !o.id && "bono" === o.method && K && (await W(O.map((e) => (e.id === K.id ? { ...e, used: e.used + 1 } : e))));
                        const r = {
                          employee_id: e,
                          date: T,
                          time: o.time ?? B(),
                          service: o.service,
                          amount: Number(o.amount) || 0,
                          product: Number(o.product) || 0,
                          method: o.method ?? "tarjeta",
                          client: o.client ?? "",
                          note: o.note ?? "",
                          ...(o.bono_sale ? { bono_sale: !0, unit: o.unit } : {}),
                          ...(o.items?.length ? { items: o.items } : {}),
                        };
                        if (o.id) await v(o.id, e, r);
                        else {
                          await y(r);
                          const e = o.items ?? [];
                          e.length &&
                            (await p({
                              products: (u?.products ?? []).map((o) => {
                                const r = e.find((e) => e.product_id === o.id);
                                return r && null != o.stock ? { ...o, stock: o.stock - r.qty } : o;
                              }),
                            }));
                        }
                        a(null);
                      },
                      disabled: !c.service,
                      style: {
                        marginTop: 20,
                        backgroundColor: c.service ? C.C.brand : C.C.line,
                        borderRadius: 999,
                        paddingVertical: 14,
                        alignItems: "center",
                      },
                      children: (0, z.jsx)(b.T, {
                        w: "bold",
                        size: 16,
                        color: "#fff",
                        children: c.id ? "Guardar cambios" : "Guardar cobro",
                      }),
                    }),
                    c.id
                      ? (0, z.jsx)(i.default, {
                          onPress: async () => {
                            (await D(c.id, e), a(null));
                          },
                          style: { alignItems: "center", paddingTop: 14 },
                          children: (0, z.jsx)(b.T, { w: "semibold", size: 14, color: C.C.low, children: "Borrar este cobro" }),
                        })
                      : null,
                  ],
                }),
              })
            : null,
        ],
      });
    }
    const M = (e, o, r) => ({
      method: "tarjeta",
      service: e.label,
      amount: r.find((o) => o.label === e.label)?.price ?? Math.round(100 * (e.price ?? 0)) / 100,
      time: e.start,
      client: e.client ?? S[(7 * o + e.start.charCodeAt(1)) % S.length],
      product: 0,
    });
  },
  909,
  [11, 470, 194, 118, 289, 26, 298, 290, 910, 887, 911, 876, 866, 888, 296, 870, 896, 287, 913, 908, 915, 6],
);
