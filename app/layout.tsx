import type { Metadata } from "next";
import { Amiri, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AppShell from "@/components/AppShell";
import { getAllBooks } from "@/lib/data";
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
  title: "Hadish — Sahih al-Bukhari Hinglish",
  description:
    "Sahih al-Bukhari ke hadiths Hinglish mein — aasaan zabaan mein, bacchon aur bade sabke liye.",
  keywords: ["hadith", "sahih bukhari", "islam", "hinglish", "quran sunnah"],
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
          vocabCategories={vocabCategories}
          vocabTotalWords={vocabTotalWords}
        >
          {children}
        </AppShell>
        <footer className="border-t border-[#53542F]/20 bg-[#F9F2EA] py-10 text-center print:hidden">
          <p className="font-arabic text-xl text-[#53542F] mb-2 font-bold" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
          <p className="text-mint-sm text-[#5E3B28] font-medium">
            Hadish — Sahih al-Bukhari Hinglish edition &bull; Sirf Allah ki raza ke liye
          </p>
          <p className="font-arabic text-xl text-[#53542F] mb-2 font-bold">
            Created by Sayyed Rahil
          </p>
        </footer>
      </body>
    </html>
  );
}
