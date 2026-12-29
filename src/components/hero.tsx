"use client";

import Link from "next/link";
import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/motion-preference";
import styles from "./hero.module.css";
import { RING_CENTRE, RING_PATH, RingGradient } from "./logo";
import { Magnetic } from "./magnetic";

const rows = [["We", "build"], ["fast", "websites"]];

/**
 * The hero is the logo at full size. White bars become the headline, the green arm
 * is the call to action, and the ring draws around them. The intro is plain CSS so it
 * starts with the first paint; GSAP only takes over once the visitor scrolls.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const gradient = useId();
  const mask = useId();

  useGSAP(
    () => {
      if (reduced) return;
      const scrub = {
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      };
      gsap
        .timeline({ scrollTrigger: scrub, defaults: { ease: "none" } })
        .to("[data-row='0']", { xPercent: -28 }, 0)
        .to("[data-row='1']", { xPercent: -62 }, 0)
        .to("[data-ring]", { strokeDashoffset: 0.82 }, 0)
        .to("[data-copy]", { y: -70 }, 0)
        .to("[data-arm]", { x: "-30vw" }, 0);
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section ref={root} className={`${styles.hero} on-dark`}>
      <div className={styles.mark}>
        <svg viewBox="0 0 579 482" className={styles.ring} aria-hidden="true">
          <defs>
            <RingGradient id={gradient} />
            <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="-20" width="620" height="540">
              <path
                data-ring
                className={styles.draw}
                d={RING_CENTRE}
                pathLength={1}
                fill="none"
                stroke="#fff"
                strokeWidth={112}
              />
            </mask>
          </defs>
          <path d={RING_PATH} fill={`url(#${gradient})`} mask={`url(#${mask})`} />
        </svg>

        <h1 className={styles.title}>
          {rows.map((words, row) => (
            <span key={row} className={styles.row} data-row={row}>
              {words.map((word, index) => (
                <span
                  key={word}
                  className={styles.word}
                  style={{ "--i": row * 2 + index } as React.CSSProperties}
                >
                  <span className={styles.text}>{word}</span>{" "}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className={styles.arm} data-arm>
          <Magnetic className={styles.magnet} strength={0.22}>
            <Link href="/contact" className={styles.cta}>
              <span>Start a project</span>
            </Link>
          </Magnetic>
        </div>
      </div>

      <div className={styles.copy} data-copy>
        <p>
          The Web Labs is a web studio. We design and code marketing sites, online shops and
          web apps, and we keep tuning until they feel good to press.
        </p>
        <Link href="#lab" className={styles.more}>
          Press some buttons
        </Link>
      </div>
    </section>
  );
}
