import { projects } from "@/content/projects";
import { services } from "@/content/services";

export const needs = [
  ...services.map((service) => ({ value: service.id as string, label: service.name })),
  { value: "unsure", label: "Not sure yet" },
];

export type Brief = {
  needs: string[];
  /** Slugs of the portfolio projects the visitor saved. */
  projects: string[];
  name: string;
  email: string;
  site: string;
  message: string;
};

export type BriefErrors = Partial<Record<"name" | "email" | "message", string>>;

const LIMITS = { name: 120, email: 200, site: 300, message: 5000 };

function text(form: FormData, key: keyof typeof LIMITS) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, LIMITS[key]) : "";
}

/** Ticked values, minus anything the form never offered. */
function picked(form: FormData, key: string, allowed: string[]) {
  const sent = new Set(form.getAll(key));
  return allowed.filter((value) => sent.has(value));
}

export function readBrief(form: FormData): Brief {
  return {
    needs: picked(form, "needs", needs.map((need) => need.value)),
    projects: picked(form, "projects", projects.map((project) => project.slug)),
    name: text(form, "name"),
    email: text(form, "email"),
    site: text(form, "site"),
    message: text(form, "message"),
  };
}

/** Runs in the browser for quick feedback and again on the server. */
export function checkBrief(brief: Brief): BriefErrors {
  const errors: BriefErrors = {};
  if (!brief.name) errors.name = "Add your name so we know who to reply to.";
  if (!brief.email) errors.email = "Add an email address so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email))
    errors.email = "Check this address. It should look like name@example.com.";
  if (!brief.message) errors.message = "Tell us a little about what you need built.";
  return errors;
}
