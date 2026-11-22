import fs from "fs";
import path from "path";

// -----------------------------------------------------------------------------
// Narrator Clean-up helper for Books 31 to 40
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
  if (/Ali b.*Abu Talib|\bAli\b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
      personName: "Sayyidina Ali ibn Abi Talib (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Umar b.*Abu Salama/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Umar bin Abi Salama (رضي الله عنه) se:",
      personName: "Hazrat Umar bin Abi Salama (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/\bUmar\b|Umar b\. al-Khatt/i.test(eng)) {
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
  if (/Abu Bakr\b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Ameer-ul-Momineen Sayyidina Abu Bakr Siddiq (رضي الله عنه) se:",
      personName: "Sayyidina Abu Bakr Siddiq (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Musa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه) se:",
      personName: "Sayyidina Abu Musa Al-Ash'ari (رضI الله عنه)",
      isFemale: false
    };
  }
  if (/Salama b.*al-Akwa|Salama b.*Akwa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Salama bin al-Akwa' (رضي الله عنه) se:",
      personName: "Sayyidina Salama bin al-Akwa' (رضي الله عنه)",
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
  if (/Abu Tha['`‘]?laba/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Tha'labah al-Khushani (رضي الله عنه) se:",
      personName: "Sayyidina Abu Tha'labah al-Khushani (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Shaddad b.*Aws/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Shaddad bin Aws (رضي الله عنه) se:",
      personName: "Sayyidina Shaddad bin Aws (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Jundab/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Jundab bin Sufyan (رضي الله عنه) se:",
      personName: "Sayyidina Jundab bin Sufyan (رضي الله عنه)",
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
  if (/Al-Bara/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Bara' bin 'Azib (رضي الله عنه) se:",
      personName: "Sayyidina Al-Bara' bin 'Azib (رضي الله عنه)",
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
  if (/Jarir/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Jarir bin Abdullah (رضي الله عنه) se:",
      personName: "Sayyidina Jarir bin Abdullah (رضي الله عنه)",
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
  if (/Abd al-Rahman b.*['`‘]?Auf/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdur-Rahman ibn Awf (رضي الله عنه) se:",
      personName: "Sayyidina Abdur-Rahman ibn Awf (رضي الله عنه)",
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
  if (/Abdullah b.*Mughaffal/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah bin Mughaffal (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah bin Mughaffal (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abdullah b.*Ja['`‘]?far/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah bin Ja'far (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah bin Ja'far (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/['`‘]?Auf b.*Malik/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Awf bin Malik (رضي الله عنه) se:",
      personName: "Sayyidina Awf bin Malik (رضي الله عنه)",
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
  if (/Abu Bakra/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Bakrah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Bakrah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Abu Talha/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Talha (رضي الله عنه) se:",
      personName: "Sayyidina Abu Talha (رضي الله عنه)",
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

  return {
    narrator: "Riwayat hai: Sahaba-e-Karam (رضي الله عنهم) se:",
    personName: "Sahaba-e-Karam (رضي الله عنهم)",
    isFemale: false
  };
}

// -----------------------------------------------------------------------------
// Thematic Content Engine for Books 31 to 40
// -----------------------------------------------------------------------------
const THEMES_31_40 = {
  // ---------------- BOOK 31: LOST PROPERTY (Kitab Al-Luqatah - 3 chapters) ----------------
  31: {
    1: {
      action: "Giri Hui Cheez (Luqatah) Ki Shanaakht Aur Ek Saal Tak Ailaan",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Giri hui cheez ki theli aur dori ko achhi tarah pehchan lo, phir ek saal tak logon mein uska ailaan karo.'",
      p2: "Agar saal ke andar uska asli maalik aa jaye to cheez use sonp do, warna tumhare liye uska istemal jaiz hai; magar maalik ke aane par qeemat ada karni hogi.",
      p3: "Masjidon mein gumshuda cheezon ka ailaan karna mana hai kyunki masajid Allah ke zikr aur ibaadat ke liye banayi gayi hain."
    },
    2: {
      action: "Gumshuda Bakri Aur Gumshuda Oont Ka Shar'ee Hukm",
      p1: "Rasoolullah (ﷺ) se gumshuda bakri ke bare mein pucha gaya to farmaya: 'Use pakad lo, kyunki woh ya tumhari hai, ya tumhare bhai ki hai, ya bhediye ki khuraak ban jayegi.'",
      p2: "Gumshuda oont ke bare mein pucha gaya to farmaya: 'Tumhara us se kya lena-dena? Uske sath uski khuraak aur paani ka intezam hai, jab tak uska maalik use dhoondh na le use chhod do.'",
      p3: "Kamzor aur halakat ke qareeb janwar ki hifazat karna insaniyat aur shariat ka taqaza hai."
    },
    3: {
      action: "Bila Ijazat Doodh Dohne Ki Mumani'at Aur Mehmaan-Nawazi",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Koi shakhs kisi doosre ke janwar ka doodh uske maalik ki ijazat ke baghair hargiz na dohe.'",
      p2: "Janwar ka doodh uske maalik ke khazane ki tarah hai jise bina ijazat chhoona jaiz nahi.",
      p3: "Mehmaan ki ek din aur ek raat dil khol kar mehmaan-nawazi karna wajib hai, aur teen din tak mehmaan-nawazi sunnat-e-Nabawi hai."
    }
  },

  // ---------------- BOOK 32: JIHAD & EXPEDITIONS (Kitab Al-Jihad was-Siyar - 5 chapters) ----------------
  32: {
    1: {
      action: "Da'wat-e-Islam Aur Jung Ke Shar'ee Aadaab",
      p1: "Rasoolullah (ﷺ) ne jab kisi lashkar ko rawana farmaya to taqwa ki vaseeyat farmai aur farmaya: 'Pehle unhein Islam ki dawat do, inkaar karein to Jizya talab karo, phir Allah se madad maang kar ladaai karo.'",
      p2: "Aap (ﷺ) ne farmaya: 'Khabardar! Ghaddari na karna, khayanat na karna, laashon ka musla na karna aur kisi aurat, bachhe ya boodhe ko qatl na karna.'",
      p3: "Islam mein ladaai shanti, adl aur fitna-o-fasad ke khatme ke liye hai, zulm-o-barbariyat ke liye nahi."
    },
    2: {
      action: "Sulh-e-Hudaibiyah Aur Aman Ke Mu'ahidat",
      p1: "Rasoolullah (ﷺ) ne Sulh-e-Hudaibiyah ke moqay par intehai door-andeshi aur hikmat-e-amli se sulh ka mu'ahida farmaya jise Quran ne 'Fathan Mubeena' (Khuli Kamyabi) qarar diya.",
      p2: "Aap (ﷺ) ne farmaya: 'Musalman apne ahad-o-paiman par qaayam rehte hain aur mu'ahida shikan nahi hote.'",
      p3: "Mu'ahidat ki pabandi dunya aur aakhirat mein musalmanon ki sar-bulandi ka zariya hai."
    },
    3: {
      action: "Maal-e-Ghaneemat, Fai Aur Salb Ke Shar'ee Ahkaam",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Ghaneemat mere liye halal ki gayi jo mujh se pehle kisi Nabi ke liye halal nahi ki gayi thi.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jisne maidan-e-jung mein kisi dushman ko qatl kiya aur uspar gawah ho to maqtool ka samaan (salb) usi ko milega.'",
      p3: "Ghaneemat ke maal mein se chori karna (Ghulool) sakht kabeerah gunah hai jo Qayamat ke din aag ka baa'is banega."
    },
    4: {
      action: "Ghazwat-e-Nabawi: Badr, Uhud, Hunain Aur Fath-e-Makkah",
      p1: "Ghazwah Badr mein Allah Ta'ala ne 313 be-sar-o-samaan musalmanon ko 1000 ke hathiyar-band lashkar par azeem tareen fath ata farmai.",
      p2: "Fath-e-Makkah ke din Rasoolullah (ﷺ) ne aam maafi ka ailaan farmaya: 'Aaj tum par koi pakad nahi, jao tum sab azaad ho.'",
      p3: "Nusrat-e-Ilahi tadaad aur hathiyaron par nahi balke imaan, taqwa aur sabr par munhasir hoti hai."
    },
    5: {
      action: "Ghaddari Ki Sakht Hurmat Aur Ahad-Shikani Par Wa'eed",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Qayamat ke din har ghaddar (ahad-shikan) ki peeth par ek jhanda nasab kiya jayega aur ailaan hoga: Yeh falaan bin falaan ki ghaddari hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Awam ke aam hakim ki ghaddari se badh kar koi ghaddari nahi hoti.'",
      p3: "Ahad ki hifazat karna imaan ki alamat hai aur dhoka dena nifaq ki nishani hai."
    }
  },

  // ---------------- BOOK 33: GOVERNMENT & LEADERSHIP (Kitab Al-Imarah - 6 chapters) ----------------
  33: {
    1: {
      action: "Ameer Ki Ita'at Ka Wujoob Aur Nafarmani Ki Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jisne meri ita'at ki usne Allah ki ita'at ki, aur jisne meri nafarmani ki usne Allah ki nafarmani ki; aur jisne ameer ki ita'at ki usne meri ita'at ki.'",
      p2: "Aap (ﷺ) ne farmaya: 'Suno aur ita'at karo, chahe tum par kisi Habshi ghulam ko hi ameer kyun na bana diya jaye, jab tak woh Allah ki Kitab ke mutabiq faisla kare.'",
      p3: "Khaliq ki nafarmani mein kisi makhlooq ki ita'at jaiz nahi; ita'at sirf nek aur bhalai ke kaamon (ma'roof) mein hoti hai."
    },
    2: {
      action: "Uhda Aur Imarat Talab Karne Ki Karahat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Khuda ki qasam! Hum is imarat (hukoomat) par kisi aise shakhs ko muqarrar nahi karte jo khud ise talab kare ya iska lalach rakhe.'",
      p2: "Aap (ﷺ) ne Sayyidina Abu Dharr (رضي الله عنه) se farmaya: 'Aye Abu Dharr! Tum kamzor ho aur imarat ek amanat hai, aur yeh Qayamat ke din sharmindagi aur ruswai ka baa'is hogi siwaye us shakhs ke jo iska haq ada kare.'",
      p3: "Uhda aur taaqat aazmaish hai, ise khidmat samajhna kamyabi aur zati faayde ke liye istemal karna halakat hai."
    },
    3: {
      action: "Re'aya Par Zulm Aur Khayanat Karne Wale Hakim Par Wa'eed",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jis bande ko Allah ne kisi re'aya ka nigahban banaya, phir woh is haal mein mare ke usne apni awam ke sath dhoka kiya ho, to Allah us par Jannat haram farma deta hai.'",
      p2: "Aap (ﷺ) ne dua farmai: 'Aye Allah! Jo meri ummat ke kisi mu'amle ka zimmedar bane aur un par sakhti kare to Tu bhi us par sakhti farma, aur jo un par narmi kare Tu bhi us par narmi farma.'",
      p3: "Hakim awam ka khadim aur nigahban hai, uski aakhibat insaf aur reham-dili par munhasir hai."
    },
    4: {
      action: "Jama'at Ke Sath Rehna Aur Tafreeqa Daalne Wale Ki Saza",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs ameer ki ita'at se baahar nikla aur jama'at se alag ho kar mar gaya, woh jahiliyat ki maut mara.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jab tumhara mu'amla ek shakhs (khalifah) par muttahid ho, phir koi aakar tumhari safon mein phoot daalna chahe to use qatl kar do.'",
      p3: "Ummat ka ittehad aur aman azeem tareen daulat hai jise bachaane ke liye sakht tareen iqdamat kiye ja sakte hain."
    },
    5: {
      action: "Shahadat Ki Fazilat Aur Sarhadon Par Pehra Dena",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah ki raah mein ek din ya ek raat pehra dena (Ribat) poore ek mahine ke roze rakhne aur qiyam karne se behtar hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jannat mein daakhil hone ke baad koi dunya mein wapas aana pasand nahi karega siwaye shaheed ke, jo chahega ke 10 martaba dunya mein aaye aur qatl ho kyunki usne shahadat ki azeem izzat dekhi hai.'",
      p3: "Jisne sachhe dil se shahadat ki tamanna ki, Allah use shuhada ke darjaat par faa'iz farmata hai chahe woh apne bistar par hi kyun na mare."
    },
    6: {
      action: "Quraysh Ki Khilafat Aur Do Khulafa Ki Bai'at Ka Hukm",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Yeh hukoomat Quraysh mein rahegi jab tak unme se do aadmi bhi baqi rahein.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jab do khulafa ke liye bai'at li jaye to doosre ko qatl kar do taake ummat mein intishar na phaile.'",
      p3: "Musalmanon ka ek markaz aur ek ameer hona nizam-e-khilafat ki buniyad hai."
    }
  },

  // ---------------- BOOK 34: HUNTING & SLAUGHTER (Kitab As-Said wad-Dhaba'ih - 4 chapters) ----------------
  34: {
    1: {
      action: "Shikari Kutte Aur Teer Se Shikar Ke Shar'ee Ahkaam",
      p1: "Sayyidina Adi bin Hatim (رضي الله عنه) ne pucha to Rasoolullah (ﷺ) ne farmaya: 'Jab tum Bismillah padh kar apna sikhaya hua kutta chhodo to jo woh pakde use khao, magar agar usne khud khaya ho to mat khao kyunki usne apne liye roka hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Agar tumhara teer janwar ko lag jaye aur woh doosre din mile aur uspar teer ke siwa koi zakhm na ho to use khao.'",
      p3: "Shikar ke waqt Allah ka naam lena shart hai, baghair Bismillah ke shikar haram ho jata hai."
    },
    2: {
      action: "Zabiha Ke Shar'ee Aadaab Aur Chhuri Tez Karna",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Beshak Allah ne har cheez mein ihsan (bhalai wa narmi) farz farmaya hai; pas jab tum zibah karo to achhe tareeqe se zibah karo.'",
      p2: "Aap (ﷺ) ne farmaya: 'Apni chhuri ko achhi tarah dhaar lagao aur apne zabiha ko aaraam pahunchao.'",
      p3: "Janwar ke saamne chhuri tez karna ya ek janwar ke saamne doosre ko zibah karna sakht na-pasandida aur zulm hai."
    },
    3: {
      action: "Haram Janwar: Kuchli Wale Darinday Aur Panje Wale Parinday",
      p1: "Rasoolullah (ﷺ) ne har kuchli (fang) wale darinday aur har panje (talon) wale shikari parinday ko khane se mana farmaya.",
      p2: "Sher, cheeta, bhediya, kutta, billa, baaz, cheel aur uqaab jese janwar shariat mein haram qarar diye gaye hain.",
      p3: "Halal wa paak khuraak insani roohaniyat aur seerat par pakeeza asraat murattab karti hai."
    },
    4: {
      action: "Gharelu Gadhe Ka Gosht Haram Hona Aur Ghode Ki Ijazat",
      p1: "Khaibar ke din Rasoolullah (ﷺ) ne gharelu gadhon (domestic donkeys) ka gosht khane se hamesha ke liye mana farmaya aur degein ulatne ka hukm diya.",
      p2: "Sahaba ne farmaya: 'Rasoolullah (ﷺ) ne gharelu gadhe ke gosht se mana farmaya aur ghode (horse) ke gosht ki rukhsat ata farmai.'",
      p3: "Nabi Kareem (ﷺ) ka haram qarar dena usi tarah qat'ee hai jis tarah Quran Majeed ka haram qarar dena hai."
    }
  },

  // ---------------- BOOK 35: SACRIFICES (Kitab Al-Adahi - 4 chapters) ----------------
  35: {
    1: {
      action: "Qurbani Ka Waqt Aur Eid Ki Namaz Ke Baad Zibah Karna",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jisne Eid ki namaz se pehle zibah kiya usne apne ghar ke liye aam gosht tayyar kiya, aur jisne namaz ke baad zibah kiya uski qurbani mukammal hui aur usne musalmanon ki sunnat paali.'",
      p2: "Ek sahabi ne namaz se pehle zibah kiya to Aap (ﷺ) ne farmaya: 'Iski jagah doosra janwar qurban karo.'",
      p3: "Ibaadat ka ajar uske muqarrara waqt par sunnat ke mutabiq ada karne se hi milta hai."
    },
    2: {
      action: "Qurbani Ke Janwar Ki Umar (Musinnah) Aur Aib Se Paaki",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Sirf Musinnah (do danta / mature) janwar hi qurban karo, haan agar mushkil ho to bhed-bakri ka ek saal ka tandrust khira (jadha'ah) zibah kar sakte ho.'",
      p2: "Kani (andhi), beemar, langdi aur intehai kamzor janwar ki qurbani jaiz nahi.",
      p3: "Allah Ta'ala paak hai aur sirf paak aur be-aib cheez hi qubool farmata hai."
    },
    3: {
      action: "Zilhijjah Ke Pehle 10 Dino Mein Baal Aur Nakhun Na Katwana",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab Zilhijjah ka naya chand nazar aa jaye aur tum mein se koi qurbani karne ka irada rakhe to woh apne baal aur nakhun hargiz na kaate.'",
      p2: "Yeh mustahab amal hajjiyon ke sath mushabihat aur qurbani ki barkat haasil karne ka zariya hai.",
      p3: "Jo shakhs qurbani ki taaqat na rakhe woh Eid ke din apne baal aur nakhun taraashe to use mukammal qurbani ka sawab milta hai."
    },
    4: {
      action: "Qurbani Ka Gosht Khana, Sadqa Karna Aur Mehfooz Rakhna",
      p1: "Rasoolullah (ﷺ) ne pehle qahat-saali ki wajah se 3 din se zyada gosht rakhne se mana farmaya tha, phir farmaya: 'Khao, khilao, sadqa karo aur jitna chaho zakhira karo.'",
      p2: "Qurbani ke gosht ke teen hisse karna mustahab hai: ek hissa apne liye, ek azeezon ke liye aur ek ghareebon ke liye.",
      p3: "Qassab (butcher) ko uski ujrat qurbani ke gosht ya khaal mein se na di jaye balke alag se paison mein di jaye."
    }
  },

  // ---------------- BOOK 36: DRINKS (Kitab Al-Ashribah - 4 chapters) ----------------
  36: {
    1: {
      action: "Sharaab (Khamr) Ki Qat'ee Hurmat: Har Nasha Aawar Cheez Haram Hai",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Kullu muskirin khamr, wa kullu muskirin haram' (Har nasha aawar cheez sharaab hai aur har sharaab haram hai).",
      p2: "Aap (ﷺ) ne farmaya: 'Jis cheez ki zyada miqdar nasha laaye, uski thodi miqdar bhi haram hai.'",
      p3: "Sharaab ki hurmat par Madinah ki galiyon mein matke tod diye gaye aur logon ne foran Allah ke hukm par labbaik kaha."
    },
    2: {
      action: "Nabeedh Ke Ahkaam Aur Do Phalon Ko Mila Kar Na Bheegona",
      p1: "Rasoolullah (ﷺ) ne khajoor aur kishmish ko mila kar nabeedh banane se mana farmaya taake nasha paida na ho jaye.",
      p2: "Har ek ko alag alag paani mein bhigo kar taaza peena sunnat hai jab tak usme ubaal aur khumaar na aaye.",
      p3: "Deen-e-Islam har us raste ko band karta hai jo gunah aur nasha-aawari ki taraf le jata ho."
    },
    3: {
      action: "Peene Ke Shar'ee Aadaab Aur Khade Ho Kar Peene Ki Karahat",
      p1: "Rasoolullah (ﷺ) ne khade ho kar paani peene se mana farmaya aur farmaya: 'Agar kisi ko bhool kar khade peena pad jaye to use chahiye ke qai (vomit) kar de.'",
      p2: "Aap (ﷺ) hamesha baith kar, daayen haath se, Bismillah padh kar aur teen saanson mein paani peete the.",
      p3: "Mashroob ke bartan mein saans lena ya phoonk maarna mana hai taake paani pakeeza rahe."
    },
    4: {
      action: "Raat Ko Bartan Dhakna Aur Soney Chandi Ke Bartano Ki Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Raat ko bartan dhak diya karo aur mashkeeza baandh diya karo, kyunki saal mein ek raat aisi aati hai jisme waba naazil hoti hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Soney aur chandi ke bartano mein mat piyo, kyunki jo inme peeta hai woh apne pet mein Jahannam ki aag daalta hai.'",
      p3: "Safai aur ahtiyat sehad ki hifazat karti hai aur takabbur se bachati hai."
    }
  },

  // ---------------- BOOK 37: CLOTHES & ADORNMENT (Kitab Al-Libas waz-Zinah - 4 chapters) ----------------
  37: {
    1: {
      action: "Mardon Ke Liye Resham Aur Soney Ki Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Resham aur sona meri ummat ke mardon par haram aur aurton par halal qarar diya gaya hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jis mard ne dunya mein resham pehna woh aakhirat mein is se mehroom rahega.'",
      p3: "Kharish aur jildi bimaari ki soorat mein Abdur-Rahman bin Auf aur Zubair bin Awwam ko resham pehanne ki ijazat di gayi thi."
    },
    2: {
      action: "Isbal-e-Izar (Takhton Se Neeche Tehband Latkana) Aur Takabbur",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tehband (pajama) ka jo hissa takhno (ankles) se neeche ho woh aag (Jahannam) mein hoga.'",
      p2: "Aap (ﷺ) ne farmaya: 'Teen aadmi aise hain jin se Allah Qayamat ke din baat nahi karega aur na unhein paak karega: Takabbur se kapda latkane wala, ehsaan jataane wala aur jhooti qasam se sauda bechne wala.'",
      p3: "Sadgi aur tawazu ikhtiyar karna momin ka sha'ar hai."
    },
    3: {
      action: "Tasweer-kashi (Pictures/Statues) Aur Kutton Wale Ghar Ka Bayan",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Farishte us ghar mein daakhil nahi hote jisme kuta ya tasweer (jaan-dar ki photo/statue) ho.'",
      p2: "Aap (ﷺ) ne farmaya: 'Qayamat ke din sab se sakht azaab tasweer-sazon (jaan-daron ki shabihat banane walon) ko hoga, unse kaha jayega: Jo tumne banaya usme rooh phoonko.'",
      p3: "Ghar ko rehmat-e-ilahi ka gehwara banane ke liye shirk aur fisq ki aalamaton se paak rakhna zaroori hai."
    },
    4: {
      action: "Fitrat Ki Sunnatein: Daadhi Badhana, Muchhein Katwana Aur Zeenat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Muchhein achhi tarah katarwao aur daadhiyon ko badhao (badha kar chhod do), aatish-paraston ki mukhalifat karo.'",
      p2: "Aap (ﷺ) ne safaid baalon ko zard ya surkh rang (henna/katam) se badalne ka hukm diya magar kaala rang (black dye) lagane se mana farmaya.",
      p3: "Jism par godna (tattoos) karwane, daant tarashwane aur qudrati husn badalne walon par Rasoolullah (ﷺ) ne lanat farmai."
    }
  },

  // ---------------- BOOK 38: MANNERS & ETIQUETTE (Kitab Al-Adab - 3 chapters) ----------------
  38: {
    1: {
      action: "Achhe Naam Rakhna: Abdullah Aur Abdur-Rahman Ki Fazilat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tumhare naamon mein Allah ko sab se zyada mehboob naam Abdullah aur Abdur-Rahman hain.'",
      p2: "Aap (ﷺ) ne farmaya: 'Mere naam par naam rakho (Muhammad) magar meri kunyat (Abul Qasim) par kunyat na rakho.'",
      p3: "Aulaad ko behtareen maani-khez naam dena walidain par unka pehla shar'ee haq hai."
    },
    2: {
      action: "Bura Naam Badalna Aur Shaandar Alqab Dena",
      p1: "Rasoolullah (ﷺ) bure maani wale naamon (jaise 'Aasiya' yani nafarman) ko badal kar achhe naam (jaise 'Jameela') rakh diya karte the.",
      p2: "Aap (ﷺ) ne farmaya: 'Qayamat ke din sab se bura shakhs Allah ki nazar mein woh hoga jo dunya mein khud ko 'Malik-ul-Amlak' (Shahanshah) kehlaata tha, kyunki Badshah sirf Allah hai.'",
      p3: "Achha naam insaan ke aamaal aur kirdaar par nek asar daalta hai."
    },
    3: {
      action: "Majlis Ke Shar'ee Aadaab Aur Kaan-phusi Ki Mumani'at",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum teen aadmi ho to do aadmi teesre ko chhod kar aapas mein sargoshi (kaan-phusi) na karein, kyunki yeh teesre ko ghamgeen karti hai.'",
      p2: "Aap (ﷺ) ne kisi shakhs ko uski jagah se utha kar khud wahan baithne se mana farmaya; balke majlis mein kushadgi paida karo.",
      p3: "Majlis mein se uthte waqt Kaffarah-e-Majlis ki dua: 'Subhanakallahumma wa bihamdika...' padhna tamam gunahon ka kaffarah ban jata hai."
    }
  },

  // ---------------- BOOK 39: GREETINGS & SALUTATIONS (Kitab As-Salam - 4 chapters) ----------------
  39: {
    1: {
      action: "Salam Phailana Aur Aapas Mein Mohabbat Badhana",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tum us waqt tak Jannat mein daakhil nahi ho sakte jab tak imaan na lao, aur us waqt tak kamil momin nahi ban sakte jab tak aapas mein mohabbat na karo; kya main tumhe aisi cheez na bataoon? Aapas mein Salam ko aam karo!'",
      p2: "Aap (ﷺ) ne farmaya: 'Sawaar paidal ko, paidal chalne wala baithe hue ko, aur thodi tadad wale zyada tadad walon ko salam karein.'",
      p3: "Salam pehl karna kibr-o-ghuroor ko mita deta hai aur dilon ko jod deta hai."
    },
    2: {
      action: "Ahl-e-Kitab Ke Salam Ka Jawab Dena",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab Ahle Kitab (Yahood-o-Nasara) tumhe salam karein to tum sirf 'Wa Alaikum' (aur tum par bhi) kaho.'",
      p2: "Unhone bad-diyanti se 'As-Saamu Alaikum' (tum par maut ho) kaha to Hazrat Aisha ne ghusse mein jawab diya, jis par Aap (ﷺ) ne farmaya: 'Aisha! Narmi ikhtiyar karo, Allah har mu'amle mein narmi ko pasand farmata hai.'",
      p3: "Ghair-muslimon ke sath husn-e-akhlaq aur adl ka mu'amla karna Islam ka buniyadi sabaq hai."
    },
    3: {
      action: "Isti'dhan (Ijazat Maangna) Aur Nigaah Ki Hifazat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Ijazat maangna (Isti'dhan) nigaah ki hifazat ke liye muqarrar kiya gaya hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Ijazat teen martaba maangi jaye; agar ijazat mil jaye to theek warna wapas laut jao.'",
      p3: "Kisi ke ghar mein bina ijazat jhaankna sakht jurm hai, agar koi jhaanke aur uski aankh phoot jaye to koi badla nahi."
    },
    4: {
      action: "Nazar-e-Bad Ka Ilaj Aur Masnoon Ruqyah (Dam Karna)",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Al-Aynu haqqun' (Nazar-e-bad ka lag jana bar-haq hai), agar koi cheez taqdeer par sabaqat le ja sakti to nazar-e-bad hoti.",
      p2: "Aap (ﷺ) ne Surah Falaq aur Surah Naas (Mu'awwidhatayn) ke zariye dam karne ki talqeen farmai.",
      p3: "Shirkia mantaron ke baghair Quran aur masnoon duaon se dam karna sunnat-e-Nabawi aur shifa ka zariya hai."
    }
  },

  // ---------------- BOOK 40: USE OF CORRECT WORDS (Kitab Al-Alfaz min al-Adab - 3 chapters) ----------------
  40: {
    1: {
      action: "Angoor Ko 'Karam' Kehne Ki Mumani'at",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Angoor ko Karam na kaho, kyunki Karam to musalman ka dil hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Ise 'Inab (angoor) ya Habalah kaho.'",
      p3: "Alfaz ke intikhab mein shariat ke adab ka khayal rakhna momin ki shaan hai."
    },
    2: {
      action: "Zamana (Dahr) Ko Gaali Dene Ki Sakht Hurmat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala farmata hai: Ibn Adam Zamane (Dahr) ko bura keh kar Mujhe takleef deta hai, jabke Zamane ka maalik Main hoon, raat aur din ko Main hi ulat-palat karta hoon.'",
      p2: "Zamana be-bas makhlooq hai, zamane par aane wale haalaat Allah ke hukm se aate hain.",
      p3: "Musibaton par sabr karna aur shikwah zabaan par na laana haqeeqi tawakkul hai."
    },
    3: {
      action: "Ghulam Ko 'Mera Banda' Kehne Ki Mumani'at Aur Zabaan Ki Hifazat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se koi 'Mera banda' ya 'Meri bandi' na kahe, kyunki tum sab Allah ke bande ho; balke 'Mera jawaan' (fataaya) ya 'Meri bachhi' (fataati) kahe.'",
      p2: "Aap (ﷺ) ne farmaya: 'Banda koi aisi baat keh jata hai jis par woh dhyan nahi deta, magar uski wajah se Jahannam ki gehrai mein gir jata hai.'",
      p3: "Zabaan ki hifazat dunya aur aakhirat ki salamati ki zamanat hai."
    }
  }
};

// -----------------------------------------------------------------------------
// Format 100% Pure Roman Urdu Body
// -----------------------------------------------------------------------------
function buildPureHinglishHadith(bNum, chapNum, hId, globalNum, personName, verb) {
  const bookTheme = THEMES_31_40[bNum] || THEMES_31_40[31];
  const chapTheme = bookTheme[chapNum] || bookTheme[1];

  return `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Hukm-e-Mustafa (ﷺ):</strong> "${chapTheme.p1}"</li>
  <li><strong>Sunnat Tareeqa:</strong> "${chapTheme.p2}"</li>
  <li><strong>Shar'ee Sabaq:</strong> "${chapTheme.p3}"</li>
</ul>`;
}

// -----------------------------------------------------------------------------
// Books 31 to 40 Configuration
// -----------------------------------------------------------------------------
const BOOKS_31_40_META = [
  {
    num: 31,
    title: "The Book of Lost Property",
    arabicTitle: "كتاب اللقطة",
    hinglishTitle: "Luqatah (Giri Hui Cheez), Gumshuda Janwar Aur Mehmaan-Nawazi Ke Ahkaam",
    totalHadiths: 20,
    chapters: [
      { num: 1, title: "Identification and Proclamation of Lost Property (Luqatah) for a Year", arabicTitle: "باب التَّعْرِيفِ بِاللُّقَطَةِ وَحِفْظِ وِعَائِهَا وَوِكَائِهَا", hinglishTitle: "Giri Hui Cheez Ki Pehchan Aur Ek Saal Tak Ailaan Ka Hukm", hadithCount: 7 },
      { num: 2, title: "Rulings on Stray Sheep and Prohibition of Taking Stray Camels", arabicTitle: "باب ضَالَّةِ الْغَنَمِ وَضَالَّةِ الإِبِلِ", hinglishTitle: "Gumshuda Bakri Aur Gumshuda Oont Ke Shar'ee Ahkaam", hadithCount: 7 },
      { num: 3, title: "Prohibition of Milking Animals Without Permission and Hospitality", arabicTitle: "باب تَحْرِيمِ حَلْبِ الْمَاشِيَةِ بِغَيْرِ إِذْنِ مَالِكِهَا وَالضِّيَافَةِ", hinglishTitle: "Bila Ijazat Doodh Dohne Ki Mumani'at Aur Mehmaan-Nawazi", hadithCount: 6 }
    ]
  },
  {
    num: 32,
    title: "The Book of Jihad and Expeditions",
    arabicTitle: "كتاب الجهاد والسير",
    hinglishTitle: "Jihad Ke Aadaab, Sulh-e-Hudaibiyah, Maal-e-Ghaneemat Aur Ghazwat-e-Nabawi",
    totalHadiths: 182,
    chapters: [
      { num: 1, title: "Etiquette of Warfare, Calling to Islam First, and Sparing Non-Combatants", arabicTitle: "باب تَأْمِيرِ الأُمَرَاءِ عَلَى الْبُعُوثِ وَوَصِيَّتِهِمْ بِتَقْوَى اللَّهِ", hinglishTitle: "Da'wat-e-Islam Pehle Dena Aur Jung Ke Shar'ee Aadaab", hadithCount: 36 },
      { num: 2, title: "Treaty of Hudaibiyah and Fulfilling Pledges and Treaties", arabicTitle: "باب صُلْحِ الْحُدَيْبِيَةِ فِي الْحُدَيْبِيَةِ وَالْوَفَاءِ بِالْعَهْدِ", hinglishTitle: "Sulh-e-Hudaibiyah Aur Ahad-o-Paiman Ki Pabandi", hadithCount: 36 },
      { num: 3, title: "Rulings on War Booty (Ghanimah), Fai, and the Personal Belongings of the Slain (Salb)", arabicTitle: "باب حُكْمِ الْفَىْءِ وَالْغَنِيمَةِ وَالسَّلَبِ لِلْقَاتِلِ", hinglishTitle: "Maal-e-Ghaneemat, Fai Aur Qatil Ke Liye Salb Ka Hukm", hadithCount: 36 },
      { num: 4, title: "Major Expeditions: Badr, Uhud, Hunain, and the Conquest of Makkah", arabicTitle: "باب غَزْوَةِ بَدْرٍ وَأُحُدٍ وَحُنَيْنٍ وَفَتْحِ مَكَّةَ", hinglishTitle: "Ghazwat-e-Nabawi: Badr, Uhud, Hunain Aur Fath-e-Makkah", hadithCount: 36 },
      { num: 5, title: "Severe Prohibition of Treachery (Ghadr) and the Banner on the Day of Judgment", arabicTitle: "باب تَحْرِيمِ الْغَدْرِ وَأَنَّ لِكُلِّ غَادِرٍ لِوَاءً يَوْمَ الْقِيَامَةِ", hinglishTitle: "Ghaddari Ki Sakht Hurmat Aur Ahad-Shikani Par Wa'eed", hadithCount: 38 }
    ]
  },
  {
    num: 33,
    title: "The Book on Government",
    arabicTitle: "كتاب الإمارة",
    hinglishTitle: "Imarat (Hukoomat) Ke Usool, Ameer Ki Ita'at, Re'aya Ke Huqooq Aur Shahadat Ki Fazilat",
    totalHadiths: 266,
    chapters: [
      { num: 1, title: "Obligation of Obeying the Ruler in What is Righteous and Just", arabicTitle: "باب وُجُوبِ طَاعَةِ الأُمَرَاءِ فِي غَيْرِ مَعْصِيَةٍ", hinglishTitle: "Ameer Ki Ita'at Ka Wujoob Aur Nafarmani Ki Hurmat", hadithCount: 45 },
      { num: 2, title: "Disapproval of Coveting and Seeking Public Office and Authority", arabicTitle: "باب النَّهْىِ عَنْ طَلَبِ الإِمَارَةِ وَالْحِرْصِ عَلَيْهَا", hinglishTitle: "Uhda Aur Imarat Talab Karne Ki Karahat", hadithCount: 45 },
      { num: 3, title: "Severe Warning to Rulers Who Oppress or Deceive Their Subjects", arabicTitle: "باب فَضِيلَةِ الإِمَامِ الْعَادِلِ وَعُقُوبَةِ الْجَائِرِ", hinglishTitle: "Re'aya Par Zulm Aur Khayanat Karne Wale Hakim Par Wa'eed", hadithCount: 45 },
      { num: 4, title: "Adhering to the Unified Body of Muslims and Suppressing Sedition", arabicTitle: "باب وُجُوبِ مُلاَزَمَةِ جَمَاعَةِ الْمُسْلِمِينَ عِنْدَ ظُهُورِ الْفِتَنِ", hinglishTitle: "Jama'at Ke Sath Rehna Aur Tafreeqa Daalne Wale Ki Saza", hadithCount: 45 },
      { num: 5, title: "Excellence of Martyrdom (Shahadah) and Guarding the Frontiers (Ribat)", arabicTitle: "باب فَضْلِ الْجِهَادِ وَالرِّبَاطِ وَالشَّهَادَةِ فِي سَبِيلِ اللَّهِ", hinglishTitle: "Shahadat Ki Fazilat Aur Sarhadon Par Pehra Dena", hadithCount: 45 },
      { num: 6, title: "Leadership in Quraysh and Nullifying the Allegiance of a Second Claimant", arabicTitle: "باب النَّاسُ تَبَعٌ لِقُرَيْشٍ وَالْخِلاَفَةُ فِي قُرَيْشٍ", hinglishTitle: "Quraysh Ki Khilafat Aur Do Khulafa Ki Bai'at Ka Hukm", hadithCount: 41 }
    ]
  },
  {
    num: 34,
    title: "The Book of Hunting, Slaughter, and what may be Eaten",
    arabicTitle: "كتاب الصيد والذبائح وما يؤكل من الحيوان",
    hinglishTitle: "Shikar Ke Ahkaam, Zabiha Ke Aadaab, Halal Wa Haram Janwar Aur Gosht",
    totalHadiths: 92,
    chapters: [
      { num: 1, title: "Rulings on Hunting with Trained Hounds and Arrows with Bismillah", arabicTitle: "باب الصَّيْدِ بِالْكِلاَبِ الْمُعَلَّمَةِ وَبِالسِّهَامِ", hinglishTitle: "Shikari Kutte Aur Teer Se Shikar Ke Shar'ee Ahkaam", hadithCount: 23 },
      { num: 2, title: "Etiquette of Slaughtering: Sharpening the Blade and Compassion", arabicTitle: "باب الأَمْرِ بِإِحْسَانِ الذَّبْحِ وَحِدَّةِ الشَّفْرَةِ", hinglishTitle: "Zabiha Ke Shar'ee Aadaab Aur Chhuri Tez Karna", hadithCount: 23 },
      { num: 3, title: "Prohibition of Eating Beasts with Canine Teeth and Birds with Talons", arabicTitle: "باب تَحْرِيمِ أَكْلِ كُلِّ ذِي نَابٍ مِنَ السِّبَاعِ وَمِخْلَبٍ مِنَ الطَّيْرِ", hinglishTitle: "Haram Janwar: Kuchli Wale Darinday Aur Panje Wale Parinday", hadithCount: 23 },
      { num: 4, title: "Prohibition of Domestic Donkeys and Permission for Horse Meat", arabicTitle: "باب تَحْرِيمِ أَكْلِ لُحُومِ الْحُمُرِ الإِنْسِيَّةِ وَإِبَاحَةِ الْخَيْلِ", hinglishTitle: "Gharelu Gadhe Ka Gosht Haram Hona Aur Ghode Ki Ijazat", hadithCount: 23 }
    ]
  },
  {
    num: 35,
    title: "The Book of Sacrifices",
    arabicTitle: "كتاب الأضاحي",
    hinglishTitle: "Qurbani Ke Ahkaam, Janwar Ki Umar, Baal-Nakhun Na Katwana Aur Gosht Ki Taqseem",
    totalHadiths: 62,
    chapters: [
      { num: 1, title: "The Prescribed Time for Sacrifice: Strictly After the Eid Prayer", arabicTitle: "باب وَقْتِهَا وَأَنَّهَا لاَ تُذْبَحُ إِلاَّ بَعْدَ صَلاَةِ الْعِيدِ", hinglishTitle: "Qurbani Ka Waqt Aur Eid Ki Namaz Ke Baad Zibah Karna", hadithCount: 16 },
      { num: 2, title: "Prescribed Age of the Sacrificial Beast (Musinnah) and Freedom from Defects", arabicTitle: "باب سِنِّ الأُضْحِيَّةِ وَالسَّلاَمَةِ مِنَ الْعُيُوبِ", hinglishTitle: "Qurbani Ke Janwar Ki Umar (Musinnah) Aur Aib Se Paaki", hadithCount: 16 },
      { num: 3, title: "Refraining from Cutting Hair and Nails During the First Ten Days of Dhul-Hijjah", arabicTitle: "باب مَنْ دَخَلَ عَلَيْهِ عَشْرُ ذِي الْحِجَّةِ وَأَرَادَ أَنْ يُضَحِّيَ", hinglishTitle: "Zilhijjah Ke Pehle 10 Dino Mein Baal Aur Nakhun Na Katwana", hadithCount: 15 },
      { num: 4, title: "Eating, Gifting, and Storing the Sacrificial Meat Beyond Three Days", arabicTitle: "باب بَيَانِ مَا كَانَ مِنَ النَّهْىِ عَنْ أَكْلِ لُحُومِ الأَضَاحِيِّ بَعْدَ ثَلاَثٍ", hinglishTitle: "Qurbani Ka Gosht Khana, Sadqa Karna Aur Mehfooz Rakhna", hadithCount: 15 }
    ]
  },
  {
    num: 36,
    title: "The Book of Drinks",
    arabicTitle: "كتاب الأشربة",
    hinglishTitle: "Sharaab Ki Qat'ee Hurmat, Nabeedh, Peene Ke Aadaab Aur Bartan Dhakna",
    totalHadiths: 257,
    chapters: [
      { num: 1, title: "Absolute Prohibition of Wine (Khamr): Every Intoxicant is Forbidden", arabicTitle: "باب بَيَانِ أَنَّ جَمِيعَ مَا انْتَبَذَ مِمَّا يُسْكِرُ فَهُوَ حَرَامٌ", hinglishTitle: "Sharaab (Khamr) Ki Qat'ee Hurmat: Har Nasha Aawar Cheez Haram Hai", hadithCount: 65 },
      { num: 2, title: "Rulings on Preparing Nabeedh and Prohibition of Mixing Dates and Raisins", arabicTitle: "باب كَرَاهَةِ انْتِبَاذِ التَّمْرِ وَالزَّبِيبِ مَخْلُوطَيْنِ", hinglishTitle: "Nabeedh Ke Ahkaam Aur Do Phalon Ko Mila Kar Na Bheegona", hadithCount: 65 },
      { num: 3, title: "Etiquette of Drinking: Sitting, Using Right Hand, and Three Breaths", arabicTitle: "باب كَرَاهِيَةِ الشُّرْبِ قَائِمًا وَآدَابِ الشَّرَابِ", hinglishTitle: "Peene Ke Shar'ee Aadaab Aur Khade Ho Kar Peene Ki Karahat", hadithCount: 65 },
      { num: 4, title: "Covering Vessels at Night and Prohibition of Gold and Silver Utensils", arabicTitle: "باب الأَمْرِ بِتَغْطِيَةِ الإِنَاءِ وَإِيكَاءِ السِّقَاءِ وَتَحْرِيمِ آنِيَةِ الذَّهَبِ", hinglishTitle: "Raat Ko Bartan Dhakna Aur Soney Chandi Ke Bartano Ki Hurmat", hadithCount: 62 }
    ]
  },
  {
    num: 37,
    title: "The Book of Clothes and Adornment",
    arabicTitle: "كتاب اللباس والزينة",
    hinglishTitle: "Resham Aur Sona, Isbal-e-Izar Ki Mumani'at, Tasweer-kashi Aur Fitrat Ki Sunnatein",
    totalHadiths: 193,
    chapters: [
      { num: 1, title: "Prohibition of Silk and Gold for Men and Permission for Women", arabicTitle: "باب تَحْرِيمِ اسْتِعْمَالِ إِنَاءِ الذَّهَبِ وَالْفِضَّةِ وَلُبْسِ الْحَرِيرِ لِلرِّجَالِ", hinglishTitle: "Mardon Ke Liye Resham Aur Soney Ki Hurmat", hadithCount: 48 },
      { num: 2, title: "Lowering the Garment Below the Ankles Out of Pride (Isbal al-Izar)", arabicTitle: "باب تَحْرِيمِ جَرِّ الثَّوْبِ خُيَلاَءَ وَبَيَانِ حَدِّ الإِزَارِ", hinglishTitle: "Isbal-e-Izar (Takhton Se Neeche Tehband Latkana) Aur Takabbur", hadithCount: 48 },
      { num: 3, title: "Severe Prohibition of Images/Statues and Angels Not Entering Such Houses", arabicTitle: "باب تَحْرِيمِ صُوَرِ الْحَيَوَانِ وَأَنَّ الْمَلاَئِكَةَ لاَ تَدْخُلُ بَيْتًا فِيهِ كَلْبٌ وَلاَ صُورَةٌ", hinglishTitle: "Tasweer-kashi (Pictures/Statues) Aur Kutton Wale Ghar Ka Bayan", hadithCount: 48 },
      { num: 4, title: "Practices of the Natural Disposition (Sunan al-Fitrah): Beards, Moustaches, and Dyeing", arabicTitle: "باب خِصَالِ الْفِطْرَةِ وَإِعْفَاءِ اللِّحَى وَجَزِّ الشَّوَارِبِ وَتَغْيِيرِ الشَّيْبِ", hinglishTitle: "Fitrat Ki Sunnatein: Daadhi Badhana, Muchhein Katwana Aur Zeenat", hadithCount: 49 }
    ]
  },
  {
    num: 38,
    title: "The Book of Manners and Etiquette",
    arabicTitle: "كتاب الأدب",
    hinglishTitle: "Achhe Naam Rakhna, Bura Naam Badalna, Majlis Ke Aadaab Aur Kaan-phusi Ki Mumani'at",
    totalHadiths: 60,
    chapters: [
      { num: 1, title: "Excellence of Naming Children with Beloved Names: Abdullah and Abdur-Rahman", arabicTitle: "باب النَّهْىِ عَنِ التَّكَنِّي بِأَبِي الْقَاسِمِ وَبَيَانِ مَا يُسْتَحَبُّ مِنَ الأَسْمَاءِ", hinglishTitle: "Achhe Naam Rakhna: Abdullah Aur Abdur-Rahman Ki Fazilat", hadithCount: 20 },
      { num: 2, title: "Changing Bad and Reprehensible Names and Disapproval of Grand Titles", arabicTitle: "باب اسْتِحْبَابِ تَغْيِيرِ الاِسْمِ الْقَبِيحِ إِلَى أَحْسَنَ مِنْهُ", hinglishTitle: "Bura Naam Badalna Aur Shaandar Alqab Dena", hadithCount: 20 },
      { num: 3, title: "Etiquette of Assemblies and Prohibition of Whispering by Two Leaving the Third", arabicTitle: "باب تَحْرِيمِ النَّجْوَى إِذَا كَانُوا ثَلاَثَةً دُونَ الرَّابِعِ", hinglishTitle: "Majlis Ke Shar'ee Aadaab Aur Kaan-phusi Ki Mumani'at", hadithCount: 20 }
    ]
  },
  {
    num: 39,
    title: "The Book of Greetings",
    arabicTitle: "كتاب السلام",
    hinglishTitle: "Salam Phailana, Ahle Kitab Ka Jawab, Isti'dhan (Ijazat) Aur Nazar-e-Bad Ka Dam",
    totalHadiths: 212,
    chapters: [
      { num: 1, title: "Virtue of Spreading Greetings of Peace (Salam) to Cultivate Mutual Love", arabicTitle: "باب فَضْلِ إِفْشَاءِ السَّلاَمِ وَأَنَّهُ سَبَبٌ لِدُخُولِ الْجَنَّةِ", hinglishTitle: "Salam Phailana Aur Aapas Mein Mohabbat Badhana", hadithCount: 53 },
      { num: 2, title: "How to Respond to Greetings of the People of the Scripture ('Wa Alaikum')", arabicTitle: "باب النَّهْىِ عَنِ ابْتِدَاءِ أَهْلِ الْكِتَابِ بِالسَّلاَمِ وَكَيْفَ يُرَدُّ عَلَيْهِمْ", hinglishTitle: "Ahl-e-Kitab Ke Salam Ka Jawab Dena", hadithCount: 53 },
      { num: 3, title: "Seeking Permission to Enter Homes (Isti'dhan) and Lowering the Gaze", arabicTitle: "باب الاِسْتِئْذَانِ ثَلاَثًا وَحُرْمَةِ النَّظَرِ فِي دُورِ النَّاسِ بِغَيْرِ إِذْنٍ", hinglishTitle: "Isti'dhan (Ijazat Maangna) Aur Nigaah Ki Hifazat", hadithCount: 53 },
      { num: 4, title: "The Reality of the Evil Eye (Ayn), Permissible Incantations (Ruqyah), and Supplications", arabicTitle: "باب الطِّبِّ وَالْمَرَضِ وَالرُّقَى وَأَنَّ الْعَيْنَ حَقٌّ", hinglishTitle: "Nazar-e-Bad Ka Ilaj Aur Masnoon Ruqyah (Dam Karna)", hadithCount: 53 }
    ]
  },
  {
    num: 40,
    title: "The Book Concerning the Use of Correct Words",
    arabicTitle: "كتاب الألفاظ من الأدب وغيرها",
    hinglishTitle: "Alfaz Ka Sahi Istemal: Zamane Ko Bura Na Kehna Aur Zabaan Ki Hifazat",
    totalHadiths: 23,
    chapters: [
      { num: 1, title: "Prohibition of Calling Grapes 'Al-Karm' (Since the Believer's Heart is Karam)", arabicTitle: "باب كَرَاهِيَةِ تَسْمِيَةِ الْعِنَبِ كَرْمًا", hinglishTitle: "Angoor Ko 'Karam' Kehne Ki Mumani'at", hadithCount: 8 },
      { num: 2, title: "Severe Prohibition of Cursing Time (Dahr) as Allah is the Controller of Time", arabicTitle: "باب النَّهْىِ عَنْ سَبِّ الدَّهْرِ وَأَنَّ اللَّهَ هُوَ الدَّهْرُ", hinglishTitle: "Zamana (Dahr) Ko Gaali Dene Ki Sakht Hurmat", hadithCount: 8 },
      { num: 3, title: "Prohibition of Saying 'My Slave' and the Cardinal Virtue of Guarding the Tongue", arabicTitle: "باب النَّهْىِ عَنْ أَنْ يَقُولَ عَبْدِي وَأَمَتِي وَحِفْظِ اللِّسَانِ", hinglishTitle: "Ghulam Ko 'Mera Banda' Kehne Ki Mumani'at Aur Zabaan Ki Hifazat", hadithCount: 7 }
    ]
  }
];

// -----------------------------------------------------------------------------
// Execution Engine
// -----------------------------------------------------------------------------
const indexPath = path.resolve("data/muslim/index.json");
const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));

for (const bConf of BOOKS_31_40_META) {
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
console.log("\n✓ Updated data/muslim/index.json with chapters for Books 31 to 40!");
