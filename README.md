# TuCabinaCR — demo frontend

Prototipo estático compatible con GitHub Pages. Publique la rama y carpeta raíz del repositorio desde **Settings > Pages**. Para probarlo localmente, sirva la raíz con un servidor HTTP estático y abra `index.html`; las rutas también funcionan en un subdirectorio de GitHub Pages.

## Recorridos de prueba

- **Huésped:** ingrese con `huesped@tucabinacr.cr` y `CabinaDemo2026!`.
- **Anfitrión:** abra «Anfitrión» e ingrese con `anfitrion@tucabinacr.cr` y `CabinaDemo2026!`. Agregue un servicio en el panel y use «Ver mi cabina» para verlo en Cabinas El Roble. También aparece al solicitar la estadía.

La autenticación es simulada y las credenciales son públicas: no sirven para producción. La sesión, las reservas y los servicios se guardan en `localStorage` del navegador; los borradores de navegación usan `sessionStorage`. Los cambios solo se ven en el mismo navegador y origen, no se comparten entre dispositivos ni usuarios. Borrar los datos del sitio elimina la demo. No hay servidor, pagos ni mensajes reales. Crear usuario y Google se muestran como «Próximamente».

La ficha reutilizable está en `src/detail.js`, el acceso en `src/auth.js` y el panel del anfitrión en `src/owner.js`; las páginas HTML tienen URLs propias. Los mapas, fuentes e iconos externos necesitan conexión a internet.
