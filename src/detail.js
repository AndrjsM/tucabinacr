// Páginas públicas: el perfil del socio (portada, presentación, cabañas,
// servicios y promociones) y la página de cada cabaña con su galería completa.

function socioWhatsappLink(cabin, unit) {
  const phone = String(Store.settings().whatsapp || "").replace(/\D/g, "").slice(-8);
  if (phone.length !== 8) return "";
  const text = `¡Hola! Vi ${unit ? `la ${unit.name} de ` : ""}${cabin.name} en TuCabinaCR y quisiera hacer una consulta.`;
  return `https://wa.me/506${phone}?text=${encodeURIComponent(text)}`;
}

function renderPromoBadges(cabin) {
  const promos = Alojamiento.promoBadges(Alojamiento.ofertaDe(cabin));
  return promos.length ? `<div class="promo-badges">${promos.map((text) => `<span class="promo-badge">${icon("sell")}${escapeHtml(text)}</span>`).join("")}</div>` : "";
}

// Anfitrión: el socio de la demostración para El Roble; ficticio para los demás.
function hostOf(cabin) {
  if (cabin.id === "roble") {
    const host = Store.settings().anfitrion || {};
    return host.nombre ? host : null;
  }
  return cabin.anfitrion || null;
}

function renderHostCard(cabin) {
  const host = hostOf(cabin);
  if (!host) return "";
  const datos = [host.vive && `${icon("home_pin")}Vive en ${escapeHtml(host.vive)}`, host.desde && `${icon("workspace_premium")}Recibe huéspedes desde ${escapeHtml(host.desde)}`, host.idiomas?.length && `${icon("translate")}Habla ${escapeHtml(host.idiomas.join(", "))}`].filter(Boolean);
  return `<section class="detail-section host-card"><h2>Conozca a su anfitrión</h2>
    <div class="host-card-body">${renderAvatar(host.nombre, host.foto, "account-avatar large")}<div><strong>${escapeHtml(host.nombre)}</strong><small>Socio de ${escapeHtml(cabin.name)}</small>
      ${host.bio ? `<p>${escapeHtml(host.bio)}</p>` : ""}${datos.length ? `<ul class="host-facts">${datos.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}</div></div></section>`;
}

// Perfil del socio
function renderDetail() {
  const cabin = getCabin();
  const lowest = cabin.units.reduce((low, item) => (item.price < low.price ? item : low), cabin.units[0]);
  const wa = socioWhatsappLink(cabin);
  return `<div class="page-shell detail-shell">
    <button class="back-link" type="button" data-route="results">${icon("arrow_back")} Volver a los resultados</button>
    <div class="profile-cover"><img src="${cabin.cover || cabin.image}" alt="Portada de ${escapeHtml(cabin.name)}"></div>
    <div class="detail-header profile-header"><div><span class="owner-eyebrow">PERFIL DEL SOCIO</span><h1>${escapeHtml(cabin.name)}</h1><p>${icon("location_on")} ${cabin.location} · ${cabin.distance}</p><p class="stay-rating">★ 4,9 · ${cabin.units.length} ${cabin.units.length === 1 ? "cabaña" : "cabañas"} · hasta ${cabin.guests} personas</p></div><div class="detail-actions"><button class="ghost-button" type="button" data-action="share">${icon("ios_share")}Compartir</button><button class="ghost-button save-button ${state.favoriteIds.has(cabin.id) ? "is-favorite" : ""}" type="button" data-favorite="${cabin.id}" aria-pressed="${state.favoriteIds.has(cabin.id)}">${icon("favorite")}${state.favoriteIds.has(cabin.id) ? "Guardado" : "Guardar"}</button></div></div>
    ${renderPromoBadges(cabin)}
    <div class="detail-body"><div class="detail-main">
      <section class="detail-intro"><h2>Sobre el alojamiento</h2><p>${escapeHtml(cabin.description)}</p></section>
      ${renderHostCard(cabin)}
      <section class="detail-section"><h2>Nuestras cabañas</h2><p>Elija una para ver sus fotos, comodidades y tarifa.</p>
        <div class="unit-gallery-grid">${cabin.units.map((unit) => `<button class="unit-tile" type="button" data-unit="${unit.id}" aria-label="Ver ${escapeHtml(unit.name)}">
          <span class="unit-tile-photo"><img src="${unit.image}" alt="" loading="lazy">${unit.photos?.length ? `<span class="photo-count-chip">${icon("photo_library")}${unit.photos.length}</span>` : ""}</span>
          <span class="unit-tile-body"><strong>${escapeHtml(unit.name)}</strong><small>${unit.guests} huéspedes · ${unit.bedrooms} ${unit.bedrooms === 1 ? "dormitorio" : "dormitorios"}</small><small>${escapeHtml(unit.info || "")}</small><span class="unit-tile-price">${formatCurrency(unit.price)} <small>/ noche</small></span></span>
        </button>`).join("")}</div></section>
      <section class="detail-section"><h2>Lo que ofrece</h2><p>Comodidades disponibles en sus cabañas.</p><div class="detail-feature-grid">${cabin.amenities.map(([name, label]) => `<div class="detail-feature">${icon(name)}<span>${label}</span></div>`).join("")}</div></section>
      <section class="detail-section"><h2>Servicios adicionales</h2><p>Puede agregarlos al solicitar su reserva; se pagan directamente al alojamiento.</p>${getCabinServices(cabin).map(renderServiceRow).join("")}</section>
      <section class="detail-section"><h2>Ubicación y llegada</h2><p>${cabin.location}. La ubicación exacta se comparte al coordinar la estadía.</p><div class="map-mini" id="detail-map" aria-label="Mapa orientativo de la zona"></div></section>
      <section class="detail-section"><h2>Políticas y horarios</h2><p>${cabin.policy}</p><div class="detail-feature-grid"><div class="detail-feature">${icon("login")}<span>Llegada: ${cabin.checkIn}</span></div><div class="detail-feature">${icon("logout")}<span>Salida: ${cabin.checkOut}</span></div></div></section>
    </div>
    <aside class="detail-aside"><p class="aside-price"><span>Desde</span> <strong>${formatCurrency(lowest.price)}</strong> <span>/ noche</span><br><span>Elija una cabaña y sus fechas</span></p><button class="primary-button full-button" type="button" data-action="book">${icon("calendar_month")}Solicitar reserva</button>${wa ? `<a class="whatsapp-button full-button" href="${wa}" target="_blank" rel="noopener">${icon("chat")}Consultar al socio por WhatsApp</a>` : ""}<div class="inline-note">La solicitud no queda confirmada automáticamente. El socio le contacta para confirmar y coordinar el pago directamente.</div><p class="aside-info">Sin comisión de TuCabinaCR por reserva.</p></aside></div>
  </div>
  <div class="mobile-booking-bar"><span><strong>Desde ${formatCurrency(lowest.price)}</strong><small>por noche · pago directo</small></span><button class="primary-button" type="button" data-action="book">Solicitar</button></div>`;
}

// Fotos de una cabaña: las del socio o las de muestra del catálogo.
function unitPhotos(cabin, unit) {
  if (unit.photos?.length) return { photos: unit.photos, real: true };
  return { photos: [unit.image, cabin.image].filter((src, index, all) => all.indexOf(src) === index), real: false };
}

// Página de una cabaña
function renderUnit() {
  const cabin = getCabin();
  const unit = getSelectedUnit();
  const { photos, real } = unitPhotos(cabin, unit);
  const shown = photos.slice(0, 5);
  const wa = socioWhatsappLink(cabin, unit);
  return `<div class="page-shell detail-shell">
    <button class="back-link" type="button" data-route="detail">${icon("arrow_back")} Volver a ${escapeHtml(cabin.name)}</button>
    <div class="detail-header"><div><span class="owner-eyebrow">${escapeHtml(cabin.name).toUpperCase()}</span><h1>${escapeHtml(unit.name)}</h1><p>${icon("group")} ${unit.guests} huéspedes · ${unit.bedrooms} ${unit.bedrooms === 1 ? "dormitorio" : "dormitorios"}${unit.beds ? ` · ${escapeHtml(unit.beds)}` : ""}</p></div><div class="detail-actions"><button class="ghost-button" type="button" data-action="share">${icon("ios_share")}Compartir</button></div></div>
    <div class="unit-gallery count-${shown.length}">${shown.map((src, index) => `<button type="button" class="unit-gallery-item" data-lightbox="${index}" aria-label="Ampliar foto ${index + 1}"><img src="${src}" alt="Foto ${index + 1} de ${escapeHtml(unit.name)}"></button>`).join("")}
      <button class="secondary-button gallery-all" type="button" data-lightbox="0">${icon("photo_library")}Ver ${photos.length === 1 ? "la foto" : `las ${photos.length} fotos`}</button></div>
    ${real ? "" : `<p class="prototype-note">Ilustraciones de ejemplo: el socio todavía no cargó fotos de esta cabaña.</p>`}
    ${renderPromoBadges(cabin)}
    <div class="detail-body"><div class="detail-main">
      <section class="detail-intro"><h2>Sobre esta cabaña</h2><p>${escapeHtml(unit.description || cabin.description)}</p></section>
      <section class="detail-section"><h2>Comodidades de la cabaña</h2><div class="detail-feature-grid">${(unit.amenities || cabin.amenities).map(([name, label]) => `<div class="detail-feature">${icon(name)}<span>${label}</span></div>`).join("")}</div></section>
      ${cabin.units.length > 1 ? `<section class="detail-section"><h2>Otras cabañas de ${escapeHtml(cabin.name)}</h2><div class="unit-gallery-grid compact">${cabin.units.filter((item) => item.id !== unit.id).map((item) => `<button class="unit-tile" type="button" data-unit="${item.id}"><span class="unit-tile-photo"><img src="${item.image}" alt="" loading="lazy"></span><span class="unit-tile-body"><strong>${escapeHtml(item.name)}</strong><small>${item.guests} huéspedes</small><span class="unit-tile-price">${formatCurrency(item.price)} <small>/ noche</small></span></span></button>`).join("")}</div></section>` : ""}
    </div>
    <aside class="detail-aside"><p class="aside-price"><strong>${formatCurrency(unit.price)}</strong> <span>/ noche</span><br><span>Hasta ${unit.guests} huéspedes</span></p><button class="primary-button full-button" type="button" data-action="book-unit" data-id="${unit.id}">${icon("calendar_month")}Solicitar esta cabaña</button>${wa ? `<a class="whatsapp-button full-button" href="${wa}" target="_blank" rel="noopener">${icon("chat")}Consultar al socio por WhatsApp</a>` : ""}<div class="inline-note">Elija fechas y servicios en el siguiente paso. El socio le contacta para confirmar.</div></aside></div>
  </div>
  <div class="mobile-booking-bar"><span><strong>${formatCurrency(unit.price)}</strong><small>por noche · pago directo</small></span><button class="primary-button" type="button" data-action="book-unit" data-id="${unit.id}">Solicitar</button></div>`;
}

// Galería ampliable (ALO-10): flechas, teclado y deslizar en el celular.
function openLightbox(index) {
  const cabin = getCabin();
  const { photos } = unitPhotos(cabin, getSelectedUnit());
  state.lightbox = { photos, index: Math.max(0, Math.min(index, photos.length - 1)) };
  renderLightbox();
}

function renderLightbox() {
  document.querySelector("#lightbox")?.remove();
  if (!state.lightbox) return;
  const { photos, index } = state.lightbox;
  document.body.insertAdjacentHTML("beforeend", `<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Galería de fotos">
    <button class="lightbox-close" type="button" data-lightbox-nav="close" aria-label="Cerrar">${icon("close")}</button>
    <span class="lightbox-counter">${index + 1} / ${photos.length}</span>
    ${photos.length > 1 ? `<button class="lightbox-arrow prev" type="button" data-lightbox-nav="-1" aria-label="Foto anterior">${icon("chevron_left")}</button>` : ""}
    <img src="${photos[index]}" alt="Foto ${index + 1} de ${photos.length}">
    ${photos.length > 1 ? `<button class="lightbox-arrow next" type="button" data-lightbox-nav="1" aria-label="Foto siguiente">${icon("chevron_right")}</button>` : ""}
    <div class="lightbox-thumbs">${photos.map((src, i) => `<button type="button" data-lightbox-go="${i}" class="${i === index ? "active" : ""}" aria-label="Ver foto ${i + 1}"><img src="${src}" alt=""></button>`).join("")}</div>
  </div>`);
  document.querySelector("#lightbox .lightbox-close").focus();
}

function moveLightbox(delta) {
  if (!state.lightbox) return;
  const total = state.lightbox.photos.length;
  state.lightbox.index = (state.lightbox.index + delta + total) % total;
  renderLightbox();
}

function closeLightbox() {
  state.lightbox = null;
  renderLightbox();
}
