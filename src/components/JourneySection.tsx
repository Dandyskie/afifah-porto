"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  certificationItems,
  educationItems,
  experienceItems,
  leadershipAndMcItems,
} from "@/data/journey";
import { profile } from "@/data/profile";
import { EDITORIAL_EASE, MotionReveal } from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

type JourneyTab = "experience" | "leadership" | "education";

export function JourneySection() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<JourneyTab>("experience");
  const shouldReduceMotion = useReducedMotion();

  const tabs: Array<{ id: JourneyTab; label: string }> = [
    { id: "experience", label: t.journey.tabs.experience },
    { id: "leadership", label: t.journey.tabs.leadership },
    { id: "education", label: t.journey.tabs.education },
  ];

  const activeItems =
    activeTab === "experience" ? experienceItems : leadershipAndMcItems;
  const activeSummary = t.journey.tabSummaries[activeTab];

  return (
    <section
      id="journey"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <MotionReveal>
              <p className="text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)] md:text-xs">
                {t.journey.eyebrow}
              </p>
            </MotionReveal>

            <SplitText
              text={t.journey.heading}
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
              className="mt-3 block max-w-xl pb-1 font-serif text-[1.875rem] leading-[1.2] font-medium tracking-[-0.01em] text-[var(--text-primary)] md:text-[2.25rem]"
            />
          </div>

          <div
            role="tablist"
            aria-label={t.journey.heading}
            className="no-scrollbar flex gap-6 overflow-x-auto border-b border-[var(--border-subtle)] sm:gap-7"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`journey-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`journey-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center pb-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] ${
                    selected
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  {selected && (
                    <motion.span
                      layoutId="journey-active-underline"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent-text)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={`journey-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`journey-tab-${activeTab}`}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
            }
            animate={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
            }
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
          >
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <p className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)]">
                  {activeSummary.note}
                </p>
                <h3 className="mt-2 font-serif text-2xl leading-snug font-medium text-[var(--text-primary)]">
                  {activeSummary.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[var(--text-secondary)]">
                  {activeSummary.body}
                </p>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--accent-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                  >
                    <span>{t.journey.linkedinFooter}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              {activeTab !== "education" ? (
                <div className="space-y-4">
                  {activeItems.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 transition-colors hover:border-[var(--accent-primary)]/70 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                          {item.period}
                        </span>
                        {item.workMode && (
                          <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-0.5 text-[0.6875rem] font-medium text-[var(--text-secondary)]">
                            {item.workMode}
                          </span>
                        )}
                        {item.category && (
                          <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-0.5 text-[0.6875rem] font-medium text-[var(--accent-secondary-text)]">
                            {item.category}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-lg leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                        {item.role[lang]}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                        {item.organization}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>

                      <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-[1.7] text-[var(--text-secondary)]">
                        {item.summary[lang]}
                      </p>

                      {item.skills && item.skills.length > 0 && (
                        <p className="mt-4 border-t border-[var(--border-subtle)]/70 pt-3 text-xs font-medium text-[var(--text-secondary)]">
                          {item.skills.join(" · ")}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--text-secondary)]">
                      {t.journey.educationLabel}
                    </h3>
                    {educationItems.map((edu) => (
                      <article
                        key={edu.id}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5"
                      >
                        <div className="flex items-start gap-3.5">
                          {edu.logoSrc ? (
                            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white p-1">
                              <Image
                                src={edu.logoSrc}
                                alt={edu.institution}
                                fill
                                sizes="44px"
                                className="object-contain p-0.5"
                              />
                            </div>
                          ) : (
                            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--accent-text)]">
                              <GraduationCap className="h-5 w-5" strokeWidth={1.5} />
                            </span>
                          )}

                          <div className="min-w-0">
                            <span className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                              {edu.period}
                            </span>
                            <h4 className="mt-1 text-base leading-snug font-semibold text-[var(--text-primary)]">
                              {edu.institution}
                            </h4>
                            <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                              {edu.program[lang]}
                            </p>
                          </div>
                        </div>

                        {edu.activities && (
                          <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {t.journey.activitiesLabel}: {edu.activities}
                          </p>
                        )}
                        {edu.skills && edu.skills.length > 0 && (
                          <p className="mt-3 border-t border-[var(--border-subtle)]/70 pt-2.5 text-xs font-medium text-[var(--text-secondary)]">
                            {edu.skills.join(" · ")}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--text-secondary)]">
                      {t.journey.certificationsLabel}
                    </h3>
                    {certificationItems.map((cert) => (
                      <article
                        key={cert.id}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5"
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--accent-text)]">
                            <Award className="h-5 w-5" strokeWidth={1.5} />
                          </span>

                          <div className="min-w-0">
                            <span className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                              {cert.issued}
                            </span>
                            <h4 className="mt-1 text-base leading-snug font-semibold text-[var(--text-primary)]">
                              {cert.title}
                            </h4>
                            <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                              {cert.issuer}
                            </p>
                          </div>
                        </div>

                        {cert.skills && cert.skills.length > 0 && (
                          <p className="mt-3 border-t border-[var(--border-subtle)]/70 pt-2.5 text-xs font-medium text-[var(--text-secondary)]">
                            {cert.skills.join(" · ")}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
