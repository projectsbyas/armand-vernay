/* =============================================================================
   ARMAND VERNAY — SITE CONTENT
   Edit this file to change what the page says. Save, commit, push. No build.

   Pronunciation: stressed syllables in CAPITALS (ar-MAHND ver-NAY).
   Images: images/ (WebP + JPG pairs; `img` is the base name, `widths` the sizes).
   Video:  media/  (H.264/AAC 720p MP4, -movflags +faststart, poster JPG alongside).
   Link-preview tags live in the <head> of index.html; keep them in step.
   ========================================================================== */

window.PORTFOLIO = {
  meta: {
    title: "Armand Vernay — Actor",
    description:
      "Armand Vernay (Armand Vergnet), actor and linguist. French, English and Persian, with Spanish, Mandarin and Italian. Reel, credits, particulars, contact.",
    siteUrl: "https://projectsbyas.github.io/armand-vernay/",
  },

  nav: [
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    firstName: "Armand",
    lastName: "Vernay",
    legalName: "Armand Vergnet",
    eyebrow: "Actor · Linguist",
    pronunciation: "ar-MAHND ver-NAY",
    line: "Paris, Milan, Shanghai, Barcelona, Dubai, Lisbon.",
    portrait: {
      img: "images/armand-portrait",
      widths: [640, 1040],
      ratio: [4, 5],
      alt: "Armand Vernay, seated at a white table in a black T-shirt, arms folded, in front of a reed fence.",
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
    kicker: "Reel",
    title: "On camera",
    src: "media/armand-vernay-tv-highlights.mp4",
    poster: "media/armand-vernay-tv-highlights.jpg",
    caption: "Highlights · French television, 2023–2025",
    /* Short paragraphs that scroll beside the docked reel. */
    copy: [
      "Armand Vernay is an actor and linguist, native in French, English and Persian and professional in Spanish and Mandarin. Years spent living and working in six cities give him an easy international range.",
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
    kicker: "Reels",
    title: "Reels",
    lede: "Short vertical videos. Tap one to watch.",
    items: [
      { src: "media/reels/reel-1.mp4", poster: "media/reels/reel-1.jpg", caption: "Year by year, 2016–2026" },
      { src: "media/reels/reel-2.mp4", poster: "media/reels/reel-2.jpg", caption: "Magnolias For Ever, en chinois" },
      { src: "media/reels/reel-3.mp4", poster: "media/reels/reel-3.jpg", caption: "Mandarin on the street" },
      { src: "media/reels/reel-4.mp4", poster: "media/reels/reel-4.jpg", caption: "Lisbonne ASMR · 11 novembre" },
    ],
  },

  profile: {
    kicker: "Profile",
    title: "Particulars",
    photo: {
      img: "images/armand-bookshop",
      widths: [480, 858],
      ratio: [4, 5],
      alt: "Armand Vernay in a dark jacket, in front of a red bookshop shelf.",
    },
    /* Every measurement shows imperial and metric. Eyes and base city to come. */
    stats: [
      { label: "Height", value: "5′10″", metric: "178 cm" },
      { label: "Weight", value: "165 lb", metric: "75 kg" },
      { label: "Hair", value: "Curly, dark brown" },
      { label: "Eyes", value: "Green" },
      { label: "Playing age", value: "18–38" },
      { label: "Based in", value: "Lisbon, Portugal" },
      { label: "Work", value: "EU citizen · open to travel and relocation" },
      { label: "Languages", value: "French, English, Persian (native) · Spanish, Mandarin (professional) · Italian (elementary)" },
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
          ["Languages", "Six languages. Mandarin HSK 3, used daily in luxury sales."],
          ["Sport", "Athletic; plays football (soccer)."],
          ["Work eligibility", "EU citizen, eligible to work across the EU; open to international work, with management handling visas and permits as needed."],
          ["Driving", "Full driving licence."],
          ["French", "Certificat Voltaire, expert level (963/1000)."],
          ["Luxury & fashion", "Sales at Dior; fashion-show events."],
          ["On-camera content", "Creates social video content."],
        ],
      },
    ],
  },

  contact: {
    kicker: "Contact",
    title: "Representation",
    agency: "",
    email: "booking@example.com",
    subject: "Inquiry — Armand Vernay",
    note: "Placeholder address until booking is set up.",
    socials: [],
  },
};
