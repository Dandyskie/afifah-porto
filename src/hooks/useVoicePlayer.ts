"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseVoicePlayerOptions {
  id: string;
  src: string;
  onUnavailable?: () => void;
}

interface PlayerState {
  src: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  hasError: boolean;
}

const VOICE_PLAY_EVENT = "afifah-voice-play";

export function useVoicePlayer({
  id,
  src,
  onUnavailable,
}: UseVoicePlayerOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<PlayerState>({
    src,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    hasError: false,
  });

  useEffect(() => {
    const audio = new Audio(src);
    audio.preload = "metadata";
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      setState({
        src,
        isPlaying: false,
        currentTime: 0,
        duration: Number.isFinite(audio.duration) ? audio.duration : 0,
        hasError: false,
      });
    };

    const handleTimeUpdate = () => {
      setState((prev) => ({
        ...prev,
        src,
        currentTime: audio.currentTime,
      }));
    };

    const handleEnded = () => {
      audio.currentTime = 0;
      setState((prev) => ({
        ...prev,
        src,
        isPlaying: false,
        currentTime: 0,
      }));
    };

    const handleError = () => {
      setState({
        src,
        isPlaying: false,
        currentTime: 0,
        duration: 0,
        hasError: true,
      });
    };

    const handleOtherVoicePlay = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail !== id && !audio.paused) {
        audio.pause();
        setState((prev) => ({ ...prev, src, isPlaying: false }));
      }
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);
    window.addEventListener(VOICE_PLAY_EVENT, handleOtherVoicePlay);

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      window.removeEventListener(VOICE_PLAY_EVENT, handleOtherVoicePlay);
      audioRef.current = null;
    };
  }, [id, src]);

  const isCurrent = state.src === src;
  const isPlaying = isCurrent ? state.isPlaying : false;
  const currentTime = isCurrent ? state.currentTime : 0;
  const duration = isCurrent ? state.duration : 0;
  const hasError = isCurrent ? state.hasError : false;

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || hasError) {
      onUnavailable?.();
      return;
    }

    if (isPlaying) {
      audio.pause();
      setState((prev) => ({ ...prev, src, isPlaying: false }));
      return;
    }

    try {
      window.dispatchEvent(new CustomEvent(VOICE_PLAY_EVENT, { detail: id }));
      await audio.play();
      setState((prev) => ({ ...prev, src, isPlaying: true }));
    } catch {
      setState((prev) => ({
        ...prev,
        src,
        isPlaying: false,
        hasError: true,
      }));
      onUnavailable?.();
    }
  }, [hasError, id, isPlaying, onUnavailable, src]);

  const progress =
    duration > 0
      ? Math.min(100, Math.max(0, (currentTime / duration) * 100))
      : 0;

  return {
    isPlaying,
    currentTime,
    duration,
    progress,
    hasError,
    toggle,
  };
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
