import type { Metadata } from "next";
import { Amiri, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AppShell from "@/components/AppShell";
import SiteFooter from "@/components/SiteFooter";
import { getAllBooks } from "@/lib/data";
import { getAllMuslimBooks } from "@/lib/muslim";
import { getAllVocabWords, getVocabCategories } from "@/lib/vocabs";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "HayatSpace — Sahih al-Bukhari & Sahih Muslim",
  description:
    "Sahih al-Bukhari aur Sahih Muslim ke authentic hadiths Hinglish aur English mein — aasaan zabaan mein.",
  keywords: ["hadith", "sahih bukhari", "sahih muslim", "islam", "hinglish", "quran sunnah"],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const books = getAllBooks();
  const muslimBooks = getAllMuslimBooks();
  const vocabCategories = getVocabCategories();
  const vocabTotalWords = getAllVocabWords().length;

  return (
    <html
      lang="hi"
      data-scroll-behavior="smooth"
      className={`${amiri.variable} ${instrumentSerif.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#000000] antialiased selection:bg-[#5E3B28] selection:text-[#FFFFFF]">
        <Navbar />
        <AppShell
          books={books}
          muslimBooks={muslimBooks}
          vocabCategories={vocabCategories}
          vocabTotalWords={vocabTotalWords}
        >
          {children}
        </AppShell>
        <SiteFooter />
      </body>
    </html>
  );
}
