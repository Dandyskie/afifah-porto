"use client";

import { ArrowUpRight, Copy, Download, FileText, PlaySquare } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { copyTextWithFallback } from "@/lib/clipboard";
import { MotionReveal } from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

export function LinksAndKitSection() {
  const { lang, t, showToast } = useLanguage();

  const bioText = profile.shortSpeakerBio[lang];

  const handleCopyBio = async () => {
    const ok = await copyTextWithFallback(bioText);
    showToast(
      ok ? t.linksAndKit.kit.bioCopiedToast : t.contact.copyFallbackToast
    );
  };

  const mediaKitWaHref = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    t.linksAndKit.kit.mediaKitWaMessage
  )}`;

  const socialItems = [
    {
      id: "linkedin",
      title: "LinkedIn",
      description: t.linksAndKit.socials.linkedinDesc,
      href: profile.links.linkedin,
      icon: LinkedinIcon,
      visible: true,
    },
    {
      id: "instagram",
      title: "Instagram",
      description: t.linksAndKit.socials.instagramDesc,
      href: profile.links.instagram,
      icon: InstagramIcon,
      visible: true,
    },
    {
      id: "tiktok",
      title: "TikTok",
      description: t.linksAndKit.socials.tiktokDesc,
      href: profile.links.tiktok,
      icon: PlaySquare,
      visible: Boolean(profile.links.tiktok),
    },
    {
      id: "youtube",
      title: "YouTube",
      description: t.linksAndKit.socials.youtubeDesc,
      href: profile.links.youtube,
      icon: PlaySquare,
      visible: Boolean(profile.links.youtube),
    },
  ].filter((item) => item.visible);

  const cvHref = profile.links.cvPdf || "#contact";
  const isCvExternal = Boolean(profile.links.cvPdf);

  return (
    <section
      id="links"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-14 sm:py-16 md:py-20"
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
          className="mt-3 block font-serif text-[1.875rem] leading-[1.15] font-medium tracking-[-0.01em] text-[var(--text-primary)] md:text-[2.375rem]"
        />

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 md:grid-cols-12 md:gap-10">
          <MotionReveal delay={0.06} className="flex flex-col md:col-span-7">
            <p className="mb-3 text-xs font-semibold tracking-wider uppercase text-[var(--text-secondary)]">
              {t.linksAndKit.socialColumnTitle}
            </p>

            <div className="flex-1 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[76px] items-center justify-between gap-4 py-4 transition-colors hover:bg-[var(--bg-primary)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] sm:px-3"
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        className="h-5 w-5 shrink-0 text-[var(--accent-text)]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-base">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                      strokeWidth={1.5}
                    />
                  </a>
                );
              })}

              <a
                href={cvHref}
                target={isCvExternal ? "_blank" : undefined}
                rel={isCvExternal ? "noopener noreferrer" : undefined}
                className="group flex min-h-[76px] items-center justify-between gap-4 py-4 transition-colors hover:bg-[var(--bg-primary)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] sm:px-3"
              >
                <div className="flex items-center gap-4">
                  <FileText
                    className="h-5 w-5 shrink-0 text-[var(--accent-text)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-base">
                      {t.linksAndKit.socials.cvTitle}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {isCvExternal
                        ? t.linksAndKit.socials.cvDescAvailable
                        : t.linksAndKit.socials.cvDescRequest}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12} className="md:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-text)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <div>
                <p className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)]">
                  {t.linksAndKit.kit.badge}
                </p>

                <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {t.linksAndKit.kit.title}
                </h3>

                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      {t.linksAndKit.kit.bioLabel}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyBio}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--accent-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                    >
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{t.linksAndKit.kit.copyBio}</span>
                    </button>
                  </div>
                  <blockquote className="mt-3 border-l-2 border-[var(--accent-primary)] pl-4 text-xs leading-[1.7] text-[var(--text-secondary)]">
                    {bioText}
                  </blockquote>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {profile.links.pressPhotos ? (
                  <a
                    href={profile.links.pressPhotos}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    <span>{t.linksAndKit.kit.downloadPhotos}</span>
                  </a>
                ) : (
                  <a
                    href={mediaKitWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t.linksAndKit.kit.requestPhotosNote}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    <span>
                      {t.linksAndKit.kit.downloadPhotos} (
                      {t.linksAndKit.kit.requestPhotosNote})
                    </span>
                  </a>
                )}

                <a
                  href={mediaKitWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-text)] px-4 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                >
                  <span>{t.linksAndKit.kit.requestMediaKit}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
