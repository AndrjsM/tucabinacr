# Guion de pruebas — TuCabinaCR (Piloto 1)

Sitio: https://andrjsm.github.io/tucabinacr/

**Roles**
- **Presentador (socio):** proyecta el panel del socio de Cabinas El Roble.
- **Compañeros (huéspedes):** usan su celular, con su correo y WhatsApp reales.

**Cuentas de prueba** (Ingresar → elegir rol; vienen precargadas)

| Rol | Correo | Contraseña |
|---|---|---|
| Socio (Cabinas El Roble) | anfitrion@tucabinacr.cr | CabinaDemo2026! |
| Huésped | huesped@tucabinacr.cr | CabinaDemo2026! |

## 0. Preparación (presentador, antes de empezar)

1. Abrir el sitio con **Ctrl + F5** para cargar la última versión.
2. Ingresar → **Socio** → Ingresar como socio.
3. **Mi cuenta**: completar nombre, WhatsApp, foto y «Sobre mí como socio». Poner el correo donde quiere recibir los avisos.
4. **Mi panel**: revisar precios, promociones, servicios y fotos de las cabañas.
5. Pedir a los compañeros que acepten participar: se guardan su nombre, correo y WhatsApp durante la demo.

## 1. Casos de prueba

Marque ✔ si el resultado coincide con lo esperado; si no, anote qué pasó.

| # | Quién | Pasos | Resultado esperado | ✔ |
|---|---|---|---|---|
| 1 | Huésped | Abrir el sitio sin sesión | El menú solo muestra Explorar e Ingresar. Arriba se ven los 4 pasos de cómo funciona. | |
| 2 | Huésped | Ingresar → Crear cuenta con nombre, correo y WhatsApp | Entra con su nombre; aparecen Guardados, Mis reservas y Mi cuenta. | |
| 3 | Huésped | Mi cuenta → poner foto de perfil | La foto aparece en Mi cuenta y en el botón de arriba. | |
| 4 | Huésped | Tocar el corazón de 2 alojamientos | El corazón se rellena, sale un aviso y quedan en «Sus guardados» y en Guardados. | |
| 5 | Huésped | Buscar con fechas de hoy a 2 noches | Cada alojamiento indica Disponible, Queda 1 cabaña o No disponible; los llenos van al final en gris. | |
| 6 | Huésped | Abrir Cabañas Musgo y Neblina → Solicitar | En el calendario, las noches ocupadas están tachadas y no se pueden tocar. | |
| 7 | Huésped | Elegir llegada justo antes de una noche ocupada | Solo deja salir hasta el día de esa noche («Solo salida»); los días siguientes quedan bloqueados. | |
| 8 | Huésped | Abrir Cabinas El Roble → Conozca a su anfitrión | Se ven la foto, el nombre y el perfil que puso el socio. | |
| 9 | Huésped | Solicitar una cabaña de El Roble, agregar 2 servicios y enviar | El resumen muestra hospedaje, servicios y descuentos. Llega el correo «Recibimos su solicitud». En Mis reservas queda **Nueva**. | |
| 10 | Socio | Mirar el panel | La solicitud aparece sola, con la foto del huésped y la cuenta regresiva. Llega el correo «Tiene una solicitud nueva». | |
| 11 | Socio | Contactar por WhatsApp | Se abre WhatsApp con el mensaje ya escrito; la solicitud pasa a **Contactada** en los dos teléfonos. | |
| 12 | Socio | Confirmar una solicitud | Pasa a **Confirmada**. Al huésped le llega el correo y el socio envía la confirmación por WhatsApp. Mis reservas cambia sola. | |
| 13 | Socio | Rechazar otra solicitud | Al huésped le llega el mensaje cortés de alta demanda por correo y WhatsApp; las noches quedan libres. | |
| 14 | Socio | Cancelar una reserva confirmada, con motivo | Pasa a **Cancelada**, se avisa al huésped y las noches quedan libres. | |
| 15 | Huésped | Intentar reservar las mismas noches de una reserva confirmada | El calendario no lo deja y el botón de enviar queda desactivado. | |
| 16 | Socio | Mi panel → Mis cabañas → Editar: cambiar precio y agregar una foto | El precio nuevo se ve en el perfil público. | |
| 17 | Socio | Mirar el encabezado del panel | Muestra cuántos huéspedes guardaron el alojamiento. | |
| 18 | Huésped | Cerrar sesión y volver a ingresar con su correo | Vuelven sus guardados y sus reservas. | |
| 19 | Huésped | Ingresar → Huésped con la cuenta de prueba | Entra como «Huésped de prueba». | |
| 20 | Socio | Contraseña equivocada al ingresar como socio | No lo deja entrar y muestra el aviso. | |

## 2. Cierre

1. Presentador: **Reiniciar demostración** en el panel del socio. Borra solicitudes y cuentas de huéspedes (con sus fotos y guardados). El perfil del socio se mantiene.
2. Compartir el enlace de la encuesta.
3. Anotar los casos que fallaron, con el teléfono y el navegador usados.

## Notas

- Las fotos de las cabañas que carga el socio se guardan en ese navegador: en los celulares se ven las fotos de muestra.
- Las noches ocupadas de muestra se calculan desde el día de hoy, así siempre hay fechas cercanas ocupadas.
- Al subir cambios, aumente el número `?v=` de los archivos en los HTML para que los teléfonos carguen la versión nueva.
