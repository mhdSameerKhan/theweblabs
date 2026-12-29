import type { ServiceId } from "@/content/services";
import { DockfoldDemo } from "./dockfold-demo";
import { GalewickDemo } from "./galewick-demo";
import { PaperliftDemo } from "./paperlift-demo";
import { ShiftloomDemo } from "./shiftloom-demo";
import { VetlaneDemo } from "./vetlane-demo";
import { WardlightDemo } from "./wardlight-demo";

type DemoEntry = {
  /** Slug of the portfolio project it comes from. */
  slug: string;
  /** What to do with it. */
  hint: string;
  Demo: React.ComponentType;
};

/** One working piece of a portfolio project for each service. */
export const demos: Record<ServiceId, DemoEntry> = {
  saas: {
    slug: "shiftloom",
    hint: "Tap the open shifts to fill them, then publish the rota.",
    Demo: ShiftloomDemo,
  },
  custom: {
    slug: "dockfold",
    hint: "Switch each pallet on as it goes into the truck.",
    Demo: DockfoldDemo,
  },
  mobile: {
    slug: "vetlane",
    hint: "Pick a day and a time, then book the visit.",
    Demo: VetlaneDemo,
  },
  web: {
    slug: "galewick",
    hint: "Choose a kite and add it to the cart.",
    Demo: GalewickDemo,
  },
  ai: {
    slug: "paperlift",
    hint: "Read the invoice, then press and hold to approve it.",
    Demo: PaperliftDemo,
  },
  cloud: {
    slug: "wardlight",
    hint: "Run the nightly checks again.",
    Demo: WardlightDemo,
  },
};

export function getDemo(slug: string) {
  return Object.values(demos).find((demo) => demo.slug === slug);
}
