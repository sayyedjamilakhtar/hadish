import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

// 57 Chapters of Sahih Muslim Book 6
const chaptersData = [
  {
    num: 1,
    title: "The Travelers' Prayer and Shortening It",
    arabicTitle: "باب صَلاَةِ الْمُسَافِرِينَ وَقَصْرِهَا",
    hinglishTitle: "Musafir Ki Namaz Aur Qasr (2 Rakat) Ka Shar'i Hukm",
    range: [1, 20]
  },
  {
    num: 2,
    title: "Shortening the Prayer in Mina",
    arabicTitle: "باب قَصْرِ الصَّلاَةِ بِمِنًى",
    hinglishTitle: "Mina Ke Maqam Par Namaz Ko Qasr Karna",
    range: [21, 30]
  },
  {
    num: 3,
    title: "Praying in Dwellings When It Is Raining",
    arabicTitle: "باب الصَّلاَةِ فِي الرِّحَالِ فِي الْمَطَرِ",
    hinglishTitle: "Shadeed Barish Aur Sardi Mein Apne Thikanon Par Namaz Padhna",
    range: [31, 42]
  },
  {
    num: 4,
    title: "Permissibility of Offering Voluntary Prayers on One's Mount When Travelling",
    arabicTitle: "باب جَوَازِ صَلاَةِ النَّافِلَةِ عَلَى الدَّابَّةِ فِي السَّفَرِ حَيْثُ تَوَجَّهَتْ",
    hinglishTitle: "Safar Mein Sawari Par Nafl Namaz Ada Karne Ka Jawaz",
    range: [43, 55]
  },
  {
    num: 5,
    title: "Permissibility of Combining Two Prayers When Traveling",
    arabicTitle: "باب الْجَمْعِ بَيْنَ الصَّلاَتَيْنِ فِي السَّفَرِ",
    hinglishTitle: "Safar Ke Dauran Do Namazon Ko Mila Kar Padhna (Jam' Bayn as-Salatayn)",
    range: [56, 64]
  },
  {
    num: 6,
    title: "Joining Two Prayers When Not Traveling",
    arabicTitle: "باب الْجَمْعِ بَيْنَ الصَّلاَتَيْنِ فِي الْحَضَرِ",
    hinglishTitle: "Hazar (Bila Safar) Mein Baghair Khauf O Barish Ke Do Namazein Jama Karna",
    range: [65, 74]
  },
  {
    num: 7,
    title: "Permissibility of Leaving to the Right or Left After Finishing Prayer",
    arabicTitle: "باب جَوَازِ الاِنْصِرَافِ مِنَ الصَّلاَةِ عَنِ الْيَمِينِ وَالشِّمَالِ",
    hinglishTitle: "Namaz Se Farigh Hokar Dayein Ya Bayein Taraf Mudna",
    range: [75, 78]
  },
  {
    num: 8,
    title: "It is Recommended to Stand to the Right of the Imam",
    arabicTitle: "باب اسْتِحْبَابِ يَمِينِ الإِمَامِ",
    hinglishTitle: "Imam Ke Dayein Janib Khade Hone Ki Fazilat",
    range: [79, 80]
  },
  {
    num: 9,
    title: "It is Disliked to Start a Voluntary Prayer After the Iqamah",
    arabicTitle: "باب كَرَاهَةِ الشُّرُوعِ فِي نَافِلَةٍ بَعْدَ شُرُوعِ الْمُؤَذِّنِ فِي الإِقَامَةِ",
    hinglishTitle: "Iqamat Shuru Hone Ke Baad Nafl Shuru Karne Ki Karahat",
    range: [81, 85]
  },
  {
    num: 10,
    title: "What to Say When Entering the Masjid",
    arabicTitle: "باب مَا يَقُولُ إِذَا دَخَلَ الْمَسْجِدَ",
    hinglishTitle: "Masjid Mein Dakhil Hone Aur Nikalne Ki Masnoon Duayein",
    range: [86, 87]
  },
  {
    num: 11,
    title: "It is Recommended to Greet the Masjid by Praying Two Rak'ahs (Tahiyyat al-Masjid)",
    arabicTitle: "باب اسْتِحْبَابِ تَحِيَّةِ الْمَسْجِدِ بِرَكْعَتَيْنِ وَكَرَاهَةِ الْجُلُوسِ قَبْلَ صَلاَتِهِمَا",
    hinglishTitle: "Tahiyyat-ul-Masjid (2 Rakat) Padhna Aur Baithne Se Pehle Ada Karna",
    range: [88, 92]
  },
  {
    num: 12,
    title: "Recommended to Pray Two Rak'ahs in the Masjid Upon Returning from a Journey",
    arabicTitle: "باب اسْتِحْبَابِ رَكْعَتَيْنِ فِي الْمَسْجِدِ لِمَنْ قَدِمَ مِنْ سَفَرٍ",
    hinglishTitle: "Safar Se Wapsi Par Pehle Masjid Mein 2 Rakat Padhna",
    range: [93, 97]
  },
  {
    num: 13,
    title: "Recommended to Pray Duha (The Forenoon Prayer)",
    arabicTitle: "باب اسْتِحْبَابِ صَلاَةِ الضُّحَى",
    hinglishTitle: "Salat-ud-Duha (Chasht Ki Namaz) Ki Fazilat Aur Raka'at",
    range: [98, 115]
  },
  {
    num: 14,
    title: "Recommended to Pray Two Rak'ahs Sunnah of Fajr and Persistence in Them",
    arabicTitle: "باب اسْتِحْبَابِ رَكْعَتَىْ سُنَّةِ الْفَجْرِ وَالْحَثِّ عَلَيْهِمَا وَتَخْفِيفِهِمَا",
    hinglishTitle: "Fajr Ki Do Sunnaton Ki Fazilat, Takhfeef Aur Qira'at",
    range: [116, 128]
  },
  {
    num: 15,
    title: "Virtue of Regular Sunnah Prayers (Sunan Ratibah) Before and After Obligatory Prayers",
    arabicTitle: "باب فَضْلِ السُّنَنِ الرَّاتِبَةِ قَبْلَ الْفَرَائِضِ وَبَعْدَهُنَّ",
    hinglishTitle: "Sunan-e-Ratibah (12 Rakat Rozana) Padhne Par Jannat Mein Ghar Ki Basharat",
    range: [129, 133]
  },
  {
    num: 16,
    title: "Permissibility of Offering Voluntary Prayers Standing or Sitting",
    arabicTitle: "باب جَوَازِ النَّافِلَةِ قَائِمًا وَقَاعِدًا",
    hinglishTitle: "Nafl Namaz Khade Hokar Ya Baith Kar Padhne Ka Jawaz",
    range: [134, 143]
  },
  {
    num: 17,
    title: "Night Prayers and the Number of Rak'ahs of the Prophet (ﷺ)",
    arabicTitle: "باب صَلاَةِ اللَّيْلِ وَعَدَدِ رَكَعَاتِ النَّبِيِّ صلى الله عليه وسلم وَأَنَّ الْوِتْرَ رَكْعَةٌ",
    hinglishTitle: "Tahajjud (Salat-ul-Lail) Aur Nabi (ﷺ) Ki Mubarak Raka'at Ka Bayan",
    range: [144, 174]
  },
  {
    num: 18,
    title: "Night Prayer, and the One Who Sleeps and Misses It or is Sick",
    arabicTitle: "باب صَلاَةِ اللَّيْلِ وَمَنْ نَامَ عَنْهُ أَوْ مَرِضَ",
    hinglishTitle: "Beemari Ya Neend Ki Wajah Se Tahajjud Qaza Hone Par Din Mein Qaza Padhna",
    range: [175, 182]
  },
  {
    num: 19,
    title: "The Virtue of Praying at Night and Encouragement to Perform It",
    arabicTitle: "باب فَضِيلَةِ قِيَامِ اللَّيْلِ وَالتَّرْغِيبِ فِيهِ",
    hinglishTitle: "Raat Ke Qiyam Ki Azeem Fazilat Aur Abdullah bin Umar Ki Tareef",
    range: [183, 185]
  },
  {
    num: 20,
    title: "The Reward of the One Who Sleeps Through His Routine Night Prayer",
    arabicTitle: "باب أَجْرِ مَنْ نَامَ عَنْ وِرْدِهِ بِاللَّيْلِ",
    hinglishTitle: "Mamool Ke Ba-Wajood Neend Ghalib Aane Par Pura Ajar Milne Ki Basharat",
    range: [186, 187]
  },
  {
    num: 21,
    title: "One Who Fears That He Will Not Get Up at the End of the Night Should Pray Witr Early",
    arabicTitle: "باب مَنْ خَافَ أَنْ لاَ يَقُومَ مِنْ آخِرِ اللَّيْلِ فَلْيُوتِرْ أَوَّلَهُ",
    hinglishTitle: "Aakhri Raat Na Uthne Ka Andesha Ho To Shuru Raat Mein Witr Padhna",
    range: [188, 194]
  },
  {
    num: 22,
    title: "The Best Prayer is That in Which One Stands for a Long Time (Tuwl al-Qunut)",
    arabicTitle: "باب أَفْضَلُ الصَّلاَةِ طُولُ الْقُنُوتِ",
    hinglishTitle: "Afzal Tareen Namaz Qiyam Ki Lambai (Tuwl-ul-Qunut) Hai",
    range: [195, 196]
  },
  {
    num: 23,
    title: "In the Night There is an Hour When Supplications are Answered",
    arabicTitle: "باب فِي اللَّيْلِ سَاعَةٌ مُسْتَجَابٌ فِيهَا الدُّعَاءُ",
    hinglishTitle: "Raat Mein Dua Ki Qabooliyat Ki Khas Ghadi Ka Bayan",
    range: [197, 198]
  },
  {
    num: 24,
    title: "Encouragement to Supplicate and Recite Remembrance at the End of the Night",
    arabicTitle: "باب التَّرْغِيبِ فِي الدُّعَاءِ وَالذِّكْرِ فِي آخِرِ اللَّيْلِ وَالإِجَابَةِ فِيهِ",
    hinglishTitle: "Aakhri Tehai Raat Mein Allah Ta'ala Ka Aasman-e-Dunya Par Nuzool-e-Rahmat",
    range: [199, 208]
  },
  {
    num: 25,
    title: "Encouragement to Pray Qiyam During Ramadan, Which is Tarawih",
    arabicTitle: "باب التَّرْغِيبِ فِي قِيَامِ رَمَضَانَ وَهُوَ التَّرَاوِيحُ",
    hinglishTitle: "Ramadan Ke Qiyam (Namaz-e-Taraweeh) Ki Fazilat Aur Sunnat Tareeqa",
    range: [209, 216]
  },
  {
    num: 26,
    title: "The Prayer and the Supplication of the Prophet (ﷺ) at Night",
    arabicTitle: "باب الدُّعَاءِ فِي صَلاَةِ اللَّيْلِ وَقِيَامِهِ",
    hinglishTitle: "Tahajjud Mein Rasoolullah (ﷺ) Ki Khas Duaon Ka Bayan",
    range: [217, 224]
  },
  {
    num: 27,
    title: "It is Recommended to Recite for a Long Time in the Night Prayers",
    arabicTitle: "باب اسْتِحْبَابِ تَطْوِيلِ الْقِرَاءَةِ فِي صَلاَةِ اللَّيْلِ",
    hinglishTitle: "Tahajjud Mein Lambi Qira'at Aur Khushoo Ki Fazilat",
    range: [225, 226]
  },
  {
    num: 28,
    title: "What Has Been Narrated Regarding One Who Sleeps the Whole Night Until Morning",
    arabicTitle: "باب مَا رُوِيَ فِيمَنْ نَامَ اللَّيْلَ أَجْمَعَ حَتَّى أَصْبَحَ",
    hinglishTitle: "Puri Raat Sone Wale Ke Kaan Mein Shaitan Ka Peshaab Karna",
    range: [227, 230]
  },
  {
    num: 29,
    title: "It is Recommended to Offer Voluntary Prayers in One's House",
    arabicTitle: "باب اسْتِحْبَابِ صَلاَةِ النَّافِلَةِ فِي بَيْتِهِ وَجَوَازِهَا فِي الْمَسْجِدِ",
    hinglishTitle: "Gharon Mein Nafl Padhna Aur Unhe Qabristan Na Banana",
    range: [231, 238]
  },
  {
    num: 30,
    title: "The Virtue of a Deed Done Persistently and Moderation in Worship",
    arabicTitle: "باب فَضِيلَةِ الْعَمَلِ الدَّائِمِ مِنْ قِيَامِ اللَّيْلِ وَغَيْرِهِ وَالأَمْرِ بِالاِقْتِصَادِ",
    hinglishTitle: "Hamesha Kiye Jane Wale A'maal Ki Fazilat Aur Ibadat Mein Miyana-Ravi",
    range: [239, 248]
  },
  {
    num: 31,
    title: "Command to Sleep or Sit Down When Feeling Drowsy During Prayer",
    arabicTitle: "باب أَمْرِ مَنْ نَعَسَ فِي صَلاَتِهِ أَوْ اسْتَعْجَمَ عَلَيْهِ الْقُرْآنُ بِأَنْ يَرْقُدَ",
    hinglishTitle: "Namaz Mein Oongh Aane Par So Jane Ka Hukm Taake Ghalat Dua Na Nikle",
    range: [249, 251]
  },
  {
    num: 32,
    title: "One Who Wakes at Night Should Open His Prayer with Two Brief Rak'ahs",
    arabicTitle: "باب اسْتِحْبَابِ رَكْعَتَيْنِ خَفِيفَتَيْنِ لِمَنْ قَامَ بِاللَّيْلِ",
    hinglishTitle: "Tahajjud Ka Aaghaz Do Halka Rakat Se Karna",
    range: [252, 253]
  },
  {
    num: 33,
    title: "Command to Keep Refreshing Knowledge of the Qur'an and Not Saying 'I Have Forgotten'",
    arabicTitle: "باب الأَمْرِ بِتَعَهُّدِ الْقُرْآنِ وَكَرَاهَةِ قَوْلِ نَسِيتُ آيَةَ كَذَا",
    hinglishTitle: "Quran Ko Dohraate Rehna Aur 'Main Bhool Gaya' Kehne Ki Karahat",
    range: [254, 260]
  },
  {
    num: 34,
    title: "It is Recommended to Make One's Voice Beautiful When Reciting Qur'an",
    arabicTitle: "باب اسْتِحْبَابِ تَحْسِينِ الصَّوْتِ بِالْقُرْآنِ",
    hinglishTitle: "Quran Majeed Ko Khush-Ilhani Aur Khoobsoorat Aawaz Se Padhna",
    range: [261, 266]
  },
  {
    num: 35,
    title: "The Prophet's Recitation of Surat al-Fath on the Day of the Conquest of Makkah",
    arabicTitle: "باب ذِكْرِ قِرَاءَةِ النَّبِيِّ صلى الله عليه وسلم سُورَةَ الْفَتْحِ يَوْمَ فَتْحِ مَكَّةَ",
    hinglishTitle: "Fatah-e-Makkah Ke Din Rasoolullah (ﷺ) Ka Surah Al-Fath Padhna (Tarjee')",
    range: [267, 268]
  },
  {
    num: 36,
    title: "The Descent of Tranquility (Sakinah) When the Qur'an is Recited",
    arabicTitle: "باب نُزُولِ السَّكِينَةِ لِقِرَاءَةِ الْقُرْآنِ",
    hinglishTitle: "Quran Ki Tilawat Par Sakeenah Aur Farishton Ka Nuzool",
    range: [269, 274]
  },
  {
    num: 37,
    title: "The Virtue of the One Who Memorizes and Recites the Qur'an (Like a Citron)",
    arabicTitle: "باب فَضْلِ حَافِظِ الْقُرْآنِ وَقَارِئِهِ وَمَثَلِ الْمُؤْمِنِ كَالأُتْرُجَّةِ",
    hinglishTitle: "Quran Padhne Wale Momin Ki Misaal Utrujjah (Lemu/Citron) Ki Tarah",
    range: [275, 278]
  },
  {
    num: 38,
    title: "The Virtue of the Skilled Reciter and the One Who Stammers with Difficulty",
    arabicTitle: "باب فَضْلِ الْمَاهِرِ بِالْقُرْآنِ وَالَّذِي يَتَتَعْتَعُ فِيهِ لَهُ أَجْرَانِ",
    hinglishTitle: "Mahir Qari Ka Martaba Aur Atak Kar Padhne Wale Ke Liye Dohra Ajar",
    range: [279, 280]
  },
  {
    num: 39,
    title: "Recommended to Recite the Qur'an to People of Virtue and Knowledge",
    arabicTitle: "باب اسْتِحْبَابِ قِرَاءَةِ الْقُرْآنِ عَلَى أَهْلِ الْفَضْلِ وَالْحِذْقِ فِيهِ",
    hinglishTitle: "Nabi (ﷺ) Ka Sayyidina Ubayy bin Ka'b Ko Quran Padh Kar Sunane Ka Waqia",
    range: [281, 283]
  },
  {
    num: 40,
    title: "The Virtue of Listening to the Qur'an, Weeping, and Pondering",
    arabicTitle: "باب فَضْلِ اسْتِمَاعِ الْقُرْآنِ وَطَلَبِ الْقِرَاءَةِ مِنْ حَافِظِهِ وَالْبُكَاءِ عِنْدَهُ",
    hinglishTitle: "Quran Sunna, Tilawat Ki Farmaish Karna Aur Khauf-e-Khuda Se Rona",
    range: [284, 287]
  },
  {
    num: 41,
    title: "The Virtue of Reciting Qur'an in Prayer and Learning It",
    arabicTitle: "باب فَضْلِ قِرَاءَةِ الْقُرْآنِ فِي الصَّلاَةِ وَتَعَلُّمِهِ",
    hinglishTitle: "Quran Sikhne Aur Masjid Mein Padhne Ki Fazilat (Oontniyon Ki Misaal)",
    range: [288, 291]
  },
  {
    num: 42,
    title: "The Virtue of Reciting the Qur'an, Surah Al-Baqarah, and Al-Imran (Zahrawayn)",
    arabicTitle: "باب فَضْلِ قِرَاءَةِ الْقُرْآنِ وَسُورَةِ الْبَقَرَةِ وَآلِ عِمْرَانَ (الزَّهْرَاوَيْنِ)",
    hinglishTitle: "Surah Baqarah Aur Al-Imran (Do Roshan Badalon) Ki Shafa'at",
    range: [292, 294]
  },
  {
    num: 43,
    title: "Virtue of Surah Al-Fatihah and the Concluding Verses of Surah Al-Baqarah",
    arabicTitle: "باب فَضْلِ الْفَاتِحَةِ وَخَوَاتِيمِ سُورَةِ الْبَقَرَةِ وَنُورَيْنِ أُوتِيَهُمَا النَّبِيُّ",
    hinglishTitle: "Surah Fatihah Aur Surah Baqarah Ki Aakhri Aayaat (Do Khas Noori Anwaar)",
    range: [295, 297]
  },
  {
    num: 44,
    title: "Virtue of Surah Al-Kahf and Ayat al-Kursi",
    arabicTitle: "باب فَضْلِ سُورَةِ الْكَهْفِ وَآيَةِ الْكُرْسِيِّ",
    hinglishTitle: "Surah Kahf Ki Awwal Aayaat Se Fitna-e-Dajjal Se Hifazat Aur Ayat-ul-Kursi",
    range: [298, 300]
  },
  {
    num: 45,
    title: "Virtue of Reciting Qul Huwa Allahu Ahad (One-Third of the Qur'an)",
    arabicTitle: "باب فَضْلِ قِرَاءَةِ قُلْ هُوَ اللَّهُ أَحَدٌ وَأَنَّهَا تَعْدِلُ ثُلُثَ الْقُرْآنِ",
    hinglishTitle: "Surah Ikhlas (Qul Huwallahu Ahad) Ka Ek Tehai (1/3) Quran Ke Barabar Hona",
    range: [301, 309]
  },
  {
    num: 46,
    title: "Virtue of Reciting Al-Mu'awwidhatayn (Surah Al-Falaq and Surah An-Nas)",
    arabicTitle: "باب فَضْلِ قِرَاءَةِ الْمُعَوِّذَتَيْنِ",
    hinglishTitle: "Mu'awwidhatayn (Surah Falaq Aur Surah Nas) Ki Be-Nazeer Fazilat",
    range: [310, 311]
  },
  {
    num: 47,
    title: "Virtue of One Who Acts in Accordance with the Qur'an (No Envy Except in Two)",
    arabicTitle: "باب فَضْلِ مَنْ يَقُومُ بِالْقُرْآنِ وَيُعَلِّمُهُ وَلاَ حَسَدَ إِلاَّ فِي اثْنَتَيْنِ",
    hinglishTitle: "Ghibtah (Rashk) Sirf Do Shakhson Par: Saheb-e-Quran Aur Sakhi",
    range: [312, 316]
  },
  {
    num: 48,
    title: "Clarification That the Qur'an Was Revealed in Seven Ahruf",
    arabicTitle: "باب بَيَانِ أَنَّ الْقُرْآنَ أُنْزِلَ عَلَى سَبْعَةِ أَحْرُفٍ وَبَيَانِ مَعْنَاهُ",
    hinglishTitle: "Quran Majeed Ka Saat (7) Ahruf (Qira'aton) Par Nazil Hona",
    range: [317, 323]
  },
  {
    num: 49,
    title: "Slow, Measured Pace of Recitation (Tartil) and Reciting Multiple Surahs in One Rak'ah",
    arabicTitle: "باب التَّرْتِيلِ فِي الْقِرَاءَةِ وَاجْتِنَابِ الْهَذِّ وَجَوَازِ سُورَتَيْنِ فِي رَكْعَةٍ",
    hinglishTitle: "Tartil Ke Sath Thehar Thehar Kar Padhna Aur Ek Rakat Mein Do Suraton Ka Milana",
    range: [324, 327]
  },
  {
    num: 50,
    title: "Concerning Various Recitations and Variant Readings",
    arabicTitle: "باب مَا يَتَعَلَّقُ بِالْقِرَاءَاتِ",
    hinglishTitle: "Mukhtalif Qira'aton Aur Sahaba Ke Rasm-ul-Khat Ka Bayan",
    range: [328, 333]
  },
  {
    num: 51,
    title: "The Times When It is Forbidden to Offer Prayer",
    arabicTitle: "باب الأَوْقَاتِ الَّتِي نُهِيَ عَنِ الصَّلاَةِ فِيهَا",
    hinglishTitle: "Auqaat-e-Mamnoo'ah: Fajr Ke Baad Tulu Tak Aur Asr Ke Baad Ghuroob Tak",
    range: [334, 343]
  },
  {
    num: 52,
    title: "How 'Amr bin 'Abasah Became Muslim and the Timings of Prayer",
    arabicTitle: "باب إِسْلاَمِ عَمْرِو بْنِ عَبَسَةَ",
    hinglishTitle: "Sayyidina Amr bin Abasah Ka Qabool-e-Islam Aur Namaz Ke Auqaat Ki Taleem",
    range: [344, 345]
  },
  {
    num: 53,
    title: "Do Not Aim to Pray When the Sun is Rising or Setting",
    arabicTitle: "باب لاَ تَتَحَرَّوْا بِصَلاَتِكُمْ طُلُوعَ الشَّمْسِ وَلاَ غُرُوبَهَا",
    hinglishTitle: "Suraj Nikalte Aur Doobte Waqt Qasdan Namaz Padhne Ki Mumani'at",
    range: [346, 349]
  },
  {
    num: 54,
    title: "Concerning the Two Rak'ahs That the Prophet (ﷺ) Used to Pray After 'Asr",
    arabicTitle: "باب مَعْرِفَةِ الرَّكْعَتَيْنِ اللَّتَيْنِ كَانَ يُصَلِّيهِمَا النَّبِيُّ صلى الله عليه وسلم بَعْدَ الْعَصْرِ",
    hinglishTitle: "Asr Ke Baad Huzoor (ﷺ) Ki Do Khas Rakat Ki Haqeeqat (Zohar Ki Qaza)",
    range: [350, 364]
  },
  {
    num: 55,
    title: "It is Recommended to Pray Two Rak'ahs Before Maghrib",
    arabicTitle: "باب اسْتِحْبَابِ رَكْعَتَيْنِ قَبْلَ صَلاَةِ الْمَغْرِبِ",
    hinglishTitle: "Maghrib Ki Farz Se Pehle Do Rakat Nafl Padhne Ka Mustahab Jawaz",
    range: [365, 367]
  },
  {
    num: 56,
    title: "Between Every Two Calls (Adhan & Iqamah) There is a Prayer",
    arabicTitle: "باب بَيْنَ كُلِّ أَذَانَيْنِ صَلاَةٌ",
    hinglishTitle: "Har Azaan Aur Iqamat Ke Darmiyan Nafl Namaz Ki Gunjaish",
    range: [368, 369]
  },
  {
    num: 57,
    title: "The Fear Prayer (Salat al-Khawf)",
    arabicTitle: "باب صَلاَةِ الْخَوْفِ",
    hinglishTitle: "Salat-ul-Khawf (Dushman Ke Khauf Ke Waqt Namaz) Ka Masnoon Tareeqa",
    range: [370, 378]
  }
];

// Check continuity
let prev = 0;
for (const c of chaptersData) {
  if (c.range[0] !== prev + 1) {
    console.error(`Gap at Ch ${c.num}: expected ${prev+1}, got ${c.range[0]}`);
  }
  prev = c.range[1];
  const nums = [];
  for (let i = c.range[0]; i <= c.range[1]; i++) nums.push(i);
  c.hadithNums = nums;
}
console.log(`Final hadith covered: ${prev} (Expected: 378)`);

fs.writeFileSync('scratch/book6_57_chapters.json', JSON.stringify(chaptersData, null, 2), 'utf8');
console.log('Successfully wrote scratch/book6_57_chapters.json with 57 chapters!');
