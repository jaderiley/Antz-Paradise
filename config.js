/* ============================================================
   CONFIG — edit ONLY this file per client
   REBUILT FROM THE CLIENT'S OWN SITE: https://antzparadise.co.za
   scraped 2026-08-15 by rebuild_from_existing.py, content hand-fitted
   (e-commerce store — product categories mapped to service cards)
   placeholder (Pexels stock) image slots: NONE — all images are theirs
   ============================================================ */

const CONFIG = {

  // ─── BUSINESS INFO ───────────────────────────────────────
  business: {
    name:      "Antz Paradise",
    phone:     "079 885 5180",
    whatsapp:  "079 885 5180",
    address:   "792 Mabula Cres, Faerie Glen, Pretoria, 0081",
    hours:     "Order online anytime",
    region:    "Gauteng",
    priceRange:"$$",
    suburbs: [
      "Faerie Glen",
      "Garsfontein",
      "Lynnwood",
      "Moreleta Park",
      "Menlyn",
      "Equestria",
      "Pretoria East",
      "Centurion"
    ]
  },

  // ─── PAGE META / SEO ─────────────────────────────────────
  meta: {
    title:       "Antz Paradise — Ant-keeping supplies & live colonies, Pretoria",
    description: "All our ant nests and accessories are tested with our own colonies. We always try to improve and come up with new ideas and items for the ant community.",
    url:         ""  // Live domain — they already own antzparadise.co.za
  },

  // ─── BRANDING ────────────────────────────────────────────
  branding: {
    palette:  "forest",   // ember | security | forest | volt | tide
    ogImage:  "images/og.jpg"
  },

  // ─── CONTENT ─────────────────────────────────────────────
  content: {
    eyebrow:    "Ant-keeping supplies · Pretoria, South Africa",
    heroTitle:  "Everything your colony needs — <em>from founding queen to full nest.</em>",
    heroLead:   "Nests, outworlds, feeders and live colonies — every product designed and tested with our own ants before it reaches yours.",

    googleRating: "—",
    reviewsCount: "—",
    featuredQuote: "All our ant nests and accessories are tested with our own colonies.",
    featuredQuoteAuthor: "— Antz Paradise",

    trustSignals: ["Tested with our own colonies", "Ant-keeping since 2022", "10% off first order — code Antz10", "New designs for the ant community"],

    // ─── PRODUCT RANGE (their real shop categories) ────────
    servicesTitle: "Gear for keepers, tested by keepers.",
    servicesLead:  "From founding your first queen to housing a mature colony — the full range, designed in-house.",
    services: [
      {
        icon:  "bug",
        title: "Live queens & colonies",
        desc:  "Live queen ants and started colonies to begin your ant-keeping journey with a healthy foundation."
      },
      {
        icon:  "garage",
        title: "Ant nests",
        desc:  "Gypsum and acrylic nests in a range of designs and sizes — homes your colony can grow into."
      },
      {
        icon:  "tree",
        title: "Outworlds",
        desc:  "Foraging arenas that connect to your nest and give your colony a natural space to explore and feed."
      },
      {
        icon:  "key",
        title: "Founding chambers & combos",
        desc:  "Founding nests, tubes and stackable nest-and-outworld combo kits — everything a new queen needs in one setup."
      },
      {
        icon:  "droplet",
        title: "Feeders, drinkers & portals",
        desc:  "Feeding portals, feeders and drinkers that make feeding clean and simple without stressing the colony."
      },
      {
        icon:  "bolt",
        title: "Nectar & accessories",
        desc:  "Vitamin-infused nectar, tube connectors and the small parts that keep a setup running smoothly."
      },
    ],

    // ─── WORK GALLERY ──────────────────────────────────────
    galleryTitle: "The range, up close.",
    galleryLead:  "Real products from the Antz Paradise shop — designed, built and colony-tested in-house.",
    gallery: [
      {
        image:   "images/work-1.jpg",
        art:     "lockCylinderPick",
        fig:     "01 — From the shop",
        title:   "From the Antz Paradise range",
        caption: "Gypsum Founding Nest"
      },
      {
        image:   "images/work-2.jpg",
        art:     "lockCylinderPick",
        fig:     "02 — From the shop",
        title:   "From the Antz Paradise range",
        caption: "For the ant-keeping community."
      },
      {
        image:   "images/work-3.jpg",
        art:     "lockCylinderPick",
        fig:     "03 — From the shop",
        title:   "From the Antz Paradise range",
        caption: "Founding Tube And Outworld"
      },
      {
        image:   "images/work-4.jpg",
        art:     "lockCylinderPick",
        fig:     "04 — From the shop",
        title:   "From the Antz Paradise range",
        caption: "Founding Nest And Outworld Stackable Combo"
      },
      {
        image:   "images/work-5.jpg",
        art:     "lockCylinderPick",
        fig:     "05 — From the shop",
        title:   "From the Antz Paradise range",
        caption: "From the Antz Paradise shop."
      },
    ],

    // ─── PHOTO BAND ────────────────────────────────────────
    band: {
      image: "images/band.jpg",
      alt:   "Pluto Duel Tube",
      text:  "Tested with our own colonies — 10% off your first order with code Antz10"
    },

    // ─── AREAS BLURB ───────────────────────────────────────
    areasTitle: "Based in Faerie Glen, Pretoria.",
    areasLead:  "An online ant-keeping store run from Pretoria East — browse the shop or get in touch directly.",
    areasNote:  "Questions about an order or a setup? Send a message and we'll help you out.",

    // ─── WHY US (built from real, public facts) ────────────
    whyTitle: "Why keepers shop here.",
    why: [
      {
        title: "Colony-tested products",
        desc:  "Every nest and accessory is run with our own colonies before it goes on sale — if it doesn't work for our ants, it doesn't ship."
      },
      {
        title: "Built for the community",
        desc:  "Keeping ants since 2022 and always improving — feedback and nest ideas from the ant community are welcomed and built."
      },
    ],

    // ─── REVIEWS (only what their own site carries) ────────
    reviewsTitle: "What you can count on.",
    reviews: [
    ],

    // ─── FAQ (derived from their scraped range) ────────────
    faqTitle: "Common questions.",
    faqLead:  "What most keepers ask before ordering.",
    faq: [
      {
        q: "What do you sell?",
        a: "Live queen ants and colonies, gypsum and acrylic nests, outworlds, founding chambers and combo kits, feeders, drinkers, feeding portals, tube connectors and vitamin-infused nectar."
      },
      {
        q: "Are your products tested?",
        a: "Yes — every nest and accessory is tested with our own colonies before it goes on sale."
      },
      {
        q: "Do you offer a first-order discount?",
        a: "Yes — use the code Antz10 at checkout for 10% off your first purchase."
      },
      {
        q: "Where are you based?",
        a: "Faerie Glen, Pretoria East. The shop is online — browse the range and order through the site, or get in touch directly."
      },
      {
        q: "How do I get in touch?",
        a: "Call or WhatsApp 079 885 5180, or email info@antzparadise.co.za — we welcome questions, feedback and ideas for new nests."
      },
    ],

    // ─── CTA BANNER + GUARANTEES (shop-fitted, not trade defaults) ──
    ctaBannerTitle: "Starting your first colony? <em>We can help.</em>",
    ctaBannerSub:   "One message and we'll point you to the right setup.",
    guaranteesTitle: "What every order comes with.",
    guaranteesLead:  "A small shop run by keepers — here's what you can count on when you order.",
    guarantees: [
      "Tested with our own colonies before sale",
      "10% off your first order — code Antz10",
      "Feedback and new nest ideas welcomed",
      "Order online, or WhatsApp us directly"
    ],

    // ─── CONTACT ───────────────────────────────────────────
    contactTitle: "Tell us about your colony.",
    contactLead:  "Send through what you're after — species, colony size, the setup you have in mind — and we'll point you to the right gear.",
    contactPlaceholder: "e.g. new queen with 10 workers, looking for a founding nest and outworld combo"
  }
};
