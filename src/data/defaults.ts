// ============================================================
// Twohearts ✕ Phong Vũ — default content, transcribed
// verbatim from docs/reference/phongvu-demo-template.html.
// Vietnamese quotes, ✕/·/— characters preserved exactly.
// ============================================================

import type { SiteContent } from "../types/content";

export const defaultContent: SiteContent = {
  header: {
    brandAlt: "Twohearts",
    partnerLabel: "Phong Vũ",
    eventLabel: "Agentic AI Build Week 2026 · Retail track · Problem P1",
  },

  hero: {
    eyebrow: "AI sales agent · website & app",
    headline: "Every shopper gets your best salesperson beside them — ",
    headlineAccent: "in real time, from question to checkout.",
    subheadPrefix: "An ",
    subheadBold: "agentic AI sales agent inside the Phong Vũ website and app.",
    subheadRest:
      " It answers product questions in natural Vietnamese, pulls live price, stock and promotions from the e-commerce backend, compares products — and takes real actions: add to cart, apply the promotion, guide checkout. Complex cases hand off to a human.",
    ctaPrimary: "▶  Watch the demo",
    ctaSecondary: "Try the sales agent",
    footnote:
      "Built for Phong Vũ · AABW 2026 · Problem P1: AI sales agent for e-commerce website/app",
  },

  demo: {
    eyebrow: "The demo",
    headline:
      "One hesitating shopper. One conversation. One completed checkout.",
    subheadline:
      "A real Phong Vũ-style flow: a spec question answered from live data, a side-by-side comparison, a promotion applied, add-to-cart and guided checkout — every number pulled from the backend, never invented.",
    steps: [
      {
        title: "Shopper asks on a product page",
        body: "“Laptop này chạy nổi Photoshop với RAM 16GB không?” The agent answers from live spec data — instantly, in Vietnamese.",
        tag: "Grounded answer",
        tagTone: "red",
      },
      {
        title: "“So với con Asus kia thì sao?”",
        body: "A side-by-side comparison, deterministic from the spec database — not generated opinion.",
        tag: "Compare",
        tagTone: "ink",
      },
      {
        title: "Live price + the right promotion",
        body: "The agent pulls the current price and stock, finds an active campaign the shopper qualifies for, and applies it.",
        tag: "Backend action",
        tagTone: "teal",
      },
      {
        title: "Add to cart",
        body: "Shopper says yes — the agent calls the cart API. No redirect, no re-typing, no tab-switching.",
        tag: "Real action",
        tagTone: "red",
      },
      {
        title: "Guided checkout",
        body: "The agent walks the shopper through checkout — every step shopper-confirmed before anything is committed.",
        tag: "Conversion",
        tagTone: "red",
      },
      {
        title: "The dashboard proves it",
        body: "Conversion, drop-off and support deflection tracked live — the exact metrics P1 asks to move.",
        tag: "Measured",
        tagTone: "ink",
      },
    ],
  },

  problem: {
    eyebrow: "The problem · P1",
    headline:
      "Shoppers research high-consideration electronics alone — and drop off at the moment of intent.",
    subheadline:
      "Specs, compatibility and warranty questions go unanswered during product discovery, so conversion on the Website/App stays low. Meanwhile the same basic inquiries flood the human support team, one ticket at a time.",
    stats: [
      {
        value: "0",
        label:
          "real-time answers during product discovery today — the moment purchase intent is highest.",
      },
      {
        value: "Drop-off",
        label: "an unanswered question walks away; an answered one converts.",
      },
      {
        value: "Overloaded",
        label:
          "support spends its day on specs and warranty questions instead of the complex cases that need a human.",
      },
    ],
  },

  pipeline: {
    eyebrow: "What we built",
    headline: "The agentic sales pipeline — on the website and app.",
    inputsLabel: "SHOPPER SIGNALS",
    inputs: [
      {
        title: "Questions",
        detail: "specs · compatibility · warranty",
        tone: "red",
      },
      {
        title: "Hesitation",
        detail: "comparing · idle cart · exit intent",
        tone: "teal",
      },
    ],
    agentCard: {
      logoAlt: "",
      title: "Twohearts sales agent",
      subtitle: "Vietnamese NLU + retrieval + tool use",
    },
    actionsLabel: "REAL ACTIONS VIA BACKEND APIs",
    actionChips: [
      "Live price & stock",
      "Compare products",
      "Apply promotion",
      "Add to cart",
      "Guide checkout",
      "Escalate to human",
    ],
    outputCard: {
      title: "Cart → Checkout",
      subtitle: "conversion, not just conversation",
    },
    footnote: {
      label: "Agentic core:",
      body: " the agent does not just chat — it queries live backend data and moves the cart. A product catalogue is just another menu.",
    },
  },

  metrics: {
    metricsTitle: "P1 success metrics — built to move all three",
    metrics: [
      {
        label: "+15–20% Website/App conversion within 6 months.",
        body: " The agent opens at the moment of hesitation with a real answer — then closes the loop with add-to-cart and guided checkout.",
      },
      {
        label: "−20% drop-off during product discovery.",
        body: " Compares products, checks compatibility, and pulls live price, stock and promotions — so the shopper never has to leave to research.",
      },
      {
        label: "40% of basic inquiries offloaded from human support.",
        body: " Specs and warranty questions answered from structured product data; support keeps the complex cases.",
      },
      {
        label: "Measured, not promised.",
        body: " Conversion, drop-off and deflection tracked on a live dashboard from day one — the pilot reports against P1’s own numbers.",
      },
    ],
    workflowTitle: "Plugs into the existing backend",
    workflowIntroPrefix:
      "Integrates with the e-commerce backend to query live data and trigger core actions — price, stock and promotions in; auto-add-to-cart and direct checkout out. ",
    workflowIntroBold: "Runs on the structured data Phong Vũ already has.",
    workflowChips: [
      "Product specs (DB/CSV)",
      "Pricing",
      "Promotions",
      "Live inventory",
      "Cart & checkout APIs",
    ],
    guardrails: {
      label: "Guardrails.",
      body: " Quotes only live backend data — never invents specs, prices or stock. Promotions applied by rule, not guesswork; checkout is always shopper-confirmed; complex cases hand off to a human.",
    },
    dataNote: {
      label: "Data.",
      body: " Shopper behavior and history stay in Phong Vũ’s ownership — and every conversation becomes merchandising insight: what shoppers ask right before they buy.",
    },
  },

  economics: {
    eyebrow: "The economics",
    statement: [
      { text: "Conversion and capacity that scale with " },
      { text: "conversations processed", accent: true },
      { text: " — " },
      { text: "not with headcount.", accent: true },
    ],
    cards: [
      {
        label: "Priced per conversation processed",
        body: "A small processing cost per assisted conversation — infrastructure economics, never a percentage of the basket.",
      },
      {
        label: "Sale-day elastic",
        body: "12.12 and launch spikes don’t need emergency staffing — the agent absorbs the surge, support keeps the judgment calls.",
      },
      {
        label: "Compounding on your catalogue",
        body: "Every conversation teaches what shoppers need to hear before they buy — merchandising insight no competitor can copy.",
      },
    ],
  },

  whyReal: {
    eyebrow: "Why it’s real, not a prototype",
    headline:
      "The same engine already runs commerce conversations in production.",
    cards: [
      {
        title: "Live in production",
        body: "Our conversational engine runs a real business today — The Joi Factory processes 60% of delivery orders directly on Messenger and Zalo, fully autonomously.",
        highlighted: true,
        stat: true,
      },
      {
        title: "Built this week",
        body: "The Phong Vũ sales agent — retrieval over product-spec data, live price/stock/promo queries, and add-to-cart + guided-checkout actions on a demo storefront. (Core engine is our existing IP.)",
      },
      {
        title: "Operator team",
        body: "12 years of conversational commerce since the early Airbnb days; we ran a 50+ location, 750-staff hospitality group before building this.",
      },
    ],
  },

  footer: {
    eyebrow: "The ask",
    headline: "Ready to pilot with ",
    headlineAccent: "Phong Vũ",
    teamRows: [
      [
        { name: "Thu Nguyen", role: "CEO" },
        { name: "Nikhil Sharma", role: "CTO" },
        { name: "Nhan Tran", role: "AI Lead" },
      ],
      [
        { name: "Danh Le", role: "AI Engineer" },
        { name: "Anh Tran", role: "Data Engineer" },
        { name: "Tam Phi", role: "Front End" },
      ],
    ],
    contact: "chat@twohearts.vn · twohearts.vn · twohearts.vn/phongvu",
    links: [
      { label: "▶ Live demo", href: "#" },
      { label: "GitHub repo", href: "#" },
      { label: "Judge one-pager (PDF)", href: "#" },
    ],
    brandAlt: "Twohearts",
    partnerLabel: "Phong Vũ",
    disclaimer:
      "Twohearts Technologies × Phong Vũ · Agentic AI Build Week 2026 · Retail track, Problem P1. Concept demo built for the hackathon; Phong Vũ branding used in the context of the Phong Vũ problem brief.",
  },

  theme: {
    brandColor: "#1435C3",
    showTexture: true,
  },
};
