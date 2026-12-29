"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { type ServiceId, services } from "@/content/services";
import { springs } from "@/lib/springs";
import { AppDemo } from "./demos/app-demo";
import { CareDemo } from "./demos/care-demo";
import { MarketingDemo } from "./demos/marketing-demo";
import { ShopDemo } from "./demos/shop-demo";
import { Handoff } from "./handoff";
import styles from "./services-stage.module.css";

const demos: Record<ServiceId, React.ComponentType> = {
  marketing: MarketingDemo,
  shop: ShopDemo,
  app: AppDemo,
  care: CareDemo,
};

export function ServicesStage() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const service = services[active];
  const Demo = demos[service.id];

  function onKeyDown(event: React.KeyboardEvent) {
    const last = services.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <Handoff className={styles.title}>What we build</Handoff>
        <p>
          Every demo here belongs to one kite shop, which we made up. Pick a job and try its demo.
        </p>
      </div>

      <div className={styles.body}>
        <div className={styles.side}>
          <div className={styles.tabs} role="tablist" aria-label="Services" onKeyDown={onKeyDown}>
            {services.map((item, index) => (
              <button
                key={item.id}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={index === active}
                aria-controls={`${id}-panel`}
                tabIndex={index === active ? 0 : -1}
                onClick={() => setActive(index)}
              >
                {index === active && (
                  <motion.span
                    layoutId="service-pill"
                    className={styles.pill}
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  />
                )}
                <span>{item.name}</span>
              </button>
            ))}
          </div>
          <div className={styles.text}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={springs.panel}
              >
                <p>{service.summary}</p>
                <Link href={`/services#${service.id}`}>What you get</Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div
          className={styles.stage}
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={service.id}
              className={styles.slide}
              initial={{ clipPath: "inset(0 100% 0 0 round 40px)" }}
              animate={{ clipPath: "inset(0 0% 0 0 round 40px)" }}
              exit={{ opacity: 0.99, transition: { duration: 0.5 } }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <Demo />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
