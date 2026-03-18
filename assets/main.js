/* =============================================
   Arthur.Dev · Portfolio — Scripts
   assets/js/main.js
   ============================================= */

// --- Menu mobile (hambúrguer) ---
// Adicione aqui a lógica de toggle do menu mobile
// quando implementar a versão responsiva com hamburger button

// --- Scroll suave para âncoras ---
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// --- Animação das barras de skill ao rolar a página ---
const skillBars = document.querySelectorAll('.skill-bar-fill');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => {
  bar.style.animationPlayState = 'paused';
  observer.observe(bar);
});

// --- Ano dinâmico no footer ---
const footer = document.querySelector('footer span');
if (footer) {
  footer.textContent = footer.textContent.replace('2025', new Date().getFullYear());
}
