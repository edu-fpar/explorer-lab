[Français](README.md) · [English](README.en.md) · [Español](README.es.md)

# Explorer-lab


Mapas para explorar y aprender: se sobrevuela un mundo en 3D o se hace desfilar, se hace clic en los puntos luminosos y cada descubrimiento abre una explicación (tabla, fórmula de Excel, gráfico).

Ejemplo integrado: una colecta estudiantil de kits de higiene y material escolar, del campus a una escuela en el extranjero. 600 kits anunciados, 410 entregados: ¿dónde están los otros 190? 36 descubrimientos en 12 lugares, sobre la motivación de los actores, los riesgos y los datos que seguir en Excel.

- [Ver el sitio](https://labs.fxparlant.net/explorer-lab/?lang=es)
- [Galería «humanitaria»: los mapas para explorar](https://labs.fxparlant.net/explorer-lab/humanitaire.html?lang=es)

## Ocho ambientes de mapa

### Mapas 3D: se sobrevuelan y se hacen girar

**1 · [Diorama low-poly](https://labs.fxparlant.net/explorer-lab/v1-diorama-lowpoly.html?lang=es)**

![Diorama low-poly](captures/v1-es.jpg)

**2 · [Archipiélago «toon»](https://labs.fxparlant.net/explorer-lab/v2-archipel-toon.html?lang=es)**

![Archipiélago «toon»](captures/v2-es.jpg)

**3 · [Maqueta sepia, en la bruma](https://labs.fxparlant.net/explorer-lab/v5-maquette-sepia.html?lang=es)**

![Maqueta sepia, en la bruma](captures/v5-es.jpg)

**4 · [Ciudad neón (synthwave)](https://labs.fxparlant.net/explorer-lab/v6-ville-neon.html?lang=es)**

![Ciudad neón (synthwave)](captures/v6-es.jpg)

### Mapas 2D: desplazamiento y planos

**5 · [Dibujo animado con contornos, en desplazamiento](https://labs.fxparlant.net/explorer-lab/v3-cartoon-defilement.html?lang=es)**

![Dibujo animado con contornos, en desplazamiento](captures/v3-es.jpg)

**6 · [Papel recortado, en capas](https://labs.fxparlant.net/explorer-lab/v4-papier-decoupe.html?lang=es)**

![Papel recortado, en capas](captures/v4-es.jpg)

**7 · [Neón pixel art](https://labs.fxparlant.net/explorer-lab/v7-neon-pixel.html?lang=es)**

![Neón pixel art](captures/v7-es.jpg)

**8 · [Cómic neón, vista isométrica](https://labs.fxparlant.net/explorer-lab/v8-bd-neon-iso.html?lang=es)**

![Cómic neón, vista isométrica](captures/v8-es.jpg)

## Para docentes y formadores

- **Tus propios contenidos**: lugares, textos de las burbujas, explicaciones y lo que cuenta el contador caben en un archivo de texto. El enlace «✎ Contenidos» de cada mapa da el mensaje que enviar a una IA con tu curso; la [skill](skill/explorer-lab-contenus/SKILL.md) (en francés) describe el formato.
- **Exportación SCORM** (1.2 o 2004): el enlace «📦 SCORM» de cada mapa crea un paquete para Moodle u otra plataforma, que guarda el progreso de cada alumno.
- **Compartir en Instagram**: el botón 📸 crea una imagen del mapa y de la puntuación (historia o publicación) en el dispositivo del alumno; no se envía nada al docente ni a la plataforma.

## Idiomas

Interfaz y contenidos en francés, inglés y español: selector FR · EN · ES arriba de cada página, o `?lang=fr`, `?lang=en`, `?lang=es` en la dirección.

## Aspectos técnicos

Páginas HTML estáticas, sin instalación ni servidor: three.js está incluido en `vendor/`. En local: `lancer.cmd` (o `node serveur.mjs`), luego http://localhost:4380.

---

Diseñado por François Parlant · [edu-fpar.github.io](https://edu-fpar.github.io) · Instagram [@edu.fpar](https://www.instagram.com/edu.fpar/)
