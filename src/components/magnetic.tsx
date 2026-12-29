"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/motion-preference";
import { springs } from "@/lib/springs";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Share of the pointer's distance from the centre that the child travels. */
  strength?: number;
};

/** Pulls its child toward a mouse pointer and lets go with a spring. */
export function Magnetic({ children, className, strength = 0.32 }: Props) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), springs.magnet);
  const y = useSpring(useMotionValue(0), springs.magnet);

  function pull(event: React.PointerEvent<HTMLSpanElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  }

  function release() {
    x.set(0);
    y.set(0);
  }

  return (
    <span
      className={className}
      style={{ display: "inline-block" }}
      onPointerMove={pull}
      onPointerLeave={release}
    >
      <motion.span style={{ display: "inline-block", width: "100%", height: "100%", x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
