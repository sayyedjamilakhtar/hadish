import fs from "fs";
import path from "path";

// 8 Canonical Thematic Chapters for Sahih Muslim Book 2: Kitab Al-Taharah
const BOOK_2_CHAPTERS = [
  {
    num: 1,
    title: "The Virtue of Purification and the Obligation of Wudu for Prayer",
    arabicTitle: "باب فَضْلِ الطَّهَارَةِ وَوُجُوبِ الْوُضُوءِ لِلصَّلاَةِ",
    hinglishTitle: "Paaki Aur Wazu Ki Fazilat Aur Namaz Ke Liye Taharah Ka Wujoob",
    hadithNums: [1, 2, 3, 4]
  },
  {
    num: 2,
    title: "The Description of Perfect Wudu and Expiation of Sins with Water Drops",
    arabicTitle: "باب صِفَةِ الْوُضُوءِ وَكَمَالِهِ وَخُرُوجِ الْخَطَايَا مَعَ الْقَطْرِ",
    hinglishTitle: "Sunnat Tareeqa-e-Wazu Aur Wazu Ke Qatron Ke Saath Gunaahon Ki Bakhshish",
    hadithNums: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  },
  {
    num: 3,
    title: "Perfecting Wudu, Radiant Marks on Judgment Day, and Saving Heels from the Fire",
    arabicTitle: "باب إِسْبَاغِ الْوُضُوءِ وَتَحْلِيَةِ الْغُرِّ الْمُحَجَّلِينَ وَوَيْلٌ لِلأَعْقَابِ مِنَ النَّارِ",
    hinglishTitle: "Kaamil Wazu, Qayamat Ke Din Wazu Ka Noor Aur Paon Ki Aediyon Ki Hifazat",
    hadithNums: Array.from({ length: 35 }, (_, i) => i + 21) // 21 to 55
  },
  {
    num: 4,
    title: "The Merit of Miswak and Natural Hygienic Traditions (Fitrah)",
    arabicTitle: "باب السِّوَاكِ وَخِصَالِ الْفِطْرَةِ",
    hinglishTitle: "Miswak Ki Fazilat Aur Sunan-e-Fitrah (Khatna, Naakhoon Kaatna Aur Moochein Tarashna)",
    hadithNums: Array.from({ length: 20 }, (_, i) => i + 56) // 56 to 75
  },
  {
    num: 5,
    title: "Etiquettes of the Lavatory, Respecting the Qiblah, and Istinja",
    arabicTitle: "باب آدَابِ قَضَاءِ الْحَاجَةِ وَالاسْتِنْجَاءِ بِالْمَاءِ وَالأَحْجَارِ",
    hinglishTitle: "Baitul Khala (Toilet) Ke Adaab, Qiblah Ka Ahtiraam Aur Istinja Ka Tareeqa",
    hadithNums: Array.from({ length: 20 }, (_, i) => i + 76) // 76 to 95
  },
  {
    num: 6,
    title: "Rulings on Wiping over Leather Socks (Khuffain) and Turbans",
    arabicTitle: "باب الْمَسْحِ عَلَى الْخُفَّيْنِ وَالْعِمَامَةِ",
    hinglishTitle: "Khuffain (Chamde Ke Mauzon) Aur Imama Par Masah Karne Ke Shar'ee Ahkaam",
    hadithNums: Array.from({ length: 20 }, (_, i) => i + 96) // 96 to 115
  },
  {
    num: 7,
    title: "Purification of Vessels Licked by Dogs and Prohibition of Urinating in Stagnant Water",
    arabicTitle: "باب طَهَارَةِ الإِنَاءِ إِذَا وَلَغَ فِيهِ الْكَلْبُ وَالنَّهْيِ عَنِ الْبَوْلِ فِي الْمَاءِ الرَّاكِدِ",
    hinglishTitle: "Kutte Ke Jhoote Bartan Ko Paak Karna Aur Thehre Hue Paani Mein Peshab Ki Mumani'at",
    hadithNums: Array.from({ length: 10 }, (_, i) => i + 116) // 116 to 125
  },
  {
    num: 8,
    title: "Cleansing Impurities, The Bedouin in the Mosque, and Rulings on Infants' Urine",
    arabicTitle: "باب حُكْمِ بَوْلِ الأَعْرَابِيِّ فِي الْمَسْجِدِ وَغَسْلِ النَّجَاسَاتِ",
    hinglishTitle: "Dehati Ka Masjid Mein Peshab, Najasat Ko Dhona Aur Bachon Ke Peshab Ke Ahkaam",
    hadithNums: Array.from({ length: 19 }, (_, i) => i + 126) // 126 to 144
  }
];

// Helper to determine chapter number for an in-book hadith ID
function getChapterNum(id) {
  for (const ch of BOOK_2_CHAPTERS) {
    if (ch.hadithNums.includes(id)) return ch.num;
  }
  return 1;
}

// Landmark handcrafted translations for key traditions in Book 2
export const curatedBook2Hadiths = {
  1: {
    narrator: "Riwayat hai: Hazrat Abu Malik Al-Ash'ari (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Malik al-Ash'ari (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Malik Al-Ash'ari (رضي الله عنه) riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Paakeezgi Ka Darja:</strong> "Paakeezgi (Taharah / Cleanliness) aadha Imaan hai."</li>
  <li><strong>Alhamdulillah Ki Fazilat:</strong> "'Alhamdulillah' kehna aamaal ke tarazu (divine scale of deeds) ko nekiyon se bhar deta hai."</li>
  <li><strong>SubhanAllah Aur Alhamdulillah:</strong> "'SubhanAllah' aur 'Alhamdulillah' kehna zameen aur aasmaan ke darmiyan ki tamam wus'at (space) ko sawab se bhar deta hai."</li>
  <li><strong>Namaz, Sadqa Aur Sabr:</strong> "Namaz roohani noor hai, sadqa imaan ki pukhta daleel (proof) hai, aur sabr roshan rasta (radiant light) hai."</li>
  <li><strong>Quran-e-Majeed Ka Kirdar:</strong> "Quran-e-Kareem tumhare haq mein hujjat (gawah) hai ya tumhare khilaaf hujjat banega."</li>
  <li><strong>Insaan Ka Rozana Ka Sauda:</strong> "Har insaan subah saware nikal kar apne nafs ka sauda karta hai — phir ya toh use (Allah ki ita'at se) azaad kara leta hai, ya (gunaahon mein mubtila karke) tabaah-o-barbaad kar deta hai."</li>
</ul>`,
    englishText: `<p>Abu Malik al-Ash'ari reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Cleanliness is Half of Faith:</strong> "Purity and cleanliness (Taharah) is half of faith (Iman)."</li>
  <li><strong>The Scale of Deeds:</strong> "'Al-Hamdu Lillah' (All praise is due to Allah) fills the divine scale of good deeds."</li>
  <li><strong>Vastness of Praise:</strong> "'Subhan-Allah' (Glory be to Allah) and 'Al-Hamdu Lillah' fill the vast expanse between the heavens and the earth."</li>
  <li><strong>Prayer, Charity, and Patience:</strong> "Prayer (Salat) is radiant illumination, charity (Sadaqah) is definitive proof of faith, and patience (Sabr) is a shining light."</li>
  <li><strong>The Holy Qur'an:</strong> "The Holy Qur'an is an unshakeable testimony either on your behalf or against you."</li>
  <li><strong>The Daily Choice:</strong> "Every human being departs in the morning to trade their soul — either freeing it through divine obedience, or destroying it through heedlessness."</li>
</ul>`,
    summaryMessage: "Taharah (jismaani aur roohani paaki) Imaan ki ahem tareen buniyaad hai. Zikrullah, namaz, sadqa aur sabr insaan ke aamaal ko noorani banate hain aur aakhirat mein nijat ka zariya bante hain.",
    summaryMessageEnglish: "Physical and spiritual purification forms the foundation of true faith. Continuous remembrance of Allah, regular prayer, charitable giving, and patient perseverance elevate the believer and secure salvation."
  },

  2: {
    narrator: "Riwayat hai: Hazrat Mus'ab bin Sa'd (رحمة الله عليه) se:",
    narratorEnglish: "Narrated Mus'ab bin Sa'd:",
    hinglishText: `<p>Mus'ab bin Sa'd bayaan karte hain ke Hazrat 'Abdullah bin 'Umar (رضي الله عنهما) Ibn 'Amir ki bimaar-pursi (khabar-geeri) ke liye gaye jab woh bimaar the. Ibn 'Amir ne arz kiya: "Aye Ibn 'Umar! Kya aap mere liye Allah se dua nahi karenge?"</p>
<ul>
  <li><strong>Hazrat Ibn 'Umar (رضي الله عنهما) ne farmaya:</strong> "Maine Allah ke Rasool (ﷺ) ko farmaate hue suna hai:"</li>
  <li><strong>Wazu Ke Baghair Namaz:</strong> "Baghair paaki (Taharah / Wazu) ke koi namaz qubool nahi hoti."</li>
  <li><strong>Haraam Maal Ka Sadqa:</strong> "Aur haraam ya khayanat ke maal (ghulul / stolen property) se diya gaya koi sadqa qubool nahi hota."</li>
  <li><strong>Ibn 'Amir Ko Naseehat:</strong> "Aur tum toh Basra ke governor (haakim) the (isliye pehle logon ke maali huqooq ada karo taake tumhari dua qubool ho)."</li>
</ul>`,
    englishText: `<p>Mus'ab bin Sa'd reported: 'Abdullah bin 'Umar came to visit Ibn 'Amir when he was ill. Ibn 'Amir pleaded: "O Ibn 'Umar! Will you not supplicate to Allah for my recovery?"</p>
<ul>
  <li><strong>'Abdullah bin 'Umar replied:</strong> "I heard the Messenger of Allah (ﷺ) say:"</li>
  <li><strong>Prayer Requires Purity:</strong> "'No prayer is accepted without purification (Wudu).'"</li>
  <li><strong>Charity Requires Halal Wealth:</strong> "'And no charity is accepted that derives from stolen spoils or ill-gotten wealth (Ghulul).'"</li>
  <li><strong>Admonition to Leaders:</strong> "'And remember that you served as the governor of Basra (so rectify people's rights before expecting prayers to be answered).'"</li>
</ul>`,
    summaryMessage: "Allah Ta'ala paak hai aur sirf paak aamaal qubool farmata hai — na namaz wazu ke baghair qubool hoti hai aur na sadqa haraam ya khayanat ke maal se.",
    summaryMessageEnglish: "Allah is Pure and accepts only that which is pure: prayer remains void without ritual purification, and charity is rejected when sourced from illicit earnings."
  },

  3: {
    narrator: "Riwayat hai: Sahaba Karam (رضي الله عنهم) se:",
    narratorEnglish: "Narrated by the Companions (may Allah be pleased with them):",
    hinglishText: `<p>Shu'ba, Za'ida aur Isra'il ne Simak bin Harb ke waaste se Rasoolullah (ﷺ) se yahi azeem hadith riwayat ki hai:</p>
<ul>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "Baghair paaki ke koi namaz qubool nahi hoti aur haraam maal ka sadqa Allah ki bargah mein rad kar diya jata hai."</li>
</ul>`,
    englishText: `<p>A similar narration is transmitted through multiple authentic chains back to the Messenger of Allah (ﷺ):</p>
<ul>
  <li><strong>Prophetic Guidance:</strong> "No prayer is accepted without ritual purity, and no charity is accepted from ill-gotten wealth."</li>
</ul>`,
    summaryMessage: "Yeh hadith deen-e-Islam ke bunyadi qanoon ki taeed karti hai: Ibadat ke liye jism aur libas ki paaki, aur maaliat ke liye halal rizq shart-e-awwal hai.",
    summaryMessageEnglish: "This corroboration reinforces the foundational Islamic principle: worship demands ritual purity, while charity demands legally earned, wholesome sustenance."
  },

  4: {
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hammam bin Munabbih bayaan karte hain ke Hazrat Abu Huraira (رضي الله عنه) ne Rasoolullah (ﷺ) ke kayi farameen humein sunaye, jinme se ek yeh tha:</p>
<ul>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Jab tum mein se kisi ka wazu toot jaye (be-wazu ho jaye), toh uski namaz qubool nahi hoti jab tak ke woh dobara naya wazu na kar le."</li>
</ul>`,
    englishText: `<p>Hammam bin Munabbih reported from Abu Huraira that the Messenger of Allah (ﷺ) stated:</p>
<ul>
  <li><strong>The Messenger of Allah (ﷺ) said:</strong> "The prayer of none among you will be accepted if their ritual purity is broken, until they perform ablution (Wudu) anew."</li>
</ul>`,
    summaryMessage: "Namaz mein dakhil hone ke liye hadas (be-wazu hone) se paak hona farz hai; agar darmiyan mein wazu toot jaye toh wazu karke namaz dohrayi jayegi.",
    summaryMessageEnglish: "Maintaining ritual purity (Taharah) is an indispensable prerequisite for the validity of prayer; any invalidating act necessitates renewing Wudu."
  },

  5: {
    narrator: "Riwayat hai: Humran (Hazrat 'Uthman ke azaad karda ghulam) se:",
    narratorEnglish: "Narrated Humran (the freed slave of 'Uthman):",
    hinglishText: `<p>Hazrat 'Uthman bin 'Affan (رضي الله عنه) ke azaad karda ghulam Humran bayaan karte hain ke Hazrat 'Uthman (رضي الله عنه) ne wazu ka paani mangwaya aur Rasoolullah (ﷺ) ke sunnat tareeqe par mukammal wazu karke dikhaya:</p>
<ul>
  <li><strong>1. Haathon Ko Dhona:</strong> "Pehle apne dono haathon ko teen (3) martaba dhoya."</li>
  <li><strong>2. Kulli Aur Naak Ki Safai:</strong> "Phir kulli ki aur naak mein paani daal kar achhi tarah jhaada."</li>
  <li><strong>3. Chehra Dhona:</strong> "Phir apne chehre ko teen martaba dhoya."</li>
  <li><strong>4. Baazu (Kohniyon Samet):</strong> "Phir apne dayein (right) baazu ko kohni samet teen martaba dhoya, phir bayein (left) baazu ko bhi isi tarah teen martaba dhoya."</li>
  <li><strong>5. Sar Ka Masah:</strong> "Phir apne sar ka masah kiya."</li>
  <li><strong>6. Paon (Takhnon Samet):</strong> "Phir apne dayein paon ko takhne samet teen martaba dhoya, phir bayein paon ko bhi isi tarah teen martaba dhoya."</li>
  <li><strong>Rasoolullah (ﷺ) Ka Farman:</strong> "Hazrat 'Uthman (رضي الله عنه) ne farmaya: 'Maine Allah ke Rasool (ﷺ) ko bilkul isi tarah wazu karte hue dekha hai. Aur Aap (ﷺ) ne farmaya: Jo shakhs mere is wazu jaisa wazu kare aur phir uth kar do rak'at namaz padhe jisme dil mein dunya ke khayalat na laaye, toh uske pichle tamam gunaah maaf kar diye jaate hain!'"</li>
  <li><strong>Ibn Shihab Az-Zuhri Ka Qawl:</strong> "Hamare ulama farmate the ke namaz ke liye yeh sabse kaamil aur behtareen wazu hai."</li>
</ul>`,
    englishText: `<p>Humran, the freed slave of 'Uthman bin 'Affan, reported that 'Uthman called for ablution water and demonstrated the Sunnah method of Wudu:</p>
<ul>
  <li><strong>1. Washing Hands:</strong> "He washed both hands three times."</li>
  <li><strong>2. Mouth and Nose:</strong> "He rinsed his mouth and snuffed water into his nostrils, blowing it out cleanly."</li>
  <li><strong>3. Washing the Face:</strong> "He washed his face three times."</li>
  <li><strong>4. Washing the Arms:</strong> "He washed his right arm up to the elbow three times, and then washed his left arm similarly three times."</li>
  <li><strong>5. Wiping the Head:</strong> "He wiped his head with wet hands."</li>
  <li><strong>6. Washing the Feet:</strong> "He washed his right foot up to the ankle three times, and then his left foot similarly three times."</li>
  <li><strong>The Prophet's Promise:</strong> "'Uthman said: 'I saw Allah's Messenger (ﷺ) perform ablution just like this. And he said: Whoever performs ablution like this, then stands and offers two rak'ahs of prayer without letting worldly distractions enter his heart, all his previous sins will be forgiven!'"</li>
  <li><strong>Scholarly Note:</strong> "Ibn Shihab remarked that our scholars regarded this as the most comprehensive and perfect ablution for prayer."</li>
</ul>`,
    summaryMessage: "Hazrat 'Uthman ka yeh amal wazu ka mukammal tareeqa sikhata hai. Wazu ke baad do rak'at Tahiyyatul Wuzu khushu se padhna gunahon ki maghfirat ka azeem zariya hai.",
    summaryMessageEnglish: "'Uthman's demonstration provides the canonical template for perfect ablution. Accompanying it with two attentive rak'ahs of Tahiyyatul Wudu secures complete divine pardon for past minor transgressions."
  },

  10: {
    narrator: "Riwayat hai: Hazrat 'Amr bin Sa'eed bin Al-'Aas (رضي الله عنه) se:",
    narratorEnglish: "Narrated 'Amr bin Sa'id bin al-'As:",
    hinglishText: `<p>'Amr bin Sa'eed bayaan karte hain ke main Hazrat 'Uthman (رضي الله عنه) ke paas tha jab unhone wazu ka paani mangwaya aur farmaya:</p>
<ul>
  <li><strong>Hazrat 'Uthman (رضي الله عنه) ne bataya:</strong> "Maine Allah ke Rasool (ﷺ) ko farmaate hue suna hai:"</li>
  <li><strong>Farz Namaz Ka Waqt:</strong> "Jab bhi kisi farz namaz ka waqt aa jata hai aur koi musalman banda achhi tarah wazu karta hai..."</li>
  <li><strong>Khushu Aur Ruku:</strong> "...aur poore khushu aur aadaab ke saath ruku aur sajda karta hai..."</li>
  <li><strong>Gunaahon Ka Kaffara:</strong> "...toh yeh namaz uske pichle tamam gunaahon ka kaffara ban jaati hai, jab tak ke usne kisi Gunaah-e-Kabeera (major sin) ka irtikaab na kiya ho. Aur yeh barkat har namaz ke saath hamesha ke liye rehti hai."</li>
</ul>`,
    englishText: `<p>'Amr bin Sa'id reported: I was with 'Uthman when he called for water for ablution and said: I heard the Messenger of Allah (ﷺ) say:</p>
<ul>
  <li><strong>Arrival of Prescribed Prayer:</strong> "Whenever the time for an obligatory prayer arrives, and any Muslim performs its ablution properly..."</li>
  <li><strong>Humility and Postures:</strong> "...and performs its bowing (Ruku) and prostrations with sincere humility (Khushu)..."</li>
  <li><strong>Perpetual Expiation:</strong> "...that prayer serves as an expiation for all previous sins, provided he has avoided major sins (Kaba'ir). And this divine favor continues throughout his entire life."</li>
</ul>`,
    summaryMessage: "Farz namazein agar sahih wazu aur khushu-o-khuzoo ke saath ada ki jayein toh woh rozmarrah ke chote gunaahon ko dho daalti hain.",
    summaryMessageEnglish: "Obligatory prayers offered with thorough ablution and mindful presence of heart serve as continuous expiations for daily minor sins."
  },

  11: {
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) se riwayat hai ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Chehra Dhone Ki Fazilat:</strong> "Jab koi musalman banda wazu karte hue apna chehra dhota hai, toh uske chehre se (aur aankhon se) woh tamam gunaah paani ke qatron ke saath jhad jaate hain jo usne apni aankhon se dekhe the."</li>
  <li><strong>Haath Dhone Ka Sawab:</strong> "Jab woh apne dono haath dhota hai, toh uske haathon se kiye gaye gunaah paani ke aakhri qatre ke saath nikal jaate hain."</li>
  <li><strong>Paon Dhone Ka Sawab:</strong> "Jab woh apne dono paon dhota hai, toh har woh gunaah jiski taraf uske paon chalkar gaye the, paani ke aakhri qatre ke saath beh jaata hai."</li>
  <li><strong>Gunaahon Se Paaki:</strong> "Yahan tak ke woh apne pichle gunaahon se bilkul paak-saaf hokar nikalta hai!"</li>
</ul>`,
    englishText: `<p>Abu Huraira reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Washing the Face:</strong> "When a Muslim washes his face during ablution, every sin committed by his eyes falls away with the water drops."</li>
  <li><strong>Washing the Hands:</strong> "When he washes his hands, every sin committed by his hands washes away with the final droplets of water."</li>
  <li><strong>Washing the Feet:</strong> "When he washes his feet, every sin toward which his feet walked flows away with the concluding drops of water."</li>
  <li><strong>Spiritual Rebirth:</strong> "Until he emerges completely cleansed and purified from all his past misdeeds."</li>
</ul>`,
    summaryMessage: "Wazu sirf zahiri safai nahi balki roohani dhulaai hai — jiske har qatre ke saath insaan ke aaza se gunaah jhad kar girte hain.",
    summaryMessageEnglish: "Ablution is not merely external hygiene but profound spiritual purification — with every water drop, past transgressions committed by the bodily limbs are washed away."
  },

  20: {
    narrator: "Riwayat hai: Hazrat 'Uqba bin 'Amir (رضي الله عنه) se:",
    narratorEnglish: "Narrated 'Uqba bin 'Amir (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat 'Uqba bin 'Amir (رضي الله عنه) bayaan karte hain ke humein oont (camels) charane ki zimmedari milti thi. Jab meri baari aayi aur main sham ko unhein waapas laya, toh maine dekha ke Rasoolullah (ﷺ) logon ko khitab farma rahe the:</p>
<ul>
  <li><strong>Farman-e-Rasool (ﷺ):</strong> "Jo musalman bhi achhi tarah mukammal wazu karta hai aur phir khade hokar poore dil aur tawajjuh ke saath do rak'at namaz ada karta hai, uske liye Jannat laazim (guaranteed) ho jaati hai!"</li>
  <li><strong>Hazrat 'Uqba Ki Hairat:</strong> "Maine kaha: Yeh kitni azeem khush-khabri hai!"</li>
  <li><strong>Hazrat 'Umar (رضي الله عنه) Ka Izafa:</strong> "Mere saamne baithe shakhs ne farmaya: Isse pehli baat toh isse bhi zyaada azeem thi! Maine dekha toh woh Hazrat 'Umar (رضي الله عنه) the, unhone farmaya:"</li>
  <li><strong>Wazu Ke Baad Ki Masnoon Dua:</strong> "Rasoolullah (ﷺ) ne farmaya: Tum mein se jo shakhs bhi khoob achhi tarah kaamil wazu kare aur phir kahe: <em>'Ash-hadu an laa ilaaha illallaahu wa anna Muhammadan 'abduhoo wa rasooluh'</em>..."</li>
  <li><strong>Jannat Ke 8 Darwaze:</strong> "...toh uske liye Jannat ke aathon (8) darwaze khol diye jaate hain — woh jis darwaze se chahe dakhil ho jaye!"</li>
</ul>`,
    englishText: `<p>'Uqba bin 'Amir reported: We were tending camels in turns. When my turn concluded in the evening, I returned to find Allah's Messenger (ﷺ) addressing the congregation:</p>
<ul>
  <li><strong>The Prophet's Glad Tidings:</strong> "If any Muslim performs ablution well, then stands and offers two rak'ahs devoting to them both his heart and his face, Paradise becomes guaranteed for him!"</li>
  <li><strong>'Uqba's Exclamation:</strong> "I exclaimed: 'How magnificent this promise is!'"</li>
  <li><strong>'Umar's Addition:</strong> "A man sitting before me turned around and said: 'What he stated before this was even more magnificent!' I looked and saw it was 'Umar bin Al-Khattab, who said:"</li>
  <li><strong>The Prophetic Supplication:</strong> "The Prophet (ﷺ) declared: 'Whoever amongst you performs ablution thoroughly and completes it well, then proclaims: <em>I testify that there is no god but Allah and that Muhammad is His servant and Messenger</em>...'"</li>
  <li><strong>The Eight Gates of Paradise:</strong> "'...all eight gates of Paradise are flung open for him, allowing him to enter through whichever gate he desires!'"</li>
</ul>`,
    summaryMessage: "Kaamil wazu ke baad Kalima Shahadah padhna Jannat ke tamam darwaze khulne ka sabab banta hai.",
    summaryMessageEnglish: "Following thorough ablution with sincere testimony of faith unlocks all eight gates of Paradise for the believer."
  },

  37: {
    narrator: "Riwayat hai: Hazrat 'Abdullah bin 'Amr (رضي الله عنهما) se:",
    narratorEnglish: "Narrated 'Abdullah bin 'Amr (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat 'Abdullah bin 'Amr (رضي الله عنهما) bayaan karte hain ke hum Rasoolullah (ﷺ) ke saath Makkah se Madina wapas laut rahe the:</p>
<ul>
  <li><strong>Asr Ka Waqt:</strong> "Raaste mein hum paani ke ek maqaam par pahuche. Asr ki namaz ka aakhri waqt ho raha tha aur humein deri ho rahi thi, isliye log jaldi jaldi wazu karne lage."</li>
  <li><strong>Aediyon Par Khushki:</strong> "Humne dekha ke jaldbazi mein logon ke paon ki aediyan (heels) khushk (dry) reh jaati theen aur unpar paani nahi pahunch pata tha."</li>
  <li><strong>Buland Aawaz Se Tanbeeh:</strong> "Yeh dekh kar Allah ke Rasool (ﷺ) ne do ya teen martaba bohot buland aawaz se pukaar kar farmaya:"</li>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "<em>'Waylun lil-a'qaabi minan-naar!'</em> (Kharabi aur azaab hai aediyon ke liye Jahannam ki aag se! Paon ko achhi tarah dhoo kar wazu mukammal karo)."</li>
</ul>`,
    englishText: `<p>'Abdullah bin 'Amr reported: We were returning with Allah's Messenger (ﷺ) from Mecca to Medina:</p>
<ul>
  <li><strong>Approaching Asr:</strong> "We reached a water station along the route. Asr prayer was nearly expiring, so the companions rushed to perform ablution in haste."</li>
  <li><strong>Dry Spots on Feet:</strong> "We noticed that people were wiping their feet quickly, leaving the heels noticeably dry without water touching them."</li>
  <li><strong>Prophetic Warning:</strong> "Observing this, Allah's Messenger (ﷺ) cried out twice or thrice with the highest volume of his voice:"</li>
  <li><strong>Woe to the Heels:</strong> "<em>'Woe to the heels from the Hellfire!'</em> Ensure complete ablution by thoroughly washing the feet and ankles."</li>
</ul>`,
    summaryMessage: "Wazu mein aaza (limbs) ko theek tarah se dhona zaroori hai. Jaldbazi mein aediyan ya sukhe hisse chhod dena gunaah hai aur wazu baatil ho sakta hai.",
    summaryMessageEnglish: "Ablution demands diligent coverage of all obligatory limbs; leaving parts of the heels dry through haste invalidates purification and incurs severe warning."
  },

  46: {
    narrator: "Riwayat hai: Hazrat Nu'aim bin 'Abdullah Al-Mujmir (رحمة الله عليه) se:",
    narratorEnglish: "Narrated Nu'aim bin 'Abdullah al-Mujmir:",
    hinglishText: `<p>Nu'aim bin 'Abdullah Al-Mujmir bayaan karte hain ke maine Hazrat Abu Huraira (رضي الله عنه) ko wazu karte hue dekha:</p>
<ul>
  <li><strong>Wazu Ka Tareeqa:</strong> "Unhone apna chehra dhoya aur khoob achhi tarah mukammal kiya. Phir apna daayan haath dhoya yahan tak ke baazu ke upar tak paani pahunchaya. Phir baayan haath dhoya yahan tak ke upar tak dhoya. Phir sar ka masah kiya."</li>
  <li><strong>Paon Pindliyon Tak Dhona:</strong> "Phir apna daayan paon dhoya yahan tak ke use pindli (shin) tak upar le gaye, phir baayan paon bhi pindli tak upar le gaye."</li>
  <li><strong>Qayamat Ka Noor:</strong> "Phir unhone farmaya: Maine Allah ke Rasool (ﷺ) ko farmaate hue suna hai: 'Qayamat ke din meri Ummah ko is haal mein bulaya jayega ke wazu ke asraat ki wajah se unke chehre aur haath-paon noor se chamak rahe honge (Ghurran Muhajjalin)!'"</li>
  <li><strong>Hazrat Abu Huraira Ki Naseehat:</strong> "Toh tum mein se jo koi apne noor ki chamak ko badhana chahe, use chahiye ke woh apne wazu ko khoob phaila kar kare."</li>
</ul>`,
    englishText: `<p>Nu'aim bin 'Abdullah al-Mujmir reported: I watched Abu Huraira perform ablution:</p>
<ul>
  <li><strong>Extending the Washing:</strong> "He washed his face thoroughly. Then he washed his right arm extending well past the elbow onto the upper arm, and then washed his left arm similarly. Then he wiped his head."</li>
  <li><strong>Extending to the Shins:</strong> "Then he washed his right foot extending water well up to the lower shin, and then washed his left foot similarly."</li>
  <li><strong>The Mark of Believers:</strong> "He then said: I heard Allah's Messenger (ﷺ) declare: 'On the Day of Resurrection, my followers will be summoned with radiant white foreheads and radiant limbs stemming from the traces of ablution (Ghurran Muhajjalin)!'"</li>
  <li><strong>Abu Huraira's Recommendation:</strong> "'Therefore, whoever among you is capable of extending their radiance, let them do so.'"</li>
</ul>`,
    summaryMessage: "Qayamat ke din Ummat-e-Muhammadiyya ki sabse ahem pehchan wazu ka noor hoga jo chehre aur haath-paon par chamkega.",
    summaryMessageEnglish: "The distinguishing sign of the Prophet's followers on the Day of Resurrection will be blazing celestial radiance upon their faces and limbs born from regular ablution."
  },

  51: {
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Allah ke Rasool (ﷺ) qabristan (graveyard / Baqi') tashreef le gaye aur farmaya:</p>
<ul>
  <li><strong>Ahle-Quboor Ko Salaam:</strong> "<em>'As-Salaamu 'alaykum daara qawmim-mu'mineen, wa innaa in shaa'Allaahu bikum laahiqoon'</em> (Aye momin qaum ke ghar walo! Tum par salamati ho, aur hum bhi Insha'Allah bohot jald tum se aakar milne wale hain)."</li>
  <li><strong>Bhaiyon Se Mulaqat Ki Chahat:</strong> "Phir Aap (ﷺ) ne farmaya: 'Mera bohot dil chahta hai ke kaash hum apne bhaiyon (brothers) ko dekh paate!'"</li>
  <li><strong>Sahaba Ka Sawaal:</strong> "Sahaba-e-Kiram ne arz kiya: 'Aye Allah ke Rasool (ﷺ)! Kya hum aapke bhai nahi hain?'"</li>
  <li><strong>Nabi (ﷺ) Ka Jawaab:</strong> "Aap (ﷺ) ne farmaya: 'Tum log mere as-haab (companions) ho, jabke hamare bhai woh momin hain jo mere baad dunya mein aayenge (aur baghair dekhe mujh par imaan layenge).'"</li>
  <li><strong>Hauz-e-Kausar Par Pehchan:</strong> "Sahaba ne pucha: 'Ya Rasoolallah! Aap unhein kaise pehchanenge jinhein aapne dekha hi nahi?' Aap (ﷺ) ne farmaya: 'Batao agar kisi shakhs ke paas safed maathe aur safed paon wale ghode (horses) hon, jo siyah kaale ghodon ke darmiyan hon, toh kya woh apne ghodon ko nahi pehchan lega? Bilkul isi tarah woh mere paas aayenge aur wazu ke asraat ki wajah se unke chehre aur haath-paon noor se chamak rahe honge, aur main Hauz-e-Kausar par unka aage badh kar isteqbaal karunga!'"</li>
</ul>`,
    englishText: `<p>Abu Huraira reported that the Messenger of Allah (ﷺ) visited the cemetery and proclaimed:</p>
<ul>
  <li><strong>Greeting the Deceased:</strong> "<em>'Peace be upon you, O abode of believing people, and we, if Allah wills, shall soon join you.'</em>"</li>
  <li><strong>Longing for Brothers:</strong> "He then expressed: 'I dearly wish that we could see our beloved brothers!'"</li>
  <li><strong>The Companions' Query:</strong> "The Companions asked: 'O Messenger of Allah! Are we not your brothers?'"</li>
  <li><strong>Prophetic Distinction:</strong> "He replied: 'You are my companions; our brothers are those believers who have not yet entered this world (and believe in me without seeing me).'"</li>
  <li><strong>Recognition at the Fountain:</strong> "They asked: 'How will you recognize members of your Ummah whom you have never seen?' He answered: 'Tell me, if a man had horses with white blazes on their foreheads and white markings on their hooves amidst pitch-black horses, would he not recognize them? Indeed, they will arrive with radiant faces and shining limbs from the traces of ablution, and I shall be awaiting them at the Reservoir (Al-Kawthar)!'"</li>
</ul>`,
    summaryMessage: "Rasoolullah (ﷺ) apni aane wali ummat se shadeed muhabbat rakhte hain. Wazu ka noor Hauz-e-Kausar par Nabi Kareem (ﷺ) se mulaqat ka nishan hai.",
    summaryMessageEnglish: "The Prophet (ﷺ) holds profound love for subsequent generations of believers who believe without seeing him; their faithful observance of ablution serves as the luminous pass to his Cistern."
  },

  56: {
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) se riwayat hai ke Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Miswak Ki Fazilat:</strong> "Agar mujhe yeh khadsha (fikr) na hota ke main apni ummat par — ya momino par — bohot zyada bojh daal doonga..."</li>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "...toh main unhein har namaz ke waqt Miswak karne ka hukum farz qaraar de deta!"</li>
</ul>`,
    englishText: `<p>Abu Huraira reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Merit of Miswak:</strong> "Were it not that I would place hardship upon my followers — or upon the believers..."</li>
  <li><strong>Prophetic Emphasis:</strong> "...I would certainly have commanded them to cleanse their teeth with the tooth-stick (Miswak) before every single prayer!"</li>
</ul>`,
    summaryMessage: "Muh ki paakeezgi aur daanton ki safai Islam mein intehai pasandeeda hai. Miswak karna Sunnat-e-Muakkada hai jo namaz ke sawab ko badha deta hai.",
    summaryMessageEnglish: "Oral hygiene and fresh breath represent cherished Sunnah practices in Islam; utilizing the Miswak enhances the spiritual dignity of prayer."
  },

  64: {
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Fitrat Ke Paanch Kaam:</strong> "Paanch (5) baatein Fitrat-e-Insani (natural hygiene of prophets) mein se hain:"</li>
  <li><strong>1. Khatna:</strong> "Khatna karwana (circumcision)."</li>
  <li><strong>2. Zere-Naaf Baal:</strong> "Zere-naaf (pubic) baalon ki safai karna."</li>
  <li><strong>3. Naakhoon Kaatna:</strong> "Haath aur paon ke naakhoon taraashna."</li>
  <li><strong>4. Baghal Ke Baal:</strong> "Baghal (armpits) ke baal saaf karna."</li>
  <li><strong>5. Moochein Katwana:</strong> "Moochein (mustaches) choti karna aur katwana."</li>
</ul>`,
    englishText: `<p>Abu Huraira reported that the Messenger of Allah (ﷺ) stated:</p>
<ul>
  <li><strong>Five Acts of Fitrah:</strong> "Five practices are intrinsic to the natural disposition (Fitrah):"</li>
  <li><strong>1. Circumcision:</strong> "Circumcision (Khitān)."</li>
  <li><strong>2. Pubic Hair:</strong> "Shaving pubic hair (Istihdad)."</li>
  <li><strong>3. Trimming Nails:</strong> "Clipping fingernails and toenails."</li>
  <li><strong>4. Armpit Hair:</strong> "Plucking or removing armpit hair."</li>
  <li><strong>5. Mustache:</strong> "Trimming the mustache closely."</li>
</ul>`,
    summaryMessage: "Sunan-e-Fitrah insani jism ki aala darjay ki tahzeeb aur paakeezgi ka nizam hai jisse jism beemariyon aur gandagi se paak rehta hai.",
    summaryMessageEnglish: "The traditions of Fitrah safeguard bodily sanitation, self-respect, and radiant health, reflecting divinely ordained norms of personal grooming."
  },

  71: {
    narrator: "Riwayat hai: Hazrat 'Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated 'Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Ummul Momineen Hazrat 'Aisha (رضي الله عنها) bayaan karti hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Fitrat Ke Dus Ahkaam:</strong> "Dus (10) cheezein Sunan-e-Fitrat mein se hain:"</li>
  <li><strong>1. Moochein Tarashna:</strong> "Moochein katar kar choti rakhna."</li>
  <li><strong>2. Daadhi Badhana:</strong> "Daadhi (beard) ko badhana aur ahtiraam dena."</li>
  <li><strong>3. Miswak:</strong> "Daanton par miswak karna."</li>
  <li><strong>4. Naak Mein Paani:</strong> "Naak mein paani daal kar safai karna."</li>
  <li><strong>5. Naakhoon Kaatna:</strong> "Naakhoon tarashna."</li>
  <li><strong>6. Ungliyon Ke Jod Dhona:</strong> "Ungliyon ke poron aur jodon (joints) ko dhona."</li>
  <li><strong>7. Baghal Ke Baal:</strong> "Baghal ke baal nikalna."</li>
  <li><strong>8. Zere-Naaf Safai:</strong> "Zere-naaf baalon ko mundna."</li>
  <li><strong>9. Istinja (Paani Se):</strong> "Peshab aur pakhane ke baad paani se istinja (intiqaas al-maa) karna."</li>
  <li><strong>10. Kulli Karna:</strong> "Ravi Mus'ab bin Sa'd farmate hain: Main daswaan bhool gaya tha, magar ghaliban woh 'kulli karna' (rinsing mouth) tha."</li>
</ul>`,
    englishText: `<p>'Aisha reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Ten Traditions of Fitrah:</strong> "Ten practices belong to the primordial human nature (Fitrah):"</li>
  <li><strong>1. Trimming Mustache:</strong> "Trimming the mustache closely."</li>
  <li><strong>2. Growing Beard:</strong> "Letting the beard grow freely."</li>
  <li><strong>3. Miswak:</strong> "Using the tooth-stick."</li>
  <li><strong>4. Snuffing Water:</strong> "Cleansing the nostrils with water."</li>
  <li><strong>5. Clipping Nails:</strong> "Cutting nails."</li>
  <li><strong>6. Washing Finger Joints:</strong> "Washing finger crevices and joints."</li>
  <li><strong>7. Armpit Hair:</strong> "Removing armpit hair."</li>
  <li><strong>8. Shaving Pubic Hair:</strong> "Shaving pubic hair."</li>
  <li><strong>9. Cleansing with Water:</strong> "Cleansing private parts with water (Istinja)."</li>
  <li><strong>10. Rinsing Mouth:</strong> "The sub-narrator Mus'ab noted: 'I forgot the tenth, except that it was likely rinsing the mouth.'"</li>
</ul>`,
    summaryMessage: "Islam ek mukammal deen hai jo insaan ke jism ke ek ek hissay ki safai aur hifazat-e-sehat ka azeem tareen nizam faraham karta hai.",
    summaryMessageEnglish: "Islam establishes a comprehensive hygiene charter protecting personal dignity, preventing disease, and aligning physical conduct with spiritual sanctity."
  },

  76: {
    narrator: "Riwayat hai: Hazrat Abu Ayyub Al-Ansari (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Ayyub al-Ansari (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Ayyub Al-Ansari (رضي الله عنه) riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Qiblah Ka Ahtiraam:</strong> "Jab tum mein se koi shakhs qazaye haajat (shauch / toilet) ke liye jaye, toh na Qiblah (Ka'bah) ki taraf rukh kare aur na uski taraf apni peeth kare — chahe peshab kar raha ho ya pakhana."</li>
  <li><strong>Mashriq Ya Maghrib Ki Taraf Rukh:</strong> "Balki apna rukh mashriq (east) ya maghrib (west) ki taraf mod liya karo (Madina ke aitbaar se)."</li>
  <li><strong>Hazrat Abu Ayyub Ka Bayaan:</strong> "Hazrat Abu Ayyub (رضي الله عنه) farmate hain: Jab hum Shaam (Syria) pahunche toh humne dekha ke wahan ke baitul khala (latrines) Qiblah ki taraf rukh karke bane hue the! Hum unme baithte waqt apna rukh thoda mod lete the aur Allah se tauba aur maghfirat maangte the."</li>
</ul>`,
    englishText: `<p>Abu Ayyub al-Ansari reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Veneration of the Qiblah:</strong> "Whenever any of you answers the call of nature, neither face toward the Qiblah (Ka'bah) nor turn your back directly to it, whether urinating or defecating."</li>
  <li><strong>Directing Toward East or West:</strong> "Rather, orient yourselves toward the east or the west (applicable to the geography of Medina)."</li>
  <li><strong>Abu Ayyub's Observation:</strong> "Abu Ayyub noted: 'When we arrived in Syria, we discovered latrines constructed facing directly toward the Ka'bah. We intentionally diverted our angle while using them and constantly sought Allah's forgiveness.'"</li>
</ul>`,
    summaryMessage: "Baitullah (Qiblah) ka ahtiraam har haal mein laazim hai — qazaye haajat ke waqt bhi uski taraf rukh ya peeth karne se bachna chahiye.",
    summaryMessageEnglish: "Reverence for the Qiblah remains constant in every state; avoiding facing or turning one's back toward it during excretion honors divine symbols."
  },

  81: {
    narrator: "Riwayat hai: Hazrat Abu Qatada (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Qatada (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Qatada (رضي الله عنه) bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Daayein Haath Ki Hifazat:</strong> "Jab tum mein se koi shakhs peshab kare toh apne sharmgah ko daayein (right) haath se na chhue."</li>
  <li><strong>Safai Mein Bayein Haath Ka Istemal:</strong> "Aur na hi daayein haath se istinja (safai) kare."</li>
  <li><strong>Peete Waqt Saans Na Lena:</strong> "Aur jab koi shakhs paani peeye toh bartan ke andar saans na le."</li>
</ul>`,
    englishText: `<p>Abu Qatada reported on the authority of his father that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Honoring the Right Hand:</strong> "When any one of you urinates, he must not touch his private parts with his right hand."</li>
  <li><strong>Cleansing with Left:</strong> "And he must not wipe or cleanse himself with his right hand."</li>
  <li><strong>Drinking Etiquette:</strong> "And when drinking, one must not breathe directly into the vessel."</li>
</ul>`,
    summaryMessage: "Daayan haath khaane, peene aur nek kaamon ke liye hai, jabke na-paaki aur safai ke liye baayein haath ka istemal Sunnat-e-Nabwi hai.",
    summaryMessageEnglish: "The right hand is reserved for noble actions such as eating and greeting, while personal cleansing is exclusively allocated to the left hand."
  },

  96: {
    narrator: "Riwayat hai: Hazrat Mughira bin Shu'ba (رضي الله عنه) se:",
    narratorEnglish: "Narrated Mughira bin Shu'ba (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Mughira bin Shu'ba (رضي الله عنه) bayaan karte hain ke main ek safar mein Rasoolullah (ﷺ) ke saath tha:</p>
<ul>
  <li><strong>Wazu Ki Khidmat:</strong> "Maine Rasoolullah (ﷺ) ke wazu ke liye paani ulaila aur Aap (ﷺ) ne apna chehra aur baazu dhoye aur sar ka masah kiya."</li>
  <li><strong>Mauze Utarne Ka Irada:</strong> "Phir main jhuka taake Aap (ﷺ) ke chamde ke mauze (khuffain) utaar doon."</li>
  <li><strong>Rasoolullah (ﷺ) Ka Hukum:</strong> "Lekin Aap (ﷺ) ne farmaya: 'Inhein chhod do (mat utaaro), kyunke maine inhein wazu aur paaki ki haalat mein pehna tha!' Phir Aap (ﷺ) ne un mauzon ke upar hi masah farmaya."</li>
</ul>`,
    englishText: `<p>Mughira bin Shu'ba reported: I accompanied Allah's Messenger (ﷺ) on a journey:</p>
<ul>
  <li><strong>Assisting in Ablution:</strong> "I poured water for the Prophet's ablution, and he washed his face and arms and wiped his head."</li>
  <li><strong>Attempting to Remove Socks:</strong> "I then bent down to take off his leather socks (Khuffain)."</li>
  <li><strong>The Prophet's Permission:</strong> "The Prophet (ﷺ) instructed: 'Leave them, for I put them on while my feet were in a state of ritual purity!' And he wiped over the tops of his leather socks instead."</li>
</ul>`,
    summaryMessage: "Shariat-e-Islamia mein aasaani aur rukhsat hai: Paaki ki haalat mein chamde ke mauze pehenne ke baad wazu mein unhein utarna zaroori nahi, balki unpar masah karna kaafi hai.",
    summaryMessageEnglish: "Islamic law grants practical concession: wearing leather socks upon completed purity allows the traveler or resident to wipe over them rather than washing bare feet."
  },

  116: {
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Kutte Ka Jhoota Bartan:</strong> "Jab kutta tum mein se kisi ke bartan mein muh daal kar peeye (walagha), toh uski paaki ka tareeqa yeh hai..."</li>
  <li><strong>Saat Martaba Dhona:</strong> "...ke us bartan ko saat (7) martaba paani se dhoya jaye, aur pehli martaba mitti (earth / soil) se maanjha jaye."</li>
</ul>`,
    englishText: `<p>Abu Huraira reported that the Messenger of Allah (ﷺ) stated:</p>
<ul>
  <li><strong>Vessel Licked by a Dog:</strong> "When a dog licks or drinks from a vessel belonging to any of you, the method of its purification is..."</li>
  <li><strong>Washing Seven Times:</strong> "...to wash it seven times with water, scrubbing it the first time with clean earth (soil)."</li>
</ul>`,
    summaryMessage: "Kutte ke lu'ab (saliva) mein shadeed jaraseem hote hain; shariat ne bartan ko saat baar dhone aur mitti se ragadne ka hukum dekar bemisaal tibbi hifazat sikhayi hai.",
    summaryMessageEnglish: "Canine saliva carries persistent bacteria; the divine instruction to wash seven times including clean soil ensures complete antiseptic decontamination."
  },

  121: {
    narrator: "Riwayat hai: Hazrat Jabir bin 'Abdullah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Jabir bin 'Abdullah (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Jabir (رضي الله عنهما) bayaan karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Thehre Hue Paani Ki Hifazat:</strong> "Nabi Kareem (ﷺ) ne thehre hue (stagnant / unmoving) paani mein peshab karne se sakht mana farmaya hai."</li>
</ul>`,
    englishText: `<p>Jabir reported that the Messenger of Allah (ﷺ) commanded:</p>
<ul>
  <li><strong>Protecting Still Water:</strong> "The Messenger of Allah (ﷺ) strictly forbade urinating in stagnant, unmoving water."</li>
</ul>`,
    summaryMessage: "Mahaul aur aam paani ke zakhair ko aaloodgi (pollution) aur beemariyon se bachana deen-e-Islam ki bunyadi taleem hai.",
    summaryMessageEnglish: "Preserving environmental hygiene and public water reservoirs against biological contamination reflects vital prophetic environmental ethics."
  },

  126: {
    narrator: "Riwayat hai: Hazrat Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Anas bin Malik (رضي الله عنه) bayaan karte hain ke ek dehati (Bedouin) Masjid-e-Nabwi mein aaya aur ek kone mein khade hokar peshab karne laga:</p>
<ul>
  <li><strong>Sahaba Ka Gussa:</strong> "Yeh dekh kar Sahaba-e-Kiram us par chillaye aur use daantne lage."</li>
  <li><strong>Nabi (ﷺ) Ki Hikmat Aur Narmi:</strong> "Lekin Allah ke Rasool (ﷺ) ne Sahaba se farmaya: 'Ise chhod do, be-chain mat karo (iski haajat poori hone do).' Jab usne peshab khatam kar liya toh Aap (ﷺ) ne paani ka ek bada dol (bucket) mangwaya aur us jagah par baha diya."</li>
  <li><strong>Nabi (ﷺ) Ki Taleem:</strong> "Phir Nabi Kareem (ﷺ) ne us dehati ko narmi se samjhaya: 'Yeh masajid peshab ya gandagi ke liye nahi hain, balki yeh toh Allah ke zikr, namaz aur Quran padhne ke liye banayi gayi hain.'"</li>
</ul>`,
    englishText: `<p>Anas bin Malik reported that a Bedouin entered the Prophet's Mosque and began urinating in a corner:</p>
<ul>
  <li><strong>The Companions' Reaction:</strong> "The companions rushed toward him shouting and reprimanding him angrily."</li>
  <li><strong>Prophetic Wisdom and Gentleness:</strong> "Allah's Messenger (ﷺ) checked them: 'Leave him alone and do not interrupt him!' When the man completed, the Prophet ordered a large bucket of water to be poured over the spot."</li>
  <li><strong>Compassionate Instruction:</strong> "The Prophet (ﷺ) then gently instructed the Bedouin: 'These mosques are not built for urine or filth; they are erected solely for the remembrance of Allah, the performance of prayer, and the recitation of the Holy Qur'an.'"</li>
</ul>`,
    summaryMessage: "Nabi Kareem ﷺ ki azeem hikmat aur hilm: Nadaan shakhs ko sakhti ke bajaye narmi aur daleel se deen sikhana chahiye, aur masjid ki paaki ka hamesha khayal rakhna chahiye.",
    summaryMessageEnglish: "The supreme pedagogical wisdom of the Prophet (ﷺ): addressing ignorance with gentle instruction rather than harshness, while swiftly restoring the sacred purity of the mosque."
  },

  131: {
    narrator: "Riwayat hai: Umm Qais bint Mihsan (رضي الله عنها) se:",
    narratorEnglish: "Narrated Umm Qais bint Mihsan (may Allah be pleased with her):",
    hinglishText: `<p>Hazrat Umm Qais bint Mihsan (رضي الله عنها) bayaan karti hain ke woh apne chote doodh-peete bete ko lekar Rasoolullah (ﷺ) ki khidmat mein hazir huin jisne abhi thos ghiza (solid food) khana shuru nahi kiya tha:</p>
<ul>
  <li><strong>Bache Ka Peshab:</strong> "Nabi Kareem (ﷺ) ne use apni god (lap) mein bitha liya. Us dauran bache ne Aap (ﷺ) ke kapdon par peshab kar diya."</li>
  <li><strong>Nabi (ﷺ) Ka Amal:</strong> "Rasoolullah (ﷺ) ne paani mangwaya aur kapde ke us hissay par chhidak diya (chhante maar diye), aur use poora dhoya nahi."</li>
</ul>`,
    englishText: `<p>Umm Qais bint Mihsan reported that she brought her young infant son, who had not yet begun consuming solid food, to the Messenger of Allah (ﷺ):</p>
<ul>
  <li><strong>The Infant in the Prophet's Lap:</strong> "Allah's Messenger (ﷺ) seated the child affectionately in his lap, whereupon the infant urinated on his garments."</li>
  <li><strong>Prophetic Cleansing:</strong> "The Messenger of Allah (ﷺ) simply called for water and sprinkled it thoroughly over the affected spot without washing the entire garment."</li>
</ul>`,
    summaryMessage: "Doodh-peete bachon ke silsile mein shari'at ki rukhsat: Jo ladka sirf doodh peeta ho uske peshab par paani chhidakna kaafi hai.",
    summaryMessageEnglish: "Divine concession in parenting: sprinkling water thoroughly suffices for the urine of an exclusively breastfed infant boy before solid weaning."
  },

  141: {
    narrator: "Riwayat hai: Hazrat Asma bint Abi Bakr (رضي الله عنها) se:",
    narratorEnglish: "Narrated Asma bint Abi Bakr (may Allah be pleased with her):",
    hinglishText: `<p>Hazrat Asma bint Abi Bakr (رضي الله عنها) bayaan karti hain ke ek aurat ne Rasoolullah (ﷺ) se sawaal kiya:</p>
<ul>
  <li><strong>Aurat Ka Sawaal:</strong> "Aye Allah ke Rasool (ﷺ)! Agar hum mein se kisi ke kapde par haiz (menstrual blood) ka khoon lag jaye toh woh kya kare?"</li>
  <li><strong>Nabi Kareem (ﷺ) Ka Farman:</strong> "Allah ke Rasool (ﷺ) ne farmaya: 'Pehle use ragad kar khurach de (scratch it off), phir ungliyon se paani ke saath use khoob masal kar dhoo le, phir us par paani baha de — iske baad usi kapde mein namaz padh sakti hai.'"</li>
</ul>`,
    englishText: `<p>Asma bint Abi Bakr reported that a woman approached the Messenger of Allah (ﷺ) and asked:</p>
<ul>
  <li><strong>Inquiring Concerning Menstrual Stains:</strong> "O Messenger of Allah! What should one of us do if menstrual blood touches her clothing?"</li>
  <li><strong>The Prophet's Guidance:</strong> "The Messenger of Allah (ﷺ) answered: 'She should scrape it, rub it thoroughly with water using her fingertips, wash it completely with water, and then she may pray in it.'"</li>
</ul>`,
    summaryMessage: "Kapdon se najaasat (khoon waghera) ko achhi tarah ragad kar paani se dhoo lene ke baad kapda paak ho jata hai aur usme namaz durust hai.",
    summaryMessageEnglish: "Stains of blood are cleansed by scraping, rubbing with water, and thorough rinsing; once cleaned, the fabric is completely pure for offering prayer."
  }
};
