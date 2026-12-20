// Two independent page versions. Only pass a section and destination, never form data.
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
  button.onclick = () => {
    const dest = new URL((original ? '../' : 'original/') + (quote ? 'devis.html' : 'index.html'), location.href);
    if (window.__dc.state.country === 'my') dest.searchParams.set('country', 'my');
    if (scrollY > 40) {
      const i = sections.findIndex((_, n) => {
        const box = sectionAt(n)?.getBoundingClientRect();
        return box && box.top <= innerHeight / 2 && box.bottom >= innerHeight / 2;
      });
      if (i >= 0) dest.searchParams.set('compare', i);
      else if (document.querySelector('#fleet')?.getBoundingClientRect().top < innerHeight / 2 && sectionAt(3).getBoundingClientRect().top > innerHeight / 2) dest.searchParams.set('compare', 2);
    }
    location.assign(dest);
  };
  document.body.append(button);
});
