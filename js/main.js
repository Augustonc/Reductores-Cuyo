// Inicializar íconos de Lucide una vez que el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
});

// Lógica para el menú móvil
const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');

if (menuButton) {
  menuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Cierra el menú móvil al hacer clic en un enlace
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Lógica del formulario de contacto para redirigir a WhatsApp
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');
const whatsappNumber = '5492615177222'; // Número de WhatsApp de destino

if (contactForm) {
  const formButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Formatea el mensaje para la URL de WhatsApp
    const whatsappMessage = `Hola, mi nombre es *${name}* y mi email es *${email}*.%0A%0AQuisiera consultarles lo siguiente:%0A"${message}"`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    // Deshabilita el botón y muestra feedback visual
    formButton.disabled = true;
    formButton.innerHTML = '<i data-lucide="check" class="w-5 h-5 mr-3 animate-pulse"></i> Enviando...';
    formFeedback.classList.remove('hidden');

    // Abre WhatsApp en una nueva pestaña después de un breve momento
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');

      // Restablece el formulario y el botón
      contactForm.reset();
      formButton.disabled = false;
      formButton.innerHTML = '<i data-lucide="send" class="w-5 h-5 mr-3"></i> Enviar Consulta por WhatsApp';

      // Vuelve a inicializar los íconos si es necesario
      if (window.lucide && window.lucide.createIcons) {
        window.lucide.createIcons();
      }

      formFeedback.classList.add('hidden');
    }, 800);
  });
}

// Actualiza dinámicamente el año en el footer
document.getElementById('current-year').textContent = new Date().getFullYear();
