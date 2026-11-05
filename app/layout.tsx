import type { Metadata } from "next";
import { Amiri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "Hadish — Sahih al-Bukhari Hinglish",
  description:
    "Sahih al-Bukhari ke hadiths Hinglish mein — aasaan zabaan mein, bacchon aur bade sabke liye.",
  keywords: ["hadith", "sahih bukhari", "islam", "hinglish", "quran sunnah"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className={amiri.variable}>
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
        <footer className="mt-16 border-t border-gray-200 bg-white py-8 text-center text-sm text-gray-500">
          <p className="font-amiri text-lg text-emerald-700 mb-1">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
          <p>
            Hadish — Sahih al-Bukhari Hinglish Edition &bull; Sirf Allah ki
            raza ke liye
          </p>
        </footer>
      </body>
    </html>
  );
}
