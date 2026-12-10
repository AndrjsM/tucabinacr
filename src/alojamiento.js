// Alojamiento que administra el socio: su perfil (portada, descripción,
// promociones y servicios adicionales) y sus cabañas, cada una con precio,
// capacidad, comodidades y galería propia. Comodidades y servicios salen de
// listas cerradas (ALO-06). Los datos van a Firebase (ajustes/socio →
// alojamiento) para que todos los teléfonos los vean; las fotos quedan en el
// navegador del socio (Fotos, en IndexedDB).
const Alojamiento = (() => {
  const MAX_UNIT_PHOTOS = 12;

  const COMODIDADES = [
    { id: "wifi", icon: "wifi", label: "Wi-Fi", grupo: "Lo básico" },
    { id: "ducha", icon: "shower", label: "Ducha con agua caliente", grupo: "Lo básico" },
    { id: "ropa", icon: "bed", label: "Ropa de cama y toallas", grupo: "Lo básico" },
    { id: "cocina", icon: "kitchen", label: "Cocina equipada", grupo: "Lo básico" },
    { id: "parqueo", icon: "local_parking", label: "Estacionamiento gratuito", grupo: "Lo básico" },
    { id: "cargador", icon: "ev_station", label: "Cargador 220 V para carro eléctrico", grupo: "Lo básico" },
    { id: "aire", icon: "ac_unit", label: "Aire acondicionado", grupo: "Confort" },
    { id: "ventilador", icon: "mode_fan", label: "Ventilador", grupo: "Confort" },
    { id: "tv", icon: "tv", label: "Televisión", grupo: "Confort" },
    { id: "lavadora", icon: "local_laundry_service", label: "Lavadora", grupo: "Confort" },
    { id: "trabajo", icon: "desk", label: "Espacio para trabajar", grupo: "Confort" },
    { id: "mascotas", icon: "pets", label: "Acepta mascotas (pet friendly)", grupo: "Familia y mascotas" },
    { id: "cuna", icon: "crib", label: "Cuna para bebé", grupo: "Familia y mascotas" },
    { id: "piscina", icon: "pool", label: "Piscina", grupo: "Al aire libre" },
    { id: "jacuzzi", icon: "hot_tub", label: "Jacuzzi", grupo: "Al aire libre" },
    { id: "parrilla", icon: "outdoor_grill", label: "Parrilla para asados", grupo: "Al aire libre" },
    { id: "fogata", icon: "local_fire_department", label: "Zona de fogata", grupo: "Al aire libre" },
    { id: "terraza", icon: "deck", label: "Terraza o balcón", grupo: "Al aire libre" },
    { id: "hamacas", icon: "weekend", label: "Hamacas", grupo: "Al aire libre" },
    { id: "vista", icon: "landscape", label: "Vista a la montaña", grupo: "Al aire libre" },
    { id: "botiquin", icon: "medical_services", label: "Botiquín de primeros auxilios", grupo: "Seguridad" },
    { id: "extintor", icon: "fire_extinguisher", label: "Extintor", grupo: "Seguridad" },
  ];

  const SERVICIOS = [
    { id: "desayuno", icon: "free_breakfast", name: "Desayuno típico", detail: "Gallo pinto, huevos, fruta y café.", unidad: "persona" },
    { id: "termales", icon: "hot_tub", name: "Tour de aguas termales", detail: "Entrada y transporte coordinado.", unidad: "persona" },
    { id: "sendero", icon: "hiking", name: "Caminata guiada", detail: "Sendero y catarata con guía local.", unidad: "persona" },
    { id: "transporte", icon: "airport_shuttle", name: "Transporte desde la terminal", detail: "Recogida y regreso al alojamiento.", unidad: "estadia" },
    { id: "cena", icon: "restaurant", name: "Cena romántica", detail: "Cena para dos con decoración especial.", unidad: "estadia" },
    { id: "bicicletas", icon: "pedal_bike", name: "Alquiler de bicicletas", detail: "Bicicleta y casco durante la estadía.", unidad: "persona" },
    { id: "limpieza", icon: "cleaning_services", name: "Limpieza adicional", detail: "Una limpieza extra durante la estadía.", unidad: "estadia" },
    { id: "lavanderia", icon: "local_laundry_service", name: "Lavandería", detail: "Lavado y secado de una carga de ropa.", unidad: "estadia" },
    { id: "salida", icon: "schedule", name: "Salida tardía", detail: "Entrega de la cabina hasta las 2:00 p. m.", unidad: "estadia" },
    { id: "lena", icon: "local_fire_department", name: "Leña para fogata", detail: "Leña y encendido para una noche.", unidad: "estadia" },
    { id: "surf", icon: "surfing", name: "Clase de surf", detail: "Tabla e instructor local por 2 horas.", unidad: "persona" },
    { id: "snorkel", icon: "scuba_diving", name: "Tour de snorkel", detail: "Equipo y guía en el arrecife.", unidad: "persona" },
    { id: "aves", icon: "flutter_dash", name: "Observación de aves", detail: "Guía local al amanecer para ver quetzales y otras aves.", unidad: "persona" },
    { id: "cabalgata", icon: "nature_people", name: "Cabalgata", detail: "Paseo a caballo de 2 horas con guía.", unidad: "persona" },
  ];

  const UNIDADES = { persona: "por persona", estadia: "por estadía" };

  const DEFAULT = {
    descripcion: "Un alojamiento familiar rodeado de naturaleza, con espacios tranquilos para disfrutar la zona del Arenal.",
    unidades: [
      { id: "familiar", nombre: "Cabina Familiar", huespedes: 6, dormitorios: 2, camas: "1 cama matrimonial y 2 camarotes", precio: 45000, descripcion: "Amplia y luminosa, con cocina equipada y vista a las montañas. Ideal para familias.", comodidades: ["wifi", "ducha", "ropa", "cocina", "parqueo", "cargador", "mascotas", "piscina", "parrilla", "vista"] },
      { id: "pareja", nombre: "Cabina Pareja", huespedes: 2, dormitorios: 1, camas: "1 cama king", precio: 30000, descripcion: "Íntima y tranquila, con terraza privada para ver el volcán.", comodidades: ["wifi", "ducha", "ropa", "parqueo", "terraza", "jacuzzi", "vista"] },
    ],
    servicios: [{ id: "desayuno", precio: 4500 }, { id: "termales", precio: 15000 }, { id: "sendero", precio: 5000 }, { id: "transporte", precio: 12000 }],
    promo: { activa: true, nombre: "Promo de temporada", pct: 10 },
    noches: { activa: true, min: 3, pct: 10 },
    paquete: { activa: true, min: 2, pct: 15 },
  };

  function config() {
    const saved = Store.settings().alojamiento || {};
    let unidades = Array.isArray(saved.unidades) && saved.unidades.length ? saved.unidades : null;
    if (!unidades) {
      // Ficha de la versión anterior: precios por cabaña y comodidades generales.
      unidades = DEFAULT.unidades.map((unit) => ({
        ...unit,
        precio: Number(saved.precios?.[unit.id]) || unit.precio,
        comodidades: unit.id === "familiar" && Array.isArray(saved.comodidades) ? saved.comodidades : unit.comodidades,
      }));
    }
    return {
      descripcion: saved.descripcion || DEFAULT.descripcion,
      unidades,
      servicios: Array.isArray(saved.servicios) ? saved.servicios : DEFAULT.servicios,
      promo: { ...DEFAULT.promo, ...(saved.promo || {}) },
      noches: { ...DEFAULT.noches, ...(saved.noches || {}) },
      paquete: { ...DEFAULT.paquete, ...(saved.paquete || {}) },
    };
  }

  function comodidad(id) { return COMODIDADES.find((item) => item.id === id); }
  function servicio(id) { return SERVICIOS.find((item) => item.id === id); }
  function amenityPairs(ids) { return ids.map(comodidad).filter(Boolean).map((item) => [item.icon, item.label]); }

  function serviciosOfrecidos(cfg = config()) {
    return cfg.servicios.map((item) => ({ ...servicio(item.id), precio: Number(item.precio) || 0 })).filter((item) => item.id);
  }

  // Fotos de muestra de El Roble mientras el socio no cargue las suyas.
  function samplePhotos(unitId) {
    return (FOTOS_ROBLE[unitId] || FOTOS_ROBLE.otra).map(fotoUrl);
  }

  function unitPhotos(unitId) {
    const own = Fotos.list(unitId);
    return own.length ? own : samplePhotos(unitId);
  }

  // Copia la ficha del socio sobre Cabinas El Roble para que las demás pantallas la usen.
  function apply(cabin) {
    if (!cabin || cabin.id !== "roble") return;
    const cfg = config();
    const socio = Store.settings();
    cabin.name = socio.nombre || "Cabinas El Roble";
    cabin.description = cfg.descripcion;
    cabin.units = cfg.unidades.map((unit, index) => ({
      id: unit.id,
      name: unit.nombre,
      guests: Number(unit.huespedes) || 1,
      bedrooms: Number(unit.dormitorios) || 1,
      beds: unit.camas || "",
      price: Number(unit.precio) || 0,
      description: unit.descripcion || "",
      amenities: amenityPairs(unit.comodidades || []),
      info: [unit.camas, ...amenityPairs(unit.comodidades || []).slice(0, 2).map(([, label]) => label)].filter(Boolean).join(" · "),
      image: unitPhotos(unit.id)[0],
      photos: unitPhotos(unit.id),
    }));
    cabin.price = Math.min(...cabin.units.map((unit) => unit.price));
    cabin.guests = Math.max(...cabin.units.map((unit) => unit.guests));
    const ids = [...new Set(cfg.unidades.flatMap((unit) => unit.comodidades || []))];
    cabin.amenities = amenityPairs(COMODIDADES.map((item) => item.id).filter((id) => ids.includes(id)));
    cabin.services = serviciosOfrecidos().map((item) => ({ icon: item.icon, name: item.name, detail: item.detail, price: `${formatCurrency(item.precio)} ${UNIDADES[item.unidad]}` }));
    cabin.cover = Fotos.list("portada")[0] || fotoUrl(FOTOS_ROBLE.portada);
    cabin.image = cabin.cover;
  }

  // Oferta (servicios y promociones) de un alojamiento: la del socio para El
  // Roble y la fija del catálogo para los demás.
  const SIN_PROMOS = { promo: { ...DEFAULT.promo, activa: false }, noches: { ...DEFAULT.noches, activa: false }, paquete: { ...DEFAULT.paquete, activa: false } };
  function ofertaDe(cabin) {
    if (!cabin || cabin.id === "roble") return config();
    const oferta = cabin.oferta || {};
    return {
      servicios: oferta.servicios || [],
      promo: { ...SIN_PROMOS.promo, ...(oferta.promo || {}) },
      noches: { ...SIN_PROMOS.noches, ...(oferta.noches || {}) },
      paquete: { ...SIN_PROMOS.paquete, ...(oferta.paquete || {}) },
    };
  }

  // Convierte un alojamiento del catálogo de muestra al formato de las pantallas.
  function ficha(def) {
    const units = def.unidades.map((unit) => {
      const amenities = amenityPairs(unit.comodidades);
      const photos = unit.fotos.map(fotoUrl);
      return { id: unit.id, name: unit.name, guests: unit.guests, bedrooms: unit.bedrooms, beds: unit.beds, price: unit.price, description: unit.description, amenities,
        info: [unit.beds, ...amenities.slice(0, 2).map(([, label]) => label)].join(" · "), image: photos[0], photos };
    });
    const ids = [...new Set(def.unidades.flatMap((unit) => unit.comodidades))];
    const cabin = { ...def, units, cover: fotoUrl(def.portada), image: fotoUrl(def.portada),
      price: Math.min(...units.map((unit) => unit.price)), guests: Math.max(...units.map((unit) => unit.guests)),
      amenities: amenityPairs(COMODIDADES.map((item) => item.id).filter((id) => ids.includes(id))) };
    cabin.services = serviciosOfrecidos(ofertaDe(cabin)).map((item) => ({ icon: item.icon, name: item.name, detail: item.detail, price: `${formatCurrency(item.precio)} ${UNIDADES[item.unidad]}` }));
    return cabin;
  }

  function quote({ unitPrice, nights, guests, serviceIds = [] }, cfg = config()) {
    const alojamiento = unitPrice * nights;
    const descuentos = [];
    if (cfg.promo.activa && cfg.promo.pct > 0) descuentos.push({ label: `${cfg.promo.nombre || "Promoción"} (−${cfg.promo.pct}%)`, monto: Math.round(alojamiento * cfg.promo.pct / 100) });
    if (cfg.noches.activa && cfg.noches.pct > 0 && nights >= cfg.noches.min) descuentos.push({ label: `Estadía de ${cfg.noches.min}+ noches (−${cfg.noches.pct}%)`, monto: Math.round(alojamiento * cfg.noches.pct / 100) });
    const ofrecidos = serviciosOfrecidos(cfg);
    const servicios = serviceIds.map((id) => ofrecidos.find((item) => item.id === id)).filter(Boolean).map((item) => ({
      id: item.id, name: item.name, monto: item.precio * (item.unidad === "persona" ? guests : 1),
      detalle: item.unidad === "persona" ? `${formatCurrency(item.precio)} × ${guests} ${guests === 1 ? "persona" : "personas"}` : UNIDADES[item.unidad],
    }));
    const serviciosSubtotal = servicios.reduce((sum, item) => sum + item.monto, 0);
    if (cfg.paquete.activa && cfg.paquete.pct > 0 && servicios.length >= cfg.paquete.min) descuentos.push({ label: `Paquete de ${cfg.paquete.min}+ servicios (−${cfg.paquete.pct}% en servicios)`, monto: Math.round(serviciosSubtotal * cfg.paquete.pct / 100) });
    const totalDescuentos = descuentos.reduce((sum, item) => sum + item.monto, 0);
    return { alojamiento, servicios, serviciosSubtotal, descuentos, totalDescuentos, total: Math.max(0, alojamiento + serviciosSubtotal - totalDescuentos) };
  }

  function promoBadges(cfg = config()) {
    const badges = [];
    if (cfg.promo.activa && cfg.promo.pct > 0) badges.push(`${cfg.promo.nombre || "Promoción"}: ${cfg.promo.pct}% menos por noche`);
    if (cfg.noches.activa && cfg.noches.pct > 0) badges.push(`${cfg.noches.pct}% menos desde ${cfg.noches.min} noches`);
    if (cfg.paquete.activa && cfg.paquete.pct > 0) badges.push(`${cfg.paquete.pct}% menos en servicios al agregar ${cfg.paquete.min} o más`);
    return badges;
  }

  // ---------- Panel del socio ----------

  // Administrador de una galería: cargar, elegir principal, ordenar y borrar.
  function renderGalleryManager(key, max, title, hint) {
    const photos = Fotos.list(key);
    return `<div class="gallery-manager" data-galeria="${key}" data-max="${max}">
      <div class="gallery-manager-head"><div><h3>${title}</h3><p>${hint}</p></div>
        <label class="secondary-button photo-upload">${icon(max === 1 ? "add_a_photo" : "add_photo_alternate")}${max === 1 && photos.length ? "Cambiar foto" : "Cargar fotos"}<input type="file" accept="image/jpeg,image/png,image/webp" ${max > 1 ? "multiple" : ""} data-galeria-input="${key}" hidden></label></div>
      ${photos.length ? `<div class="photo-grid ${max === 1 ? "is-cover" : ""}">${photos.map((src, index) => `<figure class="photo-item">${index === 0 && max > 1 ? `<span class="photo-main">Principal</span>` : ""}<img src="${src}" alt="Foto ${index + 1}">
        <figcaption>${index > 0 ? `<button type="button" data-foto="principal" data-key="${key}" data-index="${index}" title="Usar como principal">${icon("star")}</button><button type="button" data-foto="izquierda" data-key="${key}" data-index="${index}" title="Mover antes">${icon("chevron_left")}</button>` : ""}${index < photos.length - 1 ? `<button type="button" data-foto="derecha" data-key="${key}" data-index="${index}" title="Mover después">${icon("chevron_right")}</button>` : ""}<button type="button" data-foto="borrar" data-key="${key}" data-index="${index}" title="Eliminar">${icon("delete")}</button></figcaption></figure>`).join("")}</div>`
        : `<p class="photo-empty">${icon("photo_library")}Todavía no hay fotos propias. Se muestran fotos de muestra.</p>`}
      ${max > 1 ? `<p class="photo-count">${photos.length} de ${max} fotos</p>` : ""}
    </div>`;
  }

  function renderPromos(cfg) {
    return `<div class="promo-row"><label class="toggle-row"><input type="checkbox" name="promo-activa" ${cfg.promo.activa ? "checked" : ""}><span>Promoción en la tarifa por noche</span></label>
        <div class="promo-fields"><div class="input-stack"><label for="promo-nombre">Nombre</label><input id="promo-nombre" name="promo-nombre" maxlength="40" value="${escapeHtml(cfg.promo.nombre)}"></div><div class="input-stack"><label for="promo-pct">Descuento %</label><input id="promo-pct" name="promo-pct" type="number" min="0" max="80" value="${cfg.promo.pct}"></div></div></div>
      <div class="promo-row"><label class="toggle-row"><input type="checkbox" name="noches-activa" ${cfg.noches.activa ? "checked" : ""}><span>Descuento por estadía larga</span></label>
        <div class="promo-fields"><div class="input-stack"><label for="noches-min">Desde (noches)</label><input id="noches-min" name="noches-min" type="number" min="2" max="30" value="${cfg.noches.min}"></div><div class="input-stack"><label for="noches-pct">Descuento %</label><input id="noches-pct" name="noches-pct" type="number" min="0" max="80" value="${cfg.noches.pct}"></div></div></div>
      <div class="promo-row"><label class="toggle-row"><input type="checkbox" name="paquete-activa" ${cfg.paquete.activa ? "checked" : ""}><span>Descuento por paquete de servicios</span></label>
        <div class="promo-fields"><div class="input-stack"><label for="paquete-min">Desde (servicios)</label><input id="paquete-min" name="paquete-min" type="number" min="2" max="10" value="${cfg.paquete.min}"></div><div class="input-stack"><label for="paquete-pct">Descuento % en servicios</label><input id="paquete-pct" name="paquete-pct" type="number" min="0" max="80" value="${cfg.paquete.pct}"></div></div></div>`;
  }

  function renderUnitEditor(cfg) {
    const editing = state.editingUnit;
    if (!editing) return "";
    const unit = cfg.unidades.find((item) => item.id === editing.id) || { id: editing.id, nombre: "", huespedes: 2, dormitorios: 1, camas: "", precio: 30000, descripcion: "", comodidades: ["wifi", "ducha", "ropa", "parqueo"] };
    const grupos = [...new Set(COMODIDADES.map((item) => item.grupo))];
    return `<section class="form-card unit-editor" id="editor-cabana">
      <div class="unit-editor-head"><h2>${editing.nueva ? "Nueva cabaña" : `Editar ${escapeHtml(unit.nombre)}`}</h2><button class="ghost-button" type="button" data-unidad-accion="cancelar">${icon("close")}Cerrar</button></div>
      <form class="unit-form" id="unit-form" data-id="${unit.id}" novalidate>
        <div class="unit-fields">
          <div class="input-stack wide"><label for="u-nombre">Nombre de la cabaña</label><input id="u-nombre" name="nombre" maxlength="50" value="${escapeHtml(unit.nombre)}" placeholder="Ej. Cabina del Volcán" required></div>
          <div class="input-stack"><label for="u-precio">Precio por noche (₡)</label><input id="u-precio" name="precio" type="number" min="1000" max="2000000" step="500" value="${Number(unit.precio)}" required></div>
          <div class="input-stack"><label for="u-huespedes">Huéspedes</label><input id="u-huespedes" name="huespedes" type="number" min="1" max="20" value="${Number(unit.huespedes)}" required></div>
          <div class="input-stack"><label for="u-dormitorios">Dormitorios</label><input id="u-dormitorios" name="dormitorios" type="number" min="1" max="10" value="${Number(unit.dormitorios)}" required></div>
          <div class="input-stack wide"><label for="u-camas">Camas</label><input id="u-camas" name="camas" maxlength="80" value="${escapeHtml(unit.camas || "")}" placeholder="Ej. 1 cama king y 1 sofá cama"></div>
          <div class="input-stack wide"><label for="u-descripcion">Descripción</label><textarea id="u-descripcion" name="descripcion" maxlength="400" placeholder="Lo que hace especial a esta cabaña">${escapeHtml(unit.descripcion || "")}</textarea></div>
        </div>
        <h3 class="editor-subtitle">Comodidades de esta cabaña</h3>
        ${grupos.map((grupo) => `<h4 class="amenity-group">${grupo}</h4><div class="amenity-grid">${COMODIDADES.filter((item) => item.grupo === grupo).map((item) => `<label class="amenity-option"><input type="checkbox" name="comodidad" value="${item.id}" ${(unit.comodidades || []).includes(item.id) ? "checked" : ""}>${icon(item.icon)}<span>${item.label}</span></label>`).join("")}</div>`).join("")}
      </form>
      ${renderGalleryManager(unit.id, MAX_UNIT_PHOTOS, "Galería de la cabaña", `Hasta ${MAX_UNIT_PHOTOS} fotos (JPG, PNG o WebP, máx. ${Fotos.MAX_FILE_MB} MB). La principal se usa en la tarjeta.`)}
      <div class="unit-editor-actions"><button class="primary-button" type="submit" form="unit-form">${icon("save")}Guardar cabaña</button>${editing.nueva ? "" : `<button class="ghost-button danger" type="button" data-unidad-accion="eliminar" data-id="${unit.id}">${icon("delete")}Eliminar cabaña</button>`}</div>
    </section>`;
  }

  function renderOwnerListing(cabin) {
    const cfg = config();
    const ofrecidos = new Map(cfg.servicios.map((item) => [item.id, item.precio]));
    return `<h2 class="owner-subtitle" id="mis-cabanas">Mis cabañas</h2>
    <p class="page-subtitle owner-note">Cada cabaña tiene su precio, capacidad, comodidades y galería. El huésped elige cuál reservar.</p>
    <div class="unit-admin-grid">${cabin.units.map((unit) => `<article class="unit-admin-card ${state.editingUnit?.id === unit.id ? "is-editing" : ""}">
        <img src="${unit.image}" alt="">
        <div><h3>${escapeHtml(unit.name)}</h3><p>${unit.guests} huéspedes · ${unit.bedrooms} ${unit.bedrooms === 1 ? "dormitorio" : "dormitorios"}</p><p><strong>${formatCurrency(unit.price)}</strong> / noche · ${Fotos.list(unit.id).length ? `${Fotos.list(unit.id).length} ${Fotos.list(unit.id).length === 1 ? "foto" : "fotos"}` : "fotos de muestra"}</p></div>
        <button class="secondary-button" type="button" data-unidad="${unit.id}">${icon("edit")}Editar</button>
      </article>`).join("")}
      <button class="unit-add-card" type="button" data-unidad="nueva">${icon("add_home")}<strong>Agregar cabaña</strong><small>Nombre, precio, capacidad y fotos</small></button>
    </div>
    ${renderUnitEditor(cfg)}

    <h2 class="owner-subtitle" id="mi-perfil">Mi perfil de socio</h2>
    <p class="page-subtitle owner-note">Es la página que ven los huéspedes: portada, presentación, promociones y servicios adicionales.</p>
    <section class="form-card">${renderGalleryManager("portada", 1, "Foto de portada", "Una foto horizontal que represente su alojamiento.")}</section>
    <form class="listing-form" id="perfil-form" novalidate>
      <section class="form-card"><h2>Presentación</h2><p class="page-subtitle">Se muestra en su perfil público.</p>
        <div class="input-stack"><label for="perfil-descripcion">Descripción del alojamiento</label><textarea id="perfil-descripcion" name="descripcion" maxlength="600">${escapeHtml(cfg.descripcion)}</textarea></div>
      </section>
      <section class="form-card"><h2>Promociones y descuentos</h2><p class="page-subtitle">Se aplican solos en el resumen de precio del huésped.</p>${renderPromos(cfg)}</section>
      <section class="form-card wide"><h2>Servicios adicionales</h2><p class="page-subtitle">Elija de la lista los que ofrece y póngales precio. El huésped puede agregarlos a su reserva.</p>
        <div class="service-catalog">${SERVICIOS.map((item) => `<div class="catalog-row"><label class="catalog-check"><input type="checkbox" name="servicio" value="${item.id}" ${ofrecidos.has(item.id) ? "checked" : ""}>${icon(item.icon)}<span><strong>${item.name}</strong><small>${item.detail}</small></span></label>
          <div class="catalog-price"><input aria-label="Precio de ${item.name}" name="precio-servicio-${item.id}" type="number" min="0" max="500000" step="500" value="${Number(ofrecidos.get(item.id) || 0) || ""}" placeholder="₡"><small>${UNIDADES[item.unidad]}</small></div></div>`).join("")}</div>
      </section>
      <div class="listing-save"><button class="primary-button" type="submit">${icon("save")}Guardar mi perfil</button><span>Se publica al instante para todos los huéspedes.</span></div>
    </form>
    <p class="prototype-note">Demostración: las fotos se guardan en este navegador (IndexedDB). En la plataforma real se guardan en Amazon S3 (RF-AL-03).</p>`;
  }

  // ---------- Lectura de formularios ----------
  function pct(values, name) {
    return Math.min(80, Math.max(0, Math.round(Number(values.get(name)) || 0)));
  }

  function readPerfil(form) {
    const values = new FormData(form);
    const servicios = values.getAll("servicio").map((id) => ({ id, precio: Math.round(Number(values.get(`precio-servicio-${id}`))) }));
    const sinPrecio = servicios.find((item) => !(item.precio > 0));
    if (sinPrecio) return { error: `Ponga un precio a "${servicio(sinPrecio.id).name}".` };
    const num = (name, min, fallback) => Math.max(min, Math.round(Number(values.get(name)) || fallback));
    return {
      data: {
        descripcion: String(values.get("descripcion") || "").trim().slice(0, 600),
        servicios,
        promo: { activa: values.get("promo-activa") === "on", nombre: String(values.get("promo-nombre") || "Promoción").trim().slice(0, 40), pct: pct(values, "promo-pct") },
        noches: { activa: values.get("noches-activa") === "on", min: num("noches-min", 2, 3), pct: pct(values, "noches-pct") },
        paquete: { activa: values.get("paquete-activa") === "on", min: num("paquete-min", 2, 2), pct: pct(values, "paquete-pct") },
      },
    };
  }

  function readUnit(form) {
    const values = new FormData(form);
    const nombre = String(values.get("nombre") || "").trim();
    const precio = Math.round(Number(values.get("precio")));
    const huespedes = Math.round(Number(values.get("huespedes")));
    const dormitorios = Math.round(Number(values.get("dormitorios")));
    if (nombre.length < 3) return { error: "Escriba el nombre de la cabaña." };
    if (!(precio > 0)) return { error: "El precio por noche debe ser mayor que cero." };
    if (!(huespedes >= 1 && huespedes <= 20)) return { error: "La cantidad de huéspedes debe estar entre 1 y 20." };
    if (!(dormitorios >= 1 && dormitorios <= 10)) return { error: "Los dormitorios deben estar entre 1 y 10." };
    return { data: { id: form.dataset.id, nombre, precio, huespedes, dormitorios, camas: String(values.get("camas") || "").trim().slice(0, 80), descripcion: String(values.get("descripcion") || "").trim().slice(0, 400), comodidades: values.getAll("comodidad") } };
  }

  // Guarda la ficha completa (perfil y cabañas) en Firebase.
  function save(patch) {
    const cfg = config();
    const full = { descripcion: cfg.descripcion, unidades: cfg.unidades, servicios: cfg.servicios, promo: cfg.promo, noches: cfg.noches, paquete: cfg.paquete, ...patch };
    return Store.saveSettings({ alojamiento: full });
  }

  function saveUnit(unit) {
    const unidades = [...config().unidades];
    const index = unidades.findIndex((item) => item.id === unit.id);
    if (index >= 0) unidades[index] = unit;
    else unidades.push(unit);
    return save({ unidades });
  }

  function deleteUnit(id) {
    const unidades = config().unidades.filter((item) => item.id !== id);
    if (!unidades.length) return Promise.reject(new Error("Debe quedar al menos una cabaña."));
    return save({ unidades }).then(() => Fotos.remove(id));
  }

  function newUnitId() {
    return `c${Date.now().toString(36)}`;
  }

  return { config, apply, ofertaDe, ficha, quote, promoBadges, serviciosOfrecidos, renderOwnerListing, renderGalleryManager, readPerfil, readUnit, save, saveUnit, deleteUnit, newUnitId, UNIDADES, MAX_UNIT_PHOTOS };
})();
