/**
 * TEMPORARY ROUTE FOR PHASE 1 VERIFICATION ONLY.
 * Marked for deletion in Phase 7 before production launch.
 */
import Image from "next/image";
import Link from "next/link";
import {
  FluidTypeReadout,
  InteractivePrimitivesPreview,
} from "@/components/style-guide-preview";
import { brandAssets, editorialImages } from "@/content/images";
import { siteConfig } from "@/content/site";

interface ContrastPair {
  id: string;
  label: string;
  fgName: string;
  fgHex: string;
  bgName: string;
  bgHex: string;
  ratio: number;
  aaBodyPass: boolean;
  aaLargePass: boolean;
  rule: string;
}

const paletteTokens = [
  {
    token: "--ivory",
    name: "Soft Ivory",
    hex: "#F6F1EC",
    use: "Main light editorial backgrounds and light text on dark surfaces.",
    swatchClass: "bg-ivory text-charcoal border border-charcoal/20",
  },
  {
    token: "--aubergine",
    name: "Deep Aubergine",
    hex: "#24101A",
    use: "Signature luxury backgrounds (Hero, Booking) and deep display ink.",
    swatchClass: "bg-aubergine text-ivory",
  },
  {
    token: "--charcoal",
    name: "Warm Charcoal",
    hex: "#211C1D",
    use: "Dark editorial contrast, body ink on Ivory, and footer surfaces.",
    swatchClass: "bg-charcoal text-ivory",
  },
  {
    token: "--kumkum",
    name: "Kumkum Rose Red",
    hex: "#A3243B",
    use: "Selective bridal highlights, CTAs, numerals, and focus rings.",
    swatchClass: "bg-kumkum text-ivory",
  },
  {
    token: "--champagne",
    name: "Champagne Gold",
    hex: "#C6A56A",
    use: "Fine 1px dividers and small accents only. Never large fills.",
    swatchClass: "bg-champagne text-aubergine",
  },
  {
    token: "--blush",
    name: "Soft Blush",
    hex: "#EBD9D3",
    use: "Restrained supporting panels and image placeholder plates.",
    swatchClass: "bg-blush text-aubergine border border-aubergine/15",
  },
] as const;

const contrastChecks: ContrastPair[] = [
  {
    id: "charcoal-on-ivory",
    label: "Warm Charcoal on Ivory",
    fgName: "Warm Charcoal",
    fgHex: "#211C1D",
    bgName: "Soft Ivory",
    bgHex: "#F6F1EC",
    ratio: 14.99,
    aaBodyPass: true,
    aaLargePass: true,
    rule: "Passes WCAG AAA for primary Manrope editorial body text.",
  },
  {
    id: "ivory-on-charcoal",
    label: "Ivory on Warm Charcoal",
    fgName: "Soft Ivory",
    fgHex: "#F6F1EC",
    bgName: "Warm Charcoal",
    bgHex: "#211C1D",
    ratio: 14.99,
    aaBodyPass: true,
    aaLargePass: true,
    rule: "Passes WCAG AAA for footer & charcoal editorial sections.",
  },
  {
    id: "champagne-on-charcoal",
    label: "Champagne on Charcoal",
    fgName: "Champagne Gold",
    fgHex: "#C6A56A",
    bgName: "Warm Charcoal",
    bgHex: "#211C1D",
    ratio: 7.2,
    aaBodyPass: true,
    aaLargePass: true,
    rule: "Passes WCAG AAA for fine labels and accents on Warm Charcoal.",
  },
  {
    id: "kumkum-on-ivory",
    label: "Kumkum on Ivory",
    fgName: "Kumkum Rose Red",
    fgHex: "#A3243B",
    bgName: "Soft Ivory",
    bgHex: "#F6F1EC",
    ratio: 6.51,
    aaBodyPass: true,
    aaLargePass: true,
    rule: "Passes WCAG AA (≥ 4.5:1) for numerals, links, and selective accents.",
  },
  {
    id: "ivory-on-aubergine",
    label: "Ivory on Aubergine",
    fgName: "Soft Ivory",
    fgHex: "#F6F1EC",
    bgName: "Deep Aubergine",
    bgHex: "#24101A",
    ratio: 16.07,
    aaBodyPass: true,
    aaLargePass: true,
    rule: "Passes WCAG AAA for Hero & Booking copy and headlines.",
  },
  {
    id: "champagne-on-aubergine",
    label: "Champagne on Aubergine",
    fgName: "Champagne Gold",
    fgHex: "#C6A56A",
    bgName: "Deep Aubergine",
    bgHex: "#24101A",
    ratio: 7.72,
    aaBodyPass: true,
    aaLargePass: true,
    rule: "Passes WCAG AAA for small editorial details on Deep Aubergine.",
  },
  {
    id: "champagne-on-ivory",
    label: "Champagne on Ivory",
    fgName: "Champagne Gold",
    fgHex: "#C6A56A",
    bgName: "Soft Ivory",
    bgHex: "#F6F1EC",
    ratio: 2.08,
    aaBodyPass: false,
    aaLargePass: false,
    rule: "FAILS WCAG AA for body and large text. Restrict strictly to 1px dividers.",
  },
];

const samplePlates = [
  editorialImages["plate-01"],
  editorialImages["plate-02"],
  editorialImages["plate-03"],
  editorialImages["plate-04"],
];

export default function StyleGuidePage() {
  return (
    <div className="min-h-dvh bg-ivory text-aubergine">
      {/* Temporary Route Notice */}
      <div className="surface-aubergine hairline-b border-champagne/40 py-3">
        <div className="neha-container flex flex-wrap items-center justify-between gap-3">
          <p className="type-detail text-champagne">
            Temporary Phase 1 Style Guide · Remove route in Phase 7
          </p>
          <Link
            href="/"
            className="type-detail text-ivory underline underline-offset-4 hover:text-champagne"
          >
            Back to Home
          </Link>
        </div>
      </div>

      <header className="neha-container hairline-b py-12 sm:py-16">
        <div className="neha-grid items-end">
          <div className="lg:col-span-8">
            <p className="type-detail mb-3 text-kumkum">
              {siteConfig.brand.name} {siteConfig.brand.tagline} · Design System
              Audit
            </p>
            <h1 className="type-h2 text-aubergine">
              Foundations, <em className="italic">tokens</em> &amp; editorial
              plates
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="type-body text-muted-foreground">
              Verifies colour tokens, WCAG AA body-text contrast, fluid{" "}
              <code className="text-sm text-aubergine">clamp()</code> scaling,
              grid hairlines, restyled shadcn/ui primitives, and the four vector
              brand marks.
            </p>
          </div>
        </div>
      </header>

      <main className="neha-container divide-y divide-champagne/70">
        {/* 01 Colour Tokens & Contrast */}
        <section className="neha-section space-y-12" aria-labelledby="sg-colors">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="type-detail text-kumkum">01 · Palette &amp; Contrast</p>
              <h2 id="sg-colors" className="type-h3 mt-2 text-aubergine">
                Colour tokens &amp; WCAG AA verification
              </h2>
            </div>
            <span className="type-detail text-muted-foreground">
              Light ground + Aubergine bookends
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {paletteTokens.map((item) => (
              <div key={item.token} className="hairline-all flex flex-col">
                <div className={`flex h-28 items-end p-4 ${item.swatchClass}`}>
                  <span className="type-detail">{item.hex}</span>
                </div>
                <div className="flex flex-1 flex-col gap-1.5 bg-ivory p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-medium">
                      {item.name}
                    </span>
                    <code className="text-xs text-kumkum">{item.token}</code>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.use}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <p className="type-detail text-kumkum">
              Contrast Pairs · WCAG 2.1 Body Text Threshold (≥ 4.5:1)
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {contrastChecks.map((pair) => (
                <div
                  key={pair.id}
                  style={{
                    backgroundColor: pair.bgHex,
                    color: pair.fgHex,
                  }}
                  className="hairline-all flex flex-col justify-between gap-4 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-xl">{pair.label}</p>
                      <p className="mt-1 text-xs opacity-85">
                        {pair.fgHex} on {pair.bgHex}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        pair.aaBodyPass
                          ? "bg-ivory text-aubergine"
                          : "bg-kumkum text-ivory"
                      }`}
                    >
                      {pair.aaBodyPass ? "AA Pass" : "AA Fail"} · {pair.ratio}:1
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    Sample body text at 16px — {pair.rule}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 Fluid Type Scale */}
        <section className="neha-section space-y-8" aria-labelledby="sg-type">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="type-detail text-kumkum">02 · Typography</p>
              <h2 id="sg-type" className="type-h3 mt-2 text-aubergine">
                Cormorant Garamond &amp; Manrope fluid scale
              </h2>
            </div>
            <span className="type-detail text-muted-foreground">
              Verify at 360px · 768px · 1440px
            </span>
          </div>

          <FluidTypeReadout />
        </section>

        {/* 03 Brand Logos */}
        <section className="neha-section space-y-8" aria-labelledby="sg-logos">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="type-detail text-kumkum">03 · Brand Vector Marks</p>
              <h2 id="sg-logos" className="type-h3 mt-2 text-aubergine">
                Four SVG marks from <code className="text-base">/public/brand/</code>
              </h2>
            </div>
            <span className="type-detail text-muted-foreground">
              Read-only vector assets
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {brandAssets.map((asset) => {
              const isDark = asset.surface === "aubergine";
              return (
                <figure
                  key={asset.id}
                  className={`hairline-all flex flex-col justify-between p-6 sm:p-8 ${
                    isDark
                      ? "bg-aubergine text-ivory"
                      : "bg-ivory text-aubergine"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-6">
                    <span
                      className={`type-detail ${
                        isDark ? "text-champagne" : "text-kumkum"
                      }`}
                    >
                      {asset.label}
                    </span>
                    <code className="text-xs opacity-75">
                      {asset.svgSrc.replace("/brand/", "")}
                    </code>
                  </div>

                  <div className="flex min-h-44 items-center justify-center py-4">
                    <Image
                      src={asset.svgSrc}
                      alt={asset.label}
                      width={asset.width}
                      height={asset.height}
                      className={
                        asset.id.includes("monogram")
                          ? "h-36 w-auto"
                          : "h-auto w-full max-w-sm"
                      }
                    />
                  </div>

                  <figcaption className="mt-6 border-t border-champagne/40 pt-4 text-sm opacity-85">
                    {asset.notes}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* 04 Grid & Spacing */}
        <section className="neha-section space-y-8" aria-labelledby="sg-grid">
          <div>
            <p className="type-detail text-kumkum">04 · Grid &amp; Asymmetry</p>
            <h2 id="sg-grid" className="type-h3 mt-2 text-aubergine">
              12-column editorial grid with single-column mobile collapse
            </h2>
          </div>

          <div className="neha-grid">
            <div className="hairline-all bg-blush/50 p-5 lg:col-span-5">
              <p className="type-detail text-kumkum">Cols 1–5 · Portrait Lead</p>
              <p className="mt-2 text-sm text-aubergine">
                Offset image frame or oversized numeral column on desktop; stacks
                first on mobile.
              </p>
            </div>
            <div className="hairline-all bg-ivory p-5 lg:col-start-7 lg:col-span-6">
              <p className="type-detail text-kumkum">
                Cols 7–12 · Editorial Story (1-col gutter)
              </p>
              <p className="mt-2 measure-editorial text-sm text-aubergine">
                Deliberate asymmetric column gap separates photography from
                55ch editorial prose without boxes or card shadows.
              </p>
            </div>
          </div>
        </section>

        {/* 05 Restyled shadcn/ui Components */}
        <section
          className="neha-section space-y-8"
          aria-labelledby="sg-components"
        >
          <div>
            <p className="type-detail text-kumkum">05 · Allowed shadcn/ui Primitives</p>
            <h2 id="sg-components" className="type-h3 mt-2 text-aubergine">
              Buttons, inputs, select, calendar popover &amp; mobile sheet
            </h2>
          </div>

          <InteractivePrimitivesPreview />
        </section>

        {/* 06 Placeholder Plates */}
        <section className="neha-section space-y-8" aria-labelledby="sg-plates">
          <div>
            <p className="type-detail text-kumkum">
              06 · Placeholder Plates (/content/images.ts)
            </p>
            <h2 id="sg-plates" className="type-h3 mt-2 text-aubergine">
              Editorial plate placeholders pending final photography
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {samplePlates.map((plate, index) => {
              const toneClass =
                plate.placeholderTone === "aubergine"
                  ? "bg-aubergine text-ivory"
                  : plate.placeholderTone === "kumkum"
                    ? "bg-gradient-to-br from-aubergine via-kumkum to-aubergine text-ivory"
                    : "bg-blush text-aubergine";

              return (
                <figure key={plate.id} className="space-y-3">
                  <div
                    className={`hairline-all relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-5 ${toneClass}`}
                  >
                    <span className="type-detail opacity-75">
                      {plate.plateNumber}
                    </span>
                    <div className="my-auto flex items-center justify-center opacity-35">
                      <span className="font-display text-6xl italic">
                        0{index + 2}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed opacity-85">
                      {plate.alt}
                    </p>
                  </div>
                  <figcaption className="type-detail text-aubergine/80">
                    {plate.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="neha-container hairline-t py-8">
        <p className="type-detail text-muted-foreground">
          {siteConfig.brand.conceptFooterLine}
        </p>
      </footer>
    </div>
  );
}
