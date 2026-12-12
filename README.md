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

## Mise en ligne

Le site est déployé par **Cloudflare Workers Builds** : chaque push sur `main` est mis en ligne automatiquement en une à deux minutes. Le résultat de chaque construction est visible sur GitHub (coche à côté du commit) et dans Cloudflare (*Workers → mylink-services → Builds*).

## Façon de travailler

1. Partir de `main` à jour (`git pull`), puis créer une branche pour la modification.
2. Faire un commit à chaque changement, et vérifier le résultat en local.
3. Une fois validé : fusionner dans `main`, pousser, puis **supprimer la branche** (sur l'ordinateur et sur GitHub). Seule `main` reste.
4. Quand la version en ligne est validée, poser une étiquette : `v1`, `v2`, `v3`…

## Revenir en arrière

- **En urgence :** dans Cloudflare, *Workers → mylink-services → Deployments*, revenir au déploiement précédent.
- **Proprement :** annuler le commit fautif avec `git revert <commit>` puis pousser sur `main`, ou remettre le contenu d'une version étiquetée (`v1`, `v2`…). Cloudflare redéploie tout seul.
- Étiquettes existantes : `v1` (Poppins, fond blanc, nouvelle section Méthode) ; `archive-refonte-heros` (ancien héros, abandonné, gardé pour mémoire).

## Organisation des fichiers

```
index.html, devis.html   pages du site
runtime.js               petit moteur qui remplit les pages (gabarit + données)
fonts.css, fonts/        polices Poppins (titres) et Inter (textes)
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
