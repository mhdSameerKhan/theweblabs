"use client";

import { useRef, useState } from "react";
import { steps } from "@/content/process";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/motion-preference";
import styles from "./build-scene.module.css";
import { Handoff } from "./handoff";
import { Kite } from "./kite";

const products = [
  { name: "Ray", wind: "8 to 18 mph", kind: "ray", colors: ["var(--kite-blue)", "var(--kite-red)", "var(--ink)"] },
  { name: "Delta", wind: "4 to 12 mph", kind: "delta", colors: ["var(--kite-red)", "var(--kite-yellow)", "var(--kite-blue)"] },
  { name: "Diamond", wind: "6 to 15 mph", kind: "diamond", colors: ["var(--kite-yellow)", "var(--kite-blue)", "var(--kite-red)"] },
] as const;

/**
 * One site, built by scrolling. The markup and CSS describe the finished, launched page;
 * GSAP rewinds it to the brief and plays it forward. With motion off, the finished page
 * sits next to the full list of steps.
 */
export function BuildScene() {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(track);
      const [stage] = q("[data-stage]") as HTMLElement[];
      const [frame] = q("[data-frame]") as HTMLElement[];
      const [copy] = q("[data-copy]") as HTMLElement[];
      const [picture] = q("[data-picture]") as HTMLElement[];
      const stacked = () => Math.abs(copy.offsetLeft - picture.offsetLeft) < 10;
      const narrow = () => window.innerWidth < 900;
      // Share of the stage the phone layout takes. The frame is anchored left and centred
      // with a transform, so narrowing it does not count as layout shift.
      const phone = () => (narrow() ? 0.86 : 0.46);

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 0.4 },
        scrollTrigger: {
          trigger: track.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => setStep(Math.min(4, Math.floor(self.progress * 5))),
        },
      });

      q("[data-ring]").forEach((ring, index) => {
        tl.fromTo(ring, { "--p": 0 }, { "--p": 1, duration: 1, ease: "none" }, index);
      });

      // 1. Brief: one line gets corrected.
      tl.fromTo("[data-strike]", { scaleX: 0 }, { scaleX: 1, duration: 0.2 }, 0.3)
        .fromTo(
          "[data-correction]",
          { clipPath: "inset(-20% 100% -20% 0)" },
          { clipPath: "inset(-20% 0% -20% 0)", duration: 0.25, ease: "none" },
          0.52,
        )
        .fromTo(
          "[data-paper]",
          { yPercent: 0, rotate: 0 },
          { yPercent: -125, rotate: -7, duration: 0.45, ease: "power2.in" },
          0.95,
        )
        .fromTo("[data-paper]", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.01 }, 1.4);

      // 2. Wireframe: bars arrive, then two blocks trade places. Each bar and each piece
      // of content gets its own tween so that all of them start out hidden.
      const bars = q("[data-bar]");
      const contents = q("[data-content]");
      bars.forEach((bar, index) => {
        tl.fromTo(
          bar,
          { scaleX: 0, "--wipe": "0%" },
          { scaleX: 1, "--wipe": "0%", duration: 0.35, ease: "power3.out" },
          1.1 + index * 0.025,
        ).to(bar, { "--wipe": "100%", duration: 0.3 }, 2.3 + index * 0.03);
      });
      contents.forEach((content, index) => {
        tl.fromTo(content, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 2.3 + index * 0.03);
      });

      tl
        .fromTo(
          copy,
          {
            x: () => (stacked() ? 0 : picture.offsetLeft + picture.offsetWidth - copy.offsetWidth - copy.offsetLeft),
            y: () => (stacked() ? picture.offsetTop - copy.offsetTop : 0),
          },
          { x: 0, y: 0 },
          1.6,
        )
        .fromTo(
          picture,
          {
            x: () => (stacked() ? 0 : copy.offsetLeft - picture.offsetLeft),
            y: () =>
              stacked()
                ? copy.offsetTop + copy.offsetHeight - picture.offsetHeight - picture.offsetTop
                : 0,
          },
          { x: 0, y: 0 },
          1.6,
        );

      // 3. Design: colour floods in and every bar hands off to real content.
      tl.fromTo(
        "[data-sky]",
        { clipPath: "circle(0% at 78% 36%)" },
        { clipPath: "circle(130% at 78% 36%)", duration: 0.6 },
        2.05,
      )
        .fromTo(
          "[data-kite]",
          { scale: 0, rotate: 70 },
          { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(1.6)" },
          2.45,
        );

      // 4. Build: down to a phone, then a thumb presses the button.
      tl.fromTo(
        frame,
        { width: "100%", x: 0 },
        { width: () => `${phone() * 100}%`, x: () => (stage.offsetWidth * (1 - phone())) / 2, duration: 0.45 },
        3.05,
      )
        .fromTo("[data-touch]", { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25 }, 3.55)
        .fromTo("[data-press]", { scale: 1 }, { scale: 0.88, duration: 0.06, repeat: 1, yoyo: true }, 3.78)
        .to("[data-touch]", { scale: 1.8, opacity: 0, duration: 0.12 }, 3.86)
        .to(frame, { width: "100%", x: 0, duration: 0.4 }, 4.0);

      // 5. Launch: the address changes and the kite breaks out of the frame.
      tl.fromTo("[data-draft]", { y: 0, yPercent: 0 }, { y: 0, yPercent: -110, duration: 0.25 }, 4.35)
        .fromTo("[data-live]", { yPercent: 110 }, { yPercent: 0, duration: 0.25 }, 4.35)
        .fromTo("[data-tick]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.2 }, 4.55)
        .to(
          "[data-kite]",
          {
            y: () => -frame.offsetHeight * (narrow() ? 0.05 : 0.17),
            rotate: 12,
            scale: () => (narrow() ? 1.15 : 1.3),
            duration: 0.6,
          },
          4.4,
        )
        .set({}, {}, 5);
    },
    { scope: track, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section id="process" className={styles.section}>
      <div ref={track} className={styles.track}>
        <div className={styles.sticky}>
          <div className={styles.side}>
            <Handoff className={styles.title}>How a site gets made</Handoff>
            <ol className={styles.steps}>
              {steps.map((item, index) => (
                <li key={item.name} data-active={index === step}>
                  <span className={styles.number} aria-hidden="true">
                    <svg viewBox="0 0 44 44">
                      <circle cx="22" cy="22" r="19" />
                      <circle cx="22" cy="22" r="19" pathLength={1} data-ring />
                    </svg>
                    {index + 1}
                  </span>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.stage} data-stage aria-hidden="true">
            <div className={styles.frame} data-frame>
              <div className={styles.address}>
                <span>
                  <i data-draft>draft 3, not public</i>
                  <i data-live>gustkites.example</i>
                </span>
                <svg viewBox="0 0 24 24">
                  <path d="m5 12.5 4.5 4.5L19 7" pathLength={1} data-tick />
                </svg>
              </div>

              <div className={styles.page}>
                <div className={styles.sky} data-sky />
                <div className={styles.nav}>
                  <Slot>
                    <b>Gust</b>
                  </Slot>
                  <Slot>Kites</Slot>
                  <Slot>Repairs</Slot>
                  <Slot>Find us</Slot>
                </div>
                <div className={styles.hero}>
                  <div className={styles.copy} data-copy>
                    <Slot className={styles.big}>Kites that fly</Slot>
                    <Slot className={styles.big}>in a light wind</Slot>
                    <Slot className={styles.button}>
                      <em data-press>Shop kites</em>
                    </Slot>
                    <span className={styles.touch} data-touch />
                  </div>
                  <div className={styles.picture} data-picture>
                    <span className={styles.box} data-bar />
                    <div className={styles.kite} data-kite>
                      <Kite kind="delta" colors={["var(--kite-red)", "var(--kite-yellow)", "var(--kite-blue)"]} />
                    </div>
                  </div>
                </div>
                <div className={styles.products}>
                  {products.map((product) => (
                    <div key={product.name} className={styles.product}>
                      <span className={styles.box} data-bar />
                      <div data-content>
                        <Kite kind={product.kind} colors={[...product.colors]} />
                        <p>
                          <b>{product.name}</b>
                          {product.wind}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.paper} data-paper>
                <p className={styles.paperTitle}>Gust, a kite shop</p>
                <ul>
                  <li>Sells kites and spare parts</li>
                  <li>Most visitors are on phones</li>
                  <li>Wind speed shown on every kite</li>
                  <li>Repairs page, with prices</li>
                  <li>
                    Opens in <s>May<i data-strike /></s> <ins data-correction>March, before the festival</ins>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A wireframe bar and the content that replaces it. */
function Slot({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${styles.slot} ${className ?? ""}`}>
      <span data-content>{children}</span>
      <span className={styles.bar} data-bar />
    </span>
  );
}
