# NEHA Bridal Studio: Project Plan (build phase by phase in Antigravity)

> Read this file at the start of every session. Work on ONE phase at a time. Do not start the next phase until the current phase's "Done when" list is ticked and the owner says "approved".

## 00. Project mode: freelance portfolio showpiece (READ FIRST)

This is **not a client project**. It is a **concept demo** built by a freelance web developer/designer to show skill to future clients. NEHA Bridal Studio is a fictional studio, so:

- "Owner" in this file means **the developer (the person building it)**. There is no client to approve content.
- The goal is a site that could sit on Awwwards, Dribbble, CSSDA or a portfolio. It must look premium, feel original, and run fast.
- Label it honestly: footer line "Concept project by <your name>". Do not claim real clients, real reviews or real prices. Use clearly fictional sample data.
- It must also work as a case study: every phase leaves behind things you can show (screenshots, screen recordings, notes).

### How it will be judged (use this to prioritise)

Awwwards scores sites on **Design 40%, Usability 30%, Creativity 20%, Content 10%**. Articles about award winners add these points:

- One strong signature moment beats many competing effects. Ours is the opening scene.
- Judges test on mobile first. Mobile must be designed on purpose, with touch replacing hover.
- Performance is part of usability. Targets: LCP under 1.5s, CLS under 0.05, INP under 100ms, steady 60fps, page weight under about 3MB.
- Template or AI-builder looks, placeholder text and obvious stock photos get marked down. Everything must look custom.
- Fix bugs before submitting, and wait a few weeks after launch before submitting to Awwwards.

Awwwards and Dribbble could not be opened directly while writing this plan. When you start, spend 30 minutes browsing their Fashion, Beauty and "scroll" categories and save 5 reference screenshots to `/design-system/references/` with one line on what you like in each. Do not copy any layout. Take the idea, not the design.

---

## 0. What we are building

A 7-section, single-page luxury bridal makeup website for **NEHA Bridal Studio**. It should feel like a **bridal magazine issue**: big editorial type, asymmetric spreads, slow soft motion, and one unforgettable opening.

- **Brand feeling:** warm, luxurious, confident, Indian bridal. Calm, not loud.
- **Audience:** brides and their families, mostly on phones (assume 70%+ mobile).
- **Single job of the site:** get a bride to send a wedding-date enquiry on WhatsApp.
- **Sibling projects (must look nothing alike):** REDLINE (dark cinematic) and Rocket Car Wash (modern service). NEHA is light, editorial and serif-led. Do not reuse their layout, colours or motion.

### Sections (exactly 7, no extras, no extra pages)

| # | Section | Id |
|---|---|---|
| 01 | Hero (opening scene) | `#hero` |
| 02 | The Artist | `#artist` |
| 03 | Signature Services | `#services` |
| 04 | Bridal Gallery | `#gallery` |
| 05 | Bridal Packages | `#packages` |
| 06 | Client Love | `#love` |
| 07 | Book Your Date | `#book` |

Navigation is only a small wordmark, a "Menu" button and a "Book your date" link. No blog, no shop, no FAQ, no separate pages.

---

## 1. Tools and references (use them, don't just mention them)

| Tool | Purpose | Notes |
|---|---|---|
| **ui-ux-pro-max** ([repo](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)) | Design-system reasoning, palette and font checks, UX checklist | Install: `npm install -g ui-ux-pro-max-cli`, then `uipro init --ai antigravity` in the project root. Skills go to `.agents/skills/`. Needs Python 3. Ask the owner before installing anything. Generate the design system once in Phase 1 and save it to `design-system/neha/MASTER.md`. |
| **taste-skill** (`Leonxlnx/taste-skill`) | Taste and anti-generic guardrails for frontend work | Install: `npx skills add Leonxlnx/taste-skill`. Read its SKILL.md after install and follow it in every phase. If it conflicts with this file, this file wins. |
| **shadcn/ui** ([components](https://ui.shadcn.com/docs/components)) | Accessible building blocks, used only where behaviour matters | Install with the shadcn CLI after checking each component's docs page. Restyle every component to this design system. Never ship the default look. |
| **GSAP (all plugins)** | Opening scene, text, SVG, transitions, interaction | `npm i gsap`. GSAP and all its former paid plugins are now free. Register what you use: `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `MorphSVGPlugin`, `Flip`, `CustomEase`, `InertiaPlugin`. Check each plugin's docs page before use. |
| **Lenis** | Smooth scrolling, synced with ScrollTrigger | `npm i lenis`. Drive it from `gsap.ticker` so GSAP and Lenis share one frame loop. |
| **OGL or Three.js** (optional) | One WebGL moment: silk/fluid shader for the hero | Prefer OGL (small). Keep a CSS/canvas fallback. Load only on capable devices. |

### shadcn components allowed (and why)

Use only: `Button`, `Input`, `Textarea`, `Select`, `Field`/`Label`, `Calendar` + `Popover` (date picker), `Sheet` (mobile menu), `Separator`, `Sonner/Toast` (form feedback). Everything else (cards, lists, gallery, testimonials, packages) is custom-built. Do not use `Card`, `Accordion`, `Tabs` or `Carousel` for the main sections. They make the page look templated.

---

## 2. Stack and project rules

- **Framework:** Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Lenis. Deploy to Vercel (or any static host).
- **Folder layout:**
  ```
  /app            page.tsx (composes the 7 sections), layout.tsx, globals.css
  /components     sections/*, ui/* (shadcn), motion/*
  /content        site.ts (all copy, prices, phone), images.ts (image manifest)
  /design-system  neha/MASTER.md
  /public         images, fonts if self-hosted
  ```
- **All copy, prices and the WhatsApp number live in `/content/site.ts`.** No text hard-coded in components. The owner must be able to change it in one place.
- **Images go through `/content/images.ts`** (src, alt, width, height, focal point, caption). Swapping a placeholder for a real photo means editing one line.
- **Rules for every phase:** mobile first (design at 390px, then enlarge), no horizontal scroll, visible keyboard focus, `prefers-reduced-motion` respected, real content only (no lorem ipsum), semantic HTML (one `h1`).

---

## 3. Design system

### Colour tokens (CSS variables, light theme only)

| Token | Hex | Use |
|---|---|---|
| `--ivory` | `#F6F1EC` | Page background |
| `--blush` | `#EBD9D3` | Soft panels, image placeholders |
| `--aubergine` | `#24101A` | Text, dark sections (opening, booking) |
| `--kumkum` | `#A3243B` | Accent: numerals, links, key buttons |
| `--champagne` | `#C6A56A` | Hairlines and tiny details only. Never large fills |

Rhythm: dark (opening) → ivory (sections 02–06) → dark (booking). Check text contrast (WCAG AA) for kumkum on ivory and ivory on aubergine.

### Typography

| Role | Font | Use |
|---|---|---|
| Display | **Bodoni Moda** (regular + italic) | Headlines, pull-quotes, big numerals |
| Text and labels | **Hanken Grotesk** (or Jost) | Body, buttons, form |
| Details | Hanken Grotesk, uppercase, tracking 0.2em, 11–12px | Captions like "Plate 03 · Chennai · 2026" |

Type scale (fluid): hero `clamp(3.5rem, 12vw, 11rem)`, h2 `clamp(2.4rem, 6vw, 5rem)`, body 17–18px / 1.65, caption 12px. Use `text-wrap: balance` on headings. Mix upright and *italic* inside one headline for the magazine feel.

### Layout language (what makes it editorial)

- 12-column grid with deliberate asymmetry: images offset, text columns narrow (max 55ch).
- Big section numerals (`01`–`07`) in Bodoni, partly cropped by the viewport edge.
- Hairline rules (1px champagne) between spreads. No boxes, shadows or rounded cards.
- Generous whitespace. Let a single image or sentence own a whole screen.

### Motion language

- Slow and soft: 0.8–1.2s, easing `power3.out` / `expo.out`. No bounce, no spin.
- Three reveal types only: **line-mask text rise**, **image clip-path wipe**, **gentle parallax**.
- Lenis smooth scroll. Pinned scenes only in the hero and the gallery strip.
- Mobile: turn off heavy parallax and pinned effects if frame rate drops. Reduced-motion: no pin, no parallax, simple fades.

### Avoid (generic look)

No purple or blue gradients, no emoji icons, no centred-everything layout, no identical rounded cards, no stock "sparkle" effects, no default shadcn styling, no gold gradients.

---

## 3b. Responsive plan (every screen size)

Design is fluid, not three fixed layouts. Build mobile first, then widen. Test the whole matrix, not just three sizes.

### Test matrix (every phase is checked at all of these)

| Device class | Viewport (w × h) | Why it matters |
|---|---|---|
| Small phone | 360 × 740 | Smallest common Android. Text and buttons must not overflow |
| Phone | 390 × 844 | Main design size |
| Large phone | 430 × 932 | Check spacing does not feel stretched |
| Phone landscape | 844 × 390 | Very short screen. Pinned scenes break here |
| Tablet portrait | 768 × 1024 | Between phone and desktop layouts |
| Tablet landscape | 1024 × 768 | Often falls through the cracks |
| Small laptop | 1366 × 768 | Most common laptop. Screen is short, so the hero must still fit |
| Laptop / desktop | 1440 × 900 | Main desktop design size |
| Full HD | 1920 × 1080 | Content must not look lost |
| Ultrawide | 2560 × 1080 | Content stays centred, backgrounds extend |

### Breakpoints

| Name | Min width | Layout |
|---|---|---|
| base | 0 | One column, stacked, full-bleed images |
| `sm` | 640px | Larger type, two-column gallery |
| `md` | 768px | Artist and Booking go two-column, services list gets side images |
| `lg` | 1024px | Full asymmetric 12-column spreads, hover effects on |
| `xl` | 1280px | Wider gutters, larger numerals |
| `2xl` | 1536px | Max content width reached, extra space becomes margin |

### Rules

- **Fluid first:** use `clamp()` for type and spacing, so sizes scale smoothly between breakpoints instead of jumping.
- **Max content width:** 1440px, centred. On ultrawide, full-bleed images may extend, but text and grids stay inside the container.
- **Heights:** use `svh`/`dvh` (not `vh`) so mobile browser bars do not cut content. Never make any section's meaning depend on an exact screen height. Test short screens (1366×768 and phone landscape).
- **Hero on short screens:** the hero text must be fully visible at 1366×768 and at 844×390. If the height is under about 520px, reduce the letter size and the pinned scroll length, or skip the pin and show a static hero.
- **Touch vs mouse:** use `@media (hover:hover)` for hover effects (service image slide-in, gallery hover). On touch, use tap-to-expand. Touch targets are at least 44×44px.
- **Safe areas:** pad fixed elements (header, WhatsApp button) with `env(safe-area-inset-*)` for notched phones.
- **Images:** use `srcset`/`sizes` and `object-fit: cover` with a focal point per image, so crops stay sensible on every ratio. Never stretch an image. Reserve space with `aspect-ratio` to avoid layout jumps.
- **Text:** line length stays between 45 and 75 characters at all sizes. Headlines never break mid-word. Check long Tamil or English names in the testimonial and form.
- **Asymmetric layouts collapse in order:** on small screens, keep the same reading order as the desktop spread (image, then text). Overlaps and offsets shrink or become simple stacking, so nothing collides.
- **Motion by device:** pinned scenes, parallax and horizontal drift run on `lg` and up with a fine pointer. Phones and tablets get lighter versions. `prefers-reduced-motion` turns them off everywhere.

### Per-section behaviour

| Section | Phone (<768) | Tablet (768–1023) | Laptop/desktop (1024+) |
|---|---|---|---|
| 01 Hero | N·E·H·A on one line sized to width, shorter pin (~150vh), headline below | Same as phone with larger type | Full pin (~250vh), mask zoom, text bottom-left |
| 02 Artist | Portrait full width, story below, quote after | Two columns, portrait narrower | Offset portrait left, story right, large quote |
| 03 Services | Three big lines, tap to expand image | Same, image beside text | Hover slides image in beside the line |
| 04 Gallery | 2-column masonry, no overlaps, tap to enlarge | 3 columns, light overlaps | Full asymmetric collage, parallax |
| 05 Packages | Stacked rate cards, "Most booked" first | Stacked, wider | Three side-by-side columns with hairlines |
| 06 Client Love | One quote, swipe, large but not huge type | Larger quote | Oversized quote, side numerals |
| 07 Booking | Single-column form, full-width WhatsApp button | Two-column form | Form left, contact details right |
| Header | Wordmark + Menu sheet | Wordmark + Menu | Wordmark + inline links + Book link |

### Responsive checks (in every phase)

- [ ] No horizontal scroll at any size in the matrix (check `document.scrollWidth <= innerWidth`)
- [ ] Nothing cut off or overlapping at 360px or at 844×390 landscape
- [ ] Hero fully readable at 1366×768
- [ ] Ultrawide looks intentional, not empty
- [ ] Hover-only features have a touch equivalent
- [ ] Tested on at least one real phone, one tablet and one laptop

---

## 3c. Showpiece layer (what makes it award-level, not a template)

Rule: **each section has a different layout idea and a different interaction idea.** If two sections feel alike, redesign one. Put the boldness in the opening, and keep everything else quiet and precise.

### Signature interactions (build all, in this priority order)

| # | Feature | How (GSAP etc.) | Where |
|---|---|---|---|
| 1 | **Preloader + animated wordmark + opening mask zoom** | Timeline: counter 0→100, NEHA wordmark animation (section 5b: letters rise, bindi drops and ripples), handover to the image mask, then pinned ScrollTrigger zoom | Hero |
| 2 | **Line-by-line text reveals** | `SplitText` (lines, masked), staggered | All headlines |
| 3 | **Hand-drawn underlines and flourishes** | `DrawSVGPlugin` on links and key words; a small ornament that draws itself between sections | Links, headings |
| 4 | **Custom cursor** (fine pointers only) | Small dot + ring following the mouse with `quickTo`; grows and shows "View" over images, "Book" over CTAs | Desktop |
| 5 | **Magnetic buttons** | Buttons pull slightly toward the cursor, using `quickTo` or `InertiaPlugin` | Main CTAs |
| 6 | **Gallery to full-screen transition** | `Flip`: the clicked image smoothly expands into the viewer and back | Gallery |
| 7 | **Horizontal pinned strip** | One gallery row scrolls sideways while the page is pinned (desktop and tablet landscape only) | Gallery |
| 8 | **Image hover distortion** (optional) | Small WebGL ripple on hover, or a CSS clip/scale fallback | Services, gallery |
| 9 | **Section veil transitions** | Ivory/aubergine veil wipes between dark and light sections | Section edges |
| 10 | **Morphing icons** | `MorphSVG` for menu ↔ close, play ↔ pause (if used) | Header, testimonials |
| 11 | **Large moving type** | Slow marquee of "Bridal · Engagement · Reception" between sections, speed tied to scroll velocity | Between 03 and 04 |

### Layout idea per section (all different)

| Section | Layout idea | Interaction idea |
|---|---|---|
| 01 Hero | Animated NEHA wordmark that becomes a giant window onto the image, centred | Letter rise, bindi drop, then scroll-driven mask zoom |
| 02 The Artist | Offset portrait with overlapping caption and a drop-cap story | Text reveals, portrait parallax |
| 03 Services | Huge typographic list (no images until hover/tap) | Image follows the cursor, or expands on tap |
| 04 Gallery | Asymmetric collage plus a horizontal pinned strip | Flip to full screen |
| 05 Packages | Rate-card table with thin rules, numerals leading each row | Rows expand, price counts up |
| 06 Client Love | One huge quote, centred in whitespace | Quote lines swap with SplitText |
| 07 Book Your Date | Dark, split screen: big date display left, form right | Chosen date appears huge on the left as you pick it |

### Performance guardrails for the showpiece

- Animate only `transform` and `opacity`. Avoid animating layout properties or large blurs.
- Max 1 WebGL canvas. Pause it when it is off-screen. Disable it on low-power or reduced-motion.
- Hero image under 250KB (AVIF/WebP). Total page under about 3MB. Lazy-load below the fold.
- Check with Chrome Performance panel on a throttled mid-range phone profile, not only on your own laptop.
- Never hide content behind an animation that can fail. If JS or WebGL fails, the page must still read well.

### Usability guardrails

- Smooth scroll must never trap keyboard users, break anchor links, or fight the browser's find-in-page.
- A visible "Skip intro" is allowed after 1 second. Hero text must be reachable by screen readers.
- Custom cursor is decoration only. The native cursor returns on form fields and when the user prefers reduced motion.
- Booking must still be completable in under 30 seconds on a phone.

---

## 4. Image plan (no photos available, and this is a portfolio demo)

Award judges mark down placeholders and obvious stock, so use layers that look intentional:

1. **Generative and designed visuals (main approach).** Build the hero and section art in code: a WebGL silk/fabric shader in kumkum and aubergine, grain, soft glows, SVG ornaments (paisley and jaali line patterns, drawn with DrawSVG), and large type. These need no photos, look custom, and show your skill.
2. **Close-up stock photography, used sparingly.** Licensed images from Pexels or Unsplash, chosen for craft details (brushes, palettes, bangles, jewellery, silk, flowers, hands) and graded to the NEHA palette with a consistent duotone or warm tone so they look like one shoot. Prefer details over faces. Record the source and licence for each in `/content/credits.md`.
3. **Face photos:** if you use any, use licensed models only, and make sure the licence allows commercial/portfolio use. Do not present them as real clients.
4. **Optional upgrade:** do a small photoshoot with a friend or model and a local makeup artist. Real photography is the single biggest quality upgrade for the portfolio.

Rules:
- Every image goes through `/content/images.ts` with alt text, focal point and credit.
- Mark testimonials and prices as **sample/concept**. Use fictional names.
- Never present stock or AI-generated images as real client work.

---

## 5. The opening scene ("the cover")

**Goal: a visitor says "wow" in the first 5 seconds and wants to scroll.**

Sequence (hero is a pinned GSAP ScrollTrigger scene, about 250vh of scroll):

1. **Preloader (0–0.8s):** aubergine screen. A small counter 0→100 in Bodoni numerals while fonts and the hero image load, then it fades out. If everything is already cached, skip it.
2. **Wordmark animation (0.8–3.2s), the NEHA logo reveal:** the custom NEHA wordmark animates in on the aubergine screen, in ivory with champagne-gold details. See section 5b for the exact timeline.
3. **Handover to the image mask (3.2–4.0s):** the wordmark scales up to fill the viewport width. The solid ivory letter fill cross-fades into the image window (`background-clip: text` or SVG mask), so the bride/visual shows only through the letters. "Bridal Studio" and the hairlines fade out as this happens.
4. **Scroll cue:** a small "Scroll" label and a thin line that animates down.
4. **Scroll (pinned):** as the visitor scrolls, the mask scales up until the image fills the whole screen and the letters disappear. Background shifts from aubergine to the image.
5. **Hero text settles:** headline "Every bride, *her own light*", a sentence of intro, and "Book your date" link slide up. Then the pin releases into section 02.
6. **Transition to 02:** an ivory veil-like wipe rises over the image as the next section begins.

### 5b. Logo and wordmark animation spec

**Logo files** (already designed, put in `/public/brand/`): `neha-logo-primary.svg` (dark on ivory), `neha-logo-reversed.svg` (ivory + gold on aubergine), `neha-monogram.svg`, `neha-monogram-reversed.svg`. The letters N, E, H, A are custom vector shapes, not a font, so they look the same everywhere. Inline the reversed wordmark SVG in the hero component (not an `<img>`), so each letter can be animated and masked separately.

**SVG structure to keep** (give these ids/classes when inlining):
`.ltr` ×4 (letters N, E, H, A, each inside its own clip rectangle), `.bindi .dot` + `.bindi .ring` (the kumkum dot above the A), `.hl.l` and `.hl.r` (hairlines beside the tagline), `.tag` ("BRIDAL STUDIO", outlined path inside a clip).

**Timeline** (register it as one GSAP timeline, `defaults: { ease: "expo.out" }`, total ≈ 2.4s):

| Time | Element | Motion |
|---|---|---|
| 0.25s | `.ltr` N, E, H, A | Rise from behind their clip masks (`y` 110 → 0, `opacity` 0 → 1), 1.1s each, **stagger 0.13s** |
| 1.05s | `.bindi .dot` | Drops in from above (`y` -34 → 0, scale 0.2 → 1) with a small overshoot (`back.out(2)`), 0.7s |
| 1.5s | `.bindi .ring` | Single ripple: scale 1 → 5.5, opacity 0.9 → 0, 1.3s, `power1.out` |
| 1.5s | `.hl.l`, `.hl.r` | Grow outward from the tagline (`scaleX` 0 → 1, origin at the inner end), 0.9s |
| 1.45s | `.tag` | Rises into place (`y` 20 → 0, opacity 0 → 1), 0.9s |

**Starter code** (adapt to the component; uses free GSAP):

```js
const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
tl.from(".wm .ltr", { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.13 }, 0.25)
  .from(".wm .bindi .dot", { y: -34, scale: 0.2, opacity: 0, duration: 0.7, ease: "back.out(2)", transformOrigin: "50% 50%" }, 1.05)
  .fromTo(".wm .bindi .ring", { scale: 1, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 5.5, opacity: 0, duration: 1.3, ease: "power1.out" }, 1.5)
  .from(".wm .hl.l", { scaleX: 0, transformOrigin: "100% 50%", duration: 0.9 }, 1.5)
  .from(".wm .hl.r", { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9 }, 1.5)
  .from(".wm .tag", { y: 20, opacity: 0, duration: 0.9 }, 1.45);
// then the handover (section 5, step 3):
tl.to(".wm .tag, .wm .hl", { opacity: 0, duration: 0.5 }, 3.0)
  .to(".wm", { scale: 1.6, duration: 0.8, ease: "power3.inOut" }, 3.2)
  .to(".mask-image", { opacity: 1, duration: 0.8 }, 3.2);  // image window fades up inside the letters
```

Note: `yPercent` on an SVG element may need `transform-box: fill-box`. If it misbehaves, animate `y` in SVG units (about 110) like the reference below.

**Working reference:** `logo-animation.html` (published demo, same timing). Keep it in `/design-system/references/` and match its feel.

**Other uses of the logo motion**
- **Monogram loader:** the arch outlines draw themselves with `DrawSVGPlugin` (outer line first, inner line about 0.4s later), then the N rises and the bindi drops. Use it as the page transition or loading state.
- **Header:** after the opening scene, the static wordmark (or monogram on mobile) sits in the header. Fly it from the hero position to the header with `Flip`, the same handoff idea as a logo-to-header transition.
- **Favicon and social avatar:** the static monogram.
- **Reduced motion:** show the final logo state immediately with a short fade.

Fallbacks: on small or slow phones, shorten the pin (about 150vh) and skip the letter-by-letter rise. With reduced motion, show the final hero state with a simple fade. Preload the hero image and the display font so there is no flash.

Placeholder for the window image until real photos exist: a rich kumkum/rose silk-like gradient with grain, so the effect still looks beautiful.

---

## 6. Section specs

**01 Hero:** see section 5. Content: wordmark, "Bridal Studio", headline, one-line intro, "Book your date" link, scroll cue.

**02 The Artist:** tall portrait on the left (offset downward), story on the right with a large pull-quote in Bodoni italic, signed name, a few facts (years, brides, cities, styles). Text reveals line by line. Slight image parallax.

**03 Signature Services:** an editorial list, not cards. Three large lines: **Bridal**, **Engagement**, **Reception**, each with a short description and "from" note. On desktop, hovering a line slides a photo in beside it. On mobile, tapping a line expands its photo and text. Section numerals `i / ii / iii`.

**04 Bridal Gallery:** asymmetric collage (6–9 images of different sizes, some overlapping, captions like "Plate 04"). Gentle parallax at different speeds. Optional slow horizontal drift on desktop only. Tap to enlarge in a simple full-screen viewer (keyboard accessible, Esc to close).

**05 Bridal Packages:** three packages laid out like a magazine rate card: thin rules, big numerals, a short inclusion list, a "from ₹" price (sample until confirmed), and one marked **Most booked**. Each has an "Enquire" link that pre-fills the booking form.

**06 Client Love:** one oversized quote at a time in Bodoni italic, with the bride's name and wedding city. Auto-advances slowly, with prev/next buttons and swipe. Sample quotes marked as sample.

**07 Book Your Date:** aubergine background. Fields: name, phone, wedding date (shadcn Calendar in a Popover), city, function (Bridal / Engagement / Reception / Multiple), message (optional). Button **Send on WhatsApp** opens `wa.me` with a pre-filled message. Show a clear "your enquiry is sent only when you send the WhatsApp message" note. Also show phone, Instagram, studio location and hours.

Footer: wordmark, three links, copyright. Small and quiet.

---

## 7. Phases (do them in order; each ends with a review)

### Phase 1: Foundations and design system
- Create the Next.js + TypeScript + Tailwind project. Install shadcn, GSAP, Lenis.
- Install the skills (ui-ux-pro-max for Antigravity, taste-skill) after asking the owner.
- Generate the design system with ui-ux-pro-max for "luxury bridal makeup studio, editorial" and save to `design-system/neha/MASTER.md`. Adjust it to the tokens above.
- Set up fonts, colour tokens, type scale, spacing, grid utilities, grain texture.
- Create `/content/site.ts` and `/content/images.ts`.
- **Done when:** a style-guide page (temporary route) shows colours, type scale, buttons, inputs and placeholder plates, at 360px, 768px and 1440px, and the fluid `clamp()` type scale is verified between them.

### Phase 2: Page skeleton and static sections (no animation)
- Build all 7 sections statically with real copy and placeholder plates, mobile first.
- Add header (wordmark, Menu `Sheet`, Book link) and footer.
- **Done when:** the full page scrolls cleanly at every size in the test matrix (section 3b), no horizontal scroll, and each section looks like its spec. Owner reviews layout and copy.

### Phase 3: Opening scene
- Build the hero in this order: (1) preloader, (2) the wordmark animation from section 5b using the inlined logo SVG, (3) the handover from solid letters to the image mask, (4) the pinned scroll zoom, (5) text settle, (6) transition to section 02.
- Add the four logo files to `/public/brand/` and the header. Build the monogram loader with `DrawSVGPlugin`.
- Add Lenis and ScrollTrigger sync. Preload image and font.
- Mobile and reduced-motion fallbacks.
- Test the opening at every size in the matrix, especially 1366×768, phone landscape (844×390) and ultrawide.
- **Done when:** the opening runs at 60fps on a mid-range phone, has no layout jump, is fully readable on short screens, and the owner says it feels memorable.

### Phase 4: Reveals and section motion
- `SplitText` line-mask text rises, image clip-path wipes, parallax in Artist and Gallery.
- `DrawSVG` underlines and ornaments, section veil transitions, the scroll-velocity marquee.
- Services cursor-follow image (desktop) and tap-to-expand (touch). Packages row expand and price count-up.
- **Done when:** every reveal starts from a visible resting state (nothing stays hidden if JS fails), motion is consistent across sections, and reduced-motion works.

### Phase 5: Gallery, testimonials and interaction polish
- Asymmetric gallery collage, horizontal pinned strip (desktop/tablet landscape), `Flip` image-to-fullscreen viewer with keyboard support.
- Testimonial quote swapper with `SplitText`, buttons and swipe.
- Custom cursor and magnetic buttons (fine pointers only), `MorphSVG` menu icon.
- Optional: image hover distortion with a safe fallback.
- **Done when:** everything works with touch, keyboard and screen readers, and no interaction fights smooth scrolling.

### Phase 6: Booking experience
- Form with validation (name, phone, date, city, function), date picker, success and error states.
- Build the WhatsApp message from the form data. Packages' "Enquire" links prefill the function.
- **Done when:** a test enquiry opens WhatsApp with the correct, readable message on phone and desktop.

### Phase 7: Quality, speed and accessibility
- Lighthouse targets: Performance 85+ on mobile, Accessibility 95+, SEO 95+.
- Compress images (WebP/AVIF), lazy-load below the fold, limit font weights.
- Revisit `experimental.turbopackPluginRuntimeStrategy: "forceWorkerThreads"` in `next.config.ts` and test the production build on Vercel / Node 22.
- Check contrast, focus order, `alt` text, heading order, reduced-motion.
- Add page title, description, Open Graph image, favicon, `LocalBusiness` structured data.
- Test on a real iPhone and Android phone, plus Chrome, Safari and Firefox on desktop.
- **Done when:** the checklist in section 9 passes.

### Phase 8: Final content and launch
- Replace temporary visuals with the final generative art, graded stock close-ups, or your own photoshoot. Optional shot list if you do a shoot:
  1. Bridal portrait, soft window light (hero mask image)
  2. Eye close-up with makeup
  3. Lips and jewellery close-up
  4. Hands with mehendi/bangles
  5. Studio details: brushes, palettes, mirror
  6. Behind the scenes while applying makeup
  7. Three full-look bridal photos (different styles)
  8. Engagement look and reception look, one each
  9. Artist portrait (for The Artist)
- Keep prices and testimonials as clearly marked concept samples. Use your own WhatsApp number for the demo enquiry (or a test number), and the footer line "Concept project by <your name>".
- Connect a domain (or a clean Vercel URL), deploy, and run the Phase 7 checks again on the live site.
- **Done when:** the live site passes every check and you are proud to show it.

### Phase 9: Portfolio packaging (this is what gets you clients)
- **Screen recordings:** a 20–30 second desktop video (opening scene, scroll, gallery, booking) and a 15–20 second phone video. Export MP4 plus a GIF/short loop.
- **Dribbble shots:** 4–5 shots at 1600×1200 (hero, artist spread, services list, gallery collage, booking), plus one animated MP4 of the opening scene.
- **Case study page or post:** problem (a fictional studio needing a premium bridal brand), your process (the phases above), design decisions (colour, type, layout idea per section), technical notes (GSAP, Lenis, performance numbers), and a link to the live site and code.
- **Numbers to quote:** Lighthouse mobile scores, LCP, page weight, and the screen sizes tested.
- **Repository:** clean README with install steps, stack, and a short "what I built" list. Remove unused code.
- **Submission:** wait 2–4 weeks and fix any bugs, then submit to CSSDA first and Awwwards after. Post on Dribbble, Behance and LinkedIn with the case study link.
- **Done when:** the live site, recordings, shots, case study and repo are all ready to send to a prospect.

---

## 8. How to work in Antigravity (per phase)

At the start of each phase, give the agent this prompt:

```
Read PROJECT.md and design-system/neha/MASTER.md.
We are on Phase <N>. Do only that phase.
First write a short plan (files you will create or change) and wait for my OK.
Follow the taste-skill and ui-ux-pro-max guidance. Use only the allowed shadcn components.
When finished, run the app, check it at every size in the test matrix (PROJECT.md section 3b), and report what changed and anything you are unsure about.
Do not start the next phase.
```

Rules for the agent:
- Small commits per task, with clear messages. Commit after each approved phase and tag it (`phase-1`, `phase-2`, ...).
- Ask before installing global tools or adding dependencies not listed here.
- If something in this file is unclear or conflicts with a skill, ask instead of guessing.
- Screenshots at 360px, 390px, 768px, 1366×768 and 1920px go in the report for every visual change.

---

## 9. Final checklist

- [ ] Exactly 7 sections, no extra pages or sections
- [ ] Looks clearly different from REDLINE and Rocket Car Wash
- [ ] Opening scene works on phone, desktop and with reduced motion
- [ ] Every size in the section 3b test matrix passes (no horizontal scroll, nothing cut off)
- [ ] Hero readable on short screens (1366×768, phone landscape)
- [ ] Hover effects have a touch equivalent
- [ ] All copy, prices and phone numbers are in `/content/site.ts`
- [ ] Contrast AA, visible focus, keyboard-usable menu, gallery viewer and form
- [ ] WhatsApp enquiry tested on a real phone
- [ ] Images optimised, fonts limited, Lighthouse targets met
- [ ] Prices, names and testimonials clearly marked as concept samples; footer says "Concept project by <your name>"
- [ ] Image credits and licences recorded for every photo
- [ ] Each of the 7 sections has a different layout idea (section 3c table)
- [ ] One signature moment (the opening) and no competing effects
- [ ] Performance: LCP under 1.5s, CLS under 0.05, steady 60fps on a mid-range phone, page under ~3MB
- [ ] Works with keyboard, screen reader and reduced motion; smooth scroll never traps the user
- [ ] Portfolio package ready: recordings, Dribbble shots, case study, README
