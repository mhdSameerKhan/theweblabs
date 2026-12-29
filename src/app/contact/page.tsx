import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Handoff } from "@/components/handoff";
import { site } from "@/content/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Tell The Web Labs what you need built. A few sentences is enough to begin.",
  alternates: { canonical: "/contact" },
};

const tips = [
  "Who will use it, and the one thing they need to get done",
  "What you use today, even if it is a spreadsheet",
  "The date it has to be live, if there is one",
  "A rough budget, so we suggest the right size of job",
];

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { need } = await searchParams;

  return (
    <div className={styles.page}>
      <div className={styles.side}>
        <Handoff as="h1" play="load" className={styles.title}>
          Start a project
        </Handoff>
        <div className={styles.tips}>
          <h2>Useful things to mention</h2>
          <ul>
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
        {site.email && (
          <p>
            Prefer email? Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
      <ContactForm initialNeed={typeof need === "string" ? need : undefined} />
    </div>
  );
}
