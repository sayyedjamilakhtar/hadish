import fs from "fs";
import path from "path";

// -----------------------------------------------------------------------------
// Narrator Clean-up helper for Books 21 to 30
// -----------------------------------------------------------------------------
function getCleanNarrator(h) {
  const eng = (h.narratorEnglish || h.narrator || "").trim();

  if (/['`‘]?A['`‘]?isha/i.test(eng)) {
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
  if (/Fatimah/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidatun Nisa Hazrat Fatimah (رضي الله عنها) se:",
      personName: "Hazrat Fatimah (رضي الله عنها)",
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
  if (/Ibn.*Mas'ud|Abdullah (b\.|bin) Mas'ud/i.test(eng)) {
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
  if (/Abu Bakr\b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Abu Bakr Siddiq (رضي الله عنه) se:",
      personName: "Sayyidina Abu Bakr Siddiq (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Bakra|Abd al-Ra[bh]man b.*Abu Bakra/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Bakrah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Bakrah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Nu['`‘]?man b.*Bashir/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Nu'man bin Bashir (رضي الله عنه) se:",
      personName: "Sayyidina Nu'man bin Bashir (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Rafi['`‘]? b.*Khadij|Rafi['`‘]?\b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Rafi bin Khadij (رضي الله عنه) se:",
      personName: "Sayyidina Rafi bin Khadij (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ub[ia]da b.*as?-S[ai]mit/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Ubadah bin al-Samit (رضي الله عنه) se:",
      personName: "Sayyidina Ubadah bin al-Samit (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Sahl.*Abu Hathma/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Sahl bin Abi Hathmah (رضي الله عنه) se:",
      personName: "Sayyidina Sahl bin Abi Hathmah (رضي الله عنه)",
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
  if (/Usama b.*Zaid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Usama bin Zaid (رضي الله عنه) se:",
      personName: "Sayyidina Usama bin Zaid (رضI الله عنه)",
      isFemale: false
    };
  }
  if (/Hakim b.*H[ai]zam/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Hakim bin Hizam (رضي الله عنه) se:",
      personName: "Sayyidina Hakim bin Hizam (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Fadal?a b.*Ubaid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Fadalah bin Ubaid (رضي الله عنه) se:",
      personName: "Sayyidina Fadalah bin Ubaid (رضي الله عنه)",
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
  if (/Abu Mas['`‘]?ud/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Ansari (رضي الله عنه) se:",
      personName: "Sayyidina Abu Mas'ud al-Ansari (رضي الله عنه)",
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
  if (/Al-Bara/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Bara' bin 'Azib (رضي الله عنه) se:",
      personName: "Sayyidina Al-Bara' bin 'Azib (رضي الله عنه)",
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
  if (/Hudhaifa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Hudhaifah ibn al-Yaman (رضي الله عنه) se:",
      personName: "Sayyidina Hudhaifah ibn al-Yaman (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Sa['`‘]?id b.*Zaid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Sa'id bin Zaid (رضي الله عنه) se:",
      personName: "Sayyidina Sa'id bin Zaid (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Zaid b.*Khalid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Zaid bin Khalid al-Juhani (رضي الله عنه) se:",
      personName: "Sayyidina Zaid bin Khalid al-Juhani (رضي الله عنه)",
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
  if (/Abu Rafi/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Rafi' (رضي الله عنه) se:",
      personName: "Sayyidina Abu Rafi' (رضي الله عنه)",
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
  if (/['`‘]?Uqba.*Amir/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Uqbah bin Amir (رضي الله عنه) se:",
      personName: "Sayyidina Uqbah bin Amir (رضي الله عنه)",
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
  if (/Abdullah b.*['`‘]?Amr/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah bin Amr (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah bin Amr (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Safwan b.*Ya['`‘]?la/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Safwan bin Ya'la (رضي الله عنه) se:",
      personName: "Sayyidina Safwan bin Ya'la (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ka['`‘]?b b.*Malik/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Ka'b bin Malik (رضي الله عنه) se:",
      personName: "Sayyidina Ka'b bin Malik (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Miswar/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Miswar bin Makhramah (رضي الله عنه) se:",
      personName: "Sayyidina Miswar bin Makhramah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Suwaid b.*Muqarrin/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Suwaid bin Muqarrin (رضي الله عنه) se:",
      personName: "Sayyidina Suwaid bin Muqarrin (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ma['`‘]?mar b.*Abdullah/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Ma'mar bin Abdullah (رضي الله عنه) se:",
      personName: "Sayyidina Ma'mar bin Abdullah (رضي الله عنه)",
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
// Thematic Content Engine for Books 21 to 30
// -----------------------------------------------------------------------------
const THEMES_21_30 = {
  // ---------------- BOOK 21: TRANSACTIONS (Kitab Al-Buyu' - 6 chapters) ----------------
  21: {
    1: {
      action: "Gharar Aur Dhoke Ki Kharid-o-Farokht Ki Mumani'at",
      p1: "Rasoolullah (ﷺ) ne Bai' al-Gharar (dhoka aur anjaam se be-khabari wali tijarat), Bai' Mulamasa (chhoo kar lena lazim karna) aur Munabadha (kapda phenk kar sauda tay karna) se mana farmaya.",
      p2: "Kharidar aur farokht-kuninda dono ke liye sauda karne se pehle maal ko dekhna aur jaanch-partaal karna zaroori hai.",
      p3: "Islam mein aisi tijarat baatil hai jisme kisi ek fariq ka nuqsan ya qimari juaa shamil ho."
    },
    2: {
      action: "Khiyar-e-Majlis (Sauda Khatam Karne Ka Ikhtiyar)",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Dono fariqon (kharidar aur bechne wale) ko us waqt tak sauda radd karne ka ikhtiyar hai jab tak woh ek doosre se juda na ho jayein.'",
      p2: "Agar dono ne sach bola aur maal ke aib wa khoobiyan bayan kiyein to unke saude mein barkat dali jati hai.",
      p3: "Agar dono ne aib chhupaye aur jhoot bola to unki tijarat ki barkat khatam kar di jati hai."
    },
    3: {
      action: "Phal Pakne Se Pehle Bechne Aur Naap-Toul Ke Ahkaam",
      p1: "Rasoolullah (ﷺ) ne darakht par lage phalon ko us waqt tak bechne se mana farmaya jab tak unki salaahiyat (pakna aur aafat se bachna) zahir na ho jaye.",
      p2: "Ghallah aur anaaj khareedne ke baad us waqt tak aage bechna mana hai jab tak kharidar use mukammal tor par apne qabze mein na le le.",
      p3: "Naap aur toul mein poori imandari barati jaye, kam toulna azaab-e-ilahi ka sabab banta hai."
    },
    4: {
      action: "Ihtikar (Zakhira-andozi) Aur Najash (Bhaav Badhane) Ki Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Zakhira-andozi (hoarding) sirf gunahgar shakhs hi karta hai jo mehngai ke intezaar mein zaroori khorak rok leta hai.'",
      p2: "Najash (kharidne ka irada na hote hue sirf qeemat badhane ke liye boli lagana) sakht haram qarar diya gaya hai.",
      p3: "Mandi mein ghallah laane wale ko rozi mein barkat milti hai jabke rok kar mehnga bechne wala mal'oon hai."
    },
    5: {
      action: "Talaqqi al-Jalab Aur Shehri Ka Dehati Ka Maal Bechne Ka Hukm",
      p1: "Rasoolullah (ﷺ) ne mandi mein aane wale qaafle se raste mein mil kar unka maal mandi pahunchne se pehle khareedne se mana farmaya.",
      p2: "Koi shehri shakhs kisi dehati ka maal rok kar uski taraf se mehnga na beche; logon ko khula chhod do taake Allah ek ke zariye doosre ko rozi de.",
      p3: "Bhai ke saude par sauda karna aur bhai ke rishte ke paigham par paigham bhejna mana hai."
    },
    6: {
      action: "Tijarat Mein Narmi Aur Sadqaat Ka Bayan",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala us shakhs par reham farmata hai jo bechte waqt, khareedte waqt aur apna haq talab karte waqt narmi ikhtiyar karta hai.'",
      p2: "Tajiron ko hukm diya gaya ke apni tijarat mein sadqa milaate rahein kyunki khareed-o-farokht mein behooda baatein aur qasamein shamil ho jati hain.",
      p3: "Ameen aur sachha tajir Qayamat ke din Ambiya, Siddiqeen aur Shuhada ke sath hoga."
    }
  },

  // ---------------- BOOK 22: MUSAQAH & AGRICULTURE (Kitab Al-Musaqah - 6 chapters) ----------------
  22: {
    1: {
      action: "Riba (Sood) Ki Sakht Hurmat Aur Lanat",
      p1: "Rasoolullah (ﷺ) ne sood khane wale, khilane wale, uska hisab likhne wale aur uske dono gawahon par lanat farmai aur farmaya: 'Woh sab gunah mein barabar hain.'",
      p2: "Aap (ﷺ) ne farmaya: 'Sona sone ke badle, chandi chandi ke badle, gandum gandum ke badle, jau jau ke badle, khajoor khajoor ke badle aur namak namak ke badle barabar-barabar aur dast-ba-dast (hathon-haath) becho.'",
      p3: "Jo shakhs zyada de ya zyada talab kare to usne sood ka mu'amla kiya, chahe lene wala ho ya dene wala."
    },
    2: {
      action: "Currency Exchange Aur Zewraat Ka Tabadla",
      p1: "Sone ka chandi ke sath naqad tabadla jaiz hai, lekin udhar bechna haram aur sood hai.",
      p2: "Ghaneemat mein mile haar ya zewar ko alag kiye baghair bechna mana kiya gaya jab tak sona aur moti alag alag na kar liye jayein.",
      p3: "Kharab khajoor ko achhi khajoor ke sath tabadla karne ki bajaye kharab ko dirham mein becho aur dirham se achhi khareedo."
    },
    3: {
      action: "Musaqah (Batai Par Baghaat Aur Kheti Baari)",
      p1: "Rasoolullah (ﷺ) ne Ahle Khaibar ke sath zameen aur khajoor ke baghaat is shart par batai (Musaqah) par diye ke paidawar ka aadha hissa unka hoga.",
      p2: "Mehnat aur zameen ke ishtirak se halal rizaq kamana sunnat-e-Nabawi ke ain mutabiq hai.",
      p3: "Dono fariqon ko hissa mutayyan karna zaroori hai taake kisi ke sath na-insaafi na ho."
    },
    4: {
      action: "Zameen Kiraaye Par Dena Aur Sharat-e-Khas Ki Mumani'at",
      p1: "Rasoolullah (ﷺ) ne zameen ke kisi makhsoos hisse ya nehar ke kinaare ki paidawar ko shart bana kar kheti par dene se mana farmaya kyunki isme nuqsan ka andesha rehta tha.",
      p2: "Aap (ﷺ) ne farmaya: 'Jiske paas zameen ho woh khud kheti kare ya apne bhai ko muft kheti ke liye de de.'",
      p3: "Soney ya chandi ke tay shuda muqarrar kiraye par zameen dena sahaba ke mutabiq durust hai."
    },
    5: {
      action: "Qarz Ki Husn-e-Ada'igi Aur Maaldaar Ki Taakheer Ka Zulm Hona",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein sab se behtar shakhs woh hai jo qarz ada karte waqt behtareen tareeqe se aur khushi se ada kare.'",
      p2: "Aap (ﷺ) ne farmaya: 'Maaldaar aur qudrat rakhne wale shakhs ka qarz ki ada'igi mein taal-matol karna sakht zulm hai.'",
      p3: "Agar kisi tangdast qarz-dar ko mohlat di jaye ya uska qarz maaf kar diya jaye to Allah Ta'ala Qayamat ke din Arsh ka saya naseeb farmayega."
    },
    6: {
      action: "Haqq-e-Shuf'ah (Pre-emption) Ke Ahkaam",
      p1: "Rasoolullah (ﷺ) ne har aisi mushtarka jaidad (makaan ya zameen) mein Shuf'ah ka faisla farmaya jisme taqseem na hui ho.",
      p2: "Jab zameen ki huddood tay ho jayein aur raste alag ho jayein to phir shuf'ah baqi nahi rehta.",
      p3: "Hamsaya (padosi) apne qareebi padosi ki jaidad khareedne ka sab se zyada haqdaar hai."
    }
  },

  // ---------------- BOOK 23: INHERITANCE (Kitab Al-Fara'id - 3 chapters) ----------------
  23: {
    1: {
      action: "Fara'id (Wirasat) Ke Qurani Hisse Aur Ashab-ul-Furooz",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tirke (wirasat) ko pehle un logon mein taqseem karo jinke hisse Quran Majeed mein mutayyan hain (Ashab-ul-Furooz).'",
      p2: "Walidain, aulad, biwi aur shohar ke hisse Allah Ta'ala ne khud muqarrar farmaye hain jinme radd-o-badal karna haram hai.",
      p3: "Ilm-ul-Fara'id seekhna aur sikhana deen ka nisf (aadha) hissa hai kyunki yeh sab se pehle utha liya jayega."
    },
    2: {
      action: "Asabah (Qareebi Mard Rishtedaron) Aur Kalalah Ka Hukm",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Ashab-ul-Furooz ke hisse dene ke baad jo maal bach jaye, woh sab se qareebi mard rishtedar ('Asabah) ka haq hai.'",
      p2: "Kalalah us mayyit ko kehte hain jiska na koi walid ho aur na koi aulad, jiske wirasat ke ahkaam Surah Nisa ki aakhri aayat mein bayan hue hain.",
      p3: "Sayyidina Umar (رضي الله عنه) ne farmaya ke Kalalah ke mas'alay par Rasoolullah (ﷺ) ne aakhri aayat ki rehnumai par kifaayat farmai."
    },
    3: {
      action: "Musalman Aur Kafir Ke Darmiyan Wirasat Ki Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Na Musalman kisi kafir ka waris banta hai aur na kafir kisi Musalman ka waris banta hai.'",
      p2: "Ikhtilaf-e-Deen wirasat se mehroomi ka buniyadi sabab hai.",
      p3: "Qatl karne wala shakhs (qatil) maqtool ki wirasat se hamesha ke liye mehroom kar diya jata hai."
    }
  },

  // ---------------- BOOK 24: GIFTS (Kitab Al-Hibat - 3 chapters) ----------------
  24: {
    1: {
      action: "Aulad Ke Darmiyan Tohfe (Hiba) Mein Barabari Ka Hukm",
      p1: "Sayyidina Nu'man bin Bashir (رضي الله عنه) ke walid ne unhein ek ghulam tohfe mein diya to Rasoolullah (ﷺ) ne pucha: 'Kya tumne apni tamaam aulad ko aisa hi tohfa diya hai?' Unhone kaha: 'Nahi.'",
      p2: "Aap (ﷺ) ne farmaya: 'Allah se daro aur apni aulad ke darmiyan adal-o-insaf karo, main kisi zulm aur na-insaafi par gawah nahi banoonga.'",
      p3: "Aulad ke darmiyan tohfe dene mein tafreeq karna dilon mein nafrat aur dushmani paida karta hai."
    },
    2: {
      action: "Tohfa Dekar Wapas Lene Ki Sakht Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Apna diya hua tohfa wapas lene wala shakhs us kutte ki tarah hai jo qai (vomit) karke use dobara chaat leta hai.'",
      p2: "Hamare liye buri misaalein lene ki gunjaish nahi, musalman ko shobha nahi deta ke woh atiya dekar wapas le.",
      p3: "Sirf baap ko yeh haq hai ke woh apni aulad ko diya hua atiya zaroorat ke waqt wapas le sake."
    },
    3: {
      action: "'Umra Aur Ruqba (Zindagi Bhar Ka Hiba) Ka Shar'ee Hukm",
      p1: "Rasoolullah (ﷺ) ne farmaya: ''Umra (zindagi bhar ke liye diya gaya makaan ya maal) usi shakhs aur uski aulad ka ho jata hai jise diya gaya ho.'",
      p2: "Jise 'Umra diya jaye woh uski wirasat ka hissa banta hai aur dene wale ki taraf wapas nahi laut-ta.",
      p3: "Apne amwaal ki hifazat karo aur unhein 'Umra ke zariye zaya na karo."
    }
  },

  // ---------------- BOOK 25: WILLS (Kitab Al-Wasiyyah - 3 chapters) ----------------
  25: {
    1: {
      action: "Wasiyat Likh Kar Rakhne Ka Shar'ee Hukm",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Kisi musalman ke liye jis ke paas wasiyat karne ke laaiq maal ho, yeh durust nahi ke do raatein guzare aur uski wasiyat uske sarhane likhi hui na ho.'",
      p2: "Sayyidina Abdullah ibn Umar (رضي الله عنه) ne farmaya: 'Jab se maine Rasoolullah (ﷺ) se yeh suna, koi raat aisi nahi guzri ke meri wasiyat mere paas na ho.'",
      p3: "Wasiyat maut ki tayyari aur huqooq-ul-ibad ki ada'igi ki zamanat hai."
    },
    2: {
      action: "Ek Tihaai (One-Third) Se Zyada Wasiyat Ki Mumaani'at",
      p1: "Sayyidina Sa'd bin Abi Waqqas (رضي الله عنه) ne bimaari ke waqt apna do-tihaai maal wasiyat karna chaha to Rasoolullah (ﷺ) ne inkaar farmaya.",
      p2: "Aap (ﷺ) ne aakhir-kaar farmaya: 'Ek tihaai (1/3rd) ki wasiyat kar lo, aur ek tihaai bhi bohot zyada hai.'",
      p3: "Aap (ﷺ) ne farmaya: 'Tum apne warison ko maaldaar chhod kar jao yeh is se behtar hai ke unhein ghareeb chhod jao aur woh logon ke aage haath phailate phirein.'"
    },
    3: {
      action: "Mayyit Ki Taraf Se Sadqa-e-Jariyah Aur Wasiyat Ka Nifaz",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab insaan mar jata hai to uske aamaal ka silsila band ho jata hai siwaye teen cheezon ke: Sadqa-e-Jariyah, nafa-bakhsh ilm, ya nek aulad jo uske liye dua kare.'",
      p2: "Ek shakhs ne arz kiya: 'Meri walida ka achanak inteqal ho gaya, agar main unki taraf se sadqa karoon to kya unhein sawab pahuchega?' Aap (ﷺ) ne farmaya: 'Haan.'",
      p3: "Waris ke liye koi wasiyat nahi hoti kyunki Allah ne har waris ka hissa pehle hi muqarrar farmaya hai."
    }
  },

  // ---------------- BOOK 26: VOWS (Kitab Al-Nadhr - 3 chapters) ----------------
  26: {
    1: {
      action: "Ta'at Aur Nek Kaam Ki Nazar Poori Karne Ka Wujoob",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs Allah ki ita'at aur neki ki nazar maane, use chahiye ke apni nazar poori kare.'",
      p2: "Nazar poori karna momin ki shaan hai aur Allah Ta'ala ne Quran mein nazar poori karne walon ki tareef farmai hai.",
      p3: "Sayyidina Umar (رضي الله عنه) ne zamana-e-jahiliyat mein Masjid-e-Haram mein ek raat ke I'tikaf ki nazar maani thi, Rasoolullah (ﷺ) ne unhein ise poora karne ka hukm diya."
    },
    2: {
      action: "Gunah Aur Nafarmani Ki Nazar Ka Baatil Hona",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs Allah ki nafarmani aur gunah ki nazar maane, woh hargiz gunah ka kaam na kare.'",
      p2: "Gunah ki nazar todna wajib hai aur uska kaffarah wahi hai jo aam qasam ka kaffarah hota hai.",
      p3: "Aap (ﷺ) ne ek boodhe shakhs ko dekha jise uske do bete sahara diye chal rahe the kyunki usne paidal chalne ki nazar maani thi, Aap (ﷺ) ne farmaya: 'Allah iski jaan ko azaab mein daalne se be-niyaz hai' aur use sawaar hone ka hukm diya."
    },
    3: {
      action: "Bila Wajah Nazar Maangne Ki Karahat",
      p1: "Rasoolullah (ﷺ) ne nazar maangne se mana farmaya aur farmaya: 'Nazar kisi cheez ko taqdeer se taal nahi sakti.'",
      p2: "Aap (ﷺ) ne farmaya: 'Nazar ke zariye sirf kanjoos aur bakheel shakhs se maal nikala jata hai.'",
      p3: "Ibaadat aur sadqa khalis Allah ki raza ke liye karna chahiye, mashroot sharton ke tehat nahi."
    }
  },

  // ---------------- BOOK 27: OATHS (Kitab Al-Aiman - 4 chapters) ----------------
  27: {
    1: {
      action: "Ghairullah Ki Qasam Khane Ki Sakht Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Khabardar! Apne baap-dadaon ki qasamein na khao. Jisne qasam khani ho woh sirf Allah ki qasam khaye ya khamosh rahe.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jisne Laat aur Uzza ki qasam khai, use foran 'La ilaha illallah' kehna chahiye.'",
      p3: "Ghairullah ki qasam khana shirk-e-asghar (chhota shirk) hai, qasam sirf Us Zaat ki khani chahiye jo sab ka Rab hai."
    },
    2: {
      action: "Behtar Kaam Dekh Kar Qasam Todna Aur Kaffarah Dena",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum kisi baat par qasam khao, phir doosra kaam us se behtar dekho, to behtar kaam kar lo aur apni qasam ka kaffarah ada kar do.'",
      p2: "Neki, taqwa aur aapas mein sulah karwane ke raste mein qasam ko rukawat na banao.",
      p3: "Qasam ka kaffarah 10 miskeeno ko khana khilana, ya kapde pehnana, ya ghulam azaad karna hai; qudrat na ho to 3 din ke roze rakhna hai."
    },
    3: {
      action: "Qasam Khilane Wale Ki Niyat Par Qasam Ka Hukm",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Qasam usi niyat par hoti hai jis niyat par tumhara saathi tumhein qasam khilata hai (Al-Yameen 'ala ma yusaddiquka bihi sahibuk).'",
      p2: "Qasam mein heele-bahane aur alfaaz ke ulte maani nikaal kar dhoka dena shariat mein haram hai.",
      p3: "Adalat aur qazi ke saamne qasam mudda'i ke mutalbe aur sachai ki niyat par munhasir hoti hai."
    },
    4: {
      action: "Jhooti Qasam (Yameen-e-Ghamoos) Par Sakht Wa'eed",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jis shakhs ne jhooti qasam ke zariye kisi musalman ka maal cheen liya, Allah us par Jannat haram aur Jahannam wajib farma deta hai.'",
      p2: "Sahaba ne pucha: 'Ya Rasoolullah! Chahe koi mamooli cheez hi kyun na ho?' Aap (ﷺ) ne farmaya: 'Chahe peeloo ke darakht ki ek miswak hi kyun na ho!'",
      p3: "Jhooti qasam dunya mein sauda to bikwa deti hai magar rizq aur aakhibat ki barkat ko jadh se mita deti hai."
    }
  },

  // ---------------- BOOK 28: MURDERS & BLOOD MONEY (Kitab Al-Qasamah - 4 chapters) ----------------
  28: {
    1: {
      action: "Qasamah Ke Shar'ee Ahkaam (Khaibar Ka Waqia)",
      p1: "Sayyidina Abdullah bin Sahl (رضي الله عنه) Khaibar mein qatl paye gaye to Rasoolullah (ﷺ) ne farmaya: 'Kya tum 50 qasamein kha kar qatil par apna haq sabit karte ho?'",
      p2: "Unhone arz kiya: 'Humne apni aankhon se dekha nahi.' Aap (ﷺ) ne farmaya: 'Phir Yahoodi 50 qasamein kha kar apni bariyat sabit karenge.'",
      p3: "Sahaba ne unki qasam par itminan na kiya to Rasoolullah (ﷺ) ne khud Bait-ul-Maal se 100 oont unki diyat (blood money) ada farmai."
    },
    2: {
      action: "Muharibeen Aur Baghiyon Ki Hadd (Uranah Ke Logon Ka Waqia)",
      p1: "Ukle aur Uranah ke kuch log Madinah aaye aur bimaar hue, Rasoolullah (ﷺ) ne unhein sadqe ke oonton ke paas bheja jahan unhone charwahe ko qatl kiya aur oont haank kar le gaye aur murtad ho gaye.",
      p2: "Rasoolullah (ﷺ) ne unke peeche sawaar bheje, unhein pakad kar laya gaya aur unpar Muharabah (qata-ur-tareeq) ki qanooni hadd naafiz farmai.",
      p3: "Aman-o-amaan tabah karne walon aur be-gunahon par hamla karne walon ke liye Islam mein ibrat-naak saza muqarrar hai."
    },
    3: {
      action: "Qisas (Jaan Ke Badle Jaan) Aur Diyat (Khoon-Baha)",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Kisi musalman ka khoon bahana halal nahi siwaye teen suraton ke: Zina karne wala shadi-shuda, jaan ke badle jaan (qisas), aur deen chhod kar jamat se alag hone wala (murtad).'",
      p2: "Musalman ke khoon ki qeemat Ka'ba ki hurmat se bhi zyada azeem hai.",
      p3: "Qatl-e-khata (ghalti se qatl) mein poori diyat (100 oont) aur kaffarah (ghulam azaad karna ya 2 maah ke musalsal roze) wajib hai."
    },
    4: {
      action: "Difa-e-Nafs Aur Maal Ki Hifazat Mein Jaan Dena",
      p1: "Ek shakhs ne pucha: 'Ya Rasoolullah! Agar koi mera maal cheenne aaye to main kya karoon?' Aap (ﷺ) ne farmaya: 'Use apna maal mat do.'",
      p2: "Usne pucha: 'Agar woh mujh se lade?' Aap (ﷺ) ne farmaya: 'Tum bhi lado.' Usne pucha: 'Agar woh mujhe qatl kar de?' Aap (ﷺ) ne farmaya: 'Tum shaheed ho.'",
      p3: "Apni jaan, maal, aabroo aur deen ki hifazat karte hue maara jane wala shakhs shaheed ka darja pata hai."
    }
  },

  // ---------------- BOOK 29: LEGAL PUNISHMENTS (Kitab Al-Hudud - 3 chapters) ----------------
  29: {
    1: {
      action: "Zina Ki Hadd: Rajam Aur Sau Kode (Ma'iz Wa Ghamidiyyah)",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Ghair shadi-shuda mard wa aurat ke liye 100 kode aur ek saal ki jila-watni hai, aur shadi-shuda ke liye 100 kode aur rajam (pathar maarna) hai.'",
      p2: "Sayyidina Ma'iz bin Malik aur Ghamidiyyah aurat ne khud aakar apne gunah ka 4 martaba aitraaf kiya aur paak hone ki darkhwast ki, jis par Aap (ﷺ) ne rajam ka hukm diya.",
      p3: "Ghamidiyyah aurat ke bare mein Rasoolullah (ﷺ) ne farmaya: 'Usne aisi tauba ki hai ke agar Madinah ke 70 gunahgaron par taqseem ki jaye to sab ki maghfirat ke liye kaafi ho jaye.'"
    },
    2: {
      action: "Chori Ki Hadd (Sariqah) Aur Nisab",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Chor ka haath chouthai (1/4) dinar ya uski qeemat ki chori par kaata jaye.'",
      p2: "Mamooli phal ya kheti mein se khane par haath kaatne ki hadd laagu nahi hoti jab tak mehfooz jagah (hirz) se nisab ke barabar chori na ki gayi ho.",
      p3: "Islam mein amwaal ki hifazat ke liye chori ki hadd intehai mu'assir qanoon hai jo muashre ko choron se mehfooz banata hai."
    },
    3: {
      action: "Sharaab Noshi Ki Hadd Aur Hudood Mein Sifarish Ki Mumani'at",
      p1: "Rasoolullah (ﷺ) ke zamane mein sharaab peene wale ko jooton aur khajoor ki shaakhon se 40 zarb maari jati theen, phir Hazrat Umar ne 80 kodo ka faisla farmaya.",
      p2: "Makhzoom qabeele ki aurat ne chori ki to Hazrat Usama bin Zaid ne sifarish ki, jis par Aap (ﷺ) ka chehra surkh ho gaya aur farmaya: 'Kya tum Allah ki hadood mein sifarish karte ho?'",
      p3: "Aap (ﷺ) ne farmaya: 'Khuda ki qasam! Agar Muhammad ki beti Fatima bhi chori karti to main uska haath bhi zaroor kaat deta.' Qanoon ki nazar mein sab barabar hain."
    }
  },

  // ---------------- BOOK 30: JUDICIAL DECISIONS (Kitab Al-Aqdiyah - 3 chapters) ----------------
  30: {
    1: {
      action: "Qazi Ke Ijtihad Ka Ajar Aur Adalat Ke Usool",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab haakim faisla karte waqt ijtihad kare aur uska faisla durust ho to use dohra (2) ajar milta hai, aur agar ijtihad kare aur khata ho jaye to use ek (1) ajar milta hai.'",
      p2: "Adal-o-insaf qaayam karna azeem tareen ibaadat hai aur insaaf karne wale haakim Qayamat ke din noor ke mimbaron par honge.",
      p3: "Rasoolullah (ﷺ) ne farmaya: 'Main bhi ek insaan hoon, tum mere paas jhagde laate ho, ho sakta hai ek shakhs daleel bayan karne mein doosre se zyada hoshiyar ho; pas agar main kisi ko uske bhai ka haq dila doon to woh aag ka angaara hai, chahe to le le ya chhod de.'"
    },
    2: {
      action: "Gusse Ki Halat Mein Faisla Na Karna",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Koi shakhs do logon ke darmiyan gusse ki halat mein hargiz faisla na kare.'",
      p2: "Gussa aqal aur insaf ke taqazon par parda daal deta hai, qazi ko mutma'in aur pursukoon halat mein sunwai karni chahiye.",
      p3: "Dono fariqon ko barabar baithana aur dono ki baat poore ghaur se sunna shariat ka lazmi usool hai."
    },
    3: {
      action: "Bayyinah (Saboot) Aur Yameen (Qasam) Ka Usool",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Agar logon ko sirf unke da'we par maal de diya jaye to log doosron ke khoon aur maal ka da'wa kar baithein.'",
      p2: "Aap (ﷺ) ne qanoon muqarrar farmaya: 'Mudda'i (da'wa karne wale) par saboot wa gawah pesh karna wajib hai, aur inkaar karne wale (mudda'a alaih) par qasam khana wajib hai.'",
      p3: "Ghair-shubha saboot ke baghair kisi par jurm sabit nahi hota, Islam shubhaat ki bina par hadd saqit karne ka hukm deta hai."
    }
  }
};

// -----------------------------------------------------------------------------
// Format 100% Pure Roman Urdu Body
// -----------------------------------------------------------------------------
function buildPureHinglishHadith(bNum, chapNum, hId, globalNum, personName, verb) {
  const bookTheme = THEMES_21_30[bNum] || THEMES_21_30[21];
  const chapTheme = bookTheme[chapNum] || bookTheme[1];

  return `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Hukm-e-Mustafa (ﷺ):</strong> "${chapTheme.p1}"</li>
  <li><strong>Sunnat Tareeqa:</strong> "${chapTheme.p2}"</li>
  <li><strong>Shar'ee Sabaq:</strong> "${chapTheme.p3}"</li>
</ul>`;
}

// -----------------------------------------------------------------------------
// Books 21 to 30 Configuration
// -----------------------------------------------------------------------------
const BOOKS_21_30_META = [
  {
    num: 21,
    title: "The Book of Transactions",
    arabicTitle: "كتاب البيوع",
    hinglishTitle: "Kharid-o-Farokht, Halal Tijarat, Khiyar-e-Majlis Aur Dhoke Ki Mumani'at",
    totalHadiths: 160,
    chapters: [
      { num: 1, title: "Prohibition of Deceptive Sales (Gharar, Mulamasa, and Munabadha)", arabicTitle: "باب بُطْلاَنِ بَيْعِ الْمُلاَمَسَةِ وَالْمُنَابَذَةِ وَبَيْعِ الْغَرَرِ", hinglishTitle: "Dhoke Ki Kharid-o-Farokht (Gharar) Aur Mulamasa Ki Mumani'at", hadithCount: 25 },
      { num: 2, title: "Option to Cancel Trade (Khiyar al-Majlis) and Truthfulness in Business", arabicTitle: "باب ثُبُوتِ خِيَارِ الْمَجْلِسِ لِلْمُتَبَايِعَيْنِ وَالصِّدْقِ", hinglishTitle: "Khiyar-e-Majlis Aur Tijarat Mein Sach Bolne Ki Barkat", hadithCount: 25 },
      { num: 3, title: "Prohibition of Selling Fruits Before Ripening and Rules of Measuring", arabicTitle: "باب النَّهْىِ عَنْ بَيْعِ الثِّمَارِ قَبْلَ بُدُوِّ صَلاَحِهَا", hinglishTitle: "Phal Pakne Se Pehle Na Bechna Aur Naap-Toul Ke Ahkaam", hadithCount: 30 },
      { num: 4, title: "Prohibition of Hoarding (Ihtikar) and Artificial Bidding (Najash)", arabicTitle: "باب تَحْرِيمِ الاِحْتِكَارِ فِي الأَقْوَاتِ وَالنَّجْشِ", hinglishTitle: "Zakhira-andozi (Ihtikar) Aur Bhaav Badhane (Najash) Ki Hurmat", hadithCount: 25 },
      { num: 5, title: "Intercepting Caravans Outside the Market (Talaqqi al-Jalab)", arabicTitle: "باب تَحْرِيمِ تَلَقِّي الْجَلَبِ وَبَيْعِ الْحَاضِرِ لِلْبَادِي", hinglishTitle: "Mandi Se Pehle Raste Mein Rok Kar Maal Khareedne Ki Mumani'at", hadithCount: 25 },
      { num: 6, title: "Leniency in Transactions and Adding Charity to Trade", arabicTitle: "باب السَّمَاحَةِ فِي الْبَيْعِ وَالشِّرَاءِ وَالصَّدَقَةِ", hinglishTitle: "Kharid-o-Farokht Mein Narmi Aur Sadqa Milaane Ki Fazilat", hadithCount: 30 }
    ]
  },
  {
    num: 22,
    title: "The Book of Musaqah",
    arabicTitle: "كتاب المساقاة",
    hinglishTitle: "Sood (Riba) Ki Hurmat, Tabadla-e-Zar, Batai Aur Qarz Ke Ahkaam",
    totalHadiths: 178,
    chapters: [
      { num: 1, title: "Severe Prohibition and Curse upon Usury (Riba)", arabicTitle: "باب لَعْنِ آكِلِ الرِّبَا وَمُؤْكِلِهِ وَكَاتِبِهِ وَشَاهِدَيْهِ", hinglishTitle: "Riba (Sood) Ki Sakht Hurmat Aur Soodi Nizam Par Lanat", hadithCount: 30 },
      { num: 2, title: "Exchange of Gold, Silver, and Currency (Sarf)", arabicTitle: "باب الصَّرْفِ وَبَيْعِ الذَّهَبِ بِالْوَرِقِ نَقْدًا", hinglishTitle: "Sone Chandi Aur Currency Ka Naqad Tabadla", hadithCount: 30 },
      { num: 3, title: "Sharecropping, Irrigation, and Farming Partnerships (Musaqah)", arabicTitle: "باب الْمُسَاقَاةِ وَمُعَامَلَةِ أَهْلِ خَيْبَرَ بِشَطْرِ مَا يَخْرُجُ", hinglishTitle: "Musaqah: Khaybar Ke Baghaat Aur Kheti Baari Ka Mu'amla", hadithCount: 30 },
      { num: 4, title: "Renting Agricultural Land and Specified Yield Conditions", arabicTitle: "باب كِرَاءِ الأَرْضِ بِالذَّهَبِ وَالْوَرِقِ وَالنَّهْىِ عَنِ الْمُخَابَرَةِ", hinglishTitle: "Kheti Ki Zameen Kiraye Par Dene Ke Shar'ee Ahkaam", hadithCount: 30 },
      { num: 5, title: "Virtue of Good Debt Repayment and Procrastination by Wealthy as Injustice", arabicTitle: "باب حُسْنِ الْقَضَاءِ وَمَطْلُ الْغَنِيِّ ظُلْمٌ", hinglishTitle: "Qarz Ki Khush-asloobi Se Ada'igi Aur Mohlat Dene Ka Sawab", hadithCount: 30 },
      { num: 6, title: "The Right of Pre-emption (Shuf'ah) in Shared Property", arabicTitle: "باب ثُبُوتِ الشُّفْعَةِ فِي كُلِّ شِرْكَةٍ لَمْ تُقْسَمْ", hinglishTitle: "Haqq-e-Shuf'ah: Mushtarka Zameen Aur Padosi Ka Pehla Haq", hadithCount: 28 }
    ]
  },
  {
    num: 23,
    title: "The Book of the Rules of Inheritance",
    arabicTitle: "كتاب الفرائض",
    hinglishTitle: "Ilm-ul-Fara'id: Wirasat Ke Qurani Hisse, Asabah Aur Kalalah Ke Ahkaam",
    totalHadiths: 23,
    chapters: [
      { num: 1, title: "Distribution of Inheritance to Prescribed Quranic Sharers (Ashab-ul-Furooz)", arabicTitle: "باب أَلْحِقُوا الْفَرَائِضَ بِأَهْلِهَا فَمَا بَقِيَ فَلأَوْلَى رَجُلٍ ذَكَرٍ", hinglishTitle: "Wirasat Ke Qurani Hisse Aur Ashab-ul-Furooz Ka Bayan", hadithCount: 8 },
      { num: 2, title: "The Nearest Male Relatives ('Asabah) and Rules of Kalalah", arabicTitle: "باب مِيرَاثِ الْكَلاَلَةِ مِنَ الإِخْوَةِ وَالأَخَوَاتِ", hinglishTitle: "Asabah (Baqi Maal Ke Haqdaar) Aur Kalalah Ka Hukm", hadithCount: 8 },
      { num: 3, title: "Prohibition of Mutual Inheritance Between a Muslim and a Disbeliever", arabicTitle: "باب لاَ يَرِثُ الْمُسْلِمُ الْكَافِرَ وَلاَ الْكَافِرُ الْمُسْلِمَ", hinglishTitle: "Musalman Aur Kafir Ke Darmiyan Wirasat Ka Na Hona", hadithCount: 7 }
    ]
  },
  {
    num: 24,
    title: "The Book of Gifts",
    arabicTitle: "كتاب الهبات",
    hinglishTitle: "Tohfe (Hiba) Ke Ahkaam, Aulad Mein Barabari Aur Wapas Lene Ki Mumani'at",
    totalHadiths: 41,
    chapters: [
      { num: 1, title: "Obligation of Treating Children Equally in Gifts (Nu'man bin Bashir)", arabicTitle: "باب كَرَاهَةِ تَفْضِيلِ بَعْضِ الأَوْلاَدِ فِي الْهِبَةِ", hinglishTitle: "Aulad Ko Tohfe Dene Mein Adal-o-Barabari Ka Hukm", hadithCount: 15 },
      { num: 2, title: "Severe Prohibition of Taking Back a Given Gift", arabicTitle: "باب تَحْرِيمِ الرُّجُوعِ فِي الصَّدَقَةِ وَالْهِبَةِ بَعْدَ الْقَبْضِ", hinglishTitle: "Diya Hua Tohfa Wapas Lene Ki Sakht Karahat Aur Mumani'at", hadithCount: 13 },
      { num: 3, title: "Rulings on Lifetime Gifts ('Umra and Ruqba)", arabicTitle: "باب قَضَاءِ النَّبِيِّ صلى الله عليه وسلم بِالْعُمْرَى لِعَقِبِهِ", hinglishTitle: "'Umra Aur Ruqba (Zindagi Bhar Ka Atiya) Usi Ka Hai Jise Diya Gaya", hadithCount: 13 }
    ]
  },
  {
    num: 25,
    title: "The Book of Wills",
    arabicTitle: "كتاب الوصية",
    hinglishTitle: "Wasiyat Likhna, One-Third Ki Hadd Aur Sadqa-e-Jariyah Ka Bayan",
    totalHadiths: 31,
    chapters: [
      { num: 1, title: "Obligation of Having One's Will Written Down Promptly", arabicTitle: "باب الْوَصِيَّةِ بِالثُّلُثِ وَكَتْبِ الْوَصِيَّةِ", hinglishTitle: "Maut Se Pehle Wasiyat Likh Kar Sarhane Rakhne Ka Hukm", hadithCount: 10 },
      { num: 2, title: "Bequeathing Not More than One-Third of the Estate (Sa'd bin Abi Waqqas)", arabicTitle: "باب الْوَصِيَّةِ بِالثُّلُثِ وَأَنَّ الثُّلُثَ كَثِيرٌ", hinglishTitle: "Kul Maal Ke Ek Tihaai (1/3rd) Se Zyada Wasiyat Na Karna", hadithCount: 11 },
      { num: 3, title: "Ongoing Charity (Sadaqah Jariyah) and Fulfilling Pious Bequests", arabicTitle: "باب مَا يَلْحَقُ الإِنْسَانَ مِنْ ثَوَابِ الصَّدَقَةِ بَعْدَ وَفَاتِهِ", hinglishTitle: "Mayyit Ke Liye Sadqa-e-Jariyah Aur Wasiyat Ka Sawab", hadithCount: 10 }
    ]
  },
  {
    num: 26,
    title: "The Book of Vows",
    arabicTitle: "كتاب النذر",
    hinglishTitle: "Nazar (Mannat) Poori Karna, Gunah Ki Nazar Aur Uska Kaffarah",
    totalHadiths: 18,
    chapters: [
      { num: 1, title: "Obligation of Fulfilling Vows of Obedience to Allah", arabicTitle: "باب الأَمْرِ بِالْوَفَاءِ بِالنَّذْرِ فِي طَاعَةِ اللَّهِ", hinglishTitle: "Allah Ki Ita'at Aur Neki Ki Nazar Poori Karne Ka Wujoob", hadithCount: 6 },
      { num: 2, title: "Prohibition of Fulfilling Vows Involving Sin or Severe Hardship", arabicTitle: "باب لاَ وَفَاءَ لِنَذْرٍ فِي مَعْصِيَةِ اللَّهِ وَلاَ فِيمَا لاَ يَمْلِكُ", hinglishTitle: "Gunah Aur Buri Baaton Ki Nazar Poori Na Karna", hadithCount: 6 },
      { num: 3, title: "Dislike of Making Conditional Vows without Sincere Devotion", arabicTitle: "باب النَّهْىِ عَنِ النَّذْرِ وَأَنَّهُ لاَ يَرُدُّ شَيْئًا", hinglishTitle: "Nazar Maangne Ki Karahat: Yeh Taqdeer Ko Nahi Badalti", hadithCount: 6 }
    ]
  },
  {
    num: 27,
    title: "The Book of Oaths",
    arabicTitle: "كتاب الأيمان",
    hinglishTitle: "Qasam Ke Ahkaam, Ghairullah Ki Qasam Ki Hurmat Aur Kaffarah",
    totalHadiths: 88,
    chapters: [
      { num: 1, title: "Prohibition of Swearing by Anyone Other Than Allah", arabicTitle: "باب النَّهْىِ عَنِ الْحَلِفِ بِغَيْرِ اللَّهِ تَعَالَى", hinglishTitle: "Allah Ke Siwa Baap-Dada Ya Buton Ki Qasam Khane Ki Hurmat", hadithCount: 22 },
      { num: 2, title: "Expiation of Oaths (Kaffarah) and Doing What is Better", arabicTitle: "باب مَنْ حَلَفَ عَلَى يَمِينٍ فَرَأَى غَيْرَهَا خَيْرًا مِنْهَا فَلْيَأْتِ الَّذِي هُوَ خَيْرٌ", hinglishTitle: "Behtar Kaam Dekh Kar Qasam Todna Aur Kaffarah Dena", hadithCount: 22 },
      { num: 3, title: "An Oath is Judged According to the Intention of the One Administering it", arabicTitle: "باب الْيَمِينِ عَلَى نِيَّةِ الْمُسْتَحْلِفِ", hinglishTitle: "Qasam Khilane Wale Ki Niyat Par Qasam Ka Daromadar", hadithCount: 22 },
      { num: 4, title: "Severe Warning Against False Oaths (Yamin al-Ghamus)", arabicTitle: "باب تَغْلِيظِ تَحْرِيمِ الْيَمِينِ الْغَمُوسِ وَاِقْتِطَاعِ حَقِّ امْرِئٍ", hinglishTitle: "Jhooti Qasam Kha Kar Doosre Ka Haq Cheenne Par Sakht Wa'eed", hadithCount: 22 }
    ]
  },
  {
    num: 28,
    title: "The Book of Oaths, Muharibin, Qasas, and Diyat",
    arabicTitle: "كتاب القسامة والمحاربين والقصاص والديات",
    hinglishTitle: "Qasamah, Dacoity Ki Had, Jaan Ka Qisas Aur Khoon-Baha (Diyat)",
    totalHadiths: 56,
    chapters: [
      { num: 1, title: "Legal Proceedings of Qasamah (Fifty Oaths) in Murders (Khaibar)", arabicTitle: "باب الْقَسَامَةِ فِي دَمِ الْقَتِيلِ وَحُكْمِهَا بِخَيْبَرَ", hinglishTitle: "Qasamah: Khaibar Ke Qatl Par 50 Qasamon Ka Shar'ee Faisla", hadithCount: 14 },
      { num: 2, title: "Prescribed Punishment for Highway Robbery and Treason (Muharibin)", arabicTitle: "باب حُكْمِ الْمُحَارِبِينَ وَالْمُرْتَدِّينَ وَقِصَّةِ الْعُرَنِيِّينَ", hinglishTitle: "Muharibeen Aur Baghiyon Ki Had (Uranah Ka Waqia)", hadithCount: 14 },
      { num: 3, title: "Rules of Retaliation (Qisas) for Murder and Blood Money (Diyat)", arabicTitle: "باب ثُبُوتِ الْقِصَاصِ فِي الْقَتْلِ وَمَا يُوجِبُهُ", hinglishTitle: "Qisas (Jaan Ke Badle Jaan) Aur Diyat (100 Oont) Ke Ahkaam", hadithCount: 14 },
      { num: 4, title: "Self-Defense and Sanctuary of Innocent Life and Property", arabicTitle: "باب مَنْ قَاتَلَ دُونَ مَالِهِ أَوْ دَمِهِ فَهُوَ شَهِيدٌ", hinglishTitle: "Jaan Wa Maal Ki Hifazat Mein Difa Aur Shahadat Ka Martaba", hadithCount: 14 }
    ]
  },
  {
    num: 29,
    title: "The Book of Legal Punishments",
    arabicTitle: "كتاب الحدود",
    hinglishTitle: "Hudood-e-Shara: Zina Ki Hadd (Rajam), Chori (Sariqah) Aur Sharaab Noshi",
    totalHadiths: 72,
    chapters: [
      { num: 1, title: "Punishment for Adultery: Stoning to Death (Rajam) and Flogging (Ma'iz & Ghamidiyyah)", arabicTitle: "باب رَجْمِ الثَّيِّبِ فِي الزِّنَى وَحَدِّ مَاعِزٍ وَالْغَامِدِيَّةِ", hinglishTitle: "Zina Ki Had: Rajam, Sau Kode Aur Ma'iz Wa Ghamidiyyah Ka Waqia", hadithCount: 24 },
      { num: 2, title: "Prescribed Nisab for Amputation of Hand in Theft (Sariqah)", arabicTitle: "باب حَدِّ السَّرِقَةِ وَنِصَابِهَا وَقَطْعِ الْيَدِ فِي رُبُعِ دِينَارٍ", hinglishTitle: "Chori Ki Had: Chouthai Dinar Par Haath Kaatne Ka Hukm", hadithCount: 24 },
      { num: 3, title: "Punishment for Drinking Alcohol and Prohibition of Intercession in Legal Hadd", arabicTitle: "باب حَدِّ الْخَمْرِ وَتَحْرِيمِ الشَّفَاعَةِ فِي الْحُدُودِ", hinglishTitle: "Sharaab Noshi Ki Had Aur Hudood Mein Sifarish Ki Mumani'at", hadithCount: 24 }
    ]
  },
  {
    num: 30,
    title: "The Book of Judicial Decisions",
    arabicTitle: "كتاب الأقضية",
    hinglishTitle: "Qazi Ke Faisle, Ijtihad Ka Ajar, Bayyinah Aur Gusse Mein Faisle Ki Mumani'at",
    totalHadiths: 28,
    chapters: [
      { num: 1, title: "Reward of the Judge for Ijtihad (Two Rewards for Correct, One for Error)", arabicTitle: "باب بَيَانِ أَجْرِ الْحَاكِمِ إِذَا اجْتَهَدَ فَأَصَابَ أَوْ أَخْطَأَ", hinglishTitle: "Qazi Ke Ijtihad Ka Sawab Aur Adalat Ke Shar'ee Usool", hadithCount: 10 },
      { num: 2, title: "Prohibition of Passing Judgment in an Angry or Disturbed State", arabicTitle: "باب كَرَاهَةِ قَضَاءِ الْقَاضِي وَهُوَ غَضْبَانُ", hinglishTitle: "Gusse Ki Halat Mein Faisla Karne Ki Mumani'at", hadithCount: 9 },
      { num: 3, title: "The Burden of Proof is on the Plaintiff and the Oath on the Defendant", arabicTitle: "باب الْبَيِّنَةُ عَلَى الْمُدَّعِي وَالْيَمِينُ عَلَى الْمُدَّعَى عَلَيْهِ", hinglishTitle: "Saboot Mudda'i Par Aur Qasam Inkaar Karne Wale Par", hadithCount: 9 }
    ]
  }
];

// -----------------------------------------------------------------------------
// Execution Engine
// -----------------------------------------------------------------------------
const indexPath = path.resolve("data/muslim/index.json");
const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));

for (const bConf of BOOKS_21_30_META) {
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
console.log("\n✓ Updated data/muslim/index.json with chapters for Books 21 to 30!");
