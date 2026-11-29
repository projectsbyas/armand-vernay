/* =============================================================================
   ARMAND VERGNET — SITE CONTENT
   Edit this file to change what the page says. Save, commit, push. No build.

   Two languages: `EN` is the full English content (and holds everything that is not
   text: file paths, numbers, email). `FR` only holds the French text; js/i18n.js
   merges it over EN by key and by position in lists. When you add an item to a list
   in EN, add its French text at the same position in FR. Visitors switch with the
   EN / FR toggle in the header, or ?lang=fr. Their choice is remembered.

   Pronunciation (hero.pronunciation, optional): stressed syllables in CAPITALS; leave empty to show nothing.
   Images: images/ (WebP + JPG pairs; `img` is the base name, `widths` the sizes).
   Video:  media/  (H.264/AAC 720p MP4, -movflags +faststart, poster JPG alongside).
   Link-preview tags live in the <head> of index.html; keep them in step.
   ========================================================================== */

var EN = {
  meta: {
    title: "Armand Vergnet — Actor",
    description:
      "Armand Vergnet, actor and linguist. French, English and Persian, with Spanish, Mandarin and Italian. Reel, credits, particulars, contact.",
    siteUrl: "https://projectsbyas.github.io/armand-vernay/",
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
    pronunciation: "",
    line: "Paris, Milan, Shanghai, Barcelona, New Orleans, Lisbon.",
    portrait: {
      img: "images/armand-portrait",
      widths: [640, 1040],
      ratio: [4, 5],
      alt: "Armand Vergnet, seated at a white table in a black T-shirt, arms folded, in front of a reed fence.",
    },
  },

  /* The signature motif: one line, six languages. Scroll moves through them. */
  voices: {
    kicker: "Six languages",
    items: [
      { lang: "fr", dir: "ltr", name: "Français", level: "Native", text: "Je m’appelle Armand." },
      { lang: "en", dir: "ltr", name: "English", level: "Native", text: "My name is Armand." },
      { lang: "fa", dir: "rtl", name: "فارسی · Persian", level: "Native", text: "اسم من آرماند است." },
      { lang: "es", dir: "ltr", name: "Español", level: "Professional", text: "Me llamo Armand." },
      { lang: "zh", dir: "ltr", name: "中文 · Mandarin", level: "Professional", text: "我叫阿尔芒。" },
      { lang: "it", dir: "ltr", name: "Italiano", level: "Elementary", text: "Mi chiamo Armand." },
    ],
  },

  reel: {
    title: "On camera",
    src: "media/armand-vernay-tv-highlights.mp4",
    poster: "media/armand-vernay-tv-highlights.jpg",
    caption: "Highlights · French television, 2023–2025",
    /* Short paragraphs that scroll beside the docked reel. */
    copy: [
      "Armand Vergnet is an actor and linguist, native in French, English and Persian and professional in Spanish and Mandarin. Years spent living and working in six cities give him an easy international range.",
      "He trained in filmmaking at ECIB – Escola de Cinema de Barcelona, writing and directing his own short and acting in his classmates’. He also studies phonetics and phonology at the Université de Rouen.",
      "French audiences have seen him as a contestant on Tout le monde veut prendre sa place, Les 12 coups de midi, Le Maillon Faible and RTL’s Quitte ou double: quick, warm and at ease in front of an audience.",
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

  /* Arts & culture: film, exhibition and stage appearances, newest first. Credits come only from
     (a) the Sens-Fiction project page (https://sens-fiction.org/sapiens-tells-us/) for Sapiens, and
     (b) the on-screen title cards of the 2023 demo reel for Les Dieux (2021), Digitilis (2020) and
     Art (Yasmina Reza) (2019), plus the user's statement that he made and acted in Les Dieux.
     Nothing else (no director/theatre/character names) is claimed. Each item needs src + poster. */
  arts: {
    kicker: "Arts & culture",
    title: "Appearances",
    items: [
      {
        title: "Les Dieux",
        year: "2021",
        role: "Actor",
        detail: "Film he made and acted in",
        src: "media/les-dieux-2021.mp4",
        poster: "media/les-dieux-2021.jpg",
      },
      {
        title: "Digitilis",
        year: "2020",
        role: "Actor",
        detail: "Short film",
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
  },

  profile: {
    kicker: "Profile",
    title: "Particulars",
    photo: {
      img: "images/armand-bookshop",
      widths: [480, 858],
      ratio: [4, 5],
      alt: "Armand Vergnet in a dark jacket, in front of a red bookshop shelf.",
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
      { label: "Languages", value: "French, English, Persian (native) · Spanish, Mandarin (professional, HSK 3) · Italian (elementary)" },
    ],
    lists: [
      {
        title: "Training",
        rows: [
          ["ECIB – Escola de Cinema de Barcelona", "Filmmaking programme, 2023–24. Production, screenwriting, directing, cinematography, sound; taught in Spanish."],
          ["Université de Rouen", "Licence in Language Sciences: phonetics and phonology, 2025–26."],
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
          ["Sport", "Athletic; plays football (soccer)."],
          ["Work eligibility", "Open to international work; management handles visas and permits as needed."],
          ["Driving", "Full driving licence."],
          ["French", "Certificat Voltaire, expert level (963/1000)."],
          ["Luxury & fashion", "Sales at Dior; fashion-show events."],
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
    agency: "",
    email: "booking@example.com",
    subject: "Inquiry — Armand Vergnet",
    note: "Placeholder address until booking is set up.",
    notice: "Due to the volume of enquiries received, please note that Armand is not available for sperm donation. Requests of this nature will not receive a response.",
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
      "Armand Vergnet, acteur et linguiste. Français, anglais et persan, avec l’espagnol, le mandarin et l’italien. Extraits, parcours, fiche artiste, contact.",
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
    line: "Paris, Milan, Shanghai, Barcelone, La Nouvelle-Orléans, Lisbonne.",
    portrait: { alt: "Armand Vergnet, assis à une table blanche, en T-shirt noir, les bras croisés, devant une palissade de roseaux." },
  },

  voices: {
    kicker: "Six langues",
    items: [
      { level: "Langue maternelle" },
      { level: "Langue maternelle" },
      { name: "فارسی · Persan", level: "Langue maternelle" },
      { level: "Niveau professionnel" },
      { level: "Niveau professionnel" },
      { level: "Notions" },
    ],
  },

  reel: {
    title: "Devant la caméra",
    caption: "Extraits · télévision française, 2023–2025",
    copy: [
      "Armand Vergnet est acteur et linguiste : le français, l’anglais et le persan sont ses langues maternelles, l’espagnol et le mandarin ses langues de travail. Des années passées à vivre et à travailler dans six villes lui donnent une aisance internationale naturelle.",
      "Il s’est formé au cinéma à l’ECIB – Escola de Cinema de Barcelona, où il a écrit et réalisé son propre court métrage et joué dans ceux de ses camarades. Il étudie aussi la phonétique et la phonologie à l’Université de Rouen.",
      "Le public français l’a vu candidat dans Tout le monde veut prendre sa place, Les 12 coups de midi, Le Maillon Faible et Quitte ou double sur RTL : vif, chaleureux et à l’aise devant un public.",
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
      { title: "Les Dieux", role: "Acteur", detail: "Film qu’il a fait et dans lequel il joue" },
      { title: "Digitilis", role: "Acteur", detail: "Court métrage" },
      {
        title: "Sapiens se la raconte",
        role: "Acteur",
        detail: "Exposition Sens-Fiction · Lille Métropole World Design Capital 2020",
      },
      { title: "Art (Yasmina Reza)", role: "Acteur", detail: "Pièce de théâtre" },
    ],
  },

  profile: {
    kicker: "Profil",
    title: "Fiche artiste",
    photo: { alt: "Armand Vergnet en veste sombre, devant une étagère de librairie rouge." },
    stats: [
      { label: "Taille" },
      { label: "Poids" },
      { label: "Cheveux", value: "Bouclés, châtain foncé" },
      { label: "Yeux", value: "Verts" },
      { label: "Âge de jeu", value: "18–38 ans" },
      { label: "Basé à", value: "Lisbonne, Portugal" },
      { label: "Travail", value: "Citoyen de l’UE · disponible pour voyager et déménager" },
      { label: "Langues", value: "Français, anglais, persan (langues maternelles) · espagnol, mandarin (professionnel, HSK 3) · italien (notions)" },
    ],
    lists: [
      {
        title: "Formation",
        rows: [
          ["ECIB – Escola de Cinema de Barcelona", "Formation en cinéma, 2023–24 : production, scénario, réalisation, image et son, enseignée en espagnol."],
          ["Université de Rouen", "Licence de sciences du langage : phonétique et phonologie, 2025–26."],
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
          ["Sport", "Sportif ; joue au football."],
          ["Autorisation de travail", "Ouvert aux projets à l’international ; son management se charge des visas et permis si besoin."],
          ["Permis de conduire", "Permis de conduire complet."],
          ["Français", "Certificat Voltaire, niveau expert (963/1000)."],
          ["Luxe et mode", "Vente chez Dior ; événements liés aux défilés de mode."],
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
    note: "Adresse provisoire, en attendant la mise en place des réservations.",
    notice: "En raison du nombre important de demandes reçues, nous précisons qu’Armand n’est pas disponible pour le don de sperme. Les demandes de cette nature ne recevront pas de réponse.",
  },
};

window.CONTENT = { en: EN, fr: FR };
