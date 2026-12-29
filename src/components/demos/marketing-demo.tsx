"use client";

import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useReducedMotion } from "@/lib/motion-preference";
import { Kite } from "../kite";
import styles from "./demos.module.css";

/** Moving the pointer makes wind: the kites lean with its speed. */
export function MarketingDemo() {
  const reduced = useReducedMotion();
  const pointer = useMotionValue(0);
  const speed = useVelocity(pointer);
  const wind = useSpring(useTransform(speed, [-1600, 1600], [-34, 34]), {
    stiffness: 60,
    damping: 7,
  });
  const drift = useTransform(wind, [-34, 34], [-50, 50]);
  const lean = useTransform(wind, (value) => value * 0.6);
  const slowDrift = useTransform(drift, (value) => value * 0.5);

  return (
    <div
      className={`${styles.demo} ${styles.marketing}`}
      onPointerMove={(event) => !reduced && pointer.set(event.clientX)}
    >
      <div className={styles.siteNav}>
        <strong>Gust</strong>
        <span>Kites</span>
        <span>Repairs</span>
        <span>Find us</span>
      </div>
      <p className={styles.siteTitle}>Kites that fly in a light wind</p>
      <span className={styles.siteButton}>See the kites</span>
      <motion.div className={styles.kiteA} style={{ rotate: wind, x: drift }}>
        <Kite kind="delta" colors={["var(--kite-red)", "var(--kite-yellow)", "var(--kite-blue)"]} />
      </motion.div>
      <motion.div className={styles.kiteB} style={{ rotate: lean, x: slowDrift }}>
        <Kite kind="diamond" colors={["var(--white)", "var(--kite-blue)", "var(--kite-red)"]} />
      </motion.div>
    </div>
  );
}
