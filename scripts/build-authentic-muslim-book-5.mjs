import fs from 'fs';
import { b5Part1Curated } from './curated-b5-part1.mjs';
import { b5Part2Curated } from './curated-b5-part2.mjs';
import { b5Part3Curated } from './curated-b5-part3.mjs';
import { b5Part4Curated } from './curated-b5-part4.mjs';
import { curatedB5Part5 } from './curated-b5-part5.mjs';
import { curatedB5Part6 } from './curated-b5-part6.mjs';
import { curatedB5Part7 } from './curated-b5-part7.mjs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));
const rawChapters = JSON.parse(fs.readFileSync('scratch/book5_52_chapters.json', 'utf8'));

// Format all 402 hadiths
const formattedHadiths = [];
for (let id = 1; id <= 402; id++) {
  const srcItem = src.find(x => x.id === id);
  if (!srcItem) throw new Error(`Source hadith missing for id ${id}`);

  let c = null;
  if (id <= 60) c = b5Part1Curated[id];
  else if (id <= 120) c = b5Part2Curated[id];
  else if (id <= 180) c = b5Part3Curated[id];
  else if (id <= 240) c = b5Part4Curated[id];
  else if (id <= 300) c = curatedB5Part5.find(x => x.id === id);
  else if (id <= 355) c = curatedB5Part6.find(x => x.id === id);
  else c = curatedB5Part7.find(x => x.id === id);

  if (!c) throw new Error(`Curated data missing for id ${id}`);

  const expectedGlobal = 1160 + id; // 1161..1562

  formattedHadiths.push({
    id: id,
    globalNum: expectedGlobal,
    chapterNum: srcItem.chapterNum,
    narrator: c.narrator || undefined,
    narratorEnglish: c.narratorEnglish || undefined,
    arabicText: srcItem.ara,
    hinglishText: c.hinglishText,
    englishText: c.englishText,
    summaryMessage: c.summaryMessage,
    summaryMessageEnglish: c.summaryMessageEnglish,
    reference: `Sahih Muslim ${expectedGlobal}`,
    inBookRef: `Book 5, Hadith ${id}`
  });
}

console.log(`Successfully compiled ${formattedHadiths.length} hadiths.`);

// Chapter summaries dictionary
const chapterSummaries = {
  1: {
    ur: "Masjidon ki azeem fazilat, zameen ka masjid aur paak hona, aur Bait-ul-Maqdis o Ka'bah ki tameer ka mustanad dars.",
    en: "The profound virtue of mosques, the sanctification of the entire earth as a place of prayer, and foundational history of Ka'bah and Bait-ul-Maqdis."
  },
  2: {
    ur: "Masjid-e-Nabawi ki tameer, Ansar ki zameen ki khareedari aur Sahaba ke josh-o-jazbe ka zikr.",
    en: "The establishment of the Prophet's Mosque in Medina, procurement of the land, and the devout labor of the Companions."
  },
  3: {
    ur: "Tahweel-e-Qiblah: Bait-ul-Maqdis se Ka'bah ki taraf rukh modne ka ilaahi hukm aur Sahaba ki fauri ita'at.",
    en: "The divine reorientation of the Qiblah from Jerusalem to the Ka'bah and the instantaneous obedience of the Companions."
  },
  4: {
    ur: "Qabron ko masajid banane aur un par tasweerein aawaizan karne ki shadeed mumani'at aur shirk ka sadd-e-baab.",
    en: "Stern prohibition against taking graves as places of worship or venerating depictions, precluding polytheistic creep."
  },
  5: {
    ur: "Masjid tameer karne ki azeem fazilat: jo Allah ke liye masjid banaye Allah uske liye jannat mein ghar banata hai.",
    en: "The sublime merit of building mosques: whoever builds a house for Allah sincerely, Allah constructs for them an abode in Paradise."
  },
  6: {
    ur: "Ruku mein dono ghutno par haath rakhne ka hukm aur 'Tatbiq' (hathon ko jod kar raano ke darmiyan rakhne) ki mansookhi.",
    en: "Placing hands firmly on knees during ruku and the final abrogation of clasping palms between thighs (tatbiq)."
  },
  7: {
    ur: "Do sajdon ke darmiyan qadmon ki aedhiyon par baithne (Iq'a-e-Mashroo') ka shar'i jawaz.",
    en: "The valid concession of momentarily resting on upright heels (sunnah iq'a) between prostrations."
  },
  8: {
    ur: "Namaz mein dunyaawi guftagu aur kalaam ki mumani'at aur sirf tasbeeh o qira'at ka mashroo' hona.",
    en: "Strict prohibition of all mundane speech in prayer and its exclusivity to Quranic recitation, dhikr, and tasbih."
  },
  9: {
    ur: "Namaz mein shaitani waswason ko dafa karne ke liye Allah ki panah mangna aur shaitan par la'nat bhejne ka jawaz.",
    en: "Seeking divine refuge and repelling satanic whispers and direct spiritual obstructions during ritual prayer."
  },
  10: {
    ur: "Namaz mein bachon ko god mein uthane aur un par shafqat karne ka shar'i jawaz.",
    en: "The permissibility of holding infants and children during prayer out of genuine parental compassion."
  },
  11: {
    ur: "Namaz ke dauran kisi zaroorat ya minbar par chadhne utarne ke liye chand qadam chalne ki rukhsaat.",
    en: "Permissibility of taking a few incidental steps or stepping on a minbar during prayer for a constructive need."
  },
  12: {
    ur: "Namaz mein kamar par haath rakh kar khade hone (Ikhtisar) ki mukhalifat aur karahat.",
    en: "Disapproval of resting hands upon the waist or hips (ikhtisar) while standing in prayer."
  },
  13: {
    ur: "Sajde ki jagah se kankariyan saaf karne aur zameen barabar karne ki mumani'at.",
    en: "Prohibition of repeatedly smoothing pebbles and adjusting the prostration ground during active prayer."
  },
  14: {
    ur: "Masjid mein thookne ki hurmat aur uske kaffare (matti mein dafan karne ya saaf karne) ka hukm.",
    en: "The prohibition of spitting within mosque sanctuaries and its necessary expiation by cleansing or burying."
  },
  15: {
    ur: "Paak jooton samet namaz ada karne ka shar'i jawaz aur Yahood ki mukhalifat.",
    en: "The permissibility of praying while wearing clean shoes, confirming ease and religious distinction."
  },
  16: {
    ur: "Naqsh-o-nigaar aur tawajjuh batane wale libaas mein namaz padhne ki karahat aur khushoo ki hifazat.",
    en: "Disapproval of praying in patterned or visually distracting garments that compromise inner tranquility and presence."
  },
  17: {
    ur: "Khana haazir hone par ya qaza-e-haajat ki shadeed talab ke waqt namaz padhne ki karahat.",
    en: "Disapproval of commencing prayer when food is served or while resisting pressing bodily urges."
  },
  18: {
    ur: "Lehsan, pyaaz aur gandana khaa kar masjid aane ki mumani'at taake namazi aur farishte azaar se bachein.",
    en: "Prohibition of approaching congregations with the odor of raw garlic, onions, or leeks to spare worshippers and angels distress."
  },
  19: {
    ur: "Masjid mein gumshuda cheezon ka ailaan karne aur khareed-o-farokht ki sakht mumani'at.",
    en: "Strict prohibition of advertising lost property, conducting commercial trade, or shouting within the sacred precincts."
  },
  20: {
    ur: "Namaz mein bhool chook (sahw) ke ahkaam aur salaam se pehle ya baad sajda-e-sahw ke masail.",
    en: "Comprehensive rulings on forgetfulness in prayer and rectifying deficiencies via prostrations of forgetfulness (Sajdah Sahw)."
  },
  21: {
    ur: "Quran Majeed ki aayat-e-sajdah par Sajda-e-Tilawat ki mashroo'iyat aur fazilat.",
    en: "The mandate, etiquette, and immense virtue of the prostration of recitation (Sajdah Tilawat) upon Quranic verses."
  },
  22: {
    ur: "Tashahhud mein baithne ki kaifiyat, ungli se ishara karna aur duaon ke adaab.",
    en: "Sitting posture in Tashahhud, precise index-finger pointing during the testimony of faith, and supplications."
  },
  23: {
    ur: "Namaz ke aakhir mein dayein aur bayein do salaam pherne ka mustanad tareeqa.",
    en: "Concluding the prayer by pronouncing dual salutations of peace to the right and left."
  },
  24: {
    ur: "Farz namaz ke foran baad ba-aawaz-e-buland takbeer aur zikr-e-ilahi karne ka sahabi ma'mool.",
    en: "The established companion practice of audible Takbir and congregational remembrance immediately following obligatory prayers."
  },
  25: {
    ur: "Namaz ke aakhir mein azaab-e-qabr, jahannam, fitna-e-dajjal aur dunya-o-aakhirat ke fitnon se panah mangna.",
    en: "Seeking refuge before the final Taslim from four perilous trials: Hellfire, the grave, life and death, and the Dajjal."
  },
  26: {
    ur: "Namaz ke baad ke masnoon azkaar: Astaghfirullah, Allahumma Antas-Salam, aur Tahleel o Tasbeeh-e-Fatimi.",
    en: "Prophetic post-prayer supplications: seeking forgiveness thrice, the declaration of peace, and exalted glorifications."
  },
  27: {
    ur: "Har farz namaz ke baad 33 SubhanAllah, 33 Alhamdulillah, aur 34 Allahu Akbar padhne ki azeem fazilat.",
    en: "The tremendous virtue of concluding every prayer with 33 Tasbih, 33 Tahmid, and 34 Takbir (Al-Mu'aqqibat)."
  },
  28: {
    ur: "Takbeer-e-Tehreema aur qira'at ke darmiyan Dua-e-Istiftah ({اللَّهُمَّ بَاعِدْ بَيْنِي}) padhne ka masnoon tareeqa.",
    en: "The opening prophetic supplication of Istiftah between the opening Takbir and Surah Al-Fatiha."
  },
  29: {
    ur: "Masjid ki taraf waqar, sanjeedgi aur sukoon ke sath aane ka hukm aur doudne ki mumani'at.",
    en: "The imperative of walking to prayer with dignity, calmness, and serenity, forbidding unseemly rushing."
  },
  30: {
    ur: "Muqtadiyon ka us waqt tak namaz ke liye na khade hona jab tak imam ko masjid aate na dekh lein.",
    en: "Worshippers restraining from rising for prayer until seeing the Imam emerge into the prayer hall."
  },
  31: {
    ur: "Jamat ki ek rak'at pa lene se poori namaz ka ajar pa lena aur sooraj nikalne/doobne se pehle ek rak'at ka hukm.",
    en: "Catching a single rak'ah with the Imam secures the full prayer, and completing a rak'ah before sunrise/sunset."
  },
  32: {
    ur: "Shadeed dhoop aur garmi mein Zohar ki namaz ko thanda karke (Ibrad) padhne ki mustahab fazilat.",
    en: "The strong desirability of cooling down (ibrad) the noon Dhuhr prayer until extreme daytime heat abates."
  },
  33: {
    ur: "Mo'tadil mausam mein Zohar ko awwal waqt par ada karna aur jahannam ke do saanson ka bayan.",
    en: "Offering Dhuhr promptly at solar zenith under temperate conditions and the reality of Hellfire's two breaths."
  },
  34: {
    ur: "Asr ki namaz ko awwal waqt par dhoop ke safed o chamakdaar rehte hue ada karne ki fazilat.",
    en: "The excellence of offering the Asr prayer early while the afternoon sun remains elevated, pure, and luminous."
  },
  35: {
    ur: "Asr ki namaz (Salat al-Wusta) chhodne par shadeed wa'eed aur Ghazwah-e-Khandaq ke waqiat.",
    en: "Stern warnings against forfeiting Asr (the Middle Prayer) and historic events of the Battle of the Trench."
  },
  36: {
    ur: "Fajr aur Asr ki namazon ki hifazat: chodhween ke chaand ki tarah Deedar-e-Ilahi ki basharat aur farishton ka ijtema.",
    en: "The transcendent merits of dawn and afternoon prayers: the beatific vision of Allah and the changing of angelic guards."
  },
  37: {
    ur: "Maghrib ka waqt ghuroob-e-aftab ke foran baad shuru hona aur teer girne ki jagah dikhne tak awwal waqt par ada karna.",
    en: "The commencement of Maghrib immediately at sundown and the virtue of prompt performance while twilight lingers."
  },
  38: {
    ur: "Namaz-e-Isha ka waqt, use raat ke ek tehai tak mo'khar karne ki fazilat, aur use Atamah kehne se rokhna.",
    en: "The timings of the night prayer, the virtue of moderate delay into the night, and honoring its revealed name 'Isha'."
  },
  39: {
    ur: "Subah-e-sadiq ke foran baad andhere mein (Taghlis) Fajr ada karna aur momin auraton ka parde ke sath aana.",
    en: "The desirability of offering Fajr at the onset of dawn (Taghlis) and the modest attendance of believing women."
  },
  40: {
    ur: "Umara o hukmarano ki taraf se namaz ko mo'khar karne par momin ka amal: waqt par farz ada karna aur jamat mein nafl shamil hona.",
    en: "Conduct during administrative delays by rulers: securing obligatory prayer punctually and joining congregations voluntarily."
  },
  41: {
    ur: "Ba-jamat namaz ki 27 guna fazilat aur bila-uzr jamat chhodne walo ke gharon ko aag lagane ka qasd-e-nabawi.",
    en: "The twenty-seven-fold superiority of congregational prayer and the stern prophetic rebuke against chronic absentees."
  },
  42: {
    ur: "Azaan sunne par masjid ki jamat mein aane ki farziyat aur nabina sahabi ko bhi ijazat na milna.",
    en: "The obligation to respond to the Adhan by attending the mosque, without concession even for sightless devotees."
  },
  43: {
    ur: "Azaan hone ke baad baghair shadeed uzr ke masjid se bahar nikalne ki sakht mumani'at.",
    en: "The strict prohibition against abandoning the mosque after the proclamation of the Adhan without valid emergency."
  },
  44: {
    ur: "Isha aur Fajr ki jamat ki azeem fazilat: aadhi raat aur poori raat shab-bedari ka kamil sawab.",
    en: "The magnificent virtue of attending Isha and Fajr in congregation, rewarding half and full nights of continuous prayer."
  },
  45: {
    ur: "Shadeed barish, sailab aur beemari ki soorat mein ghar mein namaz padhne ki shar'i rukhsaatein.",
    en: "Legitimate concessions permitting prayer at home during torrential rain, mud, flash floods, or acute illness."
  },
  46: {
    ur: "Gharon mein nafl namaz ba-jamat ada karna, paak chatai par sajdah karna, aur safon ki shar'i tartib.",
    en: "The permissibility of voluntary congregational prayers at home, prostrating upon clean woven mats, and row etiquette."
  },
  47: {
    ur: "Masjid mein namaz ke intezar ki fazilat: musalsal namazi shumar hona aur farishton ka dua-e-maghfirat karna.",
    en: "The tremendous spiritual merit of waiting for prayer in the sanctuary: perpetual prayer status and uninterrupted angelic supplications."
  },
  48: {
    ur: "Masjid ki taraf chalkar aane ke qadmon ka ajar: Banu Salima ke qadmon ka likha jana aur gunaaho ka dhul jana.",
    en: "The virtue of walking to the mosque: recording every footprint for Banu Salima and the total cleansing of sins."
  },
  49: {
    ur: "Fajr ke baad sooraj nikalne tak apni namaz ki jagah par baithna aur masajid ka dunya mein sab se mehboob tareen maqam hona.",
    en: "Remaining seated in remembrance from Fajr until sunrise and the status of mosques as the most beloved places on earth."
  },
  50: {
    ur: "Imamat ke shar'i mayaar: Kitabullah ka aalim, Sunnat ka dana, qadeem hijrat aur umar ka lihaaz.",
    en: "Hierarchical qualifications for the Imamate: scriptural mastery, depth in Sunnah, seniority in faith, and age."
  },
  51: {
    ur: "Aafaat-o-baliyaat ke waqt Qunut-e-Nazilah padhna: Bi'r Ma'una ke shaheedon par ranj aur mazloom momino ke liye dua.",
    en: "Invoking Qunut Nazilah during crises: mourning the reciters of Bi'r Ma'una and supplicating for vulnerable believers."
  },
  52: {
    ur: "Safar mein neend ki wajah se qaza shuda namaz ko foran ba-jamat ada karna aur wadi se kooch karne ka waqia.",
    en: "Compensating missed prayers immediately upon waking in congregation and the historic miraculous journey past Fajr."
  }
};

const formattedChapters = rawChapters.map(c => {
  const summary = chapterSummaries[c.num] || {
    ur: `Baab ${c.num} (${c.hinglishTitle}): Rasoolullah (ﷺ) ki mustanad sunnat aur sahaba ka tareeqa.`,
    en: `Chapter ${c.num} (${c.title}): Authoritative prophetic teachings and companion precedents.`
  };

  return {
    num: c.num,
    title: c.title,
    arabicTitle: c.arabicTitle,
    hinglishTitle: c.hinglishTitle,
    summaryMessage: summary.ur,
    summaryMessageEnglish: summary.en,
    hadithNums: c.hadithNums
  };
});

// Construct full Book 5 object
const authenticBook5 = {
  bookNum: 5,
  title: "The Book of Mosques and Places of Prayer",
  arabicTitle: "كتاب المساجد ومواضع الصلاة",
  hinglishTitle: "Masjidon Ke Fazail, Ba-Jama'at Namaz, Safon Ki Durustagi Aur Adaab",
  chapters: formattedChapters,
  hadiths: formattedHadiths
};

// Write data/muslim/book-5.json
fs.writeFileSync('data/muslim/book-5.json', JSON.stringify(authenticBook5, null, 2), 'utf8');
console.log('Successfully wrote data/muslim/book-5.json with 52 chapters and 402 hadiths!');

// Update data/muslim/index.json
const indexData = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
const b5Index = indexData.find(b => b.num === 5);
if (!b5Index) throw new Error('Book 5 not found in index.json!');

b5Index.chapterCount = 52;
b5Index.hadithCount = 402;
b5Index.startHadith = 1161;
b5Index.endHadith = 1562;
b5Index.title = "The Book of Mosques and Places of Prayer";
b5Index.arabicTitle = "كتاب المساجد ومواضع الصلاة";
b5Index.hinglishTitle = "Masjidon Ke Fazail, Ba-Jama'at Namaz, Safon Ki Durustagi Aur Adaab";

fs.writeFileSync('data/muslim/index.json', JSON.stringify(indexData, null, 2), 'utf8');
console.log('Successfully updated data/muslim/index.json for Book 5!');
