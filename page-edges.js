// Safari sur iPhone prolonge la couleur de fond derrière l'heure et la barre d'adresse.
// Violet en haut, comme le héros ; dès qu'on l'a dépassé, la couleur de la page (sinon une bande violette sous le pied de page clair).
window.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const page = document.querySelector('.page,.devis-page');
  const meta = document.querySelector('meta[name="theme-color"]');
  let wasDown = false;
  const paint = () => {
    const color = wasDown ? getComputedStyle(page).backgroundColor : '#2A0631';
    root.style.backgroundColor = document.body.style.backgroundColor = color;
    meta.content = color;
  };
  addEventListener('scroll', () => {
    const down = scrollY > innerHeight / 2;
    if (down !== wasDown) { wasDown = down; paint(); }
  }, { passive: true });
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
});
