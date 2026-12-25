"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { formatAudioTime, useVoicePlayer } from "@/hooks/useVoicePlayer";

interface SingleVoicePillProps {
  id: string;
  src: string;
  label: string;
  badge: string;
  playAria: string;
  pauseAria: string;
}

function SingleVoicePill({
  id,
  src,
  label,
  badge,
  playAria,
  pauseAria,
}: SingleVoicePillProps) {
  const { t, showToast } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const { isPlaying, currentTime, duration, progress, toggle } = useVoicePlayer(
    {
      id,
      src,
      onUnavailable: () => showToast(t.about.voice.preparingToast),
    }
  );

  const timeLabel = isPlaying
    ? `${formatAudioTime(currentTime)} / ${duration > 0 ? formatAudioTime(duration) : "0:00"}`
    : duration > 0
      ? formatAudioTime(duration)
      : t.about.voice.idleSublabel;

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={isPlaying ? pauseAria : playAria}
      aria-pressed={isPlaying}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      className={`group relative flex min-h-[56px] w-full items-center justify-between gap-3 overflow-hidden rounded-full border px-3.5 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] ${
        isPlaying
          ? "border-[var(--accent-text)] bg-[var(--bg-primary)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-text)]/60"
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-text)] text-white transition-colors group-hover:bg-[var(--accent-deep)]">
          {isPlaying ? (
            <Pause className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Play className="ml-0.5 h-4 w-4" strokeWidth={1.75} />
          )}
        </span>

        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm leading-tight font-medium text-[var(--text-primary)]">
            {label}
          </span>
          <span className="mt-0.5 text-xs leading-tight text-[var(--text-secondary)] tabular-nums">
            {isPlaying
              ? `${t.about.voice.playingSublabel} · ${timeLabel}`
              : timeLabel}
          </span>
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-2 pr-1">
        {isPlaying && (
          <span aria-hidden="true" className="flex h-3.5 items-end gap-0.5">
            <span className="w-0.5 animate-pulse rounded-full bg-[var(--accent-text)] [height:55%]" />
            <span className="w-0.5 animate-pulse rounded-full bg-[var(--accent-text)] [animation-delay:150ms] [height:100%]" />
            <span className="w-0.5 animate-pulse rounded-full bg-[var(--accent-text)] [animation-delay:300ms] [height:70%]" />
            <span className="w-0.5 animate-pulse rounded-full bg-[var(--accent-text)] [animation-delay:450ms] [height:85%]" />
          </span>
        )}
        <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wider text-[var(--text-secondary)]">
          {badge}
        </span>
      </span>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent-text)] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </motion.button>
  );
}

export function VoiceButton() {
  const { t } = useLanguage();

  if (!profile.voiceIntro.enabled) return null;

  return (
    <div className="max-w-[340px] space-y-3">
      <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
        <Volume2
          className="h-3.5 w-3.5 text-[var(--accent-text)]"
          strokeWidth={1.75}
        />
        <span>{t.about.voice.groupLabel}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        <SingleVoicePill
          id="voice-en"
          src={profile.voiceIntro.sources.en}
          label={t.about.voice.englishLabel}
          badge="EN"
          playAria={t.about.voice.playEnglishAria}
          pauseAria={t.about.voice.pauseEnglishAria}
        />
        <SingleVoicePill
          id="voice-id"
          src={profile.voiceIntro.sources.id}
          label={t.about.voice.indonesianLabel}
          badge="ID"
          playAria={t.about.voice.playIndonesianAria}
          pauseAria={t.about.voice.pauseIndonesianAria}
        />
      </div>
    </div>
  );
}
