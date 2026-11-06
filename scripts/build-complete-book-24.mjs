// scripts/build-complete-book-24.mjs
import fs from 'fs';
import { part1Hadiths } from './b24-data-part1.mjs';
import { part2Hadiths } from './b24-data-part2.mjs';
import { part3Hadiths } from './b24-data-part3.mjs';

const b24Path = 'data/bukhari/book-24.json';
const book24 = JSON.parse(fs.readFileSync(b24Path, 'utf8'));

// 1. Update book-level metadata
book24.hinglishTitle = 'Zakat Ki Farziyat Aur Ahkam (Kitab Az-Zakat)';

// 2. Specific intro translations for the 33 chapters
const introMap = {
  1: `Aur Allah Ta'ala ka farmaan: "Aur namaz qayam karo aur Zakat ada karo." (Surah Al-Baqarah: 43). Ibn Abbas (رضي الله عنهما) ne farmaya: Abu Sufyan (رضي الله عنه) ne mujhe Hirakl (Heraclius) ke sath guftagu ka waqiya sunaya jismein tha: "Nabi Kareem (ﷺ) ne humein namaz qayam karne, Zakat ada karne, sila-rehmi karne aur paak-daaman rehne ka hukm farmaya."`,
  2: `Aur Allah Ta'ala ka farmaan: "Agar woh tauba kar lein, namaz qayam karein aur Zakat ada karein to woh deen mein tumhare bhai hain..." (Surah At-Tawbah: 11)`,
  3: `Aur Allah Ta'ala ka farmaan: "...Aur jo log sonay aur chandi ko jama karke rakhte hain (Kanz) aur usey Allah ke raste mein kharch nahi karte, unhein dardnaak azaab ki khush-khabri de dijiye! Jis din usey Jahannam ki aag mein tapaya jayega aur usse unki peshaniyon, pehluon aur peethon ko daagha jayega..." (Surah At-Tawbah: 34-35)`,
  4: `Nabi Kareem (ﷺ) ke is farmaan ke mutabiq: "Paanch Oqiya (chaandi) se kam par koi Zakat nahi hai." (Ek Oqiya taqreeban 128 gram hota hai).`,
  6: `Aur Allah Ta'ala ka farmaan: "Ae imaan walo! Ehsaan jata kar aur dukh dekar apne sadqaat ko barbaad na karo... aur Allah na-shukre logon ko hidayat nahi deta." (Surah Al-Baqarah: 264)`,
  7: `Aur sadqa sirf halaal aur paakeeza kamaai se qubool hota hai, jaisa ke Allah ka farmaan hai: "Meethi baat kehna aur maaf kar dena us sadqe se behtar hai jiske baad takleef di jaye..." (Surah Al-Baqarah: 263)`,
  8: `Allah Ta'ala ka farmaan: "Allah sood (riba) ko mitata hai aur sadqaat ko badhata hai... Beshak jo log imaan laye, nek aamaal kiye, namaz qayam ki aur Zakat di unka ajar unke Rab ke paas hai..." (Surah Al-Baqarah: 276-277)`,
  10: `Aur Allah Ta'ala ka farmaan: "Aur un logon ki misaal jo apna maal Allah ki raza talab karne ke liye kharch karte hain..." (Surah Al-Baqarah: 265-266)`,
  11: `Aur Allah Ta'ala ka farmaan: "Aur jo kuch Humne tumhein rizq diya hai usme se kharch karo qabl iske ke tum mein se kisi par maut aa jaye..." (Surah Al-Munafiqun: 10)`,
  12: `Aur Allah Ta'ala ka farmaan: "Jo log apne maal raat aur din, posheeda aur khullam-khulla kharch karte hain unka ajar unke Rab ke paas hai..." (Surah Al-Baqarah: 274)`,
  13: `Abu Huraira (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Woh shakhs jisne itna posheeda sadqa kiya ke uske baayein haath ko bhi khabar na hui ke daayein ne kya kharch kiya hai, woh Qayamat ke din Arsh ke saaye mein hoga." Aur Allah ka farmaan: "Agar tum khule aam sadqa do to achha hai, aur agar posheeda taur par ghareebon ko do to yeh tumhare liye zyada behtar hai..." (Surah Al-Baqarah: 271)`,
  17: `Abu Musa Al-Ash'ari (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Amanatdaar khazan (storekeeper) sadqa karne walon mein se ek shumar hota hai."`,
  18: `Jis shakhs par khud karz ho ya uske ahl-o-ayaal mohtaj hon to karz ki adaigi sadqa karne par muqaddam hai; Nabi Kareem (ﷺ) ne farmaya: "Behtareen sadqa woh hai jo kifaalat aur be-niyazi ke baad diya jaye."`,
  20: `Aur Nabi Kareem (ﷺ) ne farmaya: "Sadqa karo aur ginn ginn kar na rakho warna Allah bhi tum par ginn kar dega."`,
  22: `Aur Allah Ta'ala ka farmaan: "Tum hargiz aala ajar ko nahi pahunch sakte jab tak apni mehboob tareen cheez kharch na karo..." (Surah Aal-e-Imran: 92)`,
  27: `Nabi Kareem (ﷺ) ne farmaya: "Upar wala haath neeche wale haath se behtar hai."`,
  30: `Abu Huraira (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Haqeeqi miskeen woh nahi jo dar-dar bhatakta phirey, balki haqeeqi miskeen woh ghareeb hai jo sawaal karne se bachta hai."`,
  31: `Ibn Umar (رضي الله عنهما) ne farmaya ke Nabi Kareem (ﷺ) ne irshad farmaya: "Aadmi barabar maangta rehta hai yahan tak ke Qayamat ke din uske chehre par gosht ka ek tukda nahi bachega."`,
  32: `Abu Sa'eed (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Jo sabr ikhtiyar karega Allah usey sabr ata farmayega, aur kisi ko sabr se behtar aur wasee naimat nahi di gayi."`,
  33: `Nabi Kareem (ﷺ) ne phalon ka andaza (Khars) lagane ka hukm diya taake Zakat ki sahi miqdaar maloom ho sake.`,
  34: `Abu Huraira (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: "Sadqa maal mein kami nahi karta."`,
  36: `Nabi Kareem (ﷺ) ne farmaya: "Jisne Allah ke raste mein ghoda waqf kiya, uska khana peena sab tarazu mein nekiyan banega."`,
  44: `Zainab (رضي الله عنها) ne Rasoolullah (ﷺ) se poocha ke kya woh apne shohar ko sadqa de sakti hain? Aapne farmaya: "Haan! Uske liye dohra ajar hai: sila-rehmi ka aur sadqe ka."`,
  48: `Aur yeh riwayat Abu Sa'eed Al-Khudri (رضي الله عنه) ne Nabi Kareem (ﷺ) se bayaan farmayi hai.`,
  49: `Ibn Abbas (رضي الله عنهما) ne farmaya ke Zakat ka maal ghulamon ko azaad karane aur ghareebon ko Hajj karwane ke liye kharch kiya ja sakta hai. Hasan Basri ne farmaya: "Insaan apne baap ko Zakat se azaad kara sakta hai aur mujahideen ko de sakta hai." (Surah At-Tawbah: 60)`,
  53: `Nabi Kareem (ﷺ) ne farmaya: "Miskeen woh shakhs hai jo apni zaroorat bhar maal nahi pata magar sawaal karne se bachta hai." Aur Allah ka farmaan: "Woh logon se lapat kar nahi maangte..." (Surah Al-Baqarah: 273)`,
  55: `Umar bin Abdul Aziz ne shehad (honey) par Ushr wajib nahi samjha tha.`,
  58: `Nabi Kareem (ﷺ) ne farmaya: "Phalon ko pakne aur aafat se mehfooz hone se pehle na becho."`,
  59: `Kisi doosre ka diya hua sadqa khareedne mein koi haraj nahi, Nabi (ﷺ) ne sirf sadqa dene wale ko apna hi sadqa wapas khareedne se mana farmaya tha.`,
  64: `Aur Allah Ta'ala ka farmaan: "Unke maalon se sadqa lijiye taake aap unhein paak karein aur unke liye barkat ki dua karein, beshak aapki dua unke liye taskeen ka sabab hai..." (Surah At-Tawbah: 103)`,
  65: `Ibn Abbas (رضي الله عنهما) ne farmaya: "Ambar (khushboo) Rikaz nahi hai balki samandar ki phenki hui cheez hai." Aur Hasan ne farmaya: "Ambar aur motiyon par Khumus (20%) hai."`,
  66: `Malik aur Ibn Idrees ne farmaya: "Rikaz zamaana-e-jahiliyyat ke dabe hue khazane hain jin par Khumus (paanchwa hissa / 20%) farz hai chahe khazana thoda ho ya zyada." Aur Nabi (ﷺ) ne farmaya: "Rikaz mein khumus farz hai."`,
  70: `Abu Al-Aliyah, Ata aur Ibn Sirin ne Sadaqat-ul-Fitr ko har musalman par farz qaraar diya.`,
  77: `Az-Zuhri ne farmaya ke tajarati ghulamon par Zakat aur Sadaqat-ul-Fitr dono ada kiye jayenge.`
};

// Update chapters
book24.chapters = book24.chapters.map(c => {
  if (introMap[c.num]) {
    c.introHinglish = introMap[c.num];
  }
  if (!c.titleHinglish) {
    c.titleHinglish = c.title
      .replace(/Zakat/gi, 'Zakat')
      .replace(/charity/gi, 'Sadqa')
      .replace(/Salat/g, 'Namaz')
      .replace(/prayer/gi, 'Namaz')
      .replace(/superiority/gi, 'Fazeelat')
      .replace(/obligation/gi, 'Farziyat')
      .replace(/compulsory/gi, 'Farz');
  }
  return c;
});

// 3. Merge all 112 hadiths
const allHadiths = [
  ...part1Hadiths,
  ...part2Hadiths,
  ...part3Hadiths
];

const hadithMap = new Map();
allHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book24.hadiths = book24.hadiths.map(h => {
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

fs.writeFileSync(b24Path, JSON.stringify(book24, null, 2), 'utf8');

console.log(`Successfully updated Book 24:`);
console.log(`- Updated ${updatedCount} of ${book24.hadiths.length} hadiths.`);
console.log(`- Updated ${book24.chapters.length} chapters.`);

