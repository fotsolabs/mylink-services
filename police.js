/* Choix de la police des titres — outil temporaire pour la présentation à la cliente.
   Un bouton en bas à gauche fait défiler les polices ; le choix est mémorisé dans ce navigateur.
   On peut aussi forcer une police par l'adresse : ?police=montserrat | inter | playfair | poppins.
   Une fois la police choisie : garder ses valeurs dans :root (index.css) et retirer ce fichier des pages. */
(function () {
  /* fsa = font-size-adjust : ramène la hauteur des minuscules au niveau de l'ancienne police,
     pour que les titres ne paraissent pas plus gros qu'avant. */
  var POLICES = [
    { id: 'montserrat', nom: 'Montserrat', ft: 'Montserrat, Arial, sans-serif', fw: 500, fsa: 0.42 },
    { id: 'inter', nom: 'Inter', ft: 'Inter, Arial, sans-serif', fw: 500, fsa: 0.44 },
    { id: 'playfair', nom: 'Playfair Display', ft: "'Playfair Display', Georgia, serif", fw: 400, fsa: 0.46 },
    { id: 'poppins', nom: 'Poppins', ft: 'Poppins, Arial, sans-serif', fw: 500, fsa: 0.42 }
  ];
  var CLE = 'ml-police';

  function lire() {
    try {
      var p = new URLSearchParams(location.search).get('police');
      if (p) return p;
      return localStorage.getItem(CLE);
    } catch (e) { return null; }
  }
  function index(id) {
    for (var i = 0; i < POLICES.length; i++) if (POLICES[i].id === id) return i;
    return 0;
  }

  var courant = index(lire());

  function appliquer() {
    var p = POLICES[courant], s = document.documentElement.style;
    s.setProperty('--ft', p.ft);
    s.setProperty('--fw', p.fw);
    s.setProperty('--fsa', p.fsa);
    try { localStorage.setItem(CLE, p.id); } catch (e) {}
    if (bouton) bouton.innerHTML = 'Police : <strong>' + p.nom + '</strong> <span aria-hidden="true">→</span>';
  }

  var bouton = null;
  appliquer();

  function creerBouton() {
    bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.title = 'Changer la police des titres';
    bouton.setAttribute('style', [
      'position:fixed', 'left:16px', 'bottom:16px', 'z-index:9999',
      'background:#2A0631', 'color:#fff', 'border:1px solid rgba(255,255,255,.35)',
      'padding:10px 16px', 'min-height:44px', 'font:500 13px/1.2 Inter, Arial, sans-serif',
      'letter-spacing:.3px', 'cursor:pointer', 'box-shadow:0 8px 24px rgba(0,0,0,.25)'
    ].join(';'));
    bouton.addEventListener('click', function () {
      courant = (courant + 1) % POLICES.length;
      appliquer();
    });
    document.body.appendChild(bouton);
    appliquer();
  }

  if (document.body) creerBouton();
  else document.addEventListener('DOMContentLoaded', creerBouton);
})();
