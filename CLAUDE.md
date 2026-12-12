# Contexte du projet – My Link Service

## La cliente
My Link Service est une conciergerie qui aide la diaspora (surtout togolaise) à faire réaliser des services au Togo et en Malaisie, que le client soit sur place ou à l'étranger : logement meublé, voiture avec chauffeur, personnel de maison, suivi de chantier, courses et livraisons, préparation de logement, accueil à l'aéroport, démarches administratives, terrains. Packs mensuels : Basic 150 €, Premium 250 €, VIP 400 €.

Contact affiché : WhatsApp +228 72 23 39 69, mylinkservice77@gmail.com.

## Objectif du site
Inspirer confiance dès le premier regard, montrer tous les services sans surcharger, et mener au devis. WhatsApp n'arrive qu'à la fin, une fois le devis complet.

## Identité visuelle
- Couleurs issues du logo : violet `#620174` (fond foncé `#4A0B57`, très foncé `#2A0631`), rouge `#E80101` (boutons, accents), blanc `#FFFFFF` (fond ; le beige ivoire a été abandonné à la demande de la cliente), encre `#1E1A1D` (texte).
- Sur fond violet, accent texte en rouge clair `#FF8A8A`.
- Typographie : textes en Inter. Titres : la cliente n'aime pas Fraunces ni les italiques ; Poppins retenue (par défaut) ; test en cours d'une police proche de celle du logo (Montserrat ou Open Sans en gras), testables avec le bouton « Police » de `police.js`. Une fois choisie, fixer les valeurs dans `:root` (`index.css`), retirer `police.js` et les polices inutiles.
- Style éditorial et sobre : beaucoup d’espace, peu de photos visibles à la fois. Coins droits, sauf les boutons : très légèrement arrondis (3 px), à la demande de la cliente.

## Choix déjà faits (ne pas revenir dessus sans raison)
- Pas de mur de photos : les images actuelles viennent des affiches et sont de qualité inégale. Une seule image visible à la fois, avec un traitement de couleur commun.
- Les numéros 01, 02… ne servent qu'à la section « Méthode ».
- Les services s'ouvrent au clic, pas au survol. Sur téléphone, le détail s'ouvre sous la ligne touchée.
- Sur téléphone : en-tête compact avec menu, héros photo plein écran, pastilles de services défilantes.
- Le devis n'est envoyable que si un service, la date d'arrivée, le nom et le numéro WhatsApp sont remplis.
- Un avertissement indique que les prix sont indicatifs et confirmés par un conseiller.

## À ne pas faire
- Inventer des avis clients, des chiffres ou des garanties.
- Afficher de nouveaux prix sans les signaler comme estimations à valider.

## Points ouverts
- Prix estimés à valider : voiture (50–100 €/jour), personnel de maison (15–20 €/jour), terrain (50–100 €).
- Réponses de la FAQ à valider ; villes couvertes en Malaisie ; numéro +228 et adresse à Lomé.
- Site en ligne : https://www.mylink-services.com (aussi https://mylink-services.fotsolabs.workers.dev/).

## Technique
Fichiers statiques. Chaque page = gabarit dans `<template id="dc-tpl">` + script `text/x-dc` (classe `Component`, méthode `renderVals()`), rendu par `runtime.js`. Les pages s'adaptent à la largeur via `container-type: inline-size` et des requêtes `@container`.
