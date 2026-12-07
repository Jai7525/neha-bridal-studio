"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/components/motion/smooth-scroll-provider";
import { bridalSequenceConfig, editorialImages } from "@/content/images";

gsap.registerPlugin(ScrollTrigger);

interface BridalFrameSequenceProps {
  sectionId?: string;
}

function shouldUseMobileSequence(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 1024 && window.innerHeight >= window.innerWidth;
}

function getFrameCount(useMobileFrames: boolean): number {
  return useMobileFrames
    ? bridalSequenceConfig.mobileFrameCount
    : bridalSequenceConfig.desktopFrameCount;
}

function formatFrameUrl(indexZeroBased: number, useMobileFrames: boolean): string {
  const indexOneBased = String(indexZeroBased + 1).padStart(2, "0");
  const pattern = useMobileFrames
    ? bridalSequenceConfig.mobileWebpPattern
    : bridalSequenceConfig.desktopWebpPattern;
  return pattern.replace("{index}", indexOneBased);
}

function getResponsiveFocalPoint(
  canvasWidth: number,
  canvasHeight: number,
  useMobileFrames: boolean
): { x: number; y: number } {
  if (useMobileFrames) {
    return { x: 0.5, y: 0.16 };
  }
  const aspect = canvasWidth / Math.max(1, canvasHeight);
  if (aspect < 1.35) {
    return { x: 0.72, y: 0.2 };
  }
  return { x: 0.66, y: 0.22 };
}

function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  useMobileFrames: boolean
) {
  if (
    !img.complete ||
    img.naturalWidth === 0 ||
    canvasWidth === 0 ||
    canvasHeight === 0
  ) {
    return;
  }

  const scale = Math.max(
    canvasWidth / img.naturalWidth,
    canvasHeight / img.naturalHeight
  );
  const drawWidth = img.naturalWidth * scale;
  const drawHeight = img.naturalHeight * scale;
  const focal = getResponsiveFocalPoint(
    canvasWidth,
    canvasHeight,
    useMobileFrames
  );
  const offsetX = (canvasWidth - drawWidth) * focal.x;
  const offsetY = (canvasHeight - drawHeight) * focal.y;

  ctx.fillStyle = "#24101A";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeBand(progress: number, start: number, end: number): number {
  const t = clamp01((progress - start) / Math.max(0.0001, end - start));
  return t * t * (3 - 2 * t);
}

/**
 * One-time scroll-driven bridal experience (forward-only ratchet, zero counter):
 * 1. Fresh opening: centered gold crest (`neha-emblem-opening.webp`) on `#24101A`.
 * 2. Scroll 0.00 -> 0.22: crest flies dynamically into top-left `#navbar-brand` and docks permanently.
 * 3. Scroll 0.12 -> 0.60: 42-frame sequence (16:9 desktop / 9:16 mobile) unveils bride & settles at `frame-42`.
 * 4. Scroll 0.60 -> 0.96: hero eyebrow, headline, description, and CTAs appear sequentially with scroll.
 * 5. Completion (>= 0.96): releases pin with zero jump; hero stays permanently settled until reload.
 */
export function BridalFrameSequence({
  sectionId = "hero",
}: BridalFrameSequenceProps) {
  const {
    lenis,
    reducedMotion,
    heroCompleted,
    setOpeningReady,
    setLogoLanded,
    setHeroCompleted,
  } = useSmoothScroll();

  const desktopFallback = editorialImages["hero-cover"];
  const stageRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const lenisRef = React.useRef(lenis);
  React.useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  const completedLocalRef = React.useRef(false);
  const pinTriggerRef = React.useRef<ScrollTrigger | null>(null);
  const openingTlRef = React.useRef<gsap.core.Timeline | null>(null);
  const renderFinalFrameFnRef = React.useRef<(() => void) | null>(null);

  React.useLayoutEffect(() => {
    const heroSection = document.getElementById(sectionId);
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!heroSection || !stage || !canvas) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches || !bridalSequenceConfig.hasSuppliedFrames) {
      completedLocalRef.current = true;
      setOpeningReady(true);
      setLogoLanded(true);
      setHeroCompleted(true);
      return;
    }

    const ctx2d = canvas.getContext("2d", { alpha: false });
    if (!ctx2d) return;

    let isDisposed = false;
    let activeUseMobile = shouldUseMobileSequence();
    let frameCount = getFrameCount(activeUseMobile);
    let lastFrameIndex = frameCount - 1;
    let images: (HTMLImageElement | null)[] = Array(frameCount).fill(null);
    let loaded: boolean[] = Array(frameCount).fill(false);
    let activeLoadGeneration = 0;

    let hasStartedScroll = false;
    let landedLocally = heroCompleted;
    let maxProgress = heroCompleted ? 1 : 0;
    let lastDrawnIndex = -1;

    // Scroll choreography phases (0..1)
    const FLIGHT_END = 0.22;
    const BRIDE_START = 0.12;
    const BRIDE_END = 0.58;
    const COMPLETION_THRESHOLD = 0.92;

    const flightEl = heroSection.querySelector<HTMLElement>("[data-hero-flight]");
    const openingInnerEl = heroSection.querySelector<HTMLElement>(
      "[data-hero-opening-inner]"
    );
    const sheenEl = heroSection.querySelector<HTMLElement>("[data-hero-sheen]");
    const cueEl = heroSection.querySelector<HTMLElement>("[data-hero-cue]");
    const scrimEl = heroSection.querySelector<HTMLElement>("[data-hero-scrim]");
    const atmosphereEl = heroSection.querySelector<HTMLElement>(
      "[data-hero-atmosphere]"
    );

    const step1 = heroSection.querySelector<HTMLElement>("[data-hero-step='1']");
    const step2 = heroSection.querySelector<HTMLElement>("[data-hero-step='2']");
    const step3 = heroSection.querySelector<HTMLElement>("[data-hero-step='3']");
    const step4 = heroSection.querySelector<HTMLElement>("[data-hero-step='4']");
    const allSteps = [step1, step2, step3, step4].filter(
      Boolean
    ) as HTMLElement[];

    let flightMetrics = { dx: 0, dy: 0, targetScale: 0.16 };

    const computeFlightMetrics = () => {
      if (!flightEl || landedLocally) return;
      const dstImg = document.querySelector<HTMLElement>("#navbar-brand img");
      if (!dstImg) return;

      const prevX = gsap.getProperty(flightEl, "x");
      const prevY = gsap.getProperty(flightEl, "y");
      const prevScale = gsap.getProperty(flightEl, "scale");

      gsap.set(flightEl, { x: 0, y: 0, scale: 1 });
      const srcRect = flightEl.getBoundingClientRect();
      const dstRect = dstImg.getBoundingClientRect();

      if (srcRect.width > 0 && dstRect.width > 0) {
        flightMetrics = {
          dx:
            dstRect.left +
            dstRect.width / 2 -
            (srcRect.left + srcRect.width / 2),
          dy:
            dstRect.top +
            dstRect.height / 2 -
            (srcRect.top + srcRect.height / 2),
          targetScale: dstRect.width / srcRect.width,
        };
      }

      gsap.set(flightEl, { x: prevX, y: prevY, scale: prevScale });
    };

    const applyCrestFlight = (progress: number) => {
      if (!flightEl || landedLocally) return;

      const t = clamp01(progress / FLIGHT_END);
      const eased = 1 - Math.pow(1 - t, 3);

      gsap.set(flightEl, {
        x: flightMetrics.dx * eased,
        y: flightMetrics.dy * eased,
        scale: 1 + (flightMetrics.targetScale - 1) * eased,
      });

      if (t >= 1 && !landedLocally) {
        landedLocally = true;
        setLogoLanded(true);
        gsap.set(flightEl, { opacity: 0, pointerEvents: "none" });
      }
    };

    const applyWordsReveal = (progress: number, forceFinal = false) => {
      if (forceFinal) {
        gsap.set(allSteps, {
          opacity: 1,
          y: 0,
          clearProps: "clipPath,transform",
        });
        return;
      }

      if (step1) {
        const t1 = easeBand(progress, 0.5, 0.6);
        gsap.set(step1, { opacity: t1, y: 14 * (1 - t1) });
      }
      if (step2) {
        const t2 = easeBand(progress, 0.58, 0.7);
        gsap.set(step2, {
          opacity: t2,
          y: 16 * (1 - t2),
          clipPath: `inset(0 0 ${Math.round((1 - t2) * 100)}% 0)`,
        });
      }
      if (step3) {
        const t3 = easeBand(progress, 0.7, 0.81);
        gsap.set(step3, { opacity: t3, y: 12 * (1 - t3) });
      }
      if (step4) {
        const t4 = easeBand(progress, 0.81, 0.92);
        gsap.set(step4, { opacity: t4, y: 12 * (1 - t4) });
      }
    };

    const findNearestLoaded = (targetIdx: number): number => {
      if (loaded[targetIdx]) return targetIdx;
      for (let delta = 1; delta < frameCount; delta++) {
        if (targetIdx - delta >= 0 && loaded[targetIdx - delta]) {
          return targetIdx - delta;
        }
        if (targetIdx + delta < frameCount && loaded[targetIdx + delta]) {
          return targetIdx + delta;
        }
      }
      return -1;
    };

    const drawIndexIfReady = (targetIndex: number, forceRedraw = false) => {
      const clampedIdx = Math.max(0, Math.min(lastFrameIndex, targetIndex));
      const drawIndex = findNearestLoaded(clampedIdx);
      if (drawIndex === -1) return;
      if (!forceRedraw && drawIndex === lastDrawnIndex) return;

      const img = images[drawIndex];
      if (!img) return;
      drawCoverFrame(ctx2d, img, canvas.width, canvas.height, activeUseMobile);
      canvas.style.opacity = "1";
      lastDrawnIndex = drawIndex;
    };

    const progressToFrameIndex = (progress: number): number => {
      const ratio = clamp01(
        (progress - BRIDE_START) / (BRIDE_END - BRIDE_START)
      );
      return Math.round(ratio * lastFrameIndex);
    };

    const startFramePreload = (useMobile: boolean) => {
      activeLoadGeneration += 1;
      const gen = activeLoadGeneration;
      frameCount = getFrameCount(useMobile);
      lastFrameIndex = frameCount - 1;
      images = Array(frameCount).fill(null);
      loaded = Array(frameCount).fill(false);
      lastDrawnIndex = -1;

      const immediateIndices = [0, 1, 2, 3, 4, lastFrameIndex].filter(
        (idx) => idx >= 0 && idx < frameCount
      );
      const remainingIndices: number[] = [];
      for (let i = 5; i < lastFrameIndex; i++) {
        remainingIndices.push(i);
      }
      const orderedQueue = [
        ...new Set([...immediateIndices, ...remainingIndices]),
      ];

      let cursor = 0;
      const loadNextBatch = () => {
        if (
          isDisposed ||
          gen !== activeLoadGeneration ||
          cursor >= orderedQueue.length
        ) {
          return;
        }
        const idx = orderedQueue[cursor++];
        const img = new window.Image();
        img.decoding = "async";
        img.onload = () => {
          if (isDisposed || gen !== activeLoadGeneration) return;
          loaded[idx] = true;
          const activeTarget = completedLocalRef.current
            ? lastFrameIndex
            : progressToFrameIndex(maxProgress);
          if (lastDrawnIndex === -1 || Math.abs(idx - activeTarget) <= 2) {
            drawIndexIfReady(activeTarget, true);
          }
          loadNextBatch();
        };
        img.onerror = () => {
          if (!isDisposed && gen === activeLoadGeneration) loadNextBatch();
        };
        img.src = formatFrameUrl(idx, useMobile);
        images[idx] = img;
      };

      const concurrency = 4;
      for (let c = 0; c < concurrency; c++) {
        // Load immediate key frames first; defer remaining frames slightly so LCP paints uncontested
        if (cursor < immediateIndices.length) {
          loadNextBatch();
        } else {
          setTimeout(loadNextBatch, 550);
        }
      }
    };

    const sizeCanvas = () => {
      const nextUseMobile = shouldUseMobileSequence();
      if (nextUseMobile !== activeUseMobile) {
        activeUseMobile = nextUseMobile;
        startFramePreload(activeUseMobile);
      }

      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }

      computeFlightMetrics();

      if (completedLocalRef.current) {
        drawIndexIfReady(lastFrameIndex, true);
      } else {
        if (lastDrawnIndex === -1) {
          ctx2d.fillStyle = "#24101A";
          ctx2d.fillRect(0, 0, canvas.width, canvas.height);
          canvas.style.opacity = "1";
        }
        drawIndexIfReady(progressToFrameIndex(maxProgress), true);
        applyCrestFlight(maxProgress);
      }
    };

    renderFinalFrameFnRef.current = () => {
      drawIndexIfReady(lastFrameIndex, true);
    };

    startFramePreload(activeUseMobile);
    sizeCanvas();
    const resizeObserver = new ResizeObserver(sizeCanvas);
    resizeObserver.observe(stage);

    const finalizeAndReleasePin = (triggerInstance?: ScrollTrigger | null) => {
      if (completedLocalRef.current) return;
      completedLocalRef.current = true;
      landedLocally = true;
      maxProgress = 1;

      setOpeningReady(true);
      setLogoLanded(true);

      if (flightEl) gsap.set(flightEl, { opacity: 0, pointerEvents: "none" });
      if (cueEl) gsap.set(cueEl, { opacity: 0, pointerEvents: "none" });
      if (atmosphereEl) gsap.set(atmosphereEl, { opacity: 0 });
      if (scrimEl) gsap.set(scrimEl, { opacity: 1 });

      drawIndexIfReady(lastFrameIndex, true);
      applyWordsReveal(1, true);

      if (triggerInstance) {
        const prevY = window.scrollY;
        const pinDistance = Math.max(
          0,
          triggerInstance.end - triggerInstance.start
        );
        const nextY = Math.max(0, prevY - pinDistance);

        const activeLenis = lenisRef.current;
        activeLenis?.stop();
        triggerInstance.kill(true);
        pinTriggerRef.current = null;
        ScrollTrigger.refresh();
        window.scrollTo({ top: nextY, behavior: "instant" });
        if (activeLenis) {
          activeLenis.scrollTo(nextY, { immediate: true });
          activeLenis.start();
        }
        sizeCanvas();
        drawIndexIfReady(lastFrameIndex, true);
      }

      setHeroCompleted(true);
    };

    // Immediate settle if session already completed (deep link #book etc.)
    if (heroCompleted) {
      completedLocalRef.current = true;
      setOpeningReady(true);
      setLogoLanded(true);
      if (flightEl) gsap.set(flightEl, { opacity: 0, pointerEvents: "none" });
      if (cueEl) gsap.set(cueEl, { opacity: 0, pointerEvents: "none" });
      if (atmosphereEl) gsap.set(atmosphereEl, { opacity: 0 });
      if (scrimEl) gsap.set(scrimEl, { opacity: 1 });
      drawIndexIfReady(lastFrameIndex, true);
      applyWordsReveal(1, true);
      return () => {
        isDisposed = true;
        resizeObserver.disconnect();
      };
    }

    // --- STAGE 1 INITIAL SETUP ---
    gsap.set([step1, step3, step4], { opacity: 0, y: 14 });
    if (step2) {
      gsap.set(step2, {
        opacity: 0,
        y: 16,
        clipPath: "inset(0 0 100% 0)",
      });
    }
    if (scrimEl) gsap.set(scrimEl, { opacity: 0.25 });
    if (atmosphereEl) gsap.set(atmosphereEl, { opacity: 1 });
    if (cueEl) gsap.set(cueEl, { opacity: 0, y: 8 });
    if (flightEl) gsap.set(flightEl, { opacity: 1, x: 0, y: 0, scale: 1 });
    if (openingInnerEl) {
      gsap.set(openingInnerEl, { opacity: 1, scale: 0.96, y: 8 });
    }

    // Center gold crest entrance + champagne sweep (~0.65s)
    const openingTl = gsap.timeline();
    openingTlRef.current = openingTl;
    if (openingInnerEl) {
      openingTl.to(openingInnerEl, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
      });
    }
    if (sheenEl) {
      openingTl.fromTo(
        sheenEl,
        { xPercent: -45, opacity: 0 },
        { xPercent: 45, opacity: 0.5, duration: 0.8, ease: "power1.inOut" },
        0.1
      );
      openingTl.to(sheenEl, { opacity: 0, duration: 0.25 }, 0.7);
    }
    openingTl.add(() => {
      if (!isDisposed) {
        setOpeningReady(true);
        computeFlightMetrics();
      }
    }, 0.6);
    if (cueEl) {
      openingTl.to(
        cueEl,
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
        0.62
      );
    }

    // --- PINNED FORWARD-ONLY SCROLL EXPERIENCE ---
    const isShortLandscape = window.innerHeight < 540;
    const isMobilePin = window.innerWidth < 1024;

    if (isShortLandscape) {
      completedLocalRef.current = true;
      setOpeningReady(true);
      setLogoLanded(true);
      setHeroCompleted(true);
      if (flightEl) gsap.set(flightEl, { opacity: 0, pointerEvents: "none" });
      if (cueEl) gsap.set(cueEl, { opacity: 0, pointerEvents: "none" });
      if (atmosphereEl) gsap.set(atmosphereEl, { opacity: 0 });
      if (scrimEl) gsap.set(scrimEl, { opacity: 1 });
      drawIndexIfReady(lastFrameIndex, true);
      applyWordsReveal(1, true);
    } else {
      const st = ScrollTrigger.create({
        trigger: heroSection,
        start: "top top",
        end: isMobilePin ? "+=135%" : "+=210%",
        pin: true,
        scrub: isMobilePin ? 0.3 : 0.35,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (completedLocalRef.current) return;

          // Strictly forward-only progress ratchet
          if (self.progress > maxProgress) {
            maxProgress = self.progress;
          }

          if (!hasStartedScroll && maxProgress > 0.008) {
            hasStartedScroll = true;
            openingTl.progress(1).kill();
            setOpeningReady(true);
            computeFlightMetrics();

            if (cueEl) {
              gsap.to(cueEl, {
                opacity: 0,
                y: -10,
                duration: 0.25,
                ease: "power2.out",
              });
            }
            if (atmosphereEl) {
              gsap.to(atmosphereEl, { opacity: 0, duration: 0.38 });
            }
          }

          // Phase 1: Centered gold crest flies to top-left corner (0.00 -> 0.22)
          applyCrestFlight(maxProgress);

          // Phase 2: Bride sequence unveils forward & locks on frame-42 (0.12 -> 0.60)
          const targetIdx = progressToFrameIndex(maxProgress);
          drawIndexIfReady(targetIdx);

          if (scrimEl && maxProgress > 0.32) {
            const scrimAlpha =
              0.25 + clamp01((maxProgress - 0.32) / 0.34) * 0.75;
            scrimEl.style.opacity = String(scrimAlpha);
          }

          // Phase 3: Hero words reveal with scroll once bride settles (0.60 -> 0.96)
          if (maxProgress >= BRIDE_END) {
            applyWordsReveal(maxProgress, false);
          }

          // Phase 4: Permanent settlement & pin release (>= 0.96)
          if (maxProgress >= COMPLETION_THRESHOLD) {
            finalizeAndReleasePin(self);
          }
        },
        onLeave: (self) => {
          finalizeAndReleasePin(self);
        },
      });
      pinTriggerRef.current = st;
    }

    return () => {
      isDisposed = true;
      openingTl.kill();
      resizeObserver.disconnect();
      if (pinTriggerRef.current) {
        pinTriggerRef.current.kill();
        pinTriggerRef.current = null;
      }
    };
    // Run once per session mount; external deep-link completion handled below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionId]);

  // Settle hero permanently if completed externally (e.g., Navbar link clicked early)
  React.useEffect(() => {
    if (!heroCompleted || completedLocalRef.current) return;
    const heroSection = document.getElementById(sectionId);
    if (!heroSection) return;

    completedLocalRef.current = true;
    openingTlRef.current?.kill();

    const st = pinTriggerRef.current;
    if (st) {
      st.kill(true);
      pinTriggerRef.current = null;
      ScrollTrigger.refresh();
    }

    renderFinalFrameFnRef.current?.();

    const flightEl = heroSection.querySelector<HTMLElement>("[data-hero-flight]");
    const cueEl = heroSection.querySelector<HTMLElement>("[data-hero-cue]");
    const scrimEl = heroSection.querySelector<HTMLElement>("[data-hero-scrim]");
    const atmosphereEl = heroSection.querySelector<HTMLElement>(
      "[data-hero-atmosphere]"
    );
    const steps = heroSection.querySelectorAll<HTMLElement>("[data-hero-step]");

    if (flightEl) gsap.set(flightEl, { opacity: 0, pointerEvents: "none" });
    if (cueEl) gsap.set(cueEl, { opacity: 0, pointerEvents: "none" });
    if (atmosphereEl) gsap.set(atmosphereEl, { opacity: 0 });
    if (scrimEl) gsap.set(scrimEl, { opacity: 1 });
    gsap.set(steps, { opacity: 1, y: 0, clearProps: "clipPath,transform" });
  }, [heroCompleted, reducedMotion, sectionId]);

  return (
    <>
      <div ref={stageRef} className="pointer-events-none absolute inset-0">
        {/* Static final-image fallbacks: native 9:16 portrait on mobile, 16:9 landscape on desktop */}
        <Image
          src={bridalSequenceConfig.mobilePosterSrc}
          alt={desktopFallback.alt}
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-[50%_16%] lg:hidden [@media(max-height:539px)]:hidden"
        />
        <Image
          src={desktopFallback.src}
          alt={desktopFallback.alt}
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="hidden object-cover object-[66%_22%] lg:block [@media(max-height:539px)]:block"
        />

        {/* Scroll-driven image sequence canvas (locks permanently at frame-42 upon settlement) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-0"
        />

        {/* Stage 1 Deep Aubergine ambient backdrop */}
        <div
          aria-hidden="true"
          data-hero-atmosphere
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(198,165,106,0.12)_0%,rgba(163,36,59,0.1)_28%,rgba(36,16,26,0.96)_62%,#24101A_82%)] opacity-0"
        />

        {/* Responsive editorial scrim for settled Stage 4 text contrast */}
        <div
          aria-hidden="true"
          data-hero-scrim
          className="absolute inset-0 bg-[linear-gradient(to_top,#24101A_0%,rgba(36,16,26,0.96)_24%,rgba(36,16,26,0.7)_36%,rgba(36,16,26,0.04)_52%,rgba(36,16,26,0.52)_100%)] lg:bg-[linear-gradient(95deg,rgba(36,16,26,0.95)_0%,rgba(36,16,26,0.84)_38%,rgba(36,16,26,0.34)_60%,rgba(36,16,26,0.08)_100%),radial-gradient(circle_at_91%_84%,rgba(36,16,26,0.68)_0%,transparent_12%)]"
        />
      </div>

      {/* Stage 1 Centered Crest that flies into top-left #navbar-brand on first scroll (zero counter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-6 motion-reduce:hidden"
      >
        <div
          data-hero-flight
          className="w-[260px] origin-center sm:w-[360px] lg:w-[440px]"
        >
          <div
            data-hero-opening-inner
            className="relative w-full overflow-hidden opacity-0"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 78% 76% at 50% 50%, #000 60%, transparent 99%)",
              maskImage:
                "radial-gradient(ellipse 78% 76% at 50% 50%, #000 60%, transparent 99%)",
            }}
          >
            <Image
              src={bridalSequenceConfig.openingEmblemSrc}
              alt=""
              width={1024}
              height={682}
              priority
              loading="eager"
              className="h-auto w-full object-contain"
            />
            <span
              data-hero-sheen
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent_0%,rgba(198,165,106,0.36)_50%,transparent_100%)] opacity-0"
            />
          </div>
        </div>
      </div>
    </>
  );
}
