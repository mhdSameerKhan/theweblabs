"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { springs } from "@/lib/springs";
import styles from "./progress-button.module.css";

export type ProgressState = "idle" | "busy" | "done";

type Props = {
  state: ProgressState;
  label: string;
  busyLabel: string;
  doneLabel: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

/**
 * The button flattens into its own progress bar while work runs, then grows back.
 * Progress crawls toward 85% and only completes when the state says so.
 */
export function ProgressButton({
  state,
  label,
  busyLabel,
  doneLabel,
  type = "button",
  onClick,
}: Props) {
  const progress = useMotionValue(0);
  const clipPath = useTransform(progress, (v) => `inset(0 ${(1 - v) * 100}% 0 0 round 99px)`);

  useEffect(() => {
    const controls =
      state === "busy"
        ? animate(progress, [0, 0.85], { duration: 5, ease: [0.1, 0.7, 0.3, 1] })
        : animate(progress, state === "done" ? 1 : 0, { duration: state === "done" ? 0.25 : 0 });
    return () => controls.stop();
  }, [state, progress]);

  const text = { idle: label, busy: busyLabel, done: doneLabel }[state];

  return (
    <>
      <button
        type={type}
        className={styles.button}
        data-state={state}
        aria-label={text}
        aria-disabled={state !== "idle"}
        onClick={(event) => {
          if (state !== "idle") event.preventDefault();
          else onClick?.();
        }}
      >
        <motion.span
          className={styles.body}
          initial={false}
          animate={{ height: state === "busy" ? 12 : 56 }}
          transition={springs.panel}
        >
          <motion.span className={styles.fill} style={{ clipPath }} />
        </motion.span>
        {/* Both labels share one cell, so the button keeps its width. */}
        <span className={styles.labels}>
          <span data-on={state === "idle"}>{label}</span>
          <span data-on={state === "done"}>
            <svg viewBox="0 0 20 20" className={styles.tick} aria-hidden="true">
              <path d="m4 10.5 4 4 8-9" pathLength={1} />
            </svg>
            {doneLabel}
          </span>
        </span>
      </button>
      <span className="sr-only" role="status">
        {state === "idle" ? "" : text}
      </span>
    </>
  );
}
