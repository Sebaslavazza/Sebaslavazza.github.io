__d(
  function (_g, _r, _i, _a, _m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return L;
        },
      }));
    var r = _r(_d[0]),
      t = _r(_d[1]),
      o = _r(_d[2]),
      a = e(_r(_d[3])),
      n = e(_r(_d[4])),
      i = e(_r(_d[5])),
      s = e(_r(_d[6])),
      l = e(_r(_d[7])),
      d = e(_r(_d[8])),
      c = _r(_d[9]),
      u = _r(_d[10]),
      p = _r(_d[11]),
      h = e(p),
      m = _r(_d[12]),
      g = _r(_d[13]),
      f = _r(_d[14]),
      b = _r(_d[15]),
      x = _r(_d[16]),
      C = _r(_d[17]),
      j = _r(_d[18]),
      y = _r(_d[19]),
      v = _r(_d[20]),
      w = _r(_d[21]),
      T = _r(_d[22]),
      z = _r(_d[23]),
      k = _r(_d[24]),
      M = _r(_d[25]),
      S = _r(_d[26]),
      H = _r(_d[27]),
      R = _r(_d[28]),
      P = _r(_d[29]),
      D = _r(_d[30]),
      I = _r(_d[31]),
      $ = _r(_d[32]),
      TI = _r(_d[33]),
      SL9 = _r(_d[34]);
    const _ = {
        koibox: "https://app.koibox.cloud",
        booksy: "https://booksy.com/biz",
        treatwell: "https://connect.treatwell.es",
        fresha: "https://partners.fresha.com",
        flowww: "https://app.flowww.net",
        agendapro: "https://app.agendapro.com",
      },
      B = [
        [/l[a\xe1]ser|diodo/i, "L\xe1ser de diodo"],
        [/radiofrec|indiba/i, "Radiofrecuencia"],
        [/presoter/i, "Presoterapia"],
        [/cavitac/i, "Cavitaci\xf3n"],
        [/hifu/i, "HIFU"],
      ],
      F = (e) => (e.equipment ? (B.find(([r]) => r.test(e.equipment))?.[1] ?? e.equipment) : null);
    function L() {
      const e = (0, c.useRouter)(),
        { center: B, employees: L, formerEmployees: W, costs: U, fixed: N, connections: G, equipment: Y, updateCenter: UCh } = (0, m.useCenter)(),
        J = (0, o.useMemo)(() => (0, r.withEquipment)(N, Y), [N, Y]),
        Q = (0, z.setupSteps)({ center: B, employees: L, costs: U, fixed: N, connections: G }),
        K = (0, z.setupProgress)(Q),
        X = (0, z.moneyEstimated)(Q),
        { laborPerMin: Z, capacity: ee } = (0, g.useServices)(),
        [re, te] = (0, o.useState)("mes"),
        [oe, ae] = (0, o.useState)(new Date()),
        [ne, ie] = (0, o.useState)([]),
        { me: se, perms: le } = (0, k.useMe)(L),
        de = se ? [se.id] : ne,
        ce = (0, b.range)(re, oe),
        ue = (0, b.title)(re, oe),
        pe = (0, v.params)(B),
        he = (0, f.useAppointments)(ce.from, ce.to).rows,
        GNR = (0, SL9.ganadoRentia)(B, he, ce.from, ce.to, 1, U),
        me = (0, f.useAppointments)(ce.prevFrom, ce.prevTo).rows,
        [ge, fe] = (0, o.useState)("prev"),
        be = v.yearBack,
        xe = (() => {
          const e = (0, b.iso)(new Date());
          return ce.from <= e && e < ce.to ? e : ce.to;
        })(),
        Ce = (0, f.useAppointments)(be(ce.from), be(xe)).rows,
        je = new Date(),
        ye = new Date(je.getFullYear(), je.getMonth(), je.getDate() + 1),
        ve = new Date(je.getFullYear(), je.getMonth() + 1, 0),
        we = new Date(je.getFullYear(), je.getMonth(), je.getDate() + 7),
        Te = (0, b.iso)(ve > we ? ve : we),
        ze = (0, f.useAppointments)((0, b.iso)(ye), Te, !0).rows,
        ke = (0, o.useMemo)(() => {
          const e = J.reduce((e, t) => e + (0, r.fixedMonthly)(t), 0),
            t = ee ? (0, x.cabinMinutes)(ee, L) : 0;
          return {
            laborPerMin: Z,
            fixedPerMin: t ? e / t : 0,
            resalePct: B?.resale_cost_pct ?? 50,
            svc: Object.fromEntries(
              U.map((e) => [e.service_key, { material: e.material_cost ?? 0, disposables: e.disposables_cost ?? 0 }]),
            ),
          };
        }, [J, ee, L, Z, B, U]),
        Me = L.filter((e) => !de.length || de.includes(e.id)),
        Se = (e) => e.filter((e) => Me.some((r) => r.id === e.employee_id)),
        He = (0, b.metrics)(Se(he), ke),
        Re = (0, b.metrics)(Se(me), ke),
        Pe = (0, b.periodFactor)(re, B?.days_open ?? 6),
        De = B?.target_revenue && !de.length ? B.target_revenue : 0,
        Ie = (De || Me.reduce((e, r) => e + (0, v.monthlyTarget)(r) * (1 - (0, v.absentShare)(r, ce.from, ce.to)), 0)) * Pe,
        $e = (new Date(ce.to).getTime() - new Date(ce.from).getTime()) / 864e5 + 1,
        Be = (0, b.iso)(je),
        Fe = ce.to < Be ? $e : ce.from > Be ? 0 : (new Date(Be).getTime() - new Date(ce.from).getTime()) / 864e5 + 1,
        Le = Math.max(1e-4, Fe / $e),
        qe = (De ? Ie : Math.max(Ie, (1.08 * Re.revenue) / Le)) || 1,
        Ae = de.length ? Me : [...L, ...W],
        Ve = (0, v.centerMoney)(Se(he), ke, Ae, de.length ? [] : J, B, ce.from, ce.to),
        Ee = (0, v.centerMoney)(Se(me), ke, Ae, de.length ? [] : J, B, ce.prevFrom, ce.prevTo),
        Oe = Ve.share,
        We = Ve.gastos,
        Ue = (Ee.gastos, Ve.profit),
        Ne = "dia" !== re,
        Ge =
          new Set(
            Se(he)
              .filter((e) => "servicio" === e.kind)
              .map((e) => e.date),
          ).size || 1,
        Ye =
          new Set(
            Se(me)
              .filter((e) => "servicio" === e.kind)
              .map((e) => e.date),
          ).size || 1,
        Je = Ne ? Ge : 1,
        Qe = Ne ? Ye : 1,
        Ke = (e, r) => e / r,
        Xe = ee?.hoursOpenPerDay ?? 10,
        Ze = (e) => {
          const r = new Map();
          for (const t of Se(e)) {
            const e = "servicio" === t.kind ? F(t) : null;
            if (!e) continue;
            const o = r.get(e) ?? { min: 0, rev: 0 };
            ((o.min += t.minutes), (o.rev += t.price ?? 0), r.set(e, o));
          }
          return r;
        },
        er = Ze(he),
        rr = Ze(me),
        tr = (e, r) => {
          const t = [...e.values()];
          return t.length ? (t.reduce((e, r) => e + r.min, 0) / 60 / (r * Xe * t.length)) * 100 : 0;
        },
        or = (e) => {
          const r = [...e.values()],
            t = r.reduce((e, r) => e + r.min, 0);
          return t ? r.reduce((e, r) => e + r.rev, 0) / (t / 60) : 0;
        },
        ar = He.cabin.minutes ? He.cabin.revenue / (He.cabin.minutes / 60) : 50,
        nr = (e) => {
          const r =
            Se(ze)
              .filter((r) => "hueco" === r.kind && r.date <= (0, b.iso)(e))
              .reduce((e, r) => e + r.minutes, 0) / 60;
          return { h: r, eur: r * ar };
        },
        ir = [
          ["Ma\xf1ana", nr(ye)],
          ["Pr\xf3ximos 7 d\xedas", nr(we)],
          ["Hasta fin de mes", nr(ve)],
        ],
        sr = Me.map((e) => ({
          e: e,
          h:
            ze.filter((r) => r.employee_id === e.id && "hueco" === r.kind && r.date <= (0, b.iso)(we)).reduce((e, r) => e + r.minutes, 0) /
            60,
        })),
        lr =
          (Math.max(1, ...sr.map((e) => e.h)),
          () => {
            const r = pe.agendaUrl ?? _[G[0]?.provider ?? ""];
            r ? n.default.openURL(r) : e.navigate({ pathname: "/agenda", params: { desde: "inicio" } });
          }),
        dr = (() => {
          const e = je.getHours();
          return e < 14 ? "Buenos d\xedas" : e < 21 ? "Buenas tardes" : "Buenas noches";
        })(),
        [cr, ur] = (0, o.useState)(!1),
        [pr, hr] = (0, o.useState)(!1),
        [mr, gr] = (0, o.useState)(null),
        [fr, br] = (0, o.useState)(!1),
        [xr, Cr] = (0, o.useState)(null),
        [jr, yr] = (0, o.useState)(!1),
        vr = (0, u.useSafeAreaInsets)(),
        wr = We > 0 && He.revenue < 1.05 * We,
        Tr = (He.revenue / qe) * 100,
        zr = (Math.round(He.revenue ? (Ue / He.revenue) * 100 : 0), "dia" !== re && "semana" !== re),
        kr =
          "ly" === ge && zr
            ? "mes" === re
              ? `${ue.text.split(" ")[0].toLowerCase()} ${+ce.from.slice(0, 4) - 1}`
              : "trimestre" === re
                ? "el mismo trimestre de " + (+ce.from.slice(0, 4) - 1)
                : String(+ce.from.slice(0, 4) - 1)
            : ue.vs,
        Mr = (0, b.change)(He.revenue, ("ly" === ge && zr ? (0, b.metrics)(Se(Ce), ke) : Re).revenue),
        Sr = "ly" === ge && zr && !Ce.length,
        Hr =
          (B?.target_profit && B.target_profit,
          Tr >= 100 * Le * 1.02 ? R.C.up : Tr >= 100 * Le * 0.92 ? R.C.up : R.C.mid,
          (0, v.perService)(Se(he), ke).sort((e, r) => r.n - e.n)),
        Rr = (ir[0][1], ir[1][1]),
        Pr = Se(ze)
          .filter((e) => "hueco" === e.kind && e.date <= (0, b.iso)(we))
          .slice(0, 6)
          .map((e, r) => {
            const t = new Date(e.date),
              o = Hr[r % Math.max(1, Hr.length)];
            return {
              who: (0, H.sampleClients)(8)[r].name,
              bono: `Bono ${o?.label ?? "tratamiento"}`,
              left: 2 + ((3 * r) % 5),
              slot: `${b.DAYS[t.getDay()]} ${t.getDate()} a las ${e.start} con ${(0, D.firstName)(L.find((r) => r.id === e.employee_id)?.name ?? "")}`,
            };
          }),
        Dr = (0, v.perService)(Se(he), ke)
          .filter((e) => e.n >= 3)
          .sort((e, r) => r.perHour - e.perHour),
        Ir = Me.map((e) => ({
          name: (0, D.firstName)(e.name),
          value: Ke(
            (0, b.metrics)(
              he.filter((r) => r.employee_id === e.id),
              ke,
            ).revenue,
            Je,
          ),
        })).sort((e, r) => r.value - e.value),
        $r =
          (Math.max(1, Math.round(He.cabin.clients / 24)),
          (e) => {
            const r = new Map();
            for (const t of Se(he)) "servicio" === t.kind && r.set(t.date, (r.get(t.date) ?? 0) + e(t));
            return [...r.entries()]
              .sort((e, r) => e[0].localeCompare(r[0]))
              .slice(-12)
              .map((e) => e[1]);
          }),
        Br = Me.map((e) => {
          const r = (0, b.metrics)(
              he.filter((r) => r.employee_id === e.id),
              ke,
            ),
            t = (0, v.monthlyTarget)(e) * Pe * (Ie ? qe / Ie : 1) * Le;
          return { name: (0, D.firstName)(e.name), pct: t ? (r.revenue / t) * 100 : 100 };
        }).sort((e, r) => e.pct - r.pct)[0],
        Fr = (0, w.tips)({
          productRate: He.product.of ? (He.product.buyers / He.product.of) * 100 : 0,
          productBasket: He.product.basket,
          cabinClients: He.cabin.clients,
          worstService: Dr.length ? { label: Dr[Dr.length - 1].label, perHour: Dr[Dr.length - 1].perHour } : void 0,
          bestService: Dr[0] ? { label: Dr[0].label, perHour: Dr[0].perHour } : void 0,
          machineUse: er.size ? tr(er, Ge) : void 0,
          lowPerson: Br,
          holes7: Rr,
          profitPct: He.revenue ? (Ue / He.revenue) * 100 : 0,
        }),
        Lr =
          ((0, w.forArea)(Fr, "cabina"),
          (0, D.num)(Ke(He.cabin.clients, Je)),
          (0, D.eur)(Ke(He.cabin.revenue, Je)),
          (0, b.change)(Ke(He.cabin.revenue, Je), Ke(Re.cabin.revenue, Qe)),
          R.C.brandTint,
          R.C.cabin,
          $r((e) => e.price ?? 0),
          null != He.cabin.perHour && (0, D.eur)(He.cabin.perHour),
          Dr[0] && (Dr[0].label.split(" ").slice(0, 2).join(" "), (0, D.eur)(Dr[0].perHour)),
          Dr.length && (Dr[Dr.length - 1].label.split(" ").slice(0, 2).join(" "), (0, D.eur)(Dr[Dr.length - 1].perHour)),
          (0, w.forArea)(Fr, "venta"),
          Math.round(He.product.of ? (He.product.buyers / He.product.of) * 100 : 0),
          (0, D.eur)(Ke(He.product.revenue, Je)),
          (0, b.change)(Ke(He.product.revenue, Je), Ke(Re.product.revenue, Qe)),
          R.C.saleBg,
          R.C.sale,
          $r((e) => e.product ?? 0),
          null != He.product.basket && (0, D.eur)(He.product.basket),
          (0, D.eur)(Ke(Ve.ventaProfit, Je)),
          He.product.buyers,
          He.product.of,
          (0, w.forArea)(Fr, "equipo"),
          Ir[0] && Ir[0].name,
          Me.length,
          Me.length,
          R.C.teamBg,
          R.C.team,
          Ir.map((e) => e.value),
          Ir.slice(0, 3).map((e) => [e.name, `${(0, D.eur)(e.value)}${Ne ? " al d\xeda" : ""}`]),
          er.size &&
            ((0, w.forArea)(Fr, "aparatologia"),
            (0, D.pct)(tr(er, Ge)),
            (0, D.eur)(
              Ke(
                [...er.values()].reduce((e, r) => e + r.rev, 0),
                Je,
              ),
            ),
            (0, b.change)(or(er), or(rr)),
            R.C.equipBg,
            R.C.equip,
            $r((e) => (e.equipment ? e.minutes : 0)),
            (0, D.eur)(or(er)),
            [...er.entries()]
              .sort((e, r) => r[1].min - e[1].min)
              .slice(0, 2)
              .map(([e, r]) => [e, `${(0, D.pct)((r.min / 60 / (Ge * Xe)) * 100)} de uso`])),
          {
            centro: B?.name ?? "",
            tipo: B?.business_type ?? "Centro de est\xe9tica",
            ciudad: B?.city,
            periodo: ue.text,
            avancePeriodoPct: 100 * Le,
            facturado: He.revenue,
            objetivo: qe > 1 ? qe : 0,
            gastos: We,
            beneficio: Ue,
            margenPct: He.revenue ? (Ue / He.revenue) * 100 : 0,
            cambioVsAnteriorPct: (0, b.change)(He.revenue, Re.revenue),
            clientas: He.cabin.clients,
            cabina: { facturado: He.cabin.revenue, porHora: He.cabin.perHour ?? null },
            venta: {
              facturado: He.product.revenue,
              compranDe10: He.product.of ? (He.product.buyers / He.product.of) * 10 : 0,
              cesta: He.product.basket ?? null,
              compradoras: He.product.buyers,
              de: He.product.of,
            },
            servicios: Hr.slice(0, 15).map((e) => ({
              key: e.key,
              nombre: e.label,
              veces: e.n,
              precio: Math.round(e.price),
              beneficioHora: Math.round(e.perHour),
              margenPct: Math.round(e.margin),
            })),
            equipo: Me.map((e) => {
              const r = (0, b.metrics)(
                  he.filter((r) => r.employee_id === e.id),
                  ke,
                ),
                t = (0, v.monthlyTarget)(e) * Pe * Le;
              return {
                nombre: (0, D.firstName)(e.name),
                facturado: Math.round(r.revenue),
                objetivoPct: t ? Math.round((r.revenue / t) * 100) : 0,
              };
            }),
            huecos7: { horas: Rr.h, sinFacturar: Math.round(Rr.eur) },
            aparatos: er.size
              ? { usoPct: tr(er, Ge), porHora: Math.round(or(er)), horasMes: 4.3 * (B?.days_open ?? 6) * Xe * er.size }
              : null,
            gastosFijos: J.map((e) => ({ nombre: String(e.label ?? e.name ?? ""), mes: Math.round((0, r.fixedMonthly)(e)) })).filter(
              (e) => e.mes > 0,
            ),
          }),
        qr0 = ((0, I.useAdvice)(B?.id, Lr, !se && "mes" === re), (0, I.areaAdvice)(Lr)),
        Vr = (0, I.teamAdvice)(Lr, qr0),
        Wk = (0, I.weeklyTeamTip)({ services: Hr, products: B?.products, equipment: Y, team: L.length, clients: He.cabin.clients }),
        [Wm, Wsend] = (0, I.useTeamMessage)(B?.id, Wk?.week),
        Wdone = !!(Wm && Wk && Wm.area === Wk.area),
        // Consejo de facturación y gastos (va el primero)
        Fk = (() => {
          if (de.length) return null;
          const out = [];
          // 1) Facturación por debajo del ritmo del objetivo
          if (!1 && qe > 1 && Le < 0.999) {
            const ritmo = qe * Le,
              falta = ritmo - He.revenue;
            if (falta > 0.08 * ritmo) {
              const quedan = Math.max(1, Math.round(((1 - Le) * $e * (B?.days_open ?? 6)) / 7)),
                porDia = Math.max(0, qe - He.revenue) / quedan,
                caidas = [
                  ["Cabina", Ve.cabin / Le, Ee.cabin],
                  ["Venta", Ve.product / Le, Ee.product],
                ]
                  .filter(([, , p]) => p > 0)
                  .map(([n, c, p]) => [n, ((c - p) / p) * 100])
                  .sort((a, r) => a[1] - r[1])[0],
                donde =
                  caidas && caidas[1] < -3
                    ? ` La mayor ca\xedda est\xe1 en ${caidas[0]} (${Math.round(caidas[1])} % frente a ${ue.vs}): empieza por su consejo.`
                    : "";
              out.push({
                area: "facturacion",
                ok: !1,
                valor: falta,
                titulo: `Vas ${(0, D.eur)(falta)} por debajo de tu objetivo`,
                pasos: `Para llegar a ${(0, D.eur)(qe)} necesitas ${(0, D.eur)(porDia)} al d\xeda los ${quedan} d\xedas que quedan.${donde}`,
                porque: [
                  `Llevas ${(0, D.eur)(He.revenue)} facturados`,
                  `A estas alturas deber\xedas llevar ${(0, D.eur)(ritmo)}`,
                ],
                impacto: `${(0, D.eur)(Math.max(0, qe - He.revenue))}`,
                sufijo: "por facturar",
                boton: "Ver d\xf3nde",
                accion: "informe",
              });
            }
          }
          // 2) Gastos que han subido mucho frente al periodo anterior
          if (Ee.share > 0 && Ve.share > 0 && Ee.revenue > 0) {
            const prev = new Map((Ee.fixedRows ?? []).map((e) => [e.name, e.real / Ee.share])),
              filas = (Ve.fixedRows ?? [])
                .map((e) => ({ name: e.name, cur: e.real / Ve.share, prev: prev.get(e.name) ?? 0 }))
                .filter((e) => e.prev > 0),
              tc = filas.reduce((e, r) => e + r.cur, 0),
              tp = filas.reduce((e, r) => e + r.prev, 0),
              top = [...filas].sort((e, r) => r.cur - r.prev - (e.cur - e.prev))[0];
            if (tp > 0 && tc > 1.1 * tp && tc - tp > 50 && top && top.cur > top.prev) {
              const pc = Math.round(((top.cur - top.prev) / top.prev) * 100);
              out.push({
                area: "facturacion",
                ok: !1,
                valor: tc - tp,
                titulo: `${top.name}: +${pc} % este mes`,
                porque: [
                  `${top.name}: de ${(0, D.eur)(top.prev)} a ${(0, D.eur)(top.cur)} al mes`,
                  `Gastos fijos: de ${(0, D.eur)(tp)} a ${(0, D.eur)(tc)} al mes`,
                ],
                pasos: `Revisa la factura y pide otra oferta si no tiene explicaci\xf3n.`,
                impacto: `+${(0, D.eur)(top.cur - top.prev)}`,
                sufijo: "de gasto al mes",
                boton: "Ver gastos",
                accion: "informe",
              });
            }
          }
          return out.sort((e, r) => r.valor - e.valor)[0] ?? {
            area: "facturacion",
            ok: !0,
            valor: 0,
            titulo: "Va bien",
            pasos: "Los gastos est\xe1n en l\xednea con el periodo anterior.",
            porque: [],
          };
        })(),
        // Equipo: el consejo que tu equipo aplica cada d\xeda (el de la semana)
        // ---------- Datos comunes para los consejos ----------
        eqKeys0 = new Set((Y ?? []).map((x) => x.service_key).filter(Boolean)),
        eqKeys = { has: (k) => eqKeys0.has(k) || /l[a\xe1]ser|diodo|radiofrec|indiba|presoter|cavitac|hifu/i.test(Hr.find((x) => x.key === k)?.label ?? "") },
        margenMedio = (() => {
          const t = Hr.reduce((a, x) => a + (x.price ?? 0) * (x.n ?? 0), 0);
          return t ? Hr.reduce((a, x) => a + (x.price ?? 0) * (x.n ?? 0) * ((x.margin ?? 0) / 100), 0) / t : 0.5;
        })(),
        dtoApto = (x) => {
          if (!x?.price) return 0;
          const coste = x.price * (1 - (x.margin ?? 0) / 100),
            d = 1 - coste / (x.price * (1 - margenMedio));
          return Math.min(0.25, Math.floor(d * 20) / 20);
        },
        hoyHuecos = Se(ze)
          .filter((x) => "hueco" === x.kind && x.date <= (0, b.iso)(we))
          .map((x) => {
            const t = new Date(x.date);
            return `${b.DAYS[t.getDay()]} ${t.getDate()}`;
          })
          .filter((x, k, a) => a.indexOf(x) === k)
          .slice(0, 4),
        franjas = (() => {
          const f = { m: [], d: [], t: [] };
          for (const x of Se(ze).filter((x) => "hueco" === x.kind && x.date <= (0, b.iso)(we))) {
            const h = parseInt(String(x.start).slice(0, 2), 10),
              t = new Date(x.date),
              txt = `${b.DAYS[t.getDay()]} ${t.getDate()} a las ${x.start}`;
            (h < 13 ? f.m : h < 16 ? f.d : f.t).push({ txt, date: x.date, start: x.start, emp: x.employee_id });
          }
          return f;
        })(),
        huecosPara = (k) =>
          [franjas.m, franjas.d, franjas.t]
            .filter((a) => a.length)
            .map((a) => a[(k * 7 + 3) % a.length]),
        horariosPara = (k) =>
          huecosPara(k)
            .map((h) => h.txt)
            .join(", ")
            .replace(/, ([^,]*)$/, " y $1"),
        ticketMedio = He.cabin.clients ? He.cabin.revenue / He.cabin.clients : 50,
        tel = B?.phone || (B?.demo ? "928 123 456" : ""),
        enl = B?.booking_url || (B?.demo ? "reservas.centrodemo.es" : ""),
        reservaTxt = enl ? `Reserva aqu\xed ${enl}${tel ? ` o ll\xe1manos al ${tel}` : ""}` : tel ? `Ll\xe1manos al ${tel}` : "Resp\xf3ndenos a este mensaje",
        r10 = (v) => `+${(0, D.eur)(Math.max(10, 10 * Math.round(v / 10)))}`,
        // ---------- Agenda: oferta «Para Ti» ----------
        ptOps = (() => {
          const out = [],
            okDto = (x) => dtoApto(x) >= 0.15 && x.price * dtoApto(x) >= 10,
            cabs = Hr.filter((x) => !eqKeys.has(x.key) && okDto(x))
              .sort((a, r) => (Math.abs((r.margin ?? 0) - (a.margin ?? 0)) < 5 ? (a.n ?? 0) - (r.n ?? 0) : (r.margin ?? 0) - (a.margin ?? 0)))
              .slice(0, 2),
            apa = Hr.filter((x) => eqKeys.has(x.key) && okDto(x)).sort((a, r) => (a.n ?? 0) - (r.n ?? 0))[0];
          for (const [x, tipo] of [
            ...cabs.map((c) => [c, "Tratamiento de cabina de alto margen"]),
            [apa, "Aparatolog\xeda parada"],
          ])
            if (x) {
              const d = dtoApto(x),
                pn = Math.round(x.price * (1 - d)),
                mg = Math.round((1 - (x.price * (1 - (x.margin ?? 0) / 100)) / pn) * 100);
              out.push({
                id: x.key,
                tipo,
                nombre: x.label,
                titulo: `${x.label}: ${(0, D.eur)(pn)} en vez de ${(0, D.eur)(x.price)}`,
                detalle: `${tipo} \xb7 −${Math.round(d * 100)} % \xb7 te sigue dejando un ${mg} % de margen (media del centro: ${Math.round(margenMedio * 100)} %)`,
                oferta: `${x.label} a ${(0, D.eur)(pn)} (antes ${(0, D.eur)(x.price)})`,
                precio: (0, D.eur)(pn),
              });
            }
          return out;
        })(),
        // ---------- Equipo: objetivo de venta de la semana ----------
        eqOps = (() => {
          const pr = (B?.products ?? []).filter((x) => "venta" === x.kind && (x.price ?? 0) > (x.cost ?? 0)),
            uds = Math.max(1, Math.round(0.1 * (He.cabin.clients || 40))),
            mk = (x, id, tipo, detalle) => ({
              id,
              tipo,
              nombre: x.name,
              titulo: x.name,
              detalle: `${tipo} \xb7 ${detalle}`,
              valor: uds * (x.price ?? 0),
            }),
            out = [],
            mg = [...pr].sort((a, r) => r.price - r.cost - (a.price - a.cost))[0],
            st = [...pr].filter((x) => x !== mg).sort((a, r) => (r.stock ?? 0) * (r.cost ?? 0) - (a.stock ?? 0) * (a.cost ?? 0))[0],
            ln = pr.find((x) => x.launch || x.novedad) ?? (B?.demo ? pr.find((x) => x !== mg && x !== st) : null);
          (mg && out.push(mk(mg, "p-margen", "Alto margen", `deja ${(0, D.eur)(mg.price - mg.cost)} por unidad`)),
            st && out.push(mk(st, "p-stock", "Mucho stock", `tienes ${st.stock} unidades paradas`)),
            ln && ln !== mg && ln !== st && out.push(mk(ln, "p-lanz", "Lanzamiento", "novedad de producto")));
          out.forEach((x) => (x.grupo = "Producto de venta"));
          const lk = new Set((U ?? []).filter((c9) => c9.launch).map((c9) => c9.service_key));
          let ls = Hr.filter((x) => x.launch || x.novedad || lk.has(x.key));
          if (!ls.length && B?.demo) {
            // demo: tratamientos poco conocidos como ejemplo de lanzamiento
            const poco = [...Hr].sort((a, r) => (a.n ?? 0) - (r.n ?? 0));
            ls = [...poco.filter((x) => !eqKeys.has(x.key)).slice(0, 2), ...poco.filter((x) => eqKeys.has(x.key)).slice(1, 2)];
          }
          const lanz = ls.map((x) => ({
            id: "s-" + x.key,
            grupo: eqKeys.has(x.key) ? "Aparatolog\xeda: lanzamiento o aparato parado" : "Lanzamiento de cabina",
            nombre: x.label,
            titulo: x.label,
            detalle: `${(0, D.eur)(x.price ?? 0)} \xb7 opcional: d\xe9jalo sin marcar si esta semana no hay lanzamiento`,
            lanz: !0,
          }));
          const apP = Hr.filter((x) => eqKeys.has(x.key) && !ls.includes(x)).sort((a, r) => (a.n ?? 0) - (r.n ?? 0))[0];
          apP &&
            lanz.push({
              id: "parado-" + apP.key,
              grupo: "Aparatolog\xeda: lanzamiento o aparato parado",
              nombre: apP.label,
              titulo: `${apP.label} \xb7 aparato parado`,
              detalle: `${apP.n ?? 0} sesiones al mes \xb7 opcional: el equipo lo recomienda para la pr\xf3xima cita`,
              lanz: !0,
              parado: !0,
            });
          const FVh = (B?.franjas_ventaja ?? [])[0];
          if (FVh && (FVh.ventanas ?? []).length) {
            const dn = ["domingo", "lunes", "martes", "mi\xe9rcoles", "jueves", "viernes", "s\xe1bado"],
              txt = `${FVh.dias.map((d9) => dn[d9]).join(", ").replace(/, ([^,]*)$/, " y $1")} de ${FVh.ventanas.map((w) => `${w.desde} a ${w.hasta} h`).join(" y de ")}: ${FVh.bono} \u20ac menos en tratamientos desde ${FVh.desde_precio ?? Math.ceil(FVh.bono / 0.15)} \u20ac`,
              gname = "Cabina: lanzamiento o franja con ventaja",
              fo = { id: "franja", grupo: gname, nombre: "la franja con ventaja", titulo: "Franja con ventaja", detalle: txt, lanz: !0, fr: txt };
            lanz.forEach((x) => "Lanzamiento de cabina" === x.grupo && (x.grupo = gname));
            const li = lanz.map((x) => x.grupo).lastIndexOf(gname);
            lanz.splice(li + 1, 0, fo);
          }
          return { venta: out, lanz };
        })(),
        [Wt, setWt] = (0, o.useState)(null),
        Wdone2 = !!Wm,
        Ek = eqOps.venta.length
          ? {
              area: "equipo",
              ok: !1,
              valor: 0,
              titulo: "La recomendaci\xf3n de la semana",
              pasos: `Elige el producto que tu equipo recomendar\xe1 esta semana${eqOps.lanz.length ? " y, si quieres, uno de cabina y uno de aparatolog\xeda" : ""}. Lo ver\xe1n en su inicio cada vez que entren y lo aplicar\xe1n seg\xfan la clienta que tengan delante.`,
              porque: [],
              impacto: r10(Math.max(...eqOps.venta.map((x) => x.valor))),
              calculo: "El c\xe1lculo es que 1 de cada 10 clientas del mes compre el producto elegido.",
              accion: "equipo",
            }
          : {
              area: "equipo",
              ok: !0,
              valor: 0,
              titulo: "Va bien",
              pasos: "A\xf1ade productos de venta para elegir el objetivo del equipo.",
              porque: [],
            },
        // ---------- Clientas: avisos personalizados ----------
        est = (() => {
          const m = je.getMonth();
          return m <= 1 || 11 === m
            ? { n: "invierno", dolor: "con el fr\xedo la piel se reseca, tira y pierde luz", trat: "un tratamiento de hidrataci\xf3n profunda" }
            : m <= 4
              ? { n: "primavera", dolor: "con el cambio de estaci\xf3n la piel se ve cansada y apagada", trat: "una limpieza con peeling suave" }
              : m <= 7
                ? { n: "verano", dolor: "el sol y el calor dejan manchas y deshidrataci\xf3n", trat: "un tratamiento calmante y antimanchas" }
                : { n: "oto\xf1o", dolor: "despu\xe9s del verano salen manchas y la piel est\xe1 m\xe1s fina", trat: "un tratamiento despigmentante" };
        })(),
        tratTemp = B?.season_treatments?.[est.n] || "[escribe aqu\xed el tratamiento de esta temporada]",
        clAvisos = (() => {
          const nombres = (0, H.sampleClients)(12, 3),
            prods = (B?.products ?? []).filter((x) => "venta" === x.kind && (x.treatment_cream || /crema|s[e\xe9]rum/i.test(x.name ?? ""))),
            lim = new Date(je.getFullYear(), je.getMonth(), je.getDate() + 15),
            fecha = `${lim.getDate()} de ${["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][lim.getMonth()]}`,
            baja = "\n\nResponde BAJA si no quieres recibir m\xe1s mensajes.",
            camps = [
              ...(U ?? []).filter((c9) => c9.campaign && c9.campaign.valor).map((c9) => ({ nombre: c9.label, ...c9.campaign })),
              ...(B?.products ?? []).filter((c9) => c9.campaign && c9.campaign.valor).map((c9) => ({ nombre: c9.name, ...c9.campaign })),
            ],
            dia = je.getDay(),
            lzS = Hr.find((x) => x.launch || x.novedad || (U ?? []).some((c9) => c9.launch && c9.service_key === x.key)),
            lzP = (B?.products ?? []).find((x) => "venta" === x.kind && (x.launch || x.novedad)),
            lzD = lzS ? { nombre: lzS.label, tipo: "trat", precio: lzS.price } : lzP ? { nombre: lzP.name, tipo: "prod" } : B?.demo && Hr[0] ? { nombre: Hr[0].label, tipo: "trat", precio: Hr[0].price } : null,
            nVip = Math.max(1, Math.round(nombres.length * 0.1)),
            // un motivo por d\xeda; los bonos que van justos salen cualquier d\xeda y van primero
            motivos = [
              ...(dia >= 2 && dia <= 6 ? ["bonojusto"] : []),
              ...(1 === dia ? ["bono", "bono", "bono", "bono"] : 2 === dia ? ["inactiva", "inactiva", "inactiva", "inactiva", "inactiva"] : 3 === dia ? ["producto", "producto", "producto", "producto"] : 4 === dia && lzD ? Array(nVip).fill("vip") : 5 === dia ? camps.slice(0, 3).map(() => "campana") : []),
            ],
            out = [];
          motivos.forEach((mo, k) => {
            const c = nombres[k];
            if (!c) return;
            if ("bono" === mo || "bonojusto" === mo) {
              const sv = Hr[k % Math.max(1, Hr.length)]?.label ?? "tratamiento",
                pend = 2 + (k % 3);
              out.push({
                name: c.name,
                motivo: "bono",
                note: "bonojusto" === mo ? `Bono ${sv} \xb7 ${pend} sesiones pendientes \xb7 va justo de fecha` : `Bono ${sv} \xb7 ${pend} sesiones pendientes \xb7 caduca en ${7 * (pend + 2)} d\xedas`,
                vars: { bono: sv, hueco: hoyHuecos[k % Math.max(1, hoyHuecos.length)] ?? "esta semana" },
              });
            } else if ("vip" === mo) {
              const prop =
                "prod" === lzD.tipo
                  ? "p\xe1sate esta semana a recoger tu muestra, no necesitas cita"
                  : `pru\xe9balo antes que nadie a mitad de precio: ${(0, D.eur)(Math.round(lzD.precio / 2))} en vez de ${(0, D.eur)(lzD.precio)}. ${reservaTxt}`;
              out.push({ name: c.name, motivo: "vip", note: `VIP \xb7 preestreno de ${lzD.nombre}`, vars: { lanzamiento: lzD.nombre, propuesta: prop } });
            } else if ("campana" === mo) {
              const cp = camps[k % Math.max(1, camps.length)];
              out.push({
                name: c.name,
                motivo: "campana",
                note: `Campa\xf1a \xb7 ${cp.nombre}`,
                vars: { campana: cp.nombre, beneficio: "descuento" === cp.tipo ? `un ${cp.valor} de descuento` : cp.valor },
              });
            } else if ("inactiva" === mo)
              out.push({ name: c.name, motivo: "inactiva", note: `${3 + k} meses sin venir`, vars: {} });
            else {
              const pd = prods[k % Math.max(1, prods.length)]?.name ?? "producto";
              out.push({
                name: c.name,
                motivo: "producto",
                note: `Crema de tratamiento (${pd}) \xb7 hace 60 d\xedas`,
                vars: { fecha },
              });
            }
          });
          return out.slice(0, 8);
        })(),
        Ck = (() => {
          const n = clAvisos.length,
            cnt = (m) => clAvisos.filter((x) => x.motivo === m).length,
            v = (cnt("inactiva") * 0.3 * ticketMedio + cnt("producto") * 0.5 * (He.product.basket ?? 35) + (cnt("bono") + cnt("vip")) * 0.3 * 5 * ticketMedio + cnt("campana") * 0.3 * ticketMedio) * 4.3;
          return n
            ? {
                area: "clientas",
                ok: !1,
                valor: v,
                titulo: 1 === n ? "1 clienta a la que avisar hoy" : `${n} clientas a las que avisar hoy`,
                pasos: `Hoy toca ${["", "bonos que caducan", "visita por cambio de estaci\xf3n", "crema de tratamiento que se acaba", "lanzamientos", "campa\xf1as", "bonos que van justos de fecha"][je.getDay()]}. Env\xeda a cada clienta su aviso: Rentia ha escrito el mensaje de cada motivo.`,
                porque: [
                  cnt("bono") ? `${cnt("bono")} con un bono a punto de caducar` : null,
                  cnt("inactiva") ? `${cnt("inactiva")} llevan m\xe1s de 3 meses sin venir` : null,
                  cnt("producto") ? `${cnt("producto")} con la crema de tratamiento a punto de acabarse` : null,
                  cnt("campana") ? `${cnt("campana")} para la campa\xf1a del mes` : null,
                  cnt("vip") ? `${cnt("vip")} VIP para el preestreno del lanzamiento` : null,
                ].filter(Boolean),
                impacto: r10(v),
                calculo: "El c\xe1lculo: vuelven 3 de cada 10 que llevan meses sin venir, recompran 5 de cada 10 a las que se les acaba la crema, renuevan o compran bono 3 de cada 10 de los bonos que caducan y de los preestrenos VIP, y vienen 3 de cada 10 de las campa\xf1as.",
                nota: "Cada clienta recibe como mucho un mensaje a la semana.",
                accion: "clientas",
              }
            : { area: "clientas", ok: !0, valor: 0, titulo: "Va bien", pasos: "Hoy no hay clientas a las que avisar.", porque: [] };
        })(),
        Ak = (() => {
          const a = qr0.find((x) => "agenda" === x.area);
          return a && !a.ok && ptOps.length
            ? {
                ...a,
                porque: [],
                calculo: "El c\xe1lculo es llenando 1 de cada 3 huecos cada semana.",
                pasos: "Elige la oferta \xabPara Ti\xbb de esta semana y env\xedasela a tus clientas. El descuento solo vale para los huecos de los pr\xf3ximos 7 d\xedas.",
                accion: "parati",
              }
            : a;
        })(),
        qr = (() => {
          const d0 = je.getDay(),
            m0 = 60 * je.getHours() + je.getMinutes(),
            cerrado = 0 === d0 ? "Los domingos no se env\xedan mensajes a las clientas." : 6 === d0 && m0 < 600 ? "Los s\xe1bados los mensajes se env\xedan de 10:00 a 11:00. Vuelve a las 10:00." : 6 === d0 && m0 >= 660 ? "Los s\xe1bados los mensajes se env\xedan de 10:00 a 11:00. Hoy ya no toca enviar." : null,
            cierraHoy = 0 === d0 ? (B?.days_open ?? 6) < 7 : 6 === d0 && (B?.days_open ?? 6) < 6,
            corta = (c) => (cierraHoy && c && !c.ok && "equipo" === c.area ? { area: c.area, ok: !0, cerrado: !0, valor: 0, titulo: "Hoy el centro est\xe1 cerrado", pasos: "Los d\xedas que no abre el centro no hay recomendaci\xf3n para el equipo.", porque: [] } : cerrado && c && ("agenda" === c.area || "clientas" === c.area) ? { area: c.area, ok: !0, cerrado: !0, valor: 0, titulo: 0 === d0 ? "Hoy no se env\xedan mensajes" : m0 < 600 ? "Hoy se env\xeda de 10:00 a 11:00" : "Hoy ya no se env\xedan mensajes", pasos: cerrado, porque: [] } : c),
            all = [Ak, Ek, Ck].map(corta).filter(Boolean),
            orden = ["agenda", "equipo", "clientas"],
            pos = (e) => (e.ok ? 10 : 0) + orden.indexOf(e.area);
          return all.sort((e, r) => pos(e) - pos(r));
        })(),
        Ar = qr.filter((e) => !e.ok),
        [Ch, setCh] = (0, o.useState)(null),
        [ChSel, setChSel] = (0, o.useState)({}),
        [Sq, setSq] = (0, o.useState)(null),
        isDone = (e) => Or.includes(e) || ("equipo" === e && Wdone2),
        [Wo, setWo] = (0, o.useState)(null),
        Er = `hechas:${B?.id}:${(0, b.iso)(je)}`,
        [Or, Wr] = (0, o.useState)([]);
      (0, o.useEffect)(() => {
        a.default
          .getItem(Er)
          .then((e) => Wr(e ? JSON.parse(e) : []))
          .catch(() => {});
      }, [Er]);
      const Ur = (e) => {
          const r = [...new Set([...Or, e])];
          (Wr(r), a.default.setItem(Er, JSON.stringify(r)).catch(() => {}));
        },
        Nr = Ar.filter((e) => isDone(e.area)).length,
        Gr = [...Ar].filter((e) => !isDone(e.area) && "equipo" !== e.area).sort((e, r) => r.valor - e.valor)[0]?.area,
        Yr = (r) => {
          (Cr(null),
            "equipo" === r.accion
              ? (setChSel({ [eqOps.venta[0]?.id]: !0 }),
                setCh({
                  area: "equipo",
                  title: "Objetivo del equipo esta semana",
                  sub: "Elige un producto de venta" + (eqOps.lanz.length ? " y, si quieres, uno de cabina (lanzamiento o franja con ventaja) y uno de aparatolog\xeda (lanzamiento o aparato parado)." : "."),
                  options: [...eqOps.venta, ...eqOps.lanz],
                  grouped: !0,
                  cta: "Preparar el mensaje",
                }))
              : "parati" === r.accion
              ? (setChSel({ [ptOps[0]?.id]: !0 }),
                setCh({
                  area: "agenda",
                  title: "Oferta «Para Ti» de esta semana",
                  sub: "Solo para los huecos de los próximos 7 días. Elige una: mañana podrás lanzar otra.",
                  options: ptOps,
                  single: !0,
                  cta: "Elegir clientas y enviar",
                }))
              : "clientas" === r.accion
              ? setSq({
                  area: "clientas",
                  title: "Avisos a clientas de hoy",
                  sub: "Cada clienta con su motivo. Puedes quitar las que no quieras avisar.",
                  recipients: clAvisos,
                  template: "",
                  templates: {
                    vip: ((v) => `Hola {nombre}, eres una de nuestras clientas especiales y queremos que seas de las primeras en conocer ${v?.lanzamiento ?? "nuestra novedad"}: ${v?.propuesta ?? ""}.\n\nResponde BAJA si no quieres recibir m\xe1s mensajes.`)(clAvisos.find((x) => "vip" === x.motivo)?.vars),
                    campana: `Hola {nombre}, este mes tenemos una campa\xf1a especial en {campana}: {beneficio}. ${reservaTxt}.\n\nResponde BAJA si no quieres recibir m\xe1s mensajes.`,
                    bono: `Hola {nombre}, tu bono de {bono} caduca pronto y a\xfan te quedan sesiones. Estos pr\xf3ximos d\xedas tenemos huecos: ${reservaTxt[0].toLowerCase() + reservaTxt.slice(1)}.\n\nResponde BAJA si no quieres recibir m\xe1s mensajes.`,
                    inactiva: `Hola {nombre}, \xbfhas perdido luminosidad, sientes la piel tirante o m\xe1s fr\xe1gil? Te invito a nuestro tratamiento ${tratTemp}. ${reservaTxt}.\n\nResponde BAJA si no quieres recibir m\xe1s mensajes.`,
                    producto:
                      "Hola {nombre}, revisando tu ficha he visto que tu crema de tratamiento tiene que estar a punto de acabarse. Si vienes a reponerla antes del {fecha}, \xa1tendr\xe1s un regalito esper\xe1ndote! P\xe1sate cuando quieras, no necesitas cita. \xa1Te esperamos!\n\nResponde BAJA si no quieres recibir m\xe1s mensajes.",
                  },
                  labels: { vip: "Preestreno VIP", campana: "Campa\xf1a", bono: "Bono que caduca", inactiva: "Visita de estaci\xf3n", producto: "Crema de tratamiento que se acaba" },
                })
              : "informe" === r.accion
              ? e.push({ pathname: "/detalle/[tipo]", params: { tipo: "facturacion" } })
              : "llenar" === r.accion
              ? ur(!0)
              : "servicio" === r.accion && r.servicioKey
                ? e.push({ pathname: "/servicio-editar", params: { key: r.servicioKey } })
                : e.push({ pathname: "/asistente", params: { q: r.q ?? "" } }));
        },
        Jr = qr.find((e) => e.area === xr) ?? null;
      if (se) {
        const e = He.revenue ? Ve.product / (Ve.cabin + Ve.product || 1) : 0,
          r = (0, t.commissionOn)({ ...se, target_min: (se.target_min ?? 0) * Pe }, He.revenue * (1 - e), He.revenue * e);
        return (0, $.jsx)(S.EmpleadaInicio, {
          me: se,
          perms: le,
          tip: Wm ? { area: Wm.area, titulo: Wm.title, pasos: Wm.body, semanal: !0 } : Vr,
          kpi: { label: ue.text, revenue: He.revenue, commission: r, objective: qe, objPct: Tr, elapsed: Le, dRev: Mr, vsLabel: kr },
        });
      }
      return (0, $.jsxs)(u.SafeAreaView, {
        edges: ["top"],
        style: { flex: 1, backgroundColor: R.C.bg },
        children: [
          (0, $.jsxs)(l.default, {
            onScroll: (e) => yr(e.nativeEvent.contentOffset.y > 120),
            scrollEventThrottle: 16,
            contentContainerStyle: { paddingHorizontal: 16, paddingTop: 84, paddingBottom: 120 },
            children: [
              !se && (0, M.planInfo)(B).urgent
                ? (0, $.jsxs)(s.default, {
                    onPress: () => {
                      ((0, C.tap)(), e.push("/plan"));
                    },
                    style: {
                      marginTop: 14,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                      borderRadius: 16,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      backgroundColor: R.C.surface,
                      borderWidth: 1.5,
                      borderColor: R.C.low,
                    },
                    children: [
                      (0, $.jsxs)(d.default, {
                        style: { flex: 1 },
                        children: [
                          (0, $.jsx)(C.T, { w: "bold", size: 15, color: R.C.low, children: (0, M.planInfo)(B).title }),
                          (0, $.jsx)(C.T, {
                            size: 13,
                            color: R.C.muted,
                            children:
                              "past_due" === (0, M.planInfo)(B).state
                                ? "Revisa tu forma de pago"
                                : (0, M.isManual)(B)
                                  ? "Escr\xedbenos para activar tu plan"
                                  : "Activa tu plan para seguir usando Rentia",
                          }),
                        ],
                      }),
                      (0, $.jsx)(C.T, { w: "bold", size: 13, color: R.C.low, children: "Activar \u203a" }),
                    ],
                  })
                : null,
              !K.next || se || ("undefined" != typeof window && window.location?.search?.includes("completo"))
                ? null
                : (0, $.jsxs)(s.default, {
                    onPress: () => {
                      (0, C.tap)();
                      const r = Q.find((e) => !e.done);
                      e.push(`${r?.href ?? "/ajustes"}${r?.href.includes("?") ? "&" : "?"}guia=1`);
                    },
                    style: {
                      marginTop: 6,
                      marginBottom: 10,
                      borderRadius: 22,
                      padding: 16,
                      backgroundColor: "#FBE9EC",
                      borderWidth: 1.5,
                      borderColor: R.C.low,
                    },
                    children: [
                      (0, $.jsxs)(C.T, {
                        w: "bold",
                        size: 17,
                        color: R.C.low,
                        children: ["Completa tu centro \xb7 ", K.done, " de ", K.total],
                      }),
                      (0, $.jsx)(C.T, {
                        w: "bold",
                        size: 13,
                        color: R.C.low,
                        style: { marginTop: 4 },
                        children: "Hasta que no est\xe9n todos los datos, no podr\xe1s empezar a trabajar con la app.",
                      }),
                      (0, $.jsxs)(C.T, { size: 13, style: { marginTop: 4 }, children: ["Siguiente: ", K.next?.title.toLowerCase(), "."] }),
                      (0, $.jsx)(d.default, {
                        style: { height: 6, borderRadius: 3, backgroundColor: "#F4CBD3", marginTop: 10, overflow: "hidden" },
                        children: (0, $.jsx)(d.default, { style: { width: `${K.pct}%`, height: 6, backgroundColor: R.C.low } }),
                      }),
                      (0, $.jsx)(d.default, {
                        style: {
                          alignSelf: "flex-start",
                          marginTop: 10,
                          backgroundColor: R.C.low,
                          borderRadius: 999,
                          paddingHorizontal: 16,
                          paddingVertical: 8,
                        },
                        children: (0, $.jsx)(C.T, { w: "bold", size: 13, color: "#fff", children: "Seguir configurando" }),
                      }),
                    ],
                  }),
              (0, $.jsxs)(s.default, {
                disabled: !0,
                style: { marginTop: 6, borderRadius: 26, overflow: "hidden", padding: 16, backgroundColor: "#fff", ...R.shadow },
                children: [
                  (0, $.jsxs)(d.default, {
                    style: { flexDirection: "row", alignItems: "center" },
                    children: [
                      (0, $.jsx)(C.T, {
                        w: "semibold",
                        size: 11,
                        color: R.C.muted,
                        style: { flex: 1, letterSpacing: 1.4 },
                        numberOfLines: 1,
                        children: `${ue.text.split(" ")[0]} \xb7 tu facturaci\xf3n a fecha`.toUpperCase(),
                      }),
                      !1 && (0, $.jsx)(s.default, {
                        onPress: () => {
                          ((0, C.tap)(), ae((e) => (0, b.shift)(re, e, -1)));
                        },
                        hitSlop: 10,
                        children: (0, $.jsx)(C.T, { w: "bold", size: 17, color: R.C.muted, children: "\u2039" }),
                      }),
                      !1 && (0, $.jsx)(s.default, {
                        onPress: () => {
                          ((0, C.tap)(), ae((e) => (0, b.shift)(re, e, 1)));
                        },
                        hitSlop: 10,
                        children: (0, $.jsx)(C.T, { w: "bold", size: 17, color: R.C.muted, children: "\u203a" }),
                      }),
                    ],
                  }),
                  se
                    ? (0, $.jsx)(C.CountUp, {
                        value: He.revenue,
                        format: D.eur,
                        size: 46,
                        color: R.C.text,
                        style: { fontFamily: R.F.serif, letterSpacing: -0.8, marginTop: 8 },
                        numberOfLines: 1,
                      })
                    : (0, $.jsxs)(d.default, {
                        style: { flexDirection: "row", alignItems: "flex-end", marginTop: 8, gap: 12 },
                        children: [
                          (0, $.jsxs)(d.default, {
                            style: { flex: 1 },
                            children: [
                              (0, $.jsx)(C.CountUp, {
                                value: He.revenue,
                                format: D.eur,
                                size: 36,
                                color: R.C.text,
                                style: { fontFamily: R.F.serif, letterSpacing: -0.8 },
                                numberOfLines: 1,
                              }),
                              (0, $.jsxs)(C.T, {
                                size: 11,
                                color: R.C.muted,
                                style: { marginTop: 2 },
                                numberOfLines: 1,
                                children: ["Gastos ", (0, D.eur)(We)],
                              }),
                            ],
                          }),
                          (0, $.jsxs)(d.default, {
                            style: { alignItems: "flex-end", paddingLeft: 12, borderLeftWidth: 1, borderColor: R.C.line },
                            children: [
                              (0, $.jsx)(C.T, {
                                w: "semibold",
                                size: 10,
                                color: R.C.muted,
                                style: { letterSpacing: 1.2 },
                                children: "MARGEN",
                              }),
                              (0, $.jsx)(C.CountUp, {
                                value: Ue,
                                format: D.eur,
                                size: 24,
                                color: wr ? R.C.low : R.C.brand,
                                style: { fontFamily: R.F.serif, marginTop: 2 },
                                numberOfLines: 1,
                              }),
                            ],
                          }),
                        ],
                      }),
                  !1 && (0, $.jsxs)(d.default, {
                    style: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 6 },
                    children: [
                      null != Mr
                        ? (0, $.jsx)(d.default, {
                            style: { backgroundColor: R.C.surface2, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
                            children: (0, $.jsx)(C.T, {
                              w: "bold",
                              size: 12,
                              color: R.C.text,
                              children:
                                Math.abs(Mr) < 0.5
                                  ? `Igual que ${kr}`
                                  : `${Mr >= 0 ? "\u25b2" : "\u25bc"} ${(0, D.pct)(Math.abs(Mr))} vs. ${kr}`,
                            }),
                          })
                        : null,
                      zr && he.length
                        ? (0, $.jsx)(s.default, {
                            onPress: () => {
                              ((0, C.tap)(), fe((e) => ("prev" === e ? "ly" : "prev")));
                            },
                            hitSlop: 6,
                            children: (0, $.jsxs)(C.T, {
                              w: "bold",
                              size: 12,
                              color: R.C.brand,
                              children: ["prev" === ge ? "Comparar con el a\xf1o pasado" : `Comparar con ${ue.vs}`, " \u203a"],
                            }),
                          })
                        : null,
                    ],
                  }),
                  !1 && Sr
                    ? (0, $.jsx)(C.T, {
                        size: 12,
                        color: R.C.muted,
                        style: { marginTop: 6 },
                        children: "A\xfan no hay datos del a\xf1o pasado",
                      })
                    : null,
                  (0, $.jsx)(d.default, {
                    style: { height: 8, borderRadius: 5, backgroundColor: R.C.line, marginTop: 14, overflow: "hidden" },
                    children: (0, $.jsx)(d.default, {
                      style: { width: `${Math.min(100, Math.max(0, Tr))}%`, height: 8, borderRadius: 5, backgroundColor: R.C.brand },
                    }),
                  }),
                  (0, $.jsxs)(d.default, {
                    style: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
                    children: [
                      (0, $.jsx)(C.T, { w: "semibold", size: 12, color: R.C.text, children: `${Math.round(Math.max(0, Tr))} % realizado` }),
                      (0, $.jsx)(C.T, {
                        size: 12,
                        color: R.C.muted,
                        children: qe > 1 ? (qe > He.revenue ? `Faltan ${(0, D.eur)(qe - He.revenue)}` : "\xa1Objetivo cumplido!") : "",
                      }),
                    ],
                  }),
                  !0
                    ? null
                    : (0, $.jsxs)(d.default, {
                        style: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 10 },
                        children: [
                          wr
                            ? (0, $.jsx)(d.default, {
                                style: { backgroundColor: "#FBE9EC", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
                                children: (0, $.jsx)(C.T, {
                                  w: "bold",
                                  size: 12,
                                  color: R.C.low,
                                  children:
                                    He.revenue < We
                                      ? `Faltan ${(0, D.eur)(We - He.revenue)} para cubrir gastos`
                                      : `A ${(0, D.eur)(He.revenue - We)} de no cubrir gastos`,
                                }),
                              })
                            : null,
                          X
                            ? (0, $.jsx)(C.T, {
                                size: 11,
                                color: R.C.muted,
                                style: { alignSelf: "center" },
                                children: "Estimado hasta completar tu centro",
                              })
                            : null,
                        ],
                      }),
                ],
              }),
              se
                ? (0, $.jsx)($.Fragment, {
                    children: (0, $.jsx)(d.default, {
                      style: { flexDirection: "row", gap: 8, marginTop: 8 },
                      children: (se
                        ? [
                            [
                              "Tu comisi\xf3n",
                              (Ve.cabin * (se.commission_services_pct ?? 0)) / 100 + (Ve.product * (se.commission_products_pct ?? 0)) / 100,
                              R.C.up,
                              R.C.upBg,
                              D.eur,
                            ],
                            [
                              "Clientas",
                              Se(he).filter((e) => "servicio" === e.kind).length,
                              R.C.team,
                              R.C.teamBg,
                              (e) => String(Math.round(e)),
                            ],
                            [
                              "Pendiente objetivo",
                              Math.max(0, qe - He.revenue),
                              R.C.brand,
                              R.C.brandTint,
                              qe <= 1 ? () => "\u2014" : D.eur,
                            ],
                          ]
                        : [
                            ["Beneficio", Ue, R.C.up, R.C.upBg, D.eur],
                            ["Gastos", We, R.C.cost, R.C.costBg, D.eur],
                            [
                              "Pendiente objetivo",
                              Math.max(0, qe - He.revenue),
                              R.C.brand,
                              R.C.brandTint,
                              qe <= 1 ? () => "\u2014" : D.eur,
                            ],
                          ]
                      ).map(([e, r, t, o, a]) =>
                        (0, $.jsxs)(
                          d.default,
                          {
                            style: { flex: 1, backgroundColor: o, borderRadius: 20, paddingHorizontal: 11, paddingVertical: 12 },
                            children: [
                              (0, $.jsx)(C.T, {
                                w: "semibold",
                                size: 10,
                                color: R.C.muted,
                                numberOfLines: 2,
                                style: { letterSpacing: 1.2 },
                                children: String(e).toUpperCase(),
                              }),
                              (0, $.jsx)(C.CountUp, {
                                value: r,
                                format: a,
                                size: 18,
                                color: t,
                                style: { marginTop: 3, fontFamily: R.F.serif },
                                numberOfLines: 1,
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    }),
                  })
                : (0, $.jsxs)($.Fragment, {
                    children: [
                      je.getHours() >= 18 && he.some((e) => e.date === (0, b.iso)(je))
                        ? (0, $.jsxs)(s.default, {
                            onPress: () => {
                              ((0, C.tap)(), e.push("/resumen-dia"));
                            },
                            style: {
                              flexDirection: "row",
                              alignItems: "center",
                              gap: 10,
                              marginTop: 10,
                              backgroundColor: R.C.brandTint,
                              borderRadius: 20,
                              paddingHorizontal: 16,
                              paddingVertical: 12,
                            },
                            children: [
                              (0, $.jsx)(C.T, { w: "bold", size: 17, color: R.C.brand, children: "\u2726" }),
                              (0, $.jsxs)(d.default, {
                                style: { flex: 1 },
                                children: [
                                  (0, $.jsx)(C.T, { w: "bold", size: 15, children: "Tu resumen de hoy est\xe1 listo" }),
                                  (0, $.jsx)(C.T, { size: 13, color: R.C.muted, children: "Lo facturado y los huecos de ma\xf1ana" }),
                                ],
                              }),
                              (0, $.jsx)(C.T, { w: "semibold", size: 17, color: R.C.faint, children: "\u203a" }),
                            ],
                          })
                        : null,
                      (0, $.jsxs)(d.default, {
                        style: { marginTop: 16, borderRadius: 26, padding: 14, paddingTop: 16, backgroundColor: q },
                        children: [
                          (0, $.jsx)(C.T, {
                            w: "bold",
                            size: 21,
                            style: { letterSpacing: -0.3 },
                            children: "Tus 15 minutos de gesti\xf3n",
                          }),
                          (0, $.jsx)(C.T, {
                            size: 13,
                            color: R.C.muted,
                            style: { marginTop: 2 },
                            children: "Acciones clave de hoy para aumentar tu rentabilidad",
                          }),
                          GNR.total > 0
                            ? (0, $.jsxs)(C.T, {
                                size: 13,
                                w: "bold",
                                style: { marginTop: 4 },
                                children: ["Este mes Rentia te ha ayudado a ganar +", (0, D.eur)(GNR.total), " de margen"],
                              })
                            : null,
                          !1
                            ? (0, $.jsxs)(d.default, {
                                style: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10 },
                                children: [
                                  (0, $.jsx)(d.default, {
                                    style: { flex: 1, height: 6, borderRadius: 3, backgroundColor: "#fff", overflow: "hidden" },
                                    children: (0, $.jsx)(d.default, {
                                      style: { width: (Nr / Ar.length) * 100 + "%", height: 6, backgroundColor: R.C.brand },
                                    }),
                                  }),
                                  (0, $.jsx)(C.T, {
                                    size: 12,
                                    color: R.C.muted,
                                    children: Nr === Ar.length ? "\xa1Todo hecho hoy!" : `${Nr} de ${Ar.length} hechas hoy`,
                                  }),
                                ],
                              })
                            : null,
                          (0, $.jsx)(d.default, {
                            style: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 },
                            children: [...qr]
                              .sort((x, y) => (x.ok ? 2 : isDone(x.area) ? 1 : 0) - (y.ok ? 2 : isDone(y.area) ? 1 : 0))
                              .map((e) => {
                              const r = A[e.area],
                                t = isDone(e.area),
                                o = !0,
                                a = !1;
                              return (0, $.jsxs)(
                                s.default,
                                {
                                  disabled: !0,
                                  style: {
                                    width: o ? "100%" : "48.5%",
                                    flexGrow: o ? 0 : 1,
                                    flexBasis: o ? "100%" : "45%",
                                    backgroundColor: "#fff",
                                    borderRadius: 20,
                                    padding: 12,
                                    borderTopWidth: 4,
                                    borderColor: r,
                                    opacity: 1,
                                    ...R.shadow,
                                  },
                                  children: [
                                    a
                                      ? (0, $.jsx)(d.default, {
                                          style: {
                                            position: "absolute",
                                            top: -10,
                                            right: 12,
                                            backgroundColor: R.C.brand,
                                            borderRadius: 999,
                                            paddingHorizontal: 9,
                                            paddingVertical: 3,
                                          },
                                          children: (0, $.jsx)(C.T, {
                                            w: "bold",
                                            size: 10,
                                            color: "#fff",
                                            children: "Empieza por aqu\xed",
                                          }),
                                        })
                                      : null,
                                    (0, $.jsxs)(d.default, {
                                      style: { flexDirection: "row", alignItems: "center", gap: 7 },
                                      children: [
                                        (0, $.jsx)(d.default, {
                                          style: {
                                            width: 28,
                                            height: 28,
                                            borderRadius: 9,
                                            backgroundColor: r + "1F",
                                            alignItems: "center",
                                            justifyContent: "center",
                                          },
                                          children: (0, $.jsx)(h.default, {
                                            width: 16,
                                            height: 16,
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            children: (0, $.jsx)(p.Path, {
                                              d: E[e.area] ?? O[e.area] ?? O.cabina,
                                              stroke: r,
                                              strokeWidth: 2,
                                              strokeLinecap: "round",
                                              strokeLinejoin: "round",
                                            }),
                                          }),
                                        }),
                                        (0, $.jsx)(C.T, { w: "bold", size: 12, color: r, style: { flex: 1 }, children: V[e.area] }),
                                        null,
                                      ],
                                    }),
                                    !0
                                      ? null
                                      : (0, $.jsx)(d.default, {
                                          style: {
                                            alignSelf: "flex-start",
                                            marginTop: 8,
                                            backgroundColor: R.C.surface2,
                                            borderRadius: 999,
                                            paddingHorizontal: 9,
                                            paddingVertical: 3,
                                          },
                                          children: (0, $.jsx)(C.T, {
                                            w: "bold",
                                            size: 10,
                                            color: R.C.text,
                                            children: "equipo" === e.area ? "Para tu equipo" : "Lo hace tu equipo",
                                          }),
                                        }),
                                    (0, $.jsx)(C.T, {
                                      w: "bold",
                                      size: 15,
                                      style: { marginTop: 9, lineHeight: 19, flexGrow: 1 },
                                      children: e.ok ? (e.cerrado ? e.titulo : "Va bien \u2713") : e.titulo,
                                    }),
                                    null,
                                    e.ok
                                      ? null && (0, $.jsx)(d.default, {
                                          style: {
                                            alignSelf: "flex-start",
                                            marginTop: 10,
                                            backgroundColor: r + "1F",
                                            borderRadius: 999,
                                            paddingHorizontal: 10,
                                            paddingVertical: 5,
                                          },
                                          children: (0, $.jsx)(C.T, { w: "bold", size: 11, color: r, children: "Sin tareas hoy" }),
                                        })
                                      : (0, $.jsxs)(d.default, {
                                          style: {
                                            flexDirection: o ? "row" : "column",
                                            alignItems: o ? "center" : "stretch",
                                            justifyContent: "space-between",
                                            gap: 6,
                                            marginTop: 10,
                                          },
                                          children: [
                                            e.impacto
                                              ? (0, $.jsxs)(C.T, {
                                                  w: "bold",
                                                  size: 14,
                                                  color: r,
                                                  children: [
                                                    e.impacto,
                                                    " ",
                                                    (0, $.jsx)(C.T, { size: 11, color: R.C.muted, children: e.sufijo ?? "al mes" }),
                                                  ],
                                                })
                                              : (0, $.jsx)(C.T, { size: 12, color: R.C.muted, style: { lineHeight: 16 }, children: e.pasos }),
                                            t
                                              ? (0, $.jsx)(d.default, {
                                                  style: { backgroundColor: R.C.upBg, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
                                                  children: (0, $.jsx)(C.T, { w: "bold", size: 13, color: R.C.up, children: "Tarea hecha hoy \u2713" }),
                                                })
                                              : (0, $.jsx)(s.default, {
                                              onPress: () => {
                                                ((0, C.tap)(), Cr(e.area));
                                              },
                                              style: {
                                                backgroundColor: r,
                                                borderRadius: 999,
                                                paddingHorizontal: 16,
                                                paddingVertical: 8,
                                                alignItems: "center",
                                              },
                                              children: (0, $.jsx)(C.T, { w: "bold", size: 13, color: "#fff", children: "Ver detalles" }),
                                            }),
                                          ],
                                        }),
                                  ],
                                },
                                e.area,
                              );
                            }),
                          }),
                          !1
                            ? (0, $.jsxs)(s.default, {
                                onPress: () => {
                                  ((0, C.tap)(), setWo(Wm && Wm.area === Wk.area ? Wm.body : Wk.mensaje));
                                },
                                style: {
                                  marginTop: 10,
                                  backgroundColor: "#fff",
                                  borderRadius: 20,
                                  padding: 14,
                                  borderLeftWidth: 4,
                                  borderColor: R.C.team,
                                  ...R.shadow,
                                },
                                children: [
                                  (0, $.jsx)(C.T, {
                                    w: "bold",
                                    size: 12,
                                    color: R.C.team,
                                    children: `Consejo de la semana para tu equipo \xb7 ${V[Wk.area]}`,
                                  }),
                                  (0, $.jsx)(C.T, { w: "bold", size: 15, style: { marginTop: 6, lineHeight: 20 }, children: Wk.titulo }),
                                  (0, $.jsx)(C.T, { size: 12, color: R.C.muted, style: { marginTop: 4, lineHeight: 17 }, children: Wk.paraDuena }),
                                  (0, $.jsx)(d.default, {
                                    style: {
                                      alignSelf: "flex-start",
                                      marginTop: 10,
                                      backgroundColor: Wm ? R.C.upBg : R.C.team,
                                      borderRadius: 999,
                                      paddingHorizontal: 14,
                                      paddingVertical: 7,
                                    },
                                    children: (0, $.jsx)(C.T, {
                                      w: "bold",
                                      size: 13,
                                      color: Wm ? R.C.up : "#fff",
                                      children: Wm ? "Enviado \u2713 \xb7 lo ven al entrar" : "Enviar al equipo \u203a",
                                    }),
                                  }),
                                ],
                              })
                            : null,
                        ],
                      }),
                      (0, $.jsxs)(s.default, {
                        onPress: () => {
                          ((0, C.tap)(), e.push("/cobros"));
                        },
                        style: ({ pressed: e }) => ({
                          marginTop: 14,
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 10,
                          backgroundColor: R.C.text,
                          borderRadius: 18,
                          paddingHorizontal: 14,
                          paddingVertical: 12,
                          opacity: e ? 0.9 : 1,
                          ...R.shadow,
                        }),
                        children: [
                          (0, $.jsx)(d.default, {
                            style: {
                              width: 30,
                              height: 30,
                              borderRadius: 10,
                              backgroundColor: "rgba(255,255,255,0.14)",
                              alignItems: "center",
                              justifyContent: "center",
                            },
                            children: (0, $.jsx)(C.T, { w: "bold", size: 15, color: "#fff", children: "\u20ac" }),
                          }),
                          (0, $.jsx)(C.T, { w: "bold", size: 15, color: "#fff", style: { flex: 1 }, children: "Cierre de caja" }),
                          (0, $.jsx)(C.T, { w: "bold", size: 13, color: "rgba(255,255,255,0.8)", children: "Cerrar \u203a" }),
                        ],
                      }),
                    ],
                  }),
            ],
          }),
          (0, $.jsxs)(P.Glass, {
            radius: jr ? 24 : 30,
            style: { position: "absolute", left: 12, right: 12, top: vr.top + 8, paddingHorizontal: 14, paddingVertical: 12 },
            children: [
              (0, $.jsxs)(d.default, {
                style: { flexDirection: "row", alignItems: "center", gap: 10 },
                children: [
                  (0, $.jsx)(d.default, {
                    style: {
                      width: 38,
                      height: 38,
                      borderRadius: 13,
                      backgroundColor: R.C.brand,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                    children: (0, $.jsx)(y.Logo, { size: 28 }),
                  }),
                  (0, $.jsxs)(d.default, {
                    style: { flex: 1 },
                    children: [
                      (0, $.jsx)(C.T, { size: 12, color: R.C.muted, children: se ? B?.name : dr }),
                      (0, $.jsx)(C.T, {
                        w: "bold",
                        size: 16,
                        numberOfLines: 1,
                        children: se ? `${dr}, ${(0, D.firstName)(se.name)}` : B?.name,
                      }),
                    ],
                  }),
                ],
              }),
              !1 && (0, $.jsx)(d.default, {
                style: { flexDirection: "row", marginTop: 10, gap: 2 },
                children: b.PERIODS.map(([e, r]) =>
                  (0, $.jsx)(
                    s.default,
                    {
                      onPress: () => {
                        ((0, C.tap)(), te(e), ae(new Date()));
                      },
                      style: {
                        flex: 1,
                        paddingVertical: 7,
                        borderRadius: 14,
                        alignItems: "center",
                        backgroundColor: re === e ? "rgba(255,255,255,0.88)" : "transparent",
                        ...(re === e ? R.shadow : {}),
                      },
                      children: (0, $.jsx)(C.T, {
                        w: "semibold",
                        size: 13,
                        color: re === e ? R.C.text : R.C.muted,
                        children: "dia" === e ? "Hoy" : "trimestre" === e ? "Trim." : r,
                      }),
                    },
                    e,
                  ),
                ),
              }),
              !0
                ? null
                : (0, $.jsxs)(d.default, {
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                      marginTop: 10,
                      paddingTop: 10,
                      borderTopWidth: 1,
                      borderColor: "rgba(138,63,85,0.14)",
                    },
                    children: [
                      (0, $.jsx)(C.T, {
                        w: "semibold",
                        size: 13,
                        color: R.C.brand,
                        style: { flex: 1 },
                        numberOfLines: 1,
                        children: "Est\xe1s viendo:",
                      }),
                      (0, $.jsx)(j.TeamFilter, { team: L, sel: de, onChange: ie, accent: !0 }),
                    ],
                  }),
            ],
          }),
          (0, $.jsx)(i.default, {
            visible: null != Wo,
            transparent: !0,
            animationType: "slide",
            onRequestClose: () => setWo(null),
            children: (0, $.jsx)(s.default, {
              style: { flex: 1, backgroundColor: "rgba(30,20,20,0.35)", justifyContent: "flex-end" },
              onPress: () => setWo(null),
              children: (0, $.jsxs)(s.default, {
                onPress: () => {},
                style: { backgroundColor: R.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34 },
                children: [
                  (0, $.jsx)(C.T, { w: "bold", size: 18, children: "Mensaje para tu equipo" }),
                  (0, $.jsx)(C.T, {
                    size: 13,
                    color: R.C.muted,
                    style: { marginTop: 4 },
                    children: "Cambia lo que necesites. Tu equipo lo ver\xe1 en su inicio cada vez que entre, durante toda la semana.",
                  }),
                  (0, $.jsx)(TI.default, {
                    value: Wo ?? "",
                    onChangeText: setWo,
                    multiline: !0,
                    style: {
                      marginTop: 12,
                      minHeight: 330,
                      backgroundColor: "#fff",
                      borderRadius: 14,
                      padding: 12,
                      fontSize: 15,
                      color: R.C.text,
                      textAlignVertical: "top",
                    },
                  }),
                  (0, $.jsx)(s.default, {
                    onPress: () => {
                      ((0, C.tap)(), Wsend({ area: "venta", title: Wt ?? Wm?.title ?? "Objetivo de la semana", body: (Wo ?? "").trim() }), setWo(null));
                    },
                    style: { marginTop: 14, backgroundColor: R.C.team, borderRadius: 999, paddingVertical: 13, alignItems: "center" },
                    children: (0, $.jsx)(C.T, { w: "bold", size: 15, color: "#fff", children: Wm ? "Actualizar el mensaje" : "Enviar al equipo" }),
                  }),
                ],
              }),
            }),
          }),
          (0, $.jsxs)(i.default, {
            visible: !!Jr,
            transparent: !0,
            animationType: "slide",
            onRequestClose: () => Cr(null),
            children: [
              (0, $.jsx)(s.default, { style: { flex: 1, backgroundColor: "rgba(30,20,20,0.35)" }, onPress: () => Cr(null) }),
              Jr
                ? (() => {
                    const r = Jr,
                      t = A[r.area],
                      o = isDone(r.area);
                    return (0, $.jsxs)(d.default, {
                      style: {
                        backgroundColor: R.C.bg,
                        borderTopLeftRadius: 28,
                        borderTopRightRadius: 28,
                        paddingHorizontal: 20,
                        paddingTop: 12,
                        paddingBottom: 20 + vr.bottom,
                        maxHeight: "88%",
                      },
                      children: [
                        (0, $.jsx)(d.default, {
                          style: {
                            alignSelf: "center",
                            width: 40,
                            height: 5,
                            borderRadius: 3,
                            backgroundColor: R.C.line,
                            marginBottom: 14,
                          },
                        }),
                        (0, $.jsxs)(l.default, {
                          children: [
                            (0, $.jsxs)(d.default, {
                              style: { flexDirection: "row", alignItems: "center", gap: 8 },
                              children: [
                                (0, $.jsx)(d.default, {
                                  style: {
                                    width: 30,
                                    height: 30,
                                    borderRadius: 10,
                                    backgroundColor: t + "1F",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  },
                                  children: (0, $.jsx)(h.default, {
                                    width: 17,
                                    height: 17,
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    children: (0, $.jsx)(p.Path, {
                                      d: E[r.area] ?? O[r.area] ?? O.cabina,
                                      stroke: t,
                                      strokeWidth: 2,
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                    }),
                                  }),
                                }),
                                (0, $.jsx)(C.T, { w: "bold", size: 14, color: t, children: V[r.area] }),
                              ],
                            }),
                            (0, $.jsxs)(d.default, {
                              style: { flexDirection: "row", alignItems: "flex-start", gap: 10, marginTop: 10 },
                              children: [
                                (0, $.jsx)(C.T, { w: "bold", size: 22, style: { flex: 1, lineHeight: 27 }, children: r.ok ? (r.cerrado ? r.titulo : "Va bien \u2713") : r.titulo }),
                                !r.ok && r.impacto
                                  ? (0, $.jsxs)(d.default, {
                                      style: { alignItems: "flex-end", backgroundColor: t + "1F", borderRadius: 14, paddingHorizontal: 10, paddingVertical: 6 },
                                      children: [
                                        (0, $.jsx)(C.T, { w: "bold", size: 17, color: t, children: r.impacto }),
                                        (0, $.jsx)(C.T, { size: 11, color: t, children: r.sufijo ?? "al mes" }),
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                            !r.ok && r.calculo
                              ? (0, $.jsx)(C.T, { size: 13, color: R.C.muted, style: { marginTop: 6, lineHeight: 18 }, children: r.calculo })
                              : null,
                            !r.ok && r.nota
                              ? (0, $.jsx)(C.T, { w: "semibold", size: 13, color: t, style: { marginTop: 6, lineHeight: 18 }, children: r.nota })
                              : null,
                            r.ok
                              ? (0, $.jsx)(C.T, { size: 15, color: R.C.muted, style: { marginTop: 8, lineHeight: 21 }, children: r.pasos })
                              : (0, $.jsxs)($.Fragment, {
                                  children: [
                                    (0, $.jsx)(C.T, {
                                      w: "semibold",
                                      size: 11,
                                      color: R.C.muted,
                                      style: { letterSpacing: 1.2, marginTop: 16 },
                                      children: "QU\xc9 HACER",
                                    }),
                                    (0, $.jsx)(C.T, { size: 15, style: { marginTop: 6, lineHeight: 22 }, children: r.pasos }),
                                    ...(r.porque && r.porque.length ? [
                                    (0, $.jsx)(C.T, {
                                      w: "semibold",
                                      size: 11,
                                      color: R.C.muted,
                                      style: { letterSpacing: 1.2, marginTop: 16 },
                                      children: "POR QU\xc9",
                                    }),
                                    (0, $.jsx)(d.default, {
                                      style: { marginTop: 8, backgroundColor: "#fff", borderRadius: 16, padding: 14, gap: 8 },
                                      children: r.porque.map((e, r) =>
                                        (0, $.jsxs)(
                                          d.default,
                                          {
                                            style: { flexDirection: "row", gap: 8 },
                                            children: [
                                              (0, $.jsx)(d.default, {
                                                style: { width: 6, height: 6, borderRadius: 3, backgroundColor: t, marginTop: 7 },
                                              }),
                                              (0, $.jsx)(C.T, { size: 14, style: { flex: 1, lineHeight: 20 }, children: e }),
                                            ],
                                          },
                                          r,
                                        ),
                                      ),
                                    })
                                    ] : []),
                                    (0, $.jsx)(s.default, {
                                      onPress: () => {
                                        ((0, C.tap)(), Yr(r));
                                      },
                                      style: {
                                        marginTop: 16,
                                        backgroundColor: t,
                                        borderRadius: 999,
                                        paddingVertical: 14,
                                        alignItems: "center",
                                      },
                                      children: (0, $.jsx)(C.T, { w: "bold", size: 16, color: "#fff", children: "Aplicar" }),
                                    }),
                                    (0, $.jsxs)(d.default, {
                                      style: { flexDirection: "row", gap: 8, marginTop: 8 },
                                      children: [
                                        (0, $.jsx)(s.default, {
                                          onPress: () => {
                                            ((0, C.tap)(), Ur(r.area), Cr(null));
                                          },
                                          style: {
                                            flex: 1,
                                            borderRadius: 999,
                                            paddingVertical: 12,
                                            alignItems: "center",
                                            backgroundColor: o ? R.C.upBg : "#fff",
                                            borderWidth: 1,
                                            borderColor: R.C.line,
                                          },
                                          children: (0, $.jsx)(C.T, {
                                            w: "bold",
                                            size: 14,
                                            color: o ? R.C.up : R.C.text,
                                            children: o ? "Hecho \u2713" : "Ya lo he hecho",
                                          }),
                                        }),
                                        (0, $.jsx)(s.default, {
                                          onPress: () => Cr(null),
                                          style: {
                                            flex: 1,
                                            borderRadius: 999,
                                            paddingVertical: 12,
                                            alignItems: "center",
                                            backgroundColor: "#fff",
                                            borderWidth: 1,
                                            borderColor: R.C.line,
                                          },
                                          children: (0, $.jsx)(C.T, { w: "bold", size: 14, color: R.C.muted, children: "M\xe1s tarde" }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                            null,
                          ],
                        }),
                      ],
                    });
                  })()
                : null,
            ],
          }),
          (0, $.jsx)(i.default, {
            visible: !!Ch,
            transparent: !0,
            animationType: "slide",
            onRequestClose: () => setCh(null),
            children: (0, $.jsx)(s.default, {
              style: { flex: 1, backgroundColor: "rgba(30,20,20,0.35)", justifyContent: "flex-end" },
              onPress: () => setCh(null),
              children: Ch
                ? (0, $.jsxs)(s.default, {
                    onPress: () => {},
                    style: { backgroundColor: R.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 20 + vr.bottom },
                    children: [
                      (0, $.jsx)(C.T, { w: "bold", size: 20, children: Ch.title }),
                      (0, $.jsx)(C.T, { size: 13, color: R.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: Ch.sub }),
                      (0, $.jsx)(l.default, { style: { maxHeight: 440, marginTop: 4 }, children: Ch.options.map((x, k) => {
                        const on = !!ChSel[x.id],
                          col = A[Ch.area],
                          hdr = Ch.grouped && x.grupo && (0 === k || Ch.options[k - 1].grupo !== x.grupo);
                        return (0, $.jsxs)(d.default, { children: [
                          hdr ? (0, $.jsx)(C.T, { w: "semibold", size: 11, color: R.C.muted, style: { letterSpacing: 1.2, marginTop: 16 }, children: x.grupo.toUpperCase() }) : null,
                          (0, $.jsxs)(
                          s.default,
                          {
                            onPress: () => {
                              (0, C.tap)();
                              setChSel((m) => {
                                const n = { ...m };
                                if (Ch.single) {
                                  for (const k2 of Object.keys(n)) delete n[k2];
                                  n[x.id] = !0;
                                } else if (Ch.grouped) {
                                  const was = !!n[x.id];
                                  for (const o2 of Ch.options) o2.grupo === x.grupo && delete n[o2.id];
                                  (!was || !x.lanz) && (n[x.id] = !0);
                                } else n[x.id] ? delete n[x.id] : (n[x.id] = !0);
                                return n;
                              });
                            },
                            style: {
                              marginTop: 10,
                              flexDirection: "row",
                              gap: 12,
                              alignItems: "center",
                              backgroundColor: "#fff",
                              borderRadius: 16,
                              padding: 14,
                              borderWidth: 2,
                              borderColor: on ? col : "transparent",
                              ...R.shadow,
                            },
                            children: [
                              (0, $.jsx)(d.default, {
                                style: {
                                  width: 22,
                                  height: 22,
                                  borderRadius: Ch.grouped || Ch.single ? 11 : 6,
                                  borderWidth: 2,
                                  borderColor: on ? col : R.C.line,
                                  backgroundColor: on ? col : "transparent",
                                  alignItems: "center",
                                  justifyContent: "center",
                                },
                                children: on ? (0, $.jsx)(C.T, { w: "bold", size: 12, color: "#fff", children: "✓" }) : null,
                              }),
                              (0, $.jsxs)(d.default, {
                                style: { flex: 1 },
                                children: [
                                  (0, $.jsx)(C.T, { w: "bold", size: 15, style: { lineHeight: 20 }, children: x.titulo }),
                                  (0, $.jsx)(C.T, { size: 12, color: R.C.muted, style: { marginTop: 3, lineHeight: 17 }, children: x.detalle }),
                                ],
                              }),
                            ],
                          },
                          x.id,
                        )] }, "w" + x.id);
                      }) }),
                      (0, $.jsx)(s.default, {
                        onPress: () => {
                          (0, C.tap)();
                          const sel = Ch.options.filter((x) => ChSel[x.id]);
                          if (!sel.length) return;
                          if ("agenda" === Ch.area) {
                            setCh(null);
                            setSq({
                              area: "agenda",
                              title: "Oferta \xabPara Ti\xbb",
                              sub: `Clientas que aceptan ofertas, sin cita esta semana y sin otro mensaje esta semana. Hoy ${15 - Math.min(8, clAvisos.length)} como m\xe1ximo: entre Agenda y Clientas no se pasa de 15 avisos al d\xeda. {horarios} pone a cada clienta 3 horarios distintos: uno de ma\xf1ana, uno de mediod\xeda y uno de tarde; en tu agenda saldr\xe1n como \xabPara Ti\xbb.`,
                              recipients: (0, H.sampleClients)(15 - Math.min(8, clAvisos.length)).map((c, k) => ({ ...c, note: "Acepta ofertas", vars: { horarios: horariosPara(k) } })),
                              paraTi: (() => {
                                const n = 15 - Math.min(8, clAvisos.length),
                                  m = new Map();
                                for (let k = 0; k < n; k++) for (const h of huecosPara(k)) m.set(h.date + " " + h.start + " " + h.emp, { date: h.date, start: h.start, emp: h.emp, oferta: `${sel[0].nombre} a ${sel[0].precio}` });
                                return [...m.values()];
                              })(),
                              template: `Hola {nombre}, esta semana tenemos una oferta Para Ti: ${sel[0].oferta}. Te he guardado estos horarios: {horarios}. ${reservaTxt}.\n\nResponde BAJA si no quieres recibir m\xe1s mensajes.`,
                            });
                          } else {
                            const pv = sel.find((x) => !x.lanz),
                              frq = sel.find((x) => x.fr),
                              lz = sel.filter((x) => x.lanz && !x.fr && !x.parado),
                              pdo = sel.filter((x) => x.parado),
                              ptHoy = (B?.para_ti ?? []).filter((p9) => p9.date >= (0, b.iso)(je)),
                              ptOf = ptHoy[0]?.oferta,
                              novS = (B?.novedades ?? []).filter((n9) => (new Date((0, b.iso)(je)) - new Date(n9.fecha)) / 864e5 <= 7);
                            if (!pv) return;
                            setWt(`Recomienda ${pv.nombre}${lz.length || frq || pdo.length ? ` y ${[...lz.map((x) => x.nombre), ...pdo.map((x) => x.nombre), ...(frq ? ["la franja con ventaja"] : [])].join(" y ")}` : ""}`);
                            setCh(null);
                            setWo(
                              (() => {
                                const fp = (B?.products ?? []).find((x) => x.name === pv.nombre) ?? {};
                                return `Equipo, esta semana nuestro objetivo de venta es ${pv.nombre}.\n\n\xbfPara qui\xe9n? ${fp.para_quien || "[escribe aqu\xed los signos de piel y/o la edad]"}\n\xbfPara qu\xe9? ${fp.para_que || "[escribe aqu\xed el resultado esperado]"}\nModo de empleo: ${fp.modo_empleo || "[escribe aqu\xed c\xf3mo se usa]"}${fp.formula ? `\nF\xf3rmula: ${fp.formula}` : ""}\n\nMirad la piel de la clienta durante el tratamiento. Si veis alguno de esos signos, preguntadle si se ha dado cuenta y hacedle la recomendaci\xf3n hablando de resultados en su piel. No olvid\xe9is explicarle el modo de empleo cuando haya dicho que s\xed.${lz.length ? `\n\nAdem\xe1s, esta semana tenemos lanzamiento: ${lz.map((x) => x.nombre).join(" y ")}. Si encaja con la clienta, cont\xe1dselo y ofrec\xe9dselo para su pr\xf3xima cita.` : ""}${lz.length ? `\n\nLas clientas VIP vienen a probarlo en preestreno a mitad de precio: al terminar el tratamiento, presentadles el bono.` : ""}${pdo.length ? `\n\nEsta semana impulsamos tambi\xe9n ${pdo.map((x) => x.nombre).join(" y ")}, que tiene poca agenda. Si encaja con la clienta, recomend\xe1dselo para su pr\xf3xima cita.` : ""}${frq ? `\n\nEsta semana promocionad tambi\xe9n nuestra franja con ventaja: ${frq.fr}. Ofrec\xe9dsela al cobrar a las clientas que puedan venir en ese horario para su pr\xf3xima cita.` : ""}${ptOf ? `\n\nEsta semana tenemos en Para Ti ${ptOf}. Los huecos est\xe1n marcados en la agenda: si una clienta llama por la oferta, es para esos horarios.` : ""}${novS.length ? `\n\nNovedades del centro:\n${novS.map((n9) => `- ${n9.texto}`).join("\n")}` : ""}`;
                              })(),
                            );
                          }
                        },
                        style: {
                          marginTop: 16,
                          backgroundColor: A[Ch.area],
                          borderRadius: 999,
                          paddingVertical: 14,
                          alignItems: "center",
                          opacity: Ch.options.some((x) => ChSel[x.id]) ? 1 : 0.5,
                        },
                        children: (0, $.jsx)(C.T, { w: "bold", size: 15, color: "#fff", children: Ch.cta }),
                      }),
                    ],
                  })
                : null,
            }),
          }),
          (0, $.jsx)(T.SendSheet, {
            req: Sq
              ? Sq
              : cr
              ? {
                  title: "Avisar para llenar huecos",
                  sub: "Clientas con sesiones de bono pendientes y el hueco que se les ofrece.",
                  recipients: Pr.map((e) => ({
                    name: e.who,
                    note: `${e.bono} \xb7 ${e.slot}`,
                    vars: { hueco: e.slot, bono: e.bono.toLowerCase() },
                  })),
                  template:
                    "Hola {nombre}, tenemos un hueco el {hueco}. \xbfQuieres aprovecharlo para una sesi\xf3n de tu {bono}? \ud83d\ude0a",
                }
              : null,
            onClose: () => (ur(!1), setSq(null)),
            onSent: (n9, rc9) => (
              hr(!0),
              Sq?.paraTi &&
                UCh?.({
                  para_ti: Sq.paraTi,
                  para_ti_hist: [...(B?.para_ti_hist ?? []).filter((p9) => !Sq.paraTi.some((q9) => q9.date === p9.date && q9.start === p9.start && q9.emp === p9.emp)), ...Sq.paraTi],
                }),
              rc9?.phone && "clientas" === Sq?.area && UCh?.({ envios: [...(B?.envios ?? []), { fecha: (0, b.iso)(je), phone: rc9.phone, nombre: rc9.name, motivo: rc9.motivo ?? null }] }),
              Sq?.area && Ur(Sq.area)
            ),
          }),
        ],
      });
    }
    (R.C.agenda,
      R.C.agendaBg,
      R.C.equip,
      R.C.equipBg,
      R.C.sale,
      R.C.saleBg,
      R.C.cabin,
      R.C.brandTint,
      R.C.team,
      R.C.teamBg,
      R.C.cost,
      R.C.costBg);
    const q = "#F1E2DA",
      A = { clientas: R.C.sale, facturacion: R.C.cost, agenda: R.C.agenda, cabina: R.C.brand, venta: R.C.sale, equipo: R.C.team, aparatologia: R.C.equip },
      V = { clientas: "Clientas", facturacion: "Gesti\xf3n", agenda: "Agenda", cabina: "Cabina", venta: "Venta", equipo: "Equipo", aparatologia: "Aparatolog\xeda" },
      E = { clientas: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 3.6-7 8-7s8 3 8 7", facturacion: "M12 3v18M16 7H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H8", agenda: "M7 3v3M17 3v3M4 8h16M5 5h14v15H5z", gastos: "M12 3v18M16 7H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H8" },
      O = {
        cabina: "M3 13h13a4 4 0 0 1 4 4H3zM5 17v3M18 17v3M7 9.5a2 2 0 1 0 0-.01",
        venta: "M9 3h6M10 3v3.5L8 9v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9l-2-2.5V3M8 13h8",
        aparatologia: "M4 5h11v9H4zM15 8l5-2.5v11L15 14M8 14v6M11 14v6",
        equipo:
          "M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M16 11a2.5 2.5 0 1 0 0-5M3 20c0-3 2.5-5.5 5.5-5.5S14 17 14 20M16 14.5c2.8 0 5 2.2 5 5.5",
      };
  },
  916,
  [
    868, 867, 11, 209, 457, 470, 194, 118, 26, 298, 290, 263, 866, 885, 887, 870, 886, 296, 914, 261, 869, 917, 907, 877, 876, 918, 909,
    908, 287, 883, 896, 919, 6, 289, 892,
  ],
);
