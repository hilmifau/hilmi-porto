import type { Metadata } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Hilmi Fauzi — Senior Mobile Developer (Android Native & React Native)",
  description:
    "Hilmi Fauzi — Senior Mobile Developer specializing in Android Native (Kotlin/Java/XML), React Native, and full-stack web engineering (Next.js, TypeScript) with 5+ years experience across Bank BRI, Prudential Syariah, and CIMB Niaga.",
  keywords: [
    "Hilmi Fauzi",
    "Senior Mobile Developer",
    "Android Developer",
    "Kotlin",
    "Android Native",
    "React Native Developer",
    "Next.js Developer",
    "Full-Stack Developer",
    "Bank BRI",
    "Prudential Syariah",
    "CIMB Niaga",
    "Mobile Developer Indonesia",
  ],
  authors: [{ name: "Hilmi Fauzi" }],
  openGraph: {
    title: "Hilmi Fauzi — Senior Mobile Developer | Android Native & React Native",
    description:
      "Senior Mobile Developer with 5+ years of hands-on experience delivering mission-critical applications across Tier-1 enterprise banking and modern web platforms.",
    url: "https://my-portofolio-eight-wheat.vercel.app/",
    siteName: "Hilmi Fauzi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hilmi Fauzi — Senior Mobile Developer",
    description:
      "Building mission-critical enterprise mobile and web applications with Android Native, React Native & Next.js.",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
