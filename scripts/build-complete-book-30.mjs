// scripts/build-complete-book-30.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { book30Part1 } from './b30-data-part1.mjs';
import { book30Part2 } from './b30-data-part2.mjs';
import { book30Part3 } from './b30-data-part3.mjs';
import { book30Part4 } from './b30-data-part4.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-30.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

// Combine all 112 hadiths
const allHadiths = [
  ...book30Part1,
  ...book30Part2,
  ...book30Part3,
  ...book30Part4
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

// Chapter title translations and intros
const chapterTranslations = {
  1: {
    titleHinglish: "Ramadan ke maheene me roza farz hona",
    introHinglish: "Allah Ta'ala ka farman hai: 'Aye imaan walo! Tum par roze farz kiye gaye jaise tumse pehle logon par farz kiye gaye the, taake tum muttaqi (parhezgar) ban jao.' [Surah Al-Baqarah: 183]."
  },
  2: {
    titleHinglish: "Roze ki azeem fazilat"
  },
  3: {
    titleHinglish: "Roza gunaahon ka kaffara hai"
  },
  4: {
    titleHinglish: "Jannat ka darwaza 'Ar-Rayyan' rozedaaron ke liye makhsoos hai"
  },
  5: {
    titleHinglish: "Kya 'Ramadan' kaha jaye ya 'Maah-e-Ramadan'? Aur dono ke jaiz hone ka bayan",
    introHinglish: "Nabi Kareem (ﷺ) ne farmaya: 'Jisne Ramadan ke roze rakhe...' Aur ye bhi farmaya: 'Ramadan se pehle roza na rakho.'"
  },
  6: {
    titleHinglish: "Jisne imaan aur ahtisab (sawaab ki niyyat) ke saath Ramadan ka roza rakha",
    introHinglish: "Aisha (رضي الله عنها) ne Nabi Kareem (ﷺ) se riwayat kiya: 'Log apni niyyaton ke mutabiq uthaye jayenge.'"
  },
  7: {
    titleHinglish: "Nabi Kareem (ﷺ) ka Ramadan ke maheene me sab se zyada sakhi hona"
  },
  8: {
    titleHinglish: "Jo roze me jhooth aur buri baatein na chhode"
  },
  9: {
    titleHinglish: "Gaali dene wale se rozedaar ka ye kehna ke: 'Main rozedaar hoon'"
  },
  10: {
    titleHinglish: "Gunaah aur shahwat ke khadshay par roza rakhna"
  },
  11: {
    titleHinglish: "Chand dekh kar roza rakho aur chand dekh kar iftar karo"
  },
  12: {
    titleHinglish: "Eid ke do maheene (ajar me) kam nahi hote",
    introHinglish: "Abu Abdullah (Imam Bukhari) ne bayan kiya: Ishaq ne farmaya ke agar Ramadan 29 din ka ho tab bhi fazilat me pura hai; Muhammad ne farmaya ke unke ajar aur sharafat me koi kami nahi aati."
  },
  13: {
    titleHinglish: "Hum na likhte hain aur na nujoomi hisaab karte hain"
  },
  14: {
    titleHinglish: "Ramadan se ek ya do din pehle roza rakhne ki mumaniat"
  },
  15: {
    titleHinglish: "Roze ki raaton me biwiyon ke paas jane ki shar'i ijazat"
  },
  16: {
    titleHinglish: "Allah ka farman: 'Khao aur piyo yahan tak ke fajr ka safaid dhaga kaale dhage se numayan ho jaye'",
    introHinglish: "Al-Bara (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne isi aayat ke mutabiq hukum farmaya."
  },
  17: {
    titleHinglish: "Bilal (رضي الله عنه) ki azaan tumhe sahoor se na roke"
  },
  18: {
    titleHinglish: "Sahoor me takheer karna (subah-e-sadiq ke qareeb tak khana)"
  },
  19: {
    titleHinglish: "Sahoor aur Namaz-e-Fajr ke darmiyan kitna waqfa hona chahiye"
  },
  20: {
    titleHinglish: "Sahoor barkat hai magar wajib nahi",
    introHinglish: "Kyunki Nabi Kareem (ﷺ) aur sahaba ne peham (musalsal) roze rakhe aur darmiyan me sahoor nahi kiya."
  },
  21: {
    titleHinglish: "Agar din ke waqt roze ki niyyat ki jaye",
    introHinglish: "Umm Ad-Darda ne bayan kiya: Abu Ad-Darda puchte the ke kya khane ko kuch hai? Agar na hota to kehte: 'To main aaj rozedaar hoon.' Abu Talha, Abu Hurairah, Ibn Abbas aur Hudhaifa (رضي الله عنهم) ka bhi yehi amal tha."
  },
  22: {
    titleHinglish: "Rozedaar par janabat ki haalat me subah tulu hona"
  },
  23: {
    titleHinglish: "Roze ki haalat me biwi se mu'aaniqa (gale lagana)",
    introHinglish: "Aisha (رضي الله عنها) ne farmaya: 'Rozedaar ke liye jima' (sohbat) haram hai.'"
  },
  24: {
    titleHinglish: "Rozedaar ke liye bosa lene ka hukum"
  },
  25: {
    titleHinglish: "Rozedaar ka ghusl karna aur thandak haasil karna",
    introHinglish: "Ibn Umar (رضي الله عنه) ne kapda bhigo kar apne upar daal liya jab wo roze se the. Ash-Sha'bi ne roze me ghusl-khane me dakhil huye. Ibn Abbas ne farmaya ke handiya ka saalan chakhne me koi haraj nahi. Hasan ne farmaya ke rozedaar ke liye kulli karne aur thandak lene me koi haraj nahi. Ibn Mas'ud ne farmaya: 'Subah utho to tel lagao aur baal sanwaro.' Anas ne farmaya: 'Mera ek tabaq tha jisme main roze ki haalat me baithta tha.' Nabi Kareem (ﷺ) roze me miswak karte the, aur Ibn Umar subah shaam miswak karte the baghair thook nigle. Ata ne farmaya ke thook nigalna roza nahi todta. Ibn Sirin ne taza sabz lakdi se miswak karne ko durust qarar diya. Anas, Hasan aur Ibrahim rozedaar ke liye surma lagane me koi haraj nahi samajhte the."
  },
  26: {
    titleHinglish: "Agar rozedaar bhool kar kha ya pee le",
    introHinglish: "Ata ne farmaya: 'Agar wudu me naak me paani chadhate waqt be-ikhtiyar paani halaq me chala jaye to koi haraj nahi.' Hasan ne farmaya: 'Agar halaq me makkhi chali jaye to roza nahi toot-ta.' Hasan aur Mujahid ne farmaya: 'Agar koi bhool kar biwi se sohbat kar le to uspar koi kaffara nahi.'"
  },
  27: {
    titleHinglish: "Rozedaar ke liye miswak karne ka bayan",
    introHinglish: "Amir bin Rabi'ah ne riwayat kiya: 'Maine Nabi Kareem (ﷺ) ko itni kasrat se roze me miswak karte dekha ke gin nahi sakta.' Abu Hurairah ne riwayat kiya ke Rasoolullah (ﷺ) ne farmaya: 'Agar ummat par mashaqqat ka khauf na hota to har wudu ke sath miswak ka hukum deta.' Aisha (رضي الله عنها) ne farmaya: 'Miswak munh ki pakeezgi aur Rab ki raza ka zariya hai.'"
  },
  28: {
    titleHinglish: "Wudu karne wala naak me paani dale aur jhaade",
    introHinglish: "Hasan Basri ne farmaya ke rozedaar ke liye isme koi haraj nahi jab tak halaq tak na pohnche. Ata ne farmaya ke kulli ke baad munh ka paani thook de to koi haraj nahi."
  },
  29: {
    titleHinglish: "Ramadan ke din me biwi se humbistari karne ka sangeen gunaah",
    introHinglish: "Abu Hurairah ne Nabi Kareem (ﷺ) se riwayat kiya: 'Jisne bila rukhshat ya beemari ke Ramadan ka ek roza chhod diya, agar wo poori zindagi bhi roza rakhe tab bhi uski qaza nahi ho sakti.' Saeed bin Musayyib, Sha'bi, Ibn Jubair, Ibrahim, Qatada aur Hammad ne farmaya: 'Wo uske badle ek din qaza roza rakhe.'"
  },
  30: {
    titleHinglish: "Ramadan me sohbat ka kaffara",
  },
  31: {
    titleHinglish: "Mohtaaj hone par kaffara apne ahl-o-ayaal ko khilana"
  },
  32: {
    titleHinglish: "Roze ki haalat me pachhna (hijama) aur qai (vomiting) ka hukum",
    introHinglish: "Abu Hurairah (رضي الله عنه) ne farmaya: 'Agar rozedaar ko be-ikhtiyar qai aa jaye to roza nahi toot-ta, kyunki cheez bahar nikli hai dakhil nahi hui.' Ibn Abbas aur Ikrima ne farmaya: 'Roza us cheez se toot-ta hai jo andar dakhil ho, na ke jo bahar nikle.' Ibn Umar roze me hijama lagwate the phir baad me raat ko lagwane lage."
  },
  33: {
    titleHinglish: "Safar me roza rakhna ya chhodna"
  },
  34: {
    titleHinglish: "Kuch din roza rakh kar safar par nikalna"
  },
  35: {
    titleHinglish: "Safar me roze ki mazeed rukhshat"
  },
  36: {
    titleHinglish: "Safar me shaded mashaqqat ke sath roza rakhna neki nahi"
  },
  37: {
    titleHinglish: "Safar me rozedaar aur be-rozedaar ka aapas me tanz na karna"
  },
  38: {
    titleHinglish: "Safar me sab ke samne iftar karke rukhshat dikhana"
  },
  39: {
    titleHinglish: "Budhaape ya shaded laaghri me fidyah ka hukum"
  },
  40: {
    titleHinglish: "Ramadan ke choote huye rozon ki qaza ada karna",
    introHinglish: "Ibn Abbas (رضي الله عنهما) ne farmaya: 'Alag alag dinon me qaza roze rakhne me koi haraj nahi, jaisa ke aayat me hai: 'Doosre dinon me ginti poori kare.' Saeed bin Musayyib ne farmaya ke pehle Ramadan ki qaza puri kare phir nafl roze rakhe. Ibrahim ne farmaya ke agle Ramadan tak der ho jaye to baad me qaza kare."
  },
  41: {
    titleHinglish: "Haiza aurat roza aur namaz chhod de",
    introHinglish: "Abu Az-Zinad ne farmaya: 'Beshak sunnat aur haq raye par ghalib hain; haiza aurat roze ki qaza ada karegi magar namaz ki qaza ada nahi karegi.'"
  },
  42: {
    titleHinglish: "Mayyat ki taraf se roza rakhna",
    introHinglish: "Hasan Basri ne farmaya: 'Agar tees aadmi marhoom ki taraf se ek din roza rakh lein to kafi ho jayega.'"
  },
  43: {
    titleHinglish: "Iftar ka theek waqt",
    introHinglish: "Abu Sa'id Al-Khudri ne sooraj ki qurs ghuroob hote hi foran iftar farmaya."
  },
  44: {
    titleHinglish: "Roza iftar karne ka bayan"
  },
  45: {
    titleHinglish: "Iftar me jaldi karne ki fazilat"
  },
  46: {
    titleHinglish: "Sooraj doobne ke gumaan par iftar karne ke baad sooraj nikal aana"
  },
  47: {
    titleHinglish: "Bachhon ko roze ki tarbiyat dena",
    introHinglish: "Umar (رضي الله عنه) ne Ramadan me ek sharabi shakhs se farmaya: 'Tujh par afsos! Hamare bachhe to roze se hain aur tu nashe me hai!' aur use shar'i saza di."
  },
  48: {
    titleHinglish: "Wisal (peham roza rakhne) ki shar'i mumaniat",
    introHinglish: "Allah ka farman hai: 'Phir raat tak roze ko pura karo' (Surah Al-Baqarah: 187). Nabi Kareem (ﷺ) ne raham farmate huye wisal se mana kiya."
  },
  49: {
    titleHinglish: "Baar baar wisal karne wale ko amli sabaq sikhana",
    introHinglish: "Ye riwayat Anas bin Malik ne Nabi Kareem (ﷺ) se bayan farmayi hai."
  },
  50: {
    titleHinglish: "Sahoor ke waqt tak wisal karne ki hadd"
  },
  51: {
    titleHinglish: "Musalman bhai ke israar par nafl roza todna"
  },
  52: {
    titleHinglish: "Sha'ban ke maheene me nafl roze rakhna"
  },
  53: {
    titleHinglish: "Nabi Kareem (ﷺ) ke nafl roze aur iftar ke ayyaam"
  },
  54: {
    titleHinglish: "Rozedaar par mehmaan ka shar'i haq"
  },
  55: {
    titleHinglish: "Rozedaar par uske jism ka haq"
  },
  56: {
    titleHinglish: "Saal bhar musalsal bila naaga roza rakhna (Saum-ud-Dahr) mana hai"
  },
  57: {
    titleHinglish: "Rozedaar par uski biwi aur ghar walon ka haq",
    introHinglish: "Ye riwayat Abu Juhaifa ne Nabi Kareem (ﷺ) se bayan ki hai."
  },
  58: {
    titleHinglish: "Ek din roza rakhna aur ek din iftar karna (Saum-e-Dawood)"
  },
  59: {
    titleHinglish: "Hazrat Dawood (عليه السلام) ka roza"
  },
  60: {
    titleHinglish: "Har islami maheene ki 13, 14 aur 15 tareekh ke roze (Ayyam-e-Beez)"
  },
  61: {
    titleHinglish: "Jo kisi ke ghar jaye aur nafl roza na tode"
  },
  62: {
    titleHinglish: "Maheene ke aakhri hisse ke nafl roze"
  },
  63: {
    titleHinglish: "Tanha Juma ke din roza rakhne ki karahat"
  },
  64: {
    titleHinglish: "Kya ibadat ke liye koi makhsoos din chunna chahiye?"
  },
  65: {
    titleHinglish: "Arafah ke din ka roza (hajjiyon ke liye rukhshat)"
  },
  66: {
    titleHinglish: "Eid-ul-Fitr ke pehle din roza rakhne ki mumaniat"
  },
  67: {
    titleHinglish: "Eid-ul-Adha ke pehle din roza rakhne ki mumaniat"
  },
  68: {
    titleHinglish: "Ayyaam-e-Tashreeq me roze ka hukum"
  },
  69: {
    titleHinglish: "Ashura (dasween Muharram) ke din ka roza"
  }
};

bookData.chapters = bookData.chapters.map(ch => {
  const trans = chapterTranslations[ch.num];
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

console.log(`Successfully updated Book 30:
- Updated ${updatedCount} of ${bookData.hadiths.length} hadiths.
- Updated ${bookData.chapters.length} chapters.`);

