// Vehicle preferences use the existing saloon (0) and SUV (1) estimates.
function fleet(t) {
  return [
    ['suv', t.blackSUV, 'Premium', 1, ['', '-seats', '-side']],
    ['bmw', t.whiteBMW, t.luxury, 1, ['', '-front', '-seats', '-side']],
    ['citroen', t.greyCitroen, t.comfort, 0, ['', '-front', '-seats', '-side']],
    ['g', t.gClass, 'Prestige', 1, ['', '-front', '-seats', '-boot']]
  ].map(([id, name, category, type, views]) => ({
    id, name, category, type,
    cover: 'img/fleet/' + (id === 'g' ? 'g-front' : id) + '.webp',
    photos: views.map(view => 'img/fleet/' + id + view + '.webp'),
    quote: 'devis.html?vehicle=' + id
  }));
}

function apartments(t) {
  const dir = 'img/appartments/';
  return [
    { id: '001', name: t.apartment001, files: ['01 Salon 001.jpg', 'Chambre 1 001.jpg', 'Chambre 2 001.jpg', 'Cuisine 001.jpg', 'SDB 1 001.jpg'] },
    { id: '101', name: t.apartment101, files: ['Salon 101 plus.jpg', 'Chambre 101.jpg', 'Chambre 2 101.png', 'Salon 101.jpg', 'SDB 2 101.jpg'] },
    { id: '102', name: t.apartment102, files: [
      '01 Salon 102 plus.jpg', '01 Salon 102 G.jpg', 'Chambre 102.jpg',
      'Chambre 102 plus.jpg', 'Chambre 102 2.jpg', 'Cuisine 102.jpg',
      'SDB 1 102.jpg', 'SDB 2 102.jpg', 'SDB 2 102 plus.jpg', 'index.png'
    ] },
    { id: '202', name: t.apartment202, files: [
      'Salon 201 plus plus.jpg.jpeg',
      'Salon 201 plus.jpg.jpeg',
      'Salon 201.jpg.jpeg',
      'Chambre 201.jpg.jpeg',
      'Chambre 201 plus.jpg.jpeg',
      'Chambre 201 plus plus.jpg.jpeg',
      'Chambre 201 2.jpg.jpeg',
      'Chambre 201 2. plus.png',
      'Chambre 201 2 (2).jpg.jpeg',
      'SDB 1 202.jpg.jpeg',
      'SDB 2 202.jpg.jpeg',
      'toilette visiteur.png'
    ] },
    { id: 'hedzranawoe', name: t.apartmentHedzranawoe, folder: 'Hedzranawoe – Lomé', files: [
      'Face de la Villas.png', 'Salon Meublé 2.png',
      'Cuisine  3.jpg.jpeg',
      'Garage.jpg.jpeg',
      'Wc douche.jpg.jpeg',
      'Chambrea armoir 4.jpg.jpeg',
      'Salon.jpg.jpeg',
      'Salon Meublé Télé 2.jpg.jpeg',
      'Dehors avec Gravier.png',
      'Cuisine salon Chambre Salon.jpg.jpeg',
      'Salon Meublé Télé.jpg.jpeg',
      'Extérieur.png',
      'Dehors Terrassz escalier.png',
      'Salon non meublé.png',
      'Chambrea armoir 3.jpg.jpeg',
      'Chambrea armoir 2.jpg.jpeg',
      'Wc douche. 2.png',
      'Cuisine.jpg.jpeg',
      'Douche 2.jpg.jpeg',
      'Salon Douche Chambre Terrasse 2.jpg.jpeg',
      'Sous la douche.jpg.jpeg',
      'Face de la Villas.png',
      'Chambre 1.png',
      'Salon Douche Chambre Terrasse.jpg.jpeg',
      'Douche.jpg.jpeg',
      'Cuisine 2.jpg.jpeg',
      'Cuisine 3.jpg.jpeg',
      'Salon Meublé.png',
      'Chambrea armoir.jpg.jpeg',
      'Dehors Terrassz escalier.jpg.jpeg',
      'Armoir Chambre.jpg.jpeg'
    ] }
  ].map(a => ({
    id: a.id,
    name: a.name,
    cover: dir + (a.folder || 'appartment-' + a.id) + '/' + a.files[0],
    photos: a.files.map(file => dir + (a.folder || 'appartment-' + a.id) + '/' + file),
    quote: 'devis.html'
  }));
}

function showFleet(car, t, initialIndex = 0) {
  const dialog = document.createElement('dialog');
  dialog.className = 'fleet-view';
  dialog.setAttribute('aria-label', car.name);
  dialog.innerHTML = `
    <header><strong></strong><button autofocus>×</button></header>
    <img>
    <footer><button>←</button><span aria-live="polite"></span><button>→</button></footer>
    <a class="fleet-link"></a>`;
  const [close, prev, next] = dialog.querySelectorAll('button');
  const photo = dialog.querySelector('img');
  const link = dialog.querySelector('a');
  dialog.querySelector('strong').textContent = car.name;
  link.href = car.quote;
  link.textContent = t.fleetQuote;
  close.ariaLabel = t.closePhoto;
  prev.ariaLabel = t.prevPhoto;
  next.ariaLabel = t.nextPhoto;
  let index = initialIndex;
  function move(step) {
    const count = car.photos.length;
    index = (index + step + count) % count;
    photo.src = car.photos[index];
    photo.alt = car.name + ' · ' + (index + 1);
    dialog.querySelector('span').textContent = (index + 1) + ' / ' + count;
  }
  close.onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  };
  let start;
  photo.ontouchstart = e => { start = e.touches[0]; };
  photo.ontouchend = e => {
    const end = e.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) move(dx < 0 ? 1 : -1);
  };
  move(0);
  document.body.append(dialog);
  dialog.showModal();
}
