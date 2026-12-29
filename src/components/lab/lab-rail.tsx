"use client";

import { motion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { springs } from "@/lib/springs";
import { Handoff } from "../handoff";
import { specimens } from "./catalogue";
import styles from "./lab-rail.module.css";
import { SpecimenTile } from "./specimen-tile";

const picks = ["heart", "hold", "dial", "progress", "tilt", "skeleton", "toggle"];
const shown = picks.flatMap((id) => specimens.filter((item) => item.id === id));

/** A row you can scroll or step through. Tiles lean into the direction of travel. */
export function LabRail() {
  const rail = useRef<HTMLUListElement>(null);
  const { scrollX } = useScroll({ container: rail });
  const lean = useSpring(
    useTransform(useVelocity(scrollX), [-2600, 2600], [-9, 9]),
    springs.tilt,
  );

  function move(direction: 1 | -1) {
    const list = rail.current;
    const tile = list?.firstElementChild;
    if (!list || !(tile instanceof HTMLElement)) return;
    list.scrollBy({ left: direction * (tile.offsetWidth + 24), behavior: "smooth" });
  }

  return (
    <section id="lab" className={`${styles.section} on-dark`}>
      <div className={styles.head}>
        <Handoff className={styles.title}>From the lab</Handoff>
        <div className={styles.intro}>
          <p>Small working parts for buttons, menus and waiting. Press, hold and drag them.</p>
          <div className={styles.arrows}>
            <button type="button" onClick={() => move(-1)} aria-label="Previous">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5m6-6-6 6 6 6" />
              </svg>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ul ref={rail} className={styles.rail}>
        {shown.map((specimen) => (
          <motion.li key={specimen.id} style={{ skewX: lean }}>
            <SpecimenTile specimen={specimen} heading="h3" />
          </motion.li>
        ))}
        <li className={styles.last}>
          <Link href="/lab">
            <span>Open the lab</span>
            <small>{specimens.length} parts, with their settings</small>
          </Link>
        </li>
      </ul>
    </section>
  );
}
