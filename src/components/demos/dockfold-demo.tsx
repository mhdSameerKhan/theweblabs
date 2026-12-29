"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { springs } from "@/lib/springs";
import { Toggle } from "../toggle";
import styles from "./demos.module.css";

const initial = [
  { id: "A12", item: "Floor tiles", loaded: true },
  { id: "A14", item: "Paint, 20 litre tins", loaded: false },
  { id: "C03", item: "Garden chairs", loaded: false },
  { id: "C07", item: "Copper pipe", loaded: true },
];

export function DockfoldDemo() {
  const [pallets, setPallets] = useState(initial);
  const loaded = pallets.filter((pallet) => pallet.loaded).length;

  return (
    <div className={`${styles.demo} ${styles.dock} on-dark`}>
      <div className={styles.head}>
        <p className={styles.title}>Truck 14, bay 07</p>
        <p aria-live="polite">
          {loaded === pallets.length ? "Ready to leave" : `${loaded} of ${pallets.length} loaded`}
        </p>
      </div>
      <div className={styles.meter}>
        <motion.span
          initial={false}
          animate={{ width: `${(loaded / pallets.length) * 100}%` }}
          transition={springs.bounce}
        />
      </div>
      <ul className={styles.pallets}>
        {pallets.map((pallet) => (
          <li key={pallet.id} data-loaded={pallet.loaded}>
            <span className={styles.palletId}>{pallet.id}</span>
            <span className={styles.palletItem}>{pallet.item}</span>
            <Toggle
              label={`${pallet.item} loaded`}
              hideLabel
              checked={pallet.loaded}
              onChange={(value) =>
                setPallets((list) =>
                  list.map((entry) =>
                    entry.id === pallet.id ? { ...entry, loaded: value } : entry,
                  ),
                )
              }
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
