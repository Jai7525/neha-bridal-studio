"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import { cn } from "cn";
import { galleryPlates, type EditorialImage } from "@/content/images";
import { siteConfig } from "@/content/site";

gsap.registerPlugin(Flip);

interface PlateSlotConfig {
  aspectClass: string;
  sizes: string;
  motionAttr: "gallery-col-a" | "gallery-col-b";
  layoutClass: string;
  desktopCaptionSide: "right" | "left";
}

const PLATE_SLOTS: PlateSlotConfig[] = [
  {
    // 01 · Eye Macro (3:2 landscape)
    aspectClass: "aspect-[3/2]",
    sizes: "(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 38vw",
    motionAttr: "gallery-col-a",
    layoutClass: "lg:col-start-1 lg:col-span-6 lg:mt-0",
    desktopCaptionSide: "right",
  },
  {
    // 02 · Nath & Lip (4:5 portrait)
    aspectClass: "aspect-[4/5]",
    sizes: "(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 32vw",
    motionAttr: "gallery-col-b",
    layoutClass: "lg:col-start-8 lg:col-span-5 lg:mt-16",
    desktopCaptionSide: "left",
  },
  {
    // 03 · Mehendi & Chooda (1:1 square, tucks cleanly on phone masonry)
    aspectClass: "aspect-square",
    sizes: "(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 32vw",
    motionAttr: "gallery-col-a",
    layoutClass: "max-md:-mt-10 md:mt-0 lg:col-start-2 lg:col-span-5 lg:mt-4",
    desktopCaptionSide: "right",
  },
  {
    // 04 · Atelier Kit (3:2 landscape)
    aspectClass: "aspect-[3/2]",
    sizes: "(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 36vw",
    motionAttr: "gallery-col-b",
    layoutClass: "max-md:mt-1 md:mt-0 lg:col-start-8 lg:col-span-5 lg:mt-24",
    desktopCaptionSide: "left",
  },
  {
    // 05 · Vanity Brush (4:5 portrait)
    aspectClass: "aspect-[4/5]",
    sizes: "(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 32vw",
    motionAttr: "gallery-col-a",
    layoutClass: "max-md:-mt-3 md:mt-0 lg:col-start-1 lg:col-span-5 lg:mt-2",
    desktopCaptionSide: "right",
  },
  {
    // 06 · Royal Lehenga Arch (2:3 vertical)
    aspectClass: "aspect-[2/3]",
    sizes: "(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 32vw",
    motionAttr: "gallery-col-b",
    layoutClass: "max-md:mt-2 md:mt-0 lg:col-start-7 lg:col-span-5 lg:mt-14",
    desktopCaptionSide: "left",
  },
];

function formatCounter(index: number, total: number): string {
  return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

export function GallerySection() {
  const plates: EditorialImage[] = galleryPlates;
  const total = plates.length;

  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const frameRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const triggerRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const modalRef = React.useRef<HTMLDivElement | null>(null);
  const modalStageRef = React.useRef<HTMLDivElement | null>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);

  const openerElRef = React.useRef<HTMLButtonElement | null>(null);
  const pendingOpenFlipRef = React.useRef<Flip.FlipState | null>(null);
  const pendingCloseFlipRef = React.useRef<{
    state: Flip.FlipState;
    index: number;
  } | null>(null);
  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null);

  const prefersReducedMotion = React.useCallback(() => {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const openViewer = React.useCallback(
    (index: number) => {
      openerElRef.current = triggerRefs.current[index];
      const thumbEl = frameRefs.current[index];
      if (thumbEl && !prefersReducedMotion()) {
        pendingOpenFlipRef.current = Flip.getState(thumbEl);
      } else {
        pendingOpenFlipRef.current = null;
      }
      setActiveIndex(index);
    },
    [prefersReducedMotion]
  );

  const closeViewer = React.useCallback(() => {
    if (activeIndex === null) return;
    const stageEl = modalStageRef.current;
    if (stageEl && !prefersReducedMotion()) {
      pendingCloseFlipRef.current = {
        state: Flip.getState(stageEl),
        index: activeIndex,
      };
    } else {
      pendingCloseFlipRef.current = null;
    }
    const returnEl =
      openerElRef.current ?? triggerRefs.current[activeIndex] ?? null;
    setActiveIndex(null);
    requestAnimationFrame(() => {
      returnEl?.focus({ preventScroll: true });
    });
  }, [activeIndex, prefersReducedMotion]);

  const showPrev = React.useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + total) % total
    );
  }, [total]);

  const showNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
  }, [total]);

  // Run Flip open transition + manage focus & body scroll lock
  React.useLayoutEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const pendingOpen = pendingOpenFlipRef.current;
    pendingOpenFlipRef.current = null;

    if (pendingOpen && modalStageRef.current && !prefersReducedMotion()) {
      Flip.from(pendingOpen, {
        targets: modalStageRef.current,
        duration: 0.45,
        ease: "power3.out",
        simple: true,
        clearProps: "transform",
      });
    }

    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, prefersReducedMotion]);

  // Run Flip close transition back into the thumbnail frame when unmounting the viewer
  React.useLayoutEffect(() => {
    if (activeIndex !== null || !pendingCloseFlipRef.current) return;
    const { state, index } = pendingCloseFlipRef.current;
    pendingCloseFlipRef.current = null;

    const targetThumb = frameRefs.current[index];
    if (targetThumb && !prefersReducedMotion()) {
      Flip.from(state, {
        targets: targetThumb,
        duration: 0.36,
        ease: "power2.inOut",
        simple: true,
        zIndex: 60,
        clearProps: "transform,zIndex",
      });
    }
  }, [activeIndex, prefersReducedMotion]);

  // Keyboard navigation + focus trap while Flip viewer is open
  React.useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeViewer();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
        return;
      }
      if (event.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closeViewer, showPrev, showNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) showNext();
      else showPrev();
    }
  };

  const activePlate = activeIndex !== null ? plates[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="neha-section hairline-b relative overflow-hidden bg-ivory text-charcoal"
    >
      <div className="neha-container relative z-10 space-y-12 sm:space-y-16">
        <div className="neha-grid items-end border-b border-champagne/60 pb-6">
          <div className="lg:col-span-7">
            <p className="type-detail mb-3 text-kumkum">
              {siteConfig.gallery.numeral} · {siteConfig.gallery.label}
            </p>
            <h2 id="gallery-heading" className="type-h2 text-aubergine">
              {siteConfig.gallery.headingLead}{" "}
              <em className="italic">{siteConfig.gallery.headingItalic}</em>
            </h2>
          </div>
          <div className="lg:col-start-9 lg:col-span-4 space-y-2">
            <p className="type-detail text-aubergine/75">
              {siteConfig.gallery.countLabel}
            </p>
            <p className="type-body text-muted-foreground">
              {siteConfig.gallery.note}
            </p>
          </div>
        </div>

        {/* Phone: 2-col masonry (3 rows) | Tablet: 3-col (2 rows) | Desktop: 3 staggered rows of 2 */}
        <div className="grid grid-cols-2 items-start gap-x-3.5 gap-y-6 md:grid-cols-3 md:gap-x-5 md:gap-y-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-20">
          {plates.map((plate, index) => {
            const slot = PLATE_SLOTS[index];
            const counter = formatCounter(index, total);

            return (
              <div
                key={plate.id}
                data-motion={slot.motionAttr}
                className={cn("min-w-0", slot.layoutClass)}
              >
                <div data-motion="gallery-reveal" className="min-w-0">
                  <figure
                    className={cn(
                      "group min-w-0 lg:flex lg:items-end lg:gap-4",
                      slot.desktopCaptionSide === "left"
                        ? "lg:flex-row-reverse"
                        : "lg:flex-row"
                    )}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={() => openViewer(index)}
                      aria-label={`Open ${counter}: ${plate.caption}`}
                      className="block w-full min-w-0 cursor-pointer text-left lg:flex-1"
                    >
                      <div
                        ref={(el) => {
                          frameRefs.current[index] = el;
                        }}
                        data-flip-id={`gallery-plate-${index}`}
                        className={cn(
                          "hairline-all relative w-full overflow-hidden bg-blush/35 transition-transform duration-500 ease-out group-hover:scale-[1.01]",
                          slot.aspectClass
                        )}
                      >
                        <Image
                          src={plate.src}
                          alt={plate.alt}
                          fill
                          sizes={slot.sizes}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          style={{ objectPosition: plate.focalPoint }}
                        />
                      </div>
                    </button>

                    <figcaption
                      className={cn(
                        "mt-2 min-w-0 lg:mt-0 lg:w-28 lg:shrink-0 lg:border-t lg:border-champagne/60 lg:pt-2.5 xl:w-32",
                        slot.desktopCaptionSide === "left"
                          ? "lg:text-right"
                          : "lg:text-left"
                      )}
                    >
                      <p className="type-detail text-kumkum">{counter}</p>
                      <p className="mt-1 text-xs leading-snug text-aubergine/85 sm:text-[13px]">
                        {plate.caption}
                      </p>
                      <p className="type-detail mt-1 hidden text-aubergine/55 lg:block">
                        {plate.credit}
                      </p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive GSAP Flip Plate Viewer */}
      {activeIndex !== null && activePlate && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-aubergine/96 px-4 py-4 text-ivory backdrop-blur-sm sm:px-8 sm:py-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
        >
          {/* Top bar with "01 / 06" counter + Close */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-b border-champagne/25 pb-3">
            <div className="flex min-w-0 items-baseline gap-4">
              <span
                data-testid="gallery-counter"
                aria-live="polite"
                className="type-detail shrink-0 text-champagne"
              >
                {formatCounter(activeIndex, total)}
              </span>
              <h3
                id="gallery-lightbox-title"
                className="truncate font-display text-lg text-ivory sm:text-2xl"
              >
                {activePlate.caption}
              </h3>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeViewer}
              aria-label="Close plate viewer"
              className="hairline-all inline-flex h-10 w-10 shrink-0 items-center justify-center border-champagne/35 text-ivory transition-colors hover:border-champagne hover:bg-ivory/10"
            >
              <XIcon className="size-4" />
            </button>
          </div>

          {/* Centered stage supporting touch swipe */}
          <div
            className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center gap-2 py-2 sm:gap-6 sm:py-4"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeViewer();
            }}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous plate"
              className="hairline-all hidden h-11 w-11 shrink-0 items-center justify-center border-champagne/35 text-ivory transition-colors hover:border-champagne hover:bg-ivory/10 sm:inline-flex"
            >
              <ChevronLeftIcon className="size-5" />
            </button>

            <div
              ref={modalStageRef}
              data-flip-id={`gallery-plate-${activeIndex}`}
              className="relative flex max-h-[calc(100dvh-10.5rem)] max-w-full items-center justify-center overflow-hidden border border-champagne/30 bg-charcoal/50"
            >
              <Image
                src={activePlate.src}
                alt={activePlate.alt}
                width={activePlate.width}
                height={activePlate.height}
                priority
                sizes="(max-width: 768px) 92vw, 75vw"
                className="max-h-[calc(100dvh-11rem)] w-auto max-w-[90vw] object-contain sm:max-w-[74vw]"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next plate"
              className="hairline-all hidden h-11 w-11 shrink-0 items-center justify-center border-champagne/35 text-ivory transition-colors hover:border-champagne hover:bg-ivory/10 sm:inline-flex"
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </div>

          {/* Bottom bar with credit & mobile prev/next */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-t border-champagne/25 pt-3">
            <p className="type-detail truncate text-blush/80">
              {activePlate.credit}
            </p>

            <div className="flex items-center gap-2 sm:hidden">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous plate"
                className="hairline-all inline-flex h-10 w-10 items-center justify-center border-champagne/35 text-ivory"
              >
                <ChevronLeftIcon className="size-4" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next plate"
                className="hairline-all inline-flex h-10 w-10 items-center justify-center border-champagne/35 text-ivory"
              >
                <ChevronRightIcon className="size-4" />
              </button>
            </div>

            <p className="type-detail hidden text-blush/65 sm:block">
              ← / → Navigate · Esc Close
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
