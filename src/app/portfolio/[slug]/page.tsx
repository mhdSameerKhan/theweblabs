import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDemo } from "@/components/demos";
import { Handoff } from "@/components/handoff";
import { CaseCover } from "@/components/portfolio/case-cover";
import { NextProject } from "@/components/portfolio/next-project";
import { SaveButton } from "@/components/portfolio/save-button";
import { ShortlistBar } from "@/components/portfolio/shortlist-bar";
import { getProject, projects } from "@/content/projects";
import { darkTones, getService } from "@/content/services";
import styles from "./case.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name}, ${project.title.charAt(0).toLowerCase()}${project.title.slice(1)}`,
    description: project.summary,
    alternates: { canonical: `/portfolio/${slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const service = getService(project.service);
  const demo = getDemo(slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <header className={`${styles.head} on-dark`}>
        <Link href="/portfolio" className={styles.back}>
          All projects
        </Link>
        <div className={styles.name}>
          <Handoff as="h1" play="load" className={styles.title}>
            {project.name}
          </Handoff>
          <SaveButton project={project} size={72} />
        </div>
        <p>{project.summary}</p>
      </header>

      <CaseCover project={project} />

      <dl className={styles.facts}>
        <div>
          <dt>Service</dt>
          <dd>
            <Link href={`/services#${service.id}`}>{service.name}</Link>
          </dd>
        </div>
        <div>
          <dt>Industry</dt>
          <dd>{project.industry}</dd>
        </div>
        <div>
          <dt>Platform</dt>
          <dd>{project.platform}</dd>
        </div>
        <div>
          <dt>Built with</dt>
          <dd>{project.stack.join(", ")}</dd>
        </div>
        {project.concept && (
          <div>
            <dt>Status</dt>
            <dd>Concept project</dd>
          </div>
        )}
      </dl>

      <section className={styles.brief}>
        <Handoff>The problem</Handoff>
        <p>{project.brief}</p>
      </section>

      <section className={styles.built}>
        <Handoff className={styles.heading}>What it does</Handoff>
        <ul>
          {project.built.map((part) => (
            <li key={part.title}>
              <h3>{part.title}</h3>
              <p>{part.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {demo && (
        <section className={styles.demo}>
          <div>
            <Handoff className={styles.heading}>Try it here</Handoff>
            <p>{demo.hint}</p>
          </div>
          <div className={styles.stage}>
            <demo.Demo />
          </div>
        </section>
      )}

      <section className={styles.decision}>
        <div
          className={`${styles.panel} ${darkTones.includes(project.tone) ? "on-dark" : ""}`}
          data-tone={project.tone}
        >
          <p className={styles.label}>One decision behind it</p>
          <Handoff>{project.decision.title}</Handoff>
          <p>{project.decision.text}</p>
        </div>
        <ShortlistBar />
      </section>

      <NextProject project={next} />
    </article>
  );
}
