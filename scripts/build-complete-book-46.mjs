// scripts/build-complete-book-46.mjs
// Book 46: Oppressions (كتاب المظالم)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { b46Part1 } from './b46-data-part1.mjs';
import { b46Part2 } from './b46-data-part2.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-46.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const allHadiths = [...b46Part1, ...b46Part2];
const hadithMap = new Map(allHadiths.map(h => [h.id, h]));

bookData.hadiths = bookData.hadiths.map(h => {
  const match = hadithMap.get(h.id);
  if (match) {
    return {
      ...h,
      narrator: match.narrator,
      hinglishText: match.hinglishText,
      englishText: match.englishText,
      summaryMessage: match.summaryMessage,
      summaryMessageEnglish: match.summaryMessageEnglish
    };
  }
  return h;
});

const chapterUpdates = {
  1: {
    titleHinglish: "Qayamat ke din zulm ka qisas aur badla dilwaya jana",
    introHinglish: "Allah Ta'ala ka farman: 'Aur hargiz gumaan na karo ke Allah zalimon ke aamal se be-khabar hai; balke Wo unhe us din tak mohlat de raha hai jis din aankhein khuli ki khuli reh jayengi...' (Surah Ibrahim 14:42-47)."
  },
  2: {
    titleHinglish: "Allah Ta'ala ka farman: '...Khabardaar! Zalimon par Allah ki la'nat hai' (Surah Hud 11:18)"
  },
  3: {
    titleHinglish: "Musalman doosre musalman par zulm na kare aur na use zalim ke hawale kare"
  },
  4: {
    titleHinglish: "Apne musalman bhai ki madad karo chahe wo zalim ho ya mazloom"
  },
  5: {
    titleHinglish: "Mazloom ki madad karna aur uski dhaal banna"
  },
  6: {
    titleHinglish: "Zalim se badla lena aur adal qayam karna",
    introHinglish: "Allah Ta'ala ka farman: 'Allah buri baat ka ailaan pasand nahi karta siwaye uske jipar zulm hua ho...' (Surah An-Nisa 4:148). Aur farman: 'Aur wo log ke jab unpar zulm ho to wo badla lete hain.' (Surah Ash-Shura 42:39). Ibrahim Nakha'i ne farmaya: 'Wo zillat bardasht karna na-pasand karte the, lekin jab qudrat paate to maaf kar dete the.'"
  },
  7: {
    titleHinglish: "Mazloom ka zalim ko maaf kar dena aur sulha karna",
    introHinglish: "Allah Ta'ala ka farman: 'Buraai ka badla usi jaisi buraai hai, lekin jo shakhs maaf kar de aur sulha kar le to uska ajar Allah ke zimme hai...' (Surah Ash-Shura 42:40-44). Aur jo sabr kare aur maaf kare to yeh himmat ke kaamon me se hai."
  },
  8: {
    titleHinglish: "Zulm Qayamat ke din sakht tareen andheriyan (Zulumat) ban kar aayega"
  },
  9: {
    titleHinglish: "Mazloom ki bad-dua se bacho kyunki uske aur Allah ke darmiyan koi parda nahi"
  },
  10: {
    titleHinglish: "Agar mazloom dunya hi me zalim ko maaf kar de"
  },
  11: {
    titleHinglish: "Muaafi dene ke baad qaul se phirne ka haq nahi rehta"
  },
  12: {
    titleHinglish: "Kisi ko apne haq par tarjeeh dena ya apna haq khushi se chhodna"
  },
  13: {
    titleHinglish: "Doosron ki zameen dabane aur ghusab karne ka azeem gunah"
  },
  14: {
    titleHinglish: "Kisi ko koi kaam karne ya dawat me aane ki ijazat dena"
  },
  15: {
    titleHinglish: "Allah Ta'ala ka farman: 'Halanki wo jhagda karne walon me sabse zyada sakht hai' (Surah Al-Baqarah 2:204)"
  },
  16: {
    titleHinglish: "Na-haq jhagda aur be-ja kash-makash karne wale ka sakht gunah"
  },
  17: {
    titleHinglish: "Jhagde me bad-tehzebi aur fujoor par utar aane wala shakhs"
  },
  18: {
    titleHinglish: "Mazloom ka barabari ke sath badla lena",
    introHinglish: "Ibn Sirin ne farmaya: 'Mazloom zalim se utna hi le sakta hai jitna zalim ne uska liya tha.' Phir unhone aayat padhi: 'Aur agar tum saza do to utni hi saza do jitni tumhe takleef pohnchai gayi thi...' (Surah An-Nahl 16:126)."
  },
  19: {
    titleHinglish: "Saqifa aur chhapparon ke amoor ka bayan",
    introHinglish: "Nabi Kareem (ﷺ) apne Sahaba ke sath Saqeefa Bani Sa'idah me tashreef farma hue the."
  },
  20: {
    titleHinglish: "Padosi ko apni deewar me lakdi ya khunti gaadhne se na rokna"
  },
  21: {
    titleHinglish: "Sharab ko raste me baha dena aur bartan todna"
  },
  22: {
    titleHinglish: "Gharo ke sehan aur raston par baithne ke shar'i aadaab",
    introHinglish: "Hazrat Aisha (رضي الله عنها) ne riwayat kiya ke Hazrat Abu Bakr Siddiq ne apne sehan me masjid banayi thi aur wahan khule aam Quran padhte the, aur mushrikeen ki auratein aur bachhe hairat se unke ird-gird jama hote the."
  },
  23: {
    titleHinglish: "Raste me kuyan khodne ka hukm aur aam logon ki hifazat"
  },
  24: {
    titleHinglish: "Raste se takleef-deh cheezon ko hatana sadqah hai",
    introHinglish: "Hazrat Abu Hurairah (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: 'Raste se takleef-deh cheezon ko hatana sadqah hai.'"
  },
  25: {
    titleHinglish: "Doosron ke gharon me jhaankne ki mumanat aur parda"
  },
  26: {
    titleHinglish: "Masjid ke darwaze ya chabootre par oont baandhna"
  },
  27: {
    titleHinglish: "Majboori ke waqt kooda-karqat ke parde me peshab karna"
  },
  28: {
    titleHinglish: "Raste se kaanta hatane wale ki maghfirat ka bayan"
  },
  29: {
    titleHinglish: "Aam raste ke jhaghde me saat haath (7 cubits) rasta chhodne ka faisla"
  },
  30: {
    titleHinglish: "Khule aam daka daalna aur kisi ka maal chheen-ne ki mumanat",
    introHinglish: "Hazrat Ubadah bin Samit ne farmaya: 'Humne Rasoolullah (ﷺ) se bai'at ki thi ke hum loot-maar nahi karenge.'"
  },
  31: {
    titleHinglish: "Hazrat Isa (عليه السلام) ka saleeb todna aur suwar ko qatal karna"
  },
  32: {
    titleHinglish: "Sharab ke matke todna ya haram bartan ko dho kar saaf karna",
    introHinglish: "Qazi Shuraih ke samne tamboora (drum) todne ka muqaddama laya gaya to unhone todne wale par koi taawan (jurmana) laagu nahi kiya."
  },
  33: {
    titleHinglish: "Apne maal ka difa karte hue qatal hone wala shaheed hai"
  },
  34: {
    titleHinglish: "Kisi ka bartan ya cheez todne par usi jaisi cheez se badla ada karna"
  },
  35: {
    titleHinglish: "Agar koi kisi ki deewar gira de to waisi hi deewar bana kar de"
  }
};

bookData.chapters = bookData.chapters.map(ch => {
  const trans = chapterUpdates[ch.num];
  if (trans) {
    return {
      ...ch,
      titleHinglish: trans.titleHinglish || ch.titleHinglish || ch.title,
      introHinglish: trans.introHinglish || ch.introHinglish || undefined
    };
  }
  return ch;
});

fs.writeFileSync(jsonPath, JSON.stringify(bookData, null, 2), 'utf8');
console.log('Book 46 updated successfully!');
