// Mode sombre de la nouvelle version. Le choix est gardé dans « ml-theme », comme sur les autres pages.
const mlTheme = {
  dark: () => document.documentElement.dataset.theme === 'dark',
  toggle() {
    const theme = this.dark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ml-theme', theme); } catch (e) { /* navigation privée */ }
  },
  // Soleil pour revenir au clair, lune pour passer au sombre
  icon: () => mlTheme.dark()
    ? 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'
    : 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z'
};
