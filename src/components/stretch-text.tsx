"use client";

import {
  type MotionValue,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/motion-preference";

const FAR = -9999;

type Props = {
  text: string;
  className?: string;
  /** Characters to colour, as [start, end). */
  accent?: [number, number];
  accentClassName?: string;
};

/** Letters near the pointer widen along the font's width axis. */
export function StretchText({ text, className, accent, accentClassName }: Props) {
  const reduced = useReducedMotion();
  const pointer = useMotionValue(FAR);

  return (
    <span
      className={className}
      role="img"
      aria-label={text}
      onPointerMove={(event) => !reduced && pointer.set(event.clientX)}
      onPointerLeave={() => pointer.set(FAR)}
    >
      {[...text].map((letter, index) => (
        <Letter
          key={index}
          pointer={pointer}
          className={
            accent && index >= accent[0] && index < accent[1] ? accentClassName : undefined
          }
        >
          {letter}
        </Letter>
      ))}
    </span>
  );
}

function Letter({
  children,
  pointer,
  className,
}: {
  children: string;
  pointer: MotionValue<number>;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = useTransform(pointer, (x) => {
    const box = ref.current?.getBoundingClientRect();
    if (x === FAR || !box) return 100;
    const reach = box.height * 1.3;
    const near = Math.max(0, 1 - Math.abs(x - box.left - box.width / 2) / reach);
    return 86 + near * 39;
  });
  const width = useSpring(target, { stiffness: 260, damping: 22 });
  const fontStretch = useMotionTemplate`${width}%`;

  return (
    <motion.span ref={ref} className={className} style={{ fontStretch }}>
      {children}
    </motion.span>
  );
}
