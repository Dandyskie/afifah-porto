export type Lang = "en" | "id";

export interface BilingualText {
  en: string;
  id: string;
}

export interface JourneyItem {
  id: string;
  role: BilingualText;
  organization: string;
  period: string;
  location?: string;
  workMode?: "On-site" | "Hybrid" | "Remote";
  summary: BilingualText;
  skills?: string[];
  category?: "Leadership" | "MC" | "Education" | "Certification";
}

export interface EducationItem {
  id: string;
  institution: string;
  program: BilingualText;
  period: string;
  logoSrc?: string;
  activities?: string;
  skills?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  skills?: string[];
}

export interface GalleryItem {
  id: string;
  title: BilingualText;
  role: BilingualText;
  year: string;
  category: "hosting" | "education";
  imageSrc: string;
}

export interface TestimonialItem {
  id: string;
  quote: BilingualText;
  author: string;
  role: BilingualText;
}

export interface ProfileConfig {
  displayName: string;
  fullName: string;
  email: string;
  location: string;
  whatsappNumber: string;
  links: {
    linkedin: string;
    instagram: string;
    tiktok: string;
    youtube: string;
    pressPhotos: string;
    cvPdf: string;
  };
  voiceIntro: {
    enabled: boolean;
    src: string;
    sources: Record<Lang, string>;
  };
  features: {
    showTestimonials: boolean;
  };
  shortSpeakerBio: BilingualText;
}
