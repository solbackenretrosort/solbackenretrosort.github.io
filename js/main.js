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
    const lang = (document.documentElement.getAttribute('lang') || 'nl').toLowerCase().slice(0, 2);
    const L = {
      nl: { subj: 'Aanvraag Solbacken Retrosort', visitor: 'Bezoeker', greet: 'Hallo Ric & Tessel,', name: 'Naam', email: 'E-mail', period: 'Gewenste periode', flex: 'Nog flexibel', interest: 'Interesse', msg: 'Bericht' },
      en: { subj: 'Inquiry Solbacken Retrosort', visitor: 'Visitor', greet: 'Hello Ric & Tessel,', name: 'Name', email: 'Email', period: 'Preferred dates', flex: 'Still flexible', interest: 'Interest', msg: 'Message' },
      de: { subj: 'Anfrage Solbacken Retrosort', visitor: 'Besucher', greet: 'Hallo Ric & Tessel,', name: 'Name', email: 'E-Mail', period: 'Wunschzeitraum', flex: 'Noch flexibel', interest: 'Interesse', msg: 'Nachricht' },
      da: { subj: 'Forespørgsel Solbacken Retrosort', visitor: 'Gæst', greet: 'Hej Ric & Tessel,', name: 'Navn', email: 'E-mail', period: 'Ønsket periode', flex: 'Stadig fleksibel', interest: 'Interesse', msg: 'Besked' },
      fr: { subj: 'Demande Solbacken Retrosort', visitor: 'Visiteur', greet: 'Bonjour Ric & Tessel,', name: 'Nom', email: 'E-mail', period: 'Période souhaitée', flex: 'Encore flexible', interest: 'Intérêt', msg: 'Message' },
      sv: { subj: 'Förfrågan Solbacken Retrosort', visitor: 'Besökare', greet: 'Hej Ric & Tessel,', name: 'Namn', email: 'E-post', period: 'Önskad period', flex: 'Fortfarande flexibel', interest: 'Intresse', msg: 'Meddelande' },
      no: { subj: 'Forespørsel Solbacken Retrosort', visitor: 'Gjest', greet: 'Hei Ric & Tessel,', name: 'Navn', email: 'E-post', period: 'Ønsket periode', flex: 'Fortsatt fleksibel', interest: 'Interesse', msg: 'Melding' }
    }[lang] || { subj: 'Aanvraag Solbacken Retrosort', visitor: 'Bezoeker', greet: 'Hallo Ric & Tessel,', name: 'Naam', email: 'E-mail', period: 'Gewenste periode', flex: 'Nog flexibel', interest: 'Interesse', msg: 'Bericht' };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const naam = document.getElementById('naam')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const periode = document.getElementById('periode')?.value.trim() || '';
      const interesse = document.getElementById('interesse')?.value || '';
      const bericht = document.getElementById('bericht')?.value.trim() || '';

      const subject = encodeURIComponent(`${L.subj} – ${naam || L.visitor}`);
      const body = encodeURIComponent(
        `${L.greet}\n\n` +
        `${L.name}: ${naam}\n` +
        `${L.email}: ${email}\n` +
        `${L.period}: ${periode || L.flex}\n` +
        `${L.interest}: ${interesse}\n\n` +
        `${L.msg}:\n${bericht}\n`
      );
      window.location.href = `mailto:solbackenretrosort@icloud.com?subject=${subject}&body=${body}`;
    });
  }
});
