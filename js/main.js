// Solbacken Retrosort – navigatie & contactformulier
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const contactForm = document.getElementById('solbacken-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const naam = document.getElementById('naam')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const periode = document.getElementById('periode')?.value.trim() || '';
      const interesse = document.getElementById('interesse')?.value || '';
      const bericht = document.getElementById('bericht')?.value.trim() || '';

      const subject = encodeURIComponent(`Aanvraag Solbacken Retrosort – ${naam || 'Bezoeker'}`);
      const body = encodeURIComponent(
        `Hallo Ric & Tessel,\n\n` +
        `Naam: ${naam}\n` +
        `E-mail: ${email}\n` +
        `Gewenste periode: ${periode || 'Nog flexibel'}\n` +
        `Interesse: ${interesse}\n\n` +
        `Bericht:\n${bericht}\n`
      );
      window.location.href = `mailto:solbackenretrosort@icloud.com?subject=${subject}&body=${body}`;
    });
  }
});
