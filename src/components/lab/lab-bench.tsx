"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PillTabs } from "../pill-tabs";
import { SearchExpand } from "../search-expand";
import { type Kind, specimens } from "./catalogue";
import styles from "./lab-bench.module.css";
import { SpecimenTile } from "./specimen-tile";

const filters: { value: Kind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "control", label: "Buttons and dials" },
  { value: "finding", label: "Finding things" },
  { value: "waiting", label: "Waiting" },
  { value: "play", label: "Play" },
];

export function LabBench() {
  const [kind, setKind] = useState<Kind | "all">("all");
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();

  const shown = specimens.filter(
    (item) =>
      (kind === "all" || item.kind === kind) &&
      `${item.name} ${item.note}`.toLowerCase().includes(words),
  );

  return (
    <section className={styles.section} aria-label="Parts">
      <div className={styles.bar}>
        <PillTabs label="Filter parts" options={filters} value={kind} onChange={setKind} />
        <SearchExpand
          label="Search parts"
          placeholder="Try “hold” or “logo”"
          value={query}
          onChange={setQuery}
        />
      </div>
      <p className="sr-only" role="status">
        {shown.length} of {specimens.length} parts shown
      </p>

      <ul className={styles.grid}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((specimen) => (
            <motion.li
              key={specimen.id}
              layout="position"
              data-span={specimen.span}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              <SpecimenTile specimen={specimen} heading="h2" detailed />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {shown.length === 0 && (
        <div className={styles.empty}>
          <p>Nothing here matches {words ? `“${query.trim()}”` : "that filter"}.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setKind("all");
            }}
          >
            Show all parts
          </button>
        </div>
      )}
    </section>
  );
}
