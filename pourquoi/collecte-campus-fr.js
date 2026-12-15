/* Contenu du jeu « Le pourquoi » (v2 : actions, rounds, médailles) : du markdown dans une chaîne,
   pour que la page s'ouvre aussi en double-cliquant le fichier (sans serveur).

   Sections :
     ## @theme <clé>     une problématique, qui revient sur plusieurs cartes (titre:, fiches:)
     ## @bilan           texte court sous le bilan d'un round
     ## @round <n>       début d'un round (titre:, sous_titre:) ; les cartes qui suivent lui appartiennent
     ## <question>       une carte ; le titre est la situation, très courte

   Champs d'une carte (une ligne « clé: valeur » chacun) :
     theme      clé d'un @theme
     fiche      code de la fiche dans l'onglet « Le pourquoi » du classeur
     recto      visuel montré avec la question (facultatif)
     gauche     action de gauche : « Je … », quelques mots
     droite     action de droite : « Je … », quelques mots
     bon        gauche ou droite
     defendable oui si l'autre action se défend aussi
     verso      visuel de la réponse
     excel      nom de l'outil Excel, montré au verso
   Puis une seule ligne de texte : ce qu'il faut retenir.

   Visuels : « type | titre | élément | élément … ». Un élément « Libellé = valeur ».
   Fin d'élément « ! » = en rouge (erreur), « * » = mis en avant, « ✓ » = en vert.
     colonne  | En-tête | v1 | v2 !            une colonne de cellules
     tableau  | A ; B ; C | a ; b ; c | …      un petit tableau (cellules séparées par ;)
     liste    | En-tête | option | option | ? saisie   une cellule avec sa liste ouverte
     refus    | valeur tapée | message            le message d'erreur d'Excel
     barres   | Titre | Libellé = 12 | …       barres horizontales
     histo    | Titre | Libellé = 12 | …       colonnes verticales
     courbe   | Titre | Libellé = 12 | …       courbe
     secteurs | Titre | Libellé = 12 | …       graphique en secteurs
     anneau   | Titre | Libellé = 12 | …       graphique en anneau
     segment  | Titre | bouton | bouton * | …   un segment de TCD (« * » = bouton choisi)
     chiffre  | 32 | légende                   un grand chiffre
     formule  | =FORMULE | légende             la barre de formule
     fleche   | départ | arrivée | légende      ce que fait une formule : départ → arrivée

   Médailles : or à partir de 9 sur 10, argent à partir de 7, bronze à partir de 5.
   La coupe : une médaille dans chacun des rounds.
*/
window.POURQUOI_CONTENU = String.raw`---
titre: Quel outil pour quel problème ?
sous_titre: La grande collecte du campus
langue: fr
---

Un problème, deux actions. **Glisse la carte** du côté de ce que tu ferais. Au verso, l'image de la bonne réponse.

Trois rounds de 10 cartes : une médaille par round, la coupe quand tu as les trois.

## @theme saisie
titre: Empêcher l'erreur dès la saisie
fiches: A–D

## @theme source
titre: Un code, une table, une seule source
fiches: 1–2 · 3–4 · 5–6

## @theme param
titre: Ce qui peut changer va dans une cellule
fiches: 10 · 11

## @theme comparer
titre: Comparer ce qui est comparable
fiches: 7–8 · TCD 2 · TCD 4

## @theme cacher
titre: Un seul chiffre peut cacher la réalité
fiches: TCD 1 · TCD 3

## @theme public
titre: Le bon chiffre pour le bon public
fiches: 7–8 · 9 · TdB

## @bilan
Pour chaque piège où tu es tombé, ouvre la fiche indiquée dans l'onglet « Le pourquoi » du classeur.

## @round 1
titre: Saisir sans se piéger
sous_titre: Listes, codes et tables de référence

## Combien de bénévoles ont mangé à midi ?
theme: saisie
fiche: A–D
recto: colonne | Repas midi | oui | Oui | o | non | ouais | OUI | peut-être
gauche: J'accepte toutes les réponses
droite: Je limite à « oui » ou « non »
bon: droite
verso: barres | Repas du midi (TCD) | oui = 147 ✓ | non = 93
excel: Liste déroulante, puis TCD

Deux réponses possibles : le TCD compte tout seul, le coût des repas est juste.

## Le TCD voit trois lieux au lieu d'un.
theme: saisie
fiche: A–D
recto: tableau | Lieu ; Articles | Hall A ; 1 200 | hall A ; 214 ! | Hal A ; 94 ! | Cafétéria ; 1 657
gauche: Je fais choisir le lieu dans une liste
droite: Je corrige les fautes à la main
bon: gauche
verso: liste | Lieu de collecte | Hall A | Cafétéria | Bibliothèque | Local du BDE | Pharmacie du centre | Supérette Saint-Jean
excel: Validation des données › Liste

Si on choisit au lieu de taper, il n'y a plus de faute à corriger.

## Personne ne doit pouvoir taper « peut-être ».
theme: saisie
fiche: A–D
recto: liste | Repas midi | oui | non | ? peut-être
gauche: Je bloque la cellule sur oui / non
droite: Je préviens les bénévoles par mail
bon: gauche
verso: refus | peut-être | Cette valeur ne correspond pas à la liste : choisissez oui ou non.
excel: Validation des données › Liste

Un mail s'oublie. La cellule, elle, refuse à chaque fois.

## Combien de savons en tout ?
theme: source
fiche: 1–2
recto: colonne | Réf. stand | BDE-SAV | HAL-BRO | CAF-SAV | PHA-DEN | SUP-SAV
gauche: Je sépare lieu et article en deux colonnes
droite: Je cherche « SAV » à l'œil
bon: gauche
verso: tableau | Lieu ; Article | BDE ; SAV ✓ | HAL ; BRO | CAF ; SAV ✓ | PHA ; DEN | SUP ; SAV ✓
excel: GAUCHE et DROITE

Une information par colonne : le filtre ou le TCD compte les savons tout seul.

## Juliette Bernard se marie et devient Juliette Roux.
theme: source
fiche: 3–4
recto: colonne | Bénévole | BERNARD Juliette | BERNARD Juliette | BERNARD Juliette | … 13 lignes !
gauche: Je corrige ses 13 lignes
droite: Je mets un code bénévole et une table des noms
bon: droite
verso: tableau | Code ; Bénévole | B04 ; ROUX Juliette * | B05 ; GIRARD Aïcha | B06 ; DIOP Malik
excel: Table des bénévoles + RECHERCHEX

Le journal ne contient que B04 : on change son nom une fois, dans la table.

## MARTINEZ a tenu le stand. Lequel ?
theme: source
fiche: 3–4
recto: colonne | Bénévole | MARTINEZ ! | Martinez L. | MARTINEZ Tom | martinez !
gauche: Je tape le nom de famille
droite: Je donne un code à chaque bénévole
bon: droite
verso: tableau | Code ; Bénévole | B12 ; MARTINEZ Louis ✓ | B13 ; MARTINEZ Tom ✓
excel: Un code unique par personne

Deux personnes peuvent avoir le même nom. Jamais le même code.

## Que veut dire « HAL » ?
theme: source
fiche: 3–4
recto: colonne | Code lieu | HAL | CAF | HAL | PHA | BIB
gauche: Je tape le nom du lieu sur chaque ligne
droite: Je crée une table des lieux et je la consulte
bon: droite
verso: fleche | HAL | Hall A · Campus · MARTIN Hugo | tout vient de la table des lieux
excel: RECHERCHEX

On tape trois lettres ; le nom, le type et le responsable arrivent tout seuls.

## La Pharmacie du centre devient la Pharmacie du Parc.
theme: source
fiche: 3–4
recto: chiffre | 29 | permanences à la pharmacie dans le journal
gauche: Je change le nom dans la table des lieux
droite: Je remplace le nom dans les 29 lignes
bon: gauche
verso: tableau | Code ; Lieu | BDE ; Local du BDE | PHA ; Pharmacie du Parc * | SUP ; Supérette Saint-Jean
excel: Table des lieux + RECHERCHEX

Une cellule changée, 29 lignes à jour, et le bon nom sur la lettre de remerciement.

## Il faut le prix de chaque article.
theme: source
fiche: 9
recto: colonne | Article | Dentifrice | dentifrice | Dentifrice 75 ml ! | DENT !
gauche: Je tape le prix à côté de chaque ligne
droite: Je mets un code article et une table des prix
bon: droite
verso: tableau | Code ; Article ; Prix | SAV ; Savon ; 1,20 € | BRO ; Brosse à dents ; 1,50 € | DEN ; Dentifrice ; 2,10 € * | CAH ; Cahier ; 1,80 € | STY ; Stylos ; 2,50 €
excel: Table des articles + RECHERCHEX

Le prix est écrit une fois. S'il change, une seule cellule à modifier.

## Des lignes GEL bloquent le total.
theme: source
fiche: 5–6
recto: tableau | Article ; Valeur | Savon ; 1,20 € | GEL ; #N/A ! | Cahier ; 1,80 € | Total ; #N/A !
gauche: J'écris « Hors liste » à la place de l'erreur
droite: Je supprime les lignes GEL
bon: gauche
verso: tableau | Article ; Valeur | Savon ; 1,20 € | GEL ; Hors liste * | Cahier ; 1,80 € | Total ; 13 935 € ✓
excel: SI.NON.TROUVE

Le total marche, et le bureau voit encore les 120 articles hors liste.

## @round 2
titre: Calculer juste
sous_titre: Pourcentages, paramètres et valeurs

## Quel stand a le plus de mal avec les rebuts ?
theme: comparer
fiche: 7–8
recto: barres | Articles refusés | Local du BDE = 114 | Supérette = 80
gauche: Je désigne celui qui en a le plus
droite: Je calcule rebuts ÷ déposé
bon: droite
verso: barres | Taux de rebut | Local du BDE = 7,1 % | Supérette = 8,5 % !
excel: =Rebuts/Déposé, format %

Le BDE a reçu 1 603 articles, la supérette 939 : rapporté à sa taille, c'est la supérette.

## Gros stands, petits stands : qui trie mal ?
theme: comparer
fiche: 7–8
recto: anneau | Part de chaque stand dans les rebuts | Local du BDE = 114 | Hall A = 106 | Cafétéria = 95 | Supérette = 80 | Bibliothèque = 65 | Pharmacie = 56
gauche: Je calcule le taux de chaque stand
droite: Je garde cet anneau des rebuts en %
bon: gauche
verso: barres | Taux de rebut | Supérette = 8,5 % ! | Local du BDE = 7,1 % | Hall A = 6,6 % | Pharmacie = 5,9 % | Cafétéria = 5,4 % | Bibliothèque = 5,1 %
excel: =Rebuts/Déposé pour chaque stand

L'anneau montre la part du total : les gros stands gagnent toujours. Le taux compare enfin.

## La com veut annoncer le chiffre de la collecte.
theme: public
fiche: 7–8
recto: tableau | ; Articles | Déposés ; 8 137 | Rebuts ; 516 ! | Retenus ; 7 621
gauche: J'annonce 8 137 articles déposés
droite: J'annonce 7 621 articles retenus
bon: droite
verso: chiffre | 7 621 | articles vraiment utilisables pour les kits
excel: Retenus = Déposé − Rebuts

Les élèves reçoivent le retenu, pas le déposé.

## Le repas du midi passe de 8 € à 9 €.
theme: param
fiche: 11
recto: formule | =SI(G5="oui";8;0) | la même formule sur 240 lignes
gauche: Je refais tous les calculs
droite: Je nomme une cellule PrixMidi
bon: droite
verso: formule | =SI(G5="oui";PrixMidi;0) | PrixMidi = 9 € : tout se recalcule
excel: Nommer une cellule

Un prix, une cellule.

## Le nouveau trésorier ne comprend pas ce 8 et ce 10.
theme: param
fiche: 11
recto: formule | =SI(G5="oui";8;0)+SI(H5="oui";10;0) | coût des repas d'une permanence
gauche: Je mets des noms dans la formule
droite: Je lui explique à l'oral
bon: gauche
verso: formule | =SI(G5="oui";PrixMidi;0)+SI(H5="oui";PrixSoir;0) | total des repas : 2 176 €
excel: Nommer les cellules de prix

Avec des noms, la formule se lit comme une phrase, même l'an prochain.

## La mairie : « Votre collecte, ça représente quoi ? »
theme: public
fiche: 9
recto: chiffre | 7 621 | articles retenus
gauche: Je multiplie chaque article par son prix
droite: Je réponds avec le nombre d'articles
bon: gauche
verso: chiffre | 13 935 € | valeur estimée des dons en nature
excel: RECHERCHEX du prix × quantité

Un stylo et un dentifrice ne valent pas pareil : en euros, la mairie compare avec sa subvention.

## Le bureau veut tester un objectif de 30 au lieu de 40.
theme: param
fiche: 10
recto: formule | =SI(O5>=40;"oui";"non") | la même formule sur 240 lignes
gauche: Je réécris les 240 formules
droite: Je mets l'objectif dans une cellule bloquée par $
bon: droite
verso: formule | =SI(O5>=Données!$O$7;"oui";"non") | O7 = 30 : les 240 lignes se recalculent
excel: SI avec une référence absolue ($)

Le bureau tape 30, voit le résultat, et décide.

## J'ai recopié la formule : tout est « oui ».
theme: param
fiche: 10
recto: tableau | Ligne ; Objectif lu dans ; Résultat | 5 ; Données!O7 ; non | 6 ; Données!O8 (vide) ! ; oui ! | 7 ; Données!O9 (vide) ! ; oui !
gauche: Je bloque l'objectif : $O$7
droite: Je retape la formule ligne par ligne
bon: gauche
verso: tableau | Ligne ; Objectif lu dans | 5 ; Données!$O$7 ✓ | 6 ; Données!$O$7 ✓ | 7 ; Données!$O$7 ✓
excel: Référence absolue : touche F4

Sans $, la recopie descend aussi l'objectif… jusqu'à une cellule vide.

## Seules 26 % des permanences atteignent 40 articles.
theme: param
fiche: 10
recto: chiffre | 26 % | des permanences atteignent l'objectif de 40 articles
gauche: Je supprime les autres créneaux
droite: Je teste d'autres objectifs avant de décider
bon: droite
verso: barres | Permanences qui atteignent l'objectif | objectif 40 = 62 | objectif 30 = 140 *
excel: Cellule paramètre + SI

Un objectif mal fixé décourage les bénévoles. Il se teste en une cellule.

## Un bénévole tape 400 au lieu de 40.
theme: saisie
fiche: A–D
recto: colonne | Quantité déposée | 35 | 26 | 400 ! | 30
gauche: J'autorise seulement de 0 à 150
droite: Je vérifie les chiffres à la fin
bon: gauche
verso: refus | 400 | La valeur doit être un nombre entier entre 0 et 150.
excel: Validation des données › Nombre entier

Une faute de frappe de 360 articles, arrêtée avant d'entrer.

## @round 3
titre: Faire parler les données
sous_titre: TCD, graphiques et tableau de bord

## Une permanence reçoit en moyenne 32 articles.
theme: cacher
fiche: TCD 3
recto: tableau | ; Valeur | Permanences ; 240 | Articles retenus ; 7 621 | Moyenne ; 32 *
gauche: Je prévois 32 articles par créneau
droite: J'affiche les permanences par tranche
bon: droite
verso: histo | Nombre de permanences, par tranche d'articles | 0-9 = 13 ! | 10-19 = 27 | 20-29 = 60 | 30-39 = 78 | 40-49 = 38 | 50-59 = 16 | 60+ = 8 !
excel: TCD, regroupement par tranches

13 permanences à moins de 10 articles, 8 à plus de 60 : la moyenne ne les montre pas.

## Combien de kits complets ?
theme: cacher
fiche: TCD 1
recto: chiffre | 7 501 | articles de la liste retenus · 1 kit = 5 articles différents
gauche: Je divise par 5 : 1 500 kits
droite: Je fais un TCD par article
bon: droite
verso: barres | Articles retenus | Stylos = 1 841 | Savon = 1 674 | Dentifrice = 1 523 | Cahier = 1 437 | Brosse à dents = 1 026 !
excel: TCD par article

1 026 brosses à dents = 1 026 kits, pas un de plus.

## Le message de la semaine prochaine ?
theme: cacher
fiche: TCD 1
recto: secteurs | Articles retenus | Stylos = 1841 | Savon = 1674 | Dentifrice = 1523 | Cahier = 1437 | Brosse à dents = 1026 *
gauche: J'écris « Il nous manque des brosses à dents »
droite: J'écris « Donnez encore ! »
bon: gauche
verso: chiffre | 1 026 | brosses à dents : c'est elles qui limitent les kits
excel: Graphique en secteurs

Un appel précis rapporte plus qu'un appel général.

## Où mettre le stand de fournitures scolaires ?
theme: comparer
fiche: TCD 2
recto: barres | Articles retenus, par lieu | Cafétéria = 1 657 | Hall A = 1 508 | Local du BDE = 1 489 | Bibliothèque = 1 208
gauche: Je fais un TCD en % de la colonne
droite: Je prends le plus gros stand
bon: gauche
verso: barres | Part du scolaire, par lieu | Bibliothèque = 37 % * | Hall A = 20 % | Local du BDE = 17 % | Cafétéria = 16 % | Supérette = 10 %
excel: TCD en % du total de la colonne

La bibliothèque apporte plus d'un tiers du scolaire.

## Les commerces donnent-ils moins que le campus ?
theme: comparer
fiche: 7–8
recto: barres | Articles retenus | Campus = 5 862 | Commerces = 1 759
gauche: Je compare les totaux
droite: Je compare par permanence
bon: droite
verso: barres | Articles par permanence | Campus = 32 | Commerces = 30
excel: TCD, moyenne par type de lieu

181 permanences sur le campus, 59 chez les commerçants : par créneau, c'est presque pareil.

## 141 en août, 792 en septembre.
theme: comparer
fiche: TCD 4
recto: chiffre | +462 % | entre août et septembre
gauche: Je le mets en titre du rapport
droite: Je montre les mois, avec les nombres
bon: droite
verso: courbe | Articles retenus par mois | mars = 696 | avr. = 522 | mai = 636 | juin = 427 | juil. = 166 | août = 141 ! | sept. = 792 | oct. = 2351 | nov. = 1890
excel: TCD, évolution par mois

Le +462 % vient d'un mois d'août presque vide, campus fermé.

## Juillet : les dons s'effondrent.
theme: comparer
fiche: TCD 4
recto: courbe | Articles retenus par mois | mars = 696 | avr. = 522 | mai = 636 | juin = 427 | juil. = 166 !
gauche: Je regarde l'année entière
droite: J'alerte le bureau tout de suite
bon: gauche
verso: courbe | Articles retenus par mois | mars = 696 | avr. = 522 | mai = 636 | juin = 427 | juil. = 166 | août = 141 | sept. = 792 | oct. = 2351 * | nov. = 1890
excel: TCD par mois, graphique en courbe

L'été creuse tous les ans ; la grande collecte d'octobre rattrape tout.

## Le bureau a 30 secondes jeudi.
theme: public
fiche: TdB
recto: chiffre | 15 | graphiques possibles dans le classeur
gauche: Je garde 3 ou 4 chiffres pour décider
droite: Je montre les 15 graphiques
bon: gauche
verso: tableau | Indicateur ; Valeur | Articles retenus ; 7 621 | Valeur estimée ; 13 935 € | Coût des repas ; 2 176 € | Taux de rebut ; 6,3 %
excel: Tableau de bord

Un tableau de bord sert une décision, pas à tout montrer.

## Chaque bénévole demande : « Et mon stand ? »
theme: public
fiche: TdB
recto: chiffre | 6 | lieux de collecte
gauche: Je fais un tableau par stand
droite: J'ajoute un segment Lieu
bon: droite
verso: segment | Lieu | Local du BDE * | Hall A | Cafétéria | Bibliothèque | Pharmacie | Supérette
excel: Segment sur le TCD

Un clic sur son stand, et un seul tableau à tenir à jour.

## Quel chiffre en grand pour la mairie ?
theme: public
fiche: 9
recto: tableau | Indicateur ; Valeur | Valeur estimée ; 13 935 € | Taux de rebut ; 6,3 %
gauche: 13 935 € de dons
droite: 6,3 % de rebuts
bon: gauche
verso: chiffre | 13 935 € | de dons en nature pour les élèves
excel: Tableau de bord, un chiffre par public

La mairie veut l'impact. Le taux de rebut, c'est pour l'équipe de tri.
`;
