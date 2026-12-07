"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { editorialImages } from "@/content/images";
import { siteConfig } from "@/content/site";

gsap.registerPlugin(SplitText);

export function TestimonialsSection() {
  const quotes = siteConfig.testimonials.items;
  const [index, setIndex] = React.useState(0);
  const [renderedIndex, setRenderedIndex] = React.useState(0);

  const blockRef = React.useRef<HTMLQuoteElement | null>(null);
  const quoteTextRef = React.useRef<HTMLParagraphElement | null>(null);
  const footerRef = React.useRef<HTMLElement | null>(null);
  const hasMountedRef = React.useRef(false);
  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null);

  const targetIndexRef = React.useRef(0);
  const current = quotes[renderedIndex];
  const portrait = editorialImages[current.imageId];

  const transitionToIndex = React.useCallback(
    (nextIndex: number) => {
      if (nextIndex === targetIndexRef.current && nextIndex === renderedIndex) {
        return;
      }
      targetIndexRef.current = nextIndex;
      setIndex(nextIndex);

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced || !blockRef.current) {
        setRenderedIndex(nextIndex);
        return;
      }

      gsap.killTweensOf(blockRef.current);
      gsap.to(blockRef.current, {
        y: -16,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          setRenderedIndex(targetIndexRef.current);
        },
      });
    },
    [renderedIndex]
  );

  // Incoming quote animation: SplitText lines-mask rise (or simple cross-fade on reduced motion)
  React.useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const blockEl = blockRef.current;
    const textEl = quoteTextRef.current;
    const footerEl = footerRef.current;
    if (!blockEl || !textEl) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      const fadeTween = gsap.fromTo(
        blockEl,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.35,
          ease: "none",
          clearProps: "opacity",
        }
      );
      return () => {
        fadeTween.kill();
      };
    }

    gsap.set(blockEl, { y: 0, opacity: 1 });
    const split = SplitText.create(textEl, {
      type: "lines",
      mask: "lines",
    });

    const tl = gsap.timeline({
      onComplete: () => {
        if (split.isSplit) split.revert();
      },
    });

    tl.from(split.lines, {
      yPercent: 105,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform,opacity",
    });

    if (footerEl) {
      tl.fromTo(
        footerEl,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
        "-=0.32"
      );
    }

    return () => {
      tl.kill();
      if (split.isSplit) split.revert();
    };
  }, [renderedIndex]);

  const handlePrev = React.useCallback(() => {
    const next = (targetIndexRef.current - 1 + quotes.length) % quotes.length;
    transitionToIndex(next);
  }, [quotes.length, transitionToIndex]);

  const handleNext = React.useCallback(() => {
    const next = (targetIndexRef.current + 1) % quotes.length;
    transitionToIndex(next);
  }, [quotes.length, transitionToIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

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
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      id="love"
      aria-labelledby="testimonials-heading"
      className="neha-section hairline-b relative overflow-hidden bg-ivory !pt-12 text-charcoal sm:!pt-16 lg:!pt-20"
    >
      <span id="client-love" className="sr-only" aria-hidden="true" />

      <div className="neha-container relative z-10 space-y-8 sm:space-y-10">
        <div className="border-b border-champagne/60 pb-4">
          <p className="type-detail text-kumkum">
            {siteConfig.testimonials.numeral} · {siteConfig.testimonials.label}
          </p>
        </div>

        <h2 id="testimonials-heading" className="sr-only">
          {siteConfig.testimonials.headingLead}{" "}
          {siteConfig.testimonials.headingItalic}
        </h2>

        {/* Centered editorial quote showcase with keyboard arrow & autoplay-free touch swipe */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          data-motion="testimonial-quote"
          className="relative mx-auto max-w-4xl py-2 text-center outline-none focus-visible:outline-2 focus-visible:outline-kumkum sm:py-4"
        >
          {/* Decorative oversized Bodoni opening quotation mark behind the quote */}
          <span
            aria-hidden="true"
            className="font-bodoni pointer-events-none absolute -top-6 left-1/2 z-0 -translate-x-1/2 select-none text-[clamp(8rem,18vw,14.5rem)] leading-none text-kumkum/8"
          >
            &ldquo;
          </span>

          <div
            aria-live="polite"
            aria-atomic="true"
            className="relative z-10 min-h-[15rem] sm:min-h-[17rem]"
          >
            <blockquote
              key={current.id}
              ref={blockRef}
              className="space-y-8"
            >
              <p
                ref={quoteTextRef}
                className="font-bodoni mx-auto max-w-3xl text-[clamp(1.45rem,3.3vw,2.75rem)] leading-[1.24] italic text-aubergine [text-wrap:balance]"
              >
                &ldquo;{current.quote}&rdquo;
              </p>

              <footer
                ref={footerRef}
                className="flex items-center justify-center gap-5 pt-2"
              >
                {portrait && (
                  <div className="hairline-all hidden aspect-[3/4] w-[72px] shrink-0 overflow-hidden bg-blush/35 min-[400px]:block">
                    <div className="relative h-full w-full">
                      <Image
                        src={portrait.src}
                        alt={portrait.alt}
                        fill
                        sizes="72px"
                        className="object-cover"
                        style={{ objectPosition: portrait.focalPoint }}
                      />
                    </div>
                  </div>
                )}

                <div className="min-w-0 border-t border-champagne/75 pt-3 text-center min-[400px]:text-left">
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-aubergine">
                    {current.brideName}
                  </p>
                  <p className="type-detail mt-1.5 text-kumkum">
                    {current.city} · {current.ceremony}
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>

          <div className="relative z-10 mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client quote"
              className="inline-flex size-11 items-center justify-center border border-champagne/80 text-charcoal transition-colors hover:border-kumkum hover:text-kumkum"
            >
              <ChevronLeftIcon className="size-4" />
            </button>

            <span
              data-testid="testimonial-counter"
              className="type-detail min-w-12 text-center text-charcoal/80"
            >
              0{index + 1} / 0{quotes.length}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client quote"
              className="inline-flex size-11 items-center justify-center border border-champagne/80 text-charcoal transition-colors hover:border-kumkum hover:text-kumkum"
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
