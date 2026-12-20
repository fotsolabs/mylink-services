// Comparateur (essais) : six accueils, deux devis. Only pass a section and destination, never form data.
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
  if (!quote) return versionBar(base, original, go);
  // Retour du devis vers la version d'accueil que l'on regardait
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="index.html"]');
    const home = sessionStorage.getItem('ml-home');
    if (link && home && !original) link.setAttribute('href', link.getAttribute('href').replace('index.html', home));
  }, true);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = original ? 'version-switch on-original' : 'version-switch';
  button.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16l-4-4M20 16H4l4 4"/></svg><span></span>';
  function label() {
    const fr = document.documentElement.lang === 'fr';
    const target = original ? (fr ? 'Nouvelle version' : 'New design') : (fr ? 'Version initiale' : 'Original');
    button.lastChild.textContent = target;
    button.title = (fr ? 'Afficher · ' : 'Show · ') + target;
    button.setAttribute('aria-label', button.title);
  }
  label();
  new MutationObserver(label).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  button.onclick = () => go((original ? '../' : 'original/') + 'devis.html');
  document.body.append(button);
});

function versionBar(base, original, go) {
  const file = location.pathname.split('/').pop() || 'index.html';
  const current = original ? 'original/index.html' : file.endsWith('.html') ? file : file + '.html';
  if (!original) sessionStorage.setItem('ml-home', current);
  const bar = document.createElement('nav');
  bar.className = 'version-bar';
  const label = () => {
    const fr = document.documentElement.lang === 'fr';
    bar.setAttribute('aria-label', fr ? 'Comparer les versions' : 'Compare versions');
    bar.replaceChildren(...[
      ['original/index.html', fr ? 'Initiale' : 'Original', ''],
      ['index.html', fr ? 'Actuelle' : 'Current', ''],
      ['version-b.html', 'B', fr ? 'Le lien' : 'The link'],
      ['version-c.html', 'C', fr ? 'L’échange' : 'The exchange'],
      ['version-d.html', 'D', fr ? 'En relief' : 'In depth'],
      ['version-e.html', 'E', fr ? 'L’équipe' : 'The team']
    ].map(([path, name, detail]) => {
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
  document.body.append(bar);
}
