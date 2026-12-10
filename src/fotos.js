// Fotos del socio guardadas en el navegador (IndexedDB, que admite muchas más
// fotos que localStorage). Cada galería tiene una clave: "portada" o el id de
// una cabaña. Las fotos se reducen a 1200 px antes de guardarse.
const Fotos = (() => {
  const DB_NAME = "tucabinacr-fotos";
  const STORE = "galerias";
  const LEGACY_KEY = "tucabinacr-fotos";
  const FORMATS = ["image/jpeg", "image/png", "image/webp"];
  const MAX_FILE_MB = 8;
  let cache = {};
  let dbPromise = null;

  function open() {
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => request.result.createObjectStore(STORE);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }
    return dbPromise;
  }

  async function write(key, list) {
    const db = await open();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      if (list.length) tx.objectStore(STORE).put(list, key);
      else tx.objectStore(STORE).delete(key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }

  // Carga todas las galerías en memoria. Pasa las fotos de la versión anterior
  // (localStorage) a la galería de la Cabina Familiar.
  async function load() {
    try {
      const db = await open();
      cache = await new Promise((resolve, reject) => {
        const result = {};
        const tx = db.transaction(STORE, "readonly");
        const cursor = tx.objectStore(STORE).openCursor();
        cursor.onsuccess = () => {
          const item = cursor.result;
          if (!item) return resolve(result);
          result[item.key] = item.value;
          item.continue();
        };
        cursor.onerror = () => reject(cursor.error);
      });
      const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "[]");
      if (legacy.length) {
        cache.familiar = [...(cache.familiar || []), ...legacy];
        await write("familiar", cache.familiar);
        localStorage.removeItem(LEGACY_KEY);
      }
    } catch (error) {
      console.error("No se pudieron leer las fotos:", error);
    }
  }

  function list(key) {
    return cache[key] || [];
  }

  async function set(key, photos) {
    cache[key] = photos;
    await write(key, photos);
  }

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
          resolve(canvas.toDataURL("image/jpeg", 0.8));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Agrega fotos a una galería. "max" limita cuántas puede tener; con max 1 reemplaza.
  async function add(key, files, max) {
    let photos = max === 1 ? [] : [...list(key)];
    const errors = [];
    for (const file of files) {
      if (photos.length >= max) { errors.push(`Máximo ${max} ${max === 1 ? "foto" : "fotos"}.`); break; }
      if (!FORMATS.includes(file.type)) { errors.push(`${file.name}: use JPG, PNG o WebP.`); continue; }
      if (file.size > MAX_FILE_MB * 1024 * 1024) { errors.push(`${file.name}: supera ${MAX_FILE_MB} MB.`); continue; }
      try { photos.push(await resize(file)); } catch (error) { errors.push(`${file.name}: ${error.message}`); }
    }
    try {
      await set(key, photos);
    } catch {
      return { errors: ["El navegador no tiene espacio para más fotos. Elimine alguna e intente de nuevo."] };
    }
    return { errors };
  }

  async function action(key, kind, index) {
    const photos = [...list(key)];
    if (index < 0 || index >= photos.length) return;
    if (kind === "borrar") photos.splice(index, 1);
    if (kind === "principal") photos.unshift(...photos.splice(index, 1));
    if (kind === "izquierda" && index > 0) [photos[index - 1], photos[index]] = [photos[index], photos[index - 1]];
    if (kind === "derecha" && index < photos.length - 1) [photos[index + 1], photos[index]] = [photos[index], photos[index + 1]];
    await set(key, photos);
  }

  async function remove(key) {
    delete cache[key];
    await write(key, []);
  }

  // Foto de perfil: recorte cuadrado de 240 px, liviano para guardarlo en Firebase.
  function avatar(file) {
    if (!file || !/^image\/(jpeg|png|webp)$/.test(file.type)) return Promise.reject(new Error("Use una foto JPG, PNG o WebP."));
    if (file.size > MAX_FILE_MB * 1024 * 1024) return Promise.reject(new Error(`La foto pesa más de ${MAX_FILE_MB} MB.`));
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("El archivo no es una imagen válida.")); };
      img.onload = () => {
        const side = Math.min(img.width, img.height);
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 240;
        canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 240, 240);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = url;
    });
  }

  return { load, list, add, action, remove, avatar, MAX_FILE_MB };
})();
