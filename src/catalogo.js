// Fotos libres de Wikimedia Commons (se citan en la página de inicio).
const FOTOS = {
 "cabana-pasto": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/A_wooden_cabin_sits_peacefully_amidst_tall_grass_and_trees_under_a_bright_blue_sky.jpg/960px-A_wooden_cabin_sits_peacefully_amidst_tall_grass_and_trees_under_a_bright_blue_sky.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:A_wooden_cabin_sits_peacefully_amidst_tall_grass_and_trees_under_a_bright_blue_sky.jpg"
 },
 "pv-playa": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Beach_at_Puerto_Viejo_de_Talamanca.jpg/960px-Beach_at_Puerto_Viejo_de_Talamanca.jpg",
  "autor": "Aude",
  "licencia": "CC BY-SA 4.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Beach_at_Puerto_Viejo_de_Talamanca.jpg"
 },
 "cahuita": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Cahuita_beach_14.jpg/960px-Cahuita_beach_14.jpg",
  "autor": "MongeNajera",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Cahuita_beach_14.jpg"
 },
 "pv-bosque": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Costa_Rica_-_Puerto_Viejo_de_Talamanca_%2853996236712%29.jpg/960px-Costa_Rica_-_Puerto_Viejo_de_Talamanca_%2853996236712%29.jpg",
  "autor": "Jan Helebrant",
  "licencia": "CC0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Costa_Rica_-_Puerto_Viejo_de_Talamanca_(53996236712).jpg"
 },
 "deck": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Cozy_wooden_cabin_in_a_tranquil_setting_with_two_chairs_on_a_wooden_deck_in_a_natural_environment.jpg/960px-Cozy_wooden_cabin_in_a_tranquil_setting_with_two_chairs_on_a_wooden_deck_in_a_natural_environment.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Cozy_wooden_cabin_in_a_tranquil_setting_with_two_chairs_on_a_wooden_deck_in_a_natural_environment.jpg"
 },
 "interior": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Cozy_wooden_cabin_interior.jpg/960px-Cozy_wooden_cabin_interior.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Cozy_wooden_cabin_interior.jpg"
 },
 "cama": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Cozy_wooden_cabin_interior_with_a_bed.jpg/960px-Cozy_wooden_cabin_interior_with_a_bed.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Cozy_wooden_cabin_interior_with_a_bed.jpg"
 },
 "comedor": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Cozy_wooden_cabin_interior_with_dining_area.jpg/960px-Cozy_wooden_cabin_interior_with_dining_area.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Cozy_wooden_cabin_interior_with_dining_area.jpg"
 },
 "cocina": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Cozy_wooden_cabin_interior_with_kitchen.jpg/960px-Cozy_wooden_cabin_interior_with_kitchen.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Cozy_wooden_cabin_interior_with_kitchen.jpg"
 },
 "sala": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Cozy_wooden_cabin_interior_with_seating_area_and_bedroom_space.jpg/960px-Cozy_wooden_cabin_interior_with_seating_area_and_bedroom_space.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Cozy_wooden_cabin_interior_with_seating_area_and_bedroom_space.jpg"
 },
 "rustico": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Rustic_wood_cabin_interior_with_dining_table_kitchenette_and_bedroom_area.jpg/960px-Rustic_wood_cabin_interior_with_dining_table_kitchenette_and_bedroom_area.jpg",
  "autor": "Shixart1985",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Rustic_wood_cabin_interior_with_dining_table_kitchenette_and_bedroom_area.jpg"
 },
 "st-pesca": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Fishermen_at_Sunset%2C_Playa_Santa_Teresa%2C_Costa_Rica.jpg/960px-Fishermen_at_Sunset%2C_Playa_Santa_Teresa%2C_Costa_Rica.jpg",
  "autor": "Christopher Crouzet",
  "licencia": "CC BY-SA 4.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Fishermen_at_Sunset,_Playa_Santa_Teresa,_Costa_Rica.jpg"
 },
 "st-playa": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Playa_Santa_Teresa_-_panoramio.jpg/960px-Playa_Santa_Teresa_-_panoramio.jpg",
  "autor": "Vixitaly",
  "licencia": "CC BY 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Playa_Santa_Teresa_-_panoramio.jpg"
 },
 "st-mar": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Infinity_View_Playa_Santa_Teresa_-_panoramio.jpg/960px-Infinity_View_Playa_Santa_Teresa_-_panoramio.jpg",
  "autor": "Vixitaly",
  "licencia": "CC BY 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Infinity_View_Playa_Santa_Teresa_-_panoramio.jpg"
 },
 "hermosa": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Hermosa_Beach_Guanacaste.JPG/960px-Hermosa_Beach_Guanacaste.JPG",
  "autor": "Chepetoño",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Hermosa_Beach_Guanacaste.JPG"
 },
 "hermosa-atardecer": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Playa_Hermosa_Guanacaste_Sunset.jpg/960px-Playa_Hermosa_Guanacaste_Sunset.jpg",
  "autor": "Guacamolio",
  "licencia": "CC BY-SA 4.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Playa_Hermosa_Guanacaste_Sunset.jpg"
 },
 "nosara": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Nosara.jpg/960px-Nosara.jpg",
  "autor": "Haakon S. Krohn",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Nosara.jpg"
 },
 "montana": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Mountain-cabin-tarrazu-mountains-near-quepos-port-manuel-antonio-national-park-costa-rica.JPG/960px-Mountain-cabin-tarrazu-mountains-near-quepos-port-manuel-antonio-national-park-costa-rica.JPG",
  "autor": "Tarrazu",
  "licencia": "CC0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Mountain-cabin-tarrazu-mountains-near-quepos-port-manuel-antonio-national-park-costa-rica.JPG"
 },
 "dota-1": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/San_Gerardo_de_Dota_1.jpg/960px-San_Gerardo_de_Dota_1.jpg",
  "autor": "MongeNajera",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:San_Gerardo_de_Dota_1.jpg"
 },
 "dota-3": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/San_Gerardo_de_Dota_3.jpg/960px-San_Gerardo_de_Dota_3.jpg",
  "autor": "MongeNajera",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:San_Gerardo_de_Dota_3.jpg"
 },
 "dota-5": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/San_Gerardo_de_Dota_5.jpg/960px-San_Gerardo_de_Dota_5.jpg",
  "autor": "MongeNajera",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:San_Gerardo_de_Dota_5.jpg"
 }
};

// Alojamientos de muestra. Se inspiran en cabañas típicas de cada zona, pero
// los nombres, precios y datos son ficticios. Comodidades y servicios usan las
// listas cerradas de Alojamiento (ALO-06).
const ALOJAMIENTOS_DEMO = [
  {
    id: "tierra-brumas",
    name: "Cabañas Tierra de Brumas",
    location: "Rivas, Pérez Zeledón",
    province: "San José",
    zone: "Pérez Zeledón",
    coordinates: [9.4166, -83.6417],
    distance: "12 km de San Isidro de El General",
    portada: "montana",
    description: "Cabañas de madera entre cafetales y potreros, con clima fresco todo el año y vista al valle de El General. A 20 minutos de la entrada al Chirripó y cerca de pozas de río para bañarse. Los últimos 2 km son de lastre: en época lluviosa se recomienda carro 4x4.",
    checkIn: "2:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "Cambios de fecha sin costo con 5 días de anticipación. El adelanto se coordina directamente con el socio.",
    unidades: [
      { id: "buenavista", name: "Cabaña Río Buena Vista", guests: 4, bedrooms: 2, beds: "1 cama matrimonial y 2 individuales", price: 38000, fotos: ["cabana-pasto", "interior", "cocina", "cama"], description: "Cabaña familiar con cocina completa, corredor con hamacas y fogata junto al río.", comodidades: ["wifi", "ducha", "ropa", "cocina", "parqueo", "mascotas", "fogata", "hamacas", "vista"] },
      { id: "mirador", name: "Cabaña Mirador del Valle", guests: 2, bedrooms: 1, beds: "1 cama queen", price: 32000, fotos: ["deck", "sala", "comedor"], description: "Para dos, con terraza de madera y la mejor vista al valle al amanecer.", comodidades: ["wifi", "ducha", "ropa", "cocina", "parqueo", "terraza", "parrilla", "vista"] },
    ],
    oferta: {
      servicios: [{ id: "desayuno", precio: 4000 }, { id: "sendero", precio: 6000 }, { id: "cabalgata", precio: 15000 }, { id: "transporte", precio: 10000 }],
      noches: { activa: true, min: 3, pct: 10 },
    },
  },
  {
    id: "musgo-neblina",
    name: "Cabañas Musgo y Neblina",
    location: "San Gerardo de Dota",
    province: "San José",
    zone: "Cerro de la Muerte",
    coordinates: [9.5496, -83.8061],
    distance: "8 km de la Interamericana Sur",
    portada: "dota-1",
    description: "En el valle del río Savegre, a más de 2 000 metros de altura. Las noches bajan a 8 °C, así que cada cabaña tiene estufa de leña y cobijas extra. Por las mañanas se ven quetzales en los aguacatillos del jardín.",
    checkIn: "3:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "El camino de bajada es empinado: se recomienda carro alto. Cambios de fecha con 7 días de anticipación.",
    unidades: [
      { id: "quetzal", name: "Cabaña Quetzal", guests: 2, bedrooms: 1, beds: "1 cama king", price: 55000, fotos: ["deck", "dota-3", "cama", "interior"], description: "Cabaña para dos con estufa de leña, terraza al bosque nuboso y desayuno con vista al río.", comodidades: ["wifi", "ducha", "ropa", "fogata", "terraza", "vista", "parqueo", "botiquin", "extintor"] },
      { id: "savegre", name: "Cabaña Savegre", guests: 5, bedrooms: 2, beds: "1 cama matrimonial y 3 individuales", price: 72000, fotos: ["rustico", "dota-5", "comedor", "cocina"], description: "Amplia, con cocina equipada y sala frente a la estufa. Ideal para familias y grupos de observadores de aves.", comodidades: ["wifi", "ducha", "ropa", "cocina", "fogata", "vista", "parqueo", "cuna", "botiquin", "extintor"] },
    ],
    oferta: {
      servicios: [{ id: "desayuno", precio: 5000 }, { id: "aves", precio: 18000 }, { id: "lena", precio: 5000 }, { id: "cena", precio: 25000 }],
      promo: { activa: true, nombre: "Temporada de quetzales", pct: 10 },
      paquete: { activa: true, min: 2, pct: 10 },
    },
  },
  {
    id: "brisa-caribena",
    name: "Casitas Brisa Caribeña",
    location: "Cahuita, Talamanca",
    province: "Limón",
    zone: "Caribe Sur",
    coordinates: [9.7369, -82.8436],
    distance: "300 m de Playa Negra",
    portada: "pv-playa",
    description: "Casitas de colores entre almendros y palmeras, a pocos pasos de Playa Negra y a 10 minutos en bici del Parque Nacional Cahuita. Rice and beans los domingos, hamacas en cada corredor y ritmo caribeño sin prisa.",
    checkIn: "2:00 p. m.",
    checkOut: "10:00 a. m.",
    policy: "Cambios de fecha según disponibilidad. El adelanto se coordina por WhatsApp con el socio.",
    unidades: [
      { id: "palmera", name: "Casita Palmera", guests: 2, bedrooms: 1, beds: "1 cama queen con mosquitero", price: 34000, fotos: ["cahuita", "cama", "interior"], description: "Casita para dos con corredor, hamaca y ducha de agua caliente.", comodidades: ["wifi", "ducha", "ropa", "ventilador", "hamacas", "terraza", "parqueo"] },
      { id: "familiar-caribe", name: "Casita Familiar", guests: 5, bedrooms: 2, beds: "1 cama matrimonial y 1 camarote doble", price: 52000, fotos: ["pv-bosque", "sala", "cocina", "comedor"], description: "Dos dormitorios, cocina completa y jardín para que los niños jueguen. Acepta mascotas.", comodidades: ["wifi", "ducha", "ropa", "ventilador", "cocina", "mascotas", "hamacas", "parrilla", "parqueo"] },
    ],
    oferta: {
      servicios: [{ id: "desayuno", precio: 4500 }, { id: "snorkel", precio: 20000 }, { id: "bicicletas", precio: 4000 }, { id: "transporte", precio: 15000 }],
      noches: { activa: true, min: 4, pct: 12 },
    },
  },
  {
    id: "marea-alta",
    name: "Bungalows Marea Alta",
    location: "Santa Teresa, Cóbano",
    province: "Puntarenas",
    zone: "Santa Teresa",
    coordinates: [9.6464, -85.1683],
    distance: "150 m de la playa",
    portada: "st-pesca",
    description: "Bungalows con techo de palma a una cuadra de la playa, con olas para surfear todo el año y los mejores atardeceres de la península de Nicoya. La cascada de Montezuma queda a 30 minutos.",
    checkIn: "3:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "Mínimo 2 noches en temporada alta. Cambios de fecha con 7 días de anticipación.",
    unidades: [
      { id: "ola", name: "Bungalow Ola", guests: 2, bedrooms: 1, beds: "1 cama king", price: 48000, fotos: ["st-playa", "cama", "interior"], description: "Bungalow para dos con aire acondicionado y terraza a la sombra de los almendros.", comodidades: ["wifi", "aire", "ducha", "ropa", "terraza", "piscina", "parqueo"] },
      { id: "atardecer", name: "Bungalow Atardecer", guests: 4, bedrooms: 2, beds: "1 cama king y 2 individuales", price: 68000, fotos: ["st-mar", "sala", "comedor", "cocina"], description: "Dos dormitorios, cocina equipada y vista al mar desde la terraza. Tiene cargador para carro eléctrico.", comodidades: ["wifi", "aire", "ducha", "ropa", "cocina", "terraza", "piscina", "parqueo", "cargador"] },
    ],
    oferta: {
      servicios: [{ id: "surf", precio: 25000 }, { id: "desayuno", precio: 5500 }, { id: "bicicletas", precio: 5000 }, { id: "limpieza", precio: 8000 }],
      promo: { activa: true, nombre: "Temporada verde", pct: 15 },
    },
  },
  {
    id: "atardecer-pelicano",
    name: "Cabinas Atardecer Pelícano",
    location: "Playa Hermosa, Carrillo",
    province: "Guanacaste",
    zone: "Playa Hermosa",
    coordinates: [10.5752, -85.6770],
    distance: "200 m de la playa · 25 min del aeropuerto de Liberia",
    portada: "hermosa-atardecer",
    description: "Cabinas familiares en una bahía tranquila de agua tibia, ideal para niños. Piscina, parrilla para asados y atardeceres frente al Pacífico. Supermercado y restaurantes a cinco minutos caminando.",
    checkIn: "2:00 p. m.",
    checkOut: "11:00 a. m.",
    policy: "Cambios de fecha sin costo con 10 días de anticipación. El adelanto se coordina con el socio.",
    unidades: [
      { id: "coral", name: "Cabina Coral", guests: 3, bedrooms: 1, beds: "1 cama queen y 1 sofá cama", price: 42000, fotos: ["hermosa", "cama", "interior"], description: "Cabina con aire acondicionado, cocineta y corredor frente a la piscina.", comodidades: ["wifi", "aire", "ducha", "ropa", "piscina", "parrilla", "parqueo", "tv"] },
      { id: "familiar-guanacaste", name: "Cabina Familiar", guests: 6, bedrooms: 2, beds: "2 camas matrimoniales y 1 camarote", price: 65000, fotos: ["nosara", "rustico", "cocina", "comedor"], description: "Para familias grandes: dos dormitorios, cocina completa, cuna disponible y lavadora.", comodidades: ["wifi", "aire", "ducha", "ropa", "cocina", "lavadora", "cuna", "piscina", "parrilla", "parqueo", "mascotas"] },
    ],
    oferta: {
      servicios: [{ id: "snorkel", precio: 18000 }, { id: "desayuno", precio: 4500 }, { id: "transporte", precio: 25000 }, { id: "salida", precio: 10000 }],
      noches: { activa: true, min: 5, pct: 15 },
      paquete: { activa: true, min: 2, pct: 10 },
    },
  },
];

// Fotos de muestra para Cabinas El Roble mientras el socio no cargue las suyas.
const FOTOS_ROBLE = { portada: "cabana-pasto", familiar: ["cabana-pasto", "cocina", "cama", "comedor"], pareja: ["deck", "sala", "interior"], otra: ["interior", "cama"] };

function fotoUrl(key) { return FOTOS[key]?.url || "src/images/cabin-forest.svg"; }
