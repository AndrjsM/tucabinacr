function getCabinServices(cabin) {
  return cabin.services;
}

function renderServiceRow(service) {
  return `<article class="service-row"><span class="service-icon">${icon(service.icon)}</span><span><strong>${escapeHtml(service.name)}</strong><small>${escapeHtml(service.detail)}</small></span><span class="service-price">${escapeHtml(service.price)}</span></article>`;
}

// Panel del socio. Solo se entra por este enlace (anfitrion.html): el huésped no lo ve en su menú.
function renderOwner() {
  if (state.session?.role !== "owner") {
    return `<div class="page-shell owner-shell"><div class="empty-state">${icon("cottage")}<h1>Acceso para socios</h1><p>Entre como socio de Cabinas El Roble para recibir solicitudes, editar su alojamiento y confirmar o rechazar reservas.</p><button class="primary-button" type="button" data-action="owner-login">Entrar como socio</button><p class="prototype-note">Demostración: no pide contraseña. En la plataforma real, Nitza crea e invita la cuenta del socio (CTA-01).</p></div></div>`;
  }
  const cabin = getCabin("roble");
  const interesados = Store.guests().filter((guest) => (guest.guardados || []).includes(cabin.id)).length;
  return `<div class="page-shell owner-shell">
    <div class="owner-heading"><div><span class="owner-eyebrow">PANEL DEL SOCIO · DEMOSTRACIÓN</span><h1>Hola, ${escapeHtml(state.session.name)}</h1><p>Atienda las solicitudes, administre sus cabañas y su perfil de ${escapeHtml(cabin.name)}.</p><span class="saved-count-chip">${icon("favorite")}${interesados === 1 ? "1 huésped guardó" : `${interesados} huéspedes guardaron`} su alojamiento</span></div><button class="secondary-button" type="button" data-owner-cabin="${cabin.id}">${icon("visibility")}Ver mi perfil público</button></div>
    <nav class="owner-tabs" aria-label="Secciones del panel"><a href="#solicitudes">${icon("inbox")}Solicitudes</a><a href="#mis-cabanas">${icon("cottage")}Mis cabañas</a><a href="#mi-perfil">${icon("storefront")}Mi perfil</a></nav>
    <div class="owner-inbox-layout" id="solicitudes">${Solicitudes.renderOwnerInbox()}${Solicitudes.renderOwnerSettings()}</div>
    ${Alojamiento.renderOwnerListing(cabin)}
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
