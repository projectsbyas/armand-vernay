/* =============================================================================
   ARMAND VERNAY — SITE CONTENT
   ---------------------------------------------------------------------------
   Edit this file to change what the page says. Save it and refresh.
   There is no build step.

   Stressed syllables in `pronunciation` are written in CAPITALS:
       ar-MAHND ver-NAY

   Headshots live in images/. After you swap a photograph, set that
   item's `placeholder` to false (the "Replace" badge then disappears).

   Demo reel: set `provider` to "youtube" or "vimeo" and `id` to the
   video id only. Leave `id` as "" to keep the empty slot.
       YouTube  https://www.youtube.com/watch?v=VIDEO_ID
       Vimeo    https://vimeo.com/VIDEO_ID

   Link-preview title, description, and image are in the <head> of
   index.html. Update those too if the public summary changes.
   ========================================================================== */

window.PORTFOLIO = {
  meta: {
    title: "Armand Vernay — Actor",
    description:
      "Portfolio of actor Armand Vernay (Armand Vergnet). Headshots, demo reel, credits, and representation. Pronounced ar-MAHND ver-NAY.",
    siteUrl: "https://projectsbyas.github.io/armand-vernay/",
  },

  /* Labels in the top navigation. href must be a #section on this page. */
  nav: [
    { label: "Headshots", href: "#headshots" },
    { label: "Reel", href: "#reel" },
    { label: "About", href: "#about" },
    { label: "Stats", href: "#stats" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Actor",
    firstName: "Armand",
    lastName: "Vernay",
    legalName: "Armand Vergnet",
    pronunciation: "ar-MAHND ver-NAY",
    tagline: "A short tagline belongs here.",
    /* Opening portrait. Use a path in images/, or a full https URL. */
    portrait: "images/headshot-01.svg",
    portraitPlaceholder: true,
    /* Leave blank to use an automatic description while it is still a placeholder. */
    portraitAlt: "",
    primaryCta: { label: "Demo reel", href: "#reel" },
    secondaryCta: { label: "Resume", href: "#resume" },
  },

  headshots: {
    title: "Headshots",
    lede: "Placeholder frames for casting portraits. Each file is marked to be replaced.",
    items: [
      {
        src: "images/headshot-01.svg",
        alt: "Placeholder portrait 1. Replace images/headshot-01.svg.",
        caption: "Portrait 01",
        placeholder: true,
      },
      {
        src: "images/headshot-02.svg",
        alt: "Placeholder three-quarter portrait. Replace images/headshot-02.svg.",
        caption: "Three-quarter",
        placeholder: true,
      },
      {
        src: "images/headshot-03.svg",
        alt: "Placeholder profile portrait. Replace images/headshot-03.svg.",
        caption: "Profile",
        placeholder: true,
      },
      {
        src: "images/headshot-04.svg",
        alt: "Placeholder smiling portrait. Replace images/headshot-04.svg.",
        caption: "Smile",
        placeholder: true,
      },
      {
        src: "images/headshot-05.svg",
        alt: "Placeholder character portrait. Replace images/headshot-05.svg.",
        caption: "Character",
        placeholder: true,
      },
      {
        src: "images/headshot-06.svg",
        alt: "Placeholder full-length portrait. Replace images/headshot-06.svg.",
        caption: "Full length",
        placeholder: true,
      },
    ],
  },

  reel: {
    title: "Demo reel",
    lede: "An empty player, ready for a YouTube or Vimeo reel.",
    /* "youtube" or "vimeo". Leave id empty until the reel is online. */
    provider: "",
    id: "",
    caption: "Demo reel",
  },

  about: {
    title: "About",
    paragraphs: [
      "Placeholder biography. Replace this with two or three short paragraphs: where you are based, the roles you are drawn to, and a detail a director would remember.",
      "Write in the stage name. The legal name already sits beside this text, so the biography does not need to repeat it.",
    ],
    asideLabel: "Legal name",
    asideBody: "Performing as Armand Vernay.",
  },

  stats: {
    title: "Stats",
    lede: "Placeholder particulars. Replace every bracketed value.",
    /* Examples — height: 5'11" / 180 cm · hair: Dark brown · eyes: Hazel · location: Paris · languages: English, French */
    items: [
      { label: "Height", value: "[ Height ]" },
      { label: "Hair", value: "[ Hair ]" },
      { label: "Eyes", value: "[ Eyes ]" },
      { label: "Location", value: "[ City ]" },
      { label: "Languages", value: "[ Languages ]" },
    ],
  },

  resume: {
    title: "Resume",
    lede: "Placeholder credits. Copy a row to add one, or delete a row to remove it.",
    /*
      Each group is a table.
      `columns` are the headings.
      Each row lists one entry per column, in the same order.
    */
    groups: [
      {
        id: "film",
        label: "Film",
        columns: ["Year", "Title", "Role", "Director"],
        rows: [
          ["—", "[ Title ]", "[ Role ]", "[ Director ]"],
          ["—", "[ Title ]", "[ Role ]", "[ Director ]"],
        ],
      },
      {
        id: "tv",
        label: "TV",
        columns: ["Year", "Title", "Role", "Network"],
        rows: [
          ["—", "[ Title ]", "[ Role ]", "[ Network ]"],
          ["—", "[ Title ]", "[ Role ]", "[ Network ]"],
        ],
      },
      {
        id: "theatre",
        label: "Theatre",
        columns: ["Year", "Production", "Role", "Company"],
        rows: [
          ["—", "[ Production ]", "[ Role ]", "[ Company ]"],
          ["—", "[ Production ]", "[ Role ]", "[ Company ]"],
        ],
      },
      {
        id: "commercial",
        label: "Commercial",
        columns: ["Year", "Brand", "Role", "Production"],
        rows: [
          ["—", "[ Brand ]", "[ Role ]", "[ Production ]"],
          ["—", "[ Brand ]", "[ Role ]", "[ Production ]"],
        ],
      },
      {
        id: "training",
        label: "Training",
        columns: ["Year", "Program", "Institution", "Notes"],
        rows: [
          ["—", "[ Program ]", "[ School ]", "[ Notes ]"],
          ["—", "[ Workshop or degree ]", "[ Institution ]", "[ Notes ]"],
        ],
      },
      {
        id: "special-skills",
        label: "Special Skills",
        columns: ["Skill", "Detail"],
        rows: [
          ["[ Language or dialect ]", "[ Detail ]"],
          ["[ Movement, sport, or instrument ]", "[ Detail ]"],
          ["[ Other skill ]", "[ Detail ]"],
        ],
      },
    ],
  },

  contact: {
    title: "Representation",
    lede: "Placeholder contact. The button opens an email app. This page does not collect messages.",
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
