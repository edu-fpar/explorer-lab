---
format: explorer-lab
titre: Une banque alimentaire étudiante
langue: fr
auteur: Exemple court
question: Où sont passés les 80 colis manquants ?
---

Sur chaque lieu, un **acteur** à comprendre et un **chiffre** à vérifier. Tout ce que vous trouvez se range dans le carnet 📋.

## @dimensions
- acteur · 🧑 · Acteurs
- chiffre · 🔢 · Chiffres

## @enigme
depart: 300
arrivee: 220
unite: colis
libelle_depart: colis promis par les supermarchés
libelle_arrivee: distribués aux étudiants
court_depart: Colis promis
court_arrivee: Distribués
titre_cascade: Des 300 colis promis aux 220 distribués

## @lieux
campus: Épicerie solidaire
commerces: Supermarchés partenaires
tri: Chambre froide
familles: Résidences étudiantes

## supermarche-acteur
lieu: commerces
dimension: acteur
nuance: affichée
visible: loin

« Donner nos invendus, c'est bon pour notre image… et ça nous évite de payer leur destruction. »

### Ce que l'épicerie suit ici : les promesses de dons

Chaque supermarché annonce un nombre de colis par semaine. C'est la première table : la promesse, avant tout contrôle.

#### Promesses de la semaine
| Magasin | Colis promis |
|---|---|
| Centre | 140 |
| Gare | 90 |
| Zone sud | 70 |

## supermarche-chiffre
lieu: commerces
dimension: chiffre
visible: pres
objet: planchette
enigme: 50
ecart: Jamais livrés

300 colis promis, 250 livrés : le magasin Zone sud n'a rien envoyé depuis deux semaines.

### Rapprocher promesses et livraisons

```formule Colonne « Livré » de la table des promesses
=RECHERCHEX([@Magasin]; Livraisons[Magasin]; Livraisons[Colis]; 0)
```

- **300** colis promis
- **250** colis livrés

## froid-chiffre
lieu: tri
dimension: chiffre
visible: pres
objet: cartonOuvert
enigme: 30
ecart: Jetés (périmés)

30 colis jetés : la chaîne du froid a lâché un week-end.

### Combien de pertes, et pourquoi ?

```graphique barresH
{ "titre": "Colis jetés, par cause", "items": [ { "label": "Panne de froid", "valeur": 22, "accent": true }, { "label": "Date dépassée", "valeur": 8 } ], "note": "Total : 30 colis." }
```

[[enigme]]

## residence-acteur
lieu: familles
dimension: acteur
nuance: cachée
visible: moyen

« Venir à l'épicerie, tout le monde le voit. Certains préfèrent sauter un repas. »

### Ce que la carte ne montre pas

Les 220 colis distribués ne disent rien des étudiants qui ne viennent pas. Un questionnaire anonyme, envoyé à toutes les résidences, compte aussi ceux qui renoncent.
