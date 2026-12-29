"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { Fragment, useRef } from "react";
import { projects } from "@/content/projects";
import { darkTones, type Service, services } from "@/content/services";
import styles from "./service-panels.module.css";

export function ServicePanels() {
  return (
    <div className={styles.stack}>
      {services.map((service, index) => (
        <Fragment key={service.id}>
          {/* Sticky panels move, so links point at this marker instead. */}
          <span id={service.id} className={styles.anchor} />
          <Panel service={service} last={index === services.length - 1} />
        </Fragment>
      ))}
    </div>
  );
}

/** Each panel sticks, and shrinks a little as the next one slides over it. */
function Panel({ service, last }: { service: Service; last: boolean }) {
  const project = projects.find((item) => item.service === service.id);
  const slot = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: slot, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, last ? 1 : 0.92]);

  return (
    <div ref={slot} className={styles.slot}>
      <motion.section
        className={`${styles.panel} ${darkTones.includes(service.tone) ? "on-dark" : ""}`}
        data-tone={service.tone}
        style={{ scale }}
        aria-labelledby={`${service.id}-name`}
      >
        <h2 id={`${service.id}-name`}>{service.name}</h2>
        <p className={styles.detail}>{service.detail}</p>
        <div className={styles.facts}>
          <h3>You get</h3>
          <ul>
            {service.youGet.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Send us first</h3>
          <p>{service.sendUs}</p>
          <div className={styles.links}>
            <Link href={`/contact?need=${service.id}`}>Ask about this</Link>
            {project && <Link href={`/portfolio/${project.slug}`}>See {project.name}</Link>}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
