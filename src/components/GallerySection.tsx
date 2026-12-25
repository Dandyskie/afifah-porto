"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { galleryItems } from "@/data/gallery";
import type { GalleryItem } from "@/types/profile";
import { EDITORIAL_EASE, MotionReveal } from "@/components/MotionReveal";
import SplitText from "@/components/SplitText";

type GalleryFilter = "all" | "hosting" | "education";

export function GallerySection() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filters: Array<{ id: GalleryFilter; label: string }> = [
    { id: "all", label: t.gallery.filters.all },
    { id: "hosting", label: t.gallery.filters.hosting },
    { id: "education", label: t.gallery.filters.education },
  ];

  const visibleItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedItem) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <MotionReveal>
              <p className="text-[0.6875rem] leading-[1.2] font-semibold tracking-[0.12em] uppercase text-[var(--accent-text)] md:text-xs">
                {t.gallery.eyebrow}
              </p>
            </MotionReveal>
            <SplitText
              text={t.gallery.heading}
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
          </div>

          <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-[var(--border-subtle)] sm:gap-6">
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={active}
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center pb-2.5 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)] ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="gallery-active-underline"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent-text)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout={!shouldReduceMotion}
          className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const isBroken = Boolean(failedImages[item.id]);
              return (
                <motion.button
                  key={item.id}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                    {!isBroken ? (
                      <Image
                        src={item.imageSrc}
                        alt={item.title[lang]}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-4">
                        <span className="text-[0.6875rem] font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                          {item.year}
                        </span>
                        <span className="font-serif text-lg text-[var(--text-primary)]">
                          {item.title[lang]}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 space-y-1 px-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="line-clamp-1 text-xs leading-snug font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)] sm:text-sm">
                        {item.title[lang]}
                      </p>
                      <span className="shrink-0 font-sans text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                        {item.year}
                      </span>
                    </div>
                    <p className="line-clamp-1 text-[0.6875rem] leading-snug text-[var(--text-secondary)] sm:text-xs">
                      {item.role[lang]}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={selectedItem ? selectedItem.title[lang] : undefined}
        onClose={() => setSelectedItem(null)}
        onClick={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || e.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          const inside =
            rect.top <= e.clientY &&
            e.clientY <= rect.top + rect.height &&
            rect.left <= e.clientX &&
            e.clientX <= rect.left + rect.width;
          if (!inside) {
            setSelectedItem(null);
          }
        }}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-0 text-[var(--text-primary)] shadow-xl"
      >
        {selectedItem && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label={t.gallery.closeModalAria}
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--text-primary)]/85 text-white transition-colors hover:bg-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface)]">
              {!failedImages[selectedItem.id] ? (
                <Image
                  src={selectedItem.imageSrc}
                  alt={selectedItem.title[lang]}
                  fill
                  fetchPriority="low"
                  sizes="(max-width: 768px) 95vw, 672px"
                  className="object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center">
                  <span className="font-serif text-2xl text-[var(--text-secondary)]">
                    {selectedItem.title[lang]}
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-[var(--border-subtle)] p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-text)]">
                {selectedItem.year}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--text-primary)]">
                {selectedItem.title[lang]}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {selectedItem.role[lang]}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
