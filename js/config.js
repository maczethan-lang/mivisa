/* ==========================================================================
   DATOS DE MYS: cámbialos aquí y se actualizan en todas las páginas.
   Todo lo que dice "por confirmar" o "ejemplo" es provisional.
   ========================================================================== */
window.MYS = {
  // Solo números, con código de país y sin signos. Ejemplo: '50200000000'
  // Mientras esté vacío, el formulario prepara el mensaje pero no abre WhatsApp.
  whatsapp: '',

  // Textos que aparecen en las páginas
  datos: {
    telefono: '0000 0000 (por confirmar)',
    correo: 'hola@ejemplo.com',
    horario: 'Lunes a viernes, de 8:00 a 17:00',
    asesora: 'Mariana Solís',
    asesoraNombre: 'Mariana',
    asesoraExperiencia: '14 años',
    asesoraExpedientes: '1,200+',
    asesoraFormacion: 'Licenciatura en Relaciones Internacionales',
    asesoraEspecialidad: 'Personas con una visa negada antes',
    asesoraIdiomas: 'Español, inglés y francés',
    asesoraAtiende: 'En línea, por videollamada',
    asesoraRespaldo: 'Pídele ver su título y sus constancias en la primera llamada.'
  },

  // Experiencia profesional de la asesora: [periodo, cargo]
  trayectoria: [
    ['2012 a 2016', 'Gestora de documentos en una agencia de viajes'],
    ['2016 a 2020', 'Coordinadora de trámites consulares'],
    ['Desde 2020', 'Asesora principal de MYS']
  ],

  // Reseñas reales, con permiso de cada persona. Al escribir la primera desaparecen las de ejemplo.
  // En Inicio pasan en movimiento constante (hasta doce) y Nosotros las muestra todas. Conviene tener seis
  // o más: con menos se repiten, y con una o dos se quedan quietas. Solo "texto" y "nombre" son obligatorios.
  // Copia el texto tal como lo escribió la persona. "sitio" y "enlace" llevan a la reseña original.
  // { texto: 'Lo que dijo', nombre: 'Ana P.', visa: 'Visa de turismo, Estados Unidos', fecha: 'Enero de 2027',
  //   estrellas: 5, sitio: 'Trustpilot', enlace: 'https://…', foto: 'img/ana.webp' }
  testimonios: [],

  // true: muestra en el pie el botón que resalta los datos de ejemplo.
  // false: lo oculta, y también oculta los testimonios de ejemplo si no hay reales.
  borrador: true,

  // Enlaces completos. Los que estén vacíos se muestran como texto.
  redes: { facebook: '', instagram: '', tiktok: '' }
};
