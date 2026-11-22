// scripts/build-authentic-muslim-book-8.mjs
import fs from 'fs';
import { curatedB8Hadiths } from './curated-b8.mjs';

const sunnahHadiths = JSON.parse(fs.readFileSync('scratch/sunnah_b8_hadiths.json', 'utf8'));

// 4 Authentic Classical Chapters of Sahih Muslim Book 8 (The Book of Prayer - Two Eids / كتاب صلاة العيدين)
const chapters = [
  {
    num: 1,
    title: "It Is Permissible For Women To Go Out To The 'Id Prayer And Attend The Khutbah, Separated From The Men",
    arabicTitle: "باب ذِكْرِ إِبَاحَةِ خُرُوجِ النِّسَاءِ فِي الْعِيدَيْنِ إِلَى الْمُصَلَّى وَشُهُودِ الْخُطْبَةِ مُفَارِقَاتٌ لِلرِّجَالِ",
    hinglishTitle: "Khawateen Ka Eidgah Jana, Khutbah Mein Sharik Hona Aur Khutba Se Pehle Namaz Ka Hukm",
    summaryMessage: "Eidain ki namaz khutbah se pehle bila azaan wa iqamat ada ki jaati hai; khawateen (parda-nasheen aur haaiza khawateen samet) ko eidgah jane, dua aur barkat mein shareek hone aur sadqa karne ki aam ijazat hai.",
    summaryMessageEnglish: "Eid prayers are held prior to the sermon without azan or iqamah; women, including the home-bound and menstruating, are encouraged to attend the musalla to witness the blessings and give alms.",
    hadithNums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  },
  {
    num: 2,
    title: "Not Offering Any Other Prayer, Before Or After The 'Id Prayer At The Musalla (Prayer-Place)",
    arabicTitle: "باب تَرْكِ الصَّلاَةِ قَبْلَ الْعِيدِ وَبَعْدَهَا فِي الْمُصَلَّى",
    hinglishTitle: "Eidgah Mein Eid Ki Namaz Se Pehle Ya Baad Mein Nafl Na Padhna",
    summaryMessage: "Eidgah (musalla) mein Eid ki do rakat namaz se pehle ya baad mein koi nafl ya sunnat namaz padhna saabit nahi hai; Rasoolullah (ﷺ) ne sirf do rakat farz ada farmayi.",
    summaryMessageEnglish: "No voluntary prayers are prescribed at the Eid prayer-ground either immediately before or after the two units of Eid prayer.",
    hadithNums: [13]
  },
  {
    num: 3,
    title: "What Is To Be Recited In The 'Id Prayer?",
    arabicTitle: "باب مَا يُقْرَأُ بِهِ فِي صَلاَةِ الْعِيدَيْنِ",
    hinglishTitle: "Eidain Ki Namaz Mein Masnoon Suraton Ki Tilawat (Surah Qaf Aur Al-Qamar)",
    summaryMessage: "Rasoolullah (ﷺ) dono Eidon ki namaz mein pehli rakat mein Surah Qaf aur doosri rakat mein Surah Al-Qamar (Iqtarabat-is-Sa'ah) tilawat farmate the.",
    summaryMessageEnglish: "The Prophet (ﷺ) recited Surah Qaf in the first unit and Surah al-Qamar in the second during the congregational Eid prayers.",
    hadithNums: [14, 15]
  },
  {
    num: 4,
    title: "Concession Allowing Play That Involves No Disobedience During The Days Of 'Id",
    arabicTitle: "باب الرُّخْصَةِ فِي اللَّعِبِ الَّذِي لاَ مَعْصِيَةَ فِيهِ فِي أَيَّامِ الْعِيدِ",
    hinglishTitle: "Eid Ke Dinon Mein Mubah Khel Kood Aur Khushi Manane Ki Shar'i Ijazat",
    summaryMessage: "Eid khushi, shukr-guzari aur jashn ka din hai; isme bachi-on ka daf bajana ya habshiyon ka harbe (nezon) se jang-joo'ana kartab dikhana shari'atan jaiz aur rukhsaat hai.",
    summaryMessageEnglish: "Islam graciously accommodates wholesome cultural festivities and non-transgressing merriment on Eid, such as traditional songs and spear games.",
    hadithNums: [16, 17, 18, 19, 20, 21, 22, 23, 24]
  }
];

function getChapterNum(id) {
  for (const ch of chapters) {
    if (ch.hadithNums.includes(id)) return ch.num;
  }
  return 1;
}

const allHadiths = [];

for (const curated of curatedB8Hadiths) {
  const id = curated.id;
  const globalNum = 2033 + id; // 2034 to 2057
  const raw = sunnahHadiths.find(h => h.id === id);

  allHadiths.push({
    id,
    globalNum,
    chapterNum: getChapterNum(id),
    arabicText: raw.arabicText,
    hinglishText: curated.hinglishText,
    englishText: raw.englishText,
    summaryMessage: curated.summaryMessage,
    summaryMessageEnglish: curated.summaryMessageEnglish,
    reference: `Sahih Muslim ${globalNum}`,
    inBookRef: `Book 8, Hadith ${id}`
  });
}

console.log('Total assembled hadiths:', allHadiths.length);

const book8Data = {
  bookNum: 8,
  title: "The Book of Prayer - Two Eids",
  arabicTitle: "كتاب صلاة العيدين",
  hinglishTitle: "Eid-ul-Fitr Aur Eid-ul-Adha Ki Namaz, Khutbah Aur Khushiyan",
  chapters,
  hadiths: allHadiths
};

fs.writeFileSync('data/muslim/book-8.json', JSON.stringify(book8Data, null, 2), 'utf8');
console.log('Successfully wrote data/muslim/book-8.json');

// Update data/muslim/index.json
const indexData = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
const b8Index = indexData.find(b => b.num === 8);
if (b8Index) {
  b8Index.startHadith = 2034;
  b8Index.endHadith = 2057;
  b8Index.hadithCount = 24;
  b8Index.chapterCount = 4;
  b8Index.title = "The Book of Prayer - Two Eids";
  b8Index.arabicTitle = "كتاب صلاة العيدين";
  b8Index.hinglishTitle = "Eid-ul-Fitr Aur Eid-ul-Adha Ki Namaz, Khutbah Aur Khushiyan";
  fs.writeFileSync('data/muslim/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/muslim/index.json for Book 8');
}
