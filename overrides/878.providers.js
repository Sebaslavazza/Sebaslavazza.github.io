__d(
  function (g, r, i, a, _m, e, _d) {
    "use strict";
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      Object.defineProperty(e, "PROVIDERS", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }),
      Object.defineProperty(e, "PAYMENTS", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }),
      Object.defineProperty(e, "BANKS", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }),
      Object.defineProperty(e, "MESSAGING", {
        enumerable: !0,
        get: function () {
          return c;
        },
      }),
      Object.defineProperty(e, "ALL_PROVIDERS", {
        enumerable: !0,
        get: function () {
          return l;
        },
      }),
      Object.defineProperty(e, "SUMMARY_OPTIONS", {
        enumerable: !0,
        get: function () {
          return d;
        },
      }),
      Object.defineProperty(e, "SYNC_OPTIONS", {
        enumerable: !0,
        get: function () {
          return u;
        },
      }),
      (e.ago = function (o) {
        if (!o) return null;
        const n = Math.round((Date.now() - new Date(o).getTime()) / 6e4);
        if (n < 1) return "ahora mismo";
        if (n < 60) return `hace ${n} min`;
        const t = Math.round(n / 60);
        if (t < 24) return `hace ${t} h`;
        const s = Math.round(t / 24);
        return `hace ${s} ${1 === s ? "d\xeda" : "d\xedas"}`;
      }));
    const o = [
        {
          id: "koibox",
          name: "Koibox",
          color: "#00B2A9",
          method: "api",
          who: "Conexi\xf3n directa",
          steps: [
            "Entra en Koibox desde el ordenador.",
            "Ve a Configuraci\xf3n \u203a API y pulsa \xabNueva clave API\xbb.",
            "Ponle de nombre \xabRentia\xbb y copia la clave.",
            "P\xe9gala aqu\xed abajo. Koibox pide el plan Platinum para usar claves.",
          ],
        },
        {
          id: "booksy",
          name: "Booksy",
          color: "#00A3AD",
          method: "email",
          who: "Por informe autom\xe1tico",
          steps: [
            "En Booksy Biz abre Estad\xedsticas \u203a Informes.",
            "Elige \xabVentas por empleado\xbb (o \xabTransacciones\xbb).",
            "Pulsa Exportar \u203a Programar env\xedo y elige cada d\xeda o cada semana.",
            "Como destinatario pon tu direcci\xf3n de Rentia (la de abajo).",
          ],
        },
        {
          id: "treatwell",
          name: "Treatwell",
          color: "#FF5C39",
          method: "email",
          who: "Por informe autom\xe1tico",
          steps: [
            "En Treatwell Connect ve a Informes \u203a Ventas.",
            "Filtra por empleado y exporta en Excel.",
            "Si tu plan lo permite, programa el env\xedo por correo a tu direcci\xf3n de Rentia.",
            "Si no, reenv\xeda el Excel a esa direcci\xf3n cuando lo descargues.",
          ],
        },
        {
          id: "fresha",
          name: "Fresha",
          color: "#6950F3",
          method: "email",
          who: "Por informe autom\xe1tico",
          steps: [
            "En Fresha abre Informes \u203a Ventas \u203a Ventas por miembro del equipo.",
            "Exporta en Excel o CSV.",
            "Programa el env\xedo o reenv\xeda el archivo a tu direcci\xf3n de Rentia.",
          ],
        },
        {
          id: "flowww",
          name: "Flowww",
          color: "#E5007E",
          method: "email",
          who: "Por informe autom\xe1tico",
          steps: [
            "En Flowww abre Informes \u203a Ventas por profesional.",
            "Exporta en Excel.",
            "Programa el env\xedo por correo o reenv\xeda el archivo a tu direcci\xf3n de Rentia.",
          ],
        },
        {
          id: "agendapro",
          name: "AgendaPro",
          color: "#1F6FEB",
          method: "email",
          who: "Por informe autom\xe1tico",
          steps: [
            "En AgendaPro ve a Reportes \u203a Ventas por profesional.",
            "Descarga el Excel.",
            "Reenv\xedalo a tu direcci\xf3n de Rentia.",
          ],
        },
        {
          id: "otro",
          name: "Otro programa o Excel",
          color: "#5B6770",
          method: "email",
          who: "Por correo o subiendo el archivo",
          steps: [
            "Exporta el informe de ventas por profesional en Excel o CSV.",
            "Env\xedalo a tu direcci\xf3n de Rentia o s\xfabelo en Datos.",
          ],
        },
      ],
      n = [
        {
          id: "sumup",
          name: "SumUp",
          color: "#1A1A1A",
          method: "oauth",
          group: "cobros",
          who: "Cada cobro con tarjeta llega solo",
          steps: [
            "Pulsa \xabConectar con SumUp\xbb y entra con tu usuario de SumUp.",
            "Acepta que Rentia pueda ver tus ventas (solo lectura).",
            "Listo: cada cobro aparece en Rentia y se cuadra con su cita.",
          ],
        },
        {
          id: "revolut",
          name: "Revolut Business",
          color: "#191C1F",
          method: "oauth",
          group: "cobros",
          who: "Cada cobro con tarjeta llega solo",
          steps: [
            "Pulsa \xabConectar con Revolut\xbb y entra en tu cuenta de empresa.",
            "Acepta el permiso de solo lectura de los cobros.",
            "Los cobros del dat\xe1fono y de los enlaces de pago llegan solos.",
          ],
        },
        {
          id: "stripe",
          name: "Stripe",
          color: "#635BFF",
          method: "oauth",
          group: "cobros",
          who: "Dat\xe1fono y pagos online",
          steps: [
            "Pulsa \xabConectar con Stripe\xbb y entra en tu cuenta.",
            "Acepta el permiso de solo lectura.",
            "Los cobros del dat\xe1fono Stripe y los pagos online llegan solos.",
          ],
        },
        {
          id: "square",
          name: "Square",
          color: "#3E4348",
          method: "oauth",
          group: "cobros",
          who: "Cada cobro llega con sus productos",
          steps: [
            "Pulsa \xabConectar con Square\xbb y entra en tu cuenta.",
            "Acepta el permiso de solo lectura.",
            "Si marcas los productos en Square, llegan tambi\xe9n las l\xedneas del ticket.",
          ],
        },
        {
          id: "mypos",
          name: "myPOS",
          color: "#00AEEF",
          method: "oauth",
          group: "cobros",
          who: "Cada cobro con tarjeta llega solo",
          steps: [
            "Pulsa \xabConectar con myPOS\xbb y entra en tu cuenta.",
            "Acepta el permiso de solo lectura.",
            "Los cobros llegan solos y se cuadran con las citas.",
          ],
        },
        {
          id: "glop",
          name: "Programa de caja (Glop, \xc1gora\u2026)",
          color: "#7A5C2E",
          method: "email",
          group: "cobros",
          who: "Cierre de caja autom\xe1tico por correo",
          steps: [
            "En tu programa de caja, programa el env\xedo del cierre diario por correo.",
            "Como destinatario pon tu direcci\xf3n de Rentia (la de abajo).",
            "Rentia lee cada ticket con sus productos.",
          ],
        },
        {
          id: "otrodatafono",
          name: "Otro dat\xe1fono",
          color: "#5B6770",
          method: "email",
          group: "cobros",
          who: "Si el tuyo no est\xe1 en la lista",
          steps: [
            "Pide a tu dat\xe1fono o a tu banco que te env\xede cada d\xeda el resumen de cobros por correo.",
            "Como destinatario pon tu direcci\xf3n de Rentia (la de abajo), o reenv\xedalo t\xfa.",
            "Si no es posible, el cobro con tarjeta se confirma cada d\xeda en el cierre de caja.",
          ],
        },
      ],
      t = (o, n, t) => ({
        id: o,
        name: n,
        color: t,
        method: "bank",
        group: "banco",
        who: "Los cobros con tarjeta llegan cada d\xeda",
        steps: [
          `Pulsa \xabConectar con ${n}\xbb. Te llevamos a la web de tu banco.`,
          "Entra como siempre y acepta el permiso de solo lectura (no se puede mover dinero).",
          "Cada d\xeda llegan los ingresos del dat\xe1fono y Rentia los cuadra con las citas.",
          "El permiso dura 180 d\xedas; la app te avisar\xe1 para renovarlo con un toque.",
        ],
      }),
      s = [
        t("caixabank", "CaixaBank", "#007EAE"),
        t("santander", "Santander", "#EC0000"),
        t("bbva", "BBVA", "#004481"),
        t("sabadell", "Sabadell", "#006DFF"),
        t("bankinter", "Bankinter", "#FF6200"),
        t("ing", "ING", "#FF6200"),
        t("unicaja", "Unicaja", "#00A04A"),
        t("cajamar", "Cajamar / Caja Rural", "#007A3D"),
        t("kutxabank", "Kutxabank", "#E30613"),
        t("abanca", "Abanca", "#0072C6"),
        t("otrobanco", "Otro banco", "#5B6770"),
      ],
      c = [
        {
          id: "whatsapp",
          name: "WhatsApp Business",
          color: "#25D366",
          method: "oauth",
          who: "",
          steps: [
            "Pulsa \xabConectar con WhatsApp Business\xbb y entra con la cuenta de Facebook del centro.",
            "Elige el n\xfamero de WhatsApp del centro (puede ser el que ya us\xe1is).",
            "Meta revisa las plantillas de los mensajes (suele tardar unas horas).",
            "Desde ese momento, \xabAvisar\xbb env\xeda a todas de una vez. Cada mensaje cuesta unos c\xe9ntimos, que el centro paga a Meta.",
          ],
        },
        {
          id: "telegram",
          name: "Telegram",
          color: "#229ED9",
          method: "oauth",
          who: "Gratis: sin coste por mensaje",
          steps: [
            "Pulsa \xabConectar con Telegram\xbb: Rentia crea el canal de avisos del centro.",
            "Cada clienta se une una sola vez, con el c\xf3digo QR del centro o con el enlace que le mandas.",
            "Desde ese momento, \xabAvisar\xbb env\xeda solo a las que se han unido; a las dem\xe1s, por WhatsApp como siempre.",
            "Telegram no cobra por los mensajes, pero solo llega a las clientas que lo usan y se han unido.",
          ],
        },
        {
          id: "email",
          name: "Correo del centro",
          color: "#4A6CF7",
          method: "oauth",
          who: "",
          steps: [
            "Pulsa \xabConectar con Correo del centro\xbb.",
            "Elige Gmail, Outlook o deja que Rentia los env\xede por ti con tu nombre.",
            "Las respuestas de las clientas te llegan a tu correo de siempre.",
          ],
        },
      ],
      l = [...o, ...n, ...s, ...c],
      d = [
        ["cierre", "Al cerrar el centro"],
        ["21", "A las 21:00"],
        ["manana", "A la ma\xf1ana siguiente"],
      ],
      u = [
        [30, "Cada 30 min"],
        [60, "Cada hora"],
        [120, "Cada 2 h"],
      ];
  },
  878,
  [],
);
