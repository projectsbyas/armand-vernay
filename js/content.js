/* =============================================================================
   ARMAND VERNAY — SITE CONTENT
   ---------------------------------------------------------------------------
   Edit this file to change what the page says. Save it and refresh.
   There is no build step.

   Stressed syllables in `pronunciation` are written in CAPITALS:
       ar-MAHND ver-NAY

   Headshots live in images/. After you swap a photograph, set that
   item's `placeholder` to false (the "Replace" badge then disappears).

   Demo reel: the reel is a self-hosted MP4 in media/ (`src` + `poster`).
   To use YouTube or Vimeo instead, clear `src` and set `provider` to
   "youtube" or "vimeo" and `id` to the video id only.

   TV clips: `clips.items` lists one card per clip (MP4 + poster JPG in
   media/). Keep each MP4 small (720p, under ~15 MB, -movflags +faststart).

   Link-preview title, description, and image are in the <head> of
   index.html. Update those too if the public summary changes.
   ========================================================================== */

window.PORTFOLIO = {
  meta: {
    title: "Armand Vernay — Actor",
    description:
      "Portfolio of actor Armand Vernay (Armand Vergnet). Multilingual screen performer: French, English, Persian, Spanish, Mandarin. TV reel, clips, credits, and contact. Pronounced ar-MAHND ver-NAY.",
    siteUrl: "https://projectsbyas.github.io/armand-vernay/",
  },

  /* Labels in the top navigation. href must be a #section on this page. */
  nav: [
    { label: "Stills", href: "#headshots" },
    { label: "Reel", href: "#reel" },
    { label: "Clips", href: "#clips" },
    { label: "About", href: "#about" },
    { label: "Stats", href: "#stats" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Actor · Multilingual",
    firstName: "Armand",
    lastName: "Vernay",
    legalName: "Armand Vergnet",
    pronunciation: "ar-MAHND ver-NAY",
    tagline: "French, English and Persian, with Spanish and Mandarin. At home in front of the camera.",
    /* Opening portrait. Use a path in images/, or a full https URL. */
    portrait: "images/still-tlmvpsp-2023.jpg",
    portraitPlaceholder: false,
    portraitAlt: "Armand Vernay in a patterned shirt, on the set of Tout le monde veut prendre sa place (2023).",
    primaryCta: { label: "Watch the reel", href: "#reel" },
    secondaryCta: { label: "Resume", href: "#resume" },
  },

  /* Interim images: stills from his TV appearances. Studio headshots will replace these. */
  headshots: {
    title: "Stills",
    lede: "Frames from his television appearances. Studio headshots are on the way.",
    items: [
      {
        src: "images/still-tlmvpsp-2025.jpg",
        alt: "Armand Vernay in a green cardigan and white shirt, Tout le monde veut prendre sa place (2025).",
        caption: "Tout le monde veut prendre sa place · 2025",
        placeholder: false,
      },
      {
        src: "images/still-maillon-faible.jpg",
        alt: "Armand Vernay in a pink shirt under blue studio light, Le Maillon Faible.",
        caption: "Le Maillon Faible",
        placeholder: false,
      },
      {
        src: "images/still-12-coups-2024.jpg",
        alt: "Armand Vernay in a green T-shirt, Les 12 coups de midi (2024).",
        caption: "Les 12 coups de midi · 2024",
        placeholder: false,
      },
      {
        src: "images/still-12-coups-host.jpg",
        alt: "Armand Vernay on the set of Les 12 coups de midi (2024).",
        caption: "Les 12 coups de midi · 2024",
        placeholder: false,
      },
      {
        src: "images/still-12-coups-card.jpg",
        alt: "Armand Vernay's name card on Les 12 coups de midi (2024).",
        caption: "Les 12 coups de midi · intro",
        placeholder: false,
      },
      {
        src: "images/still-tlmvpsp-2023.jpg",
        alt: "Armand Vernay in a patterned shirt, Tout le monde veut prendre sa place (2023).",
        caption: "Tout le monde veut prendre sa place · 2023",
        placeholder: false,
      },
    ],
  },

  reel: {
    title: "TV reel",
    lede: "Highlights from his French television appearances, cut into 90 seconds.",
    /* Self-hosted MP4. Clear `src` to fall back to provider/id below. */
    src: "media/armand-vernay-tv-highlights.mp4",
    poster: "media/armand-vernay-tv-highlights.jpg",
    provider: "",
    id: "",
    caption: "Les 12 coups de midi · Tout le monde veut prendre sa place · Le Maillon Faible",
  },

  clips: {
    title: "On screen",
    lede: "Short clips from each show. Press play for sound.",
    items: [
      {
        title: "Tout le monde veut prendre sa place",
        year: "2025",
        role: "Contestant",
        note: "Téléthon edition, 5 December 2025.",
        src: "media/tout-le-monde-veut-prendre-sa-place-2025.mp4",
        poster: "media/tout-le-monde-veut-prendre-sa-place-2025.jpg",
      },
      {
        title: "Les 12 coups de midi",
        year: "2024",
        role: "Contestant",
        note: "His introduction, 8 July 2024.",
        src: "media/les-12-coups-de-midi-2024-intro.mp4",
        poster: "media/les-12-coups-de-midi-2024-intro.jpg",
      },
      {
        title: "Les 12 coups de midi",
        year: "2024",
        role: "Contestant",
        note: "On set with the host.",
        src: "media/les-12-coups-de-midi-2024-host.mp4",
        poster: "media/les-12-coups-de-midi-2024-host.jpg",
      },
      {
        title: "Tout le monde veut prendre sa place",
        year: "2023",
        network: "France 2",
        role: "Contestant",
        note: "His introduction, 26 July 2023.",
        src: "media/tout-le-monde-veut-prendre-sa-place-2023-intro.mp4",
        poster: "media/tout-le-monde-veut-prendre-sa-place-2023-intro.jpg",
      },
      {
        title: "Tout le monde veut prendre sa place",
        year: "2023",
        network: "France 2",
        role: "Contestant",
        note: "The face-à-face.",
        src: "media/tout-le-monde-veut-prendre-sa-place-2023-face-a-face.mp4",
        poster: "media/tout-le-monde-veut-prendre-sa-place-2023-face-a-face.jpg",
      },
      {
        title: "Quitte ou double",
        year: "2025",
        network: "RTL",
        role: "Contestant",
        note: "Radio quiz with Alex Vizorek, 14–15 October 2025.",
        audio: true,
        audioLabel: "RTL · Radio",
        src: "media/quitte-ou-double-rtl-2025.m4a",
      },
      {
        title: "Le Maillon Faible",
        role: "Contestant",
        note: "The final duel.",
        src: "media/le-maillon-faible-final.mp4",
        poster: "media/le-maillon-faible-final.jpg",
      },
    ],
  },

  about: {
    title: "About",
    paragraphs: [
      "Armand Vernay is a multilingual screen performer who works natively in French, English and Persian, professionally in Spanish and Mandarin Chinese, and is picking up Italian. Having lived and worked in Paris, Milan, Shanghai, Barcelona, Dubai and Lisbon, he brings a natural international range to the roles he plays.",
      "He trained in filmmaking at ECIB – Escola de Cinema de Barcelona, studying production, screenwriting, directing, cinematography and sound in Spanish. There he wrote and directed his own short film and acted in his classmates' shorts. A Licence in Language Sciences at the Université de Rouen, focused on phonetics and phonology, sharpens his ear for accents and diction.",
      "On French television he has competed on Tout le monde veut prendre sa place, Les 12 coups de midi and Le Maillon Faible, and on radio in RTL's Quitte ou double, coming across as quick, warm and completely at ease in front of an audience. Away from the set he has worked in luxury retail at Dior, referees badminton tournaments and creates on-camera video content.",
    ],
    image: "images/still-12-coups-2024.jpg",
    imageAlt: "Armand Vernay on the set of Les 12 coups de midi.",
    imageCaption: "Les 12 coups de midi · 2024",
    asideLabel: "Legal name",
    asideBody: "Performing as Armand Vernay.",
  },

  stats: {
    title: "Stats",
    lede: "Bracketed values are still to be confirmed.",
    items: [
      { label: "Height", value: "[ Height ]" },
      { label: "Hair", value: "Curly, dark brown" },
      { label: "Eyes", value: "[ Eyes ]" },
      { label: "Location", value: "[ City ]" },
      { label: "Languages", value: "FR · EN · FA · ES · ZH" },
    ],
  },

  resume: {
    title: "Resume",
    lede: "Screen work, training and skills.",
    /*
      Each group is a table.
      `columns` are the headings.
      Each row lists one entry per column, in the same order.
    */
    groups: [
      {
        id: "tv",
        label: "Television",
        columns: ["Year", "Title", "Role", "Network"],
        rows: [
          ["2025", "Tout le monde veut prendre sa place (Téléthon edition)", "Contestant", "—"],
          ["2024", "Les 12 coups de midi", "Contestant", "—"],
          ["2023", "Tout le monde veut prendre sa place", "Contestant", "France 2"],
          ["—", "Le Maillon Faible", "Contestant", "—"],
        ],
      },
      {
        id: "radio",
        label: "Radio",
        columns: ["Year", "Title", "Role", "Station"],
        rows: [
          ["2025", "Quitte ou double (with Alex Vizorek)", "Contestant", "RTL"],
        ],
      },
      {
        id: "film",
        label: "Short film",
        columns: ["Year", "Title", "Role", "Production"],
        rows: [
          ["2023–24", "Short film (own project)", "Writer, director", "ECIB – Escola de Cinema de Barcelona"],
          ["2023–24", "Student short films", "Actor", "ECIB – Escola de Cinema de Barcelona"],
        ],
      },
      {
        id: "training",
        label: "Training",
        columns: ["Year", "Program", "Institution", "Notes"],
        rows: [
          ["2023–24", "Filmmaking programme", "ECIB – Escola de Cinema de Barcelona", "Production, screenwriting, directing, cinematography, sound. Taught in Spanish."],
          ["2025–26", "Licence, Language Sciences", "Université de Rouen", "Phonetics and phonology: accent and diction work."],
        ],
      },
      {
        id: "languages",
        label: "Languages",
        columns: ["Language", "Level"],
        rows: [
          ["French", "Native / bilingual"],
          ["English", "Native / bilingual"],
          ["Persian (Farsi)", "Native / bilingual"],
          ["Spanish", "Full professional"],
          ["Mandarin Chinese", "Professional working (HSK 3; used daily in luxury sales)"],
          ["Italian", "Elementary"],
        ],
      },
      {
        id: "special-skills",
        label: "Special Skills",
        columns: ["Skill", "Detail"],
        rows: [
          ["Accents", "Multilingual ear; studied phonetics and phonology"],
          ["French spelling", "Certificat Voltaire, expert level (963/1000)"],
          ["Badminton", "Tournament referee"],
          ["On-camera content", "Creates social video content"],
          ["Luxury & fashion", "Luxury sales at Dior; fashion-show events"],
          ["International", "Lived and worked in Paris, Milan, Shanghai, Barcelona, Dubai, Lisbon"],
        ],
      },
    ],
  },

  contact: {
    title: "Representation",
    lede: "The button opens an email app. This page does not collect messages.",
    agency: "[ Agency name ]",
    agent: "[ Agent name ]",
    email: "booking@example.com",
    /* Shown only when it is not empty. Example: "+33 1 23 45 67 89" */
    phone: "",
    buttonLabel: "Email representation",
    subject: "Inquiry — Armand Vernay",
    note: "Placeholder address — replace it before sharing the site.",
    /* Optional. Leave the list empty to hide it. https URLs only.
       { label: "Instagram", href: "https://instagram.com/example" },
    */
    socials: [],
  },
};
