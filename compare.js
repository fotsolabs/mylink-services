// Comparateur (essais) : sept accueils, trois devis. Only pass a section and destination, never form data.
window.addEventListener('DOMContentLoaded', () => {
  const original = document.querySelector('script[data-original]');
  const quote = !!document.querySelector('.devis-page');
  const sections = quote
    ? ['devis-head', 'devis-col > div:nth-child(1)', 'devis-col > div:nth-child(2)', 'devis-col > div:nth-child(3)', 'summary']
    : ['engage', 'intro', 'services', 'method', 'packs', 'sim', 'faq', 'cta', 'footer'];
  const sectionAt = i => document.querySelector('.' + sections[i]);
  const params = new URLSearchParams(location.search);
  const section = params.get('compare');
  if (/^[0-9]$/.test(section) && sections[section]) {
    document.fonts.ready.then(() => sectionAt(section)?.scrollIntoView({ block: 'start' }));
  }
  const base = original ? '../' : '';
  const go = path => {
    const dest = new URL(path, location.href);
    if (window.__dc.state.country === 'my') dest.searchParams.set('country', 'my');
    if (scrollY > 40) {
      // Dernière section commencée dans le premier tiers de l'écran (les marges entre sections comptent aussi)
      const i = sections.findLastIndex((_, n) => sectionAt(n)?.getBoundingClientRect().top <= innerHeight / 3);
      if (i >= 0) dest.searchParams.set('compare', i);
    }
    location.assign(dest);
  };
  versionBar(base, original, go, quote);
  // Accueils D, E et F : devis D. Retour du devis vers l'accueil que l'on regardait.
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="index.html"],a[href^="devis.html"]');
    const home = sessionStorage.getItem('ml-home');
    if (!link || !home || original) return;
    const href = link.getAttribute('href');
    if (quote) link.setAttribute('href', href.replace('index.html', home));
    else if (/version-[def]/.test(home)) link.setAttribute('href', href.replace('devis.html', 'devis-d.html'));
  }, true);
});

function versionBar(base, original, go, quote) {
  const file = location.pathname.split('/').pop() || 'index.html';
  const current = original ? 'original/' + (quote ? 'devis' : 'index') + '.html' : file.endsWith('.html') ? file : file + '.html';
  if (!original && !quote) sessionStorage.setItem('ml-home', current);
  const bar = document.createElement('nav');
  bar.className = quote ? 'version-bar on-quote' : 'version-bar';
  const label = () => {
    const fr = document.documentElement.lang === 'fr';
    bar.setAttribute('aria-label', fr ? 'Comparer les versions' : 'Compare versions');
    bar.replaceChildren(...(quote ? [
      ['original/devis.html', fr ? 'Initiale' : 'Original', ''],
      ['devis.html', fr ? 'Actuelle' : 'Current', ''],
      ['devis-d.html', fr ? 'Nouvelle' : 'New', '']
    ] : [
      ['original/index.html', fr ? 'Initiale' : 'Original', ''],
      ['index.html', fr ? 'Actuelle' : 'Current', ''],
      ['version-b.html', 'B', fr ? 'Le lien' : 'The link'],
      ['version-c.html', 'C', fr ? 'L’échange' : 'The exchange'],
      ['version-d.html', 'D', fr ? 'En relief' : 'In depth'],
      ['version-e.html', 'E', fr ? 'L’équipe' : 'The team'],
      ['version-f.html', 'F', fr ? 'Haut de D, suite de E' : 'Top of D, rest of E']
    ]).map(([path, name, detail]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      if (detail) b.title = name + ' · ' + detail;
      if (path === current) b.setAttribute('aria-current', 'page');
      else b.onclick = () => go(base + path);
      return b;
    }));
  };
  label();
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.body[quote ? 'prepend' : 'append'](bar);
}
