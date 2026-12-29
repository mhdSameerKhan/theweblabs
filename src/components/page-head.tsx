import { Handoff } from "./handoff";
import styles from "./page-head.module.css";

export function PageHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={`${styles.head} on-dark`}>
      <Handoff as="h1" play="load" className={styles.title}>
        {title}
      </Handoff>
      <p>{children}</p>
    </div>
  );
}
