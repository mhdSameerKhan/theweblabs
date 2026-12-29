"use client";

import { useRef } from "react";
import { stack } from "@/content/company";
import { useEnter } from "@/lib/use-enter";
import { Handoff } from "./handoff";
import styles from "./stack-bars.module.css";

/** The technology stack as an actual stack: bars rush in and settle, like the logo. */
export function StackBars() {
  const list = useRef<HTMLDListElement>(null);
  useEnter(list);

  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <Handoff className={styles.title}>What it runs on</Handoff>
        <p>Common tools with long support, so another team can pick the code up later.</p>
      </div>
      <dl ref={list} className={styles.stack} data-state="wait">
        {stack.map(({ layer, tools }, index) => (
          <div key={layer} style={{ "--i": index } as React.CSSProperties}>
            <dt>{layer}</dt>
            {tools.map((tool) => (
              <dd key={tool}>{tool}</dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}
