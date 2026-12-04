document.body.innerHTML = `
  <header class="topbar">
    <a class="brand" href="index.html" data-route="home" aria-label="TuCabinaCR, explorar cabinas">
      <img src="src/images/brand-mark.svg" alt="" width="38" height="38"><span>TuCabina<span>CR</span></span>
    </a>
    <nav class="desktop-nav" aria-label="Navegación principal">
      <button class="nav-link" type="button" data-route="home"><span class="material-symbols-outlined">explore</span>Explorar</button>
      <button class="nav-link" type="button" data-route="reservations"><span class="material-symbols-outlined">calendar_month</span>Mis reservas</button>
      <button class="nav-link" type="button" data-route="owner"><span class="material-symbols-outlined">cottage</span>Soy anfitrión</button>
    </nav>
    <div class="profile-wrap">
      <button class="profile-button" id="profile-button" type="button" aria-expanded="false" aria-haspopup="true">
        <span class="material-symbols-outlined">person</span><span class="profile-label" id="profile-label">Ingresar</span><span class="material-symbols-outlined profile-chevron">expand_more</span>
      </button>
      <div class="profile-menu" id="profile-menu" hidden>
        <button type="button" data-route="account">Mi cuenta</button>
        <button type="button" data-route="reservations">Mis reservas</button>
        <button type="button" data-route="owner">Panel de anfitrión</button>
        <button type="button" data-action="logout" hidden>Cerrar sesión</button>
      </div>
    </div>
  </header>
  <main id="app" tabindex="-1"></main>
  <nav class="mobile-nav" aria-label="Navegación inferior">
    <button class="mobile-nav-item" type="button" data-route="home"><span class="material-symbols-outlined">explore</span><span>Explorar</span></button>
    <button class="mobile-nav-item" type="button" data-route="reservations"><span class="material-symbols-outlined">calendar_month</span><span>Mis reservas</span></button>
    <button class="mobile-nav-item" type="button" data-route="owner"><span class="material-symbols-outlined">cottage</span><span>Anfitrión</span></button>
    <button class="mobile-nav-item" type="button" data-route="account"><span class="material-symbols-outlined">account_circle</span><span>Mi cuenta</span></button>
  </nav>
  <div class="toast-region" id="toast-region" aria-live="polite" aria-atomic="true"></div>`;
