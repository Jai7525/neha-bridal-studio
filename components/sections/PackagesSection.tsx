"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "cn";
import { useBookingSelection } from "@/components/booking-selection-context";
import { siteConfig, type PackageItem } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

export function PackagesSection() {
  const packages = siteConfig.packages.items;
  const { selectSuite } = useBookingSelection();

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const gridRef = React.useRef<HTMLDivElement | null>(null);
  const priceRefs = React.useRef<Array<HTMLParagraphElement | null>>([]);
  const hasCountedRef = React.useRef(false);

  React.useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cols = grid.querySelectorAll<HTMLElement>(
        "[data-motion='package-col']"
      );

      gsap.from(cols, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 84%",
          once: true,
        },
      });

      ScrollTrigger.create({
        trigger: grid,
        start: "top 84%",
        once: true,
        onEnter: () => {
          if (hasCountedRef.current) return;
          hasCountedRef.current = true;

          packages.forEach((pkg, idx) => {
            const el = priceRefs.current[idx];
            if (!el) return;
            const counter = { val: 0 };
            gsap.to(counter, {
              val: pkg.priceAmount,
              duration: 0.9,
              delay: idx * 0.12,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `₹${Math.round(counter.val).toLocaleString("en-IN")}`;
              },
              onComplete: () => {
                el.textContent = pkg.samplePrice;
              },
            });
          });
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [packages]);

  const handleReserve = React.useCallback(
    (pkg: PackageItem) => {
      selectSuite({
        numeral: pkg.numeral,
        name: pkg.name,
        samplePrice: pkg.samplePrice,
        functionValue: pkg.functionValue,
      });

      const bookEl = document.getElementById("book");
      if (bookEl) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        bookEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        const nameInput = document.getElementById("book-name");
        nameInput?.focus({ preventScroll: true });
      }
    },
    [selectSuite]
  );

  return (
    <section
      ref={sectionRef}
      id="packages"
      aria-labelledby="packages-heading"
      className="neha-section hairline-b relative overflow-hidden bg-ivory !pb-12 text-charcoal sm:!pb-16 lg:!pb-20"
    >
      <div className="neha-container relative z-10 space-y-10">
        <div className="pb-2">
          <p className="type-detail mb-3 text-kumkum">
            {siteConfig.packages.numeral} · {siteConfig.packages.label}
          </p>
          <h2 id="packages-heading" className="type-h2 text-aubergine">
            {siteConfig.packages.headingLead}{" "}
            <em className="italic">{siteConfig.packages.headingItalic}</em>
          </h2>
        </div>

        {/* Sequential order 01 -> 02 -> 03 across phone, tablet, and desktop */}
        <div
          ref={gridRef}
          data-motion="packages-grid"
          className="grid grid-cols-1 divide-y divide-champagne/65 border-t border-b border-champagne/65 md:grid-cols-3 md:items-stretch md:divide-x md:divide-y-0"
        >
          {packages.map((pkg, index) => (
            <article
              key={pkg.numeral}
              data-motion="package-col"
              className={cn(
                "package-card flex h-full min-w-0 flex-col justify-between p-6 md:p-5 lg:p-9 xl:p-10",
                pkg.featured ? "bg-blush/25" : "bg-ivory"
              )}
            >
                <div className="flex flex-1 flex-col">
                  {/* Top numeral + optional badge */}
                  <div className="flex min-h-[1.75rem] items-baseline justify-between gap-2">
                    <span className="font-display text-2xl italic text-kumkum md:text-xl lg:text-3xl">
                      {pkg.numeral}
                    </span>
                    {pkg.featured && pkg.featuredLabel && (
                      <span className="type-detail whitespace-nowrap border border-kumkum px-2.5 py-0.5 text-[10px] text-kumkum lg:px-3 lg:py-1">
                        {pkg.featuredLabel}
                      </span>
                    )}
                  </div>

                  {/* Suite Name in Bodoni */}
                  <h3 className="font-bodoni mt-5 text-[1.75rem] leading-tight text-aubergine md:text-[1.45rem] lg:text-[2rem] xl:text-[2.15rem]">
                    <span className="package-title-underline inline pb-0.5">
                      {pkg.name}
                    </span>
                  </h3>

                  {/* One-line subtitle in small caps (no wrapping) */}
                  <p className="mt-1.5 whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.08em] text-kumkum lg:text-[11px] lg:tracking-[0.13em]">
                    {pkg.subtitle}
                  </p>

                  {/* Short description */}
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/85 md:min-h-[5.5rem] md:text-[13px] lg:min-h-[4.75rem] lg:text-sm">
                    {pkg.description}
                  </p>

                  {/* Hairline + Inclusions list with kumkum bullets */}
                  <ul className="mt-5 space-y-2.5 border-t border-champagne/60 pt-5 md:space-y-2 lg:space-y-2.5">
                    {pkg.inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-charcoal/85 md:text-[12.5px] lg:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-kumkum"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hairline + From Price + Reserve CTA anchored along the bottom */}
                <div className="mt-8 space-y-4 border-t border-champagne/60 pt-5">
                  <div>
                    <p className="type-detail text-muted-foreground">From</p>
                    <p
                      ref={(el) => {
                        priceRefs.current[index] = el;
                      }}
                      data-testid={`package-price-${pkg.numeral}`}
                      className="font-bodoni mt-1 text-3xl leading-none tabular-nums text-aubergine md:text-[1.65rem] lg:text-[2.35rem]"
                    >
                      {pkg.samplePrice}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleReserve(pkg)}
                    className={cn(
                      "type-detail inline-flex min-h-11 w-full items-center justify-center border px-4 py-3 transition-colors duration-200 md:px-3 md:text-[10px] lg:px-5 lg:text-[11px]",
                      pkg.featured
                        ? "border-kumkum bg-kumkum text-ivory hover:border-aubergine hover:bg-aubergine"
                        : "border-champagne/80 text-aubergine hover:border-kumkum hover:bg-kumkum hover:text-ivory"
                    )}
                  >
                    {siteConfig.packages.enquireLabel} →
                  </button>
                </div>
              </article>
          ))}
        </div>

        {/* Quiet destination-wedding link below the grid */}
        <div className="pt-1 text-center">
          <a
            href="#book"
            className="text-sm text-aubergine/80 transition-colors hover:text-kumkum"
          >
            {siteConfig.packages.customNoteLead}{" "}
            <span className="underline decoration-champagne/80 underline-offset-4">
              {siteConfig.packages.customNoteLink}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
