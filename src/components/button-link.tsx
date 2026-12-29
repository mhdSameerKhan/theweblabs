import Link from "next/link";
import styles from "./button.module.css";
import { Magnetic } from "./magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  tone?: "leaf" | "ink";
  size?: "small" | "regular";
};

export function ButtonLink({ href, children, tone = "leaf", size = "regular" }: Props) {
  return (
    <Magnetic>
      <Link
        href={href}
        className={`${styles.button} ${styles[tone]} ${size === "small" ? styles.small : ""}`}
      >
        {children}
      </Link>
    </Magnetic>
  );
}
