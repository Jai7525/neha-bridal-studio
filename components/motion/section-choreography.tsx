"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Restrained per-section ScrollTrigger choreography tuned to each section's layout.
 * Hero sequence lives exclusively in BridalFrameSequence.
 */
export function SectionChoreography() {
  React.useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        // 03 · Signature Services — Typographic rows settle & preview scale
        gsap.from("[data-motion='service-row']", {
          y: 18,
          opacity: 0.4,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-motion='service-list']",
            start: "top 82%",
            once: true,
          },
        });

        // 04 · Bridal Gallery — Gentle staggered reveal on tablet & desktop
        gsap.from("[data-motion='gallery-reveal']", {
          y: 20,
          opacity: 0.25,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#gallery",
            start: "top 80%",
            once: true,
          },
        });

        // 06 · Client Love — Gentle centered quote reveal
        gsap.from("[data-motion='testimonial-quote']", {
          y: 16,
          opacity: 0.4,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#love",
            start: "top 82%",
            once: true,
          },
        });
      }
    );

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        // 04 · Bridal Gallery — Desktop-only differential parallax on staggered left/right plates
        gsap.utils
          .toArray<HTMLElement>("[data-motion='gallery-col-a']")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 14 },
              {
                y: -14,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>("[data-motion='gallery-col-b']")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 36 },
              {
                y: -30,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.65,
                },
              }
            );
          });
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
