document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.textContent = isOpen ? '✕' : '☰';
    });
  }

  document.querySelectorAll('.has-dropdown > a.nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  document.querySelectorAll('.main-nav a.nav-link, .dropdown a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 860 && !link.parentElement.classList.contains('has-dropdown')) {
        nav.classList.remove('open');
        if (toggle) {
          toggle.textContent = '☰';
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
});
