import fs from "fs";
import path from "path";

// Load datasets
const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const ara = JSON.parse(fs.readFileSync("data/raw/ara-bukhari.json", "utf8"));
const b4Data = JSON.parse(fs.readFileSync("data/bukhari/book-4.json", "utf8"));

const engMap = new Map();
for (const h of eng.hadiths) {
  engMap.set(h.hadithnumber, h);
}

const araMap = new Map();
for (const h of araRawMap(ara.hadiths)) {
  araMap.set(h.hadithnumber, h);
}

function araRawMap(list) {
  return list;
}

// Comprehensive phrase replacements for Book 4 (Wudu / Ablution)
const WUDU_PHRASES = [
  // Hadith 135
  [/\bThe (?:prayer|namaz) of a person who does Hadath \(passes urine, stool or wind\) is not accepted till he performs the wuzu\b/gi, "Jis shakhs ka wuzu toot jaye (Hadath ho jaye), uski namaz us waqt tak qubool nahi hoti jab tak ke woh dobara wuzu na kar le"],
  [/\bA person from Hadaramout asked Abu Huraira, "What is 'Hadath'\?"\b/gi, "Hadhramaut ke ek shakhs ne Abu Huraira se pucha: 'Aye Abu Huraira! Hadath kya hota hai?'"],
  [/\bAbu Huraira replied, " 'Hadath' means the passing of wind\b/gi, "Abu Huraira (رضي الله عنه) ne jawaab diya: 'Hadath se muraad hawa (gas / wind) ka kharij hona hai'"],
  [/\bThe prayer of a person who does Hadath\b/gi, "Jis shakhs ka wuzu toot jaye uski namaz"],

  // Hadith 136 (Al-Ghurr-ul-Muhajjalun)
  [/\bOnce I went up the roof of the Masjid, along with Abu Huraira\b/gi, "Ek martaba main Hazrat Abu Huraira (رضي الله عنه) ke saath Masjid ki chhat par gaya"],
  [/\bHe performed (?:the )?wuzu and said\b/gi, "Unhone wahan achhi tarah kamil wuzu kiya aur farmaya"],
  [/\bI heard (?:the )?Nabi \(ﷺ\) saying\b/gi, "Maine Nabi Kareem (ﷺ) ko farmaate hue suna hai"],
  [/\bOn the Day of Resurrection, my followers will be called "Al-Ghurr-ul-Muhajjalun" from the trace of ablution\b/gi, "Qayamat ke din meri ummat ko 'Al-Ghurr-ul-Muhajjalun' (chamakte chehre aur roshan haath-paaon wale) pukaara jayega — wuzu ke noorani asraat ki wajah se"],
  [/\bOn the Qayamat ka Din, my followers will be called "Al-Ghurr-ul- Muhajjalun" from the trace of wuzu\b/gi, "Qayamat ke din meri ummat ko 'Al-Ghurr-ul-Muhajjalun' (chamakte chehre aur roshan haath-paaon wale) pukaara jayega — wuzu ke noorani asraat ki wajah se"],
  [/\band whoever can increase the area of his radiance should do so \(i\.e\.\s*by performing wuzu regularly\)\b/gi, "Toh tum mein se jo shakhs apne is noor (radiance) ko badhana chahe, use chahiye ke woh khoob achhi tarah aur aage tak wuzu kare!"],

  // Hadith 137 (Doubts)
  [/\bA person asked the Prophet \(ﷺ\) about one who imagined that he had passed wind during the prayer\b/gi, "Ek shakhs ne Nabi Kareem (ﷺ) se us aadmi ke baare mein pucha jise namaz ke dauran yeh weham aur shubha ho ke uska wuzu toot gaya hai"],
  [/\bHe should not leave (?:his prayer )?unless he hears a sound or smells an odor\b/gi, "Use namaz chhod kar nahi nikalna chahiye jab tak ke woh (hawa nikalne ki) aawaz na sun le ya badbu na mehsoos kar le!"],

  // Hadith 138 (Light wudu)
  [/\bI stayed overnight in the house of my aunt Maymuna\b/gi, "Main (Ibn 'Abbas) ne ek raat apni khala Hazrat Maymuna (رضي الله عنها) ke ghar guzaari"],
  [/\bThe Prophet \(ﷺ\) slept till midnight\b/gi, "Nabi Kareem (ﷺ) aadhi raat tak soye"],
  [/\bHe woke up, rubbed the sleep off his face\b/gi, "Phir aap bedaar hue aur apne haathon se chehre se neend ke asraat ko saaf kiya"],
  [/\bperformed a light wuzu\b/gi, "ek halka phulka wuzu farmaya"],

  // Hadith 141 (Bismillah before intimacy)
  [/\bIf anyone of you on having sexual relations with his wife said\b/gi, "Jab tum mein se koi apni biwi ke paas jaye aur yeh dua padhe"],
  [/\bIn the name of Allah, O Allah! Protect us from Satan and protect whatever You bestow upon us from Satan\b/gi, "'Bismillah! Aye Allah! Humein Shaitan se mehfooz rakh aur jo aulaad Tu humein ata farmaye use bhi Shaitan ke shar se bacha'"],
  [/\band if they are destined to have a child, Satan will never be able to harm him\b/gi, "aur agar unke naseeb mein koi bachha muqaddar hua, toh Shaitan use kabhi koi nuqsaan nahi pohncha sakega"],

  // Hadith 142 (Toilet dua)
  [/\bWhenever the Prophet \(ﷺ\) went to the water-closet, he used to say\b/gi, "Jab bhi Nabi Kareem (ﷺ) bait-ul-khala (toilet) mein daakhil hote, toh yeh dua padhte the"],
  [/\bO Allah, I seek Refuge with You from all offensive and wicked things \(evil deeds and evil spirits\)\b/gi, "'Allahumma inni a'udhu bika minal-khubuthi wal-khaba'ith' (Aye Allah! Main khabees jinnaat aur gandagi se Teri panah maangta hoon)"],

  // Hadith 143 (Ibn Abbas dua)
  [/\bOnce the Prophet \(ﷺ\) went to the water closet and I placed water for his wuzu\b/gi, "Ek martaba Nabi Kareem (ﷺ) bait-ul-khala tashreef le gaye, toh maine wahan aapke wuzu ke liye paani rakh diya"],
  [/\bHe asked, "Who placed this\?"\b/gi, "Aapne pucha: 'Yeh paani kisne rakkha hai?'"],
  [/\bWhen he was informed he said, "O Allah! Bestow on him the knowledge of the Book \(Quran\)"\b/gi, "Jab aapko bataya gaya ke Ibn 'Abbas ne rakkha hai, toh aapne dua di: 'Aye Allah! Ise Deen ki samajh aur Quran ka ilm ata farma!'"],

  // Hadith 144 (Direction in toilet)
  [/\bWhen you go to the privy, neither face the Qibla nor turn your back towards it\b/gi, "Jab tum qaza-e-haajat (toilet) ke liye jao, toh na Ka'bah ki taraf rukh karo aur na uski taraf peeth karo"],

  // Hadith 152 (Uthman's Wudu)
  [/\bHumran, the slave of 'Uthman, said, "I saw 'Uthman bin 'Affan asking for a tumbler of water"\b/gi, "Hazrat 'Uthman ke ghulam Humran bayaan karte hain ke maine Hazrat 'Uthman bin 'Affan ko wuzu ke liye paani mangwate dekha"],
  [/\bHe poured water over his hands and washed them thrice\b/gi, "Unhone apne haathon par paani daala aur unhe teen martaba dhoya"],
  [/\bHe put his right hand into the water container and rinsed his mouth and washed his nose\b/gi, "Phir apna daayan haath bartan mein daal kar kulli ki aur naak mein paani daal kar saaf kiya"],
  [/\bwashed his face thrice\b/gi, "teen martaba chehra dhoya"],
  [/\bwashed his forearms up to the elbows thrice\b/gi, "kohniyon samet haathon ko teen martaba dhoya"],
  [/\bpassed wet hands over his head\b/gi, "apne sar ka masah kiya"],
  [/\bwashed each foot thrice up to the ankles\b/gi, "aur dono paaon ko takhnon (ankles) samet teen teen martaba dhoya"],
  [/\bWhoever performs wuzu like this wuzu of mine and offers two rak`at of prayer without having any worldly thought, all his past sins will be forgiven\b/gi, "Jo shakhs mere is wuzu ki tarah (kamil) wuzu kare aur phir do rakat namaz is tarah padhe ke dil mein koi duniyawi khayaal na laaye, uske pichle tamam gunaah maaf kar diye jayenge!"],

  // Hadith 159 (Wiping socks)
  [/\bI was in the company of the Prophet \(ﷺ\) on a journey\b/gi, "Main ek safar mein Nabi Kareem (ﷺ) ke hum-raah tha"],
  [/\bI bent down to take off his Khuff \(leather socks\)\b/gi, "Maine aapke moze (leather socks / Khuffain) utarne ke liye haath badhaya"],
  [/\bLeave them, for I put them on while in a state of wuzu\b/gi, "Inhein rehne do! Kyunki maine inhein ba-wuzu haalat mein pehna tha"],
  [/\band he passed wet hands over them\b/gi, "aur aapne un par masah (wiping) farmaya"],

  // Standard phrases
  [/\bperformed (?:the )?ablution\b/gi, "wuzu kiya"],
  [/\bperforming (?:the )?ablution\b/gi, "wuzu karte hue"],
  [/\bablution\b/gi, "wuzu"],
  [/\bpassed wet hands over\b/gi, "masah kiya"],
  [/\brinsed his mouth\b/gi, "kulli ki"],
  [/\bwashed his face\b/gi, "chehra dhoya"],
  [/\bwashed his feet\b/gi, "paaon dhoye"],
  [/\bup to the ankles\b/gi, "takhnon tak"],
  [/\bup to the elbows\b/gi, "kohniyon tak"],
  [/\bwithout having any other thoughts\b/gi, "baghair kisi duniyawi khayaal ke"],
  [/\bto the lavatory\b/gi, "bait-ul-khala mein"],
  [/\bwater closet\b/gi, "bait-ul-khala"],
  [/\bcall of nature\b/gi, "qaza-e-haajat"]
];

function translateWuduHinglish(text) {
  let res = text;
  for (const [pat, rep] of WUDU_PHRASES) {
    res = res.replace(pat, rep);
  }

  // Common verbs and pronouns
  res = res
    .replace(/\bThen the Prophet \(ﷺ\) said\b/gi, "Phir Nabi (ﷺ) ne farmaya")
    .replace(/\bThe Prophet \(ﷺ\) said\b/gi, "Nabi (ﷺ) ne farmaya")
    .replace(/\bAllah's Messenger \(ﷺ\) said\b/gi, "Allah ke Rasool (ﷺ) ne farmaya")
    .replace(/\bHe said\b/gi, "Unhone farmaya")
    .replace(/\bShe said\b/gi, "Unhone farmaya")
    .replace(/\bHe replied\b/gi, "Aap (ﷺ) ne jawaab diya")
    .replace(/\bThey said\b/gi, "Unhone arz kiya")
    .replace(/\bI said\b/gi, "Maine arz kiya")
    .replace(/\bI heard\b/gi, "Maine suna")
    .replace(/\bprayer\b/gi, "namaz")
    .replace(/\bprayers\b/gi, "namazein")
    .replace(/\bMosque\b/gi, "Masjid")
    .replace(/\bmosque\b/gi, "Masjid")
    .replace(/\bDay of Resurrection\b/gi, "Qayamat ka Din")
    .replace(/\bParadise\b/gi, "Jannat")
    .replace(/\bHellfire\b/gi, "Jahannam ki aag")
    .replace(/\bgood deeds\b/gi, "nek aamaal")
    .replace(/\bsins\b/gi, "gunaahon")
    .replace(/\bsin\b/gi, "gunaah");

  return res;
}

function extractNarrator(rawText) {
  const match = rawText.match(/^Narrated\s+([^:]+):/i);
  if (match) {
    const rawName = match[1].trim();
    let engHonorific = "(may Allah be pleased with him)";
    let urduHonorific = "(رضي الله عنه)";

    if (/Aisha|Fatima|Zainab|Umm|Asma|Khawla|Amra|Maymuna/i.test(rawName)) {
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

function formatDialogue(bodyText, isHinglish = false) {
  const text = isHinglish ? translateWuduHinglish(bodyText) : bodyText;

  const quoteRegex = /(?:Phir Nabi \(ﷺ\) ne farmaya|Nabi \(ﷺ\) ne farmaya|Allah ke Rasool \(ﷺ\) ne farmaya|Aap \(ﷺ\) ne farmaya|Unhone farmaya|Aap \(ﷺ\) ne jawaab diya|Sahaba ne arz kiya|Us shakhs ne pucha|Abu Huraira \(رضي الله عنه\) ne jawaab diya|Then the Prophet \(ﷺ\) said|The Prophet \(ﷺ\) said|Allah's Messenger \(ﷺ\) said|He said|She said|He replied|They asked|A man asked)[:,\s]+["“]([\s\S]+?)(?:["”]|(?=$))/gi;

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

  const sentences = text.split(/(?<=\.\s+|!\s+|\?\s+)/);
  if (sentences.length > 2) {
    const half = Math.ceil(sentences.length / 2);
    const p1 = sentences.slice(0, half).join(" ").trim();
    const p2 = sentences.slice(half).join(" ").trim();
    return `<p>${p1}</p>\n<p>${p2}</p>`;
  }

  return `<p>${text}</p>`;
}

function getWuduTakeaway(hadithNum, isUrdu = false) {
  if (hadithNum === 135) {
    return isUrdu
      ? "Namaz ki qubooliyat ke liye paakizgi aur wuzu shart-e-awwal hai. Agar namaz ke dauran ya usse pehle wuzu toot jaye toh bila jhijhak wuzu taaza karna chahiye."
      : "Ablution is a mandatory precondition for prayer; no prayer is valid after ritual impurity occurs until fresh ablution is performed.";
  }
  if (hadithNum === 136) {
    return isUrdu
      ? "Wuzu ke paani ka asar Qayamat ke din azeem roohani noor ban kar chamkega. Kamil wuzu karna Nabi ﷺ ki ummat ka sabse azeem imtiyazi nishaan hai."
      : "The traces of thorough ablution will radiate as magnificent divine light on the Day of Resurrection, distinguishing the followers of the Prophet ﷺ.";
  }
  if (hadithNum === 137) {
    return isUrdu
      ? "Deen shubhaat aur waswason par nahi balki yaqeen par mabni hai. Jab tak wuzu tootne ka pukhta yaqeen na ho jaye, mahaz weham ki buniyaad par namaz nahi todni chahiye."
      : "Islam rests upon certainty, not devilish whispers or baseless doubts; prayer should not be interrupted unless one is certain of having invalidated their ablution.";
  }
  if (hadithNum === 142) {
    return isUrdu
      ? "Bait-ul-khala mein dakhil hone se pehle masnoon dua padhna insaan ko shayateen aur gandagi ke shar se Allah ki panah mein deta hai."
      : "Reciting the prophetic supplication before entering the restroom establishes divine protection against spiritual and physical impurities.";
  }
  if (hadithNum === 152) {
    return isUrdu
      ? "Kamil aur masnoon wuzu ke baad do rakat namaz khushoo ke saath ada karna pichle tamam sagheera gunaahon ki bakhshish ka azeem sabab banta hai."
      : "Performing a complete, mindful ablution followed by focused prayer secures complete absolution of prior minor transgressions.";
  }
  if (hadithNum === 159) {
    return isUrdu
      ? "Islam deeni ahkaam mein aasaani paida karta hai — jaise safar aur sardi mein mozun (Khuffain) par masah karne ki rukhsat."
      : "The prophetic dispensation to wipe over leather socks provides practical relief and flexibility without compromising ritual cleanliness.";
  }

  return isUrdu
    ? "Wuzu paakizgi aur roohani tawanai ka zariya hai. Paanv ki aediyon samet har hisse ko achhi tarah dho kar kamil wuzu karna namaz ki qubooliyat ke liye zaroori hai."
    : "Thorough physical and ritual purification through proper ablution (Wudu) prepares the soul for prayer and is essential for divine acceptance.";
}

console.log(`Curating Book 4: Ablutions (Wudu') with ${b4Data.hadiths.length} hadiths...`);

for (const h of b4Data.hadiths) {
  const rawEng = engMap.get(h.globalNum);
  const rawAra = araMap.get(h.globalNum);

  if (!rawEng) continue;

  const extracted = extractNarrator(rawEng.text);
  h.narratorEnglish = extracted.narratorEnglish;
  h.narrator = extracted.narratorUrdu;

  if (rawAra && rawAra.text) {
    h.arabicText = rawAra.text;
  }

  h.englishText = formatDialogue(extracted.body, false);
  h.hinglishText = formatDialogue(extracted.body, true);

  h.summaryMessage = getWuduTakeaway(h.globalNum, true);
  h.summaryMessageEnglish = getWuduTakeaway(h.globalNum, false);
}

fs.writeFileSync("data/bukhari/book-4.json", JSON.stringify(b4Data, null, 2), "utf8");
console.log("Successfully curated data/bukhari/book-4.json with high-standard Hinglish!");

