# Demostración en vivo — Piloto 1

Recorrido: el huésped solicita en la página de Cabinas El Roble → el socio recibe el aviso → contacta por WhatsApp → confirma o cancela → el huésped recibe el correo y el WhatsApp, y su pantalla "Mis reservas" cambia sola.

## Alojamientos de la demostración

Además de Cabinas El Roble (el socio que se administra en el panel), hay 17 alojamientos de muestra que también se pueden reservar. Están en `src/catalogo.js`:

| Alojamiento | Zona | Desde |
|---|---|---|
| Cabañas Tierra de Brumas | Rivas, Pérez Zeledón | ₡32 000 |
| Cabañas Musgo y Neblina | San Gerardo de Dota (Cerro de la Muerte) | ₡55 000 |
| Casitas Brisa Caribeña | Cahuita, Limón | ₡34 000 |
| Bungalows Marea Alta | Santa Teresa, Puntarenas | ₡48 000 |
| Cabinas Atardecer Pelícano | Playa Hermosa, Guanacaste | ₡42 000 |
| Cabañas Sendero Nuboso | Monteverde, Puntarenas | ₡46 000 |
| Cabinas Canal Verde | Tortuguero, Limón | ₡36 000 |
| Casitas Brisa de Uvita | Uvita, Puntarenas | ₡52 000 |
| Cabinas Ola Larga | Dominical, Puntarenas | ₡28 000 |
| Cabinas Sol de Langosta | Tamarindo, Guanacaste | ₡58 000 |
| Bungalows Guiones Verde | Nosara, Guanacaste | ₡62 000 |
| Cabinas Mono Tití | Manuel Antonio, Puntarenas | ₡54 000 |
| Cabañas Vista al Lago | Nuevo Arenal, Guanacaste | ₡40 000 |
| Cabañas Cumbre Turrialba | Turrialba, Cartago | ₡35 000 |
| Cabinas Tenorio Celeste | Bijagua, Alajuela | ₡30 000 |
| Cabañas Selva Sarapiquí | Sarapiquí, Heredia | ₡32 000 |
| Cabañas Valle de Orosi | Orosi, Cartago | ₡34 000 |

Se inspiran en cabañas típicas de cada zona, pero los nombres, precios y datos son ficticios. Las fotos son de Wikimedia Commons con licencia libre; los créditos están al pie de la página de inicio. Todas las solicitudes llegan al mismo panel del socio, que las puede filtrar por alojamiento.

**Fechas ocupadas de muestra:** cada cabaña tiene noches ocupadas que se calculan desde el día de hoy (en `src/solicitudes.js`), así el calendario siempre muestra fechas cercanas no disponibles. En los próximos 4 días, Musgo y Neblina, Sol de Langosta, Mono Tití y Vista al Lago están llenos, y Brisa Caribeña, Marea Alta, Sendero Nuboso y Guiones Verde tienen una sola cabaña libre. En los resultados de búsqueda cada alojamiento muestra «Disponible», «Queda 1 cabaña» o «No disponible en esas fechas»; los llenos van al final y en gris.

**Ingresar:** al tocar «Ingresar» se elige **Huésped** o **Socio** y el correo y la contraseña de prueba ya vienen cargados:

| Rol | Correo | Contraseña |
|---|---|---|
| Huésped | huesped@tucabinacr.cr | CabinaDemo2026! |
| Socio | anfitrion@tucabinacr.cr | CabinaDemo2026! |

Los compañeros que crean su cuenta en la demo entran solo con su correo (sin contraseña). La cuenta de prueba del huésped tiene WhatsApp 8888 8888: para recibir avisos reales, cámbielo en «Mi cuenta».

**Guardados:** el corazón guarda el alojamiento. Con sesión de huésped se guarda en su cuenta de Firebase (lo ve en cualquier teléfono) y tiene su pantalla «Guardados» en el menú y en la barra del celular; lo guardado sin sesión pasa a la cuenta al ingresar. En el inicio y en los resultados, los guardados salen primero. En el panel, el socio ve cuántos huéspedes guardaron su alojamiento.

**Mi cuenta:** el huésped cambia su nombre, correo y WhatsApp y pone una foto de perfil (si cambia el correo, sus solicitudes pasan al correo nuevo). El socio completa «Sobre mí como socio»: nombre, correo, WhatsApp, quién es, dónde vive, desde cuándo recibe huéspedes, idiomas y foto. Eso aparece en «Conozca a su anfitrión» en su perfil público. Las fotos de perfil se reducen a 240 px y se guardan en Firebase, así todos los teléfonos las ven; los alojamientos de muestra tienen anfitriones ficticios.

**Inicio:** la dirección es `https://andrjsm.github.io/tucabinacr/` (sin `index.html`) y debajo del título hay cuatro pasos cortos que explican cómo funciona la reserva.

**Menú:** sin sesión solo se ven «Explorar» e «Ingresar». «Mis reservas» aparece al ingresar: en escritorio, dentro del botón de la cuenta; en el celular, en la barra inferior.

Sin configurar nada, la demo ya funciona **en un solo navegador** (abra el huésped y el socio en dos pestañas) y los correos solo se simulan. Para usarla con varios teléfonos y correos reales, configure los dos servicios de abajo en `src/config.js`.

## 0. Antes de publicar

Saque del repositorio los PDF del proyecto (el AN01 firmado incluye la cédula del cliente). Como el historial los conserva, lo más limpio es recrear el repositorio sin esos archivos.

## 1. Correos reales con EmailJS

1. Cree una cuenta en emailjs.com.
2. **Email Services → Add New Service → Gmail** y conecte el correo desde el que saldrán los avisos.
3. **Email Templates → Create New Template** con estos campos:
   - **To Email:** `{{to_email}}`
   - **Subject:** `{{asunto}}`
   - **Content:**
     ```
     Hola {{to_name}}:

     {{titulo}}

     {{mensaje}}

     Detalle: {{detalle}}
     Ver en TuCabinaCR: {{enlace}}

     — {{socio}} · TuCabinaCR (demostración)
     ```
   Si prefiere un correo con diseño, en **Content → Edit Content → Code Editor** pegue el HTML de `emailjs-plantilla.html` (usa las mismas variables).
4. Copie el **Service ID**, el **Template ID** y su **Public Key** (Account → General).
5. En `src/config.js`:
   ```js
   emailjs: { publicKey: "SU_PUBLIC_KEY", serviceId: "service_xxx", templateId: "template_xxx" },
   ```

Una sola plantilla sirve para los seis avisos: solicitud recibida (huésped), solicitud nueva (socio), confirmada, rechazada, cancelada y vencida. El plan gratuito de EmailJS tiene un límite mensual de envíos: alcanza para la demo.

## 2. Varios teléfonos en vivo con Firebase

1. Entre a console.firebase.google.com y cree un proyecto (puede desactivar Analytics).
2. **Agregar app → Web**, póngale un nombre y copie el objeto `firebaseConfig`.
3. **Firestore Database → Crear base de datos**. Elija una ubicación cercana.
4. En **Reglas**, pegue el contenido de `firestore.rules` y publíquelas. Cambie la fecha por el día después de la presentación: hasta esa fecha, cualquiera con el enlace puede leer y escribir.
5. En `src/config.js`:
   ```js
   firebase: { apiKey: "...", authDomain: "...", projectId: "...", appId: "..." },
   ```

Se usan tres colecciones: `solicitudes`, `huespedes` (cuentas de huésped: nombre, correo y WhatsApp) y `ajustes` (documento `socio`, con la ficha del alojamiento). Las fotos del alojamiento quedan en el navegador del socio.

## 3. Guion de la presentación

La demo cuenta tres historias: **cómo se registran**, **qué puede hacer el socio** y **qué puede hacer el huésped**.

**A. Cómo se registran**
1. **Socio:** no se registra solo. Nitza cierra la venta y le crea la cuenta (en la plataforma real, por invitación). En la demo, el socio entra por su enlace: `anfitrion.html` → **Entrar como socio**.
2. **Huésped:** comparta el enlace del sitio con sus compañeros. Cada uno toca **Crear mi cuenta** y escribe su nombre, correo y WhatsApp. Esos datos quedan en Firebase y son los que usa el socio para avisarle por correo y WhatsApp.
3. El huésped **no ve nada del socio** en su menú. Solo el socio tiene el botón **Cambiar a modo huésped / modo socio**, para ver su cabina como la ven sus clientes.

**B. Qué puede hacer el socio (antes de que lleguen las solicitudes)**
1. En **Ajustes de la demostración**, escriba el correo y el WhatsApp de quien hace de socio → **Guardar ajustes**.
2. En **Mis cabañas**: edite una cabaña (nombre, precio por noche, huéspedes, dormitorios, camas, descripción y comodidades como cargador 220 V, pet friendly o ducha con agua caliente) y cargue su **galería de fotos**. Con **Agregar cabaña** crea una nueva.
3. En **Mi perfil**: cargue la **foto de portada**, escriba la presentación, active **promociones** (temporada, estadía larga, paquete de servicios) y elija los **servicios adicionales** con su precio. Todo sale de listas cerradas, como pide el alcance (ALO-06).
4. **Ver mi perfil público** muestra lo que ve el huésped.

**C. Qué puede hacer el huésped**
1. Entra al perfil de Cabinas El Roble: portada, presentación, promociones, servicios y sus cabañas.
2. Abre cada cabaña por separado: galería completa (se amplía y se recorre con flechas o deslizando), comodidades y precio. Puede consultar al socio por WhatsApp.
3. Toca **Solicitar esta cabaña**, elige noches en el calendario y **agrega servicios**: el resumen muestra cada servicio y los descuentos aplicados.
4. Envía la solicitud y la sigue en **Mis reservas**, que cambia sola.

**D. El socio responde**
1. La solicitud le llega al instante (y por correo) con los servicios y el total. **Contactar por WhatsApp** abre el mensaje listo.
2. **Confirmar reserva** → correo de confirmación y botón de WhatsApp.
3. Con otra solicitud, **Rechazar** (mensaje cortés: alta demanda de solicitudes) o, ya confirmada, **Cancelar reserva** con su motivo.
4. Al terminar, **Reiniciar demostración** borra las solicitudes y las cuentas de los huéspedes, con sus nombres, correos y teléfonos.

## Qué es real y qué no

- **Real:** correos (con EmailJS), mensajes de WhatsApp (los envía el socio desde su teléfono con wa.me), datos compartidos (con Firebase), plazos de contacto (3 horas de día, hasta las 9:00 a. m. de noche) y de confirmación (12 horas).
- **No incluido, como en el Piloto 1:** cobro en línea (el pago se acuerda directamente por WhatsApp), WhatsApp automático, buscador y mapa (Piloto 2).
- **Simplificado para la demo:** el socio y el huésped entran sin contraseña; las fotos (portada y galerías) se guardan en el navegador del socio (IndexedDB; en la plataforma real, en Amazon S3), así que solo se ven en ese navegador; los plazos vencidos se registran mientras el panel del socio está abierto; no hay notificaciones push.
