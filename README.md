# TuCabinaCR — demo frontend

Prototipo estático compatible con GitHub Pages. Publique la rama y carpeta raíz del repositorio desde **Settings > Pages**. Para probarlo localmente, sirva la raíz con un servidor HTTP estático y abra `index.html`; las rutas también funcionan en un subdirectorio de GitHub Pages.

## Demostración en vivo

- **Huésped:** en la página de inicio toque «Soy huésped», elija noches en el calendario de Cabinas El Roble y escriba su nombre, correo y WhatsApp. No necesita contraseña.
- **Socio:** abra «Soy socio» → «Entrar como socio». Ahí recibe las solicitudes, contacta por WhatsApp (wa.me), confirma, rechaza o cancela.

Sin configuración, la demo funciona en un solo navegador (dos pestañas) y los correos se simulan. Para varios teléfonos y correos reales, configure Firebase y EmailJS en `src/config.js` siguiendo [DEMO.md](DEMO.md).

Las solicitudes y los ajustes del socio están en `src/store.js` (Firebase o `localStorage`), los correos y los mensajes de WhatsApp en `src/notify.js`, y la bandeja del socio y «Mis reservas» en `src/solicitudes.js`. No hay pagos en línea: el pago se acuerda directamente por WhatsApp. Los enlaces de los correos y de WhatsApp llevan a `siteUrl` (configurado en `src/config.js`).
