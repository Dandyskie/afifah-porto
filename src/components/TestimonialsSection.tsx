"use client";

import { useLanguage } from "@/context/LanguageContext";
import { profile, testimonials } from "@/data/profile";
import { MotionReveal } from "@/components/MotionReveal";

export function TestimonialsSection() {
  const { lang, t } = useLanguage();

  if (!profile.features.showTestimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="border-y border-[var(--border-subtle)]/70 bg-[var(--bg-surface-alt)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1040px] px-5 md:px-10">
        <MotionReveal>
          <p className="text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.14em] uppercase text-[var(--accent-primary)] md:text-xs">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.18] font-medium tracking-[-0.01em] text-[var(--text-primary)] md:text-[2.25rem]">
            {t.testimonials.heading}
          </h2>
        </MotionReveal>

        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="flex min-w-[82%] snap-start flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 md:min-w-0"
            >
              <p className="font-serif text-xl leading-relaxed italic text-[var(--text-primary)]">
                “{item.quote[lang]}”
              </p>
              <footer className="mt-5 border-t border-[var(--border-subtle)] pt-3">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.author}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {item.role[lang]}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
