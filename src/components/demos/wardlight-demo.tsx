"use client";

import { useState } from "react";
import styles from "./demos.module.css";

const checks = [
  ["Backup", "Restored to a test copy at 04:00"],
  ["Sign-in", "Test nurse logged in"],
  ["Certificate", "Valid for 64 days"],
  ["Bed counts", "Match on every ward"],
];

/** Skeleton handoff: every row waits as bars, then the result replaces them. */
export function WardlightDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className={`${styles.demo} ${styles.ward} on-dark`}>
      <div className={styles.head}>
        <p className={styles.title}>Nightly checks</p>
        <button type="button" className={styles.rerun} onClick={() => setRun(run + 1)}>
          Run again
        </button>
      </div>
      <ul key={run} className={styles.checks}>
        {checks.map(([name, result], index) => (
          <li key={name} style={{ "--i": index } as React.CSSProperties}>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="14" pathLength={1} />
              <path d="m10 16.5 4.2 4.2 8-9" pathLength={1} />
            </svg>
            <span className={styles.line}>
              <strong>{name}</strong>
            </span>
            <span className={styles.line}>
              <span>{result}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
