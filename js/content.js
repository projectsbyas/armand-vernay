/* =============================================================================
   ARMAND VERGNET — SITE CONTENT
   Edit this file to change what the page says. Save, commit, push. No build.

   Two languages: `EN` is the full English content (and holds everything that is not
   text: file paths, numbers, email). `FR` only holds the French text; js/i18n.js
   merges it over EN by key and by position in lists. When you add an item to a list
   in EN, add its French text at the same position in FR. Visitors switch with the
   EN / FR toggle in the header, or ?lang=fr. Their choice is remembered.

   Pronunciation (hero.pronunciation, optional): stressed syllables in CAPITALS; leave empty to show nothing.
   It is shown on the English site only: FR sets it to "" explicitly (FR merges over EN).
   Images: images/ (WebP + JPG pairs; `img` is the base name, `widths` the sizes).
   Video:  media/  (H.264/AAC 720p MP4, -movflags +faststart, poster JPG alongside).
   Link-preview tags live in the <head> of index.html; keep them in step.
   ========================================================================== */

var EN = {
  meta: {
    title: "Armand Vergnet — Actor",
    description:
      "Armand Vergnet is a French-Iranian actor with a multicultural background, a natural screen presence and a strong interest in character-driven storytelling.",
    siteUrl: "https://www.armandvergnet.com/",
    reelsTitle: "Reels — Armand Vergnet",
    reelsDescription: "Short vertical videos by actor and linguist Armand Vergnet.",
    testimonialsTitle: "Testimonials — Armand Vergnet",
    testimonialsDescription: "What the people who know Armand Vergnet say about him. Tongue in cheek.",
  },

  /* Small interface strings. */
  ui: {
    skip: "Skip to content",
    scroll: "Scroll",
    soundOff: "Sound off",
    soundOn: "Sound on",
    soundFor: "Toggle sound for",
    radio: "Radio",
    audio: "audio",
    legalName: "Legal name",
    top: "Top",
    openReels: "Open Reels",
    openReel: "Open reel",
    playPause: "Play or pause",
    reelOf: "Reel {n} of {m}",
    prevReel: "Previous reel",
    nextReel: "Next reel",
    keys: "↑ ↓ browse · M sound · Esc back",
    noReels: "No reels yet.",
    langLabel: "Language",
    backToSite: "Back to the site",
  },

  /* Header links, after the EN / FR toggle. "#" links point into the landing page. */
  nav: [
    { label: "Testimonials", href: "testimonials.html" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    firstName: "Armand",
    lastName: "Vergnet",
    eyebrow: "Actor · Linguist",
    pronunciation: "ar-MAHND ver-NAY",
    line: "Paris, Milan, Shanghai, Barcelona, New Orleans, Lisbon.",
    /* The opening film: these photos sit edge to edge on one strip and roll from right to left as you
       scroll (see setupFilm in js/main.js). Add a photo by adding an item here (and its French alt in FR,
       same position); `pos` is the CSS object-position that keeps his face in frame when the box is cropped. */
    film: [
      {
        img: "images/armand-portrait",
        widths: [640, 1040],
        ratio: [4, 5],
        pos: "50% 30%",
        alt: "Armand Vergnet, seated at a white table in a black T-shirt, arms folded, in front of a reed fence.",
      },
      {
        img: "images/armand-profile",
        widths: [640, 1040],
        ratio: [4, 5],
        pos: "45% 30%",
        alt: "Armand Vergnet indoors in profile, in a grey turtleneck, looking to the left.",
      },
      {
        img: "images/armand-bookshop",
        widths: [480, 858],
        ratio: [4, 5],
        pos: "50% 30%",
        alt: "Armand Vergnet in a dark jacket, in front of a red and orange bookshop shelf.",
      },
    ],
  },

  /* The signature motif: one line, six languages. Scroll moves through them. */
  voices: {
    kicker: "Six languages",
    items: [
      { lang: "fr", dir: "ltr", name: "Français", level: "Native", text: "Je m’appelle Armand." },
      { lang: "en", dir: "ltr", name: "English", level: "Professional", text: "My name is Armand." },
      { lang: "fa", dir: "rtl", name: "فارسی · Persian", level: "Professional", text: "اسم من آرماند است." },
      { lang: "es", dir: "ltr", name: "Español", level: "Professional", text: "Me llamo Armand." },
      { lang: "zh", dir: "ltr", name: "中文 · Mandarin", level: "Professional", text: "我叫阿尔芒。" },
      { lang: "it", dir: "ltr", name: "Italiano", level: "Elementary", text: "Mi chiamo Armand." },
    ],
  },

  reel: {
    title: "On camera",
    src: "media/armand-vernay-tv-highlights.mp4",
    poster: "media/armand-vernay-tv-highlights.jpg",
    caption: "Highlights",
    /* Short paragraphs that scroll beside the docked reel. */
    copy: [
      "Armand Vergnet is a French-Iranian actor with a multicultural background, a natural screen presence and a strong interest in character-driven storytelling. Having lived and worked across six cities, he brings an international perspective and cultural versatility to his performances.",
      "He trained in filmmaking at ECIB – Escola de Cinema de Barcelona, where he performed in fellow filmmakers’ productions and wrote and directed his own short film, developing an understanding of storytelling on both sides of the camera.",
      "A native French speaker with professional proficiency in English, Persian, Spanish and Mandarin, Armand brings a distinctive linguistic range to his acting. His studies in phonetics and phonology at the Université de Rouen further complement his work with accents, dialogue and vocal expression.",
      "His appearances on French television and radio, including Tout le monde veut prendre sa place, Les 12 coups de midi, Le Maillon Faible and RTL’s Quitte ou double, showcase his spontaneity, quick wit and ease in front of a live audience.",
      "With a versatile international profile, Armand is drawn to roles that explore complex identities, human relationships and cultural intersections.",
    ],
  },

  /* Honest framing: these are game-show and radio appearances, as a contestant. */
  work: {
    kicker: "On screen",
    title: "Television & radio",
    lede: "Appearances as a contestant.",
    items: [
      {
        title: "Tout le monde veut prendre sa place",
        year: "2025",
        role: "Contestant",
        detail: "Téléthon edition · 5 December 2025",
        src: "media/tout-le-monde-veut-prendre-sa-place-2025.mp4",
        poster: "media/tout-le-monde-veut-prendre-sa-place-2025.jpg",
      },
      {
        title: "Quitte ou double",
        year: "2025",
        network: "RTL",
        role: "Contestant",
        detail: "Radio, with Alex Vizorek · 14–15 October 2025",
        audio: "media/quitte-ou-double-rtl-2025.m4a",
      },
      {
        title: "Les 12 coups de midi",
        year: "2024",
        role: "Contestant",
        detail: "8 July 2024",
        src: "media/les-12-coups-de-midi-2024-intro.mp4",
        poster: "media/les-12-coups-de-midi-2024-intro.jpg",
      },
      {
        title: "Tout le monde veut prendre sa place",
        year: "2023",
        network: "France 2",
        role: "Contestant",
        detail: "26 July 2023",
        src: "media/tout-le-monde-veut-prendre-sa-place-2023-intro.mp4",
        poster: "media/tout-le-monde-veut-prendre-sa-place-2023-intro.jpg",
      },
      {
        title: "Le Maillon Faible",
        year: "",
        role: "Contestant",
        detail: "The final duel",
        src: "media/le-maillon-faible-final.mp4",
        poster: "media/le-maillon-faible-final.jpg",
      },
    ],
  },

  /* Reels: vertical videos shown on the main page and in the full-screen viewer (reels.html).
     To add one: put reel-N.mp4 (H.264/AAC, 576×1024, +faststart) and reel-N.jpg in media/reels/,
     then add an item here. Leave `caption` empty if there is nothing obvious to say. */
  reels: {
    kicker: "Social media",
    title: "Reels",
    lede: "Short vertical videos. Tap one to watch.",
    items: [
      { src: "media/reels/reel-1.mp4", poster: "media/reels/reel-1.jpg", caption: "Year to year transformation" },
      { src: "media/reels/reel-2.mp4", poster: "media/reels/reel-2.jpg", caption: "Magnolias For Ever, en chinois" },
      { src: "media/reels/reel-3.mp4", poster: "media/reels/reel-3.jpg", caption: "Mandarin on the street" },
      { src: "media/reels/reel-4.mp4", poster: "media/reels/reel-4.jpg", caption: "Lisbonne ASMR · 11 novembre" },
    ],
  },

  /* Arts & culture: film, exhibition and stage work, newest first. Sources: the CV (roles, directors,
     the credits below and the two schools in Profile); the on-screen title cards of the 2023 demo reel for
     the years of Digitilis (2020) and Art (2019), which differ from the CV's 2021 for Digitilis; and the
     Sens-Fiction page (https://sens-fiction.org/sapiens-tells-us/) for Sapiens (2020). Items with `src` get a
     video card; `credits` are compact text rows (no video) grouped like the CV. Add only what a source says. */
  arts: {
    kicker: "Arts & culture",
    title: "Appearances",
    items: [
      {
        title: "Les Dieux",
        year: "2021",
        role: "Actor",
        detail: "Role of Oscar · by Loan Robin",
        src: "media/les-dieux-2021.mp4",
        poster: "media/les-dieux-2021.jpg",
      },
      {
        title: "Digitilis",
        year: "2020",
        role: "Actor",
        detail: "Role of Tom · by Mario Valot",
        src: "media/digitilis-2020.mp4",
        poster: "media/digitilis-2020.jpg",
      },
      {
        title: "Sapiens tells us",
        year: "2020",
        role: "Actor",
        detail: "Sens-Fiction exhibition · Lille Métropole 2020 World Design Capital",
        src: "media/sapiens-tells-us-exhibition-film.mp4",
        poster: "media/sapiens-tells-us-exhibition-film.jpg",
      },
      {
        title: "Art (Yasmina Reza)",
        year: "2019",
        role: "Actor",
        detail: "Play",
        src: "media/art-yasmina-reza-2019.mp4",
        poster: "media/art-yasmina-reza-2019.jpg",
      },
    ],
    credits: [
      {
        title: "Short films",
        rows: [
          ["The bag", "2019 · by Clara Mannel"],
        ],
      },
      {
        title: "Theatre",
        rows: [
          ["Tigers be still", "2020 · Play, in English · by Kim Rosenstock"],
          ["Wild Geese", "2020 · Play, in English · by Mary Oliver"],
          ["Réclamation", "2018 · Play · by Jean-Michel Ribes"],
          ["On purge bébé", "2018 · Play · by Georges Feydeau"],
        ],
      },
    ],
  },

  profile: {
    kicker: "Profile",
    title: "Particulars",
    photo: {
      img: "images/armand-face",
      widths: [480, 858],
      ratio: [4, 5],
      alt: "Armand Vergnet indoors, in a black T-shirt, looking straight at the camera.",
    },
    /* Every measurement shows metric first, then imperial. Eyes and base city to come. */
    stats: [
      { label: "Height", value: "177 cm", metric: "5′10″" },
      { label: "Weight", value: "67 kg", metric: "148 lb" },
      { label: "Hair", value: "Curly, dark brown" },
      { label: "Eyes", value: "Green" },
      { label: "Playing age", value: "18–38" },
      { label: "Based in", value: "Lisbon, Portugal" },
      { label: "Work", value: "EU citizen · open to travel and relocation" },
    ],
    lists: [
      {
        title: "Training",
        rows: [
          ["ECIB – Escola de Cinema de Barcelona", "Filmmaking programme, 2023–24. Production, screenwriting, directing, cinematography, sound; taught in Spanish."],
          ["Université de Rouen", "Licence in Language Sciences: phonetics and phonology, 2025–26."],
          ["Ecole de théâtre de Paris", "Paris, France, 2018–2020"],
          ["Cours Jennifer Mercein", "New Orleans, USA, 2019"],
        ],
      },
      {
        title: "Short film",
        rows: [
          ["Own short, ECIB", "Writer and director, 2023–24."],
          ["Student shorts, ECIB", "Actor, 2023–24."],
        ],
      },
      {
        title: "Skills",
        rows: [
          ["Sport", "Athletic; plays football (soccer); calisthenics."],
          ["Work eligibility", "Open to international work; management handles visas and permits as needed."],
          ["Driving", "Full driving licence."],
          ["French", "Certificat Voltaire, expert level (963/1000)."],
          ["On-camera content", "Creates social video content."],
        ],
      },
    ],
  },

  /* Separate page (testimonials.html), not part of the landing page. Tongue in cheek. */
  testimonials: {
    kicker: "Testimonials",
    title: "Testimonials",
    items: [
      { text: "“One of a kind talent.”", who: "Fourth-grade best friend" },
      { text: "“This generation’s Brad Pitt.”", who: "His mother" },
      { text: "“Not made for school.”", who: "Eleventh-grade teacher" },
      { text: "“Alone or in front of a thousand people, he’s completely unbothered.”", who: "College friend" },
      { text: "“He’s amazing. I miss him.”", who: "Ex-girlfriend" },
    ],
  },

  contact: {
    kicker: "Contact",
    title: "Representation",
    email: "booking@armandvergnet.com",
    subject: "Inquiry — Armand Vergnet",
    agency: "Please contact my manager for any inquiries.",
    agencyName: "Jean Laurent Talent Management", /* the talent agency managing him; same proper name in FR (inherited) */
    notice: "",
    socials: [],
  },
};

/* ---------------------------------------------------------------------------
   FRENCH. Text only; paths and numbers come from EN. Lists line up by position.
   Show titles stay in French. */
var FR = {
  meta: {
    title: "Armand Vergnet — Acteur",
    description:
      "Armand Vergnet est un acteur franco-iranien au parcours multicultural, doté d’une présence naturelle à l’écran et d’un fort intérêt pour les récits centrés sur les personnages.",
    reelsTitle: "Reels — Armand Vergnet",
    reelsDescription: "De courtes vidéos verticales de l’acteur et linguiste Armand Vergnet.",
    testimonialsTitle: "Témoignages — Armand Vergnet",
    testimonialsDescription: "Ce que disent de lui ceux qui connaissent Armand Vergnet. Avec un clin d’œil.",
  },

  ui: {
    skip: "Aller au contenu",
    scroll: "Défiler",
    soundOff: "Son coupé",
    soundOn: "Son activé",
    soundFor: "Activer ou couper le son : ",
    radio: "Radio",
    audio: "audio",
    legalName: "Nom à l’état civil",
    top: "Haut de page",
    openReels: "Ouvrir les Reels",
    openReel: "Ouvrir le reel",
    playPause: "Lecture ou pause",
    reelOf: "Reel {n} sur {m}",
    prevReel: "Reel précédent",
    nextReel: "Reel suivant",
    keys: "↑ ↓ parcourir · M son · Échap retour",
    noReels: "Aucun reel pour l’instant.",
    langLabel: "Langue",
    backToSite: "Retour au site",
  },

  nav: [
    { label: "Témoignages" },
    { label: "Contact" },
  ],

  hero: {
    eyebrow: "Acteur · Linguiste",
    pronunciation: "", /* EN only: FR merges over EN, so it must be cleared here */
    line: "Paris, Milan, Shanghai, Barcelone, La Nouvelle-Orléans, Lisbonne.",
    film: [
      { alt: "Armand Vergnet, assis à une table blanche, en T-shirt noir, les bras croisés, devant une palissade de roseaux." },
      { alt: "Armand Vergnet de profil, en intérieur, en col roulé gris, le regard tourné vers la gauche." },
      { alt: "Armand Vergnet en veste sombre, devant une étagère de librairie rouge et orange." },
    ],
  },

  voices: {
    kicker: "Six langues",
    items: [
      { level: "Langue maternelle" },
      { level: "Niveau professionnel" },
      { name: "فارسی · Persan", level: "Niveau professionnel" },
      { level: "Niveau professionnel" },
      { level: "Niveau professionnel" },
      { level: "Notions" },
    ],
  },

  reel: {
    title: "Devant la caméra",
    caption: "Extraits",
    copy: [
      "Armand Vergnet est un acteur franco-iranien au parcours multicultural, doté d’une présence naturelle à l’écran et d’un fort intérêt pour les récits centrés sur les personnages. Ayant vécu et travaillé dans six villes, il apporte à ses interprétations une perspective internationale et une polyvalence culturelle.",
      "Il s’est formé au cinéma à l’ECIB – Escola de Cinema de Barcelona, où il a joué dans les productions de ses camarades cinéastes et a écrit et réalisé son propre court métrage, développant une compréhension de la narration des deux côtés de la caméra.",
      "De langue maternelle française, avec une maîtrise professionnelle de l’anglais, du persan, de l’espagnol et du mandarin, Armand apporte à son jeu une palette linguistique distinctive. Ses études de phonétique et de phonologie à l’Université de Rouen viennent en outre compléter son travail sur les accents, le dialogue et l’expression vocale.",
      "Ses apparitions à la télévision et à la radio françaises, notamment dans Tout le monde veut prendre sa place, Les 12 coups de midi, Le Maillon Faible et Quitte ou double sur RTL, mettent en lumière sa spontanéité, sa vivacité d’esprit et son aisance devant un public en direct.",
      "Fort d’un profil international polyvalent, Armand est attiré par les rôles qui explorent les identités complexes, les relations humaines et les intersections culturelles.",
    ],
  },

  work: {
    kicker: "À l’écran",
    title: "Télévision & radio",
    lede: "Participations en tant que candidat.",
    items: [
      { role: "Candidat", detail: "Édition Téléthon · 5 décembre 2025" },
      { role: "Candidat", detail: "Radio, avec Alex Vizorek · 14–15 octobre 2025" },
      { role: "Candidat", detail: "8 juillet 2024" },
      { role: "Candidat", detail: "26 juillet 2023" },
      { role: "Candidat", detail: "Le duel final" },
    ],
  },

  reels: {
    kicker: "Réseaux sociaux",
    title: "Reels",
    lede: "De courtes vidéos verticales. Touchez-en une pour la regarder.",
    items: [
      { caption: "Transformation au fil des ans" },
      { caption: "Magnolias For Ever, en chinois" },
      { caption: "Du mandarin dans la rue" },
      { caption: "Lisbonne ASMR · 11 novembre" },
    ],
  },

  arts: {
    kicker: "Arts et culture",
    title: "Apparitions",
    items: [
      { title: "Les Dieux", role: "Acteur", detail: "Rôle d’Oscar · de Loan Robin" },
      { title: "Digitilis", role: "Acteur", detail: "Rôle de Tom · de Mario Valot" },
      {
        title: "Sapiens se la raconte",
        role: "Acteur",
        detail: "Exposition Sens-Fiction · Lille Métropole World Design Capital 2020",
      },
      { title: "Art (Yasmina Reza)", role: "Acteur", detail: "Pièce de théâtre" },
    ],
    credits: [
      {
        title: "Courts métrages",
        rows: [
          ["The bag", "2019 · de Clara Mannel"],
        ],
      },
      {
        title: "Théâtre",
        rows: [
          ["Tigers be still", "2020 · Pièce de théâtre, en anglais · de Kim Rosenstock"],
          ["Wild Geese", "2020 · Pièce de théâtre, en anglais · de Mary Oliver"],
          ["Réclamation", "2018 · Pièce de théâtre · de Jean-Michel Ribes"],
          ["On purge bébé", "2018 · Pièce de théâtre · de Georges Feydeau"],
        ],
      },
    ],
  },

  profile: {
    kicker: "Profil",
    title: "Fiche artiste",
    photo: { alt: "Armand Vergnet en intérieur, en T-shirt noir, regardant droit vers l’objectif." },
    stats: [
      { label: "Taille" },
      { label: "Poids" },
      { label: "Cheveux", value: "Bouclés, châtain foncé" },
      { label: "Yeux", value: "Verts" },
      { label: "Âge de jeu", value: "18–38 ans" },
      { label: "Basé à", value: "Lisbonne, Portugal" },
      { label: "Travail", value: "Citoyen de l’UE · disponible pour voyager et déménager" },
    ],
    lists: [
      {
        title: "Formation",
        rows: [
          ["ECIB – Escola de Cinema de Barcelona", "Formation en cinéma, 2023–24 : production, scénario, réalisation, image et son, enseignée en espagnol."],
          ["Université de Rouen", "Licence de sciences du langage : phonétique et phonologie, 2025–26."],
          ["Ecole de théâtre de Paris", "Paris, France, 2018–2020"],
          ["Cours Jennifer Mercein", "La Nouvelle-Orléans, USA, 2019"],
        ],
      },
      {
        title: "Court métrage",
        rows: [
          ["Court métrage personnel, ECIB", "Scénariste et réalisateur, 2023–24."],
          ["Courts métrages d’étudiants, ECIB", "Acteur, 2023–24."],
        ],
      },
      {
        title: "Compétences",
        rows: [
          ["Sport", "Sportif ; joue au football ; callisthénie."],
          ["Autorisation de travail", "Ouvert aux projets à l’international ; son management se charge des visas et permis si besoin."],
          ["Permis de conduire", "Permis de conduire complet."],
          ["Français", "Certificat Voltaire, niveau expert (963/1000)."],
          ["Contenu face caméra", "Crée des vidéos pour les réseaux sociaux."],
        ],
      },
    ],
  },

  testimonials: {
    kicker: "Témoignages",
    title: "Témoignages",
    items: [
      { text: "«\u00a0Un talent unique.\u00a0»", who: "Meilleur ami de CM1" },
      { text: "«\u00a0Le Brad Pitt de sa génération.\u00a0»", who: "Sa mère" },
      { text: "«\u00a0Pas fait pour l’école.\u00a0»", who: "Professeur de première" },
      { text: "«\u00a0Seul ou devant mille personnes, rien ne le trouble.\u00a0»", who: "Ami de fac" },
      { text: "«\u00a0Il est génial. Il me manque.\u00a0»", who: "Ex-petite amie" },
    ],
  },

  contact: {
    kicker: "Contact",
    title: "Représentation",
    subject: "Demande — Armand Vergnet",
    agency: "Pour toute demande, merci de contacter mon manager.",
    notice: "",
  },
};

window.CONTENT = { en: EN, fr: FR };
