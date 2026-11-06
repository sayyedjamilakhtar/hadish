// scripts/build-complete-book-25.mjs
// Build complete Book 25: Hajj (Pilgrimage)

import fs from 'fs';
import { part1Hadiths } from './b25-data-part1.mjs';
import { part2Hadiths } from './b25-data-part2.mjs';
import { part3Hadiths } from './b25-data-part3.mjs';
import { part4Hadiths } from './b25-data-part4.mjs';
import { part5Hadiths } from './b25-data-part5.mjs';

const allHadiths = [
  ...part1Hadiths,
  ...part2Hadiths,
  ...part3Hadiths,
  ...part4Hadiths,
  ...part5Hadiths
];

const book25 = JSON.parse(fs.readFileSync('data/bukhari/book-25.json', 'utf8'));

// 18 Chapter introductions
export const introMap = {
  1: `Aur Allah Ta'ala ka farmaan: "Aur logon par Allah ka haqq hai ke jo is ghar tak pahunchne ki istita'at rakhta ho woh iska Hajj kare, aur jo shakhs kufr (inkaar) kare to Allah tamam jahanon se be-niyaz hai." (Surah Aal-e-Imran: 97)`,
  2: `Allah Ta'ala ka farmaan: "Aur logon mein Hajj ka elaan kar do, woh tumhare paas paidal aayenge aur har duble oont par jo door daraaz raaston (Fijaj) se aate hain..." (Surah Al-Hajj: 27). Fijaj se muraad kushaada aur door daraaz raaste hain.`,
  18: `Ibn Abbas (رضي الله عنهما) ne farmaya: "Muhrim rayhan (khushboodar pauda) soongh sakta hai, aaine mein dekh sakta hai aur saada khoraki tel ya makkhan laga sakta hai." Aur Ata ne farmaya ke Muhrim angoothi aur Himyan (paise rakhne wali patti ya belt) pehan sakta hai. Aur Ibn Umar (رضي الله عنهما) ne Ehram ki haalat mein pait par kapda baandh kar Tawaf kiya tha.`,
  23: `Hazrat Aisha (رضي الله عنها) ne Ehram ki haalat mein zard rang se ranga hua libaas pehna tha aur unhone farmaya ke Muhrima aurat na to Talassam kare (yani chehre ko aankhon tak na chhipaye) aur na hi chehre ko poora dhaanke, aur na hi wars ya zafraan se mehki hui chaadar pehne. Jabir ne farmaya ke rangai ka rang khushboo mein shumar nahi hota. Aur Aisha ne zewar, siyah ya gulaabi kapde aur chamde ke mozey pehanne mein aurat ke liye koi haraj nahi samjha.`,
  24: `Yeh riwayat Hazrat Abdullah bin Umar (رضي الله عنهما) ne Nabi Kareem (ﷺ) se bayaan farmayi hai ke aapne Zul-Hulaifa mein subah tak raat basar farmayi thi.`,
  31: `Aur Allah Ta'ala ka farmaan: "Aur woh jaanwar jo Allah ke siwa kisi aur ke naam par zibah kiya gaya ho..." (Surah Al-Ma'idah: 3). Haiz aur nifaas wali khawateen ghusl karke Ehram baandh sakti hain.`,
  32: `Ibn Umar (رضي الله عنهما) ne Nabi Kareem (ﷺ) se riwayat kiya ke jisne Nabi (ﷺ) ke Ehram jaisi niyyat ki uska Ehram durust hai.`,
  33: `Aur Allah Ta'ala ka farmaan: "Hajj ke chand maaloof (tay shuda) mahine hain..." (Surah Al-Baqarah: 197). Ibn Umar (رضي الله عنهما) ne farmaya: Hajj ke mahine Shawwal, Zul-Qa'dah aur Zul-Hijjah ke pehle das din hain. Aur Ibn Abbas ne farmaya ke sunnat yeh hai ke Hajj ka Ehram sirf Hajj ke mahinon hi mein baandha jaye.`,
  39: `Nabi Kareem (ﷺ) ne Zi-Tuwa mein subah tak raat guzaari aur phir din ki roshni mein Makkah mein daakhil hue; aur Ibn Umar (رضي الله عنهما) bhi hamesha aisa hi karte the.`,
  42: `Aur Allah Ta'ala ka farmaan: "Aur yaad karo jab Humne is Ghar (Ka'bah) ko logon ke liye marja (jama hone ki jagah) aur aman ka muqaam banaya, aur Maqam-e-Ibrahim ko namaz ki jagah banao... Aur jab Ibrahim aur Ismail is Ghar ki bunyadein utha rahe the..." (Surah Al-Baqarah: 125-128)`,
  43: `Aur Allah Ta'ala ka farmaan: "Mujhe to bas yahi hukm diya gaya hai ke main is shehar (Makkah) ke Rab ki ibadat karoon jisne usey hurmat wala banaya aur Usi ka sab kuch hai..." (Surah An-Naml: 91). Aur Allah ka farmaan: "Kya Humne unhein aman wala Haram nahi ata kiya jahan har qism ke phal khinche chale aate hain..." (Surah Al-Qasas: 57)`,
  44: `Masjid-e-Haram mein dunya bhar ke tamam musalmanon ka masawi haqq hai, jaisa ke Allah Ta'ala ka farmaan hai: "Aur Al-Masjid-al-Haram jise Humne tamam logon ke liye barabar banaya hai, khwah wahan ka bashinda ho ya bahar se aane wala..." (Surah Al-Hajj: 25)`,
  49: `Hazrat Aisha (رضي الله عنها) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Ek lashkar Ka'bah par hamla karne aayega to zameen un sabko dhasaa degi."`,
  68: `Ata ne farmaya: "Agar koi shakhs Tawaf kar raha ho aur namaz shuru ho jaye ya usey bheed uski jagah se hata de, to namaz ke baad wapas aakar wahin se shuru kare jahan usne chhoda tha." Aisa hi Ibn Umar aur Abdur Rahman bin Abi Bakr (رضي الله عنهما) se marwi hai.`,
  69: `Nafi' ne riwayat kiya ke Ibn Umar (رضI الله عنهما) har saat chakkar Tawaf ke baad do rakat namaz ada karte the. Ismail bin Umayyah ne Az-Zuhri se kaha: Ata kehte hain ke farz namaz Tawaf ki do rakat ke kaafi ho jaati hai. Az-Zuhri ne farmaya: Sunnat ki pairwi behtar hai, Nabi Kareem (ﷺ) ne jab bhi saat chakkar Tawaf kiya to uske baad do rakat namaz zaroor ada farmayi.`,
  71: `Hazrat Umar (رضI الله عنه) ne Masjid-e-Haram ki hudood se bahar (Zi-Tuwa mein) bhi Tawaf ki do rakat ada farmayi hain.`,
  73: `Ibn Umar (رضI الله عنهما) sooraj nikalne se pehle Tawaf ki do rakat padh lete the, aur Hazrat Umar (رضي الله عنه) ne Fajr ke baad Tawaf kiya phir sawari par sawar hokar Zi-Tuwa pahunch kar do rakat ada farmayi.`,
  80: `Aur Ibn Umar (رضI الله عنهما) ne farmaya ke Safa aur Marwa ki Sa'i Bani Abbad ke makaan se lekar Bani Abu Hussain ki gali tak ki jati hai.`
};

// Update hadiths
const hadithMap = new Map();
allHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book25.hadiths = book25.hadiths.map(h => {
  const updated = hadithMap.get(h.id);
  if (updated) {
    updatedCount++;
    return {
      ...h,
      narrator: updated.narrator || h.narrator,
      narratorEnglish: updated.narratorEnglish || h.narratorEnglish,
      hinglishText: updated.hinglishText,
      englishText: updated.englishText,
      summaryMessage: updated.summaryMessage,
      summaryMessageEnglish: updated.summaryMessageEnglish
    };
  }
  return h;
});

// Update chapters
book25.chapters = book25.chapters.map(c => {
  if (introMap[c.num]) {
    c.introHinglish = introMap[c.num];
  }
  if (!c.titleHinglish) {
    c.titleHinglish = c.title
      .replace(/Pilgrimage/gi, 'Hajj')
      .replace(/Ka'bah/gi, "Ka'bah")
      .replace(/Ihram/gi, 'Ehram')
      .replace(/Tawaf/gi, 'Tawaf')
      .replace(/Sa'i/gi, "Sa'i")
      .replace(/Makkah/gi, 'Makkah')
      .replace(/Medina/gi, 'Madinah')
      .replace(/prayer/gi, 'Namaz')
      .replace(/mosque/gi, 'Masjid')
      .replace(/Prophet/gi, 'Nabi (ﷺ)');
  }
  return c;
});

fs.writeFileSync('data/bukhari/book-25.json', JSON.stringify(book25, null, 2), 'utf8');

console.log(`Successfully updated Book 25:`);
console.log(`- Updated ${updatedCount} of ${book25.hadiths.length} hadiths.`);
console.log(`- Updated ${book25.chapters.length} chapters.`);

