# What Pranav needs to provide

The site is built. Every headline, project, metric, label and image path is
authored in `src/constants/` — no content is hardcoded in the components.

This file is the human checklist: the assets, facts and permissions only you can
supply. Anything marked **[agent]** is a code change I make once you hand over the
material; everything else is copy or a file you drop into the listed path.

> The site currently ships with **placeholder content and AI-generated images**
> written to demonstrate the design. None of the client names, awards, metrics or
> quotes below should go live until they are replaced with real, verifiable ones.

---

## 1. Launch blockers

| # | What | Where it goes | Notes |
|---|------|---------------|-------|
| 1 | Real email address | `src/constants/site.ts` → `email` | Currently `hello@pranavkumar.studio` (placeholder). |
| 2 | Domain | `src/constants/site.ts` → `seo.domain` | Used for canonical URLs, Open Graph and schema. |
| 3 | Social profile URLs | `src/constants/site.ts` → `socials` | Vimeo, Instagram, YouTube, LinkedIn — remove any you don't use. |
| 4 | City / timezone | `src/constants/site.ts` → `location`, `timeZone`, `timeZoneLabel` | Confirm Mumbai / Asia/Kolkata. |
| 5 | Availability window | `src/constants/site.ts` → `availability`, `availabilityShort` | Currently "Booking projects from Feb 2027". Keep it honest and update it. |
| 6 | Portrait photo | `public/images/portrait.jpg` | See §2 for specs. |
| 7 | One still per project | `public/images/work-*.jpg`, `hero-street.jpg` | See §2. |
| 8 | Real project write-ups + credits | `src/constants/projects.ts` | Replaces all five demo case studies. See §3. |
| 9 | Showreel link | **[agent]** | Not implemented yet — see §4. |
| 10 | Written client permission | — | For every still, logo, name and testimonial you publish. See §5. |

---

## 2. Image assets

Drop replacements into `public/images/` using the **same filenames** and no code
changes are needed.

| File | Used for | Target size | Crop notes |
|------|----------|-------------|------------|
| `portrait.jpg` | About section | **1600 × 2000 px** (4:5), sRGB JPG | Displayed in a 4:5 frame at up to ~40vw. Shoot against a dark background; keep the face in the upper third. |
| `hero-street.jpg` | Hero specimen frame + Night Shift card | **2400 × 1350 px** minimum, 16:9 | Also used as the social share image unless you supply a dedicated one. |
| `work-ashes.jpg` | Ashes & Amber card | 2400 × 1350 px, 16:9 | Displayed 16:10, so keep the subject off the extreme top/bottom edges. |
| `work-midnight.jpg` | Midnight Delivery card | 2400 × 1350 px, 16:9 | Same. |
| `work-solaris.jpg` | Solaris at 40° card | 2400 × 1350 px, 16:9 | Same. |
| `work-frequency.jpg` | Frequency card | 2400 × 1350 px, 16:9 | Same. |

Rules for all stills:

- sRGB, JPG or WebP, under ~400 KB each after export (the site optimises further).
- No watermarks, subtitles, timecode burns or UI overlays.
- No visible client logo if the job is under NDA.
- If you want a dedicated social share image, provide **`public/images/og.jpg`**
  at 1200 × 630 px and I'll point the metadata at it **[agent]**.

Optional: monochrome client logos as SVG (24 px cap height) and 400 × 400 px
testimonial headshots — both currently rendered as typographic monograms, which
is a deliberate design choice, not a missing asset.

---

## 3. Project content (one entry per case study)

Each entry in `src/constants/projects.ts` needs:

| Field | Example | Guidance |
|-------|---------|----------|
| `id` | `night-shift` | Lowercase, hyphenated. Internal only. |
| `index` | `01` | Display order; renumber if you add or remove a project. |
| `title` | `Night Shift` | The on-screen title. |
| `client` | `Terra Films` | Use "Personal project" if there is no client. |
| `category` | `Short Film` | Keep the list short — these become the filter buttons. |
| `year` | `2026` | Release year. |
| `runtime` | `14:20` | Final runtime. |
| `role` | `Editor · Colourist` | Only the work you actually did. |
| `format` | `4K · 2.39:1 · Dolby 5.1` | Delivery format. |
| `image` | `/images/work-ashes.jpg` | Path under `public/`. |
| `alt` | one sentence | Describe the frame for screen readers; no "image of". |
| `summary` | 60–90 words | The brief, the problem, what you cut and the result. Avoid adjectives you can't defend. |
| `deliverables` | 3–5 items | What you handed over. |
| `tools` | 2–4 items | Premiere Pro, Resolve, After Effects, Pro Tools, etc. |
| `credits` | role / name pairs | Director, DOP, producer, artist, colourist. |
| `watchUrl` | `https://vimeo.com/…` | Optional. **Leave it out and the "Watch the film" button does not render.** Use an unlisted/embed-friendly link. |
| `watchLabel` | `Vimeo` | Optional label shown next to the watch button. |

Also update:

- `workSection.heading.lines` — the section headline mentions "Five cuts". Change
  the number if you keep a different count.
- `workSection.heading.meta` — currently `2024 — 2026 / 05 projects`.
- The hero's `01 — NN` counter updates automatically from the array length.

If you have more than five projects, send them anyway — I'll decide the strongest
five for the index and can add an archive page **[agent]**.

---

## 4. Video links

The site is image-led today: it does not embed a player. To make it playable,
send:

1. **Showreel** — Vimeo or YouTube URL (unlisted is fine), plus a Vimeo password
   if it is protected, and the true runtime (currently shown as "1:48").
   I'll add a reel modal wired to the hero "Showreel 2026" line **[agent]**.
2. **Per-project links** — add `watchUrl` + `watchLabel` per project and the
   "Watch the film" button appears in the detail dialog with no further code.

If you'd rather keep the site non-playing (directing people to Vimeo), say so and
no player is added. Third-party embeds also decide your cookie/privacy wording.

---

## 5. Facts, permissions and legal

Please verify every claim before launch. The current numbers and awards are
placeholders.

- [ ] **Metrics** (in `src/constants/metrics.ts`): years of experience, projects
      delivered, views on published work, festival selections. Each must be
      defensible with a source.
- [ ] **Recognition** (`src/constants/about.ts` → `recognition`): exact award or
      selection name, year, film and awarding body. Remove anything you can't
      document.
- [ ] **Client list** (`src/constants/clients.ts`): confirm every name is allowed
      to be public. Some brands prohibit supplier lists.
- [ ] **Testimonials** (`src/constants/testimonials.ts`): written permission from
      each person, and confirmation that the quote is theirs and attributable to
      the role shown.
- [ ] **Credits**: get the final, agreed spellings from the director/producer.
- [ ] **NDA check**: no unreleased footage, internal cuts, client logos or campaign
      names that are still under embargo.
- [ ] **Music and footage rights**: you must hold the rights to anything embedded.
- [ ] **Privacy**: if you add analytics, a contact form or embedded players, you
      need a short privacy policy page **[agent]**. The current contact path is a
      `mailto:` link only, so no data is collected by the site.
- [ ] **Copyright year** (`src/constants/footer.ts` → `copyrightYear`): update at
      each new year.
- [ ] **Fonts**: Inter, JetBrains Mono and Playfair Display are served via Google
      Fonts under the SIL Open Font License — no purchase needed. If you swap in a
      commercial typeface, send the licence.

---

## 6. Current placeholders to replace

| Placeholder | Value now | Action |
|-------------|-----------|--------|
| Email | `hello@pranavkumar.studio` | Replace with your real address. |
| Domain / base URL | `https://pranavkumar.studio` | Replace, or buy this domain. |
| Socials | Four guessed profile URLs | Replace with real profiles or delete entries. |
| Availability | "Booking projects from Feb 2027" | Set a true window. |
| Projects | Five demo case studies | Replace with real work. |
| Clients | Eight invented names | Replace. |
| Testimonials | Three invented quotes | Replace with approved ones. |
| Metrics | 09 / 240 / 180M / 14 | Replace with verified numbers. |
| Awards | Four invented entries | Replace with documented ones. |
| Portrait + stills | AI-generated | Replace with real frames. |
| Copyright year | 2026 | Update yearly. |

---

## 7. Optional upgrades (tell me if you want them)

- Case-study pages at `/work/[slug]` instead of the detail dialog **[agent]**.
- A showreel player modal in the hero **[agent]**.
- A real contact form with spam protection (needs a form/email provider and API
  keys — I'll set it up once you choose one) **[agent]**.
- Analytics (privacy-friendly) and a cookie notice if required **[agent]**.
- A downloadable PDF portfolio and a one-page rate card **[agent]**.
- Behind-the-scenes stills, vertical cutdowns or a "currently cutting" journal.

---

## 8. Where everything lives

```
src/constants/
├── index.ts          public surface (import from "@/constants")
├── types.ts          shared types (Project, HeadingLine, …)
├── site.ts           identity, contact, nav, socials, SEO
├── hero.ts           hero copy, CTAs, specimen frame, craft marquee
├── clients.ts        client names + strip label
├── projects.ts       work section copy + all case studies
├── services.ts       capabilities + toolkit
├── process.ts        process steps + schedule
├── metrics.ts        track-record numbers
├── about.ts          bio, quote, figure labels + recognition
├── testimonials.ts   quotes + section copy
├── contact.ts        contact copy, brief checklist, labels
└── footer.ts         footer copy
public/images/        every photograph the site renders
```

Rules for editing:

1. Change copy in `src/constants` only — never in a `.tsx`.
2. Keep `index` values sequential (`01`, `02`, …) inside each list.
3. After adding a project, renumber `index` and update the counts in
   `workSection.heading` and `metrics` if relevant.
4. Re-run `npm run build` (or `npm run dev`) after edits. TypeScript will catch a
   missing required field on a project.

---

## 9. Go-live checklist

- [ ] Real email, domain and socials in place.
- [ ] All five projects replaced, with approved stills and credits.
- [ ] Every metric, award and client name verified or removed.
- [ ] Testimonials approved in writing.
- [ ] Portrait and stills exported at the sizes in §2.
- [ ] Share image supplied (or happy with the hero frame).
- [ ] Privacy/cookies decided (only required if you add tracking, forms or embeds).
- [ ] Booking window and response time are accurate.
- [ ] Final read-through aloud of every headline and bio paragraph.
- [ ] `npm run build` passes and the deployed URL is tested on a real phone.
