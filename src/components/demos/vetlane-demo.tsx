"use client";

import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { springs } from "@/lib/springs";
import { PillTabs } from "../pill-tabs";
import { ProgressButton, type ProgressState } from "../progress-button";
import styles from "./demos.module.css";

type Day = "Mon" | "Tue" | "Wed";

const days: { value: Day; label: string }[] = [
  { value: "Mon", label: "Mon 14" },
  { value: "Tue", label: "Tue 15" },
  { value: "Wed", label: "Wed 16" },
];
const times = ["09:00", "09:30", "11:00", "14:30", "16:00", "17:30"];
const taken: Record<Day, string[]> = {
  Mon: ["09:00", "11:00", "16:00"],
  Tue: ["09:30", "17:30"],
  Wed: ["09:00", "09:30", "14:30"],
};

const firstFree = (day: Day) => times.find((time) => !taken[day].includes(time)) ?? times[0];

export function VetlaneDemo() {
  const [day, setDay] = useState<Day>("Tue");
  const [time, setTime] = useState("14:30");
  const [state, setState] = useState<ProgressState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();

  useEffect(() => () => clearTimeout(timer.current), []);

  function choose(nextDay: Day, nextTime: string) {
    clearTimeout(timer.current);
    setState("idle");
    setDay(nextDay);
    setTime(taken[nextDay].includes(nextTime) ? firstFree(nextDay) : nextTime);
  }

  return (
    <div className={`${styles.demo} ${styles.vet}`}>
      <div className={styles.phone}>
        <div className={styles.pet}>
          <svg viewBox="0 0 60 60" aria-hidden="true">
            <g fill="var(--ink)">
              <ellipse cx="17" cy="27" rx="4.6" ry="6" />
              <ellipse cx="25.5" cy="19" rx="4.6" ry="6.4" />
              <ellipse cx="34.5" cy="19" rx="4.6" ry="6.4" />
              <ellipse cx="43" cy="27" rx="4.6" ry="6" />
              <path d="M30 29C23 29 18 37 19 42C20 46.5 25 46 30 46S40 46.5 41 42C42 37 37 29 30 29Z" />
            </g>
          </svg>
          <p>
            <strong>Biscuit</strong>
            Yearly check-up
          </p>
        </div>
        <PillTabs label="Day" options={days} value={day} onChange={(value) => choose(value, time)} />
        <div className={styles.slots} role="group" aria-label="Time">
          {times.map((slot) => (
            <button
              key={slot}
              type="button"
              aria-pressed={slot === time}
              disabled={taken[day].includes(slot)}
              onClick={() => choose(day, slot)}
            >
              {slot === time && (
                <motion.span
                  layoutId={`${id}-slot`}
                  className={styles.slotPill}
                  transition={springs.snap}
                />
              )}
              {slot}
            </button>
          ))}
        </div>
        <ProgressButton
          state={state}
          label={`Book ${day}, ${time}`}
          busyLabel="Booking"
          doneLabel="Booked"
          onClick={() => {
            setState("busy");
            timer.current = setTimeout(() => setState("done"), 1200);
          }}
        />
      </div>
    </div>
  );
}
