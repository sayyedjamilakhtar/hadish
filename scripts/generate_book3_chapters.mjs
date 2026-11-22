import fs from 'fs';

const rawChaps = [
  {
    num: 1,
    title: "Touching a Menstruating Wife Above the Waist-Wrapper",
    arabicTitle: "باب مُبَاشَرَةِ الْحَائِضِ فَوْقَ الإِزَارِ",
    hinglishTitle: "Haiz (Menstruation) Ki Halat Mein Izaar Ke Upar Se Mubasharat Aur Sohbat Ki Mumanat",
    hadithNums: [1, 2, 3, 4, 5]
  },
  {
    num: 2,
    title: "Permissibility for a Menstruating Woman to Wash Her Husband's Head, Comb His Hair, and Her Leftover Being Pure",
    arabicTitle: "باب جَوَازِ غَسْلِ الْحَائِضِ رَأْسَ زَوْجِهَا وَتَرْجِيلِهِ وَطَهَارَةِ سُؤْرِهَا وَالاِتِّكَاءِ فِي حِجْرِهَا وَقِرَاءَةِ الْقُرْآنِ فِيهِ",
    hinglishTitle: "Haiz Wali Aurat Ka Shohar Ka Sar Dhona, Kanghi Karna Aur Uski Goud Mein Quran Padhna",
    hadithNums: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
  },
  {
    num: 3,
    title: "Concerning Al-Madhi (Prostatic Fluid)",
    arabicTitle: "باب الْمَذْىِ",
    hinglishTitle: "Madhi Ke Khurooj Par Wudu Aur Sharmgah Ko Dhone Ka Hukm",
    hadithNums: [17, 18, 19]
  },
  {
    num: 4,
    title: "Washing the Face and Hands After Waking Up from Sleep",
    arabicTitle: "باب غَسْلِ الْوَجْهِ وَالْيَدَيْنِ عِنْدَ الاِسْتِيقَاظِ مِنَ النَّوْمِ",
    hinglishTitle: "Neend Se Jaagne Ke Baad Chehra Aur Haath Dhona",
    hadithNums: [20]
  },
  {
    num: 5,
    title: "Permissibility of Sleeping in a State of Janabah After Performing Wudu",
    arabicTitle: "باب جَوَازِ نَوْمِ الْجُنُبِ وَاسْتِحْبَابِ الْوُضُوءِ لَهُ وَغَسْلِ الْفَرْجِ إِذَا أَرَادَ أَنْ يَأْكُلَ أَوْ يَشْرَبَ أَوْ يَنَامَ أَوْ يُجَامِعَ",
    hinglishTitle: "Junubi Ka Wudu Karke Sona, Khana Ya Dobara Sohbat Karna",
    hadithNums: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
  },
  {
    num: 6,
    title: "Bathing Is Obligatory for a Woman After Wet Dreams or Ejaculation",
    arabicTitle: "باب وُجُوبِ الْغُسْلِ عَلَى الْمَرْأَةِ بِخُرُوجِ الْمَنِيِّ مِنْهَا",
    hinglishTitle: "Aurat Ko Ehtilaam Ya Mani Kharij Hone Par Ghusl Ka Farz Hona",
    hadithNums: [31, 32, 33, 34, 35, 36, 37]
  },
  {
    num: 7,
    title: "Characteristics of Male and Female Fluids and Child Formation",
    arabicTitle: "باب بَيَانِ صِفَةِ مَنِيِّ الرَّجُلِ وَالْمَرْأَةِ وَأَنَّ الْوَلَدَ مَخْلُوقٌ مِنْ مَائِهِمَا",
    hinglishTitle: "Mard Aur Aurat Ke Nutfe Ki Sifaat Aur Bachhe Ki Takhleeq",
    hadithNums: [38, 39]
  },
  {
    num: 8,
    title: "The Prescribed Method of Ghusl from Janabah (Major Ritual Impurity)",
    arabicTitle: "باب صِفَةِ غُسْلِ الْجَنَابَةِ",
    hinglishTitle: "Ghusl-e-Janabah Ka Masnoon Aur Kamil Tareeqa",
    hadithNums: [40, 41, 42, 43, 44, 45, 46, 47]
  },
  {
    num: 9,
    title: "The Desirable Quantity of Water for Ghusl and Both Spouses Bathing from a Single Vessel",
    arabicTitle: "باب الْقَدْرِ الْمُسْتَحَبِّ مِنَ الْمَاءِ فِي غُسْلِ الْجَنَابَةِ وَاغْتِسَالِ الرَّجُلِ وَالْمَرْأَةِ مِنْ إِنَاءٍ وَاحِدٍ فِي حَالَةٍ وَاحِدَةٍ",
    hinglishTitle: "Ghusl Mein Paani Ki Miqdaar Aur Mian Biwi Ka Ek Hi Bartan Se Nahana",
    hadithNums: [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61]
  },
  {
    num: 10,
    title: "Desirability of Pouring Water Thrice over the Head During Ghusl",
    arabicTitle: "باب اسْتِحْبَابِ إِفَاضَةِ الْمَاءِ عَلَى الرَّأْسِ ثَلاَثًا",
    hinglishTitle: "Ghusl Mein Sar Par Teen Baar Paani Dalne Ka Istihbaab",
    hadithNums: [62, 63, 64, 65, 66]
  },
  {
    num: 11,
    title: "Ruling Regarding Untying Hair Braids for Women Bathing from Janabah and Haid",
    arabicTitle: "باب حُكْمِ ضَفَائِرِ شَعْرِ الْمُغْتَسِلَةِ",
    hinglishTitle: "Aurat Ke Liye Ghusl-e-Janabah Mein Baalon Ki Mendhiyan Kholne Ka Hukm",
    hadithNums: [67, 68, 69]
  },
  {
    num: 12,
    title: "Desirability of Using Musk to Cleanse Blood Traces Following Menses",
    arabicTitle: "باب اسْتِحْبَابِ اسْتِعْمَالِ الْمُغْتَسِلَةِ مِنَ الْحَيْضِ فِرْصَةً مِنْ مِسْكٍ فِي مَوْضِعِ الدَّمِ",
    hinglishTitle: "Haiz Ke Baad Ghusl Karte Hue Khoon Ki Jagah Musk (Kastoori) Lagana",
    hadithNums: [70, 71, 72, 73, 74]
  },
  {
    num: 13,
    title: "Istihadah (Prolonged Bleeding), Its Bathing and Rulings of Prayer",
    arabicTitle: "باب الْمُسْتَحَاضَةِ وَغُسْلِهَا وَصَلاَتِهَا",
    hinglishTitle: "Mustahaza (Beemari Ke Khoon Wali Aurat) Ka Ghusl Aur Uski Namaz Ke Ahkaam",
    hadithNums: [75, 76, 77, 78, 79, 80, 81, 82]
  },
  {
    num: 14,
    title: "Obligation on a Menstruating Woman to Make Up Missed Fasts, But Not Missed Prayers",
    arabicTitle: "باب وُجُوبِ قَضَاءِ الصَّوْمِ عَلَى الْحَائِضِ دُونَ الصَّلاَةِ",
    hinglishTitle: "Haiz Wali Aurat Par Roze Ki Qaza Lazim Hai Magar Namaz Ki Qaza Nahi",
    hadithNums: [83, 84, 85]
  },
  {
    num: 15,
    title: "Drawing a Curtain or Screen While Bathing",
    arabicTitle: "باب التَّسَتُّرِ فِي الْغُسْلِ",
    hinglishTitle: "Nahate Waqt Parda Aur Aadh Ka Ehtimam Karna",
    hadithNums: [86, 87, 88, 89]
  },
  {
    num: 16,
    title: "Prohibition of Exposing or Looking at Another Person's Nakedness (Awrah)",
    arabicTitle: "باب تَحْرِيمِ النَّظَرِ إِلَى الْعَوْرَاتِ",
    hinglishTitle: "Kisi Doosre Ki Sharmgah (Awrah) Ko Dekhne Ki Sakht Hurmat",
    hadithNums: [90, 91]
  },
  {
    num: 17,
    title: "Permissibility of Bathing Naked in Complete Solitude",
    arabicTitle: "باب جَوَازِ الاِغْتِسَالِ عُرْيَانًا فِي الْخَلْوَةِ",
    hinglishTitle: "Tanhai Mein Bila-Libaas Nahane Ka Shar'ee Jawaz",
    hadithNums: [92]
  },
  {
    num: 18,
    title: "Extreme Care in Concealing Private Parts of the Body",
    arabicTitle: "باب الاعْتِنَاءِ بِحِفْظِ الْعَوْرَةِ",
    hinglishTitle: "Sharmgah Aur Awrah Ko Chhupane Ka Shadeed Ehtiyat",
    hadithNums: [93, 94, 95]
  },
  {
    num: 19,
    title: "Concealment and Screen While Relieving Oneself",
    arabicTitle: "باب مَا يَسْتَتِرُ بِهِ لِقَضَاءِ الْحَاجَةِ",
    hinglishTitle: "Qaza-e-Hajat (Bait-ul-Khala) Ke Waqt Parda Aur Aadh Talaash Karna",
    hadithNums: [96]
  },
  {
    num: 20,
    title: "Emission of Semen Makes Bath Obligatory",
    arabicTitle: "باب إِنَّمَا الْمَاءُ مِنَ الْمَاءِ",
    hinglishTitle: "Mani Ke Kharij Hone Par Ghusl Ka Wajib Hona (Innama Al-Maa'u Minal-Maa')",
    hadithNums: [97, 98, 99, 100, 101, 102, 103, 104]
  },
  {
    num: 21,
    title: "Abrogation of 'Water Only from Water' and Obligation of Ghusl Upon Contact of Circumcised Parts",
    arabicTitle: "باب نَسْخِ الْمَاءِ مِنَ الْمَاءِ وَوُجُوبِ الْغُسْلِ بِالْتِقَاءِ الْخِتَانَيْنِ",
    hinglishTitle: "Dono Sharmgahon Ke Milne Se Ghusl Ka Farz Hona (Inzaal Na Hone Par Bhi)",
    hadithNums: [105, 106, 107, 108]
  },
  {
    num: 22,
    title: "Obligation of Wudu for What Has Been Touched by Fire (Early Ruling)",
    arabicTitle: "باب الْوُضُوءِ مِمَّا مَسَّتِ النَّارُ",
    hinglishTitle: "Aag Par Paki Hui Cheez Khane Se Wudu Ka Ibtidai Hukm",
    hadithNums: [109, 110, 111]
  },
  {
    num: 23,
    title: "Abrogation of the Command to Perform Wudu for What Has Been Touched by Fire",
    arabicTitle: "باب نَسْخِ الْوُضُوءِ مِمَّا مَسَّتِ النَّارُ",
    hinglishTitle: "Aag Par Paki Hui Cheez Khane Se Wudu Ke Hukm Ka Mansookh Hona",
    hadithNums: [112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122]
  },
  {
    num: 24,
    title: "Ablution After Eating the Flesh of Camels",
    arabicTitle: "باب الْوُضُوءِ مِنْ لُحُومِ الإِبِلِ",
    hinglishTitle: "Oont Ka Gosht Khane Se Wudu Ka Hukm",
    hadithNums: [123, 124]
  },
  {
    num: 25,
    title: "A Person Certain of Purification Does Not Re-Perform Wudu Due to Doubt",
    arabicTitle: "باب الدَّلِيلِ عَلَى أَنَّ مَنْ تَيَقَّنَ الطَّهَارَةَ ثُمَّ شَكَّ فِي الْحَدَثِ فَلَهُ أَنْ يُصَلِّيَ بِطَهَارَتِهِ تِلْكَ",
    hinglishTitle: "Wudu Ka Yaqeen Ho Aur Hadath Ka Shak Ho Toh Wudu Nahi Toot-ta",
    hadithNums: [125, 126]
  },
  {
    num: 26,
    title: "Purification of the Skins of Dead Animals by Tanning",
    arabicTitle: "باب طَهَارَةِ جُلُودِ الْمَيْتَةِ بِالدِّبَاغِ",
    hinglishTitle: "Dabbaaghat (Tanning) Ke Zariye Murdar Jaanwar Ki Khaal Ka Paak Hona",
    hadithNums: [127, 128, 129, 130, 131, 132, 133, 134, 135, 136]
  },
  {
    num: 27,
    title: "The Chapter of Tayammum (Dry Ablution with Pure Soil)",
    arabicTitle: "باب التَّيَمُّمِ",
    hinglishTitle: "Tayammum Ka Masnoon Tareeqa Aur Ahkaam (Paani Na Milne Par)",
    hadithNums: [137, 138, 139, 140, 141, 142, 143, 144]
  },
  {
    num: 28,
    title: "A Muslim Is Never Rendered Inherently Impure",
    arabicTitle: "باب الْمُؤْمِنِ لاَ يَنْجُسُ",
    hinglishTitle: "Momin Kabhi Najas (Napaak) Nahi Hota",
    hadithNums: [145, 146]
  },
  {
    num: 29,
    title: "Remembering Allah Even in a State of Major Ritual Impurity (Janabah)",
    arabicTitle: "باب ذِكْرِ اللَّهِ تَعَالَى فِي حَالِ الْجَنَابَةِ وَغَيْرِهَا",
    hinglishTitle: "Janabah Aur Har Haal Mein Allah Ka Zikr Karna",
    hadithNums: [147]
  },
  {
    num: 30,
    title: "Permissibility of Eating Without Wudu Upon Leaving the Privy",
    arabicTitle: "باب جَوَازِ الأَكْلِ إِذَا خَرَجَ مِنَ الْخَلاَءِ وَلَمْ يَمَسَّ مَاءً",
    hinglishTitle: "Bait-ul-Khala Se Nikal Kar Baghair Wudu Khana Khane Ka Jawaz",
    hadithNums: [148, 149, 150, 151]
  },
  {
    num: 31,
    title: "Supplication to Be Uttered While Entering the Privy",
    arabicTitle: "باب مَا يَقُولُ إِذَا أَرَادَ دُخُولَ الْخَلاَءِ",
    hinglishTitle: "Bait-ul-Khala Mein Dakhil Hone Ki Dua",
    hadithNums: [152, 153]
  },
  {
    num: 32,
    title: "Evidence That Dozing While in a Sitting Posture Does Not Break Wudu",
    arabicTitle: "باب الدَّلِيلِ عَلَى أَنَّ نَوْمَ الْجَالِسِ لاَ يَنْقُضُ الْوُضُوءَ",
    hinglishTitle: "Baithe Baithe Oongh Ya Neend Aane Se Wudu Nahi Toot-ta",
    hadithNums: [154, 155, 156, 157]
  }
];

fs.writeFileSync('scratch/book3_32_chapters.json', JSON.stringify(rawChaps, null, 2));
console.log('Successfully written scratch/book3_32_chapters.json with 32 chapters!');
