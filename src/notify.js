// Avisos de la demostración: correos reales con EmailJS y mensajes de WhatsApp
// por enlace wa.me (se abren en el teléfono del socio con el texto ya escrito).
const Notify = (() => {
  const config = window.DEMO_CONFIG || {};
  // Solo se envían correos si están los tres datos de EmailJS.
  const ready = Boolean(config.emailjs && config.emailjs.publicKey && config.emailjs.serviceId && config.emailjs.templateId);
  let sdkPromise = null;

  function loadSdk() {
    if (!ready) return Promise.resolve(null);
    if (window.emailjs) return Promise.resolve(window.emailjs);
    if (!sdkPromise) {
      sdkPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@5/dist/email.min.js";
        script.onload = () => {
          window.emailjs.init({ publicKey: config.emailjs.publicKey });
          resolve(window.emailjs);
        };
        script.onerror = () => reject(new Error("No se pudo cargar EmailJS"));
        document.head.appendChild(script);
      });
    }
    return sdkPromise;
  }

  function fecha(value) {
    return new Intl.DateTimeFormat("es-CR", { day: "numeric", month: "long" }).format(new Date(`${value}T12:00:00`));
  }

  function rango(request) {
    return `del ${fecha(request.checkIn)} al ${fecha(request.checkOut)}`;
  }

  function primerNombre(request) {
    return String(request.guestName || "").trim().split(/\s+/)[0] || "";
  }

  const SITIO = config.siteUrl || "https://andrjsm.github.io/tucabinacr/";

  function enlaceReservas() {
    return SITIO;
  }

  function enlaceSocio() {
    return new URL("anfitrion.html", SITIO).href;
  }

  // Textos de cada correo. "para" indica quién lo recibe.
  function correo(kind, request, socio) {
    const personas = `${request.guests} ${request.guests === 1 ? "persona" : "personas"}`;
    const extras = request.serviceNames?.length ? ` · Servicios: ${request.serviceNames.join(", ")}` : "";
    const total = request.total ? ` · Total estimado ₡${Number(request.total).toLocaleString("es-CR")}` : "";
    const detalle = `${request.unitName} · ${rango(request)} · ${personas}${extras}${total}`;
    const socioNombre = (request.cabinId === "roble" && socio.nombre) || request.cabinName;
    const textos = {
      recibida: { para: "huesped", asunto: `Recibimos su solicitud en ${socioNombre}`, titulo: "¡Recibimos su solicitud!", mensaje: `Apartamos estas fechas mientras ${socioNombre} le contacta por WhatsApp. Su reserva queda confirmada cuando ${socioNombre} la acepte.`, enlace: enlaceReservas() },
      nueva: { para: "socio", asunto: `Tiene una solicitud nueva de ${request.guestName}`, titulo: "Tiene una solicitud nueva", mensaje: `${request.guestName} quiere reservar. Contáctele por WhatsApp desde su panel antes de las ${hora(request.deadline)}`, enlace: enlaceSocio() },
      confirmada: { para: "huesped", asunto: `Su reserva en ${socioNombre} está confirmada`, titulo: "¡Su reserva está confirmada!", mensaje: `${socioNombre} confirmó su reserva. ¡Le esperamos!`, enlace: enlaceReservas() },
      rechazada: { para: "huesped", asunto: `Sobre su solicitud en ${socioNombre}`, titulo: "Gracias por su interés", mensaje: "Lamentablemente no podemos aceptar su reserva debido a la alta demanda de solicitudes. Agradecemos su interés.", enlace: enlaceReservas() },
      cancelada: { para: "huesped", asunto: `Su reserva en ${socioNombre} fue cancelada`, titulo: "Su reserva fue cancelada", mensaje: `${socioNombre} canceló su reserva. Motivo: ${request.reason || "no indicado"}. Si hay un reembolso, se coordina directamente con el alojamiento.`, enlace: enlaceReservas() },
      vencida: { para: "huesped", asunto: `Su solicitud en ${socioNombre} venció`, titulo: "Su solicitud venció", mensaje: `${socioNombre} no respondió a tiempo y las fechas se liberaron. Puede enviar una solicitud nueva cuando guste.`, enlace: enlaceReservas() },
    };
    const texto = textos[kind];
    if (!texto) return null;
    const destino = texto.para === "socio"
      ? { to_email: socio.correo, to_name: socioNombre }
      : { to_email: request.guestEmail, to_name: request.guestName };
    const responderA = texto.para === "socio" ? request.guestEmail : socio.correo;
    return { ...destino, title: texto.asunto, email: responderA || destino.to_email, asunto: texto.asunto, titulo: texto.titulo, mensaje: texto.mensaje, detalle, enlace: texto.enlace, socio: socioNombre };
  }

  function hora(iso) {
    if (!iso) return "";
    return new Intl.DateTimeFormat("es-CR", { hour: "numeric", minute: "2-digit", hour12: true }).format(new Date(iso));
  }

  // Envía el correo. Devuelve { ok, simulated, error }.
  async function email(kind, request, socio) {
    const params = correo(kind, request, socio);
    if (!params) return { ok: false, error: "Tipo de correo desconocido" };
    if (!params.to_email) return { ok: false, error: params.to_name ? `Falta el correo de ${params.to_name}` : "Falta el correo de destino" };
    if (!ready) {
      console.info("[Demo] Correo no enviado (EmailJS sin configurar):", params);
      return { ok: true, simulated: true, to: params.to_email };
    }
    try {
      const sdk = await loadSdk();
      await sdk.send(config.emailjs.serviceId, config.emailjs.templateId, params);
      return { ok: true, to: params.to_email };
    } catch (error) {
      console.error("EmailJS:", error);
      return { ok: false, error: "No se pudo enviar el correo" };
    }
  }

  // Plantillas fijas de WhatsApp (propuesta de Nitza, módulo 5).
  function whatsappText(kind, request, socio) {
    const nombre = primerNombre(request);
    const socioNombre = (request.cabinId === "roble" && socio.nombre) || request.cabinName;
    const personas = `${request.guests} ${request.guests === 1 ? "persona" : "personas"}`;
    const servicios = request.serviceNames && request.serviceNames.length ? ` También vimos su interés en ${request.serviceNames.join(", ")}.` : "";
    const textos = {
      contacto: `¡Hola ${nombre}! Le escribimos de ${socioNombre} por su solicitud ${rango(request)} para ${personas} en ${request.unitName}.${servicios} ¿Le confirmamos los detalles?`,
      confirmacion: `¡Listo, ${nombre}! Su reserva en ${socioNombre} ${rango(request)} quedó confirmada. Puede verla en ${enlaceReservas()}`,
      rechazo: `Hola ${nombre}, le escribimos de ${socioNombre} por su solicitud ${rango(request)}. Lamentablemente no podemos aceptar su reserva debido a la alta demanda de solicitudes. Agradecemos su interés.`,
      cancelacion: `Hola ${nombre}, le confirmamos que su reserva en ${socioNombre} ${rango(request)} quedó cancelada. Motivo: ${request.reason || "no indicado"}. Esperamos recibirle en otra ocasión.`,
    };
    return textos[kind] || "";
  }

  function whatsappLink(kind, request, socio) {
    const digits = String(request.guestPhone || "").replace(/\D/g, "").slice(-8);
    return `https://wa.me/506${digits}?text=${encodeURIComponent(whatsappText(kind, request, socio))}`;
  }

  return { email, whatsappLink, whatsappText, emailConfigured: () => ready, hora };
})();
