---
format: explorer-lab
titre: Excel pour l’humanitaire
langue: fr
auteur: François Parlant
question: Où sont passés les 190 autres ?
---

Chaque lieu cache une **motivation**, un **risque** et des **données**. Tout ce que vous trouvez se range dans le carnet 📋.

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
siege: Siège de l’asso
campus: Campus
commerces: Commerces & pharmacie
mairie: Mairie
plateforme: Plateforme de dons
tri: Local de tri (asso)
transport: Transporteur
port: Port de départ
douane: Douane
ecole: École partenaire
familles: Familles
fournisseur: Marché local

## siege-noble
lieu: siege
dimension: motivation
nuance: affichée
visible: loin
position: 0, 6.2, 1

« Faire arriver l’aide… et pouvoir prouver aux donateurs qu’elle est arrivée. »

### Le classeur du siège : une table par étape, une clé pour les relier

Le siège ne voit rien directement : tout lui remonte par des fichiers. Chaque lieu de la carte en tient un.

#### Les tables du classeur
| Table | Tenue par | Clé commune |
|---|---|---|
| Journal des dons | Campus, commerces | n° de ligne |
| Stock et rebuts | Local de tri | article |
| Colisage | Local de tri | n° de carton |
| Bordereau d’expédition | Transporteur | n° de carton |
| Accusé de réception | École partenaire | n° de carton |
| Liste de distribution | École partenaire | n° de kit |
| Export des dons en ligne | Plateforme | n° de transaction |
| Relevé bancaire | Banque | n° de transaction |

Sans identifiant commun, pas de suivi : on sait qu’il manque des kits, jamais lesquels.

## siege-versions
lieu: siege
dimension: risque
nuance: trois versions
visible: pres
objet: ecran
position: 6, 3.4, 4.5

Sur l’ordinateur du bureau : trois fichiers « FINAL », trois totaux différents.

### Quel est le bon chiffre ?

#### Dans le dossier partagé
| Fichier | Modifié par | Le | Total de kits |
|---|---|---|---|
| Suivi_kits_FINAL.xlsx | Léa | 02/11 | 600 |
| Suivi_kits_FINAL2.xlsx | Tom | 08/11 | 560 |
| Suivi_kits_v3_bureau.xlsx | Inès | 20/11 | 480 |
surligne: 1

Les trois chiffres sont « vrais », mais à des étapes différentes : **annoncé**, **collecté**, **expédié**. Le danger, c’est de publier le premier quand on parle du dernier.

```formule La règle
Une seule table, une ligne par carton (ou par kit),
une colonne « Étape » : Collecté · Monté · Expédié · Reçu · Distribué.
Puis un TCD : lignes = Étape, valeurs = Nombre de kits.
```

## siege-tableau
lieu: siege
dimension: donnees
nuance: le tableau de bord
visible: moyen
position: -3, 5.8, -1.5

« Que montre-t-on aux donateurs et au bureau ? » Le tableau de bord se remplit à mesure de vos découvertes.

### Le tableau de bord du siège

[[enigme]]

- **410** kits remis aux élèves inscrits
- **11,40 €** coût par kit remis
- **68 %** des kits annoncés

#### Quel graphique pour quel indicateur ?
| Indicateur | Graphique conseillé |
|---|---|
| De l’annoncé au remis | cascade (comme ci-dessus) |
| Articles par point de collecte | barres triées |
| Part des rebuts par point | barres empilées à 100 % |
| Évolution par rapport à N-1 | barres d’évolution en % |
| Coût d’un kit selon le scénario | barres empilées par poste |
| Un seul chiffre clé | carte de chiffre, pas de graphique |

Pas de camembert au-delà de 5 parts, pas de double axe : un indicateur, une question, un graphique.

## campus-noble
lieu: campus
dimension: motivation
nuance: affichée
visible: loin
position: 3, 9.5, 4

« Un savon, un cahier : c’est facile, et ce sont des camarades qui le portent. »

### Ce que le siège suivra ici : le journal des dons

Chaque don est noté au moment où il est déposé. C’est la première table du classeur : tous les rapprochements partiront d’elle.

#### Journal des dons (extrait)
| Date | Point de collecte | Article | Catégorie | Qté | État |
|---|---|---|---|---|---|
| 03/10 | Hall A | Savon | Hygiène | 4 | Neuf |
| 03/10 | Cafétéria | Cahier 96 p. | Scolaire | 2 | Entamé |
| 04/10 | BDE | Dentifrice | Hygiène | 3 | Neuf |
| 04/10 | Bibliothèque | Stylos (lot) | Scolaire | 5 | Neuf |
| 05/10 | Pharmacie | Brosse à dents | Hygiène | 12 | Neuf |

- **3 000** articles saisis
- **600** kits annoncés (5 articles par kit)

## campus-sombre
lieu: campus
dimension: motivation
nuance: cachée
visible: pres
objet: affiche
position: -9, 4.6, 6

Sur l’affiche, en petit : « 20 heures validées pour le certificat d’engagement ». On s’inscrit… on ne vient pas toujours.

### Heures inscrites, heures faites

```graphique barresH
{ "titre": "Heures de bénévolat réellement faites, par semaine", "lw": 110, "items": [ { "label": "Semaine 1", "valeur": 62, "texte": "62 h sur 80 inscrites" }, { "label": "Semaine 2", "valeur": 58, "texte": "58 h sur 80" }, { "label": "Semaine 3", "valeur": 70, "texte": "70 h sur 84" }, { "label": "Sem. 4 (partiels)", "valeur": 21, "texte": "21 h sur 76", "accent": true }, { "label": "Sem. 5 (partiels)", "valeur": 18, "texte": "18 h sur 72", "accent": true }, { "label": "Semaine 6", "valeur": 55, "texte": "55 h sur 70" } ], "note": "En orange : les semaines d’examens." }
```

```formule Dans Excel
Planning des bénévoles : une ligne par créneau
(Semaine, Bénévole, Heures, Présent oui/non)
TCD : lignes = Semaine · valeurs = Somme de Heures · filtre Présent = oui
```

Rien de honteux à vouloir valider des heures. Mais le planning ne vaut que s’il note la présence, pas seulement l’inscription.

## campus-doublons
lieu: campus
dimension: donnees
nuance: le journal
visible: pres
objet: registre
enigme: 40
ecart: Saisis deux fois
position: 2, 2.6, 8

Dans le journal des dons, 200 lignes reviennent deux fois : l’annonce de 600 kits en compte 40 de trop.

### Combien a-t-on vraiment collecté, et où ?

#### Journal des dons : deux bénévoles ont saisi le même bac
| Date | Point | Article | Qté | Saisi par |
|---|---|---|---|---|
| 17/10 | BDE | Savon | 30 | Tom |
| 17/10 | BDE | Savon | 30 | Léa |
| 17/10 | BDE | Cahier 96 p. | 20 | Tom |
| 18/10 | Hall A | Dentifrice | 25 | Inès |
surligne: 1, 2

```graphique barresH
{ "titre": "Articles réellement collectés, par point (doublons retirés)", "items": [ { "label": "Pharmacie", "valeur": 900 }, { "label": "Hall A", "valeur": 650 }, { "label": "Cafétéria", "valeur": 500 }, { "label": "BDE", "valeur": 450 }, { "label": "Bibliothèque", "valeur": 300 } ], "note": "Total : 2 800 articles, soit 560 kits. Les doublons venaient du BDE (150) et du Hall A (50)." }
```

```formule Repérer les doublons, puis compter
Colonne Clé :      =[@Date]&[@Point]&[@Article]&[@Qté]
Colonne Doublon : =NB.SI([Clé]; [@Clé])>1
TCD : lignes = Point · valeurs = Somme de Qté
```

Attention : deux lignes identiques ne sont pas toujours un doublon. On vérifie avec la personne qui a saisi avant de supprimer.

## commerces-noble
lieu: commerces
dimension: motivation
nuance: affichée
visible: loin
position: -4, 5.6, 0

« On aide le quartier, et on soutient les jeunes du campus. »

### Les conventions de partenariat

#### Ce que chacun donne, et ce qu’on lui a promis
| Commerce | Don | Contrepartie promise | Faite ? |
|---|---|---|---|
| Pharmacie | 900 articles d’hygiène | Remerciement sur Instagram | oui |
| Supérette | Savons à prix coûtant | Affiche « point de collecte » | oui |
| Papeterie | Remise sur les cahiers | Logo sur l’affiche | non |
| Boulangerie | Goûter des bénévoles | Logo sur l’affiche | non |
surligne: 3, 4

L’argumentaire, c’est la visibilité locale. Une contrepartie oubliée, et le partenaire ne revient pas l’an prochain.

## commerces-sombre
lieu: commerces
dimension: motivation
nuance: cachée
visible: pres
objet: cartons
position: -2, 3.2, -7.5

Derrière la pharmacie : donner, c’est aussi écouler des produits proches de leur date limite.

### Ce que montrent les chiffres du tri

Sur les **900 articles** donnés par la pharmacie, **50** ont été rejetés au tri, dont **45** parce qu’ils étaient périmés.

```graphique barresH
{ "titre": "Rejets de la pharmacie, par motif (en articles)", "items": [ { "label": "Périmé", "valeur": 45 }, { "label": "Inadapté", "valeur": 5 }, { "label": "Entamé", "valeur": 0 } ] }
```

Ce n’est pas forcément malhonnête : le don reste utile. Mais le tri a un coût. On peut fixer une règle simple, par exemple « pas de produit à moins de 6 mois de sa date limite ».

## commerces-part
lieu: commerces
dimension: donnees
nuance: une question
visible: moyen
position: 4, 5.6, 1

« Qui a le plus donné ? Qui faut-il remercier en premier ? »

### Répondre avec le % du total général

```graphique barresH
{ "titre": "Valeur estimée des dons, par commerce", "items": [ { "label": "Pharmacie", "valeur": 1260, "texte": "1 260 € · 46,7 %" }, { "label": "Supérette", "valeur": 780, "texte": "780 € · 28,9 %" }, { "label": "Papeterie", "valeur": 540, "texte": "540 € · 20,0 %" }, { "label": "Boulangerie", "valeur": 120, "texte": "120 € · 4,4 %" } ], "note": "Total : 2 700 €. Barres triées de la plus grande à la plus petite." }
```

```formule Dans Excel
TCD : lignes = Commerce · valeurs = Somme de Valeur estimée
Ajouter une 2e fois Valeur estimée
   → Afficher les valeurs → « % du total général »
Trier par valeur décroissante
```

La valeur est estimée par le commerçant lui-même. Si elle sert à un reçu fiscal, elle doit être justifiée : à vérifier avant de l’écrire.

## mairie-noble
lieu: mairie
dimension: motivation
nuance: affichée
visible: loin
position: 3.5, 7, -2

« Une action visible pour la jeunesse de la commune. Je vous prête la salle, mais je veux le logo de la mairie sur l’affiche. »

### Ce que la mairie attend en échange

#### Suivi de la subvention
| Élément | Valeur |
|---|---|
| Montant demandé | 1 500 € |
| Montant accordé | 1 200 € |
| Conditions | logo sur l’affiche, photo de la remise |
| Compte rendu d’utilisation | avant le 31/01 |
| Si pas de compte rendu | subvention à rembourser |

Une petite somme, mais un projet « présentable » pour la politique jeunesse de la commune : les deux y gagnent.

## mairie-question
lieu: mairie
dimension: donnees
nuance: une question
visible: moyen
position: 0, 7.5, 3

« Pour renouveler la subvention : avez-vous fait mieux que l’an dernier ? »

### Répondre avec une évolution en %

#### Les deux années côte à côte
| Indicateur | Année N-1 | Année N | Évolution |
|---|---|---|---|
| Kits remis aux élèves | `380` | `410` | +7,9 % |
| Bénévoles actifs | `22` | `31` | +40,9 % |
| Subvention de la mairie | 1 500 € | 1 200 € | −20,0 % |
| Coût par kit remis | 9,80 € | 11,40 € | +16,3 % |

```graphique evolution
{ "titre": "Évolution entre N-1 et N", "items": [ { "label": "Kits remis", "pct": 7.9 }, { "label": "Bénévoles", "pct": 40.9 }, { "label": "Subvention", "pct": -20 }, { "label": "Coût par kit", "pct": 16.3 } ], "note": "La couleur indique le sens de la variation, pas si c’est bien ou mal : un coût qui monte est une hausse." }
```

```formule Dans Excel
TCD → Afficher les valeurs → « Différence en % par rapport à »
   champ de base : Année · élément : (précédent)
Ou en formule : =(N − N-1) / N-1
```

Plus de kits et plus de bénévoles, mais chaque kit coûte plus cher et l’aide baisse : la réponse honnête n’est ni « oui » ni « non ».

## mairie-tresorerie
lieu: mairie
dimension: risque
nuance: le calendrier
visible: pres
objet: calendrier
position: -8, 4.6, 4

Au tableau d’affichage : la subvention sera versée le 10/12. Le transport, lui, se paie le 12/11.

### Un trou de trésorerie, et une échéance à ne pas rater

#### Entrées et sorties d’argent, dans l’ordre des dates
| Date | Opération | Montant | Solde |
|---|---|---|---|
| 01/11 | Solde de départ |  | 2 300 € |
| 05/11 | Achats complémentaires | −926 € | 1 374 € |
| 12/11 | Transporteur | −1 248 € | 126 € |
| 24/11 | Port (manutention et stockage) | −670 € | −544 € |
| 10/12 | Subvention de la mairie | +1 200 € | 656 € |
surligne: 3, 4

Pendant 16 jours, le compte est à découvert : quelqu’un du bureau avance l’argent. Et si le compte rendu n’est pas rendu le 31/01, la subvention est à rembourser.

```formule Une alerte de date dans Excel
Jours restants : =[@Échéance] - AUJOURDHUI()
Alerte :         =SI([@[Jours restants]]<15; "À faire !"; "")
+ mise en forme conditionnelle sur la colonne Alerte
```

## plateforme-noble
lieu: plateforme
dimension: motivation
nuance: affichée
visible: loin
position: 0, 8.5, 0

« Donner en deux clics, même de loin : les familles, les anciens élèves. »

### L’argent en ligne

- **86** dons en ligne
- **2 150 €** donnés
- **25 €** don médian

Simple, rapide, partageable sur les réseaux : c’est ce qui fait venir des donateurs qui ne passeront jamais au campus. La plateforme garde une partie de chaque don pour ses frais.

## plateforme-pourboire
lieu: plateforme
dimension: risque
nuance: le « pourboire »
visible: pres
objet: telephone
position: 4, 3.6, 3

À chaque don, l’écran propose d’ajouter 12 % de « pourboire »… pour la plateforme, pas pour le projet.

### Ce que paie le donateur, ce que reçoit l’association

#### Un don de 25 €
|  | Montant |
|---|---|
| Payé par le donateur (don + pourboire) | 28,00 € |
| Pourboire, gardé par la plateforme | 3,00 € |
| Frais de transaction (8 %) | 2,00 € |
| Reçu par l’association | 23,00 € |

- **258 €** de pourboires payés par les donateurs
- **172 €** de frais
- **1 978 €** nets pour l’association

Beaucoup de donateurs croient que le pourboire va au projet. Le dire clairement sur la page de collecte fait partie du respect des donateurs.

## plateforme-rapprochement
lieu: plateforme
dimension: donnees
nuance: deux fichiers
visible: moyen
position: -3, 5.2, 1.5

« L’argent annoncé est-il bien arrivé sur le compte ? » 1 978 € annoncés, 1 838 € sur le relevé.

### Rapprocher l’export de la plateforme et le relevé bancaire

#### Export de la plateforme (extrait)
| N° transaction | Date | Net | Sur le relevé ? |
|---|---|---|---|
| TR-4471 | 14/11 | 23,00 € | 18/11 |
| TR-4472 | 14/11 | 46,00 € | 18/11 |
| TR-4498 | 29/11 | 92,00 € | non trouvé |
| TR-4499 | 30/11 | 48,00 € | non trouvé |
surligne: 3, 4

```formule La colonne « Sur le relevé ? »
=RECHERCHEX([@[N° transaction]]; Relevé[Référence]; Relevé[Date]; "non trouvé")
```

Les 140 € « non trouvés » ne sont pas perdus : la plateforme reverse les dons par paquets, une fois par mois. Le rapprochement dit **lesquels** attendre, et à partir de quand s’inquiéter.

## tri-noble
lieu: tri
dimension: motivation
nuance: affichée
visible: loin
position: 0, 7.6, 0

« Transformer un tas de dons en kits utiles et dignes. Et on voit le projet avancer. »

### La nomenclature : ce qu’est un kit

#### Un kit = 5 articles
| Article | Qté par kit | Catégorie |
|---|---|---|
| Savon | 1 | Hygiène |
| Brosse à dents | 1 | Hygiène |
| Dentifrice | 1 | Hygiène |
| Cahier 96 p. | 1 | Scolaire |
| Stylos (lot) | 1 | Scolaire |

C’est cette table qui permet de passer des **articles** (ce qu’on collecte) aux **kits** (ce qu’on promet).

## tri-rebuts
lieu: tri
dimension: donnees
nuance: un registre
visible: pres
objet: registre
enigme: 55
ecart: Dons inutilisables
position: 0, 2.6, 5

Le registre du tri : 275 articles rejetés, l’équivalent de 55 kits.

### D’où viennent les dons inutilisables ?

```graphique barres100
{ "titre": "Part des articles rejetés, par motif (en % des articles de chaque point)", "categories": [ "Hall A", "Cafétéria", "BDE", "Bibliothèque", "Pharmacie" ], "segments": [ { "nom": "Accepté", "couleur": "neutre", "valeurs": [ 625, 395, 368, 287, 850 ] }, { "nom": "Périmé", "couleur": "s1", "valeurs": [ 8, 40, 22, 5, 45 ] }, { "nom": "Entamé", "couleur": "s2", "valeurs": [ 10, 45, 40, 5, 0 ] }, { "nom": "Inadapté", "couleur": "s3", "valeurs": [ 7, 20, 20, 3, 5 ] } ], "sansPremier": true, "note": "Les articles acceptés (le reste, jusqu’à 100 %) ne sont pas dessinés." }
```

```formule Dans Excel
TCD : lignes = Motif · colonnes = Point de collecte
     valeurs = Nombre d’articles
Afficher les valeurs → « % du total de la colonne »
```

À la cafétéria et au BDE, près d’un article sur cinq part au rebut : ce sont les bacs sans surveillance. Le tri révèle ce que la collecte ne montrait pas.

## tri-incomplets
lieu: tri
dimension: risque
nuance: l’article qui manque
visible: pres
objet: bac
enigme: 25
ecart: Kits incomplets
position: -7, 2.4, 3

Le bac des brosses à dents est vide : 25 kits ne peuvent pas être montés.

### L’article limitant

```graphique barresH
{ "titre": "Kits possibles avec le stock de chaque article", "items": [ { "label": "Savon", "valeur": 525 }, { "label": "Dentifrice", "valeur": 515 }, { "label": "Cahier 96 p.", "valeur": 505 }, { "label": "Stylos (lot)", "valeur": 500 }, { "label": "Brosse à dents", "valeur": 480, "accent": true } ], "note": "2 525 articles acceptés, de quoi faire 505 kits en moyenne. Mais un kit sans brosse à dents n’est pas un kit : on en monte 480." }
```

```formule Dans Excel
Kits possibles : =ENT([@Stock] / [@[Qté par kit]])
Kits montables : =MIN(Stock[Kits possibles])
Article limitant : =RECHERCHEX(MIN(Stock[Kits possibles]); Stock[Kits possibles]; Stock[Article])
```

Une collecte « au hasard » donne toujours trop de savons et pas assez de brosses. Suivre ce calcul pendant la collecte permet de demander ce qui manque.

## transport-noble
lieu: transport
dimension: motivation
nuance: affichée
visible: loin
position: 3, 5.4, 0

« Mettre nos camions au service d’une cause : on vous fait un tarif solidaire, −40 %. »

### Le devis du transporteur

- **48** cartons à transporter
- **−40 %** tarif solidaire
- **1 248 €** facturés

Pour le transporteur, c’est aussi une image : son logo sur la page du projet, un nouveau type de client.

## transport-sombre
lieu: transport
dimension: motivation
nuance: cachée
visible: pres
objet: remorque
position: 7, 3, -2

La remorque partait à moitié vide de toute façon. Et en bas du devis : « tarif solidaire valable jusqu’au 31/12 ».

### Ce que coûtera l’envoi l’an prochain

#### Prix par carton, selon le poids
| Tranche de poids | Tarif public | Tarif solidaire |
|---|---|---|
| 0 à 5 kg | 25 € | 15 € |
| 5 à 10 kg | 40 € | 24 € |
| 10 à 15 kg | 57 € | 34 € |
| 15 à 20 kg | 73 € | 44 € |

- **1 248 €** cette année
- **2 082 €** au tarif public
- **+834 €** à trouver l’an prochain

Remplir des capacités vides avec un client « solidaire », c’est une bonne affaire pour les deux. Il faut juste le savoir pour le budget suivant.

## transport-tranches
lieu: transport
dimension: donnees
nuance: une question
visible: moyen
position: -2, 6.8, -7

« Combien coûte l’envoi selon le poids des cartons ? »

### Un TCD par tranches de poids

```graphique barresH
{ "titre": "Nombre de cartons par tranche de poids", "items": [ { "label": "0 à 5 kg", "valeur": 6, "texte": "6 cartons · 90 €" }, { "label": "5 à 10 kg", "valeur": 30, "texte": "30 cartons · 720 €" }, { "label": "10 à 15 kg", "valeur": 9, "texte": "9 cartons · 306 €" }, { "label": "15 à 20 kg", "valeur": 3, "texte": "3 cartons · 132 €" } ], "note": "Total : 48 cartons, 1 248 €." }
```

```formule Dans Excel
TCD : lignes = Poids (kg)
Clic droit sur une valeur de Poids → Grouper
   Début 0 · Fin 20 · Par 5
Valeurs = Nombre de cartons, Somme de Coût
```

Les 12 cartons de plus de 10 kg coûtent plus d’un tiers du transport. Mieux équilibrer les cartons au tri ferait baisser la facture.

## port-noble
lieu: port
dimension: motivation
nuance: affichée
visible: loin
position: -4, 6.6, -3

« Faire passer l’aide, c’est notre métier. Et une association, c’est un client simple. »

### Les papiers qui accompagnent les cartons

#### Documents d’expédition
| Document | Ce qu’il dit | Clé |
|---|---|---|
| Bordereau du transporteur | les cartons partis du dépôt | n° de carton |
| Liste de colisage | ce que contient chaque carton | n° de carton |
| Connaissement | ce qui est monté sur le bateau | n° de conteneur |
| Facture pro forma | la valeur déclarée pour la douane | n° de carton |

Quatre papiers, une même clé : le n° de carton. C’est lui qui permettra de savoir où un carton s’est perdu.

## port-cartons
lieu: port
dimension: risque
nuance: deux fichiers
visible: pres
objet: planchette
enigme: 20
ecart: Cartons perdus
position: 3, 2.4, 1

48 cartons sont partis de chez le transporteur, 46 ont été embarqués. Il manque 2 cartons, soit 20 kits.

### Rapprocher deux fichiers par le n° de carton

#### Bordereau du transporteur (extrait)
| N° carton | Kits | Parti le | Embarqué le |
|---|---|---|---|
| C-015 | 10 | 12/11 | 14/11 |
| C-016 | 10 | 12/11 | 14/11 |
| C-017 | 10 | 12/11 | introuvable |
| C-018 | 10 | 12/11 | 14/11 |
| C-030 | 10 | 13/11 | 15/11 |
| C-031 | 10 | 13/11 | introuvable |
| C-032 | 10 | 13/11 | 15/11 |
surligne: 3, 6

#### Liste de colisage du port (extrait)
| N° carton | Embarqué le | Conteneur |
|---|---|---|
| C-015 | 14/11 | MSKU 41 |
| C-016 | 14/11 | MSKU 41 |
| C-018 | 14/11 | MSKU 41 |
| C-030 | 15/11 | MSKU 41 |
| C-032 | 15/11 | MSKU 41 |

```formule La colonne « Embarqué le » du bordereau
=RECHERCHEX([@[N° carton]]; Colisage[N° carton]; Colisage[Embarqué le]; "introuvable")
```

Le n° de carton est la clé commune aux deux fichiers. Sans lui, on saurait qu’il manque 20 kits, mais ni lesquels ni où les chercher.

## port-attente
lieu: port
dimension: donnees
nuance: le conteneur
visible: pres
objet: conteneur
position: -7, 4, 5

Le conteneur attend sur le quai depuis 9 jours. Le stockage se paie à la journée.

### Un calcul simple sur des dates

#### Le conteneur MSKU 41
| Étape | Date |
|---|---|
| Conteneur rempli | 15/11 |
| Départ du bateau prévu | 18/11 |
| Départ réel | 24/11 |

- **9 jours** à quai
- **30 €** par jour de stockage
- **270 €** non prévus au budget

```formule Dans Excel
Jours à quai : =[@[Départ réel]] - [@[Conteneur rempli]]
Coût :          =[@[Jours à quai]] * 30
(une date est un nombre : la soustraction donne des jours)
```

## douane-noble
lieu: douane
dimension: motivation
nuance: sa mission
visible: loin
position: 0, 5, 0

« Notre mission, c’est de contrôler ce qui entre. Un dossier propre passe vite. »

### Ce que la douane regarde

#### La déclaration, carton par carton
| Champ | Exemple |
|---|---|
| N° de carton | C-024 |
| Contenu | 10 kits hygiène et école |
| Valeur déclarée | 62 € |
| Produits réglementés | aucun |

La douane n’a pas de « motivation » militante : elle applique des règles, qui changent d’un pays à l’autre. Les règles réelles sont à vérifier pour le pays de destination.

## douane-medicaments
lieu: douane
dimension: risque
nuance: un carton ouvert
visible: pres
objet: cartonOuvert
enigme: 15
ecart: Retirés en douane
position: -2, 2.6, -4.5

Un donateur avait glissé des boîtes de médicaments dans 15 trousses : la douane retire les 15 kits.

### Combien de temps reste-t-on bloqué, selon le contenu ?

```graphique barresH
{ "titre": "Jours de blocage en douane, par contenu des cartons (moyenne)", "lw": 150, "items": [ { "label": "Scolaire seulement", "valeur": 2, "texte": "2 j (max 4)" }, { "label": "Hygiène", "valeur": 6, "texte": "6 j (max 11)" }, { "label": "Hygiène + liquides", "valeur": 9, "texte": "9 j (max 16)" }, { "label": "Avec médicaments", "valeur": 21, "texte": "21 j, puis retirés", "accent": true } ] }
```

```formule Dans Excel
TCD : lignes = Contenu · valeurs = Jours de blocage
   → Paramètres des champs de valeurs → Moyenne
   ajouter une 2e fois Jours de blocage → Max
```

Un seul produit réglementé bloque tout un carton. La règle à donner aux donateurs : **pas de médicaments, pas de liquides**.

## douane-facilitation
lieu: douane
dimension: risque
nuance: sans reçu
visible: pres
objet: enveloppe
position: 3, 2.2, -4

Dans les dépenses : « frais de facilitation, 80 € ». Pas de reçu.

### Une dépense sans justificatif

#### Journal des dépenses (extrait)
| Date | Libellé | Montant | Justificatif |
|---|---|---|---|
| 26/11 | Droits de douane | 530 € | quittance n° 8812 |
| 26/11 | Transport port → école | 150 € | facture |
| 27/11 | Frais de facilitation | 80 € |  |
surligne: 3

```formule Trouver les dépenses sans justificatif
Filtre sur Justificatif → (Vides)
ou : =NB.SI.ENS(Dépenses[Justificatif]; "")
```

On ne sait pas ce que c’est : un frais légal mal nommé, un pourboire, une demande de corruption. La règle à se donner : pas de paiement sans reçu, et sinon l’écrire et le signaler au bureau.

## ecole-noble
lieu: ecole
dimension: motivation
nuance: affichée
visible: loin
position: 0, 11, 0

« Équiper nos élèves pour la rentrée : ici, beaucoup de familles ne peuvent pas acheter un cahier. »

### L’accusé de réception

#### Ce que l’école déclare avoir reçu
|  | Attendu | Reçu |
|---|---|---|
| Cartons | 46 | 46 |
| Kits | 460 | 445 |
| Cartons ouverts | 0 | 2 |

Pour l’école, c’est un partenariat qui donne de la légitimité auprès des familles. Pour l’association, c’est le maillon le moins contrôlable : tout repose sur la confiance… et sur deux listes.

## ecole-reserve
lieu: ecole
dimension: risque
nuance: la réserve
visible: pres
objet: reserve
enigme: 25
ecart: Restés en réserve
position: -7, 4.2, -6

Dans la réserve, des cartons jamais ouverts : 25 kits reçus, mais pas distribués.

### Reçu ne veut pas dire distribué

```graphique cascade
{ "titre": "Du reçu au distribué (en kits)", "etapes": [ { "label": "Reçus", "valeur": 445, "total": true }, { "label": "En réserve", "valeur": -25 }, { "label": "Distribués", "valeur": 420, "total": true } ] }
```

```formule Rapprocher l’accusé de réception et la liste de distribution
=RECHERCHEX([@[N° kit]]; Distribution[N° kit]; Distribution[Remis le]; "non distribué")
```

Les « non distribué » donnent les n° de kits restés dans la réserve. Pourquoi ? Une distribution prévue plus tard, un stock gardé pour d’autres usages… La liste ne le dit pas : il faut le demander au partenaire.

## ecole-horsliste
lieu: ecole
dimension: risque
nuance: deux listes
visible: pres
objet: liste
enigme: 10
ecart: Remis hors liste
position: 7, 4.6, 6

Sur la liste de distribution, 10 enfants ne figurent pas sur la liste des inscrits.

### Distribués, mais à qui ?

#### Liste de distribution (extrait)
| N° kit | Élève | Classe | Inscrit ? |
|---|---|---|---|
| K-0311 | Élève 112 | CE2 | CE2 |
| K-0312 | Élève 113 | CE2 | CE2 |
| K-0313 | Élève 507 | — | absent de la liste |
| K-0314 | Élève 114 | CM1 | CM1 |
| K-0315 | Élève 508 | — | absent de la liste |
surligne: 3, 5

```formule La colonne « Inscrit ? »
=RECHERCHEX([@Élève]; Inscrits[Élève]; Inscrits[Classe]; "absent de la liste")
```

On ne conclut pas trop vite : des frères et sœurs ? des enfants arrivés après la rentrée ? le réseau du responsable ? Le fichier pose la question, c’est au partenaire d’y répondre.

## familles-noble
lieu: familles
dimension: motivation
nuance: affichée
visible: loin
position: 0, 6, 1

« Un kit utile, remis avec respect. Pas une photo de “personnes reconnaissantes”. »

### La seule donnée qui dit si le projet a servi

Toutes les autres tables disent si le projet a été **fait**. Seule l’enquête auprès des familles dit s’il a **servi**.

#### Enquête d’usage : 3 questions par article
| Question | Réponses possibles |
|---|---|
| L’article a-t-il été utilisé ? | Utilisé · Inutile · Revendu ou échangé |
| Pourquoi inutile ? | déjà équipé · pas adapté · autre |
| Qu’est-ce qui manquait ? | texte libre |

## familles-usage
lieu: familles
dimension: donnees
nuance: l’enquête
visible: pres
objet: planchette
position: 6, 2.4, 4

« Quels articles du kit servent vraiment ? » 120 familles ont répondu.

### Répondre avec le % des lignes

```graphique barres100
{ "titre": "Usage de chaque article du kit (en % des réponses)", "categories": [ "Savon", "Brosse", "Dentifrice", "Cahier", "Stylos" ], "segments": [ { "nom": "Utilisé", "couleur": "s1", "valeurs": [ 110, 112, 100, 95, 60 ] }, { "nom": "Inutile", "couleur": "s2", "valeurs": [ 2, 3, 5, 5, 40 ] }, { "nom": "Revendu ou échangé", "couleur": "s3", "valeurs": [ 8, 5, 15, 20, 20 ] } ], "note": "Au-dessus de chaque barre : la part « Utilisé ». Les stylos servent à un enfant sur deux : beaucoup en avaient déjà." }
```

```formule Dans Excel
TCD : lignes = Article · colonnes = Usage
     valeurs = Nombre de réponses
Afficher les valeurs → « % du total de la ligne »
```

Revendre un cahier pour acheter de l’huile n’est pas une « faute » : c’est une stratégie de survie. Le chiffre dit surtout ce qu’il faudrait mettre dans le kit.

## familles-photo
lieu: familles
dimension: risque
nuance: les photos
visible: pres
objet: appareil
position: -6, 3.4, -4

Sur les 12 photos de remise envoyées par l’école, on reconnaît toujours les 4 mêmes enfants.

### Une photo n’est pas une preuve

- **12** photos reçues
- **4** enfants différents
- **420** kits déclarés distribués

Deux risques à la fois : une **preuve fragile** (les photos ne prouvent pas 420 remises) et une **mise en scène** qui peut humilier les enfants. Une liste signée, rapprochée de la liste des inscrits, prouve davantage, sans visage.

## fournisseur-noble
lieu: fournisseur
dimension: motivation
nuance: affichée
visible: loin
position: 0, 5.4, 0

« Des produits adaptés au climat et aux habitudes d’ici, et l’économie locale qui travaille. »

### Acheter sur place : le prix d’un kit

#### Prix au marché local
| Article | Prix |
|---|---|
| Savon | 0,90 € |
| Brosse à dents | 0,60 € |
| Dentifrice | 1,40 € |
| Cahier 96 p. | 1,80 € |
| Stylos (lot) | 1,50 € |
| Kit complet | 6,20 € |

Pas de transport, pas de douane, des marques que les familles connaissent. C’est l’alternative que personne ne pose au départ.

## fournisseur-scenarios
lieu: fournisseur
dimension: donnees
nuance: une question
visible: moyen
position: 0, 5.4, -4

« Envoyer des kits ou les acheter sur place : combien coûte un kit remis ? »

### Deux scénarios, poste par poste

```graphique empile
{ "titre": "Coût total pour 410 kits remis, par poste", "categories": [ "Collecter et envoyer", "Acheter sur place" ], "segments": [ { "nom": "Achats", "couleur": "s1", "valeurs": [ 926, 2542 ] }, { "nom": "Tri, emballage, transport", "couleur": "s2", "valeurs": [ 1668, 150 ] }, { "nom": "Port, douane, assurance", "couleur": "s3", "valeurs": [ 2080, 76 ] } ], "totaux": [ "4 674 € · 11,40 € / kit", "2 768 € · 6,75 € / kit" ], "note": "Envoyer : achats complémentaires 926 €, tri et emballage 420 €, transport 1 248 €, port 670 €, douane 610 €, assurance 800 €. Sur place : 410 kits à 6,20 €, transport local 150 €, frais de virement 76 €." }
```

```formule Dans Excel
Une ligne par poste, une colonne par scénario
Total :          =SOMME(Envoyer[Montant])
Coût par kit :   =[@Total] / Kits_remis
Graphique : histogramme empilé, une barre par scénario
```

Acheter sur place coûte presque deux fois moins cher par kit. Mais la collecte crée aussi de l’engagement sur le campus, qui n’a pas de prix dans ce tableau. C’est le débat de fin.

## fournisseur-prix
lieu: fournisseur
dimension: risque
nuance: l’ardoise des prix
visible: pres
objet: prix
position: -6, 4.6, 4

Sur l’ardoise, les prix ont changé depuis que l’on sait qu’une association va acheter 410 kits.

### Quand l’acheteur arrive, les prix montent

```graphique evolution
{ "titre": "Évolution des prix depuis l’annonce de l’achat", "items": [ { "label": "Savon", "pct": 11.1 }, { "label": "Brosse", "pct": 16.7 }, { "label": "Dentifrice", "pct": 14.3 }, { "label": "Cahier", "pct": 22.2 }, { "label": "Stylos", "pct": 6.7 } ], "note": "Le kit passe de 6,20 € à 7,10 € (+14,5 %)." }
```

Même à 7,10 €, acheter sur place reste moins cher qu’envoyer. Mais il faut transférer l’argent (frais, confiance) et le projet est moins « visible » pour les donateurs : chaque scénario a ses risques.
