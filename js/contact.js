/* ============================================================
   contact.js — Validare formular de contact + submit placeholder
   Site-ul lui Ionuț · Broker de Asigurări
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form       = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  if (!form) return;

  /* ── Câmpuri obligatorii ────────────────────────────────── */
  const requiredFields = [
    { id: 'field-name',    label: 'Numele este obligatoriu.'   },
    { id: 'field-phone',   label: 'Telefonul este obligatoriu.' },
    { id: 'field-email',   label: 'Adresa de email este obligatorie.' },
    { id: 'field-message', label: 'Mesajul este obligatoriu.'  },
  ];

  /* ── Validare email simplu ──────────────────────────────── */
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  /* ── Afișează / ascunde eroarea unui câmp ───────────────── */
  function setError(field, show, msg) {
    const group = field.closest('.form-group');
    const errEl = group ? group.querySelector('.field-error') : null;
    if (!group) return;
    if (show) {
      group.classList.add('has-error');
      if (errEl) errEl.textContent = msg;
    } else {
      group.classList.remove('has-error');
    }
  }

  /* ── Validare în timp real (on blur) ────────────────────── */
  requiredFields.forEach(({ id, label }) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => {
      const empty = el.value.trim() === '';
      if (id === 'field-email' && !empty && !isValidEmail(el.value)) {
        setError(el, true, 'Introduceți o adresă de email validă.');
      } else {
        setError(el, empty, label);
      }
    });
    el.addEventListener('input', () => {
      if (el.value.trim() !== '') setError(el, false);
    });
  });

  /* ── Submit ─────────────────────────────────────────────── */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;

    requiredFields.forEach(({ id, label }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const empty = el.value.trim() === '';
      if (id === 'field-email' && !empty && !isValidEmail(el.value)) {
        setError(el, true, 'Introduceți o adresă de email validă.');
        valid = false;
      } else if (empty) {
        setError(el, true, label);
        valid = false;
      }
    });

    if (!valid) {
      // Scroll la primul câmp cu eroare
      const firstError = form.querySelector('.has-error input, .has-error textarea');
      if (firstError) firstError.focus();
      return;
    }

    /* ── Submit reușit: afișează mesaj de succes ────────────── */
    form.style.display = 'none';
    if (successMsg) successMsg.classList.add('visible');

    // Resetează formularul în fundal
    setTimeout(() => {
      form.reset();
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
      // Opțional: reafișează formularul după 8 secunde
      // form.style.display = 'flex';
      // successMsg.classList.remove('visible');
    }, 500);
  });

});
