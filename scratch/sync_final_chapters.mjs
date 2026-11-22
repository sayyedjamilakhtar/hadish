import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));
const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

const starts = [
  1, 21, 31, 41, 52, 65, 69, 73, 75, 82,
  84, 86, 90, 106, 124, 130, 147, 172, 175, 177,
  195, 197, 199, 201, 207, 216, 234, 242, 245, 248,
  256, 263, 265, 273, 281, 284, 288, 290, 292, 295,
  300, 302, 305, 311, 314, 319, 322, 327, 336, 342,
  348, 352, 358, 359, 366, 368, 370
];

const titles = [
  { eng: "The Travelers' Prayer and Shortening It", ara: "باب صَلاَةِ الْمُسَافِرِينَ وَقَصْرِهَا", hin: "Musafir Ki Namaz Aur Qasr (2 Rakat) Ka Shar'i Hukm" },
  { eng: "Shortening the Prayer in Mina", ara: "باب قَصْرِ الصَّلاَةِ بِمِنًى", hin: "Mina Ke Maqam Par Namaz Ko Qasr Karna" },
  { eng: "Praying in Dwellings When It Is Raining", ara: "باب الصَّلاَةِ فِي الرِّحَالِ فِي الْمَطَرِ", hin: "Shadeed Barish Aur Sardi Mein Apne Thikanon Par Namaz Padhna" },
  { eng: "Permissibility of Offering Voluntary Prayers on One's Mount When Travelling", ara: "باب جَوَازِ صَلاَةِ النَّافِلَةِ عَلَى الدَّابَّةِ فِي السَّفَرِ حَيْثُ تَوَجَّهَتْ", hin: "Safar Mein Sawari Par Nafl Namaz Ada Karne Ka Jawaz" },
  { eng: "Permissibility of Combining Two Prayers When Traveling", ara: "باب الْجَمْعِ بَيْنَ الصَّلاَتَيْنِ فِي السَّفَرِ", hin: "Safar Ke Dauran Do Namazon Ko Mila Kar Padhna (Jam' Bayn as-Salatayn)" },
  { eng: "Joining Two Prayers When Not Traveling", ara: "باب الْجَمْعِ بَيْنَ الصَّلاَتَيْنِ فِي الْحَضَرِ", hin: "Hazar (Bila Safar) Mein Baghair Khauf O Barish Ke Do Namazein Jama Karna" },
  { eng: "Permissibility of Leaving to the Right or Left After Finishing Prayer", ara: "باب جَوَازِ الاِنْصِرَافِ مِنَ الصَّلاَةِ عَنِ الْيَمِينِ وَالشِّمَالِ", hin: "Namaz Se Farigh Hokar Dayein Ya Bayein Taraf Mudna" },
  { eng: "It is Recommended to Stand to the Right of the Imam", ara: "باب اسْتِحْبَابِ يَمِينِ الإِمَامِ", hin: "Imam Ke Dayein Janib Khade Hone Ki Fazilat" },
  { eng: "It is Disliked to Start a Voluntary Prayer After the Iqamah", ara: "باب كَرَاهَةِ الشُّرُوعِ فِي نَافِلَةٍ بَعْدَ شُرُوعِ الْمُؤَذِّنِ فِي الإِقَامَةِ", hin: "Iqamat Shuru Hone Ke Baad Nafl Shuru Karne Ki Karahat" },
  { eng: "What to Say When Entering the Masjid", ara: "باب مَا يَقُولُ إِذَا دَخَلَ الْمَسْجِدَ", hin: "Masjid Mein Dakhil Hone Aur Nikalne Ki Masnoon Duayein" },
  { eng: "It is Recommended to Greet the Masjid by Praying Two Rak'ahs (Tahiyyat al-Masjid)", ara: "باب اسْتِحْبَابِ تَحِيَّةِ الْمَسْجِدِ بِرَكْعَتَيْنِ وَكَرَاهَةِ الْجُلُوسِ قَبْلَ صَلاَتِهِمَا", hin: "Tahiyyat-ul-Masjid (2 Rakat) Padhna Aur Baithne Se Pehle Ada Karna" },
  { eng: "Recommended to Pray Two Rak'ahs in the Masjid Upon Returning from a Journey", ara: "باب اسْتِحْبَابِ رَكْعَتَيْنِ فِي الْمَسْجِدِ لِمَنْ قَدِمَ مِنْ سَفَرٍ", hin: "Safar Se Wapsi Par Pehle Masjid Mein 2 Rakat Padhna" },
  { eng: "Recommended to Pray Duha (The Forenoon Prayer)", ara: "باب اسْتِحْبَابِ صَلاَةِ الضُّحَى", hin: "Salat-ud-Duha (Chasht Ki Namaz) Ki Fazilat Aur Raka'at" },
  { eng: "Recommended to Pray Two Rak'ahs Sunnah of Fajr and Persistence in Them", ara: "باب اسْتِحْبَابِ رَكْعَتَيْ سُنَّةِ الْفَجْرِ وَالْحَثِّ عَلَيْهِمَا وَتَخْفِيفِهِمَا", hin: "Fajr Ki Do Sunnaton Ki Fazilat, Takhfeef Aur Qira'at" },
  { eng: "Virtue of Regular Sunnah Prayers (Sunan Ratibah) Before and After Obligatory Prayers", ara: "باب فَضْلِ السُّنَنِ الرَّاتِبَةِ قَبْلَ الْفَرَائِضِ وَبَعْدَهُنَّ", hin: "Sunan-e-Ratibah (12 Rakat Rozana) Padhne Par Jannat Mein Ghar Ki Basharat" },
  { eng: "Permissibility of Offering Voluntary Prayers Standing or Sitting", ara: "باب جَوَازِ النَّافِلَةِ قَائِمًا وَقَاعِدًا", hin: "Nafl Namaz Khade Hokar Ya Baith Kar Padhne Ka Jawaz" },
  { eng: "Night Prayers and the Number of Rak'ahs of the Prophet (ﷺ)", ara: "باب صَلاَةِ اللَّيْلِ وَعَدَدِ رَكَعَاتِ النَّبِيِّ صلى الله عليه وسلم فِي اللَّيْلِ", hin: "Tahajjud (Salat-ul-Lail) Aur Nabi (ﷺ) Ki Mubarak Raka'at Ka Bayan" },
  { eng: "Night Prayer, and the One Who Sleeps and Misses It or is Sick", ara: "باب جَامِعِ صَلاَةِ اللَّيْلِ وَمَنْ نَامَ عَنْهُ أَوْ مَرِضَ", hin: "Beemari Ya Neend Ki Wajah Se Tahajjud Qaza Hone Par Din Mein Qaza Padhna" },
  { eng: "Salat al-Awwabin and the Virtue of the Forenoon and Night Prayer", ara: "باب صَلاَةِ الأَوَّابِينَ حِينَ تَرْمَضُ الْفِصَالُ", hin: "Salat-ul-Awwabin (Oont Ke Bachhon Ke Paon Jalne Ke Waqt Chasht) Ka Bayan" },
  { eng: "Night Prayer in Pairs (Two by Two) and Witr is One Rak'ah at End of Night", ara: "باب صَلاَةُ اللَّيْلِ مَثْنَى مَثْنَى وَالْوِتْرُ رَكْعَةٌ مِنْ آخِرِ اللَّيْلِ", hin: "Raat Ki Namaz Do Do Rakat Karke Padhna Aur Witr Aakhir Mein Ada Karna" },
  { eng: "One Who Fears That He Will Not Get Up at the End of the Night Should Pray Witr Early", ara: "باب مَنْ خَافَ أَنْ لاَ يَقُومَ مِنْ آخِرِ اللَّيْلِ فَلْيُوتِرْ أَوَّلَهُ", hin: "Aakhri Raat Na Uthne Ka Andesha Ho To Shuru Raat Mein Witr Padhna" },
  { eng: "The Best Prayer is That in Which One Stands for a Long Time (Tuwl al-Qunut)", ara: "باب أَفْضَلُ الصَّلاَةِ طُولُ الْقُنُوتِ", hin: "Afzal Tareen Namaz Qiyam Ki Lambai (Tuwl-ul-Qunut) Hai" },
  { eng: "In the Night There is an Hour When Supplications are Answered", ara: "باب فِي اللَّيْلِ سَاعَةٌ مُسْتَجَابٌ فِيهَا الدُّعَاءُ", hin: "Raat Mein Dua Ki Qabooliyat Ki Khas Ghadi Ka Bayan" },
  { eng: "Encouragement to Supplicate and Recite Remembrance at the End of the Night (Divine Descent)", ara: "باب التَّرْغِيبِ فِي الدُّعَاءِ وَالذِّكْرِ فِي آخِرِ اللَّيْلِ وَالإِجَابَةِ فِيهِ", hin: "Aakhri Tehai Raat Mein Allah Ta'ala Ka Aasman-e-Dunya Par Nuzool-e-Rahmat" },
  { eng: "Encouragement to Pray Qiyam During Ramadan, Which is Tarawih and Lailat al-Qadr", ara: "باب التَّرْغِيبِ فِي قِيَامِ رَمَضَانَ وَهُوَ التَّرَاوِيحُ", hin: "Ramadan Ke Qiyam (Namaz-e-Taraweeh) Aur Shab-e-Qadr Ki Fazilat" },
  { eng: "The Prayer and the Supplication of the Prophet (ﷺ) at Night (Ibn Abbas at Maimuna's)", ara: "باب الدُّعَاءِ فِي صَلاَةِ اللَّيْلِ وَقِيَامِهِ", hin: "Tahajjud Mein Rasoolullah (ﷺ) Ki Khas Duaon Aur Ibadat Ka Bayan" },
  { eng: "One Who Wakes at Night Should Open His Prayer with Two Brief Rak'ahs", ara: "باب اسْتِحْبَابِ رَكْعَتَيْنِ خَفِيفَتَيْنِ لِمَنْ قَامَ مِنَ اللَّيْلِ", hin: "Tahajjud Ka Aaghaz Do Halka Rakat Se Karna Aur Dua-e-Istiftah" },
  { eng: "It is Recommended to Recite for a Long Time in the Night Prayers", ara: "باب اسْتِحْبَابِ تَطْوِيلِ الْقِرَاءَةِ فِي صَلاَةِ اللَّيْلِ", hin: "Tahajjud Mein Lambi Qira'at Aur Khushoo Ki Fazilat" },
  { eng: "What Has Been Narrated Regarding One Who Sleeps the Whole Night Until Morning", ara: "باب مَا رُوِيَ فِيمَنْ نَامَ اللَّيْلَ أَجْمَعَ حَتَّى أَصْبَحَ", hin: "Puri Raat Sone Wale Ke Kaan Mein Shaitan Ka Peshaab Karna Aur Girhein" },
  { eng: "It is Recommended to Offer Voluntary Prayers in One's House", ara: "باب اسْتِحْبَابِ صَلاَةِ النَّافِلَةِ فِي بَيْتِهِ وَجَوَازِهَا فِي الْمَسْجِدِ", hin: "Gharon Mein Nafl Padhna Aur Unhe Qabristan Na Banana" },
  { eng: "The Virtue of a Deed Done Persistently and Moderation in Worship", ara: "باب فَضِيلَةِ الْعَمَلِ الدَّائِمِ وَالاِقْتِصَادِ فِي الْعِبَادَةِ", hin: "Hamesha Kiye Jane Wale A'maal Ki Fazilat Aur Ibadat Mein Miyana-Ravi" },
  { eng: "Command to Sleep or Sit Down When Feeling Drowsy During Prayer", ara: "باب أَمْرِ مَنْ نَعَسَ فِي صَلاَتِهِ بِأَنْ يَرْقُدَ", hin: "Namaz Mein Oongh Aane Par So Jane Ka Hukm Taake Ghalat Dua Na Nikle" },
  { eng: "Command to Keep Refreshing Knowledge of the Qur'an and Not Saying 'I Have Forgotten'", ara: "باب الأَمْرِ بِتَعَهُّدِ الْقُرْآنِ وَكَرَاهَةِ قَوْلِ نَسِيتُ آيَةَ كَذَا", hin: "Quran Ko Dohraate Rehna Aur 'Main Bhool Gaya' Kehne Ki Karahat" },
  { eng: "It is Recommended to Make One's Voice Beautiful When Reciting Qur'an", ara: "باب اسْتِحْبَابِ تَحْسِينِ الصَّوْتِ بِالْقُرْآنِ", hin: "Quran Majeed Ko Khush-Ilhani Aur Khoobsoorat Aawaz Se Padhna" },
  { eng: "The Prophet's Recitation of Surat al-Fath on the Day of the Conquest of Makkah", ara: "باب قِرَاءَةِ النَّبِيِّ صلى الله عليه وسلم سُورَةَ الْفَتْحِ يَوْمَ فَتْحِ مَكَّةَ", hin: "Fatah-e-Makkah Ke Din Rasoolullah (ﷺ) Ka Surah Al-Fath Padhna (Tarjee')" },
  { eng: "The Descent of Tranquility (Sakinah) When the Qur'an is Recited", ara: "باب نُزُولِ السَّكِينَةِ لِقِرَاءَةِ الْقُرْآنِ", hin: "Quran Ki Tilawat Par Sakeenah Aur Farishton Ka Nuzool" },
  { eng: "The Virtue of the One Who Memorizes and Recites the Qur'an (Like a Citron)", ara: "باب فَضِيلَةِ حَافِظِ الْقُرْآنِ", hin: "Quran Padhne Wale Momin Ki Misaal Utrujjah (Lemu/Citron) Ki Tarah" },
  { eng: "The Virtue of the Skilled Reciter and the One Who Stammers with Difficulty", ara: "باب فَضْلِ الْمَاهِرِ فِي الْقُرْآنِ وَالَّذِي يَتَتَعْتَعُ فِيهِ", hin: "Mahir Qari Ka Martaba Aur Atak Kar Padhne Wale Ke Liye Dohra Ajar" },
  { eng: "Recommended to Recite the Qur'an to People of Virtue and Knowledge", ara: "باب اسْتِحْبَابِ قِرَاءَةِ الْقُرْآنِ عَلَى أَهْلِ الْفَضْلِ وَالْحِذْقِ", hin: "Nabi (ﷺ) Ka Sayyidina Ubayy bin Ka'b Ko Quran Padh Kar Sunane Ka Waqia" },
  { eng: "The Virtue of Listening to the Qur'an, Weeping, and Pondering", ara: "باب فَضْلِ اسْتِمَاعِ الْقُرْآنِ وَطَلَبِ الْقِرَاءَةِ مِنْ حَافِظِهِ لِلاِسْتِمَاعِ وَالْبُكَاءِ عِنْدَهَا", hin: "Quran Sunna, Tilawat Ki Farmaish Karna Aur Khauf-e-Khuda Se Rona" },
  { eng: "The Virtue of Reciting Qur'an in Prayer and Learning It (She-Camels)", ara: "باب فَضْلِ قِرَاءَةِ الْقُرْآنِ فِي الصَّلاَةِ وَتَعَلُّمِهِ", hin: "Quran Sikhne Aur Masjid Mein Padhne Ki Fazilat (Oontniyon Ki Misaal)" },
  { eng: "The Virtue of Reciting the Qur'an, Surah Al-Baqarah, and Al-Imran (Zahrawayn)", ara: "باب فَضْلِ قِرَاءَةِ الْقُرْآنِ وَسُورَةِ الْبَقَرَةِ وَآلِ عِمْرَانَ", hin: "Surah Baqarah Aur Al-Imran (Do Roshan Badalon) Ki Shafa'at" },
  { eng: "Virtue of Surah Al-Fatihah and the Concluding Verses of Surah Al-Baqarah", ara: "باب فَضْلِ الْفَاتِحَةِ وَخَوَاتِيمِ سُورَةِ الْبَقَرَةِ وَالْحَثِّ عَلَى قِرَاءَةِ الآيَتَيْنِ مِنْ آخِرِهَا", hin: "Surah Fatihah Aur Surah Baqarah Ki Aakhri Aayaat (Do Khas Noori Anwaar)" },
  { eng: "Virtue of Surah Al-Kahf and Ayat al-Kursi", ara: "باب فَضْلِ سُورَةِ الْكَهْفِ وَآيَةِ الْكُرْسِيِّ", hin: "Surah Kahf Ki Awwal Aayaat Se Fitna-e-Dajjal Se Hifazat Aur Ayat-ul-Kursi" },
  { eng: "Virtue of Reciting Qul Huwa Allahu Ahad (One-Third of the Qur'an)", ara: "باب فَضْلِ قِرَاءَةِ قُلْ هُوَ اللَّهُ أَحَدٌ", hin: "Surah Ikhlas (Qul Huwallahu Ahad) Ka Ek Tehai (1/3) Quran Ke Barabar Hona" },
  { eng: "Virtue of Reciting Al-Mu'awwidhatayn (Surah Al-Falaq and Surah An-Nas)", ara: "باب فَضْلِ قِرَاءَةِ الْمُعَوِّذَتَيْنِ", hin: "Mu'awwidhatayn (Surah Falaq Aur Surah Nas) Ki Be-Nazeer Fazilat" },
  { eng: "Virtue of One Who Acts in Accordance with the Qur'an (No Envy Except in Two)", ara: "باب فَضْلِ مَنْ يَقُومُ بِالْقُرْآنِ وَيُعَلِّمُهُ وَفَضْلِ مَنْ تَعَلَّمَ حِكْمَةً", hin: "Ghibtah (Rashk) Sirf Do Shakhson Par: Saheb-e-Quran Aur Sakhi" },
  { eng: "Clarification That the Qur'an Was Revealed in Seven Ahruf", ara: "باب بَيَانِ أَنَّ الْقُرْآنَ أُنْزِلَ عَلَى سَبْعَةِ أَحْرُفٍ", hin: "Quran Majeed Ka Saat (7) Ahruf (Qira'aton) Par Nazil Hona" },
  { eng: "Slow, Measured Pace of Recitation (Tartil) and Reciting Multiple Surahs in One Rak'ah", ara: "باب تَرْتِيلِ الْقِرَاءَةِ وَاجْتِنَابِ الْهَذِّ وَجَوَازِ سُورَتَيْنِ فِي رَكْعَةٍ", hin: "Tartil Ke Sath Thehar Thehar Kar Padhna Aur Ek Rakat Mein Do Suraton Ka Milana" },
  { eng: "Concerning Various Recitations and Variant Readings", ara: "باب فِي الْقِرَاءَاتِ الْمُخْتَلِفَةِ", hin: "Mukhtalif Qira'aton Aur Sahaba Ke Rasm-ul-Khat Ka Bayan" },
  { eng: "The Times When It is Forbidden to Offer Prayer", ara: "باب الأَوْقَاتِ الَّتِي نُهِيَ عَنِ الصَّلاَةِ فِيهَا", hin: "Auqaat-e-Mamnoo'ah: Fajr Ke Baad Tulu Tak Aur Asr Ke Baad Ghuroob Tak" },
  { eng: "Do Not Aim to Pray When the Sun is Rising or Setting", ara: "باب لاَ تَتَحَرَّوْا بِصَلاَتِكُمْ طُلُوعَ الشَّمْسِ وَلاَ غُرُوبَهَا", hin: "Suraj Nikalte Aur Doobte Waqt Qasdan Namaz Padhne Ki Mumani'at" },
  { eng: "How 'Amr bin 'Abasah Became Muslim and the Timings of Prayer", ara: "باب إِسْلاَمِ عَمْرِو بْنِ عَبَسَةَ وَبَيَانِ أَوْقَاتِ الصَّلاَةِ", hin: "Sayyidina Amr bin Abasah Ka Qabool-e-Islam Aur Namaz Ke Auqaat Ki Taleem" },
  { eng: "Concerning the Two Rak'ahs That the Prophet (ﷺ) Used to Pray After 'Asr", ara: "باب مَعْرِفَةِ الرَّكْعَتَيْنِ اللَّتَيْنِ كَانَ يُصَلِّيهِمَا النَّبِيُّ صلى الله عليه وسلم بَعْدَ الْعَصْرِ", hin: "Asr Ke Baad Huzoor (ﷺ) Ki Do Khas Rakat Ki Haqeeqat (Zohar Ki Qaza)" },
  { eng: "It is Recommended to Pray Two Rak'ahs Before Maghrib", ara: "باب اسْتِحْبَابِ رَكْعَتَيْنِ قَبْلَ الْمَغْرِبِ", hin: "Maghrib Ki Farz Se Pehle Do Rakat Nafl Padhne Ka Mustahab Jawaz" },
  { eng: "Between Every Two Calls (Adhan & Iqamah) There is a Prayer", ara: "باب بَيْنَ كُلِّ أَذَانَيْنِ صَلاَةٌ", hin: "Har Azaan Aur Iqamat Ke Darmiyan Nafl Namaz Ki Gunjaish" },
  { eng: "The Fear Prayer (Salat al-Khawf)", ara: "باب صَلاَةِ الْخَوْفِ", hin: "Salat-ul-Khawf (Dushman Ke Khauf Ke Waqt Namaz) Ka Masnoon Tareeqa" }
];

const newChaps = [];
const hadithToChap = {};

for (let i = 0; i < 57; i++) {
  const num = i + 1;
  const start = starts[i];
  const end = i === 56 ? 378 : starts[i + 1] - 1;
  const hadithNums = [];
  for (let h = start; h <= end; h++) {
    hadithNums.push(h);
    hadithToChap[h] = num;
  }
  newChaps.push({
    num,
    title: titles[i].eng,
    arabicTitle: titles[i].ara,
    hinglishTitle: titles[i].hin,
    range: [start, end],
    hadithNums
  });
}

fs.writeFileSync('scratch/book6_57_chapters.json', JSON.stringify(newChaps, null, 2), 'utf8');

for (const h of src) {
  h.chapterNum = hadithToChap[h.id];
  h.globalNum = 1562 + h.id;
}
fs.writeFileSync('scratch/b6_all_src.json', JSON.stringify(src, null, 2), 'utf8');

console.log('Successfully saved and synced all 57 chapters and 378 hadiths in b6_all_src.json!');
