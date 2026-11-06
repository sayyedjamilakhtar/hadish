// scripts/build-complete-book-23.mjs
import fs from 'fs';
import { part1Hadiths } from './b23-data-part1.mjs';
import { part2Hadiths } from './b23-data-part2.mjs';
import { part3Hadiths } from './b23-data-part3.mjs';
import { part4Hadiths } from './b23-data-part4.mjs';

const b23Path = 'data/bukhari/book-23.json';
const book23 = JSON.parse(fs.readFileSync(b23Path, 'utf8'));

// 1. Update book-level metadata
book23.hinglishTitle = 'Janaze Ke Masail Aur Ahkaam (Kitab Al-Janaiz)';

// 2. Specific intro translations
const introMap = {
  1: `Wahb bin Munabbih se poocha gaya: "Kya 'La ilaha illallah' Jannat ki chaabi nahi hai?" Unhone farmaya: "Kyun nahi! Lekin koi aisi chaabi nahi hoti jiske dandaane (teeth) na hon. Agar tum aisi chaabi laoge jismein dandaane honge to darwaza khul jayega, warna nahi khulega (yani farayez-o-aamaal chaabi ke dandaane hain)."`,
  5: `Abu Huraira (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne mayyat ke mutalliq farmaya: "Tumne mujhe uske inteqal ki khabar kyun na di?"`,
  6: `Aur Allah Ta'ala ka farmaan: "...Aur sabr karne walon ko khush-khabri de dijiye." (Surah Al-Baqarah: 155)`,
  14: `Aur Muhammad bin Sirin ne farmaya: "Mayyat aurat ke baalon ko khol kar dhoone mein koi haraj nahi hai."`,
  15: `Aur Hasan Basri ne farmaya: "Paanchwa kapda (kafan ka) raanon aur kamar ko baandhne ke liye hota hai aur yeh kafan ke upar se baandha jata hai."`,
  25: `Aur yeh baat Ata, Az-Zuhri, Amr bin Dinar aur Qatada ne kahi. Amr bin Dinar ne mazeed farmaya: "Hanut (khushboo) bhi mayyat ke maal se li jayegi." Aur Ibrahim Nakha'i ne farmaya: "Pehle kafan shuru kiya jayega, phir uska karz ada hoga, phir uski wasiyat poori hogi." Aur Sufyan ne farmaya: "Qabr khodne aur ghusl dene ki ujrat bhi kafan ke kharche mein shamil hai."`,
  32: `Yeh Allah Ta'ala ke is farmaan ke mutabiq hai: "...Apne aap ko aur apne ahl-o-ayaal ko us aag se bachao jiska eendhan insaan aur pathar hain..." (Surah At-Tahrim: 6). Aur Nabi (ﷺ) ne farmaya: "Tum mein se har shakhs nigehban hai aur apne ma-tehaton ka jawabdeh hai." Aur agar mayyat ki aadat noha karwane ki na ho to jaisa ke Hazrat Aisha ne Quran se daleel di: "Aur koi bojh uthane wala doosre ka bojh nahi uthayega" (Surah Al-An'am: 164).`,
  33: `Umar Farooq (رضي الله عنه) ne farmaya: "Auraton ko Khalid bin Walid par rone do jab tak woh apne saron par mitti na daalein aur cheekh-o-pukaar na karein."`,
  41: `Muhammad bin Ka'b Al-Qurazi ne farmaya: "Be-sabri ka matlab buri baat kehna ya bura gumaan karna hai." Aur Yaqoob (عليه السلام) ne farmaya tha: "Main apne gham aur dukh ki faryad sirf Allah se karta hoon..." (Surah Yusuf: 86)`,
  42: `Umar Farooq (رضي الله عنه) ne farmaya: "Inna lillahi wa inna ilayhi raji'oon kehne walon ke liye dono azeem badle kitne behtareen hain: 'Yeh woh log hain jin par unke Rab ki taraf se inayaat aur rehmat hai aur yehi hidayat-yafta hain' (Surah Al-Baqarah: 156-157). Aur Allah ka farmaan: 'Aur sabr aur namaz ke zariye madad talab karo...' (Surah Al-Baqarah: 45)"`,
  43: `Ibn Umar (رضي الله عنهما) ne farmaya ke Nabi Kareem (ﷺ) ne irshad farmaya: "Aankhein aansu bahati hain aur dil ghamzada hota hai."`,
  51: `Anas (رضي الله عنه) ne farmaya: "Jab tum janaze ke sath chalo to tezi ke sath chalo."`,
  56: `Nabi Kareem (ﷺ) ne farmaya: "Jisne janaze ki namaz padhi..." aur farmaya: "Apne sathi par namaz-e-janaza padho" aur farmaya: "Najashi par namaz-e-janaza padho." Aapne isey namaz (Salat) qarar diya halanke isme na ruku hai na sajda, balki takbeer aur taslim hai. Ibn Umar (رضي الله عنه) bila wuzu janaza nahi padhte the aur takbeer ke waqt dono haath uthate the. Hasan Basri ne farmaya: "Janaze ka sabse zyada haqdaar woh hai jise farz namaz padhane ke liye pasand kiya jaye." Aur janaze mein safein aur Imam hota hai.`,
  57: `Zaid bin Thabit (رضي الله عنه) ne farmaya: "Jab tumne namaz-e-janaza padh li to tumne apna fariza ada kar diya." Humaid bin Hilal ne farmaya: "Janaze ke baad wapsi ke liye mayyat ke ahl-o-ayaal se ijazat lena zaroori nahi, aur jo namaz ke baad wapas aa jaye usey ek qeeraat sawab milta hai."`,
  61: `Jab Hasan bin Hasan bin Ali (رضي الله عنهما) ka inteqal hua to unki biwi ne unki qabr par ek saal tak khema nasab rakha, phir usey ukhaad diya gaya. Tab logon ne ek ghaibi aawaz suni: "Kya unhone apni khoyi hui cheez pa li?" Doosri aawaz aayi: "Nahi, balki na-umeed hokar laot gaye."`,
  64: `Humaid ne bayaan kiya: "Anas (رضي الله عنه) ne janaza padhaya aur teen takbeerein keh kar salaam pher diya. Jab unhein bataya gaya to unhone qibla-rukh hokar chauthi takbeer kahi aur dobara salaam phera."`,
  65: `Hasan Basri ne farmaya: "Bachhe ke janaze mein Surah Al-Fatiha padho aur phir yeh dua maango: 'Allahummaj'alhu lana salafan wa faratan wa ajran' (Ae Allah! Isey hamare liye aage bheja hua zakhira aur ajar bana de)."`,
  69: `Abu Bakr Siddiq (رضي الله عنه) ko raat ke waqt dafan kiya gaya tha.`,
  75: `Lahd isliye kehte hain kyunki yeh qabr ke ek taraf (baghli) banayi jaati hai; agar qabr darmiyan mein seedhi khodi jaye to usey Shiq ya Dariha kehte hain.`,
  79: `Hasan, Shuraih, Ibrahim aur Qatada ne farmaya: "Agar walidain mein se koi ek musalman ho jaye to bachha musalman walid ke sath shumar hoga." Aur Ibn Abbas apni walida ke sath the jo kamzoron mein theen. Aur farmaya: "Islam hamesha ghalib rehta hai aur maghloob nahi hota."`,
  81: `Buraida Al-Aslami (رضي الله عنه) ne wasiyat ki ke unki qabr par khajoor ki do hari shaakhein rakhi jayein. Ibn Umar ne Abdur Rahman ki qabr par khemay ko hatwaya aur farmaya: "Isey hatao, uska amal usey saaya dega."`,
  82: `Allah Ta'ala ka farmaan: "Woh apni qabron (ajdath) se nikal padenge" (Surah Al-Qamar: 7). Aur jab qabrein ulat di jayengi (bu'thirat). "Yauma yakhrujoon" ka matlab qabron se nikalne ka din hai.`,
  84: `Yeh riwayat Abdullah bin Umar (رضي الله عنهما) ne Nabi Kareem (ﷺ) se bayaan ki hai.`,
  86: `Aur Allah Ta'ala ka farmaan: "Kaash tum zalimon ko maut ki sakhtiyon mein dekho jab farishte haath badha rahe hote hain: Apni jaanein nikalo! Aaj tumhein ruswa-kun azaab diya jayega..." (Surah Al-An'am: 93). Aur farmaya: "Hum unhein do martaba azaab denge, phir woh azeem azaab ki taraf laotaye jayenge" (Surah At-Tawbah: 101). Aur Firaun ki qawm ke baare mein farmaya: "Aag jiske samne woh subah aur shaam pesh kiye jaate hain..." (Surah Ghafir: 46)`,
  91: `Abu Huraira (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Jiske teen bachhe na-balighi mein faut ho jayein woh usey Jahannam ki aag se bachayenge ya usey Jannat mein dakhil karwayenge."`,
  96: `Quran-e-Majeed mein farmaya: "Fa-aqbarahu (Phir usey qabr mein dakhil kiya — Surah Abasa: 21)." Aqbartur-rajula ka matlab maine uske liye qabr banayi. Aur "Kifatan" (Surah Al-Mursalat: 25) ka matlab zameen zindon ko bhi sametti hai aur murdon ko bhi apne andar dakhil karti hai.`
};

// Helper for title Hinglish mapping based on Arabic/English
book23.chapters = book23.chapters.map(c => {
  if (introMap[c.num]) {
    c.introHinglish = introMap[c.num];
  }
  // Generate nice conversational Hinglish title if not present or basic
  if (!c.titleHinglish) {
    c.titleHinglish = c.title
      .replace(/Salat/g, 'Namaz')
      .replace(/funeral/gi, 'Janaza')
      .replace(/deceased/gi, 'Mayyat')
      .replace(/grave/gi, 'Qabr')
      .replace(/prayer/gi, 'Namaz')
      .replace(/prostration/gi, 'Sajda')
      .replace(/Prophet/gi, 'Nabi Kareem')
      .replace(/compulsory/gi, 'Farz')
      .replace(/superiority/gi, 'Fazeelat');
  }
  return c;
});

// 3. Merge all 148 hadiths
const allHadiths = [
  ...part1Hadiths,
  ...part2Hadiths,
  ...part3Hadiths,
  ...part4Hadiths
];

const hadithMap = new Map();
allHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book23.hadiths = book23.hadiths.map(h => {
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

fs.writeFileSync(b23Path, JSON.stringify(book23, null, 2), 'utf8');

console.log(`Successfully updated Book 23:`);
console.log(`- Updated ${updatedCount} of ${book23.hadiths.length} hadiths.`);
console.log(`- Updated ${book23.chapters.length} chapters.`);
