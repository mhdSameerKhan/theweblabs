"use client";

import { type AnimationPlaybackControls, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./hold-button.module.css";

export const HOLD_SECONDS = 0.9;

type Props = {
  label: string;
  doneLabel: string;
  onConfirm?: () => void;
};

/** Fires only after a full press. Letting go early drains the fill. */
export function HoldButton({ label, doneLabel, onConfirm }: Props) {
  const [done, setDone] = useState(false);
  const progress = useMotionValue(0);
  const clipPath = useTransform(progress, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);
  const scale = useTransform(progress, [0, 1], [1, 0.95]);
  const running = useRef<AnimationPlaybackControls | null>(null);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const held = useRef(false);
  const hint = useId();

  useEffect(() => () => clearTimeout(reset.current), []);

  function confirm() {
    setDone(true);
    onConfirm?.();
    reset.current = setTimeout(() => {
      setDone(false);
      animate(progress, 0, { duration: 0.3 });
    }, 1400);
  }

  function press() {
    if (done || held.current) return;
    held.current = true;
    running.current?.stop();
    running.current = animate(progress, 1, {
      duration: HOLD_SECONDS * (1 - progress.get()),
      ease: "linear",
      onComplete: confirm,
    });
  }

  function release() {
    if (!held.current) return;
    held.current = false;
    if (progress.get() >= 1) return;
    running.current?.stop();
    running.current = animate(progress, 0, { type: "spring", stiffness: 260, damping: 30 });
  }

  const isPressKey = (key: string) => key === " " || key === "Enter";

  return (
    <motion.button
      type="button"
      className={styles.button}
      style={{ scale }}
      aria-describedby={hint}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        press();
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onContextMenu={(event) => event.preventDefault()}
      onBlur={release}
      onKeyDown={(event) => {
        if (!isPressKey(event.key)) return;
        event.preventDefault();
        press();
      }}
      onKeyUp={(event) => isPressKey(event.key) && release()}
    >
      <span>{done ? doneLabel : label}</span>
      <motion.span className={styles.fill} style={{ clipPath }} aria-hidden="true">
        {done ? doneLabel : label}
      </motion.span>
      <span id={hint} className="sr-only">
        Press and hold for one second
      </span>
    </motion.button>
  );
}
