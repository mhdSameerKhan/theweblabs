import { springs } from "@/lib/springs";
import { HOLD_SECONDS } from "../hold-button";
import { LEAD, TRAIL } from "../pill-tabs";
import {
  DialSpecimen,
  HeartSpecimen,
  HoldSpecimen,
  MagneticSpecimen,
  MenuSpecimen,
  ProgressSpecimen,
  RushSpecimen,
  SearchSpecimen,
  SkeletonSpecimen,
  StretchSpecimen,
  TabsSpecimen,
  TiltSpecimen,
  ToggleSpecimen,
} from "./specimens";

export type Kind = "control" | "finding" | "waiting" | "play";
export type Tone = "mist" | "bottle" | "leaf" | "sky" | "yellow" | "pine";

export type Specimen = {
  id: string;
  name: string;
  /** What it does and when we would use it. */
  note: string;
  /** Real values, read from the component where possible. */
  settings: string;
  kind: Kind;
  tone: Tone;
  /** Columns on a wide screen. */
  span?: 2 | 3;
  Demo: React.ComponentType;
};

const spring = (value: { stiffness: number; damping: number }) =>
  `stiffness ${value.stiffness}, damping ${value.damping}`;

export const specimens: Specimen[] = [
  {
    id: "toggle",
    name: "Toggle squash",
    note: "The thumb stretches with its own speed and squashes when it lands.",
    settings: `Spring: ${spring(springs.bounce)}`,
    kind: "control",
    tone: "mist",
    Demo: ToggleSpecimen,
  },
  {
    id: "hold",
    name: "Hold to confirm",
    note: "For actions with no undo. Let go early and it drains.",
    settings: `Hold: ${HOLD_SECONDS} seconds`,
    kind: "control",
    tone: "yellow",
    Demo: HoldSpecimen,
  },
  {
    id: "heart",
    name: "Liquid heart",
    note: "Fills like a glass, then throws a few drops.",
    settings: "Goo filter: blur 4, alpha 22",
    kind: "play",
    tone: "sky",
    Demo: HeartSpecimen,
  },
  {
    id: "dial",
    name: "Ring dial",
    note: "Our logo, working as a volume knob. Drag around it or use the arrow keys.",
    settings: "Spring: stiffness 320, damping 30",
    kind: "control",
    tone: "bottle",
    Demo: DialSpecimen,
  },
  {
    id: "tabs",
    name: "Tab pill guide",
    note: "The front edge moves faster than the back edge, so the pill stretches between tabs.",
    settings: `Front: ${spring(LEAD)}. Back: ${spring(TRAIL)}`,
    kind: "finding",
    tone: "mist",
    span: 2,
    Demo: TabsSpecimen,
  },
  {
    id: "progress",
    name: "Button to progress",
    note: "The button turns into its own progress bar, so nobody presses it twice.",
    settings: `Spring: ${spring(springs.panel)}`,
    kind: "waiting",
    tone: "leaf",
    Demo: ProgressSpecimen,
  },
  {
    id: "tilt",
    name: "Velocity tilt",
    note: "Drag the kite. It leans with your speed and flies back.",
    settings: `Spring: ${spring(springs.tilt)}, up to 28 degrees`,
    kind: "play",
    tone: "sky",
    Demo: TiltSpecimen,
  },
  {
    id: "menu",
    name: "Origin aware menu",
    note: "The menu grows from the exact point you press, and stays inside its box.",
    settings: `Spring: ${spring(springs.panel)}`,
    kind: "finding",
    tone: "leaf",
    span: 2,
    Demo: MenuSpecimen,
  },
  {
    id: "skeleton",
    name: "Skeleton handoff",
    note: "Each bar has the size of the content that replaces it, so nothing jumps.",
    settings: "Handoff: 0.12 seconds between bars",
    kind: "waiting",
    tone: "pine",
    Demo: SkeletonSpecimen,
  },
  {
    id: "magnetic",
    name: "Magnetic button",
    note: "Leans toward a mouse. Touch screens get a normal button.",
    settings: `Spring: ${spring(springs.magnet)}, mass ${springs.magnet.mass}`,
    kind: "control",
    tone: "yellow",
    Demo: MagneticSpecimen,
  },
  {
    id: "search",
    name: "Search expand",
    note: "Opens into a field, and closes again if you leave it empty.",
    settings: `Spring: ${spring(springs.panel)}`,
    kind: "finding",
    tone: "bottle",
    Demo: SearchSpecimen,
  },
  {
    id: "stretch",
    name: "Stretch type",
    note: "Letters widen near the pointer, using the width axis built into the font.",
    settings: "Width: 86% to 125%",
    kind: "play",
    tone: "mist",
    span: 2,
    Demo: StretchSpecimen,
  },
  {
    id: "rush",
    name: "Logo rush",
    note: "Press the logo to run it again. The home page opens with the same move.",
    settings: "Delay: 0.06 seconds between bars",
    kind: "play",
    tone: "bottle",
    span: 3,
    Demo: RushSpecimen,
  },
];
