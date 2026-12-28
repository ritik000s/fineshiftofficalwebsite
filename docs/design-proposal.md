# Fineshift website: design proposal

Written for: the Fineshift leadership and the team that builds the site.

**Reference studied:** lusion.co/about (creative studio). Only its page text could be read, so colours, fonts and motion details below are recommendations, not measurements. Labels say which is which.

**Principle:** borrow the craft (scroll storytelling, a looping logo strip, animated counters, a labelled media toggle, a calm hero), not the look. Lusion is a creative studio. Fineshift sells order-to-cash software to manufacturers, so the site should feel precise and trustworthy, in Fineshift's own colours.

---

## 1. Reference analysis

### 1.1 Observed on the reference (from its page text)

| Area | What the page does |
|---|---|
| Header | Logo, a "back" label, a "Let's talk" link, and a Menu overlay (Home, About us, Projects, Contact, plus a Labs link) |
| Hero | A "Scroll to explore" cue, then a short statement of who they are and what they make |
| Featured person | A numbered card (001) with a "Swipe to change" control, which suggests a slider |
| Client strip | A looping marquee of logos, with each row duplicated so it loops without a gap |
| Awards | Counts by award body, then numbered entries |
| Press | Three external article links |
| Talks | A dated list of events |
| Expertise | Four columns (Strategy, Creative, Tech, Production), each with a bullet list |
| Closing call to action | A question headline, "Let's work together!", and a repeated "Continue to scroll" cue |
| Footer | Address, social links, emails, a newsletter sign-up, copyright, and a link to the Labs section |
| Interaction clues | Animated number counters (they appear as "0" in the static text), a labelled "Play / Mute" media toggle |

### 1.2 Not observable from the text (verify in a browser before copying anything)

- Exact colours, fonts, sizes and weights
- Whether it uses 3D, WebGL, a custom cursor or animated text
- Image and video style
- Accessibility features (skip link, alt text, reduced-motion handling)

### 1.3 What to take, and what to leave

| Take | Why it fits Fineshift |
|---|---|
| A short, confident hero with a scroll cue | Lets the visitor start without reading a wall of text |
| Scroll-driven storytelling in pinned sections | Our "why cash waits" story and the order line already do this |
| A looping strip of what we do and who we work with | Shows the range at a glance; we can use it for customer logos only once they are approved |
| Animated counters | Good for published figures, but only with a source line beside each one |
| A labelled video toggle | Needed once we have a real product film |
| Numbered sections and expertise columns | Clear for a CFO reading on a phone |

| Leave | Why |
|---|---|
| Creative-studio visual language (heavy 3D, abstract art) | Looks like a studio, not a manufacturing software company; our brief rules out robots and factory glamour shots too |
| Awards-count blocks | We have no approved awards yet |
| Labs or R&D links | Not part of our offer |

---

## 2. Information architecture and wireframe

### 2.1 Site map

```
Home
├── Order to cash          (the offer: the eight-desk order line)
│   └── Cash X-ray         (free, from published numbers)
├── How we start           (four steps, each with a sign-off)
├── Security and data      (the CISO page)
├── About
│   └── Engineering backbone
├── Contact                (20-minute call, WhatsApp, form)
└── Legal: privacy, cookies, terms
```

### 2.2 Homepage wireframe (desktop, top to bottom)

```
┌──────────────────────────────────────────────────────────────┐
│ [logo]            Order to cash  How we start  Security  About  [Cash X-ray] │  sticky header, glass
├──────────────────────────────────────────────────────────────┤
│                                                              │
│        ORDER TO CASH, FOR MANUFACTURERS THAT BUILD TO ORDER  │  eyebrow
│                                                              │
│             Your orders are booked.                          │  H1, 2 lines
│             Your cash is waiting.   (gradient line)          │
│                                                              │
│   One-sentence lead                                          │
│   [Get your company's Cash X-ray]   Talk to us for 20 min ›  │
│                                                              │
│   ┌────────────────────────────────────────────────────┐     │  product window,
│   │  Control room  │ Open 214 │ Stuck 3 │ Helpers 7   │     │  tilts flat on scroll
│   │  side nav      │ order rows with the eight desks  │     │
│   └────────────────────────────────────────────────────┘     │
│                                    ┌──────────────┐          │
│                                    │ 3 need a     │  floating│
│                                    │ decision     │  card    │
└──────────────────────────────────────────────────────────────┘
│  ◦ ◦ ◦  scrolling strip: "See every order · Chase what is stuck · …" │  marquee (night)
├──────────────────────────────────────────────────────────────┤
│  PINNED STORY (night): one line at a time lights up          │  ~4 screens of scroll
│  "The orders are there." → "Nobody chased it. Now our helpers do." │
├──────────────────────────────────────────────────────────────┤
│  PINNED ORDER LINE (night-2): 8 desks; the stage follows     │  ~3 screens of scroll
│  the scroll; tap a desk to see where it sticks and the help  │
├──────────────────────────────────────────────────────────────┤
│  WHAT WE DO (white): six tiles in a bento grid               │
│  [See every order  ][Chase what is stuck][Tell each person ] │
│  [Runs in your walls][Three questions per process ]          │
│  [Thirteen use cases, start with the two or three that hurt] │
├──────────────────────────────────────────────────────────────┤
│  SAFE BY DESIGN (white): ERP → helpers → your person approves│  night box
├──────────────────────────────────────────────────────────────┤
│  HOW WE START (grey): four step cards with time and sign-off │
├──────────────────────────────────────────────────────────────┤
│  NUMBERS (grey): three figures, each with its source line    │  count-up on reveal
├──────────────────────────────────────────────────────────────┤
│  WHO IT IS FOR (white): kinds of maker + self-check          │
├──────────────────────────────────────────────────────────────┤
│  WHY FINESHIFT (night): four tiles, numbered 01–04           │
├──────────────────────────────────────────────────────────────┤
│  WHERE IT LEADS (grey): one department at a time             │
├──────────────────────────────────────────────────────────────┤
│  CTA (night band with brand gradient glow)                   │
│  "Start with one page of your company's own numbers."        │
├──────────────────────────────────────────────────────────────┤
│  FOOTER (night): address, columns, legal, WhatsApp, call     │
└──────────────────────────────────────────────────────────────┘
```

### 2.3 Other pages (outline)

- **Order to cash:** the hero, then the eight-desk pinned line, then the use cases, then the FAQ, then the Cash X-ray call to action.
- **Cash X-ray:** a short explanation, a sample chart (invented figures, labelled as such), then a request form.
- **How we start:** four steps as a timeline, each with a written outcome and sign-off.
- **Security and data:** the three walls diagram, the always and never rules, and the scanner results once they exist.
- **About:** the founder block (once a photo is approved), the team, and the engineering backbone.
- **Contact:** a form, a phone link, WhatsApp, and office hours.

### 2.4 Components to build once and reuse

Header, hero, marquee strip, pinned story, pinned desk line, bento tile, step card, figure card, self-check, FAQ item, CTA band, footer, and the media frame (for video, with a labelled play/mute control).

---

## 3. Colour palette

Sampled from the logo. Exact brand hex values should replace these when the brand file arrives.

| Role | Token | Hex | Use | Contrast note |
|---|---|---|---|---|
| Light base | `--bg` | `#FFFFFF` | Page background | Base |
| Grey band | `--bg-2` | `#F5F5F7` | Alternating sections, tiles | Text on it passes |
| Text | `--text` | `#1D1D1F` | Headings and body | About 16:1 on white |
| Muted text | `--muted` | `#5B5B63` | Secondary text | Passes 4.5:1 on white and grey |
| Night | `--night` | `#0A0A0C` | Dark sections, footer | Light text on it passes |
| Night text | `--night-text` | `#F5F5F7` | Text on night | Passes |
| Brand orange | `--orange` | `#F15A24` | Wordmark, large display text, glows | Large text only |
| Button orange | `--orange-deep` | `#C7410B` | Buttons, small text on light | White text about 5:1 |
| Magenta | `--magenta` | `#C8197A` | Focus rings, accents | White text passes |
| Lime | `--lime` | `#8DC63F` | Indicators, "helper moved it" state | Decoration; not for small text on white |
| Amber | `--amber` | `#FBB03B` | "Stuck" state, text on night | Good on night |
| Brand gradient | `--brand` | lime → amber → orange → magenta | Display headings, rules, the mark | Display use only |

**Why:** the palette is the logo's own, so the site and the brand agree. Amber means "stuck" and lime means "moving", which makes the order states readable without words. Orange and magenta are kept for action and emphasis, so they do not compete.

**Dark and light rhythm:** white and grey for reading, night for drama (story, order line, closing band). This gives the reference's contrast between sections without its visual style.

**Accessibility rules:** never use colour alone to show state (always pair the amber or lime with a word like "Stuck" or "On track"); check every text pair at 4.5:1; keep the gradient to large text.

---

## 4. Typography

**Family:** Archivo Variable (already in the site, self-hosted). Use one family only, to keep the site fast.

| Level | Desktop size | Mobile size | Weight | Tracking | Line height | Use |
|---|---|---|---|---|---|---|
| Display (H1) | 124px max, `8.2vw` | 46px min | 600 | −0.055em | 0.98 | Hero only |
| H2 | 76px max, `5.6vw` | 38px min | 600 | −0.045em | 1.02 | Section titles |
| H3 | 26px, `2vw` | 21px | 600 | −0.02em | 1.18 | Tiles and cards |
| Lead | 26px | 19px | 400 | 0 | 1.4 | Intro paragraphs |
| Body | 17px | 16px | 400 | 0 | 1.55 | Reading text |
| Eyebrow | 14px | 14px | 600 | 0 | 1.2 | Labels above headings |
| Caption and source | 13–14px | 13px | 400 | 0 | 1.5 | Figure sources, notes |

**Readability rules:** body text is never below 16px on phones; line length stays under about 62 characters; headings use tight tracking only at display sizes; numbers use tabular figures so counters do not jitter.

**Scaling:** use `clamp()` for every heading so the type scales smoothly between phone and desktop without breakpoints jumping.

---

## 5. Graphic elements and storytelling

### 5.1 What to create (in order of priority)

1. **The product window (hero):** a live-looking Control Room built in HTML and CSS, so it stays sharp and loads fast. Replace the invented data with the real screen once there is an approved recording.
2. **The order line illustration:** eight desk icons, each with a state (stuck, helped, moving). Already built; keep it as the story's spine.
3. **The Cash X-ray chart:** bars against the company's own "good level" line. Built; labelled as illustrative.
4. **A product film (15–25 seconds):** shows an order moving through the desks and a helper chasing an approval. Muted, looping, with a labelled play and mute control, and a still image for reduced-motion users.
5. **Founder and office photographs:** approved photos only. No stock handshakes, robots, glowing brains or factory glamour shots (these are already ruled out in the brief).

### 5.2 Icons

- Use one line-icon set, 1.8px stroke, rounded caps, drawn on a 24px grid.
- One icon per tile, in the tile's accent colour, on a white chip with a soft shadow.
- Icons support the text; they never replace a label.

### 5.3 Storytelling sequence

The site tells one story, in this order: the orders are there → the dispatch moved → the inspection was late → your ERP recorded it → nobody chased it → now our helpers do. Each pinned section adds one beat, and each beat ends on a single number or action, so the visitor always knows what to do next.

### 5.4 Motion

- **Entrance:** elements rise 40–56px and sharpen from a light blur over about one second, staggered by 80ms.
- **Scroll:** the hero product flattens as the visitor scrolls; pinned sections move one line or one desk per beat.
- **Hover:** tiles lift 4px and show a soft light that follows the cursor.
- **Limits:** no motion longer than 1.5 seconds, nothing loops faster than one cycle per 3 seconds, and no motion starts without a scroll or a tap.

---

## 6. User journey

### 6.1 Three visitor types and their paths

| Visitor | Arrives from | Wants to know | Path |
|---|---|---|---|
| CFO or finance head | Email link, Google | "Is cash stuck, and can you show me from our numbers?" | Hero → story → Numbers → Cash X-ray → request form |
| Head of operations or IT | WhatsApp, a referral | "What does it touch, and is my data safe?" | Hero → order line → Safe by design → Security page → contact |
| Owner or managing director | Referral, LinkedIn | "Is this for a company like mine?" | Hero → self-check → How we start → 20-minute call |

### 6.2 Navigation

- **Header:** logo, four links, and one primary button ("Get your Cash X-ray"). On phones the links move into a full-screen menu, and the button sits at the top of it.
- **Sticky bottom bar:** WhatsApp and call always one tap away on phones, where most first visits will arrive.
- **Progress line:** a thin brand-gradient line under the header shows how far down the page the visitor is.
- **Footer:** every page links to the Cash X-ray, the contact page and the security page.

### 6.3 Interaction points

- The eight desks: tap or scroll to see where an order sticks and what the helper does.
- The self-check: tick statements; the verdict updates with a suggested next step.
- The calculator: sales and days stuck give a cash figure, with the arithmetic shown.
- The FAQ: one open at a time, with a plus that turns into a cross.
- The forms: inline error messages next to each field, and a clear confirmation.

### 6.4 Conversion path

Every page has one primary action (the Cash X-ray) and one secondary (a 20-minute call). The Cash X-ray asks for the minimum: company name, a contact, and whether the numbers are public. A person replies within one working day.

---

## 7. Performance

### 7.1 Budgets

| Measure | Target |
|---|---|
| Largest Contentful Paint, on a mid-range phone on a 4G network | under 2.5s |
| Interaction to Next Paint | under 200ms |
| Cumulative Layout Shift | under 0.05 |
| JavaScript on the homepage | under 60 KB compressed |
| Total page weight, homepage, first load | under 1 MB (product film loads only on play) |
| Lighthouse Performance, Accessibility, Best Practices, SEO | 95 or more; SEO 100 |

### 7.2 Recommendations

- **Static output:** the site is pre-built (Astro), so most pages need no server work.
- **Images:** AVIF or WebP with responsive sizes; explicit width and height on every image to prevent layout shift; lazy loading below the fold.
- **Video:** poster image first; load the film only on play; use MP4 (H.264) and WebM, short (15–25s), and muted; keep the file under 3 MB by compressing at a lower bitrate.
- **Fonts:** one self-hosted variable font, subset to Latin, with `font-display: swap`. Preload the one used in the hero.
- **Motion:** animate only `transform` and `opacity` (and `filter` on entrance only), so the browser composites it on the GPU. Pause marquees and pinned sections when they are off screen.
- **Scripts:** one small script; no animation library unless a measured need appears; defer everything that is not needed to show the first screen.
- **Caching:** long cache lifetimes for hashed assets; a short one for HTML.
- **Responsiveness:** test at 360px, 390px, 768px, 1024px and 1440px. Below 860px, the product window shows the order rows only, and the pinned sections become normal stacked sections when motion is off.

### 7.3 Testing

- Test on a mid-range Android phone over a throttled mobile connection, not only on the developer's laptop.
- Run Lighthouse on every template before launch, and again after each major change.
- Watch real-user metrics after launch, and fix the slowest template first.

---

## 8. Accessibility

### 8.1 Standard

WCAG 2.2 Level AA across the site.

### 8.2 Requirements

| Area | Requirement |
|---|---|
| Structure | One H1 per page; headings in order; landmarks for header, main, nav and footer |
| Skip link | "Skip to content" as the first focusable element (already in the site) |
| Keyboard | Every control reachable and usable by keyboard; visible focus ring (magenta, 3px); no keyboard traps |
| Colour contrast | 4.5:1 for body text, 3:1 for large text and icons; state never shown by colour alone |
| Text size | Users can zoom to 200% without losing content or function |
| Motion | `prefers-reduced-motion` turns off scroll effects, pinned sections, marquees and entrance motion; content stays fully visible |
| Pinned sections | Each has a visible way to move through its content without scrolling, such as the desk buttons; the story can be read as plain text |
| Video | Captions (burned in or a track), a labelled play and mute control, and no autoplay with sound |
| Images | Meaningful alt text; decorative images use empty alt text; the product window is marked `aria-hidden` because it repeats the text |
| Forms | A visible label for every field; errors described in text next to the field; required fields marked in text, not colour |
| Links | Descriptive text ("Get your Cash X-ray"), never "click here"; external links say so |
| Touch | Targets at least 44 × 44 px; enough space between them |
| Language | `lang="en-IN"` on the page; a plain-language target for body text |
| Screen readers | The marquee is hidden from assistive tech (it repeats text); the counters announce their final value |

### 8.3 Testing

- Automated checks in the build (for example axe) on every page.
- A keyboard-only walk-through of each page before launch.
- A screen reader pass (NVDA on Windows, VoiceOver on iPhone) on the homepage, the Cash X-ray and the contact form.
- A check at 200% zoom and with reduced motion turned on.

---

## 9. Decisions and open points

1. **Video:** do we have, or will we shoot, a 15–25 second product film? Without it, the product window stays the hero visual.
2. **Photographs:** founder and office photos for the About page. None are approved yet.
3. **Brand file:** exact hex values and brand fonts, to replace the sampled palette.
4. **Customer logos:** none may be shown until each customer approves.
5. **Accessibility sign-off:** who on the team owns the accessibility checks before launch.

## 10. Next steps

1. Approve the palette and type scale (sections 3 and 4).
2. Confirm the video and photo plan (section 5).
3. Build the reusable components listed in section 2.4, then the homepage against the budgets in section 7.
4. Run the accessibility and performance checks in sections 7.3 and 8.3 before any page goes live.
