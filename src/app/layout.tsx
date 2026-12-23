import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Geist } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Toast } from "@/components/Toast";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Afifah Ayu — EFL Teacher, MC, Event Host & Broadcasting",
  description:
    "Personal brand hub of Afifah Ayu (Afifah Ayu Izzah Az-Zahra) — EFL Teacher, MC, Event Host, and Community Leader based in Surakarta, Central Java.",
  openGraph: {
    title: "Afifah Ayu — EFL Teacher, MC, Event Host & Broadcasting",
    description:
      "Personal brand hub of Afifah Ayu (Afifah Ayu Izzah Az-Zahra) — EFL Teacher, MC, Event Host, and Community Leader based in Surakarta, Central Java.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Afifah Ayu — EFL Teacher, MC, Event Host & Broadcasting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Afifah Ayu — EFL Teacher, MC, Event Host & Broadcasting",
    description:
      "Personal brand hub of Afifah Ayu (Afifah Ayu Izzah Az-Zahra) — EFL Teacher, MC, Event Host, and Community Leader based in Surakarta, Central Java.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", cormorant.variable, jakarta.variable, "font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[var(--bg-primary)] font-sans text-[var(--text-primary)] antialiased selection:bg-[var(--accent-primary)]/20 selection:text-[var(--text-primary)]">
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <Toast />
        </LanguageProvider>
      </body>
    </html>
  );
}
