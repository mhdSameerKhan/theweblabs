import type { Specimen } from "./catalogue";
import styles from "./specimen-tile.module.css";

type Props = {
  specimen: Specimen;
  /** Heading level, so the tile fits the outline of the page it sits on. */
  heading: "h2" | "h3";
  detailed?: boolean;
};

export function SpecimenTile({ specimen, heading: Heading, detailed }: Props) {
  const { Demo, name, note, settings, tone } = specimen;
  const dark = tone === "bottle" || tone === "pine";
  return (
    <article className={styles.tile}>
      <div className={`${styles.stage} ${dark ? "on-dark" : ""}`} data-tone={tone}>
        <Demo />
      </div>
      <Heading>{name}</Heading>
      <p>{note}</p>
      {detailed && <p className={styles.settings}>{settings}</p>}
    </article>
  );
}
