function renderAuth() {
  const owner = state.nextAfterLogin === "owner";
  const account = owner ? ownerAccount : demoAccount;
  return `<div class="auth-shell"><section class="auth-card" aria-labelledby="auth-title">
    <div class="auth-top"><span class="auth-logo"><img src="src/images/brand-mark.svg" alt="">TuCabinaCR</span><button class="auth-close" type="button" data-route="home" aria-label="Volver">${icon("close")}</button></div>
    <h1 id="auth-title">${owner ? "Ingreso para anfitriones" : "Bienvenido de nuevo"}</h1>
    <p class="auth-description">${owner ? "Ingrese al panel de su alojamiento de demostración." : "Ingrese para consultar sus reservas y coordinar su estadía."}</p>
    <button class="secondary-button auth-google" type="button" data-action="coming-soon"><span class="google-mark">G</span><span>Continuar con Google<small class="coming-soon">Próximamente</small></span></button>
    <div class="auth-separator">o con su correo</div>
    <form class="auth-form" id="auth-form">
      <div class="input-stack"><label for="auth-email">Correo electrónico</label><input id="auth-email" name="email" type="email" autocomplete="email" value="${escapeHtml(account.email)}" required></div>
      <div class="input-stack"><label for="auth-password">Contraseña</label><input id="auth-password" name="password" type="password" autocomplete="current-password" value="${account.password}" required></div>
      <button class="primary-button full-button" type="submit">Ingresar a mi cuenta${icon("arrow_forward")}</button>
    </form>
    <div class="demo-credentials"><strong>Acceso de demostración ${owner ? "de anfitrión" : "de huésped"}</strong><br>Correo: ${account.email}<br>Contraseña: ${account.password}<br><span>Cuenta local de prueba; no existe autenticación de servidor.</span></div>
    <p class="auth-foot">¿Aún no tiene cuenta? <button type="button" data-action="coming-soon">Crear usuario · Próximamente</button></p>
    <p class="auth-foot">${owner ? "¿Viaja como huésped?" : "¿Tiene un alojamiento?"} <button type="button" data-action="${owner ? "guest-login" : "owner-login"}">${owner ? "Ingresar como huésped" : "Ingresar como anfitrión"}</button></p>
  </section></div>`;
}
