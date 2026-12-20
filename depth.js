// Versions D et E : les plans du héros suivent légèrement la souris. Les variables sont posées sur <html>,
// que le moteur de la page ne redessine pas.
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  let frame;
  addEventListener('pointermove', e => {
    if (scrollY > innerHeight) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const s = document.documentElement.style;
      s.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
      s.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
    });
  }, { passive: true });
}
