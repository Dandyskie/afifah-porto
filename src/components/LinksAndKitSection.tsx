"use client";

import {
  ArrowUpRight,
  Briefcase,
  Camera,
  FileText,
  Mail,
  MessageCircle,
  PlaySquare,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import {
  MotionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

export function LinksAndKitSection() {
  const { t } = useLanguage();

  const whatsappHref = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    t.contact.whatsappPrefill
  )}`;

  const socialItems = [
    {
      id: "linkedin",
      title: "LinkedIn",
      handle: "afifah-ayu",
      description: t.linksAndKit.socials.linkedinDesc,
      href: profile.links.linkedin,
      icon: Briefcase,
      external: true,
      visible: true,
    },
    {
      id: "instagram",
      title: "Instagram",
      handle: "@afifa.aia",
      description: t.linksAndKit.socials.instagramDesc,
      href: profile.links.instagram,
      icon: Camera,
      external: true,
      visible: true,
    },
    {
      id: "whatsapp",
      title: t.contact.whatsappTitle,
      handle: "+62 877-1765-3313",
      description: t.contact.whatsappDesc,
      href: whatsappHref,
      icon: MessageCircle,
      external: true,
      visible: true,
    },
    {
      id: "email",
      title: t.contact.emailTitle,
      handle: profile.email,
      description: t.linksAndKit.socials.cvDescRequest,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
      visible: true,
    },
    {
      id: "tiktok",
      title: "TikTok",
      handle: "",
      description: t.linksAndKit.socials.tiktokDesc,
      href: profile.links.tiktok,
      icon: PlaySquare,
      external: true,
      visible: Boolean(profile.links.tiktok),
    },
    {
      id: "youtube",
      title: "YouTube",
      handle: "",
      description: t.linksAndKit.socials.youtubeDesc,
      href: profile.links.youtube,
      icon: PlaySquare,
      external: true,
      visible: Boolean(profile.links.youtube),
    },
    {
      id: "cv",
      title: t.linksAndKit.socials.cvTitle,
      handle: "PDF",
      description: t.linksAndKit.socials.cvDescAvailable,
      href: profile.links.cvPdf,
      icon: FileText,
      external: true,
      visible: Boolean(profile.links.cvPdf),
    },
  ].filter((item) => item.visible);

  return (
    <section
      id="links"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <MotionReveal>
          <p className="text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)] md:text-xs">
            {t.linksAndKit.eyebrow}
          </p>
        </MotionReveal>

        <SplitText
          text={t.linksAndKit.heading}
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

        <StaggerContainer className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {socialItems.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.id}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex h-full min-h-[96px] items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--accent-text)] transition-colors group-hover:bg-[var(--accent-text)] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <p className="text-base font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </p>
                        {item.handle && (
                          <span className="text-xs font-medium text-[var(--accent-text)]">
                            {item.handle}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                    strokeWidth={1.5}
                  />
                </a>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
