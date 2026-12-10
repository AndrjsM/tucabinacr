// Datos compartidos de la demostración: solicitudes y ajustes del socio.
// Con Firebase configurado, todos los dispositivos ven lo mismo en vivo.
// Sin Firebase, se usa localStorage y se sincronizan las pestañas del mismo navegador.
const Store = (() => {
  const config = window.DEMO_CONFIG || {};
  const LOCAL_KEY = "tucabinacr-demo-compartida";
  const FIREBASE_VERSION = "10.12.2";
  let requests = [];
  let guests = [];
  let settings = { ...(config.socio || {}) };
  let db = null;
  let ready = false;
  const listeners = new Set();

  const mode = config.firebase ? "firebase" : "local";

  function emit() {
    listeners.forEach((listener) => {
      try { listener(); } catch (error) { console.error(error); }
    });
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
      document.head.appendChild(script);
    });
  }

  function readLocal() {
    try {
      const saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || "{}");
      requests = Array.isArray(saved.requests) ? saved.requests : [];
      guests = Array.isArray(saved.guests) ? saved.guests : [];
      settings = { ...(config.socio || {}), ...(saved.settings || {}) };
    } catch (error) {
      console.error("No se pudieron leer los datos de la demo:", error);
      requests = [];
    }
  }

  function writeLocal() {
    localStorage.setItem(LOCAL_KEY, JSON.stringify({ requests, settings, guests }));
  }

  async function init() {
    if (mode === "local") {
      readLocal();
      window.addEventListener("storage", (event) => {
        if (event.key !== LOCAL_KEY) return;
        readLocal();
        emit();
      });
      ready = true;
      emit();
      return;
    }
    try {
      await loadScript(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app-compat.js`);
      await loadScript(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore-compat.js`);
      const app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(config.firebase);
      db = app.firestore();
      window.setTimeout(() => {
        if (!ready) window.dispatchEvent(new CustomEvent("demo-error", { detail: "Firebase no responde. Revise que la base de datos Firestore esté creada y que las reglas estén publicadas." }));
      }, 10000);
      // Si Firebase rechaza la lectura (por ejemplo, reglas recién publicadas), reintenta.
      const listen = () => db.collection("solicitudes").onSnapshot((snapshot) => {
        requests = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        ready = true;
        emit();
      }, (error) => {
        console.error("Firestore:", error);
        window.dispatchEvent(new CustomEvent("demo-error", { detail: "No se pudo leer Firebase. Reintentando… Revise que las reglas estén publicadas." }));
        window.setTimeout(listen, 5000);
      });
      listen();
      db.collection("ajustes").doc("socio").onSnapshot((doc) => {
        settings = { ...(config.socio || {}), ...(doc.exists ? doc.data() : {}) };
        emit();
      });
      // Huéspedes registrados: el socio los usa para los avisos por correo y WhatsApp.
      const listenGuests = () => db.collection("huespedes").onSnapshot((snapshot) => {
        guests = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        emit();
      }, (error) => {
        console.error("Firestore huespedes:", error);
        window.setTimeout(listenGuests, 5000);
      });
      listenGuests();
    } catch (error) {
      console.error(error);
      window.dispatchEvent(new CustomEvent("demo-error", { detail: "No se pudo conectar con Firebase. Revise su conexión." }));
    }
  }

  function newId() {
    return `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  }

  async function add(data) {
    const request = { ...data, createdAt: new Date().toISOString() };
    if (mode === "firebase") {
      const ref = await db.collection("solicitudes").add(request);
      return { id: ref.id, ...request };
    }
    const saved = { id: newId(), ...request };
    readLocal();
    requests.push(saved);
    writeLocal();
    emit();
    return saved;
  }

  async function update(id, patch) {
    const changes = { ...patch, updatedAt: new Date().toISOString() };
    if (mode === "firebase") {
      await db.collection("solicitudes").doc(id).update(changes);
      return;
    }
    readLocal();
    requests = requests.map((item) => (item.id === id ? { ...item, ...changes } : item));
    writeLocal();
    emit();
  }

  async function saveSettings(patch) {
    if (mode === "firebase") {
      await db.collection("ajustes").doc("socio").set(patch, { merge: true });
      return;
    }
    readLocal();
    settings = { ...settings, ...patch };
    writeLocal();
    emit();
  }

  function guestKey(email) {
    return String(email || "").trim().toLowerCase();
  }

  // Registra o actualiza un huésped. El correo es su identificador.
  async function saveGuest(profile) {
    const { id: _previousId, ...rest } = profile;
    const id = guestKey(profile.email);
    const data = { ...rest, email: id, updatedAt: new Date().toISOString() };
    if (mode === "firebase") {
      await db.collection("huespedes").doc(id).set(data, { merge: true });
      guests = [...guests.filter((item) => item.id !== id), { id, ...data }];
      return { id, ...data };
    }
    readLocal();
    guests = [...guests.filter((item) => item.id !== id), { id, ...data }];
    writeLocal();
    emit();
    return { id, ...data };
  }

  async function deleteGuest(email) {
    const id = guestKey(email);
    guests = guests.filter((item) => item.id !== id);
    if (mode === "firebase") {
      await db.collection("huespedes").doc(id).delete();
      return;
    }
    readLocal();
    guests = guests.filter((item) => item.id !== id);
    writeLocal();
    emit();
  }

  async function findGuest(email) {
    const id = guestKey(email);
    const cached = guests.find((item) => item.id === id);
    if (cached || mode !== "firebase") return cached || null;
    const doc = await db.collection("huespedes").doc(id).get();
    return doc.exists ? { id, ...doc.data() } : null;
  }

  async function reset() {
    if (mode === "firebase") {
      const snapshot = await db.collection("solicitudes").get();
      const people = await db.collection("huespedes").get().catch(() => ({ docs: [] }));
      await Promise.all([...snapshot.docs, ...people.docs].map((doc) => doc.ref.delete()));
      return;
    }
    readLocal();
    requests = [];
    guests = [];
    writeLocal();
    emit();
  }

  return {
    mode,
    init,
    add,
    update,
    reset,
    saveSettings,
    saveGuest,
    deleteGuest,
    findGuest,
    guest: (email) => guests.find((item) => item.id === guestKey(email)) || null,
    guests: () => [...guests],
    isReady: () => ready,
    all: () => [...requests].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))),
    get: (id) => requests.find((item) => item.id === id),
    settings: () => settings,
    subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
  };
})();
