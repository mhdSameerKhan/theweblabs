import { useId } from "react";

/** Traced from public/Logo_light_1.png. One unit is one pixel of that file. */
export const RING_PATH =
  "M197 348H321.5A21.5 21.5 0 0 0 321.5 305H161C145.5 305 135.5 317 140 331.5C143.3 341.5 147.8 351 152.6 360.7C186.1 426.6 250 473.2 324 480.9C412 490.1 499.2 449.9 545.4 372.8C596.2 287.8 587.5 173.2 527.4 95.4C464.4 13.7 343.1 -21.2 245.2 13.6C227 19.8 211.5 26.5 199.5 34.5C184 44.9 186.4 64.2 201.5 71C212.5 75.9 222 72.6 232.5 68C246 62 260 57.5 273.8 54.7C319 45.5 366.2 49.5 408.1 69.3C496.3 111 535.1 223.9 498.5 312.9C460.1 406.6 341.9 451.9 253.2 401.6C236.5 392.1 222.1 379.9 209.8 365.1C205.2 359.5 200.9 353.9 197 348Z";

/** Centre line of the ring, used as a mask so the ring can draw itself. */
export const RING_CENTRE = "M345 326.5H166L152 350A213 213 0 1 0 199 53L160 82";

export const GRADIENT_STOPS: [number, string][] = [
  [0.02, "#60cb54"],
  [0.17, "#44bf55"],
  [0.32, "#3eba53"],
  [0.5, "#21a64f"],
  [0.62, "#11964e"],
  [0.75, "#078349"],
  [1, "#047443"],
];

export function RingGradient({ id }: { id: string }) {
  return (
    <linearGradient
      id={id}
      gradientUnits="userSpaceOnUse"
      x1="151.4"
      y1="102.1"
      x2="546.4"
      y2="368.6"
    >
      {GRADIENT_STOPS.map(([offset, color]) => (
        <stop key={offset} offset={offset} stopColor={color} />
      ))}
    </linearGradient>
  );
}

export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 579 482" className={className} aria-hidden="true">
      <defs>
        <RingGradient id={id} />
      </defs>
      <path d={RING_PATH} fill={`url(#${id})`} />
      <g fill="currentColor">
        <rect x="118" y="145" width="228" height="44" rx="22" />
        <rect x="0" y="225" width="146" height="44" rx="22" />
        <rect x="161.5" y="225" width="184.5" height="44" rx="22" />
      </g>
    </svg>
  );
}
