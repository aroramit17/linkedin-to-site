// ─────────────────────────────────────────────────────────────────────────────
//  YOUR SITE CONTENT lives here. This is the ONLY file you need to edit.
//
//  Two ways to fill it in:
//   1. Upload your LinkedIn PDF to Claude and ask it to populate this file
//      (see CLAUDE.md + README.md — this is the easy path).
//   2. Edit it by hand, replacing the sample values below.
//
//  The values below are a fictional SAMPLE so the site builds into a complete,
//  good-looking demo before you customize it. Replace everything.
//
//  Honesty rule: only put things here that are actually true. Don't invent
//  metrics, titles, or experience.
// ─────────────────────────────────────────────────────────────────────────────

const SITE_DATA = {
  // Your public site URL (also set the same value as `site` in astro.config.mjs).
  domain: "https://your-site.vercel.app",

  name: "Jordan Rivera",
  // Short brand shown in the nav and footer — usually your domain or name.
  brand: "jordanrivera.com",
  location: "Austin, TX",

  // The big one-liner under your name in the hero.
  tagline: "I turn scattered product ideas into shipped, loved software.",
  // A supporting sentence (used for the page meta description). Keep it tight.
  sub: "Senior Product Manager with 9+ years shipping B2B SaaS — from 0-to-1 launches to scaling platforms used by millions.",

  // Up to 3 short badges shown at the top of the hero.
  heroBadges: [
    "9+ yrs Product Management",
    "0-to-1 & scale",
  ],

  // Optional background video for the hero (mp4 URL). Leave "" for a clean
  // gradient background — recommended unless you have a video you own.
  heroVideo: "",

  aboutHeading: "9+ years building products people rely on",
  about: [
    "I'm a product manager who likes the messy middle: the part where a vague problem, a pile of user research, and a roadmap that's already on fire have to become one clear thing to build next.",
    "I've led products from first commit to millions of users, worked shoulder-to-shoulder with design and engineering, and translated fuzzy executive goals into shipped features that moved the metrics that mattered.",
    "I care more about outcomes than output. The best compliment I get is 'that just works' — usually about something that took a lot of un-glamorous decisions to make feel obvious.",
  ],

  // The number tiles in the About section.
  stats: [
    { number: "9+", label: "Years in Product" },
    { number: "12", label: "Products Shipped" },
    { number: "4M+", label: "Users Reached" },
    { number: "0→1", label: "Launch Experience" },
  ],

  // Your core competencies. 3–6 cards works best.
  skills: [
    {
      title: "Product Strategy",
      desc: "Turning ambiguous problems into a prioritized roadmap, with crisp bets and clear success metrics.",
      tags: ["Roadmapping", "Prioritization", "OKRs"],
    },
    {
      title: "Discovery & Research",
      desc: "Continuous customer discovery, user interviews, and turning qualitative signal into confident decisions.",
      tags: ["User Research", "Interviews", "Jobs-to-be-Done"],
    },
    {
      title: "Execution",
      desc: "Working with design and engineering to ship — writing sharp specs and unblocking fast.",
      tags: ["Agile", "Specs", "Delivery"],
    },
    {
      title: "Data & Experimentation",
      desc: "Instrumenting products, running A/B tests, and reading the numbers honestly.",
      tags: ["Analytics", "A/B Testing", "SQL"],
    },
    {
      title: "Go-to-Market",
      desc: "Partnering with marketing and sales to launch, position, and drive adoption.",
      tags: ["Launches", "Positioning", "Enablement"],
    },
    {
      title: "Leadership",
      desc: "Aligning cross-functional teams and stakeholders around a single, believable plan.",
      tags: ["Cross-functional", "Stakeholders", "Mentoring"],
    },
  ],

  // Your work history, newest first. Each card expands to show grouped detail.
  // `color` is the accent used for that card (any hex).
  experience: [
    {
      company: "Northwind Software",
      dates: "Jan 2022 — Present",
      role: "Senior Product Manager",
      summary: "Own the core platform used by 4M+ users. Led the 0-to-1 launch of a new workflow-automation product and grew it to a seven-figure revenue line.",
      categories: [
        {
          name: "Product Leadership",
          items: [
            "Defined and shipped a new workflow-automation product from first concept to GA in 9 months.",
            "Ran continuous discovery with 100+ customer interviews to shape the roadmap.",
            "Aligned engineering, design, and GTM around a single quarterly plan.",
          ],
        },
        {
          name: "Growth & Impact",
          items: [
            "Grew the new product to a seven-figure ARR line within its first year.",
            "Improved activation rate 34% through onboarding redesign backed by A/B tests.",
          ],
        },
      ],
      color: "#5b9cf5",
    },
    {
      company: "Brightloop",
      dates: "Jun 2018 — Dec 2021",
      role: "Product Manager",
      summary: "Managed the analytics suite for a fast-growing B2B SaaS. Owned the reporting and dashboards roadmap end to end.",
      categories: [
        {
          name: "What I owned",
          items: [
            "Led the redesign of the analytics dashboard, lifting weekly active usage 28%.",
            "Shipped self-serve reporting that cut support tickets for custom reports in half.",
          ],
        },
      ],
      color: "#9b87f5",
    },
    {
      company: "Fieldbase",
      dates: "Aug 2015 — May 2018",
      role: "Associate Product Manager",
      summary: "First PM hire at an early-stage startup. Wore every hat from research to release notes.",
      categories: [
        {
          name: "Early-stage product",
          items: [
            "Built the first product roadmap and shipped the MVP that landed the company's first 50 paying customers.",
            "Set up the analytics stack and the team's first experimentation process.",
          ],
        },
      ],
      color: "#5bdb82",
    },
  ],

  // Certifications / credentials. Leave [] to hide this section entirely.
  certHeading: "Certifications",
  certifications: [
    "Certified Scrum Product Owner",
    "Pragmatic Institute PMC-III",
    "Reforge Product Strategy",
    "Google Analytics Certified",
  ],

  // Side projects, writing, talks — anything you want to show off. Leave [] to hide.
  projects: [
    {
      title: "The Build Log",
      type: "Newsletter",
      desc: "A weekly newsletter on product craft, discovery, and shipping — read by 5,000+ builders.",
      link: "https://example.com",
    },
    {
      title: "PM Interview Kit",
      type: "Open Source",
      desc: "A free, community-maintained prep kit for product management interviews.",
      link: "https://example.com",
    },
    {
      title: "Roadmapping in Public",
      type: "Talk",
      desc: "A conference talk on running transparent, outcome-based roadmaps.",
      link: "https://example.com",
    },
  ],

  // The Contact page (/contact) and the home page's Contact section.
  contact: {
    heading: "Let's talk",
    sub: "If you're building something and need a product leader who can turn ambiguity into a shipped plan, let's find 15 minutes. No pitch — just a conversation about what you actually need.",
    ctaLabel: "Book a Call",
    // Your Cal.com booking link, e.g. "your-username/intro-call".
    // Leave "" to hide the embedded scheduler (the email CTA still shows).
    calLink: "",
    bookingLede: "If you'd like to talk, grab a time below that works for you. 15 minutes, no prep on your end — we'll talk about what you're working on and whether I can help.",
    bookingBlurb: "9+ years in product management across B2B SaaS — from 0-to-1 launches to scaling platforms used by millions. I like the messy middle where a fuzzy problem becomes the one clear thing to build next.",
  },

  // Your links. Any left as "" are hidden automatically.
  social: {
    linkedin: "https://www.linkedin.com/in/your-handle/",
    youtube: "",
    github: "https://github.com/your-handle",
    medium: "",
    email: "you@example.com",
  },
};

export default SITE_DATA;
