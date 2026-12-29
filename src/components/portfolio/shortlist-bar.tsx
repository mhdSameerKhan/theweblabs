"use client";

import { AnimatePresence, motion } from "motion/react";
import { getProject } from "@/content/projects";
import { clearSaved, useShortlist } from "@/lib/shortlist";
import { springs } from "@/lib/springs";
import { ButtonLink } from "../button-link";
import { HoldButton } from "../hold-button";
import styles from "./shortlist-bar.module.css";

/**
 * Follows the visitor along the bottom of the page once a project is saved. The slot keeps
 * its height while empty, so the page never jumps.
 */
export function ShortlistBar() {
  const saved = useShortlist();
  const names = saved.flatMap((slug) => getProject(slug)?.name ?? []);

  return (
    <div className={styles.slot}>
      <AnimatePresence>
        {names.length > 0 && (
          <motion.div
            className={`${styles.bar} on-dark`}
            role="region"
            aria-label="Saved projects"
            initial={{ y: 120, scale: 0.7 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 120, scale: 0.7, transition: { duration: 0.35, delay: 0.25 } }}
            transition={springs.panel}
          >
            <p>
              <motion.b
                key={names.length}
                initial={{ scale: 1.7 }}
                animate={{ scale: 1 }}
                transition={springs.bounce}
              >
                {names.length}
              </motion.b>
              <span>{names.join(", ")}</span>
            </p>
            <div className={styles.actions}>
              <HoldButton label="Hold to clear" doneLabel="Cleared" onConfirm={clearSaved} />
              <ButtonLink href="/contact">Ask about these</ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
