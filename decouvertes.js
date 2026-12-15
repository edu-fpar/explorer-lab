// Contenu de l'exploration : 12 lieux × 3 découvertes (motivation, risque, données).
// Toutes les données sont fictives et cohérentes entre elles :
//   600 kits annoncés (3 000 articles saisis, 5 articles par kit)
//   → 560 réellement collectés : 2 800 articles (200 saisis deux fois = 40 kits)
//   → 275 articles rejetés au tri (55 kits) ; 2 525 acceptés, mais seulement 480 brosses à dents → 480 kits montés (25 incomplets)
//   → 48 cartons de 10 kits partent du transporteur ; 2 n'arrivent jamais au bateau (20 kits) → 460 embarqués
//   → la douane retire 15 kits qui contenaient des médicaments → 445 reçus
//   → 25 restent dans la réserve → 420 distribués, dont 10 à des enfants hors liste → 410 remis aux élèves inscrits.
// Argent : coût total de l'envoi 4 674 €, soit 11,40 € par kit remis (410 kits). Acheter sur place : 2 768 €, soit 6,75 €.
//
// visible : 'loin' (toujours), 'moyen' (à mi-distance), 'pres' (seulement en s'approchant)
// pos : position de la pastille, relative au lieu (x, hauteur, z)
// objet : petit objet 3D posé près du lieu, qui signale l'indice (voir OBJETS dans exploration.js)
// Les motivations « affichées » se voient de loin ; les motivations « cachées » et la plupart des risques, seulement de près.

export const ENIGME = { annonces: 600, remis: 410, manquants: 190 };

// Les 7 écarts de l'énigme, dans l'ordre de la chaîne (pour le graphique en cascade du carnet).
export const CHAINE = [
  { id: 'campus-doublons', label: 'Saisis deux fois' },
  { id: 'tri-rebuts', label: 'Dons inutilisables' },
  { id: 'tri-incomplets', label: 'Kits incomplets' },
  { id: 'port-cartons', label: 'Cartons perdus' },
  { id: 'douane-medicaments', label: 'Retirés en douane' },
  { id: 'ecole-reserve', label: 'Restés en réserve' },
  { id: 'ecole-horsliste', label: 'Remis hors liste' },
];

export const DIMENSIONS = {
  motivation: { icone: '💬', nom: 'Motivation' },
  risque:     { icone: '⚠️', nom: 'Risque' },
  donnees:    { icone: '📊', nom: 'Données' },
};

// Palette des graphiques, dans le thème de la carte (vérifiée pour les daltoniens).
const C = { s1: '#5b6fd0', s2: '#e66a3c', s3: '#d9ac2e', neutre: '#ddd6e8' };

export const DECOUVERTES = [
  // ================= SIÈGE =================
  {
    id: 'siege-noble', lieu: 'siege', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [0, 6.2, 1],
    texte: '« Faire arriver l’aide… et pouvoir prouver aux donateurs qu’elle est arrivée. »',
    detail: {
      titre: 'Le classeur du siège : une table par étape, une clé pour les relier',
      blocs: [
        { type: 'texte', html: 'Le siège ne voit rien directement : tout lui remonte par des fichiers. Chaque lieu de la carte en tient un.' },
        { type: 'table', titre: 'Les tables du classeur', colonnes: ['Table', 'Tenue par', 'Clé commune'], lignes: [
          ['Journal des dons', 'Campus, commerces', 'n° de ligne'],
          ['Stock et rebuts', 'Local de tri', 'article'],
          ['Colisage', 'Local de tri', 'n° de carton'],
          ['Bordereau d’expédition', 'Transporteur', 'n° de carton'],
          ['Accusé de réception', 'École partenaire', 'n° de carton'],
          ['Liste de distribution', 'École partenaire', 'n° de kit'],
          ['Export des dons en ligne', 'Plateforme', 'n° de transaction'],
          ['Relevé bancaire', 'Banque', 'n° de transaction'],
        ] },
        { type: 'texte', html: 'Sans identifiant commun, pas de suivi : on sait qu’il manque des kits, jamais lesquels.' },
      ],
    },
  },
  {
    id: 'siege-versions', lieu: 'siege', dim: 'risque', nuance: 'trois versions', visible: 'pres', objet: 'ecran', pos: [6, 3.4, 4.5],
    texte: 'Sur l’ordinateur du bureau : trois fichiers « FINAL », trois totaux différents.',
    detail: {
      titre: 'Quel est le bon chiffre ?',
      blocs: [
        { type: 'table', titre: 'Dans le dossier partagé', colonnes: ['Fichier', 'Modifié par', 'Le', 'Total de kits'], surligne: [0], lignes: [
          ['Suivi_kits_FINAL.xlsx', 'Léa', '02/11', 600],
          ['Suivi_kits_FINAL2.xlsx', 'Tom', '08/11', 560],
          ['Suivi_kits_v3_bureau.xlsx', 'Inès', '20/11', 480],
        ] },
        { type: 'texte', html: 'Les trois chiffres sont « vrais », mais à des étapes différentes : <b>annoncé</b>, <b>collecté</b>, <b>expédié</b>. Le danger, c’est de publier le premier quand on parle du dernier.' },
        { type: 'formule', titre: 'La règle', code: 'Une seule table, une ligne par carton (ou par kit),\nune colonne « Étape » : Collecté · Monté · Expédié · Reçu · Distribué.\nPuis un TCD : lignes = Étape, valeurs = Nombre de kits.' },
      ],
    },
  },
  {
    id: 'siege-tableau', lieu: 'siege', dim: 'donnees', nuance: 'le tableau de bord', visible: 'moyen', pos: [-3, 5.8, -1.5],
    texte: '« Que montre-t-on aux donateurs et au bureau ? » Le tableau de bord se remplit à mesure de vos découvertes.',
    detail: {
      titre: 'Le tableau de bord du siège',
      blocs: [
        { type: 'enigme' },
        { type: 'chiffres', items: [['410', 'kits remis aux élèves inscrits'], ['11,40 €', 'coût par kit remis'], ['68 %', 'des kits annoncés']] },
        { type: 'table', titre: 'Quel graphique pour quel indicateur ?', colonnes: ['Indicateur', 'Graphique conseillé'], lignes: [
          ['De l’annoncé au remis', 'cascade (comme ci-dessus)'],
          ['Articles par point de collecte', 'barres triées'],
          ['Part des rebuts par point', 'barres empilées à 100 %'],
          ['Évolution par rapport à N-1', 'barres d’évolution en %'],
          ['Coût d’un kit selon le scénario', 'barres empilées par poste'],
          ['Un seul chiffre clé', 'carte de chiffre, pas de graphique'],
        ] },
        { type: 'texte', html: 'Pas de camembert au-delà de 5 parts, pas de double axe : un indicateur, une question, un graphique.' },
      ],
    },
  },

  // ================= CAMPUS =================
  {
    id: 'campus-noble', lieu: 'campus', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [3, 9.5, 4],
    texte: '« Un savon, un cahier : c’est facile, et ce sont des camarades qui le portent. »',
    detail: {
      titre: 'Ce que le siège suivra ici : le journal des dons',
      blocs: [
        { type: 'texte', html: 'Chaque don est noté au moment où il est déposé. C’est la première table du classeur : tous les rapprochements partiront d’elle.' },
        { type: 'table', titre: 'Journal des dons (extrait)', colonnes: ['Date', 'Point de collecte', 'Article', 'Catégorie', 'Qté', 'État'], lignes: [
          ['03/10', 'Hall A', 'Savon', 'Hygiène', 4, 'Neuf'],
          ['03/10', 'Cafétéria', 'Cahier 96 p.', 'Scolaire', 2, 'Entamé'],
          ['04/10', 'BDE', 'Dentifrice', 'Hygiène', 3, 'Neuf'],
          ['04/10', 'Bibliothèque', 'Stylos (lot)', 'Scolaire', 5, 'Neuf'],
          ['05/10', 'Pharmacie', 'Brosse à dents', 'Hygiène', 12, 'Neuf'],
        ] },
        { type: 'chiffres', items: [['3 000', 'articles saisis'], ['600', 'kits annoncés (5 articles par kit)']] },
      ],
    },
  },
  {
    id: 'campus-sombre', lieu: 'campus', dim: 'motivation', nuance: 'cachée', visible: 'pres', objet: 'affiche', pos: [-9, 4.6, 6],
    texte: 'Sur l’affiche, en petit : « 20 heures validées pour le certificat d’engagement ». On s’inscrit… on ne vient pas toujours.',
    detail: {
      titre: 'Heures inscrites, heures faites',
      blocs: [
        { type: 'graphique', kind: 'barresH', data: { titre: 'Heures de bénévolat réellement faites, par semaine', lw: 110, items: [
          { label: 'Semaine 1', valeur: 62, texte: '62 h sur 80 inscrites' },
          { label: 'Semaine 2', valeur: 58, texte: '58 h sur 80' },
          { label: 'Semaine 3', valeur: 70, texte: '70 h sur 84' },
          { label: 'Sem. 4 (partiels)', valeur: 21, texte: '21 h sur 76', accent: true },
          { label: 'Sem. 5 (partiels)', valeur: 18, texte: '18 h sur 72', accent: true },
          { label: 'Semaine 6', valeur: 55, texte: '55 h sur 70' },
        ], note: 'En orange : les semaines d’examens.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'Planning des bénévoles : une ligne par créneau\n(Semaine, Bénévole, Heures, Présent oui/non)\nTCD : lignes = Semaine · valeurs = Somme de Heures · filtre Présent = oui' },
        { type: 'texte', html: 'Rien de honteux à vouloir valider des heures. Mais le planning ne vaut que s’il note la présence, pas seulement l’inscription.' },
      ],
    },
  },
  {
    id: 'campus-doublons', lieu: 'campus', dim: 'donnees', nuance: 'le journal', visible: 'pres', objet: 'registre', pos: [2, 2.6, 8], enigme: 40,
    texte: 'Dans le journal des dons, 200 lignes reviennent deux fois : l’annonce de 600 kits en compte 40 de trop.',
    detail: {
      titre: 'Combien a-t-on vraiment collecté, et où ?',
      blocs: [
        { type: 'table', titre: 'Journal des dons : deux bénévoles ont saisi le même bac', colonnes: ['Date', 'Point', 'Article', 'Qté', 'Saisi par'], surligne: [0, 1], lignes: [
          ['17/10', 'BDE', 'Savon', 30, 'Tom'],
          ['17/10', 'BDE', 'Savon', 30, 'Léa'],
          ['17/10', 'BDE', 'Cahier 96 p.', 20, 'Tom'],
          ['18/10', 'Hall A', 'Dentifrice', 25, 'Inès'],
        ] },
        { type: 'graphique', kind: 'barresH', data: { titre: 'Articles réellement collectés, par point (doublons retirés)', items: [
          { label: 'Pharmacie', valeur: 900 }, { label: 'Hall A', valeur: 650 }, { label: 'Cafétéria', valeur: 500 },
          { label: 'BDE', valeur: 450 }, { label: 'Bibliothèque', valeur: 300 } ], note: 'Total : 2 800 articles, soit 560 kits. Les doublons venaient du BDE (150) et du Hall A (50).' } },
        { type: 'formule', titre: 'Repérer les doublons, puis compter', code: 'Colonne Clé :      =[@Date]&[@Point]&[@Article]&[@Qté]\nColonne Doublon : =NB.SI([Clé]; [@Clé])>1\nTCD : lignes = Point · valeurs = Somme de Qté' },
        { type: 'texte', html: 'Attention : deux lignes identiques ne sont pas toujours un doublon. On vérifie avec la personne qui a saisi avant de supprimer.' },
      ],
    },
  },

  // ================= COMMERCES =================
  {
    id: 'commerces-noble', lieu: 'commerces', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [-4, 5.6, 0],
    texte: '« On aide le quartier, et on soutient les jeunes du campus. »',
    detail: {
      titre: 'Les conventions de partenariat',
      blocs: [
        { type: 'table', titre: 'Ce que chacun donne, et ce qu’on lui a promis', colonnes: ['Commerce', 'Don', 'Contrepartie promise', 'Faite ?'], surligne: [2, 3], lignes: [
          ['Pharmacie', '900 articles d’hygiène', 'Remerciement sur Instagram', 'oui'],
          ['Supérette', 'Savons à prix coûtant', 'Affiche « point de collecte »', 'oui'],
          ['Papeterie', 'Remise sur les cahiers', 'Logo sur l’affiche', 'non'],
          ['Boulangerie', 'Goûter des bénévoles', 'Logo sur l’affiche', 'non'],
        ] },
        { type: 'texte', html: 'L’argumentaire, c’est la visibilité locale. Une contrepartie oubliée, et le partenaire ne revient pas l’an prochain.' },
      ],
    },
  },
  {
    id: 'commerces-sombre', lieu: 'commerces', dim: 'motivation', nuance: 'cachée', visible: 'pres', objet: 'cartons', pos: [-2, 3.2, -7.5],
    texte: 'Derrière la pharmacie : donner, c’est aussi écouler des produits proches de leur date limite.',
    detail: {
      titre: 'Ce que montrent les chiffres du tri',
      blocs: [
        { type: 'texte', html: 'Sur les <b>900 articles</b> donnés par la pharmacie, <b>50</b> ont été rejetés au tri, dont <b>45</b> parce qu’ils étaient périmés.' },
        { type: 'graphique', kind: 'barresH', data: { titre: 'Rejets de la pharmacie, par motif (en articles)', items: [
          { label: 'Périmé', valeur: 45 }, { label: 'Inadapté', valeur: 5 }, { label: 'Entamé', valeur: 0 } ] } },
        { type: 'texte', html: 'Ce n’est pas forcément malhonnête : le don reste utile. Mais le tri a un coût. On peut fixer une règle simple, par exemple « pas de produit à moins de 6 mois de sa date limite ».' },
      ],
    },
  },
  {
    id: 'commerces-part', lieu: 'commerces', dim: 'donnees', nuance: 'une question', visible: 'moyen', pos: [4, 5.6, 1],
    texte: '« Qui a le plus donné ? Qui faut-il remercier en premier ? »',
    detail: {
      titre: 'Répondre avec le % du total général',
      blocs: [
        { type: 'graphique', kind: 'barresH', data: { titre: 'Valeur estimée des dons, par commerce', items: [
          { label: 'Pharmacie', valeur: 1260, texte: '1 260 € · 46,7 %' },
          { label: 'Supérette', valeur: 780, texte: '780 € · 28,9 %' },
          { label: 'Papeterie', valeur: 540, texte: '540 € · 20,0 %' },
          { label: 'Boulangerie', valeur: 120, texte: '120 € · 4,4 %' },
        ], note: 'Total : 2 700 €. Barres triées de la plus grande à la plus petite.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'TCD : lignes = Commerce · valeurs = Somme de Valeur estimée\nAjouter une 2e fois Valeur estimée\n   → Afficher les valeurs → « % du total général »\nTrier par valeur décroissante' },
        { type: 'texte', html: 'La valeur est estimée par le commerçant lui-même. Si elle sert à un reçu fiscal, elle doit être justifiée : à vérifier avant de l’écrire.' },
      ],
    },
  },

  // ================= MAIRIE =================
  {
    id: 'mairie-noble', lieu: 'mairie', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [3.5, 7, -2],
    texte: '« Une action visible pour la jeunesse de la commune. Je vous prête la salle, mais je veux le logo de la mairie sur l’affiche. »',
    detail: {
      titre: 'Ce que la mairie attend en échange',
      blocs: [
        { type: 'table', titre: 'Suivi de la subvention', colonnes: ['Élément', 'Valeur'], lignes: [
          ['Montant demandé', '1 500 €'], ['Montant accordé', '1 200 €'],
          ['Conditions', 'logo sur l’affiche, photo de la remise'],
          ['Compte rendu d’utilisation', 'avant le 31/01'],
          ['Si pas de compte rendu', 'subvention à rembourser'],
        ] },
        { type: 'texte', html: 'Une petite somme, mais un projet « présentable » pour la politique jeunesse de la commune : les deux y gagnent.' },
      ],
    },
  },
  {
    id: 'mairie-question', lieu: 'mairie', dim: 'donnees', nuance: 'une question', visible: 'moyen', pos: [0, 7.5, 3],
    texte: '« Pour renouveler la subvention : avez-vous fait mieux que l’an dernier ? »',
    detail: {
      titre: 'Répondre avec une évolution en %',
      blocs: [
        { type: 'table', titre: 'Les deux années côte à côte', colonnes: ['Indicateur', 'Année N-1', 'Année N', 'Évolution'], lignes: [
          ['Kits remis aux élèves', '380', '410', '+7,9 %'],
          ['Bénévoles actifs', '22', '31', '+40,9 %'],
          ['Subvention de la mairie', '1 500 €', '1 200 €', '−20,0 %'],
          ['Coût par kit remis', '9,80 €', '11,40 €', '+16,3 %'],
        ] },
        { type: 'graphique', kind: 'evolution', data: { titre: 'Évolution entre N-1 et N', items: [
          { label: 'Kits remis', pct: 7.9 }, { label: 'Bénévoles', pct: 40.9 }, { label: 'Subvention', pct: -20 }, { label: 'Coût par kit', pct: 16.3 } ],
          note: 'La couleur indique le sens de la variation, pas si c’est bien ou mal : un coût qui monte est une hausse.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'TCD → Afficher les valeurs → « Différence en % par rapport à »\n   champ de base : Année · élément : (précédent)\nOu en formule : =(N − N-1) / N-1' },
        { type: 'texte', html: 'Plus de kits et plus de bénévoles, mais chaque kit coûte plus cher et l’aide baisse : la réponse honnête n’est ni « oui » ni « non ».' },
      ],
    },
  },
  {
    id: 'mairie-tresorerie', lieu: 'mairie', dim: 'risque', nuance: 'le calendrier', visible: 'pres', objet: 'calendrier', pos: [-8, 4.6, 4],
    texte: 'Au tableau d’affichage : la subvention sera versée le 10/12. Le transport, lui, se paie le 12/11.',
    detail: {
      titre: 'Un trou de trésorerie, et une échéance à ne pas rater',
      blocs: [
        { type: 'table', titre: 'Entrées et sorties d’argent, dans l’ordre des dates', colonnes: ['Date', 'Opération', 'Montant', 'Solde'], surligne: [2, 3], lignes: [
          ['01/11', 'Solde de départ', '', '2 300 €'],
          ['05/11', 'Achats complémentaires', '−926 €', '1 374 €'],
          ['12/11', 'Transporteur', '−1 248 €', '126 €'],
          ['24/11', 'Port (manutention et stockage)', '−670 €', '−544 €'],
          ['10/12', 'Subvention de la mairie', '+1 200 €', '656 €'],
        ] },
        { type: 'texte', html: 'Pendant 16 jours, le compte est à découvert : quelqu’un du bureau avance l’argent. Et si le compte rendu n’est pas rendu le 31/01, la subvention est à rembourser.' },
        { type: 'formule', titre: 'Une alerte de date dans Excel', code: 'Jours restants : =[@Échéance] - AUJOURDHUI()\nAlerte :         =SI([@[Jours restants]]<15; "À faire !"; "")\n+ mise en forme conditionnelle sur la colonne Alerte' },
      ],
    },
  },

  // ================= PLATEFORME DE DONS =================
  {
    id: 'plateforme-noble', lieu: 'plateforme', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [0, 8.5, 0],
    texte: '« Donner en deux clics, même de loin : les familles, les anciens élèves. »',
    detail: {
      titre: 'L’argent en ligne',
      blocs: [
        { type: 'chiffres', items: [['86', 'dons en ligne'], ['2 150 €', 'donnés'], ['25 €', 'don médian']] },
        { type: 'texte', html: 'Simple, rapide, partageable sur les réseaux : c’est ce qui fait venir des donateurs qui ne passeront jamais au campus. La plateforme garde une partie de chaque don pour ses frais.' },
      ],
    },
  },
  {
    id: 'plateforme-pourboire', lieu: 'plateforme', dim: 'risque', nuance: 'le « pourboire »', visible: 'pres', objet: 'telephone', pos: [4, 3.6, 3],
    texte: 'À chaque don, l’écran propose d’ajouter 12 % de « pourboire »… pour la plateforme, pas pour le projet.',
    detail: {
      titre: 'Ce que paie le donateur, ce que reçoit l’association',
      blocs: [
        { type: 'table', titre: 'Un don de 25 €', colonnes: ['', 'Montant'], lignes: [
          ['Payé par le donateur (don + pourboire)', '28,00 €'],
          ['Pourboire, gardé par la plateforme', '3,00 €'],
          ['Frais de transaction (8 %)', '2,00 €'],
          ['Reçu par l’association', '23,00 €'],
        ] },
        { type: 'chiffres', items: [['258 €', 'de pourboires payés par les donateurs'], ['172 €', 'de frais'], ['1 978 €', 'nets pour l’association']] },
        { type: 'texte', html: 'Beaucoup de donateurs croient que le pourboire va au projet. Le dire clairement sur la page de collecte fait partie du respect des donateurs.' },
      ],
    },
  },
  {
    id: 'plateforme-rapprochement', lieu: 'plateforme', dim: 'donnees', nuance: 'deux fichiers', visible: 'moyen', pos: [-3, 5.2, 1.5],
    texte: '« L’argent annoncé est-il bien arrivé sur le compte ? » 1 978 € annoncés, 1 838 € sur le relevé.',
    detail: {
      titre: 'Rapprocher l’export de la plateforme et le relevé bancaire',
      blocs: [
        { type: 'table', titre: 'Export de la plateforme (extrait)', colonnes: ['N° transaction', 'Date', 'Net', 'Sur le relevé ?'], surligne: [2, 3], lignes: [
          ['TR-4471', '14/11', '23,00 €', '18/11'], ['TR-4472', '14/11', '46,00 €', '18/11'],
          ['TR-4498', '29/11', '92,00 €', 'non trouvé'], ['TR-4499', '30/11', '48,00 €', 'non trouvé'],
        ] },
        { type: 'formule', titre: 'La colonne « Sur le relevé ? »', code: '=RECHERCHEX([@[N° transaction]]; Relevé[Référence]; Relevé[Date]; "non trouvé")' },
        { type: 'texte', html: 'Les 140 € « non trouvés » ne sont pas perdus : la plateforme reverse les dons par paquets, une fois par mois. Le rapprochement dit <b>lesquels</b> attendre, et à partir de quand s’inquiéter.' },
      ],
    },
  },

  // ================= LOCAL DE TRI =================
  {
    id: 'tri-noble', lieu: 'tri', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [0, 7.6, 0],
    texte: '« Transformer un tas de dons en kits utiles et dignes. Et on voit le projet avancer. »',
    detail: {
      titre: 'La nomenclature : ce qu’est un kit',
      blocs: [
        { type: 'table', titre: 'Un kit = 5 articles', colonnes: ['Article', 'Qté par kit', 'Catégorie'], lignes: [
          ['Savon', 1, 'Hygiène'], ['Brosse à dents', 1, 'Hygiène'], ['Dentifrice', 1, 'Hygiène'], ['Cahier 96 p.', 1, 'Scolaire'], ['Stylos (lot)', 1, 'Scolaire'],
        ] },
        { type: 'texte', html: 'C’est cette table qui permet de passer des <b>articles</b> (ce qu’on collecte) aux <b>kits</b> (ce qu’on promet).' },
      ],
    },
  },
  {
    id: 'tri-rebuts', lieu: 'tri', dim: 'donnees', nuance: 'un registre', visible: 'pres', objet: 'registre', pos: [0, 2.6, 5], enigme: 55,
    texte: 'Le registre du tri : 275 articles rejetés, l’équivalent de 55 kits.',
    detail: {
      titre: 'D’où viennent les dons inutilisables ?',
      blocs: [
        { type: 'graphique', kind: 'barres100', data: {
          titre: 'Part des articles rejetés, par motif (en % des articles de chaque point)',
          categories: ['Hall A', 'Cafétéria', 'BDE', 'Bibliothèque', 'Pharmacie'],
          segments: [
            { nom: 'Accepté', couleur: C.neutre, valeurs: [625, 395, 368, 287, 850] },
            { nom: 'Périmé', couleur: C.s1, valeurs: [8, 40, 22, 5, 45] },
            { nom: 'Entamé', couleur: C.s2, valeurs: [10, 45, 40, 5, 0] },
            { nom: 'Inadapté', couleur: C.s3, valeurs: [7, 20, 20, 3, 5] },
          ],
          sansPremier: true, note: 'Les articles acceptés (le reste, jusqu’à 100 %) ne sont pas dessinés.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'TCD : lignes = Motif · colonnes = Point de collecte\n     valeurs = Nombre d’articles\nAfficher les valeurs → « % du total de la colonne »' },
        { type: 'texte', html: 'À la cafétéria et au BDE, près d’un article sur cinq part au rebut : ce sont les bacs sans surveillance. Le tri révèle ce que la collecte ne montrait pas.' },
      ],
    },
  },
  {
    id: 'tri-incomplets', lieu: 'tri', dim: 'risque', nuance: 'l’article qui manque', visible: 'pres', objet: 'bac', pos: [-7, 2.4, 3], enigme: 25,
    texte: 'Le bac des brosses à dents est vide : 25 kits ne peuvent pas être montés.',
    detail: {
      titre: 'L’article limitant',
      blocs: [
        { type: 'graphique', kind: 'barresH', data: { titre: 'Kits possibles avec le stock de chaque article', items: [
          { label: 'Savon', valeur: 525 }, { label: 'Dentifrice', valeur: 515 }, { label: 'Cahier 96 p.', valeur: 505 },
          { label: 'Stylos (lot)', valeur: 500 }, { label: 'Brosse à dents', valeur: 480, accent: true } ],
          note: '2 525 articles acceptés, de quoi faire 505 kits en moyenne. Mais un kit sans brosse à dents n’est pas un kit : on en monte 480.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'Kits possibles : =ENT([@Stock] / [@[Qté par kit]])\nKits montables : =MIN(Stock[Kits possibles])\nArticle limitant : =RECHERCHEX(MIN(Stock[Kits possibles]); Stock[Kits possibles]; Stock[Article])' },
        { type: 'texte', html: 'Une collecte « au hasard » donne toujours trop de savons et pas assez de brosses. Suivre ce calcul pendant la collecte permet de demander ce qui manque.' },
      ],
    },
  },

  // ================= TRANSPORTEUR =================
  {
    id: 'transport-noble', lieu: 'transport', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [3, 5.4, 0],
    texte: '« Mettre nos camions au service d’une cause : on vous fait un tarif solidaire, −40 %. »',
    detail: {
      titre: 'Le devis du transporteur',
      blocs: [
        { type: 'chiffres', items: [['48', 'cartons à transporter'], ['−40 %', 'tarif solidaire'], ['1 248 €', 'facturés']] },
        { type: 'texte', html: 'Pour le transporteur, c’est aussi une image : son logo sur la page du projet, un nouveau type de client.' },
      ],
    },
  },
  {
    id: 'transport-sombre', lieu: 'transport', dim: 'motivation', nuance: 'cachée', visible: 'pres', objet: 'remorque', pos: [7, 3, -2],
    texte: 'La remorque partait à moitié vide de toute façon. Et en bas du devis : « tarif solidaire valable jusqu’au 31/12 ».',
    detail: {
      titre: 'Ce que coûtera l’envoi l’an prochain',
      blocs: [
        { type: 'table', titre: 'Prix par carton, selon le poids', colonnes: ['Tranche de poids', 'Tarif public', 'Tarif solidaire'], lignes: [
          ['0 à 5 kg', '25 €', '15 €'], ['5 à 10 kg', '40 €', '24 €'], ['10 à 15 kg', '57 €', '34 €'], ['15 à 20 kg', '73 €', '44 €'],
        ] },
        { type: 'chiffres', items: [['1 248 €', 'cette année'], ['2 082 €', 'au tarif public'], ['+834 €', 'à trouver l’an prochain']] },
        { type: 'texte', html: 'Remplir des capacités vides avec un client « solidaire », c’est une bonne affaire pour les deux. Il faut juste le savoir pour le budget suivant.' },
      ],
    },
  },
  {
    id: 'transport-tranches', lieu: 'transport', dim: 'donnees', nuance: 'une question', visible: 'moyen', pos: [-2, 6.8, -7],
    texte: '« Combien coûte l’envoi selon le poids des cartons ? »',
    detail: {
      titre: 'Un TCD par tranches de poids',
      blocs: [
        { type: 'graphique', kind: 'barresH', data: { titre: 'Nombre de cartons par tranche de poids', items: [
          { label: '0 à 5 kg', valeur: 6, texte: '6 cartons · 90 €' },
          { label: '5 à 10 kg', valeur: 30, texte: '30 cartons · 720 €' },
          { label: '10 à 15 kg', valeur: 9, texte: '9 cartons · 306 €' },
          { label: '15 à 20 kg', valeur: 3, texte: '3 cartons · 132 €' },
        ], note: 'Total : 48 cartons, 1 248 €.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'TCD : lignes = Poids (kg)\nClic droit sur une valeur de Poids → Grouper\n   Début 0 · Fin 20 · Par 5\nValeurs = Nombre de cartons, Somme de Coût' },
        { type: 'texte', html: 'Les 12 cartons de plus de 10 kg coûtent plus d’un tiers du transport. Mieux équilibrer les cartons au tri ferait baisser la facture.' },
      ],
    },
  },

  // ================= PORT =================
  {
    id: 'port-noble', lieu: 'port', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [-4, 6.6, -3],
    texte: '« Faire passer l’aide, c’est notre métier. Et une association, c’est un client simple. »',
    detail: {
      titre: 'Les papiers qui accompagnent les cartons',
      blocs: [
        { type: 'table', titre: 'Documents d’expédition', colonnes: ['Document', 'Ce qu’il dit', 'Clé'], lignes: [
          ['Bordereau du transporteur', 'les cartons partis du dépôt', 'n° de carton'],
          ['Liste de colisage', 'ce que contient chaque carton', 'n° de carton'],
          ['Connaissement', 'ce qui est monté sur le bateau', 'n° de conteneur'],
          ['Facture pro forma', 'la valeur déclarée pour la douane', 'n° de carton'],
        ] },
        { type: 'texte', html: 'Quatre papiers, une même clé : le n° de carton. C’est lui qui permettra de savoir où un carton s’est perdu.' },
      ],
    },
  },
  {
    id: 'port-cartons', lieu: 'port', dim: 'risque', nuance: 'deux fichiers', visible: 'pres', objet: 'planchette', pos: [3, 2.4, 1], enigme: 20,
    texte: '48 cartons sont partis de chez le transporteur, 46 ont été embarqués. Il manque 2 cartons, soit 20 kits.',
    detail: {
      titre: 'Rapprocher deux fichiers par le n° de carton',
      blocs: [
        { type: 'table', titre: 'Bordereau du transporteur (extrait)', colonnes: ['N° carton', 'Kits', 'Parti le', 'Embarqué le'], surligne: [2, 5], lignes: [
          ['C-015', 10, '12/11', '14/11'], ['C-016', 10, '12/11', '14/11'], ['C-017', 10, '12/11', 'introuvable'], ['C-018', 10, '12/11', '14/11'],
          ['C-030', 10, '13/11', '15/11'], ['C-031', 10, '13/11', 'introuvable'], ['C-032', 10, '13/11', '15/11'],
        ] },
        { type: 'table', titre: 'Liste de colisage du port (extrait)', colonnes: ['N° carton', 'Embarqué le', 'Conteneur'], lignes: [
          ['C-015', '14/11', 'MSKU 41'], ['C-016', '14/11', 'MSKU 41'], ['C-018', '14/11', 'MSKU 41'], ['C-030', '15/11', 'MSKU 41'], ['C-032', '15/11', 'MSKU 41'],
        ] },
        { type: 'formule', titre: 'La colonne « Embarqué le » du bordereau', code: '=RECHERCHEX([@[N° carton]]; Colisage[N° carton]; Colisage[Embarqué le]; "introuvable")' },
        { type: 'texte', html: 'Le n° de carton est la clé commune aux deux fichiers. Sans lui, on saurait qu’il manque 20 kits, mais ni lesquels ni où les chercher.' },
      ],
    },
  },
  {
    id: 'port-attente', lieu: 'port', dim: 'donnees', nuance: 'le conteneur', visible: 'pres', objet: 'conteneur', pos: [-7, 4, 5],
    texte: 'Le conteneur attend sur le quai depuis 9 jours. Le stockage se paie à la journée.',
    detail: {
      titre: 'Un calcul simple sur des dates',
      blocs: [
        { type: 'table', titre: 'Le conteneur MSKU 41', colonnes: ['Étape', 'Date'], lignes: [
          ['Conteneur rempli', '15/11'], ['Départ du bateau prévu', '18/11'], ['Départ réel', '24/11'],
        ] },
        { type: 'chiffres', items: [['9 jours', 'à quai'], ['30 €', 'par jour de stockage'], ['270 €', 'non prévus au budget']] },
        { type: 'formule', titre: 'Dans Excel', code: 'Jours à quai : =[@[Départ réel]] - [@[Conteneur rempli]]\nCoût :          =[@[Jours à quai]] * 30\n(une date est un nombre : la soustraction donne des jours)' },
      ],
    },
  },

  // ================= DOUANE =================
  {
    id: 'douane-noble', lieu: 'douane', dim: 'motivation', nuance: 'sa mission', visible: 'loin', pos: [0, 5, 0],
    texte: '« Notre mission, c’est de contrôler ce qui entre. Un dossier propre passe vite. »',
    detail: {
      titre: 'Ce que la douane regarde',
      blocs: [
        { type: 'table', titre: 'La déclaration, carton par carton', colonnes: ['Champ', 'Exemple'], lignes: [
          ['N° de carton', 'C-024'], ['Contenu', '10 kits hygiène et école'], ['Valeur déclarée', '62 €'], ['Produits réglementés', 'aucun'],
        ] },
        { type: 'texte', html: 'La douane n’a pas de « motivation » militante : elle applique des règles, qui changent d’un pays à l’autre. Les règles réelles sont à vérifier pour le pays de destination.' },
      ],
    },
  },
  {
    id: 'douane-medicaments', lieu: 'douane', dim: 'risque', nuance: 'un carton ouvert', visible: 'pres', objet: 'cartonOuvert', pos: [-2, 2.6, -4.5], enigme: 15,
    texte: 'Un donateur avait glissé des boîtes de médicaments dans 15 trousses : la douane retire les 15 kits.',
    detail: {
      titre: 'Combien de temps reste-t-on bloqué, selon le contenu ?',
      blocs: [
        { type: 'graphique', kind: 'barresH', data: { titre: 'Jours de blocage en douane, par contenu des cartons (moyenne)', lw: 150, items: [
          { label: 'Scolaire seulement', valeur: 2, texte: '2 j (max 4)' },
          { label: 'Hygiène', valeur: 6, texte: '6 j (max 11)' },
          { label: 'Hygiène + liquides', valeur: 9, texte: '9 j (max 16)' },
          { label: 'Avec médicaments', valeur: 21, texte: '21 j, puis retirés', accent: true },
        ] } },
        { type: 'formule', titre: 'Dans Excel', code: 'TCD : lignes = Contenu · valeurs = Jours de blocage\n   → Paramètres des champs de valeurs → Moyenne\n   ajouter une 2e fois Jours de blocage → Max' },
        { type: 'texte', html: 'Un seul produit réglementé bloque tout un carton. La règle à donner aux donateurs : <b>pas de médicaments, pas de liquides</b>.' },
      ],
    },
  },
  {
    id: 'douane-facilitation', lieu: 'douane', dim: 'risque', nuance: 'sans reçu', visible: 'pres', objet: 'enveloppe', pos: [3, 2.2, -4],
    texte: 'Dans les dépenses : « frais de facilitation, 80 € ». Pas de reçu.',
    detail: {
      titre: 'Une dépense sans justificatif',
      blocs: [
        { type: 'table', titre: 'Journal des dépenses (extrait)', colonnes: ['Date', 'Libellé', 'Montant', 'Justificatif'], surligne: [2], lignes: [
          ['26/11', 'Droits de douane', '530 €', 'quittance n° 8812'],
          ['26/11', 'Transport port → école', '150 €', 'facture'],
          ['27/11', 'Frais de facilitation', '80 €', ''],
        ] },
        { type: 'formule', titre: 'Trouver les dépenses sans justificatif', code: 'Filtre sur Justificatif → (Vides)\nou : =NB.SI.ENS(Dépenses[Justificatif]; "")' },
        { type: 'texte', html: 'On ne sait pas ce que c’est : un frais légal mal nommé, un pourboire, une demande de corruption. La règle à se donner : pas de paiement sans reçu, et sinon l’écrire et le signaler au bureau.' },
      ],
    },
  },

  // ================= ÉCOLE PARTENAIRE =================
  {
    id: 'ecole-noble', lieu: 'ecole', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [0, 11, 0],
    texte: '« Équiper nos élèves pour la rentrée : ici, beaucoup de familles ne peuvent pas acheter un cahier. »',
    detail: {
      titre: 'L’accusé de réception',
      blocs: [
        { type: 'table', titre: 'Ce que l’école déclare avoir reçu', colonnes: ['', 'Attendu', 'Reçu'], lignes: [
          ['Cartons', 46, 46], ['Kits', 460, 445], ['Cartons ouverts', 0, 2],
        ] },
        { type: 'texte', html: 'Pour l’école, c’est un partenariat qui donne de la légitimité auprès des familles. Pour l’association, c’est le maillon le moins contrôlable : tout repose sur la confiance… et sur deux listes.' },
      ],
    },
  },
  {
    id: 'ecole-reserve', lieu: 'ecole', dim: 'risque', nuance: 'la réserve', visible: 'pres', objet: 'reserve', pos: [-7, 4.2, -6], enigme: 25,
    texte: 'Dans la réserve, des cartons jamais ouverts : 25 kits reçus, mais pas distribués.',
    detail: {
      titre: 'Reçu ne veut pas dire distribué',
      blocs: [
        { type: 'graphique', kind: 'cascade', data: { titre: 'Du reçu au distribué (en kits)', etapes: [
          { label: 'Reçus', valeur: 445, total: true }, { label: 'En réserve', valeur: -25 }, { label: 'Distribués', valeur: 420, total: true } ] } },
        { type: 'formule', titre: 'Rapprocher l’accusé de réception et la liste de distribution', code: '=RECHERCHEX([@[N° kit]]; Distribution[N° kit]; Distribution[Remis le]; "non distribué")' },
        { type: 'texte', html: 'Les « non distribué » donnent les n° de kits restés dans la réserve. Pourquoi ? Une distribution prévue plus tard, un stock gardé pour d’autres usages… La liste ne le dit pas : il faut le demander au partenaire.' },
      ],
    },
  },
  {
    id: 'ecole-horsliste', lieu: 'ecole', dim: 'risque', nuance: 'deux listes', visible: 'pres', objet: 'liste', pos: [7, 4.6, 6], enigme: 10,
    texte: 'Sur la liste de distribution, 10 enfants ne figurent pas sur la liste des inscrits.',
    detail: {
      titre: 'Distribués, mais à qui ?',
      blocs: [
        { type: 'table', titre: 'Liste de distribution (extrait)', colonnes: ['N° kit', 'Élève', 'Classe', 'Inscrit ?'], surligne: [2, 4], lignes: [
          ['K-0311', 'Élève 112', 'CE2', 'CE2'], ['K-0312', 'Élève 113', 'CE2', 'CE2'],
          ['K-0313', 'Élève 507', '—', 'absent de la liste'], ['K-0314', 'Élève 114', 'CM1', 'CM1'],
          ['K-0315', 'Élève 508', '—', 'absent de la liste'],
        ] },
        { type: 'formule', titre: 'La colonne « Inscrit ? »', code: '=RECHERCHEX([@Élève]; Inscrits[Élève]; Inscrits[Classe]; "absent de la liste")' },
        { type: 'texte', html: 'On ne conclut pas trop vite : des frères et sœurs ? des enfants arrivés après la rentrée ? le réseau du responsable ? Le fichier pose la question, c’est au partenaire d’y répondre.' },
      ],
    },
  },

  // ================= FAMILLES =================
  {
    id: 'familles-noble', lieu: 'familles', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [0, 6, 1],
    texte: '« Un kit utile, remis avec respect. Pas une photo de “personnes reconnaissantes”. »',
    detail: {
      titre: 'La seule donnée qui dit si le projet a servi',
      blocs: [
        { type: 'texte', html: 'Toutes les autres tables disent si le projet a été <b>fait</b>. Seule l’enquête auprès des familles dit s’il a <b>servi</b>.' },
        { type: 'table', titre: 'Enquête d’usage : 3 questions par article', colonnes: ['Question', 'Réponses possibles'], lignes: [
          ['L’article a-t-il été utilisé ?', 'Utilisé · Inutile · Revendu ou échangé'],
          ['Pourquoi inutile ?', 'déjà équipé · pas adapté · autre'],
          ['Qu’est-ce qui manquait ?', 'texte libre'],
        ] },
      ],
    },
  },
  {
    id: 'familles-usage', lieu: 'familles', dim: 'donnees', nuance: 'l’enquête', visible: 'pres', objet: 'planchette', pos: [6, 2.4, 4],
    texte: '« Quels articles du kit servent vraiment ? » 120 familles ont répondu.',
    detail: {
      titre: 'Répondre avec le % des lignes',
      blocs: [
        { type: 'graphique', kind: 'barres100', data: {
          titre: 'Usage de chaque article du kit (en % des réponses)',
          categories: ['Savon', 'Brosse', 'Dentifrice', 'Cahier', 'Stylos'],
          segments: [
            { nom: 'Utilisé', couleur: C.s1, valeurs: [110, 112, 100, 95, 60] },
            { nom: 'Inutile', couleur: C.s2, valeurs: [2, 3, 5, 5, 40] },
            { nom: 'Revendu ou échangé', couleur: C.s3, valeurs: [8, 5, 15, 20, 20] },
          ],
          note: 'Au-dessus de chaque barre : la part « Utilisé ». Les stylos servent à un enfant sur deux : beaucoup en avaient déjà.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'TCD : lignes = Article · colonnes = Usage\n     valeurs = Nombre de réponses\nAfficher les valeurs → « % du total de la ligne »' },
        { type: 'texte', html: 'Revendre un cahier pour acheter de l’huile n’est pas une « faute » : c’est une stratégie de survie. Le chiffre dit surtout ce qu’il faudrait mettre dans le kit.' },
      ],
    },
  },
  {
    id: 'familles-photo', lieu: 'familles', dim: 'risque', nuance: 'les photos', visible: 'pres', objet: 'appareil', pos: [-6, 3.4, -4],
    texte: 'Sur les 12 photos de remise envoyées par l’école, on reconnaît toujours les 4 mêmes enfants.',
    detail: {
      titre: 'Une photo n’est pas une preuve',
      blocs: [
        { type: 'chiffres', items: [['12', 'photos reçues'], ['4', 'enfants différents'], ['420', 'kits déclarés distribués']] },
        { type: 'texte', html: 'Deux risques à la fois : une <b>preuve fragile</b> (les photos ne prouvent pas 420 remises) et une <b>mise en scène</b> qui peut humilier les enfants. Une liste signée, rapprochée de la liste des inscrits, prouve davantage, sans visage.' },
      ],
    },
  },

  // ================= MARCHÉ LOCAL =================
  {
    id: 'fournisseur-noble', lieu: 'fournisseur', dim: 'motivation', nuance: 'affichée', visible: 'loin', pos: [0, 5.4, 0],
    texte: '« Des produits adaptés au climat et aux habitudes d’ici, et l’économie locale qui travaille. »',
    detail: {
      titre: 'Acheter sur place : le prix d’un kit',
      blocs: [
        { type: 'table', titre: 'Prix au marché local', colonnes: ['Article', 'Prix'], lignes: [
          ['Savon', '0,90 €'], ['Brosse à dents', '0,60 €'], ['Dentifrice', '1,40 €'], ['Cahier 96 p.', '1,80 €'], ['Stylos (lot)', '1,50 €'], ['Kit complet', '6,20 €'],
        ] },
        { type: 'texte', html: 'Pas de transport, pas de douane, des marques que les familles connaissent. C’est l’alternative que personne ne pose au départ.' },
      ],
    },
  },
  {
    id: 'fournisseur-scenarios', lieu: 'fournisseur', dim: 'donnees', nuance: 'une question', visible: 'moyen', pos: [0, 5.4, -4],
    texte: '« Envoyer des kits ou les acheter sur place : combien coûte un kit remis ? »',
    detail: {
      titre: 'Deux scénarios, poste par poste',
      blocs: [
        { type: 'graphique', kind: 'empile', data: {
          titre: 'Coût total pour 410 kits remis, par poste',
          categories: ['Collecter et envoyer', 'Acheter sur place'],
          segments: [
            { nom: 'Achats', couleur: C.s1, valeurs: [926, 2542] },
            { nom: 'Tri, emballage, transport', couleur: C.s2, valeurs: [1248 + 420, 150] },
            { nom: 'Port, douane, assurance', couleur: C.s3, valeurs: [2080, 76] },
          ],
          totaux: ['4 674 € · 11,40 € / kit', '2 768 € · 6,75 € / kit'],
          note: 'Envoyer : achats complémentaires 926 €, tri et emballage 420 €, transport 1 248 €, port 670 €, douane 610 €, assurance 800 €. Sur place : 410 kits à 6,20 €, transport local 150 €, frais de virement 76 €.' } },
        { type: 'formule', titre: 'Dans Excel', code: 'Une ligne par poste, une colonne par scénario\nTotal :          =SOMME(Envoyer[Montant])\nCoût par kit :   =[@Total] / Kits_remis\nGraphique : histogramme empilé, une barre par scénario' },
        { type: 'texte', html: 'Acheter sur place coûte presque deux fois moins cher par kit. Mais la collecte crée aussi de l’engagement sur le campus, qui n’a pas de prix dans ce tableau. C’est le débat de fin.' },
      ],
    },
  },
  {
    id: 'fournisseur-prix', lieu: 'fournisseur', dim: 'risque', nuance: 'l’ardoise des prix', visible: 'pres', objet: 'prix', pos: [-6, 4.6, 4],
    texte: 'Sur l’ardoise, les prix ont changé depuis que l’on sait qu’une association va acheter 410 kits.',
    detail: {
      titre: 'Quand l’acheteur arrive, les prix montent',
      blocs: [
        { type: 'graphique', kind: 'evolution', data: { titre: 'Évolution des prix depuis l’annonce de l’achat', items: [
          { label: 'Savon', pct: 11.1 }, { label: 'Brosse', pct: 16.7 }, { label: 'Dentifrice', pct: 14.3 }, { label: 'Cahier', pct: 22.2 }, { label: 'Stylos', pct: 6.7 } ],
          note: 'Le kit passe de 6,20 € à 7,10 € (+14,5 %).' } },
        { type: 'texte', html: 'Même à 7,10 €, acheter sur place reste moins cher qu’envoyer. Mais il faut transférer l’argent (frais, confiance) et le projet est moins « visible » pour les donateurs : chaque scénario a ses risques.' },
      ],
    },
  },
];

// Le contenu intégré, sous la forme commune à tous les contenus (contenu.js) : c'est lui qu'on remplace
// quand un prof charge ses propres contenus.
export const CONTENU = {
  titre: 'Excel pour l’humanitaire', langue: 'fr', auteur: 'François Parlant',
  question: `Où sont passés les ${ENIGME.manquants} autres ?`,
  consigne: '<p>Chaque lieu cache une <b>motivation</b>, un <b>risque</b> et des <b>données</b>. Tout ce que vous trouvez se range dans le carnet 📋.</p>',
  dimensions: DIMENSIONS,
  enigme: {
    depart: ENIGME.annonces, arrivee: ENIGME.remis, ecart: ENIGME.manquants, unite: 'kits',
    libelle_depart: 'kits annoncés au départ', libelle_arrivee: 'remis aux élèves inscrits',
    court_depart: 'Kits annoncés', court_arrivee: 'Remis aux inscrits',
    titre_cascade: `Des ${ENIGME.annonces} kits annoncés aux ${ENIGME.remis} remis`,
  },
  lieux: {},
  decouvertes: DECOUVERTES,
  chaine: CHAINE,
};
