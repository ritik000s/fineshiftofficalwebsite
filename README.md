# Fineshift website

Homepage of the new fineshift.com. Built with Astro and TypeScript, static output, no UI framework.
This is a preview: the wording is draft, and nothing here is approved for launch.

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
| `npm run check` | Type check |
| `npm run build` | Production files in `dist/` |
| `npm run preview` | Serves the built site |
| `npm run check:launch` | Lists placeholders and unverified numbers still on the page (run after a build) |

## Where to change things

| I want to change | File |
| --- | --- |
| Phone, WhatsApp, email, CIN, address | `src/data/site.ts`, `company` |
| Numbers and their approval | `src/data/site.ts`, `facts` |
| Scroll story, desks, steps, sample orders | `src/data/site.ts` |
| Headline | `src/components/Hero.astro` |
| Other sections | `src/components/` |
| Order of sections | `src/pages/index.astro` |
| Brand colour, phone layout | `src/styles/global.css` |
| Moving background | `src/scripts/background.ts` |
| Scroll effects | `src/scripts/motion.ts` |

Once `phone` and `whatsapp` are filled in, the Call and WhatsApp buttons start working.
A number shows `[Verify]` until its `approved` value is `true`. Change it only after the source is checked and Amit approves.

## Not built yet

- The Cash X-ray form and the other pages. The Cash X-ray buttons jump to a section on this page.
- Privacy, terms and cookie pages, analytics, redirects, structured data, share images.
- Security headers and hosting.

## Before launch

- Replace `public/fineshift-logo.png` and `public/fineshift-logo-dark.png` with the original logo files.
- Remove the `noindex` line in `src/layouts/Base.astro`.
- Keep the brief, the master prompt and the playbooks out of `public/`. Everything in that folder is published.
