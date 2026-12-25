"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { EDITORIAL_EASE } from "@/components/MotionReveal";

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#journey", label: t.nav.journey },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#links", label: t.nav.links },
  ];

  const renderLanguageSwitch = (compact = false) => (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex h-10 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-0.5"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`inline-flex h-8.5 items-center rounded-full px-3 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] ${
          lang === "en"
            ? "bg-[var(--accent-text)] text-white"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        } ${compact ? "min-w-[46px] justify-center" : ""}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("id")}
        aria-pressed={lang === "id"}
        className={`inline-flex h-8.5 items-center rounded-full px-3 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] ${
          lang === "id"
            ? "bg-[var(--accent-text)] text-white"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        } ${compact ? "min-w-[46px] justify-center" : ""}`}
      >
        ID
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-5 sm:px-8 md:px-10">
        <a
          href="#home"
          className="font-serif text-[1.625rem] font-semibold tracking-tight text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
        >
          {profile.displayName}
          <span className="text-[var(--accent-text)]">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-[0.8125rem] font-medium tracking-wide text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[var(--accent-text)] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 md:flex">
            {renderLanguageSwitch()}
            <a
              href="#contact"
              className="inline-flex h-10 items-center rounded-full bg-[var(--accent-text)] px-5 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
            >
              {t.nav.book}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[1.5px] w-full origin-left bg-[var(--accent-primary)]"
        />
      )}

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, height: "auto" }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] md:hidden"
          >
            <div className="px-5 pt-4 pb-6">
              <div className="divide-y divide-[var(--border-subtle)]/70">
                {navLinks.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-between py-2.5 text-[0.9375rem] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-sans text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[var(--text-secondary)]"
                      strokeWidth={1.5}
                    />
                  </a>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                  <Globe
                    className="h-4 w-4 text-[var(--accent-text)]"
                    strokeWidth={1.5}
                  />
                  <span>{t.nav.languageLabel}</span>
                </div>
                {renderLanguageSwitch(true)}
              </div>

              <div className="mt-5">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-text)] px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-deep)]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
