"use client";

import { useRef } from "react";
import { useEnter } from "@/lib/use-enter";
import styles from "./handoff.module.css";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  children: string;
  className?: string;
  /** "load" plays at once, "view" waits until the text scrolls in. */
  play?: "load" | "view";
  id?: string;
};

/**
 * Skeleton handoff. Each word arrives as a rounded bar at x-height, the same shape
 * as the bars in the logo, and the bar gives way to the word.
 */
export function Handoff({ as: Tag = "h2", children, className, play = "view", id }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEnter(ref, play === "view");

  return (
    <Tag
      ref={ref}
      id={id}
      className={`${styles.root} ${className ?? ""}`}
      data-state={play === "load" ? "in" : "wait"}
    >
      {children.split(" ").map((word, index) => (
        <span key={index}>
          <span className={styles.word} style={{ "--i": index } as React.CSSProperties}>
            <span className={styles.text}>{word}</span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
