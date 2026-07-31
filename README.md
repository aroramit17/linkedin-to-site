# LinkedIn → Site

Turn your LinkedIn profile into a fast, good-looking one-page personal website —
with the help of Claude. Upload your LinkedIn PDF, let Claude fill in your details,
connect it to Vercel, and you're live.

No coding required. You edit **one file** (or let Claude edit it for you).

- ⚡️ Built with [Astro](https://astro.build) — pre-rendered static HTML, so Google
  and AI crawlers read your content (no JavaScript required to see it). Social share
  cards work once you add a real photo (see [Customizing](#customizing)).
- 🎨 A recruiter-first editorial one-pager with a sticky profile rail, proof-led
  storytelling, experience, skills, certifications, projects, and a contact page.
- 🤖 Designed to be filled in by Claude from your LinkedIn PDF.
- 🆓 Deploys free on Vercel, on a `*.vercel.app` domain or your own.

> Adapted from [amit.so](https://amit.so). Everything on the page is driven by
> [`src/data/site.js`](src/data/site.js).

---

## What you'll need

- A **LinkedIn account** (to export your profile as a PDF)
- **Claude** — [Claude Code](https://claude.com/claude-code) or claude.ai with the
  GitHub connector (this is what fills in your content)
- A free **[GitHub](https://github.com)** account
- A free **[Vercel](https://vercel.com)** account
- (Optional) [Node.js](https://nodejs.org) 18+ if you want to preview locally

---

## Step 1 — Download your LinkedIn profile as a PDF

1. Go to your LinkedIn profile.
2. Click the **More** button (below your headline) → **Save to PDF**.
3. Save the file — you'll hand it to Claude in the next step.

## Step 2 — Clone the repo and let Claude fill it in

Click **“Use this template” → Create a new repository** at the top of this repo
(this gives you your own copy). Then, in Claude:

1. Ask Claude to clone your new repo, e.g.:
   > *"Clone my repo `github.com/<you>/<your-repo>` and open it."*
2. Upload your LinkedIn PDF to the conversation.
3. Paste this prompt:

   > **"Read my LinkedIn PDF and fill in this site. Follow CLAUDE.md: populate
   > `src/data/site.js` and `public/llms.txt` with my real details only — don't
   > invent anything. Then run `npm install && npm run build` and confirm it
   > builds."**

Claude will read `CLAUDE.md`, extract your info from the PDF, and write it into
`src/data/site.js`. Review what it wrote, tweak any wording, and commit.

**Prefer to do it by hand?** Just open [`src/data/site.js`](src/data/site.js) and
replace the sample values. It's the only file you need to touch.

Want to preview locally first?

```bash
npm install
npm run dev      # open the printed localhost URL
```

## Step 3 — Connect to Vercel

1. Push your changes to GitHub (Claude can do this, or `git push`).
2. Go to [vercel.com/new](https://vercel.com/new) and **import** your GitHub repo.
3. Vercel auto-detects Astro — just click **Deploy**.
4. In a minute you'll get a live URL like `https://your-repo.vercel.app`.

After the first deploy, set your real URL as `domain` in `src/data/site.js` and
`site` in `astro.config.mjs`, then push again (this makes canonical links and the
sitemap correct).

## Step 4 — Launch on your domain

- **Free option:** your `*.vercel.app` URL already works — share it.
- **Custom domain:** in your Vercel project → **Settings → Domains**, add your
  domain and follow the DNS instructions (an `A` record or `CNAME` at your
  registrar). Once it verifies, your site is live on your own domain.

That's it. 🎉

---

## Customizing

Everything lives in [`src/data/site.js`](src/data/site.js): your name, tagline,
about, stats, experience, skills, certifications, projects, contact, and links.
Empty fields hide themselves (e.g. leave `certifications: []` and that section
disappears). To swap the placeholder photo, add `public/headshot.jpg` and point the two
`/headshot.svg` references at it (see `CLAUDE.md` → Headshot). This photo is also
your **social share card** image — social platforms reject the placeholder SVG, so
previews stay image-less until you add a real photo (a wide 1200×630 PNG/JPG looks
best; a square one works).

The visual system mirrors the latest [amit.so](https://amit.so) direction: warm
paper, navy editorial surfaces, cobalt actions, coral highlights, Inter body copy,
and Newsreader display type. The layout is responsive and turns the sticky rail
into a full-width introduction on smaller screens.

To add a booking scheduler on the contact page, set `contact.calLink` to your
[Cal.com](https://cal.com) link (e.g. `"yourname/intro-call"`). Leave it empty for
a simple email button instead.

## License

[MIT](LICENSE) — free to use, fork, and adapt.
