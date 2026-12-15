---
name: explorer-lab-contenus
description: Met au format d'Explorer-lab les contenus d'un enseignant ou d'un formateur (cours, notes, cas, données, simple idée de thème) pour en faire une carte à explorer : nom des lieux, textes des bulles, explications du bouton « i » (tableaux, formules Excel, graphiques), dimensions comptées par le compteur, énigme facultative. Produit un fichier markdown vérifié, à charger dans la carte (lien « ✎ Contenus »). Utiliser dès qu'on demande « un fichier de contenus pour Explorer-lab », « mettre mon cours dans la carte », « adapter la carte à mon sujet », même sans nommer l'appli.
---

# Mettre ses contenus dans une carte d'Explorer-lab

Explorer-lab (`https://labs.fxparlant.net/explorer-lab/`) propose des cartes qu'on survole en 3D. Sur chaque lieu, des points lumineux mènent à des **découvertes** : une bulle courte, puis un panneau « i » avec le travail (tableau, formule Excel, graphique). Un compteur suit les découvertes par **dimension**, et une **énigme** facultative donne un fil rouge. Le contenu par défaut, *Excel pour l'humanitaire*, suit une collecte de kits du campus jusqu'à une école à l'étranger.

Ton travail : transformer les contenus de l'enseignant en **un fichier `.md` au format Explorer-lab**, juste, cohérent et agréable à explorer.

## Ressources

Elles sont publiées à côté de ce fichier (`https://labs.fxparlant.net/explorer-lab/skill/explorer-lab-contenus/…`) :

- `references/format.md` : **le format, à lire en entier avant d'écrire.**
- `exemples/court-fr.md` : un petit fichier complet (4 découvertes, 2 dimensions, une énigme). Bon point de départ.
- `exemples/humanitaire-fr.md` : le contenu intégré à l'appli (36 découvertes), pour voir tous les types de blocs et le ton.
- `https://labs.fxparlant.net/explorer-lab/contenus/humanitaire-en.md` et `…/humanitaire-es.md` : le même contenu en anglais et en espagnol, à imiter quand le prof écrit dans ces langues (Excel en anglais ou en espagnol, nombres à la manière du pays).
- `scripts/verifier.mjs` : vérifie un fichier avec le vrai lecteur de l'appli (`node scripts/verifier.mjs mon-fichier.md`), si tu peux exécuter du code.

## Démarche

### 1. Comprendre ce que l'enseignant veut faire explorer

Repère le **sujet**, le **public** (lycée, BTS, licence, formation pro…), la **langue**, et ce que les élèves doivent rapporter de l'exploration. Repère aussi la **carte** visée (Diorama, Ville néon, Maquette sépia) : le format est le même pour les trois, seule l'ambiance change.

Si les contenus sont minces (quelques lignes), propose d'abord un plan court : les lieux choisis, les dimensions, l'énigme éventuelle, 2 ou 3 découvertes d'exemple. Fais-le valider avant d'écrire tout le fichier : un contenu mal calibré ne se rattrape pas avec la mise en forme.

### 2. Choisir l'organisation

- **Dimensions** (1 à 4) : ce que l'élève doit classer. Elles viennent de l'objectif du cours (ex. motivation / risque / données ; acteur / règle / piège).
- **Lieux** : prends parmi les 12 emplacements ceux dont l'aspect convient (table du format) et renomme-les. Le côté « départ » de la carte et le côté « arrivée » de l'autre côté de l'eau aident à raconter un trajet, une chaîne, un avant / après.
- **Énigme** (facultative) : un écart chiffré entre un départ et une arrivée, que certaines découvertes expliquent. Les morceaux doivent faire **exactement** l'écart.

### 3. Écrire

- Une découverte = une idée. Bulle : 1 ou 2 phrases. Panneau « i » : le travail et la leçon.
- Environ 3 découvertes par lieu utilisé (5 au plus), 20 à 40 en tout, réparties entre les dimensions.
- `visible: loin` pour ce qui s'affiche, `pres` (avec un `objet`) pour ce qui se cache.
- Reprends les données de l'enseignant quand il en donne ; sinon invente des **données fictives cohérentes** d'un lieu à l'autre, et dis-le dans la consigne.
- Excel : formules en français (`RECHERCHEX`, `SOMME.SI.ENS`, séparateur `;`) si `langue: fr`, en anglais (`XLOOKUP`, `,`) si `en`, en espagnol (`BUSCARX`, `;`) si `es`.
- Pas de quiz, pas d'images, pas de liens.

### 4. Vérifier et livrer

1. Si tu peux exécuter du code : `node scripts/verifier.mjs fichier.md`, et corrige jusqu'à « Le fichier se lit ». Sinon, relis le fichier contre `references/format.md` : champs en minuscules, `lieu` et `dimension` valides, JSON des graphiques valide, somme des `enigme:` égale à `depart − arrivee`.
2. Livre **le fichier complet** dans un bloc de code (ou en pièce jointe), nommé `<sujet>-<langue>.md`.
3. Dis à l'enseignant comment s'en servir :
   - ouvrir la carte, lien **✎ Contenus** en haut, coller le fichier (ou le choisir), **Charger sur la carte** ;
   - pour les élèves : publier le `.md` en ligne et donner `https://labs.fxparlant.net/explorer-lab/exploration-neon.html?src=<adresse du fichier>` (ou `exploration-diorama.html`, `exploration-sepia.html`) ;
   - pour une plateforme (Moodle…) : lien **📦 SCORM** de la carte, une fois les contenus chargés.

## Ce que la carte ne fait pas

Pas de nouveaux bâtiments ni de lieux déplacés (on renomme les 12 emplacements), pas d'images ni de vidéos, pas de questions notées. Si la demande en dépend, dis-le plutôt que de forcer un contenu.
