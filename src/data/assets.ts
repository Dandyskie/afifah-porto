import type { Lang } from "@/types/profile";

export const ASSETS = {
  heroPortrait: "/images/hero-portrait.jpg",
  ogImage: "/og-image.png",
  unisriLogo: "/logo/Unisri_logo.jpeg",
  voiceIntroDefault: "/audio/voice-intro.mp3",
  voiceIntroByLang: {
    en: "/audio/voice-intro-en.mp3",
    id: "/audio/voice-intro-id.mp3",
  } satisfies Record<Lang, string>,
  gallery: {
    image1: "/images/gallery/image1.jpg",
    image2: "/images/gallery/image2.jpg",
    image3: "/images/gallery/image3.jpg",
    image4: "/images/gallery/image4.jpg",
    image5: "/images/gallery/image5.jpg",
    image6: "/images/gallery/image6.jpg",
  },
} as const;
