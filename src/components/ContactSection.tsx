"use client";

import { ArrowUpRight, Copy, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { copyTextWithFallback } from "@/lib/clipboard";
import { MotionReveal } from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

export function ContactSection() {
  const { t, showToast } = useLanguage();

  const whatsappHref = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    t.contact.whatsappPrefill
  )}`;

  const handleCopyEmail = async () => {
    const ok = await copyTextWithFallback(profile.email);
    showToast(ok ? t.contact.emailCopiedToast : t.contact.copyFallbackToast);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <MotionReveal>
              <p className="text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)] md:text-xs">
                {t.contact.eyebrow}
              </p>
            </MotionReveal>

            <SplitText
              text={t.contact.heading}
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
              className="mt-3 block pb-1 font-serif text-[2rem] leading-[1.18] font-medium tracking-[-0.015em] text-[var(--text-primary)] md:text-[2.5rem]"
            />

            <MotionReveal delay={0.1}>
              <p className="mt-4 max-w-[50ch] text-[0.9375rem] leading-[1.75] text-[var(--text-secondary)] md:text-base">
                {t.contact.subtext}
              </p>
              <p className="mt-6 max-w-[50ch] border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t.contact.footerNote}
              </p>
            </MotionReveal>
          </div>

          <MotionReveal
            delay={0.08}
            className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] md:col-span-6"
          >
            <div className="py-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                <span>{t.contact.whatsappTitle}</span>
              </div>
              <p className="mt-2 font-serif text-xl font-medium text-[var(--text-primary)]">
                +62 877-1765-3313
              </p>
              <p className="mt-1.5 max-w-[46ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.contact.whatsappDesc}
              </p>
              <div className="mt-5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--accent-text)] px-6 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                >
                  <span>{t.contact.whatsappCta}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="py-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                <span>{t.contact.emailTitle}</span>
              </div>
              <p className="mt-2 font-serif text-2xl font-medium text-[var(--text-primary)] select-all">
                {profile.email}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-5 text-sm font-medium text-[var(--bg-primary)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.contact.sendEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-transparent px-5 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--bg-surface)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                >
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.contact.copyEmail}</span>
                </button>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
