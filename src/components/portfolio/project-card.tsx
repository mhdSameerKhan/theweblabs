"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/content/projects";
import { getService } from "@/content/services";
import { useEnter } from "@/lib/use-enter";
import { Cover } from "./covers";
import styles from "./project-card.module.css";
import { SaveButton } from "./save-button";

type Props = {
  project: Project;
  /** Heading level, so the card fits the outline of the page it sits on. */
  heading: "h2" | "h3";
};

/**
 * Skeleton handoff. The card arrives as plain blocks the size of its content, and each block
 * gives way to the real thing.
 */
export function ProjectCard({ project, heading: Heading }: Props) {
  const card = useRef<HTMLElement>(null);
  useEnter(card);

  return (
    <article ref={card} className={styles.card} data-state="wait" data-cover-host>
      <div className={styles.media}>
        <Cover project={project} />
      </div>
      <div className={styles.text}>
        <Heading>
          <Link href={`/portfolio/${project.slug}`}>
            <span className={styles.line}>{project.name}</span>
          </Link>
        </Heading>
        <p>
          <span className={styles.line}>{project.title}</span>
        </p>
        <ul className={styles.tags}>
          <li>{getService(project.service).name}</li>
          <li>{project.industry}</li>
          {project.concept && <li>Concept</li>}
        </ul>
      </div>
      <div className={styles.save}>
        <SaveButton project={project} />
      </div>
    </article>
  );
}
