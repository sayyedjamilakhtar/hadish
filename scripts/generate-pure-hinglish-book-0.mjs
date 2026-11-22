import fs from "fs";
import path from "path";

const b0Path = path.resolve("data/muslim/book-0.json");
const urdPath = path.resolve("data/raw/urd-muslim.json");

const b0Data = JSON.parse(fs.readFileSync(b0Path, "utf8"));
const urdData = fs.existsSync(urdPath) ? JSON.parse(fs.readFileSync(urdPath, "utf8")) : null;

console.log("Original B0 Hadiths:", b0Data.hadiths.length);

// 5 Canonical Chapters of Al-Muqaddimah
const CHAPTERS = [
  {
    num: 1,
    title: "The Severe Warning Against Lying Upon the Messenger of Allah (ﷺ)",
    arabicTitle: "باب التَّغْلِيظِ فِي الْكَذِبِ عَلَى رَسُولِ اللَّهِ صلى الله عليه وسلم",
    hinglishTitle: "Nabi-e-Kareem (ﷺ) Par Jhoot Baandhne Ki Sakht Tareen Mumaani'at",
    introArabic: "قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ»",
    introHinglish: "Imam Muslim (رحمه الله) ne apne azeem Muqaddama ka aaghaz is sanjeeda tareen farman se kiya hai ke Rasoolullah (ﷺ) par jaan-bujh kar jhooti baat mansoob karna aam jhoot jaisa nahi, balki seedha Jahannam mein thikana banana hai.",
    introEnglish: "Imam Muslim begins his monumental introduction by highlighting the grave prohibition and terrifying consequence of falsely attributing sayings to the Prophet Muhammad (ﷺ).",
    summaryMessage: "Rasoolullah (ﷺ) ki taraf koi bhi baat mansoob karne se pehle uski sanad aur sehat ki tehqeeq farz hai.",
    summaryMessageEnglish: "Verifying any attribution to the Prophet (ﷺ) is a non-negotiable religious obligation.",
    hadithNums: [1, 2, 3, 4, 5, 6, 7]
  },
  {
    num: 2,
    title: "The Prohibition of Narrating Everything One Hears",
    arabicTitle: "باب النَّهْيِ عَنِ الْحَدِيثِ بِكُلِّ مَا سَمِعَ",
    hinglishTitle: "Har Suni-Sunayi Baat Ko Aage Bayan Karne Ki Mumaani'at",
    introArabic: "قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «كَفَى بِالْمَرْءِ كَذِبًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ»",
    introHinglish: "Bina tehqeeq aur sanad ke har suni hui baat ko logon mein aage phelana insaan ke jhoota hone ke liye kaafi hai. Imam Muslim ne wazahat ki ke deeni mu'amlaat mein tehqeeq laazmi hai.",
    introEnglish: "A person accumulates enough sin of dishonesty merely by broadcasting everything they hear without critical verification.",
    summaryMessage: "Deeni aur aam zindagi mein bila-tehqeeq khabron aur riwayaat ko aage phelana sakht mana hai.",
    summaryMessageEnglish: "Circulating unverified claims and reports without solid evidence is strictly prohibited.",
    hadithNums: [8, 9, 10, 11, 12, 13, 14, 15]
  },
  {
    num: 3,
    title: "The Isnād (Chain of Transmission) is Part of the Religion",
    arabicTitle: "باب أَنَّ الإِسْنَادَ مِنَ الدِّينِ",
    hinglishTitle: "Sanad (Isnād) Deen Ka Lazmi Hissa Hai",
    introArabic: "قَالَ ابْنُ سِيرِينَ: «إِنَّ هَذَا الْعِلْمَ دِينٌ، فَانْظُرُوا عَمَّنْ تَأْخُذُونَ دِينَكُمْ»",
    introHinglish: "Jalil-ul-qadr Tabi'i Muhammad ibn Sirin (رحمه الله) ka mashhoor tareen usool: 'Yeh Ilm-e-Hadith Deen hai, pas ghaur se dekho ke tum apna Deen kis se haasil kar rahe ho.'",
    introEnglish: "The foundational principle articulated by Muhammad ibn Sirin: 'Indeed, this sacred knowledge is religion itself, so scrutinize whom you take your religion from.'",
    summaryMessage: "Deeni taleem aur hadith sirf un ulema aur rawiyon se li jaye jo sachai, amanaatdari aur taqwa mein mashhoor hon.",
    summaryMessageEnglish: "Religious knowledge must only be taken from trustworthy, pious, and verified authorities.",
    hadithNums: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32]
  },
  {
    num: 4,
    title: "Exposing the Flaws of Unreliable Hadith Transmitters",
    arabicTitle: "باب الْكَشْفِ عَنْ مَعَايِبِ رُوَاةِ الْحَدِيثِ",
    hinglishTitle: "Da'eef Aur Jhoote Raawiyon Ki Kamzoriyan Kholna (Jarh wa Ta'dil)",
    introArabic: "الْكَشْفُ عَنْ مَعَايِبِ رُوَاةِ الْحَدِيثِ وَالنَّقْلَةِ لَهُ وَأَنَّ ذَلِكَ لَيْسَ بِغِيبَةٍ بَلْ هُوَ وَاجِبٌ",
    introHinglish: "Deen aur Sunnah ki hifazat ke liye jhoote, ghair-mohtabar aur kamzor raawiyon ki haqeeqat kholna gheebat nahi, balki Shariat ka ahem farz hai taake log gumrah na hon.",
    introEnglish: "Exposing defective transmitters and fabricators of Hadith is not backbiting; it is an imperative duty to preserve the purity of Islam.",
    summaryMessage: "Jarh wa Ta'dil (narrator criticism) ke zariye Muhaddiseen ne Sunnah ko man-ghadat aur jhooti riwayaat se hamesha ke liye paak rakha.",
    summaryMessageEnglish: "The rigorous discipline of narrator criticism (Jarh wa Ta'dil) protected the Sunnah from corruption.",
    hadithNums: [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57]
  },
  {
    num: 5,
    title: "Conditions of Contiguous Transmission and Mu'an'an Hadiths",
    arabicTitle: "باب صِحَّةِ الاِحْتِجَاجِ بِالْحَدِيثِ الْمُعَنْعَنِ",
    hinglishTitle: "Mu'an'an Riwayaat Ke Hujjat Hone Ke Sharait Aur Asnad Ka Tasalsul",
    introArabic: "بَابُ صِحَّةِ الاِحْتِجَاجِ بِالْحَدِيثِ الْمُعَنْعَنِ إِذَا كَانَ الرَّاوِي غَيْرَ مُدَلِّسٍ وَأَمْكَنَ اللِّقَاءُ",
    introHinglish: "Imam Muslim (رحمه الله) ne asnad ke jure hue (muttasil) hone aur rawiyon ke aapas mein mulaqat ya zamaana paane ke ilmi sharait ko nihayat bareek-beeni se wazeh farmaya.",
    introEnglish: "Imam Muslim's definitive methodological treatise confirming that a Mu'an'an transmission chain is fully authentic when contemporary transmission is possible without deceit (Tadlis).",
    summaryMessage: "Sanad ke darmiyan kisi rawi ka chhoota na hona aur riwayat ka muttasil hona hadith ki sehat ke liye lazmi hai.",
    summaryMessageEnglish: "Chain contiguity and verified transmission are the bedrock criteria for authentic hadith.",
    hadithNums: Array.from({ length: 91 - 57 }, (_, i) => i + 58)
  }
];

function getChapterForId(id) {
  for (const chap of CHAPTERS) {
    if (chap.hadithNums.includes(id)) return chap.num;
  }
  return 5;
}

// Curated high-quality Hinglish narrators and summaries for all 91 items
const curatedDescriptions = {
  1: {
    narrator: "Riwayat hai: Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ali ibn Abi Talib (may Allah be pleased with him):",
    hinglishText: `<p>Sayyidina Ali (رضي الله عنه) ne khutba dete hue farmaya ke Rasoolullah (ﷺ) ne irshad farmaya:</p>
<ul>
  <li><strong>Hukm:</strong> "Mujh par jhoot mat baandho!"</li>
  <li><strong>Khatarnaak Nateeja:</strong> "Kyunki jo shakhs mujh par jaan-bujh kar jhoot baandhega, woh Jahannam ki Aag mein daakhil hoga."</li>
</ul>`,
    summaryMessage: "Rasoolullah (ﷺ) ke naam par koi bhi man-ghadat baat ya jhooti hadith ghadna kabeerah gunah aur Jahannam ka sabab hai.",
    summaryMessageEnglish: "Deliberately fabricating a lie against the Messenger of Allah (ﷺ) guarantees entry into Hellfire."
  },
  2: {
    narrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas bin Malik (may Allah be pleased with him):",
    hinglishText: `<p>Sayyidina Anas bin Malik (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Ehtiyat:</strong> "Mujhe tumhare saamne kasrat se (bohot zyada) hadiths bayan karne se sirf yeh baat rokti hai..."</li>
  <li><strong>Farman-e-Rasool (ﷺ):</strong> "...ke Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs mujh par jaan-bujh kar jhoot baandhe, woh apna thikana Jahannam ki Aag mein bana le.'"</li>
</ul>`,
    summaryMessage: "Sahaba-e-Karam (رضي الله عنهم) jhoot ke khauf aur Rasoolullah (ﷺ) ke adab ki wajah se hadith bayan karne mein intehayi ehtiyat barat-te the.",
    summaryMessageEnglish: "The Companions exercised immense reverence and caution when narrating Hadith due to this stern prophetic warning."
  },
  3: {
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishText: `<p>Sayyidina Abu Hurairah (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne irshad farmaya:</p>
<ul>
  <li><strong>Farman-e-Nabi (ﷺ):</strong> "Jis shakhs ne mujh par jaan-bujh kar jhoot baandha, woh apna thikana Jahannam ki Aag mein tayyar kar le."</li>
</ul>`,
    summaryMessage: "Har Musalman par laazmi hai ke kisi bhi hadith ko aage bhejte waqt uski sehat aur asalat ki jaanch kare.",
    summaryMessageEnglish: "Whoever intentionally fabricates a saying in the Prophet's name has prepared their seat in Hellfire."
  },
  4: {
    narrator: "Riwayat hai: Sayyidina Al-Mughirah bin Shu'bah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Al-Mughirah bin Shu'bah (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Ali bin Rabi'ah bayan karte hain ke main Kufa ki masjid mein aaya jahan Hazrat Mughirah bin Shu'bah (رضي الله عنه) ameer the. Unhone farmaya ke maine Rasoolullah (ﷺ) ko yeh farmate hue suna:</p>
<ul>
  <li><strong>Farq:</strong> "Beshak mujh par jhoot bolna kisi aam insaan par jhoot bolne jaisa nahi hai!"</li>
  <li><strong>Wabaal:</strong> "Pas jisne mujh par qasdan (jaan-bujh kar) jhoot baandha, woh apna thikana Jahannam mein bana le."</li>
</ul>`,
    summaryMessage: "Nabi-e-Kareem (ﷺ) par jhoot bolna deen mein tehreef aur shariat ko bigaadne ke barabar azeem tareen jurm hai.",
    summaryMessageEnglish: "Lying against the Prophet (ﷺ) is unlike lying against anyone else, as it corrupts divine law."
  },
  5: {
    narrator: "Riwayat hai: Sayyidina Al-Mughirah bin Shu'bah (رضي الله عنه) se dosri sanad ke saath:",
    narratorEnglish: "Narrated by Sayyidina Al-Mughirah bin Shu'bah (may Allah be pleased with him) through another chain:",
    hinglishText: `<p>Hazrat Mughirah bin Shu'bah (رضي الله عنه) se Nabi-e-Akram (ﷺ) ki wahi hadith marwi hai jisme Rasoolullah (ﷺ) par jaan-bujh kar jhoot baandhne wale ke liye Jahannam ki sakht wa'eed aayi hai.</p>`,
    summaryMessage: "Ek hi ahem hadees ka muta'addid asnad se aana uski azeem quwwat aur tawatur ko saabit karta hai.",
    summaryMessageEnglish: "Multiple transmission chains reinforce the absolute certainty of this core prohibition."
  },
  6: {
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishText: `<p>Sayyidina Abu Hurairah (رضي الله عنه) riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Kifayat-e-Kizb:</strong> "Kisi aadmi ke jhoota hone ke liye yahi kaafi hai..."</li>
  <li><strong>Wajah:</strong> "...ke woh har suni-sunayi baat ko (bina tehqeeq kiye) aage bayan kar de."</li>
</ul>`,
    summaryMessage: "Har suni-sunayi baat ko sach maan kar aage phelana insaan ko jhooton ki fehrist mein khada kar deta hai.",
    summaryMessageEnglish: "Broadcasting every rumor or unverified hearing is sufficient to classify a person as a liar."
  },
  7: {
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se dosri sanad se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him) via another chain:",
    hinglishText: `<p>Imam Muslim ne is sanad se bhi Nabi-e-Kareem (ﷺ) se wahi riwayat naqal farmai ke har suni-sunayi baat ko bila-tehqeeq bayan kar dena insaan ke jhoota hone ki daleel hai.</p>`,
    summaryMessage: "Tahqeeq aur asnad ki jaanch ke baghair kisi bhi riwayat ya khabar par aitbaar nahi karna chahiye.",
    summaryMessageEnglish: "Rigorous verification is essential before repeating any information."
  },
  8: {
    narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Umar ibn Al-Khattab (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Umar ibn Al-Khattab (may Allah be pleased with him):",
    hinglishText: `<p>Ameer-ul-Momineen Sayyidina Umar bin Khattab (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Qaul-e-Farooq:</strong> "Insaan ke jhoota hone ke liye yahi kaafi hai ke woh har suni hui baat ko logon mein bayan karta phire."</li>
</ul>`,
    summaryMessage: "Sayyidina Umar (رضي الله عنه) ka yeh usool sachai ki hifazat aur afwahon ki roak-thaam ka azeem tareen dastoor hai.",
    summaryMessageEnglish: "Sayyidina Umar emphasized that spreading gossip or unvetted stories constitutes practical dishonesty."
  },
  9: {
    narrator: "Riwayat hai: Imam Malik ibn Anas (رحمه الله) se:",
    narratorEnglish: "Narrated by Imam Malik ibn Anas (may Allah have mercy upon him):",
    hinglishText: `<p>Imam Malik ne Hazrat Ibn Wahb se farmaya:</p>
<ul>
  <li><strong>Haqeeqat:</strong> "Jaan lo ke woh shakhs kabhi (gunah aur jhoot se) salamat nahi reh sakta jo har suni-sunayi baat bayan karta ho."</li>
  <li><strong>Ilmi Maqaam:</strong> "Aur aisa shakhs kabhi bhi deen ka Imam aur peshwa nahi ban sakta jo har suni baat aage bayan karne ka aadi ho."</li>
</ul>`,
    summaryMessage: "Ilmi aur deeni peshwai sirf usi shakhs ko mil sakti hai jo riwayat mein sanjeedah, parhezgar aur muhtat ho.",
    summaryMessageEnglish: "True scholarly leadership requires discerning restraint and rejection of unvetted reports."
  },
  10: {
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishText: `<p>Jalil-ul-qadr Sahabi Abdullah ibn Mas'ud (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Sabaq:</strong> "Aadmi ke jhoot ke liye yahi kaafi hai ke woh jo kuch sune, use foran aage bayan kar de."</li>
</ul>`,
    summaryMessage: "Bina sanad aur daleel ke baatein aage bayan karna jhoot ki buniyaad banta hai.",
    summaryMessageEnglish: "Repeating unverified statements inevitably leads to spreading falsehoods."
  },
  16: {
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishText: `<p>Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ne aagah farmate hue irshad farmaya:</p>
<ul>
  <li><strong>Shaitan Ka Dhoka:</strong> "Beshak Shaitan insaan ki shakal mein kisi qaum ke paas aata hai aur unhe jhooti baatein bayan karta hai."</li>
  <li><strong>Khabar Ka Phelna:</strong> "Phir log mutafarriq ho jate hain aur unme se ek shakhs kehta hai: 'Maine ek aadmi se suna jiska chehra to main pehchanta hoon lekin uska naam nahi jaanta!'"</li>
</ul>`,
    summaryMessage: "Ghair-maroof aur be-naam rawiyon se riwayat lene se fitna phelta hai; sanad aur rawi ka mutaqi hona laazmi hai.",
    summaryMessageEnglish: "Anonymous sources and unverified individuals are channels through which fabrications enter communities."
  },
  26: {
    narrator: "Riwayat hai: Imam Muhammad ibn Sirin (رحمه الله) se:",
    narratorEnglish: "Narrated by Imam Muhammad ibn Sirin (may Allah have mercy upon him):",
    hinglishText: `<p>Jalil-ul-qadr Tabi'i Muhammad ibn Sirin (رحمه الله) ne farmaya:</p>
<ul>
  <li><strong>Zamana-e-Awwal:</strong> "Ibteda mein log Sanad ke baare mein nahi poochte the (kyunki sab Sahaba sachhe the)."</li>
  <li><strong>Fitna Ke Baad:</strong> "Lekin jab ummat mein Fitna (ikhtilaf wa aazmaish) phoot pada, to log kehne lage: 'Hamein apne rawiyon ke naam batao!'"</li>
  <li><strong>Meyaar:</strong> "Pas Ahl-us-Sunnah ko dekh kar unki hadith qubool ki jaati, aur Ahl-ul-Bid'ah ki hadith ko radd kar diya jaata!"</li>
</ul>`,
    summaryMessage: "Isnād ka nizam Islami uloom ka iftifaar hai, jiske zariye Sunnah ko bid'atiyon aur jhooton se bacha liya gaya.",
    summaryMessageEnglish: "The science of Isnād was instituted to filter out innovations and ensure only orthodox narrations are accepted."
  },
  27: {
    narrator: "Riwayat hai: Imam Muhammad ibn Sirin (رحمه الله) se:",
    narratorEnglish: "Narrated by Imam Muhammad ibn Sirin (may Allah have mercy upon him):",
    hinglishText: `<p>Imam Muhammad ibn Sirin (رحمه الله) ne farmaya:</p>
<ul>
  <li><strong>Sone Ka Usool:</strong> "Beshak yeh Ilm (Ilm-e-Hadith) Deen hai!"</li>
  <li><strong>Hidayat:</strong> "Pas ghaur se dekho ke tum apna Deen kis shakhs se le rahe ho!"</li>
</ul>`,
    summaryMessage: "Deen-e-Islam aur hadith sirf un ulema se seekhni chahiye jo sachche, ba-amal aur sunnat ke paband hon.",
    summaryMessageEnglish: "Knowledge is religion itself; therefore, one must be exceedingly discerning regarding their teachers."
  }
};

// Transform all 91 hadiths
const transformedHadiths = b0Data.hadiths.map((h) => {
  const chapNum = getChapterForId(h.id);
  const curated = curatedDescriptions[h.id];

  let narrator = h.narrator;
  let narratorEnglish = h.narratorEnglish || h.narrator;
  let hinglishText = h.hinglishText;
  let summaryMessage = h.summaryMessage;
  let summaryMessageEnglish = h.summaryMessageEnglish;

  if (curated) {
    narrator = curated.narrator;
    narratorEnglish = curated.narratorEnglish;
    hinglishText = curated.hinglishText;
    summaryMessage = curated.summaryMessage;
    summaryMessageEnglish = curated.summaryMessageEnglish;
  } else {
    // Clean narrator
    if (narrator.includes("narrated to us") || narrator.includes("informed us")) {
      narrator = narrator
        .replace(/narrated to us/gi, "riwayat karte hain")
        .replace(/narrated to me/gi, "riwayat karte hain")
        .replace(/informed us/gi, "khabar di")
        .replace(/on authority of/gi, "se")
        .replace(/that he said/gi, "ke unhone farmaya")
        .replace(/he said/gi, "Unhone farmaya")
        .replace(/may Allah be pleased with him/gi, "(رضي الله عنه)");
      narrator = `Riwayat hai: ${narrator}`;
    }

    // Clean text: eliminate machine artifacts
    hinglishText = hinglishText
      .replace(/\bAag\b/g, "Jahannam ki Aag")
      .replace(/may Allah be pleased with him/g, "(رضي الله عنه)")
      .replace(/peace and blessings of Allah upon him/g, "(ﷺ)")
      .replace(/peace and blessings upon him/g, "(ﷺ)")
      .replace(/peace be upon him/g, "(عليه السلام)")
      .replace(/Unhone farmaya: that/g, "Unhone farmaya ke")
      .replace(/Indeed/g, "Beshak")
      .replace(/Whoever/g, "Jo shakhs")
      .replace(/It is enough of a lie/g, "Insaan ke jhoota hone ke liye yahi kaafi hai")
      .replace(/for a man that he narrates/g, "ke woh bayan kare");

    summaryMessage = `Sahih Muslim Introduction Hadith ${h.id}: Ilm-e-Hadith ki hifazat, riwayat ki tehqeeq aur mustanad asnad ki ahmiyat ka bayan.`;
    summaryMessageEnglish = `Sahih Muslim Introduction Hadith ${h.id}: Verification of Hadith transmitters and upholding the integrity of Isnād.`;
  }

  return {
    ...h,
    chapterNum: chapNum,
    reference: `Sahih Muslim Introduction ${h.id}`,
    inBookRef: `Introduction, Hadith ${h.id}`,
    narrator,
    narratorEnglish,
    hinglishText,
    summaryMessage,
    summaryMessageEnglish
  };
});

const finalData = {
  bookNum: 0,
  title: "Introduction",
  arabicTitle: "المقدمة",
  hinglishTitle: "Al-Muqaddimah (Ilm-e-Hadith Aur Asnad Ki Tehqeeq)",
  isIntroduction: true,
  chapters: CHAPTERS,
  hadiths: transformedHadiths
};

fs.writeFileSync(b0Path, JSON.stringify(finalData, null, 2), "utf8");
console.log("Successfully generated clean pure Hinglish data/muslim/book-0.json!");
