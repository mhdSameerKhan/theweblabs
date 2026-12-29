"use client";

import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { Kite } from "../kite";
import { LogoMark } from "../logo";
import styles from "./covers.module.css";

/**
 * Drawn covers, one per sample project. Each fills its box and crops from the edges, so the
 * important parts sit inside x 60 to 740 and y 110 to 490.
 *
 * Parts marked "live" move while the card is hovered, or once it is on screen on a phone.
 */
const drawn: Record<string, React.ComponentType> = {
  shiftloom: Shiftloom,
  dockfold: Dockfold,
  vetlane: Vetlane,
  paperlift: Paperlift,
  galewick: Galewick,
  keyhollow: Keyhollow,
  loopride: Loopride,
  wardlight: Wardlight,
};

/** A photo wins over a drawing. A project with neither gets the logo. */
export function Cover({ project }: { project: Project }) {
  const Drawing = drawn[project.slug];
  return (
    <div className={styles.cover} data-tone={project.tone} aria-hidden="true">
      {project.image ? (
        <Image src={project.image} alt="" fill sizes="(max-width: 899px) 100vw, 60vw" />
      ) : Drawing ? (
        <Drawing />
      ) : (
        <LogoMark className={styles.fallback} />
      )}
    </div>
  );
}

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={styles.scene}>
      {children}
    </svg>
  );
}

const order = (index: number) => ({ "--i": index }) as React.CSSProperties;

const shifts = [
  { x: 190, row: 0, width: 260, fill: "var(--ink)" },
  { x: 540, row: 0, width: 140, fill: "var(--green)" },
  { x: 260, row: 1, width: 280, fill: "var(--kite-blue)" },
  { x: 190, row: 2, width: 130, fill: "var(--kite-red)" },
  { x: 330, row: 3, width: 350, fill: "var(--green)" },
];

function Shiftloom() {
  return (
    <Scene>
      <rect x="84" y="112" width="632" height="376" rx="44" fill="var(--white)" />
      {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
        <text key={index} x={214 + index * 70} y="162" className={styles.small}>
          {day}
        </text>
      ))}
      {["var(--kite-yellow)", "var(--kite-sky)", "var(--leaf)", "var(--kite-red)"].map(
        (fill, row) => (
          <circle key={fill} cx="142" cy={206 + row * 70} r="22" fill={fill} />
        ),
      )}
      {shifts.map((shift, index) => (
        <rect
          key={index}
          x={shift.x}
          y={184 + shift.row * 70}
          width={shift.width}
          height="44"
          rx="22"
          fill={shift.fill}
          className={styles.rush}
          style={order(index)}
        />
      ))}
      <rect
        x="402"
        y="326"
        width="206"
        height="40"
        rx="20"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeDasharray="10 9"
      />
      <rect
        x="400"
        y="324"
        width="210"
        height="44"
        rx="22"
        fill="var(--kite-blue)"
        className={styles.fillIn}
      />
    </Scene>
  );
}

const trucks = [
  { bay: 0, trailer: "var(--white)", load: "var(--green)", y: 0 },
  { bay: 1, trailer: "var(--leaf)", load: "var(--ink)", y: 26 },
  { bay: 2, trailer: "var(--kite-yellow)", load: "var(--ink)", y: 0 },
  { bay: 4, trailer: "var(--kite-sky)", load: "var(--kite-blue)", y: 12 },
];

function Truck({ trailer, load }: { trailer: string; load: string }) {
  return (
    <>
      <rect width="96" height="200" rx="16" fill={trailer} />
      {[0, 1, 2, 3, 4, 5].map((pallet) => (
        <rect
          key={pallet}
          x={14 + (pallet % 2) * 36}
          y={16 + Math.floor(pallet / 2) * 58}
          width="32"
          height="50"
          rx="7"
          fill={load}
        />
      ))}
      <rect x="4" y="208" width="88" height="56" rx="18" fill={trailer} />
      <rect x="16" y="228" width="64" height="18" rx="8" fill="var(--ink)" />
    </>
  );
}

function Dockfold() {
  return (
    <Scene>
      {[0, 1, 2, 3, 4, 5].map((line) => (
        <path
          key={line}
          d={`M${62 + line * 135} 60V600`}
          stroke="rgb(255 255 255 / 0.28)"
          strokeWidth="5"
          strokeDasharray="22 18"
        />
      ))}
      {[4, 5, 6, 7, 8].map((bay, index) => (
        <text key={bay} x={129 + index * 135} y="166" className={styles.bay}>
          {`0${bay}`}
        </text>
      ))}
      {trucks.map((truck, index) => (
        <g key={truck.bay} transform={`translate(${81 + truck.bay * 135} ${200 + truck.y})`}>
          <g className={styles.drive} style={order(index)}>
            <Truck {...truck} />
          </g>
        </g>
      ))}
      <g transform="translate(486 200)">
        <g className={styles.arrive}>
          <Truck trailer="var(--white)" load="var(--kite-red)" />
        </g>
      </g>
    </Scene>
  );
}

function Vetlane() {
  return (
    <Scene>
      <rect x="150" y="380" width="240" height="320" rx="110" fill="#f0b423" />
      <path
        d="M166 214C112 214 84 318 112 392C130 434 178 420 186 368L204 236Z"
        fill="var(--kite-red)"
      />
      <g className={styles.ear}>
        <path
          d="M374 214C428 214 456 318 428 392C410 434 362 420 354 368L336 236Z"
          fill="var(--kite-red)"
        />
      </g>
      <rect x="156" y="150" width="228" height="312" rx="112" fill="var(--kite-yellow)" />
      <circle cx="220" cy="288" r="15" fill="var(--ink)" />
      <circle cx="320" cy="288" r="15" fill="var(--ink)" />
      <path
        d="M246 400H294V442C294 474 246 474 246 442Z"
        fill="var(--kite-red)"
        className={styles.tongue}
      />
      <ellipse cx="270" cy="376" rx="80" ry="56" fill="var(--white)" />
      <ellipse cx="270" cy="346" rx="28" ry="19" fill="var(--ink)" />
      <path
        d="M270 362V388C262 406 238 406 230 392M270 388C278 406 302 406 310 392"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="8"
        strokeLinecap="round"
      />

      <rect x="478" y="72" width="236" height="460" rx="44" fill="var(--ink)" />
      <rect x="490" y="84" width="212" height="436" rx="34" fill="var(--white)" />
      <text x="516" y="156" className={styles.title}>
        Biscuit
      </text>
      <text x="516" y="186" className={styles.label}>
        Yearly check-up
      </text>
      {["14:00", "14:30", "15:00", "15:30"].map((time, index) => (
        <g key={time} className={styles.rush} style={order(index)}>
          <rect
            x="512"
            y={212 + index * 66}
            width="168"
            height="52"
            rx="26"
            fill={index === 1 ? "var(--leaf)" : "var(--mist)"}
          />
          <text x="596" y={246 + index * 66} className={styles.slot}>
            {time}
          </text>
        </g>
      ))}
    </Scene>
  );
}

const fields = [
  ["Supplier", "Moss and Reed"],
  ["Total", "$1,284.00"],
  ["Due", "14 March"],
];

function Paperlift() {
  return (
    <Scene>
      <g transform="rotate(-4 250 300)">
        <rect x="92" y="70" width="312" height="470" rx="28" fill="var(--white)" />
        <rect x="126" y="112" width="130" height="24" rx="12" fill="var(--ink)" />
        <circle cx="352" cy="124" r="22" fill="var(--kite-red)" />
        {[0, 1, 2, 3, 4].map((line) => (
          <g key={line} fill="#c9d8cf">
            <rect x="126" y={186 + line * 44} width={150 - (line % 3) * 26} height="16" rx="8" />
            <rect x="320" y={186 + line * 44} width="54" height="16" rx="8" />
          </g>
        ))}
        <rect x="126" y="424" width="92" height="22" rx="11" fill="var(--ink)" />
        <rect x="282" y="418" width="92" height="34" rx="17" fill="var(--leaf)" />
        <g className={styles.scan}>
          <rect x="74" y="150" width="348" height="78" rx="20" fill="var(--green)" opacity="0.18" />
          <rect x="74" y="222" width="348" height="8" rx="4" fill="var(--green)" />
        </g>
      </g>
      {fields.map(([name, value], index) => (
        <g key={name} className={styles.rush} style={order(index)}>
          <rect x="452" y={118 + index * 94} width="270" height="82" rx="26" fill="var(--white)" />
          <text x="478" y={150 + index * 94} className={styles.label}>
            {name}
          </text>
          <text x="478" y={181 + index * 94} className={styles.value}>
            {value}
          </text>
        </g>
      ))}
      <g className={styles.rush} style={order(3)}>
        <rect x="452" y="400" width="270" height="72" rx="36" fill="var(--ink)" />
        <path
          d="m482 437 10 10 20-23"
          fill="none"
          stroke="var(--leaf)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="528" y="443" className={styles.order}>
          Matches order
        </text>
      </g>
    </Scene>
  );
}

/** Moving the pointer makes wind: the kites lean with its speed. */
function Galewick() {
  const pointer = useMotionValue(0);
  const speed = useVelocity(pointer);
  const wind = useSpring(useTransform(speed, [-1600, 1600], [-34, 34]), {
    stiffness: 60,
    damping: 7,
  });
  const drift = useTransform(wind, [-34, 34], [-50, 50]);
  const lean = useTransform(wind, (value) => value * 0.6);
  const slowDrift = useTransform(drift, (value) => value * 0.5);

  return (
    <div className={styles.site} onPointerMove={(event) => pointer.set(event.clientX)}>
      <div className={styles.siteNav}>
        <strong>Galewick</strong>
        <span>Kites</span>
        <span>Repairs</span>
      </div>
      <p className={styles.siteTitle}>Kites that fly in a light wind</p>
      <motion.div className={styles.kiteA} style={{ rotate: wind, x: drift }}>
        <Kite kind="delta" colors={["var(--kite-red)", "var(--kite-yellow)", "var(--kite-blue)"]} />
      </motion.div>
      <motion.div className={styles.kiteB} style={{ rotate: lean, x: slowDrift }}>
        <Kite kind="diamond" colors={["var(--white)", "var(--kite-blue)", "var(--kite-red)"]} />
      </motion.div>
    </div>
  );
}

/** Flats that are empty until the card comes alive. */
const empty = new Set([2, 5, 11, 12, 18]);
const overdue = 9;

function Keyhollow() {
  return (
    <Scene>
      <rect x="30" y="292" width="176" height="400" rx="24" fill="#d63c1c" />
      <rect x="594" y="232" width="176" height="460" rx="24" fill="#d63c1c" />
      <rect x="212" y="84" width="376" height="620" rx="32" fill="var(--ink)" />
      {Array.from({ length: 20 }, (_, index) => {
        const x = 246 + (index % 4) * 80;
        const y = 120 + Math.floor(index / 4) * 88;
        return (
          <g key={index}>
            <rect
              x={x}
              y={y}
              width="68"
              height="68"
              rx="14"
              fill={
                empty.has(index) ? "#164a39" : index === overdue ? "var(--kite-red)" : "var(--kite-yellow)"
              }
            />
            {empty.has(index) && (
              <rect
                x={x}
                y={y}
                width="68"
                height="68"
                rx="14"
                fill="var(--kite-yellow)"
                className={styles.light}
                style={order(index)}
              />
            )}
          </g>
        );
      })}
    </Scene>
  );
}

const docks = [
  { x: 168, y: 402, free: 6 },
  { x: 300, y: 176, free: 11 },
  { x: 470, y: 446, free: 0 },
  { x: 676, y: 330, free: 3 },
];

function Loopride() {
  return (
    <Scene>
      <path d="M560 -20C520 120 640 200 610 330S690 520 660 640H840V-20Z" fill="#a9e6ff" />
      <g fill="none" stroke="#b9f3ad" strokeWidth="34" strokeLinecap="round">
        <path d="M-20 200H560" />
        <path d="M-20 430H820" />
        <path d="M168 -20V620" />
        <path d="M400 -20 300 176 470 446 520 620" />
        <path d="M470 446 820 260" />
      </g>
      <path
        d="M168 402V200H300L470 446L676 336"
        pathLength={1}
        fill="none"
        stroke="var(--kite-blue)"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.route}
      />
      {docks.map((dock, index) => (
        <g key={index} transform={`translate(${dock.x} ${dock.y})`}>
          <g className={styles.drop} style={order(index)}>
            <circle r="38" fill={dock.free ? "var(--ink)" : "var(--kite-red)"} />
            <text y="11" className={styles.dock} style={{ fill: dock.free ? "var(--white)" : "var(--ink)" }}>
              {dock.free}
            </text>
          </g>
        </g>
      ))}
      <g transform="translate(520 150)">
        <circle r="74" fill="var(--white)" />
        <g
          fill="none"
          stroke="var(--ink)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="-32" cy="16" r="20" />
          <circle cx="32" cy="16" r="20" />
          <path d="M-32 16-14-18H18L32 16M-14-18 0 16H-32M0 16 18-18M18-18 14-32H26M-22-30H-6" />
        </g>
      </g>
    </Scene>
  );
}

const beds = "taken,free,taken,taken,clean,free,taken,taken,free,taken,taken,clean,taken,free,taken";
/** Beds that change while the card is alive. */
const changing = new Set([2, 6, 12]);

function Wardlight() {
  return (
    <Scene>
      {beds.split(",").map((state, index) => {
        const x = 64 + (index % 5) * 136;
        const y = 118 + Math.floor(index / 5) * 126;
        const fill = { taken: "#17573f", free: "var(--leaf)", clean: "var(--kite-yellow)" }[state];
        return (
          <g key={index} transform={`translate(${x} ${y})`}>
            <g className={styles.drop} style={order(index % 5)}>
              <rect width="124" height="112" rx="24" fill={fill} />
              {changing.has(index) && (
                <rect
                  width="124"
                  height="112"
                  rx="24"
                  fill="var(--leaf)"
                  className={styles.light}
                  style={order(index)}
                />
              )}
              <g
                fill="none"
                stroke={state === "taken" && !changing.has(index) ? "#8fc7ad" : "var(--ink)"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={changing.has(index) ? styles.bed : undefined}
              >
                <path d="M30 36V82M30 68H94V82M94 68V58C94 52 90 48 84 48H56V68" />
                <circle cx="43" cy="52" r="5" />
              </g>
            </g>
          </g>
        );
      })}
    </Scene>
  );
}
