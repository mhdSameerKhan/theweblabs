"use client";

import type { Project } from "@/content/projects";
import { setSaved, useShortlist } from "@/lib/shortlist";
import { LiquidHeart } from "../liquid-heart";
import styles from "./save-button.module.css";

/** The heart keeps a project on the visitor's list, which the contact form picks up. */
export function SaveButton({ project, size = 50 }: { project: Project; size?: number }) {
  const saved = useShortlist().includes(project.slug);
  return (
    <LiquidHeart
      label={`Save ${project.name}`}
      size={size}
      className={styles.save}
      liked={saved}
      onChange={(on) => setSaved(project.slug, on)}
    />
  );
}
