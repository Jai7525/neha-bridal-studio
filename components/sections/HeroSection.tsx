import { BridalFrameSequence } from "@/components/motion/bridal-frame-sequence";
import { siteConfig } from "@/content/site";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="surface-aubergine relative min-h-[100svh] overflow-hidden"
    >
      {/* One-time crest flight, scroll bride sequence & scroll-driven words controller */}
      <BridalFrameSequence sectionId="hero" />

      {/* Stage 1 ambient scroll cue */}
      <div
        aria-hidden="true"
        data-hero-cue
        className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-3 text-center opacity-0 sm:bottom-12 motion-reduce:hidden"
      >
        <span className="type-detail text-champagne">
          {siteConfig.hero.scrollLabel}
        </span>
        <span className="block h-8 w-px bg-gradient-to-b from-champagne to-transparent" />
      </div>

      {/* Scroll-revealed Brand Content after bride settles (crest docked top-left, face completely clear on mobile) */}
      <div className="neha-container relative z-20 flex min-h-[100svh] flex-col justify-end pt-20 pb-5 sm:pt-24 sm:pb-14 lg:justify-center lg:pt-24 lg:pb-16 [@media(max-height:520px)]:justify-end [@media(max-height:520px)]:pt-20 [@media(max-height:520px)]:pb-5">
        <div className="neha-grid items-center">
          <div
            data-hero-content
            className="space-y-1.5 sm:space-y-4 lg:col-span-6 [@media(max-height:520px)]:space-y-2"
          >
            {/* 1. Gold eyebrow */}
            <div data-hero-step="1" className="flex items-center gap-4">
              <span className="type-detail text-[9.5px] tracking-[0.18em] text-champagne sm:text-xs sm:tracking-[0.2em]">
                {siteConfig.hero.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px w-10 bg-champagne/60 sm:inline-block"
              />
            </div>

            {/* 2. Main Editorial Headline */}
            <h1
              id="hero-heading"
              data-hero-step="2"
              className="type-hero text-[1.72rem] leading-[1.06] tracking-[-0.015em] text-ivory sm:text-[clamp(2.5rem,6.4vw,5.4rem)] sm:leading-[0.98] sm:tracking-[-0.02em] [@media(max-height:520px)]:text-[1.85rem]"
            >
              {siteConfig.hero.headlineLead}{" "}
              <em className="italic text-ivory">
                {siteConfig.hero.headlineItalic}
              </em>
            </h1>

            {/* 3. Description */}
            <p
              data-hero-step="3"
              className="type-body measure-editorial max-w-md text-[12.5px] leading-[1.42] text-ivory/85 sm:text-base sm:leading-relaxed [@media(max-height:520px)]:text-sm"
            >
              {siteConfig.hero.intro}
            </p>

            {/* 4. Compact CTA Buttons (side-by-side on mobile, inline wrap on tablet/desktop) */}
            <div
              data-hero-step="4"
              className="grid grid-cols-2 gap-2.5 pt-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4 sm:pt-2 [@media(max-height:520px)]:flex [@media(max-height:520px)]:pt-1"
            >
              <a
                href="#gallery"
                className="type-detail inline-flex min-h-11 items-center justify-center border border-kumkum bg-kumkum px-3 py-2 text-center text-[9.5px] tracking-[0.1em] text-ivory transition-colors duration-200 hover:border-champagne hover:bg-transparent hover:text-champagne sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.2em]"
              >
                {siteConfig.hero.secondaryCtaLabel}
              </a>

              <a
                href="#book"
                className="type-detail inline-flex min-h-11 items-center justify-center border border-champagne/75 px-3 py-2 text-center text-[9.5px] tracking-[0.1em] text-ivory transition-colors duration-200 hover:border-ivory hover:bg-ivory hover:text-aubergine sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.2em]"
              >
                {siteConfig.hero.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
