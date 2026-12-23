"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MotionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="flex flex-col justify-between md:sticky md:top-24 md:col-span-5 md:self-start">
            <div>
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
                className="mt-3 block font-serif text-[1.875rem] leading-[1.15] font-medium tracking-[-0.01em] text-[var(--text-primary)] md:text-[2.375rem]"
              />

              <MotionReveal delay={0.1}>
                <p className="mt-4 max-w-[42ch] text-[0.9375rem] leading-[1.7] text-[var(--text-secondary)]">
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
          </div>

          <StaggerContainer className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] md:col-span-7">
            {t.services.cards.map((card, idx) => {
              const indexLabel = String(idx + 1).padStart(2, "0");
              return (
                <StaggerItem key={card.id}>
                  <article className="group py-6 transition-colors first:pt-5 last:pb-5 sm:py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-serif text-xl italic text-[var(--accent-text)]">
                          {indexLabel}
                        </span>
                        <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-1 md:text-xl">
                          {card.title}
                        </h3>
                      </div>

                      <span className="shrink-0 text-xs font-medium text-[var(--accent-secondary-text)]">
                        {card.tag}
                      </span>
                    </div>

                    <p className="mt-2.5 max-w-[58ch] pl-8 text-[0.9375rem] leading-[1.7] text-[var(--text-secondary)] md:leading-[1.65]">
                      {card.description}
                    </p>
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
