import styles from "./kite.module.css";

export type KiteKind = "diamond" | "delta" | "ray";

const shapes: Record<KiteKind, { panels: [string, string][]; tail: string }> = {
  diamond: {
    panels: [
      ["M100 10 40 86H100Z", "var(--a)"],
      ["M100 10 160 86H100Z", "var(--b)"],
      ["M40 86H100V200Z", "var(--b)"],
      ["M160 86H100V200Z", "var(--c)"],
    ],
    tail: "M100 200C80 222 122 238 100 262S118 296 104 318",
  },
  delta: {
    panels: [
      ["M100 30 4 150 100 122Z", "var(--a)"],
      ["M100 30 196 150 100 122Z", "var(--b)"],
      ["M100 122 58 134 100 186Z", "var(--c)"],
      ["M100 122 142 134 100 186Z", "var(--a)"],
    ],
    tail: "M100 186C84 210 124 226 100 252S116 290 100 314",
  },
  ray: {
    panels: [
      ["M100 40C64 40 26 74 6 118C48 104 76 120 100 164Z", "var(--a)"],
      ["M100 40C136 40 174 74 194 118C152 104 124 120 100 164Z", "var(--b)"],
      ["M100 40C88 62 84 96 100 164C116 96 112 62 100 40Z", "var(--c)"],
    ],
    tail: "M100 164C92 200 114 224 100 258S108 296 100 320",
  },
};

type Props = {
  kind: KiteKind;
  colors: [string, string, string];
  className?: string;
};

export function Kite({ kind, colors: [a, b, c], className }: Props) {
  const shape = shapes[kind];
  return (
    <svg
      viewBox="0 0 200 324"
      className={`${styles.kite} ${className ?? ""}`}
      style={{ "--a": a, "--b": b, "--c": c } as React.CSSProperties}
      aria-hidden="true"
    >
      <path d={shape.tail} className={styles.tail} />
      {shape.panels.map(([d, fill]) => (
        <path key={d} d={d} fill={fill} stroke={fill} strokeWidth={6} strokeLinejoin="round" />
      ))}
    </svg>
  );
}
