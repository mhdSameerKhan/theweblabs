"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HoldButton } from "../hold-button";
import { ProgressButton } from "../progress-button";
import styles from "./demos.module.css";

type Phase = "waiting" | "reading" | "read" | "approved";

const fields = [
  ["Supplier", "Moss and Reed"],
  ["Total", "$1,284.00"],
  ["Due", "14 March"],
  ["Order", "4471, matches"],
];
const lines = [70, 92, 84, 96, 62, 88];

/** Fields wait as bars until the invoice has been read. Paying takes a press and hold. */
export function PaperliftDemo() {
  const [phase, setPhase] = useState<Phase>("waiting");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const known = phase === "read" || phase === "approved";

  return (
    <div className={`${styles.demo} ${styles.paperlift}`} data-phase={phase}>
      <div className={styles.desk}>
        <div className={styles.invoice} aria-hidden="true">
          <b>Invoice 208</b>
          {lines.map((width, index) => (
            <i key={index} style={{ "--w": `${width}%` } as React.CSSProperties} />
          ))}
          <span className={styles.beam} />
          <AnimatePresence>
            {phase === "approved" && (
              <motion.span
                className={styles.stamp}
                initial={{ x: "-50%", scale: 2.4, rotate: 8, opacity: 0 }}
                animate={{ x: "-50%", scale: 1, rotate: -9, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 24 }}
              >
                Approved
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <dl className={styles.fields} aria-live="polite">
          {fields.map(([name, value], index) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd style={{ "--i": index } as React.CSSProperties}>
                <span>{value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.decide}>
        <p>
          {
            {
              waiting: "One new invoice.",
              reading: "Finding the fields.",
              read: "Check it, then approve it.",
              approved: "In the next payment run.",
            }[phase]
          }
        </p>
        {known ? (
          phase === "read" ? (
            <HoldButton
              label="Hold to approve"
              doneLabel="Approved"
              onConfirm={() => setPhase("approved")}
            />
          ) : (
            <button type="button" className={styles.rerun} onClick={() => setPhase("waiting")}>
              Next invoice
            </button>
          )
        ) : (
          <ProgressButton
            state={phase === "reading" ? "busy" : "idle"}
            label="Read invoice"
            busyLabel="Reading"
            doneLabel="Read"
            onClick={() => {
              setPhase("reading");
              timer.current = setTimeout(() => setPhase("read"), 1700);
            }}
          />
        )}
      </div>
    </div>
  );
}
