"use client";

import { motion, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect } from "react";
import { springs } from "@/lib/springs";
import styles from "./toggle.module.css";

const TRAVEL = 32;

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  /** Hide the text when a visible label already sits next to the switch. */
  hideLabel?: boolean;
};

/** The thumb stretches with its own speed and squashes when it lands. */
export function Toggle({ checked, onChange, label, hideLabel }: Props) {
  const x = useSpring(checked ? TRAVEL : 0, springs.bounce);
  const velocity = useVelocity(x);
  const scaleX = useTransform(velocity, [-700, 0, 700], [1.5, 1, 1.5]);
  const scaleY = useTransform(velocity, [-700, 0, 700], [0.7, 1, 0.7]);

  useEffect(() => x.set(checked ? TRAVEL : 0), [checked, x]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={hideLabel ? label : undefined}
      className={styles.toggle}
      onClick={() => onChange(!checked)}
    >
      <span className={styles.track}>
        <motion.span className={styles.thumb} style={{ x, scaleX, scaleY }} />
      </span>
      {!hideLabel && <span>{label}</span>}
    </button>
  );
}
