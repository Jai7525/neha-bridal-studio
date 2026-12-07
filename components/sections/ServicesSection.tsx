"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "cn";
import { useBookingSelection } from "@/components/booking-selection-context";
import { editorialImages } from "@/content/images";
import { siteConfig, type ServiceItem } from "@/content/site";

export function ServicesSection() {
  // Featured 3 signature chapters: i. Bridal, ii. Engagement, iii. Reception
  const chapters = siteConfig.services.items.slice(0, 3);
  const [activeSlug, setActiveSlug] = React.useState<string>(chapters[0].slug);
  const { selectService } = useBookingSelection();

  const handleFinePointerHover = React.useCallback((slug: string) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setActiveSlug(slug);
    }
  }, []);

  const handleReserveService = React.useCallback(
    (service: ServiceItem) => {
      selectService({
        numeral: service.numeral,
        title: service.title,
        duration: service.duration,
        functionValue: service.bookingEventType,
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
    [selectService]
  );

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="neha-section hairline-b relative overflow-x-clip bg-ivory text-charcoal"
    >
      <div className="neha-container relative z-10 space-y-12">
        {/* Top bar */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-champagne/60 pb-5">
          <p className="type-detail text-kumkum">
            {siteConfig.services.numeral} · {siteConfig.services.label}
          </p>
          <h2
            id="services-heading"
            className="type-h2 text-aubergine lg:text-right"
          >
            {siteConfig.services.headingLead}{" "}
            <em className="italic">{siteConfig.services.headingItalic}</em>
          </h2>
        </div>

        {/* Left list (cols 1-7) + closer sticky photo right (cols 8-12) */}
        <div className="grid grid-cols-1 items-start gap-y-10 md:grid-cols-12 md:gap-x-6 lg:gap-x-8">
          <div className="min-w-0 md:col-span-7">
            <div
              data-motion="service-list"
              className="divide-y divide-champagne/65 border-b border-champagne/65"
            >
              {chapters.map((service) => {
                const isSelected = activeSlug === service.slug;
                const plate = editorialImages[service.imageId];

                return (
                  <div
                    key={service.slug}
                    data-motion="service-row"
                    className="py-7 sm:py-9"
                    onMouseEnter={() => handleFinePointerHover(service.slug)}
                    onClick={(event) => {
                      if (
                        !(event.target as HTMLElement).closest(
                          "[data-reserve-btn]"
                        )
                      ) {
                        setActiveSlug(service.slug);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      {/* Fixed numeral column + semantic heading trigger aligned to exact title X */}
                      <div className="grid min-w-0 flex-1 grid-cols-[28px_minmax(0,1fr)] items-baseline gap-x-2 md:grid-cols-[44px_minmax(0,1fr)] md:gap-x-3">
                        <span className="font-display text-xl leading-none italic text-kumkum [font-variant-numeric:lining-nums_tabular-nums] md:text-2xl">
                          {service.numeral}.
                        </span>

                        <div className="min-w-0">
                          <h3 className="m-0">
                            <button
                              type="button"
                              onClick={() => setActiveSlug(service.slug)}
                              onFocus={() => setActiveSlug(service.slug)}
                              aria-pressed={isSelected}
                              className={cn(
                                "block w-full cursor-pointer text-left font-display text-[1.45rem] leading-[1.04] transition-colors duration-200 sm:text-[1.75rem] md:text-[clamp(1.65rem,3vw,3rem)]",
                                isSelected
                                  ? "italic text-kumkum"
                                  : "text-aubergine hover:text-kumkum"
                              )}
                            >
                              {service.title}
                            </button>
                          </h3>

                          <p className="type-detail mt-2.5 text-muted-foreground">
                            {service.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Right meta: duration in small caps + Reserve link */}
                      <div className="flex shrink-0 flex-col items-end gap-1 pt-0.5 text-right">
                        <span className="whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-[11px]">
                          {service.duration}
                        </span>
                        <button
                          type="button"
                          data-reserve-btn
                          onClick={() => handleReserveService(service)}
                          className="service-reserve-link type-detail cursor-pointer text-aubergine transition-colors hover:text-kumkum"
                        >
                          {service.startingNote} →
                        </button>
                      </div>
                    </div>

                    {/* Mobile (< 768px): full-width 4:5 photo inline directly under title/subtitle */}
                    {plate && (
                      <div className="mt-4 w-full md:hidden">
                        <div className="hairline-all relative aspect-[4/5] w-full overflow-hidden bg-blush/30">
                          <Image
                            src={plate.src}
                            alt={plate.alt}
                            fill
                            sizes="100vw"
                            className="object-cover"
                            style={{ objectPosition: plate.focalPoint }}
                          />
                        </div>
                        <p className="type-detail mt-2.5 text-kumkum">
                          {plate.caption}
                        </p>
                      </div>
                    )}

                    {/* Description aligned to the exact title X position */}
                    <p className="type-body measure-editorial mt-4 pl-[36px] text-charcoal/90 md:pl-[56px]">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="type-detail mt-6 text-muted-foreground">
              {siteConfig.services.additionalNote}
            </p>
          </div>

          {/* Sticky cross-fading preview plate on tablet & desktop (md+), moved 1 col closer */}
          <div className="hidden md:sticky md:top-24 md:col-start-8 md:col-span-5 md:block lg:top-28">
            <div data-motion="service-preview" className="relative">
              {chapters.map((chapter) => {
                const plate = editorialImages[chapter.imageId];
                const isCurrent = chapter.slug === activeSlug;

                if (!plate) return null;

                return (
                  <figure
                    key={chapter.slug}
                    aria-hidden={!isCurrent}
                    className={cn(
                      "w-full",
                      isCurrent
                        ? "relative z-10"
                        : "pointer-events-none absolute inset-0 z-0"
                    )}
                  >
                    <div
                      className={cn(
                        "hairline-all relative aspect-[4/5] w-full overflow-hidden bg-blush/30 transition-opacity duration-500 ease-out motion-reduce:duration-200",
                        isCurrent ? "opacity-100" : "opacity-0"
                      )}
                    >
                      <Image
                        src={plate.src}
                        alt={plate.alt}
                        fill
                        priority={chapter.slug === chapters[0].slug}
                        sizes="(max-width: 1024px) 40vw, 38vw"
                        className="object-cover"
                        style={{ objectPosition: plate.focalPoint }}
                      />
                    </div>

                    <figcaption
                      className={cn(
                        "type-detail mt-3 truncate text-kumkum transition-opacity duration-500 ease-out motion-reduce:duration-200",
                        isCurrent ? "opacity-100" : "opacity-0"
                      )}
                    >
                      {plate.caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
