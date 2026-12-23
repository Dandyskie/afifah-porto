import { ASSETS } from "@/data/assets";
import type { GalleryItem } from "@/types/profile";

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-smpn18",
    title: {
      en: "Worksheet Teaching Session",
      id: "Sesi Pembelajaran Worksheet",
    },
    role: {
      en: "English Teacher Intern · SMPN 18 Surakarta",
      id: "Guru Bahasa Inggris (Magang) · SMPN 18 Surakarta",
    },
    year: "2026",
    category: "education",
    imageSrc: ASSETS.gallery.image2,
  },
  {
    id: "gal-smpn7",
    title: {
      en: "English Classroom Teaching",
      id: "Pengajaran Kelas Bahasa Inggris",
    },
    role: {
      en: "University Intern · SMPN 7 Surakarta",
      id: "Asisten Pengajar Magang · SMPN 7 Surakarta",
    },
    year: "2025",
    category: "education",
    imageSrc: ASSETS.gallery.image1,
  },
  {
    id: "gal-angsana",
    title: {
      en: "Community Teaching — Bersama Wujudkan Karsa",
      id: "Pengajaran Komunitas — Bersama Wujudkan Karsa",
    },
    role: {
      en: "Vice Chair 2 & Volunteer · Sekolah Angsana",
      id: "Wakil Ketua 2 & Pengajar Relawan · Sekolah Angsana",
    },
    year: "2024",
    category: "education",
    imageSrc: ASSETS.gallery.image5,
  },
  {
    id: "gal-himaris",
    title: {
      en: "Community Service Event (Pengabdian Masyarakat)",
      id: "Agenda Pengabdian Masyarakat",
    },
    role: {
      en: "Master of Ceremony · HIMARIS",
      id: "Master of Ceremony · HIMARIS",
    },
    year: "2024",
    category: "hosting",
    imageSrc: ASSETS.gallery.image4,
  },
  {
    id: "gal-stage-presence",
    title: {
      en: "Public Speaking & Creative Stage Presence",
      id: "Public Speaking & Kehadiran Panggung",
    },
    role: {
      en: "Event Host & MC · Surakarta & Yogyakarta",
      id: "Event Host & MC · Surakarta & Yogyakarta",
    },
    year: "2024",
    category: "hosting",
    imageSrc: ASSETS.gallery.image3,
  },
  {
    id: "gal-hospitality-hosting",
    title: {
      en: "Formal & Semi-Formal Event Hosting",
      id: "Hosting Acara Formal & Semi-Formal",
    },
    role: {
      en: "MC & Event Host · Central Java & DIY",
      id: "MC & Event Host · Jawa Tengah & DIY",
    },
    year: "2024",
    category: "hosting",
    imageSrc: ASSETS.gallery.image6,
  },
];
