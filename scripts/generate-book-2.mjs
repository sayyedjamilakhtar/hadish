import fs from "fs";

// Load datasets
const html = fs.readFileSync("data/raw/sunnah_bukhari_2.html", "utf8");
const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const ara = JSON.parse(fs.readFileSync("data/raw/ara-bukhari.json", "utf8"));

const b2Eng = eng.hadiths.filter((h) => h.reference.book === 2);
const b2Ara = ara.hadiths.filter((h) => h.reference.book === 2);

// 1. Chapters extraction
const chapters = [];
const parts = html.split(/<div class=chapter>/);
let currentHadithIdx = 0;

for (let i = 1; i < parts.length; i++) {
  const block = parts[i];
  const chNumMatch = block.match(/<div class=echapno>\((\d+)\)<\/div>/);
  const chTitleMatch = block.match(/<div class=englishchapter>([\s\S]*?)<\/div>/);
  const arTitleMatch = block.match(/<div class="arabicchapter arabic">([\s\S]*?)<\/div>/);

  const num = chNumMatch ? parseInt(chNumMatch[1], 10) : i;
  const title = chTitleMatch
    ? chTitleMatch[1].replace(/^Chapter:\s*/i, "").replace(/<[^>]+>/g, "").trim()
    : `Chapter ${i}`;
  const arTitle = arTitleMatch
    ? arTitleMatch[1].replace(/<[^>]+>/g, "").trim()
    : "باب";

  const enIntroMatch = block.match(/<div class="echapintro">([\s\S]*?)<\/div>/);
  const arIntroMatch = block.match(/<div class="achapintro arabic">([\s\S]*?)<\/div>/);

  const introEnglish = enIntroMatch ? enIntroMatch[1].replace(/<[^>]+>/g, "").trim() : undefined;
  const introArabic = arIntroMatch ? arIntroMatch[1].replace(/<[^>]+>/g, "").trim() : undefined;

  const hadithCount = (block.match(/class="english_hadith_full"/g) || []).length;
  const hadithNums = [];

  for (let k = 0; k < hadithCount && currentHadithIdx < b2Eng.length; k++) {
    hadithNums.push(b2Eng[currentHadithIdx].hadithnumber);
    currentHadithIdx++;
  }

  chapters.push({
    num,
    title,
    arabicTitle: arTitle,
    introArabic,
    introEnglish,
    hadithNums,
  });
}

// 2. High-quality structured content for Hadiths of Book 2
const hadithsData = [
  {
    globalNum: 8,
    narrator: "Narrated Ibn 'Umar (رضي الله عنهما):",
    narratorEnglish: "Narrated Ibn 'Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Islam ki buniyaad paanch (5) ahem sutoon (five basic pillars) par rakkhi gayi hai:"</li>
  <li><strong>1. Shahadah (Declaration of Faith):</strong> "Gawahi dena ke Allah ke siwa koi saccha mabood (deity worthy of worship) nahi, aur Muhammad (ﷺ) Allah ke Rasool hain."</li>
  <li><strong>2. Salaat (Prayer):</strong> "Pabandi ke saath namaz (compulsory prayers) qaayam karna."</li>
  <li><strong>3. Zakat (Charity):</strong> "Zakat (obligatory charity) ada karna."</li>
  <li><strong>4. Hajj (Pilgrimage):</strong> "Baitullah ka Hajj (pilgrimage to Makkah) karna."</li>
  <li><strong>5. Sawm (Fasting):</strong> "Ramadan ke mahine ke roze (fasting) rakhna."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Islam is based on (the following) five (principles):"</li>
  <li><strong>1. Shahadah:</strong> "To testify that none has the right to be worshipped but Allah and Muhammad is Allah's Messenger (ﷺ)."</li>
  <li><strong>2. Salaat:</strong> "To offer the (compulsory) prayers dutifully and perfectly."</li>
  <li><strong>3. Zakat:</strong> "To pay Zakat (obligatory charity)."</li>
  <li><strong>4. Hajj:</strong> "To perform Hajj (pilgrimage to Makkah)."</li>
  <li><strong>5. Sawm:</strong> "To observe fast during the month of Ramadan."</li>
</ul>`,
    summaryMessage: "Islam ek aisi azeem imarat ki tarah hai jo in paanch sutoonon par khadi hai. In par amal karna har musalmaan ki deeni zindagi ki sabse pehli zimmadari hai.",
    summaryMessageEnglish: "Islam is envisioned as a noble edifice resting upon five indispensable pillars. Upholding these duties forms the bedrock of a believer's life."
  },
  {
    globalNum: 9,
    narrator: "Narrated Abu Huraira (رضي الله عنه):",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Nabi (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Imaan (faith / belief) ki 60 se zyada shaakhein (branches / parts) hain."</li>
  <li><strong>Aur farmaya:</strong> "Aur Haya (modesty / self-respect / sharm-o-haya) bhi Imaan ki ek bohot ahem shaakh hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Faith (Belief) has more than sixty branches (parts)."</li>
  <li><strong>He added:</strong> "And Haya (modesty, self-respect, bashfulness) is an essential branch of faith."</li>
</ul>`,
    summaryMessage: "Imaan sirf zabaan se kehne ka naam nahi, balki usme nek aamaal, achha character aur sharm-o-haya (modesty) shamil hain jo insaan ko buraiyon se bachaate hain.",
    summaryMessageEnglish: "Faith is not merely a verbal creed; it encompasses sixty virtues of character, at the forefront of which is genuine modesty and self-restraint."
  },
  {
    globalNum: 10,
    narrator: "Narrated 'Abdullah bin 'Amr (رضي الله عنهما):",
    narratorEnglish: "Narrated 'Abdullah bin 'Amr (may Allah be pleased with both of them):",
    hinglishText: `<p>Nabi (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Kamil Musalman (true Muslim) woh hai jiski zabaan (tongue) aur haath (hands) ki takleef se doosre musalman mehfooz (safe) rahein."</li>
  <li><strong>Aur farmaya:</strong> "Aur saccha Muhajir (one who migrates) woh hai jo un tamam kaamon ko chhod de jisse Allah Ta'ala ne mana farmaya hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "A Muslim is the one who avoids harming other Muslims with his tongue and his hands."</li>
  <li><strong>He added:</strong> "And a true Muhajir (emigrant) is the one who gives up and abandons all that Allah has forbidden."</li>
</ul>`,
    summaryMessage: "Apne qaul (speech) aur aamaal (actions) se kisi ko dil ya jism ki takleef na dena Musalman hone ki ahem pehchan hai.",
    summaryMessageEnglish: "A believer must safeguard their tongue from slander and hands from oppression. True spiritual migration is leaving behind all sins."
  },
  {
    globalNum: 11,
    narrator: "Narrated Abu Musa (رضي الله عنه):",
    narratorEnglish: "Narrated Abu Musa (may Allah be pleased with him):",
    hinglishText: `<p>Sahaba ne Allah ke Rasool (ﷺ) se sawaal pucha:</p>
<ul>
  <li><strong>Sahaba ne pucha:</strong> "Aye Allah ke Rasool (ﷺ)! Musalmano mein sabse afzal (whose Islam is the best) kaun hai?"</li>
  <li><strong>Nabi (ﷺ) ne jawaab diya:</strong> "Woh shakhs jiski zabaan aur haath se doosre musalman mehfooz rahein."</li>
</ul>`,
    englishText: `<p>Some people asked Allah's Messenger (ﷺ):</p>
<ul>
  <li><strong>They asked:</strong> "O Allah's Messenger (ﷺ)! Whose Islam is the best (who is the best Muslim)?"</li>
  <li><strong>He replied:</strong> "One from whose tongue and hands other Muslims are safe."</li>
</ul>`,
    summaryMessage: "Sabse behtareen musalman woh hai jo apne bolne aur karne mein doosron ke liye salaamti aur aman ka sabab bane.",
    summaryMessageEnglish: "Excellence in faith is directly proportional to how peaceful, harmless, and supportive one is toward society."
  },
  {
    globalNum: 12,
    narrator: "Narrated 'Abdullah bin 'Amr (رضي الله عنهما):",
    narratorEnglish: "Narrated 'Abdullah bin 'Amr (may Allah be pleased with both of them):",
    hinglishText: `<p>Ek shakhs ne Nabi (ﷺ) se pucha:</p>
<ul>
  <li><strong>Us shakhs ne pucha:</strong> "Islam mein kaunsa amal (deed / act) sabse behtar hai?"</li>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Yeh ke tum logon ko khana khilao (feed food to the needy), aur har ek ko salaam karo — chahe tum use jaante ho ya na jaante ho."</li>
</ul>`,
    englishText: `<p>A person asked the Prophet (ﷺ):</p>
<ul>
  <li><strong>He asked:</strong> "What qualities or actions in Islam are the best?"</li>
  <li><strong>The Prophet (ﷺ) replied:</strong> "To feed people, and to greet with peace (Salam) those whom you know and those whom you do not know."</li>
</ul>`,
    summaryMessage: "Ghareebon ko khana khilana aur aapas mein salamti (Salam) phelana aapas ki nafraton ko khatam karta hai aur dil mein muhabbat paida karta hai.",
    summaryMessageEnglish: "Generosity through sharing food and spreading greetings of peace unconditionally builds mutual affection and solidarity."
  },
  {
    globalNum: 13,
    narrator: "Narrated Anas (رضي الله عنه):",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    hinglishText: `<p>Nabi (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Tum mein se koi shakhs us waqt tak kamil momin (true believer) nahi ho sakta, jab tak ke woh apne bhai ke liye wahi na pasand kare jo apne liye pasand karta hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "None of you will have faith till he wishes for his brother what he likes for himself."</li>
</ul>`,
    summaryMessage: "Bhalai, izzat aur aasaani ki wahi tamanna doosron ke liye rakhna jo insaan apne liye chahta hai — yahi kamil imaan ka mayaar (golden rule) hai.",
    summaryMessageEnglish: "Selflessness is the hallmark of genuine faith: desiring for your fellow human being the same goodness and dignity you desire for yourself."
  },
  {
    globalNum: 14,
    narrator: "Narrated Abu Huraira (رضي الله عنه):",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Us Zaat ki qasam jiske haath mein meri jaan hai! Tum mein se koi us waqt tak saccha momin nahi ho sakta jab tak ke main uske paas uske baap aur uski aulaad se bhi zyada mehboob (more beloved) na ho jaaun."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "By Him in Whose Hands my life is, none of you will have faith till he loves me more than his father and his children."</li>
</ul>`,
    summaryMessage: "Nabi Kareem (ﷺ) se muhabbat aur unki sunnat ki pairwi hamari zindagi mein dunya ke tamam rishton se aage honi chahiye.",
    summaryMessageEnglish: "Devotion to the Prophet ﷺ and adherence to his ethical path must take spiritual precedence over worldly attachments."
  },
  {
    globalNum: 15,
    narrator: "Narrated Anas (رضي الله عنه):",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    hinglishText: `<p>Nabi (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Tum mein se koi shakhs us waqt tak kamil imaan wala nahi ho sakta jab tak ke main uske nazdeek uske walid (father), uski aulaad (children) aur tamam insaanon se zyada azeez na ho jaaun."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "None of you will have faith till he loves me more than his father, his children and all mankind."</li>
</ul>`,
    summaryMessage: "Sacchi muhabbat yeh hai ke jab Nabi ﷺ ka hukum samne aaye toh insaan apni khwahishat aur logon ki baaton ko peeche chhod de.",
    summaryMessageEnglish: "Supreme love for the Prophet ﷺ manifests when his guidance is preferred above societal approval and personal inclinations."
  },
  {
    globalNum: 16,
    narrator: "Narrated Anas (رضي الله عنه):",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    hinglishText: `<p>Nabi (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Jis shakhs mein yeh teen (3) baatein hongi, woh imaan ki mithaas (sweetness of faith) ko mehsoos karega:"</li>
  <li><strong>1:</strong> "Allah aur Uska Rasool (ﷺ) uske nazdeek baaqi sab cheezon se zyada mehboob hon."</li>
  <li><strong>2:</strong> "Woh kisi insaan se muhabbat kare toh sirf aur sirf Allah ke liye kare."</li>
  <li><strong>3:</strong> "Aur woh kufr (disbelief) mein wapas lautne ko itna bura samjhe jaise aag mein dale jaane ko na-pasand karta hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Whoever possesses the following three qualities will taste the sweetness of faith:"</li>
  <li><strong>1:</strong> "The one to whom Allah and His Messenger (ﷺ) become dearer than anything else."</li>
  <li><strong>2:</strong> "Who loves a person and he loves him only for Allah's sake."</li>
  <li><strong>3:</strong> "And who hates to revert to disbelief as he hates to be thrown into the fire."</li>
</ul>`,
    summaryMessage: "Imaan ki roohani khushi unhe naseeb hoti hai jinki muhabbat aur dosti ka mayaar sirf Allah ki raza hoti hai.",
    summaryMessageEnglish: "Spiritual delight is experienced when love for Allah and His Messenger ﷺ reigns supreme and relationships are anchored in righteousness."
  },
  {
    globalNum: 17,
    narrator: "Narrated Anas (رضي الله عنه):",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    hinglishText: `<p>Nabi (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Imaan ki nishani (sign of faith) Ansar (Madina ke madadgaar Sahaba) se muhabbat karna hai, aur nifaaq (hypocrisy / dogla-pan) ki nishani Ansar se bughz (hatred / animosity) rakhna hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Love for the Ansar is a sign of faith and hatred for the Ansar is a sign of hypocrisy."</li>
</ul>`,
    summaryMessage: "Deen-e-Islam ki khatir qurbani dene wale mukhlis sahaba (jaise Ansar) se muhabbat rakhna sacche imaan ki daleel hai.",
    summaryMessageEnglish: "Honoring those who sacrificed and sheltered the early believers is an integral reflection of sincere faith."
  }
];

function autoFormatHadith(engH, araH) {
  const text = engH.text;
  let narrator = "Narrated:";
  let body = text;

  const colonIdx = text.indexOf(":");
  if (colonIdx !== -1 && colonIdx < 120) {
    narrator = text.substring(0, colonIdx).trim() + ":";
    body = text.substring(colonIdx + 1).trim();
  }

  // Split into paragraphs / bullet sentences if quotes exist
  const englishText = `<p>${body}</p>`;
  const hinglishText = `<p>${body}</p>`;

  return {
    narrator,
    narratorEnglish: narrator,
    hinglishText,
    englishText,
    summaryMessage: "Is hadith se humein Imaan aur achhe aamaal (righteous deeds) par saabit-qadam rehne ki hidayat milti hai.",
    summaryMessageEnglish: "This hadith provides essential guidance on holding firm to sincere faith and moral uprightness in daily life."
  };
}

// Assemble all 51 Hadiths
const allHadiths = [];

for (let i = 0; i < b2Eng.length; i++) {
  const engH = b2Eng[i];
  const araH = b2Ara[i];
  const custom = hadithsData.find((h) => h.globalNum === engH.hadithnumber);

  let chapterNum = 1;
  for (const ch of chapters) {
    if (ch.hadithNums.includes(engH.hadithnumber)) {
      chapterNum = ch.num;
      break;
    }
  }

  const formatted = custom || autoFormatHadith(engH, araH);

  allHadiths.push({
    id: i + 1,
    globalNum: engH.hadithnumber,
    chapterNum,
    narrator: formatted.narrator,
    narratorEnglish: formatted.narratorEnglish,
    arabicText: araH.text,
    hinglishText: formatted.hinglishText,
    englishText: formatted.englishText,
    summaryMessage: formatted.summaryMessage,
    summaryMessageEnglish: formatted.summaryMessageEnglish,
    reference: `Sahih al-Bukhari ${engH.hadithnumber}`,
    inBookRef: `Book 2, Hadith ${i + 1}`,
    uscMsaRef: `Vol. 1, Book 2, Hadith ${i + 1}`,
  });
}

// Write book-2.json
const book2Data = {
  bookNum: 2,
  title: "Belief",
  arabicTitle: "كتاب الإيمان",
  hinglishTitle: "Imaan Kya Hai (Faith / Belief)",
  chapters,
  hadiths: allHadiths,
};

fs.writeFileSync(
  "data/bukhari/book-2.json",
  JSON.stringify(book2Data, null, 2),
  "utf8"
);

console.log("Successfully generated data/bukhari/book-2.json!");
console.log(`Chapters: ${chapters.length}, Hadiths: ${allHadiths.length}`);
