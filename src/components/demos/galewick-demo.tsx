"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { springs } from "@/lib/springs";
import { Kite, type KiteKind } from "../kite";
import { LiquidHeart } from "../liquid-heart";
import { PillTabs } from "../pill-tabs";
import { ProgressButton, type ProgressState } from "../progress-button";
import styles from "./demos.module.css";

const products = [
  {
    value: "ray",
    label: "Ray",
    price: "$64",
    note: "Two lines, 1.8 m",
    colors: ["var(--kite-blue)", "var(--kite-red)", "var(--ink)"],
  },
  {
    value: "delta",
    label: "Delta",
    price: "$38",
    note: "One line, 1.4 m",
    colors: ["var(--kite-red)", "var(--white)", "var(--kite-blue)"],
  },
  {
    value: "diamond",
    label: "Diamond",
    price: "$22",
    note: "One line, 0.9 m",
    colors: ["var(--white)", "var(--kite-red)", "var(--kite-blue)"],
  },
] as const satisfies readonly {
  value: KiteKind;
  label: string;
  price: string;
  note: string;
  colors: [string, string, string];
}[];

export function GalewickDemo() {
  const [kind, setKind] = useState<KiteKind>("ray");
  const [state, setState] = useState<ProgressState>("idle");
  const [count, setCount] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const product = products.find((item) => item.value === kind) ?? products[0];

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function add() {
    setState("busy");
    timers.current = [
      setTimeout(() => {
        setState("done");
        setCount((value) => value + 1);
      }, 1100),
      setTimeout(() => setState("idle"), 2800),
    ];
  }

  return (
    <div className={`${styles.demo} ${styles.shop}`}>
      <div className={styles.shopTop}>
        <PillTabs label="Kite" options={products} value={kind} onChange={setKind} />
        <span className={styles.cart}>
          <span className="sr-only">Cart</span>
          <span className={styles.cartWord} aria-hidden="true">
            Cart
          </span>
          <motion.b key={count} initial={{ scale: count ? 1.8 : 1 }} animate={{ scale: 1 }} transition={springs.bounce}>
            {count}
          </motion.b>
        </span>
      </div>
      <div className={styles.shopStage}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={kind}
            initial={{ x: 120, y: -60, rotate: 40, opacity: 0 }}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            exit={{ x: -120, y: -90, rotate: -40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          >
            <Kite kind={kind} colors={[...product.colors]} />
          </motion.div>
        </AnimatePresence>
        <div className={styles.heart}>
          <LiquidHeart label={`Save ${product.label} kite`} size={56} />
        </div>
      </div>
      <div className={styles.shopBottom}>
        <p>
          <strong>
            {product.label} kite, {product.price}
          </strong>
          <span>{product.note}</span>
        </p>
        <ProgressButton
          state={state}
          label="Add to cart"
          busyLabel="Adding"
          doneLabel="Added"
          onClick={add}
        />
      </div>
    </div>
  );
}
