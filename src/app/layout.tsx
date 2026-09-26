import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "hilmi@dev:~$ Hilmi Fauzi — Senior Mobile Developer (Android Native & React Native)",
  description:
    "Hilmi Fauzi — Senior Mobile Developer specializing in Android Native (Kotlin/Java/XML), React Native, and full-stack engineering with 4+ years experience across Tier-1 enterprise banking (Bank BRI, CIMB Niaga, Prudential Syariah). Based in Tangerang Selatan, Indonesia.",
  keywords: [
    "Hilmi Fauzi",
    "Senior Mobile Developer",
    "Android Developer",
    "Kotlin",
    "Android Native",
    "React Native Developer",
    "Full-Stack Developer",
    "Bank BRI",
    "Prudential Syariah",
    "CIMB NIAGA",
    "TypeScript",
    "Mobile Developer Indonesia",
    "Tangerang Selatan Developer",
  ],
  authors: [{ name: "Hilmi Fauzi" }],
  openGraph: {
    title: "Hilmi Fauzi — Senior Mobile Developer | Android Native & React Native",
    description:
      "Senior Mobile Developer with 4+ years of hands-on experience delivering mission-critical applications across Tier-1 enterprise banking (Bank BRI, CIMB Niaga, Prudential Syariah).",
    url: "https://my-portofolio-eight-wheat.vercel.app/",
    siteName: "Hilmi Fauzi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hilmi Fauzi — Senior Mobile Developer",
    description: "Building mission-critical enterprise mobile and web applications with Android Native & React Native.",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} dark`}>
      <body
        className="min-h-screen font-mono antialiased"
        style={{ fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}
      >
        {/* CRT Scanline overlay */}
        <div className="scanlines" aria-hidden="true" />
        <CursorGlow />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
