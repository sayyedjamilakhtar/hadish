import fs from 'fs';

const completeBook12 = {
  bookNum: 12,
  title: "Fear Prayer",
  arabicTitle: "كتاب صلاة الخوف",
  hinglishTitle: "Khauf Mein Namaz (Salat-ul-Khauf)",
  chapters: [
    {
      num: 1,
      title: "The Salat-ul-Khauf (Prayer of Fear)",
      arabicTitle: "باب صَلاَةِ الْخَوْفِ",
      introArabic: "وَقَوْلِ اللَّهِ تَعَالَى: {وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَقْصُرُوا مِنَ الصَّلَاةِ إِنْ خِفْتُمْ أَنْ يَفْتِنَكُمُ الَّذِينَ كَفَرُوا إِنَّ الْكَافِرِينَ كَانُوا لَكُمْ عَدُوًّا مُبِينًا * وَإِذَا كُنْتَ فِيهِمْ فَأَقَمْتَ لَهُمُ الصَّلَاةَ فَلْتَقُمْ طَائِفَةٌ مِنْهُمْ مَعَكَ وَلْيَأْخُذُوا أَسْلِحَتَهُمْ فَإِذَا سَجَدُوا فَلْيَكُونُوا مِنْ وَرَائِكُمْ وَلْتَأْتِ طَائِفَةٌ أُخْرَى لَمْ يُصَلُّوا فَلْيُصَلُّوا مَعَكَ وَلْيَأْخُذُوا حِذْرَهُمْ وَأَسْلِحَتَهُمْ وَدَّ الَّذِينَ كَفَرُوا لَوْ تَغْفُلُونَ عَنْ أَسْلِحَتِكُمْ وَأَمْتِعَتِكُمْ فَيَمِيلُونَ عَلَيْكُمْ مَيْلَةً وَاحِدَةً وَلَا جُنَاحَ عَلَيْكُمْ إِنْ كَانَ بِكُمْ أَذًى مِنْ مَطَرٍ أَوْ كُنْتُمْ مَرْضَى أَنْ تَضَعُوا أَسْلِحَتَكُمْ وَخُذُوا حِذْرَكُمْ إِنَّ اللَّهَ أَعَدَّ لِلْكَافِرِينَ عَذَابًا مُهِينًا} [النساء: 101-102]",
      introEnglish: 'And the Statement of Allah تعالى: "And when you travel throughout the land, there is no blame upon you for shortening the prayer, if you fear that those who disbelieve may disrupt or attack you; indeed, the disbelievers are to you a clear enemy. And when you are among them and lead them in prayer, let a group of them stand with you and let them carry their weapons. And when they have prostrated, let them be behind you and have the other group come forward which has not yet prayed and let them pray with you, taking precaution and their arms. Those who disbelieve wish that you would neglect your weapons and your baggage so they could come down upon you in a single assault..." (Surah An-Nisa: 101-102)',
      introHinglish: 'Aur Allah Ta\'ala ka farman: "Aur jab tum zameen mein safar karo, to tum par koi gunaah nahi agar tum namaz qasr (mukhtasar / shorten) kar lo, agar tumhe khauf ho ke kafir tumhe aazmaish (hamle / fitna) mein daal denge, beshak kafir tumhare khule dushman hain. Aur jab aap (Aye Nabi ﷺ) unke darmiyan maujood hon aur unhe namaz padhayen, to chahiye ke unki ek jama\'at aapke saath khadi ho aur apne hathiyar saath rakhe; phir jab wo sajda kar lein to wo tumhare peeche chale jayen, aur doosri jama\'at aaye jisne abhi tak namaz nahi padhi, aur wo aapke saath namaz ada kare aur apni hifazat ke saamaan aur hathiyar saath rakhe..." (Surah An-Nisa: 101-102)',
      hadithNums: [942]
    },
    {
      num: 2,
      title: "The Salat-ul-Khauf while standing on foot or riding mounts",
      arabicTitle: "باب صَلاَةِ الْخَوْفِ رِجَالاً وَرُكْبَانًا رَاجِلٌ قَائِمٌ",
      hadithNums: [943]
    },
    {
      num: 3,
      title: "To guard one another during the Salat-ul-Khauf",
      arabicTitle: "باب يَحْرُسُ بَعْضُهُمْ بَعْضًا فِي صَلاَةِ الْخَوْفِ",
      hadithNums: [944]
    },
    {
      num: 4,
      title: "Prayer at the time of besieging forts and confronting the enemy",
      arabicTitle: "باب الصَّلاَةِ عِنْدَ مُنَاهَضَةِ الْحُصُونِ وَلِقَاءِ الْعَدُوِّ",
      introArabic: "وَقَالَ الْأَوْزَاعِيُّ: إِنْ كَانَ ظُهُورٌ وَفَتْحٌ لَا يَقْدِرُونَ عَلَى الصَّلَاةِ صَلَّوْا إِيمَاءً كُلُّ امْرِئٍ لِنَفْسِهِ، فَإِنْ لَمْ يَقْدِرُوا عَلَى الْإِيمَاءِ أَخَّرُوا الصَّلَاةَ حَتَّى يَنْكَشِفَ الْقِتَالُ أَوْ يَأْمَنُوا، فَيُصَلُّوا رَكْعَتَيْنِ، فَإِنْ لَمْ يَقْدِرُوا صَلَّوْا رَكْعَةً وَسَجْدَتَيْنِ، لَا يُجْزِئُهُمْ التَّكْبِيرُ وَيُؤَخِّرُونَهَا حَتَّى يَأْمَنُوا. وَبِهِ قَالَ مَكْحُولٌ. وَقَالَ أَنَسُ بْنُ مَالِكٍ: حَضَرْتُ عِنْدَ مُنَاهَضَةِ حِصْنِ تُسْتَرَ عِنْدَ إِضَاءَةِ الْفَجْرِ، وَاشْتَدَّ اشْتِعَالُ الْقِتَالِ فَلَمْ يَقْدِرُوا عَلَى الصَّلَاةِ، فَلَمْ نُصَلِّ إِلَّا بَعْدَ ارْتِفَاعِ النَّهَارِ، فَصَلَّيْنَاهَا وَنَحْنُ مَعَ أَبِي مُوسَى، فَفُتِحَ لَنَا. وَقَالَ أَنَسٌ: وَمَا يَسُرُّنِي بِتِلْكَ الصَّلَاةِ الدُّنْيَا وَمَا فِيهَا.",
      introEnglish: 'Al-Awza\'i said: "If victory is imminent and they cannot offer the prayer normally, everyone should pray by gestures (signs) individually. If they cannot even gesture, they should delay the prayer until the battle eases or they feel safe, then offer two rak\'at. If they cannot do that, they should offer one rak\'a and two prostrations; merely saying Allahu-Akbar is not sufficient for them, so they postpone it until they are safe." Makhul agreed with this. And Anas bin Malik (رضي الله عنه) said: "I was present during the siege of the fort of Tustar at dawn when the fighting was fiercest, and the Muslims were unable to pray Fajr until daylight had risen. We then prayed it led by Abu Musa al-Ash\'ari, and Allah granted us victory." Anas added: "I would not exchange that prayer for the entire world and everything in it!"',
      introHinglish: 'Imam Al-Awza\'i ne farmaya: "Agar fatah qareeb ho aur wo aam tareeqe se namaz na padh sakein, to har shakhs akele akele isharon (gestures) se namaz padh le. Agar isharon se bhi na padh sakein to namaz ko us waqt tak mu\'akhkhar (delay) kar dein jab tak ke jung thamm na jaye ya wo aman mein na aa jayen, phir do rak\'at ada karein. Aur Makhul ka bhi yehi qaul hai." Aur Anas bin Malik (رضي الله عنه) ne farmaya: "Main subah-e-saadiq ke waqt Tustar ke qil\'e ke muhaasre (siege) mein maujood tha aur ghamsan ki larai jaari thi, chunanche log namaz na padh sake. Phir humne din chadhe Abu Musa al-Ash\'ari ke peeche namaz ada ki aur Allah ne humein fatah naseeb farmayi." Anas (رضي الله عنه) ne mazeed farmaya: "Agar mujhe us namaz ke badle poori dunya aur uski tamaam daulat bhi mil jaye, to bhi mujhe itni khushi na hoti!"',
      hadithNums: [945]
    },
    {
      num: 5,
      title: "The prayer of the pursuer and the pursued, riding on mounts and by gestures",
      arabicTitle: "بَابُ صَلاَةِ الطَّالِبِ وَالْمَطْلُوبِ رَاكِبًا وَإِيمَاءً",
      introArabic: "وَقَالَ الْوَلِيدُ: ذَكَرْتُ لِلْأَوْزَاعِيِّ صَلَاةَ شُرَحْبِيلَ بْنِ السَّمْطِ وَأَصْحَابِهِ عَلَى ظَهْرِ الدَّوَابِّ، فَقَالَ: كَذَلِكَ كَانَ الْأَمْرُ عِنْدَنَا إِذَا خِيفَ فَوْتُ الصَّلَاةِ. وَاحْتَجَّ الْوَلِيدُ بِقَوْلِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «لَا يُصَلِّيَنَّ أَحَدٌ الْعَصْرَ إِلَّا فِي بَنِي قُرَيْظَةَ».",
      introEnglish: 'Al-Walid said: "I mentioned to Al-Awza\'i the prayer of Shurahbil bin As-Samt and his companions on the backs of their beasts, to which he said: \'That was our practice whenever we feared the prayer time would expire.\' Al-Walid cited as evidence the statement of the Prophet ﷺ: \'None of you should offer the \'Asr prayer except at Bani Quraiza.\'"',
      introHinglish: 'Al-Walid ne kaha: "Maine Al-Awza\'i se Shurahbil bin As-Samt aur unke sathiyon ki sawariyon ki pusht par namaz ka zikr kiya, to unhone farmaya: \'Hamare haan bhi aisi hi soorat hoti thi jab namaz ka waqt nikal jane ka andesha ho.\' Aur Al-Walid ne Nabi ﷺ ke is farman se daleel pakdi: \'Tum mein se koi shakhs Asr ki namaz na padhe magar Bani Quraiza pahunch kar.\'"',
      hadithNums: [946]
    },
    {
      num: 6,
      title: "Offering the Fajr prayer in early dawn darkness and praying during sudden attacks and battle",
      arabicTitle: "باب التَّبْكِيرِ وَالْغَلَسِ بِالصُّبْحِ وَالصَّلاَةِ عِنْدَ الإِغَارَةِ وَالْحَرْبِ",
      hadithNums: [947]
    }
  ],
  hadiths: [
    {
      id: 1,
      globalNum: 942,
      chapterNum: 1,
      narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
      narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
      arabicText: "حَدَّثَنَا أَبُو الْيَمَانِ، قَالَ أَخْبَرَنَا شُعَيْبٌ، عَنِ الزُّهْرِيِّ، قَالَ سَأَلْتُهُ هَلْ صَلَّى النَّبِيُّ صلى الله عليه وسلم يَعْنِي صَلاَةَ الْخَوْفِ قَالَ أَخْبَرَنِي سَالِمٌ أَنَّ عَبْدَ اللَّهِ بْنَ عُمَرَ ـ رضى الله عنهما ـ قَالَ غَزَوْتُ مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم قِبَلَ نَجْدٍ، فَوَازَيْنَا الْعَدُوَّ فَصَافَفْنَا لَهُمْ فَقَامَ رَسُولُ اللَّهِ صلى الله عليه وسلم يُصَلِّي لَنَا فَقَامَتْ طَائِفَةٌ مَعَهُ تُصَلِّي، وَأَقْبَلَتْ طَائِفَةٌ عَلَى الْعَدُوِّ وَرَكَعَ رَسُولُ اللَّهِ صلى الله عليه وسلم بِمَنْ مَعَهُ، وَسَجَدَ سَجْدَتَيْنِ، ثُمَّ انْصَرَفُوا مَكَانَ الطَّائِفَةِ الَّتِي لَمْ تُصَلِّ، فَجَاءُوا، فَرَكَعَ رَسُولُ اللَّهِ صلى الله عليه وسلم بِهِمْ رَكْعَةً، وَسَجَدَ سَجْدَتَيْنِ ثُمَّ سَلَّمَ، فَقَامَ كُلُّ وَاحِدٍ مِنْهُمْ فَرَكَعَ لِنَفْسِهِ رَكْعَةً وَسَجَدَ سَجْدَتَيْنِ‏.‏",
      hinglishText: `<p>Imam Az-Zuhri se pucha gaya: "Kya Nabi Kareem ﷺ ne kabhi Salat-ul-Khauf (khauf ki namaz / prayer of fear) ada farmayi thi?" Unhone bataya ke Salim ne unhe khabar di ke Abdullah bin Umar (رضي الله عنهما) ne farmaya:</p>
<p>"Maine Rasoolullah ﷺ ke saath Najd ki simt ek ghazwa (battle) mein shirkat ki. Hum dushman ke aamne-saamne aaye aur humne unke muqabil safein (military rows) banayin. Phir Rasoolullah ﷺ humein namaz padhane ke liye khade hue:</p>
<ul>
  <li><strong>Pehla giroh namaz ke liye khada hua:</strong> "Ek giroh (contingent) aapke saath namaz ada karne ke liye khada hua, jabke doosra giroh dushman ke samne dhaal ban kar hifazat ke liye dushman ke rukh khada raha."</li>
  <li><strong>Pehli rakat aur sajde:</strong> "Rasoolullah ﷺ ne apne saath khade giroh ko ek rakat ka ruku karwaya aur do sajde karwaye."</li>
  <li><strong>Pehra badalna (changing positions):</strong> "Phir wo namaz padhne wala giroh piche hat kar us doosre giroh ki jagah chala gaya jisne abhi namaz nahi padhi thi, aur doosra giroh namaz ke liye samne aaya."</li>
  <li><strong>Doosra giroh aur salam:</strong> "Rasoolullah ﷺ ne is doosre giroh ko bhi ek rakat padhayi aur do sajde karwaye, phir aap ﷺ ne salam phair kar apni namaz mukammal farmayi."</li>
  <li><strong>Akele akele baqi rakat mukammal karna:</strong> "Iske baad is doosre giroh ke har namazi ne uth kar akele akele apni baqi bachi hui ek rakat ka ruku kiya aur do sajde karke apni namaz mukammal kar li."</li>
</ul>`,
      englishText: `<p>Az-Zuhri was asked: "Did the Prophet ﷺ ever offer the Salat-ul-Khauf (Prayer of Fear)?" He replied that Salim informed him that Abdullah bin Umar (may Allah be pleased with both of them) said:</p>
<p>"I participated in a battle alongside Allah's Messenger ﷺ towards Najd. We faced the enemy and aligned ourselves in battle ranks. Then Allah's Messenger ﷺ stood up to lead us in prayer:</p>
<ul>
  <li><strong>The first group stood in prayer:</strong> "One group stood to pray behind him, while the other group stood facing the enemy to guard them."</li>
  <li><strong>First bowing and prostrations:</strong> "Allah's Messenger ﷺ bowed and performed two prostrations with the group that was with him."</li>
  <li><strong>Swapping positions:</strong> "Then that group withdrew to take the place of the group that had not yet prayed, and the second group came forward."</li>
  <li><strong>The second group and final taslim:</strong> "Allah's Messenger ﷺ led the second group in one rak'a, performed two prostrations, and then completed his prayer with Taslim (peace greetings)."</li>
  <li><strong>Completing the remaining rak'a individually:</strong> "Then each soldier of this second group stood up individually, bowed for one rak'a, performed two prostrations, and completed their prayer."</li>
</ul>`,
      summaryMessage: "Salat-ul-Khauf (khauf ki namaz) se saabit hota hai ke maidan-e-jung ya shadeed khatre ke halat mein bhi namaz maaf nahi hoti. Islam ibadat aur hifazat (vigilance & tactical security) dono ko baaham jodta hai — dushman ke samne hote hue bhi Allah ka zikr aur jama'at ka qayam qayam rakha gaya.",
      summaryMessageEnglish: "The Prayer of Fear demonstrates that even in the midst of extreme danger and battlefield warfare, prayer is never abandoned. Islam masterfully harmonizes spiritual worship with tactical vigilance, showing that communal protection and devotion proceed hand-in-hand.",
      reference: "Sahih al-Bukhari 942",
      inBookRef: "Book 12, Hadith 1",
      uscMsaRef: "Vol. 2, Book 12, Hadith 1"
    },
    {
      id: 2,
      globalNum: 943,
      chapterNum: 2,
      narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
      narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
      arabicText: "حَدَّثَنَا سَعِيدُ بْنُ يَحْيَى بْنِ سَعِيدٍ الْقُرَشِيُّ، قَالَ حَدَّثَنِي أَبِي قَالَ، حَدَّثَنَا ابْنُ جُرَيْجٍ، عَنْ مُوسَى بْنِ عُقْبَةَ، عَنْ نَافِعٍ، عَنِ ابْنِ عُمَرَ، نَحْوًا مِنْ قَوْلِ مُجَاهِدٍ إِذَا اخْتَلَطُوا قِيَامًا‏.‏ وَزَادَ ابْنُ عُمَرَ عَنِ النَّبِيِّ صلى الله عليه وسلم ‏ \"‏ وَإِنْ كَانُوا أَكْثَرَ مِنْ ذَلِكَ فَلْيُصَلُّوا قِيَامًا وَرُكْبَانًا ‏\"‏‏.‏",
      hinglishText: `<p>Nafi' ne Abdullah bin Umar (رضي الله عنهما) se Mujahid ke qaul ki misl riwayat kiya: "Jab maidan-e-jung mein dono lashkar aapas mein guthm-gutha ho jayen (extreme hand-to-hand engagement), to musalman khade khade namaz padh lein."</p>
<p>Aur Abdullah bin Umar (رضي الله عنهما) ne Nabi Kareem ﷺ se mazeed riwayat farmayi:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Aur agar dushman ki taadad aur dabao is se bhi zyada shadeed ho (ke safbandi ya ruku-sajda na ho sake), to log khade khade ya apni sawariyon (mounts / horses) par sawaar hokar (isharon se) namaz ada karein."</li>
</ul>`,
      englishText: `<p>Nafi' narrated from Abdullah bin Umar (may Allah be pleased with both of them) something similar to Mujahid's statement: "Whenever both armies clash and intermingle in battle, Muslims can pray while standing."</p>
<p>And Abdullah bin Umar (may Allah be pleased with both of them) added from the Prophet ﷺ:</p>
<ul>
  <li><strong>The Prophet ﷺ said:</strong> "And if the enemy's numbers and pressure are even greater than that, they should pray standing on foot or riding on their mounts (using gestures)."</li>
</ul>`,
      summaryMessage: "Shariat mein dushwari ke waqt aasani (rukhsat) ka zabardast usool hai. Jab jang is had tak ghamsan ho jaye ke safbandi ya ruku-sajda karna na-mumkin ho, to sawari par chalte hue ya paon par khade hokar isharon (gestures) se namaz padh lene ki ijazat hai taake namaz qaza na ho.",
      summaryMessageEnglish: "Islamic jurisprudence provides profound flexibility during extreme emergencies. When the intensity of battle prevents forming regular ranks or full bowing and prostration, one may pray on foot or horseback using gestures, ensuring the divine connection is never broken.",
      reference: "Sahih al-Bukhari 943",
      inBookRef: "Book 12, Hadith 2",
      uscMsaRef: "Vol. 2, Book 12, Hadith 2"
    },
    {
      id: 3,
      globalNum: 944,
      chapterNum: 3,
      narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
      narratorEnglish: "Narrated Abdullah bin Abbas (may Allah be pleased with both of them):",
      arabicText: "حَدَّثَنَا حَيْوَةُ بْنُ شُرَيْحٍ، قَالَ حَدَّثَنَا مُحَمَّدُ بْنُ حَرْبٍ، عَنِ الزُّبَيْدِيِّ، عَنِ الزُّهْرِيِّ، عَنْ عُبَيْدِ اللَّهِ بْنِ عَبْدِ اللَّهِ بْنِ عُتْبَةَ، عَنِ ابْنِ عَبَّاسٍ ـ رضى الله عنهما ـ قَالَ قَامَ النَّبِيُّ صلى الله عليه وسلم وَقَامَ النَّاسُ مَعَهُ، فَكَبَّرَ وَكَبَّرُوا مَعَهُ، وَرَكَعَ وَرَكَعَ نَاسٌ مِنْهُمْ، ثُمَّ سَجَدَ وَسَجَدُوا مَعَهُ، ثُمَّ قَامَ لِلثَّانِيَةِ فَقَامَ الَّذِينَ سَجَدُوا وَحَرَسُوا إِخْوَانَهُمْ، وَأَتَتِ الطَّائِفَةُ الأُخْرَى فَرَكَعُوا وَسَجَدُوا مَعَهُ، وَالنَّاسُ كُلُّهُمْ فِي صَلاَةٍ، وَلَكِنْ يَحْرُسُ بَعْضُهُمْ بَعْضًا‏.‏",
      hinglishText: `<p>Ek martaba Nabi Kareem ﷺ ne Salat-ul-Khauf (khauf ki namaz) ada farmayi aur Sahaba-e-Kiram aapke peeche khade hue:</p>
<ul>
  <li><strong>Takbeer-e-Tehrima:</strong> "Aap ﷺ ne Takbeer (Allahu Akbar) kahi aur tamaam logon ne aapke saath Takbeer kahi."</li>
  <li><strong>Pehli rakat ka ruku aur sajda:</strong> "Aap ﷺ ne ruku kiya aur logon mein se ek giroh ne aapke saath ruku kiya; phir aap ﷺ ne sajda kiya aur unhone bhi aapke saath do sajde kiye."</li>
  <li><strong>Pehra dena aur doosra giroh aana:</strong> "Phir aap ﷺ doosri rakat ke liye khade hue, to jinhone sajde kiye the wo khade rahe aur apne (musalman) bhaiyon ki nigrani aur pehre-daari (guarding) par taayenat ho gaye; jabke doosra giroh aaya aur unhone aapke saath ruku aur sajda ada kiya."</li>
  <li><strong>Ibadat aur hifazat ka ittehad:</strong> "Is dauran tamaam log dar-haqeeqat namaz hi ki halat mein the, lekin wo ek doosre ki hifazat aur pehra de rahe the."</li>
</ul>`,
      englishText: `<p>Once the Prophet ﷺ led the Salat-ul-Khauf (Prayer of Fear) and the companions stood behind him:</p>
<ul>
  <li><strong>Opening Takbir:</strong> "He pronounced the Takbir (Allahu Akbar) and all the people pronounced it along with him."</li>
  <li><strong>First bowing and prostration:</strong> "He bowed and one section of the people bowed with him; then he prostrated and they prostrated along with him."</li>
  <li><strong>Guarding and alternating groups:</strong> "Then he stood up for the second rak'a, whereupon those who had just prostrated stood to guard their brothers; then the second group came forward and bowed and prostrated with him."</li>
  <li><strong>Unison of worship and vigilance:</strong> "All the people were continually engaged in prayer, yet they took turns actively guarding one another."</li>
</ul>`,
      summaryMessage: "Mo'mineen ka aapas mein ek doosre ki pusht-panahi aur hifazat karna ibadat hi ka hissa hai. Salat-ul-Khauf mein jamat ke do hisse banakar ek doosre ka pehra dena aala darje ki military discipline, ittehad aur deen o jaan ki hifazat ka bemisaal sabaq deta hai.",
      summaryMessageEnglish: "Mutual defense and brotherhood among believers are treated as extensions of worship itself. Dividing the congregation to take turns between praying and guarding displays exemplary discipline, unity, and tactical responsibility.",
      reference: "Sahih al-Bukhari 944",
      inBookRef: "Book 12, Hadith 3",
      uscMsaRef: "Vol. 2, Book 12, Hadith 3"
    },
    {
      id: 4,
      globalNum: 945,
      chapterNum: 4,
      narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنه) se:",
      narratorEnglish: "Narrated Jabir bin Abdullah (may Allah be pleased with him):",
      arabicText: "حَدَّثَنَا يَحْيَى، قَالَ حَدَّثَنَا وَكِيعٌ، عَنْ عَلِيِّ بْنِ مُبَارَكٍ، عَنْ يَحْيَى بْنِ أَبِي كَثِيرٍ، عَنْ أَبِي سَلَمَةَ، عَنْ جَابِرِ بْنِ عَبْدِ اللَّهِ، قَالَ جَاءَ عُمَرُ يَوْمَ الْخَنْدَقِ، فَجَعَلَ يَسُبُّ كُفَّارَ قُرَيْشٍ وَيَقُولُ يَا رَسُولَ اللَّهِ مَا صَلَّيْتُ الْعَصْرَ حَتَّى كَادَتِ الشَّمْسُ أَنْ تَغِيبَ‏.‏ فَقَالَ النَّبِيُّ صلى الله عليه وسلم ‏ \"‏ وَأَنَا وَاللَّهِ مَا صَلَّيْتُهَا بَعْدُ ‏"‏‏.‏ قَالَ فَنَزَلَ إِلَى بُطْحَانَ فَتَوَضَّأَ، وَصَلَّى الْعَصْرَ بَعْدَ مَا غَابَتِ الشَّمْسُ، ثُمَّ صَلَّى الْمَغْرِبَ بَعْدَهَا‏.‏",
      hinglishText: `<p>Ghazwa-e-Khandaq (Battle of the Trench) ke din Umar bin Khattab (رضي الله عنه) dushman par teeron ki shadeed larai ke baad tashreef laye. Wo kuffar-e-Quraish ko bura bhala keh rahe the aur arz karne lage:</p>
<ul>
  <li><strong>Umar (رضي الله عنه) ne arz kiya:</strong> "Ya Rasoolullah! Khuda ki qasam, main Asr ki namaz nahi padh saka yahan tak ke suraj ghuroob hone ke qareeb pahunch gaya!"</li>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Wallah! Maine bhi abhi tak Asr ki namaz nahi padhi hai."</li>
</ul>
<p>Phir Rasoolullah ﷺ 'Buthan' (Madina ki ek waadi) ki taraf tashreef le gaye, wahan wuzu farmaya aur suraj doobne ke baad pehle Asr ki namaz qaza ada farmayi, aur uske baad Maghrib ki namaz ada ki.</p>`,
      englishText: `<p>On the day of the Battle of Khandaq (Trench), Umar bin Al-Khattab (may Allah be pleased with him) arrived after heavy combat, fiercely criticizing the disbelievers of Quraish, and said:</p>
<ul>
  <li><strong>Umar (may Allah be pleased with him) said:</strong> "O Messenger of Allah! By Allah, I could not offer the 'Asr prayer until the sun was almost setting!"</li>
  <li><strong>The Prophet ﷺ replied:</strong> "By Allah! I too have not yet offered it."</li>
</ul>
<p>The Prophet ﷺ then went down to the valley of Buthan, performed ablution, and offered the 'Asr prayer after sunset, followed immediately by the Maghrib prayer.</p>`,
      summaryMessage: "Agar kisi shadeed uzr (jaise dushman se jaan-leva muqabila) ki wajah se namaz apne waqt par na padhi ja sake, to use foran qaza karke tartib (sequence: pehle Asr phir Maghrib) ke saath ada karna chahiye. Sath hi ye hadith Sahaba ke dilon mein namaz ki be-panah azmat ko zaahir karti hai.",
      summaryMessageEnglish: "When extreme and unavoidable perils (such as an intense siege) force a delay past a prayer's prescribed time, it must be offered as missed prayer (Qada) in chronological sequence ('Asr before Maghrib). It vividly portrays the immense sanctity of prayer in the hearts of the Companions.",
      reference: "Sahih al-Bukhari 945",
      inBookRef: "Book 12, Hadith 4",
      uscMsaRef: "Vol. 2, Book 12, Hadith 4"
    },
    {
      id: 5,
      globalNum: 946,
      chapterNum: 5,
      narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
      narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
      arabicText: "حَدَّثَنَا عَبْدُ اللَّهِ بْنُ مُحَمَّدِ بْنِ أَسْمَاءَ، قَالَ حَدَّثَنَا جُوَيْرِيَةُ، عَنْ نَافِعٍ، عَنِ ابْنِ عُمَرَ، قَالَ قَالَ النَّبِيُّ صلى الله عليه وسلم لَنَا لَمَّا رَجَعَ مِنَ الأَحْزَابِ ‏ \"‏ لاَ يُصَلِّيَنَّ أَحَدٌ الْعَصْرَ إِلاَّ فِي بَنِي قُرَيْظَةَ ‏\"‏‏.‏ فَأَدْرَكَ بَعْضُهُمُ الْعَصْرَ فِي الطَّرِيقِ فَقَالَ بَعْضُهُمْ لاَ نُصَلِّي حَتَّى نَأْتِيَهَا، وَقَالَ بَعْضُهُمْ بَلْ نُصَلِّي لَمْ يُرَدْ مِنَّا ذَلِكَ‏.‏ فَذُكِرَ لِلنَّبِيِّ صلى الله عليه وسلم فَلَمْ يُعَنِّفْ وَاحِدًا مِنْهُمْ‏.‏",
      hinglishText: `<p>Jab Nabi Kareem ﷺ Ghazwa-e-Ahzab (Khandaq) se wapas laute, to aapne hum se farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne hukm farmaya:</strong> "Tum mein se koi shakhs Asr ki namaz na padhe magar Bani Quraiza pahunch kar."</li>
</ul>
<p>Raaste mein chalte hue baaz Sahaba ke liye Asr ka aakhri waqt ho gaya, to unke darmiyan do rayein (views) qaayam huin:</p>
<ul>
  <li><strong>Pehla giroh (zahiri lafz par amal karne wale):</strong> "Unhone kaha: 'Hum us waqt tak namaz nahi padhenge jab tak ke wahan (Bani Quraiza) na pahunch jayen, kyunki Nabi ﷺ ka saaf farman yehi hai.'"</li>
  <li><strong>Doosra giroh (maqsad-e-hukm par amal karne wale):</strong> "Unhone kaha: 'Balki hum yahin raaste mein namaz padhenge, kyunki Nabi ﷺ ka maqsad humein namaz qaza karwana nahi tha, balki jaldi safar teh karne par ubhaarna tha.'"</li>
</ul>
<p>Jab is baat ka zikr Nabi Kareem ﷺ ke samne kiya gaya, to aap ﷺ ne dono girohon mein se kisi par bhi koi narazgi ya daant-dapat (reproach) nahi farmayi.</p>`,
      englishText: `<p>When the Prophet ﷺ returned from the Battle of Al-Ahzab (the Confederates), he commanded us:</p>
<ul>
  <li><strong>Allah's Messenger ﷺ commanded:</strong> "None of you should offer the 'Asr prayer except at Bani Quraiza."</li>
</ul>
<p>The time for the 'Asr prayer became due while some of them were still on the journey, leading to two interpretations:</p>
<ul>
  <li><strong>The first group (literal adherence):</strong> "Some said: 'We shall not pray until we reach Bani Quraiza, as the Prophet ﷺ specifically ordered us.'"</li>
  <li><strong>The second group (purpose-oriented adherence):</strong> "Others said: 'Rather, we will pray here on the road, for the Prophet ﷺ did not intend for us to miss the prayer, but only urged us to hasten.'"</li>
</ul>
<p>When this matter was reported to the Prophet ﷺ, he did not blame or reprimand either of the two groups.</p>`,
      summaryMessage: "Ye Hadith Islami fiqh aur ijtihad (legal interpretation) ka azeem tareen sutoon hai. Neki aur ikhlas ki niyat se agar do musalman kisi shar'i hukm ke mafhoom ko samajhne mein ikhtilaf karein — ek zahiri alfaaz par chale aur doosra maqsad-e-shariat par — to dono qabil-e-ehtiram hain aur kisi par tanz ya malamat nahi karni chahiye.",
      summaryMessageEnglish: "This hadith forms a monumental pillar of Islamic jurisprudence (Ijtihad). When sincere believers differ in understanding a directive—one following the literal wording and the other prioritizing legislative intent—both viewpoints are respected, fostering scholarly tolerance without condemnation.",
      reference: "Sahih al-Bukhari 946",
      inBookRef: "Book 12, Hadith 5",
      uscMsaRef: "Vol. 2, Book 12, Hadith 5"
    },
    {
      id: 6,
      globalNum: 947,
      chapterNum: 6,
      narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
      narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
      arabicText: "حَدَّثَنَا مُسَدَّدٌ، قَالَ حَدَّثَنَا حَمَّادٌ، عَنْ عَبْدِ الْعَزِيزِ بْنِ صُهَيْبٍ، وَثَابِتٍ الْبُنَانِيِّ، عَنْ أَنَسِ بْنِ مَالِكٍ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم صَلَّى الصُّبْحَ بِغَلَسٍ ثُمَّ رَكِبَ فَقَالَ ‏ \"‏ اللَّهُ أَكْبَرُ خَرِبَتْ خَيْبَرُ، إِنَّا إِذَا نَزَلْنَا بِسَاحَةِ قَوْمٍ فَسَاءَ صَبَاحُ الْمُنْذَرِينَ ‏\"‏‏.‏ فَخَرَجُوا يَسْعَوْنَ فِي السِّكَكِ وَيَقُولُونَ مُحَمَّدٌ وَالْخَمِيسُ ـ قَالَ وَالْخَمِيسُ الْجَيْشُ ـ فَظَهَرَ عَلَيْهِمْ رَسُولُ اللَّهِ صلى الله عليه وسلم فَقَتَلَ الْمُقَاتِلَةَ وَسَبَى الذَّرَارِيَّ، فَصَارَتْ صَفِيَّةُ لِدِحْيَةَ الْكَلْبِيِّ، وَصَارَتْ لِرَسُولِ اللَّهِ صلى الله عليه وسلم ثُمَّ تَزَوَّجَهَا وَجَعَلَ صَدَاقَهَا عِتْقَهَا‏.‏ فَقَالَ عَبْدُ الْعَزِيزِ لِثَابِتٍ يَا أَبَا مُحَمَّدٍ، أَنْتَ سَأَلْتَ أَنَسًا مَا أَمْهَرَهَا قَالَ أَمْهَرَهَا نَفْسَهَا‏.‏ فَتَبَسَّمَ‏.‏",
      hinglishText: `<p>Rasoolullah ﷺ ne subah ki namaz Fajr ghalas (subah-e-saadiq ke shuruati andhere) mein ada farmayi, phir sawari par sawaar hue aur farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne buland aawaz se farmaya:</strong> "Allahu Akbar! Khaibar barbad hua! Beshak jab hum kisi qaum ke aangan mein utarte hain, to aagah kiye gaye dushmanon ki subah nihayat buri hoti hai!"</li>
</ul>
<p>Khaibar ke log raste aur galiyon mein daudte hue nikal pade aur chilla kar kehne lage: "Muhammad aur unka lashkar (Al-Khamees / 5 hisson par mushtamil fauj) aa gaya!"</p>
<p>Pas Rasoolullah ﷺ un par ghalib aa gaye; muqabila karne wale jangjoo maare gaye aur khandan o aulaad ko qaidi banaya gaya. Hazrat Safiyya (رضي الله عنها) pehle Dihya Al-Kalbi ke hisse mein aayin, phir wo Rasoolullah ﷺ ki khidmat mein aayin. Aap ﷺ ne unhe azaad farmakar unse nikah kiya aur unki azaadi hi ko unka mahr (dower) muqarrar farmaya.</p>
<ul>
  <li><strong>Abdul Aziz ne Sabit se pucha:</strong> "Aye Abu Muhammad! Kya aapne Anas (رضي الله عنه) se pucha tha ke Nabi ﷺ ne unhe kya mahr ata kiya tha?"</li>
  <li><strong>Sabit ne muskura kar farmaya:</strong> "Aap ﷺ ne unki apni zaat ko (unhe azaadi ata karke) unka mahr banaya."</li>
</ul>`,
      englishText: `<p>Allah's Messenger ﷺ offered the Fajr prayer in early dawn darkness (Ghalas), then mounted his ride and proclaimed:</p>
<ul>
  <li><strong>Allah's Messenger ﷺ proclaimed:</strong> "Allahu Akbar! Khaibar is ruined! Indeed, whenever we descend upon the open square of a hostile people, terrible is the morning of those who were warned!"</li>
</ul>
<p>The inhabitants of Khaibar came rushing into the streets shouting: "Muhammad and the army (Al-Khamees) have arrived!"</p>
<p>Allah's Messenger ﷺ overwhelmed them by victory; the combatants were subdued, and women and children were taken captive. Sayyida Safiyya (may Allah be pleased with her) first fell to the lot of Dihya Al-Kalbi, then she was brought to Allah's Messenger ﷺ. The Prophet ﷺ emancipated her, married her, and declared her liberation to be her mahr (dower).</p>
<ul>
  <li><strong>Abdul Aziz asked Thabit:</strong> "O Abu Muhammad, did you ask Anas what mahr the Prophet ﷺ gave her?"</li>
  <li><strong>Thabit smiled and replied:</strong> "He made her own self (by granting her freedom) her mahr."</li>
</ul>`,
      summaryMessage: "Badi mohim ya dushman se muqabile se qabal subah ke awwal waqt mein namaz ada karke Allah se madad o nusrat talab karni chahiye. Mazeed ye ke Rasoolullah ﷺ ne Sayyida Safiyya (رضي الله عنها) ko azaad karke unhe Ummul Mo'mineen ka buland maqaam ata farmaya, jo ghulami ke khatme aur aurat ki hurmat o izzat ka azeem tareen roohani dars hai.",
      summaryMessageEnglish: "Commencing momentous challenges with dawn prayer grounds all undertakings in divine reliance. Furthermore, the Prophet's ﷺ marriage to Sayyida Safiyya (may Allah be pleased with her)—making her freedom her bridal gift—manifests profound compassion, liberation from bondage, and highest dignity for women.",
      reference: "Sahih al-Bukhari 947",
      inBookRef: "Book 12, Hadith 6",
      uscMsaRef: "Vol. 2, Book 12, Hadith 6"
    }
  ]
};

fs.writeFileSync('data/bukhari/book-12.json', JSON.stringify(completeBook12, null, 2), 'utf8');
console.log('Successfully written complete Book 12 data with', completeBook12.hadiths.length, 'hadiths and', completeBook12.chapters.length, 'chapters.');

