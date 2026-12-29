"use client";

import { useSyncExternalStore } from "react";
import { projects } from "@/content/projects";

const KEY = "twl-saved";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let saved: string[] | null = null;

function read() {
  if (saved) return saved;
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    const slugs = new Set(Array.isArray(stored) ? stored : []);
    saved = projects.map((project) => project.slug).filter((slug) => slugs.has(slug));
  } catch {
    saved = EMPTY;
  }
  return saved;
}

function write(next: string[]) {
  saved = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode: the list lasts until the tab closes.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  // Another tab changed the list.
  function onStorage(event: StorageEvent) {
    if (event.key !== KEY) return;
    saved = null;
    listener();
  }
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Slugs of the projects this visitor saved with the heart. */
export function useShortlist() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function setSaved(slug: string, on: boolean) {
  const rest = read().filter((item) => item !== slug);
  write(on ? [...rest, slug] : rest);
}

export function clearSaved() {
  write(EMPTY);
}
