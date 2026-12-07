"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EditorialPlate } from "@/components/editorial-plate";
import { editorialImages } from "@/content/images";
import { siteConfig } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const portraitParallaxRef = React.useRef<HTMLDivElement | null>(null);
  const portraitRevealRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Standard motion: heading mask rise, portrait clip-path + scale reveal, staggered details
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headingLines = section.querySelectorAll<HTMLElement>(
          "[data-artist-heading-line]"
        );
        const detailItems = section.querySelectorAll<HTMLElement>(
          "[data-artist-stagger]"
        );

        gsap.from(headingLines, {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });

        if (portraitRevealRef.current) {
          gsap.fromTo(
            portraitRevealRef.current,
            {
              clipPath: "inset(12% 0% 0% 0%)",
              scale: 1.06,
              opacity: 0.75,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath,transform,opacity",
              scrollTrigger: {
                trigger: portraitRevealRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        gsap.from(detailItems, {
          y: 14,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });
      });

      // Portrait parallax only on lg+ with fine pointer
      mm.add(
        "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          if (!portraitParallaxRef.current) return;
          gsap.fromTo(
            portraitParallaxRef.current,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      );

      // Reduced motion: simple fade only
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.from(section.querySelectorAll("[data-artist-fade]"), {
          opacity: 0.35,
          duration: 0.45,
          ease: "none",
          clearProps: "opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="artist"
      aria-labelledby="about-heading"
      className="neha-section hairline-b relative overflow-hidden bg-ivory text-charcoal"
    >
      {/* Subtle Deep Aubergine -> Blush -> Soft Ivory editorial transition seam from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(36,16,26,0.16)_0%,rgba(235,217,211,0.32)_45%,transparent_100%)]"
      />

      <div className="neha-container relative z-10 space-y-10 sm:space-y-14">
        {/* Top magazine label bar */}
        <div
          data-artist-stagger
          data-artist-fade
          className="flex flex-wrap items-baseline justify-between gap-4 border-b border-champagne/60 pb-4"
        >
          <p className="type-detail text-kumkum">
            {siteConfig.artist.numeral} · {siteConfig.artist.label}
          </p>
          <span className="type-detail text-muted-foreground">
            {siteConfig.artist.studioTag}
          </span>
        </div>

        {/* Mobile: portrait first full width (4:5), then heading, quote, text, single-col details */}
        {/* Desktop: offset portrait left (cols 1-5) + drop-cap story & pull quote right (cols 7-12) */}
        <div className="neha-grid items-start gap-y-12">
          {/* Portrait */}
          <div ref={portraitParallaxRef} className="w-full lg:col-span-5">
            <div
              ref={portraitRevealRef}
              data-artist-fade
              className="overflow-hidden"
            >
              <EditorialPlate
                image={editorialImages["artist-portrait"]}
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          {/* Right column: editorial display heading + pull quote + drop-cap narrative + details */}
          <div className="min-w-0 space-y-8 lg:col-start-7 lg:col-span-6 lg:pt-4">
            <h2
              id="about-heading"
              data-artist-fade
              className="type-h2 text-aubergine"
            >
              <span className="block overflow-hidden">
                <span data-artist-heading-line className="block">
                  {siteConfig.artist.headingLead}
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-artist-heading-line className="block">
                  <em className="italic text-kumkum">
                    {siteConfig.artist.headingItalic}
                  </em>
                </span>
              </span>
            </h2>

            <blockquote
              data-artist-stagger
              data-artist-fade
              className="border-l border-kumkum/65 pl-5"
            >
              <p className="font-display text-[clamp(1.45rem,2.3vw,2.05rem)] leading-[1.28] italic text-aubergine">
                &ldquo;{siteConfig.artist.pullQuote}&rdquo;
              </p>
              <footer className="type-detail mt-3 text-kumkum">
                {siteConfig.artist.signature}
              </footer>
            </blockquote>

            <div
              data-artist-stagger
              data-artist-fade
              className="measure-editorial space-y-4 text-charcoal/90"
            >
              <p className="type-body editorial-dropcap">
                {siteConfig.artist.bioParagraphs[0]}
              </p>
              <p className="type-body text-charcoal/85">
                {siteConfig.artist.bioParagraphs[1]}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-5 border-t border-champagne/65 pt-6 sm:grid-cols-2 sm:gap-6">
              {siteConfig.artist.facts.map((fact) => (
                <div
                  key={fact.label}
                  data-artist-stagger
                  data-artist-fade
                  className="space-y-1"
                >
                  <dt className="type-detail text-kumkum">{fact.label}</dt>
                  <dd className="text-sm font-medium text-charcoal">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
