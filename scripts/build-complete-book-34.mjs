// scripts/build-complete-book-34.mjs
// Book 34: Sales and Trade (كتاب البيوع) - Complete Builder

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { book34Part1 } from './b34-data-part1.mjs';
import { book34Part2 } from './b34-data-part2.mjs';
import { book34Part3 } from './b34-data-part3.mjs';
import { book34Part4 } from './b34-data-part4.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-34.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

// Combine all 184 hadiths
const allHadiths = [
  ...book34Part1,
  ...book34Part2,
  ...book34Part3,
  ...book34Part4
];

const hadithMap = new Map(allHadiths.map(h => [h.id, h]));

let updatedCount = 0;
bookData.hadiths = bookData.hadiths.map(h => {
  const match = hadithMap.get(h.id);
  if (match) {
    updatedCount++;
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

// Chapter translations and intros
const chapterData = {
  1: {
    titleHinglish: "Tijarat aur halal rozi ki talaash ka bayan",
    introHinglish: "Allah Ta'ala ka farman hai: 'Phir jab namaz poori ho jaye to zameen me phail jao aur Allah ka fazal talaash karo... aur Allah sab se behtar rozi dene wala hai' [Surah Al-Jumu'ah: 10-11]. Aur farmaya: 'Aapas me ek doosre ka maal na-haq na khao magar ye ke aapas ki rizamandi se tijarat ho' [Surah An-Nisa: 29]."
  },
  2: { titleHinglish: "Halal aur uske wazeh ahkaam" },
  3: {
    titleHinglish: "Shakk-o-shubhat wali cheezon ki wazahat",
    introHinglish: "Hassan bin Abi Sinan ne farmaya: 'Maine parhezgari se zyada aasan koi cheez nahi dekhi; shakk wali cheez ko chhod do aur be-shakk cheez ko ikhtiyar kar lo.'"
  },
  4: { titleHinglish: "Shakk-o-shubhat me na padna" },
  5: { titleHinglish: "Shubhat se bachne ke liye ehtiyat ikhtiyar karna" },
  6: { titleHinglish: "Shakk par tawajjo na dena jab tak yaqeen na ho" },
  7: { titleHinglish: "Ghair-maloom zabihe par Bismillah padh kar khana" },
  8: {
    titleHinglish: "Kapdon aur aam ashiya ki tijarat",
    introHinglish: "Allah ka farman: 'Aise log jinhe na koi tijarat aur na khareed-o-farokht Allah ke zikr se ghafil karti hai...' [Surah An-Nur: 37]. Qatadah ne farmaya ke log tijarat karte the magar jab Allah ka koi farz aata to tijarat chhod kar pehle farz ada karte the."
  },
  9: {
    titleHinglish: "Tijarat ke liye safar par nikalna",
    introHinglish: "Allah ka farman hai: 'Tum zameen me chal phir kar Allah ka fazal talaash karo' [Surah Al-Jumu'ah: 10]."
  },
  10: {
    titleHinglish: "Samandar me tijarat karna",
    introHinglish: "Matar ne farmaya: 'Isme koi haraj nahi, Quran me Allah ne farmaya hai: Aur tum kashtiyon ko dekhte ho jo paani ko cheerti huye chalti hain taake tum Uska fazal talaash karo' [Surah An-Nahl: 14]."
  },
  11: {
    titleHinglish: "Khutba ya farz namaz ke waqt tijarat me lagne ki mumaniat",
    introHinglish: "Qatadah ne farmaya: 'Log tijarat karte the, lekin farz ke waqt tijarat chhod kar ibadat ada karte the.'"
  },
  12: { titleHinglish: "Aurat ka apne shohar ke maal me se sadqah karna" },
  13: { titleHinglish: "Rizq aur umr me barkat ke liye silah-rehmi karna" },
  14: { titleHinglish: "Halal aur haram ki parwah na karne wale zamane ki paishgoi" },
  15: { titleHinglish: "Ghair-muslimon se tijarat aur girwi rakhna" },
  16: { titleHinglish: "Nabi Kareem (ﷺ) ke gharane ki saadgi aur qana'at" },
  17: { titleHinglish: "Hukumat ke sarbarah ka Bait-ul-Maal se wazeefa lena" },
  18: { titleHinglish: "Apne haathon ki mehnat aur dast-kaari ki kamayi" },
  19: {
    titleHinglish: "Tijarat me khara-pan aur maal ke aib bayan karna",
    introHinglish: "Al-Adda bin Khalid ne farmaya ke Rasoolullah (ﷺ) ne mere liye ye dastavez likhwayi: 'Ye wo sauda hai jo Muhammad Rasoolullah ne Adda se khareeda jaise ek musalman doosre musalman se khareedta hai, jisme na koi beemari hai, na bad-khaslati aur na chori.' Uqbah bin Aamir ne farmaya: 'Kisi shakhs ke liye aib chhupa kar bechna halaal nahi hai.'"
  },
  20: { titleHinglish: "Hazrat Dawood (عليه السلام) ka dast-kaari se rozi kamana" },
  21: { titleHinglish: "Bheek mangne ke muqable me lakdiyan kaat kar bechna" },
  22: { titleHinglish: "Khareed-o-farokht aur qarz ki talab me narmi karna" },
  23: { titleHinglish: "Tang-dast maqrooz ko mohlat dena aur maaf karna" },
  24: {
    titleHinglish: "Sood (Riba) khane, khilane aur likhne wale ka gunaah",
    introHinglish: "Allah Ta'ala ka farman: 'Jo log sood khate hain wo Qayamat ke din us shakhs ki tarah uthenge jise shaitan ne chhoo kar bawla bana diya ho...' [Surah Al-Baqarah: 275]."
  },
  25: {
    titleHinglish: "Sood dene wale ka jurm",
    introHinglish: "Allah Ta'ala ka farman: 'Aye imaan walo! Allah se daro aur jo sood baaqi reh gaya hai use chhod do... agar tumne aisa na kiya to Allah aur Uske Rasool ki taraf se elaan-e-jang sun lo' [Surah Al-Baqarah: 278-281]. Ibn Abbas ne farmaya ke ye aakhri aayatein theen jo naazil huin."
  },
  26: { titleHinglish: "Sood-khor ki aakhirat me shadeed saza" },
  27: { titleHinglish: "Tijarat me jhooti qasam kha kar maal bechne ki mumaniat" },
  28: {
    titleHinglish: "Sunaron aur Idhkhir ghaas ka bayan",
    introHinglish: "Ibn Abbas ne farmaya ke Nabi Kareem (ﷺ) ne farmaya: 'Makkah ke kaante dar jhaad na kaate jayein.' Abbas ne arz kiya: 'Magar Idhkhir ki ijazat dijiye jo sunaron aur chhaton ke kaam aati hai.' Aapne farmaya: 'Magar Idhkhir ki ijazat hai.'"
  },
  29: { titleHinglish: "Lohaari aur lohaar ki mazdoori ka bayan" },
  30: { titleHinglish: "Darzi ka pesha aur uski dawat qubool karna" },
  31: { titleHinglish: "Kapda bunne wali aur auraton ki dast-kaari" },
  32: { titleHinglish: "Barhai ka pesha aur masjid ke liye minbar banana" },
  33: {
    titleHinglish: "Haakim ya badshah ka khud khareedari karna",
    introHinglish: "Ibn Umar (رضي الله عنهما) ne farmaya ke Nabi Kareem (ﷺ) ne Umar se ek oont khareeda aur use Ibn Umar ko tohfe me de diya."
  },
  34: {
    titleHinglish: "Sawari ke janwaron ki khareed-o-farokht",
    introHinglish: "Agar koi shakhs aisa oont ya jaanwar khareede jispar bechne wala abhi sawaar ho, to jab tak wo manzil par na pohnche sawari ka istemaal shart ke mutabiq durust hai."
  },
  35: { titleHinglish: "Safar ke dauran sawari par sawar rehne ki shart ke sath bechna" },
  36: { titleHinglish: "Mushrikon aur dushmano se khareedari karna" },
  37: {
    titleHinglish: "Fitne ke daur me hathiyar bechne ki karahat",
    introHinglish: "Imran bin Husain ne aapas ke fitne aur ladai ke zamaane me hathiyar bechne ko intehayi makrooh qarar diya."
  },
  38: { titleHinglish: "Itar aur kasturi bechne wale ki misaal" },
  39: { titleHinglish: "Pachhna lagane wale (hijama) ki ujrat ada karna" },
  40: { titleHinglish: "Resham ki tijarat aur auraton ke liye istemaal" },
  41: { titleHinglish: "Jaandar ashiya ki tasweeron wale samaan ki mumaniat" },
  42: { titleHinglish: "Masjid aur deeni kaamo ke liye zameen khareedna" },
  43: { titleHinglish: "Khiyar-e-Majlis ka bayan" },
  44: {
    titleHinglish: "Majlis me sauda bar-qarar rakhne ya radd karne ka ikhtiyar",
    introHinglish: "Ibn Umar, Shuraih, Sha'bi, Tawus, Ata aur Ibn Abi Mulaikah is faisle par muttafiq hain ke majlis me alag hone tak sauda mansookh karne ka ikhtiyar rehta hai."
  },
  45: { titleHinglish: "Agar fariqain me se ek doosre ko foran ikhtiyar de de" },
  46: { titleHinglish: "Khiyar-e-Majlis ke zariye sauda pakka karna" },
  47: {
    titleHinglish: "Khareed kar kisi ko tohfe me de dena",
    introHinglish: "Tawus ne farmaya ke agar kisi ne rizamandi se sauda khareeda aur phir use aage bech diya to wo uska kamil haq tha."
  },
  48: { titleHinglish: "Bazaar me sauda karte waqt 'La Khilabah' kehna" },
  49: {
    titleHinglish: "Bazaaron ke aadaab aur unka bayan",
    introHinglish: "Abdur Rahman bin Awf ne farmaya ke Madinah aane par maine pucha ke kya yahan koi bazaar hai? To unhe Qainuqa' ke bazaar ka pata bataya gaya."
  },
  50: { titleHinglish: "Bazaaron me shor machane aur bad-tameezi se parhez" },
  51: {
    titleHinglish: "Naap tol kar bechna aur wazan karna",
    introHinglish: "Allah ka farman hai: 'Aur jab unhe naap kar ya tol kar dein to kam na karein' [Surah Al-Mutaffifin: 3]."
  },
  52: { titleHinglish: "Ghallay aur anaj ko naap kar bechna" },
  53: {
    titleHinglish: "Nabi Kareem (ﷺ) ke Sa' aur Mudd me barkat",
    introHinglish: "Ye riwayat Aisha (رضي الله عنها) ne Nabi Kareem (ﷺ) se bayan farmayi hai."
  },
  54: { titleHinglish: "Khajoor ke baagh ki qeemat lagana aur taqseem" },
  55: { titleHinglish: "Baghair naape andaze se ghalla bechne ki mumaniat" },
  56: { titleHinglish: "Qabza karne se pehle maal bechne ki mumaniat" },
  57: {
    titleHinglish: "Qabzay se pehle jaanwar ya maal mar jaye to nuqsan kiska hoga",
    introHinglish: "Ibn Umar ne farmaya ke agar saude ke waqt jaanwar zinda tha aur qabza lene se pehle mar gaya to nuqsan bechne wale par hota hai."
  },
  58: { titleHinglish: "Bhai ke saude par sauda na karna" },
  59: {
    titleHinglish: "Neelami (auction) ke zariye maal bechna",
    introHinglish: "Ata ne farmaya: 'Maine logon ko dekha ke wo ghaneemat ka maal neelami ke zariye bechne me koi haraj nahi samajhte the.'"
  },
  60: {
    titleHinglish: "Najsh (qeemat badhane ke liye jhooti boli lagana) ki mumaniat",
    introHinglish: "Ibn Abi Awfa ne farmaya: 'Najsh karne wala sood-khor dhoke-baaz hai.' Aur aisi boli jhooth aur fareb par mabni hoti hai."
  },
  61: { titleHinglish: "Habal-al-Habalah (pet ke bachhe ke bachhe ka sauda) ki hurmat" },
  62: {
    titleHinglish: "Mulamasah (sirf chhoone par sauda pakka maan lena)",
    introHinglish: "Anas (رضي الله عنه) ne farmaya ke Nabi Kareem (ﷺ) ne Mulamasah ki khareed-o-farokht se sakhti se mana farmaya."
  },
  63: {
    titleHinglish: "Munabadhah (kapda phenk kar andha sauda karna)",
    introHinglish: "Anas (رضي الله عنه) ne farmaya ke Nabi Kareem (ﷺ) ne is tarah ke saude se mana farmaya."
  },
  64: {
    titleHinglish: "Jaanwar ka doodh than me rokna (Tasriyah) haram hai",
    introHinglish: "Bechne wale ke liye oontni, gaye ya bakri ka doodh than me rokna haram hai taake gahak ko dhoka na ho."
  },
  65: { titleHinglish: "Musarrat jaanwar ko wapas karne par ek Sa' khajoor dena" },
  66: {
    titleHinglish: "Bad-kar ghulam ya laundi ki farokht",
    introHinglish: "Shuraih ne farmaya: 'Agar aib maloom ho to khareedne wala use maalik ko wapas kar sakta hai.'"
  },
  67: { titleHinglish: "Barirah ki azaadi aur Wila ka qanoon" },
  68: {
    titleHinglish: "Kya shehri aadmi dehati ke liye maal bech sakta hai?",
    introHinglish: "Nabi Kareem (ﷺ) ne farmaya: 'Jab koi kisi se mashwara maange to use nek aur sachcha mashwara dena chahiye.'"
  },
  69: { titleHinglish: "Dehati ka maal shehri ke zariye rok kar bechne ki mumaniat" },
  70: {
    titleHinglish: "Shehri ka dehati ke liye commission par dalali na karna",
    introHinglish: "Ibn Sirin aur Ibrahim ne dehati ke liye dalali karne ko na-pasand kiya chahe bechne me ho ya khareedne me."
  },
  71: {
    titleHinglish: "Bazaar aane wale qaflon ko raste me gherna (Talaqqi ar-Rukban)",
    introHinglish: "Jo shakhs bahar hi sauda kare uska sauda baatil aur gunahgarana hai kyunki ye dhoka hai."
  },
  72: { titleHinglish: "Talaqqi ke saude par kharidar ka ikhtiyar" },
  73: { titleHinglish: "Ghallay ko qabzay se pehle raste me na bechna" },
  74: { titleHinglish: "Shart-e-Fasid (ghalat shart) lagane ka batil hona" },
  75: { titleHinglish: "Gandum ka gandum ke badle tabadla" },
  76: { titleHinglish: "Jau ka jau ke badle barabar tabadla" },
  77: { titleHinglish: "Khajoor ka khajoor ke badle naqd tabadla" },
  78: { titleHinglish: "Sone ka sone ke badle barabar wazan se tabadla" },
  79: { titleHinglish: "Chandi ka chandi ke badle barabar wazan se tabadla" },
  80: { titleHinglish: "Dinaar ka dirham ke badle naqd tabadla" },
  81: { titleHinglish: "Sona chandi udhaar bechne ki hurmat" },
  82: {
    titleHinglish: "Muzabanah ki mumaniat aur 'Araya ki rukhshat",
    introHinglish: "Anas ne farmaya ke Nabi Kareem (ﷺ) ne Muzabanah aur Muhaqalah se mana farmaya."
  },
  83: { titleHinglish: "Darakht ke phal ko andaze se bechna" },
  84: {
    titleHinglish: "'Araya ki tafseel aur uski rukhshat",
    introHinglish: "Malik ne farmaya ke 'Ariya ye hai ke koi shakhs kisi ghareeb ko darakht tohfe me de phir uske aane jane ki takleef se bachne ke liye use sookhi khajoor ke badle khareed le. Sahl bin Abi Hathmah aur Ibn Umar ne iski tasdeeq ki."
  },
  85: { titleHinglish: "'Araya me paanch Wasaq tak ki ijazat" },
  86: { titleHinglish: "Kachhe phal ko pakne se pehle bechne ki mumaniat" },
  87: { titleHinglish: "Phal ke pakne aur surkh o zard hone ki shart" },
  88: { titleHinglish: "Aafat se nuqsan ho jaye to bechne wale ka maal na khana" },
  89: { titleHinglish: "Ghaban (pollinated) khajoor ke darakhton ki farokht" },
  90: { titleHinglish: "Peoand lage darakht ka phal bechne wale ka hona" },
  91: { titleHinglish: "Mukhadarah (hari sabz kachhi fasal) bechne ki mumaniat" },
  92: { titleHinglish: "Khet me khadi kachhi fasal ka sauda na karna" },
  93: { titleHinglish: "Khajoor ke darakht ki momin se shabahat" },
  94: { titleHinglish: "Ghulamon aur peshawaron ki ujrat ka hisaab" },
  95: {
    titleHinglish: "Urf aur rawaj ke mutabiq adl se faisla karna",
    introHinglish: "Shuraih ne julaahon se farmaya: 'Tum apne aapas ke tay shuda aam rawaj ke mutabiq masail hal kar sakte ho.' Nabi Kareem (ﷺ) ne Hind se farmaya: 'Dastoori tareeqe se kifaayat ke mutabiq le lo.'"
  },
  96: { titleHinglish: "Yateem ke maal me sarparast ka munasib haq" },
  97: { titleHinglish: "Mushtarak jaedad me Shuf'ah ka qanoon" },
  98: { titleHinglish: "Hadd-bandi hone par Shuf'ah ka khatam ho jana" },
  99: { titleHinglish: "Mazdoor ki ujrat ki hifazat aur ghaar walo ka waqia" },
  100: {
    titleHinglish: "Mushrikon aur jang ke qaidiyon ka masla",
    introHinglish: "Nabi Kareem (ﷺ) ne Salman Farsi ko unke malikon se azaadi ka mu'ahida karne ka hukum diya; asal me Salman azaad the jinpar zulm karke becha gaya tha. Ammar, Suhaib aur Bilal bhi ghulami me phansaye gaye the."
  },
  101: { titleHinglish: "Walidain ki taraf nasab ki nisbat karna" },
  102: {
    titleHinglish: "Khanzeer (suar) ko qatal karna aur uski tijarat ki hurmat",
    introHinglish: "Jabir ne farmaya: 'Nabi Kareem (ﷺ) ne suar ki farokht ko qatee haram qarar diya.'"
  },
  103: {
    titleHinglish: "Murdar jaanwar ki charbi bechna haram hai",
    introHinglish: "Jabir (رضي الله عنه) ne ye riwayat Nabi Kareem (ﷺ) se bayan farmayi."
  },
  104: { titleHinglish: "Murdar ki khaal ko dabbaaghat dekar faida uthana" },
  105: {
    titleHinglish: "Sharaab ki tijarat ka qatee haram hona",
    introHinglish: "Jabir (رضي الله عنه) ne farmaya: 'Rasoolullah (ﷺ) ne sharaab ki tijarat ko qatee haram qarar farmaya.'"
  },
  106: { titleHinglish: "Azaad insaan ko bechne wale ke khilaf Allah ka elaan-e-jang" },
  107: { titleHinglish: "Safiyyah (رضي الله عنها) ki azaadi aur nikah" },
  108: {
    titleHinglish: "Ghulamon aur janwaron ka udhaar tabadla",
    introHinglish: "Ibn Umar ne ek sawari ka oont char oonton ke badle udhaar khareeda. Ibn Abbas ne farmaya ke ek oont do oonton se behtar ho sakta hai. Rafi' bin Khadij ne ek oont do oonton ke badle khareeda. Saeed bin Musayyib aur Ibn Sirin ne janwaron me udhaar tabadle ko jaiz qarar diya."
  },
  109: { titleHinglish: "Mudabbar ghulam ko qarz ki wajah se bechna" },
  110: { titleHinglish: "Laundi ke bad-kaari karne par saza aur farokht" },
  111: {
    titleHinglish: "Laundi ke sath safar aur istibra (reham paak hone) ka bayan",
    introHinglish: "Hasan ne farmaya ke maalik ke bosa lene me koi haraj nahi. Ibn Umar ne farmaya ke agar laundi khareedi jaye to jab tak use ek haiz na aa jaye sohbat na kare taake hamal na hone ka yaqeen ho jaye."
  },
  112: { titleHinglish: "Sharaab, murdar, suar aur buton ki tijarat ki hurmat" },
  113: { titleHinglish: "Kutte ki qeemat, bad-kaari ki kamayi aur najoomi ke nazraane ki hurmat" }
};

bookData.chapters = bookData.chapters.map(ch => {
  const trans = chapterData[ch.num];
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

console.log(`Successfully updated Book 34:
- Updated ${updatedCount} of ${bookData.hadiths.length} hadiths.
- Updated ${bookData.chapters.length} chapters.`);
