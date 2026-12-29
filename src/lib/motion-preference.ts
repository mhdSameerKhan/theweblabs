"use client";

import { useSyncExternalStore } from "react";
import { MOTION_KEY } from "./motion-preference-script";

const EVENT = "twl-motion-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** True when animation should be kept to fades and colour changes. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.motion === "reduced",
    () => false,
  );
}

export function setReducedMotion(reduced: boolean) {
  const value = reduced ? "reduced" : "full";
  document.documentElement.dataset.motion = value;
  try {
    localStorage.setItem(MOTION_KEY, value);
  } catch {
    // Private mode: the choice lasts until the tab closes.
  }
  window.dispatchEvent(new Event(EVENT));
}
