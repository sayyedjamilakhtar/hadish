import fs from 'fs';

const rawTitles = [
  {
    num: 1,
    title: "The Beginning of the Adhan and Its Prescribed Wording",
    arabicTitle: "باب بَدْءِ الأَذَانِ وَصِفَتِهِ",
    hinglishTitle: "Azaan Ka Aaghaz, Tareekh Aur Mashroo'iyat",
    hadithNums: [1, 2, 3, 4, 5]
  },
  {
    num: 2,
    title: "How the Adhan is to Be Pronounced",
    arabicTitle: "باب صِفَةِ الأَذَانِ وَالإِقَامَةِ",
    hinglishTitle: "Azaan Ke Kalimat Ko Do Do Baar Aur Iqamat Ko Ek Ek Baar Kehna",
    hadithNums: [6]
  },
  {
    num: 3,
    title: "Permissibility of Having Two Mu'adh-dhins for One Mosque",
    arabicTitle: "باب جَوَازِ اتِّخَاذِ مُؤَذِّنَيْنِ لِلْمَسْجِدِ الْوَاحِدِ",
    hinglishTitle: "Ek Hi Masjid Mein Do Mu'adh-dhin (Bilal Aur Ibn Umm Maktum) Rakhna",
    hadithNums: [7, 8, 9, 10]
  },
  {
    num: 4,
    title: "Refraining from Attacking People on Hearing the Adhan from Them",
    arabicTitle: "باب الإِمْسَاكِ عَنِ الإِغَارَةِ عَلَى قَوْمٍ فِي دَارِ الْكُفْرِ إِذَا سُمِعَ فِيهِمُ الأَذَانُ",
    hinglishTitle: "Kafiron Ki Basti Par Hamle Se Pehle Azaan Ki Aawaz Sunne Par Hamla Rok Dena",
    hadithNums: [11]
  },
  {
    num: 5,
    title: "Responding to the Adhan, Invoking Blessings upon the Prophet, and Begging for Al-Wasilah",
    arabicTitle: "باب الْقَوْلِ مِثْلِ قَوْلِ الْمُؤَذِّنِ لِمَنْ سَمِعَهُ ثُمَّ يُصَلِّي عَلَى النَّبِيِّ ثُمَّ يَسْأَلُ لَهُ الْوَسِيلَةَ",
    hinglishTitle: "Azaan Ka Jawab Dena, Durood Padhna Aur Maqam-e-Waseelah Ki Dua Maangna",
    hadithNums: [12, 13, 14, 15]
  },
  {
    num: 6,
    title: "The Excellence of the Adhan and the Flight of Satan on Hearing It",
    arabicTitle: "باب فَضْلِ الأَذَانِ وَهَرَبِ الشَّيْطَانِ عِنْدَ سَمَاعِهِ",
    hinglishTitle: "Azaan Ki Fazeelat Aur Azaan Sun Kar Shaitan Ka Hawa Chhodte Hue Bhaag Jaana",
    hadithNums: [16, 17, 18, 19, 20, 21, 22]
  },
  {
    num: 7,
    title: "Desirability of Raising Hands (Rafa' al-Yadayn) Opposite the Shoulders at Opening Takbir, Bowing, and Rising",
    arabicTitle: "باب اسْتِحْبَابِ رَفْعِ الْيَدَيْنِ حَذْوَ الْمَنْكِبَيْنِ مَعَ تَكْبِيرَةِ الإِحْرَامِ وَالرُّكُوعِ وَالرَّفْعِ مِنْهُ",
    hinglishTitle: "Takbeer-e-Tehrima, Ruku Mein Jaate Aur Ruku Se Uth-te Waqt Rafa' Yadain Karna",
    hadithNums: [23, 24, 25, 26, 27, 28]
  },
  {
    num: 8,
    title: "Affirmation of Takbir in Every Lowering and Raising in Prayer",
    arabicTitle: "باب إِثْبَاتِ التَّكْبِيرِ فِي كُلِّ خَفْضٍ وَرَفْعٍ فِي الصَّلاَةِ",
    hinglishTitle: "Namaz Mein Har Jhukte Aur Uth-te Waqt 'Allahu Akbar' Kehna",
    hadithNums: [29, 30, 31, 32, 33, 34, 35]
  },
  {
    num: 9,
    title: "Obligation of Reciting Surah Al-Fatiha in Every Rak'ah of Prayer",
    arabicTitle: "باب وُجُوبِ قِرَاءَةِ الْفَاتِحَةِ فِي كُلِّ رَكْعَةٍ",
    hinglishTitle: "Namaz Ki Har Rakat Mein Surah Al-Fatiha Padhne Ka Wujoob",
    hadithNums: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47]
  },
  {
    num: 10,
    title: "Prohibition on the Follower to Recite Loudly Behind the Imam",
    arabicTitle: "باب نَهْيِ الْمَأْمُومِ عَنْ جَهْرِهِ بِالْقِرَاءَةِ خَلْفَ إِمَامِهِ",
    hinglishTitle: "Imam Ke Peeche Muqtadi Ka Zor Se Qira'at Karne Ki Mumanat",
    hadithNums: [48, 49, 50]
  },
  {
    num: 11,
    title: "Evidence of Those Who Say Bismillah is Not Recited Loudly",
    arabicTitle: "باب حُجَّةِ مَنْ قَالَ لاَ يَجْهَرُ بِالْبَسْمَلَةِ",
    hinglishTitle: "Namaz Mein Surah Fatiha Se Pehle Bismillah Aahista Padhne Ki Daleel",
    hadithNums: [51, 52, 53, 54]
  },
  {
    num: 12,
    title: "Evidence of Those Who Assert that Bismillah is a Verse of Every Surah Except Bara'ah",
    arabicTitle: "باب حُجَّةِ مَنْ قَالَ الْبَسْمَلَةُ آيَةٌ مِنْ كُلِّ سُورَةٍ سِوَى بَرَاءَةَ",
    hinglishTitle: "Bismillah Har Surah Ki Aayat Hone Aur Surah Kausar Ki Tilawat",
    hadithNums: [55, 56]
  },
  {
    num: 13,
    title: "Placing the Right Hand over the Left Hand in Prayer",
    arabicTitle: "باب وَضْعِ يَدِهِ الْيُمْنَى عَلَى الْيُسْرَى فِي الصَّلاَةِ",
    hinglishTitle: "Qiyam Mein Daayein Haath Ko Baayein Haath Par Baandhna",
    hadithNums: [57]
  },
  {
    num: 14,
    title: "The Tashahhud in Prayer and Its Prescribed Words",
    arabicTitle: "باب التَّشَهُّدِ فِي الصَّلاَةِ",
    hinglishTitle: "Attahiyyat (Tashahhud) Ke Alfaaz Aur Uska Tareeqa",
    hadithNums: [58, 59, 60, 61, 62, 63, 64, 65, 66, 67]
  },
  {
    num: 15,
    title: "Sending Blessings upon the Prophet (ﷺ) After Tashahhud",
    arabicTitle: "باب الصَّلاَةِ عَلَى النَّبِيِّ صلى الله عليه وسلم بَعْدَ التَّشَهُّدِ",
    hinglishTitle: "Tashahhud Ke Baad Nabi Kareem (ﷺ) Par Durood-e-Ibrahimi Padhna",
    hadithNums: [68, 69, 70, 71, 72, 73]
  },
  {
    num: 16,
    title: "Reciting Tasmi', Tahmid, and Amin in Prayer",
    arabicTitle: "باب التَّسْمِيعِ وَالتَّحْمِيدِ وَالتَّأْمِينِ",
    hinglishTitle: "'Sami' Allahu Liman Hamidah', 'Rabbana Lakal Hamd' Aur 'Ameen' Kehna",
    hadithNums: [74, 75, 76, 77, 78, 79, 80, 81]
  },
  {
    num: 17,
    title: "The Follower (Muqtadi) Strictly Following the Imam in Prayer",
    arabicTitle: "باب ائْتِمَامِ الْمَأْمُومِ بِالإِمَامِ",
    hinglishTitle: "Imam Ki Pairwi Karna: Jab Woh Ruku Kare Toh Ruku Karo Aur Saath Saath Chalo",
    hadithNums: [82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96]
  },
  {
    num: 18,
    title: "The Imam Appointing a Deputy When Having an Excuse",
    arabicTitle: "باب اسْتِخْلاَفِ الإِمَامِ إِذَا عَرَضَ لَهُ عُذْرٌ",
    hinglishTitle: "Imam Ke Bimari Ya Uzr Ke Waqt Kisi Doosre Ko Imam Banana (Abu Bakr Ka Imamat Karna)",
    hadithNums: [97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109]
  },
  {
    num: 19,
    title: "The Congregation Appointing an Imam if the Regular Imam is Delayed",
    arabicTitle: "باب تَقْدِيمِ الْجَمَاعَةِ مَنْ يُصَلِّي بِهِمْ إِذَا تَأَخَّرَ الإِمَامُ",
    hinglishTitle: "Imam Ki Takhfeer Par Jama'at Ka Kisi Ko Aage Badha Kar Namaz Shuru Kar Lena",
    hadithNums: [110, 111, 112, 113, 114]
  },
  {
    num: 20,
    title: "Tasbih for Men and Clapping for Women if Something Occurs During Prayer",
    arabicTitle: "باب التَّسْبِيحِ لِلرِّجَالِ وَالتَّصْفِيقِ لِلنِّسَاءِ إِذَا نَابَهُمْ شَيْءٌ فِي الصَّلاَةِ",
    hinglishTitle: "Namaz Mein Bhool Par Mardon Ka 'SubhanAllah' Kehna Aur Auraton Ka Dastek Dena",
    hadithNums: [115, 116, 117]
  },
  {
    num: 21,
    title: "Command to Perfect the Prayer, Perform It Well, and Maintain Devotion (Khushu')",
    arabicTitle: "باب الأَمْرِ بِتَحْسِينِ الصَّلاَةِ وَإِتْمَامِهَا وَالْخُشُوعِ فِيهَا",
    hinglishTitle: "Namaz Ko Khoobsurti Aur Itminan Se Ada Karna Aur Khushoo Qayam Rakhna",
    hadithNums: [118, 119, 120, 121]
  },
  {
    num: 22,
    title: "Prohibition of Preceding the Imam in Bowing or Prostration",
    arabicTitle: "باب تَحْرِيمِ مُبَادَرَةِ الإِمَامِ بِالرُّكُوعِ أَوِ السُّجُودِ وَنَحْوِهِمَا",
    hinglishTitle: "Imam Se Pehle Ruku Ya Sajdah Karne Ki Sakht Mumanat",
    hadithNums: [122, 123, 124, 125, 126]
  },
  {
    num: 23,
    title: "Prohibition of Lifting Eyes Towards the Sky During Prayer",
    arabicTitle: "باب النَّهْيِ عَنْ رَفْعِ الْبَصَرِ إِلَى السَّمَاءِ فِي الصَّلاَةِ",
    hinglishTitle: "Namaz Ke Dauran Nazrein Aasmaan Ki Taraf Uthane Ki Sakht Mumanat",
    hadithNums: [127, 128]
  },
  {
    num: 24,
    title: "Command to Maintain Serenity and Calmness in Prayer and Avoid Pointing with Hands",
    arabicTitle: "باب الأَمْرِ بِالسُّكُونِ فِي الصَّلاَةِ وَالنَّهْيِ عَنِ الإِشَارَةِ بِالْيَدِ",
    hinglishTitle: "Namaz Mein Sukoon Ikhtiyar Karna Aur Salam Ke Waqt Haathon Se Ishara Na Karna",
    hadithNums: [129, 130, 131, 132]
  },
  {
    num: 25,
    title: "Straightening of the Rows, Excellence of the First Row, and Standing Close to the Imam",
    arabicTitle: "باب تَسْوِيَةِ الصُّفُوفِ وَإِقَامَتِهَا وَفَضْلِ الأَوَّلِ فَالْأَوَّلِ مِنْهَا",
    hinglishTitle: "Safoon Ko Seedha Karna, Pehli Saf Ki Fazeelat Aur Imam Ke Qareeb Rehna",
    hadithNums: [133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147]
  },
  {
    num: 26,
    title: "Women Praying Behind Men Commanded Not to Raise Heads from Prostration Before Men",
    arabicTitle: "باب أَمْرِ النِّسَاءِ الْمُصَلِّيَاتِ وَرَاءَ الرِّجَالِ أَنْ لاَ يَرْفَعْنَ رُءُوسَهُنَّ قَبْلَ الرِّجَالِ",
    hinglishTitle: "Peeche Namaz Padhne Wali Auraton Ka Mardon Se Pehle Sajday Se Sar Na Uthana",
    hadithNums: [148]
  },
  {
    num: 27,
    title: "Women Going to the Mosque and Not Preventing Them",
    arabicTitle: "باب خُرُوجِ النِّسَاءِ إِلَى الْمَسَاجِدِ",
    hinglishTitle: "Auraton Ka Masajid Mein Jaana Aur Khushbu Laga Kar Aane Ki Mumanat",
    hadithNums: [149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161]
  },
  {
    num: 28,
    title: "Moderation Between Loud and Low Recitation in Audible Prayers",
    arabicTitle: "باب التَّوَسُّطِ فِي الْقِرَاءَةِ فِي الصَّلاَةِ الْجَهْرِيَّةِ",
    hinglishTitle: "Jahri Namaz Mein Qira'at Ka Darmiyana Rasta: Na Zyaada Buland Na Bilkul Poshida",
    hadithNums: [162, 163, 164]
  },
  {
    num: 29,
    title: "Listening Attentively to the Recitation of the Qur'an",
    arabicTitle: "باب الاِسْتِمَاعِ لِلْقِرَاءَةِ",
    hinglishTitle: "Quran-e-Majeed Ki Tilawat Tawajjoh Aur Khamoshi Se Sunna",
    hadithNums: [165, 166]
  },
  {
    num: 30,
    title: "Audible Recitation of the Qur'an in Fajr and Recitation to the Jinn",
    arabicTitle: "باب الْجَهْرِ بِالْقِرَاءَةِ فِي الصُّبْحِ وَالْقِرَاءَةِ عَلَى الْجِنِّ",
    hinglishTitle: "Fajr Ki Namaz Mein Qira'at Aur Jinno Ka Quran Sunna",
    hadithNums: [167, 168, 169, 170, 171, 172]
  },
  {
    num: 31,
    title: "Recitation in the Dhuhr and Asr Prayers",
    arabicTitle: "باب الْقِرَاءَةِ فِي الظُّهْرِ وَالْعَصْرِ",
    hinglishTitle: "Zohar Aur Asr Ki Namazon Mein Qira'at Ki Miqdar",
    hadithNums: [173, 174, 175, 176, 177, 178, 179, 180, 181, 182]
  },
  {
    num: 32,
    title: "Recitation in the Fajr (Morning) Prayer",
    arabicTitle: "باب الْقِرَاءَةِ فِي الصُّبْحِ",
    hinglishTitle: "Fajr Ki Namaz Mein Surah Qaf Aur Tiwal-e-Mufassal Ki Tilawat",
    hadithNums: [183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197]
  },
  {
    num: 33,
    title: "Recitation in the Isha (Night) Prayer",
    arabicTitle: "باب الْقِرَاءَةِ فِي الْعِشَاءِ",
    hinglishTitle: "Isha Ki Namaz Mein Surah Ash-Shams Aur Surah Al-A'la Ki Qira'at",
    hadithNums: [198, 199, 200, 201, 202, 203, 204]
  },
  {
    num: 34,
    title: "The Duty of the Imam to Be Brief and Complete in Prayer",
    arabicTitle: "باب أَمْرِ الأَئِمَّةِ بِتَخْفِيفِ الصَّلاَةِ فِي تَمَامٍ",
    hinglishTitle: "Imamon Ko Namaz Mein Takhfeef (Halka Rakhne) Ka Hukm Kyunki Muqtadiyon Mein Kamzor Hote Hain",
    hadithNums: [205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217]
  },
  {
    num: 35,
    title: "Moderation in the Articles of Prayer and Their Balance",
    arabicTitle: "باب الْقَصْدِ فِي الصَّلاَةِ وَتَخْفِيفِهَا",
    hinglishTitle: "Namaz Ke Arkaan (Qiyam, Ruku, Sajdah) Mein Barabari Aur Tawaazun",
    hadithNums: [218, 219, 220, 221, 222]
  },
  {
    num: 36,
    title: "Following the Imam and Performing Actions After Him",
    arabicTitle: "باب مُتَابَعَةِ الإِمَامِ وَالْعَمَلِ بَعْدَهُ",
    hinglishTitle: "Imam Ke Baad Harkat Karna: Jab Tak Imam Sajday Mein Na Pahuche Koi Na Jhuke",
    hadithNums: [223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243]
  },
  {
    num: 37,
    title: "What is to Be Recited in Bowing (Ruku) and Prostration (Sujood)",
    arabicTitle: "باب مَا يُقَالُ فِي الرُّكُوعِ وَالسُّجُودِ",
    hinglishTitle: "Ruku Aur Sajday Ki Masnoon Tasbeehat Aur Duaein",
    hadithNums: [244, 245, 246, 247, 248, 249, 250, 251, 252, 253]
  },
  {
    num: 38,
    title: "The Excellence of Prostration and Exhortation to Multiply Sujood",
    arabicTitle: "باب فَضْلِ السُّجُودِ وَالْحَثِّ عَلَيْهِ",
    hinglishTitle: "Sajday Ki Fazeelat Aur Kasrat-e-Sujood Se Jannat Mein Nabi (ﷺ) Ki Rifaqat",
    hadithNums: [254, 255]
  },
  {
    num: 39,
    title: "The Seven Limbs of Prostration and Prohibition of Tying Hair or Clothes",
    arabicTitle: "باب أَعْضَاءِ السُّجُودِ وَالنَّهْيِ عَنْ كَفِّ الشَّعْرِ وَالثَّوْبِ",
    hinglishTitle: "Saat Aaza Par Sajdah Karna Aur Namaz Mein Baal Ya Kapde Samaitne Ki Mumanat",
    hadithNums: [256, 257, 258, 259, 260, 261, 262]
  },
  {
    num: 40,
    title: "Moderation in Prostration, Placing the Palms, and Raising Elbows from Flanks",
    arabicTitle: "باب الاِعْتِدَالِ فِي السُّجُودِ وَوَضْعِ الْكَفَّيْنِ عَلَى الأَرْضِ وَرَفْعِ الْمِرْفَقَيْنِ",
    hinglishTitle: "Sajday Mein I'tidal: Hatheliyon Ko Zameen Par Rakhna Aur Kuhniyon Ko Pehlu Se Juda Rakhna",
    hadithNums: [263, 264, 265, 266, 267, 268, 269, 270]
  },
  {
    num: 41,
    title: "Comprehensive Description of the Manner of Prayer: Its Opening and Closing",
    arabicTitle: "باب جَامِعِ صِفَةِ الصَّلاَةِ وَمَا يُفْتَتَحُ بِهِ وَيُخْتَمُ بِهِ",
    hinglishTitle: "Namaz Ka Mukammal Jame' Tareeqa: Takbeer-e-Tehrima Se Tasleem (Salam) Tak",
    hadithNums: [271]
  },
  {
    num: 42,
    title: "The Sutrah (Barrier) for the Person Praying",
    arabicTitle: "باب سُتْرَةِ الْمُصَلِّي",
    hinglishTitle: "Namazi Ke Aage Sutrah Rakhna Aur Namazi Ke Aage Se Guzarne Ki Mumanat",
    hadithNums: [272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307, 308]
  },
  {
    num: 43,
    title: "Praying in a Single Garment and the Manner of Wearing It",
    arabicTitle: "باب الصَّلاَةِ فِي ثَوْبٍ وَاحِدٍ وَصِفَةِ لُبْسِهِ",
    hinglishTitle: "Ek Hi Kapde Mein Namaz Padhna Aur Chatai Par Namaz Ada Karna",
    hadithNums: [309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321]
  }
];

fs.writeFileSync('scratch/book4_43_chapters.json', JSON.stringify(rawTitles, null, 2), 'utf8');
console.log('Saved scratch/book4_43_chapters.json with 43 chapters!');
