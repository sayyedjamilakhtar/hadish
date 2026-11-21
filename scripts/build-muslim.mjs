import fs from "fs";
import path from "path";

const HINGLISH_TITLES = {
  0: "Muqaddama (Introduction to Hadith Science)",
  1: "Imaan Ka Bayan (Faith / Belief)",
  2: "Paaki Aur Wazu Ka Bayan (Purification)",
  3: "Haiz (Menstruation) Ke Ahkaam",
  4: "Namaz (Salah) Ke Masail Aur Fazilat",
  5: "Masjid Aur Namaz Ki Jagah Ke Ahkaam",
  6: "Musafir Ki Namaz Aur Qasr Ke Ahkaam",
  7: "Juma Ki Namaz Aur Uske Fazail",
  8: "Eidain (Donon Eid) Ki Namaz",
  9: "Salatul Istisqa (Baarish Ki Dua Aur Namaz)",
  10: "Salatul Kusoof (Suraj Aur Chand Grahan Ki Namaz)",
  11: "Janaza Ki Namaz Aur Tadfeen Ke Ahkaam",
  12: "Zakat Aur Sadqaat Ke Ahkaam",
  13: "Roze (Fasting) Ke Ahkaam Aur Fazilat",
  14: "I'tikaf Ke Ahkaam",
  15: "Hajj Aur Umrah Ka Mukammal Bayan",
  16: "Nikah Aur Rishtedaari Ke Ahkaam",
  17: "Raza'at (Doodh Pilane) Ke Masail",
  18: "Talaq Aur Iddat Ke Masail",
  19: "Li'an Ke Ahkaam",
  20: "Ghulam Azaad Karne Ki Fazilat",
  21: "Kharid-o-Farokht (Business Transactions) Ke Masail",
  22: "Batai, Kheti Aur Qarz Ke Ahkaam",
  23: "Wirasat (Meeras) Ke Taqseem Ke Qawaneen",
  24: "Hiba (Tohfa / Gifts) Dene Ke Ahkaam",
  25: "Wasiyat Ke Masail",
  26: "Nazr Aur Mannat Ke Ahkaam",
  27: "Qasam (Aimaan) Khane Aur Kaffara Ke Masail",
  28: "Qasas, Diyat Aur Hudood Ke Ahkaam",
  29: "Shar'ee Sazayein (Hudood) Ke Ahkaam",
  30: "Faislay Aur Adalat (Judiciary) Ke Qawaneen",
  31: "Giri Hui Cheez (Luqta) Ke Ahkaam",
  32: "Jihad Aur Ghazwaat Ka Bayan",
  33: "Imarat (Governance) Aur Qayadat Ke Usul",
  34: "Shikaar Aur Zabah Ke Ahkaam",
  35: "Qurbani Ke Ahkaam Aur Sharait",
  36: "Peene Ki Cheezein Aur Sharab Ki Hurmat",
  37: "Libas Aur Zeenat (Clothing & Adornment)",
  38: "Husn-e-Akhlaq Aur Aadaab-e-Zindagi",
  39: "Salaam Aur Ijazat Lene Ke Aadaab",
  40: "Guftagu Aur Alfaaz Ke Sahih Istemal",
  41: "Shayari Ke Mutalliq Shar'ee Ahkaam",
  42: "Khwabon Ki Tabeer (Dreams) Ka Bayan",
  43: "Nabi (ﷺ) Aur Ambia Ke Fazail-o-Kamaalat",
  44: "Sahaba Karam (رضي الله عنهم) Ke Fazail",
  45: "Sila Rehmi Aur Husn-e-Sulook",
  46: "Taqdeer (Qadr) Par Imaan Ka Bayan",
  47: "Ilm-e-Deen Ki Ahmiyat Aur Uski Talab",
  48: "Zikr, Dua Aur Tauba-o-Istighfar",
  49: "Dil Ko Narm Karne Wali Baatein (Riqaq)",
  50: "Tauba Ki Qubooliyat Aur Allah Ki Rahmat",
  51: "Munafiqon Ki Nishaniyan Aur Ahkaam",
  52: "Qayamat, Jannat Aur Jahannam Ka Bayan",
  53: "Jannat Ki Nematein Aur Ahle Jannat",
  54: "Aakhri Zamaane Ke Fitne Aur Qayamat Ki Nishaniyan",
  55: "Duniya Se Be-Raghbati (Zuhd) Aur Aakhirat Ki Fikr",
  56: "Quran-e-Pak Ki Tafseer Aur Aayat Ke Shan-e-Nuzool"
};

async function main() {
  console.log("Fetching Sahih Muslim dataset from AhmedBaset/hadith-json...");
  const res = await fetch("https://raw.githubusercontent.com/AhmedBaset/hadith-json/v1.2.0/db/by_book/the_9_books/muslim.json");
  if (!res.ok) {
    throw new Error(`Failed to fetch dataset: ${res.statusText}`);
  }
  const data = await res.json();
  console.log(`Fetched data: ${data.chapters.length} chapters, ${data.hadiths.length} hadiths`);

  const muslimDir = path.resolve("data/muslim");
  if (!fs.existsSync(muslimDir)) {
    fs.mkdirSync(muslimDir, { recursive: true });
  }

  // Sort chapters so 1..56 come first, and 0 (Introduction) at the beginning or sorted numerically
  const sortedChapters = [...data.chapters].sort((a, b) => a.id - b.id);

  // Group hadiths by chapterId
  const hadithsByChapter = new Map();
  for (const h of data.hadiths) {
    if (!hadithsByChapter.has(h.chapterId)) {
      hadithsByChapter.set(h.chapterId, []);
    }
    hadithsByChapter.get(h.chapterId).push(h);
  }

  const indexList = [];

  for (const chapter of sortedChapters) {
    const chapHadiths = hadithsByChapter.get(chapter.id) || [];
    const firstH = chapHadiths[0];
    const lastH = chapHadiths[chapHadiths.length - 1];

    const bookEntry = {
      num: chapter.id,
      title: chapter.english.trim(),
      arabicTitle: chapter.arabic.trim(),
      hinglishTitle: HINGLISH_TITLES[chapter.id] || chapter.english.trim(),
      hadithCount: chapHadiths.length,
      startHadith: firstH ? firstH.idInBook : undefined,
      endHadith: lastH ? lastH.idInBook : undefined,
      chapterCount: 1 // Default single parent chapter or subchapters
    };
    indexList.push(bookEntry);

    // Build the BookData structure
    const formattedHadiths = chapHadiths.map((h, idx) => {
      const narrator = h.english?.narrator || "";
      const text = h.english?.text || "";

      // Clean narrator string
      let formattedNarrator = narrator;
      if (formattedNarrator && !formattedNarrator.endsWith(":")) {
        formattedNarrator += ":";
      }

      // Convert English paragraph
      const formattedEnglish = `<p>${text}</p>`;

      // Convert Hinglish preview
      const formattedHinglish = `<p>${text}</p>`;

      return {
        id: idx + 1,
        globalNum: h.idInBook,
        chapterNum: 1,
        narrator: formattedNarrator,
        narratorEnglish: formattedNarrator,
        arabicText: h.arabic || "",
        hinglishText: formattedHinglish,
        englishText: formattedEnglish,
        summaryMessage: `Sahih Muslim Hadith ${h.idInBook} — ${chapter.english.trim()}.`,
        summaryMessageEnglish: `Sahih Muslim Hadith ${h.idInBook} — ${chapter.english.trim()}.`,
        reference: `Sahih Muslim ${h.idInBook}`,
        inBookRef: `Book ${chapter.id}, Hadith ${idx + 1}`
      };
    });

    const bookData = {
      bookNum: chapter.id,
      title: chapter.english.trim(),
      arabicTitle: chapter.arabic.trim(),
      hinglishTitle: HINGLISH_TITLES[chapter.id] || chapter.english.trim(),
      chapters: [
        {
          num: 1,
          title: chapter.english.trim(),
          arabicTitle: chapter.arabic.trim(),
          hinglishTitle: HINGLISH_TITLES[chapter.id] || chapter.english.trim(),
          hadithNums: formattedHadiths.map(h => h.id)
        }
      ],
      hadiths: formattedHadiths
    };

    const bookFilePath = path.join(muslimDir, `book-${chapter.id}.json`);
    fs.writeFileSync(bookFilePath, JSON.stringify(bookData, null, 2), "utf8");
  }

  // Write index.json
  fs.writeFileSync(path.join(muslimDir, "index.json"), JSON.stringify(indexList, null, 2), "utf8");
  console.log(`Successfully generated data/muslim/index.json and ${sortedChapters.length} book files!`);
}

main().catch(console.error);
