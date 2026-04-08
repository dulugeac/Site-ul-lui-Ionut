/* ============================================================
   global.js — Navbar scroll, mobile menu toggle, smooth scroll
   Site-ul lui Ionuț · Broker de Asigurări
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Referințe DOM ──────────────────────────────────────── */
  const navbar     = document.getElementById('navbar');
  const menuBtn    = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen  = document.getElementById('icon-menu');
  const menuIconClose = document.getElementById('icon-close');

  /* ── Navbar: detectare scroll ───────────────────────────── */
  function updateNavbar() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('nav-transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('nav-transparent');
    }
  }

  // Inițializare la load
  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });

  /* ── Mobile Menu: toggle ────────────────────────────────── */
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    // Swap icon hamburger <-> X
    if (menuIconOpen)  menuIconOpen.style.display  = isOpen ? 'none'  : 'block';
    if (menuIconClose) menuIconClose.style.display = isOpen ? 'block' : 'none';
    // Previne scroll pe body când meniul e deschis
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /* ── Smooth scroll pe toate linkurile cu href="#..." ────── */
  function handleNavClick(href) {
    // Închide meniul mobil
    mobileMenu.classList.remove('open');
    if (menuIconOpen)  menuIconOpen.style.display  = 'block';
    if (menuIconClose) menuIconClose.style.display = 'none';
    document.body.style.overflow = '';

    // Scroll la secțiune
    const target = document.querySelector(href);
    if (target) {
      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  }

  // Atașează handler pe toate linkurile de navigare
  document.querySelectorAll('[data-scroll-to]').forEach(el => {
    el.addEventListener('click', () => {
      const href = el.getAttribute('data-scroll-to');
      handleNavClick(href);
    });
  });

  // Și pe orice <a href="#..."> standard
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      handleNavClick(anchor.getAttribute('href'));
    });
  });

  /* ── Lucide Icons: inițializare ─────────────────────────── */
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

});
