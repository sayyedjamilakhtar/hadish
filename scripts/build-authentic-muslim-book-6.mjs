import fs from 'fs';
import { curatedB6Part1 as curatedPart1 } from './curated-b6-part1.mjs';
import { curatedPart2 } from './curated-b6-part2.mjs';
import { curatedPart3 } from './curated-b6-part3.mjs';
import { curatedPart4 } from './curated-b6-part4.mjs';
import { curatedPart5 } from './curated-b6-part5.mjs';
import { curatedPart6 } from './curated-b6-part6.mjs';

const chaptersRaw = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

// 57 Chapters Summaries (Hinglish & English)
const chapterSummaries = {
  1: {
    hin: "Musafir ke liye char rakat wali farz namaz ko do rakat padhne (qasr) ka shar'i hukm, iska Allah ki taraf se sadqa hona, aur safar mein rukhsaat par amal karne ki fazilat.",
    eng: "The legal prescription of shortening four-unit prayers to two units while travelling, accepting it as divine charity, and the virtues of embracing legal concessions."
  },
  2: {
    hin: "Mina, Arafat aur Muzdalifah ke maqamat par Hajj ke ayyam mein Rasoolullah (ﷺ) aur Khulafa-e-Rashideen ka do rakat qasr padhna.",
    eng: "The prophetic and caliphal precedent of shortening obligatory prayers to two units at Mina and during the days of Hajj."
  },
  3: {
    hin: "Shadeed barish, sardi, keechad aur toofan ke waqt logon ko masjid aane ke bajaye apne thikanon aur khemon mein namaz padhne ki shar'i ijazat.",
    eng: "The dispensation permitting worshippers to offer their prayers in their dwellings or tents during heavy rain, biting cold, or severe mud."
  },
  4: {
    hin: "Safar ke dauran sawari (oont/janwar ya gaadi) par nafl aur witr namaz ada karne ka shar'i jawaz khwah rukh kisi bhi taraf ho.",
    eng: "The lawfulness of performing supererogatory and Witr prayers atop a riding mount while travelling, regardless of the vehicle's direction."
  },
  5: {
    hin: "Safar ke dauran Zohar o Asr aur Maghrib o Isha ki namazon ko aage piche karke ek sath mila kar (Jam' Bayn as-Salatayn) padhne ka masnoon tareeqa.",
    eng: "The authentic prophetic methodology of combining noon with afternoon prayers, and sunset with night prayers while travelling."
  },
  6: {
    hin: "Muqeem halat mein bila khauf aur bila barish ke Zohar o Asr aur Maghrib o Isha ko mila kar padhna taake ummat ko tangi aur mushaqqat se bachaya ja sake.",
    eng: "Combining two prayers in residence without fear or rainfall as an occasional concession to avert undue hardship for the community."
  },
  7: {
    hin: "Namaz mukammal hone aur salam pherne ke baad imam ya namazi ke liye dayein ya bayein kisi bhi taraf mudne ka shar'i jawaz aur aitedaal.",
    eng: "The permissibility and flexibility of turning to either the right or the left side upon concluding prayer, averting rigid innovation."
  },
  8: {
    hin: "Ba-jamat namaz ki safon mein imam ke dayein (right) janib khade hone ki azeem fazilat aur nabi-e-akram ki mubarak dua.",
    eng: "The special recommendation and virtue of positioning oneself on the right flank of the Imam in congregational rows."
  },
  9: {
    hin: "Farz namaz ki iqamat shuru hone ke baad kisi nafl ya sunnat namaz ko shuru karne ki sakht karahat aur foran farz jamat mein shamil hone ka hukm.",
    eng: "The firm censure against initiating voluntary prayers once the Iqamah has commenced, obliging immediate joining of the congregation."
  },
  10: {
    hin: "Masjid mein dakhil hote waqt Allah ki rahmat ke darwaze khulne ki dua aur bahar nikalte waqt fazl o rizq talab karne ki masnoon duayein.",
    eng: "The prophetic supplications recited upon entering the mosque seeking divine mercy, and upon departing seeking bountiful grace."
  },
  11: {
    hin: "Masjid mein dakhil hokar baithne se pehle do rakat Tahiyyat-ul-Masjid padhne ki ta'keed aur Allah ke ghar ka shar'i ehtiram.",
    eng: "The emphasized sunnah of offering two units to greet the mosque (Tahiyyat al-Masjid) before sitting down."
  },
  12: {
    hin: "Safar se wapsi par apne ghar jane se pehle shahr ki masjid mein jakar do rakat shukrane ki namaz ada karna.",
    eng: "The commendable sunnah of entering the local mosque to pray two rak'ahs of gratitude immediately upon returning from a journey."
  },
  13: {
    hin: "Salat-ud-Duha (Chasht ki namaz) ki azeem fazilat, insani jism ke tamam jodon ka sadqa hona, aur iski do se lekar aath ya baara raka'at ka bayan.",
    eng: "The immense virtue of the Forenoon Prayer (Duha) discharging the daily charity due for all bodily joints, ranging from two to eight or more units."
  },
  14: {
    hin: "Fajr ki do sunnaton ki ta'keedi fazilat, dunya aur ma-feeha se behtar hona, unme ikhtisar aur Surah Kafirun o Ikhlas ki tilawat.",
    eng: "The supreme merit of the two dawn Sunnah units surpassing the entire world, characterized by concise recitation of monotheistic chapters."
  },
  15: {
    hin: "Rozana barah (12) rakat sunan-e-ratibah (Fajr, Zohar, Maghrib, Isha) ki pabandi par Jannat mein aali-shaan ghar tameer hone ki basharat.",
    eng: "The divine guarantee of a palace in Paradise for preserving twelve regular Sunnah units daily alongside the obligatory prayers."
  },
  16: {
    hin: "Nafl namaz ko khade hokar ya baith kar ada karne ka shar'i jawaz, umar ke aakhri daur mein nabi ka baith kar qiyam, aur baithne wale ka ajar.",
    eng: "The validity of offering voluntary prayers seated or standing, the Prophet's seated vigil in advanced age, and relative rewards."
  },
  17: {
    hin: "Tahajjud (Salat-ul-Lail) ki raka'at ki tadaad, Rasoolullah (ﷺ) ka 11 ya 13 rakat padhna, lambe sujood, aur Witr ki mukhtalif sooratein.",
    eng: "The nocturnal vigil (Tahajjud), the Prophet's customary eleven or thirteen units, extended prostrations, and structures of Witr."
  },
  18: {
    hin: "Neend ya maraz ki wajah se raat ka qiyam ya wazifa (hizb) chhoot jane par din mein Fajr aur Zohar ke darmiyan 12 rakat qaza padhne ki fazilat.",
    eng: "Compensating for an accidentally missed night vigil or daily scripture portion by praying twelve units between dawn and midday."
  },
  19: {
    hin: "Salat-ul-Awwabin (Chasht ki aakhri waqt ki namaz) ki fazilat jab oont ke bachhon ke khur tapte hue reyt se garam hote hain.",
    eng: "The Prayer of the Penitent (Salat al-Awwabin) performed late morning when the sun's scorching heat warms the desert sands."
  },
  20: {
    hin: "Raat ki namaz do do rakat karke padhna, aur subah sadiq se pehle ek rakat jodh kar poori namaz ko witr (taaq) banane ka shar'i tareeqa.",
    eng: "Offering the night prayer in pairs of two units, and sealing the entire sequence with a solitary odd unit before the arrival of dawn."
  },
  21: {
    hin: "Jise aakhri raat uthne ka andesha ho uska shuru raat mein witr padhna, aur jise jaagne ka bharosa ho uska aakhir mein padhna afzal hona.",
    eng: "The dispensation to pray Witr early for those fearing sleep, and the superior virtue of delaying it to the angel-witnessed late hours."
  },
  22: {
    hin: "Sabse afzal namaz woh hai jisme qiyam aur khushoo-bhari tilawat ki muddat lambi ho (Tuwl-ul-Qunut).",
    eng: "The declaration that the finest prayer is that distinguished by prolonged, deeply absorbed standing and recitation."
  },
  23: {
    hin: "Har raat mein ek aisi makhsoos ghadi aati hai jisme banda dunya o aakhirat ki jo bhalai maange Allah use zaroor ata farmata hai.",
    eng: "The daily occurrence of a golden nocturnal moment wherein any sincere petition for worldly or eternal good is unfailingly granted."
  },
  24: {
    hin: "Aakhri tehai raat mein Allah Ta'ala ka aasman-e-dunya par nuzool-e-rahmat farmana aur maghfirat, ata aur duayein mangne walon ko pukarna.",
    eng: "The majestic descent of Allah to the lowest heaven during the night's final third, inviting all to seek forgiveness and divine gifts."
  },
  25: {
    hin: "Mah-e-Ramadan mein Taraweeh aur Shab-e-Qadr ke qiyam ki azeem fazilat, pichle gunahon ki maghfirat, aur nabi ka ba-jamat taraweeh padhana.",
    eng: "The virtues of Qiyam during Ramadan (Tarawih) and the Night of Decree, wiping past sins, and the Prophet's communal prayers."
  },
  26: {
    hin: "Tahajjud mein nabi-e-akram ki mubarak duayein, Sayyidina Ibn Abbas ka khala Maimuna ke ghar qiyam, aur sarapa noor banne ki jame' dua.",
    eng: "The intimate supplications of the Prophet during the night vigil, Ibn Abbas's domestic observations, and the comprehensive prayer for divine light."
  },
  27: {
    hin: "Tahajjud ka aaghaz do halki rakat se karna aur Dua-e-Istiftah ('Allahumma Rabba Jibreel...' aur 'Wajjahtu Wajhiya...') ke sath namaz shuru karna.",
    eng: "Inaugurating the night vigil with two light units and reciting majestic opening invocations affirming divine sovereignty and guidance."
  },
  28: {
    hin: "Tahajjud mein lambi qira'at ka ehtimam: ek rakat mein Surah Baqarah, Nisa aur Al-Imran ki thehar thehar kar tilawat aur lamba ruku o sajda.",
    eng: "The sublime elongation of night prayers through reciting multiple major surahs in a single unit alongside proportionally prolonged bowings."
  },
  29: {
    hin: "Puri raat sote rehne wale ke kaan mein shaitan ka peshaab karna aur sote waqt teen girhein baandhna jinhe zikr, wudu aur namaz kholti hain.",
    eng: "The spiritual warnings regarding sleeping heedlessly past dawn, demonic knots tied upon the neck, and untying them through remembrance, wudu, and prayer."
  },
  30: {
    hin: "Apne gharon mein nafl namazein padhna taake ghar qabristan na banein, aur Surah Baqarah se shaitan ka ghar se farar hona.",
    eng: "The encouragement to offer voluntary prayers at home to avoid turning dwellings into desolate tombs, and banishing demons via Surah Al-Baqarah."
  },
  31: {
    hin: "Hamesha kiye jane wale nek a'maal ki fazilat, ibadat mein taqat ke mutabiq miyana-ravi, aur jism ko be-ja thakane se bachna.",
    eng: "The supreme merit of persistent deeds, moderate devotion calibrated to human capacity, and eschewing self-imposed ascetic fatigue."
  },
  32: {
    hin: "Namaz ke dauran jab shaded oongh aur neend aane lage to so jane ka hukm taake zaban se duayein ghalat na nikal sakein.",
    eng: "The instruction to repose when overcome by heavy slumber in prayer, ensuring the tongue does not utter confused words."
  },
  33: {
    hin: "Quran Majeed ka musalsal daur karte rehna, hifz ko taaza rakhna, aur 'main bhool gaya' kehne ke bajaye ghaflat se bachna.",
    eng: "The obligation to continually review and refresh the memorized Quran, comparing it to tethered camels, and shunning negligent forgetfulness."
  },
  34: {
    hin: "Quran Majeed ko khoobsoorat aur surili aawaz se tilawat karna aur Sayyidina Abu Musa al-Ash'ari ki lahn-e-Dawoodi jaisi aawaz ki tareef.",
    eng: "The beloved practice of beautifying the voice when chanting the Quran, and praise for voices echoing the melodious flutes of David."
  },
  35: {
    hin: "Fatah-e-Makkah ke azeem tareen din Rasoolullah (ﷺ) ka apni sawari par Surah Al-Fath ko tarjee' (surile thehrao) ke sath tilawat farmana.",
    eng: "The Prophet's historic recitation of Surah Al-Fath with melodic vibrato (Tarjee') atop his mount on the Day of Makkah's Conquest."
  },
  36: {
    hin: "Quran Majeed ki tilawat par aalam-e-baala se sakeenah, noorani saiban aur farishton ka zameen par nuzool hona.",
    eng: "The visible descent of celestial tranquility (Sakinah) and lantern-like angelic hosts drawn to the melodious recitation of scripture."
  },
  37: {
    hin: "Quran padhne wale momin ki misaal Utrujjah (khushboodar lemu) ki tarah hona aur be-quran momin o munafiq ki mukhtalif tamsilat.",
    eng: "The parable of the Quran-reciting believer resembling a citron fragrant in aroma and delicious in taste, contrasted with the non-reciter and the hypocrite."
  },
  38: {
    hin: "Tajweed o qira'at ke mahir qari ka azeem mohtaram farishton ke sath hona, aur atak kar mushaqqat se padhne wale ke liye dohra ajar.",
    eng: "The lofty station of the skilled reciter alongside noble angels, and the double celestial recompense granted to the struggling reader."
  },
  39: {
    hin: "Nabi Kareem (ﷺ) ka Sayyidina Ubayy bin Ka'b ko Quran padh kar sunana kyunke Allah ne aasmaanon par barah-e-raast unka naam liya tha.",
    eng: "The profound honor of the Prophet (ﷺ) reciting scripture to Ubayy bin Ka'b after Allah explicitly mentioned Ubayy by name in heaven."
  },
  40: {
    hin: "Doosre qari se Quran sunna, aayat-e-shafa'at o shahadat par ghaur karna aur Rasoolullah (ﷺ) ka Sayyidina Ibn Mas'ud ki tilawat par rona.",
    eng: "The sunnah of listening to another's recitation, pondering verses of universal witness, and the Prophet's weeping during Ibn Mas'ud's reading."
  },
  41: {
    hin: "Masjid ja kar Quran ki do teen aayatein seekhna ya namaz mein padhna dunya ke aali-shaan oonton aur khazano se kahin zyada qeemti hona.",
    eng: "Learning or reciting a few verses of the Quran in the mosque outranking caravans of prime prize she-camels in eternal value."
  },
  42: {
    hin: "Surah Al-Baqarah aur Surah Al-Imran (Zahrawayn) ki Qayamat ke din noorani baadalon ki tarah shafa'at karna aur jaadu ko khatam karna.",
    eng: "The intercession of the Two Bright Luminaries (Al-Baqarah and Al-Imran) like protective clouds on Judgment Day, and vanquishing sorcery."
  },
  43: {
    hin: "Surah Al-Fatihah aur Surah Baqarah ki aakhri aayaton ka naya darwaza khul kar utarna aur har mangi gayi dua ka zameen par qabool hona.",
    eng: "The revelation of Surah Al-Fatihah and the concluding verses of Al-Baqarah as unique celestial lights brought by a special angel."
  },
  44: {
    hin: "Surah Al-Kahf ki ibtedai das aayatein yaad karne wale ka Fitna-e-Dajjal se mehfooz hona aur Ayat-ul-Kursi ka azeem tareen aayat hona.",
    eng: "Memorizing the first ten verses of Surah Al-Kahf for protection against the Anti-Christ (Dajjal), and the supremacy of Ayat al-Kursi."
  },
  45: {
    hin: "Surah Al-Ikhlas ({قُلْ هُوَ اللَّهُ أَحَدٌ}) ka ek tehai (1/3) Quran ke barabar hona aur sifat-e-Rahman se muhabbat karne wale se Allah ka muhabbat karna.",
    eng: "Surah Al-Ikhlas equaling one-third of the Quran in virtue, and divine love bestowed upon anyone who cherishes its description of the Merciful."
  },
  46: {
    hin: "Al-Mu'awwidhatayn (Surah Al-Falaq aur Surah An-Nas) ki be-misaal fazilat aur shar-o-hasad se kamil roohani panah hasil karna.",
    eng: "The peerless protective power of Surah Al-Falaq and Surah An-Nas against envy, sorcery, and all created evil."
  },
  47: {
    hin: "Rashk (Ghibtah) sirf do logon par jaiz hona: Sahib-e-Quran aur sakhi; aur Quran ke zariye qoumon ka urooj o sar-bulandi pana.",
    eng: "Legitimate aspiration (Ghibtah) restricted to the master of Quran and the generous spender, and the elevation of nations through scripture."
  },
  48: {
    hin: "Quran Majeed ka saat (7) ahruf (mukhtalif lahjon aur qira'aton) par nazil hona taake ummat ke tamam arab qabail ke liye tilawat aasan ho.",
    eng: "The revelation of the Quran across seven distinct modes (Ahruf) to facilitate effortless recitation across varied Arabic dialects."
  },
  49: {
    hin: "Tartil ke sath thehar thehar kar samajh kar padhna, shayeri ki tarah bhagane ki mumani'at, aur ek rakat mein do milti-julti suraton ka joda.",
    eng: "Measured, deliberate recitation (Tartil) with comprehension, forbidding rushed babbling, and pairing thematic chapters in a single unit."
  },
  50: {
    hin: "Sahaba-e-kiram ka mukhtalif motabar qira'aton par qayam rehna aur nabi se seekhe hue har lafz ki barah-e-raast hifazat karna.",
    eng: "The preservation of authentic variant readings and precise phonetic transmissions taught directly by the Prophet (ﷺ) to the Companions."
  },
  51: {
    hin: "Auqaat-e-Mamnoo'ah: Fajr ki farz ke baad suraj nikalne tak aur Asr ke baad suraj doobne tak nafl namaz padhne ki shar'i mumani'at.",
    eng: "The canonical prohibition against offering voluntary prayers after the dawn prayer until sunrise, and after the afternoon prayer until sunset."
  },
  52: {
    hin: "Suraj nikalte, theek do-pehar (istewa) aur doobte waqt qasdan namaz padhne ya murdon ko dafan karne se bachna taake shaitan ke seengon se doori rahe.",
    eng: "Barring prayer and burials at the exact intervals of sunrise, solar meridian zenith, and sunset to dismantle pagan astrological customs."
  },
  53: {
    hin: "Sayyidina Amr bin Abasah ka qabool-e-islam, tauheed o rishtedaari ki taleem, namaz ke mukammal auqaat aur wudu se gunahon ki maghfirat.",
    eng: "The momentous conversion of Amr bin Abasah, laying down the full architecture of prayer intervals, prohibitions, and the cleansing power of wudu."
  },
  54: {
    hin: "Rasoolullah (ﷺ) ka Asr ke baad apne ghar mein do rakat padhna jo Zohar ki qaza sunnatein theen aur jise nabi ne hamesha sabit rakha.",
    eng: "The context of the two rak'ahs the Prophet performed after Asr in his home, originating as missed Dhuhr Sunnahs preserved by him perpetually."
  },
  55: {
    hin: "Maghrib ki farz namaz se pehle masjid mein do rakat halki nafl padhna jis par Sahaba-e-kiram Madinah mein pabandi karte the.",
    eng: "The recommended practice of offering two brief voluntary units prior to the Maghrib prayer, eagerly practiced by the Companions in Medina."
  },
  56: {
    hin: "Har azaan aur iqamat ke darmiyan nafl namaz ki shar'i gunjaish aur nabi-e-akram ka farmate hue ikhtiyar dena ('uske liye jo chahe').",
    eng: "The established opportunity to pray between every call to prayer and its Iqamah, qualified as optional for whoever wills."
  },
  57: {
    hin: "Salat al-Khawf (Dushman ke khauf ki namaz) ka ba-jamat masnoon nizam, safon ka baari baari pehra dena aur dushman par ghalba pana.",
    eng: "The tactical and spiritual ordinance of the Fear Prayer (Salat al-Khawf), rotating military ranks to balance active guard with congregational prayer."
  }
};

// Combine all 6 parts
const allHadiths = [
  ...curatedPart1,
  ...curatedPart2,
  ...curatedPart3,
  ...curatedPart4,
  ...curatedPart5,
  ...curatedPart6
];

console.log('Total merged hadiths:', allHadiths.length);
if (allHadiths.length !== 378) {
  throw new Error(`Expected 378 hadiths, got ${allHadiths.length}`);
}

// Build enriched chapters
const enrichedChapters = chaptersRaw.map(c => {
  const sum = chapterSummaries[c.num];
  if (!sum) throw new Error(`Missing summary for chapter ${c.num}`);
  return {
    num: c.num,
    title: c.title,
    arabicTitle: c.arabicTitle,
    hinglishTitle: c.hinglishTitle,
    summaryMessage: sum.hin,
    summaryMessageEnglish: sum.eng,
    hadithNums: c.hadithNums
  };
});

// Final formatting of hadiths
const formattedHadiths = allHadiths.map(h => {
  return {
    id: h.id,
    globalNum: 1562 + h.id,
    chapterNum: h.chapterNum,
    arabicText: h.arabicText,
    hinglishText: h.hinglishText,
    englishText: h.englishText,
    summaryMessage: h.summaryMessage,
    summaryMessageEnglish: h.summaryMessageEnglish,
    reference: `Sahih Muslim ${1562 + h.id}`,
    inBookRef: `Book 6, Hadith ${h.id}`
  };
});

const book6Data = {
  bookNum: 6,
  title: "The Book of Prayer - Travellers",
  arabicTitle: "كتاب صلاة المسافرين وقصرها",
  hinglishTitle: "Musafir Ki Namaz (Qasr), Jam' Bainas Salatain, Tahajjud Aur Fazail-e-Quran",
  chapters: enrichedChapters,
  hadiths: formattedHadiths
};

fs.writeFileSync('data/muslim/book-6.json', JSON.stringify(book6Data, null, 2), 'utf8');
console.log('Successfully wrote data/muslim/book-6.json with', formattedHadiths.length, 'hadiths and', enrichedChapters.length, 'chapters!');

// Update index.json
const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
const b6Entry = idx.find(b => b.num === 6);
if (b6Entry) {
  b6Entry.chapterCount = 57;
  b6Entry.hadithCount = 378;
  b6Entry.startHadith = 1563;
  b6Entry.endHadith = 1940;
  fs.writeFileSync('data/muslim/index.json', JSON.stringify(idx, null, 2), 'utf8');
  console.log('Successfully updated Book 6 in data/muslim/index.json!');
} else {
  console.warn('Could not find Book 6 in index.json!');
}
