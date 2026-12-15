[Français](README.md) · [English](README.en.md) · [Español](README.es.md)

# Explorer-lab


Des cartes à explorer pour apprendre : on survole un monde en 3D ou on le fait défiler, on clique sur les points lumineux et chaque découverte ouvre une explication (tableau, formule Excel, graphique).

Exemple intégré : une collecte étudiante de kits d’hygiène et de fournitures scolaires, du campus jusqu’à une école à l’étranger. 600 kits annoncés, 410 remis : où sont passés les 190 autres ? 36 découvertes sur 12 lieux, autour de la motivation des acteurs, des risques et des données à suivre dans Excel.

- [Voir le site](https://labs.fxparlant.net/explorer-lab/?lang=fr)
- [Galerie « humanitaire » : les cartes à explorer](https://labs.fxparlant.net/explorer-lab/humanitaire.html?lang=fr)

## Huit ambiances de carte

### Cartes 3D : on survole, on fait pivoter

**1 · [Diorama low-poly](https://labs.fxparlant.net/explorer-lab/v1-diorama-lowpoly.html?lang=fr)**

![Diorama low-poly](captures/v1-fr.jpg)

**2 · [Archipel « toon »](https://labs.fxparlant.net/explorer-lab/v2-archipel-toon.html?lang=fr)**

![Archipel « toon »](captures/v2-fr.jpg)

**3 · [Maquette sépia, dans la brume](https://labs.fxparlant.net/explorer-lab/v5-maquette-sepia.html?lang=fr)**

![Maquette sépia, dans la brume](captures/v5-fr.jpg)

**4 · [Ville néon (synthwave)](https://labs.fxparlant.net/explorer-lab/v6-ville-neon.html?lang=fr)**

![Ville néon (synthwave)](captures/v6-fr.jpg)

### Cartes 2D : défilement et plans

**5 · [Cartoon à contours, en défilement](https://labs.fxparlant.net/explorer-lab/v3-cartoon-defilement.html?lang=fr)**

![Cartoon à contours, en défilement](captures/v3-fr.jpg)

**6 · [Papier découpé, en couches](https://labs.fxparlant.net/explorer-lab/v4-papier-decoupe.html?lang=fr)**

![Papier découpé, en couches](captures/v4-fr.jpg)

**7 · [Néon pixel art](https://labs.fxparlant.net/explorer-lab/v7-neon-pixel.html?lang=fr)**

![Néon pixel art](captures/v7-fr.jpg)

**8 · [BD néon, vue isométrique](https://labs.fxparlant.net/explorer-lab/v8-bd-neon-iso.html?lang=fr)**

![BD néon, vue isométrique](captures/v8-fr.jpg)

## Pour les enseignants et formateurs

- **Vos propres contenus** : lieux, textes des bulles, explications et ce que compte le compteur tiennent dans un fichier texte. Le lien « ✎ Contenus » de chaque carte donne le message à envoyer à une IA avec votre cours ; la [skill](skill/explorer-lab-contenus/SKILL.md) décrit le format.
- **Export SCORM** (1.2 ou 2004) : le lien « 📦 SCORM » de chaque carte fabrique un paquet pour Moodle ou une autre plateforme, qui garde la progression de chaque élève.
- **Partage Instagram** : le bouton 📸 fabrique une image de la carte et du score (story ou publication), sur l’appareil de l’élève ; rien n’est envoyé à l’enseignant ni à la plateforme.

## Langues

Interface et contenus en français, anglais et espagnol : sélecteur FR · EN · ES en haut de chaque page, ou `?lang=fr`, `?lang=en`, `?lang=es` dans l’adresse.

## Technique

Pages HTML statiques, sans installation ni serveur : three.js est inclus dans `vendor/`. En local : `lancer.cmd` (ou `node serveur.mjs`), puis http://localhost:4380.

---

Conçu par François Parlant · [edu-fpar.github.io](https://edu-fpar.github.io) · Instagram [@edu.fpar](https://www.instagram.com/edu.fpar/)
