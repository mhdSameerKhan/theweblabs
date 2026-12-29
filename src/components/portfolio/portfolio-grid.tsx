"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projects } from "@/content/projects";
import { getService, type ServiceId, services } from "@/content/services";
import { PillTabs } from "../pill-tabs";
import { SearchExpand } from "../search-expand";
import styles from "./portfolio-grid.module.css";
import { ProjectCard } from "./project-card";
import { ShortlistBar } from "./shortlist-bar";

const filters: { value: ServiceId | "all"; label: string }[] = [
  { value: "all", label: "All" },
  ...services
    .filter((service) => projects.some((project) => project.service === service.id))
    .map((service) => ({ value: service.id, label: service.short })),
];

export function PortfolioGrid() {
  const [service, setService] = useState<ServiceId | "all">("all");
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();

  const shown = projects.filter(
    (project) =>
      (service === "all" || project.service === service) &&
      [
        project.name,
        project.title,
        project.summary,
        project.industry,
        getService(project.service).name,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase()
        .includes(words),
  );

  return (
    <section className={styles.section} aria-label="Projects">
      <div className={styles.bar}>
        <PillTabs label="Filter by service" options={filters} value={service} onChange={setService} />
        <SearchExpand
          label="Search projects"
          placeholder="Try “React” or “retail”"
          value={query}
          onChange={setQuery}
        />
      </div>
      <p className="sr-only" role="status">
        {shown.length} of {projects.length} projects shown
      </p>

      <ul className={styles.grid}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project) => (
            <motion.li
              key={project.slug}
              layout="position"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              <ProjectCard project={project} heading="h2" />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {shown.length === 0 && (
        <div className={styles.empty}>
          <p>No project matches {words ? `“${query.trim()}”` : "that filter"}.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setService("all");
            }}
          >
            Show all projects
          </button>
        </div>
      )}

      <ShortlistBar />
    </section>
  );
}
