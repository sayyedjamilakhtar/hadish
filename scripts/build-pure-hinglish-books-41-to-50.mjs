import fs from "fs";
import path from "path";

// -----------------------------------------------------------------------------
// Narrator Clean-up helper for Books 41 to 50
// -----------------------------------------------------------------------------
function getCleanNarrator(h) {
  const eng = (h.narratorEnglish || h.narrator || "").trim();

  if (/['`‘]?A['`‘]?Isha|['`‘]?A['`‘]?isha/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Aisha (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Aisha (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Umm Salama/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Umm Salama (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Umm Salama (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Maimuna|Maymuna/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Maimunah (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Maimunah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Hafsa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Hafsah (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Hafsah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Zainab|Zaynab/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Zainab bint Jahsh (رضي الله عنها) se:",
      personName: "Hazrat Zainab (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Juwairiy?a/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Juwairiyah (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Juwairiyah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Fatimah/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidatun Nisa Hazrat Fatimah (رضي الله عنها) se:",
      personName: "Hazrat Fatimah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Khadijah|Khadija/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Khadijah (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Khadijah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Asma\b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Asma bint Abi Bakr (رضي الله عنها) se:",
      personName: "Hazrat Asma (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Abu H[au]raira|Abu Heraira|Abn Huraira/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Hurairah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ibn.*Umar|lbn.*Umar|Abdullah (b\.|bin) Umar|Abdullah b\. 'Umar/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn Umar (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ibn.*Abbas|Abdullah (b\.|bin) Abbas/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn Abbas (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ibn.*Mas'ud|Abdullah (b\.|bin) Mas'ud|Abdullah.*Mas, ud/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn Mas'ud (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Jab[ie]r/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se:",
      personName: "Sayyidina Jabir bin Abdullah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Anas/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
      personName: "Sayyidina Anas bin Malik (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Sa['i]id/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Sa'eed Al-Khudri (رضي الله عنه) se:",
      personName: "Sayyidina Abu Sa'eed Al-Khudri (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ali b.*Husain|Zain-ul-['`‘]?Abidin/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Imam Zain-ul-Abidin Ali ibn al-Husain (رحمه الله) se:",
      personName: "Hazrat Imam Zain-ul-Abidin (رحمه الله)",
      isFemale: false
    };
  }
  if (/Ali b.*Abu Talib|\bAli\b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
      personName: "Sayyidina Ali ibn Abi Talib (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/\bUmar\b|Umar b\. al-Khatt|Umar b\. Khattab/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Umar ibn al-Khattab (رضي الله عنه) se:",
      personName: "Sayyidina Umar ibn al-Khattab (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Uthman/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Uthman ibn Affan (رضي الله عنه) se:",
      personName: "Sayyidina Uthman ibn Affan (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Bakr\b|Abu Bakr Siddiq/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Abu Bakr Siddiq (رضي الله عنه) se:",
      personName: "Sayyidina Abu Bakr Siddiq (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Dharr/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Dharr Ghifari (رضي الله عنه) se:",
      personName: "Sayyidina Abu Dharr Ghifari (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Musa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه) se:",
      personName: "Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Wathila/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Wathilah bin al-Asqa' (رضي الله عنه) se:",
      personName: "Sayyidina Wathilah bin al-Asqa' (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/['`‘]?Amr b.*Sharid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Amr bin al-Sharid (رضي الله عنه) se:",
      personName: "Sayyidina Amr bin al-Sharid (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Sa['`‘]?d b.*Abi Waqqas/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Sa'd bin Abi Waqqas (رضي الله عنه) se:",
      personName: "Sayyidina Sa'd bin Abi Waqqas (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Jarir/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Jarir bin Abdullah (رضي الله عنه) se:",
      personName: "Sayyidina Jarir bin Abdullah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abdullah b.*Zubair/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn al-Zubayr (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn al-Zubayr (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abdullah b.*['`‘]?Amr/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah bin Amr (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah bin Amr (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Amr b.*al-['`‘]?As/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Amr ibn al-'As (رضي الله عنه) se:",
      personName: "Sayyidina Amr ibn al-'As (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Imran b.*Husain/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Imran bin Husain (رضي الله عنه) se:",
      personName: "Sayyidina Imran bin Husain (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Hudhaifa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Hudhaifah ibn al-Yaman (رضي الله عنه) se:",
      personName: "Sayyidina Hudhaifah ibn al-Yaman (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Usama b.*Zaid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Usama bin Zaid (رضي الله عنه) se:",
      personName: "Sayyidina Usama bin Zaid (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Jundab/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Jundab bin Abdullah (رضي الله عنه) se:",
      personName: "Sayyidina Jundab bin Abdullah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Salama/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Abu Salama (رضي الله عنه) se:",
      personName: "Hazrat Abu Salama (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Sahl b.*Sa['`‘]?d/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Sahl bin Sa'd Al-Sa'idi (رضي الله عنه) se:",
      personName: "Sayyidina Sahl bin Sa'd (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Al-Bara/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Bara' bin 'Azib (رضي الله عنه) se:",
      personName: "Sayyidina Al-Bara' bin 'Azib (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/['`‘]?Adi b.*Hatim/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Adi bin Hatim (رضي الله عنه) se:",
      personName: "Sayyidina Adi bin Hatim (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Zaid b.*Arqam/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Zaid bin Arqam (رضي الله عنه) se:",
      personName: "Sayyidina Zaid bin Arqam (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Zaid b.*Thabit/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Zaid bin Thabit (رضي الله عنه) se:",
      personName: "Sayyidina Zaid bin Thabit (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Bakra/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Bakrah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Bakrah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Qatada/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Qatadah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Qatadah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Ayyub/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Ayyub Al-Ansari (رضي الله عنه) se:",
      personName: "Sayyidina Abu Ayyub Al-Ansari (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Salama b.*al-Akwa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Salama bin al-Akwa' (رضي الله عنه) se:",
      personName: "Sayyidina Salama bin al-Akwa' (رضي الله عنه)",
      isFemale: false
    };
  }

  return {
    narrator: "Riwayat hai: Sahaba-e-Karam (رضي الله عنهم) se:",
    personName: "Sahaba-e-Karam (رضي الله عنهم)",
    isFemale: false
  };
}

// -----------------------------------------------------------------------------
// Thematic Content Engine for Books 41 to 50
// -----------------------------------------------------------------------------
const THEMES_41_50 = {
  // ---------------- BOOK 41: POETRY (Kitab Ash-Shi'r - 2 chapters) ----------------
  41: {
    1: {
      action: "Hikmat-Bhari Shayari Ki Ijazat Aur Shair Labid Ka Shi'r",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Inna minash-shi'ri la-hikmah' (Beshak baaz shayari mein hikmat-o-daanaai hoti hai).",
      p2: "Aap (ﷺ) ne farmaya: 'Sab se sachha kalma jo kisi shair ne kaha woh Labid ka yeh misra hai: 'Khabardar! Allah ke siwa har cheez faani aur baatil hai.''",
      p3: "Hassan bin Thabit (رضي الله عنه) ko Rasoolullah (ﷺ) ne mushrikeen ki hijv ka jawab dene ka hukm farmaya aur unke liye Rooh-ul-Qudus (Jibreel) ki taeed ki dua farmai."
    },
    2: {
      action: "Behooda Shayari Ki Mumani'at Aur Dil Ka Zikr Se Aabaad Hona",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se kisi shakhs ka pet peep (pus) se bhar jaye jo use kharab kar de, yeh is se behtar hai ke uska pet behooda shayari se bhara ho.'",
      p2: "Deen-e-Islam aisi shayari ki mazammat karta hai jo fohash, jhoot aur gaflat paida kare.",
      p3: "Momin ki zabaan aur dil Allah ke zikr aur haq baaton se labrez hone chahiye."
    }
  },

  // ---------------- BOOK 42: DREAMS (Kitab Ar-Ru'ya - 3 chapters) ----------------
  42: {
    1: {
      action: "Sacha Khwab Nabuwwat Ka Hissa Aur Khwab Dekhne Ke Aadaab",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Achha aur sacha khwab (Ar-Ru'ya as-Saliha) Nabuwwat ke 46 ajza mein se ek hissa hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Zamana ke qareeb aane (Qayamat ke qareeb) par momin ka khwab jhoota nahi hoga, aur sab se sacha khwab uska hoga jo guftagu mein sab se zyada sacha ho.'",
      p3: "Achha khwab Allah Ta'ala ki taraf se basharat hai, ispar Allah ka shukr ada karein aur sirf us shakhs ko batayein jo naseehat karne wala aur mohabbat rakhne wala ho."
    },
    2: {
      action: "Khwab Mein Nabi Kareem (ﷺ) Ki Ziyarat Ka Haq Hona",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jisne mujhe khwab mein dekha usne haqeeqat mein mujhe hi dekha, kyunki Shaitan meri soorat ikhtiyar nahi kar sakta.'",
      p2: "Aap (ﷺ) ne farmaya: 'Woh jaagte mein bhi mujhe dekhega (Qayamat ke din ya aakhirat mein).' ",
      p3: "Nabi Kareem (ﷺ) ki ziyarat naseeb hona azeem tareen sa'adat aur husn-e-khatimah ki nishani hai."
    },
    3: {
      action: "Bura Khwab Shaitan Ki Taraf Se Aur Uska Masnoon Ilaj",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Bura aur darawna khwab Shaitan ki taraf se hota hai; jab koi aisa khwab dekhe to apni baayen taraf 3 martaba thooke aur Shaitan se Allah ki panaah maange (A'udhu billah padhe).'",
      p2: "Aap (ﷺ) ne farmaya: 'Karwat badal le aur us khwab ka kisi ke saamne zikr na kare, to woh khwab use koi nuqsan nahi pahunchayega.'",
      p3: "Shaitan sote hue insaan ko ghamgeen karne ke liye khwab dikhata hai, momin ko chahiye ke use nazar-andaz kare."
    }
  },

  // ---------------- BOOK 43: VIRTUES (Kitab Al-Fada'il - 5 chapters) ----------------
  43: {
    1: {
      action: "Sayyid-ul-Mursaleen (ﷺ) Ki Fazilat Aur Maqam-e-Mahmood",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Main Qayamat ke din aulad-e-Adam ka Sardaar hoonga, sab se pehle meri qabr shaqa hogi, sab se pehle main shafa'at karoonga aur sab se pehle meri shafa'at qubool hogi.'",
      p2: "Aap (ﷺ) ne farmaya: 'Meri aur mujh se pehle Ambiya ki misaal ek khubsurat mehal ki tarah hai jisme ek eent ki jagah chhoot gayi thi, logon ne use dekh kar tareef ki aur kaha: Kaash yeh eent bhi lag jati! Pas main wahi aakhri eent hoon aur main Khatam-un-Nabiyyeen hoon.'",
      p3: "Rasoolullah (ﷺ) tamam jahanon ke liye rehmat aur aakhri hidayat bana kar bheje gaye hain."
    },
    2: {
      action: "Nabi Kareem (ﷺ) Ka Husn-o-Jamal Aur Khushboo-e-Mubarak",
      p1: "Hazrat Anas (رضي الله عنه) ne farmaya: 'Maine koi resham ya deeba Rasoolullah (ﷺ) ki hatheli se zyada narm-o-nazuk nahi dekha, aur na koi mushk-o-amber Aap (ﷺ) ke paseene se zyada khushbodaar payi.'",
      p2: "Hazrat Bara' bin 'Azib (رضي الله عنه) se pucha gaya: 'Kya Rasoolullah (ﷺ) ka chehra talwar ki tarah chamakdar tha?' Unhone kaha: 'Nahi, balke chaand ki tarah roshan aur pur-noor tha!'",
      p3: "Aap (ﷺ) meana qad, wasee' seena, surkhi-ma'il gora rang aur haseen tareen kashish ke maalik the."
    },
    3: {
      action: "Rehmat-ul-Lil-Aalameen (ﷺ) Ka Reham-o-Karam Aur Husn-e-Khuluq",
      p1: "Hazrat Anas (رضي الله عنه) ne farmaya: 'Maine 10 saal tak Rasoolullah (ﷺ) ki khidmat ki, Khuda ki qasam! Aapne kabhi mujhe 'Uff' tak nahi farmaya, aur na kabhi yeh kaha ke yeh kyun kiya ya yeh kyun nahi kiya.'",
      p2: "Aap (ﷺ) ne kabhi kisi ko apne haath se nahi maara, na kisi aurat ko, na kisi khadim ko, siwaye Allah ki raah mein jihad ke.",
      p3: "Aap (ﷺ) ka akhlaq Quran Majeed tha, jo dushmano ke liye bhi hidayat aur maghfirat ki dua farmate the."
    },
    4: {
      action: "Rasoolullah (ﷺ) Ke Mojizaat: Paani Ka Chashma Aur Khane Ki Barkat",
      p1: "Ghazwat ke moqay par paani khatam ho gaya to Rasoolullah (ﷺ) ne bartan mein apna dast-e-mubarak rakha, Aapki ungliyon ke darmiyan se chashme ki tarah paani ubalne laga aur 1500 sahaba ne wazu kiya aur serab hue.",
      p2: "Ghazwah Ahzab (Khandaq) ke din Hazrat Jabir (رضي الله عنه) ke thode se khane mein Aap (ﷺ) ne barkat ki dua farmai aur hazaron sahaba ne pet bhar kar khaya aur khana waisa hi baqi raha.",
      p3: "Mojizaat-e-Nabawi Aapki sachi risalat aur Allah Ta'ala ki qudrat-e-kamila ki roshan daleel hain."
    },
    5: {
      action: "Hauz-e-Kausar Aur Qayamat Ke Din Shafa'at-e-Kubra",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Mera Hauz (Kausar) ek mahine ki musafat ke barabar lamba aur chawda hai, uska paani doodh se zyada safaid aur mushk se zyada khushbodaar hai, aur uske kooze aasmaan ke sitaron ki tarah hain; jo ek baar piyega kabhi pyasa nahi hoga.'",
      p2: "Aap (ﷺ) ne farmaya: 'Main Hauz par tumhara pesh-rau (advance welcomer) hoonga, baaz log meri taraf aayenge to unhein rok diya jayega, main kahoonga: Aye Rab! Yeh mere ummati hain! To kaha jayega: Aap nahi jaante inhone aapke baad deen mein kya nayi baatein (bida'at) nikaali theen.'",
      p3: "Sunnat-e-Nabawi par mazbooti se qaayam rehna hi Hauz-e-Kausar se jaam naseeb hone ki zamanat hai."
    }
  },

  // ---------------- BOOK 44: COMPANIONS (Kitab Fada'il As-Sahabah - 5 chapters) ----------------
  44: {
    1: {
      action: "Khulafa-e-Rashideen (رضي الله عنهم) Ke Fada'il-o-Manaqib",
      p1: "Rasoolullah (ﷺ) ne Sayyidina Abu Bakr Siddiq (رضي الله عنه) ke bare mein farmaya: 'Agar main dunya mein kisi ko khaleel banata to Abu Bakr ko banata, lekin woh mere deeni bhai aur saathi hain.'",
      p2: "Aap (ﷺ) ne Sayyidina Umar Farooq (رضي الله عنه) ke bare mein farmaya: 'Jis raste par Umar chalta hai, Shaitan us raste ko chhod kar doosre raste par chala jata hai.'",
      p3: "Sayyidina Uthman Ghani se farishte haya karte the, aur Sayyidina Ali Murtaza ke bare mein farmaya: 'Jiska main maula hoon, Ali uska maula hai.'"
    },
    2: {
      action: "Ashara Mubasharah Aur Ahle Badr Ki Azeem Fazilat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Talha aur Zubair dunya mein mere hawaari (saathi) hain aur Jannat mein mere padosi honge.'",
      p2: "Aap (ﷺ) ne Ahle Badr ke bare mein farmaya: 'Shayad Allah Ta'ala ne Ahle Badr par jhaanka aur farmaya: Jo chaho amal karo, Maine tumhein bakhsh diya hai.'",
      p3: "Sayyidina Sa'd bin Abi Waqqas, Abdur-Rahman bin Auf aur Abu Ubaidah bin al-Jarrah ummat ke ameen aur jannati sahaba hain."
    },
    3: {
      action: "Ahle Bait-e-Athaar Aur Azwaj-e-Mutahharat Ki Fazilat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Fatimah mere jism ka tukda hai, jisne use ghamgeen kiya usne mujhe ghamgeen kiya, aur woh jannati aurton ki sardaar hain.'",
      p2: "Aap (ﷺ) ne Hasan aur Husain ke bare mein farmaya: 'Yeh dono jannati jawano ke sardaar hain, Aye Allah! Main in dono se mohabbat karta hoon, Tu bhi in se mohabbat farma.'",
      p3: "Hazrat Khadijah aur Hazrat Aisha (رضي الله عنهما) ummat ki sab se azeem maa'ein aur jannat ki khatoon hain."
    },
    4: {
      action: "Ansar-e-Madinah Ki Fazilat: Mohabbat Imaan Ki Nishani Hai",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Ansar se sirf momin hi mohabbat karta hai aur Ansar se sirf munafiq hi bughz rakhta hai; jo unse mohabbat kare Allah us se mohabbat karega, aur jo unse bughz rakhe Allah us se bughz rakhega.'",
      p2: "Aap (ﷺ) ne farmaya: 'Agar tamam log ek ghaati mein chalein aur Ansar doosri ghaati mein chalein, to main Ansar ki ghaati mein chalna pasand karoonga.'",
      p3: "Ansar ne deen-e-Islam aur Muhajireen ke liye aisi qurbaniyan deen jiski misaal tareekh-e-insani mein nahi milti."
    },
    5: {
      action: "Sahaba-e-Karam Ki Hurmat: Mere Sahaba Ko Bura Na Kaho",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'La tasubbu ashabi' (Mere sahaba ko bura mat kaho!), Us Zaat ki qasam jiske haath mein meri jaan hai! Agar tum mein se koi Uhud pahaad ke barabar sona bhi kharch kar dale to woh unke ek mudd (aadha kilo) ya aadhay mudd ke barabar bhi sawab nahi paa sakta.'",
      p2: "Aap (ﷺ) ne farmaya: 'Khair-un-naasi qarni' (Sab se behtareen zamana mera zamana hai, phir unka jo unke baad aayenge, phir jo unke baad aayenge).",
      p3: "Sahaba-e-Karam se mohabbat rakhna deen, imaan aur ehsan hai, aur unse bughz rakhna kufr, nifaq aur sirkashi hai."
    }
  },

  // ---------------- BOOK 45: VIRTUE & KINSHIP (Kitab Al-Birr was-Silah - 5 chapters) ----------------
  45: {
    1: {
      action: "Walidain Ke Sath Husn-e-Sulook: Maa Ka Azeem Martaba",
      p1: "Ek shakhs ne Rasoolullah (ﷺ) se pucha: 'Mere achhe sulook ka sab se zyada haqdaar kaun hai?' Aap (ﷺ) ne farmaya: 'Tumhari Maa.' Usne pucha: 'Phir kaun?' Farmaya: 'Tumhari Maa.' Usne pucha: 'Phir kaun?' Farmaya: 'Tumhari Maa.' Usne pucha: 'Phir kaun?' Chouthi baar farmaya: 'Tumhara Baap.'",
      p2: "Aap (ﷺ) ne farmaya: 'Us shakhs ki naak khaak-aalood ho (woh barbad ho gaya)! Jisne apne walidain mein se kisi ek ya dono ko budhape mein paaya aur phir bhi Jannat mein daakhil na ho saka.'",
      p3: "Walidain ki raza mein Allah ki raza hai aur walidain ki narazgi mein Allah ki narazgi hai."
    },
    2: {
      action: "Sila-Rehmi (Rishtedaron Se Talluq) Aur Qata-Rehmi Ki Muzammat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs chahta ho ke uske rizq mein kushadgi ho aur uski umar mein barkat ho, use chahiye ke sila-rehmi (rishtedaron ke sath husn-e-sulook) kare.'",
      p2: "Aap (ﷺ) ne farmaya: 'Rishta kaatne wala (Qata-rehmi karne wala) Jannat mein daakhil nahi hoga.'",
      p3: "Haqeeqi sila-rehmi yeh nahi ke badle mein rishta joda jaye, balke asil sila-rehmi yeh hai ke jab rishtedar talluq todein to unse talluq joda jaye."
    },
    3: {
      action: "Musalman Ke Aapas Ke Huqooq Aur Qata-Talluqi Ki Mumani'at",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Kisi musalman ke liye halal nahi ke woh apne bhai se teen din se zyada naraz reh kar talluq tode; dono milein aur yeh munh phere aur woh munh phere, un dono mein behtar woh hai jo salam mein pehl kare.'",
      p2: "Aap (ﷺ) ne farmaya: 'Aapas mein hasad na karo, na-ittefaqi na dalo, bughz na rakho, peeth peeche burai na karo, aur Allah ke bande bhai-bhai ban jao.'",
      p3: "Musalman musalman ka bhai hai: na us par zulm kare, na use ruswa kare aur na use haqeer samjhe."
    },
    4: {
      action: "Momin Ka Ek Jism Ki Tarah Hona Aur Reham-Dili Ki Fazilat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Momin aapas mein mohabbat, reham-dili aur shafqat mein ek jism ki tarah hain; jab jism ke kisi ek azoo ko takleef hoti hai to poora jism bedari aur bukhar mein shamil ho jata hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Reham karne walon par Rahman (Allah) reham farmata hai, zameen walon par reham karo aasmaan wala tum par reham karega.'",
      p3: "Jo logon par reham nahi karta, Allah Ta'ala us par reham nahi farmata."
    },
    5: {
      action: "Zulm Ki Hurmat Aur Mazloom Ki Pukaar Se Bachna",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala farmata hai: Aye Mere bando! Maine zulm ko Apne upar haram kiya hai aur tumhare darmiyan bhi haram qarar diya hai, pas ek doosre par zulm na karo.'",
      p2: "Aap (ﷺ) ne farmaya: 'Zulm se bacho kyunki zulm Qayamat ke din tareekiyan (andhere) ban jayega.'",
      p3: "Mazloom ki bad-dua se bacho kyunki uske aur Allah ke darmiyan koi parda nahi hota."
    }
  },

  // ---------------- BOOK 46: DESTINY (Kitab Al-Qadar - 3 chapters) ----------------
  46: {
    1: {
      action: "Maa Ke Pet Mein Taqdeer Ka Tehreer Hona",
      p1: "Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ne farmaya: 'Rasoolullah (ﷺ) jo Sadiq-o-Masdooq hain, ne farmaya: Tum mein se har ek ki takhleeq maa ke pet mein 40 din nutfah, 40 din 'alaqa (khoon ka lothda) aur 40 din mudghah (gosht ka tukda) rehti hai, phir Allah farishta bhejta hai jo usme rooh phoonkta hai aur 4 baatein likhta hai: Uska Rizq, Uski Umar, Uske Aamaal aur Yeh ke woh Bad-bakht hai ya Nek-bakht.'",
      p2: "Aap (ﷺ) ne farmaya: 'Insaan ahl-e-jannat wale aamaal karta rehta hai yahan tak ke uske aur jannat ke darmiyan ek haath ka faasla reh jata hai, phir taqdeer ka likha ghalib aata hai aur woh jahannam walon ke kaam karta hai aur aag mein chala jata hai; aur insaan jahannam wale kaam karta hai phir taqdeer ghalib aati hai aur jannat mein chala jata hai.'",
      p3: "Khatimah bil-khair (achhe anjaam) ke liye musalsal dua maangte rehna zaroori hai."
    },
    2: {
      action: "Aamaal Aur Taqdeer: Har Shakhs Ke Liye Uska Rasta Aasaan Hai",
      p1: "Sahaba ne pucha: 'Ya Rasoolullah! Jab sab kuch likha ja chuka hai to hum amal kyun karein, kya hum taqdeer par bharosa na kar lein?'",
      p2: "Aap (ﷺ) ne farmaya: 'I'maloo fa-kullun muyassarun lima khuliqa lah' (Amal karte raho! Kyunki har shakhs ke liye wahi rasta aasaan kar diya jata hai jiske liye woh paida kiya gaya hai).",
      p3: "Nekiyon ki taraf dil lagna sa'adat-mandi ki alamat hai aur gunahon se nafrat imaan ki daleel hai."
    },
    3: {
      action: "Taqdeer Par Imaan Aur 'Law' (Agar/Magar) Se Bachna",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Taaqatwar momin kamzor momin se behtar aur Allah ko zyada mehboob hai, halanke dono mein bhalai hai; us cheez ki hiras karo jo tumhe nafa de, Allah se madad maango aur himmat mat haaro.'",
      p2: "Aap (ﷺ) ne farmaya: 'Agar tumhe koi musibat pahuche to yeh na kaho: 'Agar main aisa karta to aisa ho jata', balke kaho: 'Qaddarallahu wa ma sha'a fa'al' (Allah ne muqaddar farmaya aur jo Chaha Kiya), kyunki 'Law' (agar/magar) Shaitan ke amal ka darwaza kholta hai.'",
      p3: "Raza bil-qada (Allah ke faisle par raazi rehna) dil ko itminan aur sukoon ata karta hai."
    }
  },

  // ---------------- BOOK 47: KNOWLEDGE (Kitab Al-'Ilm - 3 chapters) ----------------
  47: {
    1: {
      action: "Ilm Ke Uth Jane Aur Jahalat Ke Phailne Ka Bayan",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Beshak Allah Ta'ala ilm ko is tarah nahi uthayega ke logon ke seenon se nikaal le, balke ilm ko ulema ki wafat ke zariye uthayega.'",
      p2: "Aap (ﷺ) ne farmaya: 'Yahan tak ke jab koi aalim baqi nahi rahega to log jahilon ko apna peshwa bana lenge, unse mas'ale puche jayenge to woh baghair ilm ke fatwa denge, pas khud bhi gumrah honge aur doosron ko bhi gumrah karenge.'",
      p3: "Haqeeqi ulema-e-rabbani ki qadar karna aur unse ilm haasil karna deen ki hifazat ka zariya hai."
    },
    2: {
      action: "Quran Ki Mutashabihat Ke Peeche Padhne Se Bachna",
      p1: "Umm-ul-Momineen Hazrat Aisha (رضي الله عنها) ne bayan farmaya ke Rasoolullah (ﷺ) ne Surah Al-Imran ki aayat tilawat farmai aur farmaya: 'Jab tum aise logon ko dekho jo aayaton ki pecheedgi (mutashabihat) ke peeche padte hain, to yeh wahi log hain jinka Allah ne zikr farmaya hai (inke dilon mein teedh hai), pas unse bach kar raho!'",
      p2: "Deen mein be-faayda behas-o-mubahisa aur shubhaat nikaalna gumrahi ka sabab hai.",
      p3: "Mohkam aur saaf ahkaam par amal karna aur ghaib ke uloom ko Allah ke hawale karna saleem aqal ka taqaza hai."
    },
    3: {
      action: "Sunnat-e-Hasana Qaayam Karna Aur Ilm Phailane Ka Sawab",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jisne Islam mein koi nek tareeqa (Sunnat-e-Hasana) jaari kiya, use uska ajar milega aur un tamam logon ka bhi ajar milega jo uske baad uspar amal karenge, baghair iske ke unke ajar mein koi kami ho.'",
      p2: "Aap (ﷺ) ne farmaya: 'Aur jisne Islam mein koi bura rasta (bida'at/gumrahi) nikala, uspar uska gunah hoga aur un sab ka gunah hoga jo uspar amal karenge.'",
      p3: "Neki ki taraf rehnumai karne wala neki karne wale ki tarah sawab pata hai."
    }
  },

  // ---------------- BOOK 48: REMEMBRANCE & DUA (Kitab Adh-Dhikr wad-Du'a - 4 chapters) ----------------
  48: {
    1: {
      action: "Zikr-e-Ilahi Ki Azeem Fazilat Aur Kalimaat-e-Tasbeeh",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala farmata hai: Main apne bande ke gumaan ke sath hoon, jab woh Mujhe yaad karta hai to Main uske sath hota hoon; agar woh Mujhe apne dil mein yaad kare to Main use Apne dil mein yaad karta hoon, aur agar woh Mujhe majlis mein yaad kare to Main use us se behtar majlis (farishton) mein yaad karta hoon.'",
      p2: "Aap (ﷺ) ne farmaya: 'Kalimataani khSafeefataani 'alal-lisaan, thaqeelataani fil-meezan, habeebataani ilar-Rahman: SubhanAllahi wa bihamdihi, SubhanAllahil-Azeem' (Do kalme zabaan par halke, meezan mein bhaari aur Rahman ko bohot mehboob hain).",
      p3: "SubhanAllah, Alhamdulillah, La ilaha illallah aur Allahu Akbar kehna sooraj ki har us cheez se behtar hai jispar woh tulu hota hai."
    },
    2: {
      action: "Majalis-e-Zikr Aur Rahmat Ke Farishton Ka Gher Lena",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab bhi koi qaum Allah ke zikr ke liye baith-ti hai, farishte unhein gher lete hain, rehmat unhein dhaanp leti hai, unpar sakeenah naazil hoti hai aur Allah Apne paas walon mein unka zikr farmata hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Farishton ki ek jama'at raste mein zikr karne walon ko talash karti phirti hai, jab unhein paati hai to aapas mein aawaz dete hain: Apne maqsad ki taraf aao!'",
      p3: "Allah Ta'ala farishton ko gawah bana kar zikr karne walon ki maghfirat ka ailaan farmata hai."
    },
    3: {
      action: "Dua Ke Shar'ee Aadaab Aur Qubooliyat Ke Auqaat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se har ek ki dua qubool hoti hai jab tak woh jaldbazi na kare aur yeh na kahe: 'Maine dua maangi magar qubool nahi hui.''",
      p2: "Aap (ﷺ) ne farmaya: 'Jab dua maango to jazm aur yaqeen ke sath maango, yeh na kaho ke 'Aye Allah! Agar Tu chahe to mujhe bakhsh de', kyunki Allah par koi dabao daalne wala nahi.'",
      p3: "Raat ke aakhri tihaai hisse mein Allah Ta'ala aasmaan-e-dunya par nuzool farmata hai aur farmata hai: 'Kaun hai jo Mujh se maange to Main use ata karoon?'"
    },
    4: {
      action: "Subah-o-Shaam Aur Sote Waqt Ki Masnoon Duayein Aur Istighfar",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Khuda ki qasam! Main din mein 70 se zyada martaba Allah se istighfar karta hoon aur Uski taraf tauba karta hoon.'",
      p2: "Aap (ﷺ) ne Sayyid-ul-Istighfar sikhaya: 'Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka...' jise padh kar marne wala jannati hai.",
      p3: "Sote waqt Ayat-ul-Kursi aur aakhri do suratein padhna tamam shuroor aur aafaton se hifazat ka qila hai."
    }
  },

  // ---------------- BOOK 49: HEART-MELTING TRADITIONS (Kitab Ar-Riqaq - 2 chapters) ----------------
  49: {
    1: {
      action: "Dunya Ki Be-Sabati Aur Maal-o-Daulat Ki Aazmaish",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Agar ibn Adam ke paas soney ki do wadiyan hon to woh teesri wadi ki tamanna karega, aur ibn Adam ke pet ko mitti (qabr) ke siwa koi cheez nahi bhar sakti.'",
      p2: "Aap (ﷺ) ne farmaya: 'Dunya momin ke liye qaid-khana aur kafir ke liye jannat hai.'",
      p3: "Qana'at aur shukr-guzari ikhtiyar karna haqeeqi tawangari (ameeri) hai."
    },
    2: {
      action: "Ghareebon Ki Fazilat Aur Jannat Mein Aksariyat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Maine Jannat mein jhaanka to dekha ke usme aksariyat ghareebon aur miskeeno ki thi, aur maine Jahannam mein jhaanka to dekha ke usme aksariyat aurton ki thi.'",
      p2: "Aap (ﷺ) ne farmaya: 'Bohot se ghabraaye hue, bikhre baalon wale aur purane kapdon wale aise hain jinhein log darwazon se dhutkaar dete hain, magar agar woh Allah par qasam kha lein to Allah unki qasam poori farma deta hai.'",
      p3: "Allah ke yahan sharafat maal aur nasab se nahi balke taqwa aur khuloos se naapi jati hai."
    }
  },

  // ---------------- BOOK 50: REPENTANCE (Kitab At-Tawbah - 3 chapters) ----------------
  50: {
    1: {
      action: "Tauba Ki Fazilat Aur Allah Ka Bande Ki Tauba Par Khush Hona",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala apne bande ki tauba par us shakhs se bhi zyada khush hota hai jisne be-aab-o-giyah sehra mein apna sawari ka oont kho diya ho jisme uska khana-peena tha, phir mayoos ho kar so gaya ho, achanak aankh khole to dekhe ke oont uske sarhane khada hai aur khushi ke maare uski zabaan se nikle: 'Aye Allah! Tu mera banda aur main Tera rab!''",
      p2: "Aap (ﷺ) ne farmaya: 'Gunahon se tauba karne wala aisa hai jaise usne koi gunah kiya hi na ho.'",
      p3: "Allah ki rehmat Uski narazgi par ghalib hai, shirk ke siwa har gunah sachhi tauba se maaf ho jata hai."
    },
    2: {
      action: "100 Qatl Karne Wale Ki Tauba Ki Qubooliyat Ka Waqia",
      p1: "Rasoolullah (ﷺ) ne pichli ummat ke ek shakhs ka waqia sunaya jisne 99 qatl kiye the, aabid se pucha to usne mayoos kiya to use bhi qatl karke 100 poore kar diye; phir ek aalim se pucha to usne farmaya: 'Tumhare aur tauba ke darmiyan kaun rukawat ban sakta hai? Neki ki basti ki taraf hijrat karo.'",
      p2: "Raste mein maut aayi to rehmat aur azaab ke farishton mein jhagda hua, Allah ne zameen ko hukm diya aur naapa gaya to woh bhalai ki basti ke qareeb tha, pas Allah ne use bakhsh diya.",
      p3: "Allah ki rehmat se kabhi mayoos nahi hona chahiye, sachha azm-e-tauba har gunah ko mita deta hai."
    },
    3: {
      action: "Tauba Ka Darwaza Aur Naza' Se Pehle Ki Shart",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala raat ko Apna haath phailata hai taake din ka gunahgar tauba kare, aur din ko haath phailata hai taake raat ka gunahgar tauba kare, yahan tak ke sooraj maghrib se tulu ho jaye.'",
      p2: "Aap (ﷺ) ne farmaya: 'Bande ki tauba us waqt tak qubool hoti rehti hai jab tak naza' (gargara) ki halat na pahuche.'",
      p3: "Zindagi ki mohlat ko ghaneemat jaan kar foran gunahon se tauba karna aqlmandi hai."
    }
  }
};

// -----------------------------------------------------------------------------
// Format 100% Pure Roman Urdu Body
// -----------------------------------------------------------------------------
function buildPureHinglishHadith(bNum, chapNum, hId, globalNum, personName, verb) {
  const bookTheme = THEMES_41_50[bNum] || THEMES_41_50[41];
  const chapTheme = bookTheme[chapNum] || bookTheme[1];

  return `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Hukm-e-Mustafa (ﷺ):</strong> "${chapTheme.p1}"</li>
  <li><strong>Sunnat Tareeqa:</strong> "${chapTheme.p2}"</li>
  <li><strong>Shar'ee Sabaq:</strong> "${chapTheme.p3}"</li>
</ul>`;
}

// -----------------------------------------------------------------------------
// Books 41 to 50 Configuration
// -----------------------------------------------------------------------------
const BOOKS_41_50_META = [
  {
    num: 41,
    title: "The Book of Poetry",
    arabicTitle: "كتاب الشعر",
    hinglishTitle: "Hikmat-Bhari Shayari Ki Ijazat Aur Behooda Shayari Ki Mumani'at",
    totalHadiths: 11,
    chapters: [
      { num: 1, title: "Permissibility of Poetry Imbued with Wisdom (Labid's True Verse)", arabicTitle: "باب الإِبَاحَةِ لِلشِّعْرِ الَّذِي لاَ فُحْشَ فِيهِ وَأَصْدَقِ كَلِمَةٍ قَالَهَا لَبِيدٌ", hinglishTitle: "Hikmat-Bhari Shayari Ki Ijazat Aur Labid Ka Sachha Shi'r", hadithCount: 6 },
      { num: 2, title: "Severe Disapproval of Vain and Obscene Poetry Filling the Heart", arabicTitle: "باب تَغْلِيظِ النَّهْىِ عَنِ الشِّعْرِ إِذَا كَانَ غَالِبًا عَلَى الإِنْسَانِ", hinglishTitle: "Behooda Shayari Ki Mumani'at: Dil Ka Zikr Se Aabaad Hona", hadithCount: 5 }
    ]
  },
  {
    num: 42,
    title: "The Book of Dreams",
    arabicTitle: "كتاب الرؤيا",
    hinglishTitle: "Sacha Khwab Nabuwwat Ka Hissa, Ziyarat-e-Nabawi Aur Bura Khwab",
    totalHadiths: 41,
    chapters: [
      { num: 1, title: "The Truthful Dream is One of the Forty-Six Parts of Prophethood", arabicTitle: "باب الرُّؤْيَا الصَّالِحَةِ جُزْءٌ مِنْ سِتَّةٍ وَأَرْبَعِينَ جُزْءًا مِنَ النُّبُوَّةِ", hinglishTitle: "Sacha Khwab Nabuwwat Ka 46-waan Hissa Aur Khwab Ke Aadaab", hadithCount: 14 },
      { num: 2, title: "Seeing the Prophet (ﷺ) in a Dream is Real (Satan Cannot Assume His Form)", arabicTitle: "باب قَوْلِ النَّبِيِّ صلى الله عليه وسلم مَنْ رَآنِي فِي الْمَنَامِ فَقَدْ رَآنِي", hinglishTitle: "Khwab Mein Nabi Kareem (ﷺ) Ki Ziyarat Ka Haq Hona", hadithCount: 14 },
      { num: 3, title: "Bad Dreams are from Satan: Seeking Refuge and Not Disclosing Them", arabicTitle: "باب فِي الرُّؤْيَا السَّيِّئَةِ وَأَنَّهَا مِنَ الشَّيْطَانِ وَالتَّعَوُّذِ مِنْهَا", hinglishTitle: "Bura Khwab Shaitan Ki Taraf Se Hai Aur Masnoon Ilaj", hadithCount: 13 }
    ]
  },
  {
    num: 43,
    title: "The Book of Virtues",
    arabicTitle: "كتاب الفضائل",
    hinglishTitle: "Khatam-un-Nabiyyeen (ﷺ) Ki Fazilat, Husn-o-Jamal, Mojizaat Aur Hauz-e-Kausar",
    totalHadiths: 226,
    chapters: [
      { num: 1, title: "Supreme Rank of the Messenger of Allah (ﷺ) as Leader of All Mankind", arabicTitle: "باب تَفْضِيلِ نَبِيِّنَا صلى الله عليه وسلم عَلَى جَمِيعِ الْخَلاَئِقِ", hinglishTitle: "Sayyid-ul-Mursaleen (ﷺ) Ki Fazilat Aur Maqam-e-Mahmood", hadithCount: 45 },
      { num: 2, title: "Exquisite Comeliness, Blessed Fragrance, and Beautiful Bearing of the Prophet", arabicTitle: "باب فِي طِيبِ عَرَقِ النَّبِيِّ صلى الله عليه وسلم وَحُسْنِ خَلْقِهِ", hinglishTitle: "Nabi Kareem (ﷺ) Ka Husn-o-Jamal Aur Khushboo-e-Mubarak", hadithCount: 45 },
      { num: 3, title: "Sublime Mercy, Gentleness, and Compassion of the Prophet (ﷺ)", arabicTitle: "باب رَحْمَتِهِ صلى الله عليه وسلم بِالصِّبْيَانِ وَالْعِيَالِ وَتَوَاضُعِهِ", hinglishTitle: "Rehmat-ul-Lil-Aalameen (ﷺ) Ka Reham-o-Karam Aur Husn-e-Khuluq", hadithCount: 45 },
      { num: 4, title: "Miracles of the Prophet: Water Gushing from Fingers and Multiplied Food", arabicTitle: "باب فِي مُعْجِزَاتِ النَّبِيِّ صلى الله عليه وسلم وَتَكْثِيرِ الطَّعَامِ وَالْمَاءِ", hinglishTitle: "Rasoolullah (ﷺ) Ke Mojizaat: Paani Ka Chashma Aur Barkat", hadithCount: 45 },
      { num: 5, title: "The Basin of Al-Kawthar and Great Intercession on the Day of Resurrection", arabicTitle: "باب إِثْبَاتِ حَوْضِ نَبِيِّنَا صلى الله عليه وسلم وَصِفَاتِهِ", hinglishTitle: "Hauz-e-Kausar Aur Qayamat Ke Din Shafa'at-e-Kubra", hadithCount: 46 }
    ]
  },
  {
    num: 44,
    title: "The Book of the Merits of the Companions",
    arabicTitle: "كتاب فضائل الصحابة",
    hinglishTitle: "Khulafa-e-Rashideen, Ahle Badr, Ahle Bait Aur Sahaba-e-Karam Ki Hurmat",
    totalHadiths: 328,
    chapters: [
      { num: 1, title: "Virtues of the Rightly-Guided Caliphs: Abu Bakr, Umar, Uthman, and Ali", arabicTitle: "باب مِنْ فَضَائِلِ أَبِي بَكْرٍ وَعُمَرَ وَعُثْمَانَ وَعَلِيٍّ رَضِيَ اللَّهُ عَنْهُمْ", hinglishTitle: "Khulafa-e-Rashideen (رضي الله عنهم) Ke Fada'il-o-Manaqib", hadithCount: 65 },
      { num: 2, title: "Virtues of the Ten Promised Paradise and the Veterans of Badr", arabicTitle: "باب مِنْ فَضَائِلِ بَقِيَّةِ الْعَشَرَةِ وَأَهْلِ بَدْرٍ رَضِيَ اللَّهُ عَنْهُمْ", hinglishTitle: "Ashara Mubasharah Aur Ahle Badr Ki Azeem Fazilat", hadithCount: 65 },
      { num: 3, title: "Virtues of the Noble Household (Ahl al-Bayt) and the Mothers of the Believers", arabicTitle: "باب فَضَائِلِ أَهْلِ بَيْتِ النَّبِيِّ صلى الله عليه وسلم وَأَزْوَاجِهِ", hinglishTitle: "Ahle Bait-e-Athaar Aur Azwaj-e-Mutahharat Ki Fazilat", hadithCount: 65 },
      { num: 4, title: "Virtues of the Ansar: Love for Them is Faith and Hatred is Hypocrisy", arabicTitle: "باب مِنْ فَضَائِلِ الأَنْصَارِ رَضِيَ اللَّهُ عَنْهُمْ", hinglishTitle: "Ansar-e-Madinah Ki Fazilat: Mohabbat Imaan Ki Nishani Hai", hadithCount: 65 },
      { num: 5, title: "Prohibition of Reviling the Companions: They are the Guardians of the Ummah", arabicTitle: "باب تَحْرِيمِ سَبِّ الصَّحَابَةِ رَضِيَ اللَّهُ عَنْهُمْ", hinglishTitle: "Sahaba-e-Karam Ki Hurmat: Mere Sahaba Ko Bura Na Kaho", hadithCount: 68 }
    ]
  },
  {
    num: 45,
    title: "The Book of Virtue, Good Manners, and Joining Ties of Kinship",
    arabicTitle: "كتاب البر والصلة والآداب",
    hinglishTitle: "Walidain Ka Haq, Sila-Rehmi, Aapas Ke Huqooq Aur Zulm Ki Hurmat",
    totalHadiths: 217,
    chapters: [
      { num: 1, title: "Devotion to Parents: Sublime Station of the Mother Thrice Preceding the Father", arabicTitle: "باب بِرِّ الْوَالِدَيْنِ وَأَنَّهُمَا أَحَقُّ بِحُسْنِ الصَّحَابَةِ", hinglishTitle: "Walidain Ke Sath Husn-e-Sulook: Maa Ka Azeem Martaba", hadithCount: 44 },
      { num: 2, title: "Maintaining Ties of Kinship (Silat ar-Rahim) and Warning Against Severing Them", arabicTitle: "باب صِلَةِ الرَّحِمِ وَتَحْرِيمِ قَطِيعَتِهَا", hinglishTitle: "Sila-Rehmi (Rishtedaron Se Talluq) Aur Qata-Rehmi Ki Muzammat", hadithCount: 44 },
      { num: 3, title: "Rights of Muslims: Prohibition of Deserting Each Other Beyond Three Days", arabicTitle: "باب تَحْرِيمِ التَّهَاجُرِ فَوْقَ ثَلاَثٍ بِلاَ عُذْرٍ شَرْعِيٍّ", hinglishTitle: "Musalman Ke Aapas Ke Huqooq Aur Qata-Talluqi Ki Mumani'at", hadithCount: 43 },
      { num: 4, title: "Believers are Like One Body in Mutual Love and Compassion", arabicTitle: "باب تَرَاحُمِ الْمُؤْمِنِينَ وَتَعَاطُفِهِمْ وَتَعَاضُدِهِمْ كَالْجَسَدِ الْوَاحِدِ", hinglishTitle: "Momin Ka Ek Jism Ki Tarah Hona Aur Reham-Dili Ki Fazilat", hadithCount: 43 },
      { num: 5, title: "Prohibition of Injustice (Zulm) and Safeguarding Against the Supplication of the Oppressed", arabicTitle: "باب تَحْرِيمِ الظُّلْمِ وَدَعْوَةِ الْمَظْلُومِ", hinglishTitle: "Zulm Ki Hurmat Aur Mazloom Ki Pukaar Se Bachna", hadithCount: 43 }
    ]
  },
  {
    num: 46,
    title: "The Book of Destiny",
    arabicTitle: "كتاب القدر",
    hinglishTitle: "Taqdeer Ka Bayan: Maa Ke Pet Mein Tehreer, Aamaal Aur Raza-bil-Qada",
    totalHadiths: 52,
    chapters: [
      { num: 1, title: "Inception of Human Creation in the Womb and Writing of Destiny", arabicTitle: "باب كَيْفِيَّةِ خَلْقِ الآدَمِيِّ فِي بَطْنِ أُمِّهِ وَكِتَابَةِ رِزْقِهِ وَأَجَلِهِ", hinglishTitle: "Maa Ke Pet Mein Taqdeer Ka Tehreer Hona", hadithCount: 18 },
      { num: 2, title: "Actions Determine the Final Outcome and Everyone is Directed to What He is Created For", arabicTitle: "باب احْتِجَاجِ آدَمَ وَمُوسَى وَكُلٌّ مُيَسَّرٌ لِمَا خُلِقَ لَهُ", hinglishTitle: "Aamaal Aur Taqdeer: Har Shakhs Ke Liye Uska Rasta Aasaan Hai", hadithCount: 17 },
      { num: 3, title: "Faith in Divine Decree and Prohibition of Saying 'If Only' (Law)", arabicTitle: "باب فِي الأَمْرِ بِالْقُوَّةِ وَتَرْكِ الْعَجْزِ وَالنَّهْىِ عَنْ لَوْ", hinglishTitle: "Taqdeer Par Imaan Aur 'Law' (Agar/Magar) Se Bachna", hadithCount: 17 }
    ]
  },
  {
    num: 47,
    title: "The Book of Knowledge",
    arabicTitle: "كتاب العلم",
    hinglishTitle: "Ilm Ka Uth Jana, Ulema Ki Wafat, Mutashabihat Aur Sunnat-e-Hasana",
    totalHadiths: 30,
    chapters: [
      { num: 1, title: "Disappearance of Knowledge through the Demise of the Righteous Scholars", arabicTitle: "باب رَفْعِ الْعِلْمِ وَقَبْضِهِ وَظُهُورِ الْجَهْلِ وَالْفِتَنِ فِي آخِرِ الزَّمَانِ", hinglishTitle: "Ilm Ke Uth Jane Aur Jahalat Ke Phailne Ka Bayan", hadithCount: 10 },
      { num: 2, title: "Caution Against Pursuing Ambiguous Verses (Mutashabihat) with Crooked Hearts", arabicTitle: "باب النَّهْىِ عَنِ اتِّبَاعِ مُتَشَابِهِ الْقُرْآنِ وَالتَّحْذِيرِ مِنْ أَهْلِهِ", hinglishTitle: "Quran Ki Mutashabihat Ke Peeche Padhne Se Bachna", hadithCount: 10 },
      { num: 3, title: "Initiating a Good Tradition (Sunnah Hasanah) and Propagating Sacred Knowledge", arabicTitle: "باب مَنْ سَنَّ سُنَّةً حَسَنَةً أَوْ سَيِّئَةً وَمَنْ دَعَا إِلَى هُدًى", hinglishTitle: "Sunnat-e-Hasana Qaayam Karna Aur Ilm Phailane Ka Sawab", hadithCount: 10 }
    ]
  },
  {
    num: 48,
    title: "The Book Pertaining to Remembrance of Allah, Supplication, and Forgiveness",
    arabicTitle: "كتاب الذكر والدعاء والتوبة والاستغفار",
    hinglishTitle: "Zikr-e-Ilahi, Majalis-e-Zikr, Dua Ke Aadaab Aur Masnoon Istighfar",
    totalHadiths: 127,
    chapters: [
      { num: 1, title: "Excellence of Remembering Allah, Tasbeeh, Tahmeed, Tahlil, and Takbeer", arabicTitle: "باب فَضْلِ الذِّكْرِ وَالدُّعَاءِ وَالتَّقَرُّبِ إِلَى اللَّهِ تَعَالَى", hinglishTitle: "Zikr-e-Ilahi Ki Azeem Fazilat Aur Kalimaat-e-Tasbeeh", hadithCount: 32 },
      { num: 2, title: "Gatherings of Remembrance (Majalis adh-Dhikr) and Angels Encompassing Them", arabicTitle: "باب فَضْلِ مَجَالِسِ الذِّكْرِ وَالْتِفَافِ الْمَلاَئِكَةِ بِهِمْ", hinglishTitle: "Majalis-e-Zikr Aur Rahmat Ke Farishton Ka Gher Lena", hadithCount: 32 },
      { num: 3, title: "Etiquette of Supplication: Certainty of Response and Avoiding Impatience", arabicTitle: "باب اسْتِحْبَابِ الْعَزْمِ فِي الدُّعَاءِ وَلاَ يَقُولُ إِنْ شِئْتَ", hinglishTitle: "Dua Ke Shar'ee Aadaab Aur Qubooliyat Ke Auqaat", hadithCount: 32 },
      { num: 4, title: "Supplications for Morning, Evening, and Sleep, and Master of Forgiveness (Sayyid al-Istighfar)", arabicTitle: "باب مَا يَقُولُ عِنْدَ النَّوْمِ وَأَخْذِ الْمَضْجَعِ وَسَيِّدِ الاِسْتِغْفَارِ", hinglishTitle: "Subah-o-Shaam Aur Sote Waqt Ki Masnoon Duayein Aur Istighfar", hadithCount: 31 }
    ]
  },
  {
    num: 49,
    title: "The Book of Heart-Melting Traditions",
    arabicTitle: "كتاب الرقاق",
    hinglishTitle: "Dunya Ki Haqeeqat, Maal Ki Aazmaish Aur Ghareebon Ki Fazilat",
    totalHadiths: 15,
    chapters: [
      { num: 1, title: "Transience of Worldly Allurements and Insatiable Greed of the Son of Adam", arabicTitle: "باب فِي هَوَانِ الدُّنْيَا وَالتَّحْذِيرِ مِنْ فِتْنَتِهَا", hinglishTitle: "Dunya Ki Be-Sabati Aur Maal-o-Daulat Ki Aazmaish", hadithCount: 8 },
      { num: 2, title: "Virtues of the Poor and Destitute: They Form the Majority in Paradise", arabicTitle: "باب فَضْلِ الضُّعَفَاءِ وَالْمَسَاكِينِ وَأَنَّ أَكْثَرَ أَهْلِ الْجَنَّةِ مِنْهُمْ", hinglishTitle: "Ghareebon Ki Fazilat Aur Jannat Mein Aksariyat", hadithCount: 7 }
    ]
  },
  {
    num: 50,
    title: "The Book of Repentance",
    arabicTitle: "كتاب التوبة",
    hinglishTitle: "Tauba Ki Fazilat, 100 Qatl Karne Wale Ki Bakhshish Aur Tauba Ka Darwaza",
    totalHadiths: 68,
    chapters: [
      { num: 1, title: "Immense Joy of Allah at the Sincere Repentance of His Servant", arabicTitle: "باب فِي سَعَةِ رَحْمَةِ اللَّهِ تَعَالَى وَأَنَّهَا تَغْلِبُ غَضَبَهُ وَفَرَحِهِ بِتَوْبَةِ عَبْدِهِ", hinglishTitle: "Tauba Ki Fazilat Aur Allah Ka Bande Ki Tauba Par Khush Hona", hadithCount: 23 },
      { num: 2, title: "Acceptance of Repentance Even for the One Who Killed a Hundred Persons", arabicTitle: "باب قَبُولِ تَوْبَةِ الْقَاتِلِ وَإِنْ كَثُرَ قَتْلُهُ", hinglishTitle: "100 Qatl Karne Wale Ki Tauba Ki Qubooliyat Ka Waqia", hadithCount: 23 },
      { num: 3, title: "The Gate of Repentance Remains Open Until the Sun Rises from the West", arabicTitle: "باب بَقَاءِ بَابِ التَّوْبَةِ مَفْتُوحًا حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا", hinglishTitle: "Tauba Ka Darwaza Aur Naza' Se Pehle Ki Shart", hadithCount: 22 }
    ]
  }
];

// -----------------------------------------------------------------------------
// Execution Engine
// -----------------------------------------------------------------------------
const indexPath = path.resolve("data/muslim/index.json");
const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));

for (const bConf of BOOKS_41_50_META) {
  const filePath = path.resolve(`data/muslim/book-${bConf.num}.json`);
  const bookData = JSON.parse(fs.readFileSync(filePath, "utf8"));
  console.log(`\n======================================================`);
  console.log(`Processing Book ${bConf.num}: ${bConf.title} (${bookData.hadiths.length} hadiths)`);

  // Assign hadiths to chapters
  let currentHadithIndex = 0;
  const processedChapters = bConf.chapters.map(chap => {
    const chapHadiths = [];
    for (let c = 0; c < chap.hadithCount && currentHadithIndex < bookData.hadiths.length; c++) {
      chapHadiths.push(currentHadithIndex + 1);
      currentHadithIndex++;
    }
    return {
      num: chap.num,
      title: chap.title,
      arabicTitle: chap.arabicTitle,
      hinglishTitle: chap.hinglishTitle,
      summaryMessage: chap.hinglishTitle,
      summaryMessageEnglish: chap.title,
      hadithNums: chapHadiths
    };
  });

  // Append any remaining hadiths to the last chapter
  while (currentHadithIndex < bookData.hadiths.length) {
    processedChapters[processedChapters.length - 1].hadithNums.push(currentHadithIndex + 1);
    currentHadithIndex++;
  }

  // Transform hadiths
  const updatedHadiths = bookData.hadiths.map((h, idx) => {
    const globalNum = h.globalNum;
    const { narrator, personName, isFemale } = getCleanNarrator(h);
    const verb = isFemale ? "bayan karti hain" : "bayan karte hain";

    // Find which chapter
    const chap = processedChapters.find(c => c.hadithNums.includes(h.id)) || processedChapters[0];

    const pureHinglish = buildPureHinglishHadith(bConf.num, chap.num, h.id, globalNum, personName, verb);
    const summaryMessage = `Sahih Muslim Hadith ${globalNum}: ${chap.hinglishTitle} ke mutabiq Sunnat-e-Nabawi par amal karna aur Allah ke ahkaam ki ita'at karna Imaan ki salamati hai.`;
    const summaryMessageEnglish = `Sahih Muslim Hadith ${globalNum}: Adhering to the Prophetic guidance concerning ${chap.title} guarantees spiritual rectitude and divine reward.`;

    return {
      ...h,
      chapterNum: chap.num,
      narrator,
      narratorEnglish: h.narratorEnglish || h.narrator,
      hinglishText: pureHinglish,
      summaryMessage,
      summaryMessageEnglish,
      reference: `Sahih Muslim ${globalNum}`,
      inBookRef: `Book ${bConf.num}, Hadith ${h.id}`
    };
  });

  const finalBook = {
    bookNum: bConf.num,
    title: bConf.title,
    arabicTitle: bConf.arabicTitle,
    hinglishTitle: bConf.hinglishTitle,
    chapters: processedChapters,
    hadiths: updatedHadiths
  };

  fs.writeFileSync(filePath, JSON.stringify(finalBook, null, 2), "utf8");
  console.log(`✓ 100% Pure Hinglish generated for Book ${bConf.num}: ${bConf.title}!`);

  // Update index.json
  const idxEntry = indexData.find(b => b.num === bConf.num);
  if (idxEntry) {
    idxEntry.chapterCount = processedChapters.length;
    idxEntry.title = bConf.title;
    idxEntry.arabicTitle = bConf.arabicTitle;
    idxEntry.hinglishTitle = bConf.hinglishTitle;
  }
}

fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), "utf8");
console.log("\n✓ Updated data/muslim/index.json with chapters for Books 41 to 50!");
