"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { TICKET_URL } from "@/lib/event-data";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const DOCK_LINKS = [
  { href: "#about", label: "About" },
  { href: "#speakers", label: "Faculty" },
  { href: "#agenda", label: "Agenda" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQ" },
];

const MOBILE_DOCK_LINKS = DOCK_LINKS.filter((link) => link.href === "#about" || link.href === "#speakers");

export default function FloatingDock() {
  const [visible, setVisible] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useSafeReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("top");
    const onScroll = () => {
      if (!hero) {
        setVisible(window.scrollY > 400);
        return;
      }
      setVisible(hero.getBoundingClientRect().bottom <= 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = DOCK_LINKS.map((link) => document.querySelector(link.href)).filter(
      (el): el is Element => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibleEntries.length > 0) {
          setActiveHref(`#${visibleEntries[0].target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const dockTransition = reduceMotion
    ? { duration: 0.25, ease: EASE }
    : { type: "spring" as const, stiffness: 300, damping: 26 };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 48 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 48 }}
            transition={dockTransition}
            className="fixed inset-x-0 bottom-5 z-nav flex justify-center px-4"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <nav
              aria-label="Section"
              className="flex items-center gap-2 rounded-full bg-ink/[0.85] p-2 shadow-[0_20px_60px_-16px_rgba(0,0,0,0.55)] backdrop-blur-md"
            >
              <a
                href="#top"
                aria-label="Back to top"
                className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/10"
              >
                <Image src="/images/mbsb-logo.png" alt="" width={28} height={28} className="h-6 w-6 object-contain" />
              </a>

              {/* Desktop: full link set */}
              <div className="hidden items-center gap-1 lg:flex">
                {DOCK_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={activeHref === link.href ? "true" : undefined}
                    className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    {activeHref === link.href && (
                      <motion.span
                        layoutId="dock-active-pill"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }}
                      />
                    )}
                    <span className={`relative z-10 ${activeHref === link.href ? "text-white" : "text-white/60 hover:text-white/85"}`}>
                      {link.label}
                    </span>
                  </a>
                ))}
              </div>

              {/* Mobile: compact link set + menu toggle */}
              <div className="flex items-center gap-1 lg:hidden">
                {MOBILE_DOCK_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={activeHref === link.href ? "true" : undefined}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeHref === link.href ? "text-white" : "text-white/60"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open menu"
                  aria-expanded={menuOpen}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/70"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                    <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <a
                href={TICKET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-azure px-4 py-2 text-sm font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04] active:scale-[0.98] sm:px-5"
              >
                Tickets
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-modal bg-royal-deep lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              initial={reduceMotion ? { opacity: 0 } : { y: -16, opacity: 0 }}
              animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.05, ease: EASE }}
              className="flex h-full flex-col items-center justify-center gap-8 px-6"
              aria-label="Mobile"
            >
              {DOCK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-3xl font-semibold text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={TICKET_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-azure px-8 py-3 text-base font-semibold text-ink"
              >
                Get Tickets
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full text-white"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
                </svg>
              </button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
