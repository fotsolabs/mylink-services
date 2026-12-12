# My Link Service – site de démonstration

Maquette fonctionnelle du site de **My Link Service**, conciergerie pour la diaspora au Togo et en Malaisie.

**Site en ligne :** [www.mylink-services.com](https://www.mylink-services.com)  
**Adresse de secours (Cloudflare Workers) :** [mylink-services.fotsolabs.workers.dev](https://mylink-services.fotsolabs.workers.dev/)

- `index.html` : page d'accueil
- `devis.html` : devis détaillé (calcul en direct, envoi sur WhatsApp ou par e-mail)

Ce sont des fichiers statiques : aucune installation ni compilation.

## Voir le site en local

Ouvrez `index.html` dans un navigateur, ou lancez un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvrez http://localhost:8000
```

## Mettre en ligne avec GitHub Pages

1. Poussez ce dépôt sur GitHub (dépôt **public** si le compte est gratuit).
2. *Settings → Pages → Source : Deploy from a branch → `main` / `(root)` → Save*.
3. Après une minute ou deux, le site est en ligne à l'adresse `https://<compte>.github.io/<dépôt>/`.

## Organisation des fichiers

```
index.html, devis.html   pages du site
runtime.js               petit moteur qui remplit les pages (gabarit + données)
fonts.css, fonts/        polices des titres (au choix) et Inter (textes)
police.js                bouton temporaire pour comparer les polices des titres
img/                     photos et logo
robots.txt               empêche l'indexation par Google (maquette)
```

Chaque page contient :
- un gabarit HTML dans `<template id="dc-tpl">`, avec des emplacements `{{nom}}`, des boucles `<sc-for>` et des conditions `<sc-if>` ;
- un script `<script type="text/x-dc">` dont la méthode `renderVals()` fournit les données (services, prix, textes qui changent).

Les **prix** du devis se trouvent dans `devis.html`, tableau `D` de `renderVals()`.
Le **numéro WhatsApp** et l'**e-mail** sont dans les liens `wa.me/…` et `mailto:…`.

## Avant le lancement officiel

- Retirer `<meta name="robots" content="noindex, nofollow">` des deux pages et supprimer `robots.txt`.
- Valider les prix de la voiture, du personnel de maison et des terrains (estimés pour la maquette).
- Remplacer les photos (issues des affiches) par de vraies photos.
- Pour un site de production, envisager une reconstruction dans un outil standard (Astro, Next.js ou un CMS si la cliente doit modifier elle-même ses contenus).
