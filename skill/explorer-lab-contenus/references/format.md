# Format des contenus d'Explorer-lab

Une carte d'Explorer-lab lit ses contenus dans **un fichier markdown** (texte simple, extension `.md`). Le même fichier marche sur les trois cartes (Diorama, Ville néon, Maquette sépia) : seule l'ambiance change.

Le prof charge le fichier dans la carte (lien **✎ Contenus** en haut de la carte : coller, choisir le fichier ou donner son adresse web). Il peut ensuite donner aux élèves un lien qui charge le fichier, ou exporter la carte avec ses contenus en paquet SCORM.

## Vue d'ensemble

```markdown
---
format: explorer-lab
titre: Excel pour l'humanitaire
langue: fr
auteur: Prénom Nom
question: Où sont passés les 190 autres ?
---

Consigne affichée dans la carte d'accueil (un ou deux paragraphes, **gras** et *italique* permis).

## @dimensions
- motivation · 💬 · Motivation
- risque · ⚠️ · Risque
- donnees · 📊 · Données

## @enigme
depart: 600
arrivee: 410
unite: kits
libelle_depart: kits annoncés au départ
libelle_arrivee: remis aux élèves inscrits
court_depart: Kits annoncés
court_arrivee: Remis aux inscrits
titre_cascade: Des 600 kits annoncés aux 410 remis

## @lieux
campus: Campus
commerces: Commerces & pharmacie

## campus-noble
lieu: campus
dimension: motivation
nuance: affichée
visible: loin

« Un savon, un cahier : c'est facile, et ce sont des camarades qui le portent. »

### Ce que le siège suivra ici : le journal des dons

Paragraphe d'explication.

#### Journal des dons (extrait)
| Date | Article | Qté |
|---|---|---|
| 03/10 | Savon | 4 |
```

Le fichier a quatre parties :
1. un **en-tête** entre deux lignes `---` ;
2. la **consigne**, avant la première section `##` ;
3. trois **sections spéciales**, dont le titre commence par `@` : `@dimensions` (obligatoire), `@enigme` et `@lieux` (facultatives) ;
4. une section `##` **par découverte**.

## En-tête

| Champ | Obligatoire | Rôle |
|---|---|---|
| `format` | oui | toujours `explorer-lab` |
| `titre` | oui | nom des contenus (affiché au prof, dans le titre du paquet SCORM) |
| `question` | conseillé | grande question de la carte d'accueil (sinon : le titre) |
| `langue` | non | `fr`, `en` ou `es` |
| `auteur` | non | nom du prof |

## Les dimensions : ce que compte le compteur

```markdown
## @dimensions
- acteur · 🧑 · Acteurs
- chiffre · 🔢 · Chiffres clés
```

Une ligne par dimension : `- identifiant · icône · Nom`. L'identifiant est en minuscules, sans accent ni espace ; il sert dans le champ `dimension:` des découvertes. Le compteur affiche, pour chaque dimension, son icône et « trouvées / total ». **De 1 à 4 dimensions** (3 est l'idéal). L'icône est un emoji.

Exemples de jeux de dimensions : motivation / risque / données ; acteur / contrainte / indicateur ; cause / conséquence / solution ; vocabulaire / règle / piège.

## L'énigme (facultative)

L'énigme donne un fil rouge : un nombre de départ, un nombre d'arrivée, et l'écart à expliquer. Certaines découvertes « expliquent » une partie de l'écart (champ `enigme:`). Une jauge suit la résolution, et le carnet montre une cascade qui se remplit au fil des découvertes.

| Champ | Rôle | Exemple |
|---|---|---|
| `depart` | nombre au départ | `600` |
| `arrivee` | nombre à l'arrivée (plus petit) | `410` |
| `unite` | ce qu'on compte, au pluriel | `kits` |
| `libelle_depart`, `libelle_arrivee` | fin de phrase de la carte d'accueil : « **600** kits annoncés au départ · **410** remis aux élèves inscrits » | |
| `court_depart`, `court_arrivee` | étiquettes courtes de la cascade (20 caractères au plus) | `Kits annoncés` |
| `titre_cascade` | titre de la cascade du carnet | `Des 600 kits annoncés aux 410 remis` |

**La somme des champs `enigme:` des découvertes doit être égale à `depart − arrivee`**, sinon l'énigme ne se résout jamais (le contrôle le signale). Sans section `@enigme`, pas de jauge ni de cascade : la carte reste une exploration simple.

## Les lieux : les 12 emplacements de la carte

Les bâtiments sont dessinés sur la carte et ne bougent pas ; on choisit pour chaque découverte l'emplacement qui convient, et on peut **renommer** les emplacements dans `@lieux` (`emplacement: Nouveau nom`). Un emplacement non renommé garde son nom d'origine. Un emplacement sans découverte reste visible, sans point lumineux.

| Emplacement | À quoi il ressemble | Nom d'origine |
|---|---|---|
| `siege` | bureau en ville (le siège, la direction) | Siège de l'asso |
| `campus` | grand bâtiment à colonnes (campus, école, université) | Campus |
| `commerces` | rangée de boutiques | Commerces & pharmacie |
| `mairie` | bâtiment officiel à dôme (mairie, administration) | Mairie |
| `plateforme` | petit lieu d'accueil du public (guichet, stand, plateforme en ligne) | Plateforme de dons |
| `tri` | entrepôt (local de tri, stock, atelier) | Local de tri (asso) |
| `transport` | camion et quai (transporteur, livraison) | Transporteur |
| `port` | port avec grue et bateau (départ, expédition) | Port de départ |
| `douane` | poste-frontière (douane, contrôle) | Douane |
| `ecole` | école de l'autre côté de l'eau (bénéficiaire, partenaire) | École partenaire |
| `familles` | maisons (familles, habitants, usagers) | Familles |
| `fournisseur` | marché couvert (fournisseur local, achat sur place) | Marché local |

La carte raconte un trajet : du côté « départ » (siège, campus, commerces, mairie, plateforme, tri, transport, port) au côté « arrivée » (douane, école, familles, fournisseur), séparés par l'eau. Un sujet qui a un avant et un après, un amont et un aval, s'y prête bien. Garder des noms courts (25 caractères au plus).

## Une découverte

```markdown
## port-cartons
lieu: port
dimension: risque
nuance: deux fichiers
visible: pres
objet: planchette
enigme: 20
ecart: Cartons perdus

48 cartons sont partis de chez le transporteur, 46 ont été embarqués. Il manque 2 cartons, soit 20 kits.

### Rapprocher deux fichiers par le n° de carton

(blocs du panneau « i »)
```

- **Titre de section** (`## port-cartons`) : l'identifiant de la découverte, unique, en minuscules avec des tirets. Le changer remet à zéro la progression des élèves sur cette découverte.
- **Champs**, juste sous le titre, un par ligne :

| Champ | Obligatoire | Valeurs |
|---|---|---|
| `lieu` | oui | un des 12 emplacements |
| `dimension` | oui | un identifiant de `@dimensions` |
| `visible` | non (`moyen`) | `loin` : se voit toujours · `moyen` : à mi-distance · `pres` : seulement en s'approchant. Mettre en `loin` ce qui s'affiche (le discours officiel), en `pres` ce qui se cache (motivations peu avouables, risques) |
| `nuance` | non | petit mot affiché à côté de la dimension (`affichée`, `cachée`, `deux fichiers`…) |
| `objet` | non | petit objet 3D posé au sol près du bâtiment, qui signale l'indice : `cartons`, `cartonOuvert`, `registre`, `planchette`, `reserve`, `ecran`, `affiche`, `calendrier`, `liste`, `prix`, `bac`, `remorque`, `conteneur`, `enveloppe`, `appareil`, `telephone` |
| `enigme` | non | combien cette découverte explique de l'écart de l'énigme (nombre entier) |
| `ecart` | si `enigme` | étiquette courte de cet écart dans la cascade (20 caractères au plus) |
| `position` | non | `x, hauteur, z` pour placer le point à la main ; à omettre (placement automatique) |

- **Texte de la bulle** : le premier paragraphe sous les champs. **Une ou deux phrases**, c'est ce que l'élève voit en cliquant. Une citation d'acteur entre « » marche bien.
- **Panneau « i »** (facultatif, mais c'est là qu'est le cours) : une ligne `### Titre du panneau`, puis des blocs, dans l'ordre voulu.

### Les blocs du panneau « i »

**Paragraphe** : du texte, `**gras**` et `*italique*` permis.

**Tableau** : un tableau markdown, avec un titre `####` juste au-dessus (facultatif) et, juste en dessous, `surligne:` pour mettre des lignes en évidence (numéros de lignes du corps, à partir de 1) :

```markdown
#### Bordereau du transporteur (extrait)
| N° carton | Kits | Parti le |
|---|---|---|
| C-021 | 10 | 14/11 |
| C-022 | 10 | 14/11 |
surligne: 2
```
Les cellules qui sont des nombres (`1200`, `12,5`) sont alignées à droite et écrites avec des séparateurs de milliers. Pour garder un nombre comme texte, l'entourer de `` ` `` (`` `2024` ``).

**Formule ou procédure Excel** : un bloc de code `formule`, suivi d'un titre facultatif (sinon « Dans Excel ») :

````markdown
```formule La colonne « Embarqué le » du bordereau
=RECHERCHEX([@[N° carton]]; Colisage[N° carton]; Colisage[Embarqué le]; "introuvable")
```
````

**Chiffres clés** : une liste dont chaque ligne commence par un nombre en gras (2 à 4 lignes) :

```markdown
- **410** kits remis aux élèves inscrits
- **11,40 €** coût par kit remis
```

**Cascade de l'énigme** : la ligne `[[enigme]]` insère la cascade de l'énigme, qui se remplit au fil des découvertes.

**Graphique** : un bloc de code `graphique` suivi du type, contenant les données en **JSON**. Couleurs des séries : `s1`, `s2`, `s3` (les trois couleurs de la carte) et `neutre` (gris). Six types :

- `barresH`, barres horizontales, une série (classement, tranches d'un TCD) :
  ````markdown
  ```graphique barresH
  { "titre": "Nombre de cartons par tranche de poids", "items": [ { "label": "0 à 5 kg", "valeur": 6, "texte": "6 cartons · 90 €" }, { "label": "5 à 10 kg", "valeur": 30, "accent": true } ], "note": "Total : 48 cartons." }
  ```
  ````
  `texte` (étiquette affichée au bout de la barre) et `accent` (barre mise en avant) sont facultatifs ; `lw` règle la largeur des libellés (120 par défaut).
- `barres100`, barres empilées en % de chaque catégorie (« % du total de la colonne » d'un TCD) :
  ````markdown
  ```graphique barres100
  { "titre": "Usage de chaque article (en % des réponses)", "categories": ["Savon", "Cahier"], "segments": [ { "nom": "Utilisé", "couleur": "s1", "valeurs": [110, 95] }, { "nom": "Inutile", "couleur": "s2", "valeurs": [2, 5] } ] }
  ```
  ````
  Avec `"sansPremier": true`, le premier segment compte dans le total mais n'est pas dessiné (pour zoomer sur les parts faibles).
- `empile`, barres empilées en valeur, une barre par scénario, avec un total au-dessus : `categories`, `segments` (comme ci-dessus), `totaux` (une étiquette par barre), `note`.
- `evolution`, variations en % de part et d'autre de zéro : `items: [{ "label": "Kits remis", "pct": 7.9 }, …]`, `note`.
- `cascade`, verticale : `etapes: [{ "label": "Reçus", "valeur": 445, "total": true }, { "label": "En réserve", "valeur": -25 }, { "label": "Distribués", "valeur": 420, "total": true }]`.
- `cascadeH`, la même en horizontal, avec en plus `"inconnu": true` pour une étape encore cachée (barre grise « ? »).

Tous acceptent `titre` et `note` (texte sous le graphique). **Les nombres sont écrits sans espace ni symbole** (`2768`, pas `2 768 €`) ; les unités vont dans `titre`, `texte` ou `note`.

## Règles de rédaction

- **Une découverte = une idée.** La bulle donne l'idée en une ou deux phrases ; le panneau « i » donne le travail (tableau, formule, graphique) et la leçon à retenir.
- **Équilibrer** : environ 3 découvertes par lieu utilisé (5 au plus), 20 à 40 découvertes en tout, et à peu près autant dans chaque dimension.
- **Doser la visibilité** : un tiers `loin`, un tiers `moyen`, un tiers `pres`. Ce qui est caché dans la réalité est `pres`, avec un `objet` qui le signale.
- **Données fictives et cohérentes** : les chiffres d'un lieu à l'autre doivent se recouper (c'est ce que l'élève apprend à vérifier). Ne jamais présenter un chiffre inventé comme réel.
- **Pas de quiz** : la carte se découvre ; les questions viennent après, en classe.
- **Pas d'images, pas de liens** : uniquement du texte, des tableaux et les graphiques ci-dessus.

## Liens et partage

- `exploration-neon.html?src=https://…/mes-contenus.md` : ouvre la carte avec ce fichier (le prof le donne aux élèves). Le fichier doit être publié à une adresse lisible depuis une autre page (sur GitHub : l'adresse « raw »).
- Bouton **📦 SCORM** de la carte : le paquet emporte les contenus chargés.
- **Revenir aux contenus d'origine** : dans la fenêtre ✎ Contenus.
