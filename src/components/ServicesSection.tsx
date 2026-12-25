"use client";

import { ArrowRight, BookOpen, Mic, Radio } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MotionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

const SERVICE_ICONS = {
  mc: Mic,
  broadcast: Radio,
  education: BookOpen,
} as const;

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <MotionReveal>
              <p className="text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)] md:text-xs">
                {t.services.eyebrow}
              </p>
            </MotionReveal>
            <SplitText
              text={t.services.heading}
              tag="h2"
              splitType="words"
              effect="rise"
              mask
              trigger="view"
              threshold={0.15}
              rootMargin="-30px"
              delay={45}
              duration={0.85}
              textAlign="left"
              className="mt-3 block pb-1 font-serif text-[1.875rem] leading-[1.2] font-medium tracking-[-0.01em] text-[var(--text-primary)] md:text-[2.25rem]"
            />

            <MotionReveal delay={0.1}>
              <p className="mt-4 max-w-[44ch] text-[0.9375rem] leading-[1.75] text-[var(--text-secondary)]">
                {t.services.lead}
              </p>

              <div className="mt-6">
                <a
                  href="#contact"
                  className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--accent-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                >
                  <span>{t.services.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </a>
              </div>
            </MotionReveal>
          </div>

          <StaggerContainer className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] md:col-span-7">
            {t.services.cards.map((card) => {
              const Icon = SERVICE_ICONS[card.id];
              return (
                <StaggerItem key={card.id}>
                  <article className="group grid grid-cols-[2.75rem_1fr] items-start gap-x-4 py-6 sm:py-7">
                    <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--accent-text)] transition-colors duration-200 group-hover:bg-[var(--accent-text)] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)] md:text-xl">
                          {card.title}
                        </h3>
                        <span className="text-xs font-medium text-[var(--accent-secondary-text)]">
                          {card.tag}
                        </span>
                      </div>

                      <p className="mt-2.5 max-w-[58ch] text-[0.9375rem] leading-[1.72] text-[var(--text-secondary)]">
                        {card.description}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
