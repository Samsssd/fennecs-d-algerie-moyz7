import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: {
    default: "Fennec d'Algérie — Le renard du désert",
    template: "%s · Fennec d'Algérie",
  },
  description:
    "Plongée immersive dans l'univers du fennec, Vulpes zerda, plus petit canidé du monde et emblème du Sahara algérien : anatomie, comportement, régions, conservation et culture.",
  keywords: [
    "fennec",
    "fennec algérien",
    "Vulpes zerda",
    "Sahara",
    "désert",
    "Ahaggar",
    "Tassili",
    "Grand Erg Oriental",
    "faune algérie",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-sand-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
