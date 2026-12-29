"use client";

import { motion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { projects } from "@/content/projects";
import { springs } from "@/lib/springs";
import { Handoff } from "../handoff";
import { ProjectCard } from "./project-card";
import styles from "./project-rail.module.css";

/** A row you can scroll or step through. Cards lean into the direction of travel. */
export function ProjectRail() {
  const rail = useRef<HTMLUListElement>(null);
  const { scrollX } = useScroll({ container: rail });
  const lean = useSpring(
    useTransform(useVelocity(scrollX), [-2600, 2600], [-9, 9]),
    springs.tilt,
  );

  function move(direction: 1 | -1) {
    const list = rail.current;
    const card = list?.firstElementChild;
    if (!list || !(card instanceof HTMLElement)) return;
    list.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  }

  return (
    <section className={`${styles.section} on-dark`}>
      <div className={styles.head}>
        <Handoff className={styles.title}>Portfolio</Handoff>
        <div className={styles.intro}>
          <p>SaaS products, internal systems, apps and sites. Save the ones close to your idea.</p>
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
        {projects.slice(0, 6).map((project) => (
          <motion.li key={project.slug} style={{ skewX: lean }}>
            <ProjectCard project={project} heading="h3" />
          </motion.li>
        ))}
        <li className={styles.last}>
          <Link href="/portfolio">
            <span>See the full portfolio</span>
            <small>{projects.length} projects</small>
          </Link>
        </li>
      </ul>
    </section>
  );
}
