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

Object.assign(FOTOS, {
 "monteverde": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Monteverde_Cloud_Forest_01.jpg/960px-Monteverde_Cloud_Forest_01.jpg",
  "autor": "Cephas",
  "licencia": "CC BY-SA 4.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Monteverde_Cloud_Forest_01.jpg"
 },
 "tortuguero": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/A_Tortuguero_canal_-_Flickr_-_S._Rae.jpg/960px-A_Tortuguero_canal_-_Flickr_-_S._Rae.jpg",
  "autor": "S. Rae from Scotland, UK",
  "licencia": "CC BY 2.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:A_Tortuguero_canal_-_Flickr_-_S._Rae.jpg"
 },
 "uvita": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Near_Uvita_Beach%2C_Costa_Rica_-_panoramio.jpg/960px-Near_Uvita_Beach%2C_Costa_Rica_-_panoramio.jpg",
  "autor": "belemita (Panoramio)",
  "licencia": "CC BY 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Near_Uvita_Beach,_Costa_Rica_-_panoramio.jpg"
 },
 "dominical": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Atardecer_En_Dominical_%28147159179%29.jpeg/960px-Atardecer_En_Dominical_%28147159179%29.jpeg",
  "autor": "Esteban Saborío H",
  "licencia": "CC BY 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Atardecer_En_Dominical_(147159179).jpeg"
 },
 "tamarindo": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Costa_Rica_Langosta_Beach_near_Tamarindo_0208.jpg/960px-Costa_Rica_Langosta_Beach_near_Tamarindo_0208.jpg",
  "autor": "ImagePerson",
  "licencia": "CC0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Costa_Rica_Langosta_Beach_near_Tamarindo_0208.jpg"
 },
 "manuel-antonio": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Manuel_Antonio_Beach.jpg/960px-Manuel_Antonio_Beach.jpg",
  "autor": "Keagiles",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Manuel_Antonio_Beach.jpg"
 },
 "arenal-lago": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Lac_Arenal_Costa_Rica_025.JPG/960px-Lac_Arenal_Costa_Rica_025.JPG",
  "autor": "Grez",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Lac_Arenal_Costa_Rica_025.JPG"
 },
 "turrialba": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Turrialba_Volcano%2C_Costa_Rica.JPG/960px-Turrialba_Volcano%2C_Costa_Rica.JPG",
  "autor": "Luis Manuel Madrigal Mena",
  "licencia": "CC BY 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Turrialba_Volcano,_Costa_Rica.JPG"
 },
 "rio-celeste": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Rio_celeste_2.JPG/960px-Rio_celeste_2.JPG",
  "autor": "Cephas",
  "licencia": "CC BY-SA 4.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Rio_celeste_2.JPG"
 },
 "sarapiqui": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Rio_Sarapiqui.jpg/960px-Rio_Sarapiqui.jpg",
  "autor": "Felineora",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:Rio_Sarapiqui.jpg"
 },
 "orosi": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/DirkvdM_orosi_red_grass.jpg/960px-DirkvdM_orosi_red_grass.jpg",
  "autor": "DirkvdM",
  "licencia": "CC BY-SA 3.0",
  "pagina": "https://commons.wikimedia.org/wiki/File:DirkvdM_orosi_red_grass.jpg"
 }
});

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

// Más alojamientos de muestra para poblar la demostración (datos ficticios).
// u(): cabaña con id, nombre, huéspedes, dormitorios, camas, precio, fotos, descripción y comodidades.
function u(id, name, guests, bedrooms, beds, price, fotos, description, comodidades) {
  return { id, name, guests, bedrooms, beds, price, fotos, description, comodidades };
}
const BASE = ["wifi", "ducha", "ropa", "parqueo"];

ALOJAMIENTOS_DEMO.push(
  {
    id: "sendero-nuboso", name: "Cabañas Sendero Nuboso", location: "Santa Elena, Monteverde", province: "Puntarenas", zone: "Monteverde",
    coordinates: [10.3127, -84.8255], distance: "2 km del centro de Santa Elena", portada: "monteverde",
    description: "Cabañas entre el bosque nuboso, con colibríes en el jardín y caminatas nocturnas a pocos minutos. Clima fresco y neblina por las tardes.",
    checkIn: "2:00 p. m.", checkOut: "11:00 a. m.", policy: "Cambios de fecha con 5 días de anticipación.",
    unidades: [
      u("colibri", "Cabaña Colibrí", 2, 1, "1 cama queen", 46000, ["monteverde", "cama", "interior"], "Para dos, con ventanal al bosque y calentador.", [...BASE, "terraza", "vista"]),
      u("roble-nuboso", "Cabaña Familiar Nubes", 5, 2, "1 cama matrimonial y 3 individuales", 64000, ["deck", "sala", "cocina"], "Dos dormitorios, cocina y sala con vista al bosque.", [...BASE, "cocina", "vista", "cuna"]),
    ],
    oferta: { servicios: [{ id: "sendero", precio: 12000 }, { id: "aves", precio: 15000 }, { id: "desayuno", precio: 5000 }], noches: { activa: true, min: 3, pct: 10 } },
  },
  {
    id: "canal-verde", name: "Cabinas Canal Verde", location: "Tortuguero, Pococí", province: "Limón", zone: "Tortuguero",
    coordinates: [10.5426, -83.5036], distance: "Acceso en lancha desde La Pavona", portada: "tortuguero",
    description: "Cabinas sobre pilotes frente al canal, con monos aulladores al amanecer. Entre julio y octubre se puede ver el desove de tortugas con guía autorizado.",
    checkIn: "12:00 m. d.", checkOut: "10:00 a. m.", policy: "El horario de la lancha se coordina con el socio al confirmar.",
    unidades: [
      u("tortuga", "Cabina Tortuga Verde", 3, 1, "1 cama matrimonial y 1 individual", 36000, ["tortuguero", "cama", "interior"], "Con corredor al canal y mosquiteros.", ["wifi", "ducha", "ropa", "ventilador", "hamacas"]),
      u("manati", "Cabina Manatí", 4, 2, "2 camas matrimoniales", 44000, ["pv-bosque", "sala", "comedor"], "Dos dormitorios y terraza con hamacas sobre el canal.", ["wifi", "ducha", "ropa", "ventilador", "hamacas", "terraza"]),
    ],
    oferta: { servicios: [{ id: "transporte", precio: 18000 }, { id: "sendero", precio: 10000 }, { id: "desayuno", precio: 4500 }], paquete: { activa: true, min: 2, pct: 10 } },
  },
  {
    id: "brisa-uvita", name: "Casitas Brisa de Uvita", location: "Uvita, Osa", province: "Puntarenas", zone: "Uvita",
    coordinates: [9.1625, -83.7372], distance: "1 km del Parque Nacional Marino Ballena", portada: "uvita",
    description: "Casitas en la loma con vista al mar y a la Cola de Ballena. De julio a octubre y de diciembre a abril pasan las ballenas jorobadas.",
    checkIn: "3:00 p. m.", checkOut: "11:00 a. m.", policy: "Camino de lastre de 1 km: carro alto recomendado.",
    unidades: [
      u("jorobada", "Casita Jorobada", 2, 1, "1 cama king", 52000, ["uvita", "cama", "interior"], "Para dos, con terraza y vista al mar.", [...BASE, "aire", "terraza", "piscina"]),
      u("delfin", "Casita Delfín", 4, 2, "1 cama queen y 2 individuales", 70000, ["deck", "sala", "cocina"], "Cocina completa y piscina compartida.", [...BASE, "aire", "cocina", "piscina", "cargador"]),
    ],
    oferta: { servicios: [{ id: "snorkel", precio: 30000 }, { id: "desayuno", precio: 5500 }, { id: "limpieza", precio: 8000 }], promo: { activa: true, nombre: "Temporada de ballenas", pct: 10 } },
  },
  {
    id: "ola-larga", name: "Cabinas Ola Larga", location: "Dominical, Osa", province: "Puntarenas", zone: "Dominical",
    coordinates: [9.2515, -83.8617], distance: "100 m de la playa", portada: "dominical",
    description: "Cabinas sencillas para surfistas, a una cuadra de las olas de Dominical. Sodas, escuela de surf y atardeceres a pie.",
    checkIn: "2:00 p. m.", checkOut: "10:00 a. m.", policy: "Mínimo 2 noches los fines de semana.",
    unidades: [
      u("tabla", "Cabina Tabla", 2, 1, "1 cama matrimonial", 28000, ["dominical", "cama"], "Cabina sencilla con ventilador y patio para lavar la tabla.", ["wifi", "ducha", "ventilador", "parqueo", "hamacas"]),
      u("tubo", "Cabina Tubo", 4, 1, "2 camarotes dobles", 38000, ["interior", "comedor"], "Para grupos de amigos, con cocineta.", ["wifi", "ducha", "ventilador", "cocina", "parqueo"]),
    ],
    oferta: { servicios: [{ id: "surf", precio: 22000 }, { id: "bicicletas", precio: 4000 }], noches: { activa: true, min: 4, pct: 15 } },
  },
  {
    id: "sol-tamarindo", name: "Cabinas Sol de Langosta", location: "Playa Langosta, Tamarindo", province: "Guanacaste", zone: "Tamarindo",
    coordinates: [10.2830, -85.8370], distance: "5 min caminando a Playa Langosta", portada: "tamarindo",
    description: "Cabinas con piscina a cinco minutos de la playa y diez del centro de Tamarindo. Atardeceres, surf para principiantes y vida nocturna cerca.",
    checkIn: "3:00 p. m.", checkOut: "11:00 a. m.", policy: "Cambios de fecha con 10 días de anticipación.",
    unidades: [
      u("langosta", "Cabina Langosta", 2, 1, "1 cama king", 58000, ["tamarindo", "cama", "interior"], "Con aire acondicionado y terraza a la piscina.", [...BASE, "aire", "piscina", "tv"]),
      u("estero", "Cabina Estero", 5, 2, "1 cama king y 3 individuales", 82000, ["hermosa", "sala", "cocina"], "Familiar, con cocina y lavadora.", [...BASE, "aire", "piscina", "cocina", "lavadora", "cargador"]),
    ],
    oferta: { servicios: [{ id: "surf", precio: 28000 }, { id: "transporte", precio: 30000 }, { id: "salida", precio: 12000 }], paquete: { activa: true, min: 2, pct: 10 } },
  },
  {
    id: "guiones-verde", name: "Bungalows Guiones Verde", location: "Playa Guiones, Nosara", province: "Guanacaste", zone: "Nosara",
    coordinates: [9.9400, -85.6640], distance: "300 m de Playa Guiones", portada: "nosara",
    description: "Bungalows entre árboles de guanacaste, cerca de una de las playas de surf más constantes del país. Yoga, cafés y senderos para caminar.",
    checkIn: "3:00 p. m.", checkOut: "11:00 a. m.", policy: "Mínimo 3 noches en temporada alta.",
    unidades: [
      u("guion", "Bungalow Guion", 2, 1, "1 cama queen", 62000, ["nosara", "cama", "interior"], "Con ducha al aire libre y terraza.", [...BASE, "aire", "terraza", "trabajo"]),
      u("pelada", "Bungalow Pelada", 4, 2, "2 camas queen", 85000, ["deck", "sala", "cocina"], "Dos dormitorios y piscina privada pequeña.", [...BASE, "aire", "cocina", "piscina", "trabajo"]),
    ],
    oferta: { servicios: [{ id: "surf", precio: 30000 }, { id: "bicicletas", precio: 6000 }, { id: "desayuno", precio: 6000 }], promo: { activa: true, nombre: "Temporada verde", pct: 12 } },
  },
  {
    id: "mono-titi", name: "Cabinas Mono Tití", location: "Manuel Antonio, Quepos", province: "Puntarenas", zone: "Manuel Antonio",
    coordinates: [9.3920, -84.1440], distance: "1,5 km del Parque Nacional Manuel Antonio", portada: "manuel-antonio",
    description: "Cabinas en la montaña con monos tití y perezosos en los árboles. Bus a la playa cada 30 minutos y vista al Pacífico desde la piscina.",
    checkIn: "2:00 p. m.", checkOut: "11:00 a. m.", policy: "El parque nacional cierra los martes: planifique su visita.",
    unidades: [
      u("perezoso", "Cabina Perezoso", 2, 1, "1 cama king", 54000, ["manuel-antonio", "cama", "interior"], "Con balcón a la selva y aire acondicionado.", [...BASE, "aire", "terraza", "piscina"]),
      u("tucan", "Cabina Tucán", 4, 2, "1 cama king y 2 individuales", 76000, ["deck", "comedor", "cocina"], "Familiar, con cocina y vista al mar.", [...BASE, "aire", "cocina", "piscina", "cuna"]),
    ],
    oferta: { servicios: [{ id: "sendero", precio: 20000 }, { id: "transporte", precio: 15000 }, { id: "desayuno", precio: 5500 }], noches: { activa: true, min: 3, pct: 10 } },
  },
  {
    id: "vista-lago", name: "Cabañas Vista al Lago", location: "Nuevo Arenal, Tilarán", province: "Guanacaste", zone: "Lago Arenal",
    coordinates: [10.5340, -84.8930], distance: "3 km de Nuevo Arenal", portada: "arenal-lago",
    description: "Cabañas de madera en la ladera del lago Arenal, con viento fresco, kitesurf en la temporada de vientos y panaderías alemanas en el pueblo.",
    checkIn: "2:00 p. m.", checkOut: "11:00 a. m.", policy: "Cambios de fecha con 5 días de anticipación.",
    unidades: [
      u("viento", "Cabaña Viento", 2, 1, "1 cama queen", 40000, ["arenal-lago", "cama", "interior"], "Para dos, con chimenea y vista al lago.", [...BASE, "fogata", "vista", "terraza"]),
      u("lago", "Cabaña del Lago", 6, 3, "2 camas matrimoniales y 2 individuales", 78000, ["cabana-pasto", "rustico", "cocina"], "Tres dormitorios, cocina y muelle compartido.", [...BASE, "cocina", "vista", "parrilla", "mascotas"]),
    ],
    oferta: { servicios: [{ id: "cabalgata", precio: 20000 }, { id: "bicicletas", precio: 5000 }, { id: "lena", precio: 4000 }], paquete: { activa: true, min: 2, pct: 10 } },
  },
  {
    id: "volcan-turrialba", name: "Cabañas Cumbre Turrialba", location: "Santa Cruz de Turrialba", province: "Cartago", zone: "Turrialba",
    coordinates: [9.9580, -83.7290], distance: "20 km del centro de Turrialba", portada: "turrialba",
    description: "Cabañas en una finca lechera a los pies del volcán Turrialba. Queso Turrialba recién hecho, frío de montaña y rafting en el río Pacuare a una hora.",
    checkIn: "2:00 p. m.", checkOut: "11:00 a. m.", policy: "El acceso al volcán depende de la actividad volcánica.",
    unidades: [
      u("ordeno", "Cabaña El Ordeño", 3, 1, "1 cama matrimonial y 1 individual", 35000, ["turrialba", "cama", "interior"], "Con estufa de leña y desayuno de finca.", [...BASE, "fogata", "vista", "mascotas"]),
      u("pacuare", "Cabaña Pacuare", 6, 2, "2 camas matrimoniales y 2 individuales", 58000, ["cabana-pasto", "sala", "cocina"], "Familiar, con cocina y fogata exterior.", [...BASE, "cocina", "fogata", "vista", "parrilla"]),
    ],
    oferta: { servicios: [{ id: "desayuno", precio: 4000 }, { id: "cabalgata", precio: 15000 }, { id: "lena", precio: 4000 }], noches: { activa: true, min: 3, pct: 10 } },
  },
  {
    id: "tenorio-celeste", name: "Cabinas Tenorio Celeste", location: "Bijagua, Upala", province: "Alajuela", zone: "Río Celeste",
    coordinates: [10.7322, -85.0536], distance: "8 km del Parque Nacional Volcán Tenorio", portada: "rio-celeste",
    description: "Cabinas campesinas cerca del río Celeste y su catarata turquesa. Ranas, tapires en la noche y caminatas por senderos de lodo: traiga botas.",
    checkIn: "2:00 p. m.", checkOut: "11:00 a. m.", policy: "La disponibilidad se confirma al responder su solicitud.",
    unidades: [
      u("celeste", "Cabina Celeste", 3, 1, "1 cama matrimonial y 1 individual", 30000, ["rio-celeste", "cama", "interior"], "Sencilla y acogedora, con terraza al bosque.", [...BASE, "terraza", "vista"]),
      u("tapir", "Cabina Tapir", 5, 2, "1 cama matrimonial y 3 individuales", 45000, ["deck", "comedor", "cocina"], "Dos dormitorios y cocina de leña.", [...BASE, "cocina", "fogata", "mascotas"]),
    ],
    oferta: { servicios: [{ id: "sendero", precio: 8000 }, { id: "desayuno", precio: 3500 }, { id: "transporte", precio: 10000 }] },
  },
  {
    id: "selva-sarapiqui", name: "Cabañas Selva Sarapiquí", location: "La Virgen, Sarapiquí", province: "Heredia", zone: "Sarapiquí",
    coordinates: [10.3870, -84.1220], distance: "200 m del río Sarapiquí", portada: "sarapiqui",
    description: "Cabañas a orillas del río Sarapiquí, con rafting, puentes colgantes y tours de chocolate cerca. Ideal para familias que buscan aventura.",
    checkIn: "2:00 p. m.", checkOut: "11:00 a. m.", policy: "Los tours de rafting dependen del nivel del río.",
    unidades: [
      u("rapido", "Cabaña Rápido", 4, 2, "2 camas matrimoniales", 42000, ["sarapiqui", "sala", "interior"], "Con terraza al río y hamacas.", [...BASE, "ventilador", "hamacas", "terraza"]),
      u("rana", "Cabaña Rana Roja", 2, 1, "1 cama queen", 32000, ["pv-bosque", "cama"], "Para dos, rodeada de jardín y ranas de colores.", [...BASE, "ventilador", "terraza"]),
    ],
    oferta: { servicios: [{ id: "sendero", precio: 15000 }, { id: "desayuno", precio: 4500 }, { id: "transporte", precio: 20000 }], paquete: { activa: true, min: 2, pct: 15 } },
  },
  {
    id: "valle-orosi", name: "Cabañas Valle de Orosi", location: "Orosi, Paraíso", province: "Cartago", zone: "Orosi",
    coordinates: [9.7960, -83.8530], distance: "1 km de las aguas termales de Orosi", portada: "orosi",
    description: "Cabañas entre cafetales en el valle de Orosi, cerca de la iglesia colonial, las aguas termales y el mirador de Ujarrás.",
    checkIn: "2:00 p. m.", checkOut: "11:00 a. m.", policy: "Cambios de fecha con 3 días de anticipación.",
    unidades: [
      u("cafetal", "Cabaña Cafetal", 2, 1, "1 cama queen", 34000, ["orosi", "cama", "interior"], "Con terraza frente al cafetal y café de la finca.", [...BASE, "terraza", "vista", "jacuzzi"]),
      u("ujarras", "Cabaña Ujarrás", 5, 2, "1 cama matrimonial y 3 individuales", 52000, ["cabana-pasto", "comedor", "cocina"], "Familiar, con cocina y parrilla.", [...BASE, "cocina", "parrilla", "vista", "mascotas"]),
    ],
    oferta: { servicios: [{ id: "termales", precio: 8000 }, { id: "desayuno", precio: 4000 }, { id: "bicicletas", precio: 5000 }], promo: { activa: true, nombre: "Escapada de fin de semana", pct: 8 } },
  },
);

// Anfitriones ficticios de los alojamientos de muestra: nombre, año desde el que reciben huéspedes, idiomas y presentación.
const ANFITRIONES = {
  "tierra-brumas": ["Marielos", 2016, ["Español"], "Crecí entre cafetales en Rivas. Le recomiendo madrugar para ver el Chirripó despejado."],
  "musgo-neblina": ["Óscar", 2009, ["Español", "Inglés"], "Guía de aves desde joven. Si viene en marzo, le muestro dónde anidan los quetzales."],
  "brisa-caribena": ["Yolanda", 2012, ["Español", "Inglés"], "Cahuiteña de cuna. Los domingos hay rice and beans para los huéspedes."],
  "marea-alta": ["Diego", 2018, ["Español", "Inglés", "Francés"], "Surfista e instructor. Le digo a qué hora entra la marea buena."],
  "atardecer-pelicano": ["Ana Lucía", 2014, ["Español", "Inglés"], "Mamá de tres: sé lo que necesita una familia en la playa."],
  "sendero-nuboso": ["Rodolfo", 2011, ["Español", "Inglés"], "Biólogo y vecino de Santa Elena desde siempre."],
  "canal-verde": ["Shirley", 2013, ["Español", "Inglés"], "Mi familia trabaja en el canal desde hace tres generaciones."],
  "brisa-uvita": ["Pablo", 2017, ["Español", "Inglés"], "Capitán de lancha en temporada de ballenas."],
  "ola-larga": ["Kevin", 2019, ["Español", "Inglés"], "Le guardo la tabla y le presto el parafina."],
  "sol-tamarindo": ["Gabriela", 2015, ["Español", "Inglés", "Portugués"], "Me encanta recomendar sodas para comer bien y barato."],
  "guiones-verde": ["Laura", 2020, ["Español", "Inglés", "Alemán"], "Instructora de yoga. Clases al amanecer en el rancho."],
  "mono-titi": ["Esteban", 2010, ["Español", "Inglés"], "Guía naturalista certificado del parque."],
  "vista-lago": ["Hans y Rocío", 2008, ["Español", "Alemán", "Inglés"], "Llegamos por el viento y nos quedamos por la gente."],
  "volcan-turrialba": ["Don Gerardo", 2006, ["Español"], "Lechero de toda la vida. El queso del desayuno es de la finca."],
  "tenorio-celeste": ["Doña Flor", 2012, ["Español"], "Cocino en fogón de leña y conozco cada sendero del río."],
  "selva-sarapiqui": ["Melvin", 2016, ["Español", "Inglés"], "Guía de rafting por 15 años en el Sarapiquí."],
  "valle-orosi": ["Carmen", 2014, ["Español", "Inglés"], "Productora de café. Le invito a la tostada de los sábados."],
};
ALOJAMIENTOS_DEMO.forEach((def) => {
  const [nombre, desde, idiomas, bio] = ANFITRIONES[def.id] || [];
  if (nombre) def.anfitrion = { nombre, desde, idiomas, bio };
});
