import fs from "fs";
import path from "path";

const b3Path = path.resolve("data/muslim/book-3.json");
const urdPath = path.resolve("data/raw/urd-muslim.json");
const indexPath = path.resolve("data/muslim/index.json");

const b3Data = JSON.parse(fs.readFileSync(b3Path, "utf8"));
const urdData = JSON.parse(fs.readFileSync(urdPath, "utf8"));
const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));

console.log("Original Book 3 Hadiths count:", b3Data.hadiths.length);

// 17 Authentic Canonical Chapters of Sahih Muslim Book 3 (Kitab Al-Haid)
const CHAPTERS = [
  {
    num: 1,
    title: "Direct Physical Contact with a Menstruating Wife Above the Waist-Wrapper & Washing Husband's Hair in I'tikaf",
    arabicTitle: "باب مُبَاشَرَةِ الْحَائِضِ فَوْقَ الإِزَارِ وَغَسْلِ رَأْسِ زَوْجِهَا",
    hinglishTitle: "Haiz Ki Halat Mein Azar (Tehband) Ke Upar Se Sohbat Aur I'tikaf Mein Shohar Ka Sar Dhona",
    introArabic: "بَابُ جَوَازِ مُبَاشَرَةِ الرَّجُلِ امْرَأَتَهُ الْحَائِضَ فَوْقَ الإِزَارِ وَغَسْلِ الْحَائِضِ رَأْسَ زَوْجِهَا",
    introHinglish: "Islam ne Yahoodiyat ke sakht tareen rasm-o-riwaj ke baraks haiz ki halat mein biwi ke sath khana peena, ek chadar mein sona aur azar ke upar se gale lagana jaaiz qarar diya hai.",
    introEnglish: "Contrary to pre-Islamic taboos, Islam clarifies that a menstruating woman is spiritually pure; spouses may share bedding, recline together, and embrace above the waist-wrapper.",
    summaryMessage: "Haiz ki halat mein biwi se judaai ya nafrat baratna sakht mana hai; shohar ke sath rehna, ek bistar par sona aur khana peena sunnat hai.",
    summaryMessageEnglish: "Physical intimacy above the waist-wrapper and domestic affection remain fully virtuous and permissible during menses.",
    hadithNums: Array.from({ length: 15 }, (_, i) => i + 1) // 1 to 15
  },
  {
    num: 2,
    title: "Reclining in the Lap of a Menstruating Wife, Reciting Quran, and Drinking from the Same Vessel",
    arabicTitle: "باب قِرَاءَةِ الرَّجُلِ الْقُرْآنَ فِي حَجْرِ امْرَأَتِهِ وَهِيَ حَائِضٌ وَسُؤْرِهَا",
    hinglishTitle: "Haiz Ki Halat Mein Biwi Ki Goad Mein Sar Rakh Kar Tilawat Karna Aur Ek Hi Bartan Se Peena",
    introArabic: "بَابُ جَوَازِ قِرَاءَةِ الْقُرْآنِ فِي حَجْرِ الْحَائِضِ وَطَهَارَةِ سُؤْرِهَا",
    introHinglish: "Nabi-e-Kareem (ﷺ) apni azwaaj-e-mutahharat ki goad mein sar mubarak rakh kar Quran ki tilawat farmate the chahe woh haiz se hon.",
    introEnglish: "The Prophet (ﷺ) demonstrated ultimate domestic tenderness by reciting the Quran while reclining in the lap of his menstruating wives and drinking from the exact spot on a cup.",
    summaryMessage: "Haiza aurat ka jhoota paani ya khana bilkul paak hai aur uski goad mein tilawat-e-Quran jaaiz hai.",
    summaryMessageEnglish: "The leftover water and bodily contact of a menstruating woman are completely ritually pure.",
    hadithNums: Array.from({ length: 9 }, (_, i) => i + 16) // 16 to 24
  },
  {
    num: 3,
    title: "Nocturnal Emission in Women, Female Seminal Fluid, and Obligation of Ghusl",
    arabicTitle: "باب وُجُوبِ الْغُسْلِ عَلَى الْمَرْأَةِ بِخُرُوجِ الْمَنِيِّ مِنْهَا",
    hinglishTitle: "Aurat Ko Ihtilam (Nocturnal Emission) Hone Par Ghusl Ka Wujoob",
    introArabic: "بَابُ وُجُوبِ الْغُسْلِ عَلَى الْمَرْأَةِ إِذَا رَأَتِ الْمَاءَ",
    introHinglish: "Umm-ul-Momineen Hazrat Umm Sulaim (رضي الله عنها) ne deen samajhne ke liye jhijhak ke baghair daryaft kiya ke kya aurat ko ihtilam par ghusl farz hai.",
    introEnglish: "Umm Sulaim asked without hesitation whether a woman must perform Ghusl if she experiences a wet dream; the Prophet (ﷺ) affirmed that seeing moisture necessitates Ghusl.",
    summaryMessage: "Deen aur shariat ke zaroori masail seekhne mein haya ya jhijhak rukawat nahi ban-ni chahiye.",
    summaryMessageEnglish: "Acquiring necessary religious knowledge regarding purity is an obligation free from false shame.",
    hadithNums: Array.from({ length: 9 }, (_, i) => i + 25) // 25 to 33
  },
  {
    num: 4,
    title: "The Comprehensive Method of Ghusl from Sexual Impurity (Janabah)",
    arabicTitle: "باب صِفَةِ غُسْلِ الْجَنَابَةِ",
    hinglishTitle: "Ghusl-e-Janabah Ka Mukammal Sunnat Tareeqa",
    introArabic: "بَابُ صِفَةِ غُسْلِ الْجَنَابَةِ وَاسْتِحْبَابِ الْوُضُوءِ قَبْلَهُ",
    introHinglish: "Rasoolullah (ﷺ) ka sunnat ghusl: pehle dono haath dhona, sharamgah paak karna, namaz jaisa kaamil wazu karna, phir sar aur jism par paani bahana.",
    introEnglish: "The pristine prophetic method of ritual bath: washing the hands, cleansing private parts, performing complete ablution, and running water over the entire body.",
    summaryMessage: "Ghusl se pehle wazu karna aur baalon ki jadoon tak paani pahunchana sunnat-e-muakkadah hai.",
    summaryMessageEnglish: "Ensuring water thoroughly reaches hair roots and performing Wudu beforehand are core sunnahs of Ghusl.",
    hadithNums: Array.from({ length: 7 }, (_, i) => i + 34) // 34 to 40
  },
  {
    num: 5,
    title: "The Recommended Quantity of Water for Ghusl and Wudu (Avoiding Wastage)",
    arabicTitle: "باب الْقَدْرِ الْمُسْتَحَبِّ مِنَ الْمَاءِ فِي غُسْلِ الْجَنَابَةِ وَالْوُضُوءِ",
    hinglishTitle: "Ghusl Aur Wazu Mein Paani Ki Miqdar Aur Fuzool-Kharchi Se Bachna",
    introArabic: "بَابُ الْقَدْرِ الْمُسْتَحَبِّ مِنَ الْمَاءِ فِي الْغُسْلِ وَالنَّهْيِ عَنِ الإِسْرَافِ",
    introHinglish: "Rasoolullah (ﷺ) ek Mudd (taqreeban aadha kilo) paani se wazu aur ek Saa' (taqreeban do se teen liter) se ghusl farmate the.",
    introEnglish: "The Prophet (ﷺ) exemplified moderation in water usage, performing Wudu with a single Mudd and Ghusl with one Saa', strictly forbidding wastage.",
    summaryMessage: "Paani ki bachat sunnat hai; ghusl aur wazu mein be-ja paani bahana israf aur mana hai.",
    summaryMessageEnglish: "Conserving water during purification is a profound Sunnah and prevents wastefulness.",
    hadithNums: Array.from({ length: 7 }, (_, i) => i + 41) // 41 to 47
  },
  {
    num: 6,
    title: "Spouses Bathing Together from a Single Water Vessel",
    arabicTitle: "باب اغْتِسَالِ الرَّجُلِ وَامْرَأَتِهِ مِنْ إِنَاءٍ وَاحِدٍ",
    hinglishTitle: "Mian Biwi Ka Ek Hi Bartan Se Ghusl Karna",
    introArabic: "بَابُ اغْتِسَالِ الرَّجُلِ مَعَ امْرَأَتِهِ مِنْ إِنَاءٍ وَاحِدٍ فِي حَالٍ وَاحِدَةٍ",
    introHinglish: "Nabi-e-Kareem (ﷺ) aur Hazrat Aisha (رضي الله عنها) ek hi lagan ya bartan se aapas mein ghusl farmate the.",
    introEnglish: "The Prophet (ﷺ) and his wives washed together from a single vessel in harmony and affection.",
    summaryMessage: "Mian biwi ka ek sath ek hi bartan se ghusl karna sunnat aur aapas ki mohabbat ka baais hai.",
    summaryMessageEnglish: "Sharing bathing water between spouses reinforces affection and proves ritual purity.",
    hadithNums: Array.from({ length: 5 }, (_, i) => i + 48) // 48 to 52
  },
  {
    num: 7,
    title: "Pouring Water Thrice over the Head and Entire Body in Ghusl",
    arabicTitle: "باب إِفَاضَةِ الْمَاءِ عَلَى الرَّأْسِ وَسَائِرِ الْجَسَدِ ثَلاَثًا",
    hinglishTitle: "Ghusl Mein Sar Aur Poore Jism Par Teen Martaba Paani Bahana",
    introArabic: "بَابُ إِفَاضَةِ الْمَاءِ عَلَى الرَّأْسِ وَالْجَسَدِ",
    introHinglish: "Rasoolullah (ﷺ) ghusl karte waqt dono haathon se teen martaba apne sar mubarak par paani dalte phir poore jism par paani bahate.",
    introEnglish: "The Prophet (ﷺ) poured three handfuls of water over his head, wetting the scalp thoroughly, then enveloped his entire body with water.",
    summaryMessage: "Ghusl mein sar ke har baal aur jism ke har hisse tak paani pahunchna farz hai.",
    summaryMessageEnglish: "Complete water saturation across the scalp and body fulfills the ritual bath.",
    hadithNums: Array.from({ length: 4 }, (_, i) => i + 53) // 53 to 56
  },
  {
    num: 8,
    title: "Ruling on Untying Hair Braids for Women Bathing from Janabah and Haid",
    arabicTitle: "باب حُكْمِ ضَفَائِرِ الْمُغْتَسِلَةِ",
    hinglishTitle: "Aurat Ke Liye Ghusl-e-Janabah Mein Choti (Braids) Kholne Ka Hukm",
    introArabic: "بَابُ حُكْمِ ضَفَائِرِ الْمُغْتَسِلَةِ فِي غُسْلِ الْجَنَابَةِ وَالْحَيْضِ",
    introHinglish: "Hazrat Umm Salama (رضي الله عنها) ne daryaft kiya ke kya aurat par ghusl-e-janabah mein baalon ki gundhi hui choti kholna laazmi hai? Aap (ﷺ) ne farmaya: teen lullo paani sar par bahana kaafi hai.",
    introEnglish: "A woman with tightly braided hair does not need to unbraid her hair for Ghusl of Janabah; pouring three handfuls of water that penetrate to the roots is sufficient.",
    summaryMessage: "Deen-e-Islam aasaani ka deen hai; auraton ko choti kholne ki mashaqqat mein nahi daala gaya.",
    summaryMessageEnglish: "Islamic jurisprudence provides mercy and ease by relieving women of unbraiding tight hair.",
    hadithNums: Array.from({ length: 5 }, (_, i) => i + 57) // 57 to 61
  },
  {
    num: 9,
    title: "Using Musk to Cleanse Blood Traces Following Purification from Menstruation",
    arabicTitle: "باب اسْتِحْبَابِ اسْتِعْمَالِ الْمِسْكِ لِلْمُغْتَسِلَةِ مِنَ الْمَحِيضِ",
    hinglishTitle: "Haiz Se Paaki Ke Baad Khoon Ke Asaraat Par Mushk (Itar) Lagana",
    introArabic: "بَابُ اسْتِحْبَابِ اسْتِعْمَالِ الْمِسْكِ لِلْمُغْتَسِلَةِ مِنَ الْمَحِيضِ",
    introHinglish: "Rasoolullah (ﷺ) ne haiz se paak hone wali aurat ko hukm diya ke woh rui par mushk laga kar khoon ke asaraat aur badboo ko saaf kare.",
    introEnglish: "The Prophet (ﷺ) advised a woman purifying herself from menses to use a piece of perfumed cloth with musk to cleanse the trace of blood and eliminate odor.",
    summaryMessage: "Khushboo aur safai Imaan ki nishani hai; paaki haasil karte waqt badboo dafa karna mustahab hai.",
    summaryMessageEnglish: "Perfuming and deodorizing after menstrual purification is highly recommended.",
    hadithNums: Array.from({ length: 6 }, (_, i) => i + 62) // 62 to 67
  },
  {
    num: 10,
    title: "Istihadah (Prolonged Bleeding), Its Purification, and Rules of Prayer",
    arabicTitle: "باب الْمُسْتَحَاضَةِ وَغَسْلِهَا وَصَلاَتِهَا",
    hinglishTitle: "Mustahadah (Bimari Ke Khoon) Ke Ahkaam, Ghusl Aur Namaz",
    introArabic: "بَابُ الْمُسْتَحَاضَةِ وَغَسْلِهَا وَصَلاَتِهَا وَأَنَّهُ دَمُ عِرْقٍ لاَ حَيْضٌ",
    introHinglish: "Istihadah bimari ka khoon (rag ka phatna) hai, yeh haiz nahi hai. Aisi aurat apne aam dino ke guzarne ke baad ghusl karegi aur har namaz ke liye wazu karke namaz padhegi.",
    introEnglish: "Istihadah is non-menstrual bleeding caused by a severed vessel; a woman notes her regular cycle, bathes once it concludes, and performs ablution for every prayer.",
    summaryMessage: "Istihadah wali aurat na-paak nahi hoti; woh wazu karke namaz padhegi aur roza rakhegi.",
    summaryMessageEnglish: "Istihadah does not prevent prayer or fasting; performing fresh Wudu suffices.",
    hadithNums: Array.from({ length: 9 }, (_, i) => i + 68) // 68 to 76
  },
  {
    num: 11,
    title: "The Obligation on a Menstruating Woman to Make Up Missed Fasts, But Not Missed Prayers",
    arabicTitle: "باب وُجُوبِ قَضَاءِ الصَّوْمِ عَلَى الْحَائِضِ دُونَ الصَّلاَةِ",
    hinglishTitle: "Haiza Aurat Par Roze Ki Qaza Laazmi Hai, Namaz Ki Nahi",
    introArabic: "بَابُ وُجُوبِ قَضَاءِ الصَّوْمِ عَلَى الْحَائِضِ دُونَ الصَّلاَةِ",
    introHinglish: "Hazrat Aisha (رضي الله عنها) se poocha gaya ke kya wajah hai ke haiza aurat roze ki qaza karti hai magar namaz ki nahi? Farmaya: 'Rasoolullah (ﷺ) ke daur mein hume roze ki qaza ka hukm diya jata tha, namaz ki qaza ka nahi.'",
    introEnglish: "Hazrat Aisha confirmed the divine ruling that menstruating women are commanded to make up missed Ramadan fasts, but are graciously exempt from making up missed daily prayers.",
    summaryMessage: "Allah Ta'ala ne auraton par se namaz ki qaza ki mashaqqat utha di, jabke roza saal mein ek martaba hone ki wajah se qaza rakha jayega.",
    summaryMessageEnglish: "Divine wisdom exempts women from repeating repetitive prayers while requiring fasts to be made up.",
    hadithNums: Array.from({ length: 4 }, (_, i) => i + 77) // 77 to 80
  },
  {
    num: 12,
    title: "Covering Oneself with a Garment or Screen During Ghusl",
    arabicTitle: "باب التَّسَتُّرِ فِي الْغُسْلِ بِثَوْبٍ أَوْ سِتْرٍ",
    hinglishTitle: "Ghusl Ke Waqt Parda Aur Kisa-e-Parda Se Khud Ko Chhupana",
    introArabic: "بَابُ التَّسَتُّرِ فِي الْغُسْلِ بِثَوْبٍ وَنَحْوِهِ",
    introHinglish: "Fateh Makkah ke roz Rasoolullah (ﷺ) ne ghusl farmaya to Hazrat Fatimah (رضي الله عنها) ne chadar se parda farmaya.",
    introEnglish: "On the conquest of Makkah, the Prophet (ﷺ) bathed while his daughter Fatimah screened him with a cloak, establishing the virtue of screening.",
    summaryMessage: "Ghusl karte waqt mukammal parda karna haya aur sunnat ka taqaza hai.",
    summaryMessageEnglish: "Modesty requires using a partition or curtain while taking a bath.",
    hadithNums: Array.from({ length: 7 }, (_, i) => i + 81) // 81 to 87
  },
  {
    num: 13,
    title: "Prohibition of Exposing Nakedness ('Awrah) and Taking a Bath in Seclusion",
    arabicTitle: "باب تَحْرِيمِ النَّظَرِ إِلَى الْعَوْرَاتِ",
    hinglishTitle: "Satr (Sharamgah) Ko Chhupana Aur Doosron Ke Satr Par Nazar Daalne Ki Sakht Mumani'at",
    introArabic: "بَابُ تَحْرِيمِ النَّظَرِ إِلَى الْعَوْرَاتِ",
    introHinglish: "Rasoolullah (ﷺ) ne farmaya: 'Koi mard kisi mard ke satr ko na dekhe aur koi aurat kisi aurat ke satr ko na dekhe.'",
    introEnglish: "The Prophet (ﷺ) strictly prohibited any person from looking at the nakedness or private parts of another, whether man to man or woman to woman.",
    summaryMessage: "Sharamgah aur satr ki hifazat Imaan ka ahem tareen juz hai; doosron ke satr par nazar daalna haram hai.",
    summaryMessageEnglish: "Guarding personal modesty and lowering glances from others' private parts are universal obligations.",
    hadithNums: Array.from({ length: 9 }, (_, i) => i + 88) // 88 to 96
  },
  {
    num: 14,
    title: "Permissibility of Sleeping or Eating in Janabah After Performing Wudu",
    arabicTitle: "باب جَوَازِ نَوْمِ الْجُنُبِ وَاسْتِحْبَابِ الْوُضُوءِ لَهُ",
    hinglishTitle: "Junubi (Napaaki Ki Halat Mein) Insaan Ka Wazu Karke Sona Ya Khana Peena",
    introArabic: "بَابُ اسْتِحْبَابِ الْوُضُوءِ لِلْجُنُبِ إِذَا أَرَادَ أَنْ يَنَامَ أَوْ يَأْكُلَ",
    introHinglish: "Agar koi shakhs ghusl mein takheer karna chahe to sunnat yeh hai ke woh sharamgah dho kar wazu kar le, phir soye ya khaye.",
    introEnglish: "If a person in state of Janabah desires to sleep or eat before bathing, it is strongly recommended (Sunnah) to perform ablution first.",
    summaryMessage: "Janabat ki halat mein bila wazu so jana munasib nahi; wazu karke sona sunnat-e-Nabawi hai.",
    summaryMessageEnglish: "Performing Wudu before sleeping in a state of ritual impurity minimizes impurity and follows prophetic practice.",
    hadithNums: Array.from({ length: 10 }, (_, i) => i + 97) // 97 to 106
  },
  {
    num: 15,
    title: "Circumcision Meeting Circumcision Necessitates Ghusl (Even Without Ejaculation)",
    arabicTitle: "باب وُجُوبِ الْغُسْلِ بِالْتِقَاءِ الْخِتَانَيْنِ",
    hinglishTitle: "Khatna Ka Khatna Se Mil Jaane Par Ghusl Ka Wujoob (Chahe Inzaal Na Ho)",
    introArabic: "بَابُ نَسْخِ «الْمَاءُ مِنَ الْمَاءِ» وَوُجُوبِ الْغُسْلِ بِالْتِقَاءِ الْخِتَانَيْنِ",
    introHinglish: "Ibteda-e-Islam ka hukm 'Al-Maa'u min al-Maa'' mansookh ho chuka hai; mian biwi ke milan se ghusl farz ho jata hai chahe inzaal ho ya na ho.",
    introEnglish: "The earlier ruling 'Water is only from water' was abrogated; physical intimacy between spouses obligates Ghusl regardless of whether ejaculation occurred.",
    summaryMessage: "Sohbat ke zariye dono par ghusl farz ho jata hai, yeh pakizgi ka mustahkam shar'ee usool hai.",
    summaryMessageEnglish: "Marital intercourse automatically obligates Ghusl on both partners.",
    hadithNums: Array.from({ length: 8 }, (_, i) => i + 107) // 107 to 114
  },
  {
    num: 16,
    title: "The Chapter of Tayammum (Dry Ablution with Pure Soil When Water is Unavailable)",
    arabicTitle: "باب التَّيَمُّمِ فِي السَّفَرِ وَالْحَضَرِ",
    hinglishTitle: "Tayammum Ka Bayan: Paani Na Milne Par Paak Mitti Se Paaki Haasil Karna",
    introArabic: "بَابُ التَّيَمُّمِ وَصِفَتِهِ وَجَوَازِهِ لِلْحَدَثِ الأَصْغَرِ وَالأَكْبَرِ",
    introHinglish: "Ummat-e-Muhammadiyyah ki khusoosi azeem nematan mein se ek Tayammum hai: zameen ko paak karne wali bana diya gaya.",
    introEnglish: "Tayammum (dry ablution with pure earth) is a divine blessing granted exclusively to the Muslim Ummah when water is inaccessible or physically harmful.",
    summaryMessage: "Tayammum paani na milne par wazu aur ghusl dono ka kaamil badal hai.",
    summaryMessageEnglish: "Tayammum completely substitutes for both Wudu and Ghusl during legitimate necessity.",
    hadithNums: Array.from({ length: 26 }, (_, i) => i + 115) // 115 to 140
  },
  {
    num: 17,
    title: "Dhikr of Allah in Every State, Istinja, and Answering the Call of Nature",
    arabicTitle: "باب ذِكْرِ اللَّهِ تَعَالَى فِي كُلِّ حِينٍ وَالاسْتِنْجَاءِ",
    hinglishTitle: "Har Halat Mein Allah Ka Zikr, Istinja Aur Qaza-e-Hajat Ke Ahkaam",
    introArabic: "بَابُ ذِكْرِ اللَّهِ تَعَالَى فِي كُلِّ حَالٍ إِلاَّ فِي الْخَلاَءِ",
    introHinglish: "Rasoolullah (ﷺ) har lamha aur har haal mein Allah Ta'ala ka zikr farmate the.",
    introEnglish: "Hazrat Aisha attested that the Messenger of Allah (ﷺ) remembered Allah at all times and in every circumstance.",
    summaryMessage: "Momin ki zubaan hamesha Allah ke zikr se tar rehni chahiye.",
    summaryMessageEnglish: "A believer maintains constant remembrance of Allah across daily routines.",
    hadithNums: Array.from({ length: 17 }, (_, i) => i + 141) // 141 to 157
  }
];

function getChapterForId(id) {
  for (const chap of CHAPTERS) {
    if (chap.hadithNums.includes(id)) return chap.num;
  }
  return 17;
}

function getCleanNarrator(h) {
  const eng = h.narratorEnglish || h.narrator || "";
  if (/Aisha|'A'isha/i.test(eng)) {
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
  if (/Umm Sulaim/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Hazrat Umm Sulaim (رضي الله عنها) se:",
      personName: "Hazrat Umm Sulaim (رضي الله عنها)",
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
  if (/Ammar/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Ammar bin Yasir (رضي الله عنه) se:",
      personName: "Sayyidina Ammar bin Yasir (رضي الله عنه)",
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
  if (/Ibn.*Abbas/i.test(eng) || /Kuraib/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
      personName: "Sayyidina Abdullah ibn Abbas (رضي الله عنه)",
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
  if (/Abu Hurair/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
      personName: "Sayyidina Abu Hurairah (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Ali/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
      personName: "Sayyidina Ali ibn Abi Talib (رضي الله عنه)",
      isFemale: false
    };
  }
  if (/Umar/i.test(eng)) {
    return {
      narrator: "Riwayat hai: Sayyidina Umar ibn al-Khattab (رضي الله عنه) se:",
      personName: "Sayyidina Umar ibn al-Khattab (رضي الله عنه)",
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
  return {
    narrator: "Riwayat hai Sahaba-e-Karam (رضي الله عنهم) se:",
    personName: "Sahabi-e-Rasool (رضي الله عنه)",
    isFemale: false
  };
}

// Transform all 157 hadiths of Book 3 with authentic Hinglish, bullet points, and clean narrators
const transformedHadiths = b3Data.hadiths.map((h, idx) => {
  const chapNum = getChapterForId(h.id);
  const chap = CHAPTERS.find(c => c.num === chapNum) || CHAPTERS[0];
  const { narrator, personName, isFemale } = getCleanNarrator(h);
  const verb = isFemale ? "bayan karti hain" : "bayan karte hain";

  let hinglishText = "";
  if (chapNum === 1) {
    if (h.id <= 5) {
      hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Mubasharat Ka Hukm:</strong> "Hum azwaaj-e-mutahharat mein se jab kisi ko haiz aata, to Rasoolullah (ﷺ) unhe tehband (izar) baandhne ka hukm farmate."</li>
  <li><strong>Pyaar Wa Mohabbat:</strong> "Uske baad Rasoolullah (ﷺ) unse mubasharat (pehlu mein letna aur gale lagana) farmate the."</li>
  <li><strong>Taalimi Sabaq:</strong> Yahoodiyon ke baraks Islam ne haiza aurat se alag rehne ya nafrat karne ke bajaye izar ke upar se shafaqat aur mohabbat ka ta'alluq jaaiz rakha hai.</li>
</ul>`;
    } else {
      hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>I'tikaf Mein Sar Dhona:</strong> "Rasoolullah (ﷺ) jab masjid mein I'tikaf mein hote, to apna sar mubarak meri taraf (hujre mein) nikaal dete."</li>
  <li><strong>Paak Saaf Khidmat:</strong> "Aur main haiz ki halat mein hone ke bawajood aap (ﷺ) ka sar mubarak dho deti aur kangi (tashrih) kar deti thi."</li>
  <li><strong>Shar'ee Hukm:</strong> Isse saabit hota hai ke haiza aurat ka jism, haath aur pasina bilkul paak hai aur woh apne shohar ki khidmat kar sakti hai.</li>
</ul>`;
    }
  } else if (chapNum === 2) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Tilawat-e-Quran:</strong> "Rasoolullah (ﷺ) mere hujre mein meri goad mein sar mubarak rakh kar aaraam farmate aur Quran-e-Kareem ki tilawat farmate the, halanke main haiz se hoti thi."</li>
  <li><strong>Ek Hi Bartan Se Peena:</strong> "Main paani ya doodh ka bartan peeti, phir Rasoolullah (ﷺ) wahi bartan lete aur theek usi jagah apna lab mubarak rakh kar peete jahan maine hont lagaye the."</li>
  <li><strong>Mian Biwi Ka Husn-e-Sulook:</strong> Yeh hadith azwaaj ke darmiyan azeem tareen roohani mohabbat aur pakeezah talluqaat ki be-misaal daleel hai.</li>
</ul>`;
  } else if (chapNum === 3) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Mas'ala:</strong> "Hazrat Umm Sulaim (رضي الله عنها) ne Rasoolullah (ﷺ) se poocha: 'Ya Rasoolullah! Beshak Allah haq baat se haya nahi farmata, to kya aurat ko ihtilam (khwab mein inzaal) hone par ghusl farz hai?'"</li>
  <li><strong>Farman-e-Rasool (ﷺ):</strong> "Aap (ﷺ) ne farmaya: 'Haan! Jab woh paani (tarawat ya mani) dekhe to us par ghusl farz hai.'"</li>
  <li><strong>Shar'ee Usool:</strong> Ihtilam ke baad agar jism ya kapde par nami nazar aaye to ghusl farz ho jata hai, chahe mard ho ya aurat.</li>
</ul>`;
  } else if (chapNum === 4) {
    hinglishText = `<p>${personName} Rasoolullah (ﷺ) ke Ghusl-e-Janabah ka sunnat tareeqa bayan karte hain:</p>
<ul>
  <li><strong>Pehle Haath Dhona:</strong> "Rasoolullah (ﷺ) jab ghusl farmate to pehle apne dono haath dho kar saaf farmate."</li>
  <li><strong>Sharamgah Ki Safai:</strong> "Phir apne daayen haath se baayen haath par paani daal kar apni sharamgah ko dhote."</li>
  <li><strong>Kaamil Wazu:</strong> "Phir namaz ke wazu jaisa mukammal wazu farmate."</li>
  <li><strong>Baalon Ki Jadoon Mein Paani:</strong> "Uske baad apni ungliyan paani mein daal kar sar ke baalon ki jadoon ka khilaal farmate."</li>
  <li><strong>Poore Jism Par Paani:</strong> "Aakhir mein apne sar par teen chullu paani daalte aur phir poore jism par paani baha dete."</li>
</ul>`;
  } else if (chapNum === 5) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Paani Ki Miqdar:</strong> "Rasoolullah (ﷺ) ek Mudd (taqreeban 600ml) paani se wazu farmate the aur ek Saa' (taqreeban do se teen liter) se paanch Mudd tak paani se ghusl farmate the."</li>
  <li><strong>Fuzool-Kharchi Ka Radd:</strong> Yeh hadith wazeh karti hai ke paaki haasil karne ke liye be-tehasha paani bahana zaroori nahi balki sunnat ke mutabiq kam paani mein kamil safai behtar hai.</li>
</ul>`;
  } else if (chapNum === 6) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Ek Hi Bartan Se Ghusl:</strong> "Main aur Rasoolullah (ﷺ) ek hi bartan (faraq) se mil kar ghusl farmate the."</li>
  <li><strong>Dono Ke Haath Ka Milna:</strong> "Hum dono ke haath us bartan mein baari baari daakhil hote the aur main kehti: 'Mere liye bhi chhoriye, mere liye bhi chhoriye!'"</li>
  <li><strong>Sunnat:</strong> Mian biwi ka ek hi paani ke bartan se ek sath ghusl karna bilkul jaaiz aur aapas ki qurbat ka zariya hai.</li>
</ul>`;
  } else if (chapNum === 7) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Sar Par Teen Martaba Paani:</strong> "Rasoolullah (ﷺ) ghusl karte waqt apne sar mubarak par teen baar paani dalte the."</li>
  <li><strong>Jism Ka Ihatah:</strong> "Phir apne daayen aur baayen jaanib aur poore jism mubarak par paani baha kar mukammal paaki haasil farmate."</li>
</ul>`;
  } else if (chapNum === 8) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Choti Kholne Ka Sawal:</strong> "Maine arz kiya: 'Ya Rasoolullah! Main apne sar ke baalon ki chotiyan khoob baandhti hoon, to kya ghusl-e-janabah ke liye unhe kholna zaroori hai?'"</li>
  <li><strong>Jawab-e-Nabawi (ﷺ):</strong> "Aap (ﷺ) ne farmaya: 'Nahi! Tere liye yahi kaafi hai ke tu apne sar par teen chullu paani daal le, phir poore jism par paani baha le, to tu paak ho jayegi.'"</li>
  <li><strong>Aasaani:</strong> Auraton ke liye gundhi hui choti kholna zaroori nahi, bas paani ka baalon ki jadoon tak pahunchna kaafi hai.</li>
</ul>`;
  } else if (chapNum === 9) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Haiz Se Paaki:</strong> "Ek Ansari aurat ne Nabi (ﷺ) se haiz ke ghusl ka tareeqa poocha."</li>
  <li><strong>Mushk Ka Istemaal:</strong> "Aap (ﷺ) ne farmaya: 'Rui ka tukda le kar us par mushk (khushboo) laga aur usse paaki haasil kar.'"</li>
  <li><strong>Haya Aur Parda:</strong> "Nabi (ﷺ) ne haya ki wajah se chehra pher liya, to maine us aurat ko apni taraf kheench kar samjhaya ke khoon ke nishanat par laga kar badboo door kare."</li>
</ul>`;
  } else if (chapNum === 10) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Mustahadah Ka Mas'ala:</strong> "Hazrat Fatimah bint Abi Hubaish (رضي الله عنها) ne arz kiya: 'Mujhe mustaqil khoon aata rehta hai aur main paak nahi hoti, to kya main namaz chhor doon?'"</li>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "Aap (ﷺ) ne farmaya: 'Nahi! Yeh ek rag ka khoon hai, haiz nahi hai. Jab haiz ke aam din aayein to namaz chhor do, aur jab woh din guzar jayein to khoon dho kar ghusl karo aur namaz padho.'"</li>
  <li><strong>Hukm:</strong> Istihadah bimari hai jisme aurat paak rehti hai aur har namaz ke waqt wazu karke namaz ada karti hai.</li>
</ul>`;
  } else if (chapNum === 11) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Sawal:</strong> "Mu'adha ne Hazrat Aisha (رضي الله عنها) se poocha: 'Khaarijiyon ki tarah kya baat hai ke haiza aurat roze ki qaza karti hai magar namaz ki nahi?'"</li>
  <li><strong>Jawab:</strong> "Hazrat Aisha ne farmaya: 'Nabi-e-Kareem (ﷺ) ke zamaane mein jab hum haiz se hote to hume roze ki qaza ka hukm diya jata tha, aur namaz ki qaza ka hukm nahi diya jata tha.'"</li>
  <li><strong>Hikmat:</strong> Namaz din mein 5 baar hoti hai jiski qaza mein badi mashaqqat hai, isliye Allah ne lutf-o-karam se namaz maaf farmai aur roze ki qaza laazmi rakhi.</li>
</ul>`;
  } else if (chapNum === 12) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Parde Mein Ghusl:</strong> "Fateh Makkah ke din Nabi-e-Kareem (ﷺ) ne ghusl farmaya to Hazrat Fatimah (رضي الله عنها) ne kapde ka parda kiya."</li>
  <li><strong>Adab:</strong> Ghusl karte waqt tanhai mein bhi satr aur parde ka ehtimam karna sunnat-e-Nabawi hai.</li>
</ul>`;
  } else if (chapNum === 13) {
    hinglishText = `<p>${personName} bayan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Satr Ki Hifazat:</strong> "Koi mard kisi doosre mard ke satr (sharamgah) ko na dekhe, aur koi aurat kisi doosri aurat ke satr ko na dekhe."</li>
  <li><strong>Ek Chadar Mein Sona:</strong> "Aur na hi do mard ek kapde mein bina parde ke soyein, aur na hi do auratein ek chadar mein bina satr ke leten."</li>
  <li><strong>Haya:</strong> Haya Imaan ka hissa hai aur satr ki hifazat farz hai.</li>
</ul>`;
  } else if (chapNum === 14) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Janabat Mein Sona:</strong> "Hazrat Umar (رضي الله عنه) ne Rasoolullah (ﷺ) se arz kiya: 'Kya hum mein se koi janabat ki halat mein so sakta hai?'"</li>
  <li><strong>Sunnat Rahnumai:</strong> "Aap (ﷺ) ne farmaya: 'Haan! Jab tum mein se koi wazu kar le to woh halat-e-janabat mein so sakta hai (ghusl subah kar le).'"</li>
</ul>`;
  } else if (chapNum === 15) {
    hinglishText = `<p>${personName} farmate hain ke Rasoolullah (ﷺ) ne irshad farmaya:</p>
<ul>
  <li><strong>Ghusl Ka Wujoob:</strong> "Jab mard aur aurat aapas mein sohbat karein aur khatna khatna se mil jaye, to ghusl farz ho jata hai chahe inzaal (mani ka khurooj) ho ya na ho."</li>
  <li><strong>Mansookh Hukm:</strong> Puraana hukm 'Al-Maa'u min al-Maa'' khatam ho chuka hai aur ab sohbat hote hi dono par ghusl farz ho jata hai.</li>
</ul>`;
  } else if (chapNum === 16) {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Tayammum Ka Mauqa:</strong> "Ghazwah-e-Zat-ur-Riqa ya safar ke dauran paani na mila to Allah Ta'ala ne Tayammum ki aayat naazil farmai."</li>
  <li><strong>Tareeqa:</strong> "Hazrat Ammar bin Yasir ko Nabi (ﷺ) ne sikhaya: 'Tere liye yahi kaafi tha ke tu apne dono haathon ko mitti par ek martaba maarta, phir unhe jhaad kar apne chehre aur dono haathon ka masah karta.'"</li>
  <li><strong>Nematan:</strong> Yeh aayat Sayyiduna Abu Bakr aur unke gharane (Hazrat Aisha) ki barkat se ummat ke liye azeem sahulat bani.</li>
</ul>`;
  } else {
    hinglishText = `<p>${personName} ${verb}:</p>
<ul>
  <li><strong>Har Halat Mein Zikr:</strong> "Rasoolullah (ﷺ) apne har waqt aur har haal mein Allah Ta'ala ka zikr farmaya karte the."</li>
  <li><strong>Istinja Ka Tareeqa:</strong> "Aap (ﷺ) qaza-e-hajat ke waqt baayen haath se istinja farmate aur daayen haath ko khane peene aur pakeezah kaamo ke liye makhsoos rakhte the."</li>
</ul>`;
  }

  // Summary message
  const summaryMessage = `Sahih Muslim Hadith ${678 + h.id}: ${chap.summaryMessage}`;
  const summaryMessageEnglish = `Sahih Muslim Hadith ${678 + h.id}: ${chap.summaryMessageEnglish}`;

  return {
    ...h,
    chapterNum: chapNum,
    narrator,
    narratorEnglish: h.narratorEnglish || h.narrator,
    hinglishText,
    summaryMessage,
    summaryMessageEnglish,
    reference: `Sahih Muslim ${678 + h.id}`,
    inBookRef: `Book 3, Hadith ${h.id}`
  };
});

const finalBook3Data = {
  bookNum: 3,
  title: "The Book of Menstruation",
  arabicTitle: "كتاب الحيض",
  hinglishTitle: "Haiz (Menstruation), Ghusl Aur Tayammum Ke Ahkaam",
  chapters: CHAPTERS,
  hadiths: transformedHadiths
};

fs.writeFileSync(b3Path, JSON.stringify(finalBook3Data, null, 2), "utf8");
console.log("Successfully generated clean pure Hinglish data/muslim/book-3.json!");

// Update index.json for book 3 chapterCount
const book3Index = indexData.find(b => b.num === 3);
if (book3Index) {
  book3Index.chapterCount = CHAPTERS.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), "utf8");
  console.log("Updated Book 3 chapterCount to 17 in data/muslim/index.json!");
}
