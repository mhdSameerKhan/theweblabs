import styles from "./contact.module.css";

/** Blocks the size of the form, shown while the page is on its way. */
export default function ContactLoading() {
  return (
    <div className={styles.page} role="status">
      <span className="sr-only">Loading the contact form</span>
      <div className={styles.side} aria-hidden="true">
        <span className={styles.boneTitle} />
        <span className={styles.boneTitle} />
      </div>
      <div className={styles.bones} aria-hidden="true">
        {[56, 60, 60, 60, 176].map((height, index) => (
          <span key={index} style={{ height, "--i": index } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
