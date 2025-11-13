/**
 * ==================================================================================
 * MÓDULO DE INTERNACIONALIZACIÓN (i18n) Y UTILIDADES
 * ==================================================================================
 * Este módulo centraliza el contenido de texto de la web para facilitar
 * la traducción y el mantenimiento. También provee funciones de utilidad
 * que pueden ser requeridas por otros módulos.
 *
 * Funcionalidades:
 * 1.  Almacena todos los textos de la UI en un objeto `i18n`.
 * 2.  Provee una función `setLang` para cambiar dinámicamente el idioma.
 * 3.  Detecta el idioma del navegador o guardado en localStorage.
 * 4.  Incluye una utilidad para convertir Markdown simple a HTML.
 * ==================================================================================
 */

/**
 * Convierte un string de Markdown simple a HTML seguro.
 * @param {string} md - El string en formato Markdown.
 * @returns {string} - El string convertido a HTML.
 */
function formatMarkdownToHTML(md) {
  if (typeof md !== 'string') return '';
  let html = md.replace(/\n/g, '<br>');
  html = html.replace(/^##\s+(.*?)(?:<br>|$)/gm, '<h4 class="text-xl font-bold color-dark mt-4 mb-2">$1</h4>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/^\*\s+(.*?)(?:<br>|$)/gm, '<li class="text-gray-700 ml-5 list-disc">$1</li>');
  return html;
}

// Objeto con todas las traducciones
const i18n = {
  es: {
    // Navegación
    'nav.inicio': 'Inicio',
    'nav.quienes': 'Quiénes Somos',
    'nav.productos': 'Productos',
    'nav.servicios': 'Servicios',
    'nav.ia': 'IA Técnica ✨',
    'nav.casos': 'Casos de Éxito',
    'nav.contacto': 'Contacto',
    'nav.whatsapp': 'WhatsApp',

    // Hero
    'hero.title': 'Fabricación y reparación de <span class="color-primary">reductores industriales</span>.',
    'hero.sub': 'Ingeniería de precisión para minería, petróleo, cemento e industria pesada.',
    'hero.cta': 'Consultar Ahora por WhatsApp',

    // Títulos de Secciones
    'h.quienes': 'Quiénes Somos',
    'h.productos': 'Catálogo de Reductores',
    'h.servicios': 'Nuestros Servicios',
    'h.ia': 'Asistente de Ingeniería IA ✨',
    'h.casos': 'Casos de Éxito',
    'h.contacto': 'Contacto Directo',

    // Quiénes Somos
    'quienes.subtitle': 'Más de 70 años de liderazgo y calidad.',
    'quienes.p1': '<strong>Reductores Cuyo</strong> es una empresa familiar fundada en <strong>1951</strong> en Mendoza, Argentina. Nuestra trayectoria de más de siete décadas se centra en el diseño, la fabricación y la reparación integral de reductores industriales.',
    'quienes.p2': 'A lo largo de los años, nos hemos consolidado como referentes en la provisión de soluciones de ingeniería de alta precisión, esenciales para los sectores más demandantes de la industria pesada, incluyendo minería, petróleo, cementeras y grandes proyectos de infraestructura. Nuestro compromiso es garantizar la máxima eficiencia y durabilidad en cada componente.',

    // Productos
    'productos.sub': 'Nuestra línea de productos está diseñada para soportar las condiciones operativas más exigentes, ofreciendo torque superior y confiabilidad garantizada.',
    'productos.p1.title': 'Reductor helicoidal RC-H Serie 1',
    'productos.p1.torque': 'Torque: 320 Nm',
    'productos.p1.relacion': 'Relación: 20:1',
    'productos.p2.title': 'Sinfín-corona RC-SC 90',
    'productos.p2.torque': 'Torque: 450 Nm',
    'productos.p2.relacion': 'Relación: 40:1',
    'productos.p3.title': 'Piñón y corona templados RC-P',
    'productos.p3.torque': 'Torque: 800 Nm+',
    'productos.p3.relacion': 'Relación: Personalizada',
    'productos.cta': 'Consultar por WhatsApp',

    // Servicios
    'servicios.s1.title': 'Fresado de Engranajes',
    'servicios.s1.desc': 'Especializados en la fabricación y fresado de engranajes rectos y helicoidales con máxima precisión y las tolerancias más estrictas del mercado.',
    'servicios.s2.title': 'Mecanizados y Reparaciones',
    'servicios.s2.desc': 'Servicio integral de mecanizados de precisión, rectificado y reparación de reductores y componentes industriales para restablecer su rendimiento original.',
    'servicios.s3.title': 'Asesoramiento Técnico',
    'servicios.s3.desc': 'Brindamos soporte de ingeniería especializado y disponemos de stock de repuestos inmediatos para minimizar los tiempos de inactividad de tu planta.',

    // Asistente IA
    'ia.sub': 'Utiliza nuestro asistente para generar una especificación técnica preliminar. <span class="font-semibold text-red-400">Nota:</span> en producción se usa una función serverless para proteger la API key.',
    'ia.form.title': 'Parámetros de Aplicación',
    'ia.form.industria': 'Industria',
    'ia.form.aplicacion': 'Aplicación (Ej: Cinta transportadora, molino)',
    'ia.form.potencia': 'Potencia Requerida (kW/HP)',
    'ia.form.servicio': 'Tipo de Servicio',
    'ia.form.servicio.op1': 'Continuo (24h/día)',
    'ia.form.servicio.op2': 'Intermitente (8h/día)',
    'ia.form.velocidad_entrada': 'Velocidad de Entrada (RPM)',
    'ia.form.velocidad_salida': 'Velocidad de Salida (RPM)',
    'ia.form.cta': 'Generar Especificación IA',
    'ia.resultado.title': 'Resultado de Ingeniería <i data-lucide="lightbulb" class="w-6 h-6 ml-2 text-red-700"></i>',
    'ia.resultado.loading': 'Analizando requisitos y generando borrador...',
    'ia.resultado.placeholder': 'Introduce tus parámetros y pulsa "Generar Especificación IA" para obtener un borrador técnico.',
    'ia.resultado.cta': 'Enviar a Reductores Cuyo por WhatsApp',
    'ia.resultado.nota': 'Nota: Especificación preliminar. El diseño final requiere validación de nuestros ingenieros.',

    // Casos de Éxito
    'casos.c1.title': 'Dique San Luis',
    'casos.c1.desc': 'Diseño y fabricación de un sistema de accionamiento de alta torsión para las compuertas principales. Solución robusta que garantiza la operación hidráulica crítica.',
    'casos.c2.title': 'Cementera Mendoza',
    'casos.c2.desc': 'Reparación urgente y overhaul completo de un gran reductor helicoidal. Extensión de la vida útil del equipo central, minimizando la parada de producción.',
    'casos.c3.title': 'Cortadora Industrial',
    'casos.c3.desc': 'Modificación y potenciación del sistema de transmisión en una cortadora industrial para aumentar la velocidad y precisión del corte final.',

    // Contacto
    'contacto.info.title': 'Información de Contacto',
    'contacto.info.direccion.label': 'Dirección:',
    'contacto.info.direccion.value': 'Ceretti 248/250, Godoy Cruz, Mendoza.',
    'contacto.info.whatsapp.label': 'WhatsApp:',
    'contacto.info.email.label': 'Email:',
    'contacto.info.horario.label': 'Horario de Atención:',
    'contacto.info.horario.value': 'Lunes a Viernes de 8:00 a 18:00 h.',
    'contacto.form.title': 'Envíanos tu Consulta',
    'contacto.form.nombre': 'Nombre y Apellido',
    'contacto.form.email': 'Email',
    'contacto.form.mensaje': 'Mensaje o Consulta',
    'contacto.form.cta': 'Enviar Consulta por WhatsApp',
    'contacto.form.feedback': 'Mensaje enviado. Te redirigiremos a WhatsApp.',

    // Footer
    'footer.copy': '&copy; <span id="current-year"></span> Reductores Cuyo. Todos los derechos reservados.',
    'footer.dev': 'Sitio desarrollado por <span class="text-red-500 font-semibold">CR Digital</span>.'
  },
  en: {
    // Navigation
    'nav.inicio': 'Home',
    'nav.quienes': 'About Us',
    'nav.productos': 'Products',
    'nav.servicios': 'Services',
    'nav.ia': 'AI Assistant ✨',
    'nav.casos': 'Case Studies',
    'nav.contacto': 'Contact',
    'nav.whatsapp': 'WhatsApp',

    // Hero
    'hero.title': 'Manufacturing and repair of <span class="color-primary">industrial gearboxes</span>.',
    'hero.sub': 'Precision engineering for mining, oil & gas, cement, and heavy industry.',
    'hero.cta': 'Chat on WhatsApp',

    // Section Titles
    'h.quienes': 'About Us',
    'h.productos': 'Gearbox Catalog',
    'h.servicios': 'Our Services',
    'h.ia': 'Engineering AI Assistant ✨',
    'h.casos': 'Case Studies',
    'h.contacto': 'Direct Contact',

    // About Us
    'quienes.subtitle': 'Over 70 years of leadership and quality.',
    'quienes.p1': '<strong>Reductores Cuyo</strong> is a family business founded in <strong>1951</strong> in Mendoza, Argentina. Our trajectory of more than seven decades focuses on the design, manufacture, and comprehensive repair of industrial gearboxes.',
    'quienes.p2': 'Over the years, we have established ourselves as leaders in providing high-precision engineering solutions, essential for the most demanding sectors of heavy industry, including mining, oil, cement plants, and large infrastructure projects. Our commitment is to ensure maximum efficiency and durability in every component.',

    // Products
    'productos.sub': 'Our product line is designed to withstand the most demanding operating conditions, offering superior torque and guaranteed reliability.',
    'productos.p1.title': 'Helical Gearbox RC-H Series 1',
    'productos.p1.torque': 'Torque: 320 Nm',
    'productos.p1.relacion': 'Ratio: 20:1',
    'productos.p2.title': 'Worm Gear RC-SC 90',
    'productos.p2.torque': 'Torque: 450 Nm',
    'productos.p2.relacion': 'Ratio: 40:1',
    'productos.p3.title': 'Hardened Pinion and Crown Gear RC-P',
    'productos.p3.torque': 'Torque: 800 Nm+',
    'productos.p3.relacion': 'Ratio: Custom',
    'productos.cta': 'Consult on WhatsApp',

    // Services
    'servicios.s1.title': 'Gear Milling',
    'servicios.s1.desc': 'Specializing in the manufacturing and milling of spur and helical gears with maximum precision and the strictest market tolerances.',
    'servicios.s2.title': 'Machining and Repairs',
    'servicios.s2.desc': 'Comprehensive service of precision machining, grinding, and repair of industrial gearboxes and components to restore their original performance.',
    'servicios.s3.title': 'Technical Support',
    'servicios.s3.desc': 'We provide specialized engineering support and have immediate stock of spare parts to minimize your plant’s downtime.',

    // AI Assistant
    'ia.sub': 'Use our assistant to generate a preliminary technical specification. <span class="font-semibold text-red-400">Note:</span> a serverless function is used in production to protect the API key.',
    'ia.form.title': 'Application Parameters',
    'ia.form.industria': 'Industry',
    'ia.form.aplicacion': 'Application (e.g., Conveyor belt, mill)',
    'ia.form.potencia': 'Required Power (kW/HP)',
    'ia.form.servicio': 'Type of Service',
    'ia.form.servicio.op1': 'Continuous (24h/day)',
    'ia.form.servicio.op2': 'Intermittent (8h/day)',
    'ia.form.velocidad_entrada': 'Input Speed (RPM)',
    'ia.form.velocidad_salida': 'Output Speed (RPM)',
    'ia.form.cta': 'Generate AI Specification',
    'ia.resultado.title': 'Engineering Result <i data-lucide="lightbulb" class="w-6 h-6 ml-2 text-red-700"></i>',
    'ia.resultado.loading': 'Analyzing requirements and generating draft...',
    'ia.resultado.placeholder': 'Enter your parameters and press "Generate AI Specification" to get a technical draft.',
    'ia.resultado.cta': 'Send to Reductores Cuyo via WhatsApp',
    'ia.resultado.nota': 'Note: Preliminary specification. The final design requires validation by our engineers.',

    // Case Studies
    'casos.c1.title': 'San Luis Dam',
    'casos.c1.desc': 'Design and manufacture of a high-torque drive system for the main gates. A robust solution that guarantees critical hydraulic operation.',
    'casos.c2.title': 'Mendoza Cement Plant',
    'casos.c2.desc': 'Urgent repair and complete overhaul of a large helical gearbox. Extended the life of the central equipment, minimizing production downtime.',
    'casos.c3.title': 'Industrial Cutting Machine',
    'casos.c3.desc': 'Modification and enhancement of the transmission system in an industrial cutter to increase the speed and precision of the final cut.',

    // Contact
    'contacto.info.title': 'Contact Information',
    'contacto.info.direccion.label': 'Address:',
    'contacto.info.direccion.value': 'Ceretti 248/250, Godoy Cruz, Mendoza.',
    'contacto.info.whatsapp.label': 'WhatsApp:',
    'contacto.info.email.label': 'Email:',
    'contacto.info.horario.label': 'Business Hours:',
    'contacto.info.horario.value': 'Monday to Friday from 8:00 AM to 6:00 PM.',
    'contacto.form.title': 'Send Us Your Inquiry',
    'contacto.form.nombre': 'Full Name',
    'contacto.form.email': 'Email',
    'contacto.form.mensaje': 'Message or Inquiry',
    'contacto.form.cta': 'Send Inquiry via WhatsApp',
    'contacto.form.feedback': 'Message sent. We will redirect you to WhatsApp.',

    // Footer
    'footer.copy': '&copy; <span id="current-year"></span> Reductores Cuyo. All rights reserved.',
    'footer.dev': 'Site developed by <span class="text-red-500 font-semibold">CR Digital</span>.'
  }
};

/**
 * Cambia el idioma de la página, actualizando el texto de los elementos.
 * @param {string} lang - El código del idioma ('es' o 'en').
 */
function setLang(lang) {
  const t = i18n[lang] || i18n.es;
  document.documentElement.lang = lang;

  // Actualiza el texto de cada elemento con el atributo data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      // innerHTML se usa para permitir etiquetas como <span> en las traducciones
      el.innerHTML = t[key];
    }
  });

  // Guardar la preferencia de idioma
  localStorage.setItem('lang', lang);
}

// ===== Listeners para el cambio de idioma =====

document.addEventListener('DOMContentLoaded', () => {
  // Asignar eventos a los botones de cambio de idioma
  document.getElementById('lang-es')?.addEventListener('click', () => setLang('es'));
  document.getElementById('lang-en')?.addEventListener('click', () => setLang('en'));
  document.getElementById('lang-es-m')?.addEventListener('click', () => setLang('es'));
  document.getElementById('lang-en-m')?.addEventListener('click', () => setLang('en'));

  // Determinar el idioma inicial
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const storedLang = localStorage.getItem('lang');
  const browserLang = (navigator.language || 'es').slice(0, 2);

  // Prioridad: URL > LocalStorage > Navegador
  const initialLang = urlLang || storedLang || (browserLang === 'en' ? 'en' : 'es');
  setLang(initialLang);
});
