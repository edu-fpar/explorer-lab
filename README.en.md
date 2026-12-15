[Français](README.md) · [English](README.en.md) · [Español](README.es.md)

# Explorer-lab


Maps to explore and learn from: fly over a 3D world or scroll through it, click the glowing dots, and each discovery opens an explanation (table, Excel formula, chart).

Built-in example: a student collection of hygiene kits and school supplies, from the campus to a school abroad. 600 kits announced, 410 handed out: where did the other 190 go? 36 discoveries across 12 places, about the players’ motivation, the risks and the data to track in Excel.

- [Visit the site](https://labs.fxparlant.net/explorer-lab/?lang=en)
- [“Humanitarian” gallery: the maps to explore](https://labs.fxparlant.net/explorer-lab/humanitaire.html?lang=en)

## Eight map styles

### 3D maps: fly over and rotate

**1 · [Low-poly diorama](https://labs.fxparlant.net/explorer-lab/v1-diorama-lowpoly.html?lang=en)**

![Low-poly diorama](captures/v1-en.jpg)

**2 · [“Toon” archipelago](https://labs.fxparlant.net/explorer-lab/v2-archipel-toon.html?lang=en)**

![“Toon” archipelago](captures/v2-en.jpg)

**3 · [Sepia model, in the mist](https://labs.fxparlant.net/explorer-lab/v5-maquette-sepia.html?lang=en)**

![Sepia model, in the mist](captures/v5-en.jpg)

**4 · [Neon city (synthwave)](https://labs.fxparlant.net/explorer-lab/v6-ville-neon.html?lang=en)**

![Neon city (synthwave)](captures/v6-en.jpg)

### 2D maps: scrolling and plans

**5 · [Outlined cartoon, scrolling](https://labs.fxparlant.net/explorer-lab/v3-cartoon-defilement.html?lang=en)**

![Outlined cartoon, scrolling](captures/v3-en.jpg)

**6 · [Cut paper, in layers](https://labs.fxparlant.net/explorer-lab/v4-papier-decoupe.html?lang=en)**

![Cut paper, in layers](captures/v4-en.jpg)

**7 · [Neon pixel art](https://labs.fxparlant.net/explorer-lab/v7-neon-pixel.html?lang=en)**

![Neon pixel art](captures/v7-en.jpg)

**8 · [Neon comic, isometric view](https://labs.fxparlant.net/explorer-lab/v8-bd-neon-iso.html?lang=en)**

![Neon comic, isometric view](captures/v8-en.jpg)

## For teachers and trainers

- **Your own content**: places, bubble texts, explanations and what the counter counts all fit in a text file. The “✎ Content” link on each map gives the message to send to an AI with your course; the [skill](skill/explorer-lab-contenus/SKILL.md) (in French) describes the format.
- **SCORM export** (1.2 or 2004): the “📦 SCORM” link on each map builds a package for Moodle or another platform, which keeps each student’s progress.
- **Instagram sharing**: the 📸 button makes an image of the map and score (story or post) on the student’s device; nothing is sent to the teacher or the platform.

## Languages

Interface and content in French, English and Spanish: FR · EN · ES switcher at the top of each page, or `?lang=fr`, `?lang=en`, `?lang=es` in the address.

## Technical notes

Static HTML pages, nothing to install, no server needed: three.js is included in `vendor/`. Locally: `lancer.cmd` (or `node serveur.mjs`), then http://localhost:4380.

---

Designed by François Parlant · [edu-fpar.github.io](https://edu-fpar.github.io) · Instagram [@edu.fpar](https://www.instagram.com/edu.fpar/)
