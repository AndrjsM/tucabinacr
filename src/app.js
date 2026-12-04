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
    description: "Un alojamiento familiar rodeado de naturaleza, con espacios tranquilos para disfrutar la zona del Arenal. Consulte directamente con el anfitrión la disponibilidad de sus unidades.",
    checkIn: "2:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "Las políticas de cambios o cancelación se coordinan directamente con el anfitrión.",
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
  {
    id: "neblina",
    name: "Cabañas Neblina",
    location: "Monteverde, Puntarenas",
    province: "Puntarenas",
    zone: "Monteverde",
    guests: 4,
    price: 35000,
    coordinates: [10.3074, -84.8251],
    distance: "5 km del centro",
    image: "src/images/cabin-lake.svg",
    amenities: [["forest", "Vista al bosque"], ["wifi", "Wi-Fi"], ["local_fire_department", "Agua caliente"]],
    description: "Una escapada acogedora cerca del bosque nuboso. Descanse rodeado de naturaleza y consulte los detalles de su estadía directamente con el anfitrión.",
    checkIn: "3:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "Las condiciones de cancelación se confirman con el anfitrión antes de coordinar la estadía.",
    services: [
      { icon: "restaurant", name: "Desayuno de la casa", detail: "Desayuno preparado con ingredientes locales.", price: "Desde ₡4 000" },
      { icon: "forest", name: "Caminata guiada", detail: "Consulte horarios y recomendaciones para el bosque nuboso.", price: "Desde ₡8 000" },
    ],
    units: [
      { id: "bosque", name: "Cabaña Vista Bosque", guests: 4, bedrooms: 2, price: 35000, info: "Balcón privado · Wi-Fi", image: "src/images/cabin-lake.svg" },
      { id: "mirador", name: "Cabaña Mirador", guests: 2, bedrooms: 1, price: 42000, info: "Vista panorámica · Cama king", image: "src/images/cabin-forest.svg" },
    ],
  },
  {
    id: "brisa",
    name: "Villas Brisa",
    location: "Sámara, Guanacaste",
    province: "Guanacaste",
    zone: "Sámara",
    guests: 5,
    price: 40000,
    coordinates: [9.881, -85.5286],
    distance: "4 km de la playa",
    image: "src/images/cabin-coast.svg",
    amenities: [["beach_access", "Cerca de la playa"], ["ac_unit", "Aire acondicionado"], ["deck", "Balcón"]],
    description: "Un descanso cerca de la costa para disfrutar en familia o con amistades. El anfitrión le ayuda a coordinar los detalles de la llegada.",
    checkIn: "2:00 p. m.",
    checkOut: "10:00 a. m.",
    policy: "Consulte directamente al anfitrión por las condiciones de su reservación.",
    services: [
      { icon: "restaurant", name: "Cocina local", detail: "Recomendaciones de restaurantes y comidas de la zona.", price: "Por consulta" },
      { icon: "surfing", name: "Clases de surf", detail: "Contacto con instructores locales bajo solicitud.", price: "Desde ₡18 000" },
    ],
    units: [
      { id: "villa", name: "Villa Familiar", guests: 5, bedrooms: 2, price: 40000, info: "Cocina · Aire acondicionado", image: "src/images/cabin-coast.svg" },
      { id: "terraza", name: "Suite Terraza", guests: 2, bedrooms: 1, price: 52000, info: "Terraza privada · Vista al jardín", image: "src/images/cabin-lake.svg" },
    ],
  },
  {
    id: "rio-celeste",
    name: "Cabinas Río Celeste",
    location: "Bijagua, Upala",
    province: "Alajuela",
    zone: "Río Celeste",
    guests: 3,
    price: 28000,
    coordinates: [10.7322, -85.0536],
    distance: "8 km del parque",
    image: "src/images/cabin-forest.svg",
    amenities: [["water", "Río cercano"], ["hiking", "Sendero"], ["wifi", "Wi-Fi"]],
    description: "Una estadía sencilla y tranquila para explorar los paisajes de Bijagua. Pregunte al anfitrión por rutas, recomendaciones y disponibilidad.",
    checkIn: "2:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "La disponibilidad es orientativa y se confirma al responder su solicitud.",
    services: [
      { icon: "hiking", name: "Caminata por la zona", detail: "Consulte con el anfitrión las rutas y condiciones del sendero.", price: "Desde ₡3 000" },
      { icon: "restaurant", name: "Desayuno campesino", detail: "Desayuno preparado por encargo.", price: "Desde ₡3 500" },
    ],
    units: [
      { id: "estandar", name: "Cabina Estándar", guests: 3, bedrooms: 1, price: 28000, info: "Tres espacios para dormir · Terraza", image: "src/images/cabin-forest.svg" },
    ],
  },
];

const zones = [
  { name: "La Fortuna", subtitle: "Volcán y termales", image: "src/images/cabin-forest.svg" },
  { name: "Monteverde", subtitle: "Bosque nuboso", image: "src/images/cabin-lake.svg" },
  { name: "Sámara", subtitle: "Costa y descanso", image: "src/images/cabin-coast.svg" },
  { name: "Río Celeste", subtitle: "Naturaleza en Bijagua", image: "src/images/cabin-forest.svg" },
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
  nextAfterLogin: "home",
  pendingReservation: null,
  reservation: null,
  historyTab: "active",
  cancelReason: "Cambio de planes o fechas",
  cancelNote: "",
};

const demoAccount = { email: "huesped@tucabinacr.cr", password: "CabinaDemo2026!", name: "Huésped de prueba", phone: "+506 8888 8888" };
const ownerAccount = { email: "anfitrion@tucabinacr.cr", password: "CabinaDemo2026!", name: "Anfitrión de prueba", role: "owner" };
const pageFiles = { home: "index.html", results: "resultados.html", detail: "cabina.html", booking: "solicitud.html", auth: "ingresar.html", reservations: "reservas.html", account: "cuenta.html", owner: "anfitrion.html", comingSoon: "proximamente.html" };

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
  if (screen === "results") state.resultView = "both";
  if (options.updateUrl !== false) {
    const url = new URL(pageFiles[screen], window.location.href);
    if (screen === "detail" || screen === "booking") url.searchParams.set("id", state.cabinId);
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

function renderStayCard(cabin) {
  const favorite = state.favoriteIds.has(cabin.id);
  return `<article class="stay-card" data-cabin="${cabin.id}" tabindex="0" role="button" aria-label="Ver detalles de ${cabin.name}">
    <div class="stay-photo"><img src="${cabin.image}" alt="Ilustración de ejemplo para ${cabin.name}" loading="lazy"><span class="stay-location-chip">${cabin.province}</span>
      <button class="favorite-button ${favorite ? "is-favorite" : ""}" type="button" data-favorite="${cabin.id}" aria-pressed="${favorite}" aria-label="${favorite ? "Quitar de" : "Agregar a"} favoritos">${icon("favorite")}</button>
    </div>
    <div class="stay-content"><div class="stay-name-row"><h3 class="stay-name">${cabin.name}</h3><span class="stay-rating">★ 4,9</span></div>
      <p class="stay-meta">${cabin.location} · Hasta ${cabin.guests} personas</p>
      <div class="amenity-row">${renderAmenityTags(cabin, 2)}</div>
      <div class="stay-price-row"><span class="stay-price">${formatCurrency(cabin.price)} <small>/ noche</small></span><span class="details-link">Ver detalles →</span></div>
    </div>
  </article>`;
}

function renderHome() {
  return `<div class="page-shell home-shell">
    <div class="home-heading"><h1>Encuentre su próxima escapada</h1><p>Cabinas y hospedajes en Costa Rica, directo con cada anfitrión.</p></div>
    <form class="search-panel" id="home-search">
      <div class="search-field"><label for="search-location">¿A dónde quiere ir?</label><input id="search-location" name="location" autocomplete="off" placeholder="La Fortuna, Monteverde, Sámara…" value="${escapeHtml(state.location)}"></div>
      <div class="search-field"><label for="search-checkin">Llegada</label><input id="search-checkin" name="checkin" type="date" min="${toDateInput(today)}" value="${state.checkIn}"></div>
      <div class="search-field"><label for="search-checkout">Salida</label><input id="search-checkout" name="checkout" type="date" min="${toDateInput(addDays(today, 1))}" value="${state.checkOut}"></div>
      <div class="search-field"><label for="search-guests">Personas</label><select id="search-guests" name="guests">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${n === state.adults + state.children ? "selected" : ""}>${n} ${n === 1 ? "persona" : "personas"}</option>`).join("")}</select></div>
      <button class="primary-button search-submit" type="submit">${icon("search")}<span>Buscar cabinas</span></button>
    </form>

    <section class="zone-section" aria-labelledby="zone-title"><div class="section-head"><h2 id="zone-title">Zonas populares</h2><button type="button" data-action="all-zones">Ver todas</button></div>
      <div class="zone-grid">${zones.map((zone) => `<button class="zone-card" type="button" data-zone="${zone.name}" aria-label="Explorar ${zone.name}">
        <img src="${zone.image}" alt="" loading="lazy"><span class="zone-card-copy"><strong>${zone.name}</strong><small>${zone.subtitle}</small></span>
      </button>`).join("")}</div>
    </section>

    <section class="recommended-section" aria-labelledby="recommended-title"><div class="section-head"><h2 id="recommended-title">Cabinas recomendadas</h2><button type="button" data-action="all-cabins">Ver en mapa</button></div>
      <div class="recommend-grid">${cabins.map(renderStayCard).join("")}</div>
      <p class="prototype-note">Alojamientos e imágenes de ejemplo para el prototipo. Disponibilidad y ubicaciones se muestran con fines ilustrativos.</p>
    </section>
  </div>`;
}

function renderResultCard(cabin) {
  return `<article class="result-card ${state.selectedCabinId === cabin.id ? "is-selected" : ""}" data-cabin="${cabin.id}" tabindex="0" role="button" aria-label="Ver detalles de ${cabin.name}">
    <div class="result-photo"><img src="${cabin.image}" alt="Ilustración de ejemplo para ${cabin.name}" loading="lazy"><span class="demo-chip">Ejemplo</span></div>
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
    <div class="results-heading"><div><h1>Cabinas en ${escapeHtml(locationTitle)}</h1><p>${filtered.length} alojamientos de ejemplo · Disponibilidad orientativa</p></div>
      <div class="view-toggle" aria-label="Vista de resultados">
        <button type="button" class="${state.resultView === "list" ? "selected" : ""}" data-view="list">${icon("list")}Lista</button>
        <button type="button" class="${state.resultView !== "list" ? "selected" : ""}" data-view="map">${icon("map")}Mapa</button>
      </div>
    </div>
    <div class="results-layout" data-view="${state.resultView}">
      <section class="results-list" aria-label="Alojamientos encontrados">${filtered.length ? filtered.map(renderResultCard).join("") : `<div class="empty-state">${icon("search_off")}<h2>No encontramos cabinas</h2><p>Pruebe otra zona o quite alguno de los filtros.</p></div>`}</section>
      <section class="map-panel" aria-label="Mapa de alojamientos">
        <div id="map" role="application" aria-label="Mapa interactivo con alojamientos de ejemplo"></div>
        <div class="map-overlay"><button class="map-control" type="button" data-action="recenter">${icon("my_location")}Centrar mapa</button></div>
        <span class="map-caption">Ubicaciones aproximadas de alojamientos de demostración · © OpenStreetMap</span>
      </section>
    </div>
  </div>`;
}

function renderBooking() {
  const cabin = getCabin();
  const unit = getSelectedUnit();
  const nights = nightsBetween(state.checkIn, state.checkOut);
  const guests = state.adults + state.children;
  const total = nights * unit.price;
  return `<div class="page-shell booking-shell">
    <button class="back-link" type="button" data-route="detail">${icon("arrow_back")}Volver al alojamiento</button>
    <div class="booking-head"><h1>Solicitud de reserva</h1><p>${cabin.name} · ${cabin.location}</p></div>
    <div class="booking-layout"><form class="booking-form" id="booking-form">
      <section class="form-card"><h2>1. Seleccione su unidad</h2>${cabin.units.map((item) => `<label class="unit-option"><input type="radio" name="unit" value="${item.id}" ${item.id === unit.id ? "checked" : ""}><span class="unit-option-main"><strong>${item.name}</strong><small>Hasta ${item.guests} personas · ${item.info}</small></span><span class="unit-option-price">${formatCurrency(item.price)}<small>por noche</small></span></label>`).join("")}</section>
      <section class="form-card"><h2>2. Elija sus fechas</h2><div class="booking-dates"><div class="input-stack"><label for="booking-checkin">Llegada</label><input id="booking-checkin" name="checkin" type="date" min="${toDateInput(today)}" value="${state.checkIn}" required></div><div class="input-stack"><label for="booking-checkout">Salida</label><input id="booking-checkout" name="checkout" type="date" min="${toDateInput(addDays(today, 1))}" value="${state.checkOut}" required></div></div><p class="prototype-note">Disponibilidad orientativa · El anfitrión confirma las fechas.</p></section>
      <section class="form-card"><h2>3. ¿Cuántas personas viajan?</h2>
        ${renderStepper("adults", "Adultos", "Mayores de 12 años", state.adults, 1, unit.guests)}
        ${renderStepper("children", "Niños", "De 0 a 12 años", state.children, 0, unit.guests)}
        <p class="prototype-note">Capacidad de esta unidad: hasta ${unit.guests} huéspedes.</p>
      </section>
      <section class="form-card"><h2>4. Servicios de interés</h2><p class="page-subtitle">Opcionales; se pagan directamente en el alojamiento.</p>${getCabinServices(cabin).map((service, index) => `<label class="service-choice"><input type="checkbox" name="service" value="${index}" ${state.pendingReservation?.services?.includes(index) ? "checked" : ""}><span><strong>${escapeHtml(service.name)}</strong><small>${escapeHtml(service.price)} · ${escapeHtml(service.detail)}</small></span></label>`).join("")}</section>
      <section class="form-card"><h2>5. Sus datos de contacto</h2>${state.session && state.session.role !== "owner" ? `<div class="contact-preview"><span class="contact-avatar">${initials(state.session.name)}</span><span><strong>${escapeHtml(state.session.name)}</strong><small>${escapeHtml(state.session.phone || state.session.email)} · ${escapeHtml(state.session.email)}</small></span></div>` : `<p class="page-subtitle">Inicie sesión como huésped para enviar su solicitud.</p><button class="secondary-button" type="button" data-action="auth-booking">${icon("person")}Ingresar como huésped</button>`}
        <label class="consent-row"><input type="checkbox" name="whatsapp-consent" required ${state.pendingReservation?.consent ? "checked" : ""}><span>Acepto que el alojamiento me contacte por WhatsApp sobre esta solicitud. <strong>(Obligatorio)</strong></span></label>
        <label class="consent-row"><input type="checkbox" name="marketing" ${state.pendingReservation?.marketing ? "checked" : ""}><span>Quiero recibir ofertas y recomendaciones de TuCabinaCR por correo. (Opcional)</span></label>
      </section>
    </form>
    <aside class="price-card"><h2>Resumen del precio</h2>
      <div class="price-line"><span>${unit.name}</span><strong>${formatCurrency(unit.price)} × ${nights} ${nights === 1 ? "noche" : "noches"}</strong></div>
      <div class="price-line"><span>Servicios de plataforma</span><strong>${formatCurrency(0)}</strong></div>
      <div class="price-total"><span>Total estimado<br><small>Pago directo al alojamiento</small></span><strong>${formatCurrency(total)}</strong></div>
      <div class="inline-note">Al enviar la solicitud, las fechas quedan pendientes de confirmación. El anfitrión le contactará para coordinar los detalles y el pago directo.</div>
      <button class="primary-button" type="button" data-action="submit-booking">Enviar solicitud ${formatCurrency(total)}</button>
    </aside></div>
    <div class="booking-sticky-submit"><button class="primary-button" type="button" data-action="submit-booking">Enviar solicitud ${formatCurrency(total)}</button></div>
    <p class="prototype-note">Prototipo de interfaz: no procesa pagos ni contacta al alojamiento.</p>
  </div>`;
}

function renderStepper(key, title, caption, value, min, max) {
  return `<div class="guest-count-row"><span><strong>${title}</strong><small>${caption}</small></span><span class="stepper"><button type="button" data-step="${key}" data-delta="-1" aria-label="Disminuir ${title.toLocaleLowerCase("es")}" ${value <= min ? "disabled" : ""}>${icon("remove")}</button><output>${value}</output><button type="button" data-step="${key}" data-delta="1" aria-label="Aumentar ${title.toLocaleLowerCase("es")}" ${value + (key === "adults" ? state.children : state.adults) >= max ? "disabled" : ""}>${icon("add")}</button></span></div>`;
}

function renderReservations() {
  if (!state.session || state.session.role === "owner") return renderProtected("Inicie sesión como huésped para consultar sus reservas.");
  if (!state.reservation) return `<div class="page-shell"><div class="home-heading"><h1>Mis reservas</h1><p>Consulte solicitudes y estadías coordinadas con sus anfitriones.</p></div><div class="empty-state">${icon("calendar_month")}<h2>Aún no tiene reservas</h2><p>Cuando envíe su primera solicitud, podrá seguir aquí su estado y los pasos siguientes.</p><button class="primary-button" type="button" data-route="home" style="margin-top:14px">Explorar cabinas</button></div></div>`;
  const reservation = state.reservation;
  const cabin = getCabin(reservation.cabinId);
  const unit = cabin.units.find((item) => item.id === reservation.unitId) || cabin.units[0];
  const statusLabel = { new: "Nueva · pendiente", contacted: "Contactada", confirmed: "Confirmada", cancellation_requested: "Cancelación solicitada", cancelled: "Cancelada", withdrawn: "Retirada" }[reservation.status];
  const statusClass = reservation.status === "contacted" ? "contacted" : reservation.status === "confirmed" ? "confirmed" : ["cancelled", "withdrawn"].includes(reservation.status) ? reservation.status : "";
  const selectedServices = (reservation.services || []).map((index) => getCabinServices(cabin)[index]?.name).filter(Boolean);
  const isPending = ["new", "contacted"].includes(reservation.status);
  return `<div class="page-shell"><div class="home-heading"><h1>Mis reservas</h1><p>Consulte el estado de sus solicitudes y coordine su estadía.</p></div>
    <div class="history-tabs"><button class="${state.historyTab === "active" ? "selected" : ""}" type="button" data-history="active">Activas <span>1</span></button><button class="${state.historyTab === "history" ? "selected" : ""}" type="button" data-history="history">Historial</button></div>
    ${state.historyTab === "history" && !["cancelled", "withdrawn"].includes(reservation.status) ? `<div class="empty-state" style="margin-top:15px">${icon("history")}<h2>Su historial aparecerá aquí</h2><p>Las estadías completadas y solicitudes cerradas se mostrarán en esta sección.</p></div>` : ""}
    ${state.historyTab === "active" && ["cancelled", "withdrawn"].includes(reservation.status) ? `<div class="empty-state" style="margin-top:15px">${icon("event_busy")}<h2>No tiene solicitudes activas</h2><p>La solicitud anterior fue cerrada. Puede explorar otros alojamientos.</p><button class="primary-button" type="button" data-route="home" style="margin-top:14px">Explorar cabinas</button></div>` : ""}
    ${state.historyTab === "history" && ["cancelled", "withdrawn"].includes(reservation.status) ? renderReservationCard(reservation, cabin, unit, statusLabel, statusClass, selectedServices, isPending) : ""}
    ${state.historyTab === "active" && !["cancelled", "withdrawn"].includes(reservation.status) ? renderReservationCard(reservation, cabin, unit, statusLabel, statusClass, selectedServices, isPending) : ""}
  </div>`;
}

function renderReservationCard(reservation, cabin, unit, statusLabel, statusClass, selectedServices, isPending) {
  const steps = ["Solicitud enviada", "Anfitrión contacta", "Reserva confirmada"];
  const activeStep = reservation.status === "confirmed" ? 2 : reservation.status === "contacted" ? 1 : 0;
  const nights = nightsBetween(reservation.checkIn, reservation.checkOut);
  const total = unit.price * nights;
  const bookingDate = new Intl.DateTimeFormat("es-CR", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${reservation.checkIn}T12:00:00`));
  return `<article class="reservation-card"><div class="reservation-cover"><img src="${cabin.image}" alt="Ilustración de ejemplo para ${cabin.name}"><span class="reservation-location">${cabin.location}</span></div>
    <div class="reservation-content"><div class="reservation-heading"><div><h2>${cabin.name}</h2><p>${unit.name} · ${reservation.guests} ${reservation.guests === 1 ? "persona" : "personas"}</p></div><span class="status-badge ${statusClass}">${statusLabel}</span></div>
      <div class="reservation-dates"><span>Fechas de estadía · ${nights} ${nights === 1 ? "noche" : "noches"}</span><strong>${formatDate(reservation.checkIn)} – ${formatDate(reservation.checkOut)}</strong></div>
      <h3 class="page-subtitle">Progreso de su reservación</h3><div class="timeline">${steps.map((step, index) => `<div class="timeline-step ${index < activeStep ? "done" : ""} ${index === activeStep ? "current" : ""}">${step}</div>`).join("")}</div>
      <div class="reservation-detail">${reservation.status === "confirmed" ? `El anfitrión confirmó la disponibilidad. Coordine el pago directamente con el alojamiento. Total estimado: <strong>${formatCurrency(total)}</strong>.` : reservation.status === "cancellation_requested" ? "Su solicitud de cancelación está pendiente de revisión por el anfitrión. Las fechas aún no se han liberado." : `Su solicitud fue recibida el ${bookingDate}. El anfitrión coordinará con usted por WhatsApp. La solicitud está pendiente de confirmación; el pago se realiza directamente al alojamiento.`}${selectedServices.length ? `<br><strong>Servicios consultados:</strong> ${selectedServices.map(escapeHtml).join(", ")}.` : ""}</div>
      ${reservation.status === "new" ? `<div class="reservation-actions"><button class="primary-button" type="button" data-action="simulate-contact">Simular contacto del anfitrión</button><button class="ghost-button" type="button" data-action="cancel-booking">Retirar solicitud</button></div>` : ""}
      ${reservation.status === "contacted" ? `<div class="reservation-actions"><button class="primary-button" type="button" data-action="simulate-confirm">Simular coordinación por SINPE</button><button class="ghost-button" type="button" data-action="cancel-booking">Retirar solicitud</button></div>` : ""}
      ${reservation.status === "confirmed" ? `<div class="reservation-actions"><button class="secondary-button" type="button" data-action="cancel-booking">${icon("event_busy")}Solicitar cancelación</button><button class="ghost-button" type="button" data-action="show-receipt">${icon("receipt_long")}Ver comprobante</button></div>` : ""}
      ${reservation.status === "cancellation_requested" ? `<div class="reservation-actions"><button class="secondary-button" type="button" data-action="undo-cancel">Mantener mi reservación</button></div>` : ""}
    </div></article>`;
}

function renderProtected(message) {
  return `<div class="page-shell"><div class="empty-state">${icon("person")}<h2>${escapeHtml(message)}</h2><p>Puede ingresar con la cuenta de demostración. La creación de usuarios estará disponible próximamente.</p><button class="primary-button" type="button" data-action="auth-reservations" style="margin-top:14px">Ingresar como huésped</button></div></div>`;
}

function renderAccount() {
  if (!state.session) return renderProtected("Inicie sesión para consultar su cuenta.");
  return `<div class="page-shell"><div class="home-heading"><h1>Mi cuenta</h1><p>Información de su cuenta de ${state.session.role === "owner" ? "anfitrión" : "huésped"}.</p></div>
    <section class="account-card"><span class="account-avatar">${initials(state.session.name)}</span><span><h2>${escapeHtml(state.session.name)}</h2><p>${escapeHtml(state.session.email)}</p><p>${escapeHtml(state.session.phone || demoAccount.phone)}</p></span></section>
    <div class="account-actions">${state.session.role === "owner" ? `<button class="secondary-button" type="button" data-route="owner">${icon("cottage")}Ir a mi panel</button>` : `<button class="secondary-button" type="button" data-route="reservations">${icon("calendar_month")}Ir a mis reservas</button>`}<button class="ghost-button" type="button" data-action="logout">${icon("logout")}Cerrar sesión</button></div>
    <p class="prototype-note">Cuenta de demostración. La información no se valida contra un servidor.</p>
  </div>`;
}

function render() {
  const screens = {
    home: renderHome,
    results: renderResults,
    detail: renderDetail,
    booking: renderBooking,
    auth: renderAuth,
    reservations: renderReservations,
    account: renderAccount,
    owner: renderOwner,
    comingSoon: renderComingSoon,
    notFound: () => `<div class="page-shell"><div class="empty-state"><h1>No encontramos esta cabaña</h1><p>El enlace no corresponde a un alojamiento de demostración.</p><button class="primary-button" type="button" data-route="home">Explorar cabinas</button></div></div>`,
  };
  const titles = { home: "Explorar cabinas", results: "Resultados", detail: getCabin().name, booking: "Solicitud de reserva", auth: "Ingresar", reservations: "Mis reservas", account: "Mi cuenta", owner: "Panel de anfitrión", comingSoon: "Próximamente", notFound: "Cabina no encontrada" };
  document.title = `${titles[state.screen] || "TuCabinaCR"} — TuCabinaCR`;
  app.innerHTML = (screens[state.screen] || renderHome)();
  updateNavigation();
}

function updateNavigation() {
  const route = ["results", "detail", "booking", "home"].includes(state.screen) ? "home" : state.screen;
  document.querySelectorAll("[data-route]").forEach((item) => {
    item.classList.toggle("active", item.dataset.route === route);
  });
  document.querySelector("#profile-label").textContent = state.session ? state.session.name.split(" ")[0] : "Ingresar";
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

function startAuth(nextScreen = "booking") {
  state.nextAfterLogin = nextScreen;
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
    services: values.getAll("service").map(Number),
    consent: values.get("whatsapp-consent") === "on",
    marketing: values.get("marketing") === "on",
  };
}

function completeReservation() {
  const form = document.querySelector("#booking-form");
  if (!form.reportValidity()) return;
  if (!state.session || state.session.role === "owner") {
    toast("Inicie sesión como huésped para enviar la solicitud.");
    startAuth("booking");
    return;
  }
  const data = collectBookingForm();
  const cabin = getCabin(data.cabinId);
  const unit = cabin.units.find((item) => item.id === data.unitId) || cabin.units[0];
  if (nightsBetween(data.checkIn, data.checkOut) < 1) {
    toast("Seleccione una fecha de salida posterior a la llegada.");
    return;
  }
  if (data.guests > unit.guests) {
    toast(`La unidad seleccionada admite hasta ${unit.guests} personas.`);
    return;
  }
  state.reservation = { ...data, status: "new", createdAt: new Date().toISOString() };
  state.pendingReservation = null;
  persistDemoState();
  toast("Solicitud recibida. Está pendiente de confirmación del anfitrión.");
  navigate("reservations");
}

function persistDemoState() {
  try {
    const saved = {
      session: state.session,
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
  if (screen === "detail" || screen === "booking") {
    const id = params.get("id") || state.cabinId;
    if (!cabins.some((cabin) => cabin.id === id)) {
      navigate("notFound", { updateUrl: false, scroll: false });
      return;
    }
    state.cabinId = id;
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

function showCancelFlow() {
  if (!state.reservation) return;
  if (state.reservation.status === "confirmed") {
    state.cancelReason = "Cambio de planes o fechas";
    state.cancelNote = "";
    renderCancelModal();
  } else if (["new", "contacted"].includes(state.reservation.status)) {
    renderWithdrawModal();
  }
}

function renderCancelModal() {
  document.body.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" id="cancel-modal" role="presentation"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="cancel-title">
    <h2 id="cancel-title">Solicitar cancelación</h2><p>El anfitrión revisará la solicitud y se pondrá en contacto con usted para coordinar cualquier devolución. Las fechas no se liberan hasta que el anfitrión la procese.</p>
    <div class="input-stack"><label for="cancel-reason">Motivo</label><select id="cancel-reason"><option>Cambio de planes o fechas</option><option>Emergencia de salud</option><option>Condiciones del clima o rutas</option><option>Otro motivo</option></select></div>
    <div class="input-stack" style="margin-top:10px"><label for="cancel-note">Detalle adicional (opcional)</label><textarea id="cancel-note" placeholder="Agregue un detalle para el anfitrión"></textarea></div>
    <div class="modal-actions"><button class="primary-button" type="button" data-action="confirm-cancel">Enviar solicitud</button><button class="ghost-button" type="button" data-action="close-modal">Mantener reserva</button></div>
  </section></div>`);
}

function renderWithdrawModal() {
  document.body.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" id="cancel-modal" role="presentation"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="cancel-title">
    <h2 id="cancel-title">¿Retirar su solicitud?</h2><p>La solicitud aún no está confirmada. Al retirarla, el prototipo marcará las fechas como liberadas.</p>
    <div class="modal-actions"><button class="primary-button" type="button" data-action="confirm-withdraw">Sí, retirar solicitud</button><button class="ghost-button" type="button" data-action="close-modal">Volver</button></div>
  </section></div>`);
}

function closeModal() {
  document.querySelector("#cancel-modal")?.remove();
}

function updateBookingDate(input) {
  if (input.name === "checkin") state.checkIn = input.value;
  if (input.name === "checkout") state.checkOut = input.value;
  if (state.checkOut <= state.checkIn) state.checkOut = toDateInput(addDays(new Date(`${state.checkIn}T12:00:00`), 1));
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
    if (destination === "reservations" && (!state.session || state.session.role === "owner")) startAuth("reservations");
    else if (destination === "account" && !state.session) startAuth("account");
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
    state.favoriteIds.has(id) ? state.favoriteIds.delete(id) : state.favoriteIds.add(id);
    persistDemoState();
    if (state.screen === "detail") render();
    else favoriteButton.classList.toggle("is-favorite", state.favoriteIds.has(id));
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
      state.pendingReservation = null;
      navigate("booking");
      break;
    case "auth-booking":
      startAuth("booking");
      break;
    case "auth-reservations":
      startAuth("reservations");
      break;
    case "owner-login":
      startAuth("owner");
      break;
    case "guest-login":
      startAuth("home");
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
    case "simulate-contact":
      if (state.reservation?.status === "new") {
        state.reservation.status = "contacted";
        persistDemoState();
        render();
        toast("En el flujo real, el anfitrión le escribiría por WhatsApp.");
      }
      break;
    case "simulate-confirm":
      if (state.reservation?.status === "contacted") {
        state.reservation.status = "confirmed";
        persistDemoState();
        render();
        toast("Demostración: se marcó la coordinación directa del pago. No se procesó ningún pago.");
      }
      break;
    case "show-receipt":
      toast(`Comprobante de demostración · ${getCabin(state.reservation?.cabinId).name} · ${formatDate(state.reservation?.checkIn)}.`);
      break;
    case "cancel-booking":
      showCancelFlow();
      break;
    case "confirm-cancel":
      state.reservation.status = "cancellation_requested";
      state.reservation.cancelReason = document.querySelector("#cancel-reason").value;
      state.reservation.cancelNote = document.querySelector("#cancel-note").value;
      persistDemoState();
      closeModal();
      render();
      toast("Solicitud de cancelación registrada en esta demostración.");
      break;
    case "confirm-withdraw":
      state.reservation.status = "withdrawn";
      persistDemoState();
      closeModal();
      render();
      toast("Solicitud retirada. Las fechas se muestran como liberadas en la demostración.");
      break;
    case "undo-cancel":
      state.reservation.status = "confirmed";
      delete state.reservation.cancelReason;
      delete state.reservation.cancelNote;
      persistDemoState();
      render();
      toast("Su reservación permanece confirmada.");
      break;
    case "close-modal":
      closeModal();
      break;
    case "logout":
      state.session = null;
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

  if (event.target.id === "service-form") {
    event.preventDefault();
    if (state.session?.role !== "owner" || !event.target.reportValidity()) return;
    const values = new FormData(event.target);
    const name = String(values.get("name")).trim();
    const detail = String(values.get("detail")).trim();
    if (!name || !detail) {
      toast("Complete el nombre y la descripción del servicio.");
      return;
    }
    const service = { icon: "room_service", name, detail, price: formatCurrency(Number(values.get("price"))) };
    const previous = state.ownerServices.roble || [];
    state.ownerServices.roble = [...previous, service];
    if (!persistDemoState()) {
      state.ownerServices.roble = previous;
      return;
    }
    render();
    toast("Servicio agregado a Cabinas El Roble en este navegador.");
    return;
  }

  if (event.target.id === "auth-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const values = new FormData(event.target);
    const email = String(values.get("email")).trim().toLowerCase();
    const password = String(values.get("password"));
    const account = state.nextAfterLogin === "owner" ? ownerAccount : demoAccount;
    if (email !== account.email || password !== account.password) {
      toast("Correo o contraseña incorrectos. Use las credenciales de demostración.");
      return;
    }
    state.session = { name: account.name, email: account.email, phone: account.phone || "", role: account.role || "guest" };
    persistDemoState();
    const destination = state.nextAfterLogin || "home";
    toast("Sesión de demostración iniciada.");
    navigate(destination);
  }
});

document.addEventListener("change", (event) => {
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
});

document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".stay-card, .result-card")) {
    event.preventDefault();
    openCabin(event.target.dataset.cabin);
  }
  if (event.key === "Escape") closeModal();
});

window.addEventListener("resize", () => {
  if (state.screen === "results") mapInstance?.invalidateSize();
  if (state.screen === "detail") detailMapInstance?.invalidateSize();
});

loadDemoState();
loadDraft();
showCurrentPage();
window.addEventListener("popstate", showCurrentPage);
