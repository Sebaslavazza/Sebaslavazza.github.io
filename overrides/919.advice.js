__d(
  function (_g, _r, i, _a, m, _e, d) {
    "use strict";
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.localAdvice = c),
      (_e.useAdvice = function (a, o, r) {
        const n = c(o),
          [u, l] = (0, e.useState)(null),
          p = new Date().toISOString().slice(0, 10),
          v = `consejos:${a}:${o.periodo}:${p}`;
        return (
          (0, e.useEffect)(() => {
            if (!r || t.DEMO || !a || !o.facturado) return;
            let e = !0;
            return (
              (async () => {
                try {
                  const r = await s.default.getItem(v);
                  if (r) return void (e && l(JSON.parse(r)));
                  const n = await (0, t.ai)("consejos", a, { ctx: o });
                  n?.consejos?.length &&
                    (await s.default.setItem(v, JSON.stringify(n.consejos.slice(0, 3))), e && l(n.consejos.slice(0, 3)));
                } catch {}
              })(),
              () => {
                e = !1;
              }
            );
          }, [v, r]),
          { items: u ?? n, ai: !!u }
        );
      }),
      (_e.areaAdvice = function (a) {
        const e = 1 / Math.max(0.15, a.avancePeriodoPct / 100),
          o = [],
          s = Math.round(a.huecos7.horas);
        if (s >= 4) {
          const e = 4 * a.huecos7.sinFacturar * 0.35;
          o.push({
            area: "agenda",
            ok: !1,
            valor: e,
            titulo: `Llena las ${s} h libres de esta semana`,
            pasos:
              "Avisa por WhatsApp a las clientas que tienen sesiones de bono por gastar: ya est\xe1n pagadas y suelen aceptar. Rentia prepara el mensaje con el hueco; t\xfa lo revisas y lo env\xedas.",
            porque: [
              `${(0, r.eur)(a.huecos7.sinFacturar)} sin facturar esa semana`,
              "El c\xe1lculo es llenando 1 de cada 3 huecos cada semana",
            ],
            impacto: `+${(0, r.eur)(n(e))}`,
            boton: "Llenar",
            accion: "llenar",
          });
        } else
          o.push({
            area: "agenda",
            ok: !0,
            valor: 0,
            titulo: "Va bien",
            pasos: `Tu agenda est\xe1 casi llena esta semana: solo ${s} h libres.`,
            porque: [],
          });
        const t = a.servicios.filter((a) => a.veces >= 5),
          c = t.length ? t.reduce((a, e) => a + e.beneficioHora * e.veces, 0) / t.reduce((a, e) => a + e.veces, 0) : 0,
          l = [...t].sort((a, e) => a.beneficioHora - e.beneficioHora)[0];
        if (l && t.length >= 2 && l.beneficioHora < 0.9 * c) {
          const s = l.margenPct < 20,
            t = l.precio * (1 - l.margenPct / 100),
            u = s ? Math.ceil(t / 0.6) : Math.ceil(1.08 * l.precio),
            p = (u - l.precio) * l.veces * e;
          o.push({
            area: "cabina",
            ok: !1,
            valor: p,
            titulo: `Sube ${l.nombre} a ${(0, r.eur)(u)}`,
            pasos: s
              ? `Con ${(0, r.eur)(l.precio)} este servicio ${l.margenPct < 0 ? "te hace perder dinero" : "casi no te deja nada"}. Revisa su escandallo y s\xfabelo a ${(0, r.eur)(u)} para que te deje al menos un 40 %, o deja de ofrecerlo.`
              : `Cambia el precio de ${l.nombre} de ${(0, r.eur)(l.precio)} a ${(0, r.eur)(u)} y avisa en recepci\xf3n. En un servicio tan pedido, una subida peque\xf1a apenas se nota y va entera a beneficio.`,
            porque: [
              `Lo has hecho ${l.veces} veces en ${a.periodo.toLowerCase()}`,
              `Te deja ${(0, r.eur)(l.beneficioHora)} por hora; la media de tus servicios es ${(0, r.eur)(c)}`,
              `Margen actual: ${l.margenPct} %`,
            ],
            impacto: `+${(0, r.eur)(n(p))}`,
            boton: "Aplicar",
            accion: "servicio",
            servicioKey: l.key,
          });
        } else
          o.push({
            area: "cabina",
            ok: !0,
            valor: 0,
            titulo: "Va bien",
            pasos: "Tus servicios m\xe1s pedidos dejan un buen margen por hora.",
            porque: [],
          });
        if (a.venta.de && a.venta.compranDe10 < 4.5) {
          const s = a.venta.cesta ?? 35,
            t = Math.max(1, Math.round((0.45 - a.venta.compranDe10 / 10) * a.venta.de * e)),
            c = t * s * 0.5;
          o.push({
            area: "venta",
            ok: !1,
            valor: c,
            titulo: "Recomienda la rutina de casa al terminar",
            pasos:
              "Al acabar cada tratamiento, la profesional recomienda 1 o 2 productos de los que ha usado en cabina y explica c\xf3mo usarlos en casa. Sin insistir: se presenta como parte del tratamiento.",
            porque: [
              `Compran producto ${u(a.venta.compranDe10)} de cada 10 clientas`,
              `Cesta media: ${(0, r.eur)(s)}`,
              `Con ${t} compras m\xe1s al mes llegas a 4,5 de cada 10`,
            ],
            impacto: `+${(0, r.eur)(n(c))}`,
            boton: "Ver c\xf3mo",
            accion: "asistente",
            q: "\xbfC\xf3mo consigo que mi equipo venda m\xe1s producto sin presionar a las clientas?",
          });
        } else
          o.push({
            area: "venta",
            ok: !0,
            valor: 0,
            titulo: "Va bien",
            pasos: `${u(a.venta.compranDe10)} de cada 10 clientas se llevan producto.`,
            porque: [],
          });
        const p = [...a.equipo].filter((a) => a.objetivoPct > 0).sort((a, e) => a.objetivoPct - e.objetivoPct)[0];
        if (p && p.objetivoPct < 85) {
          const s = p.facturado / (p.objetivoPct / 100),
            t = Math.max(0, s - p.facturado),
            c = t * e * 0.5 * Math.max(0.3, a.margenPct / 100);
          o.push({
            area: "equipo",
            ok: !1,
            valor: c,
            titulo: `Plan de 30 d\xedas con ${p.nombre}`,
            pasos: `Si\xe9ntate 15 minutos con ${p.nombre}: revisad juntas sus horas libres y su venta de producto, y fijad un objetivo semanal peque\xf1o que pueda cumplir.`,
            porque: [
              `${p.nombre} va al ${Math.round(p.objetivoPct)} % de su objetivo`,
              `Le faltan ${(0, r.eur)(t)} en ${a.periodo.toLowerCase()}`,
              "El c\xe1lculo es si recupera la mitad de lo que le falta",
            ],
            impacto: `+${(0, r.eur)(n(c))}`,
            boton: "Ver c\xf3mo",
            accion: "asistente",
            q: `\xbfQu\xe9 puedo hacer para que ${p.nombre} llegue a su objetivo?`,
          });
        } else
          o.push({
            area: "equipo",
            ok: !0,
            valor: 0,
            titulo: "Va bien",
            pasos: a.equipo.length ? "Todo el equipo va por encima del 85 % de su objetivo." : "A\xfan no hay datos del equipo.",
            porque: [],
          });
        if (a.aparatos)
          if (a.aparatos.usoPct < 45) {
            const e = Math.min(0.05, 0.45 - a.aparatos.usoPct / 100) * a.aparatos.horasMes * a.aparatos.porHora * 0.5;
            o.push({
              area: "aparatologia",
              ok: !1,
              valor: e,
              titulo: "Ofrece una sesi\xf3n de prueba",
              pasos:
                "Ofrece una sesi\xf3n de prueba de aparatolog\xeda a las clientas de cabina en tus horas m\xe1s flojas. Si les gusta, prop\xf3n un bono.",
              porque: [
                `Los aparatos se usan el ${Math.round(a.aparatos.usoPct)} % del tiempo`,
                `Facturan ${(0, r.eur)(a.aparatos.porHora)} por hora`,
                "El c\xe1lculo es subir 5 puntos el uso",
              ],
              impacto: `+${(0, r.eur)(n(e))}`,
              boton: "Ver c\xf3mo",
              accion: "asistente",
              q: "\xbfC\xf3mo vendo m\xe1s tratamientos de aparatolog\xeda?",
            });
          } else
            o.push({
              area: "aparatologia",
              ok: !0,
              valor: 0,
              titulo: "Va bien",
              pasos: `Tus aparatos se usan el ${Math.round(a.aparatos.usoPct)} % del tiempo.`,
              porque: [],
            });
        return o;
      }),
      (_e.teamAdvice = function (a, e) {
        const o = (a) => e.find((e) => e.area === a && !e.ok),
          s = [],
          t = o("venta");
        t &&
          s.push({
            v: t.valor,
            area: "venta",
            titulo: "Recomienda la rutina de casa al terminar",
            pasos:
              "Al acabar el tratamiento, recomienda 1 o 2 productos de los que has usado y explica c\xf3mo usarlos en casa. Sin insistir: es parte del tratamiento.",
            paraDuena: "Recomendar la rutina de casa al terminar cada tratamiento. Es la acci\xf3n de Venta: la hace tu equipo, no t\xfa.",
          });
        const r = o("aparatologia");
        r &&
          s.push({
            v: r.valor,
            area: "aparatologia",
            titulo: "Ofrece una sesi\xf3n de prueba de aparatolog\xeda",
            pasos:
              "Si la clienta tiene una zona que le preocupa, cu\xe9ntale qu\xe9 har\xeda el aparato y ofr\xe9cele una sesi\xf3n de prueba en una hora tranquila.",
            paraDuena:
              "Ofrecer la sesi\xf3n de prueba de aparatolog\xeda a las clientas de cabina. Es la acci\xf3n de Aparatolog\xeda: la hace tu equipo, no t\xfa.",
          });
        o("agenda") &&
          s.push({
            v: 0.4 * o("agenda").valor,
            area: "agenda",
            titulo: "Deja reservada su pr\xf3xima cita antes de que se vaya",
            pasos:
              "Antes de cobrar, prop\xf3n el d\xeda de su pr\xf3xima sesi\xf3n seg\xfan su tratamiento y d\xe9jala apuntada en la agenda.",
            paraDuena:
              "Dejar reservada la pr\xf3xima cita de cada clienta antes de que se vaya. T\xfa sigues avisando por WhatsApp a las que no vienen; ellas no las contactan.",
          });
        const n = s.sort((a, e) => e.v - a.v)[0];
        if (n) {
          const { v: a, ...e } = n;
          return e;
        }
        return {
          area: "venta",
          titulo: "Pregunta c\xf3mo le ha ido con su rutina en casa",
          pasos:
            "Al empezar, preg\xfantale qu\xe9 tal con los productos que usa en casa. Si se le est\xe1 acabando alguno, ap\xfantalo en el cobro.",
          paraDuena: "Preguntar a cada clienta c\xf3mo le va con su rutina en casa.",
        };
      }),
      (_e.weekKey = weekKey),
      (_e.weeklyTeamTip = weeklyTeamTip),
      (_e.useTeamMessage = useTeamMessage),
      (_e.pendientes = pendientes));
    /** Avisos pendientes por pestaña (punto en el menú de abajo). Devuelve { agenda: [], informes: [], mas: [] }. */
    function pendientes({ fixed: fx }) {
      const mes = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][new Date().getMonth()],
        fact = (fx || []).filter((x) => /^(luz|agua)|tel\xe9fono|internet|software/i.test(x.name || x.label || "") && null == x.real_amount),
        mas = [];
      fact.length &&
        mas.push({
          key: "facturas",
          titulo: `${fact.length} ${1 === fact.length ? "factura" : "facturas"} de ${mes} sin subir`,
          detalle: fact.map((x) => x.name || x.label).join(" \xb7 "),
          boton: "Subir",
          href: "/facturas",
        });
      return { agenda: [], informes: [], mas };
    }

    // ---- Consejo de la semana para el equipo: rota cabina → venta → aparatología cada semana ----
    function weekKey(dt) {
      const x = new Date(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate())),
        day = x.getUTCDay() || 7;
      x.setUTCDate(x.getUTCDate() + 4 - day);
      const y0 = new Date(Date.UTC(x.getUTCFullYear(), 0, 1)),
        w = Math.ceil(((x - y0) / 864e5 + 1) / 7);
      return { key: `${x.getUTCFullYear()}-W${String(w).padStart(2, "0")}`, n: w };
    }
    /** services: perService (n, perHour, margin, label, key); products: catálogo; equipment: aparatos (service_key, name) */
    function weeklyTeamTip({ services: sv, products: pr, equipment: eq, date: dt, team: tm, clients: cl }) {
      const per = Math.max(1, tm || 1),
        svcVal = (it) => (it && it.price ? per * 4 * it.price * Math.max(0, it.margin ?? 0) / 100 : 0);
      const wk = weekKey(dt || new Date()),
        eqKeys = new Set((eq || []).map((x) => x.service_key).filter(Boolean)),
        cab = (sv || []).filter((x) => !eqKeys.has(x.key) && x.n >= 0),
        apa = (sv || []).filter((x) => eqKeys.has(x.key)),
        ven = (pr || []).filter((x) => x.kind === "venta" && (x.stock ?? 0) > 0),
        areas = ["cabina", "venta"].concat(apa.length || (eq || []).length ? ["aparatologia"] : []),
        // Tratamiento a promover: los nuevos primero; si no, mucho margen y poca rotación
        pickSvc = (list) => {
          const nov = list.find((x) => x.novedad || x.launch);
          if (nov) return { item: nov, why: "lanzamiento" };
          if (!list.length) return null;
          const med = [...list].map((x) => x.margin ?? 0).sort((a, b) => a - b)[Math.floor(list.length / 2)];
          const it = [...list].filter((x) => (x.margin ?? 0) >= med).sort((a, b) => a.n - b.n || (b.perHour ?? 0) - (a.perHour ?? 0))[0];
          return it ? { item: it, why: "margen" } : null;
        };
      let area = areas[wk.n % areas.length],
        out = null;
      for (let k = 0; k < areas.length && !out; k++) {
        const ar = areas[(wk.n + k) % areas.length];
        if (ar === "cabina") {
          const p = pickSvc(cab);
          p &&
            (out = {
              area: ar,
              titulo: `Promueve ${p.item.label}`,
              valor: svcVal(p.item),
              paraDuena:
                p.why === "lanzamiento"
                  ? "Es tu novedad: que todo el equipo lo recomiende esta semana."
                  : "Te deja mucho margen y se pide poco: que todo el equipo lo recomiende esta semana.",
              mensaje: `Equipo: esta semana recomendamos ${p.item.label}. ${p.why === "lanzamiento" ? "Es nuestra novedad" : "Es de los tratamientos que mejor resultado dan y todav\xeda lo conoce poca gente"}. Cuando una clienta encaje, expl\xedcale en qu\xe9 consiste y prop\xf3nselo para su pr\xf3xima cita. \xa1Vamos!`,
            });
        } else if (ar === "venta") {
          const nov = ven.find((x) => x.novedad || x.launch),
            it = nov || [...ven].sort((a, b) => (b.stock ?? 0) * (b.cost ?? 1) - (a.stock ?? 0) * (a.cost ?? 1))[0];
          it &&
            (out = {
              area: ar,
              titulo: `Recomienda ${it.name}`,
              valor: Math.max(1, Math.round(0.1 * (cl || per * 40))) * Math.max(0, (it.price ?? 0) - (it.cost ?? 0)),
              paraDuena: nov ? "Es tu lanzamiento de producto: que lo recomienden esta semana." : `Tienes ${it.stock} unidades en stock: que lo recomienden esta semana.`,
              mensaje: `Equipo: esta semana el producto estrella es ${it.name}. Al terminar cada tratamiento, si le va bien a la clienta, recomi\xe9ndaselo para continuar el cuidado en casa. Una sola recomendaci\xf3n, la que mejor le vaya.`,
            });
        } else {
          const p = pickSvc(apa),
            nm = p ? p.item.label : (eq || [])[0]?.name;
          nm &&
            (out = {
              area: ar,
              titulo: `Promueve ${nm}`,
              valor: p ? svcVal(p.item) : 0,
              paraDuena: p && p.why === "lanzamiento" ? "Es tu novedad de aparatolog\xeda: que el equipo la recomiende esta semana." : "Se usa poco y deja buen margen: que el equipo lo recomiende esta semana.",
              mensaje: `Equipo: esta semana recomendamos ${nm}. Si una clienta tiene una zona que le preocupa, cu\xe9ntale qu\xe9 har\xeda el tratamiento y ofr\xe9celo para su pr\xf3xima cita. \xa1Vamos!`,
            });
        }
      }
      return out ? { ...out, week: wk.key } : null;
    }
    /** El mensaje de la semana que la dueña ha enviado al equipo (lo ven al entrar). */
    function useTeamMessage(centerId, week) {
      const [msg, setMsg] = (0, e.useState)(null),
        key = `equipo-msg-v2:${centerId}:${week}`;
      (0, e.useEffect)(() => {
        if (!centerId || !week) return;
        let alive = !0;
        (async () => {
          try {
            if (t.DEMO) {
              const v = await s.default.getItem(key);
              alive && setMsg(v ? JSON.parse(v) : null);
            } else {
              const { data } = await t.supabase.from("team_messages").select("area,title,body,created_at").eq("center_id", centerId).eq("week", week).maybeSingle();
              alive && setMsg(data ?? null);
            }
          } catch {}
        })();
        return () => {
          alive = !1;
        };
      }, [key]);
      const send = async (m) => {
        const row = { area: m.area, title: m.title, body: m.body, created_at: new Date().toISOString() };
        setMsg(row);
        try {
          t.DEMO
            ? await s.default.setItem(key, JSON.stringify(row))
            : await t.supabase.from("team_messages").upsert({ center_id: centerId, week, area: m.area, title: m.title, body: m.body }, { onConflict: "center_id,week" });
        } catch {}
      };
      return [msg, send];
    }
    var a,
      e = _r(d[0]),
      o = _r(d[1]),
      s = (a = o) && a.__esModule ? a : { default: a },
      t = _r(d[2]),
      r = _r(d[3]);
    const n = (a) => Math.max(10, 10 * Math.round(a / 10));
    function c(a) {
      const e = 1 / Math.max(0.15, a.avancePeriodoPct / 100),
        o = [];
      if (a.venta.de && a.venta.compranDe10 < 4.5) {
        const s = a.venta.cesta ?? 35,
          t = Math.round((0.45 - a.venta.compranDe10 / 10) * a.venta.de * e),
          c = t * s * 0.5;
        o.push({
          v: c,
          area: "venta",
          corto: "M\xe1s venta de producto",
          titulo: "Que m\xe1s clientas se lleven su rutina a casa",
          texto: `Ahora compran producto ${a.venta.compranDe10.toFixed(1).replace(".", ",")} de cada 10 clientas, con una cesta media de ${(0, r.eur)(s)}. Al terminar cada tratamiento, que la profesional recomiende 1 o 2 productos de los que ha usado en cabina. Con ${t} compras m\xe1s al mes llegas a 4,5 de cada 10.`,
          impacto: `+${(0, r.eur)(n(c))} de beneficio al mes`,
          q: "\xbfC\xf3mo consigo que mi equipo venda m\xe1s producto sin presionar a las clientas?",
        });
      }
      const s = a.servicios.filter((a) => a.veces >= 5);
      if (s.length >= 2) {
        const a = s.reduce((a, e) => a + e.beneficioHora * e.veces, 0) / s.reduce((a, e) => a + e.veces, 0),
          t = [...s].sort((a, e) => a.beneficioHora - e.beneficioHora)[0];
        if (t.beneficioHora < 0.9 * a) {
          const s = Math.ceil(1.08 * t.precio),
            c = (s - t.precio) * t.veces * e;
          o.push({
            v: c,
            area: "cabina",
            corto: `Sube ${t.nombre.split(" ")[0]}`,
            titulo: `Sube ${t.nombre} a ${(0, r.eur)(s)}`,
            texto: `Lo has hecho ${t.veces} veces este periodo, pero deja ${(0, r.eur)(t.beneficioHora)} por hora frente a ${(0, r.eur)(a)} de media en tus servicios. Subir ${(0, r.eur)(s - t.precio)} apenas se nota en un servicio tan pedido y va entero a beneficio.`,
            impacto: `+${(0, r.eur)(n(c))} al mes`,
            q: `\xbfQu\xe9 pasa si subo ${t.nombre} a ${(0, r.eur)(s)}?`,
          });
        }
      }
      if (a.huecos7.horas >= 4) {
        const e = 4 * a.huecos7.sinFacturar * 0.35;
        o.push({
          v: e,
          area: "agenda",
          corto: "Llena los huecos",
          titulo: "Llena los huecos con las sesiones de bono pendientes",
          texto: `La pr\xf3xima semana tienes ${Math.round(a.huecos7.horas)} horas libres, ${(0, r.eur)(a.huecos7.sinFacturar)} sin facturar. Avisa a las clientas que tienen sesiones de bono por gastar: ya est\xe1n pagadas y suelen aceptar. El c\xe1lculo es llenando 1 de cada 3 huecos cada semana.`,
          impacto: `+${(0, r.eur)(n(e))} facturados al mes`,
          q: "\xbfC\xf3mo lleno mejor los huecos de mi agenda?",
        });
      }
      const t = [...a.equipo].filter((a) => a.objetivoPct > 0).sort((a, e) => a.objetivoPct - e.objetivoPct)[0];
      if (t && t.objetivoPct < 85) {
        const s = t.facturado / (t.objetivoPct / 100),
          c = Math.max(0, s - t.facturado) * e * 0.5 * Math.max(0.3, a.margenPct / 100);
        o.push({
          v: c,
          area: "equipo",
          corto: `Plan con ${t.nombre}`,
          titulo: `Plan de 30 d\xedas con ${t.nombre}`,
          texto: `${t.nombre} va al ${Math.round(t.objetivoPct)} % de su objetivo. Revisad juntas sus horas libres y su venta de producto, y fijad un objetivo semanal peque\xf1o. El c\xe1lculo es si recupera la mitad de lo que le falta.`,
          impacto: `+${(0, r.eur)(n(c))} de beneficio al mes`,
          q: `\xbfQu\xe9 puedo hacer para que ${t.nombre} llegue a su objetivo?`,
        });
      }
      if (a.aparatos && a.aparatos.usoPct < 45) {
        const e = Math.min(0.1, 0.45 - a.aparatos.usoPct / 100) * a.aparatos.horasMes * a.aparatos.porHora * 0.5;
        o.push({
          v: e,
          area: "aparatologia",
          corto: "M\xe1s uso de aparatos",
          titulo: "Dale m\xe1s uso a la aparatolog\xeda",
          texto: `Los aparatos est\xe1n en uso solo el ${Math.round(a.aparatos.usoPct)} % del tiempo y facturan ${(0, r.eur)(a.aparatos.porHora)} por hora. Una sesi\xf3n de prueba para clientas de cabina en las horas m\xe1s flojas los amortiza antes. El c\xe1lculo es subir 10 puntos el uso.`,
          impacto: `+${(0, r.eur)(n(e))} de beneficio al mes`,
          q: "\xbfC\xf3mo vendo m\xe1s tratamientos de aparatolog\xeda?",
        });
      }
      if (a.margenPct < 20 && a.gastosFijos.length) {
        const e = [...a.gastosFijos].sort((a, e) => e.mes - a.mes)[0],
          s = 0.08 * e.mes;
        o.push({
          v: s,
          area: "gastos",
          corto: `Revisa ${e.nombre.toLowerCase()}`,
          titulo: `Revisa ${e.nombre.toLowerCase()}`,
          texto: `De cada 100 \u20ac facturados te quedan ${Math.round(a.margenPct)}. ${e.nombre} es tu gasto fijo m\xe1s alto (${(0, r.eur)(e.mes)} al mes): pide otra oferta o reneg\xf3cialo.`,
          impacto: `+${(0, r.eur)(n(s))} al mes`,
          q: `\xbfC\xf3mo puedo bajar el gasto de ${e.nombre.toLowerCase()}?`,
        });
      }
      return o
        .sort((a, e) => e.v - a.v)
        .slice(0, 3)
        .map(({ v: a, ...e }) => e);
    }
    const u = (a) => a.toFixed(1).replace(".", ",");
  },
  919,
  [11, 209, 201, 896],
);
