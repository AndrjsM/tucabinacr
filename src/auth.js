// Registro e ingreso del huésped. Los datos (nombre, correo y WhatsApp) se
// guardan en Firebase y se usan en los avisos por correo y WhatsApp.
// Al ingresar se elige el rol: huésped o socio, con cuentas de prueba precargadas.
const DEMO_ACCOUNTS = {
  huesped: { email: "huesped@tucabinacr.cr", password: "CabinaDemo2026!", name: "Huésped de prueba", phone: "8888 8888" },
  socio: { email: "anfitrion@tucabinacr.cr", password: "CabinaDemo2026!" },
};

function renderAuth() {
  const login = state.authTab === "login";
  const reason = state.nextAfterLogin === "booking" ? "Para enviar su solicitud, cree su cuenta de huésped. Solo le pedimos lo necesario para que el socio le contacte." : "Con su cuenta puede solicitar reservas y seguir su estado en vivo.";
  const pending = state.pendingReservation || {};
  return `<div class="auth-shell"><section class="auth-card" aria-labelledby="auth-title">
    <div class="auth-top"><span class="auth-logo"><img src="src/images/brand-mark.svg" alt="">TuCabinaCR</span><button class="auth-close" type="button" data-route="${state.nextAfterLogin === "booking" ? "booking" : "home"}" aria-label="Volver">${icon("close")}</button></div>
    <h1 id="auth-title">${login ? "Bienvenido de nuevo" : "Cree su cuenta de huésped"}</h1>
    <p class="auth-description">${login ? "¿Cómo quiere ingresar?" : reason}</p>
    <div class="auth-tabs" role="tablist"><button type="button" role="tab" aria-selected="${!login}" data-auth-tab="register">Crear cuenta</button><button type="button" role="tab" aria-selected="${login}" data-auth-tab="login">Ya tengo cuenta</button></div>
    ${login ? renderLoginForm() : `<form class="auth-form" id="register-form" novalidate>
      <div class="input-stack"><label for="reg-name">Nombre completo</label><input id="reg-name" name="name" autocomplete="name" maxlength="80" value="${escapeHtml(pending.guestName || "")}" required></div>
      <div class="input-stack"><label for="reg-email">Correo electrónico</label><input id="reg-email" name="email" type="email" autocomplete="email" value="${escapeHtml(pending.guestEmail || "")}" required><small class="field-hint">Ahí le llegan las confirmaciones.</small></div>
      <div class="input-stack"><label for="reg-phone">WhatsApp (+506)</label><input id="reg-phone" name="phone" inputmode="numeric" autocomplete="tel-national" placeholder="8888 8888" value="${escapeHtml(pending.guestPhone || "")}" required><small class="field-hint">El socio le escribe por aquí para coordinar.</small></div>
      <label class="consent-row"><input type="checkbox" name="privacy" required><span>Acepto que TuCabinaCR guarde estos datos para gestionar mis solicitudes. <strong>(Obligatorio)</strong></span></label>
      <label class="consent-row"><input type="checkbox" name="marketing"><span>Quiero recibir ofertas por correo. (Opcional)</span></label>
      <button class="primary-button full-button" type="submit">Crear mi cuenta${icon("arrow_forward")}</button>
    </form>`}
    ${login ? "" : `<p class="demo-credentials"><span>Demostración: no pide contraseña. Sus datos se guardan en Firebase solo durante la presentación.</span></p>`}
  </section></div>`;
}

function renderLoginForm() {
  const socio = state.authRole === "socio";
  const account = DEMO_ACCOUNTS[socio ? "socio" : "huesped"];
  return `<div class="role-picker" role="radiogroup" aria-label="Ingresar como">
      <button type="button" role="radio" aria-checked="${!socio}" data-auth-role="huesped">${icon("luggage")}<span><strong>Huésped</strong><small>Reservar y ver mis solicitudes</small></span></button>
      <button type="button" role="radio" aria-checked="${socio}" data-auth-role="socio">${icon("cottage")}<span><strong>Socio</strong><small>Atender solicitudes y mi alojamiento</small></span></button>
    </div>
    <form class="auth-form" id="login-form" novalidate>
      <input type="hidden" name="role" value="${socio ? "socio" : "huesped"}">
      <div class="input-stack"><label for="login-email">Correo electrónico</label><input id="login-email" name="email" type="email" autocomplete="username" value="${account.email}" required></div>
      <div class="input-stack"><label for="login-password">Contraseña</label><input id="login-password" name="password" type="password" autocomplete="current-password" value="${account.password}"></div>
      <button class="primary-button full-button" type="submit">Ingresar como ${socio ? "socio" : "huésped"}${icon("arrow_forward")}</button>
    </form>
    <div class="demo-credentials"><strong>Cuenta de prueba ${socio ? "de socio" : "de huésped"}</strong><br>Correo: ${account.email}<br>Contraseña: ${account.password}<br><span>${socio ? "Entra al panel de Cabinas El Roble." : "Las cuentas creadas en la demostración entran solo con su correo; deje la contraseña en blanco."}</span></div>`;
}

// Normaliza un WhatsApp de Costa Rica a "8888 8888"; devuelve "" si no es válido.
function normalizePhone(value) {
  const digits = String(value || "").replace(/\D/g, "").replace(/^506(?=\d{8}$)/, "");
  return digits.length === 8 ? `${digits.slice(0, 4)} ${digits.slice(4)}` : "";
}

async function submitRegister(form) {
  const values = new FormData(form);
  const name = String(values.get("name") || "").trim();
  const email = String(values.get("email") || "").trim().toLowerCase();
  const phone = normalizePhone(values.get("phone"));
  if (name.length < 3) return toast("Escriba su nombre completo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Revise el correo electrónico.");
  if (!phone) return toast("Revise el WhatsApp: debe tener 8 dígitos de Costa Rica.");
  if (values.get("privacy") !== "on") return toast("Debe aceptar el uso de sus datos para crear la cuenta.");
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  let profile = { name, email, phone, marketing: values.get("marketing") === "on", createdAt: new Date().toISOString() };
  try {
    profile = await Store.saveGuest(profile);
  } catch (error) {
    console.error(error);
    toast("Firebase no aceptó el registro: revise que las reglas incluyan la colección huespedes. Seguimos en este teléfono.");
  }
  finishGuestLogin(profile, `¡Bienvenido, ${escapeHtml(name.split(" ")[0])}! Su cuenta quedó creada.`);
}

async function submitLogin(form) {
  const values = new FormData(form);
  const role = values.get("role") === "socio" ? "socio" : "huesped";
  const email = String(values.get("email") || "").trim().toLowerCase();
  const password = String(values.get("password") || "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Revise el correo electrónico.");

  if (role === "socio") {
    const account = DEMO_ACCOUNTS.socio;
    if (email !== account.email || password !== account.password) return toast("Correo o contraseña incorrectos. Use la cuenta de prueba de socio.");
    ownerLogin();
    return;
  }

  const demo = DEMO_ACCOUNTS.huesped;
  if (email === demo.email && password !== demo.password) return toast("Contraseña incorrecta para la cuenta de prueba.");
  let profile = null;
  try { profile = await Store.findGuest(email); } catch (error) { console.error(error); }
  // La cuenta de prueba del huésped se crea sola la primera vez.
  if (!profile && email === demo.email) {
    profile = { name: demo.name, email: demo.email, phone: demo.phone, marketing: false, createdAt: new Date().toISOString() };
    try { profile = await Store.saveGuest(profile); } catch (error) { console.error(error); }
  }
  if (!profile) {
    state.authTab = "register";
    state.pendingReservation = { ...(state.pendingReservation || {}), guestEmail: email };
    render();
    toast("No encontramos ese correo. Cree su cuenta en un momento.");
    return;
  }
  finishGuestLogin(profile, `Hola de nuevo, ${escapeHtml(String(profile.name || "").split(" ")[0])}.`);
}

function finishGuestLogin(profile, message) {
  state.session = { role: "guest", name: profile.name, email: profile.email, phone: profile.phone };
  state.mode = "huesped";
  mergeFavoritesFromAccount(profile);
  persistDemoState();
  toast(message);
  navigate(state.nextAfterLogin && state.nextAfterLogin !== "owner" ? state.nextAfterLogin : "home");
}
