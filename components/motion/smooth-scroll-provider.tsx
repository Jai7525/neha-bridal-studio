"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  reducedMotion: boolean;
  openingReady: boolean;
  logoLanded: boolean;
  heroCompleted: boolean;
  setOpeningReady: (ready: boolean) => void;
  setLogoLanded: (landed: boolean) => void;
  setHeroCompleted: (completed: boolean) => void;
}

const SmoothScrollContext = React.createContext<SmoothScrollContextValue>({
  lenis: null,
  reducedMotion: false,
  openingReady: false,
  logoLanded: false,
  heroCompleted: false,
  setOpeningReady: () => {},
  setLogoLanded: () => {},
  setHeroCompleted: () => {},
});

export function useSmoothScroll() {
  return React.useContext(SmoothScrollContext);
}

/**
 * Coordinates Lenis smooth scroll synced with GSAP ScrollTrigger and holds
 * session-level Hero opening & permanent completion state so once the hero
 * finishes its one-time sequence it settles permanently until page reload.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenisInstance, setLenisInstance] = React.useState<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [openingReady, setOpeningReady] = React.useState(false);
  const [logoLanded, setLogoLanded] = React.useState(false);
  const [heroCompleted, setHeroCompleted] = React.useState(false);
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mediaQuery.matches;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const navEntry = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    const isReload = navEntry?.type === "reload";

    if (isReload) {
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
      window.scrollTo(0, 0);
    }

    const hasDeepHash =
      !isReload &&
      Boolean(window.location.hash && window.location.hash !== "#hero");
    if (isReduced || hasDeepHash) {
      queueMicrotask(() => {
        if (isReduced) setReducedMotion(true);
        setOpeningReady(true);
        setLogoLanded(true);
        setHeroCompleted(true);
      });
    }

    let lenis: Lenis | null = null;
    let tickHandler: ((time: number) => void) | null = null;

    const mountLenis = () => {
      if (lenis || mediaQuery.matches) return;

      lenis = new Lenis({
        duration: 0.75,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: false,
      });

      lenisRef.current = lenis;
      setLenisInstance(lenis);
      lenis.on("scroll", ScrollTrigger.update);

      tickHandler = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickHandler);
      gsap.ticker.lagSmoothing(0);
    };

    const destroyLenis = () => {
      if (tickHandler) {
        gsap.ticker.remove(tickHandler);
        tickHandler = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
      setLenisInstance(null);
    };

    mountLenis();

    const handleHashClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref === "#") return;

      const [hashPath] = rawHref.split("?");
      const destination = document.getElementById(hashPath.slice(1));
      if (!destination) return;

      // Ensure nav, docked crest & hero complete cleanly if user jumps straight to a lower section
      if (hashPath !== "#hero") {
        setOpeningReady(true);
        setLogoLanded(true);
        setHeroCompleted(true);
      }

      const activeLenis = lenisRef.current;
      if (activeLenis && !mediaQuery.matches) {
        event.preventDefault();
        window.history.replaceState(null, "", rawHref);
        if (hashPath === "#hero") {
          activeLenis.scrollTo(0);
        } else {
          requestAnimationFrame(() => {
            activeLenis.scrollTo(destination, { offset: -64 });
          });
        }
      }
    };

    document.addEventListener("click", handleHashClick);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });

    const onMediaChange = () => {
      const nextReduced = mediaQuery.matches;
      setReducedMotion(nextReduced);
      if (nextReduced) {
        destroyLenis();
        setOpeningReady(true);
        setLogoLanded(true);
        setHeroCompleted(true);
      } else {
        mountLenis();
      }
      ScrollTrigger.refresh();
    };
    mediaQuery.addEventListener("change", onMediaChange);

    return () => {
      cancelled = true;
      document.removeEventListener("click", handleHashClick);
      mediaQuery.removeEventListener("change", onMediaChange);
      destroyLenis();
    };
  }, []);

  const value = React.useMemo(
    () => ({
      lenis: lenisInstance,
      reducedMotion,
      openingReady,
      logoLanded,
      heroCompleted,
      setOpeningReady,
      setLogoLanded,
      setHeroCompleted,
    }),
    [lenisInstance, reducedMotion, openingReady, logoLanded, heroCompleted]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
