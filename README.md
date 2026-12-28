# Fineshift website

The new fineshift.com. Built with Astro and TypeScript, static output, no UI framework.
This is a preview: the wording is draft, the company details are not yet filled in, and nothing here is approved for launch.

Design direction: "Control room". Dark teal base, magenta as the lead accent, amber and lime as data colours. Motion: a scroll-pinned story, an eight-desk order line, an animated order-line canvas in the hero, and reveal-on-scroll. Everything is still readable with JavaScript or motion switched off.

## Run it

You need Node.js 22.23.4 or newer (`node -v`).

```bash
npm install
npm run dev
```

Open http://localhost:4321

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site that reloads when you save |
| `npm run check` | Type check and template check (Astro) |
| `npm run build` | Production files in `dist/` |
| `npm run preview` | Serves the built site |
| `npm run check:launch` | Lists placeholders, unverified numbers and launch switches across every built page (run after a build) |

## Pages (release 1)

| URL | Page | Source |
| --- | --- | --- |
| `/` | Home | `src/pages/index.astro` |
| `/order-to-cash/` | The offer: eight desks, use cases, FAQ | `src/pages/order-to-cash/index.astro` |
| `/how-we-start/` | Four steps, definition of done, FAQ | `src/pages/how-we-start/index.astro` |
| `/cash-x-ray/` | Free one-page check: sample, arithmetic, request form | `src/pages/cash-x-ray/index.astro` |
| `/security/` | Security and data for the IT head | `src/pages/security/index.astro` |
| `/about/` | Company, founder, partners | `src/pages/about/index.astro` |
| `/about/engineering-backbone/` | DevSecOps heritage | `src/pages/about/engineering-backbone/index.astro` |
| `/contact/` | Contact form, WhatsApp, call | `src/pages/contact/index.astro` |
| `/privacy/`, `/terms/`, `/cookies/` | Legal drafts, for legal review | `src/pages/privacy/`, `terms/`, `cookies/` |
| `/404` | Not found | `src/pages/404.astro` |

Static files: `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/.well-known/security.txt`.

## Where to change things

| I want to change | File |
| --- | --- |
| Phone, WhatsApp, email, CIN, registered office, contact person | `src/data/site.ts`, `company` |
| Numbers, their source and their approval | `src/data/site.ts`, `facts` |
| The five-line story on the home page | `src/data/site.ts`, `story` |
| The eight desks and the sample orders | `src/data/site.ts`, `desks`, `orders` |
| The four steps and the definition of done | `src/data/site.ts`, `steps`, `definitionOfDone` |
| Self-check statements, FAQs, always and never rules | `src/data/site.ts` |
| Where the lead forms send | `src/data/site.ts`, `leadEndpoint` (empty until confirmed) |
| Colours, type, spacing, motion | `src/styles/global.css` (tokens at the top) |
| Section order on the home page | `src/pages/index.astro` |
| Header, footer, the sticky contact dock | `src/components/Header.astro`, `Footer.astro`, `Dock.astro` |
| Hero headline and canvas | `src/components/Hero.astro`, `src/scripts/background.ts` |
| Scroll behaviour, the pinned sections, forms, calculator | `src/scripts/site.ts` |
| Page title, description, structured data | each page, and `src/layouts/Base.astro` |

## Rules built into the site

- A number shows a `Verify` tag and "[Verify before launch]" until its entry is approved. Change `approved` only after the source is checked and Amit approves it.
- Claims follow the brief: what the service does, no results, no promise of days or money saved, no price figures, no client or competitor names.
- The Cash X-ray and calculator figures are invented or arithmetic, and are labelled as such.
- Forms take five fields at most, with a honeypot. They send nothing until `leadEndpoint` is set. The page then says so instead of pretending the request was sent.
- No data is stored on the site. The forms send their answers only to the endpoint.

## Before launch

Run `npm run build` and then `npm run check:launch`. It lists every open item. Then:

- Fill in the company details in `src/data/site.ts` (phone, WhatsApp, email, registered office, CIN, grievance contact).
- Replace `public/fineshift-logo.png` and `public/fineshift-logo-dark.png` with the original logo files, if the current ones are placeholders.
- Set `leadEndpoint` and the reply-time promise, once Amit confirms who answers.
- Get the legal pages reviewed. Remove "Draft" tags.
- Approve or remove each `Verify` figure, then remove the tags.
- Remove the `noindex` line in `src/layouts/Base.astro`. The check fails while it is there.
- Add a share image for each page (Open Graph), and the company's profile links in `sameAs`, once confirmed.
- Keep the brief, the master prompt and the playbooks out of `public/`. Everything in that folder is published.

## Not built yet

- Insights notes, Careers, the campaign landing template and the definition-of-done PDF (release 2 in the brief).
- Analytics and the cookie-consent banner. Add them only with consent in place, and update the cookie notice.
- Security headers and hosting (set at the host, see the brief C7).
