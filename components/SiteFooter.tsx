"use client";

import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <footer className="border-t border-[#53542F]/20 bg-[#F9F2EA] py-10 text-center print:hidden space-y-2">
      <p className="font-arabic text-xl text-[#53542F] mb-2 font-bold" dir="rtl">
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
      </p>
      <p className="text-mint-sm text-[#5E3B28] font-medium">
        HayatSpace &bull; Dedicated solely for the sake of Allah
      </p>
      <p className="text-xs text-[#77766D] font-medium">
        Developed by Sayyed Jamil Akhtar
      </p>
    </footer>
  );
}
