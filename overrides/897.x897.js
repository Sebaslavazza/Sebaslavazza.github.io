__d(
  function (g, r, i, a, m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.ListaEspera = function ({ fecha: FE, huecos: HU }) {
        const { center: CK, costs: CS, updateCenter: UC } = (0, h.useCenter)(),
          [OP, SOP] = (0, t.useState)(!1),
          [NF, SNF] = (0, t.useState)(null),
          [Z, PZ] = (0, t.useState)(null),
          LS =
            CK?.lista_espera ??
            (CK?.demo
              ? [
                  { id: "le1", nombre: "Marta Su\xe1rez", telefono: "600111222", tratamiento: "Limpieza facial profunda", dias: [], franja: "cualquiera" },
                  { id: "le2", nombre: "Carmen Ruiz", telefono: "600333444", tratamiento: "Presoterapia", dias: [2, 4], franja: "tarde" },
                  { id: "le3", nombre: "Elena D\xedaz", telefono: "600555666", tratamiento: "Peeling qu\xedmico", dias: [], franja: "manana" },
                ]
              : []),
          DL = ["D", "L", "M", "X", "J", "V", "S"],
          FRJ = { manana: [9, 13, "Ma\xf1ana"], mediodia: [13, 16, "Mediod\xeda"], tarde: [16, 21, "Tarde"] },
          fits = (q, hu) => {
            const hh = +String(hu.start).split(":")[0],
              okD = !(q.dias ?? []).length || q.dias.includes(FE.getDay()),
              okF = !q.franja || "cualquiera" === q.franja || (hh >= FRJ[q.franja][0] && hh < FRJ[q.franja][1]);
            return okD && okF;
          },
          MT = LS.map((q) => {
            const dur = (CS ?? []).find((c9) => c9.label === q.tratamiento)?.duration_min ?? 0;
            return { q, hs: [...new Set((HU ?? []).filter((hu) => fits(q, hu) && (hu.minutes ?? 999) >= dur).map((hu) => hu.start))].sort() };
          }).filter((m9) => m9.hs.length),
          DLL = ["domingo", "lunes", "martes", "mi\xe9rcoles", "jueves", "viernes", "s\xe1bado"],
          save = (nl) => UC({ lista_espera: nl }),
          chip = (on, txt, fn, key) =>
            (0, C.jsx)(
              o.default,
              { onPress: fn, style: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: 999, backgroundColor: on ? x.C.agendaInk : x.C.surface, marginRight: 6, marginTop: 6 }, children: (0, C.jsx)(f.T, { size: 13, w: "bold", color: on ? "#fff" : x.C.text, children: txt }) },
              key,
            ),
          inp = (val, ph, fn, extra) =>
            (0, C.jsx)(d.default, { value: val, onChangeText: fn, placeholder: ph, placeholderTextColor: x.C.muted, style: { marginTop: 8, backgroundColor: x.C.surface, borderRadius: 12, padding: 12, fontSize: 15, color: x.C.text, ...(extra ?? {}) } });
        return (0, C.jsxs)(u.default, {
          children: [
            (0, C.jsx)(o.default, {
              onPress: () => ((0, f.tap)(), SOP(!0)),
              style: { alignSelf: "flex-start", marginTop: 10, flexDirection: "row", alignItems: "center", backgroundColor: MT.length ? x.C.agendaBg : x.C.surface, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
              children: (0, C.jsx)(f.T, {
                w: "semibold",
                size: 13,
                color: MT.length ? x.C.agendaInk : x.C.text,
                children: `Lista de espera \xb7 ${LS.length}${MT.length ? ` \xb7 ${MT.length} encaja${1 === MT.length ? "" : "n"} hoy` : ""} \u203a`,
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: OP,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => (SOP(!1), SNF(null)),
              children: (0, C.jsx)(o.default, {
                onPress: () => (SOP(!1), SNF(null)),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "88%" },
                  children: (0, C.jsxs)(s.default, {
                    keyboardShouldPersistTaps: "handled",
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Lista de espera" }),
                      (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: "Clientas que no encontraron hueco. Cuando quede uno libre que les encaje, av\xedsalas desde aqu\xed. Si tu programa de reservas tiene lista de espera, se sincronizar\xe1 con esta." }),
                      MT.length
                        ? (0, C.jsx)(f.T, { w: "bold", size: 12, color: x.C.agendaInk, style: { marginTop: 16, letterSpacing: 0.5 }, children: `ENCAJAN EN LOS HUECOS DEL ${DLL[FE.getDay()].toUpperCase()}` })
                        : null,
                      ...MT.map(({ q, hs }, k9) =>
                        (0, C.jsxs)(
                          u.default,
                          {
                            style: { marginTop: 8, backgroundColor: "#fff", borderRadius: 14, padding: 12, borderWidth: 1.5, borderColor: x.C.agendaInk },
                            children: [
                              (0, C.jsx)(f.T, { w: "bold", size: 15, children: q.nombre }),
                              (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 2 }, children: `${q.tratamiento} \xb7 huecos: ${hs.join(", ")}` }),
                              (0, C.jsx)(o.default, {
                                onPress: () =>
                                  ((0, f.tap)(),
                                  PZ({
                                    title: "Avisar de un hueco libre",
                                    sub: "Puedes cambiar el texto antes de enviarlo.",
                                    recipients: [{ name: q.nombre, phone: q.telefono, note: q.tratamiento }],
                                    template: `Hola {nombre}, se nos ha quedado libre un hueco el ${DLL[FE.getDay()]} a las ${hs[0]} para ${q.tratamiento}. \xbfTe lo reservamos? Resp\xf3ndenos a este mensaje.`,
                                    leId: q.id,
                                  })),
                                style: { alignSelf: "flex-start", marginTop: 10, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
                                children: (0, C.jsx)(f.T, { w: "bold", size: 13, color: "#fff", children: "Avisar \u203a" }),
                              }),
                            ],
                          },
                          "m" + k9,
                        ),
                      ),
                      (0, C.jsx)(f.T, { w: "bold", size: 12, color: x.C.muted, style: { marginTop: 18, letterSpacing: 0.5 }, children: `EN LISTA (${LS.length})` }),
                      ...LS.map((q, k9) =>
                        (0, C.jsxs)(
                          u.default,
                          {
                            style: { marginTop: 8, backgroundColor: x.C.surface, borderRadius: 14, padding: 12, flexDirection: "row", alignItems: "center" },
                            children: [
                              (0, C.jsxs)(u.default, {
                                style: { flex: 1 },
                                children: [
                                  (0, C.jsx)(f.T, { w: "bold", size: 14, children: q.nombre }),
                                  (0, C.jsx)(f.T, {
                                    size: 12,
                                    color: x.C.muted,
                                    style: { marginTop: 2 },
                                    children: `${q.tratamiento} \xb7 ${(q.dias ?? []).length ? q.dias.map((d9) => DL[d9]).join(" ") : "cualquier d\xeda"} \xb7 ${q.franja && "cualquiera" !== q.franja ? FRJ[q.franja][2].toLowerCase() : "cualquier hora"}`,
                                  }),
                                ],
                              }),
                              (0, C.jsx)(o.default, {
                                onPress: () => ((0, f.tap)(), save(LS.filter((z9) => z9.id !== q.id))),
                                style: { paddingHorizontal: 10, paddingVertical: 6 },
                                children: (0, C.jsx)(f.T, { size: 13, color: x.C.low, children: "Quitar" }),
                              }),
                            ],
                          },
                          "l" + k9,
                        ),
                      ),
                      NF
                        ? (0, C.jsxs)(u.default, {
                            style: { marginTop: 16 },
                            children: [
                              (0, C.jsx)(f.T, { w: "bold", size: 15, children: "A\xf1adir a la lista" }),
                              inp(NF.nombre, "Nombre", (v9) => SNF({ ...NF, nombre: v9 })),
                              inp(NF.telefono, "Tel\xe9fono", (v9) => SNF({ ...NF, telefono: v9 })),
                              inp(NF.tratamiento, "Tratamiento", (v9) => SNF({ ...NF, tratamiento: v9 })),
                              (0, C.jsx)(u.default, {
                                style: { flexDirection: "row", flexWrap: "wrap" },
                                children: (CS ?? [])
                                  .filter((c9) => c9.price)
                                  .slice(0, 6)
                                  .map((c9, k9) => chip(NF.tratamiento === c9.label, c9.label, () => SNF({ ...NF, tratamiento: c9.label }), "t" + k9)),
                              }),
                              (0, C.jsx)(f.T, { size: 13, w: "bold", style: { marginTop: 12 }, children: "D\xedas que le vienen bien" }),
                              (0, C.jsx)(u.default, {
                                style: { flexDirection: "row", flexWrap: "wrap" },
                                children: [1, 2, 3, 4, 5, 6].map((d9) => chip((NF.dias ?? []).includes(d9), DL[d9], () => SNF({ ...NF, dias: (NF.dias ?? []).includes(d9) ? NF.dias.filter((z9) => z9 !== d9) : [...(NF.dias ?? []), d9] }), "d" + d9)),
                              }),
                              (0, C.jsx)(f.T, { size: 13, w: "bold", style: { marginTop: 12 }, children: "Horario" }),
                              (0, C.jsx)(u.default, {
                                style: { flexDirection: "row", flexWrap: "wrap" },
                                children: [["cualquiera", "Cualquiera"], ["manana", "Ma\xf1ana"], ["mediodia", "Mediod\xeda"], ["tarde", "Tarde"]].map(([k9, t9]) => chip((NF.franja ?? "cualquiera") === k9, t9, () => SNF({ ...NF, franja: k9 }), "f" + k9)),
                              }),
                              (0, C.jsx)(o.default, {
                                onPress: () => {
                                  if (!NF.nombre?.trim() || !NF.tratamiento?.trim()) return;
                                  (0, f.tap)();
                                  save([...LS, { ...NF, id: String(Date.now()), alta: new Date().toISOString().slice(0, 10), franja: NF.franja ?? "cualquiera" }]);
                                  SNF(null);
                                },
                                style: { marginTop: 16, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center", opacity: NF.nombre?.trim() && NF.tratamiento?.trim() ? 1 : 0.5 },
                                children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Guardar en la lista" }),
                              }),
                            ],
                          })
                        : (0, C.jsx)(o.default, {
                            onPress: () => ((0, f.tap)(), SNF({ nombre: "", telefono: "", tratamiento: "", dias: [], franja: "cualquiera" })),
                            style: { marginTop: 14, borderWidth: 1.5, borderColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 11, alignItems: "center" },
                            children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: x.C.agendaInk, children: "+ A\xf1adir clienta" }),
                          }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(b.SendSheet, { req: Z, onClose: () => PZ(null), onSent: () => {} }),
          ],
        });
      }),
      (_e.StructuralCard = function ({ idea: e0, style: y }) {
        const j = (0, c.useRouter)(),
          { employees: T, center: CK, updateCenter: UC, costs: CS2, saveService: SVS, setServiceArchived: ARC, equipment: EQ9 } = (0, h.useCenter)(),
          [ED, SED] = (0, t.useState)(null),
          [NV, SNV] = (0, t.useState)(!1),
          [FS, SFS] = (0, t.useState)(null),
          [_, S] = (0, t.useState)(null),
          [k, R] = (0, t.useState)(!1),
          [v, w] = (0, t.useState)(!1),
          [z, P] = (0, t.useState)(null),
          [OI, SOI] = (0, t.useState)(null),
          [CAL, SCAL] = (0, t.useState)(!1),
          [RG, SRG] = (0, t.useState)(!1),
          [PM0, SPM] = (0, t.useState)(null),
          [RH, SRH] = (0, t.useState)(!1),
          [NP, SNP] = (0, t.useState)({}),
          [CPM, SCPM] = (0, t.useState)(!1),
          [DUS, SDUS] = (0, t.useState)(!1),
          [CPS, SCPS] = (0, t.useState)(null),
          [BS, SBS] = (0, t.useState)(!1),
          [HE, SHE] = (0, t.useState)(!1);
        if (!e0) return null;
        const openNov = (tx) => (SNV(!0), R(!1), S(String(tx ?? "").replace(/^Equipo:\s*/, "")));
        const e1 = e0.options && null != OI && e0.options[OI] ? { ...e0, ...e0.options[OI], title: e0.title } : e0;
        const ST = e0.ctx?.st ?? {},
          PH = ST.perHour ?? 50,
          CN = (ST.cancels ?? 0) + (ST.noShows ?? 0),
          ESP = ST.espera ?? ST.leadDays ?? 0,
          EMS = CK?.espera_max_semanas ?? 1,
          EMX = 7 * EMS,
          EMT = 1 === EMS ? "una semana" : `${EMS} semanas`,
          DO = CK?.days_open ?? 6,
          EM = (T ?? []).filter((q) => !q.is_owner && !1 !== q.active && (q.hours_week ?? 0) > 0),
          CH = EM.length ? EM.reduce((a9, q) => a9 + ((q.salary_gross ?? 1300) * (q.payments ?? 14) * (1 + (q.ss_company_pct ?? 31) / 100)) / ((q.hours_week ?? 40) * 52), 0) / EM.length : 13,
          PRD9 = (() => {
            const l9 = (CS2 ?? []).filter((q) => q.price),
              pr = l9.reduce((a9, q) => a9 + q.price, 0);
            return pr ? Math.round((l9.reduce((a9, q) => a9 + (q.material_cost ?? 0) + (q.disposables_cost ?? 0), 0) / pr) * 100) : 20;
          })(),
          AMP = (() => {
            const hDia = (ST.served ?? 0) / (4.3 * DO),
              acu = Math.round(Math.max(0, ESP - EMX) * hDia),
              exc = Math.round(ST.excesoSem ?? 0),
              mg = (1 - PRD9 / 100) * PH,
              hEq = Math.round(EM.length * 1.8),
              cMj = Math.round(20 * 4.33 * CH),
              sem = (hh) => (hh > exc ? Math.ceil(acu / (hh - exc)) : null),
              wEx = sem(hEq),
              wMj = sem(20 + hEq),
              bEx = Math.round(Math.min(hEq, exc + (wEx ? acu / wEx : 0)) * 4.3 * (mg - 1.25 * CH)),
              bExD = Math.round(Math.min(hEq, exc) * 4.3 * (mg - 1.25 * CH)),
              bMj = Math.round(20 * 4.3 * mg - cMj),
              bMjD = Math.round(Math.min(20, exc) * 4.3 * mg - cMj);
            return { hDia, acu, exc, hEq, cMj, wEx, wMj, bEx, bExD, bMj, bMjD, mj: !wEx || wEx > 26 };
          })(),
          PCT = 5,
          HRS = (() => {
            const sl = [...(e0.ctx?.slots ?? [])].sort((a9, b9) => a9.h - b9.h);
            return { ad: sl.filter((q) => q.pct >= 85), md: sl.filter((q) => q.pct >= 65 && q.pct < 85), bd: sl.filter((q) => q.pct < 65) };
          })(),
          TRS = (() => {
            const l9 = (CS2 ?? [])
                .filter((q) => q.price && q.duration_min)
                .map((q) => ({ key: q.service_key, label: q.label, mh: ((q.price - (q.material_cost ?? 0) - (q.disposables_cost ?? 0)) / q.duration_min) * 60 }))
                .sort((a9, b9) => b9.mh - a9.mh),
              n9 = Math.ceil(l9.length / 3);
            return { a: l9.slice(0, n9), b: l9.slice(n9, l9.length - n9), c: l9.slice(l9.length - n9) };
          })(),
          CMP0 = (EQ9 ?? []).flatMap((e9) => (e9.minis ?? []).map((q) => ({ label: `${e9.name} \xb7 ${q.objetivo}`, aparato: e9.name, min: q.min, price: q.precio, objetivo: q.objetivo }))),
          CMP = CMP0.length
            ? CMP0
            : CK?.demo
              ? [
                  { label: "Presoterapia \xb7 piernas cansadas", aparato: "Presoterapia", min: 15, price: 18, objetivo: "piernas cansadas, inflamaci\xf3n, celulitis acuosa" },
                  { label: "Radiofrecuencia \xb7 contorno de ojos", aparato: "Radiofrecuencia", min: 10, price: 20, objetivo: "bolsas, ojeras y flacidez del p\xe1rpado" },
                  { label: "L\xe1ser de diodo \xb7 zona peque\xf1a", aparato: "L\xe1ser de diodo", min: 10, price: 20, objetivo: "bozo, axilas o l\xednea alba" },
                ]
              : [],
          CSEL = CPS ?? CMP.map((q, k9) => k9),
          DRL = (CS2 ?? [])
            .filter((q) => q.duration_min && ST.durRes?.[q.service_key])
            .map((q) => {
              const d9 = ST.durRes[q.service_key],
                res = Math.round(d9.min / d9.n / 5) * 5;
              return { q, res, n: d9.n, gana: (res - q.duration_min) * d9.n };
            })
            .filter((x9) => x9.res - x9.q.duration_min >= 5)
            .sort((a9, b9) => b9.gana - a9.gana),
          MR9 = 1 - PRD9 / 100,
          KF = e0.muestra && ST.fillReal ? ST.fillPct / ST.fillReal : 1,
          EMH = (T ?? [])
            .filter((q) => !1 !== q.active && ST.byEmp?.[q.id])
            .map((q) => {
              const b9 = ST.byEmp[q.id],
                tot = (q.hours_week ?? 40) * 4.33,
                bus = (b9.busy + b9.free ? b9.busy / (b9.busy + b9.free) : 0) * KF * tot,
                occ = tot ? Math.round((bus / tot) * 100) : 0,
                sob = Math.max(0, Math.round(tot - bus / 0.75));
              return { q, tot: Math.round(tot), bus: Math.round(bus), occ, sob, semana: Math.round(sob / 4.33) };
            }),
          VIS = 4.33 / 12,
          ACT = Math.round((ST.served ?? 0) * KF / VIS),
          NEC = Math.round(((ST.possible ?? 0) * 0.75) / VIS),
          FAL = Math.max(0, NEC - ACT),
          CALC = {
            espera: () => CN * 0.5 * PH * MR9,
            adelantado: () => CN * 0.4 * PH * MR9,
            puntaA: () => {
              const sl = e0.ctx?.slots ?? [],
                adH = sl.length ? ((ST.possible ?? 0) * sl.filter((q) => q.pct >= 85).length) / sl.length : 0,
                avg = (l9) => (l9.length ? l9.reduce((a9, q) => a9 + q.mh, 0) / l9.length : 0);
              return adH * ((ST.peakLowMarginPct ?? 0) / 100) * Math.max(0, avg(TRS.a) - avg(TRS.c)) * 0.25;
            },
            huecos: () => (ST.deadH ?? 0) * PH * 0.5 * MR9,
            ampliar: () => Math.max(AMP.bExD, AMP.mj ? AMP.bMjD : 0, 0),
            precios: () => ((ST.served ?? 0) * PH * PCT) / 100,
            rehacer: () => ((ST.served ?? 0) / 3) * PH * 0.1,
            // complemento: el precio extra menos el tiempo de la profesional (el aparato ya est\xe1 pagado)
            flojasC: () => CALC.puntaA() * 0.6,
            recordatorio: () => (ST.served ?? 0) * 0.02 * PH * MR9,
            proxima: () => (ST.served ?? 0) * 0.3 * (0.25 * PH * MR9 - 0.05 * PH),
            bonos: () => (ST.served ?? 0) * 0.05 * PH * MR9,
            base: () => Math.min(FAL * VIS, (ST.served ?? 0) * 0.2) * 0.3 * PH * MR9,
            horasEq: () => EMH.reduce((a9, x9) => a9 + x9.sob, 0) * CH,
            amiga: () => Math.min(FAL, (ST.served ?? 0) * 0.02) * 2 * PH * MR9,
            negocios: () => Math.min(FAL, (ST.served ?? 0) * 0.01) * 2 * PH * MR9,
            comHoras: () => EMH.reduce((a9, x9) => a9 + x9.sob, 0) * 0.3 * PH * MR9 * 0.85,
            ventaCruzada: () => (ST.served ?? 0) * 0.04 * PH * MR9,
            complemento: () => (CMP.length ? (ST.served ?? 0) * 0.08 * Math.max(0, CMP.reduce((a9, q) => a9 + (q.price ?? 0) - (q.min ?? 15) * (CH / 60), 0) / CMP.length) : 0),
            duraciones: () => (DRL.reduce((a9, x9) => a9 + x9.gana, 0) / 60) * PH * 0.5,
            fidelidad: () => (ST.served ?? 0) * 0.05 * 35,
          },
          EST = (e0.options ?? []).map((q) => {
            const v9 = CALC[q.calc]?.();
            return v9 > 0 ? Math.round(v9 / 10) * 10 : null;
          }),
          BEST = EST.reduce((bi, v9, k) => (null != v9 && (bi < 0 || v9 > EST[bi]) ? k : bi), -1),
          PM = PM0 ?? CK?.reglas_horario?.permitidos ?? TRS.a.map((q) => q.key),
          GOAL = ST.hourGoal ?? 50,
          RHL = (CS2 ?? [])
            .filter((q) => q.price && q.duration_min && TRS.c.some((c9) => c9.key === q.service_key))
            .map((q) => {
              const mh = ((q.price - (q.material_cost ?? 0) - (q.disposables_cost ?? 0)) / q.duration_min) * 60;
              return { q, mh, np: Math.ceil(q.price + (Math.max(0, GOAL - mh) * q.duration_min) / 60) };
            }),
          BDH = HRS.bd.length ? HRS.bd : [...(e0.ctx?.slots ?? [])].sort((a9, b9) => a9.pct - b9.pct).slice(0, 2).sort((a9, b9) => a9.h - b9.h),
          hTxt = (arr) => {
            const out = [];
            for (const q of arr) {
              const last = out[out.length - 1];
              last && last[1] === q.h ? (last[1] = q.h + 1) : out.push([q.h, q.h + 1]);
            }
            return out.map(([a9, b9]) => `de ${a9} a ${b9} h`).join(", ") || "ninguna";
          },
          DUR = (() => {
            // duraci\xf3n media ponderada por las citas reales: pesa m\xe1s lo que m\xe1s se reserva
            const l9 = (CS2 ?? []).filter((q) => q.duration_min && !q.archived),
              dr = ST.durRes ?? {},
              w9 = l9.reduce((a9, q) => a9 + (dr[q.service_key]?.n ?? 0), 0);
            if (w9 > 0) return Math.round(l9.reduce((a9, q) => a9 + q.duration_min * (dr[q.service_key]?.n ?? 0), 0) / w9 / 5) * 5;
            return l9.length ? Math.round(l9.reduce((a9, q) => a9 + q.duration_min, 0) / l9.length / 5) * 5 : 45;
          })(),
          PRD = (() => {
            const l9 = (CS2 ?? []).filter((q) => q.price),
              pr = l9.reduce((a9, q) => a9 + q.price, 0);
            return pr ? Math.round((l9.reduce((a9, q) => a9 + (q.material_cost ?? 0) + (q.disposables_cost ?? 0), 0) / pr) * 100) : 20;
          })(),
          e = e1.message_template
            ? {
                ...e1,
                message_template: e1.message_template
                  .replace("{duracion}", String(DUR))
                  .replace("{horasAD}", hTxt(HRS.ad))
                  .replace("{tipoA}", TRS.a.map((q) => q.label).join(", ").toLowerCase() || "los de m\xe1s margen")
                  .replace("{tipoC}", TRS.c.map((q) => q.label).join(", ").toLowerCase() || "los de menos margen")
                  .replace("{horasBD}", hTxt(BDH)),
              }
            : e1,
          DETX = {
            rehacer: `Tus tratamientos C (${TRS.c.map((q) => q.label).join(", ").toLowerCase() || "los de menos margen"}): c\xe1mbiales el nombre y los pasos y s\xfabeles el precio, recalcula sus costes o quita el que no deje nada.`,
            precios: `Te recomendamos un ${PCT} %: con tanta demanda, una subida peque\xf1a no te hace perder clientas. T\xfa decides cu\xe1nto.` };
        const O = e.action_kind ?? (e.target ? "ir" : e.message_template ? "difusion" : null),
          FV = (CK?.franjas_ventaja ?? [])[0] ?? null,
          DN = ["domingo", "lunes", "martes", "mi\xe9rcoles", "jueves", "viernes", "s\xe1bado"],
          DL = ["D", "L", "M", "X", "J", "V", "S"],
          FR = [
            ["ma\xf1ana", "Ma\xf1ana", 9, 13],
            ["mediodia", "Mediod\xeda", 13, 16],
            ["tarde", "Tarde", 16, 20],
          ],
          SL = (() => {
            const m9 = new Map((e.ctx?.slots ?? []).map((q) => [q.h, q.pct])),
              out = [];
            for (const [h9, p9] of [...m9].sort((a9, b9) => a9[0] - b9[0]))
              m9.has(h9 + 1) && out.push({ desde: h9, hasta: h9 + 2, pct: (p9 + m9.get(h9 + 1)) / 2 });
            return out.length ? out : FR.map((f) => ({ desde: f[2], hasta: f[3], pct: null }));
          })(),
          DY = (e.ctx?.days ?? []).filter((q) => q.d > 0),
          openF = () => {
            if (FV) return void SFS({ ...FV, ventanas: FV.ventanas ?? [], bono: Math.max(10, FV.bono) });
            const ws = [...SL].filter((q) => null != q.pct).sort((a9, b9) => a9.pct - b9.pct),
              w1 = ws[0] ?? SL[SL.length - 1],
              w2 = ws.find((q) => (q.hasta <= w1.desde || q.desde >= w1.hasta) && q.pct - w1.pct <= 5),
              ds = [...DY].sort((a9, b9) => a9.pct - b9.pct),
              d2 = ds[1] && ds[1].pct - ds[0].pct <= 5 ? [ds[0].d, ds[1].d] : ds[0] ? [ds[0].d] : [2];
            SFS({ dias: d2.sort(), ventanas: [w1, w2].filter(Boolean).map((q) => ({ desde: q.desde, hasta: q.hasta })), bono: 10, horas: 4 });
          },
          isDone = v || ("franja" === O && !!FV);
        return (0, C.jsxs)(u.default, {
          style: [{ backgroundColor: x.C.agendaBg, borderRadius: 16, padding: 14 }, y],
          children: [
            (0, C.jsx)(f.T, {
              w: "bold",
              size: 11,
              color: x.C.agendaInk,
              style: { letterSpacing: 0.6 },
              children: "IDEA DE CAMBIO DE FONDO",
            }),
            e0.muestra ? (0, C.jsx)(f.T, { size: 10, color: x.C.muted, style: { marginTop: 2, letterSpacing: 0.4 }, children: e0.muestra }) : null,
            (0, C.jsx)(f.T, { w: "bold", size: 16, style: { marginTop: 6 }, children: e.title }),
            e0.why ? (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: e0.why }) : null,
            (0, C.jsx)(f.T, { size: 14, w: e0.options ? "bold" : void 0, style: { marginTop: e0.options ? 10 : 4, lineHeight: 20 }, children: e0.action }),
            ...(e0.options ?? [])
              .map((op, k) => [op, k])
              .sort((a9, b9) => (EST[b9[1]] ?? 0) - (EST[a9[1]] ?? 0))
              .slice(0, 3)
              .map(([op, k]) =>
              (0, C.jsxs)(
                o.default,
                {
                  onPress: () => ((0, f.tap)(), SOI(OI === k ? null : k), w(!1), SED(null)),
                  style: {
                    flexDirection: "row",
                    marginTop: 8,
                    padding: 10,
                    borderRadius: 12,
                    backgroundColor: OI === k || BEST === k ? "#fff" : "rgba(255,255,255,0.55)",
                    borderWidth: 1.5,
                    borderColor: OI === k ? x.C.agendaInk : BEST === k ? x.C.up : "transparent",
                  },
                  children: [
                    (0, C.jsx)(f.T, { w: "bold", size: 14, color: x.C.agendaInk, style: { width: 22 }, children: OI === k ? "\u2713" : "\u25cb" }),
                    (0, C.jsxs)(u.default, {
                      style: { flex: 1 },
                      children: [
                        BEST === k ? (0, C.jsx)(f.T, { w: "bold", size: 10, color: x.C.up, style: { letterSpacing: 0.5, marginBottom: 2 }, children: "RECOMENDADA CON TUS DATOS" }) : null,
                        (0, C.jsx)(f.T, { size: 14, w: OI === k || BEST === k ? "bold" : void 0, children: op.label }),
                        null != EST[k] ? (0, C.jsxs)(f.T, { size: 12, w: "bold", color: x.C.up, style: { marginTop: 2 }, children: ["+", (0, b9.eur)(EST[k]), " de margen al mes"] }) : null,
                        (op.detail || DETX[op.calc]) && OI === k ? (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 3, lineHeight: 17 }, children: op.detail ?? DETX[op.calc] }) : null,
                      ],
                    }),
                  ],
                },
                "op" + k,
              ),
            ),
            e0.after_note ? (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 10, lineHeight: 17 }, children: e0.after_note }) : null,
            O && e.button_label
              ? (0, C.jsx)(o.default, {
                  onPress: async () => {
                    if (((0, f.tap)(), "franja" === O)) return void openF();
                    if ("calculo" === O) return void SCAL(!0);
                    if ("reglas" === O) return void SRG(!0);
                    if ("rehacer" === O) return void SRH(!0);
                    if ("base" === O) return void SBS(!0);
                    if ("horasEq" === O) return void SHE(!0);
                    if ("franjasMargen" === O) {
                      await UC({
                        reglas_horario: {
                          ...(CK?.reglas_horario ?? {}),
                          ad: HRS.ad.map((q) => q.h),
                          bd: BDH.map((q) => q.h),
                          permitidos: CK?.reglas_horario?.permitidos ?? TRS.a.map((q) => q.key),
                          c: CK?.reglas_horario?.c ?? [...TRS.b, ...TRS.c].map((q) => q.key),
                          paraBD: TRS.c.map((q) => q.key),
                        },
                      });
                      const t9 = T.filter((q) => !q.is_owner && !1 !== q.active);
                      return void (openNov(e.message_template), w(!0));
                    }
                    if ("complemento" === O) return void SCPM(!0);
                    if ("duraciones" === O) return void SDUS(!0);
                    if ("ir" === O && e.target) j.push(e.target);
                    else {
                      if ("equipo" === O) return void openNov(ED ?? e.message_template ?? "");
                      (R(!1), S(ED ?? e.message_template ?? ""));
                    }
                  },
                  style: {
                    alignSelf: "flex-start",
                    marginTop: 12,
                    backgroundColor: isDone ? x.C.upBg : x.C.agendaInk,
                    borderRadius: 999,
                    paddingHorizontal: 16,
                    paddingVertical: 9,
                  },
                  children: (0, C.jsx)(f.T, {
                    w: "bold",
                    size: 13,
                    color: isDone ? x.C.up : "#fff",
                    children: isDone ? ("franja" === O ? "En tu agenda \u2713 \xb7 Modificar" : "Hecho \u2713 \xb7 Modificar") : `${e.button_label} \u203a`,
                  }),
                })
              : null,
            (0, C.jsx)(l.default, {
              visible: CPM,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SCPM(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SCPM(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "88%" },
                  children: (0, C.jsxs)(s.default, {
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Complementos de 10\u201315 min" }),
                      (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: "Mini-servicios con aparato para algo concreto que a la clienta le interese. El equipo los ofrece al terminar su tratamiento, sin insistir y solo si la agenda deja ese tiempo libre." }),
                      (0, C.jsx)(f.T, { size: 13, w: "bold", style: { marginTop: 10 }, children: "Marca los que quieres que ofrezca el equipo:" }),
                      ...CMP.map((q, k9) =>
                        (0, C.jsxs)(
                          o.default,
                          {
                            onPress: () => ((0, f.tap)(), SCPS(CSEL.includes(k9) ? CSEL.filter((z9) => z9 !== k9) : [...CSEL, k9])),
                            style: { marginTop: 8, backgroundColor: CSEL.includes(k9) ? "#fff" : x.C.surface, borderRadius: 14, padding: 12, borderWidth: 1.5, borderColor: CSEL.includes(k9) ? x.C.agendaInk : "transparent", flexDirection: "row", gap: 10 },
                            children: [
                              (0, C.jsx)(f.T, { w: "bold", size: 14, color: x.C.agendaInk, children: CSEL.includes(k9) ? "\u2713" : "\u25cb" }),
                              (0, C.jsxs)(u.default, {
                                style: { flex: 1 },
                                children: [
                                  (0, C.jsx)(f.T, { w: "bold", size: 15, children: `${q.aparato} \xb7 ${q.min} min \xb7 ${(0, b9.eur)(q.price ?? 0)} extra` }),
                                  (0, C.jsx)(f.T, { size: 13, style: { marginTop: 3 }, children: `Para: ${q.objetivo}` }),
                                ],
                              }),
                            ],
                          },
                          "cp" + k9,
                        ),
                      ),
                      CMP.length ? null : (0, C.jsx)(f.T, { size: 14, style: { marginTop: 14, lineHeight: 20 }, children: "A\xfan no tienes mini-servicios. Cr\xe9alos en Mi centro \u203a Aparatolog\xeda, en cada aparato: \xabMini-servicios de 10\u201315 min\xbb." }),
                      (0, C.jsx)(o.default, {
                        onPress: () => {
                          (0, f.tap)();
                          if (!CMP.length) return void (SCPM(!1), j.push("/aparatos"));
                          SCPM(!1);
                          const t9 = T.filter((q) => !q.is_owner && !1 !== q.active);
                          openNov(`Equipo: tenemos complementos de aparatolog\xeda para ofrecer al terminar el tratamiento, solo si a la clienta le interesa y la agenda deja ese tiempo:\n${CMP.filter((q, k9) => CSEL.includes(k9)).map((q) => `- ${q.aparato} (${q.min} min, ${(0, b9.eur)(q.price ?? 0)} extra): ${q.objetivo}.`).join("\n")}\nSi la clienta os comenta algo de esto, contadle que lo tenemos. Sin insistir.`);
                          w(!0);
                        },
                        style: { marginTop: 16, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
                        children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: CMP.length ? "Activar" : "Ir a Aparatolog\xeda" }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: DUS,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SDUS(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SDUS(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "88%" },
                  children: (0, C.jsxs)(s.default, {
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Duraciones de tus tratamientos" }),
                      (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: "Comparamos lo que se reserva en la agenda con lo que dura en tu escandallo (que ya incluye entrada y salida)." }),
                      ...DRL.map((x9, k9) =>
                        (0, C.jsxs)(u.default, {
                          style: { marginTop: 10, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 },
                          children: [
                            (0, C.jsx)(f.T, { w: "bold", size: 15, children: x9.q.label }),
                            (0, C.jsx)(f.T, { size: 13, style: { marginTop: 3 }, children: `Se reserva en ${x9.res} min y dura ${x9.q.duration_min} min` }),
                            (0, C.jsx)(f.T, { size: 13, w: "bold", color: x.C.up, style: { marginTop: 2 }, children: `Recuperas ${x9.res - x9.q.duration_min} min por cita: ${Math.round(x9.gana / 60)} h al mes` }),
                          ],
                        }, "du" + k9),
                      ),
                      DRL.length ? null : (0, C.jsx)(f.T, { size: 14, style: { marginTop: 14 }, children: "Tus tratamientos se reservan con su duraci\xf3n real." }),
                      DRL.length ? (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 12, lineHeight: 17 }, children: "Cambia tambi\xe9n la duraci\xf3n en tu programa de reservas para que las nuevas citas se den con el tiempo justo." }) : null,
                      DRL.length
                        ? (0, C.jsx)(o.default, {
                            onPress: () => {
                              (0, f.tap)();
                              SDUS(!1);
                              const t9 = T.filter((q) => !q.is_owner && !1 !== q.active);
                              openNov(`Equipo: a partir de hoy reservamos estos tratamientos con su duraci\xf3n real (ya incluye entrada y salida):\n${DRL.map((x9) => `- ${x9.q.label}: ${x9.q.duration_min} min`).join("\n")}\nAs\xed cabe alguna cita m\xe1s cada d\xeda.`);
                              w(!0);
                            },
                            style: { marginTop: 16, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
                            children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Activar" }),
                          })
                        : null,
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: BS,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SBS(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SBS(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "88%" },
                  children: (0, C.jsxs)(s.default, {
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Tu base de clientas" }),
                      (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: "Rentia no capta clientas nuevas: lo que hace es mover tu base. Este c\xe1lculo te dice si con tu base te basta o necesitas captaci\xf3n." }),
                      (0, C.jsxs)(u.default, { style: { marginTop: 10, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 }, children: [(0, C.jsx)(f.T, { w: "bold", size: 14, children: "Clientas activas" }), (0, C.jsx)(f.T, { size: 13, style: { marginTop: 3, lineHeight: 19 }, children: `Unas ${ACT} clientas vienen de media una vez cada 6 semanas.` })] }),
                      (0, C.jsxs)(u.default, { style: { marginTop: 10, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 }, children: [(0, C.jsx)(f.T, { w: "bold", size: 14, children: "Las que necesitas" }), (0, C.jsx)(f.T, { size: 13, style: { marginTop: 3, lineHeight: 19 }, children: `Para llenar tu agenda al 75 % necesitas unas ${NEC} clientas activas.` })] }),
                      (0, C.jsxs)(u.default, { style: { marginTop: 10, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 }, children: [(0, C.jsx)(f.T, { w: "bold", size: 14, children: FAL > 0 ? "Te faltan clientas" : "Tu base te alcanza" }), (0, C.jsx)(f.T, { size: 13, style: { marginTop: 3, lineHeight: 19 }, children: FAL > 0 ? `Te faltan unas ${FAL}. Primero recupera a las que no vienen: Rentia te las propone cada martes en Clientas. Si aun as\xed no llegas, necesitas una campa\xf1a de captaci\xf3n, y eso ya es trabajo de un CRM.` : "Con tu base puedes llenar la agenda: el problema es que no vuelven. Refuerza la pr\xf3xima cita y los bonos." })] }),
                      (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 10, lineHeight: 17 }, children: "Con tus clientas reales (programa de reservas conectado) el c\xe1lculo usa cu\xe1ntas vienen de verdad y cada cu\xe1nto." }),
                      (0, C.jsx)(o.default, {
                        onPress: () => (SBS(!1), w(!0)),
                        style: { marginTop: 16, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
                        children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Entendido" }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: HE,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SHE(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SHE(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "88%" },
                  children: (0, C.jsxs)(s.default, {
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Horas del equipo y agenda real" }),
                      (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: "Horas de trabajo de cada persona este mes frente a las horas con citas. Lo sano es estar ocupada al 75 %." }),
                      ...EMH.map((x9, k9) =>
                        (0, C.jsxs)(u.default, {
                          style: { marginTop: 10, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 },
                          children: [
                            (0, C.jsx)(f.T, { w: "bold", size: 15, children: x9.q.name }),
                            (0, C.jsx)(f.T, { size: 13, style: { marginTop: 3 }, children: `${x9.tot} h de trabajo \xb7 ${x9.bus} h con citas \xb7 ocupada al ${x9.occ} %` }),
                            x9.semana > 0
                              ? (0, C.jsx)(f.T, { size: 13, w: "bold", color: x.C.agendaInk, style: { marginTop: 2 }, children: `Le sobran unas ${x9.semana} h a la semana: ${(0, b9.eur)(Math.round(x9.sob * CH))} al mes` })
                              : (0, C.jsx)(f.T, { size: 13, color: x.C.up, style: { marginTop: 2 }, children: "Sus horas se ajustan a la agenda." }),
                          ],
                        }, "he" + k9),
                      ),
                      (() => {
                        const hs9 = EMH.reduce((a9, x9) => a9 + x9.semana, 0),
                          pj = Math.round((hs9 / 40) * 10) / 10;
                        return (0, C.jsxs)(u.default, {
                          style: { marginTop: 12, backgroundColor: "#fff", borderRadius: 14, padding: 12, borderWidth: 1.5, borderColor: x.C.agendaInk },
                          children: [
                            (0, C.jsx)(f.T, { w: "bold", size: 14, children: "\xbfSobra una persona?" }),
                            (0, C.jsx)(f.T, {
                              size: 13,
                              style: { marginTop: 3, lineHeight: 19 },
                              children: `Las horas libres de tu equipo suman unas ${hs9} h a la semana: ${pj >= 1 ? pj < 1.5 ? "equivalen a una persona a jornada completa" : `equivalen a ${String(pj).replace(".", ",")} personas a jornada completa` : pj >= 0.5 ? "equivalen a una persona a media jornada" : "no llegan a media jornada"}. Antes de decidir nada, prueba a llenarlas con la comisi\xf3n extra.`,
                            }),
                          ],
                        });
                      })(),
                      (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 12, lineHeight: 17 }, children: "Si varias trabajan solo en las horas m\xe1s pedidas y nadie cubre las flojas, el problema es de reparto de horarios, no de horas." }),
                      (0, C.jsx)(f.T, { w: "bold", size: 14, style: { marginTop: 14 }, children: `Comisi\xf3n propuesta: ${(0, b9.eur)(Math.max(3, Math.round(PH * 0.1)))} por cada hora libre que llene ella misma` }),
                      (0, C.jsx)(o.default, {
                        onPress: () => (SHE(!1), openNov(`Desde este mes, por cada hora libre de vuestra agenda que llen\xe9is vosotras (pr\xf3xima cita, bono o una clienta que traig\xe1is) cobr\xe1is ${(0, b9.eur)(Math.max(3, Math.round(PH * 0.1)))} extra.`)),
                        style: { marginTop: 12, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
                        children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Activar la comisi\xf3n" }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: RH,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SRH(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SRH(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "88%" },
                  children: (0, C.jsxs)(s.default, {
                    keyboardShouldPersistTaps: "handled",
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Tus tratamientos de poco margen" }),
                      (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: `Tu objetivo es que cada hora te deje ${(0, b9.eur)(GOAL)}. Este es el precio que necesitar\xeda cada uno para llegar. Si lo subes, c\xe1mbiale tambi\xe9n el nombre y los pasos para que la clienta lo vea como un tratamiento nuevo.` }),
                      ...RHL.map(({ q, mh, np }) =>
                        (0, C.jsxs)(
                          u.default,
                          {
                            style: { marginTop: 10, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 },
                            children: [
                              (0, C.jsx)(f.T, { w: "bold", size: 15, children: q.label }),
                              (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 2 }, children: `Ahora ${(0, b9.eur)(q.price)} \xb7 te deja ${(0, b9.eur)(Math.round(mh))}/h \xb7 para llegar: ${(0, b9.eur)(np)}` }),
                              (0, C.jsxs)(u.default, {
                                style: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8 },
                                children: [
                                  (0, C.jsx)(d.default, {
                                    value: String(NP[q.service_key] ?? np),
                                    onChangeText: (v9) => SNP({ ...NP, [q.service_key]: v9.replace(/[^0-9.,]/g, "") }),
                                    keyboardType: "decimal-pad",
                                    style: { width: 80, backgroundColor: "#fff", borderRadius: 10, padding: 8, fontSize: 15, color: x.C.text },
                                  }),
                                  (0, C.jsx)(f.T, { size: 14, children: "\u20ac" }),
                                  (0, C.jsx)(o.default, {
                                    onPress: async () => {
                                      (0, f.tap)();
                                      const pr9 = Number(String(NP[q.service_key] ?? np).replace(",", "."));
                                      pr9 > 0 && (await SVS({ ...q, price: pr9 }), SNP({ ...NP, [q.service_key]: "\u2713" }));
                                    },
                                    style: { backgroundColor: x.C.agendaInk, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
                                    children: (0, C.jsx)(f.T, { w: "bold", size: 13, color: "#fff", children: "Guardar precio" }),
                                  }),
                                  (0, C.jsx)(o.default, {
                                    onPress: async () => ((0, f.tap)(), await ARC(q.service_key, !0)),
                                    style: { paddingHorizontal: 8, paddingVertical: 7 },
                                    children: (0, C.jsx)(f.T, { size: 13, color: x.C.low, children: "Quitar" }),
                                  }),
                                ],
                              }),
                            ],
                          },
                          q.service_key,
                        ),
                      ),
                      RHL.length ? null : (0, C.jsx)(f.T, { size: 14, style: { marginTop: 14 }, children: "Todos tus tratamientos llegan ya al objetivo por hora." }),
                      (0, C.jsx)(o.default, {
                        onPress: () => (SRH(!1), w(!0)),
                        style: { marginTop: 16, borderWidth: 1.5, borderColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 11, alignItems: "center" },
                        children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: x.C.agendaInk, children: "Hecho" }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: RG,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SRG(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SRG(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "88%" },
                  children: (0, C.jsxs)(s.default, {
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Tus horas de alta demanda" }),
                      (0, C.jsx)(f.T, { w: "bold", size: 15, color: x.C.agendaInk, style: { marginTop: 6 }, children: hTxt(HRS.ad) }),
                      (0, C.jsx)(f.T, { size: 13, color: x.C.muted, style: { marginTop: 4, lineHeight: 18 }, children: "Se llenan por encima del 85 %. Marca qu\xe9 tratamientos se pueden reservar en esas horas." }),
                      (0, C.jsx)(u.default, {
                        style: { flexDirection: "row", gap: 6, marginTop: 12 },
                        children: [
                          ["+++", "Alto margen", "Recomendado", TRS.a],
                          ["++", "Margen medio", "Si hay hueco", TRS.b],
                          ["\u2013", "Bajo margen", "Mejor en otras horas", TRS.c],
                        ].map(([m9, t9, s9, l9], k9) =>
                          (0, C.jsxs)(
                            u.default,
                            {
                              style: { flex: 1, backgroundColor: x.C.surface, borderRadius: 14, padding: 8 },
                              children: [
                                (0, C.jsx)(f.T, { w: "bold", size: 16, color: 0 === k9 ? x.C.up : 1 === k9 ? x.C.agendaInk : x.C.low, children: m9 }),
                                (0, C.jsx)(f.T, { w: "bold", size: 12, style: { marginTop: 2 }, children: t9 }),
                                (0, C.jsx)(f.T, { size: 11, color: x.C.muted, style: { marginBottom: 6 }, children: s9 }),
                                ...l9.map((q) => {
                                  const on9 = PM.includes(q.key);
                                  return (0, C.jsx)(
                                    o.default,
                                    {
                                      onPress: () => ((0, f.tap)(), SPM(on9 ? PM.filter((z9) => z9 !== q.key) : [...PM, q.key])),
                                      style: { marginTop: 4, borderRadius: 10, padding: 6, backgroundColor: on9 ? "#fff" : "transparent", borderWidth: 1.5, borderColor: on9 ? x.C.agendaInk : "rgba(0,0,0,0.08)" },
                                      children: (0, C.jsx)(f.T, { size: 11, w: on9 ? "bold" : void 0, children: (on9 ? "\u2713 " : "") + q.label }),
                                    },
                                    q.key,
                                  );
                                }),
                              ],
                            },
                            "col" + k9,
                          ),
                        ),
                      }),
                      (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 12, lineHeight: 17 }, children: "Rentia queda preparada para bloquear las reservas de los tratamientos no marcados en esas horas y te avisa en la agenda si alguna se cuela. Para que el bloqueo funcione, tu programa de reservas tiene que permitir limitar tratamientos por horario; si no lo permite, esta mejora no se podr\xe1 aplicar en tus reservas." }),
                      (0, C.jsx)(o.default, {
                        onPress: async () => {
                          (0, f.tap)();
                          const all9 = [...TRS.a, ...TRS.b, ...TRS.c];
                          await UC({ reglas_horario: { ad: HRS.ad.map((q) => q.h), permitidos: PM, c: all9.filter((q) => !PM.includes(q.key)).map((q) => q.key) } });
                          SRG(!1);
                          const t9 = T.filter((q) => !q.is_owner && !1 !== q.active);
                          openNov(`Equipo: las horas con m\xe1s demanda (${hTxt(HRS.ad)}) se reservan solo para: ${all9.filter((q) => PM.includes(q.key)).map((q) => q.label).join(", ").toLowerCase()}. El resto de tratamientos, en las dem\xe1s horas.`);
                        },
                        style: { marginTop: 16, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center", opacity: PM.length ? 1 : 0.5 },
                        children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Aplicar" }),
                      }),
                      CK?.reglas_horario
                        ? (0, C.jsx)(o.default, {
                            onPress: async () => ((0, f.tap)(), await UC({ reglas_horario: null }), SRG(!1)),
                            style: { marginTop: 10, paddingVertical: 10, alignItems: "center" },
                            children: (0, C.jsx)(f.T, { size: 13, color: x.C.low, children: "Quitar la regla" }),
                          })
                        : null,
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: CAL,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => SCAL(!1),
              children: (0, C.jsx)(o.default, {
                onPress: () => SCAL(!1),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "85%" },
                  children: (0, C.jsxs)(s.default, {
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Ampliar horas: el c\xe1lculo" }),
                      ...[
                        ["1 \xb7 D\xf3nde est\xe1s", `Tus clientas esperan ${ESP} d\xedas: ${Math.max(0, ESP - EMX)} d\xedas m\xe1s de ${EMT}, lo m\xe1ximo que quieres que esperen. Son unas ${AMP.acu} h de citas acumuladas${AMP.exc ? `, y cada semana entran unas ${AMP.exc} h m\xe1s de las que pod\xe9is atender, as\xed que la espera sigue creciendo` : ""}.`],
                        ["2 \xb7 Lo que necesitas", AMP.exc ? `Para que la espera no pase nunca de ${EMT} necesitas siempre ${AMP.exc} h m\xe1s a la semana, y alguna m\xe1s mientras se quitan las ${AMP.acu} h acumuladas.` : `Tus horas ya cubren lo que entra cada semana: solo hay que quitar las ${AMP.acu} h acumuladas. Despu\xe9s la espera se queda en ${EMT}.`],
                        ["3 \xb7 Con horas extra de tu equipo", `Tu equipo puede hacer unas ${AMP.hEq} h extra a la semana (m\xe1ximo legal: 80 h al a\xf1o por persona). ${AMP.wEx ? `La espera baja a ${EMT} en ${AMP.wEx} semanas. Te deja ${(0, b9.eur)(AMP.bEx)} al mes mientras baja y ${(0, b9.eur)(AMP.bExD)} al mes despu\xe9s, pagando la hora extra a ${(0, b9.eur)(Math.round(1.25 * CH))}.` : "No alcanza: no cubre ni lo que entra de m\xe1s cada semana."}`],
                        ...(AMP.mj ? [["4 \xb7 Con una persona a media jornada", `20 h a la semana te cuestan ${(0, b9.eur)(AMP.cMj)} al mes con Seguridad Social. Junto con las horas extra, la espera baja a ${EMT} en ${AMP.wMj ?? "\u2014"} semanas. Te deja ${(0, b9.eur)(AMP.bMj)} al mes mientras baja y ${(0, b9.eur)(AMP.bMjD)} al mes despu\xe9s.`]] : []),
                      ].map(([h9, t9], k9) =>
                        (0, C.jsxs)(u.default, { style: { marginTop: 14, backgroundColor: x.C.surface, borderRadius: 14, padding: 12 }, children: [(0, C.jsx)(f.T, { w: "bold", size: 14, children: h9 }), (0, C.jsx)(f.T, { size: 13, style: { marginTop: 4, lineHeight: 19 }, children: t9 })] }, "c" + k9),
                      ),
                      (0, C.jsx)(f.T, {
                        size: 13,
                        w: "bold",
                        style: { marginTop: 14 },
                        children: AMP.mj
                          ? AMP.bMjD < 0
                            ? `Contrata a media jornada solo hasta bajar la espera (unas ${AMP.wMj} semanas): despu\xe9s ya no la llenar\xedas y te costar\xeda dinero.`
                            : "Te sale mejor sumar una persona a media jornada de forma fija."
                          : "Con horas extra del equipo es suficiente.",
                      }),
                      (0, C.jsx)(o.default, {
                        onPress: () => (SCAL(!1), w(!0)),
                        style: { marginTop: 16, backgroundColor: x.C.agendaInk, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
                        children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Entendido" }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(l.default, {
              visible: null != _,
              transparent: !0,
              animationType: "slide",
              onRequestClose: () => (NV || SED(_), SNV(!1), S(null)),
              children: (0, C.jsx)(o.default, {
                onPress: () => (NV || SED(_), SNV(!1), S(null)),
                style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                children: (0, C.jsx)(o.default, {
                  onPress: () => {},
                  style: {
                    backgroundColor: x.C.bg,
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                    padding: 20,
                    paddingBottom: 34,
                    maxHeight: "85%",
                  },
                  children: (0, C.jsxs)(s.default, {
                    keyboardShouldPersistTaps: "handled",
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 18, children: NV ? "Novedad para tu equipo" : e.button_label }),
                      (0, C.jsx)(f.T, {
                        size: 13,
                        color: x.C.muted,
                        style: { marginTop: 4 },
                        children:
                          NV
                            ? "Al activarla, entra en las \xabNovedades del centro\xbb del pr\xf3ximo mensaje semanal a tu equipo. Cambia lo que necesites."
                            : e.sheet_sub
                            ? e.sheet_sub
                            : "copiar" === O
                            ? "Cambia lo que necesites y p\xe9galo en tu programa de agenda."
                            : "Cambia lo que necesites y env\xedalo a tu lista de difusi\xf3n, estados o redes.",
                      }),
                      (0, C.jsx)(d.default, {
                        value: _ ?? "",
                        onChangeText: S,
                        multiline: !0,
                        style: {
                          marginTop: 12,
                          minHeight: 120,
                          backgroundColor: x.C.surface,
                          borderRadius: 14,
                          padding: 12,
                          fontSize: 15,
                          color: x.C.text,
                          textAlignVertical: "top",
                        },
                      }),
                      (0, C.jsxs)(u.default, {
                        style: { flexDirection: "row", gap: 8, marginTop: 14 },
                        children: [
                          NV
                            ? (0, C.jsx)(o.default, {
                                onPress: async () => {
                                  (0, f.tap)();
                                  const d9 = new Date(),
                                    iso9 = `${d9.getFullYear()}-${String(d9.getMonth() + 1).padStart(2, "0")}-${String(d9.getDate()).padStart(2, "0")}`;
                                  await UC({ novedades: [...(CK?.novedades ?? []), { fecha: iso9, texto: (_ ?? "").trim() }] });
                                  w(!0), SNV(!1), S(null);
                                },
                                style: { flex: 1, backgroundColor: x.C.brand, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
                                children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Activar" }),
                              })
                            : "copiar" !== O
                            ? (0, C.jsx)(o.default, {
                                onPress: () => {
                                  ((0, f.tap)(), n.default.openURL("https://wa.me/?text=" + encodeURIComponent(_ ?? "")), w(!0), SED(_), S(null));
                                },
                                style: {
                                  flex: 1,
                                  backgroundColor: x.C.brand,
                                  borderRadius: 999,
                                  paddingVertical: 12,
                                  alignItems: "center",
                                },
                                children: (0, C.jsx)(f.T, { w: "bold", size: 14, color: "#fff", children: "Enviar por WhatsApp" }),
                              })
                            : null,
                          NV ? null : (0, C.jsx)(o.default, {
                            onPress: async () => {
                              (0, f.tap)();
                              try {
                                (await p.setStringAsync(_ ?? ""), R(!0), w(!0));
                              } catch {}
                            },
                            style: {
                              flex: 1,
                              backgroundColor: "copiar" === O ? x.C.brand : x.C.surface,
                              borderRadius: 999,
                              paddingVertical: 12,
                              alignItems: "center",
                            },
                            children: (0, C.jsx)(f.T, {
                              w: "bold",
                              size: 14,
                              color: "copiar" === O ? "#fff" : x.C.text,
                              children: k ? "Copiado \u2713" : "Copiar texto",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, C.jsx)(b.SendSheet, { req: z, onClose: () => P(null), onSent: () => w(!0) }),
            (() => {
              if (!FS) return null;
              const ph = e.ctx?.perHour ?? 45,
                gana = Math.max(0, Math.round(FS.horas * (ph - FS.bono) * 4.3)),
                cost = Math.round(FS.horas * FS.bono * 4.3),
                set = (o9) => SFS((q) => ({ ...q, ...o9 })),
                chip = (on, label, press, k) =>
                  (0, C.jsx)(
                    o.default,
                    {
                      onPress: press,
                      style: {
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        borderRadius: 999,
                        minWidth: 40,
                        alignItems: "center",
                        backgroundColor: on ? x.C.brand : x.C.surface,
                      },
                      children: (0, C.jsx)(f.T, { w: "semibold", size: 13, color: on ? "#fff" : x.C.text, children: label }),
                    },
                    k,
                  ),
                step = (val, d, fmt, min, max, k) =>
                  (0, C.jsxs)(
                    u.default,
                    {
                      style: { flexDirection: "row", alignItems: "center", gap: 10 },
                      children: [
                        chip(!1, "\u2212", () => set({ [k]: Math.max(min, val - d) }), "m"),
                        (0, C.jsx)(f.T, { w: "bold", size: 16, style: { minWidth: 56, textAlign: "center" }, children: fmt(val) }),
                        chip(!1, "+", () => set({ [k]: Math.min(max, val + d) }), "p"),
                      ],
                    },
                  ),
                lbl = (t9, s9) =>
                  (0, C.jsxs)(u.default, {
                    style: { marginTop: 16, marginBottom: 8 },
                    children: [
                      (0, C.jsx)(f.T, { w: "bold", size: 14, children: t9 }),
                      s9 ? (0, C.jsx)(f.T, { size: 12, color: x.C.muted, style: { marginTop: 1 }, children: s9 }) : null,
                    ],
                  });
              return (0, C.jsx)(l.default, {
                visible: !0,
                transparent: !0,
                animationType: "slide",
                onRequestClose: () => SFS(null),
                children: (0, C.jsx)(o.default, {
                  onPress: () => SFS(null),
                  style: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
                  children: (0, C.jsx)(o.default, {
                    onPress: () => {},
                    style: { backgroundColor: x.C.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34, maxHeight: "90%" },
                    children: (0, C.jsxs)(s.default, {
                      children: [
                        (0, C.jsx)(f.T, { w: "bold", size: 18, children: "Franja con ventaja" }),
                        (0, C.jsx)(f.T, {
                          size: 13,
                          color: x.C.muted,
                          style: { marginTop: 4, lineHeight: 18 },
                          children: "Un horario fijo en el que tus clientas tienen siempre una bonificaci\xf3n. Decide si te compensa: se marca en tu agenda y puedes cambiarlo o quitarlo cuando quieras.",
                        }),
                        lbl("D\xedas"),
                        (0, C.jsx)(u.default, {
                          style: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
                          children: [1, 2, 3, 4, 5, 6].map((d9) =>
                            chip(FS.dias.includes(d9), DL[d9] + ((q) => (q ? ` ${Math.round(q.pct)} %` : ""))(DY.find((q) => q.d === d9)), () => set({ dias: FS.dias.includes(d9) ? FS.dias.filter((q) => q !== d9) : [...FS.dias, d9].sort() }), d9),
                          ),
                        }),
                        lbl("Horario", "Una franja, o dos si est\xe1n igual de vac\xedas. Entre par\xe9ntesis, lo llena que est\xe1 hoy"),
                        (0, C.jsx)(u.default, {
                          style: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
                          children: SL.map((w9) => {
                            const on = FS.ventanas.some((q) => q.desde === w9.desde),
                              clash = (q) => q.desde < w9.hasta && w9.desde < q.hasta && q.desde !== w9.desde;
                            return chip(
                              on,
                              `${w9.desde}\u2013${w9.hasta} h${null == w9.pct ? "" : ` (${Math.round(w9.pct)} %)`}`,
                              () =>
                                set({
                                  ventanas: on
                                    ? FS.ventanas.filter((q) => q.desde !== w9.desde)
                                    : [...FS.ventanas.filter((q) => !clash(q)), { desde: w9.desde, hasta: w9.hasta }].slice(-2),
                                }),
                              w9.desde,
                            );
                          }),
                        }),
                        lbl("Bonificaci\xf3n fija por cita", "En euros, que la clienta lo entiende mejor que un %"),
                        step(FS.bono, 5, (q) => `${q} \u20ac`, 10, 50, "bono"),
                        (0, C.jsx)(f.T, {
                          size: 12,
                          color: x.C.muted,
                          style: { marginTop: 6, lineHeight: 17 },
                          children: `Solo en tratamientos desde ${Math.ceil(FS.bono / 0.15)} \u20ac, para que la bonificaci\xf3n no pase del 15 % del precio. M\xednimo 10 \u20ac.`,
                        }),
                        lbl("Horas que esperas llenar a la semana"),
                        step(FS.horas, 1, (q) => `${q} h`, 1, 20, "horas"),
                        (0, C.jsxs)(u.default, {
                          style: { marginTop: 16, backgroundColor: x.C.surface, borderRadius: 14, padding: 14 },
                          children: [
                            (0, C.jsx)(f.T, { size: 13, color: x.C.muted, children: "Cu\xe1nto te aportar\xeda al mes" }),
                            (0, C.jsxs)(f.T, { w: "bold", size: 24, color: gana > 0 ? x.C.up : x.C.low, style: { marginTop: 2 }, children: ["+", gana, " \u20ac"] }),
                            (0, C.jsx)(f.T, {
                              size: 12,
                              color: x.C.muted,
                              style: { marginTop: 4, lineHeight: 17 },
                              children: `${FS.horas} h a la semana \xd7 ${Math.round(ph)} \u20ac/h que factura tu agenda, menos ${cost} \u20ac de bonificaciones al mes. Son horas que hoy est\xe1n vac\xedas.`,
                            }),
                          ],
                        }),
                        (0, C.jsx)(o.default, {
                          disabled: !FS.dias.length || !FS.ventanas.length,
                          onPress: async () => {
                            (0, f.tap)();
                            try {
                              await UC({ franjas_ventaja: [{ dias: FS.dias, ventanas: FS.ventanas, bono: FS.bono, horas: FS.horas, desde_precio: Math.ceil(FS.bono / 0.15) }] });
                            } catch {}
                            (w(!0), SFS(null));
                          },
                          style: {
                            marginTop: 18,
                            backgroundColor: FS.dias.length && FS.ventanas.length ? x.C.brand : x.C.line,
                            borderRadius: 999,
                            paddingVertical: 13,
                            alignItems: "center",
                          },
                          children: (0, C.jsx)(f.T, { w: "bold", size: 15, color: "#fff", children: FV ? "Guardar cambios" : "A\xf1adir a mi agenda" }),
                        }),
                        FV
                          ? (0, C.jsx)(o.default, {
                              onPress: async () => {
                                (0, f.tap)();
                                try {
                                  await UC({ franjas_ventaja: [] });
                                } catch {}
                                (w(!1), SFS(null));
                              },
                              style: { marginTop: 10, paddingVertical: 10, alignItems: "center" },
                              children: (0, C.jsx)(f.T, { w: "semibold", size: 14, color: x.C.low, children: "Quitar la franja" }),
                            })
                          : null,
                      ],
                    }),
                  }),
                }),
              });
            })(),
          ],
        });
      }));
    var t = r(_d[0]),
      n = e(r(_d[1])),
      l = e(r(_d[2])),
      o = e(r(_d[3])),
      s = e(r(_d[4])),
      d = e(r(_d[5])),
      u = e(r(_d[6])),
      c = r(_d[7]),
      p = (function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        return (
          e &&
            Object.keys(e).forEach(function (n) {
              if ("default" !== n) {
                var l = Object.getOwnPropertyDescriptor(e, n);
                Object.defineProperty(
                  t,
                  n,
                  l.get
                    ? l
                    : {
                        enumerable: !0,
                        get: function () {
                          return e[n];
                        },
                      },
                );
              }
            }),
          (t.default = e),
          t
        );
      })(r(_d[8])),
      f = r(_d[9]),
      b = r(_d[10]),
      h = r(_d[11]),
      x = r(_d[12]),
      C = r(_d[13]),
      b9 = r(_d[14]);
  },
  897,
  [11, 457, 470, 194, 118, 289, 26, 298, 898, 296, 907, 866, 287, 6, 896],
);
