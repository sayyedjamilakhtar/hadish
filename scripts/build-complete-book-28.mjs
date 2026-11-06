// scripts/build-complete-book-28.mjs
// Build complete Book 28: Penalty of Hunting while on Pilgrimage (كتاب جزاء الصيد)

import fs from 'fs';
import { part1Hadiths } from './b28-data-part1.mjs';
import { part2Hadiths } from './b28-data-part2.mjs';

const allHadiths = [
  ...part1Hadiths,
  ...part2Hadiths
];

export const introMap = {
  2: `Ibn Abbas aur Anas (رضي الله عنهم) ne farmaya ke Muhrim ke liye gharelu paltoo jaanwar maslan oont, bakri, gaaye, murgi ya ghoda zibah karne mein koi haraj nahi hai kyunki yeh shikar nahi hain.`,
  8: `Ibn Abbas (رضي الله عنهما) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Haram ke kaantedar darakht aur jhaadiyan na kaati jayein."`,
  10: `Abu Shuraih (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Makkah-e-Mukarrama mein khoon-rezi karna haraam hai."`,
  11: `Ibn Umar (رضي الله عنهما) ne apne bete ko Ehram ki haalat mein daagha (ilaaj kiya); aur Muhrim ke liye aisi dawa istemal karna jaayez hai jismein khushboo shaamil na ho.`,
  13: `Hazrat Aisha (رضي الله عنها) ne farmaya: "Muhrima aurat aisa libaas na pehne jise Wars ya Zafraan (khushboodar rang) laga ho."`,
  14: `Ibn Abbas (رضي الله عنهما) ne farmaya ke Muhrim ghusl ke liye bathroom mein ja sakta hai; aur Ibn Umar aur Hazrat Aisha (رضي الله عنهم) ne khujli karne ya jism ko khurachne mein koi haraj nahi samjha.`,
  17: `Ikrima ne farmaya ke agar dushman ka khauf ho to Muhrim hathiyar utha sakta hai; jabki digar fuqaha ke nazdeek aisi majboori mein koi fidyah wajib nahi hota.`,
  18: `Nabi Kareem (ﷺ) ne Hajj aur Umrah ka irada karne walon ko Miqat se Ehram baandhne ka hukm diya, albatta lakadhaare aur baar baar aane jaane wale tijarati afraad is hukm se mustasna hain.`,
  19: `Ata ne farmaya: "Agar kisi Muhrim ne bhool kar ya la-ilmi mein khushboo laga li ya sila hua kapda pehan liya to us par koi kaffarah ya jaza nahi hai."`
};

const book28 = JSON.parse(fs.readFileSync('data/bukhari/book-28.json', 'utf8'));

// Update hadiths
const hadithMap = new Map();
allHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book28.hadiths = book28.hadiths.map(h => {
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
book28.chapters = book28.chapters.map(c => {
  if (introMap[c.num]) {
    c.introHinglish = introMap[c.num];
  }
  if (!c.titleHinglish) {
    c.titleHinglish = c.title
      .replace(/Hunting/gi, 'Shikar')
      .replace(/Pilgrimage/gi, 'Hajj-o-Umrah')
      .replace(/Muhrim/gi, 'Muhrim')
      .replace(/Ihram/gi, 'Ehram')
      .replace(/Makkah/gi, 'Makkah')
      .replace(/Haram/gi, 'Haram')
      .replace(/Ka'bah/gi, "Ka'bah")
      .replace(/Prophet/gi, 'Nabi (ﷺ)');
  }
  return c;
});

fs.writeFileSync('data/bukhari/book-28.json', JSON.stringify(book28, null, 2), 'utf8');

console.log(`Successfully updated Book 28:`);
console.log(`- Updated ${updatedCount} of ${book28.hadiths.length} hadiths.`);
console.log(`- Updated ${book28.chapters.length} chapters.`);

