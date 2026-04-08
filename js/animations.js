/* ============================================================
   animations.js — Înlocuiește Framer Motion cu IntersectionObserver
   Site-ul lui Ionuț · Broker de Asigurări
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Observer pentru elementele cu data-animate ─────────── */
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Oprește observarea după ce elementul a apărut (once: true)
          animObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,      // vizibil 12% → declanșează animația
      rootMargin: '0px 0px -40px 0px',
    }
  );

  // Observă toate elementele cu atribut data-animate
  document.querySelectorAll('[data-animate]').forEach(el => {
    animObserver.observe(el);
  });

  /* ── Hero Stats: declanșare după 400ms (sunt deja vizibile) */
  document.querySelectorAll('.stat-item').forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('is-visible');
    }, 400 + i * 150);
  });

  /* ── Carduri cu delay progresiv ─────────────────────────── */
  // Grupează cardurile în containere grid și aplică delay în cascadă
  const grids = document.querySelectorAll('.services-grid, .about-right');
  grids.forEach(grid => {
    const cards = grid.querySelectorAll('[data-animate]');
    cards.forEach((card, i) => {
      card.setAttribute('data-delay', String(i * 100));
    });
  });

  /* ── Observer separat pentru parteneri (fade staggered) ─── */
  const partnerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const badges = document.querySelectorAll('.partner-badge');
          badges.forEach((badge, i) => {
            setTimeout(() => {
              badge.style.opacity = '1';
              badge.style.transform = 'translateY(0)';
            }, i * 50);
          });
          partnerObserver.disconnect();
        }
      });
    },
    { threshold: 0.1 }
  );

  const partnersList = document.querySelector('.partners-list');
  if (partnersList) {
    // Stare inițială
    document.querySelectorAll('.partner-badge').forEach(badge => {
      badge.style.opacity = '0';
      badge.style.transform = 'translateY(12px)';
      badge.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    });
    partnerObserver.observe(partnersList);
  }

});
