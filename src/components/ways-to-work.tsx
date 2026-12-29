"use client";

import Link from "next/link";
import { useRef } from "react";
import { type WayToWork, waysToWork } from "@/content/company";
import { useEnter } from "@/lib/use-enter";
import { Handoff } from "./handoff";
import styles from "./ways-to-work.module.css";

/** Each row draws a year: one run, a run that keeps going, or a little every month. */
const runs: Record<WayToWork["shape"], { from: number; to: number }[]> = {
  project: [{ from: 0, to: 4 }],
  team: [{ from: 0, to: 12 }],
  support: Array.from({ length: 12 }, (_, month) => ({ from: month, to: month + 0.36 })),
};

export function WaysToWork() {
  return (
    <section className={`${styles.section} on-dark`}>
      <Handoff className={styles.title}>Three ways to hire us</Handoff>
      <ul className={styles.list}>
        {waysToWork.map((way) => (
          <Way key={way.name} way={way} />
        ))}
      </ul>
      <Link href="/contact" className={styles.link}>
        Not sure which one fits? Tell us about the work.
      </Link>
    </section>
  );
}

function Way({ way }: { way: WayToWork }) {
  const row = useRef<HTMLLIElement>(null);
  useEnter(row);

  return (
    <li ref={row} data-state="wait">
      <h3>{way.name}</h3>
      <div className={styles.text}>
        <p>{way.text}</p>
        <p>
          <strong>Good when:</strong> {way.goodWhen}
        </p>
      </div>
      <div className={styles.year} data-shape={way.shape} aria-hidden="true">
        {runs[way.shape].map((run, index) => (
          <i
            key={index}
            style={
              {
                "--i": index,
                left: `${(run.from / 12) * 100}%`,
                width: `${((run.to - run.from) / 12) * 100}%`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </li>
  );
}
