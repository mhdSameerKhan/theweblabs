import type { Metadata } from "next";
import Link from "next/link";
import { BrokenLogo } from "@/components/broken-logo";
import { Handoff } from "@/components/handoff";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={`${styles.page} on-dark`}>
      <div>
        <Handoff as="h1" play="load" className={styles.title}>
          This page is missing
        </Handoff>
        <p>
          The link may be old, or the address may have a typo. Try the{" "}
          <Link href="/">home page</Link> or the <Link href="/portfolio">portfolio</Link>.
        </p>
      </div>
      <BrokenLogo />
    </div>
  );
}
