"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { springs } from "@/lib/springs";
import { Toggle } from "../toggle";
import styles from "./demos.module.css";

const initial = [
  { id: 1042, item: "Ray kite, blue", packed: true },
  { id: 1043, item: "Delta kite and spare line", packed: false },
  { id: 1044, item: "Two diamond kites", packed: false },
  { id: 1045, item: "Repair kit", packed: true },
];

export function AppDemo() {
  const [orders, setOrders] = useState(initial);
  const packed = orders.filter((order) => order.packed).length;

  return (
    <div className={`${styles.demo} ${styles.app}`}>
      <div className={styles.appHead}>
        <p className={styles.appTitle}>Today&rsquo;s orders</p>
        <p aria-live="polite">
          {packed === orders.length ? "All packed" : `${packed} of ${orders.length} packed`}
        </p>
      </div>
      <div className={styles.meter}>
        <motion.span
          initial={false}
          animate={{ width: `${(packed / orders.length) * 100}%` }}
          transition={springs.bounce}
        />
      </div>
      <ul className={styles.orders}>
        {orders.map((order) => (
          <li key={order.id} data-packed={order.packed}>
            <span className={styles.orderId}>{order.id}</span>
            <span className={styles.orderItem}>{order.item}</span>
            <Toggle
              label={`Order ${order.id} packed`}
              hideLabel
              checked={order.packed}
              onChange={(value) =>
                setOrders((list) =>
                  list.map((entry) =>
                    entry.id === order.id ? { ...entry, packed: value } : entry,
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
