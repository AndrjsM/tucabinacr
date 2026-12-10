// Encabezado y navegación. Los elementos con data-modo solo se ven en ese modo:
// "huesped" para el huésped (y el socio en modo huésped), "socio" en el panel.
// data-solo-socio aparece solo si entró un socio: es quien puede cambiar de modo.
// data-con-sesion y data-sin-sesion dependen de si hay una cuenta abierta.
document.body.innerHTML = `
  <header class="topbar">
    <a class="brand" href="./" data-route="home" aria-label="TuCabinaCR, explorar cabinas">
      <img src="src/images/brand-mark.svg" alt="" width="38" height="38"><span>TuCabina<span>CR</span></span>
    </a>
    <nav class="desktop-nav" aria-label="Navegación principal">
      <button class="nav-link" type="button" data-route="home" data-modo="huesped"><span class="material-symbols-outlined">explore</span>Explorar</button>
      <button class="nav-link" type="button" data-route="owner" data-modo="socio"><span class="material-symbols-outlined">inbox</span>Mi panel</button>
      <button class="nav-link mode-switch" type="button" data-action="switch-mode" data-solo-socio hidden><span class="material-symbols-outlined">swap_horiz</span><span class="mode-switch-label">Cambiar de modo</span></button>
    </nav>
    <div class="profile-wrap">
      <button class="profile-button" id="profile-button" type="button" aria-expanded="false" aria-haspopup="true">
        <span class="profile-avatar" id="profile-avatar"><span class="material-symbols-outlined">person</span></span><span class="profile-label" id="profile-label">Ingresar</span><span class="material-symbols-outlined profile-chevron">expand_more</span>
      </button>
      <div class="profile-menu" id="profile-menu" hidden>
        <button type="button" data-action="auth-login" data-sin-sesion>Ingresar</button>
        <button type="button" data-action="auth-register" data-sin-sesion>Crear mi cuenta</button>
        <button type="button" data-route="saved" data-modo="huesped" data-con-sesion>Guardados</button>
        <button type="button" data-route="reservations" data-modo="huesped" data-con-sesion>Mis reservas</button>
        <button type="button" data-route="owner" data-modo="socio" data-con-sesion>Panel del socio</button>
        <button type="button" data-route="account" data-con-sesion>Mi cuenta</button>
        <button type="button" data-action="switch-mode" data-solo-socio hidden><span class="mode-switch-label">Cambiar de modo</span></button>
        <button type="button" data-action="logout" hidden>Cerrar sesión</button>
      </div>
    </div>
  </header>
  <main id="app" tabindex="-1"></main>
  <nav class="mobile-nav" aria-label="Navegación inferior">
    <button class="mobile-nav-item" type="button" data-route="home" data-modo="huesped"><span class="material-symbols-outlined">explore</span><span>Explorar</span></button>
    <button class="mobile-nav-item" type="button" data-route="saved" data-modo="huesped" data-con-sesion><span class="material-symbols-outlined">favorite</span><span>Guardados</span></button>
    <button class="mobile-nav-item" type="button" data-route="reservations" data-modo="huesped" data-con-sesion><span class="material-symbols-outlined">calendar_month</span><span>Mis reservas</span></button>
    <button class="mobile-nav-item" type="button" data-route="owner" data-modo="socio"><span class="material-symbols-outlined">inbox</span><span>Mi panel</span></button>
    <button class="mobile-nav-item" type="button" data-action="switch-mode" data-solo-socio hidden><span class="material-symbols-outlined">swap_horiz</span><span class="mode-switch-label">Modo</span></button>
    <button class="mobile-nav-item" type="button" data-route="account" data-con-sesion><span class="material-symbols-outlined">account_circle</span><span>Mi cuenta</span></button>
    <button class="mobile-nav-item" type="button" data-action="auth-login" data-sin-sesion><span class="material-symbols-outlined">login</span><span>Ingresar</span></button>
  </nav>
  <div class="toast-region" id="toast-region" aria-live="polite" aria-atomic="true"></div>`;
