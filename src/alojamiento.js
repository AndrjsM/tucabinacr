// Ficha del alojamiento que administra el socio: comodidades y servicios
// (elegidos de listas cerradas, según ALO-06), precio por noche, promociones
// y fotos. La ficha se guarda en Firebase (ajustes/socio → alojamiento) para
// que todos los teléfonos la vean; las fotos quedan en este navegador.
const Alojamiento = (() => {
  const PHOTOS_KEY = "tucabinacr-fotos";
  const MAX_PHOTOS = 6;
  const MAX_FILE_MB = 8;
  const FORMATS = ["image/jpeg", "image/png", "image/webp"];

  // Comodidades incluidas en la estadía (como en Airbnb): el socio solo marca las que tiene.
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

  // Servicios adicionales que el huésped puede agregar a su reserva, con precio del socio.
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
  ];

  const UNIDADES = { persona: "por persona", estadia: "por estadía" };

  const DEFAULT = {
    precios: { familiar: 45000, pareja: 30000 },
    comodidades: ["wifi", "ducha", "ropa", "cocina", "parqueo", "cargador", "mascotas", "piscina", "parrilla", "vista"],
    servicios: [{ id: "desayuno", precio: 4500 }, { id: "termales", precio: 15000 }, { id: "sendero", precio: 5000 }, { id: "transporte", precio: 12000 }],
    promo: { activa: true, nombre: "Promo de temporada", pct: 10 },
    noches: { activa: true, min: 3, pct: 10 },
    paquete: { activa: true, min: 2, pct: 15 },
  };

  function config() {
    const saved = Store.settings().alojamiento || {};
    return {
      precios: { ...DEFAULT.precios, ...(saved.precios || {}) },
      comodidades: Array.isArray(saved.comodidades) ? saved.comodidades : DEFAULT.comodidades,
      servicios: Array.isArray(saved.servicios) ? saved.servicios : DEFAULT.servicios,
      promo: { ...DEFAULT.promo, ...(saved.promo || {}) },
      noches: { ...DEFAULT.noches, ...(saved.noches || {}) },
      paquete: { ...DEFAULT.paquete, ...(saved.paquete || {}) },
    };
  }

  function comodidad(id) { return COMODIDADES.find((item) => item.id === id); }
  function servicio(id) { return SERVICIOS.find((item) => item.id === id); }

  // Servicios que ofrece el socio, con su precio.
  function serviciosOfrecidos() {
    return config().servicios.map((item) => ({ ...servicio(item.id), precio: Number(item.precio) || 0 })).filter((item) => item.id);
  }

  // Copia la ficha del socio sobre Cabinas El Roble para que las demás pantallas la usen.
  function apply(cabin) {
    if (!cabin || cabin.id !== "roble") return;
    const cfg = config();
    cabin.units.forEach((unit) => { if (cfg.precios[unit.id]) unit.price = Number(cfg.precios[unit.id]); });
    cabin.price = Math.min(...cabin.units.map((unit) => unit.price));
    cabin.amenities = cfg.comodidades.map(comodidad).filter(Boolean).map((item) => [item.icon, item.label]);
    cabin.services = serviciosOfrecidos().map((item) => ({ icon: item.icon, name: item.name, detail: item.detail, price: `${formatCurrency(item.precio)} ${UNIDADES[item.unidad]}` }));
    const photos = listPhotos();
    if (photos.length) cabin.image = photos[0];
  }

  // Precio de la estadía: alojamiento, promociones, servicios y descuento por paquete.
  function quote({ unitPrice, nights, guests, serviceIds = [] }) {
    const cfg = config();
    const alojamiento = unitPrice * nights;
    const descuentos = [];
    if (cfg.promo.activa && cfg.promo.pct > 0) descuentos.push({ label: `${cfg.promo.nombre || "Promoción"} (−${cfg.promo.pct}%)`, monto: Math.round(alojamiento * cfg.promo.pct / 100) });
    if (cfg.noches.activa && cfg.noches.pct > 0 && nights >= cfg.noches.min) descuentos.push({ label: `Estadía de ${cfg.noches.min}+ noches (−${cfg.noches.pct}%)`, monto: Math.round(alojamiento * cfg.noches.pct / 100) });
    const ofrecidos = serviciosOfrecidos();
    const servicios = serviceIds.map((id) => ofrecidos.find((item) => item.id === id)).filter(Boolean).map((item) => ({
      id: item.id, name: item.name, monto: item.precio * (item.unidad === "persona" ? guests : 1),
      detalle: item.unidad === "persona" ? `${formatCurrency(item.precio)} × ${guests} ${guests === 1 ? "persona" : "personas"}` : UNIDADES[item.unidad],
    }));
    const serviciosSubtotal = servicios.reduce((sum, item) => sum + item.monto, 0);
    if (cfg.paquete.activa && cfg.paquete.pct > 0 && servicios.length >= cfg.paquete.min) descuentos.push({ label: `Paquete de ${cfg.paquete.min}+ servicios (−${cfg.paquete.pct}% en servicios)`, monto: Math.round(serviciosSubtotal * cfg.paquete.pct / 100) });
    const totalDescuentos = descuentos.reduce((sum, item) => sum + item.monto, 0);
    return { alojamiento, servicios, serviciosSubtotal, descuentos, totalDescuentos, total: Math.max(0, alojamiento + serviciosSubtotal - totalDescuentos) };
  }

  // Etiquetas de promociones activas para la ficha pública.
  function promoBadges() {
    const cfg = config();
    const badges = [];
    if (cfg.promo.activa && cfg.promo.pct > 0) badges.push(`${cfg.promo.nombre || "Promoción"}: ${cfg.promo.pct}% menos por noche`);
    if (cfg.noches.activa && cfg.noches.pct > 0) badges.push(`${cfg.noches.pct}% menos desde ${cfg.noches.min} noches`);
    if (cfg.paquete.activa && cfg.paquete.pct > 0) badges.push(`${cfg.paquete.pct}% menos en servicios al agregar ${cfg.paquete.min} o más`);
    return badges;
  }

  // ---------- Fotos (en este navegador) ----------
  function listPhotos() {
    try { return JSON.parse(localStorage.getItem(PHOTOS_KEY) || "[]"); } catch { return []; }
  }

  function savePhotos(photos) {
    localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
  }

  // Reduce la imagen a 1200 px como máximo para que quepa en el almacenamiento del navegador.
  function resize(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("El archivo no es una imagen válida."));
        img.onload = () => {
          const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function addPhotos(files) {
    const photos = listPhotos();
    const errors = [];
    for (const file of files) {
      if (photos.length >= MAX_PHOTOS) { errors.push(`Máximo ${MAX_PHOTOS} fotos.`); break; }
      if (!FORMATS.includes(file.type)) { errors.push(`${file.name}: use JPG, PNG o WebP.`); continue; }
      if (file.size > MAX_FILE_MB * 1024 * 1024) { errors.push(`${file.name}: supera ${MAX_FILE_MB} MB.`); continue; }
      try { photos.push(await resize(file)); } catch (error) { errors.push(`${file.name}: ${error.message}`); }
    }
    try {
      savePhotos(photos);
    } catch {
      return { ok: false, errors: ["El navegador no tiene espacio para más fotos. Elimine alguna e intente de nuevo."] };
    }
    return { ok: true, errors };
  }

  function photoAction(kind, index) {
    const photos = listPhotos();
    if (index < 0 || index >= photos.length) return;
    if (kind === "borrar") photos.splice(index, 1);
    if (kind === "principal") photos.unshift(...photos.splice(index, 1));
    if (kind === "izquierda" && index > 0) [photos[index - 1], photos[index]] = [photos[index], photos[index - 1]];
    if (kind === "derecha" && index < photos.length - 1) [photos[index + 1], photos[index]] = [photos[index], photos[index + 1]];
    savePhotos(photos);
  }

  // ---------- Panel del socio ----------
  function renderOwnerListing(cabin) {
    const cfg = config();
    const photos = listPhotos();
    const grupos = [...new Set(COMODIDADES.map((item) => item.grupo))];
    const ofrecidos = new Map(cfg.servicios.map((item) => [item.id, item.precio]));
    return `<h2 class="owner-subtitle" id="mi-alojamiento">Mi alojamiento</h2>
    <form class="listing-form" id="listing-form">
      <section class="form-card"><h2>Precio por noche</h2><p class="page-subtitle">Tarifa de referencia en colones. El huésped la ve al reservar.</p>
        <div class="price-grid">${cabin.units.map((unit) => `<div class="input-stack"><label for="precio-${unit.id}">${escapeHtml(unit.name)}</label><input id="precio-${unit.id}" name="precio-${unit.id}" type="number" min="1000" max="2000000" step="500" value="${Number(cfg.precios[unit.id] || unit.price)}" required></div>`).join("")}</div>
      </section>

      <section class="form-card"><h2>Promociones y descuentos</h2><p class="page-subtitle">Se aplican solos en el resumen de precio del huésped.</p>
        <div class="promo-row"><label class="toggle-row"><input type="checkbox" name="promo-activa" ${cfg.promo.activa ? "checked" : ""}><span>Promoción en la tarifa por noche</span></label>
          <div class="promo-fields"><div class="input-stack"><label for="promo-nombre">Nombre</label><input id="promo-nombre" name="promo-nombre" maxlength="40" value="${escapeHtml(cfg.promo.nombre)}"></div><div class="input-stack"><label for="promo-pct">Descuento %</label><input id="promo-pct" name="promo-pct" type="number" min="0" max="80" value="${cfg.promo.pct}"></div></div></div>
        <div class="promo-row"><label class="toggle-row"><input type="checkbox" name="noches-activa" ${cfg.noches.activa ? "checked" : ""}><span>Descuento por estadía larga</span></label>
          <div class="promo-fields"><div class="input-stack"><label for="noches-min">Desde (noches)</label><input id="noches-min" name="noches-min" type="number" min="2" max="30" value="${cfg.noches.min}"></div><div class="input-stack"><label for="noches-pct">Descuento %</label><input id="noches-pct" name="noches-pct" type="number" min="0" max="80" value="${cfg.noches.pct}"></div></div></div>
        <div class="promo-row"><label class="toggle-row"><input type="checkbox" name="paquete-activa" ${cfg.paquete.activa ? "checked" : ""}><span>Descuento por paquete de servicios</span></label>
          <div class="promo-fields"><div class="input-stack"><label for="paquete-min">Desde (servicios)</label><input id="paquete-min" name="paquete-min" type="number" min="2" max="10" value="${cfg.paquete.min}"></div><div class="input-stack"><label for="paquete-pct">Descuento % en servicios</label><input id="paquete-pct" name="paquete-pct" type="number" min="0" max="80" value="${cfg.paquete.pct}"></div></div></div>
      </section>

      <section class="form-card"><h2>Comodidades</h2><p class="page-subtitle">Marque lo que incluye su alojamiento. Se muestra en "Lo que ofrece".</p>
        ${grupos.map((grupo) => `<h3 class="amenity-group">${grupo}</h3><div class="amenity-grid">${COMODIDADES.filter((item) => item.grupo === grupo).map((item) => `<label class="amenity-option"><input type="checkbox" name="comodidad" value="${item.id}" ${cfg.comodidades.includes(item.id) ? "checked" : ""}>${icon(item.icon)}<span>${item.label}</span></label>`).join("")}</div>`).join("")}
      </section>

      <section class="form-card"><h2>Servicios adicionales</h2><p class="page-subtitle">Elija de la lista los que ofrece y póngales precio. El huésped puede agregarlos a su reserva.</p>
        <div class="service-catalog">${SERVICIOS.map((item) => `<div class="catalog-row"><label class="catalog-check"><input type="checkbox" name="servicio" value="${item.id}" ${ofrecidos.has(item.id) ? "checked" : ""}>${icon(item.icon)}<span><strong>${item.name}</strong><small>${item.detail}</small></span></label>
          <div class="catalog-price"><input aria-label="Precio de ${item.name}" name="precio-servicio-${item.id}" type="number" min="0" max="500000" step="500" value="${Number(ofrecidos.get(item.id) || 0) || ""}" placeholder="₡"><small>${UNIDADES[item.unidad]}</small></div></div>`).join("")}</div>
      </section>
      <div class="listing-save"><button class="primary-button" type="submit">${icon("save")}Guardar mi alojamiento</button><span>Se publica al instante para todos los huéspedes.</span></div>
    </form>

    <section class="form-card photo-card"><h2>Fotos del alojamiento</h2><p class="page-subtitle">JPG, PNG o WebP, hasta ${MAX_FILE_MB} MB cada una y ${MAX_PHOTOS} en total. La primera es la foto principal.</p>
      <label class="secondary-button photo-upload">${icon("add_photo_alternate")}Cargar fotos<input id="photo-input" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden></label>
      ${photos.length ? `<div class="photo-grid">${photos.map((src, index) => `<figure class="photo-item">${index === 0 ? `<span class="photo-main">Principal</span>` : ""}<img src="${src}" alt="Foto ${index + 1} del alojamiento">
        <figcaption>${index > 0 ? `<button type="button" data-foto="principal" data-index="${index}" title="Usar como principal">${icon("star")}</button><button type="button" data-foto="izquierda" data-index="${index}" title="Mover antes">${icon("chevron_left")}</button>` : ""}${index < photos.length - 1 ? `<button type="button" data-foto="derecha" data-index="${index}" title="Mover después">${icon("chevron_right")}</button>` : ""}<button type="button" data-foto="borrar" data-index="${index}" title="Eliminar">${icon("delete")}</button></figcaption></figure>`).join("")}</div>` : `<p class="photo-empty">${icon("photo_library")}Todavía no hay fotos. Se muestran ilustraciones de ejemplo.</p>`}
      <p class="prototype-note">Demostración: las fotos se guardan en el almacenamiento de este navegador. En la plataforma real se guardan en Amazon S3 (RF-AL-03).</p>
    </section>`;
  }

  // Lee el formulario del socio y devuelve la ficha a guardar, o un error.
  function readForm(form, cabin) {
    const values = new FormData(form);
    const num = (name) => Number(values.get(name));
    const precios = {};
    for (const unit of cabin.units) {
      const price = num(`precio-${unit.id}`);
      if (!(price > 0)) return { error: `La tarifa de ${unit.name} debe ser mayor que cero.` };
      precios[unit.id] = Math.round(price);
    }
    const servicios = values.getAll("servicio").map((id) => ({ id, precio: Math.round(num(`precio-servicio-${id}`)) }));
    const sinPrecio = servicios.find((item) => !(item.precio > 0));
    if (sinPrecio) return { error: `Ponga un precio a "${servicio(sinPrecio.id).name}".` };
    const pct = (name) => Math.min(80, Math.max(0, Math.round(num(name) || 0)));
    return {
      data: {
        precios,
        comodidades: values.getAll("comodidad"),
        servicios,
        promo: { activa: values.get("promo-activa") === "on", nombre: String(values.get("promo-nombre") || "Promoción").trim().slice(0, 40), pct: pct("promo-pct") },
        noches: { activa: values.get("noches-activa") === "on", min: Math.max(2, Math.round(num("noches-min") || 3)), pct: pct("noches-pct") },
        paquete: { activa: values.get("paquete-activa") === "on", min: Math.max(2, Math.round(num("paquete-min") || 2)), pct: pct("paquete-pct") },
      },
    };
  }

  return { config, apply, quote, promoBadges, serviciosOfrecidos, listPhotos, addPhotos, photoAction, renderOwnerListing, readForm, UNIDADES };
})();
