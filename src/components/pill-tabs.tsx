"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/motion-preference";
import styles from "./pill-tabs.module.css";

/** The edge in front moves with the first spring, the edge behind with the second. */
export const LEAD = { type: "spring", stiffness: 520, damping: 38 } as const;
export const TRAIL = { type: "spring", stiffness: 210, damping: 26 } as const;

type Props<T extends string> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/** Because its two edges move at different speeds, the pill stretches between tabs. */
export function PillTabs<T extends string>({ label, options, value, onChange }: Props<T>) {
  const list = useRef<HTMLDivElement>(null);
  const left = useMotionValue(0);
  const right = useMotionValue(0);
  const width = useTransform(() => Math.max(0, right.get() - left.get()));
  const placed = useRef(false);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const container = list.current;
    if (!container) return;

    function place(jump: boolean) {
      const tab = container?.querySelector<HTMLElement>("[aria-pressed='true']");
      if (!tab) return;
      const nextLeft = tab.offsetLeft;
      const nextRight = nextLeft + tab.offsetWidth;
      if (jump) {
        left.jump(nextLeft);
        right.jump(nextRight);
        return;
      }
      const forward = nextLeft > left.get();
      animate(left, nextLeft, forward ? TRAIL : LEAD);
      animate(right, nextRight, forward ? LEAD : TRAIL);
    }

    place(!placed.current || reduced);
    placed.current = true;

    // Fonts and viewport changes move the tabs without a value change.
    let first = true;
    const observer = new ResizeObserver(() => {
      if (first) first = false;
      else place(true);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [value, left, right, reduced]);

  return (
    <div ref={list} className={styles.tabs} role="group" aria-label={label}>
      <motion.span className={styles.pill} style={{ x: left, width }} />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
