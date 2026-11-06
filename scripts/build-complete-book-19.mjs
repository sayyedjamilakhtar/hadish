// scripts/build-complete-book-19.mjs
import fs from 'fs';
import { part1Hadiths } from './b19-data-part1.mjs';
import { part2Hadiths } from './b19-data-part2.mjs';

const b19Path = 'data/bukhari/book-19.json';
const book19 = JSON.parse(fs.readFileSync(b19Path, 'utf8'));

// 1. Update book-level metadata
book19.hinglishTitle = 'Tahajjud Aur Shab-e-Baidari Ki Namaz';

// 2. Chapters data with Hinglish titles and intros
const chapterMap = {
  1: {
    titleHinglish: "Raat Ke Waqt Tahajjud Ki Namaz",
    introHinglish: `Aur Allah Ta'ala ka farmaan: "Aur raat ke kuch hisse mein Tahajjud padhein jo Aap (ﷺ) ke liye ek zayed (nafl) namaz hai, qareeb hai ke Aapka Rab Aapko Maqam-e-Mahmood (tareef kiye gaye azeem darje) par faaiz farmaye." (Surah Al-Isra: 79)`
  },
  2: {
    titleHinglish: "Qiyam-ul-Layl (Tahajjud) Ki Fazeelat",
  },
  3: {
    titleHinglish: "Tahajjud Mein Lamba Sajda Karna",
  },
  4: {
    titleHinglish: "Beemar Shakhs Ka Raat Ki Namaz Chhod Dena",
  },
  5: {
    titleHinglish: "Nabi (ﷺ) Ka Tahajjud Ki Targheeb Dena Baghair Farz Kiye",
    introHinglish: `Nabi Kareem (ﷺ) raat ko Ali aur Fatima (رضي الله عنهما) ke ghar tashreef le gaye aur unhein Tahajjud (raat ki nafl namaz) ada karne ki targheeb di.`
  },
  6: {
    titleHinglish: "Nabi Kareem (ﷺ) Ka Raat Ko Qiyam Karna Yahan Tak Ke Paanv Mubarak Sooj Jaate",
    introHinglish: `Ummul Momineen Aisha (رضي الله عنها) ne riwayat kiya ke Nabi Kareem (ﷺ) raat ko itni der qiyam farmate ke Aapke mubarak qadmon par soojan aa jaati thi.`
  },
  7: {
    titleHinglish: "Raat Ke Aakhri Waqt (Sahar Ke Qareeb) Sona",
  },
  8: {
    titleHinglish: "Jisne Sehri Khayi Aur Fajr Ki Namaz Tak Na Soya",
  },
  9: {
    titleHinglish: "Tahajjud Ki Namaz Mein Qiyam Ko Lamba Karna",
  },
  10: {
    titleHinglish: "Nabi Kareem (ﷺ) Ki Raat Ki Namaz Ki Kaifiyat Aur Raka'at Ki Taadad",
  },
  11: {
    titleHinglish: "Nabi (ﷺ) Ka Raat Ki Namaz Ke Liye Bedaar Hona Aur Raat Ki Ibadat Ke Hukm Ki Tafseel",
  },
  12: {
    titleHinglish: "Raat Ko Namaz Na Padhne Wale Ke Sar Ke Peeche Shaitan Ka Teen Girhein Lagana",
  },
  13: {
    titleHinglish: "Jo Shakhs Raat Bhar Sota Rahe Aur Namaz Ke Liye Na Uthe Uske Kaan Mein Shaitan Ka Peshab Karna",
  },
  14: {
    titleHinglish: "Raat Ke Aakhri Tihayi Hisse Mein Namaz Aur Dua Ki Qubooliyat",
    introHinglish: `Aur Allah Ta'ala ka farmaan: "Woh raat ko bahut kam sote the [apne Rab ki ibadat karte hue] aur sahar ke auqaat mein maghfirat talab karte the." (Surah Adh-Dhariyat: 17-18)`
  },
  15: {
    titleHinglish: "Shuru Raat Mein Sona Aur Aakhri Hisse Mein Bedaar Hokar Ibadat Karna",
    introHinglish: `Salman Farsi (رضي الله عنه) ne Abu Ad-Darda (رضي الله عنه) se shuru raat mein aaraam karne ko kaha, aur jab raat ka aakhri hissa aaya to unhein jagaya. (Jab yeh maamla Nabi ﷺ tak pahuncha) to Aapne farmaya: "Salman ne sach kaha."`
  },
  16: {
    titleHinglish: "Ramadan Aur Digar Mahinon Mein Nabi Kareem (ﷺ) Ka Raat Ka Qiyam",
  },
  17: {
    titleHinglish: "Din Aur Raat Ba-Wuzu Rehne Aur Wuzu Ke Baad Do Rakat Padhne Ki Fazeelat",
  },
  18: {
    titleHinglish: "Ibadat Mein Hadd Se Zyada Sakhti Aur Ghulu Ki Karahat",
  },
  19: {
    titleHinglish: "Pabandi Se Tahajjud Padhne Wale Ka Raat Ki Namaz Chhod Dena Na-Pasandeeda Hai",
  },
  20: {
    title: "The rights of the body and family in worship",
    titleHinglish: "Ibadat Ke Sath Jism Aur Ghar Walon Ke Huqooq Ka Khayal Rakhna",
  },
  21: {
    titleHinglish: "Raat Ko Bedaar Hokar Zikr Aur Dua Karne Ki Fazeelat",
  },
  22: {
    titleHinglish: "Fajr Ki Do Rakat Sunnat Ki Hamesha Pabandi Karna",
  },
  23: {
    titleHinglish: "Fajr Ki Do Rakat Sunnat Ke Baad Daayein Pehlu Par Letna",
  },
  24: {
    titleHinglish: "Fajr Ki Do Rakat Sunnat Ke Baad Baat-Cheet Karna Aur Na Letna",
  },
  25: {
    titleHinglish: "Fajr Ki Do Sunnat Ke Baad Guftagu Aur Do-Do Rakat Nafl Padhna",
    introHinglish: `Aur yeh riwayat Ammar, Abu Dharr, Anas, Jabir bin Zaid, Ikrima aur Az-Zuhri (رضي الله عنهم) se marwi hai. Yahya bin Sa'id Al-Ansari ne farmaya: "Maine Madina Munawwara ke ulema ko dekha ke woh din ke waqt do-do rakat nafl padhte aur salaam phera karte the."`
  },
  26: {
    titleHinglish: "Fajr Ki Do Rakat Sunnat Ka Ehtemaam Aur Unka Hukum",
  },
  27: {
    titleHinglish: "Fajr Ki Sunnaton Mein Qirat Ki Takhfeef (Halka Padhna)",
  },
  28: {
    titleHinglish: "Nafl Namaz Do-Do Rakat Karke Padhna",
  },
  29: {
    titleHinglish: "Farz Namaz Ke Baad Nafl Aur Sunnat Namazein Padhna",
  },
  30: {
    titleHinglish: "Farz Namaz Ke Baad Masjid Mein Nafl Na Padhne Ka Bayan (Ghar Mein Padhna)",
  },
  31: {
    titleHinglish: "Safar Mein Chasht (Salat-ud-Duha) Padhna",
  },
  32: {
    titleHinglish: "Chasht Ki Namaz Ki Gunjaish Aur Ise Har Waqt Laazim Na Samjhna",
  },
  33: {
    titleHinglish: "Hazar (Muqeem Hone Ki Halat) Mein Chasht Ki Namaz Padhna",
    introHinglish: `Itban bin Malik (رضي الله عنه) ne Nabi Kareem (ﷺ) se yeh riwayat bayaan farmayi.`
  },
  34: {
    titleHinglish: "Zuhr Ki Farz Namaz Se Pehle Do Rakat Sunnat Padhna",
  },
  35: {
    titleHinglish: "Maghrib Ki Farz Namaz Se Pehle Do Rakat Nafl Padhna",
  },
  36: {
    titleHinglish: "Ba-Jamaat Nafl Namaz Ada Karna",
    introHinglish: `Yeh riwayat Anas aur Aisha (رضي الله عنهما) ne Nabi Kareem (ﷺ) se bayaan ki hai.`
  },
  37: {
    titleHinglish: "Apne Gharon Mein Sunnat Aur Nafl Namazein Padhna",
  }
};

book19.chapters = book19.chapters.map(c => {
  const upd = chapterMap[c.num];
  if (upd) {
    if (upd.title) c.title = upd.title;
    if (upd.titleHinglish) c.titleHinglish = upd.titleHinglish;
    if (upd.introHinglish) c.introHinglish = upd.introHinglish;
  }
  return c;
});

// 3. Merge hadiths
const allHadiths = [...part1Hadiths, ...part2Hadiths];
const hadithMap = new Map();
allHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book19.hadiths = book19.hadiths.map(h => {
  const upd = hadithMap.get(h.id);
  if (upd) {
    updatedCount++;
    return {
      ...h,
      narrator: upd.narrator,
      narratorEnglish: upd.narratorEnglish,
      hinglishText: upd.hinglishText,
      englishText: upd.englishText,
      summaryMessage: upd.summaryMessage,
      summaryMessageEnglish: upd.summaryMessageEnglish
    };
  }
  return h;
});

// Write to file
fs.writeFileSync(b19Path, JSON.stringify(book19, null, 2), 'utf8');

console.log(`Successfully updated Book 19:`);
console.log(`- Updated ${updatedCount} of ${book19.hadiths.length} hadiths.`);
console.log(`- Updated ${book19.chapters.length} chapters.`);

