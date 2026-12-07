# NEHA Bridal Studio — Design System (`MASTER.md`)

> Single source of truth governed by the **NEHA BRIDAL STUDIO — MASTER CREATIVE DESIGN PROMPT** ("THE ART OF BECOMING A BRIDE"). Synthesizes `ui-ux-pro-max` and `design-taste-frontend` guardrails with NEHA's custom 6-color editorial palette and two-font system (`Cormorant Garamond` + `Manrope`).

---

## 1. Core Creative Direction

- **Concept:** **THE ART OF BECOMING A BRIDE.** A portfolio concept for a luxury Indian bridal makeup studio — art-directed like an international fashion & bridal editorial, never a generic salon template.
- **Architectural Rule:** **Seven sections — seven distinct layouts, compositions, visual rhythms, and motion personalities.** Never repeat the same card layout across sections.
- **Authenticity Rule:** No invented studio addresses, phone numbers, artist qualifications, awards, prices, opening hours, or fake real-client testimonials. All business details live in `/content/site.ts` as clearly marked editable placeholders or illustrative samples.
- **Avoid:** Generic pink salon aesthetics, repeated 3-column card layouts, excessive rounded cards, unnecessary gradients, glassmorphism, repetitive fade-up animations, excessive gold borders.

---

## 2. Six-Color Brand Palette

| Token | Hex | Role & Restraint |
|---|---|---|
| `--ivory` | `#F6F1EC` | Main light editorial backgrounds and primary text on dark grounds |
| `--aubergine` | `#24101A` | Signature luxury dark backgrounds (Hero, Booking split) and deep editorial ink |
| `--charcoal` | `#211C1D` | Warm Charcoal — dark editorial accents, footer ground, high-contrast ink, selected dark surfaces (complements Aubergine without replacing it) |
| `--kumkum` | `#A3243B` | Kumkum Rose Red — selective bridal highlights, primary CTAs, active markers, focus ring |
| `--champagne` | `#C6A56A` | Champagne Gold — fine 1px hairlines, dividers, and small editorial details only |
| `--blush` | `#EBD9D3` | Soft Blush — restrained supporting panels and subtle image plate surfaces |

### WCAG 2.1 Contrast Verification (Body Text AA ≥ 4.5:1)

| Foreground | Background | Ratio | Body Text (AA) | Usage Guidance |
|---|---|---|---|---|
| Aubergine `#24101A` | Ivory `#F6F1EC` | **16.07:1** | **PASS (AAA)** | Primary editorial copy & display headings |
| Warm Charcoal `#211C1D` | Ivory `#F6F1EC` | **14.99:1** | **PASS (AAA)** | Editorial body text & dark structural contrast |
| Ivory `#F6F1EC` | Aubergine `#24101A` | **16.07:1** | **PASS (AAA)** | Hero & Booking headlines and body copy |
| Ivory `#F6F1EC` | Warm Charcoal `#211C1D` | **14.99:1** | **PASS (AAA)** | Footer & dark charcoal editorial copy |
| Champagne `#C6A56A` | Aubergine `#24101A` | **7.72:1** | **PASS (AAA)** | Small labels, eyebrows, and fine dividers on Aubergine |
| Champagne `#C6A56A` | Warm Charcoal `#211C1D` | **7.20:1** | **PASS (AAA)** | Fine labels and dividers on Warm Charcoal |
| Kumkum `#A3243B` | Ivory `#F6F1EC` | **6.51:1** | **PASS (AA)** | Selective highlights, numerals, links on Ivory |
| Ivory `#F6F1EC` | Kumkum `#A3243B` | **6.51:1** | **PASS (AA)** | Kumkum CTA button labels |
| Kumkum `#A3243B` | Blush `#EBD9D3` | **5.36:1** | **PASS (AA)** | Accent labels inside Blush surfaces |
| Champagne `#C6A56A` | Ivory `#F6F1EC` | **2.08:1** | **FAIL** | **1px hairlines & fine rules only — never text on Ivory** |

---

## 3. Typography (Two Font Families Only)

| Role | Font Family | Weights / Styles | CSS Variable | Rules |
|---|---|---|---|---|
| Headings & Quotes | **Cormorant Garamond** | 400, 500, 600 (normal + italic) | `--font-display` | Expressive editorial headings, pull-quotes, section numerals. Selective *italic* emphasis and generous `text-wrap: balance`. |
| Body, Nav, UI & Labels | **Manrope** | 400, 500, 600 | `--font-sans` | Readable prose (`16–17px` / `1.65`), navigation, buttons, form controls, uppercase editorial labels (`0.6875rem–0.75rem`, `tracking-[0.2em]`). |

### Fluid Type Scale (`clamp()`)

| Token | Clamp Expression | 360px | 768px | 1440px | Line Height |
|---|---|---|---|---|---|
| `--text-hero` | `clamp(3.1rem, 8.2vw, 7.25rem)` | ~49.6px | ~63.0px | 116px | `0.95` |
| `--text-h2` | `clamp(2.4rem, 5.6vw, 5.15rem)` | ~38.4px | ~43.0px | ~82.4px | `1.02` |
| `--text-h3` | `clamp(1.6rem, 2.5vw, 2.35rem)` | ~25.6px | 25.6px | ~36px | `1.14` |
| `--text-body` | `clamp(1rem, 0.98rem + 0.16vw, 1.0625rem)` | 16.6px | 17px | 17px | `1.65` |
| `--text-detail` | `clamp(0.6875rem, 0.67rem + 0.08vw, 0.75rem)` | 11px | ~11.3px | ~11.9px | `1.4` |

---

## 4. Layout, Spacing, & Seven Distinct Section Patterns

- **Container:** `max-width: 1440px`, centred, fluid inline gutter `clamp(1.25rem, 4vw, 4rem)`.
- **12-Column Editorial Grid:** `grid-template-columns: repeat(12, minmax(0, 1fr))` on `lg+` (`1024px+`), collapsing cleanly to considered mobile/tablet compositions.
- **Texture & Shape:** `0px` corner radius (`rounded-none`), `1px` Champagne hairlines used selectively, zero drop shadows, static noise tile (`/images/grain-tile.png`, `pointer-events: none`, no SVG filter).
- **Seven Distinct Sections:**
  1. `HeroSection` + `BridalFrameSequence`: Deep Aubergine cinematic cover, `"The Art of Becoming a Bride"`, 42-frame scroll-controlled WebP canvas sequence with progressive loading & poster fallback.
  2. `AboutSection`: Asymmetric luxury magazine spread — vertical portrait, crossing oversized `"Every Bride Has a Story."` typography, secondary detail crop, fine divider, zero invented credentials.
  3. `ServicesSection`: Full-width beauty campaign showcase — 1 large featured visual + 2 supporting blocks + compact horizontal/editorial list (`Bridal`, `Engagement`, `Reception`, `Party`, `Hair Styling`, `Saree Draping` marked sample/editable).
  4. `GallerySection` + `GalleryLightbox`: Immersive asymmetric collage mixing portrait and landscape ratios + accessible full-screen lightbox (`Esc`, arrows, touch).
  5. `PackagesSection`: Minimal editorial package selector (`Essential Bridal`, `Signature Bridal`, `Royal Bridal`) with `"Enquire for Pricing"`, thin dividers, active transition (mobile stacked/accordion).
  6. `TestimonialsSection`: Single oversized Cormorant Garamond quote + small supporting portrait + gentle crossfade, visibly marked illustrative placeholder.
  7. `BookingSection` + `Footer`: Deep Aubergine & Warm Charcoal split closing (`"Your Special Day Deserves Something Beautiful."`), validated WhatsApp form (`Full Name`, `Phone Number`, `Event Type`, `Event Date`, `Optional Message`), configurable phone placeholder.

---

## 5. `shadcn/ui` & Motion Rules

- **Allowed & Restyled Primitives (`components/ui/`):** `Button`, `Input`, `Textarea`, `Select`, `Label`, `Separator`, `Popover`, `Calendar`, `Sheet`, `Sonner` (`0px` radius, hairline borders, zero shadows, `≥44px` touch target, Kumkum focus ring).
- **Motion:** GSAP + ScrollTrigger with distinct per-section personality, `prefers-reduced-motion` support, GPU-composited `transform`/`opacity`, progressive WebP frame loading, zero scroll hijacking.
