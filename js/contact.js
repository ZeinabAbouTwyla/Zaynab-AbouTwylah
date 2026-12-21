/* ============================================
   CONTACT.JS - opens WhatsApp with the visitor's name and message ready to send.
   Nothing is posted to a server: the form builds a wa.me link and opens it.
============================================ */
const form = document.getElementById('contact-form');
const WA_NUMBER = '201229499304';

if (form) {
  const btn = form.querySelector('button[type="submit"]');
  const note = form.querySelector('#form-note');
  const set = (el, t) => { if (el) el.textContent = t; };
  const v = (id) => { const el = form.querySelector('#' + id); return el ? (el.value || '').trim() : ''; };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = v('name'), email = v('email'), subject = v('subject'), message = v('message');
    const ar = document.documentElement.lang === 'ar';
    const lines = ar ? ['أهلاً زينب،', ''] : ['Hello Zaynab,', ''];
    if (subject) { lines.push(subject, ''); }
    lines.push(message, '', '— ' + name + (email ? ' (' + email + ')' : ''));
    const url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
    set(note, ar ? 'واتساب فتح برسالتك جاهزة. دوس إرسال هناك.'
                 : 'WhatsApp opens with your message ready. Press send there.');
    if (btn) btn.blur();
  });
}
