"use client";

import { type RefObject, useEffect } from "react";

/**
 * Flips an element from data-state="wait" to "in" the first time it scrolls into view.
 * CSS does the rest, so nothing re-renders.
 */
export function useEnter(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.state = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, enabled]);
}
