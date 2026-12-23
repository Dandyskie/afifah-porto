"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Toast() {
  const { toastMessage, dismissToast } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--text-primary)] px-4 py-2.5 text-sm text-[var(--bg-primary)] shadow-sm"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
              strokeWidth={1.75}
            />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-[var(--bg-primary)]/70 transition-colors hover:text-[var(--bg-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
