# CLAUDE.md — linkedin-to-site

You are helping someone turn their LinkedIn profile into a one-page personal
website. They have (or will) hand you their **LinkedIn profile exported as a
PDF**. Your job is to read it and fill in their content. Follow this exactly.

## The one rule that matters most

**Never invent anything.** Only use facts that are actually in their LinkedIn PDF
(or that they tell you directly). Do not fabricate metrics, job titles, dates,
certifications, or skills. If a number isn't in the PDF, don't make one up. If
something is ambiguous, ask them rather than guessing.

## What to do

### 1. Read the LinkedIn PDF

Read the PDF they provide (usually `Profile.pdf` in the repo root, or an upload).
Extract: name, location, headline/tagline, summary/about, every work experience
(company, title, dates, bullet points), skills, certifications, education, and any
links (LinkedIn, GitHub, YouTube, personal site, publications).

### 2. Fill in `src/data/site.js`

This is the **only content file**. It currently holds a fictional sample persona —
replace all of it. The file is commented, but here is the schema:

| Field | What goes here |
| :---- | :---- |
| `domain` | Their site URL. If unknown yet, leave the placeholder and tell them to update it after Vercel (Step 3). |
| `name` | Full name |
| `brand` | Short label for nav/footer — their domain or name |
| `location` | "City, State" (from the PDF) |
| `tagline` | One punchy line — adapt their LinkedIn headline. Keep it human, not a keyword salad. |
| `sub` | One supporting sentence (also used as the page meta description) |
| `heroBadges` | Up to 3 short credibility chips (e.g. "9+ yrs in X", a top credential) |
| `heroVideo` | Leave `""` unless they give you an mp4 URL they own |
| `aboutHeading` | A short headline for the About section |
| `about` | 2–3 short paragraphs adapted from their LinkedIn summary, in their voice |
| `stats` | 3–4 `{number, label}` tiles — only real, defensible numbers from the PDF |
| `skills` | 3–6 `{title, desc, tags}` cards grouped from their skills/experience |
| `experience` | Their roles, **newest first**. Each: `{company, dates, role, summary, categories:[{name, items:[...]}], color}`. Turn each role's LinkedIn bullets into 1–3 named `categories`. `color` is any hex accent — vary them per role. |
| `certifications` | Array of strings. Leave `[]` to hide the section if they have none. |
| `certHeading` | Optional heading for that section |
| `projects` | Side projects / writing / talks as `{title, type, desc, link}`. Leave `[]` to hide. |
| `contact` | `{heading, sub, ctaLabel, calLink, bookingLede, bookingBlurb}`. Set `calLink` to their Cal.com link like `"username/intro-call"`, or leave `""` to show an email button instead. |
| `social` | `{linkedin, youtube, github, medium, email}` — set only what they have; empty strings are hidden automatically. |

**Voice:** write in first person, direct and specific, the way *they* talk on
LinkedIn. No corporate filler, no "results-driven professional" clichés. Tighten
their summary; don't bloat it.

### 3. Update `public/llms.txt`

Mirror the same facts into `public/llms.txt` (About / Experience / Skills /
Contact). This is what AI crawlers read. Keep it consistent with `site.js`.

### 4. Set the domain

Once they know their URL (their `*.vercel.app` domain or a custom domain), set it
in **two** places: `domain` in `src/data/site.js` and `site` in
`astro.config.mjs`. Also update the domain in `public/robots.txt` (the `Sitemap:`
line) and `public/sitemap.xml` (both `<loc>` entries).

### 5. Headshot

`public/headshot.svg` is a placeholder. Have them add a real photo as
`public/headshot.jpg` (or `.png`) — a square image ~520×520 or larger looks best.
Then change the two `/headshot.svg` references to `/headshot.jpg`:

1. `src/components/Sections.jsx` — the hero `<img src="/headshot.svg" …>`.
2. `src/pages/index.astro` — the `ogImage` line (`${domain}/headshot.svg`).

**Social cards:** the `ogImage` is also the preview image on LinkedIn/X/Facebook.
Those platforms **reject SVG**, so social previews won't show an image until they
replace it with a raster file (step above). For the best-looking card, a wide
1200×630 JPG/PNG is ideal; a square photo still works.

### 6. Build and verify

```bash
npm install
npm run build
npm run preview   # open the printed URL and eyeball it
```

Confirm real content is in the pre-rendered HTML (this is the whole point — bots
and AI crawlers must see it without running JS):

```bash
grep -c "<h1\|<p\|<section" dist/index.html   # should be well above 0
```

If it builds and the grep count is healthy, they're ready for Vercel (README Step 3).

## Don't touch (unless they ask)

The layout and components — `src/components/Sections.jsx`, `src/layouts/`,
`src/styles/`, `astro.config.mjs` (except `site`) — already work. Edit **content**
(`site.js`, `llms.txt`), not the machinery, unless they specifically want a design
change. Everything on the page renders from `site.js`.
