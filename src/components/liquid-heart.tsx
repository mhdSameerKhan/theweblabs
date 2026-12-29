"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import styles from "./liquid-heart.module.css";

const HEART =
  "M50 88C22 67 8 51 8 33C8 19 18 10 30 10C39 10 46 15 50 23C54 15 61 10 70 10C82 10 92 19 92 33C92 51 78 67 50 88Z";
const WAVE =
  "M-100 0C-75 -9 -75 9 -50 0S-25 9 0 0S25 9 50 0S75 9 100 0S125 9 150 0S175 9 200 0V120H-100Z";
/** Where each drop ends up, and how big it starts. */
const DROPS = [
  { x: -44, y: -40, r: 8 },
  { x: -16, y: -62, r: 6 },
  { x: 14, y: -56, r: 9 },
  { x: 46, y: -36, r: 7 },
  { x: 58, y: 2, r: 5 },
  { x: -58, y: 4, r: 5 },
];

type Props = {
  label: string;
  size?: number;
  className?: string;
  /** Pass both to control the heart from outside. Without them it keeps its own state. */
  liked?: boolean;
  onChange?: (liked: boolean) => void;
};

/** Fills like a glass, then throws a few drops that pinch off through a goo filter. */
export function LiquidHeart({ label, size = 120, className, liked: given, onChange }: Props) {
  const [own, setOwn] = useState(false);
  const liked = given ?? own;
  const clip = useId();
  const goo = useId();

  return (
    <motion.button
      type="button"
      className={`${styles.heart} ${className ?? ""}`}
      style={{ width: size, height: size }}
      aria-pressed={liked}
      aria-label={label}
      whileTap={{ scale: 0.84 }}
      transition={{ type: "spring", stiffness: 480, damping: 14 }}
      onClick={() => {
        setOwn(!liked);
        onChange?.(!liked);
      }}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <clipPath id={clip}>
            <path d={HEART} />
          </clipPath>
          <filter id={goo} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
        </defs>

        <path d={HEART} className={styles.empty} />

        <g clipPath={`url(#${clip})`}>
          <motion.g
            initial={false}
            animate={{ y: liked ? -4 : 100 }}
            transition={{ type: "spring", stiffness: 90, damping: 15 }}
          >
            <path d={WAVE} className={styles.wave} />
          </motion.g>
        </g>

        <AnimatePresence initial={false}>
          {liked && (
            <motion.g key="drops" filter={`url(#${goo})`} exit={{ opacity: 0 }}>
              <motion.path
                d={HEART}
                className={styles.fill}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.75, delay: 0.32, times: [0, 0.01, 0.9, 1] }}
              />
              {DROPS.map((drop, index) => (
                <motion.circle
                  key={index}
                  cx={50}
                  cy={42}
                  className={styles.fill}
                  initial={{ x: 0, y: 0, r: 0 }}
                  animate={{ x: drop.x, y: drop.y, r: [drop.r * 1.6, drop.r, 0] }}
                  transition={{ duration: 0.75, delay: 0.32 + index * 0.02, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
    </motion.button>
  );
}
