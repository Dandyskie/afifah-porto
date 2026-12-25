import { ASSETS } from "@/data/assets";
import type {
  CertificationItem,
  EducationItem,
  JourneyItem,
} from "@/types/profile";

export const experienceItems: JourneyItem[] = [
  {
    id: "exp-smpn18",
    role: {
      en: "English Teacher (Internship)",
      id: "Guru Bahasa Inggris (Magang)",
    },
    organization: "SMPN 18 Surakarta (via Universitas Slamet Riyadi Surakarta)",
    period: "Sep 2026 – Oct 2026",
    workMode: "On-site",
    summary: {
      en: "Delivered classroom English instruction and facilitated interactive student worksheet sessions.",
      id: "Melaksanakan praktik mengajar bahasa Inggris di kelas serta memfasilitasi sesi worksheet interaktif.",
    },
    skills: ["English Teaching", "Worksheet Facilitation"],
  },
  {
    id: "exp-acm",
    role: {
      en: "Freelance Teacher",
      id: "Pengajar Lepas (Freelance Teacher)",
    },
    organization: "Anak Cerdas Mandiri",
    period: "Jan 2026 – Apr 2026",
    location: "Surakarta (SD–SMP)",
    workMode: "On-site",
    summary: {
      en: "Provided flexible on-demand instruction directly to elementary and junior high students, covering study time management and inclusive learning support including children with Down Syndrome.",
      id: "Pengajaran fleksibel on-demand langsung ke siswa SD–SMP; mencakup manajemen waktu belajar serta pendampingan belajar inklusif termasuk anak dengan Down Syndrome.",
    },
    skills: ["Time Management", "Inclusive Education", "Down Syndrome Support"],
  },
  {
    id: "exp-private-tutor",
    role: {
      en: "Private Tutor",
      id: "Tutor Privat",
    },
    organization: "Independent / Private Practice",
    period: "Feb 2022 – Jan 2026 (4 yrs)",
    location: "Surakarta",
    workMode: "Hybrid",
    summary: {
      en: "Mentored 8–12 regular students (1–2 sessions/week) with a personalized child-friendly approach and active parent-child communication.",
      id: "Menangani 8–12 siswa secara rutin (1–2 sesi/minggu) dengan pendekatan personal untuk anak dan komunikasi aktif bersama orang tua.",
    },
    skills: [
      "Child Engagement",
      "Parent-Child Communication",
      "Personalized Learning",
    ],
  },
  {
    id: "exp-smpn7",
    role: {
      en: "English Teaching Intern",
      id: "Asisten Pengajar Bahasa Inggris (Magang)",
    },
    organization: "SMPN 7 Surakarta (via Universitas Slamet Riyadi Surakarta)",
    period: "Sep 2025 – Nov 2025",
    workMode: "On-site",
    summary: {
      en: "Conducted English lessons, managed classroom dynamics, and applied Teaching English as a Second Language (ESL) methodologies.",
      id: "Menyelenggarakan pembelajaran bahasa Inggris, manajemen kelas, dan pengajaran ESL (Teaching English as a Second Language).",
    },
    skills: ["Classroom Management", "Teaching ESL"],
  },
  {
    id: "exp-angsana",
    role: {
      en: "Volunteer Teacher",
      id: "Pengajar Relawan",
    },
    organization: "Komunitas Sekolah Angsana",
    period: "Jan 2023 – Jun 2025 (2 yrs 6 mos)",
    location: "Bulu, Central Java",
    workMode: "On-site",
    summary: {
      en: "Taught community children every Saturday and contributed to teaching team coordination and program continuity.",
      id: "Mengajar rutin setiap hari Sabtu untuk anak-anak komunitas serta berperan dalam manajemen tim pengajar.",
    },
    skills: ["Team Management", "Community Education"],
  },
];

export const leadershipAndMcItems: JourneyItem[] = [
  {
    id: "lead-angsana",
    role: {
      en: "Vice Chair 2 (External Affairs)",
      id: "Wakil Ketua 2 (Hubungan Eksternal)",
    },
    organization: "Komunitas Sekolah Angsana",
    period: "Jan 2023 – Jan 2025 (2 yrs 1 mo)",
    category: "Leadership",
    summary: {
      en: 'Led external coordination and education-focused community programs, including the "Bersama Wujudkan Karsa" initiative.',
      id: 'Memimpin koordinasi eksternal dan pengelolaan program komunitas berbasis pendidikan, termasuk inisiatif "Bersama Wujudkan Karsa".',
    },
  },
  {
    id: "mc-himaris-dec",
    role: {
      en: "Master of Ceremony (Associate)",
      id: "Master of Ceremony (Associate)",
    },
    organization: "HIMARIS (English Education Student Association)",
    period: "Dec 2024",
    category: "MC",
    summary: {
      en: "Served as Master of Ceremony for the Community Service (Pengabdian Masyarakat) program.",
      id: "Bertugas sebagai Master of Ceremony dalam agenda Pengabdian Masyarakat.",
    },
  },
  {
    id: "mc-himaris-nov",
    role: {
      en: "Master of Ceremony",
      id: "Master of Ceremony",
    },
    organization: "HIMARIS (English Education Student Association)",
    period: "Nov 2024",
    category: "MC",
    summary: {
      en: "Hosted the member bonding and get-to-know-each-other event with engaging ice-breaking flow.",
      id: "Memandu acara bonding dan perkenalan anggota (get to know each other event).",
    },
  },
];

export const educationItems: EducationItem[] = [
  {
    id: "edu-unisri",
    institution: "Universitas Slamet Riyadi Surakarta (UNISRI)",
    program: {
      en: "English Education Department",
      id: "Pendidikan Bahasa Inggris",
    },
    period: "2023 – Present",
    logoSrc: ASSETS.unisriLogo,
  },
  {
    id: "edu-sman1",
    institution: "SMAN 1 Sukoharjo",
    program: {
      en: "Social Studies",
      id: "Ilmu Pengetahuan Sosial (IPS)",
    },
    period: "Jan 2019 – Jul 2022",
    activities: "Dewan Ambalan, Persamasa (Journalism)",
    skills: ["Team Management", "Time Management"],
  },
];

export const certificationItems: CertificationItem[] = [
  {
    id: "cert-iam",
    title: "BA Influence (Brand Ambassador)",
    issuer: "IAM Women Ambassador",
    issued: "Issued Oct 2026",
    skills: ["Human Resource Planning"],
  },
  {
    id: "cert-ppkm",
    title: "PPKM Certificate",
    issuer: "Kampus Merdeka",
    issued: "Issued Nov 2022",
  },
];
