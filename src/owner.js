function getCabinServices(cabin) {
  return [...cabin.services, ...(state.ownerServices[cabin.id] || [])];
}

function renderServiceRow(service) {
  return `<article class="service-row"><span class="service-icon">${icon(service.icon)}</span><span><strong>${escapeHtml(service.name)}</strong><small>${escapeHtml(service.detail)}</small></span><span class="service-price">${escapeHtml(service.price)}</span></article>`;
}

function renderOwner() {
  if (state.session?.role !== "owner") {
    return `<div class="page-shell owner-shell"><div class="empty-state">${icon("cottage")}<h1>Su espacio de socio</h1><p>Entre como socio de Cabinas El Roble para recibir las solicitudes, contactar por WhatsApp y confirmar o cancelar reservas.</p><button class="primary-button" type="button" data-action="owner-login">Entrar como socio</button><p class="prototype-note">Demostración: no pide contraseña.</p></div></div>`;
  }
  const cabin = getCabin("roble");
  return `<div class="page-shell owner-shell">
    <div class="owner-heading"><div><span class="owner-eyebrow">PANEL DEL SOCIO · DEMOSTRACIÓN</span><h1>Hola, ${escapeHtml(state.session.name)}</h1><p>Atienda las solicitudes de ${cabin.name} desde el celular.</p></div><button class="secondary-button" type="button" data-owner-cabin="${cabin.id}">${icon("visibility")}Ver mi cabina</button></div>
    <div class="owner-inbox-layout">${Solicitudes.renderOwnerInbox()}${Solicitudes.renderOwnerSettings()}</div>
    <h2 class="owner-subtitle">Servicios del alojamiento</h2>
    <div class="owner-layout"><section class="form-card"><h2>Agregar un servicio</h2><p class="page-subtitle">Cuente a sus huéspedes qué pueden disfrutar durante su visita.</p>
      <form class="owner-form" id="service-form">
        <div class="input-stack"><label for="service-name">Nombre del servicio</label><input id="service-name" name="name" maxlength="80" placeholder="Ej. Desayuno típico" required></div>
        <div class="input-stack"><label for="service-detail">Descripción</label><textarea id="service-detail" name="detail" maxlength="240" placeholder="Describa el servicio para sus huéspedes" required></textarea></div>
        <div class="input-stack"><label for="service-price">Precio en colones</label><input id="service-price" name="price" type="number" min="0" max="100000000" step="1" placeholder="3500" required></div>
        <button class="primary-button" type="submit">${icon("add")}Agregar servicio</button>
      </form>
    </section>
    <section class="form-card owner-services"><h2>Servicios de ${cabin.name}</h2><p class="page-subtitle">Así se mostrarán en la ficha y en la solicitud de reserva.</p>${getCabinServices(cabin).map(renderServiceRow).join("")}</section></div>
  </div>`;
}

function renderComingSoon() {
  return `<div class="auth-shell"><section class="auth-card construction-card">
    <div class="construction-scene"><img src="src/images/cabin-forest.svg" alt="Ilustración de una cabaña en construcción"><span>${icon("construction")}</span></div>
    <p class="owner-eyebrow">ESTAMOS CONSTRUYENDO</p><h1>Próximamente</h1>
    <p>Esta función todavía no está disponible en la demostración. ¡Estamos preparando algo especial para usted!</p>
    <button class="secondary-button" type="button" data-action="construction-tap">${icon("handyman")}Ayudar a construir</button>
    <p class="construction-message" aria-live="polite"></p>
    <button class="primary-button full-button" type="button" data-route="home">Volver a explorar</button>
  </section></div>`;
}
