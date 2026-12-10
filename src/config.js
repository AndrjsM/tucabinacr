// Configuración de la demostración en vivo.
// Todos estos valores son públicos por diseño: van en el navegador.
// Vea DEMO.md para saber de dónde sale cada uno.
window.DEMO_CONFIG = {
  // Firebase (Firestore) comparte las solicitudes entre todos los teléfonos.
  // Si queda en null, la demo funciona solo en este navegador (varias pestañas).
  firebase: {
    apiKey: "AIzaSyDgSkOMP6dM0kz8at1F34YAwJ0AdadCHg0",
    authDomain: "tucabinacr.firebaseapp.com",
    projectId: "tucabinacr",
    storageBucket: "tucabinacr.firebasestorage.app",
    messagingSenderId: "1089724739116",
    appId: "1:1089724739116:web:90457938955559cd082b89",
  },
  // Ejemplo:
  // firebase: {
  //   apiKey: "AIza...",
  //   authDomain: "tucabinacr-demo.firebaseapp.com",
  //   projectId: "tucabinacr-demo",
  //   appId: "1:123:web:abc",
  // },

  // EmailJS envía los correos reales. Si queda en null, los correos se muestran
  // como aviso en pantalla, pero no se envían.
  emailjs: {
    publicKey: "F1dsB_wIJgDEa-NzS",
    serviceId: "service_7m4n4xr", // Outlook
    templateId: "template_9e1tfoa",
  },
  // Ejemplo:
  // emailjs: { publicKey: "xxxx", serviceId: "service_xxx", templateId: "template_xxx" },

  // Dirección pública del sitio: los enlaces de correos y WhatsApp llevan aquí.
  siteUrl: "https://andrjsm.github.io/tucabinacr/",

  // Datos iniciales del socio de la demo. El presentador los puede cambiar en el
  // panel del socio; el cambio se comparte con todos.
  // anfitrion@tucabinacr.cr es la cuenta de socio de Cabinas El Roble.
  socio: { nombre: "Cabinas El Roble", correo: "anfitrion@tucabinacr.cr", whatsapp: "" },
};
