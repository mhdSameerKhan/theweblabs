import { services } from "@/content/services";

export const needs = [
  ...services.map((service) => ({ value: service.id as string, label: service.name })),
  { value: "unsure", label: "Not sure yet" },
];

export type Brief = {
  needs: string[];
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

export function readBrief(form: FormData): Brief {
  const allowed = new Set(needs.map((need) => need.value));
  return {
    needs: form.getAll("needs").map(String).filter((value) => allowed.has(value)),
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
  if (!brief.message) errors.message = "Tell us a little about what you are making.";
  return errors;
}
