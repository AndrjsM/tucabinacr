// Solicitudes de reserva: reglas (plazos, noches ocupadas), "Mis reservas" del
// huésped y bandeja del socio. Usa funciones globales de app.js (state, render,
// toast, icon, escapeHtml, formatCurrency, formatDate, getCabin).
const Solicitudes = (() => {
  const ACTIVE = ["nueva", "contactada"];
  const LABELS = { nueva: "Nueva", contactada: "Contactada", confirmada: "Confirmada", completada: "Completada", rechazada: "Rechazada", cancelada: "Cancelada", vencida: "Vencida" };
  const BADGE = { nueva: "", contactada: "contacted", confirmada: "confirmed", completada: "confirmed", rechazada: "cancelled", cancelada: "cancelled", vencida: "cancelled" };
  const knownIds = new Set();
  const expiring = new Set();

  // Plazo de contacto: 3 horas si llega de 6:00 a. m. a 6:00 p. m.;
  // si llega de noche, hasta las 9:00 a. m. siguientes.
  function contactDeadline(from = new Date()) {
    const date = new Date(from);
    const hour = date.getHours();
    if (hour >= 6 && hour < 18) return new Date(date.getTime() + 3 * 3600000);
    if (hour >= 18) date.setDate(date.getDate() + 1);
    date.setHours(9, 0, 0, 0);
    return date;
  }

  function effectiveStatus(request) {
    if (ACTIVE.includes(request.status) && request.deadline && new Date(request.deadline) < new Date()) return "vencida";
    if (request.status === "confirmada" && request.checkOut && new Date(`${request.checkOut}T12:00:00`) < new Date(new Date().toDateString())) return "completada";
    return request.status;
  }

  function nightsOf(request) {
    const nights = [];
    const day = new Date(`${request.checkIn}T12:00:00`);
    const end = new Date(`${request.checkOut}T12:00:00`);
    while (day < end) {
      nights.push(toDateInput(day));
      day.setDate(day.getDate() + 1);
    }
    return nights;
  }

  // Noches ocupadas de muestra para poblar los calendarios de la demostración.
  // Se calculan desde hoy, así siempre hay fechas cercanas ocupadas. Algunos
  // alojamientos quedan llenos los próximos días para mostrar «No disponible».
  function hash(text) {
    let h = 7;
    for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return h;
  }

  const LLENOS = ["musgo-neblina", "sol-tamarindo", "mono-titi", "vista-lago"];
  const CASI_LLENOS = ["marea-alta", "brisa-caribena", "sendero-nuboso", "guiones-verde"];

  function demoNights(cabinId, unitId) {
    const nights = new Set();
    const add = (offset, length) => {
      for (let i = 0; i < length; i++) nights.add(toDateInput(addDays(today, offset + i)));
    };
    const h = hash(`${cabinId}/${unitId}`);
    add(3 + (h % 5), 2 + (h % 3));
    add(12 + (h % 6), 3);
    add(22 + ((h >> 4) % 8), 2 + ((h >> 3) % 3));
    add(33 + ((h >> 6) % 6), 2);
    if (LLENOS.includes(cabinId)) add(0, 4);
    const casiLlenos = CASI_LLENOS.includes(cabinId) && cabins.find((cabin) => cabin.id === cabinId)?.units[0]?.id === unitId;
    if (casiLlenos) add(0, 3);
    return nights;
  }

  function occupiedNights(cabinId, unitId) {
    const nights = demoNights(cabinId, unitId);
    Store.all().forEach((request) => {
      if (request.cabinId !== cabinId || request.unitId !== unitId) return;
      if (![...ACTIVE, "confirmada"].includes(effectiveStatus(request))) return;
      nightsOf(request).forEach((night) => nights.add(night));
    });
    return nights;
  }

  // El huésped es la cuenta con la que se ingresó (ver guestProfile en app.js).
  function guest() {
    return guestProfile();
  }

  // Completa la solicitud con los datos más recientes del huésped registrados en Firebase.
  function withGuest(request) {
    if (!request) return request;
    const profile = Store.guest(request.guestEmail);
    return profile ? { ...request, guestName: profile.name || request.guestName, guestPhone: profile.phone || request.guestPhone } : request;
  }

  function serviceLines(request) {
    const servicios = request.desglose?.servicios || [];
    const descuentos = request.desglose?.descuentos || [];
    if (!servicios.length && !descuentos.length) return request.serviceNames?.length ? `<p>Servicios: ${request.serviceNames.map(escapeHtml).join(", ")}</p>` : "";
    return `<ul class="quote-lines">${servicios.map((item) => `<li>${icon("add_circle")}${escapeHtml(item.name)} <span>${formatCurrency(item.monto)}</span></li>`).join("")}${descuentos.map((item) => `<li class="discount">${icon("sell")}${escapeHtml(item.label)} <span>−${formatCurrency(item.monto)}</span></li>`).join("")}</ul>`;
  }

  function countdown(iso) {
    const ms = new Date(iso) - new Date();
    if (ms <= 0) return "Plazo vencido";
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return `Quedan ${h} h ${String(m).padStart(2, "0")} min ${String(s).padStart(2, "0")} s`;
  }

  // Primera noche ocupada dentro de una estadía, o "" si todas están libres.
  // La salida puede caer en una noche ocupada: ese día llega el otro huésped.
  function rangeConflict(cabinId, unitId, checkIn, checkOut) {
    const busy = occupiedNights(cabinId, unitId);
    return nightsOf({ checkIn, checkOut }).find((night) => busy.has(night)) || "";
  }

  // Última salida posible si se llega en checkIn: el día de la siguiente noche ocupada.
  function lastCheckout(cabinId, unitId, checkIn) {
    const busy = occupiedNights(cabinId, unitId);
    return [...busy].filter((night) => night > checkIn).sort()[0] || "";
  }

  // ---------- Calendario de disponibilidad (página de solicitud) ----------
  function renderAvailability(cabinId, unitId, checkIn, checkOut) {
    const occupied = occupiedNights(cabinId, unitId);
    const choosingCheckout = Boolean(state.pickingCheckout);
    const limit = choosingCheckout ? lastCheckout(cabinId, unitId, checkIn) : "";
    const conflict = rangeConflict(cabinId, unitId, checkIn, checkOut);
    const start = new Date(today);
    const offset = (start.getDay() + 6) % 7; // lunes primero
    start.setDate(start.getDate() - offset);
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      const value = toDateInput(day);
      const past = day < today;
      const busy = occupied.has(value);
      // Eligiendo la salida: se puede salir el día en que llega otro huésped, pero no saltarse su reserva.
      const checkoutOnly = choosingCheckout && busy && value === limit;
      const beyond = choosingCheckout && limit && value > limit;
      const blocked = past || (busy && !checkoutOnly) || beyond;
      const selected = value === checkIn || value === checkOut;
      const inRange = value > checkIn && value < checkOut;
      const classes = ["cal-day", past ? "is-past" : "", busy && !checkoutOnly ? "is-busy" : "", checkoutOnly ? "is-checkout-only" : "", beyond && !busy ? "is-blocked" : "", selected ? "is-selected" : "", inRange ? "is-range" : ""].filter(Boolean).join(" ");
      const label = `${formatDate(value, { day: "numeric", month: "long" })}${checkoutOnly ? ", disponible solo para salida" : busy ? ", ocupado" : beyond ? ", no disponible: hay una reserva antes" : past ? "" : ", disponible"}`;
      cells.push(`<button type="button" class="${classes}" data-day="${value}" ${blocked ? "disabled" : ""} aria-label="${label}">${day.getDate() === 1 ? `<small>${formatDate(value, { month: "short" })}</small>` : ""}${day.getDate()}</button>`);
    }
    return `<div class="cal-head">${["L", "K", "M", "J", "V", "S", "D"].map((d) => `<span>${d}</span>`).join("")}</div>
      <div class="cal-grid">${cells.join("")}</div>
      <div class="cal-legend"><span class="lg-selected">Su selección</span><span class="lg-busy">Ocupado</span>${choosingCheckout && limit ? `<span class="lg-checkout">Solo salida</span>` : ""}</div>
      ${conflict ? `<p class="availability-error" role="alert">${icon("event_busy")}La noche del ${formatDate(conflict, { day: "numeric", month: "long" })} ya está reservada. Elija otras fechas.</p>` : ""}
      <p class="inline-note">${choosingCheckout ? `Ahora toque el día de salida${limit ? ` (a más tardar el ${formatDate(limit, { day: "numeric", month: "long" })})` : ""}.` : "Toque el día de llegada y luego el de salida. Las noches ocupadas no se pueden elegir."}</p>`;
  }

  // ---------- Mis reservas (huésped) ----------
  function renderGuestReservations() {
    const me = guest();
    const head = `<div class="home-heading"><h1>Mis reservas</h1><p>El estado se actualiza solo cuando el socio responde.</p></div>`;
    if (!me) {
      return `<div class="page-shell">${head}<div class="empty-state">${icon("calendar_month")}<h2>Ingrese para ver sus reservas</h2><p>Cree su cuenta de huésped o ingrese con el correo con el que se registró.</p>
        <div class="profile-actions"><button class="primary-button" type="button" data-action="auth-reservations">Crear cuenta o ingresar</button><button class="ghost-button" type="button" data-cabin="roble">Ir a Cabinas El Roble</button></div></div></div>`;
    }
    const mine = Store.all().filter((item) => String(item.guestEmail).toLowerCase() === String(me.email).toLowerCase());
    if (!mine.length) {
      return `<div class="page-shell">${head}<div class="empty-state">${icon("calendar_month")}<h2>No hay solicitudes para ${escapeHtml(me.email)}</h2><p>${Store.isReady() ? "Envíe una solicitud desde la página del alojamiento." : "Cargando…"}</p><button class="primary-button" type="button" data-cabin="roble" style="margin-top:14px">Ir a Cabinas El Roble</button></div></div>`;
    }
    return `<div class="page-shell">${head}<div class="reservation-list">${mine.map(renderGuestCard).join("")}</div>
      <p class="prototype-note">Solicitudes de ${escapeHtml(me.email)}.</p></div>`;
  }

  function renderGuestCard(request) {
    const status = effectiveStatus(request);
    const cabin = getCabin(request.cabinId);
    const socio = Store.settings();
    const steps = ["Solicitud enviada", "El socio le contacta", "Reserva confirmada"];
    const active = { nueva: 0, contactada: 1, confirmada: 2, completada: 3 }[status];
    const messages = {
      nueva: `Apartamos estas fechas mientras ${escapeHtml(cabin.name)} le contacta por WhatsApp.`,
      contactada: `${escapeHtml(cabin.name)} ya le escribió por WhatsApp para coordinar los detalles y el pago.`,
      confirmada: "¡Listo! Su reserva quedó confirmada.",
      completada: "Su estadía ya pasó. ¡Gracias por visitarnos!",
      rechazada: "Lamentablemente no podemos aceptar su reserva debido a la alta demanda de solicitudes. Agradecemos su interés.",
      cancelada: `El socio canceló su reserva. Motivo: ${escapeHtml(request.reason || "no indicado")}. Si hay un reembolso, se coordina directamente con el alojamiento.`,
      vencida: "El socio no respondió a tiempo y las fechas se liberaron. Puede enviar una solicitud nueva.",
    };
    const socioPhone = String(socio.whatsapp || "").replace(/\D/g, "").slice(-8);
    return `<article class="reservation-card"><div class="reservation-cover"><img src="${cabin.image}" alt=""><span class="reservation-location">${escapeHtml(cabin.location)}</span></div>
      <div class="reservation-content"><div class="reservation-heading"><div><h2>${escapeHtml(cabin.name)}</h2><p>${escapeHtml(request.unitName)} · ${request.guests} ${request.guests === 1 ? "persona" : "personas"}</p></div><span class="status-badge ${BADGE[status]}">${LABELS[status]}</span></div>
        <div class="reservation-dates"><span>Fechas de estadía · ${request.nights} ${request.nights === 1 ? "noche" : "noches"}</span><strong>${formatDate(request.checkIn)} – ${formatDate(request.checkOut)}</strong></div>
        ${active !== undefined ? `<div class="timeline">${steps.map((step, index) => `<div class="timeline-step ${index < active ? "done" : ""} ${index === active ? "current" : ""}">${step}</div>`).join("")}</div>` : ""}
        ${serviceLines(request)}
        <div class="reservation-detail">${messages[status] || ""} Total estimado: <strong>${formatCurrency(request.total)}</strong>, pago directo al alojamiento.</div>
        ${socioPhone && ["nueva", "contactada", "confirmada"].includes(status) ? `<div class="reservation-actions"><a class="ghost-button" href="https://wa.me/506${socioPhone}" target="_blank" rel="noopener">${icon("chat")}Escribir al socio por WhatsApp</a></div>` : ""}
      </div></article>`;
  }

  // ---------- Bandeja del socio ----------
  function renderOwnerInbox() {
    const filtro = state.inboxCabin || "todos";
    const all = Store.all().filter((item) => filtro === "todos" || item.cabinId === filtro);
    const opciones = [["todos", "Todos los alojamientos"], ...cabins.map((cabin) => [cabin.id, cabin.name])]
      .map(([id, name]) => `<option value="${id}" ${id === filtro ? "selected" : ""}>${escapeHtml(name)}</option>`).join("");
    const filtroHtml = `<div class="input-stack inbox-filter"><label for="inbox-filter">Alojamiento</label><select id="inbox-filter">${opciones}</select><small class="field-hint">En la demostración, este panel recibe las solicitudes de todos los alojamientos.</small></div>`;
    const groups = [
      ["Por atender", all.filter((item) => ACTIVE.includes(effectiveStatus(item)))],
      ["Confirmadas", all.filter((item) => effectiveStatus(item) === "confirmada")],
      ["Cerradas", all.filter((item) => ["rechazada", "cancelada", "vencida", "completada"].includes(effectiveStatus(item)))],
    ];
    const body = !Store.isReady()
      ? `<p class="page-subtitle">Cargando solicitudes…</p>`
      : all.length
        ? groups.filter(([, items]) => items.length).map(([title, items]) => `<h3 class="inbox-group">${title} <span>${items.length}</span></h3>${items.map(renderOwnerCard).join("")}`).join("")
        : `<div class="empty-state inbox-empty">${icon("inbox")}<h2>No tiene solicitudes todavía</h2><p>Cuando un huésped solicite, le avisamos aquí al instante y por correo.</p></div>`;
    return `<section class="form-card inbox-card"><div class="inbox-head"><h2>Solicitudes</h2><span class="live-dot">${Store.mode === "firebase" ? "En vivo" : "Solo este navegador"}</span></div>${filtroHtml}${body}</section>`;
  }

  function renderOwnerCard(original) {
    const request = withGuest(original);
    const status = effectiveStatus(request);
    const socio = Store.settings();
    const wa = (kind) => Notify.whatsappLink(kind, request, socio);
    let actions = "";
    if (status === "nueva") {
      actions = `<a class="whatsapp-button" href="${wa("contacto")}" target="_blank" rel="noopener" data-socio="contactar" data-id="${request.id}">${icon("chat")}Contactar por WhatsApp</a>
        <button class="ghost-button" type="button" data-socio="rechazar" data-id="${request.id}">Rechazar</button>`;
    } else if (status === "contactada") {
      actions = `<button class="primary-button" type="button" data-socio="confirmar" data-id="${request.id}">${icon("check_circle")}Confirmar reserva</button>
        <button class="ghost-button" type="button" data-socio="rechazar" data-id="${request.id}">Rechazar</button>
        <a class="link-button" href="${wa("contacto")}" target="_blank" rel="noopener">Escribir de nuevo</a>`;
    } else if (status === "confirmada") {
      actions = `<a class="whatsapp-button" href="${wa("confirmacion")}" target="_blank" rel="noopener">${icon("chat")}Enviar confirmación por WhatsApp</a>
        <button class="ghost-button" type="button" data-socio="cancelar" data-id="${request.id}">Cancelar reserva</button>`;
    } else if (status === "rechazada") {
      actions = `<a class="ghost-button" href="${wa("rechazo")}" target="_blank" rel="noopener">${icon("chat")}Avisar por WhatsApp</a>`;
    } else if (status === "cancelada") {
      actions = `<a class="ghost-button" href="${wa("cancelacion")}" target="_blank" rel="noopener">${icon("chat")}Avisar por WhatsApp</a>`;
    }
    const timer = ACTIVE.includes(status) ? `<span class="countdown" data-deadline="${request.deadline}">${countdown(request.deadline)}</span>` : "";
    const step = status === "nueva" ? `Contacte al huésped antes de las ${Notify.hora(request.deadline)}` : status === "contactada" ? `Confirme antes de las ${Notify.hora(request.deadline)}` : "";
    return `<article class="inbox-item ${status}">
      <div class="inbox-item-head"><span class="status-badge ${BADGE[status]}">${LABELS[status]}</span>${timer}</div>
      <h3 class="inbox-guest">${renderAvatar(request.guestName, Store.guest(request.guestEmail)?.foto, "account-avatar small")}${escapeHtml(request.guestName)}</h3>
      <p><strong>${escapeHtml(request.cabinName || "")}</strong> · ${escapeHtml(request.unitName)} · ${formatDate(request.checkIn)} al ${formatDate(request.checkOut)} · ${request.nights} ${request.nights === 1 ? "noche" : "noches"} · ${request.guests} ${request.guests === 1 ? "persona" : "personas"}</p>
      <p>Total estimado <strong>${formatCurrency(request.total)}</strong> · ${escapeHtml(request.guestPhone)} · ${escapeHtml(request.guestEmail)}</p>
      ${serviceLines(request)}
      ${request.reason ? `<p>Motivo: ${escapeHtml(request.reason)}</p>` : ""}
      ${step ? `<p class="inbox-step">${step}</p>` : ""}
      ${actions ? `<div class="inbox-actions">${actions}</div>` : ""}
    </article>`;
  }

  function renderOwnerSettings() {
    const socio = Store.settings();
    return `<section class="form-card"><h2>Ajustes de la demostración</h2><p class="page-subtitle">Aquí llegan los avisos de solicitudes nuevas. Se comparten con todos los teléfonos.</p>
      <form class="owner-form" id="socio-settings">
        <div class="input-stack"><label for="socio-nombre">Nombre del alojamiento</label><input id="socio-nombre" name="nombre" value="${escapeHtml(socio.nombre || "")}" required></div>
        <div class="input-stack"><label for="socio-correo">Correo del socio</label><input id="socio-correo" name="correo" type="email" value="${escapeHtml(socio.correo || "")}" placeholder="socio@correo.com"></div>
        <div class="input-stack"><label for="socio-whatsapp">WhatsApp del socio (+506)</label><input id="socio-whatsapp" name="whatsapp" inputmode="numeric" value="${escapeHtml(socio.whatsapp || "")}" placeholder="8888 8888"></div>
        <button class="secondary-button" type="submit">Guardar ajustes</button>
      </form>
      <div class="notice-box">Datos compartidos: <strong>${Store.mode === "firebase" ? "Firebase, en vivo entre teléfonos" : "solo este navegador (configure Firebase para usar varios teléfonos)"}</strong>. Correos: <strong>${Notify.emailConfigured() ? "EmailJS, se envían de verdad" : "sin configurar, solo se simulan"}</strong>.</div>
      <button class="ghost-button" type="button" data-socio="reiniciar" style="margin-top:12px">${icon("restart_alt")}Reiniciar demostración</button>
    </section>`;
  }

  // ---------- Modales del socio ----------
  function modal(html) {
    closeModal();
    document.body.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" id="cancel-modal" role="presentation"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">${html}</section></div>`);
    document.querySelector("#cancel-modal input, #cancel-modal select, #cancel-modal a, #cancel-modal button")?.focus();
  }

  function confirmModal(request) {
    modal(`<h2 id="modal-title">Confirmar reserva</h2><p>${escapeHtml(request.guestName)} · ${formatDate(request.checkIn)} al ${formatDate(request.checkOut)}. Las noches quedan reservadas y el huésped recibe la confirmación por correo.</p>
      <div class="modal-actions"><button class="primary-button" type="button" data-socio="confirmar-ok" data-id="${request.id}">Confirmar</button><button class="ghost-button" type="button" data-action="close-modal">Volver</button></div>`);
  }

  function reasonModal(request, kind) {
    if (kind === "rechazar") {
      modal(`<h2 id="modal-title">Rechazar solicitud</h2><p>Las noches quedan libres y ${escapeHtml(request.guestName)} recibe un mensaje cortés:</p><p><em>«Lamentablemente no podemos aceptar su reserva debido a la alta demanda de solicitudes. Agradecemos su interés.»</em></p>
        <div class="modal-actions"><button class="primary-button" type="button" data-socio="rechazar-ok" data-id="${request.id}">Rechazar</button><button class="ghost-button" type="button" data-action="close-modal">Volver</button></div>`);
      return;
    }
    const reasons = ["El huésped canceló por WhatsApp", "Cambio de planes del huésped", "Problema en el alojamiento", "Otro"];
    modal(`<h2 id="modal-title">Cancelar reserva</h2><p>Las noches quedan libres y ${escapeHtml(request.guestName)} recibe un correo con el motivo.</p>
      <div class="input-stack"><label for="reason">Motivo</label><select id="reason">${reasons.map((r) => `<option>${r}</option>`).join("")}</select></div>
      <div class="modal-actions"><button class="primary-button" type="button" data-socio="cancelar-ok" data-id="${request.id}">Cancelar reserva</button><button class="ghost-button" type="button" data-action="close-modal">Volver</button></div>`);
  }

  function doneModal(title, emailResult, waKind, request) {
    const socio = Store.settings();
    const emailLine = emailResult.ok
      ? emailResult.simulated ? `Correo simulado para ${escapeHtml(emailResult.to)} (EmailJS sin configurar).` : `Le enviamos un correo a ${escapeHtml(emailResult.to)}.`
      : `No se envió el correo: ${escapeHtml(emailResult.error)}.`;
    modal(`<h2 id="modal-title">${title}</h2><p>${emailLine}</p>${waKind ? `<p>Avísele también por WhatsApp: se abre con el mensaje listo, solo toque enviar.</p>` : ""}
      <div class="modal-actions">${waKind ? `<a class="whatsapp-button" href="${Notify.whatsappLink(waKind, request, socio)}" target="_blank" rel="noopener" data-action="close-modal">${icon("chat")}Enviar por WhatsApp</a>` : ""}<button class="ghost-button" type="button" data-action="close-modal">Listo</button></div>`);
  }

  // ---------- Acciones ----------
  async function handle(button) {
    const action = button.dataset.socio;
    const request = button.dataset.id ? withGuest(Store.get(button.dataset.id)) : null;
    const socio = Store.settings();
    switch (action) {
      case "contactar":
        // El enlace abre WhatsApp; aquí se registra el contacto y se extiende el plazo 12 horas.
        await Store.update(request.id, { status: "contactada", contactedAt: new Date().toISOString(), deadline: new Date(Date.now() + 12 * 3600000).toISOString() });
        toast(`Solicitud de ${request.guestName} marcada como contactada.`);
        break;
      case "confirmar":
        confirmModal(request);
        break;
      case "confirmar-ok": {
        button.disabled = true;
        await Store.update(request.id, { status: "confirmada", confirmedAt: new Date().toISOString() });
        const result = await Notify.email("confirmada", request, socio);
        doneModal("Reserva confirmada", result, "confirmacion", request);
        break;
      }
      case "rechazar":
      case "cancelar":
        reasonModal(request, action);
        break;
      case "rechazar-ok":
      case "cancelar-ok": {
        const reason = action === "rechazar-ok" ? "Alta demanda de solicitudes" : document.querySelector("#reason").value;
        const status = action === "rechazar-ok" ? "rechazada" : "cancelada";
        button.disabled = true;
        await Store.update(request.id, { status, reason, closedAt: new Date().toISOString() });
        const result = await Notify.email(status, { ...request, reason }, socio);
        doneModal(status === "rechazada" ? "Solicitud rechazada" : "Reserva cancelada", result, status === "rechazada" ? "rechazo" : "cancelacion", { ...request, reason });
        break;
      }
      case "reiniciar":
        if (window.confirm("¿Borrar todas las solicitudes y las cuentas de huéspedes de la demostración? Se eliminan los nombres, correos y teléfonos registrados. La ficha del alojamiento se conserva.")) {
          await Store.reset();
          toast("Demostración reiniciada: se borraron las solicitudes y los huéspedes.");
        }
        break;
    }
  }

  // Al detectar que venció un plazo, el panel del socio lo registra y avisa al huésped.
  function processExpired() {
    if (state.session?.role !== "owner") return;
    Store.all().forEach(async (request) => {
      if (!ACTIVE.includes(request.status) || effectiveStatus(request) !== "vencida" || expiring.has(request.id)) return;
      expiring.add(request.id);
      await Store.update(request.id, { status: "vencida", closedAt: new Date().toISOString() });
      await Notify.email("vencida", withGuest(request), Store.settings());
    });
  }

  function onStoreChange() {
    const fresh = Store.all().filter((item) => !knownIds.has(item.id));
    const firstLoad = knownIds.size === 0;
    fresh.forEach((item) => knownIds.add(item.id));
    if (!firstLoad && state.session?.role === "owner" && fresh.some((item) => item.status === "nueva")) {
      const item = fresh.find((entry) => entry.status === "nueva");
      toast(`${icon("notifications_active")} Solicitud nueva de ${escapeHtml(item.guestName)}`);
    }
    processExpired();
    const modalOpen = document.querySelector("#cancel-modal");
    const typing = document.activeElement?.matches("input, textarea, select");
    const editing = document.querySelector("form[data-dirty]");
    if (["reservations", "owner"].includes(state.screen) && !modalOpen && !typing && !editing) {
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
    }
    const availability = document.querySelector("#availability");
    if (availability && state.screen === "booking") availability.innerHTML = renderAvailability(state.cabinId, getSelectedUnit().id, state.checkIn, state.checkOut);
  }

  function start() {
    Store.subscribe(onStoreChange);
    window.addEventListener("demo-error", (event) => toast(event.detail));
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-socio]");
      if (!button) return;
      if (button.tagName !== "A") event.preventDefault();
      handle(button).catch((error) => {
        console.error(error);
        toast("No se pudo guardar el cambio. Revise la conexión.");
      });
    });
    window.setInterval(() => {
      document.querySelectorAll("[data-deadline]").forEach((element) => { element.textContent = countdown(element.dataset.deadline); });
      if (Store.isReady()) processExpired();
    }, 1000);
    Store.init();
  }

  // Cabañas de un alojamiento libres en esas fechas.
  function freeUnits(cabin, checkIn, checkOut) {
    const wanted = nightsOf({ checkIn, checkOut });
    return cabin.units.filter((unit) => {
      const busy = occupiedNights(cabin.id, unit.id);
      return !wanted.some((night) => busy.has(night));
    });
  }

  return { start, contactDeadline, occupiedNights, rangeConflict, lastCheckout, freeUnits, nightsOf, renderAvailability, renderGuestReservations, renderOwnerInbox, renderOwnerSettings, guest };
})();
