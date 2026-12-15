/* Contenu du jeu « Le pourquoi » : du markdown dans une chaîne, pour que la page
   s'ouvre aussi en double-cliquant le fichier (sans serveur).
   Format : front matter, texte d'intro, puis une section « ## » par carte.
   Sections spéciales : « ## @bilan » et « ## @fiche <code> » (les fiches de la feuille « Le pourquoi »).
   Champs d'une carte (une ligne « clé: valeur » chacun, avant le texte libre) :
     fiche      code de la fiche (doit exister en « ## @fiche »)
     contexte   la situation, en une ou deux phrases
     naif       le réflexe naïf, en mots simples
     outil      la bonne façon de faire, en mots simples (sans nom de fonction : il serait un indice)
     excel      le nom de l'outil Excel, montré seulement au verso
     bon        gauche ou droite : le côté de la bonne réponse sur la carte
     defendable oui si le réflexe naïf se défend aussi (verdict « défendable »)
   Le texte libre qui suit est l'explication propre à la carte. */
window.POURQUOI_CONTENU = String.raw`---
titre: Quel outil pour quel problème ?
sous_titre: La grande collecte du campus
langue: fr
ia_suffixe: Réponds en tant que conseiller ou conseillère d'une petite association étudiante, en 10 lignes maximum.
---

Excel n'est qu'un outil : derrière chaque colonne et chaque TCD, il y a une question du terrain, une décision à prendre et quelqu'un à qui l'expliquer.

Sur chaque carte, un problème de la grande collecte et **deux façons de s'y prendre**. Glisse la carte vers celle qui règle vraiment le problème. Au verso, la fiche du pourquoi explique ce qui se joue.

## @bilan
Le réflexe naïf a toujours l'air plus simple : corriger à la main, supprimer la ligne gênante, comparer des nombres, prendre la moyenne. Il marche une fois, puis il trompe. Pour chaque carte ratée, relis sa fiche dans l'onglet « Le pourquoi » du classeur, et pose sa question à une IA.

## @fiche A–D
outil: Mise en forme · listes
titre: Voir les problèmes avant de les compter
terrain: 240 lignes saisies par 24 bénévoles : où sont les grosses permanences, où sont les rebuts, qui a mangé ?
pourquoi: L'œil ne lit pas 240 lignes : la couleur oriente l'attention. La liste oui / non empêche « Oui », « OUI » ou « o », qui fausseraient le coût des repas.
pourqui: L'équipe de tri, le lundi matin : « commencez par les lignes rouges ». Le ou la trésorière : des repas comptés sans erreur.
ia: Je gère un fichier saisi par 24 bénévoles. Quelles erreurs de saisie dois-je anticiper, et quelles règles de validation ou de mise en forme conditionnelle les éviteraient ?

## @fiche 1–2
outil: GAUCHE · DROITE
titre: Quel stand, quel article ?
terrain: La référence BDE-SAV mélange deux informations : le lieu et l'article. Combien de savons au BDE ?
pourquoi: Une information = une colonne. Tant que lieu et article sont collés, impossible de les compter séparément ou de faire un TCD.
pourqui: Le ou la responsable logistique, qui prépare les cartons article par article et doit savoir d'où ils viennent.
ia: Dans mon fichier, une même cellule contient le lieu et l'article (ex. BDE-SAV). Quels problèmes cela pose-t-il pour l'analyse, et comment concevoir de meilleurs codes dès le départ ?

## @fiche 3–4
outil: RECHERCHEX
titre: Une seule source de vérité
terrain: Que veut dire « HAL » ? Ce stand est-il sur le campus ou chez un commerçant partenaire ?
pourquoi: On ne retape pas les noms 240 fois : une table de référence, consultée par RECHERCHEX. Si un lieu change de nom, on corrige une seule cellule.
pourqui: Le bureau, pour comparer campus et commerces, et pour remercier chaque partenaire avec le bon nom.
ia: Pourquoi une association a-t-elle intérêt à tenir des tables de référence (lieux, articles) séparées du journal des dons ? Quels risques si chacun retape les noms à la main ?

## @fiche 5–6
outil: SI.ERREUR · SI NON TROUVÉ
titre: Les dons hors liste
terrain: Des bénévoles ont accepté du gel et des crayons, qui ne sont pas dans la liste des articles. Que faire de ces lignes ?
pourquoi: Un seul #N/A bloque tous les totaux. « Hors liste » rend l'anomalie visible et comptable sans casser le fichier.
pourqui: Le bureau, qui doit trancher : accepter ces articles à l'avenir, ou rappeler la règle aux bénévoles.
ia: Des bénévoles acceptent des dons hors liste (gel, crayons). En tant que responsable, comment décider s'il faut les accepter, et quelle règle claire communiquer aux bénévoles ?

## @fiche 7–8
outil: Calcul · %
titre: Le déposé n'est pas le retenu
terrain: Combien d'articles sont vraiment utilisables pour les kits ? Quels stands produisent trop de rebuts ?
pourquoi: Les donateurs voient le déposé, les élèves reçoivent le retenu. Le taux de rebut permet de comparer des permanences de tailles différentes : un % se compare, un nombre non.
pourqui: La communication : annoncer le retenu, pas le déposé. Les bénévoles : mieux expliquer ce qu'on refuse (produits entamés…).
ia: Notre taux de rebut est de 6.3 %. Comment savoir si c'est normal, quelles causes possibles, et quelles actions mettre en place sur les stands pour le réduire ?

## @fiche 9
outil: RECHERCHEX · calcul
titre: Combien vaut la collecte ?
terrain: La mairie demande ce que représente la collecte. Des savons et des cahiers, ça vaut combien ?
pourquoi: Transformer des articles en euros permet de valoriser le don en nature (ici environ 13 935 €) dans un rapport, une demande de subvention ou un bilan.
pourqui: La mairie et les mécènes : prouver l'impact de la collecte avec un chiffre qu'ils comprennent.
ia: Comment valoriser des dons en nature dans un rapport à un financeur sans surestimer leur valeur ? Quelles précautions de méthode dois-je expliquer ?

## @fiche 10
outil: SI · $
titre: Nos permanences sont-elles efficaces ?
terrain: Faut-il garder tous les créneaux ? Lesquels renforcer, lesquels supprimer ?
pourquoi: Un objectif transforme un chiffre en décision. Il est dans une cellule paramètre bloquée par des $ : si le bureau le change, tout se recalcule.
pourqui: Le ou la responsable planning. Attention : un objectif mal calibré démotive les bénévoles.
ia: Seules 26 % des permanences atteignent l'objectif de 40 articles. L'objectif est-il mal fixé ou les permanences mal placées ? Quelles questions me poser avant de décider ?

## @fiche 11
outil: Noms · SI
titre: Le coût caché du bénévolat
terrain: Les bénévoles mangent sur place pendant la grande collecte. Combien cela coûte-t-il à l'association ?
pourquoi: Les repas sont un vrai coût (ici 2 176 €). Nommer les cellules de prix rend la formule lisible, et un changement de tarif se fait en un seul endroit.
pourqui: Le ou la trésorière, pour le budget de la prochaine collecte et le bilan présenté au bureau.
ia: Les repas des bénévoles coûtent 2 176 € pour environ 13 935 € de dons estimés. Comment présenter ce coût au bureau sans démotiver les bénévoles ?

## @fiche TCD 1
outil: Secteurs · segment
titre: Qu'est-ce qu'il nous manque ?
terrain: Un kit = un exemplaire de chaque article. Avec ce qu'on a collecté, combien de kits complets peut-on monter ?
pourquoi: Le secteur montre la répartition : l'article le moins collecté (brosse à dents) limite le nombre de kits. Le segment Type de lieu montre si campus et commerces donnent la même chose.
pourqui: La communication de la semaine suivante : « il nous manque des brosses à dents », plutôt qu'un appel général.
ia: Un kit contient un exemplaire de chaque article et le moins collecté est : brosse à dents. Comment utiliser la répartition des articles pour orienter la communication de la prochaine semaine de collecte ?

## @fiche TCD 2
outil: % de la colonne
titre: Chaque lieu a-t-il sa spécialité ?
terrain: D'où vient l'hygiène, d'où vient le scolaire ? Où installer les prochains stands ?
pourquoi: En % du total de la colonne, on lit la part de chaque lieu dans l'hygiène et dans le scolaire, même si les lieux n'ont pas la même taille.
pourqui: L'équipe d'organisation, pour placer les stands hygiène et scolaire là où ils rapportent le plus.
ia: Quelle différence entre « % du total de la colonne » et « % du total de la ligne » dans un TCD ? Donne-moi un exemple de décision différente selon le choix.

## @fiche TCD 3
outil: Tranches
titre: Une permanence typique, c'est combien ?
terrain: Combien de cartons et de bénévoles prévoir par créneau ? Beaucoup de permanences sont-elles presque vides ?
pourquoi: La moyenne cache tout : les tranches montrent la distribution, les petites permanences comme les très grosses.
pourqui: La logistique, pour dimensionner le matériel ; le planning, pour regrouper les créneaux trop faibles.
ia: Pourquoi regarder une distribution par tranches plutôt qu'une moyenne ? Quels pièges dans le choix de la taille des tranches ?

## @fiche TCD 4
outil: Évolution en %
titre: La collecte accélère-t-elle ?
terrain: Les dons montent-ils à la rentrée ? Faut-il s'inquiéter de l'été ?
pourquoi: L'évolution par rapport au mois précédent montre les ruptures (été, rentrée, grande collecte). Attention aux % énormes calculés sur de petites bases.
pourqui: Le bureau, pour planifier l'an prochain et ne pas paniquer en juillet.
ia: Nos articles retenus passent de 141 en août à 792 en septembre (+462 %). Comment présenter cette évolution honnêtement à un financeur ?

## @fiche TdB
outil: Segments · chronologie
titre: Ce que le bureau voit en 30 secondes
terrain: Le bureau se réunit jeudi. Que doit-il comprendre en un coup d'œil ? Et la mairie ? Et les bénévoles ?
pourquoi: Un tableau de bord sert une décision, pas à tout montrer. Segments et chronologie permettent à chacun de trouver sa réponse : son lieu, sa période.
pourqui: Trois publics, trois messages : le bureau (décider), la mairie (impact), les bénévoles (merci et motivation).
ia: Je présente un tableau de bord de collecte à trois publics : le bureau, la mairie et les bénévoles. Quels 3 indicateurs mettre en avant pour chacun, et lesquels laisser de côté ?

## Quatre façons d'écrire « oui »
fiche: A–D
contexte: 24 bénévoles notent qui a mangé sur place. Dans la colonne Repas, on trouve « oui », « Oui », « OUI », « o »… Le coût des repas va être faux.
naif: Tout corriger à la main une fois la saisie finie
outil: Ne laisser le choix qu'entre « oui » et « non » dans la colonne
excel: Validation des données (liste déroulante)
bon: droite

Corriger à la main, c'est recommencer après chaque saisie, et on finit par en oublier. La liste empêche l'erreur au moment où elle se produit : le coût des repas sera compté juste.

## Combien de savons au Local du BDE ?
fiche: 1–2
contexte: La colonne « Réf. stand » contient BDE-SAV, HAL-BRO, PHA-DEN… Le lieu et l'article sont collés dans la même cellule.
naif: Filtrer la colonne sur « BDE-SAV » et additionner
outil: Séparer la référence en deux colonnes : le lieu d'un côté, l'article de l'autre
excel: GAUCHE et DROITE
bon: gauche
defendable: oui

Le filtre répond à cette question-là, une fois. Mais demain on demandera « combien de savons en tout ? » ou un TCD par lieu : impossible tant que deux informations partagent une cellule. Une information = une colonne.

## Que veut dire « HAL » ?
fiche: 3–4
contexte: Le journal des dons ne contient que des codes de lieu. Le bureau veut comparer les stands du campus et ceux des commerces partenaires.
naif: Ajouter une colonne et taper le nom et le type du lieu sur chaque ligne
outil: Aller chercher le nom et le type du lieu dans la liste des lieux, tenue à part
excel: RECHERCHEX dans la table des lieux
bon: droite

240 lignes tapées à la main, ce sont 240 occasions de faute : « Hall A », « hall A », « Hal A »… La table des lieux est la seule source de vérité : RECHERCHEX y va chercher le nom et le type. Si un lieu change de nom, on corrige une seule cellule.

## Du gel et des crayons dans le journal
fiche: 5–6
contexte: Des bénévoles ont accepté du gel hydroalcoolique et des crayons, qui ne sont pas dans la liste des articles. Ces lignes affichent #N/A, et le total du mois aussi.
naif: Supprimer ces lignes pour que les totaux fonctionnent
outil: Garder les lignes, et afficher « Hors liste » à la place de l'erreur
excel: SI.NON.TROUVE (ou SI.ERREUR)
bon: droite

Supprimer, c'est cacher le problème : le bureau ne saura jamais que 120 articles hors liste ont été acceptés (95 gels, 25 crayons). « Hors liste » garde l'anomalie visible et comptable, sans bloquer les totaux. Le bureau peut alors trancher.

## Quel stand a un problème de rebuts ?
fiche: 7–8
contexte: Articles refusés (entamés, abîmés…) : 114 au Local du BDE, 80 à la Supérette Saint-Jean.
naif: Le Local du BDE : c'est lui qui a le plus de rebuts
outil: Rapporter les rebuts à ce que chaque stand a reçu, et comparer
excel: Taux de rebut : rebuts ÷ quantité déposée, en %
bon: gauche

Le BDE a reçu 1 603 articles, la supérette 939. En taux : 7,1 % au BDE, 8,5 % à la supérette. Un nombre dépend de la taille du stand ; un % se compare. C'est à la supérette qu'il faut d'abord mieux expliquer ce qu'on refuse.

## « Votre collecte, ça représente quoi ? »
fiche: 9
contexte: La mairie prépare son rapport sur les associations de la ville et demande ce que représente la collecte.
naif: Répondre avec le nombre d'articles retenus
outil: Donner chaque article à sa valeur unitaire, et annoncer le total en euros
excel: RECHERCHEX de la valeur unitaire × quantité retenue
bon: gauche

« Plus de 7 600 articles » ne dit rien à un financeur : un stylo et un dentifrice ne valent pas pareil. En euros (environ 13 935 €), la mairie peut comparer avec sa subvention. Précaution : parler de valeur estimée, et dire d'où viennent les prix.

## Faut-il garder les créneaux qui rapportent peu ?
fiche: 10
contexte: Le bureau a fixé un objectif de 40 articles par permanence. Il hésite à le baisser à 30 et veut voir tout de suite combien de permanences l'atteignent.
naif: Écrire 40 dans chaque formule, et toutes les modifier si l'objectif change
outil: Écrire l'objectif une seule fois, dans une cellule à part que toutes les formules consultent
excel: SI avec une cellule paramètre bloquée par des $
bon: droite

Avec 40 écrit 240 fois, changer d'objectif veut dire réécrire les formules, et en oublier. Dans une cellule paramètre bloquée par des $, le bureau tape 30 et tout se recalcule : il voit l'effet avant de décider. Et un objectif atteint par seulement 26 % des permanences est peut-être mal fixé.

## Le repas du midi passe de 8 € à 9 €
fiche: 11
contexte: La trésorière refait le coût des repas des bénévoles pour la prochaine collecte. Le prix est tapé dans les formules.
naif: Retrouver chaque formule qui contient 8 et la corriger
outil: Donner un nom à la cellule du prix, et l'utiliser dans les formules
excel: Nommer une cellule (PrixMidi)
bon: gauche

Un « 8 » tapé dans une formule, personne ne sait plus d'où il vient. Avec =SI(G5="oui";PrixMidi;0), la formule se lit comme une phrase, et le nouveau tarif se change à un seul endroit.

## Combien de kits complets peut-on monter ?
fiche: TCD 1
contexte: Un kit = 1 savon, 1 brosse à dents, 1 dentifrice, 1 cahier, 1 lot de stylos. 7 501 articles de la liste ont été retenus.
naif: Diviser le total par 5 : environ 1 500 kits
outil: Regarder combien on a de chaque article : le moins collecté fixe le nombre de kits
excel: TCD par article, graphique en secteurs
bon: droite

Il n'y a que 1 026 brosses à dents : on ne montera pas plus de 1 026 kits, quel que soit le total. La répartition montre ce qui manque, et la communication peut demander « des brosses à dents » plutôt que lancer un appel général.

## Où installer le prochain stand hygiène ?
fiche: TCD 2
contexte: La cafétéria et le Hall A sont les plus gros stands. Mais où donne-t-on surtout de l'hygiène, et où surtout du scolaire ?
naif: À la cafétéria : c'est là qu'on récolte le plus de tout
outil: Calculer quelle part de l'hygiène vient de chaque lieu, et quelle part du scolaire
excel: TCD en % du total de la colonne
bon: droite
defendable: oui

En nombre, le plus gros stand gagne partout : il ne dit rien de ce que les gens y donnent. En % du total de la colonne, on lit quelle part de l'hygiène vient de chaque lieu, même si les lieux n'ont pas la même taille. On place alors le stand hygiène là où l'on donne de l'hygiène.

## Combien de cartons prévoir par créneau ?
fiche: TCD 3
contexte: En moyenne, une permanence reçoit 32 articles. La logistique doit prévoir les cartons et le nombre de bénévoles.
naif: Prévoir pour 32 articles à chaque créneau
outil: Compter combien de permanences reçoivent 0 à 9 articles, 10 à 19, 20 à 29…
excel: TCD avec regroupement par tranches
bon: gauche

Derrière la moyenne de 32 : 13 permanences à moins de 10 articles, d'autres jusqu'à 66. Prévoir pour 32, c'est manquer de cartons aux grosses permanences et mobiliser trop de bénévoles aux petites. Les tranches montrent la distribution ; encore faut-il les choisir ni trop larges, ni trop fines.

## « +462 % en septembre ! »
fiche: TCD 4
contexte: Articles retenus : 141 en août, 792 en septembre. La communication veut mettre ce chiffre en gros dans le rapport à la mairie.
naif: Le mettre en titre : c'est spectaculaire
outil: Montrer l'évolution mois par mois, avec les nombres à côté des %
excel: TCD, différence en % par rapport au mois précédent
bon: gauche

Un % énorme sur une petite base (août, campus fermé) impressionne mais trompe. Mois par mois, on voit la vraie histoire : le creux de l'été, la reprise à la rentrée, le pic de la grande collecte en octobre (2 351 articles). Un financeur qui découvre la ficelle ne croit plus le reste.

## Le bureau se réunit jeudi
fiche: TdB
contexte: Il aura 30 secondes pour regarder le tableau de bord avant de décider des créneaux de la prochaine collecte.
naif: Tout mettre, quinze graphiques, pour ne rien oublier
outil: Trois ou quatre chiffres utiles à la décision, et des boutons pour filtrer par lieu et par période
excel: Tableau de bord, segments et chronologie
bon: droite

Un tableau de bord sert une décision, pas à tout montrer. Le bureau, la mairie et les bénévoles ne cherchent pas la même chose : avec les segments et la chronologie, chacun trouve sa réponse, son lieu, sa période.
`;
