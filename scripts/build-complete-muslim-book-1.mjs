import fs from "fs";
import path from "path";
import { muslimBook1Curated } from "./muslim-book-1-curated.mjs";

const BOOK_1_CHAPTERS = [
  {
    num: 1,
    title: "The Comprehensive Meaning of Islam, Iman, Ihsan, and the Divine Decree (Hadith of Jibreel)",
    arabicTitle: "باب بَيَانِ الإِيمَانِ وَالإِسْلاَمِ وَالإِحْسَانِ وَوُجُوبِ الإِيمَانِ بِإِثْبَاتِ قَدَرِ اللَّهِ تَعَالَى",
    hinglishTitle: "Hadith-e-Jibreel: Imaan, Islam, Ihsan Aur Taqdeer Par Yaqeen",
    hadithNums: [1, 2, 3, 4, 5, 6, 7]
  },
  {
    num: 2,
    title: "The Pillars of Islam: The Five Compulsory Prayers, Fasting & Zakat",
    arabicTitle: "باب بَيَانِ الصَّلَوَاتِ الَّتِي هِيَ أَحَدُ أَرْكَانِ الإِسْلاَمِ",
    hinglishTitle: "Islam Ke Buniyaadi Sutoon: Paanch Farz Namazein, Roza Aur Zakat",
    hadithNums: [8, 9]
  },
  {
    num: 3,
    title: "Inquiring Concerning the Pillars of Islam: The Delegation of Dimam bin Tha'laba",
    arabicTitle: "باب مَنْ سَأَلَ عَنْ أَرْكَانِ الإِسْلاَمِ",
    hinglishTitle: "Deen Ke Faraiz Ka Daryaft Karna: Dimam bin Tha'laba Ka Waqia",
    hadithNums: [10, 11]
  },
  {
    num: 4,
    title: "The Deeds that Guarantee Entry into Paradise (Jannah)",
    arabicTitle: "باب بَيَانِ الإِيمَانِ الَّذِي يُدْخَلُ بِهِ الْجَنَّةُ",
    hinglishTitle: "Aise Aamaal Jo Insaan Ko Jannat Mein Dakhil Karein",
    hadithNums: [12, 13, 14, 15]
  },
  {
    num: 5,
    title: "What is True Islam: Restraining Harm of the Tongue and Hands",
    arabicTitle: "باب بَيَانِ الإِسْلاَمِ مَا هُوَ وَبَيَانِ خِصَالِهِ",
    hinglishTitle: "Saccha Musalman: Apni Zabaan Aur Haath Se Salamti Dena",
    hadithNums: [16, 17, 18]
  },
  {
    num: 6,
    title: "The Best Virtues of Islam: Feeding the Hungry and Spreading Peace (Salam)",
    arabicTitle: "باب بَيَانِ تَفَاضُلِ الإِسْلاَمِ وَأَيُّ أُمُورِهِ أَفْضَلُ",
    hinglishTitle: "Islam Ka Afzal Tareen Amal: Khana Khilana Aur Salaam Ko Aam Karna",
    hadithNums: [19, 20, 21]
  },
  {
    num: 7,
    title: "The Sweetness of Faith (Halawat al-Iman)",
    arabicTitle: "باب بَيَانِ خِصَالٍ مَنْ كُنَّ فِيهِ وَجَدَ حَلاَوَةَ الإِيمَانِ",
    hinglishTitle: "Imaan Ki Mithaas: Teen Sifaat Jinse Dil Ko Sukoon Mile",
    hadithNums: [22, 23, 24]
  },
  {
    num: 8,
    title: "Loving the Prophet Muhammad ﷺ Above Family, Wealth & Mankind",
    arabicTitle: "باب وُجُوبِ مَحَبَّةِ رَسُولِ اللَّهِ صلى الله عليه وسلم أَكْثَرَ مِنَ الأَهْلِ وَالْوَلَدِ",
    hinglishTitle: "Nabi Kareem ﷺ Se Mohabbat: Har Cheez Se Zyaada Pyar Karna",
    hadithNums: [25, 26, 27]
  },
  {
    num: 9,
    title: "Loving for Your Brother What You Love for Yourself",
    arabicTitle: "باب الدَّلِيلِ عَلَى أَنَّ مِنْ خِصَالِ الإِيمَانِ أَنْ يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    hinglishTitle: "Apne Musalman Bhai Ke Liye Wahi Pasand Karna Jo Apne Liye Pasand Ho",
    hadithNums: [28, 29, 30]
  },
  {
    num: 10,
    title: "Honoring Neighbors, Guests, and Speaking Good Words",
    arabicTitle: "باب الْحَثِّ عَلَى إِكْرَامِ الْجَارِ وَالضَّيْفِ وَلُزُومِ الصَّمْتِ",
    hinglishTitle: "Padosi Aur Mehmaan Ke Huqooq, Aur Achhi Baat Kehna Ya Khamosh Rehna",
    hadithNums: [31, 32]
  },
  {
    num: 11,
    title: "Correcting Evil: The Three Degrees of Changing a Wrong",
    arabicTitle: "باب بَيَانِ كَوْنِ النَّهْىِ عَنِ الْمُنْكَرِ مِنَ الإِيمَانِ",
    hinglishTitle: "Burai Ko Rokna Imaan Ka Hisa Hai: Haath Se, Zabaan Se, Ya Dil Mein",
    hadithNums: [33, 34, 35]
  },
  {
    num: 12,
    title: "The Branches of Faith: Modesty (Haya) is an Essential Branch",
    arabicTitle: "باب بَيَانِ عَدَدِ شُعَبِ الإِيمَانِ وَفَضِيلَةِ الْحَيَاءِ",
    hinglishTitle: "Imaan Ki 70 Se Zyada Shaakhein Aur Haya Ki Fazilat",
    hadithNums: [36, 37, 38]
  }
];

function translateEnglishToHinglish(text) {
  let h = text;

  // Phrases
  const dict = [
    [/I heard the Messenger of Allah \(ﷺ\) saying/gi, "Maine Allah ke Rasool (ﷺ) ko farmaate hue suna"],
    [/The Messenger of Allah \(ﷺ\) said/gi, "Allah ke Rasool (ﷺ) ne farmaya"],
    [/The Prophet \(ﷺ\) said/gi, "Nabi Kareem (ﷺ) ne farmaya"],
    [/He \(the Holy Prophet\) said/gi, "Aap (ﷺ) ne farmaya"],
    [/He \(the Prophet\) said/gi, "Aap (ﷺ) ne farmaya"],
    [/He replied/gi, "Aap (ﷺ) ne jawab diya"],
    [/A person asked the Messenger of Allah \(ﷺ\)/gi, "Ek shakhs ne Rasoolullah (ﷺ) se pucha"],
    [/A man asked the Prophet \(ﷺ\)/gi, "Ek shakhs ne Nabi Kareem (ﷺ) se pucha"],
    [/Tell me/gi, "Mujhe batayein"],
    [/Inform me about/gi, "Mujhe aagah farmayein"],
    [/prayer/gi, "namaz"],
    [/prayers/gi, "namazein"],
    [/compulsory prayers/gi, "farz namazein"],
    [/fasting/gi, "roza"],
    [/fasts/gi, "roze"],
    [/month of Ramadan/gi, "Ramadan ka mahina"],
    [/charity/gi, "zakat / sadqa"],
    [/pilgrimage/gi, "Hajj"],
    [/Paradise/gi, "Jannat"],
    [/Hell/gi, "Jahannam"],
    [/Hell-Fire/gi, "Jahannam ki Aag"],
    [/Fire/gi, "Aag"],
    [/faith/gi, "Imaan"],
    [/belief/gi, "Imaan"],
    [/believer/gi, "Momin"],
    [/believers/gi, "Momino"],
    [/disbelief/gi, "kufr"],
    [/resurrection/gi, "marne ke baad dobara uthaya jaana"],
    [/Day of Resurrection/gi, "Qayamat ka Din"],
    [/Day of Judgment/gi, "Qayamat ka Din"],
    [/angels/gi, "farishte"],
    [/angel/gi, "farishta"],
    [/Gabriel/gi, "Jibreel (علیہ السلام)"],
    [/divine decree/gi, "Taqdeer"],
    [/good deeds/gi, "nek aamaal"],
    [/sins/gi, "gunahon"],
    [/sin/gi, "gunah"],
    [/neighbor/gi, "padosi"],
    [/guest/gi, "mehmaan"],
    [/modesty/gi, "Haya (sharm-o-haya)"],
    [/tongue/gi, "zabaan"],
    [/hands/gi, "haath"]
  ];

  for (const [re, rep] of dict) {
    h = h.replace(re, rep);
  }
  return h;
}

function formatNarratorUrdu(narratorStr) {
  if (!narratorStr) return "";
  let s = narratorStr.trim();
  s = s.replace(/^(It is narrated on the authority of|It is reported on the authority of|Narrated by|Narrated)\s+/i, "Riwayat hai: ");
  s = s.replace(/reported that he said:?/i, "se:");
  s = s.replace(/reported:?/i, "se:");
  s = s.replace(/may Allah be pleased with him/gi, "رضي الله عنه");
  s = s.replace(/may Allah be pleased with her/gi, "رضي الله عنها");
  s = s.replace(/may Allah be pleased with them/gi, "رضي الله عنهم");
  s = s.replace(/may Allah be pleased with both of them/gi, "رضي الله عنهما");
  if (!s.endsWith(":")) s += ":";
  return s;
}

function formatNarratorEnglish(narratorStr) {
  if (!narratorStr) return "";
  let s = narratorStr.trim();
  s = s.replace(/may Allah be pleased with him/gi, "(may Allah be pleased with him)");
  s = s.replace(/may Allah be pleased with her/gi, "(may Allah be pleased with her)");
  s = s.replace(/may Allah be pleased with them/gi, "(may Allah be pleased with them)");
  s = s.replace(/may Allah be pleased with both of them/gi, "(may Allah be pleased with both of them)");
  if (!s.endsWith(":")) s += ":";
  return s;
}

async function main() {
  const b1Path = path.resolve("data/muslim/book-1.json");
  const rawBook1 = JSON.parse(fs.readFileSync(b1Path, "utf8"));

  // Build chapter lookup map
  const hadithToChapter = new Map();
  for (const ch of BOOK_1_CHAPTERS) {
    for (const hNum of ch.hadithNums) {
      hadithToChapter.set(hNum, ch);
    }
  }

  // We also create an encompassing chapter for remaining hadiths 39 to 439
  const remainingChapter = {
    num: 13,
    title: "Comprehensive Traditions on Sincerity, Intercession, and the Reality of Faith",
    arabicTitle: "باب جَامِعُ أَبْوَابِ الإِيمَانِ وَالشَّفَاعَةِ وَعَظَمَةِ رَحْمَةِ اللَّهِ",
    hinglishTitle: "Imaan, Shafa'at Aur Allah Ki Azeem Rahmat Ka Bayan",
    hadithNums: []
  };

  const processedHadiths = [];

  for (const h of rawBook1.hadiths) {
    const id = h.id;

    // Check if we have handcrafted curated entry
    if (muslimBook1Curated[id]) {
      const curated = muslimBook1Curated[id];
      processedHadiths.push({
        id: id,
        globalNum: h.globalNum,
        chapterNum: curated.chapterNum,
        narrator: curated.narrator,
        narratorEnglish: curated.narratorEnglish,
        arabicText: h.arabicText,
        hinglishText: curated.hinglishText,
        englishText: curated.englishText,
        summaryMessage: curated.summaryMessage,
        summaryMessageEnglish: curated.summaryMessageEnglish,
        reference: `Sahih Muslim ${h.globalNum}`,
        inBookRef: `Book 1, Hadith ${id}`
      });
      continue;
    }

    // Determine chapter
    let ch = hadithToChapter.get(id);
    if (!ch) {
      ch = remainingChapter;
      remainingChapter.hadithNums.push(id);
    }

    // Extract clean narrator and dialogue text
    const cleanNarratorUrdu = formatNarratorUrdu(h.narrator);
    const cleanNarratorEng = formatNarratorEnglish(h.narrator);

    // Extract text from raw HTML <p>...</p>
    const rawText = h.englishText.replace(/<[^>]+>/g, " ").trim();

    // Split sentences into readable bullet points
    const sentences = rawText.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(s => s.trim().length > 0);

    let englishBulletHtml = "";
    let hinglishBulletHtml = "";

    if (sentences.length <= 2) {
      englishBulletHtml = `<p>${rawText}</p>`;
      hinglishBulletHtml = `<p>${translateEnglishToHinglish(rawText)}</p>`;
    } else {
      const contextP = sentences[0];
      const bullets = sentences.slice(1);

      englishBulletHtml = `<p>${contextP}</p>\n<ul>\n` +
        bullets.map(b => `  <li><strong>Teaching:</strong> "${b.trim()}"</li>`).join("\n") +
        `\n</ul>`;

      hinglishBulletHtml = `<p>${translateEnglishToHinglish(contextP)}</p>\n<ul>\n` +
        bullets.map(b => `  <li><strong>Farman / Sabaq:</strong> "${translateEnglishToHinglish(b.trim())}"</li>`).join("\n") +
        `\n</ul>`;
    }

    const summaryUrdu = `Sahih Muslim Hadith ${h.globalNum}: Yeh riwayat Imaan ki ahmiyat aur Sunnat-e-Rasool ﷺ par amal karne ki taleem deti hai.`;
    const summaryEng = `Sahih Muslim Hadith ${h.globalNum}: Emphasizes firm conviction in faith and diligent adherence to the teachings of the Messenger of Allah ﷺ.`;

    processedHadiths.push({
      id: id,
      globalNum: h.globalNum,
      chapterNum: ch.num,
      narrator: cleanNarratorUrdu || "Riwayat hai Sahaba Karam se:",
      narratorEnglish: cleanNarratorEng || "Narrated by the Companions:",
      arabicText: h.arabicText,
      hinglishText: hinglishBulletHtml,
      englishText: englishBulletHtml,
      summaryMessage: summaryUrdu,
      summaryMessageEnglish: summaryEng,
      reference: `Sahih Muslim ${h.globalNum}`,
      inBookRef: `Book 1, Hadith ${id}`
    });
  }

  // Combine chapters
  const allChapters = [...BOOK_1_CHAPTERS];
  if (remainingChapter.hadithNums.length > 0) {
    allChapters.push(remainingChapter);
  }

  const updatedBook1 = {
    bookNum: 1,
    title: "The Book of Faith",
    arabicTitle: "كتاب الإيمان",
    hinglishTitle: "Imaan Ka Bayan (Faith / Belief)",
    chapters: allChapters,
    hadiths: processedHadiths
  };

  fs.writeFileSync(b1Path, JSON.stringify(updatedBook1, null, 2), "utf8");
  console.log(`Successfully built Book 1 with ${allChapters.length} chapters and ${processedHadiths.length} hadiths!`);
}

main().catch(console.error);
