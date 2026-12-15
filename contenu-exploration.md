# Explorer-lab : contenu de l'exploration (proposition à valider)

> Statut : **brouillon à relire par François**. Aucun code tant que ce contenu n'est pas validé.
> Les chiffres d'exemple sont fictifs et à présenter comme tels. Les règles (fiscalité, douane, transport) sont à vérifier avant d'entrer dans l'appli.

## L'idée qui relie tout : suivre le kit, l'euro et la donnée

Un kit passe par six états. Chacun est connu à un endroit différent de la carte :

| État du kit | Où on le sait | Table Excel |
|---|---|---|
| collecté | Campus, commerces | Journal des dons |
| accepté après tri | Local de tri | Stock et rebuts |
| monté et emballé | Local de tri | Kits montés, colisage |
| expédié | Transporteur, port | Expéditions |
| reçu | Partenaire local | Accusé de réception |
| distribué | Partenaire local, familles | Liste de distribution |

**Entre deux états, il y a toujours un écart.** Chaque écart correspond à un risque de la carte : dons inutilisables, casse, perte, blocage, détournement. Le travail Excel du cours consiste à reconstituer cet entonnoir depuis le **siège** et à expliquer les écarts.

Les trois dimensions se répondent donc :
- la **motivation** dit pourquoi l'acteur entre dans la chaîne ;
- le **risque** dit ce qui fait perdre des kits ou de l'argent à cet endroit ;
- la **donnée** dit comment le siège peut le voir.

---

## Les lieux

Il y a 8 lieux sur les vignettes actuelles. J'en propose **4 de plus** (marqués ★) : sans eux, il manque le siège, l'argent en ligne, les bénéficiaires et l'alternative « acheter sur place ».

### ★ 0. Le siège de l'association (bureau, sur le campus)
Le point de départ et d'arrivée de l'exploration : c'est là que les données remontent.
- **Motivation.** Nobles : faire arriver l'aide, rendre des comptes aux donateurs. Argumentaire auprès des membres du bureau : piloter un vrai projet, une compétence à mettre sur le CV, être crédible auprès des financeurs.
- **Risques.**
  - Personne ne tient le fichier, ou chacun a sa version.
  - Les chiffres d'affichage sont gonflés (« 1 000 kits ! »).
  - Une caisse en liquide circule sans justificatif.
  - Le bureau change chaque année et ne garde aucune mémoire.
- **Données.** Le *tableau de bord consolidé* :
  - budget prévisionnel et réalisé ;
  - entonnoir des kits (collectés → distribués) ;
  - coût par kit livré ;
  - écarts à expliquer ;
  - calendrier des échéances (comptes rendus de subvention, reçus fiscaux).

### 1. Campus (étudiants donateurs, bénévoles, université / vie étudiante)
- **Motivation.** Nobles : solidarité entre pairs, sentiment d'utilité. Argumentaire :
  - un geste facile et peu coûteux (un savon, un cahier) ;
  - on donne parce que ce sont « les copains » qui le portent ;
  - c'est valorisable dans un parcours d'engagement ;
  - pour l'université : l'image d'un campus engagé.
- **Risques.**
  - Le **don-poubelle** : cahiers entamés, produits ouverts ou périmés.
  - Les bénévoles décrochent en période d'examens.
  - Le bac de collecte n'est pas surveillé (vols, détritus).
  - La collecte est faite sans autorisation de l'établissement.
- **Données.**
  - *Journal des dons en nature* : date, point de collecte, article, catégorie, quantité, état, date de péremption.
  - *Planning des bénévoles* : créneaux, heures, présence.
  - Indicateurs : articles par jour et par point de collecte, part des dons inutilisables (qui ne se voit qu'au tri).

### 2. Commerces et pharmacie
- **Motivation.** Nobles : aider le quartier, soutenir des jeunes. Argumentaire :
  - de la visibilité locale (affiche « point de collecte ») ;
  - une clientèle étudiante ;
  - un don en nature plus facile à consentir qu'un chèque ;
  - parfois des invendus à écouler.
- **Risques.**
  - Des produits proches de la date limite ou abîmés.
  - Une contrepartie de visibilité promise mais non tenue, et le partenaire se fâche.
  - Des prix d'achat non comparés.
  - Le don est mal valorisé : la question du reçu fiscal est à vérifier.
- **Données.**
  - *Conventions de partenariat* : commerce, type de don, valeur estimée, contrepartie, date.
  - *Achats et devis comparés* : fournisseur, article, prix unitaire, quantité, remise.

### 3. Mairie (collectivité)
- **Motivation.** Nobles : soutenir la jeunesse et la solidarité. Argumentaire :
  - une action visible pour la politique jeunesse de la commune ;
  - du lien avec le campus ;
  - un petit montant pour un projet « présentable ».
- **Risques.**
  - La subvention est versée **après** l'envoi des kits, d'où un trou de trésorerie.
  - Elle est conditionnée à une photo ou à une présence.
  - Le compte rendu d'utilisation est oublié, et l'aide doit être remboursée.
  - La salle prêtée est retirée au dernier moment.
- **Données.**
  - *Suivi de subvention* : montant demandé, accordé, date de versement prévue et réelle, conditions, justificatifs dus, échéance du compte rendu.
  - C'est l'exemple idéal pour une **alerte de date** dans Excel.

### ★ 4. La plateforme de dons en ligne
Ce n'est pas un bâtiment : une antenne ou un kiosque sur la carte.
- **Motivation.** Nobles : faciliter la générosité à distance (familles, anciens). Argumentaire : simple, rapide, partageable sur les réseaux.
- **Risques.**
  - Des frais ou un « pourboire » mal compris.
  - Des fonds versés plus tard que prévu.
  - Une cagnotte personnelle confondue avec le compte de l'association.
  - Des données des donateurs mal protégées.
- **Données.**
  - *Export des dons* : date, montant brut, frais, net, donateur anonymisé, reçu émis.
  - Le grand classique Excel : le **rapprochement** avec le relevé bancaire.

### 5. Local de tri (association)
Le cœur de l'entonnoir : c'est ici que la quantité annoncée devient une quantité réelle.
- **Motivation.** Nobles : transformer un tas de dons en kits utiles et dignes. Argumentaire auprès des bénévoles : moment convivial, résultat visible, on « voit » le projet.
- **Risques.**
  - Un taux de rebut élevé, avec des déchets à évacuer à la charge de l'association.
  - Des kits incomplets : il manque toujours les brosses à dents.
  - Des liquides qui fuient dans les cartons.
  - Des bénévoles qui se servent « pour un cousin ».
  - Des cartons mal numérotés.
- **Données.**
  - *Nomenclature des kits* (kit hygiène = 2 savons, 1 brosse, 1 dentifrice…).
  - *Stock* : entrées, sorties, rebuts et motif.
  - *Kits montés* et *liste de colisage* : n° de carton, contenu, poids.
  - Indicateurs : taux de rebut, article limitant (celui qui bloque le montage), kits possibles avec le stock actuel.

### 6. Transporteur
- **Motivation.** Nobles : mettre sa logistique au service d'une cause. Argumentaire :
  - un tarif « solidaire » qui sert aussi d'image ;
  - un nouveau segment de clientèle ;
  - le remplissage de capacités vides.
- **Risques.**
  - Le tarif solidaire est limité dans le temps.
  - Le coût réel dépasse le budget : poids volumétrique, suppléments.
  - Des colis perdus ou abîmés, une assurance absente.
  - Un retard.
- **Données.**
  - *Devis comparés* : transporteur, prix au kg, poids volumétrique, délai, assurance.
  - *Expéditions* : n° de suivi, cartons, poids, date de départ, incidents.

### 7. Port de départ (transitaire)
- **Motivation.** Nobles : faire passer l'aide. Argumentaire : un client simple, une communication possible.
- **Risques.**
  - Des frais imprévus : manutention, stockage si le conteneur attend.
  - Des documents mal remplis.
  - Une liste de colisage qui ne correspond pas aux cartons.
- **Données.**
  - *Documents d'expédition* : liste de colisage, frais portuaires, dates d'arrivée au port et de départ.
  - Indicateur : nombre de jours d'attente et coût du stockage.

### 8. Douane
- **Motivation.** Pas de « motivation » au sens militant : sa mission, c'est contrôler ce qui entre et percevoir des droits. Argumentaire pour l'association : un dossier propre passe vite.
- **Risques.**
  - Des produits interdits ou réglementés : médicaments, certains liquides.
  - Une valeur déclarée incohérente.
  - Des droits ou une taxe à payer sur place.
  - Un blocage de plusieurs semaines.
  - Une demande de « facilitation » informelle (corruption) : sujet sensible, à traiter avec tact en cours.
- **Données.**
  - *Déclaration* : valeur déclarée par carton, catégories, droits payés, jours de blocage.
  - Les règles réelles sont à vérifier pour le pays de destination choisi.

### 9. École partenaire (partenaire local)
- **Motivation.** Nobles : équiper les élèves, faire réussir la rentrée. Argumentaire :
  - des moyens qui n'existent pas sur place ;
  - de la légitimité auprès des familles ;
  - un partenariat durable avec des étudiants.
- **Risques.**
  - Le maillon le moins contrôlable.
  - Des kits stockés, revendus ou distribués au réseau du responsable.
  - Des preuves réduites à des photos (parfois les mêmes enfants).
  - L'association n'a ni l'autorité ni les moyens de vérifier.
- **Données.**
  - *Accusé de réception* : cartons attendus, cartons reçus, état.
  - *Liste de distribution* : bénéficiaire anonymisé, kit, date, signature.
  - Indicateur clé : **reçus et distribués** comparés aux **expédiés**.

### ★ 10. Les familles bénéficiaires
- **Motivation.** Recevoir de quoi aller à l'école et rester propre, sans être réduit au rôle de « pauvre reconnaissant ». Argumentaire : un kit utile, adapté, remis avec respect.
- **Risques.**
  - Des articles inutiles ou inadaptés (climat, culture, âge).
  - Une revente pour acheter autre chose de plus urgent : une stratégie de survie, pas une « faute ».
  - Une mise en scène humiliante pour la photo.
  - Des listes de bénéficiaires faites par favoritisme.
- **Données.**
  - *Enquête d'usage* : kit utilisé ou non, articles inutiles, besoins manquants.
  - C'est la seule donnée qui dit si le projet a **servi**, et non s'il a seulement **été fait**.

### ★ 11. Le marché ou fournisseur local, à destination
L'alternative que personne ne pose au départ.
- **Motivation.** Nobles : vendre des produits adaptés et faire travailler l'économie locale. Argumentaire : des prix connus, pas de transport, pas de douane.
- **Risques.**
  - Des prix qui montent quand une ONG arrive.
  - Une qualité variable.
  - Un argent à transférer : frais, confiance.
  - Le projet est moins « visible » pour les donateurs.
- **Données.**
  - *Comparaison du coût par kit livré* : collecter et expédier d'un côté (avec le tri, le transport, la douane, les pertes), acheter sur place de l'autre.
  - C'est souvent la découverte qui retourne la classe.

---

## Ce qui manque pour donner envie d'explorer

1. **Une énigme de départ, pas seulement une visite.** Par exemple : « 600 kits annoncés au départ, 410 distribués. Où sont passés les 190 ? » Chaque lieu donne un indice chiffré, et le compteur de découvertes devient une enquête. Le dernier écran demande de répartir les 190 manquants entre les causes.
2. **Trois niveaux de découverte par lieu.**
   - La motivation se voit au clic sur le bâtiment.
   - Le risque est **caché** dans un détail à repérer : un carton éventré, une affiche, un sac au fond.
   - La donnée est cachée dans un **objet** : un registre, un classeur, un écran.
   Le compteur affiche par exemple « Motivations 6/12 · Risques 4/12 · Données 3/12 ».
3. **Des liens entre les lieux.** Un risque découvert à un endroit éclaire une donnée ailleurs : le don-poubelle du campus explique le taux de rebut du local de tri. Ces liens peuvent se dessiner sur la carte quand on a trouvé les deux bouts.
4. **Des voix.** Une phrase courte par acteur (« Moi, je vous prête la salle, mais je veux le logo de la mairie sur l'affiche »). Elles sont fictives et le diront.
5. **Des données téléchargeables.** Chaque table découverte se range dans le « classeur du siège ». À la fin, on exporte un fichier CSV ou Excel avec les tables fictives, **avec leurs erreurs** (doublons, dates au mauvais format, écarts) : c'est le support du TD.
6. **Un vrai débat à la fin**, pas une morale : « Fallait-il envoyer des kits ? » Le lieu ★ 11 et l'enquête auprès des familles fournissent les arguments contradictoires.

## Décisions (2026-12-15)

- Énigme des kits manquants : **oui**.
- Les 12 lieux, dont les 4 ★ : **oui**.
- « Campus » désigne l'école ou l'université (souvent une école privée d'enseignement supérieur).
- Pays de destination : **laissé dans le flou** (« le pays de destination »). Les règles de douane restent génériques.
- Les données sont fictives, avec des erreurs volontaires pour le TD.

---

## Répartition v2 : comment on cache, comment on découvre

### Principe : trois couches, trois gestes, et le côté sombre ne se voit que dans les chiffres

| Couche | Geste | Ce qu'on découvre | Étoile |
|---|---|---|---|
| 1. Vitrine | cliquer sur le bâtiment | rôle et motivation noble, une phrase de l'acteur | ⭐ Motivation |
| 2. Coulisses | **s'approcher** (zoom) : de petits objets apparaissent autour du bâtiment, invisibles de loin | ce que l'acteur y gagne vraiment (argumentaire) et les risques visibles (carton éventré, affiche avec logo…) | ⭐ Coulisses |
| 3. Document | trouver l'objet-donnée (registre, écran, classeur), puis ouvrir le « i » | le tableau, la formule et le graphique, qui révèlent **la dérive** (annonce gonflée, détournement…) et une pièce de l'énigme | ⭐ Donnée + pièce d'énigme |

Le message pédagogique : **les dérives ne se voient pas en visitant, elles se voient dans les chiffres.** Le clic ne donne jamais tout. Le côté sombre n'est jamais affiché d'emblée : il est déduit d'un écart.

Compteurs :
- **36 étoiles** (12 lieux × 3) ;
- une **jauge d'énigme** : « 190 kits manquants : 0 / 190 expliqués », en 7 pièces.

### L'énigme : 600 kits annoncés, 410 distribués

| Pièce | Kits | Où | Ce que montrent les données |
|---|---|---|---|
| Annonce gonflée | 40 | Campus | des dons saisis deux fois dans le journal |
| Dons inutilisables | 55 | Local de tri | le rebut vient surtout de 2 points de collecte |
| Kits incomplets | 25 | Local de tri | un article limitant : les brosses à dents |
| Cartons perdus | 20 | Port | 2 cartons au départ du transporteur, jamais embarqués |
| Bloqués en douane | 15 | Douane | 1 carton avec des médicaments, confisqué |
| Stockés, non distribués | 25 | École partenaire | reçus mais absents de la liste de distribution |
| Remis hors liste | 10 | École partenaire | des noms absents de la liste des inscrits |
| **Total** | **190** | | |

Les lieux « argent » (commerces, mairie, plateforme, fournisseur local) ne portent pas de pièce d'énigme. Ils donnent le coût par kit, utile au débat final.

### Un interlocuteur, une question, un type de travail Excel

| Lieu | La question de l'interlocuteur | Travail Excel | Graphique conseillé |
|---|---|---|---|
| Campus | « Combien a-t-on vraiment collecté, et où ? » | TCD, calculs simples (nombre, somme) | barres par point de collecte |
| Commerces & pharmacie | « Qui a le plus donné ? Qui remercier en premier ? » | TCD, % du total général | barres triées (pas de camembert au-delà de 5 parts) |
| Mairie | « Avez-vous fait mieux que l'an dernier ? » (compte rendu de subvention) | TCD, évolution en % par rapport à N-1 | barres groupées N-1 / N |
| Plateforme de dons | « L'argent annoncé est-il bien arrivé sur le compte ? » | RECHERCHEX exacte (n° de transaction ↔ relevé bancaire) | pas de graphique : une liste des anomalies |
| Local de tri | « D'où viennent les dons inutilisables ? » | TCD, % des colonnes (motif de rebut × point de collecte) | barres empilées à 100 % |
| Transporteur | « Combien coûte l'envoi selon le poids des cartons ? » | TCD par tranches (poids : 0-5, 5-10, 10-20 kg) | histogramme par tranche |
| Port | « Tous les cartons partis sont-ils embarqués ? » | RECHERCHEX exacte (n° de carton : bordereau ↔ liste de colisage) | pas de graphique : les manquants |
| Douane | « Combien de temps reste-t-on bloqué, selon le contenu ? » | TCD, calculs simples (moyenne, max) | barres avec la moyenne |
| École partenaire | « Tout ce qui est reçu est-il distribué, et aux bons élèves ? » | RECHERCHEX exacte (reçus ↔ distribués ; distribués ↔ inscrits) | entonnoir |
| Familles | « Quels articles du kit servent vraiment ? » | TCD, % des lignes (article × utilisé / inutile / revendu) | barres horizontales à 100 % |
| Fournisseur local | « Envoyer ou acheter sur place : combien coûte un kit livré ? » | calculs simples, comparaison de deux scénarios | barres empilées par poste de coût |
| Siège | « Que montre-t-on aux donateurs et au bureau ? » | assembler le tableau de bord avec les indicateurs trouvés | choisir le graphique de chaque indicateur (entonnoir, barres, cartes de chiffres) |

La clé de tous les rapprochements : **le n° de carton** (et le n° de transaction pour l'argent). C'est une leçon en soi : sans identifiant commun, pas de suivi.

### Pas de quiz dans le jeu (décision du 2026-12-15)

Le choix de l'outil parmi 4 et les étoiles or / argent sont **abandonnés**. Le jeu reste une exploration :
- un point lumineux mène à une **bulle** minimaliste (dimension, une phrase, éventuellement la pièce d'énigme) ;
- le bouton **« i »** ouvre le cran d'après : tableau, formule Excel et graphique réellement dessiné ;
- le **carnet** 📋 range tout ce qui a été trouvé, par dimension, avec la cascade des 190 kits.

Après le jeu, les étudiants listent ce qu'ils ont trouvé dans chaque dimension. Prototype : `exploration-diorama.html`, contenu dans `decouvertes.js` (36 découvertes).

### La fin : retour au siège

- Le classeur du siège est complet : on télécharge les tables fictives, avec leurs erreurs.
- On compose son tableau de bord : un graphique à choisir pour chaque indicateur.
- Le débat : « Fallait-il envoyer des kits ? » Le coût d'un kit livré, comparé à l'achat sur place, et l'enquête auprès des familles donnent les arguments.
