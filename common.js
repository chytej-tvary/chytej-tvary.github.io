// Společné pro všechny návrhy: tvary ze hry, medvídek Ťapka a přepínač jazyka (cs/en).
{
  const BARVY = {
    star: ['#ffd23f', '#d9a400'],
    circle: ['#ff5a5a', '#c93333'],
    square: ['#3f8ff0', '#2a64b8'],
    heart: ['#ff7eb3', '#d94a86'],
    triangle: ['#3ddc84', '#22a85e']
  };
  const OBRYS = {
    star: 'M50 6 L62 37 L95 38 L69 58 L79 91 L50 72 L21 91 L31 58 L5 38 L38 37 Z',
    circle: 'M50 8 A42 42 0 1 1 49.9 8 Z',
    square: 'M20 12 H80 Q88 12 88 20 V80 Q88 88 80 88 H20 Q12 88 12 80 V20 Q12 12 20 12 Z',
    heart: 'M50 88 C20 68 6 50 10 32 C14 14 38 10 50 28 C62 10 86 14 90 32 C94 50 80 68 50 88 Z',
    triangle: 'M50 10 Q54 10 57 15 L92 80 Q95 88 86 88 H14 Q5 88 8 80 L43 15 Q46 10 50 10 Z'
  };
  const OCI = { star: 54, circle: 50, square: 50, heart: 46, triangle: 62 };
  function tvar(t) {
    const [f, s] = BARVY[t], y = OCI[t];
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${OBRYS[t]}" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>` +
      `<circle cx="41" cy="${y}" r="5" fill="#1b1b3a"/><circle cx="59" cy="${y}" r="5" fill="#1b1b3a"/>` +
      `<path d="M42 ${y + 9} Q50 ${y + 17} 58 ${y + 9}" stroke="#1b1b3a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  }
  const MEDVED = `<svg viewBox="0 0 300 330" role="img" aria-label="Ťapka">
    <ellipse cx="150" cy="318" rx="90" ry="10" fill="#000" opacity=".18"/>
    <ellipse cx="150" cy="240" rx="78" ry="80" fill="#a86b3c"/>
    <ellipse cx="150" cy="255" rx="48" ry="52" fill="#e9c49a"/>
    <ellipse cx="105" cy="312" rx="26" ry="14" fill="#8a5530"/>
    <ellipse cx="195" cy="312" rx="26" ry="14" fill="#8a5530"/>
    <g class="ruka"><ellipse cx="232" cy="185" rx="18" ry="40" transform="rotate(-35 232 185)" fill="#a86b3c"/></g>
    <ellipse cx="78" cy="235" rx="18" ry="38" transform="rotate(20 78 235)" fill="#a86b3c"/>
    <circle cx="88" cy="62" r="28" fill="#a86b3c"/><circle cx="88" cy="62" r="15" fill="#e9a6a0"/>
    <circle cx="212" cy="62" r="28" fill="#a86b3c"/><circle cx="212" cy="62" r="15" fill="#e9a6a0"/>
    <circle cx="150" cy="115" r="78" fill="#b8784a"/>
    <ellipse cx="150" cy="145" rx="40" ry="30" fill="#e9c49a"/>
    <ellipse cx="122" cy="105" rx="9" ry="12" fill="#1b1b3a"/><ellipse cx="178" cy="105" rx="9" ry="12" fill="#1b1b3a"/>
    <circle cx="125" cy="101" r="3" fill="#fff"/><circle cx="181" cy="101" r="3" fill="#fff"/>
    <ellipse cx="150" cy="132" rx="12" ry="8" fill="#3a2414"/>
    <path d="M132 150 Q150 170 168 150" stroke="#3a2414" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="135" r="10" fill="#ff8fa3" opacity=".6"/><circle cx="200" cy="135" r="10" fill="#ff8fa3" opacity=".6"/>
    <path d="M95 250 h110 l-12 58 h-86z" fill="#d9822b"/>
    <path d="M95 250 h110" stroke="#9c5a17" stroke-width="8" stroke-linecap="round"/>
    <path d="M105 268 h90 M110 288 h80" stroke="#9c5a17" stroke-width="4"/>
    <g transform="translate(108 214) scale(.3)">${tvar('star').replace(/<\/?svg[^>]*>/g, '')}</g>
    <g transform="translate(140 222) scale(.28)">${tvar('heart').replace(/<\/?svg[^>]*>/g, '')}</g>
    <g transform="translate(166 216) scale(.28)">${tvar('triangle').replace(/<\/?svg[^>]*>/g, '')}</g>
  </svg>`;
  const JAHODA = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 92 C22 78 12 52 20 36 C28 22 72 22 80 36 C88 52 78 78 50 92 Z" fill="#ff4b5c" stroke="#c8283a" stroke-width="5"/><path d="M30 30 L42 18 L50 28 L58 18 L70 30 Z" fill="#2fbf71"/><g fill="#ffe7a3"><circle cx="38" cy="48" r="3"/><circle cx="56" cy="46" r="3"/><circle cx="46" cy="62" r="3"/><circle cx="64" cy="62" r="3"/><circle cx="36" cy="66" r="3"/><circle cx="54" cy="78" r="3"/></g></svg>`;

  document.querySelectorAll('[data-tvar]').forEach(e => e.innerHTML = tvar(e.dataset.tvar));
  document.querySelectorAll('.medved').forEach(e => e.innerHTML = MEDVED);
  document.querySelectorAll('.jahoda').forEach(e => e.innerHTML = JAHODA);

  // Přepínač jazyka: čeština je v HTML, angličtina v atributu data-en.
  const prvky = [...document.querySelectorAll('[data-en]')];
  prvky.forEach(e => e.dataset.cs = e.innerHTML);
  const titulky = { cs: document.title, en: document.documentElement.dataset.titleEn || document.title };
  function jazyk(l) {
    document.documentElement.lang = l;
    prvky.forEach(e => e.innerHTML = e.dataset[l]);
    document.querySelectorAll('[data-alt-en]').forEach(e => {
      if (!e.dataset.altCs) e.dataset.altCs = e.alt;
      e.alt = l === 'en' ? e.dataset.altEn : e.dataset.altCs;
    });
    document.querySelectorAll('[data-src-en]').forEach(e => {
      if (!e.dataset.srcCs) e.dataset.srcCs = e.getAttribute('src');
      if (e.dataset.posterEn && !e.dataset.posterCs) e.dataset.posterCs = e.getAttribute('poster');
      const s = l === 'en' ? e.dataset.srcEn : e.dataset.srcCs;
      if (e.getAttribute('src') === s) return;
      if (e.dataset.posterEn) e.poster = l === 'en' ? e.dataset.posterEn : e.dataset.posterCs;
      e.src = s;
      if (e.tagName === 'VIDEO') { e.load(); const p = e.play(); if (p && p.catch) p.catch(() => {}) }
    });
    document.title = titulky[l];
    document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    try { localStorage.setItem('chytej_web_lang', l) } catch (e) {}
  }
  let start = location.hash === '#en' ? 'en' : location.hash === '#cs' ? 'cs' : null;
  if (!start) { try { start = localStorage.getItem('chytej_web_lang') } catch (e) {} }
  if (!start) start = /^(cs|sk)/i.test(navigator.language || '') ? 'cs' : 'en';
  document.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => jazyk(b.dataset.l)));
  jazyk(start);

  // Galerie: tlačítka a šipky posouvají snímky.
  document.querySelectorAll('.snimky').forEach(g => {
    const pas = g.querySelector('.pas');
    const krok = d => pas.scrollBy({ left: d * pas.clientWidth * 0.8, behavior: 'smooth' });
    g.querySelector('.pred')?.addEventListener('click', () => krok(-1));
    g.querySelector('.dal')?.addEventListener('click', () => krok(1));
    pas.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') krok(-1); if (e.key === 'ArrowRight') krok(1) });
  });
}
