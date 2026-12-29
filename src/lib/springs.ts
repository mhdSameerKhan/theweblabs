/** Spring settings shared by the site and quoted on the lab page. */
export const springs = {
  /** Small parts under a finger: thumbs, ticks, tabs. */
  snap: { type: "spring", stiffness: 620, damping: 32 },
  /** Parts that should overshoot and settle. */
  bounce: { type: "spring", stiffness: 480, damping: 16 },
  /** Larger surfaces: menus, panels, search. */
  panel: { type: "spring", stiffness: 380, damping: 34 },
  /** Things pulled toward the pointer. */
  magnet: { stiffness: 220, damping: 14, mass: 0.4 },
  /** Tilt that follows drag or scroll speed. */
  tilt: { stiffness: 180, damping: 16, mass: 0.6 },
} as const;
