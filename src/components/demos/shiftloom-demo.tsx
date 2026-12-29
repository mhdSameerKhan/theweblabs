"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { springs } from "@/lib/springs";
import { ProgressButton, type ProgressState } from "../progress-button";
import styles from "./demos.module.css";

const OPENS = 6;
const CLOSES = 22;
const RATE = 15;

const shifts = [
  { role: "Kitchen", from: 6, to: 14, name: "Maya", open: false },
  { role: "Counter", from: 8, to: 16, name: "Tom", open: false },
  { role: "Floor", from: 11, to: 19, name: "Ines", open: true },
  { role: "Closing", from: 14, to: 22, name: "Omar", open: true },
];

/** Tap an open shift and someone rushes in from the left, like the bars in the logo. */
export function ShiftloomDemo() {
  const [filled, setFilled] = useState<string[]>([]);
  const [state, setState] = useState<ProgressState>("idle");
  const list = useRef<HTMLUListElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const isFilled = (shift: (typeof shifts)[number]) => !shift.open || filled.includes(shift.role);
  const open = shifts.filter((shift) => !isFilled(shift)).length;
  const wages = shifts
    .filter(isFilled)
    .reduce((sum, shift) => sum + (shift.to - shift.from) * RATE, 0);

  function toggle(role: string) {
    setFilled((list) => (list.includes(role) ? list.filter((item) => item !== role) : [...list, role]));
  }

  function publish() {
    // Not ready yet: point at the shifts that still need someone.
    if (open > 0) {
      list.current?.querySelectorAll("[aria-pressed='false']").forEach((shift) =>
        shift.animate(
          { transform: ["none", "translateX(-7px)", "translateX(7px)", "translateX(-4px)", "none"] },
          420,
        ),
      );
      return;
    }
    setState("busy");
    timers.current = [
      setTimeout(() => setState("done"), 1100),
      setTimeout(() => setState("idle"), 3200),
    ];
  }

  return (
    <div className={`${styles.demo} ${styles.rota}`}>
      <div className={styles.head}>
        <p className={styles.title}>Saturday</p>
        <p aria-live="polite">
          {open === 0 ? "Fully staffed" : `${open} open ${open === 1 ? "shift" : "shifts"}`}
        </p>
      </div>
      <div className={styles.hours} aria-hidden="true">
        {[6, 10, 14, 18, 22].map((hour) => (
          <span key={hour}>{hour}</span>
        ))}
      </div>
      <ul ref={list} className={styles.shifts}>
        {shifts.map((shift) => {
          const place = {
            left: `${((shift.from - OPENS) / (CLOSES - OPENS)) * 100}%`,
            width: `${((shift.to - shift.from) / (CLOSES - OPENS)) * 100}%`,
          };
          const on = isFilled(shift);
          return (
            <li key={shift.role}>
              {shift.role}
              <span className={styles.track}>
                {shift.open ? (
                  <button
                    type="button"
                    className={styles.shift}
                    style={place}
                    aria-pressed={on}
                    aria-label={`${shift.role}, ${shift.from}:00 to ${shift.to}:00, ${shift.name}`}
                    onClick={() => toggle(shift.role)}
                  >
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.i
                          className={styles.shiftFill}
                          initial={{ x: "-101%" }}
                          animate={{ x: 0 }}
                          transition={springs.panel}
                        />
                      )}
                    </AnimatePresence>
                    {on ? shift.name : "Open"}
                  </button>
                ) : (
                  <span className={styles.shift} style={place}>
                    {shift.name}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <div className={styles.foot}>
        <p>
          <strong>${wages}</strong>
          <span>of $500 in wages</span>
        </p>
        <ProgressButton
          state={state}
          label="Publish rota"
          busyLabel="Publishing"
          doneLabel="Published"
          onClick={publish}
        />
      </div>
    </div>
  );
}
