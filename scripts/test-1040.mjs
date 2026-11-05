import fs from "fs";

// Load raw Bukhari
const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));

// Build comprehensive phrase dictionary
const PHRASE_RULES = [
  // Narrators & blessings
  [/Narrated\s+([^:]+):/gi, "Riwayat hai: $1 (رضي الله عنه) se:"],
  [/\bmay Allah be pleased with him\b/gi, "(رضي الله عنه)"],
  [/\bmay Allah be pleased with her\b/gi, "(رضي الله عنها)"],
  [/\bmay Allah be pleased with both of them\b/gi, "(رضي الله عنهما)"],
  [/\bmay Allah be pleased with them\b/gi, "(رضي الله عنهم)"],
  [/\bAllah's Apostle\b/gi, "Allah ke Rasool (ﷺ)"],
  [/\bAllah's Messenger \(ﷺ\)\b/gi, "Allah ke Rasool (ﷺ)"],
  [/\bThe Prophet \(ﷺ\)\b/gi, "Nabi Kareem (ﷺ)"],
  [/\bthe Prophet \(ﷺ\)\b/gi, "Nabi (ﷺ)"],

  // Eclipse specific (Hadith 1040 etc)
  [/\bWe were with Allah's Messenger \(ﷺ\) when the sun eclipsed\b/gi, "Hum Allah ke Rasool (ﷺ) ke saath the jab suraj grahan (solar eclipse) laga"],
  [/\bstood up dragging his cloak till he entered the Mosque\b/gi, "apni chadar (cloak) kheenchte hue ghabra kar uthe aur seedha Masjid mein daakhil hue"],
  [/\bstood up dragging his cloak till he entered the Masjid\b/gi, "apni chadar kheenchte hue ghabra kar uthe aur seedha Masjid mein daakhil hue"],
  [/\bHe led us in a two-rak`at prayer till the sun \(eclipse\) had cleared\b/gi, "Aap (ﷺ) ne hamein do rakat namaz padhayi yahan tak ke suraj grahan se bilkul saaf ho gaya"],
  [/\bHe led us in a two-rak`at Namaz till the sun \(eclipse\) had cleared\b/gi, "Aap (ﷺ) ne hamein do rakat namaz padhayi yahan tak ke suraj grahan se bilkul saaf ho gaya"],
  [/\bThe sun and the moon do not eclipse because of someone's death\b/gi, "Beshak suraj aur chand kisi ki maut ya paidaish ki wajah se grahan nahi hote"],
  [/\bSo whenever you see these eclipses pray and invoke \(Allah\) till the eclipse is over\b/gi, "Isliye jab bhi tum grahan dekho toh namaz padho aur Allah se dua maango jab tak ke grahan khatam na ho jaye"],
  [/\bSo whenever you see them, pray and invoke Allah until it is cleared\b/gi, "Isliye jab bhi tum grahan dekho, toh namaz padho aur Allah se dua karo jab tak ke grahan khatam na ho jaye"],

  // Speech openers
  [/\bThen Nabi \(ﷺ\) ne farmaya\b/gi, "Phir Nabi (ﷺ) ne farmaya"],
  [/\bThen the Prophet \(ﷺ\) said\b/gi, "Phir Nabi (ﷺ) ne farmaya"],
  [/\bThe Prophet \(ﷺ\) said\b/gi, "Nabi (ﷺ) ne farmaya"],
  [/\bAllah's Messenger \(ﷺ\) said\b/gi, "Allah ke Rasool (ﷺ) ne farmaya"],
  [/\bHe said\b/gi, "Unhone farmaya"],
  [/\bShe said\b/gi, "Unhone farmaya"],
  [/\bHe replied\b/gi, "Aap (ﷺ) ne jawaab diya"],
  [/\bThey said\b/gi, "Unhone arz kiya"],
  [/\bI heard Allah's Messenger \(ﷺ\) saying\b/gi, "Maine Allah ke Rasool (ﷺ) ko farmaate hue suna"],
  [/\bA person asked\b/gi, "Ek shakhs ne sawaal kiya"],
  [/\bA man asked\b/gi, "Ek aadmi ne pucha"],
  [/\bThe people asked\b/gi, "Logon ne pucha"],
  [/\bI asked\b/gi, "Maine pucha"],

  // Core actions & phrases
  [/\bswallowed up\b/gi, "nigal liya"],
  [/\bprostrated\b/gi, "sajda kiya"],
  [/\bbowed\b/gi, "ruku kiya"],
  [/\boffered prayer\b/gi, "namaz ada ki"],
  [/\boffered the prayer\b/gi, "namaz ada ki"],
  [/\bperformed ablution\b/gi, "wuzu kiya"],
  [/\bperforming ablution\b/gi, "wuzu karte hue"],
  [/\bfasting\b/gi, "roza rakhna"],
  [/\bobserve fast\b/gi, "roza rakhna"],
  [/\bgave charity\b/gi, "sadqa diya"],
  [/\bgive charity\b/gi, "sadqa do"],
  [/\bforbidden\b/gi, "haram / mana"],
  [/\blawful\b/gi, "halal / jayez"],
  [/\bunlawful\b/gi, "haram / na-jayez"],
  [/\bbeliever\b/gi, "momin"],
  [/\bbelievers\b/gi, "momino"],
  [/\bdisbeliever\b/gi, "kafir"],
  [/\bdisbelievers\b/gi, "kafiron"],
  [/\bhypocrite\b/gi, "munafiq"],
  [/\bhypocrites\b/gi, "munafiqon"],
  [/\bParadise\b/gi, "Jannat"],
  [/\bHell\b/gi, "Jahannam"],
  [/\bHellfire\b/gi, "Jahannam ki aag"],
  [/\bDay of Resurrection\b/gi, "Qayamat ka Din"],
  [/\bDay of Judgment\b/gi, "Qayamat ka Din"],
  [/\bthe Hour\b/gi, "Qayamat ki Ghadi"],
  [/\bgood deeds\b/gi, "nek aamaal"],
  [/\bevil deeds\b/gi, "bure aamaal"],
  [/\bsins\b/gi, "gunaahon"],
  [/\bsin\b/gi, "gunaah"],
  [/\bforgiveness\b/gi, "maghfirat (maafi)"],
  [/\bmercy\b/gi, "rahmat"],
  [/\bblessings\b/gi, "barkatein"],
  [/\bcurse\b/gi, "la'nat"],
  [/\btruth\b/gi, "sach / haq"],
  [/\blie\b/gi, "jhooth"],
  [/\btold a lie\b/gi, "jhooth bola"],
  [/\btrust\b/gi, "amanat"],
  [/\bbetrayed\b/gi, "khayanat ki"],
  [/\bpromise\b/gi, "wada"],
  [/\bbroke his promise\b/gi, "wada-khilafi ki"]
];

function translateText(text) {
  let res = text;
  for (const [reg, rep] of PHRASE_RULES) {
    res = res.replace(reg, rep);
  }
  return res;
}

// Test on Hadith 1040
const h1040 = eng.hadiths.find(h => h.hadithnumber === 1040);
console.log("Raw 1040:\n", h1040.text);

// Extract narrator
const match = h1040.text.match(/^Narrated\s+([^:]+):/i);
const narratorEng = match ? `Narrated ${match[1].trim()} (may Allah be pleased with him):` : "Narrated:";
const narratorUrdu = match ? `Riwayat hai: ${match[1].trim()} (رضي الله عنه) se:` : "Riwayat hai:";

const bodyEng = h1040.text.substring(match ? match[0].length : 0).trim();

// Format English
console.log("\nNarrator English:", narratorEng);
console.log("Narrator Urdu:", narratorUrdu);

// Format Hinglish
const bodyUrdu = translateText(bodyEng);
console.log("\nTranslated Body:", bodyUrdu);

