import { ASSETS } from "@/data/assets";
import type { ProfileConfig, TestimonialItem } from "@/types/profile";

export const profile: ProfileConfig = {
  displayName: "Afifah Ayu",
  fullName: "Afifah Ayu Izzah Az-Zahra",
  email: "affhayuia@gmail.com",
  location: "Surakarta, Central Java, Indonesia",
  whatsappNumber: "6280000000000", // TODO_DEPLOY: Ganti dengan nomor WA aktif
  links: {
    linkedin: "https://linkedin.com", // TODO_DEPLOY: Ganti URL LinkedIn asli
    instagram: "https://instagram.com", // TODO_DEPLOY: Ganti URL Instagram asli
    tiktok: "", // TODO_DEPLOY: Opsional — isi jika ingin menampilkan tautan TikTok
    youtube: "", // TODO_DEPLOY: Opsional — isi jika ingin menampilkan tautan YouTube
    pressPhotos: "", // TODO_DEPLOY: Opsional — tautan Google Drive Press Photos
    cvPdf: "", // TODO_DEPLOY: Opsional — misal "/docs/cv-afifah-ayu.pdf"
  },
  voiceIntro: {
    enabled: true,
    src: ASSETS.voiceIntroDefault,
    sources: ASSETS.voiceIntroByLang,
  },
  features: {
    showTestimonials: false,
  },
  shortSpeakerBio: {
    en: "Afifah Ayu Izzah Az-Zahra is an English Language Education practitioner, EFL teacher, MC, and event host based in Surakarta. With over 4 years of teaching experience—including inclusive education and community leadership—alongside her passion for broadcasting and public speaking, she brings warmth, clarity, and engaging presence to classrooms and stages.",
    id: "Afifah Ayu Izzah Az-Zahra adalah pengajar bahasa Inggris (EFL), MC, dan event host asal Surakarta. Berbekal lebih dari 4 tahun pengalaman mengajar—termasuk pendidikan inklusif dan kepemimpinan komunitas—serta ketertarikan kuat di dunia penyiaran, ia menghadirkan pembawaan yang hangat, komunikatif, dan berkesan di ruang kelas maupun panggung acara.",
  },
};

export const testimonials: TestimonialItem[] = [];
