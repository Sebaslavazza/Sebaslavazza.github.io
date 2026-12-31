__d(
  function (g, r, i, _a, _m, _e, d) {
    "use strict";
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.pick = function (e, a) {
        const t = (e) => (e ?? "").replace(/\{(\w+)\}/g, (e, t) => a.vars[t] ?? e),
          o = [...e].sort((e, a) => (e.priority ?? 100) - (a.priority ?? 100)).find((e) => e.trigger_key && a.ok[e.trigger_key]);
        return o
          ? { ...o, title: t(o.title), action: t(o.action), button_label: t(o.button_label), message_template: t(o.message_template) }
          : null;
      }),
      (_e.facts = function (t, o) {
        const n = {},
          s = {},
          c = (0, e.perService)(o.cur, o.cm).filter((e) => e.n > 0),
          l = c.reduce((e, a) => e + a.mins, 0),
          u = c.reduce((e, a) => e + a.profit, 0),
          p = l ? u / (l / 60) : 0,
          m = (0, a.periodFactor)(o.p, o.center?.days_open ?? 6);
        if ("cabina" === t || "facturacion" === t) {
          const e = [...c].filter((e) => e.perHour >= 1.2 * p && e.mins / (l || 1) < 0.1).sort((e, a) => a.perHour - e.perHour)[0];
          ((n.cabina_estrella_poco = !!e && c.length >= 4), e && (s.tratamiento = e.label));
          const a = c.filter((e) => e.perHour < 0.7 * p),
            t = a.reduce((e, a) => e + a.mins, 0);
          ((n.cabina_bajo_margen_ocupa = l > 0 && t / l >= 0.3), a.length && (s.bajo = [...a].sort((e, a) => a.mins - e.mins)[0].label));
          const u = (o.costs ?? []).filter((e) => e.price && !e.bundle?.length),
            _ = u.filter((e) => (c.find((a) => a.key === e.service_key)?.n ?? 0) <= 1 * Math.max(1, m));
          ((n.cabina_carta_larga = m >= 1 && u.length >= 8 && _.length / u.length >= 0.3), (s.n = String(_.length)));
        }
        if ("facturacion" === t) {
          const e = o.money.now,
            a = o.money.prev;
          n.fact_gastos_crecen = !!a?.revenue && !!a?.gastos && e.gastos / a.gastos - e.revenue / a.revenue > 0.05;
          const t = [...c].sort((e, a) => a.rev - e.rev),
            l = t.reduce((e, a) => e + a.rev, 0),
            u = t.slice(0, 3).reduce((e, a) => e + a.rev, 0);
          n.fact_concentracion = l > 0 && t.length >= 5 && u / l >= 0.5;
          const p = [...t.slice(3)].sort((e, a) => a.perHour - e.perHour)[0];
          p && (s.tratamiento = p.label);
        }
        if ("venta" === t) {
          const e = o.money.now?.cabin ?? 0,
            a = o.money.now?.product ?? 0;
          n.venta_baja = e > 0 && a / e < 0.15;
          const t = (o.products ?? []).filter((e) => "venta" === e.kind),
            c = t.reduce((e, a) => e + (a.stock ?? 0) * (a.cost ?? 0), 0),
            l = (a / Math.max(1e-4, m * o.elapsed)) * ((o.center?.resale_cost_pct ?? 50) / 100);
          ((n.venta_stock_parado = c > 0 && c > 3 * l), (s.stock = `${Math.round(c)} \u20ac`));
          const u = new Set(t.map((e) => e.brand).filter(Boolean));
          ((n.venta_marcas = u.size >= 5), (s.marcas = String(u.size)));
        }
        if ("equipo" === t) {
          const e = (o.employees ?? []).filter((e) => !1 !== e.active && (e.hours_week ?? 0) > 0),
            a = {};
          let t = 0;
          for (const e of o.cur) e.product && ((a[e.employee_id] = (a[e.employee_id] ?? 0) + e.product), (t += e.product));
          const c = Object.entries(a).sort((e, a) => a[1] - e[1])[0];
          ((n.equipo_venta_concentrada = e.length >= 2 && t > 0 && !!c && c[1] / t >= 0.5),
            c && (s.persona = (e.find((e) => e.id === c[0])?.name ?? "").split(" ")[0]));
          const l = {};
          for (const e of o.cur)
            ("servicio" !== e.kind && "venta" !== e.kind) ||
              (l[e.employee_id] = (l[e.employee_id] ?? 0) + (e.price ?? 0) + (e.product ?? 0));
          const u = e.filter((e) => !e.is_owner && e.target_monthly);
          ((n.equipo_nadie_ideal = u.length > 0 && o.elapsed >= 0.4 && u.every((e) => (l[e.id] ?? 0) / o.elapsed < e.target_monthly * m)),
            (n.equipo_rutina = e.length >= 2));
        }
        if ("aparatologia" === t) {
          const e = (o.equipment ?? []).filter((e) => e.uses_per_month > 0),
            a = (e) =>
              o.cur.filter((a) => "servicio" === a.kind && (a.service_key === e.service_key || (!!a.equipment && a.equipment === e.name)))
                .length,
            t = e
              .map((e) => ({ e: e, r: a(e) / Math.max(1e-4, e.uses_per_month * m * o.elapsed) }))
              .filter((e) => e.r < 0.8)
              .sort((e, a) => e.r - a.r)[0];
          ((n.aparato_bajo_minimo = !!t), t && (s.aparato = t.e.name));
          const c = e.find((e) => {
            const a = e.created_at ? (Date.now() - new Date(e.created_at).getTime()) / 2592e6 : 0;
            return a >= 18 && a < 24 && (e.months ?? 0) > 24;
          });
          ((n.aparato_garantia = !!c), c && (s.aparato = s.aparato ?? c.name));
        }
        return { ok: n, vars: s };
      }),
      (_e.MUESTRA_AGENDA = "agenda_floja"),
      // Lo que ha ganado el centro gracias a Rentia: solo con datos que se pueden rastrear.
      (_e.ganadoRentia = function (ce, ap, desde, hasta, meses, cs) {
        const out = { agenda: 0, cabina: 0, venta: 0, aparatologia: 0, equipo: 0, facturacion: 0 };
        if (!ce) return { ...out, total: 0 };
        const MCg = {};
        for (const c of cs ?? []) MCg[c.service_key] = (c.material_cost ?? 0) + (c.disposables_cost ?? 0);
        const mg = (a) => Math.max(0, (a.price ?? 0) - (MCg[a.service_key] ?? 0)),
          ok = (a) => "servicio" === a.kind && "cancelada" !== a.status && "no_show" !== a.status && a.date >= desde && a.date <= hasta;
        // Agenda: citas reservadas en huecos ofrecidos como «Para Ti»
        const pt = new Set((ce.para_ti_hist ?? ce.para_ti ?? []).map((p) => p.date + " " + p.start + " " + (p.emp ?? "")));
        for (const a of ap ?? []) if (ok(a) && (pt.has(a.date + " " + a.start + " " + (a.employee_id ?? "")) || pt.has(a.date + " " + a.start + " "))) out.agenda += mg(a);
        // Clientas: lo que factura una clienta avisada en los 30 d\xedas siguientes al aviso
        const env = (ce.envios ?? []).filter((e) => e.phone);
        for (const a of ap ?? []) {
          if (!ok(a) || !a.client_phone) continue;
          const e = env.find((e) => e.phone === a.client_phone && a.date >= e.fecha && (new Date(a.date) - new Date(e.fecha)) / 864e5 <= 30);
          e && ("producto" === e.motivo ? (out.venta += (a.product_sale ?? 0) * 0.5) : (out.cabina += mg(a)));
        }
        // Demo: cifras de ejemplo mientras no haya datos conectados
        if (ce.demo && !Object.values(out).some((v) => v > 0)) {
          const m = meses ?? 1;
          Object.assign(out, { agenda: 520 * m, cabina: 330 * m, venta: 90 * m, aparatologia: 100 * m, equipo: 0, facturacion: 0 });
        }
        out.total = out.agenda + out.cabina + out.venta + out.aparatologia + out.equipo;
        out.facturacion = out.total;
        return out;
      }),
      Object.defineProperty(_e, "DEMO_LIBRARY", {
        enumerable: !0,
        get: function () {
          return t;
        },
      }));
    var e = r(d[0]),
      a = r(d[1]);
    const t = [
      {
        area: "agenda",
        trigger_key: "agenda_saturada",
        priority: 5,
        title: "Tu agenda est\xe1 llena: tus clientas esperan {espera} d\xedas para una cita",
        why: "Hay m\xe1s demanda que horas y se pierden las clientas que no esperan.",
        action: "Elige c\xf3mo aprovecharlo:",
        options: [
          {
            calc: "espera",
            label: "Lista de espera para cubrir cancelaciones",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "Equipo: desde hoy, a la clienta que no encuentre hueco la apuntamos en la lista de espera con el tratamiento y los d\xedas que le vienen bien. Cuando alguien cancele, avisamos a la primera de la lista.",
          },
          {
            calc: "adelantado",
            label: "Pedir el 50 % por adelantado al reservar",
            detail: "Si anula con menos de 48 h, pierde esa cantidad. Es m\xe1s f\xe1cil que cobrar despu\xe9s una cita que no se ha hecho.",
            action_kind: "copiar",
            sheet_sub: "Cambia lo que necesites y m\xe1ndaselo a cada clienta al darle cita.",
            button_label: "Preparar el mensaje para la clienta",
            message_template: "Hola {nombre}, para confirmar tu cita te pedimos el 50 % del tratamiento por adelantado. Si necesitas anularla, av\xedsanos con al menos 48 h; si no, perder\xe1s esa cantidad. \xa1Gracias!",
          },
          {
            calc: "puntaA",
            label: "Horas de m\xe1s demanda solo para los tratamientos que m\xe1s dejan",
            action_kind: "reglas",
            button_label: "Ver horas y tratamientos",
            message_template: "Equipo: las horas con m\xe1s demanda ({horasAD}) se reservan a los tratamientos tipo A: {tipoA}. El resto de tratamientos, en las dem\xe1s horas.",
          },
          {
            calc: "huecos",
            label: "Ajustar el uso de la agenda: eliminar huecos vac\xedos",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "Equipo: al dar la cita, recordad que en los horarios ya tenemos calculado el tiempo de entrada y el de salida, as\xed que no dej\xe9is huecos de menos de {duracion} minutos entre una cita y otra.",
          },
          {
            calc: "ampliar",
            label: "Ampliar horas: horas extra del equipo o una persona a media jornada",
            action_kind: "calculo",
            button_label: "Ver el c\xe1lculo",
          },
          {
            calc: "precios",
            label: "Subir ligeramente los precios en enero o en julio",
            action_kind: "ir",
            button_label: "Revisar precios",
            target: "/servicios",
          },
          {
            calc: "bono",
            label: "Reservar todas las citas del bono al venderlo",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "Equipo: al vender el bono, reservamos ya todas las citas para asegurarnos esas fechas. Recordad a la clienta que si no avisa con 48 h de antelaci\xf3n, pierde el 50 % de esa sesi\xf3n.",
          },
        ],
      },
      {
        area: "agenda",
        trigger_key: "agenda_llena_poco",
        priority: 6,
        title: "Tu agenda est\xe1 llena, pero cada hora te deja {mh} de margen y necesitas {mg}",
        why: "Precios bajos o mucho tratamiento de poco margen: trabaj\xe1is a tope y no se nota en la cuenta.",
        action: "Elige c\xf3mo arreglarlo:",
        options: [
          {
            calc: "complemento",
            label: "Ofrecer un complemento de aparatolog\xeda de 10\u201315 min",
            detail: "Un mini-servicio con aparato para algo que a la clienta le interese, al terminar su tratamiento. Sin vender producto y sin presi\xf3n: solo si le interesa.",
            action_kind: "complemento",
            button_label: "Ver complementos",
          },
          {
            calc: "huecos",
            label: "Ajustar el uso de la agenda: eliminar huecos vac\xedos entre citas",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "Equipo: al dar la cita, recordad que en los horarios ya tenemos calculado el tiempo de entrada y el de salida, as\xed que no dej\xe9is huecos de menos de {duracion} minutos entre una cita y otra.",
          },
          {
            calc: "puntaA",
            label: "Horas de m\xe1s demanda solo para los tratamientos que m\xe1s dejan",
            action_kind: "reglas",
            button_label: "Ver horas y tratamientos",
            message_template: "Equipo: las horas con m\xe1s demanda ({horasAD}) se reservan a los tratamientos tipo A: {tipoA}. El resto de tratamientos, en las dem\xe1s horas.",
          },
        ],
      },
      {
        area: "agenda",
        trigger_key: "agenda_floja",
        priority: 7,
        title: "Tu agenda solo se llena al {fill}: sobran horas cada semana",
        why: "Poca captaci\xf3n, poca repetici\xf3n o m\xe1s horas de equipo de las que se usan.",
        action: "Elige c\xf3mo arreglarlo:",
        after_note: "Si con esto no se mueve tu base, el problema es de captaci\xf3n: te conviene invertir en un CRM m\xe1s potente de captaci\xf3n.",
        options: [
          {
            calc: "bonos",
            label: "Promover los bonos",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "Equipo: a las clientas que vienen a sesiones sueltas de un tratamiento que necesita continuidad, al terminar proponedles el bono. Explicadles el resultado que conseguir\xe1n con todas las sesiones y dejad ya reservadas las fechas.",
          },
          {
            calc: "amiga",
            label: "Programa \xabtrae a una amiga\xbb",
            detail: "Las dos se llevan un regalo cuando la amiga hace su primera cita. Es captaci\xf3n desde tu propia base.",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "Equipo: empezamos el programa \xabtrae a una amiga\xbb. Cuando una clienta traiga a una amiga y esta haga su primera cita, las dos se llevan [regalo]. Contadlo al terminar el tratamiento a las clientas contentas con su resultado.",
          },
          {
            calc: "negocios",
            label: "Acuerdo con negocios cercanos",
            detail: "Una peluquer\xeda, un gimnasio o una tienda de tu zona que se recomienden contigo.",
            action_kind: "copiar",
            sheet_sub: "Prepara la propuesta y env\xedasela t\xfa al negocio.",
            button_label: "Preparar la propuesta",
            message_template: "Hola, soy [tu nombre], de [tu centro]. Nuestras clientas y las tuyas se parecen mucho y me gustar\xeda proponerte que nos recomendemos: t\xfa a tus clientas nuestro centro y nosotras el tuyo, con una ventaja para las que vengan de tu parte. \xbfTe parece que lo hablemos?",
          },
          {
            calc: "comHoras",
            label: "Comisi\xf3n extra por horas llenadas",
            detail: "Por cada hora libre de su agenda que la propia profesional llene (pr\xf3xima cita, bono, clienta que trae), cobra un extra.",
            action_kind: "horasEq",
            button_label: "Ver horas por persona",
          },
          {
            calc: "ventaCruzada",
            label: "Formaci\xf3n en venta cruzada",
            detail: "C\xf3mo pasar de un tratamiento a otro para que la clienta venga m\xe1s a menudo.",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "Equipo: vamos a hacer una formaci\xf3n en venta cruzada: c\xf3mo recomendar el siguiente tratamiento que necesita la clienta para que venga m\xe1s a menudo. Os paso la fecha.",
          },
        ],
      },
      {
        area: "agenda",
        trigger_key: "agenda_punta_margen",
        priority: 10,
        title: "En tus horas punta, el {pct} del tiempo se va en los tratamientos que menos te dejan",
        why: "Las clientas reservan cuando quieren y nadie ordena qu\xe9 va a cada hora.",
        action: "Elige c\xf3mo arreglarlo:",
        options: [
          {
            calc: "puntaA",
            label: "Horas de m\xe1s demanda solo para los tratamientos que m\xe1s dejan",
            action_kind: "reglas",
            button_label: "Ver horas y tratamientos",
          },
          {
            calc: "flojasC",
            label: "Ordenar la agenda: horas para los que m\xe1s dejan y horas para los que menos",
            detail: "Las horas punta, para los tratamientos que m\xe1s dejan; las m\xe1s tranquilas, para los que menos. El resto del horario queda libre para cualquier tratamiento.",
            action_kind: "franjasMargen",
            button_label: "Ordenar la agenda",
            message_template: "Equipo: ordenamos la agenda as\xed. En las horas con m\xe1s demanda ({horasAD}) damos cita a los tratamientos que m\xe1s nos dejan: {tipoA}. Los que menos nos dejan ({tipoC}) los ofrecemos en las horas m\xe1s tranquilas ({horasBD}). El resto del horario, libre. En la agenda ver\xe9is cada hueco marcado con su color.",
          },
        ],
      },
      {
        area: "agenda",
        trigger_key: "agenda_anulaciones",
        priority: 20,
        title: "Pierdes muchas citas por anulaciones",
        action: "Pide confirmaci\xf3n 24 h antes como norma y, para tratamientos largos, una se\xf1al al reservar.",
        button_label: "Preparar el recordatorio de 24 h",
        action_kind: "copiar",
        message_template:
          "Hola {nombre}, te recordamos tu cita de ma\xf1ana a las {hora}. \xbfNos la confirmas respondiendo a este mensaje? Si no puedes venir, av\xedsanos para dar el hueco a otra clienta. \xa1Gracias!",
        options: [
          {
            calc: "proxima",
            label: "Pr\xf3xima cita pagada al cobrar, con un 5 % menos",
            detail: "Al cobrar, se le propone la pr\xf3xima cita. Si la paga ya, tiene un 5 % menos. Una cita pagada casi no se anula.",
            action_kind: "equipo",
            button_label: "Activar en el centro",
            message_template: "al cobrar, proponed siempre la pr\xf3xima cita seg\xfan el ritmo de su tratamiento. Si la paga en ese momento, tiene un 5 % menos en esa cita. Rentia le env\xeda la confirmaci\xf3n con el enlace de pago.",
          },
          {
            calc: "recordatorio",
            label: "Confirmaci\xf3n 24 h antes",
            action_kind: "copiar",
            button_label: "Preparar el recordatorio de 24 h",
            message_template:
              "Hola {nombre}, te recordamos tu cita de ma\xf1ana a las {hora}. \xbfNos la confirmas respondiendo a este mensaje? Si no puedes venir, av\xedsanos para dar el hueco a otra clienta. \xa1Gracias!",
          },
        ],
      },
      {
        area: "agenda",
        trigger_key: "agenda_antelacion",
        priority: 30,
        title: "Tus clientas reservan con muy poca antelaci\xf3n",
        action: "Que cada clienta salga con la siguiente cita propuesta: as\xed llenas la agenda con tiempo.",
        button_label: "Enviar la pauta al equipo",
        action_kind: "equipo",
        message_template:
          "Equipo: a partir de hoy, al cobrar cada servicio, proponemos la siguiente cita seg\xfan el tratamiento (\xab\xbfTe reservo para dentro de 4 semanas?\xbb). As\xed llenamos la agenda con tiempo.",
      },
      {
        area: "agenda",
        trigger_key: "agenda_dia_vacio",
        priority: 40,
        title: "Los {dia} est\xe1n siempre flojos",
        action: "Convi\xe9rtelo en un d\xeda con ventaja fija para tus clientas, o c\xe1mbialo por otro horario m\xe1s pedido.",
        button_label: "Crear franja con ventaja",
        action_kind: "franja",
      },
      {
        area: "agenda",
        trigger_key: "agenda_tiempo_muerto",
        priority: 50,
        title: "Se pierden minutos en huecos demasiado cortos",
        action: "Crea servicios expr\xe9s de 30 minutos para encajar en esos huecos.",
        button_label: "Crear servicio expr\xe9s",
        action_kind: "ir",
        target: "/servicio-editar",
      },
      {
        area: "cabina",
        trigger_key: "cabina_estrella_poco",
        priority: 10,
        title: "{tratamiento} te deja mucho y se vende poco",
        action: "Que el equipo lo proponga en cabina a las clientas que encajan y d\xe9jale las mejores horas de la agenda.",
        button_label: "Activar en el centro",
        action_kind: "equipo",
        message_template:
          "Equipo: {tratamiento} es de lo que m\xe1s nos deja y se vende poco. Esta semana proponedlo en cabina a las clientas que encajen, para su pr\xf3xima cita.",
      },
      {
        area: "cabina",
        trigger_key: "cabina_bajo_margen_ocupa",
        priority: 20,
        title: "Los tratamientos que dejan poco ocupan mucha cabina",
        action: "Combina {bajo} en un pack con un tratamiento de m\xe1s margen, para que cada hora te deje m\xe1s.",
        button_label: "Crear el pack",
        action_kind: "ir",
        target: "/servicios",
      },
      {
        area: "cabina",
        trigger_key: "cabina_carta_larga",
        priority: 30,
        title: "Tu carta tiene {n} tratamientos que casi no se piden",
        action: "Simplifica la carta: menos tratamientos, mejor explicados, se venden m\xe1s.",
        button_label: "Ver cu\xe1les quitar",
        action_kind: "ir",
        target: "/servicios",
      },
      {
        area: "venta",
        trigger_key: "venta_baja",
        priority: 10,
        title: "Vendes poco producto para la cabina que tienes",
        action:
          "Implanta la \xabreceta de casa\xbb: al acabar cada servicio, la profesional recomienda 1 producto para continuar el tratamiento en casa.",
        button_label: "Enviar el guion al equipo",
        action_kind: "equipo",
        message_template:
          "Equipo: desde hoy, al terminar cada tratamiento, damos la \xabreceta de casa\xbb: \xabPara mantener el resultado, te recomiendo este producto ma\xf1ana y noche\xbb. Una sola recomendaci\xf3n, la que mejor le vaya.",
      },
      {
        area: "venta",
        trigger_key: "venta_stock_parado",
        priority: 20,
        title: "Tienes {stock} de producto parado",
        action: "No compres m\xe1s hasta darle salida: que el equipo lo recomiende en cabina, prepare packs para la vitrina y lo use en tratamientos cuando se pueda.",
        button_label: "Activar en el centro",
        action_kind: "equipo",
        message_template:
          "Equipo: tenemos {stock} de producto parado. Esta semana recomendadlo en cabina a las clientas que encajen, preparad packs para la vitrina y usadlo en tratamientos cuando se pueda.",
      },
      {
        area: "venta",
        trigger_key: "venta_marcas",
        priority: 30,
        title: "Trabajas {marcas} marcas de venta",
        action: "Conc\xe9ntrate en las que rotan: menos marcas, mejor conocidas por el equipo, se venden m\xe1s.",
        button_label: "Ver cu\xe1les dejar",
        action_kind: "ir",
        target: "/productos",
      },
      {
        area: "equipo",
        trigger_key: "equipo_venta_concentrada",
        priority: 10,
        title: "Casi toda la venta de producto la hace {persona}",
        action: "Que {persona} ense\xf1e al resto c\xf3mo recomienda: una formaci\xf3n corta entre compa\xf1eras.",
        button_label: "Programar formaci\xf3n entre compa\xf1eras",
        action_kind: "equipo",
        message_template:
          "Equipo: este jueves, 20 minutos antes de abrir, {persona} nos cuenta c\xf3mo recomienda producto. \xa1Os espero!",
      },
      {
        area: "equipo",
        trigger_key: "equipo_nadie_ideal",
        priority: 20,
        title: "Nadie est\xe1 llegando a su objetivo ideal",
        action: "Revisa los objetivos y el bonus: tienen que ser alcanzables para que motiven.",
        button_label: "Revisar objetivos",
        action_kind: "ir",
        target: "/objetivos",
      },
      {
        area: "equipo",
        trigger_key: "equipo_rutina",
        priority: 90,
        title: "Crea una rutina de equipo",
        action: "Una reuni\xf3n de 15 minutos a la semana con 1 dato y 1 reto mantiene a todas enfocadas.",
        button_label: "Crear reuni\xf3n semanal de 15 min",
        action_kind: "equipo",
        message_template:
          "Equipo: desde esta semana, cada lunes 15 minutos antes de abrir: un dato de la semana pasada y un reto para esta. \xa1Nos vemos!",
      },
      {
        area: "aparatologia",
        trigger_key: "aparato_bajo_minimo",
        priority: 10,
        title: "{aparato} no llega a sus sesiones m\xednimas",
        action: "Repasa con el equipo para qui\xe9n es y que lo propongan en cabina. Si quieres, m\xe1rcalo como lanzamiento en Mi centro.",
        button_label: "Activar en el centro",
        action_kind: "equipo",
        message_template:
          "Equipo: {aparato} est\xe1 trabajando menos de lo que necesita. Esta semana proponedlo en cabina a las clientas que encajen, para su pr\xf3xima cita.",
      },
      {
        area: "aparatologia",
        trigger_key: "aparato_garantia",
        priority: 20,
        title: "La garant\xeda de {aparato} acaba pronto y a\xfan no est\xe1 amortizado",
        action: "Que el equipo lo proponga cada semana estos meses, para recuperar la inversi\xf3n antes de que acabe la garant\xeda.",
        button_label: "Activar en el centro",
        action_kind: "equipo",
        message_template:
          "Equipo: estos meses {aparato} es prioridad. Proponedlo en cabina a las clientas que encajen, para su pr\xf3xima cita.",
      },
      {
        area: "facturacion",
        trigger_key: "fact_gastos_crecen",
        priority: 10,
        title: "Tus gastos crecen m\xe1s que tu facturaci\xf3n",
        action: "Revisa partida por partida qu\xe9 ha subido y qu\xe9 puedes recortar o renegociar.",
        button_label: "Revisar Tus gastos",
        action_kind: "ir",
        target: "/costes",
      },
      {
        area: "facturacion",
        trigger_key: "fact_concentracion",
        priority: 20,
        title: "M\xe1s de la mitad de tu facturaci\xf3n viene de 3 tratamientos",
        action: "Depende menos de ellos: que el equipo impulse {tratamiento}, que te deja buen margen.",
        button_label: "Activar en el centro",
        action_kind: "equipo",
        message_template:
          "Equipo: este mes impulsamos {tratamiento}, que nos deja buen margen. Proponedlo en cabina a las clientas que encajen, para su pr\xf3xima cita.",
      },
    ];
  },
  892,
  [869, 870],
);
