function renderDetail() {
  const cabin = getCabin();
  const unit = cabin.units.reduce((low, item) => (item.price < low.price ? item : low), cabin.units[0]);
  const photos = cabin.id === "roble" ? Alojamiento.listPhotos() : [];
  const promos = cabin.id === "roble" ? Alojamiento.promoBadges() : [];
  const gallery = photos.length
    ? photos.slice(0, 3).map((src, index) => `<img src="${src}" alt="Foto ${index + 1} de ${escapeHtml(cabin.name)}">`).join("")
    : `<img src="${cabin.image}" alt="Ilustración de ${cabin.name}"><img src="${cabin.units[0].image}" alt="Unidad ilustrativa"><img src="${cabin.units[1]?.image || cabin.image}" alt="Vista ilustrativa del alojamiento">`;
  return `<div class="page-shell detail-shell">
    <button class="back-link" type="button" data-route="results">${icon("arrow_back")} Volver a los resultados</button>
    <div class="detail-header"><div><h1>${cabin.name}</h1><p>${icon("location_on")} ${cabin.location} · ${cabin.distance}</p><p class="stay-rating">★ 4,9 · Alojamiento de ejemplo</p></div><div class="detail-actions"><button class="ghost-button" type="button" data-action="share">${icon("ios_share")}Compartir</button><button class="ghost-button" type="button" data-favorite="${cabin.id}" aria-pressed="${state.favoriteIds.has(cabin.id)}">${icon("favorite")}Guardar</button></div></div>
    <div class="gallery gallery-${Math.min(3, photos.length || 3)}" aria-label="Galería del alojamiento">${gallery}</div>
    ${promos.length ? `<div class="promo-badges">${promos.map((text) => `<span class="promo-badge">${icon("sell")}${escapeHtml(text)}</span>`).join("")}</div>` : ""}
    <div class="detail-body"><div class="detail-main">
      <section class="detail-intro"><h2>Un lugar para hacer una pausa</h2><p>${cabin.description}</p></section>
      <section class="detail-section"><h2>Lo que ofrece</h2><p>Comodidades disponibles en este alojamiento.</p><div class="detail-feature-grid">${cabin.amenities.map(([name, label]) => `<div class="detail-feature">${icon(name)}<span>${label}</span></div>`).join("")}</div></section>
      <section class="detail-section"><h2>Elija dónde hospedarse</h2><p>Capacidad y tarifa por noche de cada unidad.</p>${cabin.units.map((item) => `<article class="unit-card"><img src="${item.image}" alt="" loading="lazy"><div><h3>${item.name}</h3><p>Hasta ${item.guests} huéspedes · ${item.bedrooms} ${item.bedrooms === 1 ? "dormitorio" : "dormitorios"}</p><p>${item.info}</p></div><div class="unit-price">${formatCurrency(item.price)}<small>por noche</small></div></article>`).join("")}</section>
      <section class="detail-section"><h2>Servicios adicionales</h2><p>Puede agregarlos al solicitar su reserva; se pagan directamente al alojamiento.</p>${getCabinServices(cabin).map(renderServiceRow).join("")}</section>
      <section class="detail-section"><h2>Ubicación y llegada</h2><p>${cabin.location}. La ubicación exacta se comparte al coordinar la estadía.</p><div class="map-mini" id="detail-map" aria-label="Mapa orientativo de la zona"></div></section>
      <section class="detail-section"><h2>Políticas y horarios</h2><p>${cabin.policy}</p><div class="detail-feature-grid"><div class="detail-feature">${icon("login")}<span>Llegada: ${cabin.checkIn}</span></div><div class="detail-feature">${icon("logout")}<span>Salida: ${cabin.checkOut}</span></div></div></section>
    </div>
    <aside class="detail-aside"><p class="aside-price"><span>Desde</span> <strong>${formatCurrency(unit.price)}</strong> <span>/ noche</span><br><span>Elija unidad y fechas para calcular su estadía</span></p><button class="primary-button full-button" type="button" data-action="book">${icon("calendar_month")}Consultar disponibilidad</button><div class="inline-note">La solicitud no queda confirmada automáticamente. El socio le contactará para confirmar disponibilidad y coordinar el pago directamente.</div><div class="map-mini"><iframe title="Mapa de OpenStreetMap centrado en ${cabin.location}" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=${cabin.coordinates[1] - .015}%2C${cabin.coordinates[0] - .01}%2C${cabin.coordinates[1] + .015}%2C${cabin.coordinates[0] + .01}&layer=mapnik&marker=${cabin.coordinates[0]}%2C${cabin.coordinates[1]}"></iframe></div><p class="aside-info">Sin comisión de TuCabinaCR por reserva.</p></aside></div>
    <p class="prototype-note">Imágenes, nombres, servicios y tarifas de muestra para el prototipo. Verifique la información directamente con el socio.</p>
  </div>
  <div class="mobile-booking-bar"><span><strong>Desde ${formatCurrency(unit.price)}</strong><small>por noche · pago directo</small></span><button class="primary-button" type="button" data-action="book">Consultar fechas</button></div>`;
}
