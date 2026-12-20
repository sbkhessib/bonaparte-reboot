/**
 * Données de démonstration de Bonaparte Reboot.
 * - Les éléments marqués `fictif: true` sont inventés pour la démonstration et sont affichés avec un badge « Fictif ».
 * - Les informations institutionnelles reprennent uniquement des faits publiés sur lycee-bonaparte.fr (consulté le 20/12/2026).
 * Aucune donnée personnelle réelle.
 */
window.BR_DATA = {
  officialSite: 'https://lycee-bonaparte.fr/',
  officialPages: {
    admissions: 'https://lycee-bonaparte.fr/en/?p=519',
    contact: 'https://lycee-bonaparte.fr/en/contact-us/',
    enseignement: 'https://lycee-bonaparte.fr/en/?p=347',
    projet: 'https://lycee-bonaparte.fr/en/educational-excellence-at-the-service-of-all-students/'
  },

  // Chiffres clés : uniquement des valeurs publiées par le lycée (arrondies à l'inférieur quand les pages divergent).
  keyFigures: [
    { value: '40+', label: "ans d'enseignement français à Doha" },
    { value: '2 100+', label: 'élèves de la maternelle à la Terminale' },
    { value: '70+', label: 'nationalités' },
    { value: '5', label: 'langues enseignées' }
  ],

  profiles: {
    parent:     { id: 'parent',     label: 'Parent',     email: 'parent@demo.bonaparte',     name: 'Famille Démo',     icon: '👪', desc: 'Calendrier, informations pratiques, admissions et actualités.' },
    eleve:      { id: 'eleve',      label: 'Élève',      email: 'eleve@demo.bonaparte',      name: 'Camille Démo',     icon: '🎒', desc: 'Agenda, clubs, inscription simulée et orientation.' },
    enseignant: { id: 'enseignant', label: 'Enseignant', email: 'enseignant@demo.bonaparte', name: 'M. Démo',          icon: '📚', desc: 'Annonces, calendrier et ressources pédagogiques fictives.' },
    visiteur:   { id: 'visiteur',   label: 'Visiteur',   email: 'visiteur@demo.bonaparte',   name: 'Famille visiteuse', icon: '🧭', desc: "Découvrir le lycée, les cycles et préparer une admission." }
  },

  cycles: [
    { id: 'maternelle', titre: 'Maternelle', ages: '3 – 5 ans', niveaux: 'Petite, moyenne et grande section (cycle 1)', img: 'img/expo-arts.webp', alt: "Exposition de dessins et sculptures colorés réalisés par de jeunes élèves",
      texte: "Le cycle 1 pose les bases du langage, de la vie en collectivité, de l'expression artistique et de la découverte du monde. À l'admission, la famille rencontre un enseignant.",
      points: ['Langage oral et premiers écrits', 'Activités artistiques et motrices', 'Découverte du monde et des nombres'] },
    { id: 'elementaire', titre: 'Élémentaire', ages: '6 – 10 ans', niveaux: 'Du CP au CM2 (cycles 2 et 3)', img: 'img/cour.webp', alt: 'Cour du campus entourée de bâtiments blancs et de palmiers',
      texte: "L'école élémentaire consolide les apprentissages fondamentaux : lire, écrire, compter, raisonner, avec un enseignement de l'arabe en continuité et de l'anglais.",
      points: ['Français et mathématiques', 'Anglais et arabe', 'Sciences, histoire, géographie, arts et sport'] },
    { id: 'college', titre: 'Collège', ages: '11 – 14 ans', niveaux: 'De la 6e à la 3e (cycles 3 et 4)', img: 'img/galerie-portraits.webp', alt: 'Galerie de portraits revisités réalisés par des élèves, suspendus dans le préau',
      texte: "Le collège prépare au Diplôme national du brevet (DNB). L'arabe peut être étudié comme troisième langue vivante de la 5e à la 3e, et une section européenne anglais ou arabe est possible dès la 4e.",
      points: ['Préparation au DNB', 'Section européenne dès la 4e', 'Parcours Avenir, citoyen, artistique et santé'] },
    { id: 'lycee', titre: 'Lycée', ages: '15 – 17 ans', niveaux: 'Seconde, Première, Terminale', img: 'img/maquette-campus.webp', alt: 'Maquette du campus avec ses bâtiments et son terrain de sport',
      texte: "Le lycée prépare au baccalauréat français. Trois spécialités sont choisies en Première, deux sont conservées en Terminale. Options LVC arabe et LVC espagnol, sections européennes anglais et arabe.",
      points: ['Baccalauréat français', '6 spécialités proposées', 'Certifications Cambridge et DELE'] }
  ],

  langues: ['Français', 'Arabe', 'Anglais', 'Espagnol', 'Latin'],

  specialites: [
    { id: 'maths', titre: 'Mathématiques', famille: ['sciences', 'eco'], desc: 'Raisonnement, algèbre, analyse, probabilités et algorithmique.', etudes: ['Classes préparatoires scientifiques', "Écoles d'ingénieurs", 'Licences de mathématiques, informatique, économie'] },
    { id: 'svt', titre: 'Sciences de la vie et de la Terre', famille: ['sciences', 'sante'], desc: 'Biologie, géologie, corps humain et enjeux environnementaux.', etudes: ['Études de santé', 'Licences de biologie et sciences de la Terre', 'Écoles vétérinaires, agronomie'] },
    { id: 'pc', titre: 'Physique-chimie', famille: ['sciences', 'sante'], desc: "Lois de la matière, de l'énergie, des ondes et des réactions chimiques.", etudes: ["Écoles d'ingénieurs", 'Études de santé', 'Licences de physique et chimie'] },
    { id: 'hggsp', titre: 'Histoire-géographie, géopolitique et sciences politiques', famille: ['humanites', 'droit'], desc: 'Comprendre le monde contemporain, ses puissances et ses frontières.', etudes: ['Sciences Po et IEP', 'Droit, relations internationales', 'Journalisme'] },
    { id: 'ses', titre: 'Sciences économiques et sociales', famille: ['eco', 'droit'], desc: 'Économie, sociologie et science politique.', etudes: ['Écoles de commerce', "Licences d'économie et gestion", 'Sciences Po'] },
    { id: 'llce', titre: 'Langues, littératures et cultures étrangères', famille: ['humanites', 'langues'], desc: "Approfondir une langue étrangère à travers sa littérature et sa culture.", etudes: ['Langues étrangères appliquées', 'Traduction et interprétariat', 'Études internationales'] }
  ],

  familles: [
    { id: 'sciences', titre: 'Sciences et ingénierie', icon: '🔬' },
    { id: 'sante', titre: 'Santé et vivant', icon: '🩺' },
    { id: 'eco', titre: 'Économie et gestion', icon: '📈' },
    { id: 'droit', titre: 'Droit et science politique', icon: '⚖️' },
    { id: 'humanites', titre: 'Lettres, histoire et sciences humaines', icon: '📜' },
    { id: 'langues', titre: 'Langues et international', icon: '🌍' }
  ],

  // Bonaparte Life : activités, clubs, projets et événements (vie du lycée).
  life: [
    { id: 'expo-arts', titre: "Exposition d'arts plastiques du primaire", cat: 'culture', img: 'img/expo-arts.webp', alt: 'Dessins colorés et petites sculptures exposés dans un couloir',
      resume: 'Dessins, collages et sculptures en volume réalisés par les classes du primaire.', texte: "Les classes du primaire ont exposé leurs travaux d'arts plastiques : dessins aux couleurs vives, collages et petites sculptures en carton et matériaux de récupération. L'exposition illustre le parcours d'éducation artistique et culturelle.", date: '2026-11-18', fictif: true },
    { id: 'no-plastic', titre: 'Projet « No Plastic » : la mer en suspension', cat: 'projets', img: 'img/projet-no-plastic.webp', alt: "Méduses et poisson géants fabriqués en plastique recyclé, suspendus dans un hall, avec une pancarte No Plastic",
      resume: 'Une installation géante en plastique recyclé pour sensibiliser à la pollution des océans.', texte: "Méduses suspendues, poisson géant en filet et bouteilles : cette installation réalisée à partir de déchets plastiques collectés sensibilise toute la communauté à la pollution marine. Un projet éco-citoyen associant arts plastiques et sciences.", date: '2026-10-09', fictif: true },
    { id: 'portraits', titre: 'Galerie « Chefs-d’œuvre revisités »', cat: 'culture', img: 'img/galerie-portraits.webp', alt: 'Portraits célèbres réinterprétés par des élèves, suspendus à des fils',
      resume: 'Des portraits célèbres de l’histoire de l’art réinterprétés par les collégiens.', texte: "La Joconde, La Jeune Fille à la perle… Les collégiens ont revisité des œuvres célèbres avec humour et créativité. Les travaux, suspendus dans le préau, forment une galerie ouverte à tous.", date: '2026-12-02', fictif: true },
    { id: 'robotique', titre: "Club Robotique & Fab'Lab", cat: 'clubs', img: 'img/maquette-campus.webp', alt: 'Maquette architecturale du campus',
      resume: "Concevoir, imprimer en 3D et programmer au Fab'Lab du campus.", texte: "Le Fab'Lab du campus accueille les élèves pour concevoir des objets, utiliser l'impression 3D et programmer des robots. Les créneaux et effectifs présentés sont fictifs.", date: '2026-09-15', fictif: true, club: 'robotique' },
    { id: 'theatre', titre: 'Club Théâtre', cat: 'clubs', img: 'img/cour.webp', alt: 'Cour du campus',
      resume: 'Improvisation, mise en scène et représentation de fin d’année.', texte: "Exercices d'improvisation, travail de la voix et du corps, puis préparation d'une représentation dans l'auditorium. Créneaux fictifs.", date: '2026-09-15', fictif: true, club: 'theatre' },
    { id: 'cross', titre: 'Cross solidaire du lycée', cat: 'sport', img: 'img/vue-aerienne.webp', alt: "Vue aérienne du quartier et du campus avec son terrain de football",
      resume: 'Une course sur la piste d’athlétisme au profit d’une association.', texte: "Les élèves du CP à la Terminale courent sur la piste d'athlétisme du campus. Chaque tour parrainé permet de soutenir une association. Événement fictif de démonstration.", date: '2027-01-22', fictif: true },
    { id: 'escalade', titre: "Club Escalade", cat: 'sport', img: 'img/entree-campus.webp', alt: "Entrée du campus avec l'inscription Lycée Bonaparte",
      resume: "Grimper en sécurité sur le mur d'escalade du campus.", texte: "Initiation et perfectionnement sur le mur d'escalade du campus, encadrés par un adulte. Créneaux fictifs.", date: '2026-09-15', fictif: true, club: 'escalade' },
    { id: 'francophonie', titre: 'Fête de la francophonie', cat: 'evenements', img: 'img/facade.webp', alt: 'Façade du lycée avec les drapeaux français et qatarien',
      resume: 'Lectures, chansons et jeux autour de la langue française.', texte: "La fête de la francophonie fait partie des temps forts publiés par le lycée. La date et le programme présentés ici sont fictifs.", date: '2027-03-20', fictif: true },
    { id: 'langue-arabe', titre: 'Semaine de la langue arabe', cat: 'evenements', img: 'img/cour.webp', alt: 'Cour du campus avec ses bâtiments de style traditionnel',
      resume: 'Calligraphie, contes et poésie pour célébrer la langue arabe.', texte: "La semaine de la langue arabe figure parmi les temps forts publiés par le lycée. Le programme présenté ici (ateliers de calligraphie, contes, poésie) est fictif.", date: '2026-12-14', fictif: true },
    { id: 'marche-noel', titre: 'Marché de Noël', cat: 'evenements', img: 'img/facade.webp', alt: "Entrée principale du lycée",
      resume: 'Stands des classes et des associations de parents.', texte: "Le marché de Noël fait partie des événements publiés par le lycée. Les détails présentés ici sont fictifs.", date: '2026-12-12', fictif: true },
    { id: 'creaschool', titre: 'Cré@school', cat: 'projets', img: 'img/expo-arts.webp', alt: "Travaux d'élèves exposés",
      resume: 'Un temps fort dédié à la créativité des élèves.', texte: "Cré@school est un temps fort cité par le lycée. Le descriptif présenté ici est fictif.", date: '2027-04-08', fictif: true }
  ],
  lifeCategories: [
    { id: 'clubs', label: 'Clubs' }, { id: 'sport', label: 'Sport' }, { id: 'culture', label: 'Culture' },
    { id: 'evenements', label: 'Événements' }, { id: 'projets', label: 'Projets' }
  ],

  clubs: [
    { id: 'robotique', nom: "Robotique & Fab'Lab", cat: 'Sciences', jour: 'Lundi', heure: '15h30 – 17h00', places: 16, niveaux: 'Collège – Lycée', desc: "Conception, impression 3D et programmation de robots au Fab'Lab." },
    { id: 'theatre', nom: 'Théâtre', cat: 'Arts', jour: 'Mardi', heure: '15h30 – 17h00', places: 20, niveaux: 'Collège – Lycée', desc: 'Improvisation, mise en scène et spectacle de fin d’année.' },
    { id: 'chorale', nom: 'Chorale', cat: 'Arts', jour: 'Mercredi', heure: '13h30 – 14h30', places: 30, niveaux: 'Élémentaire – Collège', desc: 'Chant collectif en plusieurs langues.' },
    { id: 'escalade', nom: 'Escalade', cat: 'Sport', jour: 'Mercredi', heure: '14h00 – 15h30', places: 12, niveaux: 'Collège – Lycée', desc: "Initiation et perfectionnement sur le mur d'escalade." },
    { id: 'echecs', nom: 'Échecs', cat: 'Réflexion', jour: 'Jeudi', heure: '12h30 – 13h20', places: 24, niveaux: 'Tous niveaux', desc: 'Ouvertures, tactiques et tournoi interne.' },
    { id: 'journal', nom: 'Journal du lycée', cat: 'Médias', jour: 'Jeudi', heure: '15h30 – 16h30', places: 14, niveaux: 'Collège – Lycée', desc: 'Écrire, interviewer, mettre en page et publier.' },
    { id: 'eco', nom: 'Éco-délégués « No Plastic »', cat: 'Citoyenneté', jour: 'Lundi', heure: '12h30 – 13h20', places: 18, niveaux: 'Tous niveaux', desc: 'Projets de réduction des déchets et de sensibilisation.' },
    { id: 'arts', nom: 'Arts plastiques', cat: 'Arts', jour: 'Mardi', heure: '12h30 – 13h20', places: 15, niveaux: 'Élémentaire – Collège', desc: 'Dessin, peinture, sculpture en matériaux recyclés.' },
    { id: 'mun', nom: 'Débat & Model United Nations', cat: 'Citoyenneté', jour: 'Jeudi', heure: '15h30 – 17h00', places: 20, niveaux: 'Lycée', desc: "Prise de parole, argumentation et simulations de l'ONU en anglais." },
    { id: 'natation', nom: 'Natation', cat: 'Sport', jour: 'Dimanche', heure: '15h30 – 16h30', places: 16, niveaux: 'Élémentaire – Collège', desc: 'Perfectionnement des nages à la piscine du campus.' }
  ],

  // Calendrier fictif. cat : evenement | activite | reunion | date. pour : profils concernés.
  events: [
    { id: 'e1', titre: 'Marché de Noël', date: '2026-12-12', heure: '09:00', cat: 'evenement', lieu: 'Cour principale', pour: ['tous'], desc: 'Stands des classes et des associations.' },
    { id: 'e2', titre: 'Semaine de la langue arabe — ouverture', date: '2026-12-14', heure: '08:00', cat: 'evenement', lieu: 'Auditorium', pour: ['tous'], desc: 'Lancement des ateliers de calligraphie et de contes.' },
    { id: 'e3', titre: 'Réunion parents-professeurs (collège)', date: '2026-12-16', heure: '16:00', cat: 'reunion', lieu: 'Salles de classe', pour: ['parent', 'enseignant'], desc: 'Rencontres individuelles sur rendez-vous.' },
    { id: 'e4', titre: 'Conseil pédagogique', date: '2026-12-17', heure: '14:00', cat: 'reunion', lieu: 'Salle des professeurs', pour: ['enseignant'], desc: 'Ordre du jour fictif : projets interdisciplinaires du 2e trimestre.' },
    { id: 'e5', titre: 'Spectacle de fin de trimestre', date: '2026-12-18', heure: '18:00', cat: 'evenement', lieu: 'Auditorium', pour: ['tous'], desc: 'Chorale, théâtre et danse.' },
    { id: 'e6', titre: 'Début des vacances (date fictive)', date: '2026-12-19', heure: '', cat: 'date', lieu: '', pour: ['tous'], desc: 'Date de démonstration : consultez le calendrier officiel du lycée.' },
    { id: 'e7', titre: 'Reprise des cours (date fictive)', date: '2027-01-04', heure: '07:30', cat: 'date', lieu: '', pour: ['tous'], desc: 'Date de démonstration : consultez le calendrier officiel du lycée.' },
    { id: 'e8', titre: 'Club Robotique — séance de rentrée', date: '2027-01-04', heure: '15:30', cat: 'activite', lieu: "Fab'Lab", pour: ['eleve', 'enseignant'], desc: 'Présentation du défi robotique du trimestre.' },
    { id: 'e9', titre: 'Forum des études supérieures', date: '2027-01-14', heure: '09:00', cat: 'evenement', lieu: 'Gymnase 1', pour: ['eleve', 'parent', 'enseignant'], desc: 'Rencontres avec des établissements d’enseignement supérieur (fictif).' },
    { id: 'e10', titre: 'Réunion d’information — choix des spécialités', date: '2027-01-19', heure: '17:00', cat: 'reunion', lieu: 'Auditorium', pour: ['parent', 'eleve'], desc: 'Présentation des spécialités pour les élèves de Seconde.' },
    { id: 'e11', titre: 'Cross solidaire', date: '2027-01-22', heure: '08:30', cat: 'activite', lieu: "Piste d'athlétisme", pour: ['tous'], desc: 'Course parrainée au profit d’une association.' },
    { id: 'e12', titre: 'Formation numérique — outils accessibles', date: '2027-01-27', heure: '14:00', cat: 'activite', lieu: 'Salle informatique', pour: ['enseignant'], desc: 'Atelier fictif sur la création de documents accessibles.' },
    { id: 'e13', titre: 'Journée portes ouvertes (fictive)', date: '2027-02-06', heure: '09:00', cat: 'evenement', lieu: 'Campus', pour: ['visiteur', 'parent'], desc: 'Visite de démonstration : les dates officielles sont publiées par le lycée.' },
    { id: 'e14', titre: 'Conseils de classe du 2e trimestre', date: '2027-03-08', heure: '', cat: 'date', lieu: '', pour: ['enseignant', 'parent', 'eleve'], desc: 'Période fictive.' },
    { id: 'e15', titre: 'Fête de la francophonie', date: '2027-03-20', heure: '10:00', cat: 'evenement', lieu: 'Cour principale', pour: ['tous'], desc: 'Lectures, chansons et jeux autour de la langue française.' }
  ],
  eventCategories: [
    { id: 'evenement', label: 'Événements', color: '#1C3D59' },
    { id: 'activite', label: 'Activités', color: '#2F7D5B' },
    { id: 'reunion', label: 'Réunions', color: '#8A5A12' },
    { id: 'date', label: 'Dates importantes', color: '#9B2C3A' }
  ],

  news: [
    { id: 'n1', titre: 'Le projet « No Plastic » investit le hall', cat: 'Projets', date: '2026-12-10', pour: ['tous'], img: 'img/projet-no-plastic.webp', alt: 'Installation de méduses en plastique recyclé', resume: 'Une installation géante pour sensibiliser à la pollution marine.', texte: "Les éco-délégués et les classes d'arts plastiques ont transformé le hall en fond marin. L'installation, réalisée avec des déchets plastiques collectés, restera visible jusqu'aux vacances. Article fictif de démonstration." },
    { id: 'n2', titre: 'Semaine de la langue arabe : le programme', cat: 'Vie scolaire', date: '2026-12-08', pour: ['tous'], img: 'img/cour.webp', alt: 'Cour du campus', resume: 'Ateliers de calligraphie, contes et poésie pour tous les niveaux.', texte: "Du primaire au lycée, les élèves participent à des ateliers de calligraphie, des lectures de contes et un concours de poésie. Programme fictif de démonstration." },
    { id: 'n3', titre: 'Forum des études supérieures : inscrivez-vous', cat: 'Orientation', date: '2026-12-05', pour: ['eleve', 'parent', 'enseignant'], img: 'img/maquette-campus.webp', alt: 'Maquette du campus', resume: 'Les élèves de Première et Terminale rencontreront des établissements du supérieur.', texte: "Le forum permettra aux lycéens de découvrir des formations en France, au Qatar et dans d'autres pays. Préparez vos questions avec Bonaparte Compass ! Article fictif." },
    { id: 'n4', titre: 'Galerie « Chefs-d’œuvre revisités »', cat: 'Culture', date: '2026-12-02', pour: ['tous'], img: 'img/galerie-portraits.webp', alt: 'Portraits revisités suspendus', resume: 'Les collégiens réinterprètent les grands portraits de l’histoire de l’art.', texte: "Humour, collage et couleurs : les collégiens ont revisité des œuvres célèbres. La galerie est installée dans le préau. Article fictif." },
    { id: 'n5', titre: 'Nouveau : préférences d’accessibilité sur le site', cat: 'Institution', date: '2026-11-28', pour: ['tous'], img: 'img/facade.webp', alt: 'Façade du lycée', resume: 'Taille du texte, contraste renforcé et animations réduites : Bonaparte Access est disponible.', texte: "Le bouton « Accessibilité », présent en haut de chaque page, permet d'adapter le site à ses besoins. Les préférences sont enregistrées uniquement dans votre navigateur. Article de démonstration." },
    { id: 'n6', titre: 'Exposition d’arts plastiques du primaire', cat: 'Culture', date: '2026-11-18', pour: ['tous'], img: 'img/expo-arts.webp', alt: 'Dessins et sculptures du primaire', resume: 'Les plus jeunes exposent dessins, collages et sculptures.', texte: "Les classes du primaire présentent leurs travaux de l'année. Article fictif de démonstration." },
    { id: 'n7', titre: 'Annonce : conseil pédagogique du 17 décembre', cat: 'Annonce interne', date: '2026-12-11', pour: ['enseignant'], img: 'img/cour.webp', alt: 'Cour du campus', resume: 'Rappel aux équipes : ordre du jour disponible dans les ressources.', texte: "Le conseil pédagogique portera sur les projets interdisciplinaires du 2e trimestre. Annonce fictive de démonstration." },
    { id: 'n8', titre: 'Annonce : réunion parents-professeurs du collège', cat: 'Annonce familles', date: '2026-12-09', pour: ['parent'], img: 'img/facade.webp', alt: 'Entrée du lycée', resume: 'Rencontres individuelles le 16 décembre à partir de 16h.', texte: "Les familles du collège sont invitées à rencontrer les équipes pédagogiques. Annonce fictive de démonstration." }
  ],

  resources: [
    { id: 'r1', titre: 'Fiche de séquence — modèle', type: 'Gabarit', desc: 'Structure type : objectifs, compétences, séances, évaluation.', contenu: "Objectifs de la séquence\nCompétences travaillées\nDéroulé des séances (1 à 6)\nDifférenciation et accessibilité\nÉvaluation formative et sommative" },
    { id: 'r2', titre: 'Créer des documents accessibles', type: 'Guide', desc: 'Titres structurés, contrastes, textes alternatifs, police lisible.', contenu: "1. Utiliser les styles de titres\n2. Ajouter un texte alternatif à chaque image\n3. Vérifier un contraste d'au moins 4,5:1\n4. Éviter de transmettre une information par la couleur seule\n5. Préférer une police sans empattement de 12 pt minimum" },
    { id: 'r3', titre: 'Projet interdisciplinaire « No Plastic »', type: 'Projet', desc: 'Exemple fictif associant SVT, arts plastiques et EMC.', contenu: "Disciplines : SVT, arts plastiques, EMC\nDurée : 6 semaines\nProduction finale : installation collective\nCompétences : argumenter, coopérer, créer" },
    { id: 'r4', titre: 'Gabarit de présentation Bonaparte', type: 'Gabarit', desc: 'Couleurs et typographies de la charte Bonaparte Reboot.', contenu: "Navy #10243B — titres\nChampagne #D9BD83 — accents\nIvory #F5F2EA — fonds\nTitres : Playfair Display\nTexte : Inter" },
    { id: 'r5', titre: 'Ordre du jour — conseil pédagogique', type: 'Document', desc: 'Document fictif lié à l’annonce du 17 décembre.', contenu: "1. Bilan des projets du 1er trimestre\n2. Projets interdisciplinaires du 2e trimestre\n3. Forum des études supérieures\n4. Questions diverses" }
  ],

  faq: [
    { q: 'Le lycée suit-il le programme français ?', r: "Oui. Le lycée est membre du réseau de l'AEFE, homologué par le ministère français de l'Éducation nationale, et suit les programmes officiels français de la maternelle à la Terminale.", lien: '#/decouvrir' },
    { q: 'Quelles langues sont enseignées ?', r: 'Cinq langues : français, arabe, anglais, espagnol et latin, avec des sections européennes anglais et arabe.', lien: '#/enseignement/langues' },
    { q: 'Comment se déroule une admission ?', r: "Demande en ligne sur la plateforme officielle du lycée, entretien ou tests de placement selon le niveau, confirmation par le chef d'établissement, puis finalisation administrative.", lien: '#/admissions' },
    { q: 'Où trouver les tarifs et les dates d’inscription ?', r: 'Ils sont publiés par le lycée sur son site officiel. Ce prototype ne les reproduit pas pour éviter toute information erronée.', lien: '#/admissions' },
    { q: 'Mon enfant ne parle pas français, est-ce possible ?', r: 'Le lycée indique proposer un soutien en français pour les élèves non francophones. Les conditions d’admission sont à vérifier auprès du lycée.', lien: '#/decouvrir/projet' },
    { q: 'Les élèves à besoins particuliers sont-ils accompagnés ?', r: 'Le lycée indique accompagner les élèves à besoins éducatifs particuliers, avec infirmiers, psychologue et AESH.', lien: '#/decouvrir/projet' },
    { q: 'Bonaparte Connect est-il le vrai portail du lycée ?', r: 'Non. C’est un prototype de démonstration : comptes fictifs, aucune connexion à Pronote ou EDUKA, aucune donnée réelle.', lien: '#/connect' }
  ],

  pratique: [
    { id: 'calendrier', titre: 'Calendrier', icon: '🗓️', texte: "Le calendrier scolaire officiel est publié par le lycée. Dans Bonaparte Connect, un calendrier interactif de démonstration permet de filtrer les événements fictifs.", actions: [{ label: 'Ouvrir le calendrier de démonstration', href: '#/espace/calendrier' }] },
    { id: 'restauration', titre: 'Restauration', icon: '🍽️', texte: "Le campus dispose d'un self. Les menus, tarifs et modalités d'inscription sont publiés dans la rubrique « Cantine » du site officiel." },
    { id: 'transport', titre: 'Transport', icon: '🚌', texte: 'Le lycée dispose d’une rubrique « Transport scolaire » sur son site officiel (circuits, horaires et tarifs).' },
    { id: 'sante', titre: 'Santé scolaire', icon: '🩺', texte: "Un service de santé avec des infirmiers et un psychologue accompagne les élèves. Aucune information médicale n'est traitée par ce prototype." },
    { id: 'contacts', titre: 'Contacts', icon: '✉️', texte: "Les coordonnées officielles sont publiées sur la page Contact du site du lycée. Adresse publique : Al Intisar Street, Doha, Qatar.", actions: [{ label: 'Page Contact officielle', href: 'https://lycee-bonaparte.fr/en/contact-us/', ext: true }] },
    { id: 'reglements', titre: 'Règlements', icon: '📘', texte: "Le lycée publie chaque année un règlement intérieur pour le primaire et un pour le secondaire. Seule la version officielle fait foi." },
    { id: 'services', titre: 'Services', icon: '🧩', texte: "Vie scolaire, centre de loisirs, Académie Bonaparte (activités sportives réservées aux familles du lycée), bibliothèques et service de santé." }
  ]
};
