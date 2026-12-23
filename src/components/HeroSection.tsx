"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { ASSETS } from "@/data/assets";
import { profile } from "@/data/profile";
import { EDITORIAL_EASE } from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

export function HeroSection() {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="pt-8 pb-12 sm:pt-10 sm:pb-16 md:pt-14 md:pb-18"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-12">
          <div className="md:col-span-7">
            <motion.div
              {...fadeUp(0)}
              className="mb-4 flex items-center gap-2.5 text-xs font-medium text-[var(--text-secondary)]"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-secondary)]"
              />
              <span className="leading-snug">{t.hero.status}</span>
            </motion.div>

            <h1 className="font-serif text-[2.5rem] leading-[1.06] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-[3.125rem] md:text-[3.625rem]">
              <SplitText
                text={t.hero.headlinePrefix}
                tag="span"
                splitType="words"
                effect="rise"
                mask
                trigger="load"
                delay={55}
                duration={0.85}
                textAlign="left"
                className="block"
              />
              <SplitText
                text={t.hero.headlineAccent}
                tag="span"
                splitType="chars"
                effect="rise"
                mask
                trigger="load"
                delay={35}
                duration={0.9}
                textAlign="left"
                className="block italic text-[var(--accent-text)]"
              />
            </h1>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-5 max-w-[56ch] text-[0.9375rem] leading-[1.7] text-[var(--text-secondary)] md:text-base md:leading-[1.68]"
            >
              {t.hero.subheadline}
            </motion.p>

            <motion.div
              {...fadeUp(0.28)}
              className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--accent-text)] px-7 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
              >
                {t.hero.primaryCta}
              </a>
              <a
                href="#links"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-6 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--text-secondary)]/50 hover:bg-[var(--bg-surface)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
              >
                {t.hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.72,
                    delay: 0.14,
                    ease: EDITORIAL_EASE,
                  },
                })}
            style={shouldReduceMotion ? undefined : { y: portraitY }}
            className="md:col-span-5"
          >
            <div className="relative mx-auto max-w-[300px] sm:max-w-[340px] md:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-x-3 -top-2.5 bottom-7 rounded-t-full rounded-b-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                {!imgError ? (
                  <Image
                    src={ASSETS.heroPortrait}
                    alt={t.hero.portraitAlt}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 768px) 320px, 420px"
                    className="object-cover object-top"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[var(--bg-surface)] to-[var(--bg-surface-alt)] p-6 text-center">
                    <span className="font-serif text-3xl italic text-[var(--accent-text)]">
                      {profile.displayName}
                    </span>
                    <span className="mt-2 text-xs tracking-widest uppercase text-[var(--text-secondary)]">
                      Surakarta
                    </span>
                  </div>
                )}
              </div>

              <div className="relative mt-3 flex items-center justify-between px-1 text-xs text-[var(--text-secondary)]">
                <span className="font-serif text-sm italic text-[var(--text-primary)]">
                  {profile.fullName}
                </span>
                <span>Surakarta, ID</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...fadeUp(0.36)}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--border-subtle)] md:mt-14 md:grid-cols-4"
        >
          {t.hero.highlights.map((item) => (
            <div
              key={item.value}
              className="bg-[var(--bg-surface-alt)] px-4 py-4 sm:px-5 sm:py-5"
            >
              <p className="font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-[1.625rem]">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
