export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Hamare Baare Mein
      </h1>

      <div className="space-y-6 text-gray-700 leading-relaxed">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-emerald-800 mb-3">
            🕌 Maqsad
          </h2>
          <p>
            Yeh website isliye banayi gayi hai taake Sahih al-Bukhari ke
            hadiths ko aasaan Hinglish mein parh sakein. Bahut se log — khas
            kar bacche — Arabic ya mushkil English nahi samajh paate. Humara
            maqsad hai ke har Muslim — chahe woh baccha ho ya buzurg — Nabi
            (ﷺ) ke farmaan ko seedhi zabaan mein samjhe aur apni zindagi mein
            laaye.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-amber-800 mb-3">
            📖 Sahih al-Bukhari Kya Hai?
          </h2>
          <p>
            Sahih al-Bukhari Imam Muhammad ibn Ismail al-Bukhari (194-256
            Hijri) ki likhi hui kitab hai. Yeh Nabi Muhammad (ﷺ) ki zindagi
            ke farmaan aur kaamon ka sabse mukammal aur sahih collection hai.
            Isme{" "}
            <strong>94 kitabein</strong> aur{" "}
            <strong>7563 se zyaada hadiths</strong> hain. Imam Bukhari ne
            sirf wahi hadiths rakkhi hain jinki chain bilkul pakki thi.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-blue-800 mb-3">
            🌐 Hinglish Kyun?
          </h2>
          <p>
            Hinglish matlab Hindi aur English ka milaap. Pakistan, India,
            Bangladesh aur duniya bhar mein karoron log isi zabaan mein baat
            karte hain. Humne yahi sochi ke yeh zabaan sabse zyaada logon tak
            pahuche — khas kar woh jo Urdu ya English ek saath padhte hain.
          </p>
        </div>

        <div className="text-center py-4">
          <p className="text-gray-500 text-sm">
            اللَّهُمَّ اجْعَلْنَا مِنَ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ
            فَيَتَّبِعُونَ أَحْسَنَهُ
          </p>
          <p className="text-gray-400 text-xs mt-1">
            &ldquo;Ya Allah, hamen un logon mein shaamil kar jo baat suntein
            aur behtar ka peecha karte hain.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

