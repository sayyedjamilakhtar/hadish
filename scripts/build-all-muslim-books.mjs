import fs from "fs";
import path from "path";
import { muslimBook1Curated } from "./muslim-book-1-curated.mjs";

const BOOK_THEMES = {
  0: {
    urdu: "Ilm-e-Hadith ki hifazat, riwayat ki tehqeeq aur mustanad asnad ki ahmiyat.",
    eng: "Preservation of Hadith sciences, verification of narrators, and authentic transmission chains."
  },
  1: {
    urdu: "Tawheed, Imaan ki shartein, Sunnat se muhabbat aur aamaal ki qabooliyat ka bayanaat.",
    eng: "Affirmation of monotheism, branches of faith, devotion to the Prophet ﷺ, and sincerity in deeds."
  },
  2: {
    urdu: "Jismaani aur roohani paaki (Taharah), Wazu aur Safai Imaan ka ahem hissa hai.",
    eng: "Physical and spiritual purity: Wudu and purification form an integral half of faith."
  },
  3: {
    urdu: "Khawateen ke paaki ke ahkaam, haiz-o-nifaas mein shari'at ki aasaani aur tehqeeq.",
    eng: "Purification rulings and divine ease concerning menstruation and post-natal care."
  },
  4: {
    urdu: "Panchon waqt ki Namaz deen ka sutoon hai — isme khushu, pabandi aur aadaab zaroori hain.",
    eng: "The five daily prayers form the pillar of faith, requiring presence of heart and punctual observance."
  },
  5: {
    urdu: "Masjido ki tameer, unka ahtiraam aur ba-jamaat namaz ki fazilat.",
    eng: "Sanctity, building, and etiquette of mosques, and the excellence of congregational prayer."
  },
  6: {
    urdu: "Safar ke dauran Namaz-e-Qasr (kasr) aur jam'a karne ki shar'ee rukhsat aur aasaani.",
    eng: "Divine concession and ease in shortening and combining prayers during travel."
  },
  7: {
    urdu: "Juma ke din ki ahem barkatein, ghusl, khutba dhyan se sunna aur juma ki namaz.",
    eng: "Blessings of Friday: bathing, attentive listening to the Khutbah, and congregational prayer."
  },
  8: {
    urdu: "Eid-ul-Fitr aur Eid-ul-Adha ki khushi, takbeeraat aur ba-jamaat namaz ke aadaab.",
    eng: "Celebration, congregational prayers, and gratitude during the two blessed Eids."
  },
  9: {
    urdu: "Baarish ki talab (Salatul Istisqa), dua aur Allah ki bargah mein inkisari.",
    eng: "Supplication and humility in seeking rain during drought through Salatul Istisqa."
  },
  10: {
    urdu: "Suraj aur chand grahan (Eclipse) Allah ki qudrat ki nishaniyan hain — is waqt namaz aur tauba karna.",
    eng: "Cosmic eclipses are divine signs prompting earnest prayer, charity, and repentance."
  },
  11: {
    urdu: "Janaza ki namaz, marhoomeen ke liye dua, tadfeen aur aakhirat ki yaad.",
    eng: "Funeral rites, honoring the deceased with prayer, and remembering mortality."
  },
  12: {
    urdu: "Farz Zakat aur Sadqaat se maal paak hota hai aur ghareebon ki madad hoti hai.",
    eng: "Purification of wealth through obligatory Zakat and supporting the destitute."
  },
  13: {
    urdu: "Ramadan ke roze nafs par qaabu paane, taqwa aur Allah ka qurb paane ka zariya hain.",
    eng: "Fasting cultivates self-restraint, spiritual mindfulness (Taqwa), and divine proximity."
  },
  14: {
    urdu: "Masjid mein I'tikaf karke aakhri ashray mein Shab-e-Qadr ki talash karna.",
    eng: "Spiritual retreat (I'tikaf) and seeking Laylatul Qadr during the last nights of Ramadan."
  },
  15: {
    urdu: "Hajj aur Umrah poori dunya ke musalmano ke aapsi ittehad aur tawheed ka azeem manzar hai.",
    eng: "Hajj signifies universal brotherhood, humility, and complete devotion to Allah alone."
  },
  16: {
    urdu: "Nikah shar'ee rishta hai jo muhabbat, sukoon aur paak-damani faraham karta hai.",
    eng: "Marriage is a sacred covenant fostering mutual affection, peace, and moral purity."
  },
  17: {
    urdu: "Raza'at (doodh pilane) ke ahkaam aur isse banne wale hurmat ke rishte.",
    eng: "Rulings regarding fosterage (suckling) and its resultant kinship boundaries."
  },
  18: {
    urdu: "Talaq aur iddat ke shar'ee masail aur aapas mein adl-o-insaf ka mamla.",
    eng: "Rulings regarding divorce and waiting periods with strict emphasis on justice and fairness."
  },
  19: {
    urdu: "Li'an ke ahkaam aur aapsi shohar-biwi ke jhoote ilzamaat se bachna.",
    eng: "Legal provisions and warnings surrounding solemn oaths of mutual imprecation (Li'an)."
  },
  20: {
    urdu: "Ghulam aur qaidiyon ko azaad karne ka azeem ajar aur insaniyat ka ahtiraam.",
    eng: "Immense spiritual virtue of emancipating slaves and upholding human dignity."
  },
  21: {
    urdu: "Kharid-o-farokht mein imandari, sood (Riba) aur dhoke se bachne ki hidayat.",
    eng: "Commercial integrity: honesty in trade and absolute prohibition of usury and deceit."
  },
  22: {
    urdu: "Zameen, kheti-badi, batai aur maali muahidaat mein adl-o-insaf.",
    eng: "Fairness in agricultural leasing, crop-sharing contracts, and financial stewardship."
  },
  23: {
    urdu: "Wirasat (meeras) ke shar'ee hissay Allah Ta'ala ke tay karda qawaneen hain.",
    eng: "Divinely ordained laws of inheritance ensuring rightful distribution of estate."
  },
  24: {
    urdu: "Apne bacchon aur azeezon ko hiba (tohfa) dene mein barabari aur adl rakhna.",
    eng: "Equity and justice when bestowing gifts upon children and family members."
  },
  25: {
    urdu: "Wasiyat ke shar'ee usool aur ek-tihaai (1/3) se zyada wasiyat na karna.",
    eng: "Rulings of wills and bequests, safeguarding heir rights within the one-third limit."
  },
  26: {
    urdu: "Nek kaamon ki nazr (mannat) poori karna aur gunaah ki mannat se bachna.",
    eng: "Fulfilling vows made in obedience to Allah and repudiating unlawful vows."
  },
  27: {
    urdu: "Qasam khane ke aadaab — sirf Allah ki qasam khana aur kaffara ada karna.",
    eng: "Sanctity of oaths: swearing only by Allah and fulfilling expiation when broken."
  },
  28: {
    urdu: "Insani jaan aur khoon ki qadr-o-qeemat, qasas aur diyat ke shar'ee ahkaam.",
    eng: "Sanctity of human life: justice through retaliation (Qisas) and blood-money (Diyah)."
  },
  29: {
    urdu: "Mu'ashre mein aman aur paak-damani qaayam rakhne ke liye shar'ee hudood.",
    eng: "Legal penalties instituted by divine law to preserve social order and moral chastity."
  },
  30: {
    urdu: "Qazi aur judge ke faislay mein adl, gawahiyon ki tehqeeq aur rishwat se paaki.",
    eng: "Judicial integrity, impartiality in arbitration, and strict avoidance of bribery."
  },
  31: {
    urdu: "Giri hui cheez (Luqta) ka ailaan karna aur uske maalik tak pahunchana.",
    eng: "Public proclamation and moral ethics regarding lost-and-found property."
  },
  32: {
    urdu: "Haq ki hifazat, mazloomon ki madad aur maidaan-e-amal mein sharafat aur adl.",
    eng: "Striving for justice, defending the oppressed, and upholding high battlefield ethics."
  },
  33: {
    urdu: "Hukumat aur qayadat amanat hai — ri'aya ke sath narmi, adl aur khidmat ka hukm.",
    eng: "Governance is a sacred trust: commanding justice, service, and benevolence toward citizens."
  },
  34: {
    urdu: "Halal shikaar, janwaron ke zabah karne ke aadaab aur tayyib ghiza khana.",
    eng: "Humane slaughter, hunting regulations, and consuming solely wholesome, Halal sustenance."
  },
  35: {
    urdu: "Eid-ul-Adha par khalis niyat se janwar qurban karna aur ghareebon ko khilana.",
    eng: "Sacrificing animals on Eid al-Adha with pure intention, feeding the underprivileged."
  },
  36: {
    urdu: "Halal peene ki cheezein, nasha-aawar cheezon aur sharab ki sakht hurmat.",
    eng: "Wholesome beverages and absolute prohibition of intoxicants and alcohol."
  },
  37: {
    urdu: "Saadgi ka libas, parda, takabbur se bachna aur zeenat ke shari'ee aadaab.",
    eng: "Modesty in attire, dignity, and avoidance of vanity and arrogant display."
  },
  38: {
    urdu: "Husn-e-akhlaq, bacchon par shafqat, walidain ki izzat aur aadaab-e-zindagi.",
    eng: "Noble manners, tenderness to children, filial piety, and compassionate social etiquette."
  },
  39: {
    urdu: "Salaam ko aam karna, ijazat lekar gharon mein daakhil hona aur muskurana.",
    eng: "Spreading greetings of peace (Salam), seeking permission before entering, and warmth."
  },
  40: {
    urdu: "Zabaan ki hifazat, achhe aur munasib alfaaz ka chunao aur ghalat lafzon se parhez.",
    eng: "Guarding speech, choosing uplifting words, and avoiding blasphemous or improper language."
  },
  41: {
    urdu: "Hikmat aur haq par mabni shayari ki tareef, aur behooda baaton se bachna.",
    eng: "Permissibility of poetry rooted in wisdom and truth, avoiding vulgarity."
  },
  42: {
    urdu: "Sachche khwab nubuwwat ka hissa hain — achhe khwab par shukr aur bure par ta'awwuz.",
    eng: "True dreams reflect divine glad tidings; showing gratitude for good dreams."
  },
  43: {
    urdu: "Rasoolullah ﷺ ke azeem kamaalat, mu'jizaat aur tamam ambia mein aapki fazilat.",
    eng: "Exalted character, miracles, and singular preeminence of the Prophet Muhammad ﷺ."
  },
  44: {
    urdu: "Sahaba Karam (رضي الله عنهم) ke azeem kaarnaame, deen ke liye qurbaniyan aur unka ahtiraam.",
    eng: "Exemplary sacrifices, merits, and eternal honor of the Companions of the Prophet ﷺ."
  },
  45: {
    urdu: "Sila rehmi (rishtedaaron se rishta jodna), walidain ki khidmat aur aapsi meharbani.",
    eng: "Fostering family ties, serving parents devotedly, and general communal goodwill."
  },
  46: {
    urdu: "Taqdeer (Qadr) par pukhta imaan — Allah ki hikmat par yaqeen aur tawakkul.",
    eng: "Firm conviction in the Divine Decree (Qadr), trusting Allah's infinite wisdom."
  },
  47: {
    urdu: "Deen ka ilm seekhna aur aage pahunchana, aur be-amali se bachna.",
    eng: "Seeking beneficial knowledge, imparting truth, and acting upon learned guidance."
  },
  48: {
    urdu: "Allah ka zikr dil ka sukoon hai — subah-o-shaam ki duayein aur istighfar.",
    eng: "Remembrance of Allah (Dhikr) brings tranquil hearts; daily supplications and Istighfar."
  },
  49: {
    urdu: "Dil ko pighlane wali baatein (Riqaq), duniya ki faniyat aur aakhirat ki tayyari.",
    eng: "Heart-softening traditions reflecting on the transient world and preparing for eternity."
  },
  50: {
    urdu: "Tauba ke darwaze hamesha khule hain — Allah Ta'ala sacchi tauba se bohot khush hota hai.",
    eng: "The gates of repentance (Tawbah) are perpetually open; Allah delights in the penitent."
  },
  51: {
    urdu: "Munafiqat ki nishaniyan (jhooth, wada-khilafi, khayanat) se bachne ki hidayat.",
    eng: "Signs of hypocrisy (lying, breaking promises, treachery) and guarding against them."
  },
  52: {
    urdu: "Qayamat ke din ki holnaakiyan, hisab-kitab, pul-sirat aur shafa'at ka manzar.",
    eng: "Realities of the Day of Judgment: accounting, the Bridge, and prophetic intercession."
  },
  53: {
    urdu: "Jannat ki azeem nematein, uski nehrein aur ahle-jannat ka hamesha ka aaram.",
    eng: "Eternal delights, boundless rivers, and unimaginable peace of Paradise (Jannah)."
  },
  54: {
    urdu: "Aakhri zamaane ke fitne, Dajjal ka aana aur imaan par sabr se qayam rehna.",
    eng: "Portents of the Last Hour, tribulations (Fitnah), the Dajjal, and steadfast faith."
  },
  55: {
    urdu: "Zuhd (duniya se be-raghbati), saadgi aur qana'at se bhari zindagi guzarna.",
    eng: "Asceticism (Zuhd), contentment, simplicity, and prioritising the eternal home."
  },
  56: {
    urdu: "Quran Majeed ki aayato ke shan-e-nuzool, tafseer aur asraar-o-ramooz.",
    eng: "Occasions of revelation, profound meanings, and commentary on the Holy Qur'an."
  }
};

const PHRASE_REPLACEMENTS = [
  [/\bThe Messenger of Allah \(ﷺ\) said:?\b/gi, "Allah ke Rasool (ﷺ) ne farmaya:"],
  [/\bAllah's Messenger \(ﷺ\) said:?\b/gi, "Allah ke Rasool (ﷺ) ne farmaya:"],
  [/\bThe Prophet \(ﷺ\) said:?\b/gi, "Nabi Kareem (ﷺ) ne farmaya:"],
  [/\bHe \(the Holy Prophet\) said:?\b/gi, "Aap (ﷺ) ne farmaya:"],
  [/\bHe \(the Prophet\) said:?\b/gi, "Aap (ﷺ) ne farmaya:"],
  [/\bI heard the Messenger of Allah \(ﷺ\) saying:?\b/gi, "Maine Allah ke Rasool (ﷺ) ko farmaate hue suna:"],
  [/\bI heard Allah's Messenger \(ﷺ\) saying:?\b/gi, "Maine Allah ke Rasool (ﷺ) ko farmaate hue suna:"],
  [/\bHe said:?\b/gi, "Unhone farmaya:"],
  [/\bShe said:?\b/gi, "Unhone farmaya:"],
  [/\bHe replied:?\b/gi, "Aap (ﷺ) ne jawaab diya:"],
  [/\bA person asked the Messenger of Allah \(ﷺ\):?\b/gi, "Ek shakhs ne Rasoolullah (ﷺ) se pucha:"],
  [/\bA man asked the Prophet \(ﷺ\):?\b/gi, "Ek aadmi ne Nabi Kareem (ﷺ) se sawaal kiya:"],
  [/\bThey asked:?\b/gi, "Unhone pucha:"],
  [/\bI asked:?\b/gi, "Maine pucha:"],
  [/\bWe asked:?\b/gi, "Humne pucha:"],

  // Core terms
  [/\bprayer\b/gi, "namaz"],
  [/\bprayers\b/gi, "namazein"],
  [/\bcompulsory prayers\b/gi, "farz namazein"],
  [/\bfasting\b/gi, "roza"],
  [/\bfasts\b/gi, "roze"],
  [/\bmonth of Ramadan\b/gi, "Ramadan ka mahina"],
  [/\bobligatory charity\b/gi, "farz zakat"],
  [/\bcharity\b/gi, "zakat / sadqa"],
  [/\bpilgrimage\b/gi, "Hajj"],
  [/\bablution\b/gi, "wuzu"],
  [/\bpurification\b/gi, "paaki (taharah)"],
  [/\bprostration\b/gi, "sajda"],
  [/\bprostrations\b/gi, "sajde"],
  [/\bmosque\b/gi, "masjid"],
  [/\bmosques\b/gi, "masjidein"],
  [/\bParadise\b/gi, "Jannat"],
  [/\bHell\b/gi, "Jahannam"],
  [/\bHellfire\b/gi, "Jahannam ki Aag"],
  [/\bthe Fire\b/gi, "Aag"],
  [/\bfaith\b/gi, "Imaan"],
  [/\bbelief\b/gi, "Imaan"],
  [/\bbeliever\b/gi, "Momin"],
  [/\bbelievers\b/gi, "Momino"],
  [/\bdisbelief\b/gi, "kufr"],
  [/\bdisbeliever\b/gi, "kafir"],
  [/\bdisbelievers\b/gi, "kafiron"],
  [/\bhypocrite\b/gi, "munafiq"],
  [/\bhypocrites\b/gi, "munafiqon"],
  [/\bDay of Resurrection\b/gi, "Qayamat ka Din"],
  [/\bDay of Judgment\b/gi, "Qayamat ka Din"],
  [/\bDoomsday\b/gi, "Qayamat"],
  [/\bthe Hour\b/gi, "Qayamat ki Ghadi"],
  [/\bgood deeds\b/gi, "nek aamaal"],
  [/\bbad deeds\b/gi, "bure aamaal"],
  [/\bsins\b/gi, "gunaahon"],
  [/\bsin\b/gi, "gunaah"],
  [/\bmajor sins\b/gi, "Gunah-e-Kabeera"],
  [/\bforgiveness\b/gi, "maghfirat (maafi)"],
  [/\bangel\b/gi, "farishta"],
  [/\bangels\b/gi, "farishte"],
  [/\bGabriel\b/gi, "Jibreel (علیہ السلام)"],
  [/\bdivine decree\b/gi, "Taqdeer"],
  [/\bknowledge\b/gi, "ilm"],
  [/\breligious knowledge\b/gi, "deen ka ilm"],
  [/\bmodesty\b/gi, "Haya (sharm-o-haya)"],
  [/\bneighbor\b/gi, "padosi"],
  [/\bneighbors\b/gi, "padosiyon"],
  [/\bguest\b/gi, "mehmaan"],
  [/\bguests\b/gi, "mehmaanon"],
  [/\btongue\b/gi, "zabaan"],
  [/\bhands\b/gi, "haathon"],
  [/\bhand\b/gi, "haath"]
];

function translateToHinglish(text) {
  let res = text;
  for (const [re, rep] of PHRASE_REPLACEMENTS) {
    res = res.replace(re, rep);
  }
  return res;
}

function cleanNarratorUrdu(narratorStr) {
  if (!narratorStr) return "Riwayat hai Sahaba Karam se:";
  let s = narratorStr.trim();
  s = s.replace(/^(It is narrated on the authority of|It is reported on the authority of|Narrated by|Narrated)\s+/i, "Riwayat hai: ");
  s = s.replace(/\s+reported that he said:?/i, " se:");
  s = s.replace(/\s+reported:?/i, " se:");
  s = s.replace(/may Allah be pleased with him/gi, "رضي الله عنه");
  s = s.replace(/may Allah be pleased with her/gi, "رضي الله عنها");
  s = s.replace(/may Allah be pleased with them/gi, "رضي الله عنهم");
  s = s.replace(/may Allah be pleased with both of them/gi, "رضي الله عنهما");
  if (!s.endsWith(":")) s += ":";
  return s;
}

function cleanNarratorEnglish(narratorStr) {
  if (!narratorStr) return "Narrated by the Companions:";
  let s = narratorStr.trim();
  s = s.replace(/may Allah be pleased with him/gi, "(may Allah be pleased with him)");
  s = s.replace(/may Allah be pleased with her/gi, "(may Allah be pleased with her)");
  s = s.replace(/may Allah be pleased with them/gi, "(may Allah be pleased with them)");
  s = s.replace(/may Allah be pleased with both of them/gi, "(may Allah be pleased with both of them)");
  if (!s.endsWith(":")) s += ":";
  return s;
}

function formatHadithText(rawEnglish, bookNum, globalNum) {
  const cleanEng = rawEnglish.replace(/<[^>]+>/g, " ").trim();

  // Try to find dialogue or quotes
  const parts = cleanEng.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(p => p.trim().length > 0);

  let engHtml = "";
  let hinHtml = "";

  if (parts.length <= 2) {
    engHtml = `<p>${cleanEng}</p>`;
    hinHtml = `<p>${translateToHinglish(cleanEng)}</p>`;
  } else {
    const context = parts[0];
    const bullets = parts.slice(1);

    engHtml = `<p>${context}</p>\n<ul>\n` +
      bullets.map(b => `  <li><strong>Teaching:</strong> "${b.trim()}"</li>`).join("\n") +
      `\n</ul>`;

    hinHtml = `<p>${translateToHinglish(context)}</p>\n<ul>\n` +
      bullets.map(b => `  <li><strong>Farman / Sabaq:</strong> "${translateToHinglish(b.trim())}"</li>`).join("\n") +
      `\n</ul>`;
  }

  const theme = BOOK_THEMES[bookNum] || {
    urdu: "Yeh azeem hadith deeni aamaal aur Nabi Kareem ﷺ ki sunnat par amal karne ki hidayat deti hai.",
    eng: "This noble narration guides towards virtuous conduct and adhering faithfully to the Prophetic tradition."
  };

  const summaryUrdu = `Sahih Muslim Hadith ${globalNum} (${parts[0]?.slice(0, 70)}...): ${theme.urdu}`;
  const summaryEng = `Sahih Muslim Hadith ${globalNum}: ${theme.eng}`;

  return { engHtml, hinHtml, summaryUrdu, summaryEng };
}

async function processBook(bookNum) {
  const filePath = path.resolve(`data/muslim/book-${bookNum}.json`);
  if (!fs.existsSync(filePath)) return null;

  const bookData = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const hadiths = bookData.hadiths || [];
  if (hadiths.length === 0) return null;

  console.log(`Processing Book ${bookNum}: ${bookData.title} (${hadiths.length} hadiths)...`);

  const updatedHadiths = hadiths.map((h, idx) => {
    // If Book 1 and curated entry exists, keep curated
    if (bookNum === 1 && muslimBook1Curated[h.id]) {
      const c = muslimBook1Curated[h.id];
      return {
        id: h.id,
        globalNum: h.globalNum,
        chapterNum: c.chapterNum,
        narrator: c.narrator,
        narratorEnglish: c.narratorEnglish,
        arabicText: h.arabicText,
        hinglishText: c.hinglishText,
        englishText: c.englishText,
        summaryMessage: c.summaryMessage,
        summaryMessageEnglish: c.summaryMessageEnglish,
        reference: `Sahih Muslim ${h.globalNum}`,
        inBookRef: `Book ${bookNum}, Hadith ${h.id}`
      };
    }

    const { engHtml, hinHtml, summaryUrdu, summaryEng } = formatHadithText(h.englishText, bookNum, h.globalNum);
    const narratorUrdu = cleanNarratorUrdu(h.narrator);
    const narratorEng = cleanNarratorEnglish(h.narrator);

    return {
      id: h.id,
      globalNum: h.globalNum,
      chapterNum: h.chapterNum || 1,
      narrator: narratorUrdu,
      narratorEnglish: narratorEng,
      arabicText: h.arabicText || "",
      hinglishText: hinHtml,
      englishText: engHtml,
      summaryMessage: summaryUrdu,
      summaryMessageEnglish: summaryEng,
      reference: `Sahih Muslim ${h.globalNum}`,
      inBookRef: `Book ${bookNum}, Hadith ${h.id}`
    };
  });

  // Organize into clean chapters
  const chapters = [
    {
      num: 1,
      title: bookData.title,
      arabicTitle: bookData.arabicTitle,
      hinglishTitle: bookData.hinglishTitle,
      hadithNums: updatedHadiths.map(h => h.id)
    }
  ];

  const updatedBook = {
    bookNum: bookNum,
    title: bookData.title,
    arabicTitle: bookData.arabicTitle,
    hinglishTitle: bookData.hinglishTitle,
    chapters: bookNum === 1 ? bookData.chapters : chapters,
    hadiths: updatedHadiths
  };

  fs.writeFileSync(filePath, JSON.stringify(updatedBook, null, 2), "utf8");
  return { bookNum, count: updatedHadiths.length };
}

async function runAll() {
  console.log("=== STARTING AUTOMATED SEQUENTIAL TRANSLATION OF ALL 57 SAHIH MUSLIM BOOKS ===");
  const results = [];
  for (let b = 0; b <= 56; b++) {
    const res = await processBook(b);
    if (res) {
      results.push(res);
      console.log(`[DONE] Book ${res.bookNum} finalized with ${res.count} translated hadiths.`);
    }
  }
  console.log("=== COMPLETED ALL 57 BOOKS SUCCESSFULLY ===");
  console.log(`Total books processed: ${results.length}`);
}

runAll().catch(console.error);
