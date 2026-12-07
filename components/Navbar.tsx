"use client";

import * as React from "react";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useSmoothScroll } from "@/components/motion/smooth-scroll-provider";
import { bridalSequenceConfig } from "@/content/images";
import { siteConfig } from "@/content/site";
import { cn } from "cn";

export function Navbar() {
  const { openingReady, logoLanded, heroCompleted, reducedMotion } =
    useSmoothScroll();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const navVisible = openingReady || heroCompleted || reducedMotion;
  const logoDocked = logoLanded || heroCompleted || reducedMotion;

  React.useEffect(() => {
    const onScroll = () => {
      const artistEl = document.getElementById("artist");
      if (artistEl) {
        setScrolled(artistEl.getBoundingClientRect().top <= 88);
      } else {
        setScrolled(window.scrollY > 48);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        navVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
        scrolled
          ? "border-b border-champagne/30 bg-aubergine/95 text-ivory backdrop-blur-[4px]"
          : "border-b border-champagne/20 bg-transparent text-ivory"
      )}
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
      }}
    >
      <div
        className="neha-container flex min-h-14 items-center justify-between gap-3 py-1.5 sm:min-h-16 sm:gap-4"
        style={{
          paddingLeft:
            "max(var(--space-gutter), env(safe-area-inset-left, 0px))",
          paddingRight:
            "max(var(--space-gutter), env(safe-area-inset-right, 0px))",
        }}
      >
        {/* Top-left docked crest landing target: hidden during Stage 1 center opening, permanently docked after scroll flight */}
        <a
          id="navbar-brand"
          href="#hero"
          aria-label={`${siteConfig.brand.name} ${siteConfig.brand.tagline} — back to top`}
          className={cn(
            "inline-flex min-h-11 min-w-11 shrink-0 items-center py-0.5 transition-opacity duration-200",
            logoDocked ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          <Image
            src={bridalSequenceConfig.openingEmblemSrc}
            alt={`${siteConfig.brand.name} ${siteConfig.brand.tagline}`}
            width={1024}
            height={682}
            priority
            loading="eager"
            className="h-9 w-auto object-contain sm:h-11 lg:h-12"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 82% at 50% 50%, #000 66%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 84% 82% at 50% 50%, #000 66%, transparent 100%)",
            }}
          />
        </a>

        {/* Desktop navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.nav.links.slice(0, 5).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="type-detail inline-flex min-h-11 items-center text-ivory/90 transition-colors duration-200 hover:text-champagne"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Book Your Date CTA + Minimal Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">
          <a
            href="#book"
            className="type-detail inline-flex min-h-10 items-center border border-champagne/75 px-3 py-1.5 text-[9.5px] tracking-[0.12em] text-ivory transition-colors duration-200 hover:border-kumkum hover:bg-kumkum sm:min-h-11 sm:px-5 sm:py-2 sm:text-xs sm:tracking-[0.2em]"
          >
            {siteConfig.nav.bookCta}
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="Open studio navigation menu"
                  className="inline-flex size-11 items-center justify-center text-ivory transition-colors duration-200 hover:text-champagne lg:hidden"
                />
              }
            >
              <span
                aria-hidden="true"
                className="flex w-5 flex-col items-end gap-[5px]"
              >
                <span className="block h-[1.5px] w-5 bg-current" />
                <span className="block h-[1.5px] w-3.5 bg-champagne" />
                <span className="block h-[1.5px] w-5 bg-current" />
              </span>
            </SheetTrigger>

            <SheetContent side="right">
              <SheetHeader className="hairline-b border-champagne/30">
                <div className="w-36 pb-2">
                  <Image
                    src={bridalSequenceConfig.openingEmblemSrc}
                    alt={`${siteConfig.brand.name} ${siteConfig.brand.tagline}`}
                    width={1024}
                    height={682}
                    loading="eager"
                    className="h-auto w-full object-contain"
                  />
                </div>
                <SheetTitle className="sr-only">
                  {siteConfig.brand.name} Navigation
                </SheetTitle>
                <SheetDescription className="text-champagne">
                  {siteConfig.hero.eyebrow}
                </SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile section index" className="px-6">
                <ul className="divide-y divide-champagne/25">
                  {siteConfig.nav.links.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex min-h-13 items-center justify-between py-3 transition-colors hover:text-champagne"
                      >
                        <span className="font-display text-2xl text-ivory">
                          {item.label}
                        </span>
                        <span className="type-detail text-champagne">
                          {item.numeral}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
