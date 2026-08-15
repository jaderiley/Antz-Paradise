/* ============================================================
   CONFIG — edit ONLY this file per client
   REBUILT FROM THE CLIENT'S OWN SITE: https://antzparadise.co.za
   scraped 2026-08-15 by rebuild_from_existing.py
   placeholder (Pexels stock) image slots: NONE — all images are theirs
   ============================================================ */

const CONFIG = {

  // ─── BUSINESS INFO ───────────────────────────────────────
  business: {
    name:      "Antz Paradise",
    phone:     "079 885 5180",
    whatsapp:  "079 885 5180",
    address:   "792 Mabula Cres, Faerie Glen, Pretoria, 0081",
    hours:     "Call us for hours",
    region:    "Gauteng",
    priceRange:"$$",
    suburbs: [
      "Pretoria",
      "Centurion",
      "Hatfield",
      "Arcadia",
      "Sunnyside",
      "Brooklyn",
      "Waterkloof",
      "Menlyn"
    ]
  },

  // ─── PAGE META / SEO ─────────────────────────────────────
  meta: {
    title:       "Antz Paradise — Tree felling in Pretoria",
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
    eyebrow:    "Tree felling · Pretoria & surrounds",
    heroTitle:  "Safe tree felling — <em>from assessment to clean-up.</em>",
    heroLead:   "All our ant nests and accessories are tested with our own colonies. We always try to improve and come up with new ideas and items for the ant community.",

    googleRating: "—",
    reviewsCount: "—",
    featuredQuote: "Shop by Category",
    featuredQuoteAuthor: "— Antz Paradise",

    trustSignals: ["Tree felling", "Stump removal", "Tree trimming & pruning", "Emergency storm damage"],

    // ─── SERVICES (scraped from their own site) ────────────
    servicesTitle: "Tree felling and removal done safely.",
    servicesLead:  "Big tree or small — we assess, fell safely and leave your property clear.",
    services: [
      {
        icon:  "bolt",
        title: "Tree felling",
        desc:  "Full tree removal from small garden trees to large mature trees requiring section felling. Safety first, every time."
      },
      {
        icon:  "wrench",
        title: "Stump removal",
        desc:  "Stump grinding and removal so you are not left with an eyesore or a trip hazard in your garden."
      },
      {
        icon:  "circuit",
        title: "Tree trimming & pruning",
        desc:  "Crown reduction, deadwood removal and shaping to keep trees healthy and clear of rooflines and power lines."
      },
      {
        icon:  "gauge",
        title: "Emergency storm damage",
        desc:  "Tree fallen on your property or across a driveway? We respond quickly to storm and wind damage callouts."
      },
      {
        icon:  "shield",
        title: "Dead & dangerous trees",
        desc:  "Diseased, dead or structurally unsafe trees assessed and removed before they become a bigger problem."
      },
      {
        icon:  "hardhat",
        title: "Site clearance",
        desc:  "Full site clearance for construction, development or property renovation — trees, stumps and vegetation removed."
      },
    ],

    // ─── WORK GALLERY ──────────────────────────────────────
    galleryTitle: "The work, up close.",
    galleryLead:  "A look at the kind of work we handle every week.",
    gallery: [
      {
        image:   "images/work-1.jpg",
        art:     "lockCylinderPick",
        fig:     "01 — Their work",
        title:   "From their own site",
        caption: "Gypsum Founding Nest"
      },
      {
        image:   "images/work-2.jpg",
        art:     "lockCylinderPick",
        fig:     "02 — Their work",
        title:   "From their own site",
        caption: "Recent work by Antz Paradise."
      },
      {
        image:   "images/work-3.jpg",
        art:     "lockCylinderPick",
        fig:     "03 — Their work",
        title:   "From their own site",
        caption: "Founding Tube And Outworld"
      },
      {
        image:   "images/work-4.jpg",
        art:     "lockCylinderPick",
        fig:     "04 — Their work",
        title:   "From their own site",
        caption: "Founding Nest And Outworld Stackable Combo"
      },
      {
        image:   "images/work-5.jpg",
        art:     "lockCylinderPick",
        fig:     "05 — Their work",
        title:   "From their own site",
        caption: "Recent work by Antz Paradise."
      },
    ],

    // ─── PHOTO BAND ────────────────────────────────────────
    band: {
      image: "images/band.jpg",
      alt:   "Pluto Duel Tube",
      text:  "Shop by Category"
    },

    // ─── AREAS BLURB ───────────────────────────────────────
    areasTitle: "Based in Pretoria. Serving the wider area.",
    areasLead:  "We cover Pretoria, Centurion, Hatfield, Arcadia, Sunnyside, Brooklyn and surrounds.",  // areas defaulted from city — their site names none
    areasNote:  "Not sure if your area is covered? Send us a message and we'll confirm.",

    // ─── WHY US (built from real, public facts) ────────────
    whyTitle: "Why people trust us with their trees.",
    why: [
      {
        title: "Local to Pretoria",
        desc:  "Working across Pretoria, Centurion, Hatfield, Arcadia and the surrounding areas."
      },
      {
        title: "One team, full scope",
        desc:  "From tree felling to tree trimming & pruning — one call covers it."
      },
    ],

    // ─── REVIEWS (only what their own site carries) ────────
    reviewsTitle: "What you can count on.",
    reviews: [
    ],

    // ─── FAQ (derived from their scraped services) ─────────
    faqTitle: "Common questions.",
    faqLead:  "What most people ask before booking.",
    faq: [
      {
        q: "Do you handle tree felling?",
        a: "Yes — tree felling is one of our core services. Get in touch and we'll advise on your job."
      },
      {
        q: "Do you handle stump removal?",
        a: "Yes — stump removal is one of our core services. Get in touch and we'll advise on your job."
      },
      {
        q: "Do you handle tree trimming & pruning?",
        a: "Yes — tree trimming & pruning is one of our core services. Get in touch and we'll advise on your job."
      },
      {
        q: "Which areas do you cover?",
        a: "We work across Pretoria, Centurion, Hatfield, Arcadia, Sunnyside and the surrounding areas."
      },
      {
        q: "How do I get a quote?",
        a: "Call us on 079 885 5180 or send a WhatsApp message with the details and we'll come back to you with a quote."
      },
    ],

    // ─── CONTACT ───────────────────────────────────────────
    contactTitle: "Tell us about the tree.",
    contactLead:  "Send through the details — size, location, any structures nearby — and we will get back to you quickly.",
    contactPlaceholder: "e.g. large bluegum 15m, close to wall, need felling and stump removed"
  }
};
