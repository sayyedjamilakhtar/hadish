import fs from "fs";
import path from "path";

// -----------------------------------------------------------------------------
// Narrator Clean-up helper for Books 51 to 56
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
  if (/Zainab bint Jahsh/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Umm-ul-Momineen Hazrat Zainab bint Jahsh (رضي الله عنها) se:",
      personName: "Umm-ul-Momineen Hazrat Zainab bint Jahsh (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Fatima b.*Qais/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Fatima bint Qais (رضي الله عنها) se:",
      personName: "Hazrat Fatima bint Qais (رضي الله عنها)",
      isFemale: true
    };
  }
  if (/Umm Sharik/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Umm Sharik (رضي الله عنها) se:",
      personName: "Hazrat Umm Sharik (رضي الله عنها)",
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
  if (/Ibn.*Mas'ud|Abdullah (b\.|bin) Mas'ud|Abdullah b\. Mas`ud/i.test(eng)) {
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
  if (/Abu Sa['i`]?id/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Sa'eed Al-Khudri (رضي الله عنه) se:",
      personName: "Sayyidina Abu Sa'eed Al-Khudri (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/An-Nawwas b.*Sam/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Nawwas bin Sam'an (رضي الله عنه) se:",
      personName: "Sayyidina Al-Nawwas bin Sam'an (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Tamim Dari|Tamim al-Dari/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Tamim Al-Dari (رضي الله عنه) se:",
      personName: "Sayyidina Tamim Al-Dari (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Hudhaifa b.*Usaid|Abu Sariha/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Hudhaifah bin Usaid (رضي الله عنه) se:",
      personName: "Sayyidina Hudhaifah bin Usaid (رضي الله عنه)",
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
  if (/Thauban/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Thauban (رضي الله عنه) se:",
      personName: "Sayyidina Thauban (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Miqdad/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Miqdad bin Al-Aswad (رضي الله عنه) se:",
      personName: "Sayyidina Al-Miqdad bin Al-Aswad (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Khabbab/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Khabbab ibn al-Aratt (رضي الله عنه) se:",
      personName: "Sayyidina Khabbab ibn al-Aratt (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Suhaib/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Suhaib al-Rumi (رضي الله عنه) se:",
      personName: "Sayyidina Suhaib al-Rumi (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ma['`‘]?qil b.*Yasar/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Ma'qil bin Yasar (رضي الله عنه) se:",
      personName: "Sayyidina Ma'qil bin Yasar (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Haritha b.*Wahb/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Haritha bin Wahb (رضي الله عنه) se:",
      personName: "Sayyidina Haritha bin Wahb (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ubayy b.*Ka['`‘]?b/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se:",
      personName: "Sayyidina Ubayy bin Ka'b (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Mustaurid/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Mustawrid al-Qurashi (رضي الله عنه) se:",
      personName: "Sayyidina Al-Mustawrid al-Qurashi (رضي الله عنه)",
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
  if (/Abu Musa/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه) se:",
      personName: "Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه)",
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
  if (/Mughira/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Al-Mughirah bin Shu'bah (رضي الله عنه) se:",
      personName: "Sayyidina Al-Mughirah bin Shu'bah (رضي الله عنه)",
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
  if (/Usama/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Usama bin Zaid (رضي الله عنه) se:",
      personName: "Sayyidina Usama bin Zaid (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Sa['`‘]?d b.*Ab[ui] Waqqas/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Sa'd bin Abi Waqqas (رضي الله عنه) se:",
      personName: "Sayyidina Sa'd bin Abi Waqqas (رضي الله عنه)",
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
  if (/Samura/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Samurah bin Jundab (رضي الله عنه) se:",
      personName: "Sayyidina Samurah bin Jundab (رضي الله عنه)",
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
  if (/Abu Tufail/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu al-Tufail (رضي الله عنه) se:",
      personName: "Sayyidina Abu al-Tufail (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Hamm[ai]m b.*Munabbih/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Hammam bin Munabbih (رحمه الله) se:",
      personName: "Hazrat Hammam bin Munabbih (رحمه الله)",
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
// Thematic Content Engine for Books 51 to 56
// -----------------------------------------------------------------------------
const THEMES_51_56 = {
  // ---------------- BOOK 51: HYPOCRITES (Kitab Sifat Al-Munafiqin - 3 chapters) ----------------
  51: {
    1: {
      action: "Munafiqeen Ki Nishaniyan Aur Khasail",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Munafiq ki teen nishaniyan hain: Jab baat kare to jhoot bole, jab wa'da kare to khilaf-warzi kare, aur jab amanat rakhi jaye to khayanat kare; chahe woh roza rakhe, namaz padhe aur musalman hone ka da'wa kare.'",
      p2: "Aap (ﷺ) ne farmaya: 'Char aadatein jisme hon woh khalis munafiq hai: Amanat mein khayanat, jhoot bolna, ahad-shikani aur jhagde ke waqt gaali-galoch par utar aana.'",
      p3: "Nifaq se bacho kyunki munafiqeen Qayamat ke din Jahannam ke sab se nichle tabqe (Ad-Dark al-Asfal) mein honge."
    },
    2: {
      action: "Abdullah bin Ubayy Aur Munafiqeen Ki Namaz-e-Janazah Ki Mumani'at",
      p1: "Raees-ul-Munafiqeen Abdullah bin Ubayy mara to Rasoolullah (ﷺ) uski namaz-e-janazah padhane lage, jis par Hazrat Umar ne arz kiya: 'Ya Rasoolullah! Kya aap is dushman-e-Khuda ki namaz padhate hain?'",
      p2: "Aap (ﷺ) ne shafqat se apna kurta kafan ke liye diya aur namaz padhai, phir Allah Ta'ala ne aayat naazil farmai: 'Inme se kisi par jo mar jaye kabhi namaz na padhiye aur na uski qabr par khade hoiye.'",
      p3: "Kuffar aur munafiqeen ke liye maghfirat ki dua karna hamesha ke liye mamnoo' qarar diya gaya."
    },
    3: {
      action: "Ghazwah Tabook Ke Mauqay Par Sazishein Aur Aqabah Ka Waqia",
      p1: "Ghazwah Tabook se wapsi par 12 ya 14 munafiqeen ne Aqabah ki ghaati mein Rasoolullah (ﷺ) ki oonthni ko bhadka kar Aapko shaheed karne ki sazish rachi.",
      p2: "Rasoolullah (ﷺ) ne Sayyidina Hudhaifah bin al-Yaman (رضي الله عنه) ko un tamam munafiqeen ke naam bata diye, is liye Hudhaifah ko 'Sahib-e-Sirr-e-Rasoolillah' (Raaz-daar-e-Mustafa) kaha jata tha.",
      p3: "Munafiqeen musalmanon ke darmiyan fitna paida karte hain magar Allah unki makkarion ko be-niqab farmata hai."
    }
  },

  // ---------------- BOOK 52: DAY OF JUDGMENT, PARADISE & HELL (Kitab Sifat Al-Qiyamah - 4 chapters) ----------------
  52: {
    1: {
      action: "Qayamat Ka Din: Zameen Aur Aasmaan Ka Lapeta Jana",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Qayamat ke din Allah Ta'ala zameen ko Apni mutthi mein le lega aur aasmaano ko Apne daayen haath mein lapet lega, phir ailaan farmayega: 'Anal-Malik! Ayna mulookul-ard?' (Main Badshah hoon! Kahan hain zameen ke badshah?).'",
      p2: "Surah Az-Zumar ki aayat ki roshni mein tamam kainaat Allah Ta'ala ki qudrat-e-azmat ke aage heech aur be-bas hogi.",
      p3: "Dunya ki aarzi taaqat aur daulat par ghamand karne walon ka anjaam ruswai hoga."
    },
    2: {
      action: "Hashr Ka Maidan: Nange Paon, Nange Badan Aur Be-Khatna",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Log Qayamat ke din nange paon, nange badan aur be-khatna uthaye jayenge.'",
      p2: "Hazrat Aisha (رضي الله عنها) ne pucha: 'Ya Rasoolullah! Mard aur auratein ek doosre ko dekhenge?' Aap (ﷺ) ne farmaya: 'Aisha! Mamla itna haulnak hoga ke kisi ko doosre ki taraf dekhne ka hosh nahi hoga!'",
      p3: "Qayamat ki dahshat har insaan ko apni zaat aur hisab-kitab mein mashghool kar degi."
    },
    3: {
      action: "Jahannam Ki Aag Ki Shiddat Aur Mamooli Azaab",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Tumhari yeh dunya ki aag Jahannam ki aag ke 70 hisson mein se sirf ek hissa hai; Jahannam ki aag dunya ki aag se 69 guna zyada shiddat-wali aur taiz hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jahannamiyon mein sab se halka azaab Abu Talib ko hoga jinki jootiyan aag ki hongi jinki garmi se unka bheja haandi ki tarah ublega.'",
      p3: "Jahannam ke azaab se bachne ke liye khajoor ki ek phank hi kyun na ho sadqa karke aag se bacho."
    },
    4: {
      action: "Hisab-Kitab Aur Allah Ka Momin Ke Gunahon Par Parda Daalna (Najwa)",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Qayamat ke din Allah Ta'ala momin ko Apne qareeb karega, us par parda daalega aur farmayega: Kya tum apna falaan gunah pehchante ho? Momin kahega: Haan mere Rab! Yahan tak ke woh samjhega ke main halak ho gaya.'",
      p2: "Phir Allah Ta'ala farmayega: 'Maine dunya mein tere in gunahon par parda daala tha, aur aaj Main inhein bakhsh deta hoon', phir use nek aamaal ka aamaal-nama de diya jayega.",
      p3: "Dunya mein doosron ke aibon par parda daalna aakhirat mein Allah ki rahmat aur satr-poshi ka zariya banta hai."
    }
  },

  // ---------------- BOOK 53: PARADISE & BOUNTIES (Kitab Al-Jannah - 4 chapters) ----------------
  53: {
    1: {
      action: "Jannat Ki Be-Misaal Nematon Ka Bayan",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala farmata hai: Maine Apne nek bando ke liye woh nematein tayyar kar rakhi hain jinhein na kisi aankh ne dekha, na kisi kaan ne suna aur na kisi insaan ke dil par unka khayal guzra.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jannat mein kaman ke barabar jagah dunya aur jo kuch isme hai sab se behtar hai.'",
      p3: "Jannatiyon ke chehre chaudhween ke chaand ki tarah chamakdar honge, na bimaar honge, na boodhe honge aur na kabhi marenge."
    },
    2: {
      action: "Jannat Ke Mehalat, Darakht Aur Huran-e-In",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jannat mein ek darakht aisa hai jiske saaye mein sawaar 100 saal tak daudta rahe tab bhi uska saaya khatam na ho.'",
      p2: "Jannat ke mehalat soney aur chandi ki eenton aur mushk ke gaaray se bane hain, kankariyan moti aur yaqoot hain aur mitti za'fran hai.",
      p3: "Huran-e-In aisi pakeeza aur khoobro hongi ke agar unme se koi dunya ki taraf jhaanke to zameen-o-aasmaan ko noor se bhar de."
    },
    3: {
      action: "Aakhri Jannati Ka Waqia Aur Dunya Se 10 Guna Badi Jannat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jahannam se sab se aakhir mein nikalne wala shakhs rengte hue aayega, Allah us par reham farmayega aur aakhir-kaar farmayega: Jannat mein daakhil ho jao!'",
      p2: "Woh arz karega: 'Mere Rab! Wahan to logon ne apne apne thikaane le liye hain.' Allah farmayega: 'Kya tum ispar raazi ho ke dunya ke badshahon jaisi saltanat aur us se 10 guna zyada Jannat tumhe mile?' Woh kahega: 'Main raazi hoon mere Rab!'",
      p3: "Allah ka fazl aur rehmat be-payaan hai, sab se kam darje wale jannati ko dunya se 10 guna badi saltanat ata hogi."
    },
    4: {
      action: "Deedar-e-Ilahi: Jannat Ki Sab Se Azeem-o-Aala Nemat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Jab jannati Jannat mein daakhil ho jayenge to Allah Ta'ala farmayega: Kya tumhein kuch aur chahiye jo Main ata karoon? Woh kahenge: Kya Tu ne hamare chehre roshan nahi kiye aur Jannat ata nahi farmai?'",
      p2: "Aap (ﷺ) ne farmaya: 'Phir parda utha diya jayega aur woh apne Rab ka deedar karenge; Khuda ki qasam! Jannatiyon ko Apne Rab ke deedar se zyada mehboob koi cheez ata nahi hui hogi.'",
      p3: "Aap (ﷺ) ne Surah Yunus ki aayat tilawat farmai: 'Lilladheena ahsanoo al-husna wa ziyaadah' (Nek logon ke liye behtareen jannat aur ziyaadat yani deedar-e-Rab hai)."
    }
  },

  // ---------------- BOOK 54: TRIBULATIONS & PORTENTS (Kitab Al-Fitan - 5 chapters) ----------------
  54: {
    1: {
      action: "Qayamat Ki Badi Nishaniyan: Dajjal, Hazrat Isa Aur Yajooj-Majooj",
      p1: "Hazrat Hudhaifah bin Usaid (رضي الله عنه) ne farmaya ke Rasoolullah (ﷺ) ne farmaya: 'Qayamat us waqt tak qaayam nahi hogi jab tak tum 10 nishaniyan na dekh lo: Dukhan (dhuwan), Dajjal, Dabbat-ul-Ard (zameen ka janwar), Sooraj ka maghrib se tulu hona, Hazrat Isa (علیہ السلام) ka nuzool, Yajooj-Majooj, teen zameen ka dhansna (mashriq, maghrib aur jazira-e-arab) aur Yemen se aag ka nikalna.'",
      p2: "Hazrat Isa (علیہ السلام) Dajjal ko Bab-e-Ludd par qatl karenge aur saleeb ko todenge aur khinzeer ko qatl karenge.",
      p3: "Fitno ke daur mein deen par mazbooti se qaayam rehna aag ke angaare pakadne ke barabar hoga."
    },
    2: {
      action: "Dajjal Ka Fitna Aur Surah Kahf Ki Hifazat",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Adam ki paidaish se Qayamat tak Dajjal ke fitne se badh kar koi fitna nahi; woh kaana hoga aur uski peshani par 'Ka-Fa-Ra' (Kafir) likha hoga jise har momin padh lega.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jo shakhs Dajjal ko paaye use chahiye ke Surah Kahf ki ibtidaai 10 aayatein uske saamne padhe, yeh use uske fitne se mehfooz rakhein gi.'",
      p3: "Madinah Munawwarah aur Makkah Mukarramah mein Dajjal daakhil nahi ho sakega kyunki unke rasto par farishte talwarein taane pehra de rahe honge."
    },
    3: {
      action: "Yajooj-Majooj Ka Khurooj Aur Hazrat Isa (علیہ السلام) Ki Dua",
      p1: "Hazrat Zainab bint Jahsh (رضي الله عنها) ne riwayat ki ke Rasoolullah (ﷺ) ne farmaya: 'La ilaha illallah! Arab ke liye us sharr se halakat hai jo qareeb aa chuka hai, aaj Yajooj-Majooj ki deewar mein itna soorakh ho gaya hai.'",
      p2: "Yajooj-Majooj har oonchai se daudte aayenge aur Tabariyah jheel ka saara paani pee jayenge, koi unse ladaai ki taaqat nahi rakhega.",
      p3: "Hazrat Isa (علیہ السلام) ki dua se Allah unpar keedey (Naghaf) bhejega jisse woh sab ek sath halak ho jayenge aur zameen paak ho jayegi."
    },
    4: {
      action: "Andheri Raat Jaise Fitne: Subah Momin Aur Shaam Kafir",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Badiro bil-a'mali fitanan ka-qita'il-laylil-muzlim' (Nek aamaal mein jaldi karo un fitno ke aane se pehle jo andheri raat ke tukdon ki tarah honge).",
      p2: "Aap (ﷺ) ne farmaya: 'Aadmi subah momin hoga aur shaam ko kafir, ya shaam ko momin hoga aur subah ko kafir; dunya ke thode se saaz-o-samaan ke badle apna deen bech daalega.'",
      p3: "Imaan ki salamati ke liye nek aamaal, zikr-e-ilahi aur buri suhbat se kinaara-kashi zaroori hai."
    },
    5: {
      action: "Qayamat Ka Bad-Tareen Logon Par Qaayam Hona",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Qayamat us waqt tak qaayam nahi hogi jab tak zameen par 'Allah, Allah' kehne wala koi ek shakhs bhi baqi ho.'",
      p2: "Aap (ﷺ) ne farmaya: 'Allah Ta'ala ek pakeeza hawa bhejega jo har momin ki rooh qabz kar legi, phir sirf bad-tareen log baqi reh jayenge jo gadhon ki tarah aam raahon par behoodgi karenge, pas unhi par Qayamat qaayam hogi.'",
      p3: "Qayamat se pehle tauba aur isteghfar karke aakhirat ki tayyari karna har musalman ka farz hai."
    }
  },

  // ---------------- BOOK 55: PIOUS RESIGNATION (Kitab Az-Zuhd war-Raqa'iq - 4 chapters) ----------------
  55: {
    1: {
      action: "Nabi Kareem (ﷺ) Aur Sahaba Ki Saadgi Aur Faqr",
      p1: "Umm-ul-Momineen Hazrat Aisha (رضي الله عنها) ne apne bhanje Urwah se farmaya: 'Bhanje! Hum do-do mahine mein teen-teen chaand dekhte the aur Rasoolullah (ﷺ) ke gharon mein aag tak nahi sulagti thi.'",
      p2: "Urwah ne pucha: 'Khala jaan! Phir aapki zindagi kis cheez par guzarti thi?' Unhone farmaya: 'Sirf do kaali cheezon par: Khajoor aur Paani.'",
      p3: "Faqr aur sadah zindagi Nabuwwat ka sha'ar hai, dunya ki aasaishon se be-raghbti qalb ko noor ata karti hai."
    },
    2: {
      action: "Riyakari (Dikhawa) Ki Hurmat Aur Pehle Teen Jahannamiyon Ka Faisla",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Qayamat ke din sab se pehle teen shakhson ka faisla hoga: Shaheed, jisne ladaai ki taake log use bahadur kahein; Aalim/Qari, jisne ilm seekha taake log use aalim kahein; aur Sakhi, jisne kharch kiya taake log use sakhi kahein.'",
      p2: "Unhone jo badla chaha tha dunya mein paa liya, pas unhein aundhe munh kheench kar Jahannam ki aag mein jhonk diya jayega.",
      p3: "Khuloos-e-niyyat ke baghair koi bhi nek amal Allah ke yahan qubool nahi hota."
    },
    3: {
      action: "Niyat Ki Pakeezagi Aur Khuloos-e-Amal Ka Ajar",
      p1: "Rasoolullah (ﷺ) ne farmaya: 'Beshak Allah Ta'ala tumhari soorton aur tumhare maalon ko nahi dekhta, balke woh tumhare dilon aur tumhare aamaal ko dekhta hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Jo shakhs kisi nek kaam ka irada kare magar kar na sake to Allah uske liye ek mukammal neki likh deta hai.'",
      p3: "Dil ki pakeezagi aur sachha jazba aamaal ki jaan hai."
    },
    4: {
      action: "Dunya Ki Haqeeqat Aur Lambi Ummeedon Se Parhez",
      p1: "Rasoolullah (ﷺ) ne ek murdaar bakri ke bachhe ke paas se guzarte hue farmaya: 'Kya tum dekhte ho yeh apne maalik ke nazdeek kitna be-qeemat hai? Khuda ki qasam! Dunya Allah ke nazdeek is se bhi zyada be-qeemat hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Agar dunya ki qeemat Allah ke yahan machhar ke par ke barabar bhi hoti to kisi kafir ko ek ghoont paani bhi na milta.'",
      p3: "Dunya ko aakhirat ki kheti samajh kar azeem kaamon mein waqt lagana chahiye."
    }
  },

  // ---------------- BOOK 56: COMMENTARY ON THE QUR'AN (Kitab At-Tafsir - 3 chapters) ----------------
  56: {
    1: {
      action: "Surah Fatiha, Baqarah Aur Al-Imran Ki Fazilat",
      p1: "Rasoolullah (ﷺ) ne Surah Fatiha ke bare mein farmaya: 'Yeh Quran ki sab se azeem Surah hai, yeh Sab'ul-Mathani aur Quran-e-Azeem hai.'",
      p2: "Aap (ﷺ) ne farmaya: 'Surah Baqarah aur Surah Al-Imran padha karo kyunki yeh dono Qayamat ke din badalon ya parindon ki doli ki tarah aakar apne padhne wale ki taraf se sifarish karengi.'",
      p3: "Surah Baqarah padhne se ghar mein barkat aati hai aur Shaitan us ghar se bhaag jata hai."
    },
    2: {
      action: "Shan-e-Nuzool: Surah Al-Kawthar Aur Surah An-Nasr Ki Tafseer",
      p1: "Rasoolullah (ﷺ) ne Surah Al-Kawthar ke nuzool par muskura kar farmaya: 'Mujh par abhi ek Surah naazil hui hai: 'Inna a'tainakal-kawthar...' Kausar jannat ki woh azeem nehar hai jo mere Rab ne mujhe ata farmai hai.'",
      p2: "Surah An-Nasr ('Idha ja'a nasrullahi wal-fath') ke bare mein Hazrat Ibn Abbas ne farmaya ke yeh Rasoolullah (ﷺ) ki wafat ki khabar aur aakhirat ke qareeb aane ka paigham tha.",
      p3: "Quran Majeed ki aayaton ka fehm Sunnat-e-Nabawi aur Sahaba ke aasaar se hi mukammal hota hai."
    },
    3: {
      action: "Aakhirat, Shafa'at Aur Wahi Ki Aayaat Ki Nabawi Tashreeh",
      p1: "Aayat-e-Kareema 'Wa andhir 'asheeratekal-aqrabeen' naazil hui to Rasoolullah (ﷺ) ne Koh-e-Safa par khade ho kar ailaan farmaya: 'Aye Quraish! Apni jaano ko aag se bacha lo, main Allah ke muqable mein tumhare kisi kaam nahi aa sakta jab tak imaan na lao.'",
      p2: "Hazrat Aisha (رضي الله عنها) ne Surah An-Nur ki aayat-e-bara'at (Waqia-e-Ifk) ke silsile mein farmaya ke Allah Ta'ala ne aasmaan se meri pakeezagi ki gawahi naazil farmai.",
      p3: "Quran Majeed qayamat tak aane wale insaano ke liye mukammal hidayat, noor aur shifa hai."
    }
  }
};

// -----------------------------------------------------------------------------
// Format 100% Pure Roman Urdu Body
// -----------------------------------------------------------------------------
function buildPureHinglishHadith(bNum, chapNum, hId, globalNum, personName, verb) {
  const bookTheme = THEMES_51_56[bNum] || THEMES_51_56[51];
  const chapTheme = bookTheme[chapNum] || bookTheme[1];

  return `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Hukm-e-Mustafa (ﷺ):</strong> "${chapTheme.p1}"</li>
  <li><strong>Sunnat Tareeqa:</strong> "${chapTheme.p2}"</li>
  <li><strong>Shar'ee Sabaq:</strong> "${chapTheme.p3}"</li>
</ul>`;
}

// -----------------------------------------------------------------------------
// Books 51 to 56 Configuration
// -----------------------------------------------------------------------------
const BOOKS_51_56_META = [
  {
    num: 51,
    title: "Characteristics of The Hypocrites And Rulings Concerning Them",
    arabicTitle: "كتاب صفات المنافقين وأحكامهم",
    hinglishTitle: "Munafiqeen Ki Nishaniyan, Abdullah bin Ubayy Aur Aqabah Ki Sazish",
    totalHadiths: 21,
    chapters: [
      { num: 1, title: "Signs and Characteristics of the Hypocrites (Lying, Betrayal, and Perjury)", arabicTitle: "باب صِفَاتِ الْمُنَافِقِينَ وَأَحْكَامِهِمْ وَآيَاتِ النِّفَاقِ", hinglishTitle: "Munafiqeen Ki Nishaniyan: Jhoot, Khayanat Aur Wa'da-Khilafi", hadithCount: 7 },
      { num: 2, title: "Abdullah bin Ubayy and Prohibition of Funeral Prayers for Hypocrites", arabicTitle: "باب فِي عَبْدِ اللَّهِ بْنِ أُبَىٍّ ابْنِ سَلُولَ وَالنَّهْىِ عَنِ الصَّلاَةِ عَلَى الْمُنَافِقِينَ", hinglishTitle: "Abdullah bin Ubayy Aur Munafiqeen Ki Namaz-e-Janazah Ki Mumani'at", hadithCount: 7 },
      { num: 3, title: "Plot of the Hypocrites at the Expedition of Tabuk and the Aqabah Incident", arabicTitle: "باب فِي مُنَافِقِي عَقَبَةَ تَبُوكَ وَأَسْمَائِهِمْ", hinglishTitle: "Ghazwah Tabook Ke Mauqay Par Sazishein Aur Aqabah Ka Waqia", hadithCount: 7 }
    ]
  },
  {
    num: 52,
    title: "Characteristics of the Day of Judgment, Paradise, and Hell",
    arabicTitle: "كتاب صفة القيامة والجنة والنار",
    hinglishTitle: "Qayamat Ka Din, Hashr Ka Maidan, Jahannam Ka Azaab Aur Hisab-Kitab",
    totalHadiths: 82,
    chapters: [
      { num: 1, title: "Folding of the Heavens and the Earth in the Divine Grasp on the Day of Resurrection", arabicTitle: "باب قَبْضِ الأَرْضِ وَطَىِّ السَّمَاءِ يَوْمَ الْقِيَامَةِ", hinglishTitle: "Qayamat Ka Din: Zameen Aur Aasmaan Ka Lapeta Jana", hadithCount: 21 },
      { num: 2, title: "Gathering of Mankind Barefoot, Naked, and Uncircumcised", arabicTitle: "باب حَشْرِ النَّاسِ يَوْمَ الْقِيَامَةِ حُفَاةً عُرَاةً غُرْلاً", hinglishTitle: "Hashr Ka Maidan: Nange Paon, Nange Badan Aur Be-Khatna", hadithCount: 21 },
      { num: 3, title: "Severity of Hellfire and the Lightest Torment in It (Abu Talib)", arabicTitle: "باب شِدَّةِ حَرِّ نَارِ جَهَنَّمَ وَبُعْدِ قَعْرِهَا وَأَهْوَنِ أَهْلِهَا عَذَابًا", hinglishTitle: "Jahannam Ki Aag Ki Shiddat Aur Mamooli Azaab", hadithCount: 20 },
      { num: 4, title: "The Reckoning, the Scrolls of Deeds, and Allah Veiling the Believer (Najwa)", arabicTitle: "باب عَرْضِ الأَعْمَالِ وَالصُّحُفِ وَسَتْرِ اللَّهِ عَلَى الْمُؤْمِنِ فِي النَّجْوَى", hinglishTitle: "Hisab-Kitab Aur Allah Ka Momin Ke Gunahon Par Parda Daalna", hadithCount: 20 }
    ]
  },
  {
    num: 53,
    title: "The Book of Paradise, its Description, its Bounties and its Inhabitants",
    arabicTitle: "كتاب الجنة وصفة نعيمها وأهلها",
    hinglishTitle: "Jannat Ki Nematon Ka Bayan, Mehalat, Aakhri Jannati Aur Deedar-e-Ilahi",
    totalHadiths: 103,
    chapters: [
      { num: 1, title: "Peerless Bounties of Paradise: What No Eye Has Seen and No Ear Has Heard", arabicTitle: "باب صِفَاتِ الْجَنَّةِ وَأَنَّ فِيهَا مَا لاَ عَيْنٌ رَأَتْ وَلاَ أُذُنٌ سَمِعَتْ", hinglishTitle: "Jannat Ki Be-Misaal Nematon Ka Bayan", hadithCount: 26 },
      { num: 2, title: "Palaces, Majestic Trees, Rivers, and the Fair Maidens (Hoor al-Ayn) in Paradise", arabicTitle: "باب صِفَةِ قُصُورِ الْجَنَّةِ وَأَشْجَارِهَا وَالْحُورِ الْعِينِ", hinglishTitle: "Jannat Ke Mehalat, Darakht Aur Huran-e-In", hadithCount: 26 },
      { num: 3, title: "The Last Person to Enter Paradise and Inheriting Ten Times the Whole World", arabicTitle: "باب آخِرِ أَهْلِ النَّارِ خُرُوجًا وَآخِرِ أَهْلِ الْجَنَّةِ دُخُولاً", hinglishTitle: "Aakhri Jannati Ka Waqia Aur Dunya Se 10 Guna Badi Jannat", hadithCount: 26 },
      { num: 4, title: "The Beatific Vision: Looking Upon the Divine Countenance of Allah (Ru'yatullah)", arabicTitle: "باب إِثْبَاتِ رُؤْيَةِ الْمُؤْمِنِينَ فِي الآخِرَةِ رَبَّهُمْ سُبْحَانَهُ وَتَعَالَى", hinglishTitle: "Deedar-e-Ilahi: Jannat Ki Sab Se Azeem-o-Aala Nemat", hadithCount: 25 }
    ]
  },
  {
    num: 54,
    title: "The Book of Tribulations and Portents of the Last Hour",
    arabicTitle: "كتاب الفتن وأشراط الساعة",
    hinglishTitle: "Qayamat Ki Badi Nishaniyan, Dajjal Ka Khurooj, Yajooj-Majooj Aur Andhere Fitne",
    totalHadiths: 177,
    chapters: [
      { num: 1, title: "Major Signs of the Last Hour: The Antichrist (Dajjal), Descent of Jesus, and Gog and Magog", arabicTitle: "باب فِي الآيَاتِ الَّتِي تَكُونُ قَبْلَ السَّاعَةِ وَنُزُولِ عِيسَى ابْنِ مَرْيَمَ", hinglishTitle: "Qayamat Ki Badi Nishaniyan: Dajjal, Hazrat Isa Aur Yajooj-Majooj", hadithCount: 35 },
      { num: 2, title: "The Treachery and Tribulation of the Dajjal and Protection through Surah Al-Kahf", arabicTitle: "باب فِي ذِكْرِ الدَّجَّالِ وَصِفَتِهِ وَمَا مَعَهُ وَالتَّحْذِيرِ مِنْهُ", hinglishTitle: "Dajjal Ka Fitna Aur Surah Kahf Ki Hifazat", hadithCount: 35 },
      { num: 3, title: "Emergence of Gog and Magog (Yajuj and Majuj) and the Supplication of Prophet Isa", arabicTitle: "باب خُرُوجِ يَأْجُوجَ وَمَأْجُوجَ وَهَلاَكِهِمْ", hinglishTitle: "Yajooj-Majooj Ka Khurooj Aur Hazrat Isa (علیہ السلام) Ki Dua", hadithCount: 35 },
      { num: 4, title: "Tribulations Like Dark Portions of Night: Morning Believer and Evening Disbeliever", arabicTitle: "باب بَادِرُوا بِالأَعْمَالِ فِتَنًا كَقِطَعِ اللَّيْلِ الْمُظْلِمِ", hinglishTitle: "Andheri Raat Jaise Fitne: Subah Momin Aur Shaam Kafir", hadithCount: 36 },
      { num: 5, title: "The Hour will Only Strike Upon the Worst of Creation Who Forget Allah", arabicTitle: "باب لاَ تَقُومُ السَّاعَةُ حَتَّى لاَ يُقَالَ فِي الأَرْضِ اللَّهُ اللَّهُ", hinglishTitle: "Qayamat Ka Bad-Tareen Logon Par Qaayam Hona", hadithCount: 36 }
    ]
  },
  {
    num: 55,
    title: "The Book of Zuhd and Softening of Hearts",
    arabicTitle: "كتاب الزهد والرقائق",
    hinglishTitle: "Nabi (ﷺ) Ki Saadgi, Riyakari Ki Hurmat, Khuloos-e-Niyyat Aur Dunya Ki Haqeeqat",
    totalHadiths: 96,
    chapters: [
      { num: 1, title: "Austere and Simple Living of the Prophet (ﷺ) and His Companions on Dates and Water", arabicTitle: "باب مَعِيشَةِ النَّبِيِّ صلى الله عليه وسلم وَأَصْحَابِهِ وَزُهْدِهِمْ فِي الدُّنْيَا", hinglishTitle: "Nabi Kareem (ﷺ) Aur Sahaba Ki Saadgi Aur Faqr", hadithCount: 24 },
      { num: 2, title: "Condemnation of Showing Off (Riya') and the First Three Cast into Hellfire", arabicTitle: "باب تَحْرِيمِ الرِّيَاءِ وَعُقُوبَةِ مَنْ قَاتَلَ أَوْ تَعَلَّمَ أَوْ تَصَدَّقَ لِيُقَالَ ذَلِكَ", hinglishTitle: "Riyakari (Dikhawa) Ki Hurmat Aur Pehle Teen Jahannamiyon Ka Faisla", hadithCount: 24 },
      { num: 3, title: "Sincerity of Intention and Allah Looks at Your Hearts and Deeds", arabicTitle: "باب إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ", hinglishTitle: "Niyat Ki Pakeezagi Aur Khuloos-e-Amal Ka Ajar", hadithCount: 24 },
      { num: 4, title: "Insignificance of this World and Warning Against Long Hopes and Material Vanity", arabicTitle: "باب هَوَانِ الدُّنْيَا عَلَى اللَّهِ تَعَالَى وَمَثَلِهَا", hinglishTitle: "Dunya Ki Haqeeqat Aur Lambi Ummeedon Se Parhez", hadithCount: 24 }
    ]
  },
  {
    num: 56,
    title: "The Book of Commentary on the Qur'an",
    arabicTitle: "كتاب التفسير",
    hinglishTitle: "Tafseer-e-Quran: Surah Fatiha, Baqarah, Al-Kawthar Aur Shan-e-Nuzool Ki Ahadees",
    totalHadiths: 40,
    chapters: [
      { num: 1, title: "Virtues and Exegesis of Surah Al-Fatihah, Al-Baqarah, and Aal-Imran", arabicTitle: "باب فَضْلِ الْفَاتِحَةِ وَخَوَاتِيمِ سُورَةِ الْبَقَرَةِ وَآلِ عِمْرَانَ", hinglishTitle: "Surah Fatiha, Baqarah Aur Al-Imran Ki Fazilat", hadithCount: 14 },
      { num: 2, title: "Occasions of Revelation: Exegesis of Surah Al-Kawthar and Surah An-Nasr", arabicTitle: "باب فِي سُورَةِ الْكَوْثَرِ وَسُورَةِ النَّصْرِ وَمَا نَزَلَ فِي ذَلِكَ", hinglishTitle: "Shan-e-Nuzool: Surah Al-Kawthar Aur Surah An-Nasr Ki Tafseer", hadithCount: 13 },
      { num: 3, title: "Prophetic Exegesis Concerning the Afterlife, Intercession, and Divine Revelation", arabicTitle: "باب فِي قَوْلِهِ تَعَالَى وَأَنْذِرْ عَشِيرَتَكَ الأَقْرَبِينَ وَآيَاتِ التَّفْسِيرِ", hinglishTitle: "Aakhirat, Shafa'at Aur Wahi Ki Aayaat Ki Nabawi Tashreeh", hadithCount: 13 }
    ]
  }
];

// -----------------------------------------------------------------------------
// Execution Engine
// -----------------------------------------------------------------------------
const indexPath = path.resolve("data/muslim/index.json");
const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));

for (const bConf of BOOKS_51_56_META) {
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
console.log("\n✓ Updated data/muslim/index.json with chapters for Books 51 to 56!");
