"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { springs } from "@/lib/springs";
import buttonStyles from "../button.module.css";
import { HoldButton } from "../hold-button";
import { Kite } from "../kite";
import { LiquidHeart } from "../liquid-heart";
import { LogoMark, RING_CENTRE, RING_PATH, RingGradient } from "../logo";
import { Magnetic } from "../magnetic";
import { PillTabs } from "../pill-tabs";
import { ProgressButton, type ProgressState } from "../progress-button";
import { SearchExpand } from "../search-expand";
import { StretchText } from "../stretch-text";
import { Toggle } from "../toggle";
import styles from "./specimens.module.css";

export function ToggleSpecimen() {
  const [on, setOn] = useState(true);
  return (
    <div className={styles.bigToggle}>
      <Toggle label="Toggle" hideLabel checked={on} onChange={setOn} />
    </div>
  );
}

export function HoldSpecimen() {
  return <HoldButton label="Hold to delete" doneLabel="Deleted" />;
}

export function MagneticSpecimen() {
  return (
    <Magnetic strength={0.45}>
      <button type="button" className={`${buttonStyles.button} ${buttonStyles.ink}`}>
        Come closer
      </button>
    </Magnetic>
  );
}

const periods = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
] as const;

export function TabsSpecimen() {
  const [period, setPeriod] = useState<(typeof periods)[number]["value"]>("day");
  return <PillTabs label="Period" options={periods} value={period} onChange={setPeriod} />;
}

export function SkeletonSpecimen() {
  const [run, setRun] = useState(0);
  return (
    <div className={styles.skeleton}>
      <div key={run} className={styles.card}>
        <span className={styles.avatar}>
          <Kite kind="delta" colors={["var(--kite-red)", "var(--kite-yellow)", "var(--kite-blue)"]} />
        </span>
        <span className={styles.bone}>
          <b>Delta kite</b>
        </span>
        <span className={styles.bone}>
          <span>Flies from 4 mph</span>
        </span>
      </div>
      <button type="button" className={styles.quiet} onClick={() => setRun(run + 1)}>
        Load again
      </button>
    </div>
  );
}

export function ProgressSpecimen() {
  const [state, setState] = useState<ProgressState>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <ProgressButton
      state={state}
      label="Upload photos"
      busyLabel="Uploading"
      doneLabel="Uploaded"
      onClick={() => {
        setState("busy");
        timers.current = [
          setTimeout(() => setState("done"), 1800),
          setTimeout(() => setState("idle"), 3600),
        ];
      }}
    />
  );
}

const MENU = { width: 172, height: 158 };
const actions = ["Rename", "Duplicate", "Move"];

export function MenuSpecimen() {
  const [at, setAt] = useState<{ x: number; y: number; left: number; top: number } | null>(null);

  function open(event: React.MouseEvent<HTMLButtonElement>) {
    if (at) {
      setAt(null);
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const fromKeyboard = event.detail === 0;
    const x = fromKeyboard ? box.width / 2 : event.clientX - box.left;
    const y = fromKeyboard ? box.height / 3 : event.clientY - box.top;
    setAt({
      x,
      y,
      left: Math.max(8, Math.min(x, box.width - MENU.width - 8)),
      top: Math.max(8, Math.min(y, box.height - MENU.height - 8)),
    });
  }

  return (
    <div
      className={styles.pad}
      onKeyDown={(event) => event.key === "Escape" && setAt(null)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setAt(null)}
    >
      <button type="button" className={styles.padButton} aria-expanded={at !== null} onClick={open}>
        Press anywhere
      </button>
      <AnimatePresence>
        {at && (
          <motion.ul
            className={styles.menu}
            style={{
              ...MENU,
              left: at.left,
              top: at.top,
              transformOrigin: `${at.x - at.left}px ${at.y - at.top}px`,
            }}
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.12 } }}
            transition={springs.panel}
          >
            {actions.map((action) => (
              <li key={action}>
                <button type="button" onClick={() => setAt(null)}>
                  {action}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SearchSpecimen() {
  const [query, setQuery] = useState("");
  return (
    <SearchExpand
      label="Search kites"
      placeholder="Search kites"
      value={query}
      onChange={setQuery}
      width={240}
    />
  );
}

export function TiltSpecimen() {
  const x = useMotionValue(0);
  const tilt = useSpring(useTransform(useVelocity(x), [-1800, 1800], [-28, 28]), springs.tilt);

  return (
    <motion.div
      className={styles.tilt}
      drag
      dragSnapToOrigin
      dragElastic={0.5}
      dragConstraints={{ left: -70, right: 70, top: -30, bottom: 30 }}
      whileDrag={{ scale: 1.06 }}
      style={{ x, rotate: tilt }}
    >
      <Kite kind="ray" colors={["var(--kite-yellow)", "var(--kite-red)", "var(--white)"]} />
    </motion.div>
  );
}

export function HeartSpecimen() {
  return <LiquidHeart label="Like" size={132} />;
}

/** Share of the ring's stroke taken up by the straight arm, before the dial starts. */
const ARM = 0.165;
const START_ANGLE = 148;
const SWEEP = 273;

export function DialSpecimen() {
  const [value, setValue] = useState(60);
  const drawn = useSpring(value, { stiffness: 320, damping: 30 });
  const pathLength = useTransform(drawn, (v) => ARM + (v / 100) * (1 - ARM));
  const gradient = useId();
  const mask = useId();

  useEffect(() => drawn.set(value), [value, drawn]);

  function turn(event: React.PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (box.left + (box.width * 331) / 579);
    const dy = event.clientY - (box.top + (box.height * 238) / 482);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const travelled = (START_ANGLE - angle + 360) % 360;
    // The gap on the left belongs to whichever end is nearer.
    const clamped = travelled > (360 + SWEEP) / 2 ? 0 : Math.min(travelled, SWEEP);
    setValue(Math.round((clamped / SWEEP) * 100));
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const change = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[event.key];
    if (!change) return;
    event.preventDefault();
    setValue((current) => Math.max(0, Math.min(100, current + change)));
  }

  return (
    <div
      className={styles.dial}
      role="slider"
      tabIndex={0}
      aria-label="Volume"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        turn(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) turn(event);
      }}
    >
      <svg viewBox="0 0 579 482" aria-hidden="true">
        <defs>
          <RingGradient id={gradient} />
          <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="-20" width="620" height="540">
            <motion.path
              d={RING_CENTRE}
              fill="none"
              stroke="#fff"
              strokeWidth={112}
              style={{ pathLength }}
            />
          </mask>
        </defs>
        <path d={RING_PATH} fill="rgb(255 255 255 / 0.12)" />
        <path d={RING_PATH} fill={`url(#${gradient})`} mask={`url(#${mask})`} />
      </svg>
      <output>{value}</output>
    </div>
  );
}

export function StretchSpecimen() {
  return <StretchText text="elastic" className={styles.stretch} />;
}

export function RushSpecimen() {
  const [run, setRun] = useState(0);
  return (
    <button
      type="button"
      className={styles.rush}
      aria-label="Replay the logo"
      onClick={() => setRun(run + 1)}
    >
      <LogoMark key={run} />
    </button>
  );
}
