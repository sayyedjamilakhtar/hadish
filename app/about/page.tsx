import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — HayatSpace",
  description:
    "HayatSpace is a learning platform created to make Islamic knowledge more accessible, understandable, and meaningful in everyday life.",
};

export default function AboutPage() {
  return (
    <article className="space-y-10 max-w-5xl mx-auto px-1 sm:px-0 pb-16">
      {/* Breadcrumb & Editorial Header */}
      <div>
        <nav
          className="flex items-center gap-2 text-mint-sm text-[#5E3B28] mb-3"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="hover:text-[#B99A5B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B99A5B] rounded-[8px] px-1"
          >
            Home
          </Link>
          <span>/</span>
          <span className="text-[#000000] font-medium">About Us</span>
        </nav>

        {/* 1. Page Introduction */}
        <header className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-[#E8DFC8]">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B99A5B] uppercase block mb-2">
              ABOUT HAYATSPACE
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#24251D] font-normal tracking-tight leading-[1.15]">
              Knowledge. Understanding.
              <br />
              A Better Life.
            </h1>
            <p className="text-sm sm:text-base text-[#77766D] mt-4 leading-relaxed max-w-2xl font-normal">
              HayatSpace is a learning platform created to make Islamic knowledge more accessible, understandable, and meaningful in everyday life.
            </p>
          </div>

          <div
            className="order-first md:order-last font-arabic text-xl sm:text-2xl text-[#53542F] font-bold md:pt-1 text-right"
            dir="rtl"
          >
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </div>
        </header>
      </div>

      {/* Narrative Editorial Sections (3-Column Grid matching Hadith & Homepage row size) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {/* 2. Our Mission */}
        <section className="bg-[#FFFFFF] rounded-[20px] p-6 sm:p-8 border border-[#E8DFC8] shadow-2xs flex flex-col justify-between space-y-4 hover:border-[#53542F]/30 transition-all">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-bold tracking-widest text-[#B99A5B] uppercase">
              <span>01</span>
              <span className="w-8 h-[1px] bg-[#E8DFC8]" />
              <span>Mission</span>
            </div>

            <h2 className="font-serif text-2xl text-[#24251D] font-normal">
              Our Mission
            </h2>

            <p className="text-sm text-[#77766D] leading-relaxed font-normal">
              We believe that knowledge should be accessible to everyone. Our mission is to make learning about the Quran, Hadith, and Islamic teachings easier through thoughtfully organized resources and simple learning experiences.
            </p>
          </div>
        </section>

        {/* 3. What We Offer */}
        <section className="bg-[#FFFFFF] rounded-[20px] p-6 sm:p-8 border border-[#E8DFC8] shadow-2xs flex flex-col justify-between space-y-4 hover:border-[#53542F]/30 transition-all">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-bold tracking-widest text-[#B99A5B] uppercase">
              <span>02</span>
              <span className="w-8 h-[1px] bg-[#E8DFC8]" />
              <span>Offerings</span>
            </div>

            <h2 className="font-serif text-2xl text-[#24251D] font-normal">
              What We Offer
            </h2>

            <p className="text-sm text-[#77766D] leading-relaxed font-normal">
              HayatSpace brings together Islamic learning resources, including authentic Hadith collections and Quranic vocabulary lessons, to help people explore, understand, and reflect on Islamic knowledge.
            </p>
          </div>
        </section>

        {/* 4. Our Approach */}
        <section className="bg-[#FFFFFF] rounded-[20px] p-6 sm:p-8 border border-[#E8DFC8] shadow-2xs flex flex-col justify-between space-y-4 hover:border-[#53542F]/30 transition-all">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-bold tracking-widest text-[#B99A5B] uppercase">
              <span>03</span>
              <span className="w-8 h-[1px] bg-[#E8DFC8]" />
              <span>Philosophy</span>
            </div>

            <h2 className="font-serif text-2xl text-[#24251D] font-normal">
              Our Approach
            </h2>

            <p className="text-sm text-[#77766D] leading-relaxed font-normal">
              We value clarity, authenticity, and simplicity. We aim to present knowledge in an organized and accessible way, helping learners study at their own pace and apply what they learn in everyday life.
            </p>
          </div>
        </section>
      </div>

      {/* 5. Closing Message: Our Intention */}
      <section className="w-full bg-[#F9F2EA] rounded-[24px] border border-[#E8DFC8] p-8 sm:p-12 text-center space-y-4 shadow-2xs">
        <div className="font-arabic text-2xl sm:text-3xl text-[#53542F] font-bold" dir="rtl">
          رَبِّ زِدْنِي عِلْمًا
        </div>

        <span className="text-[11px] font-bold tracking-[0.2em] text-[#B99A5B] uppercase block">
          CLOSING DEDICATION
        </span>

        <h2 className="font-serif text-2xl sm:text-3xl text-[#24251D] font-normal">
          Our Intention
        </h2>

        <p className="text-sm sm:text-base text-[#5E3B28] leading-relaxed max-w-xl mx-auto italic">
          &ldquo;May Allah make this effort beneficial and make us among those who seek knowledge, understand it, and act upon it.&rdquo;
        </p>

        <div className="pt-6 border-t border-[#E8DFC8] inline-flex flex-col items-center">
          <span className="font-serif text-lg tracking-wider text-[#53542F] font-bold">
            HayatSpace
          </span>
          <span className="text-[11px] tracking-[0.2em] text-[#77766D] uppercase mt-1">
            Knowledge That Shapes a Better Life
          </span>
        </div>
      </section>
    </article>
  );
}
