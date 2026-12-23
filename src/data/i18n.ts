import type { Lang } from "@/types/profile";

export interface Dictionary {
  nav: {
    about: string;
    services: string;
    journey: string;
    gallery: string;
    links: string;
    book: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    status: string;
    headlinePrefix: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: string[];
    highlights: Array<{ value: string; label: string }>;
    portraitAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: [string, string];
    pills: string[];
    facts: Array<{ label: string; value: string }>;
    voice: {
      groupLabel: string;
      englishLabel: string;
      indonesianLabel: string;
      idleSublabel: string;
      playingSublabel: string;
      playEnglishAria: string;
      pauseEnglishAria: string;
      playIndonesianAria: string;
      pauseIndonesianAria: string;
      preparingToast: string;
    };
  };
  services: {
    eyebrow: string;
    heading: string;
    lead: string;
    cta: string;
    cards: Array<{
      id: "mc" | "broadcast" | "education";
      title: string;
      tag: string;
      description: string;
    }>;
  };
  journey: {
    eyebrow: string;
    heading: string;
    tabs: {
      experience: string;
      leadership: string;
      education: string;
    };
    tabSummaries: {
      experience: { title: string; body: string; note: string };
      leadership: { title: string; body: string; note: string };
      education: { title: string; body: string; note: string };
    };
    educationLabel: string;
    certificationsLabel: string;
    activitiesLabel: string;
    linkedinFooter: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    filters: {
      all: string;
      hosting: string;
      education: string;
    };
    closeModalAria: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
  };
  linksAndKit: {
    eyebrow: string;
    heading: string;
    socialColumnTitle: string;
    socials: {
      linkedinDesc: string;
      instagramDesc: string;
      tiktokDesc: string;
      youtubeDesc: string;
      cvTitle: string;
      cvDescAvailable: string;
      cvDescRequest: string;
    };
    kit: {
      badge: string;
      title: string;
      bioLabel: string;
      copyBio: string;
      bioCopiedToast: string;
      downloadPhotos: string;
      requestPhotosNote: string;
      requestMediaKit: string;
      mediaKitWaMessage: string;
    };
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtext: string;
    whatsappTitle: string;
    whatsappDesc: string;
    whatsappCta: string;
    whatsappPrefill: string;
    emailTitle: string;
    sendEmail: string;
    copyEmail: string;
    emailCopiedToast: string;
    copyFallbackToast: string;
    footerNote: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}

export const dictionary: Record<Lang, Dictionary> = {
  en: {
    nav: {
      about: "About",
      services: "Services",
      journey: "Journey",
      gallery: "Gallery",
      links: "Links",
      book: "Book",
      languageLabel: "Language",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      status: "Open for MC, Hosting & Teaching Collaborations",
      headlinePrefix: "Educate, Communicate, and",
      headlineAccent: "Captivate.",
      subheadline:
        "I'm Afifah Ayu — an EFL Teacher, MC, Event Host, and Broadcasting Enthusiast based in Surakarta, dedicated to building bridges through language and voice.",
      primaryCta: "Book for Event / Speaking",
      secondaryCta: "Explore My Links",
      trustItems: [
        "4+ Years Teaching",
        "Surakarta & Central Java",
        "MC & Community Leader",
        "On-site & Virtual",
      ],
      highlights: [
        { value: "4+ Years", label: "Classroom, Community & Private EFL" },
        { value: "8–12", label: "Regular Private Students Mentored" },
        { value: "Surakarta", label: "Solo Raya On-Site & Virtual" },
        { value: "EN & ID", label: "Bilingual Voice & Event Hosting" },
      ],
      portraitAlt: "Portrait of Afifah Ayu",
    },
    about: {
      eyebrow: "ABOUT ME",
      heading: '"Communication is the bridge between people."',
      paragraphs: [
        "Rooted in English Language Education, I have spent my journey exploring how words inform, connect, and inspire. Actively engaged in the educational world—from formal classrooms and inclusive private tutoring to community schools—I work alongside diverse learners to shape how language is taught and experienced.",
        "Beyond the classroom, I bring that same energy behind the microphone—whether as a radio announcer, MC, or event host—driven by the power of voice to hold a room and leave a lasting impression.",
      ],
      pills: [
        "English Language Education",
        "Public Speaking & Hosting",
        "Inclusive & Community Teaching",
      ],
      facts: [
        { label: "Based In", value: "Surakarta, Central Java" },
        { label: "Academic Track", value: "English Education, UNISRI" },
        { label: "Core Focus", value: "EFL, MC & Broadcasting" },
        { label: "Format", value: "On-site & Virtual Sessions" },
      ],
      voice: {
        groupLabel: "Hear My Voice",
        englishLabel: "English Voice",
        indonesianLabel: "Indonesian Voice",
        idleSublabel: "Voice Intro",
        playingSublabel: "Playing",
        playEnglishAria: "Play English voice introduction",
        pauseEnglishAria: "Pause English voice introduction",
        playIndonesianAria: "Play Indonesian voice introduction",
        pauseIndonesianAria: "Pause Indonesian voice introduction",
        preparingToast: "Voice sample is being prepared",
      },
    },
    services: {
      eyebrow: "WHAT I DO",
      heading: "Where Education Meets the Stage",
      lead: "Whether structuring an engaging English class, guiding an inclusive tutoring session, or anchoring a live event, clarity and warmth guide every room I step into.",
      cta: "Discuss an event or class",
      cards: [
        {
          id: "mc",
          title: "MC & Event Hosting",
          tag: "Formal & Semi-Formal",
          description:
            "Guiding seminars, talkshows, community service events, bonding sessions, and webinars with warm, structured, and engaging stage presence.",
        },
        {
          id: "broadcast",
          title: "Broadcasting & Voice",
          tag: "On-Air & Audio",
          description:
            "Radio announcing, podcast hosting, panel moderation, and clear, expressive voice-over work for educational content and institutional profiles.",
        },
        {
          id: "education",
          title: "English Education & Inclusive Tutoring",
          tag: "Teaching, Private & Inclusive",
          description:
            "Communicative EFL instruction for schools and communities, flexible hybrid or on-site private tutoring, and inclusive learning support including children with Down Syndrome.",
        },
      ],
    },
    journey: {
      eyebrow: "EXPERIENCE & CREDENTIALS",
      heading: "A Journey in Teaching, Hosting & Leadership",
      tabs: {
        experience: "Teaching & Experience",
        leadership: "MC & Leadership",
        education: "Education & Certifications",
      },
      tabSummaries: {
        experience: {
          title: "Formal, Inclusive & Community Teaching",
          body: "Five hands-on roles across junior high schools in Surakarta, inclusive one-on-one mentoring (including Down Syndrome support), private tutoring, and weekend community classes.",
          note: "2022 – 2026 · Surakarta & Bulu",
        },
        leadership: {
          title: "Stage Presence & External Affairs",
          body: "Leading community education partnerships as Vice Chair 2 of Sekolah Angsana while anchoring HIMARIS campus and community service events as Master of Ceremony.",
          note: "2023 – 2025 · Community & Campus",
        },
        education: {
          title: "Academic Foundation & Recognition",
          body: "Grounded in English Education at Universitas Slamet Riyadi Surakarta, complemented by journalism, Kampus Merdeka PPKM, and Brand Ambassador recognition.",
          note: "UNISRI · Kampus Merdeka · IAM",
        },
      },
      educationLabel: "Education",
      certificationsLabel: "Certifications",
      activitiesLabel: "Activities",
      linkedinFooter: "View full profile on LinkedIn",
    },
    gallery: {
      eyebrow: "MOMENTS & HIGHLIGHTS",
      heading: "Behind the Mic & In the Classroom",
      filters: {
        all: "All",
        hosting: "Hosting & Broadcast",
        education: "Education & Community",
      },
      closeModalAria: "Close image preview",
    },
    testimonials: {
      eyebrow: "KIND WORDS",
      heading: "Collaborator Notes",
    },
    linksAndKit: {
      eyebrow: "LINKS & MEDIA KIT",
      heading: "Connect & Event Organizer Toolkit",
      socialColumnTitle: "Social & Quick Links",
      socials: {
        linkedinDesc: "Professional Network, Full Experience & Certifications",
        instagramDesc: "Daily Stories, Events & Speaking Clips",
        tiktokDesc: "Short Speaking Clips & Behind-the-Scenes",
        youtubeDesc: "Hosting Reels & Educational Talks",
        cvTitle: "Download CV / Portfolio PDF",
        cvDescAvailable: "Complete profile, teaching & hosting portfolio",
        cvDescRequest: "Available upon request via inquiry",
      },
      kit: {
        badge: "EO Toolkit",
        title: "Event Organizer Media Kit",
        bioLabel: "Short Speaker Bio (50 words)",
        copyBio: "Copy Bio",
        bioCopiedToast: "Speaker bio copied to clipboard",
        downloadPhotos: "Download Press Photos",
        requestPhotosNote: "Request via WhatsApp",
        requestMediaKit: "Request Media Kit",
        mediaKitWaMessage:
          "Hello Afifah, I would like to request your Media Kit / Rate Card for an upcoming event.",
      },
    },
    contact: {
      eyebrow: "GET IN TOUCH",
      heading: "Looking for someone to educate, communicate, and captivate?",
      subtext:
        "Let's discuss your upcoming event, broadcast collaboration, or educational program.",
      whatsappTitle: "Direct WhatsApp",
      whatsappDesc: "Fastest response for MC bookings, hosting, and tutoring inquiries.",
      whatsappCta: "Chat on WhatsApp",
      whatsappPrefill:
        "Hello Afifah, I found your personal website and would like to discuss a collaboration (MC / Event Hosting / Teaching).",
      emailTitle: "Email Inquiry",
      sendEmail: "Send Email",
      copyEmail: "Copy Email",
      emailCopiedToast: "Email address copied to clipboard",
      copyFallbackToast: "Please copy manually from the text shown",
      footerNote:
        "Based in Surakarta, Central Java — available for on-site events across Solo Raya / Central Java & virtual sessions nationwide.",
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
  id: {
    nav: {
      about: "Tentang",
      services: "Layanan",
      journey: "Perjalanan",
      gallery: "Galeri",
      links: "Tautan",
      book: "Undang",
      languageLabel: "Bahasa",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
    },
    hero: {
      status: "Terbuka untuk Kolaborasi MC, Hosting & Pengajaran",
      headlinePrefix: "Mengedukasi, Berkomunikasi, dan",
      headlineAccent: "Memikat.",
      subheadline:
        "Saya Afifah Ayu — Pengajar Bahasa Inggris (EFL), MC, Event Host, dan pegiat penyiaran di Surakarta yang membangun jembatan komunikasi lewat bahasa dan suara.",
      primaryCta: "Undang untuk Acara / Mengajar",
      secondaryCta: "Jelajahi Tautan Saya",
      trustItems: [
        "4+ Tahun Mengajar",
        "Surakarta & Jawa Tengah",
        "MC & Penggerak Komunitas",
        "On-site & Virtual",
      ],
      highlights: [
        { value: "4+ Tahun", label: "Mengajar Sekolah, Komunitas & Privat" },
        { value: "8–12", label: "Siswa Privat Rutin Didampingi" },
        { value: "Surakarta", label: "On-site Solo Raya & Virtual" },
        { value: "EN & ID", label: "Suara & Event Hosting Bilingual" },
      ],
      portraitAlt: "Foto potret Afifah Ayu",
    },
    about: {
      eyebrow: "TENTANG SAYA",
      heading: '"Komunikasi adalah jembatan antarmanusia."',
      paragraphs: [
        "Berangkat dari bidang Pendidikan Bahasa Inggris, saya mendedikasikan perjalanan saya untuk mengeksplorasi bagaimana kata-kata dapat mengedukasi, menghubungkan, dan menginspirasi. Aktif di dunia pendidikan—mulai dari kelas sekolah formal, les privat inklusif, hingga sekolah komunitas—saya mendampingi beragam peserta didik dalam memahami dan menggunakan bahasa.",
        "Di luar ruang kelas, saya membawa energi yang sama di balik mikrofon—baik sebagai penyiar radio, MC, maupun event host—didorong oleh kekuatan suara untuk membangun interaksi dan meninggalkan kesan mendalam.",
      ],
      pills: [
        "Pendidikan Bahasa Inggris",
        "Public Speaking & Hosting",
        "Pengajaran Inklusif & Komunitas",
      ],
      facts: [
        { label: "Domisili", value: "Surakarta, Jawa Tengah" },
        { label: "Pendidikan", value: "Pendidikan Bahasa Inggris, UNISRI" },
        { label: "Fokus Utama", value: "EFL, MC & Penyiaran" },
        { label: "Format", value: "Sesi On-site & Virtual" },
      ],
      voice: {
        groupLabel: "Dengar Suara Saya",
        englishLabel: "Suara Inggris",
        indonesianLabel: "Suara Indonesia",
        idleSublabel: "Intro Suara",
        playingSublabel: "Memutar",
        playEnglishAria: "Putar perkenalan suara bahasa Inggris",
        pauseEnglishAria: "Jeda perkenalan suara bahasa Inggris",
        playIndonesianAria: "Putar perkenalan suara bahasa Indonesia",
        pauseIndonesianAria: "Jeda perkenalan suara bahasa Indonesia",
        preparingToast: "Sampel suara sedang disiapkan",
      },
    },
    services: {
      eyebrow: "LAYANAN & PERAN",
      heading: "Menyatukan Dunia Edukasi dan Panggung",
      lead: "Baik saat menyusun kelas bahasa Inggris yang komunikatif, mendampingi les inklusif, maupun memandu acara langsung, kehangatan dan kejelasan selalu menjadi inti pembawaan saya.",
      cta: "Diskusikan acara atau kelas",
      cards: [
        {
          id: "mc",
          title: "MC & Event Hosting",
          tag: "Formal & Semi-Formal",
          description:
            "Memandu seminar, talkshow, agenda pengabdian masyarakat, acara bonding, hingga webinar secara terstruktur, hangat, dan komunikatif.",
        },
        {
          id: "broadcast",
          title: "Broadcasting & Voice",
          tag: "On-Air & Audio",
          description:
            "Penyiar radio, podcast host, moderator diskusi, serta pengisi suara (voice over) untuk konten edukasi maupun profil institusi.",
        },
        {
          id: "education",
          title: "Pengajaran Bahasa Inggris & Les Inklusif",
          tag: "Teaching, Private & Inclusive",
          description:
            "Pengajaran bahasa Inggris komunikatif untuk sekolah dan komunitas, les privat fleksibel (hybrid/on-site), serta pendampingan belajar inklusif termasuk anak dengan Down Syndrome.",
        },
      ],
    },
    journey: {
      eyebrow: "REKAM JEJAK",
      heading: "Perjalanan Mengajar, Memandu Acara & Kepemimpinan",
      tabs: {
        experience: "Pengalaman Mengajar",
        leadership: "MC & Kepemimpinan",
        education: "Pendidikan & Sertifikasi",
      },
      tabSummaries: {
        experience: {
          title: "Pengajaran Formal, Inklusif & Komunitas",
          body: "Lima peran aktif mencakup sekolah menengah di Surakarta, pendampingan inklusif (termasuk anak dengan Down Syndrome), les privat rutin, serta kelas komunitas setiap Sabtu.",
          note: "2022 – 2026 · Surakarta & Bulu",
        },
        leadership: {
          title: "Kehadiran Panggung & Hubungan Eksternal",
          body: "Memimpin koordinasi eksternal pendidikan di Komunitas Sekolah Angsana sekaligus memandu acara Pengabdian Masyarakat dan bonding HIMARIS sebagai Master of Ceremony.",
          note: "2023 – 2025 · Komunitas & Kampus",
        },
        education: {
          title: "Landasan Akademik & Sertifikasi",
          body: "Berlandaskan Pendidikan Bahasa Inggris di Universitas Slamet Riyadi Surakarta, diperkuat pengalaman jurnalistik, PPKM Kampus Merdeka, dan peran Brand Ambassador.",
          note: "UNISRI · Kampus Merdeka · IAM",
        },
      },
      educationLabel: "Pendidikan",
      certificationsLabel: "Sertifikasi",
      activitiesLabel: "Aktivitas",
      linkedinFooter: "Lihat profil lengkap di LinkedIn",
    },
    gallery: {
      eyebrow: "DOKUMENTASI & MOMEN",
      heading: "Di Balik Mikrofon & Ruang Kelas",
      filters: {
        all: "Semua",
        hosting: "Hosting & Penyiaran",
        education: "Edukasi & Komunitas",
      },
      closeModalAria: "Tutup pratinjau foto",
    },
    testimonials: {
      eyebrow: "TESTIMONI",
      heading: "Kata Kolaborator",
    },
    linksAndKit: {
      eyebrow: "TAUTAN & MEDIA KIT",
      heading: "Terhubung & Perangkat Event Organizer",
      socialColumnTitle: "Tautan Sosial & Cepat",
      socials: {
        linkedinDesc: "Jejaring Profesional, Pengalaman Lengkap & Sertifikasi",
        instagramDesc: "Keseharian, Acara & Cuplikan Public Speaking",
        tiktokDesc: "Video Singkat Speaking & Di Balik Layar",
        youtubeDesc: "Cuplikan Hosting & Sesi Edukasi",
        cvTitle: "Unduh CV / Portofolio PDF",
        cvDescAvailable: "Profil lengkap, pengalaman mengajar & hosting",
        cvDescRequest: "Tersedia sesuai permintaan melalui kontak",
      },
      kit: {
        badge: "Perangkat EO",
        title: "Media Kit Event Organizer",
        bioLabel: "Bio Singkat Pembicara (50 kata)",
        copyBio: "Salin Bio",
        bioCopiedToast: "Bio pembicara berhasil disalin",
        downloadPhotos: "Unduh Foto Pers",
        requestPhotosNote: "Minta via WhatsApp",
        requestMediaKit: "Minta Media Kit",
        mediaKitWaMessage:
          "Halo Afifah, saya ingin meminta Media Kit / Rate Card untuk kebutuhan acara kami.",
      },
    },
    contact: {
      eyebrow: "HUBUNGI SAYA",
      heading: "Mencari sosok yang mampu mengedukasi, berkomunikasi, dan memikat?",
      subtext:
        "Mari diskusikan acara mendatang, kolaborasi penyiaran, atau program edukasi Anda.",
      whatsappTitle: "WhatsApp Langsung",
      whatsappDesc:
        "Respons tercepat untuk undangan MC, event hosting, maupun jadwal les privat.",
      whatsappCta: "Chat via WhatsApp",
      whatsappPrefill:
        "Halo Afifah, saya melihat website personal Anda dan ingin berdiskusi mengenai kolaborasi (MC / Event Hosting / Pengajaran).",
      emailTitle: "Email Resmi",
      sendEmail: "Kirim Email",
      copyEmail: "Salin Email",
      emailCopiedToast: "Alamat email berhasil disalin",
      copyFallbackToast: "Silakan salin manual dari teks yang tampil",
      footerNote:
        "Berdomisili di Surakarta, Jawa Tengah — siap untuk acara on-site di Solo Raya / Jawa Tengah maupun sesi virtual di seluruh Indonesia.",
    },
    footer: {
      rights: "Hak cipta dilindungi.",
      backToTop: "Kembali ke atas",
    },
  },
};
