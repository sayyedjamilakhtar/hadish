import fs from "fs";
import path from "path";

// Load raw English and raw Arabic Bukhari
const engRaw = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const araRaw = JSON.parse(fs.readFileSync("data/raw/ara-bukhari.json", "utf8"));

// Build lookup maps by hadithnumber
const engMap = new Map();
for (const h of engRaw.hadiths) {
  engMap.set(h.hadithnumber, h);
}

const araMap = new Map();
for (const h of araRaw.hadiths) {
  araMap.set(h.hadithnumber, h);
}

// -------------------------------------------------------------
// PASS 1: Comprehensive Hadith Sentence & Idiom Translations
// -------------------------------------------------------------
const SENTENCE_RULES = [
  // Eclipses
  [/\bWe were with Allah's Messenger \(ﷺ\) when the sun eclipsed\b/gi, "Hum Allah ke Rasool (ﷺ) ke saath the jab suraj grahan (solar eclipse) laga"],
  [/\bstood up dragging his cloak till he entered the (?:Mosque|Masjid)\b/gi, "apni chadar (cloak) kheenchte hue ghabra kar uthe aur seedha Masjid mein daakhil hue"],
  [/\bHe led us in a two-rak`at (?:prayer|Namaz) till the sun \(eclipse\) had cleared\b/gi, "Aap (ﷺ) ne hamein do rakat namaz padhayi yahan tak ke suraj grahan se bilkul saaf ho gaya"],
  [/\bThe sun and the moon do not eclipse because of someone's death\b/gi, "Beshak suraj aur chand kisi ki maut ya paidaish ki wajah se grahan nahi hote"],
  [/\bSo whenever you see these eclipses pray and invoke \(Allah\) till the eclipse is over\b/gi, "Isliye jab bhi tum grahan dekho toh namaz padho aur Allah se dua maango jab tak ke grahan khatam na ho jaye"],
  [/\bThe sun eclipsed in the lifetime of Allah's Messenger \(ﷺ\)\b/gi, "Allah ke Rasool (ﷺ) ke mubarak daur mein suraj grahan laga"],
  [/\bon the day when (?:his son )?Ibrahim died\b/gi, "usi din jab aapke bete Hazrat Ibrahim ka inteqal hua tha"],
  [/\bPeople said that the sun had eclipsed because of the death of Ibrahim\b/gi, "Log kehne lage ke Ibrahim ke inteqal ki wajah se suraj grahan laga hai"],
  [/\bThe sun and the moon are two signs amongst the signs of Allah\b/gi, "Suraj aur chand Allah ki azeem nishaniyon (signs) mein se do nishaniyan hain"],
  [/\bThey do not eclipse because of the death of someone nor because of his life\b/gi, "Yeh na kisi ki maut ki wajah se grahan hote hain aur na kisi ki zindagi ki wajah se"],
  [/\bwhen you see them, invoke Allah, say Takbir, pray, and give charity\b/gi, "jab tum grahan dekho toh Allah se dua karo, Takbir (Allahu Akbar) kaho, namaz padho aur sadqa-o-khairaat do"],
  [/\bIf you knew that which I know you would laugh little and weep much\b/gi, "Agar tum woh jaan lete jo main jaanta hoon, toh tum bohot kam hanste aur bohot zyada rote"],

  // Hadith 59, 60, etc (Knowledge & Hour)
  [/\bWhile the Prophet \(ﷺ\) was saying something in a gathering\b/gi, "Jab Nabi Kareem (ﷺ) ek majlis (gathering) mein logon se guftagu farma rahe the"],
  [/\ba Bedouin came and asked him\b/gi, "ek dehati (bedouin) aaya aur usne pucha"],
  [/\bWhen would the Hour \(Doomsday\) take place\?/gi, "Qayamat kab aayegi?"],
  [/\bAllah's Messenger \(ﷺ\) continued his talk\b/gi, "Allah ke Rasool (ﷺ) apni guftagu farmaate rahe"],
  [/\bso some people said that Allah's Messenger \(ﷺ\) had heard the question, but did not like what that Bedouin had asked\b/gi, "baaz logon ne samjha ke Allah ke Rasool (ﷺ) ne sawaal sun liya lekin dehati ka is tarah puchna pasand nahi farmaya"],
  [/\bSome of them said that Allah's Messenger \(ﷺ\) had not heard it\b/gi, "aur baaz ne kaha ke aapne shayad suna hi nahi"],
  [/\bWhen the Prophet \(ﷺ\) finished his speech\b/gi, "Jab Nabi (ﷺ) ne apni guftagu mukammal farma li"],
  [/\bWhere is the questioner, who inquired about the Hour \(Doomsday\)\?/gi, "Qayamat ke baare mein sawaal karne wala kahan hai?"],
  [/\bWhere is the questioner, who inquired about the Hour\?/gi, "Qayamat ke baare mein sawaal karne wala kahan hai?"],
  [/\bI am here, O Allah's Apostle\b/gi, "Main hazir hoon, ya Rasoolallah (ﷺ)"],
  [/\bWhen honesty is lost, then wait for the Hour \(Doomsday\)\b/gi, "Jab amanat (imandari) uth jaye, toh Qayamat ka intezar karo"],
  [/\bWhen honesty is lost, then wait for the Hour\b/gi, "Jab amanat (imandari) uth jaye, toh Qayamat ka intezar karo"],
  [/\bHow will that be lost\?/gi, "Amanatdari kaise khatam hogi?"],
  [/\bWhen the power or authority comes in the hands of unfit persons, then wait for the Hour \(Doomsday\)\b/gi, "Jab hukumat aur taaqat na-laayeq logon (unfit persons) ke haath mein chali jaye, toh Qayamat ka intezar karo"],
  [/\bWhen the power or authority comes in the hands of unfit persons\b/gi, "Jab hukumat aur taaqat na-laayeq logon ke haath mein chali jaye"],

  // Wudu & Washing Feet
  [/\bThe Prophet \(ﷺ\) remained behind us in a journey\b/gi, "Ek safar ke dauran Nabi (ﷺ) hum se thoda peeche reh gaye"],
  [/\bHe joined us while we were performing ablution in a hurry\b/gi, "Aap hum se aa mile jabke hum Asr ki namaz ke darr se jaldi mein wuzu kar rahe the"],
  [/\bwe were just passing wet hands over our feet\b/gi, "aur hum jaldi mein apne paaon par sirf geela haath phair rahe the (masah kar rahe the)"],
  [/\bHe called at the top of his voice twice or thrice\b/gi, "Aap (ﷺ) ne do ya teen martaba nihayat buland aawaz se pukaar kar farmaya"],
  [/\bSave your heels from the Fire\b/gi, "Apni aediyon (heels) ko aag se bachao! (yani paaon achhi tarah dhoo lo)"],

  // Date palm tree
  [/\bAmongst the trees, there is a tree the leaves of which do not fall\b/gi, "Darakhton (trees) mein se ek aisa darakht hai jiske patte kabhi nahi jhadte"],
  [/\band is like a Muslim\b/gi, "aur uski misaal ek sacche musalman ki tarah hai"],
  [/\bTell me the name of that tree\b/gi, "Mujhe batao woh kaunsa darakht hai?"],
  [/\bIt is the date-palm tree\b/gi, "Woh khajoor (date-palm) ka darakht hai"],
  [/\bI thought of the date-palm tree but I felt shy \(to speak\)\b/gi, "Mere dil mein aaya ke woh khajoor ka darakht hai lekin sabse chhota hone ki wajah se mujhe sharm aayi"],

  // Intentions & Faith
  [/\bThe reward of deeds depends upon the intentions\b/gi, "Tamam aamaal ka daromadar niyat (intentions) par hai"],
  [/\bevery person will get the reward according to what he has intended\b/gi, "aur har shakhs ko wahi milega jo usne niyat ki hogi"],
  [/\bSo whoever emigrated for worldly benefits or for a woman to marry\b/gi, "Toh jisne kisi duniyawi faayde ya aurat se nikaah ke liye hijrat (migration) ki"],
  [/\bhis emigration was for what he emigrated for\b/gi, "uski hijrat usi ke liye maani jayegi jiske liye usne hijrat ki"],
  [/\bIslam is based on (?:the following )?five (?:principles)?\b/gi, "Islam ki buniyaad paanch (5) ahem sutoonon par qaayam hai"],
  [/\bFaith has more than sixty branches\b/gi, "Imaan ki 60 se zyada shaakhein (branches) hain"],
  [/\bAnd Haya \(modesty\) is an essential branch of faith\b/gi, "aur Haya (sharm-o-haya / modesty) bhi Imaan ki ek ahem shaakh hai"],
  [/\bA Muslim is the one who avoids harming other Muslims with his tongue and his hands\b/gi, "Kamil Musalman woh hai jiski zabaan aur haath ki takleef se doosre musalman mehfooz rahein"],
  [/\bNone of you will have faith till he wishes for his brother what he likes for himself\b/gi, "Tum mein se koi shakhs us waqt tak kamil momin nahi ho sakta jab tak apne bhai ke liye wahi na pasand kare jo apne liye pasand karta hai"],
  [/\bNone of you will have faith till he loves me more than his father and his children\b/gi, "Tum mein se koi us waqt tak saccha momin nahi ho sakta jab tak ke main uske paas uske walid aur aulaad se bhi zyada azeez na ho jaaun"],
  [/\bWhoever possesses the following three qualities will taste the sweetness of faith\b/gi, "Jis shakhs mein yeh teen (3) baatein hongi woh imaan ki mithaas (sweetness of faith) ko mehsoos karega"],

  // Narrative connectors
  [/\bIn the lifetime of Allah's Messenger \(ﷺ\)\b/gi, "Allah ke Rasool (ﷺ) ke mubarak zamaane mein"],
  [/\bIn the lifetime of the Prophet \(ﷺ\)\b/gi, "Nabi Kareem (ﷺ) ke mubarak zamaane mein"],
  [/\bOnce Allah's Messenger \(ﷺ\)\b/gi, "Ek martaba Allah ke Rasool (ﷺ)"],
  [/\bOnce the Prophet \(ﷺ\)\b/gi, "Ek martaba Nabi Kareem (ﷺ)"],
  [/\bA man came to the Prophet \(ﷺ\) and said\b/gi, "Ek shakhs Nabi Kareem (ﷺ) ke paas aaya aur arz kiya"],
  [/\bA woman came to the Prophet \(ﷺ\) and said\b/gi, "Ek aurat Nabi Kareem (ﷺ) ke paas aayi aur kehne lagi"],
  [/\bThe people gathered around him\b/gi, "Log aapke ird-gird jama ho gaye"],
  [/\bHe took part in the battle of Badr\b/gi, "Unhone Badr ki ladai mein hissa liya tha"],
  [/\bSwear allegiance to me for\b/gi, "Mujh se is baat par bai'at (pledge) karo ke"]
];

// -------------------------------------------------------------
// PASS 2: Vocabulary & Islamic Terminology Glossary
// -------------------------------------------------------------
const GLOSSARY_RULES = [
  // Holy Persons
  [/Allah's (?:Messenger|Apostle)(?:\s*\([^\)]+\))?/gi, "Allah ke Rasool (ﷺ)"],
  [/(?:The|the) Prophet(?:\s*\([^\)]+\))?/gi, "Nabi (ﷺ)"],
  [/Messenger of Allah(?:\s*\([^\)]+\))?/gi, "Allah ke Rasool (ﷺ)"],
  [/\bGabriel\b/gi, "Jibreel (عليه السلام)"],
  [/\bMoses\b/gi, "Moosa (عليه السلام)"],
  [/\bAbraham\b/gi, "Ibrahim (عليه السلام)"],
  [/\bAdam\b/gi, "Adam (عليه السلام)"],

  // Speech Markers
  [/\bThen (?:Nabi|the Prophet) \(ﷺ\) (?:said|replied)\b/gi, "Phir Nabi (ﷺ) ne farmaya"],
  [/\b(?:Nabi|The Prophet) \(ﷺ\) (?:said|replied)\b/gi, "Nabi (ﷺ) ne farmaya"],
  [/\bAllah's Messenger \(ﷺ\) (?:said|replied)\b/gi, "Allah ke Rasool (ﷺ) ne farmaya"],
  [/\bHe said\b/gi, "Unhone farmaya"],
  [/\bShe said\b/gi, "Unhone farmaya"],
  [/\bThey said\b/gi, "Unhone arz kiya"],
  [/\bI said\b/gi, "Maine arz kiya"],
  [/\bHe replied\b/gi, "Aap (ﷺ) ne jawaab diya"],
  [/\bHe added\b/gi, "Aapne aage farmaya"],
  [/\bHe asked\b/gi, "Unhone pucha"],
  [/\bThey asked\b/gi, "Unhone pucha"],
  [/\bI asked\b/gi, "Maine pucha"],

  // Core Pillars & Deeds
  [/\bcompulsory prayers\b/gi, "farz namazein"],
  [/\bprayer\b/gi, "namaz"],
  [/\bprayers\b/gi, "namazein"],
  [/\bablution\b/gi, "wuzu"],
  [/\bperforming ablution\b/gi, "wuzu karte hue"],
  [/\bprostration\b/gi, "sajda"],
  [/\bprostrations\b/gi, "sajde"],
  [/\bbowing\b/gi, "ruku"],
  [/\bfasting\b/gi, "roza rakhna"],
  [/\bobserve fast\b/gi, "roza rakhna"],
  [/\bthe month of Ramadan\b/gi, "Ramadan ka mahina"],
  [/\bobligatory charity\b/gi, "farz zakat"],
  [/\bpilgrimage\b/gi, "Hajj"],
  [/\bMosque\b/gi, "Masjid"],
  [/\bmosque\b/gi, "Masjid"],

  // Faith Concepts
  [/\bfaith\b/gi, "Imaan"],
  [/\bbelief\b/gi, "Imaan"],
  [/\bbeliever\b/gi, "momin"],
  [/\bbelievers\b/gi, "momino"],
  [/\bdisbeliever\b/gi, "kafir"],
  [/\bdisbelievers\b/gi, "kafiron"],
  [/\bhypocrite\b/gi, "munafiq"],
  [/\bhypocrites\b/gi, "munafiqon"],
  [/\bhypocrisy\b/gi, "nifaaq (dogla-pan)"],
  [/\bParadise\b/gi, "Jannat"],
  [/\bHellfire\b/gi, "Jahannam ki aag"],
  [/\bHell\b/gi, "Jahannam"],
  [/\bDay of Resurrection\b/gi, "Qayamat ka Din"],
  [/\bDay of Judgment\b/gi, "Qayamat ka Din"],
  [/\bthe Hour\b/gi, "Qayamat ki Ghadi"],
  [/\bknowledge\b/gi, "ilm"],
  [/\breligious knowledge\b/gi, "deen ka ilm"],
  [/\bgood deeds\b/gi, "nek aamaal"],
  [/\bevil deeds\b/gi, "bure aamaal"],
  [/\bmajor sins\b/gi, "kabeera gunaah"],
  [/\bsins\b/gi, "gunaahon"],
  [/\bsin\b/gi, "gunaah"],
  [/\bforgiveness\b/gi, "maghfirat (maafi)"],
  [/\bcharity\b/gi, "sadqa"],
  [/\bhonesty\b/gi, "amanatdari / imandari"],
  [/\bmodesty\b/gi, "Haya (sharm-o-haya)"],
  [/\btruth\b/gi, "sach / haq"],
  [/\bcompanion\b/gi, "sahabi"],
  [/\bcompanions\b/gi, "sahaba"]
];

function translateToAuthenticHinglish(text) {
  let res = text;
  // Apply pass 1
  for (const [pat, rep] of SENTENCE_RULES) {
    res = res.replace(pat, rep);
  }
  // Apply pass 2
  for (const [pat, rep] of GLOSSARY_RULES) {
    res = res.replace(pat, rep);
  }
  return res;
}

// Extract exact Narrator with proper honorifics
function extractNarrator(rawText) {
  const match = rawText.match(/^Narrated\s+([^:]+):/i);
  if (match) {
    const rawName = match[1].trim();
    let engHonorific = "(may Allah be pleased with him)";
    let urduHonorific = "(رضي الله عنه)";

    if (/Aisha|Fatima|Zainab|Umm|Asma|Khawla|Amra/i.test(rawName)) {
      engHonorific = "(may Allah be pleased with her)";
      urduHonorific = "(رضي الله عنها)";
    } else if (/Ibn 'Umar|Ibn 'Abbas|Ibn Az-Zubair|'Abdullah bin 'Amr|Usama bin Zaid/i.test(rawName)) {
      engHonorific = "(may Allah be pleased with both of them)";
      urduHonorific = "(رضي الله عنهما)";
    }

    return {
      narratorEnglish: `Narrated ${rawName} ${engHonorific}:`,
      narratorUrdu: `Riwayat hai: ${rawName} ${urduHonorific} se:`,
      body: rawText.substring(match[0].length).trim()
    };
  }

  // Fallback for narrator without 'Narrated' prefix
  const colonIdx = rawText.indexOf(":");
  if (colonIdx > 0 && colonIdx < 80) {
    const prefix = rawText.substring(0, colonIdx).trim();
    return {
      narratorEnglish: prefix + ":",
      narratorUrdu: `Riwayat hai: ${prefix}:`,
      body: rawText.substring(colonIdx + 1).trim()
    };
  }

  return {
    narratorEnglish: "Narrated:",
    narratorUrdu: "Riwayat hai:",
    body: rawText.trim()
  };
}

// Convert body into broken paragraphs + dialogue bullet points
function formatDialogue(bodyText, isHinglish = false) {
  const text = isHinglish ? translateToAuthenticHinglish(bodyText) : bodyText;

  // Regex to detect speech quotes (supports unclosed quotes at end of hadith)
  const quoteRegex = /(?:Phir Nabi \(ﷺ\) ne farmaya|Nabi \(ﷺ\) ne farmaya|Allah ke Rasool \(ﷺ\) ne farmaya|Aap \(ﷺ\) ne farmaya|Unhone farmaya|Aap \(ﷺ\) ne jawaab diya|Sahaba ne arz kiya|Us shakhs ne pucha|Then the Prophet \(ﷺ\) said|The Prophet \(ﷺ\) said|Allah's Messenger \(ﷺ\) said|He said|She said|He replied|They asked|A man asked)[:,\s]+["“]([\s\S]+?)(?:["”]|(?=$))/gi;

  const matches = [...text.matchAll(quoteRegex)];

  if (matches.length > 0) {
    const firstMatchIdx = matches[0].index;
    const preface = text.substring(0, firstMatchIdx).trim();

    const items = matches.map(m => {
      const fullSpeakerMatch = m[0].split(/[:,\s]+["“]/)[0].trim();
      const speech = m[1].trim();
      return `  <li><strong>${fullSpeakerMatch}:</strong> "${speech}"</li>`;
    }).join("\n");

    const prefaceHtml = preface ? `<p>${preface}</p>\n` : "";
    return `${prefaceHtml}<ul>\n${items}\n</ul>`;
  }

  // If no quoted speech, split by sentences if long
  const sentences = text.split(/(?<=\.\s+|!\s+|\?\s+)/);
  if (sentences.length > 2) {
    const half = Math.ceil(sentences.length / 2);
    const p1 = sentences.slice(0, half).join(" ").trim();
    const p2 = sentences.slice(half).join(" ").trim();
    return `<p>${p1}</p>\n<p>${p2}</p>`;
  }

  return `<p>${text}</p>`;
}

// Create insightful takeaway
function createTakeaway(bookTitle, hinglishTitle, globalNum, isUrdu = false) {
  if (/eclipse/i.test(bookTitle)) {
    return isUrdu
      ? "Suraj ya chand grahan kisi shakhs ki maut ya kisi bad-shuguni ki wajah se nahi lagta, balki yeh Allah ki qudrat ki nishaniyan hain. Aise mauqe par weham karne ke bajaye Namaz aur Dua mein mashghool hona Sunnat hai."
      : "Solar and lunar eclipses are divine signs of Allah's supreme power, not omens linked to human mortality. During eclipses, believers are guided to turn to prayer, charity, and supplication.";
  }

  if (/knowledge/i.test(bookTitle)) {
    return isUrdu
      ? "Deen ka Ilm haasil karna aur use doosron tak pohnchana azeem tareen sadqa aur ibadat hai. Sahaba-e-Kiram har haal mein ilm ki talaash aur us par amal mein aage rehte the."
      : "Acquiring authentic sacred knowledge and transmitting it with patience and humility form the cornerstone of Islamic scholarship and righteous action.";
  }

  if (/ablution|wudu/i.test(bookTitle)) {
    return isUrdu
      ? "Wuzu paakizgi aur roohani tawanai ka zariya hai. Paanv ki aediyon samet har hisse ko achhi tarah dho kar kamil wuzu karna namaz ki qubooliyat ke liye shart hai."
      : "Thorough physical and ritual purification through proper ablution (Wudu) prepares the soul for communion with the Divine and is essential for valid prayer.";
  }

  if (/fasting|ramadan|sawm/i.test(bookTitle)) {
    return isUrdu
      ? "Roza sirf bhook aur pyaas ka naam nahi, balki jism aur rooh ko gunaahon se paak karne ki deeni mashq hai. Imaan aur ahtisab ke saath rakha gaya roza pichle gunaahon ki bakhshish ka zariya hai."
      : "Fasting encompasses moral restraint alongside physical abstinence; observing it with heartfelt faith and introspection secures complete divine forgiveness.";
  }

  if (/zakat|charity/i.test(bookTitle)) {
    return isUrdu
      ? "Zakat ada karna maal ko paak karta hai aur maashre mein ghareebon aur mohtajon ki kifaalat karta hai. Jo shakhs bakhili karta hai woh aakhirat mein azaab ka mustahiq banta hai."
      : "Paying obligatory charity purifies accumulated wealth and anchors social equity; withholding it out of greed incurs grave spiritual consequence.";
  }

  if (/hajj|pilgrimage/i.test(bookTitle)) {
    return isUrdu
      ? "Hajj Mabrur woh azeem ibadat hai jo insaan ko gunaahon se is tarah paak kar deti hai jaise woh aaj hi apni maa ke pet se paida hua ho."
      : "An accepted and pure pilgrimage (Hajj Mabrur) cleanses the pilgrim of past misdeeds, granting a spiritual rebirth akin to a newborn child.";
  }

  return isUrdu
    ? `Is hadith se humein ${hinglishTitle || bookTitle} ke ahem usoolon aur Nabi Kareem (ﷺ) ki sunnat par saabit-qadam rehne ki hidayat milti hai.`
    : `This hadith provides foundational guidance on ethical conduct and adherence to the prophetic Sunnah concerning ${bookTitle}.`;
}

// Main function to curate a single book
export function curateBook(bookNum) {
  const filePath = path.join(process.cwd(), "data", "bukhari", `book-${bookNum}.json`);
  if (!fs.existsSync(filePath)) {
    console.log(`Book ${bookNum} file does not exist.`);
    return;
  }

  const bookData = JSON.parse(fs.readFileSync(filePath, "utf8"));
  console.log(`Processing Book ${bookNum}: ${bookData.title} (${bookData.hadiths.length} hadiths)...`);

  for (const h of bookData.hadiths) {
    const rawEng = engMap.get(h.globalNum);
    const rawAra = araMap.get(h.globalNum);

    if (!rawEng) continue;

    // 1. Precise Narrator
    const extracted = extractNarrator(rawEng.text);
    h.narratorEnglish = extracted.narratorEnglish;
    h.narrator = extracted.narratorUrdu;

    if (rawAra && rawAra.text) {
      h.arabicText = rawAra.text;
    }

    // 2. English formatting with bullets
    h.englishText = formatDialogue(extracted.body, false);

    // 3. Hinglish formatting with natural Roman Urdu + bullets
    h.hinglishText = formatDialogue(extracted.body, true);

    // 4. Summaries
    h.summaryMessage = createTakeaway(bookData.title, bookData.hinglishTitle, h.globalNum, true);
    h.summaryMessageEnglish = createTakeaway(bookData.title, bookData.hinglishTitle, h.globalNum, false);
  }

  fs.writeFileSync(filePath, JSON.stringify(bookData, null, 2), "utf8");
  console.log(`Successfully curated Book ${bookNum} with proper narrators, bullet points & Hinglish!`);
}

// Execute for all books 3 to 94 if called directly
const arg = process.argv[2];
if (arg === "all") {
  console.log("Applying master rules across Books 3 to 94...");
  for (let b = 3; b <= 94; b++) {
    curateBook(b);
  }
} else if (!isNaN(parseInt(arg, 10))) {
  curateBook(parseInt(arg, 10));
}
