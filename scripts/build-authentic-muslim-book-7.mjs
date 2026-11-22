// scripts/build-authentic-muslim-book-7.mjs
import fs from 'fs';
import { part1Hadiths } from './curated-b7-part1.mjs';
import { part2Meta } from './curated-b7-part2-data.mjs';

const allSrc = JSON.parse(fs.readFileSync('scratch/b7_all_src.json', 'utf8'));

// Define the 18 authentic classical chapters of Sahih Muslim Book 7 (The Book of Prayer - Friday / كتاب الجمعة)
const chapters = [
  {
    num: 1,
    title: "Ghusl on Friday is obligatory for all adult men, and clarifying what they were ordered regarding it",
    arabicTitle: "باب وُجُوبِ غُسْلِ الْجُمُعَةِ عَلَى كُلِّ بَالِغٍ مِنَ الرِّجَالِ وَبَيَانِ مَا أُمِرُوا بِهِ",
    hinglishTitle: "Har Baaligh Mard Par Jumu'ah Ke Din Ghusl Ka Wujoob Aur Pakeezgi Ka Hukm",
    summaryMessage: "Jumu'ah ke din baaligh mardon par ghusl karna, achhi tarah pakeezgi ikhtiyar karna aur safai ka ehtemam karna sunnat-e-muakkadah aur ahem tareen hukm hai.",
    summaryMessageEnglish: "Taking a bath (ghusl) on Friday is an emphasized obligation upon every adult male, along with thorough personal cleanliness before proceeding to the mosque.",
    hadithNums: [1, 2, 3, 4, 5, 6, 7, 8, 9]
  },
  {
    num: 2,
    title: "Perfume and siwak on Fridays",
    arabicTitle: "باب الطِّيبِ وَالسِّوَاكِ يَوْمَ الْجُمُعَةِ",
    hinglishTitle: "Jumu'ah Ke Din Miswak Karna Aur Khushboo Lagana",
    summaryMessage: "Jumu'ah ki tayyari mein ghusl ke sath sath miswak karna aur mayassar ho to khushboo lagana nihayat fazilat aur mustahab amal hai.",
    summaryMessageEnglish: "It is highly recommended on Friday to use the tooth-stick (siwak) and apply fragrance if available to present oneself in the best purified state.",
    hadithNums: [10, 11, 12, 13, 14]
  },
  {
    num: 3,
    title: "Listening attentively to the Khutbah on Friday",
    arabicTitle: "باب فِي الإِنْصَاتِ يَوْمَ الْجُمُعَةِ فِي الْخُطْبَةِ",
    hinglishTitle: "Jumu'ah Ke Khutbah Ke Dauran Mukammal Khamoshi Aur Tawajjoh Se Sunna",
    summaryMessage: "Khutbah ke dauran baat karna sakht mana hai; yahan tak ke apne paas wale ko 'khamosh raho' kehna bhi laghw (fuzool) qarar diya gaya hai.",
    summaryMessageEnglish: "Absolute silence and attentive listening are strictly required while the Imam delivers the sermon; even telling one's neighbor to be quiet negates Friday reward.",
    hadithNums: [15, 16, 17, 18]
  },
  {
    num: 4,
    title: "The (special) time that occurs on Friday",
    arabicTitle: "باب فِي السَّاعَةِ الَّتِي فِي يَوْمِ الْجُمُعَةِ",
    hinglishTitle: "Jumu'ah Ke Din Dua Qabool Hone Ki Khaas Mubarak Ghadi (Sa'at al-Ijabah)",
    summaryMessage: "Jumu'ah ke din ek aisi makhsoos mukhtasar ghadi aati hai jisme Musalman banda khade hokar namaz aur dua mein jo bhalai mangta hai, Allah use zaroor ata farmata hai.",
    summaryMessageEnglish: "On Friday there is a special brief hour of acceptance wherein whatever lawful good a Muslim servant asks from Allah while in prayer or supplication is granted.",
    hadithNums: [19, 20, 21, 22, 23, 24, 25]
  },
  {
    num: 5,
    title: "The virtue of Friday",
    arabicTitle: "باب فَضْلِ يَوْمِ الْجُمُعَةِ",
    hinglishTitle: "Jumu'ah Ke Din Ki Azeem Shaan Aur Fazilat (Sayyid al-Ayyam)",
    summaryMessage: "Suraj nikalne wale tamam dinon mein sab se behtar din Jumu'ah ka din hai; isme Hazrat Adam paida hue, jannat mein dakhil kiye gaye aur isi din Qayamat qayam hogi.",
    summaryMessageEnglish: "Friday is the most virtuous day upon which the sun rises; on it Prophet Adam was created, entered into Paradise, and on it the Final Hour will be established.",
    hadithNums: [26, 27]
  },
  {
    num: 6,
    title: "This Ummah has been guided to Friday",
    arabicTitle: "باب هِدَايَةِ هَذِهِ الأُمَّةِ لِيَوْمِ الْجُمُعَةِ",
    hinglishTitle: "Ummat-e-Muhammadiyyah Ka Jumu'ah Ke Mubarak Din Ki Taraf Hidayat Pana",
    summaryMessage: "Pichhli ummaton (Yahood aur Nasara) ko is azeem din se bhatka diya gaya jabke Allah Ta'ala ne is ummat ko Jumu'ah ki hidayat ata farmayi, lihaza hum dunya mein aakhir aur Qayamat mein awwal hain.",
    summaryMessageEnglish: "Allah guided the Muslim Ummah to the blessed day of Friday while previous nations strayed from it, making Muslims first on the Day of Resurrection.",
    hadithNums: [28, 29, 30, 31, 32, 33]
  },
  {
    num: 7,
    title: "The virtue of going out early on Friday",
    arabicTitle: "باب فَضْلِ التَّهْجِيرِ يَوْمَ الْجُمُعَةِ",
    hinglishTitle: "Jumu'ah Ke Liye Jaldi Masjid Jaane Ki Fazilat Aur Farishton Ka Haazri Likhna",
    summaryMessage: "Jo shakhs pehli ghadi mein masjid jata hai use oont qurbani karne, doosri mein gaye, teesri mein dumba, chauthi mein murgi aur panchwi mein ande ka sawab milta hai; imam ke aate hi farishte register band kar dete hain.",
    summaryMessageEnglish: "Arriving early at the Friday prayer carries immense rewards akin to offering a camel, cow, ram, chicken, or egg in sacrifice; angels record names until the Imam begins.",
    hadithNums: [34, 35, 36]
  },
  {
    num: 8,
    title: "The virtue of one who remains silent and listens attentively during the khutbah",
    arabicTitle: "باب فَضْلِ مَنِ اسْتَمَعَ وَأَنْصَتَ فِي الْخُطْبَةِ",
    hinglishTitle: "Ghusl Karke Aane, Khamoshi Se Khutbah Sunne Wale Ke Gunahon Ki Maghfirat",
    summaryMessage: "Jo shakhs ghusl kare, masjid aakar nafl namaz padhe aur khamoshi se khutbah sune, uske pichhle Jumu'ah se lekar is Jumu'ah tak aur mazeed teen din ke gunah maaf kar diye jaate hain.",
    summaryMessageEnglish: "Whoever bathes, offers voluntary prayers, and listens attentively to the sermon in silence receives forgiveness for their minor sins from that Friday to the next, plus three days.",
    hadithNums: [37, 38]
  },
  {
    num: 9,
    title: "Jumu`ah prayer is when the sun has passed its zenith",
    arabicTitle: "باب صَلاَةِ الْجُمُعَةِ حِينَ تَزُولُ الشَّمْسُ",
    hinglishTitle: "Jumu'ah Ki Namaz Ka Waqt Zawaal-e-Aftab Ke Baad Shuru Hona",
    summaryMessage: "Nabi Kareem (ﷺ) aur Sahaba-e-Kiram zawaal-e-aftab (suraj dhalte hi) Jumu'ah ki namaz ada farmate the aur namaz ke baad dhoop ke saye ya qailulah ki taraf laut te the.",
    summaryMessageEnglish: "The Prophet (ﷺ) and his companions prayed the Friday congregational prayer immediately after the sun passed its meridian (zenith).",
    hadithNums: [39, 40, 41, 42, 43]
  },
  {
    num: 10,
    title: "The two khutbah before the prayer, and sitting briefly in between them",
    arabicTitle: "باب ذِكْرِ الْخُطْبَتَيْنِ قَبْلَ الصَّلاَةِ وَمَا فِيهِمَا مِنَ الْجَلْسَةِ",
    hinglishTitle: "Namaz Se Pehle Do Khutbe Dena Aur Dono Ke Darmiyan Mukhtasar Baithna",
    summaryMessage: "Rasoolullah (ﷺ) khade hokar do khutbe irshad farmate the aur dono khutbon ke darmiyan thodi der baith kar aaraam farmate the.",
    summaryMessageEnglish: "The Messenger of Allah (ﷺ) delivered two sermons standing up before the Friday prayer, sitting down briefly between them.",
    hadithNums: [44, 45, 46]
  },
  {
    num: 11,
    title: "The verse: “And when they see some merchandise or some amusement they disperse headlong to it, and leave you standing”",
    arabicTitle: "باب فِي قَوْلِهِ تَعَالَى: {وَإِذَا رَأَوْا تِجَارَةً أَوْ لَهْوًا انْفَضُّوا إِلَيْهَا وَتَرَكُوكَ قَائِمًا}",
    hinglishTitle: "Surah Al-Jumu'ah Ki Ayat Ki Shan-e-Nuzool: Tijarat Aur Khel Tamashe Ke Waqt Khutbah Chhodne Ki Mumanat",
    summaryMessage: "Jab Madinah Munawwarah mein qahat ke dauran tijarati qafla aaya aur log chale gaye, to sirf baarah (12) Sahaba Nabi (ﷺ) ke sath qayem rahe; jis par yeh aayat nazil hui ke Allah ke paas ka ajar tijarat se behtar hai.",
    summaryMessageEnglish: "Clarification of Surah al-Jumu'ah (62:11): remaining steadfast with the Prophet (ﷺ) during the sermon is far superior to worldly trade and distractions.",
    hadithNums: [47, 48, 49, 50, 51]
  },
  {
    num: 12,
    title: "Stern warning against missing Jumu`ah",
    arabicTitle: "باب التَّغْلِيظِ فِي تَرْكِ الْجُمُعَةِ",
    hinglishTitle: "Bila Uzr Jumu'ah Chhodne Walon Par Sakht Wa'eed Aur Dilon Par Mohar Lagne Ka Khatrah",
    summaryMessage: "Jo log bila kisi uzr ke Jumu'ah ki namaz chhodte hain, Rasoolullah (ﷺ) ne unhe sakht tambeeh farmayi ke Allah unke dilon par mohar laga dega aur wo ghafeeleen mein shumar ho jayenge.",
    summaryMessageEnglish: "A severe warning to those who neglect Friday prayers without valid excuse, cautioning that Allah may seal their hearts, rendering them completely heedless.",
    hadithNums: [52]
  },
  {
    num: 13,
    title: "Keeping the prayer and khutbah short",
    arabicTitle: "باب تَخْفِيفِ الصَّلاَةِ وَالْخُطْبَةِ",
    hinglishTitle: "Khutbah Ko Mukhtasar Aur Namaz Ko Munaasib Lambi Rakhna Samajhdari Ki Nishani Hai",
    summaryMessage: "Aadmi ki namaz ka lamba hona aur khutbah ka mukhtasar hona uske Deen ki gehre samajh (fiqh) ki daleel hai; khutbah mein aam taur par Surah Qaf ki tilawat farmayi jaati thi.",
    summaryMessageEnglish: "Lengthening the prayer and shortening the sermon is a hallmark of a person's religious wisdom and deep understanding of Islam.",
    hadithNums: [53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67]
  },
  {
    num: 14,
    title: "Greeting (prayers upon entering the masjid) while the Imam is preaching",
    arabicTitle: "باب التَّحِيَّةِ وَالإِمَامُ يَخْطُبُ",
    hinglishTitle: "Khutbah Ke Dauran Masjid Aane Wale Ke Liye 2 Rakat Tahiyyat-ul-Masjid Padhna",
    summaryMessage: "Agar koi shakhs is haal mein masjid pahuche ke Imam khutbah de raha ho, to use chahiye ke do mukhtasar rakat (Tahiyyat-ul-Masjid) padh kar baithe.",
    summaryMessageEnglish: "If anyone enters the mosque while the Imam is preaching the Friday khutbah, they should perform two brief rak'ahs (Tahiyyat al-Masjid) before sitting.",
    hadithNums: [68, 69, 70, 71, 72, 73, 74]
  },
  {
    num: 15,
    title: "The hadith about teaching during the khutbah",
    arabicTitle: "باب حَدِيثِ التَّعْلِيمِ فِي الْخُطْبَةِ",
    hinglishTitle: "Khutbah Ke Dauran Sawal Poochhne Wale Ko Deen Ki Taleem Dena (Abu Rifa'ah Ka Waqia)",
    summaryMessage: "Nabi Kareem (ﷺ) ne khutba chhod kar ek naye musalman (Abu Rifa'ah) ko Deen-e-Islam ke bunyadi ahkam sikhaye aur phir mimbar par wapas aakar khutbah mukammal farmaya.",
    summaryMessageEnglish: "The Messenger of Allah (ﷺ) momentarily stepped down from the pulpit during the sermon to teach essential faith matters to a newly arrived seeker (Abu Rifa'ah), demonstrating educational priority.",
    hadithNums: [75]
  },
  {
    num: 16,
    title: "What is to be recited in Jumu`ah prayer",
    arabicTitle: "باب مَا يُقْرَأُ فِي صَلاَةِ الْجُمُعَةِ",
    hinglishTitle: "Jumu'ah Ki Namaz Mein Masnoon Suraton Ki Tilawat (Surah Al-Jumu'ah, Al-Munafiqun, Al-A'la, Al-Ghashiyah)",
    summaryMessage: "Rasoolullah (ﷺ) Jumu'ah ki namaz mein pehli rakat mein Surah Al-Jumu'ah aur doosri mein Surah Al-Munafiqun, ya phir Surah Al-A'la aur Surah Al-Ghashiyah ki tilawat farmate the.",
    summaryMessageEnglish: "The Prophet (ﷺ) recited Surah al-Jumu'ah and Surah al-Munafiqun, or Surah al-A'la and Surah al-Ghashiyah in the Friday congregational prayer.",
    hadithNums: [76, 77, 78, 79, 80]
  },
  {
    num: 17,
    title: "What is to be recited on Friday",
    arabicTitle: "باب مَا يُقْرَأُ فِي يَوْمِ الْجُمُعَةِ",
    hinglishTitle: "Jumu'ah Ke Din Fajr Ki Namaz Mein Tilawat Ki Jane Wali Suraten (Alif Lam Mim As-Sajdah Aur Al-Insan)",
    summaryMessage: "Jumu'ah ke din Fajr ki namaz mein Rasoolullah (ﷺ) pehli rakat mein Surah As-Sajdah aur doosri rakat mein Surah Al-Insan (Ad-Dahr) tilawat farmate the.",
    summaryMessageEnglish: "In the Friday morning Fajr prayer, the Prophet (ﷺ) regularly recited Surah as-Sajdah in the first rak'ah and Surah al-Insan in the second.",
    hadithNums: [81, 82, 83, 84, 85]
  },
  {
    num: 18,
    title: "Prayer after Jumu`ah",
    arabicTitle: "باب الصَّلاَةِ بَعْدَ الْجُمُعَةِ",
    hinglishTitle: "Jumu'ah Ki Farz Namaz Ke Baad Sunnat Padhna (Masjid Mein 4 Ya Ghar Par 2 Rakat)",
    summaryMessage: "Jumu'ah ki farz namaz ke baad agar masjid mein sunnat padhni ho to 4 rakat padhe, ya phir ghar jakar 2 rakat ada kare; aur farz ke foran baad baat kiye ya jagah badle baghair doosri namaz na jode.",
    summaryMessageEnglish: "Following the Friday obligatory prayer, one should pray four voluntary rak'ahs if in the mosque or two rak'ahs at home, ensuring a gap of speech or movement before commencing voluntary prayers.",
    hadithNums: [86, 87, 88, 89, 90, 91, 92, 93]
  }
];

// Helper to determine chapter for a given hadith id
function getChapterNum(id) {
  for (const ch of chapters) {
    if (ch.hadithNums.includes(id)) return ch.num;
  }
  return 1;
}

// Assemble all 93 hadiths
const allHadiths = [];

// Part 1: Hadiths 1 to 45
for (const h of part1Hadiths) {
  allHadiths.push({
    ...h,
    chapterNum: getChapterNum(h.id),
    reference: `Sahih Muslim ${h.globalNum}`,
    inBookRef: `Book 7, Hadith ${h.id}`
  });
}

// Part 2: Hadiths 46 to 93
for (const meta of part2Meta) {
  const id = meta.id;
  const globalNum = 1940 + id; // 1986 to 2033
  const src = allSrc.find(s => s.id === id);

  allHadiths.push({
    id,
    globalNum,
    chapterNum: getChapterNum(id),
    arabicText: src.arabicText,
    hinglishText: meta.hinglishText,
    englishText: src.englishText,
    summaryMessage: meta.summaryMessage,
    summaryMessageEnglish: meta.summaryMessageEnglish,
    reference: `Sahih Muslim ${globalNum}`,
    inBookRef: `Book 7, Hadith ${id}`
  });
}

console.log('Total assembled hadiths:', allHadiths.length);

const book7Data = {
  bookNum: 7,
  title: "The Book of Prayer - Friday",
  arabicTitle: "كتاب الجمعة",
  hinglishTitle: "Jumu'ah Ki Fazilat, Ghusl, Khutbah Aur Sa'at-ul-Ijabah (Qabooliyat Ki Ghadi)",
  chapters,
  hadiths: allHadiths
};

// Write out to data/muslim/book-7.json
fs.writeFileSync('data/muslim/book-7.json', JSON.stringify(book7Data, null, 2), 'utf8');
console.log('Successfully wrote data/muslim/book-7.json');

// Update data/muslim/index.json
const indexData = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
const b7Index = indexData.find(b => b.num === 7);
if (b7Index) {
  b7Index.startHadith = 1941;
  b7Index.endHadith = 2033;
  b7Index.hadithCount = 93;
  b7Index.chapterCount = 18;
  b7Index.title = "The Book of Prayer - Friday";
  b7Index.arabicTitle = "كتاب الجمعة";
  b7Index.hinglishTitle = "Jumu'ah Ki Fazilat, Ghusl, Khutbah Aur Sa'at-ul-Ijabah (Qabooliyat Ki Ghadi)";
  fs.writeFileSync('data/muslim/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/muslim/index.json for Book 7');
}
