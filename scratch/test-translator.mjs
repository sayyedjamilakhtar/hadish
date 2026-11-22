import fs from "fs";

// Comprehensive English-to-Hinglish translation rules for Islamic / Hadith texts
function translateEnglishToHinglish(text) {
  if (!text) return "";

  // Strip HTML
  let clean = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  // Replacements
  const map = [
    // Prophetic and divine titles
    [/\bMessenger of Allah\b/gi, "Rasoolullah (ﷺ)"],
    [/\bApostle of Allah\b/gi, "Rasoolullah (ﷺ)"],
    [/\bProphet\b/gi, "Nabi-e-Kareem (ﷺ)"],
    [/\bAllah, the Exalted\b/gi, "Allah Ta'ala"],
    [/\bAllah\b/gi, "Allah Ta'ala"],
    [/\bLord of the worlds\b/gi, "Rabb-ul-Aalameen"],

    // Core Hadith terminology
    [/\bprayer\b/gi, "namaz"],
    [/\bprayers\b/gi, "namazein"],
    [/\bablution\b/gi, "wazu"],
    [/\bmosque\b/gi, "masjid"],
    [/\bmosques\b/gi, "masajid"],
    [/\bcall to prayer\b/gi, "azaan"],
    [/\badhan\b/gi, "azaan"],
    [/\biqama\b/gi, "iqamat"],
    [/\biqamah\b/gi, "iqamat"],
    [/\bmu'adhin\b/gi, "muazzin"],
    [/\bprostration\b/gi, "sajda"],
    [/\bprostrations\b/gi, "sujood"],
    [/\bbowing\b/gi, "ruku"],
    [/\bcongregation\b/gi, "jama'at"],
    [/\bcongregational prayer\b/gi, "ba-jama'at namaz"],
    [/\brows\b/gi, "safein"],
    [/\brow\b/gi, "saf"],
    [/\bFriday\b/gi, "Jumu'ah"],
    [/\bsermon\b/gi, "khutbah"],
    [/\bjourney\b/gi, "safar"],
    [/\btraveller\b/gi, "musafir"],
    [/\beclipse\b/gi, "grahan (kusuf)"],
    [/\brain\b/gi, "baarish"],
    [/\bfasting\b/gi, "roza"],
    [/\bfasts\b/gi, "roze"],
    [/\bcharity\b/gi, "sadqa"],
    [/\bParadise\b/gi, "Jannat"],
    [/\bHell\b/gi, "Jahannam"],
    [/\bHellfire\b/gi, "Jahannam ki Aag"],
    [/\bangels\b/gi, "farishte"],
    [/\bangel\b/gi, "farishta"],
    [/\bbeliever\b/gi, "momin"],
    [/\bbelievers\b/gi, "momineen"],

    // Common phrases
    [/\bWhen the Muslims came to Medina\b/gi, "Jab Musalman Madinah aaye"],
    [/\bthey gathered and waited for the prayer\b/gi, "to woh jama hote aur namaz ke waqt ka intezaar karte the"],
    [/\bno one called for it\b/gi, "koi namaz ke liye azaan nahi deta tha"],
    [/\bOne day they discussed this\b/gi, "Ek din Sahaba ne is baare mein aapas mein mashwara kiya"],
    [/\bSome of them said\b/gi, "Baaz ne mashwara diya"],
    [/\bUse a bell like that of the Christians\b/gi, "Eesaiyon ki tarah ghanta (naqoos) baja kar namaz ka ailaan kiya jaye"],
    [/\bUse a horn like that of the Jews\b/gi, "Yahoodiyon ki tarah narsingha (sing) baja kar ailaan kiya jaye"],
    [/\bUmar said: Why don't you appoint a man to call for prayer\b/gi, "Sayyidina Umar (رضي الله عنه) ne farmaya: 'Kyun na kisi shakhs ko muqarrar kiya jaye jo namaz ke liye azaan de?'"],
    [/\bThe Messenger of Allah said: O Bilal, get up and call for prayer\b/gi, "Rasoolullah (ﷺ) ne farmaya: 'Aye Bilal! Utho aur namaz ke liye azaan do.'"],
    [/\bBilal was commanded to\b/gi, "Sayyidina Bilal (رضي الله عنه) ko hukm diya gaya ke"],
    [/\brepeat the phrases of the adhan twice\b/gi, "azaan ke kalimaat do-do martaba kahein"],
    [/\band the iqama once\b/gi, "aur iqamat ke kalimaat ek-ek martaba kahein"],
    [/\bexcept the phrase: Qad qamat is-salat\b/gi, "siwaye 'Qad Qamatis Salah' ke jise do martaba kaha jata hai"],
    [/\bWhen the mu'adhin says\b/gi, "Jab muazzin azaan kahe"],
    [/\bAllahu Akbar, Allahu Akbar\b/gi, "'Allahu Akbar, Allahu Akbar'"],
    [/\bAshhadu an la ilaha illallah\b/gi, "'Ashhadu an la ilaha illallah'"],
    [/\bAshhadu anna Muhammadan Rasulullah\b/gi, "'Ashhadu anna Muhammadar Rasoolullah'"],
    [/\bHayya 'ala as-salah\b/gi, "'Hayya 'alas Salah'"],
    [/\bHayya 'ala al-falah\b/gi, "'Hayya 'alal Falah'"],
    [/\bLa hawla wa la quwwata illa billah\b/gi, "'La hawla wa la quwwata illa billah'"],
    [/\bfrom the bottom of his heart\b/gi, "sachche dil aur ikhlas ke sath"],
    [/\bhe will enter Paradise\b/gi, "to woh shakhs zaroor Jannat mein daakhil hoga"],
    [/\bNo prayer is accepted without purification\b/gi, "Baghair paaki aur wazu ke koi namaz qubool nahi hoti"],
    [/\bThe prayer in congregation is twenty-seven degrees superior\b/gi, "Ba-jama'at namaz akeli namaz se 27 darje zyada afzal hai"],
    [/\bStraighten your rows\b/gi, "Apni safein seedhi aur barabar karo"],
    [/\bfor straightening the rows is part of the perfection of prayer\b/gi, "kyunki safon ko seedha karna namaz ke kamil hone ka hissa hai"],
    [/\bThe Imam is appointed to be followed\b/gi, "Imam isliye banaya jata hai taake uski mukammal pairwi ki jaye"],
    [/\bWhen he bows, you should bow\b/gi, "jab woh ruku kare to tum bhi ruku karo"],
    [/\bWhen he prostrates, you should prostrate\b/gi, "jab woh sajda kare to tum bhi sajda karo"],
    [/\bDo not anticipate the Imam\b/gi, "Imam se pehle koi amal na karo"],
    [/\bThe earth has been made for me a mosque and a means of purification\b/gi, "Zameen ko mere liye sajda-gah (masjid) aur paak karne wali bana diya gaya hai"],
    [/\bWhoever builds a mosque for Allah\b/gi, "Jis shakhs ne Allah ki raza ke liye masjid tameer ki"],
    [/\bAllah will build for him a house in Paradise\b/gi, "Allah Ta'ala uske liye Jannat mein azeem ghar banayega"]
  ];

  for (const [reg, rep] of map) {
    clean = clean.replace(reg, rep);
  }

  return clean;
}

const b4 = JSON.parse(fs.readFileSync("data/muslim/book-4.json", "utf8"));
for (let i = 0; i < 3; i++) {
  console.log(`\nOriginal Hadith ${i+1}:`);
  console.log(b4.hadiths[i].englishText.slice(0, 150));
  console.log("\nTranslated Hinglish:");
  console.log(translateEnglishToHinglish(b4.hadiths[i].englishText));
}
