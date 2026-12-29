"use server";

import { projects } from "@/content/projects";
import { type BriefErrors, checkBrief, needs, readBrief } from "@/lib/brief";

export type SendState =
  | { status: "idle" }
  | { status: "invalid"; errors: BriefErrors }
  | { status: "failed" }
  | { status: "sent"; name: string; email: string };

/** Emails the brief through Resend. Settings are listed in .env.example. */
export async function sendBrief(_previous: SendState, form: FormData): Promise<SendState> {
  const brief = readBrief(form);

  // Hidden from people. Bots that fill it in get a success message and nothing is sent.
  if (form.get("fax")) return { status: "sent", name: brief.name, email: brief.email };

  const errors = checkBrief(brief);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error(
      "Contact form: message not sent. Set RESEND_API_KEY, CONTACT_TO and CONTACT_FROM (see .env.example).",
    );
    return { status: "failed" };
  }

  const wanted = needs
    .filter((need) => brief.needs.includes(need.value))
    .map((need) => need.label)
    .join(", ");

  const liked = projects
    .filter((project) => brief.projects.includes(project.slug))
    .map((project) => project.name)
    .join(", ");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: brief.email,
        subject: `Website enquiry from ${brief.name.replace(/\s+/g, " ")}`,
        text: [
          `Name: ${brief.name}`,
          `Email: ${brief.email}`,
          `Needs: ${wanted || "Not given"}`,
          `Current site or app: ${brief.site || "Not given"}`,
          `Saved projects: ${liked || "None"}`,
          "",
          brief.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact form: Resend answered", response.status, await response.text());
      return { status: "failed" };
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed", error);
    return { status: "failed" };
  }

  return { status: "sent", name: brief.name, email: brief.email };
}
