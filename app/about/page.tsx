export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="font-serif-mint text-4xl text-[#000000] font-normal mb-2">
          Hamare baare mein
        </h1>
        <p className="text-mint-base text-[#5E3B28]">
          Sahih al-Bukhari ko aasaan zabaan mein har musalman tak pahunchane ka maqsad.
        </p>
      </div>

      <div className="space-y-6">
        {/* Card 1: Purpose */}
        <div className="bg-[#F9F2EA] border border-[#53542F]/20 rounded-[16px] p-6 sm:p-8">
          <h2 className="font-serif-mint text-mint-xl text-[#53542F] mb-3 font-normal">
            Hamara maqsad
          </h2>
          <p className="text-mint-base text-[#000000] leading-relaxed">
            Yeh platform isliye banaya gaya hai taake Sahih al-Bukhari ke authentic hadiths ko aasaan Hinglish (Roman Urdu) mein padha ja sake. Bahut se log — khaas kar nayi nasal aur bacchay — Arabic ya pechida English nahi samajh paate. Hamara maqsad hai ke har shakhs Nabi Kareem (ﷺ) ke farmaan ko seedhi zabaan mein samjhe aur apni amli zindagi me shamil kare.
          </p>
        </div>

        {/* Card 2: About Bukhari */}
        <div className="bg-[#FFFFFF] border border-[#53542F]/20 rounded-[16px] p-6 sm:p-8 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]">
          <h2 className="font-serif-mint text-mint-xl text-[#5E3B28] mb-3 font-normal">
            Sahih al-Bukhari kya hai?
          </h2>
          <p className="text-mint-base text-[#000000] leading-relaxed">
            Sahih al-Bukhari Imam Muhammad ibn Ismail al-Bukhari (194–256 Hijri) ki murattab karda azeem kitaab hai. Yeh Nabi Muhammad (ﷺ) ki sunnat aur aqwaal ka sab se mutanawwi aur saheeh tareen majmua hai. Isme <strong>94 kitabein</strong> aur <strong>7,563 se zyaada hadiths</strong> darj hain. Imam Bukhari ne sirf wahi hadiths shaamil ki hain jinki sanad nihayat pukhta aur mustanad thi.
          </p>
        </div>

        {/* Card 3: Why Hinglish */}
        <div className="bg-[#F9F2EA] border border-[#6C6E3D]/30 rounded-[16px] p-6 sm:p-8">
          <h2 className="font-serif-mint text-mint-xl text-[#53542F] mb-3 font-normal">
            Hinglish kyun?
          </h2>
          <p className="text-mint-base text-[#000000] leading-relaxed">
            Hinglish (Roman Urdu/Hindi) aam bol-chaal ki aisi zabaan hai jisme junoobi Asia aur dunya bhar me karoron log rozmarrah guftagu karte hain. Humne is asloob ko isliye chuna taake deeni ta'leemat har fard tak bila-jijhak aur aasaani se pohnch sakein. Har hadith ke sath mukammal English tarjuma bhi faraham kiya gaya hai.
          </p>
        </div>

        {/* Closing Prayer */}
        <div className="text-center py-6 border-t border-[#53542F]/15">
          <p className="font-arabic text-xl text-[#53542F] mb-2 font-bold" dir="rtl">
            اللَّهُمَّ اجْعَلْنَا مِنَ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ
          </p>
          <p className="text-mint-sm text-[#5E3B28] italic">
            &ldquo;Ya Allah, hume un logon mein shaamil farma jo baat ko ghaur se sunte hain aur behtareen amal ki pairwi karte hain.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}
