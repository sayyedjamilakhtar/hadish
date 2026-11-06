import fs from 'fs';

const rawData = JSON.parse(fs.readFileSync('data/bukhari/book-14.json', 'utf8'));

rawData.title = "Witr Prayer";
rawData.arabicTitle = "كتاب الوتر";
rawData.hinglishTitle = "Witr Ki Namaz (Kitab-ul-Witr)";

const chaptersConfig = {
  1: {
    title: "What is said regarding the Witr prayer",
    arabicTitle: "باب مَا جَاءَ فِي الْوِتْرِ"
  },
  2: {
    title: "The timing and hours of the Witr prayer",
    arabicTitle: "باب سَاعَاتِ الْوِتْرِ",
    introArabic: "وَقَالَ أَبُو هُرَيْرَةَ: أَوْصَانِي النَّبِيُّ صلى الله عليه وسلم بِالْوِتْرِ قَبْلَ النَّوْمِ.",
    introEnglish: 'Abu Hurairah said: "The Prophet ﷺ advised me to offer the Witr prayer before sleeping."',
    introHinglish: 'Hazrat Abu Hurairah (رضي الله عنه) ne farmaya: "Nabi Kareem ﷺ ne mujhe wasiyat farmayi ke main sone se pehle Witr ki namaz ada kar liya karoon."'
  },
  3: {
    title: "The Prophet ﷺ used to wake his family up for the Witr prayer",
    arabicTitle: "باب إِيقَاظِ النَّبِيِّ صلى الله عليه وسلم أَهْلَهُ بِالْوِتْرِ"
  },
  4: {
    title: "To make Witr the last prayer at night",
    arabicTitle: "باب لِيَجْعَلْ آخِرَ صَلاَتِهِ وِتْرًا"
  },
  5: {
    title: "To offer the Witr prayer while riding on a mount or animal",
    arabicTitle: "باب الْوِتْرِ عَلَى الدَّابَّةِ"
  },
  6: {
    title: "Offering the Witr prayer while on a journey",
    arabicTitle: "باب الْوِتْرِ فِي السَّفَرِ"
  },
  7: {
    title: "Reciting Qunut before bowing and after bowing (Qunut-e-Nazila)",
    arabicTitle: "باب الْقُنُوتِ قَبْلَ الرُّكُوعِ وَبَعْدَهُ"
  }
};

rawData.chapters = rawData.chapters.map(c => {
  const conf = chaptersConfig[c.num];
  if (!conf) return c;
  return {
    ...c,
    title: conf.title,
    arabicTitle: conf.arabicTitle,
    ...(conf.introArabic ? { introArabic: conf.introArabic } : {}),
    ...(conf.introEnglish ? { introEnglish: conf.introEnglish } : {}),
    ...(conf.introHinglish ? { introHinglish: conf.introHinglish } : {})
  };
});

const b14Hadiths = {
  990: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Ek shakhs ne Rasoolullah ﷺ se raat ki namaz (Tahajjud / Qiyam-ul-Layl) ke tareeqe ke baare mein daryaft kiya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Raat ki namaz do do rakat karke hai (do rakat par salam phera jaye, phir do rakat padhi jaye). Phir jab tum mein se kisi ko subah (Fajr) hone ka andesha ho, to wo ek rakat padh le jo uski pehle padhi hui tamaam namazon ko Witr (taaq / odd number) bana degi."</li>
</ul>`,
    englishText: `<p>A man asked Allah's Messenger ﷺ concerning the manner of offering the night prayer (Tahajjud / Qiyam al-Layl):</p>
<ul>
  <li><strong>Allah's Messenger ﷺ replied:</strong> "The night prayer is offered two rak'at by two rak'at. Then if anyone among you fears the approaching dawn (Fajr), let him pray a single rak'a, making all the prayers he has previously offered an odd number (Witr)."</li>
</ul>`,
    summaryMessage: "Raat ki nafl namaz (Tahajjud) do do rakat karke padhna afzal hai. Aakhir mein ek rakat Witr padh lene se poori raat ki ibadat taaq adad par mukammal ho jati hai.",
    summaryMessageEnglish: "Night prayers (Tahajjud) are preferably offered in units of two rak'at. Concluding the night vigil with an odd-numbered Witr prayer gracefully seals all prior worship with divine harmony.",
    reference: "Sahih al-Bukhari 990",
    inBookRef: "Book 14, Hadith 1",
    uscMsaRef: "Vol. 2, Book 14, Hadith 1"
  },

  991: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Imam Nafi' ne bataya ke Hazrat Abdullah bin Umar (رضي الله عنهما) ka Witr padhne ka tareeqa ye tha:</p>
<ul>
  <li><strong>Do rakat aur aakhri rakat mein faasla:</strong> "Wo Witr ki pehli do rakat aur aakhri ek rakat ke darmiyan salam phairte the, yahan tak ke darmiyan mein agar unhein kisi zaroori kaam ka hukm dena hota to hukm de diya karte the, phir aakhri ek rakat ada farmate the."</li>
</ul>`,
    englishText: `<p>Nafi' reported concerning the practice of Abdullah bin Umar (may Allah be pleased with both of them):</p>
<ul>
  <li><strong>Taslim between the two units and the final unit:</strong> "He used to pronounce the Taslim between the first two rak'at and the final odd rak'a of Witr, to the extent that he would sometimes issue orders for household needs during that interval before standing for the final rak'a."</li>
</ul>`,
    summaryMessage: "Witr mein do rakat ke baad salam phair kar alag se ek rakat padhna Sahaba ki mutawatir sunnat se saabit hai, jo fiqh mein rukhsat aur sahulat ka sabab hai.",
    summaryMessageEnglish: "Separating the initial two rak'at of Witr with Taslim before offering the single concluding rak'a is an established practice among the Companions, reflecting scholarly breadth and flexibility.",
    reference: "Sahih al-Bukhari 991",
    inBookRef: "Book 14, Hadith 2",
    uscMsaRef: "Vol. 2, Book 14, Hadith 2"
  },

  992: {
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Abbas (may Allah be pleased with both of them):",
    hinglishText: `<p>Maine apni khala Hazrat Maymuna (رضي الله عنها) ke ghar raat guzari. Main bistar ke aadh mein soya jabke Rasoolullah ﷺ aur unki ahlia bistar ki lambai par soye. Rasoolullah ﷺ aadhi raat ya uske qareeb tak soye, phir bedar hue aur chehre se neend ke asraat ko saaf kiya:</p>
<ul>
  <li><strong>Tilawat aur wuzu:</strong> "Aap ﷺ ne Surah Aal-e-Imran ki aakhri das aayatein tilawat farayin, phir latki hui mashk ke paas jakar nihayat umdah wuzu farmaya aur namaz ke liye khade hue."</li>
  <li><strong>Rasoolullah ﷺ ki iqtida:</strong> "Maine bhi isi tarah kiya aur aapke baayein (left) janib khada ho gaya; aap ﷺ ne apna daayan haath mere sar par rakha aur mera kaan pakad kar mujhe ghumakar apne daayein (right) janib khada kar liya."</li>
  <li><strong>Tahajjud aur Witr:</strong> "Aap ﷺ ne do do rakat karke kul baarah rakat padhein, phir aakhir mein ek rakat Witr padhi. Phir lait gaye yahan tak ke mu'azzin aaya, to aapne uth kar do halki rakat (Fajr ki sunnatein) padhein aur bahar nikal kar Fajr ki farz namaz padhayi."</li>
</ul>`,
    englishText: `<p>I stayed overnight at the home of my maternal aunt, Maymuna (may Allah be pleased with her). I slept across the width of the mattress while Allah's Messenger ﷺ and his wife slept lengthwise. The Prophet ﷺ slept until midnight or shortly before it, then awoke and wiped the sleep from his face:</p>
<ul>
  <li><strong>Recitation and ablution:</strong> "He recited the concluding ten verses of Surah Aal-e-Imran, then proceeded to a suspended waterskin, performed a most thorough ablution, and stood in prayer."</li>
  <li><strong>Following the Prophet ﷺ:</strong> "I performed ablution likewise and stood at his left side; he placed his right hand upon my head, gently twisted my ear, and repositioned me to his right side."</li>
  <li><strong>Tahajjud and Witr:</strong> "He prayed two rak'at followed by two rak'at—six pairs in total (twelve rak'at)—and then concluded with one rak'a of Witr. He then rested until the Mu'adhin called, stood to pray the two light Sunnah rak'at of dawn, and exited to lead the Fajr prayer."</li>
</ul>`,
    summaryMessage: "Raat ko uth kar Surah Aal-e-Imran ki aakhri aayaton ka padhna, ba-wuzu Tahajjud ada karna aur aakhir mein Witr padhna azeem sunnat hai. Imam ke saath doosra namazi hamesha daayein janib barabar khada hota hai.",
    summaryMessageEnglish: "Reciting the final verses of Surah Aal-e-Imran upon awakening, performing meticulous wudu, offering night vigils in sets of two, and sealing with Witr encapsulates the complete nocturnal Sunnah. A single follower stands to the Imam's right.",
    reference: "Sahih al-Bukhari 992",
    inBookRef: "Book 14, Hadith 3",
    uscMsaRef: "Vol. 2, Book 14, Hadith 3"
  },

  993: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Nabi Kareem ﷺ ne raat ki namaz ke auqaat aur tareeqe ke baare mein irshad farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Raat ki namaz do do rakat karke hai. Phir jab tum mein se kisi ko subah-e-saadiq (Fajr) ka andesha ho to wo ek rakat padh le, jo uski pehle padhi hui tamaam namazon ko taaq (Witr) bana degi."</li>
</ul>`,
    englishText: `<p>The Prophet ﷺ gave definitive guidance regarding the manner and conclusion of the night prayer:</p>
<ul>
  <li><strong>Allah's Messenger ﷺ said:</strong> "The night prayer is offered two rak'at by two rak'at. Then if anyone of you senses the approaching dawn, let him pray a single rak'a, which will make all the prayers he previously offered an odd number (Witr)."</li>
</ul>`,
    summaryMessage: "Tahajjud ki namaz do do rakat karke padhna aur Fajr ka waqt aane se pehle ek rakat Witr se qiyam-ul-layl ko mukammal karna masnoon hai.",
    summaryMessageEnglish: "Tahajjud is systematically offered in pairs of two rak'at and sealed with a single odd rak'a before the break of dawn, ensuring spiritual symmetry.",
    reference: "Sahih al-Bukhari 993",
    inBookRef: "Book 14, Hadith 4",
    uscMsaRef: "Vol. 2, Book 14, Hadith 4"
  },

  994: {
    narrator: "Riwayat hai: Ummul Mo'mineen Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Ummul Mo'mineen Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Ummul Mo'mineen Sayyida Aisha (رضي الله عنها) ne Rasoolullah ﷺ ki shab-bedari (night prayer) ki tafseel bayaan farmayi:</p>
<ul>
  <li><strong>Gyarah rakat ka qayam:</strong> "Rasoolullah ﷺ raat ko kul gyarah (11) rakat padha karte the, yehi aapki raat ki namaz (Tahajjud o Witr) hoti thi."</li>
  <li><strong>Lamba sajda:</strong> "Aap ﷺ ka ek sajda itna taweel hota tha ke sar uthane se pehle tum mein se koi shakhs pachas (50) aayatein tilawat kar sakta tha."</li>
  <li><strong>Fajr ki sunnatein:</strong> "Phir aap ﷺ Fajr ki azaan se pehle do halki rakat (Fajr ki sunnat) ada farmate, phir apne daayein pehlu (right side) par let kar aaram farmate yahan tak ke mu'azzin namaz ki itteela dene ke liye tashreef lata."</li>
</ul>`,
    englishText: `<p>Ummul Mo'mineen Aisha (may Allah be pleased with her) detailed the night devotions of Allah's Messenger ﷺ:</p>
<ul>
  <li><strong>Offering eleven rak'at:</strong> "Allah's Messenger ﷺ used to offer eleven rak'at at night, which constituted his complete nocturnal prayer (Tahajjud and Witr)."</li>
  <li><strong>Lengthy prostrations:</strong> "His prostration was so extended that any of you could recite fifty Quranic verses before he raised his blessed head."</li>
  <li><strong>Sunnah of dawn:</strong> "Following this, he prayed two light rak'at prior to the Fajr obligatory prayer, and then reclined on his right side until the caller to prayer came to inform him."</li>
</ul>`,
    summaryMessage: "Nabi Kareem ﷺ ki aam maamool ki Tahajjud 11 rakat (8 Tahajjud + 3 Witr) thi. Namaz mein tawaalat aur sajde mein khoob khushu-o-khuzoo ikhtiyar karna roohani urooj ka ba'is hai.",
    summaryMessageEnglish: "The Prophet's ﷺ consistent night vigil comprised eleven rak'at (eight Tahajjud and three Witr). Extended prostrations, deep humility, and brief rest on the right side before Fajr represent sublime spiritual discipline.",
    reference: "Sahih al-Bukhari 994",
    inBookRef: "Book 14, Hadith 5",
    uscMsaRef: "Vol. 2, Book 14, Hadith 5"
  },

  995: {
    narrator: "Riwayat hai: Anas bin Sirin (رحمه الله) se:",
    narratorEnglish: "Narrated Anas bin Sirin (may Allah have mercy on him):",
    hinglishText: `<p>Maine Hazrat Abdullah bin Umar (رضي الله عنهما) se daryaft kiya: "Fajr ki farz namaz se pehle ki do rakat sunnat ke baare mein aapki kya raye hai, kya unhein taweel padha jaye?"</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Nabi Kareem ﷺ raat ko do do rakat karke namaz padhte the aur aakhir mein ek rakat Witr padha karte the. Aur aap ﷺ Fajr ki azaan sun kar do aisi halki rakat padhte the ke goya azaan ke alfaz abhi aapke kaano mein goonj rahe hon (yani bila-taweel mukhtasar padhte the)."</li>
</ul>`,
    englishText: `<p>I asked Abdullah bin Umar (may Allah be pleased with both of them): "What is your guidance regarding the two Sunnah rak'at before the obligatory Fajr prayer—should they be recited extensively?"</p>
<ul>
  <li><strong>Ibn Umar (may Allah be pleased with both of them) replied:</strong> "The Prophet ﷺ offered the night prayers in sets of two rak'at, concluding with one rak'a of Witr. And he offered two brief, light rak'at upon hearing the dawn call to prayer, as if the Adhan were still resounding in his ears."</li>
</ul>`,
    summaryMessage: "Fajr ki do sunnatein hamesha mukhtasar aur halki padhna masnoon hai, jabke raat ki Tahajjud ko khoob lamba aur itminan se padhna chahiye.",
    summaryMessageEnglish: "The two Sunnah rak'at of Fajr are intentionally kept brief and light, in deliberate contrast to the deep, elongated prostrations of the night vigil.",
    reference: "Sahih al-Bukhari 995",
    inBookRef: "Book 14, Hadith 6",
    uscMsaRef: "Vol. 2, Book 14, Hadith 6"
  },

  996: {
    narrator: "Riwayat hai: Ummul Mo'mineen Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Ummul Mo'mineen Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Ummul Mo'mineen Sayyida Aisha (رضي الله عنها) ne Witr ke mukhtalif auqaat bayaan farmaye:</p>
<ul>
  <li><strong>Witr ke auqaat:</strong> "Rasoolullah ﷺ ne raat ke har hisse mein Witr ada farmayi hai — raat ke ibtedai hisse mein (Isha ke foran baad), raat ke darmiyani hisse mein, aur aakhri hisse mein bhi."</li>
  <li><strong>Aakhri mamool:</strong> "Lekin aap ﷺ ki hayat-e-mubaraka ke aakhri daur ka mustaqil mamool ye tha ke aapka Witr hamesha sehar ke waqt (aakhri pehar) par mukammal hota tha."</li>
</ul>`,
    englishText: `<p>Ummul Mo'mineen Aisha (may Allah be pleased with her) illuminated the comprehensive timings of Witr prayer:</p>
<ul>
  <li><strong>Various hours of Witr:</strong> "Allah's Messenger ﷺ offered the Witr prayer at all different hours of the night—during the early portion (right after 'Isha), in the middle of the night, and in the latter part."</li>
  <li><strong>Final established practice:</strong> "However, towards the conclusion of his blessed life, his regular practice settled upon finishing his Witr during the pre-dawn hours of Sehar."</li>
</ul>`,
    summaryMessage: "Witr Isha ke baad se lekar subah-e-saadiq tak kisi bhi waqt padhi ja sakti hai. Jo shakhs aakhri pehar bedar hone ka itminan rakhta ho uske liye sehar ke waqt Witr padhna afzal tareen hai.",
    summaryMessageEnglish: "Witr is valid throughout the entire night from 'Isha until dawn. For those confident in waking during the last third of the night, concluding Witr just before dawn is the most meritorious.",
    reference: "Sahih al-Bukhari 996",
    inBookRef: "Book 14, Hadith 7",
    uscMsaRef: "Vol. 2, Book 14, Hadith 7"
  },

  997: {
    narrator: "Riwayat hai: Ummul Mo'mineen Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Ummul Mo'mineen Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Nabi Kareem ﷺ raat ko Tahajjud ki namaz ada farmate the jabke main aapke bistar par aadi leti hoti thi:</p>
<ul>
  <li><strong>Ahl-e-khana ko jagana:</strong> "Jab aap ﷺ Tahajjud mukammal karke sirf Witr padhne ka iraada farmate, to mujhe bedar farmate aur main bhi (uth kar) Witr ki namaz ada kar leti thi."</li>
</ul>`,
    englishText: `<p>The Prophet ﷺ used to offer his night prayer while I was sleeping across in his bed:</p>
<ul>
  <li><strong>Waking the household:</strong> "When he concluded Tahajjud and intended to offer Witr, he would gently awaken me, and I would offer my Witr prayer as well."</li>
</ul>`,
    summaryMessage: "Ghar walon ko ibadat aur Witr ke liye bedar karna sunnat-e-nabawi hai. Ek nek shohar aur sarbarah ka farz hai ke wo apne ahl-o-ayaal ki aakhirat aur namaz ki fikar kare.",
    summaryMessageEnglish: "Awakening family members to join in nocturnal prayers and Witr is an exemplary Sunnah. A righteous head of household actively fosters the spiritual growth and worship of his family.",
    reference: "Sahih al-Bukhari 997",
    inBookRef: "Book 14, Hadith 8",
    uscMsaRef: "Vol. 2, Book 14, Hadith 8"
  },

  998: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Nabi Kareem ﷺ ne raat ki ibadat ke ikhtetaam ke muta'alliq hukm farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Apni raat ki aakhri namaz ko Witr (taaq) banaya karo."</li>
</ul>`,
    englishText: `<p>The Prophet ﷺ issued an essential directive regarding the culmination of night worship:</p>
<ul>
  <li><strong>Allah's Messenger ﷺ said:</strong> "Make Witr your concluding prayer at night."</li>
</ul>`,
    summaryMessage: "Raat ki nafl ibadat ka ikhtetaam hamesha Witr par karna mustahab hai taake poore din aur raat ki namazein taaq adad par khatam hon.",
    summaryMessageEnglish: "It is strongly recommended to seal nocturnal voluntary prayers with Witr, so that the believer's worship across day and night concludes upon a divine odd count.",
    reference: "Sahih al-Bukhari 998",
    inBookRef: "Book 14, Hadith 9",
    uscMsaRef: "Vol. 2, Book 14, Hadith 9"
  },

  999: {
    narrator: "Riwayat hai: Sa'id bin Yasar (رحمه الله) se:",
    narratorEnglish: "Narrated Sa'id bin Yasar (may Allah have mercy on him):",
    hinglishText: `<p>Main Hazrat Abdullah bin Umar (رضي الله عنهما) ke saath Makkah ke safar par tha. Jab mujhe subah (fajr) ho jane ka andesha hua, to main apni sawari se utra aur zameen par khade hokar Witr ki namaz ada ki, phir sawari par baith kar unse ja mila:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne pucha:</strong> "Tum kahan reh gaye the?"</li>
  <li><strong>Maine arz kiya:</strong> "Mujhe subah hone ka darr hua to maine sawari se utar kar Witr padh li."</li>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Kya tumhare liye Rasoolullah ﷺ ki zaat mein behtareen namoona (uswah) maujood nahi hai?"</li>
  <li><strong>Maine kaha:</strong> "Khuda ki qasam, kyu nahi!"</li>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Rasoolullah ﷺ to apni sawari (oont) par sawaar rehte hue hi Witr ada farma liya karte the (sawari se utarne ki zaroorat nahi thi)."</li>
</ul>`,
    englishText: `<p>I was traveling to Mecca in the company of Abdullah bin Umar (may Allah be pleased with both of them). When I feared the break of dawn, I dismounted and offered the Witr prayer on the ground, then remounted and caught up with him:</p>
<ul>
  <li><strong>Ibn Umar (may Allah be pleased with both of them) asked:</strong> "Where have you been?"</li>
  <li><strong>I replied:</strong> "I feared the approach of dawn, so I dismounted to pray Witr."</li>
  <li><strong>Ibn Umar said:</strong> "Is there not for you in the Messenger of Allah an excellent role model (Uswah)?"</li>
  <li><strong>I answered:</strong> "By Allah, most certainly!"</li>
  <li><strong>Ibn Umar said:</strong> "Allah's Messenger ﷺ used to offer Witr while seated upon his riding mount (without needing to dismount)."</li>
</ul>`,
    summaryMessage: "Safar ke dauran Witr ki namaz chalte hue janwar ya sawari par isharon se padhna bila-karahat jaiz hai. Rasoolullah ﷺ ki sunnat har mushkil mein aasani ka ba'is hai.",
    summaryMessageEnglish: "During travel, offering the Witr prayer directly atop one's mount or vehicle using gestures is fully permissible without dismounting, manifesting the profound ease of the prophetic Sunnah.",
    reference: "Sahih al-Bukhari 999",
    inBookRef: "Book 14, Hadith 10",
    uscMsaRef: "Vol. 2, Book 14, Hadith 10"
  },

  1000: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Abdullah bin Umar (رضي الله عنهما) ne safar mein Rasoolullah ﷺ ki namaz ka tareeqa bayaan farmaya:</p>
<ul>
  <li><strong>Sawari par nafl namaz:</strong> "Nabi Kareem ﷺ safar mein apni sawari (Rahila) par sawaar hokar nafl namazein isharon se ada farmate the, khwah sawari ka rukh kisi bhi samt ho jaye — siwaye farz namazon ke (jinhein zameen par utar kar Qibla-rukh padhte the)."</li>
  <li><strong>Sawari par Witr:</strong> "Aur aap ﷺ apni sawari par hi Witr ki namaz bhi ada farma liya karte the."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (may Allah be pleased with both of them) described the travel prayer of Allah's Messenger ﷺ:</p>
<ul>
  <li><strong>Voluntary prayer on a mount:</strong> "The Prophet ﷺ used to offer voluntary night prayers atop his riding mount (Rahila) facing whichever direction it traveled, gesturing for bowing and prostrations—except for the obligatory prayers (which he dismounted to face the Qiblah for)."</li>
  <li><strong>Witr upon the mount:</strong> "And he regularly offered his Witr prayer atop his mount as well."</li>
</ul>`,
    summaryMessage: "Farz namaz ke liye qibla rukh hona aur zameen par khada hona shart hai, jabke nafl aur Witr namaz safar mein sawari par bila-takalluf kisi bhi rukh ada ki ja sakti hai.",
    summaryMessageEnglish: "While obligatory prayers require facing the Qiblah on solid ground, voluntary prayers and Witr during journeys may be freely offered atop mounts facing whatever path the journey takes.",
    reference: "Sahih al-Bukhari 1000",
    inBookRef: "Book 14, Hadith 11",
    uscMsaRef: "Vol. 2, Book 14, Hadith 11"
  },

  1001: {
    narrator: "Riwayat hai: Muhammad bin Sirin (رحمه الله) se:",
    narratorEnglish: "Narrated Muhammad bin Sirin (may Allah have mercy on him):",
    hinglishText: `<p>Hazrat Anas bin Malik (رضي الله عنه) se daryaft kiya gaya: "Kya Nabi Kareem ﷺ ne Fajr ki namaz mein Qunut (du'a-e-qunut) padha tha?"</p>
<ul>
  <li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> "Haan."</li>
  <li><strong>Pucha gaya:</strong> "Kya aap ﷺ ne ruku se pehle Qunut padha tha ya ruku ke baad?"</li>
  <li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> "Aap ﷺ ne ruku ke baad kuch muddat tak (ek maah tak mushkil halat mein Qunut-e-Nazila) padha tha."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (may Allah be pleased with him) was asked: "Did the Prophet ﷺ recite Qunut in the Fajr prayer?"</p>
<ul>
  <li><strong>Anas (may Allah be pleased with him) replied:</strong> "Yes."</li>
  <li><strong>He was asked:</strong> "Did he recite Qunut before bowing or after bowing?"</li>
  <li><strong>Anas answered:</strong> "He recited it after bowing for a short period (during an extraordinary emergency for one month as Qunut al-Nazila)."</li>
</ul>`,
    summaryMessage: "Jab musalmano par koi shadeed aafath ya dushman ka hamla aaye to Fajr ki namaz mein ruku ke baad khade hokar hath utha kar Qunut-e-Nazila padhna sunnat-e-nabawi se saabit hai.",
    summaryMessageEnglish: "Reciting Qunut al-Nazila after bowing in the Fajr prayer during times of severe calamity or crisis to seek divine protection is firmly established in the Sunnah.",
    reference: "Sahih al-Bukhari 1001",
    inBookRef: "Book 14, Hadith 12",
    uscMsaRef: "Vol. 2, Book 14, Hadith 12"
  },

  1002: {
    narrator: "Riwayat hai: Asim al-Ahwal (رحمه الله) se:",
    narratorEnglish: "Narrated Asim al-Ahwal (may Allah have mercy on him):",
    hinglishText: `<p>Maine Hazrat Anas bin Malik (رضي الله عنه) se namaz mein Qunut ke baare mein daryaft kiya:</p>
<ul>
  <li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> "Beshak Qunut padha gaya tha."</li>
  <li><strong>Maine pucha:</strong> "Ruku se pehle ya ruku ke baad?" Unhone farmaya: "Ruku se pehle."</li>
  <li><strong>Maine arz kiya:</strong> "Fulan shakhs ne mujhe aapke hawale se bataya ke aapne farmaya tha ruku ke baad?"</li>
  <li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> "Unhone ghalat samjha! Rasoolullah ﷺ ne ruku ke baad sirf ek maheene tak Qunut padha tha — jab aap ﷺ ne qariyon (huffaz-e-quran) ki lagbhag sattar (70) afraad par mushtamil jama'at ko Najd ke mushrikeen ki taraf dawat ke liye bheja tha jinhone dhoke se unhein shaheed kar diya; to aap ﷺ ne gham-o-ranj mein ek maah tak ruku ke baad un zaalimon par bad-du'a farmayi thi."</li>
</ul>`,
    englishText: `<p>I inquired from Anas bin Malik (may Allah be pleased with him) regarding the recitation of Qunut:</p>
<ul>
  <li><strong>Anas (may Allah be pleased with him) replied:</strong> "Indeed, Qunut was truly recited."</li>
  <li><strong>I asked:</strong> "Before bowing or after bowing?" He answered: "Before bowing."</li>
  <li><strong>I said:</strong> "A certain person informed me on your authority that it was after bowing?"</li>
  <li><strong>Anas said:</strong> "He was mistaken! Allah's Messenger ﷺ recited Qunut after bowing for only one month—when he had dispatched about seventy memorizers of the Quran (Al-Qurra) to the pagans under a peace treaty, who treacherously massacred them; whereupon the Prophet ﷺ supplicated against those murderers after bowing for a month."</li>
</ul>`,
    summaryMessage: "Aam halat mein Witr ka Qunut ruku se pehle padhna mashoor qaul hai, jabke kisi azeem musibat ya dhoke mein shaheed hone wale momineen ke badle mein ruku ke baad Qunut-e-Nazila padha gaya.",
    summaryMessageEnglish: "Under standard conditions, regular Qunut is recited before bowing, whereas Qunut al-Nazila following treacherous martyrdoms was invoked after bowing for one month.",
    reference: "Sahih al-Bukhari 1002",
    inBookRef: "Book 14, Hadith 13",
    uscMsaRef: "Vol. 2, Book 14, Hadith 13"
  },

  1003: {
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Anas bin Malik (رضي الله عنه) ne Bir-e-Ma'oona ke shaheedon par Nabi ﷺ ke gham ka zikr karte hue farmaya:</p>
<ul>
  <li><strong>Zaalim qabail par bad-du'a:</strong> "Nabi Kareem ﷺ ne ek maheene tak musalsal Fajr ki namaz mein Qunut-e-Nazila padha, jismein aap ﷺ ne dhoka dene wale qabail 'Ri'l' aur 'Dhakwan' par bad-du'a farmayi jinhone 70 sahaba qariyon ko be-daradi se shaheed kiya tha."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (may Allah be pleased with him) recounted the Prophet's ﷺ grief over the martyrs of Bi'r Ma'una:</p>
<ul>
  <li><strong>Supplication against treacherous aggressors:</strong> "The Prophet ﷺ recited Qunut al-Nazila continuously for an entire month during the Fajr prayer, invoking divine retribution upon the treacherous tribes of Ri'l and Dhakwan who brutally murdered seventy innocent Quranic reciters."</li>
</ul>`,
    summaryMessage: "Mazloom musalmano aur deen ke muhafizon par zulm karne wale sarkashon ke khilaf bad-du'a karna aur ijtemai dua mein unke shar se panah mangna shariat mein jaiz hai.",
    summaryMessageEnglish: "Invoking divine judgment against treacherous aggressors who massacre innocent believers and praying for the protection of the oppressed is fully sanctioned in Islamic law.",
    reference: "Sahih al-Bukhari 1003",
    inBookRef: "Book 14, Hadith 14",
    uscMsaRef: "Vol. 2, Book 14, Hadith 14"
  },

  1004: {
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Anas bin Malik (رضي الله عنه) ne Qunut-e-Nazila ke auqaat ke muta'alliq riwayat farmaya:</p>
<ul>
  <li><strong>Jahar wali namazon mein Qunut:</strong> "Nabi Kareem ﷺ ke daur mein shadeed aafath ke waqt Maghrib aur Fajr dono namazon mein Qunut (Qunut-e-Nazila) padha gaya tha."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (may Allah be pleased with him) reported concerning the occasions of Qunut al-Nazila:</p>
<ul>
  <li><strong>Qunut in audible prayers:</strong> "During periods of intense calamity, Qunut (Qunut al-Nazila) was invoked in both the Maghrib and Fajr congregational prayers."</li>
</ul>`,
    summaryMessage: "Mushkil halat mein na sirf Fajr balki Maghrib jaisi aawaz se padhi jane wali namazon mein bhi imamat ke dauran Qunut-e-Nazila padha ja sakta hai.",
    summaryMessageEnglish: "In extraordinary emergencies, Qunut al-Nazila may be invoked not only in Fajr but also in other audible congregational prayers such as Maghrib.",
    reference: "Sahih al-Bukhari 1004",
    inBookRef: "Book 14, Hadith 15",
    uscMsaRef: "Vol. 2, Book 14, Hadith 15"
  }
};

rawData.hadiths = rawData.hadiths.map(h => {
  const upd = b14Hadiths[h.globalNum];
  if (!upd) return h;
  return {
    ...h,
    narrator: upd.narrator,
    narratorEnglish: upd.narratorEnglish,
    hinglishText: upd.hinglishText,
    englishText: upd.englishText,
    summaryMessage: upd.summaryMessage,
    summaryMessageEnglish: upd.summaryMessageEnglish,
    reference: upd.reference,
    inBookRef: upd.inBookRef,
    uscMsaRef: upd.uscMsaRef
  };
});

fs.writeFileSync('data/bukhari/book-14.json', JSON.stringify(rawData, null, 2), 'utf8');
console.log('Successfully written complete Book 14 with all', rawData.hadiths.length, 'hadiths and', rawData.chapters.length, 'chapters.');

