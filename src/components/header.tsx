"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { springs } from "@/lib/springs";
import { ButtonLink } from "./button-link";
import styles from "./header.module.css";
import { LogoMark } from "./logo";
import { useScrollApi } from "./motion-provider";

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [guide, setGuide] = useState<string | null>(null);
  const [overHero, setOverHero] = useState(true);

  // Out of the way while reading down, back as soon as the visitor scrolls up.
  useMotionValueEvent(scrollY, "change", (y) => {
    setOverHero(y < window.innerHeight * 0.6);
    const previous = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - previous) < 2) return;
    setHidden(y > previous && y > 320);
  });

  const current = links.find((link) => pathname.startsWith(link.href))?.href ?? null;
  const active = guide ?? (pathname === "/services" ? "services" : current);

  return (
    <header className={`${styles.header} on-dark`} data-hidden={hidden}>
      <Link href="/" className={styles.brand} aria-label={`${site.name}, home`}>
        <LogoMark className={styles.mark} />
        <span className={styles.wordmark} aria-hidden="true">
          the<span>web</span>labs
        </span>
      </Link>

      <nav
        className={styles.nav}
        aria-label="Main"
        onPointerLeave={() => setGuide(null)}
        onBlur={() => setGuide(null)}
      >
        <NavItem id="services" active={active} onGuide={setGuide}>
          <ServicesMenu key={pathname} />
        </NavItem>
        {links.map((link) => (
          <NavItem key={link.href} id={link.href} active={active} onGuide={setGuide}>
            <Link
              href={link.href}
              className={styles.link}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          </NavItem>
        ))}
      </nav>

      {/* Hidden wherever the page itself already offers the same button. */}
      <div className={styles.cta} data-quiet={(pathname === "/" && overHero) || pathname === "/contact"}>
        <ButtonLink href="/contact" size="small">
          Start a project
        </ButtonLink>
      </div>

      <MobileMenu key={pathname} />
    </header>
  );
}

/** The pill slides to whichever item is hovered or focused, then returns to the current page. */
function NavItem({
  id,
  active,
  onGuide,
  children,
}: {
  id: string;
  active: string | null;
  onGuide: (id: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className={styles.item}
      onPointerEnter={() => onGuide(id)}
      onFocus={() => onGuide(id)}
    >
      {active === id && (
        <motion.span layoutId="nav-guide" className={styles.guide} transition={springs.snap} />
      )}
      {children}
    </div>
  );
}

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={styles.link}
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((value) => !value)}
      >
        Services
        <svg viewBox="0 0 12 12" className={styles.chevron} data-open={open} aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            className={styles.menu}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}
            transition={springs.panel}
          >
            <ul>
              {services.map((service, index) => (
                <motion.li
                  key={service.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...springs.panel, delay: 0.03 * index }}
                >
                  <Link href={`/services#${service.id}`} onClick={() => setOpen(false)}>
                    <strong>{service.name}</strong>
                    <span>{service.summary}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { lock, unlock } = useScrollApi();
  const [open, setOpen] = useState(false);

  // Unmounting mid-navigation must not leave the page frozen.
  useEffect(() => unlock, [unlock]);

  function show() {
    dialog.current?.showModal();
    setOpen(true);
    lock();
  }

  function close() {
    dialog.current?.close();
  }

  return (
    <div className={styles.mobile}>
      <button type="button" className={styles.burger} aria-expanded={open} onClick={show}>
        <span className="sr-only">Open menu</span>
        <i />
        <i />
      </button>
      <dialog
        ref={dialog}
        className={styles.sheet}
        aria-label="Menu"
        data-lenis-prevent
        onClose={() => {
          setOpen(false);
          unlock();
        }}
      >
        <button type="button" className={styles.close} onClick={close}>
          <span className="sr-only">Close menu</span>
          <i />
          <i />
        </button>
        <nav aria-label="Mobile">
          <ul className={styles.sheetLinks}>
            {[{ href: "/services", label: "Services" }, ...links].map((link, index) => (
              <li key={link.href} style={{ "--i": index } as React.CSSProperties}>
                <Link href={link.href} onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
