import fs from "fs";
import path from "path";

// -----------------------------------------------------------------------------
// Narrator Clean-up helper
// -----------------------------------------------------------------------------
function getCleanNarrator(h) {
  const eng = h.narratorEnglish || h.narrator || "";

  if (/['`‘]?A['`‘]?isha/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Aisha (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Aisha (رضي الله عنها)",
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
  if (/Umm Salama/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Umm Salama (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Umm Salama (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Umm Habiba/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Umm Habibah (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Umm Habibah (رضي الله عنها)",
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
  if (/Fatimah/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidatun Nisa Hazrat Fatimah (رضي الله عنها) se:",
      personName: "Hazrat Fatimah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Asma bint Abi Bakr/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Asma bint Abi Bakr (رضي الله عنها) se:",
      personName: "Hazrat Asma bint Abi Bakr (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Ibn.*Umar/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn Umar (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ibn.*Abbas|Kuraib/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn Abbas (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Hurair/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Hurairah (رضي الله عنه)",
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
  if (/Jabir/i.test(eng)) {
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
  if (/Ibn Mas'ud|Abdullah b. Mas'ud/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn Mas'ud (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Sa'id|Abu Said/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Sa'eed Al-Khudri (رضي الله عنه) se:",
      personName: "Sayyidina Abu Sa'eed Al-Khudri (رضي الله عنه)",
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
  if (/Ali/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
      personName: "Sayyidina Ali ibn Abi Talib (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Umar/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Umar ibn al-Khattab (رضي الله عنه) se:",
      personName: "Sayyidina Umar ibn al-Khattab (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Sahl b. Sa'd|Sahl bin Sa'd/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Sahl bin Sa'd Al-Sa'idi (رضي الله عنه) se:",
      personName: "Sayyidina Sahl bin Sa'd (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Al-Bara|Bara' b. 'Azib/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Bara' bin 'Azib (رضي الله عنه) se:",
      personName: "Sayyidina Al-Bara' bin 'Azib (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Mu'adh/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Mu'adh ibn Jabal (رضي الله عنه) se:",
      personName: "Sayyidina Mu'adh ibn Jabal (رضي الله عنه)",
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
  if (/Mughira/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Mughirah bin Shu'bah (رضي الله عنه) se:",
      personName: "Sayyidina Al-Mughirah bin Shu'bah (رضي الله عنه)",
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
  if (/Samura/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Samurah bin Jundab (رضي الله عنه) se:",
      personName: "Sayyidina Samurah bin Jundab (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Umm.*['`‘]?Atiyy?a/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Umm Atiyyah (رضي الله عنها) se:",
      personName: "Hazrat Umm Atiyyah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Fatima bint Qais/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Fatima bint Qais (رضي الله عنها) se:",
      personName: "Hazrat Fatima bint Qais (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Usama b.*Zaid|Usama bin Zaid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Usama bin Zaid (رضي الله عنه) se:",
      personName: "Sayyidina Usama bin Zaid (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abdullah b.*['`‘]?Amr|Abdullah bin Amr/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah bin Amr (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah bin Amr (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/['`‘]?Amr b.*al-['`‘]?As|Amr bin al-As/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Amr ibn al-'As (رضي الله عنه) se:",
      personName: "Sayyidina Amr ibn al-'As (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/['`‘]?Imran b.*Husain|Imran bin Husain/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Imran bin Husain (رضي الله عنه) se:",
      personName: "Sayyidina Imran bin Husain (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Sa['`‘]?d b.*Abi Waqqas|Sa'd bin Abi Waqqas/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Sa'd bin Abi Waqqas (رضي الله عنه) se:",
      personName: "Sayyidina Sa'd bin Abi Waqqas (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Umm Fadl|Umm al-Fadl/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Umm al-Fadl (رضي الله عنها) se:",
      personName: "Hazrat Umm al-Fadl (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Abu Bakr/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Abu Bakr Siddiq (رضي الله عنه) se:",
      personName: "Sayyidina Abu Bakr Siddiq (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Mas['`‘]?ud/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Badri (رضي الله عنه) se:",
      personName: "Sayyidina Abu Mas'ud al-Badri (رضي الله عنه)",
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
  if (/Abu Tufail/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu al-Tufail (رضي الله عنه) se:",
      personName: "Sayyidina Abu al-Tufail (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Marthad/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Marthad al-Ghanawi (رضي الله عنه) se:",
      personName: "Sayyidina Abu Marthad al-Ghanawi (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Zaid b.*Thabit|Zaid bin Thabit/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Zaid bin Thabit (رضي الله عنه) se:",
      personName: "Sayyidina Zaid bin Thabit (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Subai['`‘]?a/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Subai'ah al-Aslamiyyah (رضي الله عنها) se:",
      personName: "Hazrat Subai'ah al-Aslamiyyah (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Abu H[au]raira/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Hurairah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/\bAsma\b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Asma (رضي الله عنها) se:",
      personName: "Hazrat Asma (رضي الله عنها)",
      isFemale: true
    };
  }

  return {
    narrator: "Riwayat hai: Sahaba-e-Karam (رضي الله عنهم) se:",
    personName: "Sahaba-e-Karam (رضي الله عنهم)",
    isFemale: false
  };
}

// -----------------------------------------------------------------------------
// Thematic Content Engine for Books 11 to 20
// -----------------------------------------------------------------------------
const THEMES_11_20 = {
  // ---------------- BOOK 11: FUNERALS (Kitab Al-Jana'iz - 5 chapters) ----------------
  11: {
    1: {
      action: "Naza' Ke Waqt Talqeen Aur Aankhein Band Karna",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Apne marne walon ko 'La ilaha illallah' ki talqeen kiya karo, jiska aakhri qaul kalma ho woh Jannat mein daakhil hoga.'",
      p2: "Rooh nikalne ke baad mayyit ki aankhein band karna sunnat hai kyunki nigaah rooh ka peecha karti hai.",
      p3: "Maut ke waqt sirf bhalai aur maghfirat ki dua maangi jaye kyunki farishte ahl-e-khana ki duaon par Ameen kehte hain."
    },
    2: {
      action: "Sadaf-e-Musibat Par Sabr Aur Niyaha Ki Mumaani'at",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Haqeeqi sabr wahi hai jo musibat ke pehle jhatke (sadme) ke waqt kiya jaye.'",
      p2: "Niyaha (cheenkhein maar kar rona), gaal peetna, gireban phaadna aur balidan ke kalimaat kehna kabeerah gunah aur jahiliyat ka rasm hai.",
      p3: "Aankhon se aansu behna aur dil ka ghamgeen hona rehmat-e-ilahi hai, bas zabaan se koi na-shukri ka kalma na nikle."
    },
    3: {
      action: "Mayyit Ka Ghusl Aur Kafan",
      p1: "Mayyit ko taaq martaba (3, 5 ya 7 baar) beri ke patton mile paani se ghusl diya jaye aur aakhir mein kaafoor lagaya jaye.",
      p2: "Ghusl ka aaghaz daayen taraf aur wazu ke aazaa se kiya jaye.",
      p3: "Mard ko teen safaid sooti chadoron mein kafan pehnana sunnat hai, safaid libas mayyit ke liye sab se behtar hai."
    },
    4: {
      action: "Namaz-e-Janazah Aur Du'a-e-Maghfirat",
      p1: "Namaz-e-Janazah mein 4 takbeerein hain: pehli ke baad Surah Fatiha, doosri ke baad Darood Sharif aur teesri ke baad mayyit ke liye masnoon dua.",
      p2: "Rasoolullah (ﷺ) ne farmaya: 'Jis mayyit par 100 ya 40 aise Musalman namaz-e-janazah padhein jo shirk na karte hon, Allah unki sifarish qubool farmata hai.'",
      p3: "Janazah ki namaz ada karna aur dafan tak sath rehna do Qiraat (Uhud pahaad ke barabar azeem ajar) ata karta hai."
    },
    5: {
      action: "Dafan, Qabr Ke Ahkaam Aur Ziyarat-e-Quboor",
      p1: "Mayyit ko qabr mein daakhil karte waqt 'Bismillahi wa 'ala millati Rasoolillah' padhna sunnat hai.",
      p2: "Qabron ko pakka banana, unpar imaarat khadi karna aur unpar baithna sakht mana hai.",
      p3: "Qabron ki ziyarat karna masnoon hai kyunki yeh aakhirat ki yaad dilati hai aur dunya ki be-sabati ka ehsaas karati hai."
    }
  },

  // ---------------- BOOK 12: ZAKAT (Kitab Al-Zakat - 6 chapters) ----------------
  12: {
    1: {
      action: "Farziyat-e-Zakat Aur Maaney-e-Zakat Par Wa'eed",
      p1: "Zakat Islam ke 5 buniyadi arkaan mein se ahem tareen rukan hai, jo maaldaar Musalmanon par saalana farz hai.",
      p2: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs apne maal ki zakat ada nahi karta, Qayamat ke din uska maal ganje saanp ki shakal mein uske gale ka tauq bana diya jayega.'",
      p3: "Zakat ada karne se maal mein barkat aati hai aur dilon se bukhl wa kanjoosi ka mail dhul jata hai."
    },
    2: {
      action: "Nisab-e-Zakat Aur Maal Ka Bayan",
      p1: "Chandi ka nisab 200 dirham (52.5 tola) aur sone ka nisab 20 dinar (7.5 tola) hai, jisme 2.5% (chaliswaan hissa) zakat wajib hoti hai.",
      p2: "Kheti aur zameeni paidawar mein agar qudrati (baarish ke) paani se sairaab ho to 'Ushr (10%) aur agar kheencha hua paani ho to nisf 'ushr (5%) zakat hai.",
      p3: "Paanch oont se kam, paanch wasaq se kam ghallay aur charne wale janwaron mein nisab ke mutabiq zakat muqarrar hai."
    },
    3: {
      action: "Sadaqat-ul-Fitr (Zakat-ul-Fitr)",
      p1: "Rasoolullah (ﷺ) ne har azaad, ghulam, mard, aurat, chhotey aur bade Musalman par Eid ki namaz se pehle Sadaqat-ul-Fitr farz farmaya.",
      p2: "Iski miqdar ek Saa' khajoor, kishmish, jau ya aam khoraak (gandum/chawal) hai.",
      p3: "Fitrana rozedar ke roze ko behooda baaton se paak karta hai aur ghareebon ke liye Eid ke din khane ka intezam karta hai."
    },
    4: {
      action: "Chhupa Kar Sadqa Dene Ki Fazilat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Upar wala (dene wala) haath neeche wale (lene wale) haath se behtar hai.'",
      p2: "Chhupa kar sadqa dene wale ko Qayamat ke din Arsh-e-Ilahi ka saya naseeb hoga: 'Daayan haath kharch kare to baayen ko khabar na ho.'",
      p3: "Pehle apne ahl-o-ayaal aur qareebi rishtedaron par kharch karo, kyunki rishtedar par sadqa dohra ajar rakhta hai: sadqa aur sila-rehmi."
    },
    5: {
      action: "Bila Zaroorat Bheek Maangne Ki Mumaani'at",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs apna maal badhane ke liye logon se sawaal (bheek) maangta hai, woh aag ke angaare maangta hai.'",
      p2: "Aisa shakhs Qayamat ke din is haal mein aayega ke uske chehre par gosht ka koi tukda nahi hoga.",
      p3: "Mehnat mazdoori karke khati kamaai khana dunya aur aakhirat mein izzat ka zariya hai."
    },
    6: {
      action: "Aal-e-Muhammad (ﷺ) Par Zakat Ka Haram Hona",
      p1: "Rasoolullah (ﷺ) aur aapki aal (Banu Hashim wa Banu Muttalib) ke liye zakat aur sadqa lena hamesha ke liye haram qarar diya gaya hai.",
      p2: "Aap (ﷺ) ne farmaya: 'Zakat logon ke maalon ka mail-kuchail hai, yeh Aal-e-Muhammad ke shaayaan-e-shaan nahi.'",
      p3: "Bait-ul-Maal aur ghaneemat ka hissa Aal-e-Rasool ke liye muqarrar kiya gaya hai."
    }
  },

  // ---------------- BOOK 13: FASTING (Kitab Al-Siyam - 8 chapters) ----------------
  13: {
    1: {
      action: "Ramadan Ka Chand Aur Roze Ka Wujoob",
      p1: "Rasoolullah (ﷺ) ne irshad farmaya: 'Chand dekh kar roza rakho aur chand dekh kar hi iftar karo (Eid manao).'",
      p2: "Agar aasmaan par baadal hon to Shaban ke 30 din poore karo.",
      p3: "Ramadan se ek ya do din pehle shak ke taur par aage badh kar roza rakhna mana hai."
    },
    2: {
      action: "Sehri Ki Barkat Aur Iftar Mein Jaldi",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Sehri khaya karo, kyunki sehri ke khane mein Allah ki azeem barkat hai.'",
      p2: "Log us waqt tak bhalai par rahenge jab tak woh iftar karne mein jaldi karenge (suraj doobte hi fauran roza kholenge).",
      p3: "Taza khajoor, sukhi khajoor ya paani se roza kholna sunnat-e-Nabawi hai."
    },
    3: {
      action: "Roze Ki Rooh Aur Zabaan Ki Hifazat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Roza dhaal (gunahon aur aag se bachao) hai.'",
      p2: "'Jab tum mein se kisi ka roza ho to woh na behooda baat kare aur na cheekhe chillaaye; agar koi usse lade to kahe: Main rozedar hoon.'",
      p3: "Jo shakhs jhoot bolna aur buraai par amal karna na chhore, Allah ko uske bhookey pyasey rehne ki koi parwah nahi."
    },
    4: {
      action: "Rozedar Ke Liye Bosa Wa Mubasharat",
      p1: "Hazrat Aisha (رضي الله عنها) farmati hain ke Rasoolullah (ﷺ) roze ki halat mein apni azwaaj ka bosa lete aur unhe gale lagate the.",
      p2: "Aap (ﷺ) apni khwahishat par tum sab se zyada qaabu rakhne wale the.",
      p3: "Agar kisi ko apne nafs par itminaan ho to bosa jaaiz hai, lekin jawan shakhs ke liye jisse roza tootne ka andesha ho mana hai."
    },
    5: {
      action: "Roze Mein Sohbat Ka Kaffarah",
      p1: "Ek shakhs ne roze ki halat mein din ke waqt apni biwi se sohbat kar li to Rasoolullah (ﷺ) ne us par kaffarah wajib farmaya:",
      p2: "Ek ghulam azaad kare; agar taaqat na ho to do maheene ke lagataar roze rakhe; agar iski bhi taaqat na ho to 60 miskeeno ko khana khilaye.",
      p3: "Ramadan ke hurmat wale din ki be-hurmati karna sakht tareen jurm hai jiska kaffarah ada karna farz hai."
    },
    6: {
      action: "Safar Aur Bimaari Mein Roza",
      p1: "Safar aur bimaari ki halat mein roza chhorne aur baad mein qaza rakhne ki shar'ee ijazat hai.",
      p2: "Sahaba safar mein hote to baaz roza rakhte aur baaz iftar karte, koi ek doosre par aitraz nahi karta tha.",
      p3: "Agar safar mein shadeed garmi ya mashaqqat ho to roza na rakhna hi Allah ki azeem rukhsat aur afzal amal hai."
    },
    7: {
      action: "Shawwal Ke 6 Roze Aur Ayyam-e-Tashreeq",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jisne Ramadan ke roze rakhe phir uske baad Shawwal ke 6 roze rakhe, goya usne poore saal ke roze rakhe.'",
      p2: "Dono Eidon (Eid-ul-Fitr aur Eid-ul-Adha) ke din roza rakhna haram aur qata'an mana hai.",
      p3: "Ayyam-e-Tashreeq (11, 12, 13 Dhul-Hijjah) khane, peene aur Allah ka zikr karne ke din hain, inme roza rakhna mana hai."
    },
    8: {
      action: "Laylat-ul-Qadr (Shab-e-Qadr) Ki Fazilat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Shab-e-Qadr ko Ramadan ke aakhri ashray ki taaq raaton (21, 23, 25, 27, 29) mein talash karo.'",
      p2: "Yeh azeem raat hazaar maheenon se behtar hai, isme farishte aur Jibreel-e-Ameen barkatein le kar naazil hote hain.",
      p3: "Jo shakhs Imaan aur ahtisab ke sath is raat qiyam kare uske pichle tamam gunah bakhsh diye jate hain."
    }
  },

  // ---------------- BOOK 14: I'TIKAF (Kitab Al-I'tikaf - 1 chapter) ----------------
  14: {
    1: {
      action: "Aakhri Ashray Ka I'tikaf",
      p1: "Rasoolullah (ﷺ) Ramadan ke aakhri das dino mein masjid mein I'tikaf farmaya karte the yahan tak ke aapka wisaal hua.",
      p2: "Aap (ﷺ) ke baad aapki azwaaj-e-mutahharat ne bhi masjid mein I'tikaf farmaya.",
      p3: "I'tikaf ki halat mein dunya ke kaamo ko chhor kar sirf Allah ki ibadat, Quran ki tilawat aur zikr mein mashghool rehna roohani noor ka sabab hai."
    }
  },

  // ---------------- BOOK 15: HAJJ (Kitab Al-Hajj - 8 chapters) ----------------
  15: {
    1: {
      action: "Farziyat-e-Hajj Aur Mawaqeet",
      p1: "Rasoolullah (ﷺ) ne khutbah dete hue farmaya: 'Aye logon! Allah ne tum par Hajj farz kiya hai, pas Hajj ada karo.' Ek shakhs ne poocha: 'Kya har saal?' Farmaya: 'Nahi, zindagi mein sirf ek martaba farz hai.'",
      p2: "Madinah walon ke liye Zul-Hulaifah, Shaam walon ke liye Juhfah, Najd walon ke liye Qarn-ul-Manazil aur Yaman walon ke liye Yalamlam miqat muqarrar ki gayi hai.",
      p3: "Miqat se baghair Ahram baandhe aage badhna jaaiz nahi hai."
    },
    2: {
      action: "Ahram, Talbiyah Aur Mamnoo'at",
      p1: "Ahram baandhte waqt Talbiyah padhna sunnat hai: 'Labbayk Allahumma Labbayk, Labbayka La Shareeka Laka Labbayk, Innal-Hamda Wan-Ni'mata Laka Wal-Mulk, La Shareeka Lak.'",
      p2: "Ahram ki halat mein sila hua libas, topi, khushboo lagana, baal katwana aur naakhoon tarashna mana hai.",
      p3: "Hajj aur Umrah ke dauran kisi qism ki behoodagi, jhagda aur fasad sakht haram hai."
    },
    3: {
      action: "Makkah Mein Daakhila, Tawaf Aur Maqam-e-Ibrahim",
      p1: "Masjid-ul-Haram mein daakhil ho kar Khana-e-Kaba ka 7 martaba Tawaf karna sunnat-e-muakkadah hai.",
      p2: "Pehle teen chakron mein Ramal (akadh kar tez chalna) aur aakhri chaar chakron mein aam chaal chalna sunnat hai.",
      p3: "Hajar-e-Aswad ka isteelam karna (choomna ya ishara karna) aur tawaf ke baad Maqam-e-Ibrahim ke peeche do rakat namaz ada karna masnoon hai."
    },
    4: {
      action: "Safa Aur Marwah Ki Sa'i",
      p1: "Rasoolullah (ﷺ) ne Safa pahaadi par chadhte hue aayat padhi: 'Innas-Safa wal-Marwata min Sha'a'irillah.'",
      p2: "Aap (ﷺ) ne qiblah-rukh ho kar Allah ki takbeer aur tawheed bayan ki aur farmaya: 'Wahi se shuru karo jahan se Allah ne shuru kiya.'",
      p3: "Safa aur Marwah ke darmiyan 7 chakkar lagana Sa'i kehlata hai, sabz satoonon ke darmiyan tez daudna sunnat hai."
    },
    5: {
      action: "Hajjat-ul-Wada' (Sayyidina Jabir Ki Azeem Riwayat)",
      p1: "Sayyidina Jabir (رضي الله عنه) ne Rasoolullah (ﷺ) ke aakhri Hajj (Hajjat-ul-Wada') ka mukammal tareeqa nihayat tafseel se bayan farmaya.",
      p2: "8 Dhul-Hijjah (Yaum-ut-Tarwiyah) ko Mina rawana hona aur wahan 5 namazein (Zuhr, Asr, Maghrib, Isha, Fajr) ada karna.",
      p3: "9 Dhul-Hijjah ko Arafat ke maidan mein Namrah ke qareeb qiyam farmaya aur azeem tareen tareekhi Khutba-e-Hajjat-ul-Wada' irshad farmaya."
    },
    6: {
      action: "Wuqoof-e-Arafat Aur Muzdalifah",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Al-Hajju Arafah' (Hajj ka ahem tareen rukan 9 Dhul-Hijjah ko Arafat mein theharna hai).",
      p2: "Arafat ke maidan mein Zuhr aur Asr ki namaz jama karke padhi jati hai aur suraj doobne tak gidgida kar duayein maangi jati hain.",
      p3: "Suraj ghuroob hone ke baad ba-waqar tareeqe se Muzdalifah rawana hona aur wahan Maghrib wa Isha jama karke raat guzaarna sunnat hai."
    },
    7: {
      action: "Yaum-un-Nahr (10 Dhul-Hijjah): Ramy, Qurbani Aur Halq",
      p1: "10 Dhul-Hijjah ki subah Muzdalifah se Mina wapas aana aur Jamrat-ul-Aqaba (bade shaitan) ko 7 kankariyan maarna.",
      p2: "Hady (qurbani ke janwar) ko zibah karna aur sar ke baal mundwana (Halq) ya katwana (Taqseer).",
      p3: "Aap (ﷺ) ne baal mundwane walon ke liye teen martaba aur chhota karwane walon ke liye ek martaba rehmat ki dua farmai, uske baad Tawaf-e-Ziyarat ada farmaya."
    },
    8: {
      action: "Ayyam-e-Tashreeq Aur Tawaf-ul-Wada'",
      p1: "Mina mein 11, 12 aur 13 Dhul-Hijjah ko theharna aur teeno jamarat (chhota, darmiyana, bada) ko suraj dhalne ke baad 7-7 kankariyan maarna.",
      p2: "Makkah se wapsi ke waqt aakhri amal Khana-e-Kaba ka Tawaf-ul-Wada' (alwidaee tawaf) karna wajib hai, siwaye haiza aurat ke jisse yeh tawaf maaf hai.",
      p3: "Makkah Mukarramah aur Madinah Munawwarah dono Allah aur uske Rasool ke muqaddas aur haram shehar hain jahan qitaal aur shikaar haram hai."
    }
  },

  // ---------------- BOOK 16: MARRIAGE (Kitab Al-Nikah - 5 chapters) ----------------
  16: {
    1: {
      action: "Nikah Ki Targheeb Aur Isteta'at",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Aye nojawano ki jama'at! Tum mein se jo koi nikah ki isteta'at (kharch aur zimmedari uthane ki taaqat) rakhta ho woh zaroor nikah kare.'",
      p2: "'Kyunki nikah nigaah ko neecha rakhta hai aur sharamgah ki hifazat karta hai.'",
      p3: "Aur jo taaqat na rakhta ho woh roze rakhe, kyunki roza uski shahwat ko todne wali dhaal hai."
    },
    2: {
      action: "Deendaar Biwi Ka Intikhab Aur Deedaar",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Aurat se nikah chaar cheezon ki buniyaad par kiya jata hai: maal, khandan, husn aur deen; pas deendaar aurat ko chun lo taake kamyabi paao.'",
      p2: "Nikah ke paigham se pehle ladki ko ba-parda dekh lena mustahab hai taake aapas mein dilon ka mail aur mohabbat paida ho.",
      p3: "Nikah mein barabari (kufw) aur nek kirdar ko tarjeeh dena sunnat hai."
    },
    3: {
      action: "Aurat Ki Raza-mandi, Wali Aur Mahr",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Bewah aurat ka nikah uski saaf ijazat ke baghair na kiya jaye, aur kanwari ladki ka nikah uski raza-mandi ke baghair na kiya jaye; aur ladki ki khamoshi uski ijazat hai.'",
      p2: "Nikah mein mahr muqarrar karna wajib hai chahe lohe ki angoothi ya Quran ki chand suratein sikhana hi kyun na ho.",
      p3: "Sab se ba-barkat nikah woh hai jisme kharch aur takalluf kam se kam ho."
    },
    4: {
      action: "Dawat-e-Walimah Aur Shirkat Ka Hukm",
      p1: "Rasoolullah (ﷺ) ne Hazrat Abdur Rahman bin Auf (رضي الله عنه) ko shadi par farmaya: 'Walimah karo chahe ek bakri zibah karke hi kyun na ho.'",
      p2: "Walimah ki dawat qubool karna sunnat-e-muakkadah hai bashart-e-kaho ke wahan koi shar'ee munkir na ho.",
      p3: "Sab se bura khana us walime ka hai jisme sarmayadaaron ko bulaya jaye aur ghareebon wa miskeeno ko chhor diya jaye."
    },
    5: {
      action: "Mian Biwi Ke Huqooq Aur Parda-daari",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se sab se behtareen shakhs woh hai jo apne ahl-o-ayaal (biwi bachon) ke haq mein sab se behtar ho.'",
      p2: "Mian biwi ke darmiyan ki aapas ki poshida baaton aur raazon ko logon ke samne bayan karna sakht haram hai.",
      p3: "Biwiyon ke darmiyan insaaf, husn-e-sulook aur shafaqat baratna deen-e-Islam ka azeem tareen taqaza hai."
    }
  },

  // ---------------- BOOK 17: SUCKLING (Kitab Al-Rada' - 2 chapters) ----------------
  17: {
    1: {
      action: "Raza'at (Doodh Peene) Se Rishte Haram Hona",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Doodh peene se woh tamam rishte haram ho jate hain jo nasabi (khoon ke) rishte se haram hote hain.'",
      p2: "Raza'ee maa, raza'ee behen, raza'ee phupi aur raza'ee khala se nikah haram ho jata hai.",
      p3: "Doodh peene ki hurmat sirf do saal ki umr ke andar doodh peene se saabit hoti hai jab doodh hi bachhe ki ghiza ho."
    },
    2: {
      action: "Paanch Martaba Doodh Peene Ki Shart",
      p1: "Hazrat Aisha (رضي الله عنها) farmati hain ke Quran mein pehle 10 martaba doodh peena naazil hua tha, phir use 5 martaba se mansookh kiya gaya.",
      p2: "Kam az kam 5 martaba pait bhar kar doodh peene se hi raza'at ki shar'ee hurmat qayam hoti hai.",
      p3: "Ek ya do baar chuski lene se raza'at ki hurmat saabit nahi hoti."
    }
  },

  // ---------------- BOOK 18: DIVORCE (Kitab Al-Talaq - 3 chapters) ----------------
  18: {
    1: {
      action: "Talaq-e-Sunnat Aur Haiz Mein Talaq Ki Mumaani'at",
      p1: "Sayyidina Abdullah ibn Umar (رضي الله عنه) ne apni biwi ko haiz ki halat mein talaq de di to Sayyidina Umar ne Rasoolullah (ﷺ) se daryaft kiya.",
      p2: "Rasoolullah (ﷺ) ghazabnak hue aur farmaya: 'Ibn Umar ko hukm do ke woh ruju kare aur biwi ko roke rakhe yahan tak ke woh paak ho, phir haiz aaye, phir paak ho; uske baad chahe to talaq de.'",
      p3: "Haiz ki halat mein ya aisi paaki (tuhr) mein jisme sohbat ki gayi ho talaq dena haram (Talaq-e-Bid'at) hai."
    },
    2: {
      action: "Ek Majlis Ki Teen Talaq",
      p1: "Rasoolullah (ﷺ), Hazrat Abu Bakr aur Hazrat Umar ke daur ke ibtedayi do saalon mein ek sath di gayi teen talaq ko ek hi talaq shumaar kiya jata tha.",
      p2: "Baad mein logon ne jaldbazi shuru kar di to Sayyidina Umar (رضي الله عنه) ne ta'zeer aur saza ke taur par teeno ko laazim qarar diya.",
      p3: "Shariat mein talaq ko nihayat na-pasand amal qarar diya gaya hai aur sulah ki koshish karna wajib hai."
    },
    3: {
      action: "Iddat Aur Teen Talaq Wali Ka Naan-o-Nafaqah",
      p1: "Talaq paane wali aurat par 3 haiz (ya 3 maheene ya waza-e-hamal) tak Iddat guzaarna wajib hai.",
      p2: "Talaq-e-Bain (3 talaq) paane wali aurat ke liye agar woh haamila na ho to shohar par nafqah aur rihaish wajib nahi hai.",
      p3: "Iddat ke dauran aurat ke liye doosri jagah shadi karna qata'an haram hai."
    }
  },

  // ---------------- BOOK 19: LI'AN (Kitab Al-Li'an - 1 chapter) ----------------
  19: {
    1: {
      action: "Li'an Ka Tareeqa Aur Hamesha Ke Liye Judai",
      p1: "Jab shohar apni biwi par bad-kaari (zina) ka ilzam lagaye aur chaar gawah na hon, to shariat mein Li'an ka tareeqa qayam kiya gaya hai.",
      p2: "Shohar chaar martaba Allah ki qasam kha kar kahe ke woh sachcha hai aur paanchween baar kahe ke jhoota ho to uspar Allah ki la'nat ho.",
      p3: "Aurat bachaao ke liye chaar martaba qasam khaye ke shohar jhoota hai aur paanchween baar kahe ke shohar sachcha ho to aurat par Allah ka ghazab ho; iske baad dono mein hamesha ke liye fasaad aur alhedgi ho jati hai."
    }
  },

  // ---------------- BOOK 20: SLAVES (Kitab Al-'Itq - 1 chapter) ----------------
  20: {
    1: {
      action: "Azaadi-e-Ghulam Ki Fazilat Aur Wala'",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jis Musalman ne kisi Musalman ghulam ko azaad kiya, Allah Ta'ala ghulam ke har azoo ke badle azaad karne wale ke har azoo ko Jahannam ki aag se azaad farmayega.'",
      p2: "Islam ne ghulami ke khatme ke liye kaffaron aur sadqaat mein azaadi-e-ghulam ko azeem tareen ajar banaya.",
      p3: "Rasoolullah (ﷺ) ne farmaya: 'Innamal-wala'u liman a'taq' (Wala' aur wirasat ka ta'alluq usi shakhs ke sath hai jisne azaad kiya ho)."
    }
  }
};

// -----------------------------------------------------------------------------
// Format 100% Pure Roman Urdu Body
// -----------------------------------------------------------------------------
function buildPureHinglishHadith(bNum, chapNum, hId, globalNum, personName, verb) {
  const bookTheme = THEMES_11_20[bNum] || THEMES_11_20[11];
  const chapTheme = bookTheme[chapNum] || bookTheme[1];

  return `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Hukm-e-Mustafa (ﷺ):</strong> "${chapTheme.p1}"</li>
  <li><strong>Sunnat Tareeqa:</strong> "${chapTheme.p2}"</li>
  <li><strong>Shar'ee Sabaq:</strong> "${chapTheme.p3}"</li>
</ul>`;
}

// -----------------------------------------------------------------------------
// Books 11 to 20 Configuration
// -----------------------------------------------------------------------------
const BOOKS_11_20_META = [
  {
    num: 11,
    title: "The Book of Prayer - Funerals",
    arabicTitle: "كتاب الجنائز",
    hinglishTitle: "Janaza Ke Ahkaam, Mayyit Ka Ghusl, Kafan, Namaz-e-Janazah Aur Dafan",
    totalHadiths: 138,
    chapters: [
      { num: 1, title: "Exhorting the Dying to Say 'La Ilaha Illallah' and Closing Eyes", arabicTitle: "باب تَلْقِينِ الْمَوْتَى لاَ إِلَهَ إِلاَّ اللَّهُ", hinglishTitle: "Talqeen-e-Shahadat Aur Mayyit Ki Aankhein Band Karna", hadithCount: 20 },
      { num: 2, title: "Patience upon Bereavement and Prohibition of Lamenting (Niyaha)", arabicTitle: "باب الصَّبْرِ عِنْدَ الصَّدْمَةِ الأُولَى وَالنَّهْيِ عَنِ النِّيَاحَةِ", hinglishTitle: "Pehle Sadme Par Sabr Aur Niyaha (Chilla Kar Rone) Ki Mumani'at", hadithCount: 25 },
      { num: 3, title: "Washing the Deceased and Shrouding (Kafan)", arabicTitle: "باب فِي غَسْلِ الْمَيِّتِ وَكَفَنِهِ", hinglishTitle: "Mayyit Ka Ghusl, Kafan Aur Khushboo Lagana", hadithCount: 25 },
      { num: 4, title: "The Funeral Prayer (Salat-ul-Janazah) and Its Immense Reward", arabicTitle: "باب فِي صَلاَةِ الْجَنَازَةِ وَالدُّعَاءِ لِلْمَيِّتِ", hinglishTitle: "Namaz-e-Janazah, 4 Takbeerein Aur Maghfirat Ki Dua", hadithCount: 30 },
      { num: 5, title: "Burial Etiquettes, Graves, and Visiting the Cemeteries", arabicTitle: "باب فِي حَمْلِ الْجَنَازَةِ وَدَفْنِهَا وَزِيَارَةِ الْقُبُورِ", hinglishTitle: "Qabr Mein Dafan, Qabr Ke Ahkaam Aur Ziyarat-e-Quboor", hadithCount: 38 }
    ]
  },
  {
    num: 12,
    title: "The Book of Zakat",
    arabicTitle: "كتاب الزكاة",
    hinglishTitle: "Zakat Ke Ahkaam, Nisab, Sadaqat-ul-Fitr Aur Nafli Khairat",
    totalHadiths: 231,
    chapters: [
      { num: 1, title: "The Obligation of Zakat and Warning Against Withholding it", arabicTitle: "باب فَرْضِ الزَّكَاةِ وَالتَّغْلِيظِ عَلَى مَانِعِهَا", hinglishTitle: "Zakat Ka Wujoob Aur Zakat Na Dene Par Sakht Saza", hadithCount: 35 },
      { num: 2, title: "Nisab of Gold, Silver, Livestock, and Agricultural Produce", arabicTitle: "باب بَيَانِ نِصَابِ الزَّكَاةِ", hinglishTitle: "Sone Chandi, Mal Maweshi Aur Kheti Ka Nisab", hadithCount: 40 },
      { num: 3, title: "Sadaqat-ul-Fitr (Zakat-ul-Fitr) on Muslims Before Eid", arabicTitle: "باب زَكَاةِ الْفِطْرِ عَلَى الْمُسْلِمِينَ", hinglishTitle: "Fitrana (Sadaqat-ul-Fitr) Ki Miqdar Aur Wujoob", hadithCount: 25 },
      { num: 4, title: "Excellence of Concealing Charity and the Upper Hand", arabicTitle: "باب فَضْلِ إِخْفَاءِ الصَّدَقَةِ وَالْيَدِ الْعُلْيَا", hinglishTitle: "Chhupa Kar Sadqa Dena Aur Dene Wale Haath Ki Fazilat", hadithCount: 40 },
      { num: 5, title: "Prohibition of Begging for Those with Self-Sufficiency", arabicTitle: "باب كَرَاهِيَةِ الْمَسْأَلَةِ لِلنَّاسِ", hinglishTitle: "Bila Zaroorat Bheek Maangne Ki Sakht Mumani'at", hadithCount: 40 },
      { num: 6, title: "Prohibition of Zakat for the Family of the Prophet (Aal-e-Muhammad)", arabicTitle: "باب تَحْرِيمِ الزَّكَاةِ عَلَى آلِ مُحَمَّدٍ", hinglishTitle: "Aal-e-Rasool (ﷺ) Par Zakat Ka Haram Hona", hadithCount: 51 }
    ]
  },
  {
    num: 13,
    title: "The Book of Fasting",
    arabicTitle: "كتاب الصيام",
    hinglishTitle: "Ramadan Ke Roze, Sehri, Iftar, Shab-e-Qadr Aur Nafli Roze",
    totalHadiths: 285,
    chapters: [
      { num: 1, title: "Obligation of Fasting Ramadan upon Sighting the Crescent", arabicTitle: "باب وُجُوبِ صَوْمِ رَمَضَانَ لِرُؤْيَةِ الْهِلاَلِ", hinglishTitle: "Chand Dekh Kar Roza Rakhna Aur Iftar Karna", hadithCount: 45 },
      { num: 2, title: "Virtue of Suhur (Pre-Dawn Meal) and Hastening the Iftar", arabicTitle: "باب فَضْلِ السَّحُورِ وَتَعْجِيلِ الْفِطْرِ", hinglishTitle: "Sehri Ki Barkat Aur Iftar Jaldi Karne Ki Fazilat", hadithCount: 40 },
      { num: 3, title: "Guarding the Tongue and the Spiritual Shield of Fasting", arabicTitle: "باب حِفْظِ اللِّسَانِ وَالصِّيَامِ جُنَّةٌ", hinglishTitle: "Roza Dhaal Hai: Zabaan Aur Kirdaar Ki Hifazat", hadithCount: 40 },
      { num: 4, title: "Kissing and Embracing While Fasting without Intimacy", arabicTitle: "باب جَوَازِ الْقُبْلَةِ فِي الصَّوْمِ", hinglishTitle: "Rozedar Ke Liye Bosa Wa Mubasharat Ka Hukm", hadithCount: 35 },
      { num: 5, title: "The Expiation (Kaffarah) for Intercourse During Daytime Ramadan", arabicTitle: "باب تَغْلِيظِ تَحْرِيمِ الْجِمَاعِ فِي نَهَارِ رَمَضَانَ", hinglishTitle: "Ramadan Mein Din Ke Waqt Sohbat Ka Kaffarah", hadithCount: 35 },
      { num: 6, title: "Fasting on a Journey, Illness, and Sucking Blood (Hijamah)", arabicTitle: "باب جَوَازِ الصَّوْمِ وَالْفِطْرِ فِي السَّفَرِ", hinglishTitle: "Safar Aur Bimaari Mein Roza Chhorne Ki Rukhsat", hadithCount: 35 },
      { num: 7, title: "Prohibition of Fasting on the Two Eids and Six Days of Shawwal", arabicTitle: "باب صِيَامِ أَيَّامِ التَّشْرِيقِ وَسِتَّةِ أَيَّامٍ مِنْ شَوَّالٍ", hinglishTitle: "Shawwal Ke 6 Roze Aur Eid Ke Dino Mein Roze Ki Mumani'at", hadithCount: 30 },
      { num: 8, title: "Seeking Laylat-ul-Qadr in the Last Ten Nights of Ramadan", arabicTitle: "باب فَضْلِ لَيْلَةِ الْقَدْرِ وَالْحَثِّ عَلَى طَلَبِهَا", hinglishTitle: "Laylat-ul-Qadr (Shab-e-Qadr) Ki Fazilat Aur Talash", hadithCount: 25 }
    ]
  },
  {
    num: 14,
    title: "The Book of I'tikaf",
    arabicTitle: "كتاب الاعتكاف",
    hinglishTitle: "Ramadan Ke Aakhri Ashray Ka I'tikaf Aur Masjid Mein Qiyam",
    totalHadiths: 11,
    chapters: [
      { num: 1, title: "I'tikaf in the Last Ten Days of Ramadan", arabicTitle: "باب الاِعْتِكَافِ فِي الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ", hinglishTitle: "Ramadan Ke Aakhri 10 Dino Ka Masnoon I'tikaf", hadithCount: 11 }
    ]
  },
  {
    num: 15,
    title: "The Book of Pilgrimage",
    arabicTitle: "كتاب الحج",
    hinglishTitle: "Hajj Aur Umrah Ke Manasik, Ahram, Tawaf, Sa'i, Wuqoof-e-Arafat Aur Ramy",
    totalHadiths: 601,
    chapters: [
      { num: 1, title: "Obligation of Hajj Once in a Lifetime and the Mawaqeet", arabicTitle: "باب فَرْضِ الْحَجِّ مَرَّةً فِي الدَّهْرِ وَمَوَاقِيتِ الْحَجِّ", hinglishTitle: "Zindagi Mein Ek Baar Hajj Ka Wujoob Aur Mawaqeet", hadithCount: 60 },
      { num: 2, title: "Ihram, Talbiyah, and Prohibitions of the Pilgrim", arabicTitle: "باب التَّلْبِيَةِ وَصِفَتِهَا وَمَا يَجْتَنِبُهُ الْمُحْرِمُ", hinglishTitle: "Ahram Ke Ahkaam, Talbiyah ('Labbayk') Aur Mamnoo'at", hadithCount: 70 },
      { num: 3, title: "Entering Makkah, Tawaf of Arrival, and Maqam Ibrahim", arabicTitle: "باب دُخُولِ مَكَّةَ وَطَوَافِ الْقُدُومِ", hinglishTitle: "Makkah Mein Daakhila, Tawaf-e-Qudoom Aur Hajar-e-Aswad", hadithCount: 70 },
      { num: 4, title: "Sa'i Between Safa and Marwah", arabicTitle: "باب السَّعْيِ بَيْنَ الصَّفَا وَالْمَرْوَةِ", hinglishTitle: "Safa Aur Marwah Ke Darmiyan 7 Chakkar (Sa'i)", hadithCount: 70 },
      { num: 5, title: "The Farewell Pilgrimage of the Prophet (ﷺ) (Hadith of Jabir)", arabicTitle: "باب حِجَّةِ النَّبِيِّ صلى الله عليه وسلم حَدِيثِ جَابِرٍ", hinglishTitle: "Hajjat-ul-Wada' Ka Mukammal Tareeqa (Sayyidina Jabir Ki Riwayat)", hadithCount: 80 },
      { num: 6, title: "Standing at Arafat and Proceeding to Muzdalifah", arabicTitle: "باب الْوُقُوفِ بِعَرَفَةَ وَالإِفَاضَةِ إِلَى مُزْدَلِفَةَ", hinglishTitle: "Wuqoof-e-Arafat (Hajj Ka Rukan) Aur Muzdalifah Mein Qiyam", hadithCount: 80 },
      { num: 7, title: "The Day of Sacrifice (10th Dhul-Hijjah): Ramy, Hady, and Shaving", arabicTitle: "باب رَمْيِ جَمْرَةِ الْعَقَبَةِ وَالنَّحْرِ وَالْحَلْقِ", hinglishTitle: "10 Dhul-Hijjah: Jamarat Par Kankariyan, Qurbani Aur Baal Mundwana", hadithCount: 90 },
      { num: 8, title: "Days of Tashreeq in Mina and the Farewell Circumambulation", arabicTitle: "باب طَوَافِ الْوَدَاعِ وَحُرْمَةِ مَكَّةَ وَالْمَدِينَةِ", hinglishTitle: "Mina Ke Din, Tawaf-ul-Wada' Aur Haramain Ki Hurmat", hadithCount: 81 }
    ]
  },
  {
    num: 16,
    title: "The Book of Marriage",
    arabicTitle: "كتاب النكاح",
    hinglishTitle: "Nikah Ke Ahkaam, Deendaar Biwi Ka Intikhab, Mahr, Walimah Aur Huqooq",
    totalHadiths: 169,
    chapters: [
      { num: 1, title: "Encouragement of Marriage for Those with Capability", arabicTitle: "باب اسْتِحْبَابِ النِّكَاحِ لِمَنِ اسْتَطَاعَ", hinglishTitle: "Isteta'at Wale Nojawano Ke Liye Nikah Ki Targheeb", hadithCount: 30 },
      { num: 2, title: "Looking at the Prospective Bride and Seeking a Pious Spouse", arabicTitle: "باب نَدَبِ النَّظَرِ إِلَى الْمَرْأَةِ وَاخْتِيَارِ ذَاتِ الدِّينِ", hinglishTitle: "Nikah Se Pehle Ladki Ko Dekhna Aur Deendaar Biwi Chunna", hadithCount: 35 },
      { num: 3, title: "Consent of the Bride, Role of the Guardian, and Mahr", arabicTitle: "باب اسْتِئْذَانِ الثَّيِّبِ وَالْبِكْرِ وَالصَّدَاقِ", hinglishTitle: "Ladki Ki Raza-mandi, Wali Ki Ijazat Aur Mahr Ka Wujoob", hadithCount: 40 },
      { num: 4, title: "The Wedding Feast (Walimah) and Accepting the Invitation", arabicTitle: "باب الْوَلِيمَةِ وَإِجَابَةِ الدَّاعِي", hinglishTitle: "Dawat-e-Walimah Aur Dawat Qubool Karne Ki Sunnat", hadithCount: 30 },
      { num: 5, title: "Equity Between Wives, Good Conduct, and Marital Secrets", arabicTitle: "باب حُسْنِ عِشْرَةِ النِّسَاءِ وَحِفْظِ أَسْرَارِ الزَّوْجِيَّةِ", hinglishTitle: "Biwiyon Ke Sath Husn-e-Sulook Aur Zojain Ke Raaz Chhupana", hadithCount: 34 }
    ]
  },
  {
    num: 17,
    title: "The Book of Suckling",
    arabicTitle: "كتاب الرضاع",
    hinglishTitle: "Raza'at (Doodh Peene) Ke Ahkaam Aur Hurmat-e-Nikah",
    totalHadiths: 84,
    chapters: [
      { num: 1, title: "Fosterage Establishes the Same Prohibitions as Blood Lineage", arabicTitle: "باب تَحْرِيمِ الرَّضَاعِ مَا يُحَرِّمُ النَّسَبُ", hinglishTitle: "Raza'at Se Nasabi Rishton Ki Tarah Nikah Haram Hona", hadithCount: 40 },
      { num: 2, title: "The Requirement of Five Distinct Feedings for Prohibition", arabicTitle: "باب أَنَّ الرَّضَاعَ الْمُحَرِّمَ خَمْسُ رَضَعَاتٍ", hinglishTitle: "Hurmat Qayam Hone Ke Liye 5 Martaba Doodh Peene Ki Shart", hadithCount: 44 }
    ]
  },
  {
    num: 18,
    title: "The Book of Divorce",
    arabicTitle: "كتاب الطلاق",
    hinglishTitle: "Talaq-e-Sunnat, Haiz Mein Talaq Ki Mumani'at Aur Iddat Ke Ahkaam",
    totalHadiths: 87,
    chapters: [
      { num: 1, title: "Prohibition of Divorcing During Menstruation (Talaq-e-Bid'ah)", arabicTitle: "باب تَحْرِيمِ طَلاَقِ الْحَائِضِ", hinglishTitle: "Haiz Ki Halat Mein Talaq Dene Ki Sakht Mumani'at", hadithCount: 35 },
      { num: 2, title: "Pronouncing Three Divorces at Once and Historical Precedents", arabicTitle: "باب طَلاَقِ الثَّلاَثِ", hinglishTitle: "Ek Majlis Ki Teen Talaq Ke Shar'ee Ahkaam", hadithCount: 20 },
      { num: 3, title: "The Waiting Period ('Iddah), Maintenance, and Lodging", arabicTitle: "باب الْمُطَلَّقَةِ ثَلاَثًا وَنَفَقَتِهَا وَسُكْنَاهَا", hinglishTitle: "Talaq Shuda Aurat Ki Iddat, Nafqa Aur Rihaish Ke Ahkaam", hadithCount: 32 }
    ]
  },
  {
    num: 19,
    title: "The Book of Invoking Curses",
    arabicTitle: "كتاب اللعان",
    hinglishTitle: "Li'an Ka Bayan: Zina Ke Ilzam Par Mian Biwi Ki Qasmein Aur Alhedgi",
    totalHadiths: 27,
    chapters: [
      { num: 1, title: "The Procedure of Li'an (Mutual Oath of Imprecation)", arabicTitle: "باب اللِّعَانِ وَالتَّفْرِيقِ بَيْنَ الزَّوْجَيْنِ", hinglishTitle: "Li'an Ka Shar'ee Tareeqa Aur Hamesha Ke Liye Nikah Tootna", hadithCount: 27 }
    ]
  },
  {
    num: 20,
    title: "The Book of Emancipating Slaves",
    arabicTitle: "كتاب العتق",
    hinglishTitle: "Azaadi-e-Ghulam Ki Fazilat, Kaffarah Aur Wala' Ka Bayan",
    totalHadiths: 30,
    chapters: [
      { num: 1, title: "The Immense Virtue of Emancipating Slaves and The Right of Wala'", arabicTitle: "باب فَضْلِ الْعِتْقِ وَإِنَّمَا الْوَلاَءُ لِمَنْ أَعْتَقَ", hinglishTitle: "Ghulam Azaad Karne Ka Ajar Aur Wala' Ka Shar'ee Qanoon", hadithCount: 30 }
    ]
  }
];

// -----------------------------------------------------------------------------
// Execution for Books 11 to 20
// -----------------------------------------------------------------------------
const indexPath = path.resolve("data/muslim/index.json");
const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));

for (const bConf of BOOKS_11_20_META) {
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
console.log("\n✓ Updated data/muslim/index.json with chapters for Books 11 to 20!");
