"use client";

import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useId } from "react";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { setReducedMotion, useReducedMotion } from "@/lib/motion-preference";
import styles from "./footer.module.css";
import { RING_CENTRE, RING_PATH, RingGradient } from "./logo";
import { useScrollApi } from "./motion-provider";
import { StretchText } from "./stretch-text";
import { Toggle } from "./toggle";

export function Footer() {
  const reduced = useReducedMotion();

  return (
    <footer className={`${styles.footer} on-dark`}>
      <div className={styles.top}>
        <nav className={styles.columns} aria-label="Footer">
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/services#${service.id}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <Link href="/#process">Process</Link>
            </li>
            <li>
              <Link href="/lab">Lab</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
          {(site.email || site.social.length > 0) && (
            <ul>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              {site.social.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          )}
        </nav>

        <div className={styles.controls}>
          <Toggle
            label="Page motion"
            checked={!reduced}
            onChange={(on) => setReducedMotion(!on)}
          />
          <BackToTop />
        </div>
      </div>

      <StretchText
        text="theweblabs"
        className={styles.wordmark}
        accent={[3, 6]}
        accentClassName={styles.accent}
      />
    </footer>
  );
}

/** The ring fills with page progress, and clicking it scrolls back up. */
function BackToTop() {
  const { toTop } = useScrollApi();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const gradient = useId();
  const mask = useId();

  return (
    <button type="button" className={styles.toTop} onClick={toTop}>
      <svg viewBox="128 -12 463 506" aria-hidden="true">
        <defs>
          <RingGradient id={gradient} />
          <mask id={mask} maskUnits="userSpaceOnUse" x="-12" y="-20" width="620" height="540">
            <motion.path
              d={RING_CENTRE}
              fill="none"
              stroke="#fff"
              strokeWidth={112}
              style={{ pathLength: progress }}
            />
          </mask>
        </defs>
        <path d={RING_PATH} fill="var(--bottle-raised)" />
        <path d={RING_PATH} fill={`url(#${gradient})`} mask={`url(#${mask})`} />
      </svg>
      Back to top
    </button>
  );
}
