"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";

const noopSubscribe = () => () => {};

export function Footer() {
  const { t } = useLanguage();
  const currentYear = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-8 sm:py-10">
      <div className="mx-auto flex max-w-[1080px] flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--text-secondary)] sm:flex-row sm:px-8 md:px-10">
        <p>
          © {currentYear} {profile.displayName}. {t.footer.rights}
        </p>

        <div className="flex items-center gap-2">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <Mail className="h-4 w-4" strokeWidth={1.5} />
          </a>

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px bg-[var(--border-subtle)]"
          />

          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
