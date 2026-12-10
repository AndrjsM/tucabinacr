const app = document.querySelector("#app");
const toastRegion = document.querySelector("#toast-region");
const profileButton = document.querySelector("#profile-button");
const profileMenu = document.querySelector("#profile-menu");
const today = new Date();
today.setHours(0, 0, 0, 0);

const cabins = [
  {
    id: "roble",
    name: "Cabinas El Roble",
    location: "La Fortuna, San Carlos",
    province: "Alajuela",
    zone: "La Fortuna",
    guests: 6,
    price: 30000,
    coordinates: [10.4683, -84.6427],
    distance: "3 km del centro",
    image: "src/images/cabin-forest.svg",
    amenities: [["pool", "Piscina"], ["wifi", "Wi-Fi"], ["pets", "Acepta mascotas"], ["kitchen", "Cocina equipada"]],
    description: "Un alojamiento familiar rodeado de naturaleza, con espacios tranquilos para disfrutar la zona del Arenal. Consulte directamente con el socio la disponibilidad de sus unidades.",
    checkIn: "2:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "Las políticas de cambios o cancelación se coordinan directamente con el socio.",
    services: [
      { icon: "restaurant", name: "Restaurante El Fogón", detail: "Desayunos tradicionales preparados al momento.", price: "Desde ₡3 500" },
      { icon: "hiking", name: "Sendero a la catarata", detail: "Sendero privado en los alrededores del alojamiento.", price: "₡5 000 / persona" },
      { icon: "hot_tub", name: "Tour de aguas termales", detail: "Experiencia con transporte coordinado localmente.", price: "Desde ₡15 000" },
    ],
    units: [
      { id: "familiar", name: "Cabina Familiar", guests: 6, bedrooms: 2, price: 45000, info: "Cocina equipada · Vista a las montañas", image: "src/images/cabin-forest.svg" },
      { id: "pareja", name: "Cabina Pareja", guests: 2, bedrooms: 1, price: 30000, info: "Cama king · Terraza privada", image: "src/images/cabin-lake.svg" },
    ],
  },
  ...ALOJAMIENTOS_DEMO.map((def) => Alojamiento.ficha(def)),
];

const zones = [
  { name: "La Fortuna", subtitle: "Volcán y termales", image: fotoUrl("cabana-pasto") },
  { name: "Monteverde", subtitle: "Bosque nuboso", image: fotoUrl("monteverde") },
  { name: "Manuel Antonio", subtitle: "Playa y selva", image: fotoUrl("manuel-antonio") },
  { name: "Pérez Zeledón", subtitle: "Montaña y ríos", image: fotoUrl("montana") },
  { name: "Cerro de la Muerte", subtitle: "Bosque nuboso y quetzales", image: fotoUrl("dota-1") },
  { name: "Caribe Sur", subtitle: "Playas de Limón", image: fotoUrl("pv-playa") },
  { name: "Santa Teresa", subtitle: "Surf en Puntarenas", image: fotoUrl("st-pesca") },
  { name: "Playa Hermosa", subtitle: "Atardeceres en Guanacaste", image: fotoUrl("hermosa-atardecer") },
];

const state = {
  screen: "home",
  previousScreen: "home",
  cabinId: cabins[0].id,
  selectedUnitId: cabins[0].units[0].id,
  location: "",
  checkIn: toDateInput(today),
  checkOut: toDateInput(addDays(today, 2)),
  adults: 2,
  children: 0,
  activeFilters: new Set(),
  resultView: "both",
  selectedCabinId: null,
  favoriteIds: new Set(),
  ownerServices: {},
  session: null,
  mode: "huesped",
  editingUnit: null,
  inboxCabin: "todos",
  lightbox: null,
  authTab: "register",
  authRole: "huesped",
  nextAfterLogin: "home",
  pendingReservation: null,
  reservation: null,
  historyTab: "active",
  cancelReason: "Cambio de planes o fechas",
  cancelNote: "",
};

const pageFiles = { home: "./", results: "resultados.html", detail: "cabina.html", unit: "unidad.html", booking: "solicitud.html", auth: "ingresar.html", reservations: "reservas.html", saved: "guardados.html", account: "cuenta.html", owner: "anfitrion.html", comingSoon: "proximamente.html" };

function toDateInput(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function nightsBetween(start, end) {
  const startDate = new Date(`${start}T12:00:00`);
  const endDate = new Date(`${end}T12:00:00`);
  return Math.max(0, Math.round((endDate - startDate) / 86400000));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("es-CR", { style: "currency", currency: "CRC", maximumFractionDigits: 0 }).format(value).replace(/\u00a0/g, " ");
}

function formatDate(value, options = { day: "numeric", month: "short" }) {
  if (!value) return "Seleccione una fecha";
  return new Intl.DateTimeFormat("es-CR", options).format(new Date(`${value}T12:00:00`));
}

function icon(name, extra = "") {
  return `<span class="material-symbols-outlined ${extra}" aria-hidden="true">${name}</span>`;
}

function getCabin(id = state.cabinId) {
  return cabins.find((cabin) => cabin.id === id) || cabins[0];
}

function getSelectedUnit() {
  const cabin = getCabin();
  return cabin.units.find((unit) => unit.id === state.selectedUnitId) || cabin.units[0];
}

function navigate(screen, options = {}) {
  if (state.screen === "results" && mapInstance) { mapInstance.remove(); mapInstance = null; }
  if (state.screen === "detail" && detailMapInstance) { detailMapInstance.remove(); detailMapInstance = null; }
  state.previousScreen = state.screen;
  state.screen = screen;
  if (screen === "owner" && state.session?.role === "owner" && state.mode !== "socio") { state.mode = "socio"; persistDemoState(); }
  if (screen === "results") state.resultView = "both";
  if (options.updateUrl !== false) {
    const url = new URL(pageFiles[screen], window.location.href);
    if (screen === "detail" || screen === "booking" || screen === "unit") url.searchParams.set("id", state.cabinId);
    if (screen === "unit") url.searchParams.set("unidad", state.selectedUnitId);
    if (screen === "auth") url.searchParams.set("siguiente", state.nextAfterLogin);
    try {
      history.pushState(null, "", url);
    } catch (error) {
      toast("No se pudo actualizar la dirección de la página. Abra la demo mediante un servidor web.");
      console.error("No se pudo actualizar la URL:", error);
    }
  }
  saveDraft();
  render();
  if (options.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
  if (screen === "results") window.setTimeout(initializeMap, 70);
  if (screen === "detail") window.setTimeout(initializeDetailMap, 70);
}

function toast(message) {
  toastRegion.innerHTML = `<div class="toast" role="status">${message}</div>`;
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => { toastRegion.innerHTML = ""; }, 3400);
}

function getFilteredCabins() {
  const query = state.location.trim().toLocaleLowerCase("es");
  return cabins.filter((cabin) => {
    const matchesText = !query || `${cabin.zone} ${cabin.location} ${cabin.province} ${cabin.name}`.toLocaleLowerCase("es").includes(query);
    const matchesGuests = cabin.units.some((unit) => unit.guests >= state.adults + state.children);
    const matchesAmenities = [...state.activeFilters].every((filter) => {
      if (filter === "pets") return cabin.amenities.some(([, label]) => label.toLocaleLowerCase("es").includes("mascota"));
      if (filter === "pool") return cabin.amenities.some(([name]) => name === "pool");
      if (filter === "wifi") return cabin.amenities.some(([name]) => name === "wifi");
      return true;
    });
    return matchesText && matchesGuests && matchesAmenities;
  });
}

function renderAmenityTags(cabin, limit = 3) {
  return cabin.amenities.slice(0, limit).map(([name, label]) => `<span class="amenity-tag">${icon(name)}${label}</span>`).join("");
}

// Botón de corazón (tarjetas) con su estado.
function favoriteButton(cabin) {
  const favorite = state.favoriteIds.has(cabin.id);
  return `<button class="favorite-button ${favorite ? "is-favorite" : ""}" type="button" data-favorite="${cabin.id}" aria-pressed="${favorite}" aria-label="${favorite ? "Quitar de guardados" : "Guardar"} ${escapeHtml(cabin.name)}" title="${favorite ? "Quitar de guardados" : "Guardar"}">${icon("favorite")}</button>`;
}

// Guardados primero, conservando el orden original entre iguales.
const savedFirst = (list) => [...list].sort((a, b) => state.favoriteIds.has(b.id) - state.favoriteIds.has(a.id));

function renderStayCard(cabin) {
  const favorite = state.favoriteIds.has(cabin.id);
  return `<article class="stay-card" data-cabin="${cabin.id}" tabindex="0" role="button" aria-label="Ver detalles de ${cabin.name}">
    <div class="stay-photo"><img src="${cabin.image}" alt="Foto de ${cabin.name}" loading="lazy"><span class="stay-location-chip">${cabin.province}</span>
      ${favoriteButton(cabin)}${favorite ? `<span class="saved-chip">${icon("favorite")}Guardado</span>` : ""}
    </div>
    <div class="stay-content"><div class="stay-name-row"><h3 class="stay-name">${cabin.name}</h3><span class="stay-rating">★ 4,9</span></div>
      <p class="stay-meta">${cabin.location} · Hasta ${cabin.guests} personas</p>
      <div class="amenity-row">${renderAmenityTags(cabin, 2)}</div>
      <div class="stay-price-row"><span class="stay-price">${formatCurrency(cabin.price)} <small>/ noche</small></span><span class="details-link">Ver detalles →</span></div>
    </div>
  </article>`;
}

// Créditos de las fotos de muestra (licencias libres de Wikimedia Commons).
function renderPhotoCredits() {
  const items = Object.values(FOTOS).map((foto) => `<li><a href="${foto.pagina}" target="_blank" rel="noopener">${escapeHtml(foto.autor)}</a> · ${escapeHtml(foto.licencia)}</li>`).join("");
  return `<details class="photo-credits"><summary>Fotos de Wikimedia Commons · nombres, precios y contactos son ficticios</summary><ul>${items}</ul></details>`;
}

function renderHome() {
  const saved = cabins.filter((cabin) => state.favoriteIds.has(cabin.id));
  const others = cabins.filter((cabin) => !state.favoriteIds.has(cabin.id));
  return `<div class="page-shell home-shell">
    <div class="home-heading"><h1>Encuentre su próxima escapada</h1><p>Cabinas y hospedajes en Costa Rica, directo con cada socio.</p></div>
    <ol class="how-it-works" aria-label="Cómo funciona una reserva">
      <li>${icon("event")}<span><strong>Solicite</strong> fechas y servicios</span></li>
      <li>${icon("chat")}<span><strong>El socio le escribe</strong> por WhatsApp en pocas horas</span></li>
      <li>${icon("payments")}<span><strong>Coordinan el pago</strong> directo, sin comisión</span></li>
      <li>${icon("mark_email_read")}<span><strong>Recibe la confirmación</strong> por correo y WhatsApp</span></li>
    </ol>
    <form class="search-panel" id="home-search">
      <div class="search-field"><label for="search-location">¿A dónde quiere ir?</label><input id="search-location" name="location" autocomplete="off" placeholder="La Fortuna, Dota, Cahuita, Santa Teresa…" value="${escapeHtml(state.location)}"></div>
      <div class="search-field"><label for="search-checkin">Llegada</label><input id="search-checkin" name="checkin" type="date" min="${toDateInput(today)}" value="${state.checkIn}"></div>
      <div class="search-field"><label for="search-checkout">Salida</label><input id="search-checkout" name="checkout" type="date" min="${toDateInput(addDays(today, 1))}" value="${state.checkOut}"></div>
      <div class="search-field"><label for="search-guests">Personas</label><select id="search-guests" name="guests">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${n === state.adults + state.children ? "selected" : ""}>${n} ${n === 1 ? "persona" : "personas"}</option>`).join("")}</select></div>
      <button class="primary-button search-submit" type="submit">${icon("search")}<span>Buscar cabinas</span></button>
    </form>
    <span class="piloto2-chip">${icon("schedule")}Búsqueda por zona y mapa: Piloto 2, fuera del alcance actual</span>

    ${saved.length ? `<section class="recommended-section saved-section" aria-labelledby="saved-title"><div class="section-head"><h2 id="saved-title">${icon("favorite")}Sus guardados</h2><span class="section-count">${saved.length} ${saved.length === 1 ? "alojamiento" : "alojamientos"}</span></div>
      <div class="recommend-grid">${saved.map(renderStayCard).join("")}</div>
    </section>` : ""}

    <section class="recommended-section" aria-labelledby="recommended-title"><div class="section-head"><h2 id="recommended-title">${saved.length ? "Más cabinas" : "Cabinas recomendadas"}</h2><button type="button" data-action="all-cabins">Ver en mapa</button></div>
      ${saved.length ? "" : `<p class="saved-hint">${icon("favorite")}Toque el corazón para guardar un alojamiento: sus guardados aparecen primero aquí.</p>`}
      <div class="recommend-grid">${others.map(renderStayCard).join("")}</div>
      ${renderPhotoCredits()}
    </section>
  </div>`;
}

// Disponibilidad de un alojamiento en las fechas buscadas.
function cabinAvailability(cabin) {
  if (nightsBetween(state.checkIn, state.checkOut) < 1) return { free: cabin.units.length, total: cabin.units.length };
  return { free: Solicitudes.freeUnits(cabin, state.checkIn, state.checkOut).length, total: cabin.units.length };
}

function renderAvailabilityBadge(cabin) {
  const { free, total } = cabinAvailability(cabin);
  if (free === 0) return `<span class="availability-badge is-full">${icon("event_busy")}No disponible en esas fechas</span>`;
  if (free < total) return `<span class="availability-badge is-few">${icon("event_available")}${free === 1 ? "Queda 1 cabaña" : `Quedan ${free} cabañas`}</span>`;
  return `<span class="availability-badge">${icon("event_available")}Disponible</span>`;
}

function renderResultCard(cabin) {
  const full = cabinAvailability(cabin).free === 0;
  return `<article class="result-card ${state.selectedCabinId === cabin.id ? "is-selected" : ""} ${full ? "is-full" : ""}" data-cabin="${cabin.id}" tabindex="0" role="button" aria-label="Ver detalles de ${cabin.name}${full ? ", no disponible en esas fechas" : ""}">
    <div class="result-photo"><img src="${cabin.image}" alt="Foto de ${cabin.name}" loading="lazy">${renderAvailabilityBadge(cabin)}${favoriteButton(cabin)}</div>
    <div class="result-info"><div><div class="result-title-row"><h2>${cabin.name}</h2><span class="stay-rating">★ 4,9</span></div>
      <p class="result-location">${cabin.location} · ${cabin.distance}</p><p class="result-capacity">Hasta ${cabin.guests} personas</p>
      <div class="amenity-row">${renderAmenityTags(cabin, 2)}</div></div>
      <div class="result-price">Desde ${formatCurrency(cabin.price)} <small>/ noche</small></div>
    </div>
  </article>`;
}

let mapInstance = null;
let mapMarkers = new Map();
let detailMapInstance = null;

function renderResults() {
  const filtered = getFilteredCabins();
  const locationTitle = state.location.trim() || "Costa Rica";
  return `<div class="results-toolbar">
    <form class="results-search" id="results-search">
      <input aria-label="Destino" name="location" placeholder="¿A dónde quiere ir?" value="${escapeHtml(state.location)}">
      <input aria-label="Llegada" name="checkin" type="date" min="${toDateInput(today)}" value="${state.checkIn}">
      <input aria-label="Salida" name="checkout" type="date" min="${toDateInput(addDays(today, 1))}" value="${state.checkOut}">
      <button class="primary-button" type="submit">${icon("search")}Buscar</button>
    </form>
    <div class="filter-row" aria-label="Filtros de alojamiento">
      ${[["pets", "pets", "Mascotas"], ["pool", "pool", "Piscina"], ["wifi", "wifi", "Wi-Fi"]].map(([key, ico, label]) => `<button class="filter-chip ${state.activeFilters.has(key) ? "selected" : ""}" type="button" data-filter="${key}">${icon(ico)}${label}</button>`).join("")}
      <button class="filter-chip" type="button" data-action="guests">${icon("group")} ${state.adults + state.children} pers. ${icon("expand_more")}</button>
    </div>
  </div>
  <div class="page-shell">
    <div class="results-heading"><div><h1>Cabinas en ${escapeHtml(locationTitle)}</h1><p>${filtered.length} ${filtered.length === 1 ? "alojamiento" : "alojamientos"} · Directo con cada socio</p><span class="piloto2-chip">${icon("schedule")}Marketplace con mapa: Piloto 2</span></div>
      <div class="view-toggle" aria-label="Vista de resultados">
        <button type="button" class="${state.resultView === "list" ? "selected" : ""}" data-view="list">${icon("list")}Lista</button>
        <button type="button" class="${state.resultView !== "list" ? "selected" : ""}" data-view="map">${icon("map")}Mapa</button>
      </div>
    </div>
    <div class="results-layout" data-view="${state.resultView}">
      <section class="results-list" aria-label="Alojamientos encontrados">${filtered.length ? savedFirst(filtered).sort((a, b) => (cabinAvailability(a).free === 0) - (cabinAvailability(b).free === 0)).map(renderResultCard).join("") : `<div class="empty-state">${icon("search_off")}<h2>No encontramos cabinas</h2><p>Pruebe otra zona o quite alguno de los filtros.</p></div>`}</section>
      <section class="map-panel" aria-label="Mapa de alojamientos">
        <div id="map" role="application" aria-label="Mapa de alojamientos"></div>
        <div class="map-overlay"><button class="map-control" type="button" data-action="recenter">${icon("my_location")}Centrar mapa</button></div>
        <span class="map-caption">Ubicaciones aproximadas de alojamientos de demostración · © OpenStreetMap</span>
      </section>
    </div>
  </div>`;
}

function bookingQuote(unit, nights, serviceIds) {
  return Alojamiento.quote({ unitPrice: unit.price, nights, guests: state.adults + state.children, serviceIds }, Alojamiento.ofertaDe(getCabin()));
}

function renderBooking() {
  const cabin = getCabin();
  const unit = getSelectedUnit();
  const nights = Math.max(0, nightsBetween(state.checkIn, state.checkOut));
  const selected = state.pendingReservation?.services || [];
  const offered = Alojamiento.serviciosOfrecidos(Alojamiento.ofertaDe(cabin));
  const quote = bookingQuote(unit, nights, selected);
  const me = guestProfile();
  const paquete = Alojamiento.ofertaDe(cabin).paquete;
  const conflict = nights > 0 && Solicitudes.rangeConflict(cabin.id, unit.id, state.checkIn, state.checkOut);
  return `<div class="page-shell booking-shell">
    <button class="back-link" type="button" data-route="detail">${icon("arrow_back")}Volver al alojamiento</button>
    <div class="booking-head"><h1>Solicitud de reserva</h1><p>${cabin.name} · ${cabin.location}</p></div>
    <div class="booking-layout"><form class="booking-form" id="booking-form">
      <section class="form-card"><h2>1. Seleccione su unidad</h2>${cabin.units.map((item) => `<label class="unit-option"><input type="radio" name="unit" value="${item.id}" ${item.id === unit.id ? "checked" : ""}><img class="unit-option-photo" src="${item.image}" alt=""><span class="unit-option-main"><strong>${item.name}</strong><small>Hasta ${item.guests} personas · ${item.info}</small></span><span class="unit-option-price">${formatCurrency(item.price)}<small>por noche</small></span></label>`).join("")}</section>
      <section class="form-card"><h2>2. Elija sus fechas</h2><div class="booking-dates"><div class="input-stack"><label for="booking-checkin">Llegada</label><input id="booking-checkin" name="checkin" type="date" min="${toDateInput(today)}" value="${state.checkIn}" required></div><div class="input-stack"><label for="booking-checkout">Salida</label><input id="booking-checkout" name="checkout" type="date" min="${toDateInput(addDays(today, 1))}" value="${state.checkOut}" required></div></div><div class="availability" id="availability">${Solicitudes.renderAvailability(cabin.id, unit.id, state.checkIn, state.checkOut)}</div></section>
      <section class="form-card"><h2>3. ¿Cuántas personas viajan?</h2>
        ${renderStepper("adults", "Adultos", "Mayores de 12 años", state.adults, 1, unit.guests)}
        ${renderStepper("children", "Niños", "De 0 a 12 años", state.children, 0, unit.guests)}
        <p class="prototype-note">Capacidad de esta unidad: hasta ${unit.guests} huéspedes.</p>
      </section>
      <section class="form-card"><h2>4. Agregue servicios a su estadía</h2><p class="page-subtitle">Opcionales. ${paquete?.activa && paquete.pct > 0 ? `<strong>Agregue ${paquete.min} o más y ahorre ${paquete.pct}% en servicios.</strong>` : ""}</p>
        ${offered.length ? offered.map((service) => `<label class="service-choice"><input type="checkbox" name="service" value="${service.id}" ${selected.includes(service.id) ? "checked" : ""}>${icon(service.icon)}<span><strong>${escapeHtml(service.name)}</strong><small>${escapeHtml(service.detail)}</small></span><span class="service-choice-price">${formatCurrency(service.precio)}<small>${Alojamiento.UNIDADES[service.unidad]}</small></span></label>`).join("") : `<p class="page-subtitle">Este alojamiento no ofrece servicios adicionales.</p>`}
      </section>
      <section class="form-card"><h2>5. Sus datos de contacto</h2>
        ${me ? `<div class="profile-summary">${icon("verified_user")}<span><strong>${escapeHtml(me.name)}</strong><small>${escapeHtml(me.email)} · WhatsApp ${escapeHtml(me.phone || "sin registrar")}</small></span></div>
          <p class="page-subtitle">Los tomamos de su cuenta. Ahí le llegan los avisos de esta solicitud. <button class="link-button" type="button" data-route="account">Actualizar mis datos</button></p>
          <label class="consent-row"><input type="checkbox" name="whatsapp-consent" required ${state.pendingReservation?.consent ? "checked" : ""}><span>Acepto que el alojamiento me contacte por WhatsApp sobre esta solicitud. <strong>(Obligatorio)</strong></span></label>`
        : `<div class="profile-summary is-empty">${icon("person_add")}<span><strong>Cree su cuenta para enviar la solicitud</strong><small>Solo nombre, correo y WhatsApp. Sin contraseña en esta demostración.</small></span></div>
          <div class="profile-actions"><button class="primary-button" type="button" data-action="auth-booking">Crear mi cuenta</button><button class="ghost-button" type="button" data-action="auth-booking-login">Ya tengo cuenta</button></div>`}
      </section>
    </form>
    <aside class="price-card"><h2>Resumen del precio</h2>
      <div class="price-line"><span>${unit.name}</span><strong>${formatCurrency(unit.price)} × ${nights} ${nights === 1 ? "noche" : "noches"}</strong></div>
      ${quote.servicios.map((item) => `<div class="price-line"><span>${escapeHtml(item.name)}<small>${escapeHtml(item.detalle)}</small></span><strong>${formatCurrency(item.monto)}</strong></div>`).join("")}
      ${quote.descuentos.map((item) => `<div class="price-line discount"><span>${escapeHtml(item.label)}</span><strong>−${formatCurrency(item.monto)}</strong></div>`).join("")}
      <div class="price-line"><span>Comisión de TuCabinaCR</span><strong>${formatCurrency(0)}</strong></div>
      <div class="price-total"><span>Total estimado<br><small>Pago directo al alojamiento</small></span><strong>${formatCurrency(quote.total)}</strong></div>
      ${quote.totalDescuentos ? `<p class="saving-note">${icon("sell")}Ahorra ${formatCurrency(quote.totalDescuentos)} con las promociones del socio.</p>` : ""}
      <div class="inline-note">Al enviar la solicitud, las fechas quedan pendientes de confirmación. El socio le contacta por WhatsApp para coordinar los detalles y el pago directo.</div>
      ${conflict ? `<p class="availability-error">${icon("event_busy")}Esas fechas cruzan una reserva existente.</p>` : ""}
      <button class="primary-button" type="button" data-action="submit-booking" ${conflict ? "disabled" : ""}>Solicitar reserva · ${formatCurrency(quote.total)}</button>
    </aside></div>
    <div class="booking-sticky-submit"><button class="primary-button" type="button" data-action="submit-booking" ${conflict ? "disabled" : ""}>${conflict ? "Elija fechas disponibles" : `Solicitar reserva · ${formatCurrency(quote.total)}`}</button></div>
  </div>`;
}

function renderStepper(key, title, caption, value, min, max) {
  return `<div class="guest-count-row"><span><strong>${title}</strong><small>${caption}</small></span><span class="stepper"><button type="button" data-step="${key}" data-delta="-1" aria-label="Disminuir ${title.toLocaleLowerCase("es")}" ${value <= min ? "disabled" : ""}>${icon("remove")}</button><output>${value}</output><button type="button" data-step="${key}" data-delta="1" aria-label="Aumentar ${title.toLocaleLowerCase("es")}" ${value + (key === "adults" ? state.children : state.adults) >= max ? "disabled" : ""}>${icon("add")}</button></span></div>`;
}

function renderReservations() {
  return Solicitudes.renderGuestReservations();
}

// Guardados del huésped: se guardan en su cuenta de Firebase cuando tiene sesión.
function renderSaved() {
  const saved = cabins.filter((cabin) => state.favoriteIds.has(cabin.id));
  const guest = state.session?.role === "guest";
  const head = `<div class="home-heading"><h1>Guardados</h1><p>${guest ? "Quedan en su cuenta: los ve en cualquier teléfono donde ingrese." : "Ingrese para conservarlos en su cuenta."}</p></div>`;
  if (!saved.length) {
    return `<div class="page-shell">${head}<div class="empty-state">${icon("favorite")}<h2>Todavía no tiene guardados</h2><p>Toque el corazón de un alojamiento para tenerlo a mano aquí.</p><button class="primary-button" type="button" data-route="home">Explorar cabinas</button></div></div>`;
  }
  return `<div class="page-shell">${head}
    ${guest ? "" : `<p class="saved-hint">${icon("info")}Estos guardados están solo en este navegador. <button class="text-link" type="button" data-action="auth-login">Ingresar</button></p>`}
    <div class="recommend-grid saved-grid">${saved.map(renderStayCard).join("")}</div>
  </div>`;
}

// Guarda la lista de guardados en la cuenta del huésped.
function syncFavoritesToAccount() {
  if (state.session?.role !== "guest") return Promise.resolve();
  const current = Store.guest(state.session.email) || { name: state.session.name, email: state.session.email, phone: state.session.phone };
  return Store.saveGuest({ ...current, guardados: [...state.favoriteIds] }).catch((error) => {
    console.error(error);
    toast("No se pudo guardar en su cuenta. Queda en este teléfono.");
  });
}

// Al ingresar: une lo guardado sin sesión con lo que ya tenía la cuenta.
function mergeFavoritesFromAccount(profile) {
  const before = state.favoriteIds.size;
  (profile?.guardados || []).forEach((id) => state.favoriteIds.add(id));
  persistDemoState();
  const fromAccount = new Set(profile?.guardados || []);
  if ([...state.favoriteIds].some((id) => !fromAccount.has(id)) || before !== state.favoriteIds.size) syncFavoritesToAccount();
}

// Ingreso del socio (desde el panel o desde «Ingresar» como socio).
function ownerLogin() {
  state.session = { name: Store.settings().anfitrion?.nombre || "Socio de Cabinas El Roble", email: Store.settings().correo || "anfitrion@tucabinacr.cr", role: "owner" };
  state.mode = "socio";
  persistDemoState();
  navigate("owner");
  toast("Entró al panel del socio.");
}

// Perfil con el que se reserva: la cuenta del huésped o, en modo huésped, los datos del socio.
function guestProfile() {
  if (state.session?.role === "guest") return state.session;
  if (state.session?.role === "owner") {
    const socio = Store.settings();
    return socio.correo ? { name: socio.nombre || state.session.name, email: socio.correo, phone: socio.whatsapp || "" } : null;
  }
  return null;
}

function renderProtected(message) {
  return `<div class="page-shell"><div class="empty-state">${icon("person")}<h2>${escapeHtml(message)}</h2><p>Cree su cuenta de huésped con su nombre, correo y WhatsApp.</p><button class="primary-button" type="button" data-action="auth-reservations" style="margin-top:14px">Crear cuenta o ingresar</button></div></div>`;
}

const IDIOMAS = ["Español", "Inglés", "Francés", "Alemán", "Portugués", "Italiano"];

// Foto de perfil de la cuenta abierta (Firebase: huespedes/<correo> o ajustes/socio).
function sessionPhoto() {
  if (!state.session) return "";
  if (state.session.role === "owner") return Store.settings().anfitrion?.foto || "";
  return Store.guest(state.session.email)?.foto || "";
}

function renderAvatar(name, foto, className = "account-avatar") {
  return foto ? `<span class="${className} has-photo"><img src="${foto}" alt="Foto de ${escapeHtml(name)}"></span>` : `<span class="${className}">${initials(name)}</span>`;
}

function renderAccount() {
  if (!state.session) return renderProtected("Inicie sesión para consultar su cuenta.");
  const owner = state.session.role === "owner";
  const socio = Store.settings();
  const host = socio.anfitrion || {};
  const me = owner
    ? { name: host.nombre || state.session.name, email: socio.correo || "", phone: socio.whatsapp || "" }
    : { ...state.session, ...(Store.guest(state.session.email) || {}) };
  const foto = sessionPhoto();
  const photoCard = `<section class="account-card account-card-photo">${renderAvatar(me.name, foto, "account-avatar large")}
      <span><h2>${escapeHtml(me.name)}</h2><p>${owner ? `Socio de ${escapeHtml(getCabin("roble").name)}` : "Huésped"}${me.email ? ` · ${escapeHtml(me.email)}` : ""}</p>
        <span class="avatar-actions"><label class="ghost-button small-button">${icon("add_a_photo")}${foto ? "Cambiar foto" : "Poner foto de perfil"}<input type="file" accept="image/jpeg,image/png,image/webp" data-avatar-input hidden></label>${foto ? `<button class="ghost-button small-button" type="button" data-action="remove-avatar">${icon("delete")}Quitar</button>` : ""}</span>
        <small class="field-hint">${owner ? "Los huéspedes la ven en su perfil público." : "El socio la ve junto a su solicitud."}</small></span></section>`;
  const contact = `
        <div class="input-stack"><label for="profile-name">${owner ? "Su nombre" : "Nombre completo"}</label><input id="profile-name" name="name" maxlength="80" value="${escapeHtml(me.name)}" required></div>
        <div class="input-stack"><label for="profile-email">Correo</label><input id="profile-email" name="email" type="email" value="${escapeHtml(me.email)}" required><small class="field-hint">${owner ? "Aquí le llegan los avisos de solicitudes nuevas." : "Ahí le llegan las confirmaciones. Si lo cambia, sus solicitudes pasan al correo nuevo."}</small></div>
        <div class="input-stack"><label for="profile-phone">WhatsApp (+506)</label><input id="profile-phone" name="phone" inputmode="numeric" value="${escapeHtml(me.phone || "")}" placeholder="8888 8888" required></div>`;
  const form = owner
    ? `<section class="form-card account-edit"><h2>Sobre mí como socio</h2><p class="page-subtitle">Así se presenta a los huéspedes en «Conozca a su anfitrión».</p>
      <form class="owner-form" id="socio-perfil-form" novalidate>${contact}
        <div class="input-stack"><label for="host-bio">Quién soy</label><textarea id="host-bio" name="bio" rows="4" maxlength="400" placeholder="Cuente quién es, cómo empezó con las cabañas y qué le gusta recomendar de la zona.">${escapeHtml(host.bio || "")}</textarea></div>
        <div class="account-grid"><div class="input-stack"><label for="host-vive">Vivo en</label><input id="host-vive" name="vive" maxlength="60" value="${escapeHtml(host.vive || "")}" placeholder="La Fortuna, San Carlos"></div>
        <div class="input-stack"><label for="host-desde">Recibo huéspedes desde</label><input id="host-desde" name="desde" type="number" min="1970" max="${today.getFullYear()}" value="${escapeHtml(host.desde || "")}" placeholder="2015"></div></div>
        <fieldset class="chip-fieldset"><legend>Idiomas</legend>${IDIOMAS.map((idioma) => `<label class="check-chip"><input type="checkbox" name="idiomas" value="${idioma}" ${(host.idiomas || ["Español"]).includes(idioma) ? "checked" : ""}><span>${idioma}</span></label>`).join("")}</fieldset>
        <button class="primary-button" type="submit">Guardar mi perfil</button>
      </form></section>`
    : `<section class="form-card account-edit"><h2>Mis datos de contacto</h2><p class="page-subtitle">Se guardan en Firebase y el socio los usa para avisarle por correo y WhatsApp.</p>
      <form class="owner-form" id="profile-form" novalidate>${contact}
        <button class="primary-button" type="submit">Guardar mis datos</button>
      </form></section>`;
  return `<div class="page-shell account-shell"><div class="home-heading"><h1>Mi cuenta</h1><p>Cuenta de ${owner ? "socio" : "huésped"}${owner ? ` · modo ${state.mode === "socio" ? "socio" : "huésped"}` : ""}.</p></div>
    ${photoCard}${form}
    <div class="account-actions">${owner ? `<button class="secondary-button" type="button" data-route="owner">${icon("inbox")}Ir a mi panel</button><button class="secondary-button" type="button" data-owner-cabin="roble">${icon("visibility")}Ver mi perfil público</button><button class="secondary-button" type="button" data-action="switch-mode">${icon("swap_horiz")}Cambiar a modo ${state.mode === "socio" ? "huésped" : "socio"}</button>` : `<button class="secondary-button" type="button" data-route="reservations">${icon("calendar_month")}Ir a mis reservas</button>`}<button class="ghost-button" type="button" data-action="logout">${icon("logout")}Cerrar sesión</button></div>
  </div>`;
}

// Guarda los datos del huésped; si cambió el correo, mueve su cuenta y sus solicitudes.
async function saveGuestAccount(form) {
  const values = new FormData(form);
  const name = String(values.get("name") || "").trim();
  const email = String(values.get("email") || "").trim().toLowerCase();
  const phone = normalizePhone(values.get("phone"));
  if (name.length < 3) return toast("Escriba su nombre completo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Revise el correo electrónico.");
  if (!phone) return toast("Revise el WhatsApp: debe tener 8 dígitos de Costa Rica.");
  const oldEmail = String(state.session.email).toLowerCase();
  const changed = email !== oldEmail;
  try {
    if (changed && await Store.findGuest(email)) return toast("Ese correo ya tiene una cuenta. Use otro.");
    const current = Store.guest(oldEmail) || {};
    await Store.saveGuest({ ...current, name, email, phone });
    if (changed) {
      const mine = Store.all().filter((item) => String(item.guestEmail).toLowerCase() === oldEmail);
      await Promise.all(mine.map((item) => Store.update(item.id, { guestEmail: email, guestName: name, guestPhone: phone })));
      await Store.deleteGuest(oldEmail);
    }
    state.session = { ...state.session, name, email, phone };
    persistDemoState();
    toast(changed ? "Datos guardados. Sus solicitudes ahora están con el correo nuevo." : "Datos guardados. El socio los usará en sus próximos avisos.");
  } catch (error) {
    console.error(error);
    toast("No se pudieron guardar los datos. Revise la conexión.");
  }
  render();
}

async function saveHostAccount(form) {
  const values = new FormData(form);
  const name = String(values.get("name") || "").trim();
  const email = String(values.get("email") || "").trim().toLowerCase();
  const phone = normalizePhone(values.get("phone"));
  const desde = Number(values.get("desde")) || "";
  if (name.length < 3) return toast("Escriba su nombre.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Revise el correo electrónico.");
  if (!phone) return toast("Revise el WhatsApp: debe tener 8 dígitos de Costa Rica.");
  if (desde && (desde < 1970 || desde > today.getFullYear())) return toast("Revise el año desde el que recibe huéspedes.");
  const anfitrion = { ...(Store.settings().anfitrion || {}), nombre: name, bio: String(values.get("bio") || "").trim().slice(0, 400), vive: String(values.get("vive") || "").trim().slice(0, 60), desde, idiomas: values.getAll("idiomas") };
  try {
    await Store.saveSettings({ correo: email, whatsapp: phone, anfitrion });
    state.session = { ...state.session, name, email };
    persistDemoState();
    toast("Perfil guardado: los huéspedes ya lo ven.");
  } catch (error) {
    console.error(error);
    toast("No se pudo guardar el perfil. Revise la conexión.");
  }
  render();
}

async function saveAvatar(foto) {
  if (state.session.role === "owner") {
    await Store.saveSettings({ anfitrion: { ...(Store.settings().anfitrion || {}), foto } });
  } else {
    const current = Store.guest(state.session.email) || { name: state.session.name, email: state.session.email, phone: state.session.phone };
    await Store.saveGuest({ ...current, foto });
  }
  render();
}

function render() {
  const screens = {
    home: renderHome,
    results: renderResults,
    detail: renderDetail,
    unit: renderUnit,
    booking: renderBooking,
    auth: renderAuth,
    reservations: renderReservations,
    saved: renderSaved,
    account: renderAccount,
    owner: renderOwner,
    comingSoon: renderComingSoon,
    notFound: () => `<div class="page-shell"><div class="empty-state"><h1>No encontramos esta cabaña</h1><p>El enlace no corresponde a un alojamiento de demostración.</p><button class="primary-button" type="button" data-route="home">Explorar cabinas</button></div></div>`,
  };
  const titles = { home: "Explorar cabinas", results: "Resultados", detail: getCabin().name, unit: `${getSelectedUnit().name} · ${getCabin().name}`, booking: "Solicitud de reserva", auth: "Ingresar", reservations: "Mis reservas", saved: "Guardados", account: "Mi cuenta", owner: "Panel del socio", comingSoon: "Próximamente", notFound: "Cabina no encontrada" };
  document.title = `${titles[state.screen] || "TuCabinaCR"} — TuCabinaCR`;
  app.innerHTML = (screens[state.screen] || renderHome)();
  updateNavigation();
}

function updateNavigation() {
  const owner = state.session?.role === "owner";
  const mode = owner ? state.mode : "huesped";
  document.body.dataset.modo = mode;
  const logged = Boolean(state.session);
  document.querySelectorAll("[data-modo], [data-solo-socio], [data-con-sesion], [data-sin-sesion]").forEach((item) => {
    item.hidden = ("modo" in item.dataset && item.dataset.modo !== mode)
      || ("soloSocio" in item.dataset && !owner)
      || ("conSesion" in item.dataset && !logged)
      || ("sinSesion" in item.dataset && logged);
  });
  document.querySelectorAll(".mode-switch-label").forEach((item) => {
    const mobile = item.closest(".mobile-nav");
    item.textContent = mode === "socio" ? (mobile ? "Huésped" : "Cambiar a modo huésped") : (mobile ? "Socio" : "Cambiar a modo socio");
  });
  const route = ["results", "detail", "unit", "booking", "home"].includes(state.screen) ? "home" : state.screen;
  document.querySelectorAll("[data-route]").forEach((item) => {
    item.classList.toggle("active", item.dataset.route === route);
  });
  document.querySelector("#profile-label").textContent = state.session ? state.session.name.split(" ")[0] : "Ingresar";
  const foto = sessionPhoto();
  document.querySelector("#profile-avatar").innerHTML = foto ? `<img src="${foto}" alt="">` : state.session ? `<span class="avatar-initials">${initials(state.session.name)}</span>` : icon("person");
  document.querySelectorAll('.profile-menu [data-action="logout"]').forEach((item) => { item.hidden = !state.session; });
  profileButton.setAttribute("aria-label", state.session ? `Cuenta de ${state.session.name}` : "Ingresar o crear cuenta de huésped");
}

function initializeMap() {
  const element = document.querySelector("#map");
  if (!element || !window.L) {
    if (element && !window.L) {
      element.innerHTML = `<div class="empty-state">${icon("map")}<h2>No se pudo cargar el mapa</h2><p>Revise su conexión para ver el mapa de OpenStreetMap.</p></div>`;
    }
    return;
  }
  if (mapInstance) mapInstance.remove();
  mapInstance = window.L.map(element, { scrollWheelZoom: false, zoomControl: true }).setView([9.95, -84.15], 7);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
  }).addTo(mapInstance);
  updateMapMarkers();
}

function updateMapMarkers() {
  if (!mapInstance) return;
  mapMarkers.forEach((marker) => marker.remove());
  mapMarkers.clear();
  getFilteredCabins().forEach((cabin) => {
    const priceIcon = window.L.divIcon({
      className: "",
      html: `<span class="price-marker ${state.selectedCabinId === cabin.id ? "active" : ""}">${formatCurrency(cabin.price)}</span>`,
      iconSize: [92, 30],
      iconAnchor: [46, 15],
    });
    const marker = window.L.marker(cabin.coordinates, { icon: priceIcon }).addTo(mapInstance);
    marker.bindPopup(`<strong>${escapeHtml(cabin.name)}</strong><br>${escapeHtml(cabin.location)}<br>Desde ${formatCurrency(cabin.price)} / noche`);
    marker.on("click", () => openCabin(cabin.id));
    mapMarkers.set(cabin.id, marker);
  });
}

function initializeDetailMap() {
  const element = document.querySelector("#detail-map");
  if (!element || !window.L) return;
  if (detailMapInstance) detailMapInstance.remove();
  const cabin = getCabin();
  detailMapInstance = window.L.map(element, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false }).setView(cabin.coordinates, 11);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: '&copy; OpenStreetMap' }).addTo(detailMapInstance);
  window.L.marker(cabin.coordinates).addTo(detailMapInstance).bindPopup(escapeHtml(cabin.location));
}

function openCabin(id) {
  state.cabinId = id;
  const cabin = getCabin(id);
  state.selectedUnitId = cabin.units[0].id;
  navigate("detail");
}

function startAuth(nextScreen = "booking", tab = "register") {
  state.nextAfterLogin = nextScreen;
  state.authTab = tab;
  state.pendingReservation = collectBookingForm();
  navigate("auth");
}

function collectBookingForm() {
  const form = document.querySelector("#booking-form");
  if (!form) return state.pendingReservation || {};
  const values = new FormData(form);
  return {
    cabinId: state.cabinId,
    unitId: values.get("unit") || state.selectedUnitId,
    checkIn: values.get("checkin") || state.checkIn,
    checkOut: values.get("checkout") || state.checkOut,
    adults: state.adults,
    children: state.children,
    guests: state.adults + state.children,
    services: values.getAll("service"),
    consent: values.get("whatsapp-consent") === "on",
    marketing: values.get("marketing") === "on",
  };
}

async function completeReservation() {
  const me = guestProfile();
  if (!me) {
    startAuth("booking");
    toast("Cree su cuenta para enviar la solicitud.");
    return;
  }
  const form = document.querySelector("#booking-form");
  if (!form.reportValidity()) return;
  const data = collectBookingForm();
  const cabin = getCabin(data.cabinId);
  const unit = cabin.units.find((item) => item.id === data.unitId) || cabin.units[0];
  const nights = nightsBetween(data.checkIn, data.checkOut);
  if (nights < 1) return toast("Seleccione una fecha de salida posterior a la llegada.");
  if (data.guests > unit.guests) return toast(`La unidad seleccionada admite hasta ${unit.guests} personas.`);
  const busy = Solicitudes.occupiedNights(cabin.id, unit.id);
  if (Solicitudes.nightsOf(data).some((night) => busy.has(night))) return toast("Esas fechas cruzan una reserva existente. Elija otras fechas en el calendario.");
  const duplicate = Store.all().some((item) => item.guestEmail === me.email && item.cabinId === cabin.id && ["nueva", "contactada"].includes(item.status) && new Date(item.deadline) > new Date());
  if (duplicate) return toast("Ya tiene una solicitud activa en este alojamiento. Espere a que el socio le contacte.");
  document.querySelectorAll('[data-action="submit-booking"]').forEach((button) => { button.disabled = true; button.textContent = "Enviando…"; });
  try {
    // Usa los datos registrados en Firebase, por si el huésped los actualizó en otro teléfono.
    const perfil = (state.session?.role === "guest" && await Store.findGuest(me.email).catch(() => null)) || me;
    const quote = bookingQuote(unit, nights, data.services);
    const saved = await Store.add({
      cabinId: cabin.id,
      cabinName: cabin.name,
      unitId: unit.id,
      unitName: unit.name,
      unitPrice: unit.price,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      nights,
      guests: data.guests,
      total: quote.total,
      desglose: { alojamiento: quote.alojamiento, servicios: quote.servicios, descuentos: quote.descuentos },
      serviceIds: quote.servicios.map((item) => item.id),
      serviceNames: quote.servicios.map((item) => item.name),
      guestName: perfil.name,
      guestEmail: String(perfil.email).toLowerCase(),
      guestPhone: perfil.phone,
      consent: data.consent,
      status: "nueva",
      deadline: Solicitudes.contactDeadline().toISOString(),
    });
    state.pendingReservation = null;
    const socio = Store.settings();
    const [guestMail] = await Promise.all([Notify.email("recibida", saved, socio), Notify.email("nueva", saved, socio)]);
    navigate("reservations");
    toast(guestMail.ok ? (guestMail.simulated ? "¡Recibimos su solicitud! (Correo simulado: EmailJS sin configurar)" : `¡Recibimos su solicitud! Le enviamos un correo a ${escapeHtml(guestMail.to)}.`) : "¡Recibimos su solicitud! Pero no se pudo enviar el correo de aviso.");
  } catch (error) {
    console.error(error);
    toast("No fue posible enviar la solicitud. Revise su conexión e intente de nuevo; sus datos se conservan.");
    document.querySelectorAll('[data-action="submit-booking"]').forEach((button) => { button.disabled = false; button.textContent = "Solicitar reserva"; });
  }
}

function persistDemoState() {
  try {
    const saved = {
      session: state.session,
      mode: state.mode,
      reservation: state.reservation,
      favoriteIds: [...state.favoriteIds],
      ownerServices: state.ownerServices,
    };
    localStorage.setItem("tucabinacr-demo", JSON.stringify(saved));
    return true;
  } catch (error) {
    console.error("No se pudo guardar la demostración:", error);
    toast("No fue posible guardar los cambios de demostración en este navegador.");
    return false;
  }
}

function loadDemoState() {
  try {
    const saved = JSON.parse(localStorage.getItem("tucabinacr-demo") || "{}");
    state.session = saved.session || null;
    state.mode = saved.mode === "socio" && state.session?.role === "owner" ? "socio" : "huesped";
    state.reservation = saved.reservation || null;
    state.favoriteIds = new Set(saved.favoriteIds || []);
    state.ownerServices = saved.ownerServices || {};
  } catch (error) {
    console.error("No se pudo leer la demostración:", error);
    toast("No fue posible leer los datos guardados en este navegador.");
    state.session = null;
    state.reservation = null;
    state.favoriteIds = new Set();
    state.ownerServices = {};
  }
}

function saveDraft() {
  try {
    const { cabinId, selectedUnitId, location, checkIn, checkOut, adults, children, pendingReservation, nextAfterLogin } = state;
    sessionStorage.setItem("tucabinacr-draft", JSON.stringify({ cabinId, selectedUnitId, location, checkIn, checkOut, adults, children, pendingReservation, nextAfterLogin }));
  } catch (error) {
    console.error("No se pudo guardar el borrador:", error);
    toast("No se pudo guardar el borrador para una recarga de página.");
  }
}

function loadDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem("tucabinacr-draft") || "{}");
    for (const key of ["cabinId", "selectedUnitId", "location", "checkIn", "checkOut", "adults", "children", "pendingReservation", "nextAfterLogin"]) {
      if (Object.prototype.hasOwnProperty.call(draft, key)) state[key] = draft[key];
    }
  } catch (error) {
    console.error("No se pudo leer el borrador:", error);
    toast("No se pudo recuperar el borrador de navegación.");
  }
}

function showCurrentPage() {
  const filename = location.pathname.split("/").pop() || "index.html";
  const screen = Object.keys(pageFiles).find((key) => pageFiles[key] === filename) || "home";
  const params = new URLSearchParams(location.search);
  if (screen === "detail" || screen === "booking" || screen === "unit") {
    const id = params.get("id") || state.cabinId;
    if (!cabins.some((cabin) => cabin.id === id)) {
      navigate("notFound", { updateUrl: false, scroll: false });
      return;
    }
    state.cabinId = id;
    if (screen === "unit" && params.get("unidad")) state.selectedUnitId = params.get("unidad");
  }
  if (screen === "auth") {
    const next = params.get("siguiente");
    state.nextAfterLogin = ["home", "booking", "reservations", "account", "owner"].includes(next) ? next : "home";
  }
  navigate(screen, { updateUrl: false, scroll: false });
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function initials(name = "Huésped") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toLocaleUpperCase("es") || "").join("");
}

function submitSearch(form) {
  const values = new FormData(form);
  state.location = String(values.get("location") || "").trim();
  state.checkIn = String(values.get("checkin") || state.checkIn);
  state.checkOut = String(values.get("checkout") || state.checkOut);
  const guests = Math.max(1, Number(values.get("guests")) || 2);
  state.adults = Math.min(guests, 2);
  state.children = guests - state.adults;
  if (state.checkOut <= state.checkIn) {
    state.checkOut = toDateInput(addDays(new Date(`${state.checkIn}T12:00:00`), 1));
  }
  state.selectedCabinId = null;
  navigate("results");
}

function closeModal() {
  document.querySelector("#cancel-modal")?.remove();
}

function pickDay(value) {
  state.pendingReservation = collectBookingForm();
  const cabinId = state.cabinId;
  const unitId = getSelectedUnit().id;
  const busy = Solicitudes.occupiedNights(cabinId, unitId);
  if (!state.pickingCheckout || value <= state.checkIn) {
    if (busy.has(value)) return toast("Esa noche ya está reservada. Elija otro día de llegada.");
    state.checkIn = value;
    state.checkOut = toDateInput(addDays(new Date(`${value}T12:00:00`), 1));
    state.pickingCheckout = true;
  } else {
    if (Solicitudes.rangeConflict(cabinId, unitId, state.checkIn, value)) return toast("Entre esas fechas hay noches reservadas. Elija una salida anterior.");
    state.checkOut = value;
    state.pickingCheckout = false;
  }
  const scrollY = window.scrollY;
  render();
  window.scrollTo(0, scrollY);
}

function updateBookingDate(input) {
  const unitId = getSelectedUnit().id;
  const busy = Solicitudes.occupiedNights(state.cabinId, unitId);
  if (input.name === "checkin") {
    if (busy.has(input.value)) {
      toast("Esa noche ya está reservada. Elija otro día de llegada.");
      render();
      return;
    }
    state.checkIn = input.value;
  }
  if (input.name === "checkout") state.checkOut = input.value;
  if (state.checkOut <= state.checkIn) state.checkOut = toDateInput(addDays(new Date(`${state.checkIn}T12:00:00`), 1));
  const limit = Solicitudes.lastCheckout(state.cabinId, unitId, state.checkIn);
  if (limit && state.checkOut > limit) {
    state.checkOut = limit;
    toast(`Desde la noche del ${formatDate(limit, { day: "numeric", month: "long" })} ya está reservado: la salida queda ese día.`);
  }
  state.pickingCheckout = false;
  const pending = collectBookingForm();
  state.pendingReservation = pending;
  render();
}

profileButton.addEventListener("click", () => {
  const willOpen = profileMenu.hidden;
  profileMenu.hidden = !willOpen;
  profileButton.setAttribute("aria-expanded", String(willOpen));
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".profile-wrap")) {
    profileMenu.hidden = true;
    profileButton.setAttribute("aria-expanded", "false");
  }

  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    event.preventDefault();
    const destination = routeButton.dataset.route;
    if (destination === "account" && !state.session) startAuth("account");
    else if (destination === "detail") navigate("detail");
    else navigate(destination);
    profileMenu.hidden = true;
    return;
  }

  const ownerCabin = event.target.closest("[data-owner-cabin]");
  if (ownerCabin) {
    openCabin(ownerCabin.dataset.ownerCabin);
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    event.stopPropagation();
    const id = favoriteButton.dataset.favorite;
    const added = !state.favoriteIds.has(id);
    added ? state.favoriteIds.add(id) : state.favoriteIds.delete(id);
    persistDemoState();
    syncFavoritesToAccount();
    const name = cabins.find((cabin) => cabin.id === id)?.name || "El alojamiento";
    toast(added ? `${name} quedó en sus guardados.` : `${name} salió de sus guardados.`);
    const scrollY = window.scrollY;
    render();
    window.scrollTo(0, scrollY);
    if (added) document.querySelectorAll(`[data-favorite="${id}"]`).forEach((button) => button.classList.add("just-saved"));
    return;
  }

  const cabinCard = event.target.closest("[data-cabin]");
  if (cabinCard) {
    openCabin(cabinCard.dataset.cabin);
    return;
  }

  const zone = event.target.closest("[data-zone]");
  if (zone) {
    state.location = zone.dataset.zone;
    state.activeFilters.clear();
    navigate("results");
    return;
  }

  const filter = event.target.closest("[data-filter]");
  if (filter) {
    const key = filter.dataset.filter;
    state.activeFilters.has(key) ? state.activeFilters.delete(key) : state.activeFilters.add(key);
    render();
    if (state.screen === "results") window.setTimeout(initializeMap, 50);
    return;
  }

  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    state.resultView = viewButton.dataset.view;
    document.querySelectorAll("[data-view]").forEach((button) => button.classList.toggle("selected", button.dataset.view === state.resultView));
    document.querySelector(".results-layout").dataset.view = state.resultView;
    if (state.resultView === "map" || state.resultView === "both") window.setTimeout(() => mapInstance?.invalidateSize(), 100);
    return;
  }

  const step = event.target.closest("[data-step]");
  if (step) {
    const key = step.dataset.step;
    const cabin = getCabin();
    const unit = getSelectedUnit();
    const limit = unit.guests;
    const next = Math.max(key === "adults" ? 1 : 0, state[key] + Number(step.dataset.delta));
    if (next + state[key === "adults" ? "children" : "adults"] > limit) return;
    state[key] = next;
    state.pendingReservation = collectBookingForm();
    render();
    return;
  }

  const authRole = event.target.closest("[data-auth-role]");
  if (authRole) {
    state.authRole = authRole.dataset.authRole;
    render();
    return;
  }

  const authTab = event.target.closest("[data-auth-tab]");
  if (authTab) {
    state.authTab = authTab.dataset.authTab;
    render();
    return;
  }

  const unitTile = event.target.closest("[data-unit]");
  if (unitTile) {
    state.selectedUnitId = unitTile.dataset.unit;
    navigate("unit");
    return;
  }

  const lightboxOpen = event.target.closest("[data-lightbox]");
  if (lightboxOpen) {
    openLightbox(Number(lightboxOpen.dataset.lightbox));
    return;
  }
  const lightboxNav = event.target.closest("[data-lightbox-nav]");
  if (lightboxNav) {
    if (lightboxNav.dataset.lightboxNav === "close") closeLightbox();
    else moveLightbox(Number(lightboxNav.dataset.lightboxNav));
    return;
  }
  const lightboxGo = event.target.closest("[data-lightbox-go]");
  if (lightboxGo) {
    state.lightbox.index = Number(lightboxGo.dataset.lightboxGo);
    renderLightbox();
    return;
  }
  if (event.target.id === "lightbox") {
    closeLightbox();
    return;
  }

  const photo = event.target.closest("[data-foto]");
  if (photo) {
    Fotos.action(photo.dataset.key, photo.dataset.foto, Number(photo.dataset.index)).then(() => refreshGallery(photo.dataset.key));
    return;
  }

  const unitEdit = event.target.closest("[data-unidad]");
  if (unitEdit && state.session?.role === "owner") {
    if (state.editingUnit?.nueva) Fotos.remove(state.editingUnit.id);
    state.editingUnit = unitEdit.dataset.unidad === "nueva" ? { id: Alojamiento.newUnitId(), nueva: true } : { id: unitEdit.dataset.unidad };
    render();
    document.querySelector("#editor-cabana")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const unitAction = event.target.closest("[data-unidad-accion]");
  if (unitAction && state.session?.role === "owner") {
    handleUnitAction(unitAction);
    return;
  }

  const day = event.target.closest("[data-day]");
  if (day) {
    pickDay(day.dataset.day);
    return;
  }

  const action = event.target.closest("[data-action]");
  if (!action) return;
  switch (action.dataset.action) {
    case "all-zones":
    case "all-cabins":
      state.location = "";
      state.activeFilters.clear();
      navigate("results");
      break;
    case "book":
      state.selectedUnitId = getCabin().units[0].id;
      state.pickingCheckout = false;
      state.pendingReservation = null;
      navigate("booking");
      break;
    case "book-unit":
      state.selectedUnitId = action.dataset.id;
      state.pickingCheckout = false;
      state.pendingReservation = null;
      navigate("booking");
      break;
    case "auth-booking":
      startAuth("booking");
      break;
    case "auth-booking-login":
      startAuth("booking", "login");
      break;
    case "auth-register":
      startAuth("home");
      break;
    case "remove-avatar":
      saveAvatar("").then(() => toast("Foto de perfil eliminada."));
      break;
    case "auth-login":
      startAuth("home", "login");
      break;
    case "switch-mode":
      if (state.session?.role !== "owner") break;
      state.mode = state.mode === "socio" ? "huesped" : "socio";
      persistDemoState();
      profileMenu.hidden = true;
      navigate(state.mode === "socio" ? "owner" : "home");
      toast(state.mode === "socio" ? "Modo socio: su panel y sus solicitudes." : "Modo huésped: así ven la plataforma sus huéspedes.");
      break;
    case "auth-reservations":
      startAuth("reservations");
      break;
    case "owner-login":
      ownerLogin();
      break;
    case "coming-soon":
      navigate("comingSoon");
      break;
    case "construction-tap":
      document.querySelector(".construction-scene").classList.toggle("is-building");
      document.querySelector(".construction-message").textContent = "¡Gracias por ayudarnos a construir TuCabinaCR!";
      break;
    case "submit-booking":
      completeReservation();
      break;
    case "guests":
      toast(`Búsqueda para ${state.adults + state.children} ${state.adults + state.children === 1 ? "persona" : "personas"}. Ajuste la cantidad al iniciar una búsqueda.`);
      break;
    case "recenter":
      if (mapInstance) {
        const markers = getFilteredCabins().map((cabin) => cabin.coordinates);
        if (markers.length) mapInstance.fitBounds(markers, { padding: [32, 32], maxZoom: 9 });
        else mapInstance.setView([9.95, -84.15], 7);
      }
      break;
    case "share":
      if (navigator.share) navigator.share({ title: getCabin().name, text: `Conozca ${getCabin().name} en TuCabinaCR`, url: location.href }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(() => toast("Enlace copiado.")).catch(() => toast("No se pudo copiar el enlace."));
      else toast("Comparta esta página desde la barra de direcciones.");
      break;
    case "close-modal":
      closeModal();
      if (["owner", "reservations"].includes(state.screen)) render();
      break;
    case "logout":
      state.session = null;
      state.favoriteIds = new Set();
      state.mode = "huesped";
      persistDemoState();
      navigate("home");
      toast("Se cerró la sesión de demostración.");
      break;
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "home-search" || event.target.id === "results-search") {
    event.preventDefault();
    submitSearch(event.target);
    return;
  }

  if (event.target.id === "socio-settings") {
    event.preventDefault();
    const values = new FormData(event.target);
    const whatsapp = String(values.get("whatsapp") || "").replace(/\D/g, "").slice(-8);
    Store.saveSettings({ nombre: String(values.get("nombre") || "").trim(), correo: String(values.get("correo") || "").trim().toLowerCase(), whatsapp: whatsapp ? `${whatsapp.slice(0, 4)} ${whatsapp.slice(4)}` : "" })
      .then(() => toast("Ajustes guardados para todos los teléfonos."))
      .catch(() => toast("No se pudieron guardar los ajustes."));
    return;
  }

  if (event.target.id === "register-form") {
    event.preventDefault();
    submitRegister(event.target);
    return;
  }

  if (event.target.id === "login-form") {
    event.preventDefault();
    submitLogin(event.target);
    return;
  }

  if (event.target.id === "profile-form") {
    event.preventDefault();
    saveGuestAccount(event.target);
    return;
  }

  if (event.target.id === "socio-perfil-form") {
    event.preventDefault();
    if (state.session?.role === "owner") saveHostAccount(event.target);
    return;
  }

  if (event.target.id === "perfil-form") {
    event.preventDefault();
    if (state.session?.role !== "owner") return;
    const result = Alojamiento.readPerfil(event.target);
    if (result.error) return toast(result.error);
    const form = event.target;
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    Alojamiento.save(result.data)
      .then(() => { delete form.dataset.dirty; toast("Perfil actualizado: los huéspedes ya ven los cambios."); })
      .catch(() => toast("No se pudo guardar el perfil. Revise la conexión."))
      .finally(() => { button.disabled = false; });
    return;
  }

  if (event.target.id === "unit-form") {
    event.preventDefault();
    if (state.session?.role !== "owner") return;
    const result = Alojamiento.readUnit(event.target);
    if (result.error) return toast(result.error);
    const nueva = state.editingUnit?.nueva;
    document.querySelectorAll('[form="unit-form"]').forEach((button) => { button.disabled = true; });
    Alojamiento.saveUnit(result.data)
      .then(() => {
        state.editingUnit = null;
        Alojamiento.apply(getCabin("roble"));
        render();
        document.querySelector("#mis-cabanas")?.scrollIntoView({ block: "start" });
        toast(nueva ? `Cabaña "${escapeHtml(result.data.nombre)}" agregada.` : `Cabaña "${escapeHtml(result.data.nombre)}" actualizada.`);
      })
      .catch(() => { toast("No se pudo guardar la cabaña. Revise la conexión."); document.querySelectorAll('[form="unit-form"]').forEach((button) => { button.disabled = false; }); });
    return;
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "inbox-filter") {
    state.inboxCabin = event.target.value;
    render();
    return;
  }
  if (event.target.matches('#booking-form input[name="unit"]')) {
    const previous = getSelectedUnit();
    state.pendingReservation = collectBookingForm();
    state.selectedUnitId = event.target.value;
    const selected = getSelectedUnit();
    if (state.adults + state.children > selected.guests) {
      state.adults = Math.min(selected.guests, state.adults);
      state.children = Math.max(0, selected.guests - state.adults);
    }
    if (previous.id !== selected.id) render();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches('#booking-form input[type="date"]')) updateBookingDate(event.target);
  if (event.target.matches('#booking-form input[name="service"]')) {
    state.pendingReservation = collectBookingForm();
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }
  if (event.target.matches("[data-avatar-input]") && event.target.files.length && state.session) {
    Fotos.avatar(event.target.files[0])
      .then((foto) => saveAvatar(foto))
      .then(() => toast("Foto de perfil actualizada."))
      .catch((error) => toast(error.message || "No se pudo cargar la foto."));
  }
  if (event.target.matches("[data-galeria-input]") && event.target.files.length) {
    const key = event.target.dataset.galeriaInput;
    const max = Number(event.target.closest("[data-galeria]").dataset.max);
    const files = [...event.target.files];
    toast("Cargando fotos…");
    Fotos.add(key, files, max).then((result) => {
      refreshGallery(key);
      toast(result.errors.length ? result.errors.join(" ") : (max === 1 ? "Portada actualizada." : "Fotos cargadas en la galería."));
    });
  }
});

// Marca la ficha con cambios sin guardar para no perderlos si llega una solicitud.
document.addEventListener("input", (event) => {
  const form = event.target.closest("#perfil-form, #unit-form");
  if (form) form.dataset.dirty = "1";
});

// Vuelve a dibujar solo una galería del panel, sin perder lo escrito en los formularios.
function refreshGallery(key) {
  Alojamiento.apply(getCabin("roble"));
  const box = document.querySelector(`[data-galeria="${key}"]`);
  if (!box) return render();
  const max = Number(box.dataset.max);
  const head = box.querySelector(".gallery-manager-head");
  box.outerHTML = Alojamiento.renderGalleryManager(key, max, head.querySelector("h3").textContent, head.querySelector("p").textContent);
}

async function handleUnitAction(button) {
  const kind = button.dataset.unidadAccion;
  if (kind === "cancelar") {
    if (state.editingUnit?.nueva) await Fotos.remove(state.editingUnit.id);
    state.editingUnit = null;
    render();
    document.querySelector("#mis-cabanas")?.scrollIntoView({ block: "start" });
    return;
  }
  if (kind === "eliminar") {
    const id = button.dataset.id;
    const unit = getCabin("roble").units.find((item) => item.id === id);
    const activas = Store.all().filter((item) => item.cabinId === "roble" && item.unitId === id && ["nueva", "contactada", "confirmada"].includes(item.status));
    if (activas.length) return toast(`No se puede eliminar: ${unit.name} tiene ${activas.length} ${activas.length === 1 ? "solicitud activa" : "solicitudes activas"}.`);
    if (!window.confirm(`¿Eliminar ${unit.name} y sus fotos? Los huéspedes dejarán de verla.`)) return;
    try {
      await Alojamiento.deleteUnit(id);
      state.editingUnit = null;
      Alojamiento.apply(getCabin("roble"));
      render();
      toast(`${escapeHtml(unit.name)} se eliminó.`);
    } catch (error) {
      toast(escapeHtml(error.message));
    }
  }
}

document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".stay-card, .result-card")) {
    event.preventDefault();
    openCabin(event.target.dataset.cabin);
  }
  if (state.lightbox) {
    if (event.key === "ArrowRight") moveLightbox(1);
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "Escape") closeLightbox();
    return;
  }
  if (event.key === "Escape") closeModal();
});

window.addEventListener("resize", () => {
  if (state.screen === "results") mapInstance?.invalidateSize();
  if (state.screen === "detail") detailMapInstance?.invalidateSize();
});

let touchStartX = null;
document.addEventListener("touchstart", (event) => { if (event.target.closest("#lightbox")) touchStartX = event.touches[0].clientX; }, { passive: true });
document.addEventListener("touchend", (event) => {
  if (touchStartX === null || !state.lightbox) return;
  const delta = event.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(delta) > 40) moveLightbox(delta < 0 ? 1 : -1);
});

loadDemoState();
loadDraft();
Alojamiento.apply(getCabin("roble"));
// Los mapas viven dentro del HTML de la pantalla: hay que crearlos de nuevo al volver a dibujarla.
function refreshMaps() {
  if (state.screen === "results") window.setTimeout(initializeMap, 70);
  if (state.screen === "detail") window.setTimeout(initializeDetailMap, 70);
}

Fotos.load().then(() => {
  Alojamiento.apply(getCabin("roble"));
  if (!document.activeElement?.matches("input, textarea, select")) {
    render();
    refreshMaps();
  }
});
Store.subscribe(() => {
  Alojamiento.apply(getCabin("roble"));
  // Guardados de la cuenta: si cambian en otro teléfono, se reflejan aquí.
  if (state.session?.role === "guest") {
    const remote = Store.guest(state.session.email)?.guardados;
    if (Array.isArray(remote) && remote.join() !== [...state.favoriteIds].join()) {
      state.favoriteIds = new Set(remote);
      persistDemoState();
    }
  }
  const typing = document.activeElement?.matches("input, textarea, select");
  if (["home", "results", "detail", "unit", "booking", "account", "saved"].includes(state.screen) && !typing && !document.querySelector("#cancel-modal")) {
    const y = window.scrollY;
    if (state.screen === "booking") state.pendingReservation = collectBookingForm();
    render();
    window.scrollTo(0, y);
    refreshMaps();
  }
});
showCurrentPage();
Solicitudes.start();
window.addEventListener("popstate", showCurrentPage);
