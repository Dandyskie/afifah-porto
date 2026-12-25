"use client";

import { useLanguage } from "@/context/LanguageContext";
import { MotionReveal } from "@/components/MotionReveal";
import { VoiceButton } from "@/components/VoiceButton";
import SplitText from "@/components/SplitText";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <MotionReveal>
              <p className="text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)] md:text-xs">
                {t.about.eyebrow}
              </p>
            </MotionReveal>

            <SplitText
              text={t.about.heading}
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

            <MotionReveal delay={0.12} className="mt-7">
              <VoiceButton />
            </MotionReveal>
          </div>

          <MotionReveal delay={0.08} className="md:col-span-7">
            <div className="space-y-5 text-[0.9375rem] leading-[1.78] text-[var(--text-secondary)] md:text-base md:leading-[1.75]">
              <p className="max-w-[62ch]">{t.about.paragraphs[0]}</p>
              <p className="max-w-[62ch]">{t.about.paragraphs[1]}</p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--border-subtle)] pt-6">
              {t.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.6875rem] font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-snug font-medium text-[var(--text-primary)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
              <ul className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs font-medium text-[var(--text-secondary)]">
                {t.about.pills.map((pill, idx) => (
                  <li key={pill} className="flex items-center gap-3.5">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-[var(--accent-text)]"
                      >
                        /
                      </span>
                    )}
                    <span>{pill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
