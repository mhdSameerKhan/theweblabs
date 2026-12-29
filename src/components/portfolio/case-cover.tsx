"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Project } from "@/content/projects";
import { useEnter } from "@/lib/use-enter";
import styles from "./case-cover.module.css";
import { Cover } from "./covers";

/** The cover opens out to the edges of the screen as it is scrolled into place. */
export function CaseCover({ project }: { project: Project }) {
  const box = useRef<HTMLDivElement>(null);
  useEnter(box);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "start start"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0.35, 1],
    ["inset(0% 4.4% 0% 4.4% round 52px)", "inset(0% 0% 0% 0% round 0px)"],
  );

  return (
    <div ref={box} className={styles.wrap} data-state="wait" data-cover-host>
      <motion.div className={styles.cover} style={{ clipPath }}>
        <Cover project={project} />
      </motion.div>
    </div>
  );
}
