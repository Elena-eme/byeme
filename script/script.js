// Esperar a que cargue el DOM
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. EFECTO DRAG-TO-SCROLL EN LA GALERÍA SUPERIOR
  const slider = document.querySelector('.top-gallery');
  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  slider.addEventListener('mouseleave', () => {
    isDown = false;
  });

  slider.addEventListener('mouseup', () => {
    isDown = false;
  });

  slider.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // Velocidad de arrastre
    slider.scrollLeft = scrollLeft - walk;
  });

  // 2. EFECTO DINÁMICO EN EL TÍTULO HERO
  const heroTitle = document.querySelector('.hero-title');
  
  if(heroTitle) {
    heroTitle.addEventListener('mousemove', (e) => {
      // Pequeño efecto magnético sutil siguiendo al puntero
      const { offsetX: x, offsetY: y } = e;
      const { offsetWidth: width, offsetHeight: height } = heroTitle;
      
      const moveX = (x / width - 0.5) * 10;
      const moveY = (y / height - 0.5) * 10;
      
      heroTitle.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.02)`;
    });
    
    heroTitle.addEventListener('mouseleave', () => {
      heroTitle.style.transform = `translate(0px, 0px) scale(1)`;
    });
  }
});