import fs from 'fs';

const chaptersData = [
  {
    num: 1,
    title: "Mosques and the Place of Worship",
    arabicTitle: "باب الْمَسَاجِدِ وَمَوَاضِعِ الصَّلاَةِ",
    hinglishTitle: "Masjidon Aur Namaz Ki Jagahon Ki Fazilat",
    hadithNums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  },
  {
    num: 2,
    title: "Building of the Prophet's Mosque in Medina",
    arabicTitle: "باب بِنَاءِ مَسْجِدِ النَّبِيِّ صلى الله عليه وسلم",
    hinglishTitle: "Masjid-e-Nabawi Ki Tameer Ka Bayan",
    hadithNums: [13, 14, 15]
  },
  {
    num: 3,
    title: "Change of Qiblah from Bait-ul-Maqdis to the Ka'bah",
    arabicTitle: "باب تَحْوِيلِ الْقِبْلَةِ مِنَ الْقُدْسِ إِلَى الْكَعْبَةِ",
    hinglishTitle: "Tehweel-e-Qibla: Bait-ul-Muqaddas Se Ka'ba Ki Taraf Rukh",
    hadithNums: [16, 17, 18, 19, 20]
  },
  {
    num: 4,
    title: "Prohibition of Building Mosques on Graves and Depicting Pictures Therein",
    arabicTitle: "باب النَّهْىِ عَنْ بِنَاءِ الْمَسَاجِدِ عَلَى الْقُبُورِ وَاتِّخَاذِ الصُّوَرِ فِيهَا",
    hinglishTitle: "Qabron Par Masjidein Banane Aur Tasweerein Lagane Ki Mumani'at",
    hadithNums: [21, 22, 23, 24, 25, 26, 27, 28]
  },
  {
    num: 5,
    title: "The Virtue of Building Mosques and Exhortation to It",
    arabicTitle: "باب فَضْلِ بِنَاءِ الْمَسَاجِدِ وَالْحَثِّ عَلَيْهَا",
    hinglishTitle: "Masjid Tameer Karne Ki Fazilat Aur Targheeb",
    hadithNums: [29, 30]
  },
  {
    num: 6,
    title: "Placing Hands on Knees in Ruku and Abrogation of Tatbiq",
    arabicTitle: "باب وَضْعِ الْيَدَيْنِ عَلَى الرُّكْبَتَيْنِ فِي الرُّكُوعِ وَنَسْخِ التَّطْبِيقِ",
    hinglishTitle: "Ruku Mein Ghutnon Par Hath Rakhna Aur Tatbiq Ka Mansookh Hona",
    hadithNums: [31, 32, 33, 34, 35, 36, 37]
  },
  {
    num: 7,
    title: "Permissibility of Iq'a (Resting on Heels) Between Two Prostrations",
    arabicTitle: "باب جَوَازِ الإِقْعَاءِ عَلَى الْعَقِبَيْنِ بَيْنَ السَّجْدَتَيْنِ",
    hinglishTitle: "Do Sajdon Ke Darmiyan Ediyon Par Baithne (Iq'a) Ka Jawaz",
    hadithNums: [38]
  },
  {
    num: 8,
    title: "Prohibition of Talking in Prayer and Abrogation of Its Permissibility",
    arabicTitle: "باب تَحْرِيمِ الْكَلاَمِ فِي الصَّلاَةِ وَنَسْخِ مَا كَانَ مِنْ إِبَاحَتِهِ",
    hinglishTitle: "Namaz Mein Baat Cheet Ki Mumani'at Aur Uska Mansookh Hona",
    hadithNums: [39, 40, 41, 42, 43, 44, 45, 46, 47, 48]
  },
  {
    num: 9,
    title: "Permissibility of Cursing Satan and Seeking Refuge from Him in Prayer",
    arabicTitle: "باب جَوَازِ لَعْنِ الشَّيْطَانِ فِي الصَّلاَةِ وَالتَّعَوُّذِ مِنْهُ",
    hinglishTitle: "Namaz Mein Shaitan Par La'nat Aur Panah Mangne Ka Jawaz",
    hadithNums: [49, 50, 51]
  },
  {
    num: 10,
    title: "Permissibility of Carrying Children in Prayer",
    arabicTitle: "باب جَوَازِ حَمْلِ الصِّبْيَانِ فِي الصَّلاَةِ",
    hinglishTitle: "Namaz Mein Bachon Ko Uthane Ka Jawaz",
    hadithNums: [52, 53, 54, 55]
  },
  {
    num: 11,
    title: "Permissibility of Taking a Few Steps in Prayer for a Need",
    arabicTitle: "باب جَوَازِ الْخُطْوَةِ وَالْخُطْوَتَيْنِ فِي الصَّلاَةِ لِلْحَاجَةِ",
    hinglishTitle: "Zaroorat Ke Waqt Namaz Mein Ek Do Qadam Chalne Ka Jawaz",
    hadithNums: [56, 57]
  },
  {
    num: 12,
    title: "Disapproval of Placing Hands on the Waist (Ikhtisar) in Prayer",
    arabicTitle: "باب كَرَاهَةِ الاِخْتِصَارِ فِي الصَّلاَةِ",
    hinglishTitle: "Namaz Mein Kamar Par Hath Rakhne (Ikhtisar) Ki Karahat",
    hadithNums: [58]
  },
  {
    num: 13,
    title: "Prohibition of Smoothing Pebbles While Engaged in Prayer",
    arabicTitle: "باب كَرَاهَةِ مَسْحِ الْحَصَى فِي الصَّلاَةِ",
    hinglishTitle: "Namaz Ke Dauran Zameen Par Se Kankariyan Hatane Ki Karahat",
    hadithNums: [59, 60]
  },
  {
    num: 14,
    title: "Prohibition of Spitting in the Mosque and Its Expiation",
    arabicTitle: "باب النَّهْىِ عَنِ الْبُصَاقِ فِي الْمَسْجِدِ وَكَفَّارَتِهِ",
    hinglishTitle: "Masjid Mein Thookne Ki Mumani'at Aur Uska Kaffara",
    hadithNums: [61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73]
  },
  {
    num: 15,
    title: "Permissibility of Praying in Shoes",
    arabicTitle: "باب جَوَازِ الصَّلاَةِ فِي النِّعَالِ",
    hinglishTitle: "Paak Jooton Mein Namaz Padhne Ka Jawaz",
    hadithNums: [74, 75]
  },
  {
    num: 16,
    title: "Disapproval of Praying in Garments with Distracting Patterns",
    arabicTitle: "باب كَرَاهَةِ الصَّلاَةِ فِي ثَوْبٍ لَهُ أَعْلاَمٌ",
    hinglishTitle: "Naqsh o Nigar Wale Kapde Mein Namaz Ki Karahat",
    hadithNums: [76, 77, 78]
  },
  {
    num: 17,
    title: "Disapproval of Praying When Food is Served or When Resisting Urges",
    arabicTitle: "باب كَرَاهَةِ الصَّلاَةِ بِحَضْرَةِ الطَّعَامِ وَمُدَافَعَةِ الأَخْبَثَيْنِ",
    hinglishTitle: "Khana Hazir Hone Ya Qaza-e-Hajat Ke Dabao Mein Namaz Ki Karahat",
    hadithNums: [79, 80, 81, 82, 83, 84, 85]
  },
  {
    num: 18,
    title: "Prohibition of Approaching Mosques After Eating Garlic or Onions",
    arabicTitle: "باب نَهْىِ مَنْ أَكَلَ ثُومًا أَوْ بَصَلاً عَنْ حُضُورِ الْمَسْجِدِ",
    hinglishTitle: "Lehsan Ya Pyaz Kha Kar Masjid Aane Ki Mumani'at",
    hadithNums: [86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97]
  },
  {
    num: 19,
    title: "Prohibition of Announcing Lost Items or Selling in the Mosque",
    arabicTitle: "باب النَّهْىِ عَنْ نَشْدِ الضَّالَّةِ فِي الْمَسْجِدِ",
    hinglishTitle: "Masjid Mein Gumshuda Cheez Ka Elaan Karne Ki Mumani'at",
    hadithNums: [98, 99, 100, 101, 102, 103]
  },
  {
    num: 20,
    title: "Forgetfulness in Prayer and the Prostration of Forgetfulness (Sajdah Sahw)",
    arabicTitle: "باب السَّهْوِ فِي الصَّلاَةِ وَالسُّجُودِ لَهُ",
    hinglishTitle: "Namaz Mein Bhool Chook Aur Sajda-e-Sahw Ka Bayan",
    hadithNums: [104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133]
  },
  {
    num: 21,
    title: "Prostration of Recitation (Sajdah Tilawat)",
    arabicTitle: "باب سُجُودِ التِّلاَوَةِ",
    hinglishTitle: "Quran-e-Majeed Ki Tilawat Par Sajda-e-Tilawat Ka Hukm",
    hadithNums: [134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145]
  },
  {
    num: 22,
    title: "The Manner of Sitting in Prayer and Placing Hands on Thighs",
    arabicTitle: "باب صِفَةِ الْجُلُوسِ فِي الصَّلاَةِ وَوَضْعِ الْيَدَيْنِ عَلَى الْفَخِذَيْنِ",
    hinglishTitle: "Namaz Mein Tashahhud Ke Waqt Baithne Aur Ungli Se Ishara Karne Ka Tareeqa",
    hadithNums: [146, 147, 148, 149, 150]
  },
  {
    num: 23,
    title: "Taslim at the Conclusion of the Prayer",
    arabicTitle: "باب التَّسْلِيمِ لِلْخُرُوجِ مِنَ الصَّلاَةِ",
    hinglishTitle: "Namaz Se Nikalne Ke Liye Salam Pherna",
    hadithNums: [151, 152, 153]
  },
  {
    num: 24,
    title: "Supplications and Dhikr Immediately Following the Prayer",
    arabicTitle: "باب الذِّكْرِ بَعْدَ الصَّلاَةِ",
    hinglishTitle: "Farz Namaz Ke Foran Baad Masnoon Zikr Aur Duayein",
    hadithNums: [154, 155, 156]
  },
  {
    num: 25,
    title: "Seeking Refuge from the Torment of the Grave and Trials in Prayer",
    arabicTitle: "باب الاِسْتِعَاذَةِ مِنْ عَذَابِ الْقَبْرِ وَفِتْنَةِ الْمَحْيَا وَالْمَمَاتِ",
    hinglishTitle: "Azaab-e-Qabr, Jahannam Aur Fitna-e-Dajjal Se Panah Mangna",
    hadithNums: [157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170]
  },
  {
    num: 26,
    title: "The Excellence of Dhikr After Prayer (Ayat al-Kursi, Tasbih Fatimi)",
    arabicTitle: "باب اسْتِحْبَابِ الذِّكْرِ بَعْدَ الصَّلاَةِ وَبَيَانِ صِفَتِهِ",
    hinglishTitle: "Tasbih-e-Fatimi (SubhanAllah, Alhamdulillah, Allahu Akbar) Ki Fazilat",
    hadithNums: [171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189]
  },
  {
    num: 27,
    title: "What is Recited Between the Opening Takbir and Recitation (Dua Istiftah)",
    arabicTitle: "باب مَا يُقَالُ بَيْنَ تَكْبِيرَةِ الإِحْرَامِ وَالْقِرَاءَةِ",
    hinglishTitle: "Takbir-e-Tehrima Ke Baad Aur Qira'at Se Pehle Padhne Wali Duayein",
    hadithNums: [190, 191, 192, 193]
  },
  {
    num: 28,
    title: "Approaching Prayer with Composure and Tranquillity and Forbiddance of Rushing",
    arabicTitle: "باب اسْتِحْبَابِ إِتْيَانِ الصَّلاَةِ بِوَقَارٍ وَسَكِينَةٍ وَالنَّهْىِ عَنِ الإِسْرَاعِ",
    hinglishTitle: "Waqar Aur Sukoon Ke Sath Namaz Ke Liye Aana Aur Daudne Ki Mumani'at",
    hadithNums: [194, 195, 196, 197, 198, 199]
  },
  {
    num: 29,
    title: "When Should the Congregation Stand for Prayer",
    arabicTitle: "باب مَتَى يَقُومُ النَّاسُ لِلصَّلاَةِ",
    hinglishTitle: "Namaz Ke Liye Saffon Mein Khade Hone Ka Sahih Waqt",
    hadithNums: [200, 201, 202, 203, 204]
  },
  {
    num: 30,
    title: "Whoever Catches a Rak'ah Has Caught the Prayer",
    arabicTitle: "باب مَنْ أَدْرَكَ رَكْعَةً مِنَ الصَّلاَةِ فَقَدْ أَدْرَكَ الصَّلاَةَ",
    hinglishTitle: "Jisne Ek Rakat Pa Li Usne Jamat Ki Fazilat Pa Li",
    hadithNums: [205, 206, 207, 208, 209, 210, 211, 212]
  },
  {
    num: 31,
    title: "The Prescribed Times of the Five Daily Prayers",
    arabicTitle: "باب أَوْقَاتِ الصَّلَوَاتِ الْخَمْسِ",
    hinglishTitle: "Paanchon Farz Namazon Ke Muqarrar Auqaat",
    hadithNums: [213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226]
  },
  {
    num: 32,
    title: "Desirability of Delaying Dhuhr Prayer in Extreme Heat (Ibrad)",
    arabicTitle: "باب اسْتِحْبَابِ الإِبْرَادِ بِالظُّهْرِ فِي شِدَّةِ الْحَرِّ",
    hinglishTitle: "Shadeed Garmi Mein Zohar Ko Thanda Kar Ke (Taqeer Se) Padhna",
    hadithNums: [227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237]
  },
  {
    num: 33,
    title: "Desirability of Offering Dhuhr Early in Moderate Conditions",
    arabicTitle: "باب اسْتِحْبَابِ تَقْدِيمِ الظُّهْرِ فِي أَوَّلِ الْوَقْتِ عِنْدَ عَدَمِ الْحَرِّ",
    hinglishTitle: "Mo'tadil Mausam Mein Zohar Ko Awwal Waqt Par Ada Karna",
    hadithNums: [238, 239, 240, 241]
  },
  {
    num: 34,
    title: "Preferability of Offering the Asr Prayer at the Beginning of Its Time",
    arabicTitle: "باب اسْتِحْبَابِ تَعْجِيلِ صَلاَةِ الْعَصْرِ",
    hinglishTitle: "Asr Ki Namaz Ko Awwal Waqt Par Ada Karne Ki Fazilat",
    hadithNums: [242, 243, 244, 245, 246, 247, 248, 249, 250]
  },
  {
    num: 35,
    title: "Stern Warning Against Missing the Asr Prayer",
    arabicTitle: "باب التَّغْلِيظِ فِي تَفْوِيتِ صَلاَةِ الْعَصْرِ",
    hinglishTitle: "Asr Ki Namaz Chhodne Par Shadeed Wa'eed",
    hadithNums: [251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264]
  },
  {
    num: 36,
    title: "The Merit of Fajr and Asr Prayers and Exhortation to Guard Them",
    arabicTitle: "باب فَضْلِ صَلاَتَىِ الصُّبْحِ وَالْعَصْرِ وَالْمُحَافَظَةِ عَلَيْهِمَا",
    hinglishTitle: "Fajr Aur Asr Ki Namazon Ki Khas Fazilat Aur Hifazat Ka Hukm",
    hadithNums: [265, 266, 267, 268, 269, 270, 271, 272]
  },
  {
    num: 37,
    title: "The Time of Maghrib Prayer Begins Immediately After Sunset",
    arabicTitle: "باب وَقْتِ الْمَغْرِبِ عِنْدَ غُرُوبِ الشَّمْسِ",
    hinglishTitle: "Maghrib Ka Waqt Ghuroob-e-Aftab Ke Foran Baad Shuru Hona",
    hadithNums: [273, 274, 275]
  },
  {
    num: 38,
    title: "The Time of Isha Prayer and the Excellence of Delaying It Moderately",
    arabicTitle: "باب وَقْتِ الْعِشَاءِ وَتَأْخِيرِهَا",
    hinglishTitle: "Isha Ka Waqt Aur Use Raat Ke Teesri Hisse Tak Mo'khar Karne Ki Fazilat",
    hadithNums: [276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287, 288, 289]
  },
  {
    num: 39,
    title: "Desirability of Offering Fajr at the Onset of Dawn (Taghlis)",
    arabicTitle: "باب اسْتِحْبَابِ التَّغْلِيسِ بِالصُّبْحِ فِي أَوَّلِ الْوَقْتِ",
    hinglishTitle: "Subah-e-Sadiq Ke Foran Baad (Ghalas/Andhere Mein) Fajr Padhna",
    hadithNums: [290, 291, 292, 293, 294, 295, 296, 297]
  },
  {
    num: 40,
    title: "Disapproval of Unjustly Delaying Prayers from Their Proper Times",
    arabicTitle: "باب كَرَاهَةِ تَأْخِيرِ الصَّلاَةِ عَنْ وَقْتِهَا الْمُخْتَارِ",
    hinglishTitle: "Namaz Ko Bila-Wajah Mo'khar Karne Ki Mazammat Aur Rulers Ke Peeche Amal",
    hadithNums: [298, 299, 300, 301, 302, 303, 304]
  },
  {
    num: 41,
    title: "The Virtue of Congregational Prayer and Severe Warning for Abandoning It",
    arabicTitle: "باب فَضْلِ صَلاَةِ الْجَمَاعَةِ وَالتَّشْدِيدِ فِي التَّخَلُّفِ عَنْهَا",
    hinglishTitle: "Ba-Jamat Namaz Ki Fazilat Aur Jamat Chhodne Walo Par Shadeed Tanbih",
    hadithNums: [305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318]
  },
  {
    num: 42,
    title: "Obligation of Attending Congregational Prayer Upon Hearing the Call",
    arabicTitle: "باب وُجُوبِ إِتْيَانِ الْمَسْجِدِ عَلَى مَنْ سَمِعَ النِّدَاءَ",
    hinglishTitle: "Azaan Sunne Wale Par Masjid Mein Hazir Hone Ka Hukm",
    hadithNums: [319, 320, 321]
  },
  {
    num: 43,
    title: "Prohibition of Leaving the Mosque After the Adhan Has Been Called",
    arabicTitle: "باب النَّهْىِ عَنِ الْخُرُوجِ مِنَ الْمَسْجِدِ إِذَا أُذِّنَ",
    hinglishTitle: "Azaan Ke Baad Bila-Uzr Masjid Se Bahar Jane Ki Mumani'at",
    hadithNums: [322, 323]
  },
  {
    num: 44,
    title: "The Excellence of Attending Isha and Fajr Prayers in Congregation",
    arabicTitle: "باب فَضْلِ صَلاَةِ الْعِشَاءِ وَالصُّبْحِ فِي جَمَاعَةٍ",
    hinglishTitle: "Isha Aur Fajr Ki Jamat Mein Hazri Ki Bemisaal Fazilat",
    hadithNums: [324, 325, 326, 327, 328]
  },
  {
    num: 45,
    title: "Legitimate Excuses Permitting Absence from Congregational Prayer",
    arabicTitle: "باب الرُّخْصَةِ فِي التَّخَلُّفِ عَنِ الْجَمَاعَةِ لِلْعُذْرِ",
    hinglishTitle: "Barish, Beemari Aur Shar'ee Uzr Ke Waqt Jamat Se Rukhsat",
    hadithNums: [329, 330, 331]
  },
  {
    num: 46,
    title: "Permissibility of Voluntary Prayers in Congregation and on Clean Mats",
    arabicTitle: "باب جَوَازِ صَلاَةِ النَّافِلَةِ جَمَاعَةً وَعَلَى الْبِسَاطِ وَالْحَصِيرِ",
    hinglishTitle: "Gharon Mein Chataai Par Ba-Jamat Nawafil Padhne Ka Jawaz",
    hadithNums: [332, 333, 334, 335, 336, 337, 338]
  },
  {
    num: 47,
    title: "The Merit of Waiting for Prayer in the Mosque",
    arabicTitle: "باب فَضْلِ الْجُلُوسِ فِي الْمَسْجِدِ لِانْتِظَارِ الصَّلاَةِ",
    hinglishTitle: "Masjid Mein Namaz Ka Intezar Karne Ki Fazilat (Goya Woh Namaz Hi Mein Hai)",
    hadithNums: [339, 340, 341, 342, 343, 344, 345]
  },
  {
    num: 48,
    title: "The Virtue of Taking Many Steps Toward the Mosque",
    arabicTitle: "باب فَضْلِ كَثْرَةِ الْخُطَا إِلَى الْمَسَاجِدِ",
    hinglishTitle: "Masjid Ki Taraf Qadmon Ki Kasrat Aur Banu Salima Ka Waqia",
    hadithNums: [346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 357]
  },
  {
    num: 49,
    title: "The Virtue of Sitting in the Place of Prayer After Fajr Until Sunrise",
    arabicTitle: "باب فَضْلِ الْجُلُوسِ فِي مُصَلاَّهُ بَعْدَ الصُّبْحِ وَفَضْلِ الْمَسَاجِدِ",
    hinglishTitle: "Fajr Ke Baad Tulu-e-Aftab Tak Sajdegah Par Zikr Mein Baithne Ki Fazilat",
    hadithNums: [358, 359, 360, 361]
  },
  {
    num: 50,
    title: "Who Has the Greatest Right to Lead the Prayer as Imam",
    arabicTitle: "باب مَنْ أَحَقُّ بِالإِمَامَةِ",
    hinglishTitle: "Imamat Ka Sab Se Zyada Haqdar Kaun Hai (Quran Aur Sunnat Ka Aalim)",
    hadithNums: [362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 372]
  },
  {
    num: 51,
    title: "The Practice of Qunut in Times of Calamity (Qunut Nazilah)",
    arabicTitle: "باب اسْتِحْبَابِ الْقُنُوتِ فِي جَمِيعِ الصَّلاَةِ إِذَا نَزَلَتْ بِالْمُسْلِمِينَ نَازِلَةٌ",
    hinglishTitle: "Musalmano Par Museebat Ke Waqt Qunut-e-Nazilah Padhne Ki Sunnat",
    hadithNums: [373, 374, 375, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390, 391, 392]
  },
  {
    num: 52,
    title: "Making Up Missed Prayers and Promptly Fulfilling Them",
    arabicTitle: "باب قَضَاءِ الصَّلاَةِ الْفَائِتَةِ وَاسْتِحْبَابِ تَعْجِيلِ قَضَائِهَا",
    hinglishTitle: "Qaza Namaz Ki Ada'igi Aur Neend Ya Bhool Ka Kaffara (Wadi Ka Waqia)",
    hadithNums: [393, 394, 395, 396, 397, 398, 399, 400, 401, 402]
  }
];

fs.writeFileSync('scratch/book5_52_chapters.json', JSON.stringify(chaptersData, null, 2), 'utf8');
console.log('Saved scratch/book5_52_chapters.json with 52 chapters!');
