"use client";

import { motion } from "motion/react";
import { useId, useRef, useState } from "react";
import { springs } from "@/lib/springs";
import styles from "./search-expand.module.css";

type Props = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  width?: number;
};

/** A round button that opens into a field, and closes again if left empty. */
export function SearchExpand({ label, placeholder, value, onChange, width = 280 }: Props) {
  const [focused, setFocused] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const open = focused || value !== "";

  return (
    <motion.div
      className={styles.search}
      data-open={open}
      initial={false}
      animate={{ width: open ? width : 54 }}
      transition={springs.panel}
      onClick={() => input.current?.focus()}
    >
      <label htmlFor={id} className={styles.icon}>
        <span className="sr-only">{label}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="m15.5 15.5 4.5 4.5" />
        </svg>
      </label>
      <input
        ref={input}
        id={id}
        type="search"
        autoComplete="off"
        placeholder={open ? placeholder : ""}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          onChange("");
          event.currentTarget.blur();
        }}
      />
    </motion.div>
  );
}
