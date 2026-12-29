"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useId, useRef } from "react";
import { ButtonLink } from "./button-link";
import styles from "./closing.module.css";
import { Handoff } from "./handoff";
import { RING_CENTRE, RING_PATH } from "./logo";

/** The ring from the hero comes back and finishes drawing as the page ends. */
export function Closing() {
  const root = useRef<HTMLElement>(null);
  const mask = useId();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end end"] });
  const pathLength = useTransform(scrollYProgress, [0.25, 1], [0.1, 1]);

  return (
    <section ref={root} className={styles.section}>
      <svg viewBox="0 0 579 482" className={styles.ring} aria-hidden="true">
        <defs>
          <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="-20" width="620" height="540">
            <motion.path
              d={RING_CENTRE}
              fill="none"
              stroke="#fff"
              strokeWidth={112}
              style={{ pathLength }}
            />
          </mask>
        </defs>
        <path d={RING_PATH} mask={`url(#${mask})`} />
      </svg>
      <Handoff className={styles.title}>Tell us what you need built</Handoff>
      <div className={styles.action}>
        <ButtonLink href="/contact" tone="ink">
          Start a project
        </ButtonLink>
        <p>A few sentences is enough to begin.</p>
      </div>
    </section>
  );
}
