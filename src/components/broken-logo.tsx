"use client";

import { motion } from "motion/react";
import { useState } from "react";
import buttonStyles from "./button.module.css";
import { LogoMark, RING_PATH } from "./logo";
import styles from "./broken-logo.module.css";

const bars = [
  { x: 118, y: 145, width: 228, fallen: { x: -90, y: 268, rotate: 4 } },
  { x: 0, y: 225, width: 146, fallen: { x: -50, y: 118, rotate: -28 } },
  { x: 161.5, y: 225, width: 184.5, fallen: { x: 250, y: 176, rotate: 11 } },
];

/** For the 404 page. The bars have fallen out of the logo and can be put back. */
export function BrokenLogo() {
  const [fixed, setFixed] = useState(false);

  return (
    <div className={styles.root}>
      {fixed ? (
        <LogoMark className={styles.logo} />
      ) : (
        <svg viewBox="0 0 579 482" className={styles.logo} aria-hidden="true">
          <path d={RING_PATH} fill="var(--bottle-raised)" />
          {bars.map((bar, index) => (
            <motion.rect
              key={index}
              x={bar.x}
              y={bar.y}
              width={bar.width}
              height={44}
              rx={22}
              fill="currentColor"
              initial={{ x: 0, y: 0, rotate: 0 }}
              animate={bar.fallen}
              transition={{ type: "spring", stiffness: 120, damping: 9, delay: 0.5 + index * 0.12 }}
            />
          ))}
        </svg>
      )}
      <button
        type="button"
        className={`${buttonStyles.button} ${buttonStyles.leaf}`}
        onClick={() => setFixed((value) => !value)}
      >
        {fixed ? "Break it again" : "Fix the logo"}
      </button>
    </div>
  );
}
