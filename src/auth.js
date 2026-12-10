// Registro e ingreso del huésped. Los datos (nombre, correo y WhatsApp) se
// guardan en Firebase y se usan en los avisos por correo y WhatsApp.
// El socio entra por su propio enlace (anfitrion.html), no desde aquí.
function renderAuth() {
  const login = state.authTab === "login";
  const reason = state.nextAfterLogin === "booking" ? "Para enviar su solicitud, cree su cuenta de huésped. Solo le pedimos lo necesario para que el socio le contacte." : "Con su cuenta puede solicitar reservas y seguir su estado en vivo.";
  const pending = state.pendingReservation || {};
  return `<div class="auth-shell"><section class="auth-card" aria-labelledby="auth-title">
    <div class="auth-top"><span class="auth-logo"><img src="src/images/brand-mark.svg" alt="">TuCabinaCR</span><button class="auth-close" type="button" data-route="${state.nextAfterLogin === "booking" ? "booking" : "home"}" aria-label="Volver">${icon("close")}</button></div>
    <h1 id="auth-title">${login ? "Bienvenido de nuevo" : "Cree su cuenta de huésped"}</h1>
    <p class="auth-description">${login ? "Ingrese con el correo con el que se registró." : reason}</p>
    <div class="auth-tabs" role="tablist"><button type="button" role="tab" aria-selected="${!login}" data-auth-tab="register">Crear cuenta</button><button type="button" role="tab" aria-selected="${login}" data-auth-tab="login">Ya tengo cuenta</button></div>
    ${login ? `<form class="auth-form" id="login-form" novalidate>
      <div class="input-stack"><label for="login-email">Correo electrónico</label><input id="login-email" name="email" type="email" autocomplete="email" required></div>
      <button class="primary-button full-button" type="submit">Ingresar${icon("arrow_forward")}</button>
    </form>` : `<form class="auth-form" id="register-form" novalidate>
      <div class="input-stack"><label for="reg-name">Nombre completo</label><input id="reg-name" name="name" autocomplete="name" maxlength="80" value="${escapeHtml(pending.guestName || "")}" required></div>
      <div class="input-stack"><label for="reg-email">Correo electrónico</label><input id="reg-email" name="email" type="email" autocomplete="email" value="${escapeHtml(pending.guestEmail || "")}" required><small class="field-hint">Ahí le llegan las confirmaciones.</small></div>
      <div class="input-stack"><label for="reg-phone">WhatsApp (+506)</label><input id="reg-phone" name="phone" inputmode="numeric" autocomplete="tel-national" placeholder="8888 8888" value="${escapeHtml(pending.guestPhone || "")}" required><small class="field-hint">El socio le escribe por aquí para coordinar.</small></div>
      <label class="consent-row"><input type="checkbox" name="privacy" required><span>Acepto que TuCabinaCR guarde estos datos para gestionar mis solicitudes. <strong>(Obligatorio)</strong></span></label>
      <label class="consent-row"><input type="checkbox" name="marketing"><span>Quiero recibir ofertas por correo. (Opcional)</span></label>
      <button class="primary-button full-button" type="submit">Crear mi cuenta${icon("arrow_forward")}</button>
    </form>`}
    <p class="demo-credentials"><span>Demostración: no pide contraseña. Sus datos se guardan en Firebase solo durante la presentación.</span></p>
  </section></div>`;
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
  const email = String(new FormData(form).get("email") || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Revise el correo electrónico.");
  let profile = null;
  try { profile = await Store.findGuest(email); } catch (error) { console.error(error); }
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
  persistDemoState();
  toast(message);
  navigate(state.nextAfterLogin && state.nextAfterLogin !== "owner" ? state.nextAfterLogin : "home");
}
