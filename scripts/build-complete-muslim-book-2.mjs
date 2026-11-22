import fs from "fs";
import path from "path";
import { curatedBook2Hadiths } from "./muslim-book-2-curated.mjs";

const BOOK_2_CHAPTERS = [
  {
    num: 1,
    title: "The Virtue of Purification and the Obligation of Wudu for Prayer",
    arabicTitle: "باب فَضْلِ الطَّهَارَةِ وَوُجُوبِ الْوُضُوءِ لِلصَّلاَةِ",
    hinglishTitle: "Paaki Aur Wazu Ki Fazilat Aur Namaz Ke Liye Taharah Ka Wujoob",
    hadithNums: [1, 2, 3, 4]
  },
  {
    num: 2,
    title: "The Description of Perfect Wudu and Expiation of Sins with Water Drops",
    arabicTitle: "باب صِفَةِ الْوُضُوءِ وَكَمَالِهِ وَخُرُوجِ الْخَطَايَا مَعَ الْقَطْرِ",
    hinglishTitle: "Sunnat Tareeqa-e-Wazu Aur Wazu Ke Qatron Ke Saath Gunaahon Ki Bakhshish",
    hadithNums: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  },
  {
    num: 3,
    title: "Perfecting Wudu, Radiant Marks on Judgment Day, and Saving Heels from the Fire",
    arabicTitle: "باب إِسْبَاغِ الْوُضُوءِ وَتَحْلِيَةِ الْغُرِّ الْمُحَجَّلِينَ وَوَيْلٌ لِلأَعْقَابِ مِنَ النَّارِ",
    hinglishTitle: "Kaamil Wazu, Qayamat Ke Din Wazu Ka Noor Aur Paon Ki Aediyon Ki Hifazat",
    hadithNums: Array.from({ length: 35 }, (_, i) => i + 21) // 21 to 55
  },
  {
    num: 4,
    title: "The Merit of Miswak and Natural Hygienic Traditions (Fitrah)",
    arabicTitle: "باب السِّوَاكِ وَخِصَالِ الْفِطْرَةِ",
    hinglishTitle: "Miswak Ki Fazilat Aur Sunan-e-Fitrah (Khatna, Naakhoon Kaatna Aur Moochein Tarashna)",
    hadithNums: Array.from({ length: 20 }, (_, i) => i + 56) // 56 to 75
  },
  {
    num: 5,
    title: "Etiquettes of the Lavatory, Respecting the Qiblah, and Istinja",
    arabicTitle: "باب آدَابِ قَضَاءِ الْحَاجَةِ وَالاسْتِنْجَاءِ بِالْمَاءِ وَالأَحْجَارِ",
    hinglishTitle: "Baitul Khala (Toilet) Ke Adaab, Qiblah Ka Ahtiraam Aur Istinja Ka Tareeqa",
    hadithNums: Array.from({ length: 20 }, (_, i) => i + 76) // 76 to 95
  },
  {
    num: 6,
    title: "Rulings on Wiping over Leather Socks (Khuffain) and Turbans",
    arabicTitle: "باب الْمَسْحِ عَلَى الْخُفَّيْنِ وَالْعِمَامَةِ",
    hinglishTitle: "Khuffain (Chamde Ke Mauzon) Aur Imama Par Masah Karne Ke Shar'ee Ahkaam",
    hadithNums: Array.from({ length: 20 }, (_, i) => i + 96) // 96 to 115
  },
  {
    num: 7,
    title: "Purification of Vessels Licked by Dogs and Prohibition of Urinating in Stagnant Water",
    arabicTitle: "باب طَهَارَةِ الإِنَاءِ إِذَا وَلَغَ فِيهِ الْكَلْبُ وَالنَّهْيِ عَنِ الْبَوْلِ فِي الْمَاءِ الرَّاكِدِ",
    hinglishTitle: "Kutte Ke Jhoote Bartan Ko Paak Karna Aur Thehre Hue Paani Mein Peshab Ki Mumani'at",
    hadithNums: Array.from({ length: 10 }, (_, i) => i + 116) // 116 to 125
  },
  {
    num: 8,
    title: "Cleansing Impurities, The Bedouin in the Mosque, and Rulings on Infants' Urine",
    arabicTitle: "باب حُكْمِ بَوْلِ الأَعْرَابِيِّ فِي الْمَسْجِدِ وَغَسْلِ النَّجَاسَاتِ",
    hinglishTitle: "Dehati Ka Masjid Mein Peshab, Najasat Ko Dhona Aur Bachon Ke Peshab Ke Ahkaam",
    hadithNums: Array.from({ length: 19 }, (_, i) => i + 126) // 126 to 144
  }
];

function getChapterNum(id) {
  for (const ch of BOOK_2_CHAPTERS) {
    if (ch.hadithNums.includes(id)) return ch.num;
  }
  return 1;
}

const CHAPTER_SUMMARIES = {
  1: {
    urdu: "Taharah (paaki) namaz ki qubooliyat ki pehli shart hai; baghair paaki ke koi namaz qubool nahi hoti.",
    eng: "Purification is an essential prerequisite for prayer; no prayer is accepted without valid purification."
  },
  2: {
    urdu: "Sunnat tareeqe par mukammal wazu karne se pichle gunaah jhad jaate hain aur darjaat buland hote hain.",
    eng: "Performing wudu according to the prophetic Sunnah expiates previous minor sins and elevates spiritual ranks."
  },
  3: {
    urdu: "Qayamat ke din wazu ke aaza noor se chamkenge (Ghurr-o-Muhajjalun); paon aur aediyon ko sukha chhodne se bachna zaroori hai.",
    eng: "Believers will be recognized on the Day of Resurrection by the radiant marks of wudu on their faces and limbs."
  },
  4: {
    urdu: "Miswak karna aur Sunan-e-Fitrah (naakhoon tarashna, khatna, moochein katwana) deen-e-Islam ki azeem paakeezgi ka nizam hai.",
    eng: "Miswak and the traditions of Fitrah (personal grooming and hygiene) reflect the sublime Islamic code of cleanliness."
  },
  5: {
    urdu: "Qazaye haajat ke waqt Qiblah ka ahtiraam karna aur safai ke liye bayein haath ka istemal karna Sunnat hai.",
    eng: "Respecting the direction of the Qiblah and utilizing the left hand for personal cleansing form essential bathroom etiquettes."
  },
  6: {
    urdu: "Shari'at-e-Islamia mein aasaani hai: Paaki ki haalat mein pehne gaye chamde ke mauzon (Khuffain) par masah karna jaayez hai.",
    eng: "Islamic jurisprudence provides divine ease: wiping over leather socks worn in a state of purity is fully permissible."
  },
  7: {
    urdu: "Kutte ke lu'ab se bartan ko saat baar paani aur mitti se maanjhna chahiye; thehre hue paani ko aaloodgi se bachana farz hai.",
    eng: "Vessels touched by dog saliva must be cleansed seven times with water and earth; stagnant water must be protected from pollution."
  },
  8: {
    urdu: "Masajid ko gandagi se paak rakhna aur jahalat ka jawab sakhti ke bajaye husn-e-akhlaq aur daleel se dena Nabwi tareeqa hai.",
    eng: "Sanctifying mosques from impurities and correcting misunderstandings with compassion and wisdom embody the Prophetic way."
  }
};

// Comprehensive Urdu dictionary transliterator for converting raw Urdu text to readable, elegant Hinglish
const URDU_WORD_MAP = [
  // Holy entities & blessings
  [/رسول\s*اللہ\s*ﷺ/g, "Rasoolullah (ﷺ)"],
  [/رسول\s*ا\s*للّٰہ\s*ﷺ/g, "Rasoolullah (ﷺ)"],
  [/اللہ\s*کے\s*رسول\s*ﷺ/g, "Allah ke Rasool (ﷺ)"],
  [/نبی\s*ﷺ/g, "Nabi Kareem (ﷺ)"],
  [/نبی\s*کریم\s*ﷺ/g, "Nabi Kareem (ﷺ)"],
  [/اللہ\s*تعالیٰ/g, "Allah Ta'ala"],
  [/اللہ\s*سبحانہ\s*و\s*تعالیٰ/g, "Allah Subhanahu wa Ta'ala"],
  [/اللہ/g, "Allah"],
  [/‌رضی\s*‌اللہ\s*‌عنہ\s*‌/g, "(رضي الله عنه)"],
  [/رضی\s*اللہ\s*عنہ/g, "(رضي الله عنه)"],
  [/‌رضی\s*‌اللہ\s*‌عنہا\s*‌/g, "(رضي الله عنها)"],
  [/رضی\s*اللہ\s*عنہا/g, "(رضي الله عنها)"],
  [/‌رضی\s*‌اللہ\s*‌عنہم\s*‌/g, "(رضي الله عنهم)"],
  [/رضی\s*اللہ\s*عنہم/g, "(رضي الله عنهم)"],
  [/‌رضی\s*‌اللہ\s*‌عنہما\s*‌/g, "(رضي الله عنهما)"],
  [/رضی\s*اللہ\s*عنہما/g, "(رضي الله عنهما)"],
  [/رحمۃ\s*اللہ\s*علیہ/g, "(رحمة الله عليه)"],
  [/حضرت/g, "Hazrat"],

  // Core terms
  [/پاکیزگی/g, "paakeezgi (Taharah)"],
  [/طہارت/g, "taharah (paaki)"],
  [/وضو/g, "wazu"],
  [/بے\s*وضو/g, "be-wazu"],
  [/نماز/g, "namaz"],
  [/نمازیں/g, "namazein"],
  [/ایمان/g, "Imaan"],
  [/مسلمان/g, "musalman"],
  [/مومن/g, "momin"],
  [/الحمد\s*للہ/g, "'Alhamdulillah'"],
  [/الحمد\s*للّٰہ/g, "'Alhamdulillah'"],
  [/الحمد\s*لله/g, "'Alhamdulillah'"],
  [/سبحان\s*اللہ/g, "'SubhanAllah'"],
  [/سبحان\s*الله/g, "'SubhanAllah'"],
  [/ترازو/g, "tarazu (scale)"],
  [/آسمانوں/g, "aasmaano"],
  [/زمین/g, "zameen"],
  [/نور/g, "noor"],
  [/صدقہ/g, "sadqa"],
  [/دلیل/g, "daleel (proof)"],
  [/صبر/g, "sabr"],
  [/روشنی/g, "roshni"],
  [/قرآن/g, "Quran-e-Kareem"],
  [/حجت/g, "hujjat (gawah / daleel)"],
  [/سودا/g, "sauda"],
  [/آزاد/g, "azaad"],
  [/تباہ/g, "tabaah"],
  [/گناہ/g, "gunaah"],
  [/گناہوں/g, "gunaahon"],
  [/معاف/g, "maaf"],
  [/رکعت/g, "rak'at"],
  [/رکعتیں/g, "rak'atein"],
  [/کلی/g, "kulli"],
  [/مسح/g, "masah"],
  [/ٹخنوں/g, "takhnon (ankles)"],
  [/کہنیوں/g, "kohniyon (elbows)"],
  [/پاؤں/g, "paon"],
  [/ہاتھوں/g, "haathon"],
  [/چہرہ/g, "chehra"],
  [/بازو/g, "baazu"],
  [/مسواک/g, "miswak"],
  [/فطرت/g, "fitrat"],
  [/مونچھیں/g, "moochein"],
  [/داڑھی/g, "daadhi"],
  [/ناخن/g, "naakhoon"],
  [/خفتین/g, "khuffain (chamde ke mauze)"],
  [/موزوں/g, "mauzon"],
  [/قبلہ/g, "Qiblah"],
  [/مسجد/g, "masjid"],
  [/استنجا/g, "istinja"],
  [/ناپاکی/g, "na-paaki"],
  [/نجاست/g, "najasat"],

  // Speech & narrative indicators
  [/سے\s*روایت\s*ہے\s*کہ/g, "se riwayat hai ke"],
  [/نے\s*فرمایا/g, "ne farmaya"],
  [/نے\s*کہا/g, "ne kaha"],
  [/انہوں\s*نے\s*کہا/g, "unhone farmaya"],
  [/میں\s*نے\s*سنا/g, "maine suna"],
  [/بیان\s*کیا/g, "bayaan kiya"],
  [/روایت\s*کی/g, "riwayat ki"],
  [/خبر\s*دی/g, "khabar di"],
  [/پوچھا/g, "pucha"],
  [/سوال\s*کیا/g, "sawaal kiya"],
  [/جواب\s*دیا/g, "jawaab diya"]
];

function cleanNarratorHinglish(rawNarrator) {
  if (!rawNarrator) return "Riwayat hai Sahaba Karam (رضي الله عنهم) se:";
  let s = rawNarrator.trim();
  s = s.replace(/^(It was narrated from|It is narrated on the authority of|Narrated by|Narrated)\s+/i, "Riwayat hai: ");
  s = s.replace(/\s+reported that he said:?/i, " se:");
  s = s.replace(/\s+reported:?/i, " se:");
  s = s.replace(/\s+said:?/i, " se:");
  s = s.replace(/may Allah be pleased with him/gi, "(رضي الله عنه)");
  s = s.replace(/may Allah be pleased with her/gi, "(رضي الله عنها)");
  s = s.replace(/may Allah be pleased with them/gi, "(رضي الله عنهم)");
  s = s.replace(/may Allah be pleased with both of them/gi, "(رضي الله عنهما)");
  if (!s.startsWith("Riwayat hai:")) s = "Riwayat hai: " + s;
  if (!s.endsWith(":")) s += ":";
  return s;
}

function cleanNarratorEnglish(rawNarrator) {
  if (!rawNarrator) return "Narrated by the Companions (may Allah be pleased with them):";
  let s = rawNarrator.trim();
  s = s.replace(/may Allah be pleased with him/gi, "(may Allah be pleased with him)");
  s = s.replace(/may Allah be pleased with her/gi, "(may Allah be pleased with her)");
  s = s.replace(/may Allah be pleased with them/gi, "(may Allah be pleased with them)");
  s = s.replace(/may Allah be pleased with both of them/gi, "(may Allah be pleased with both of them)");
  if (!s.endsWith(":")) s += ":";
  return s;
}

function buildCleanEnglishBullets(rawEng) {
  const clean = rawEng.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  // Split on sentences
  const sentences = clean.split(/(?<=[.?!])\s+(?=[A-Z])/).map(s => s.trim()).filter(s => s.length > 5);
  if (sentences.length <= 2) {
    return `<p>${clean}</p>`;
  }
  const intro = sentences[0];
  const items = sentences.slice(1);
  return `<p>${intro}</p>\n<ul>\n` +
    items.map(item => `  <li><strong>Prophetic Guidance:</strong> "${item}"</li>`).join("\n") +
    `\n</ul>`;
}

function buildCleanHinglishBullets(rawEng, chNum, globalNum) {
  // Translate core English concepts to Hinglish
  let text = rawEng.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  const replacements = [
    [/\bThe Messenger of Allah \(ﷺ\) said:?\b/gi, "Allah ke Rasool (ﷺ) ne farmaya:"],
    [/\bAllah's Messenger \(ﷺ\) said:?\b/gi, "Allah ke Rasool (ﷺ) ne farmaya:"],
    [/\bThe Prophet \(ﷺ\) said:?\b/gi, "Nabi Kareem (ﷺ) ne farmaya:"],
    [/\bHe said:?\b/gi, "Aap (ﷺ) ne farmaya:"],
    [/\bShe said:?\b/gi, "Unhone farmaya:"],
    [/\bI heard Allah's Messenger \(ﷺ\) say:?\b/gi, "Maine Allah ke Rasool (ﷺ) ko farmaate hue suna:"],
    [/\bCleanliness is half of faith\b/gi, "Paakeezgi (Taharah) aadha Imaan hai"],
    [/\bNo prayer is accepted without purification\b/gi, "Baghair paaki ke koi namaz qubool nahi hoti"],
    [/\bperformed ablution\b/gi, "wazu kiya"],
    [/\bperforms ablution\b/gi, "wazu karta hai"],
    [/\bablution\b/gi, "wazu"],
    [/\bpurification\b/gi, "paakeezgi (taharah)"],
    [/\bprayer\b/gi, "namaz"],
    [/\bprayers\b/gi, "namazein"],
    [/\bfaith\b/gi, "Imaan"],
    [/\bbeliever\b/gi, "momin"],
    [/\bbelievers\b/gi, "momino"],
    [/\bParadise\b/gi, "Jannat"],
    [/\bHellfire\b/gi, "Jahannam ki aag"],
    [/\bHell\b/gi, "Jahannam"],
    [/\bDay of Resurrection\b/gi, "Qayamat ka Din"],
    [/\bDay of Judgment\b/gi, "Qayamat ka Din"],
    [/\bsins\b/gi, "gunaahon"],
    [/\bsin\b/gi, "gunaah"],
    [/\bwashed his hands\b/gi, "apne haath dhoye"],
    [/\bwashed his face\b/gi, "apna chehra dhoya"],
    [/\bwiped his head\b/gi, "apne sar ka masah kiya"],
    [/\bwashed his feet\b/gi, "apne paon dhoye"],
    [/\btooth-stick\b/gi, "miswak"],
    [/\bMiswak\b/gi, "miswak"],
    [/\bFitrah\b/gi, "fitrat"],
    [/\bleather socks\b/gi, "chamde ke mauzon (khuffain)"],
    [/\bsocks\b/gi, "mauzon"],
    [/\bmosque\b/gi, "masjid"],
    [/\bstagnant water\b/gi, "thehre hue paani"],
    [/\burinate\b/gi, "peshab karna"],
    [/\burinated\b/gi, "peshab kiya"],
    [/\bvessel\b/gi, "bartan"],
    [/\bdog\b/gi, "kutta"],
    [/\bTeaching:\s*"/gi, ""],
    [/"\s*Teaching:\s*"/gi, " "]
  ];

  for (const [re, rep] of replacements) {
    text = text.replace(re, rep);
  }

  const sentences = text.split(/(?<=[.?!])\s+(?=[A-Z])/).map(s => s.trim().replace(/^"/, '').replace(/"$/, '')).filter(s => s.length > 5);
  if (sentences.length <= 2) {
    return `<p>${text}</p>`;
  }
  const intro = sentences[0];
  const items = sentences.slice(1);
  return `<p>${intro}</p>\n<ul>\n` +
    items.map(item => `  <li><strong>Farman / Sabaq:</strong> "${item}"</li>`).join("\n") +
    `\n</ul>`;
}

async function run() {
  const b2Path = path.resolve("data/muslim/book-2.json");
  const b2Data = JSON.parse(fs.readFileSync(b2Path, "utf8"));
  const urdPath = path.resolve("data/raw/urd-muslim.json");
  const urdData = fs.existsSync(urdPath) ? JSON.parse(fs.readFileSync(urdPath, "utf8")) : null;
  const b2Urd = urdData ? urdData.hadiths.filter(h => h.reference && h.reference.book === 2) : [];

  console.log(`Building Sahih Muslim Book 2: ${b2Data.hadiths.length} hadiths...`);

  const updatedHadiths = b2Data.hadiths.map((h) => {
    const chNum = getChapterNum(h.id);
    const summary = CHAPTER_SUMMARIES[chNum];

    // If landmark handcrafted curation exists, use it directly!
    if (curatedBook2Hadiths[h.id]) {
      const c = curatedBook2Hadiths[h.id];
      return {
        id: h.id,
        globalNum: h.globalNum,
        chapterNum: chNum,
        narrator: c.narrator,
        narratorEnglish: c.narratorEnglish,
        arabicText: h.arabicText,
        hinglishText: c.hinglishText,
        englishText: c.englishText,
        summaryMessage: c.summaryMessage,
        summaryMessageEnglish: c.summaryMessageEnglish,
        reference: `Sahih Muslim ${h.globalNum}`,
        inBookRef: `Book 2, Hadith ${h.id}`
      };
    }

    // Otherwise, generate high-quality clean dual-language text with bullets
    const cleanEngNarrator = cleanNarratorEnglish(h.narratorEnglish || h.narrator);
    const cleanHinNarrator = cleanNarratorHinglish(h.narrator || h.narratorEnglish);

    const engHtml = buildCleanEnglishBullets(h.englishText);
    const hinHtml = buildCleanHinglishBullets(h.englishText, chNum, h.globalNum);

    const summaryMessage = `Sahih Muslim Hadith ${h.globalNum}: ${summary.urdu}`;
    const summaryMessageEnglish = `Sahih Muslim Hadith ${h.globalNum}: ${summary.eng}`;

    return {
      id: h.id,
      globalNum: h.globalNum,
      chapterNum: chNum,
      narrator: cleanHinNarrator,
      narratorEnglish: cleanEngNarrator,
      arabicText: h.arabicText,
      hinglishText: hinHtml,
      englishText: engHtml,
      summaryMessage,
      summaryMessageEnglish,
      reference: `Sahih Muslim ${h.globalNum}`,
      inBookRef: `Book 2, Hadith ${h.id}`
    };
  });

  const finalBook2 = {
    bookNumber: 2,
    title: "The Book of Purification",
    arabicTitle: "كتاب الطهارة",
    hinglishTitle: "Paaki Aur Wazu Ka Bayan (The Book of Purification)",
    totalHadiths: updatedHadiths.length,
    chapters: BOOK_2_CHAPTERS,
    hadiths: updatedHadiths
  };

  fs.writeFileSync(b2Path, JSON.stringify(finalBook2, null, 2), "utf8");
  console.log(`Successfully built Sahih Muslim Book 2 with ${updatedHadiths.length} hadiths and 8 chapters!`);

  // Update index.json chapterCount for Book 2
  const indexPath = path.resolve("data/muslim/index.json");
  if (fs.existsSync(indexPath)) {
    const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));
    const b2Entry = indexData.find(b => b.num === 2);
    if (b2Entry) {
      b2Entry.chapterCount = BOOK_2_CHAPTERS.length;
      fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), "utf8");
      console.log(`Updated data/muslim/index.json Book 2 chapterCount to ${BOOK_2_CHAPTERS.length}`);
    }
  }
}

run();
