import Link from "next/link";
import type { Project } from "@/content/projects";
import styles from "./next-project.module.css";

export function NextProject({ project }: { project: Project }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={styles.next}>
      <span>Next project</span>
      <strong>{project.name}</strong>
      <span>{project.title}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 12h15m-7-7 7 7-7 7" />
      </svg>
    </Link>
  );
}
