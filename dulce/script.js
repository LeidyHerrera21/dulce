function showScreen(screenId) {
    // Ocultar todas las pantallas
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
  
    // Mostrar la pantalla seleccionada
    const targetScreen = document.getElementById(screenId);
    if (!targetScreen) {
      console.warn(`La pantalla "${screenId}" no existe.`);
      return;
    }
  
    targetScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: "smooth" }); // Subir con transición elegante
  }
  
  function goBack() {
    showScreen('home');
  }
  
  document.addEventListener('DOMContentLoaded', () => {
    console.log('Mi Vida con los Sakamaki — Aplicación cargada correctamente');
  });
  
  
  /* */
  const sweetRain = document.querySelector('.sweet-rain');

  function createSweet() {
    const sweet = document.createElement('div');
    sweet.classList.add('sweet');

    // Posición aleatoria
    sweet.style.left = Math.random() * 100 + "vw";

    // Tamaño aleatorio
    const size = Math.random() * 20 + 15; 
    sweet.style.width = size + "px";
    sweet.style.height = size + "px";

    // Velocidad aleatoria
    sweet.style.animationDuration = (Math.random() * 4 + 4) + "s";

    sweetRain.appendChild(sweet);

    // Eliminar cuando cae
    setTimeout(() => {
      sweet.remove();
    }, 8000);
  }

  // Crear dulces continuamente
  setInterval(createSweet, 350);
