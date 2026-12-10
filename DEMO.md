# Demostración en vivo — Piloto 1

Recorrido: el huésped solicita en la página de Cabinas El Roble → el socio recibe el aviso → contacta por WhatsApp → confirma o cancela → el huésped recibe el correo y el WhatsApp, y su pantalla "Mis reservas" cambia sola.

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

Se usan dos colecciones: `solicitudes` y `ajustes` (documento `socio`).

## 3. Guion de la presentación

1. Abra `anfitrion.html` en su teléfono o en la computadora proyectada → **Entrar como socio**.
2. En **Ajustes de la demostración**, escriba el correo y el WhatsApp de quien hace de socio → **Guardar ajustes**.
3. Comparta el enlace del sitio con sus compañeros. Cada uno toca **Soy huésped**, elige noches en el calendario y llena su nombre, correo y WhatsApp reales.
4. Al socio le llega la solicitud al instante (y por correo). Toque **Contactar por WhatsApp**: se abre WhatsApp con el mensaje listo, solo hay que enviarlo.
5. **Confirmar reserva** → sale el correo de confirmación y el botón para enviarla también por WhatsApp.
6. Con otra solicitud, muestre **Rechazar** (el huésped recibe un mensaje cortés: alta demanda de solicitudes) o, ya confirmada, **Cancelar reserva** con su motivo.
7. Cada compañero ve el cambio en **Mis reservas** sin recargar.
8. Al terminar, **Reiniciar demostración** borra todas las solicitudes, con sus nombres, correos y teléfonos.

## Qué es real y qué no

- **Real:** correos (con EmailJS), mensajes de WhatsApp (los envía el socio desde su teléfono con wa.me), datos compartidos (con Firebase), plazos de contacto (3 horas de día, hasta las 9:00 a. m. de noche) y de confirmación (12 horas).
- **No incluido, como en el Piloto 1:** cobro en línea (el pago se acuerda directamente por WhatsApp), WhatsApp automático, buscador y mapa (Piloto 2).
- **Simplificado para la demo:** el socio entra sin contraseña; los plazos vencidos se registran mientras el panel del socio está abierto; no hay notificaciones push.
