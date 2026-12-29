/** Check these against what the team really uses and offers before going live. */

export const stack = [
  { layer: "Interface", tools: ["React", "Next.js", "TypeScript", "Vue"] },
  { layer: "Mobile", tools: ["React Native", "Swift", "Kotlin"] },
  { layer: "Server", tools: ["Node.js", "Python", "Laravel", "Go"] },
  { layer: "Data", tools: ["PostgreSQL", "MySQL", "Redis"] },
  { layer: "Cloud", tools: ["AWS", "Vercel", "Docker", "Terraform"] },
];

export type WayToWork = {
  name: string;
  text: string;
  /** Finishes the sentence "Good when". */
  goodWhen: string;
  /** Which of the twelve months in the drawing are filled. */
  shape: "project" | "team" | "support";
};

export const waysToWork: WayToWork[] = [
  {
    name: "Fixed project",
    text: "One price and one launch date, agreed before we start.",
    goodWhen: "you know what you need built.",
    shape: "project",
  },
  {
    name: "Monthly team",
    text: "Designers and developers who join your team, month by month.",
    goodWhen: "the product keeps growing and the list keeps changing.",
    shape: "team",
  },
  {
    name: "Support plan",
    text: "Set hours each month for updates, fixes and small changes.",
    goodWhen: "the software is live and needs looking after.",
    shape: "support",
  },
];
