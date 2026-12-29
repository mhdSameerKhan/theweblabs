"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ScrollApi = {
  /** Freeze page scroll, for example while the mobile menu is open. */
  lock: () => void;
  unlock: () => void;
  toTop: () => void;
};

const ScrollContext = createContext<ScrollApi | null>(null);

export function useScrollApi() {
  const api = useContext(ScrollContext);
  if (!api) throw new Error("useScrollApi needs MotionProvider above it");
  return api;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    // The site always runs its full motion, so Lenis skips its own system check.
    const instance = new Lenis({
      lerp: 0.12,
      anchors: { offset: -100 },
      respectReducedMotion: false,
    });
    lenis.current = instance;

    const tick = (time: number) => instance.raf(time * 1000);
    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // Drop leftover momentum when the route changes, unless it targets an anchor.
  useEffect(() => {
    if (window.location.hash) return;
    lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  const api = useMemo<ScrollApi>(
    () => ({
      lock() {
        lenis.current?.stop();
        document.documentElement.style.overflow = "hidden";
      },
      unlock() {
        document.documentElement.style.overflow = "";
        lenis.current?.start();
      },
      toTop() {
        if (lenis.current) lenis.current.scrollTo(0, { duration: 1.4 });
        else window.scrollTo(0, 0);
      },
    }),
    [],
  );

  return (
    <ScrollContext value={api}>
      <MotionConfig reducedMotion="never">{children}</MotionConfig>
    </ScrollContext>
  );
}
