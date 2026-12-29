"use client";

import { AnimatePresence, motion } from "motion/react";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { type SendState, sendBrief } from "@/app/contact/actions";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { type BriefErrors, checkBrief, needs, readBrief } from "@/lib/brief";
import { useShortlist } from "@/lib/shortlist";
import { springs } from "@/lib/springs";
import styles from "./contact-form.module.css";
import { HoldButton } from "./hold-button";
import { ProgressButton } from "./progress-button";

export function ContactForm({ initialNeed }: { initialNeed?: string }) {
  const [state, action, pending] = useActionState<SendState, FormData>(sendBrief, {
    status: "idle",
  });
  const saved = useShortlist().flatMap((slug) => getProject(slug) ?? []);
  const [localErrors, setLocalErrors] = useState<BriefErrors | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  const errors = localErrors ?? (state.status === "invalid" ? state.errors : {});

  useEffect(() => {
    if (state.status === "sent") thanks.current?.focus();
  }, [state]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    // Handled here so React does not empty the fields when sending fails.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = checkBrief(readBrief(data));
    setLocalErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    startTransition(() => action(data));
  }

  if (state.status === "sent") {
    return (
      <div className={styles.thanks}>
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="28" pathLength={1} />
          <path d="m20 33 8.5 8.5L45 24" pathLength={1} />
        </svg>
        <h2 ref={thanks} tabIndex={-1}>
          Thanks, {state.name}. It arrived.
        </h2>
        <p>We will reply to {state.email}.</p>
      </div>
    );
  }

  return (
    <form ref={form} action={action} onSubmit={submit} className={styles.form} noValidate>
      <fieldset className={styles.needs}>
        <legend>What do you need?</legend>
        {needs.map((need) => (
          <label key={need.value}>
            <input
              type="checkbox"
              name="needs"
              value={need.value}
              defaultChecked={need.value === initialNeed}
            />
            <span>{need.label}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.pair}>
        <Field name="name" label="Name" autoComplete="name" error={errors.name} />
        <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      </div>
      <Field name="site" label="Current site or app, if you have one" autoComplete="url" />
      <Field name="message" label="What do you need built?" error={errors.message} multiline />

      {saved.length > 0 && (
        <fieldset className={styles.needs}>
          <legend>Projects you saved</legend>
          {saved.map((project) => (
            <label key={project.slug}>
              <input type="checkbox" name="projects" value={project.slug} defaultChecked />
              <span>{project.name}</span>
            </label>
          ))}
        </fieldset>
      )}

      <div className={styles.fax} aria-hidden="true">
        <label>
          Fax <input name="fax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.actions}>
        <ProgressButton
          type="submit"
          state={pending ? "busy" : "idle"}
          label="Send message"
          busyLabel="Sending"
          doneLabel="Sent"
        />
        <HoldButton
          label="Hold to clear"
          doneLabel="Cleared"
          onConfirm={() => {
            form.current?.reset();
            setLocalErrors({});
          }}
        />
      </div>

      <div role="alert">
        <AnimatePresence>
          {state.status === "failed" && !pending && (
            <motion.p
              className={styles.failed}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={springs.panel}
            >
              Your message did not send. Everything you typed is still here, so please try again in
              a few minutes
              {site.email ? (
                <>
                  {" "}
                  or write to <a href={`mailto:${site.email}`}>{site.email}</a>
                </>
              ) : null}
              .
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  multiline?: boolean;
};

function Field({ name, label, type = "text", autoComplete, error, multiline }: FieldProps) {
  const shared = {
    id: `field-${name}`,
    name,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `error-${name}` : undefined,
  };
  return (
    <div className={styles.field}>
      <label htmlFor={shared.id}>{label}</label>
      {multiline ? <textarea rows={6} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <p id={`error-${name}`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
