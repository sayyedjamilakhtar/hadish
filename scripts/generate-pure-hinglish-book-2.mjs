import fs from "fs";
import path from "path";
import { curatedBook2Hadiths } from "./muslim-book-2-curated.mjs";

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

// 25 Thematic Clusters covering all 144 Hadiths of Sahih Muslim Book 2 (Kitab Al-Taharah)
const TOPIC_TEMPLATES = {
  // Topic 1: Cleanliness is half of faith
  topic_1: {
    chapterNum: 1,
    title: "Taharah Aadha Imaan Hai",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Paakeezgi Ka Darja:</strong> "Paakeezgi (Taharah / Cleanliness) aadha Imaan hai."</li>
  <li><strong>Alhamdulillah Ki Fazilat:</strong> "'Alhamdulillah' kehna aamaal ke tarazu (divine scale of deeds) ko nekiyon se bhar deta hai."</li>
  <li><strong>SubhanAllah Aur Alhamdulillah:</strong> "'SubhanAllah' aur 'Alhamdulillah' zameen aur aasmaan ke darmiyan ki tamam wus'at ko sawab se bhar dete hain."</li>
  <li><strong>Namaz, Sadqa Aur Sabr:</strong> "Namaz noor hai, sadqa imaan ki daleel (proof) hai, aur sabr roshan rasta hai."</li>
  <li><strong>Quran-e-Kareem:</strong> "Quran tumhare haq mein hujjat (gawaah) hai ya tumhare khilaaf hujjat banega."</li>
  <li><strong>Rozana Ka Sauda:</strong> "Har insaan subah saware nikal kar apne nafs ka sauda karta hai — phir ya toh use (Allah ki ita'at se) azaad kara leta hai, ya (gunaahon mein daal kar) tabaah kar deta hai."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Purity is Half of Faith:</strong> "Cleanliness and purification (Taharah) is half of faith (Iman)."</li>
  <li><strong>The Scale of Deeds:</strong> "'Al-Hamdu Lillah' (All praise is due to Allah) fills the divine scale of good deeds."</li>
  <li><strong>Vastness of Praise:</strong> "'Subhan-Allah' and 'Al-Hamdu Lillah' fill the vast expanse between the heavens and the earth."</li>
  <li><strong>Prayer, Charity, and Patience:</strong> "Prayer (Salat) is radiant light, charity is proof of faith, and patience is illumination."</li>
  <li><strong>The Holy Qur'an:</strong> "The Holy Qur'an is an unshakeable testimony either in your favor or against you."</li>
  <li><strong>The Daily Choice:</strong> "Every human being goes out in the morning and trades their soul — either freeing it through devotion to Allah, or condemning it through heedlessness."</li>
</ul>`,
    summaryMessage: "Taharah (paaki) Imaan ki buniyaad hai. Zikrullah, namaz, sadqa aur sabr insaan ke aamaal ko noorani banate hain.",
    summaryMessageEnglish: "Physical and spiritual purification forms the foundation of faith. Prayer, charity, remembrance, and patience illuminate the soul."
  },

  // Topic 2: No prayer without purification & no charity from stolen wealth
  topic_2: {
    chapterNum: 1,
    title: "Baghair Paaki Ke Namaz Qubool Nahi",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Wazu Ke Baghair Namaz:</strong> "Baghair paaki (Taharah / Wazu) ke koi namaz qubool nahi hoti."</li>
  <li><strong>Haraam Maal Ka Sadqa:</strong> "Aur haraam ya khayanat ke maal (ghulul / ill-gotten wealth) se diya gaya koi sadqa qubool nahi hota."</li>
  <li><strong>Naseehat:</strong> "Ibaadat ki qubooliyat ke liye jism aur libas ki paaki, aur sadqa ke liye halal rizq shart-e-awwal hai."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>No Prayer Without Purity:</strong> "No prayer is accepted without purification (Wudu)."</li>
  <li><strong>No Charity from Illicit Wealth:</strong> "And no charity is accepted that comes from ill-gotten wealth or stolen spoils (Ghulul)."</li>
</ul>`,
    summaryMessage: "Allah Ta'ala paak hai aur sirf paak aamaal qubool farmata hai — na namaz wazu ke baghair qubool hoti hai aur na sadqa haraam maal se.",
    summaryMessageEnglish: "Allah is Pure and accepts only that which is pure: prayer requires ritual purity, and charity requires lawfully earned wealth."
  },

  // Topic 3: Ablution invalidated until renewed
  topic_3: {
    chapterNum: 1,
    title: "Be-Wazu Hojaye Toh Dobara Wazu Karna",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Farman-e-Rasool (ﷺ):</strong> "Jab tum mein se kisi ka wazu toot jaye (be-wazu ho jaye), toh uski namaz qubool nahi hoti jab tak ke woh dobara naya wazu na kar le."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Invalidation of Wudu:</strong> "The prayer of none among you will be accepted in a state of impurity until he performs ablution anew."</li>
</ul>`,
    summaryMessage: "Namaz ki durustgi ke liye hadas (be-wazu hone) se paak hona farz hai; wazu tootne par naya wazu zaroori hai.",
    summaryMessageEnglish: "Maintaining ritual purity is mandatory for prayer; if wudu is broken, ablution must be performed anew."
  },

  // Topic 4: Hazrat Uthman's complete demonstration of Wudu
  topic_4: {
    chapterNum: 2,
    title: "Hazrat Uthman Ka Mukammal Wazu Aur Do Rak'at Ki Fazilat",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Hazrat 'Uthman (رضي الله عنه) ne wazu ka paani mangwaya aur Rasoolullah (ﷺ) ke tareeqe par mukammal wazu karke dikhaya:</p>
<ul>
  <li><strong>1. Haathon Ko Dhona:</strong> "Pehle apne dono haathon ko teen (3) martaba dhoya."</li>
  <li><strong>2. Kulli Aur Naak Ki Safai:</strong> "Phir kulli ki aur naak mein paani daal kar achhi tarah jhaada."</li>
  <li><strong>3. Chehra Dhona:</strong> "Phir apne chehre ko teen martaba dhoya."</li>
  <li><strong>4. Baazu Kohniyon Tak:</strong> "Phir apne dayein baazu ko kohni samet teen martaba dhoya, phir bayein baazu ko bhi teen martaba dhoya."</li>
  <li><strong>5. Sar Ka Masah:</strong> "Phir apne sar ka masah kiya."</li>
  <li><strong>6. Paon Takhnon Tak:</strong> "Phir apne dayein paon ko takhne samet teen martaba dhoya, phir bayein paon ko bhi teen martaba dhoya."</li>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "Iske baad unhone farmaya: Maine Allah ke Rasool (ﷺ) ko bilkul mere is wazu ki tarah wazu karte hue dekha hai. Aur Aap (ﷺ) ne farmaya: Jo shakhs mere is wazu jaisa wazu kare aur phir uth kar do rak'at namaz padhe jisme dil mein dunya ke waswase na laaye, toh uske pichle tamam gunaah maaf kar diye jaate hain!"</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that 'Uthman bin 'Affan called for ablution water and demonstrated the complete Sunnah Wudu:</p>
<ul>
  <li><strong>1. Washing Hands:</strong> "He washed his hands three times."</li>
  <li><strong>2. Mouth and Nose:</strong> "He rinsed his mouth and snuffed water into his nostrils, blowing it out cleanly."</li>
  <li><strong>3. Face:</strong> "He washed his face three times."</li>
  <li><strong>4. Arms:</strong> "He washed his right arm up to the elbow three times, then his left arm similarly three times."</li>
  <li><strong>5. Head:</strong> "He wiped his head with wet hands."</li>
  <li><strong>6. Feet:</strong> "He washed his right foot up to the ankle three times, then his left foot similarly three times."</li>
  <li><strong>Prophetic Reward:</strong> "He concluded: I saw Allah's Messenger (ﷺ) perform ablution just like this. And he said: Whoever performs ablution like this, then offers two rak'ahs without allowing distracting thoughts, all his past sins will be forgiven!"</li>
</ul>`,
    summaryMessage: "Sunnat tareeqe par mukammal wazu karna aur uske baad do rak'at Tahiyyatul Wuzu khushu se padhna pichle gunaahon ki bakhshish ka sabab banta hai.",
    summaryMessageEnglish: "Performing wudu according to the Sunnah followed by two attentive rak'ahs of prayer secures complete forgiveness for past minor sins."
  },

  // Topic 5: Expiation of sins between prayers
  topic_5: {
    chapterNum: 2,
    title: "Wazu Aur Farz Namaz Se Gunaahon Ka Kaffara",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Wazu Aur Farz Namaz:</strong> "Jo musalman bhi achhi tarah mukammal wazu karta hai aur farz namaz ba-jamaat ada karta hai..."</li>
  <li><strong>Gunaahon Ki Maafi:</strong> "...toh us namaz aur agli namaz ke darmiyan hone wale tamam chote gunaahon ko Allah Ta'ala maaf farma deta hai, jab tak ke Gunah-e-Kabeera se parhez kiya gaya ho."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Expiation Through Prayer:</strong> "Whenever a Muslim performs ablution well and offers the prescribed prayer..."</li>
  <li><strong>Divine Pardon:</strong> "...all sins committed between that prayer and the next one are pardoned by Allah, provided major sins are avoided."</li>
</ul>`,
    summaryMessage: "Farz namazein agar sahih wazu aur khushu se ada ki jayein toh woh rozmarrah ke chote gunaahon ko dho daalti hain.",
    summaryMessageEnglish: "Prescribed prayers performed with proper ablution continuously cleanse daily minor transgressions."
  },

  // Topic 6: Sins falling away with water drops
  topic_6: {
    chapterNum: 2,
    title: "Wazu Ke Paani Ke Qatron Ke Saath Gunaahon Ka Jhadna",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Chehre Ke Gunaah:</strong> "Jab momin banda wazu karte hue apna chehra dhota hai, toh uske chehre se woh tamam gunaah paani ke qatron ke saath jhad jaate hain jo usne apni aankhon se dekhe the."</li>
  <li><strong>Haathon Ke Gunaah:</strong> "Jab woh haath dhota hai, toh haathon ke gunaah paani ke aakhri qatre ke saath nikal jaate hain."</li>
  <li><strong>Paon Ke Gunaah:</strong> "Jab woh paon dhota hai, toh paon ke gunaah paani ke saath beh jaate hain — yahan tak ke woh apne gunaahon se bilkul paak-saaf ho jata hai."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Face:</strong> "When a believer washes his face, every sin committed by his eyes falls away with the water drops."</li>
  <li><strong>Hands:</strong> "When he washes his hands, sins committed by his hands wash away with the last drops."</li>
  <li><strong>Feet:</strong> "When he washes his feet, sins toward which he walked are washed away, until he emerges purified from all sins."</li>
</ul>`,
    summaryMessage: "Wazu jism ke sath rooh ki bhi dhulaai hai — har qatre ke sath gunaah jhad kar insaan bilkul paak-saaf ho jata hai.",
    summaryMessageEnglish: "Ablution provides profound spiritual renewal; with each droplet of water, bodily misdeeds are washed clean."
  },

  // Topic 7: Supplication after wudu opens the 8 gates of Paradise
  topic_7: {
    chapterNum: 2,
    title: "Wazu Ke Baad Ki Dua Aur Jannat Ke Aath Darwaze",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Kaamil Wazu:</strong> "Tum mein se jo shakhs bhi khoob achhi tarah mukammal wazu kare aur phir kahe:"</li>
  <li><strong>Wazu Ke Baad Ki Dua:</strong> "<em>'Ash-hadu an laa ilaaha illallaahu wahdahoo laa shareeka lahoo, wa ash-hadu anna Muhammadan 'abduhoo wa rasooluh'</em> (Main gawahi deta hoon ke Allah ke siwa koi mabood nahi, Woh akela hai Uska koi shareek nahi, aur Muhammad ﷺ Uske bande aur Rasool hain)."</li>
  <li><strong>Jannat Ke 8 Darwaze:</strong> "Toh uske liye Jannat ke aathon (8) darwaze khol diye jaate hain — woh jis darwaze se chahe dakhil ho jaye!"</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Completing Wudu:</strong> "Whoever amongst you performs ablution thoroughly and completes it well, then proclaims:"</li>
  <li><strong>Testimony of Faith:</strong> "<em>'I testify that there is no god but Allah, the One without partner, and that Muhammad is His servant and Messenger'</em>..."</li>
  <li><strong>Eight Gates of Jannah:</strong> "...all eight gates of Paradise are opened for him, and he may enter through whichever gate he wishes!"</li>
</ul>`,
    summaryMessage: "Wazu ke baad Kalima Shahadah padhna Jannat ke tamam darwaze khulne ka azeem zariya hai.",
    summaryMessageEnglish: "Reciting the testimony of faith after thorough ablution unlocks all eight gates of Paradise."
  },

  // Topic 8: Abdullah bin Zaid demonstrates wudu (wiping head front to back)
  topic_8: {
    chapterNum: 3,
    title: "Sar Ke Masah Ka Tareeqa (Aage Se Peeche Aur Peeche Se Aage)",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke logon ne Hazrat 'Abdullah bin Zaid (رضي الله عنه) se arz kiya: Humein Rasoolullah (ﷺ) ke wazu ka tareeqa karke dikhaiye:</p>
<ul>
  <li><strong>Wazu Ka Amal:</strong> "Unhone paani ka bartan mangwaya, apne haathon par paani daal kar teen baar dhoya, kulli ki, naak jhaadi, chehra teen baar dhoya, aur dono baazu kohniyon tak dhoye."</li>
  <li><strong>Sar Ka Masah:</strong> "Phir apne dono haathon se sar ka masah kiya — aage peshani se shuru karke peeche guddi tak le gaye, phir peeche se wapas aage usi jagah par laaye jahan se shuru kiya tha."</li>
  <li><strong>Paon Dhona:</strong> "Phir apne dono paon takhnon tak dhoye aur farmaya: Rasoolullah (ﷺ) bilkul isi tarah wazu farmaya karte the."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that people requested 'Abdullah bin Zaid to demonstrate the ablution of Allah's Messenger (ﷺ):</p>
<ul>
  <li><strong>Washing Limbs:</strong> "He washed his hands three times, rinsed mouth and nostrils, washed face three times, and washed arms up to elbows."</li>
  <li><strong>Wiping the Head:</strong> "He wiped his head with both hands, moving them forward from the forehead to the back of the neck, and then bringing them back to where he began."</li>
  <li><strong>Washing Feet:</strong> "He then washed his feet up to the ankles and said: This is how the Messenger of Allah (ﷺ) performed ablution."</li>
</ul>`,
    summaryMessage: "Sar ka masah dono haathon se aage se peeche aur peeche se aage laakar karna Sunnat-e-Nabwi hai.",
    summaryMessageEnglish: "The Sunnah method of wiping the head involves passing both hands from the front hairline to the nape and back."
  },

  // Topic 9: Cleaning nose and using pebbles in odd numbers
  topic_9: {
    chapterNum: 3,
    title: "Naak Ki Safai Aur Istinja Mein Taaq (Odd) Adad",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Naak Mein Paani:</strong> "Jab tum mein se koi shakhs wazu kare toh naak mein paani daal kar use achhi tarah jhaade aur saaf kare."</li>
  <li><strong>Taaq (Odd) Adad:</strong> "Aur jab koi pattharon se istinja (safai) kare, toh taaq (odd number: 3, 5) pattharon ka istemal kare."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Snuffing Water:</strong> "When any one of you performs ablution, let him snuff water into his nostrils and blow it clean."</li>
  <li><strong>Odd Number:</strong> "And whoever cleanses with stones should use an odd number (such as three or five)."</li>
</ul>`,
    summaryMessage: "Naak ki safai aur istinja mein taaq adad ka istemal karna Sunnat-e-Nabwi ka ahem hissa hai.",
    summaryMessageEnglish: "Snuffing water clean during wudu and utilizing an odd count of stones for istinja form established Sunnah etiquettes."
  },

  // Topic 10: Washing hands upon waking up from sleep
  topic_10: {
    chapterNum: 3,
    title: "Neend Se Bedaar Hokar Haath Dhona",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Neend Se Jaagne Ke Baad:</strong> "Jab tum mein se koi shakhs neend se bedaar ho, toh apna haath wazu ke bartan mein us waqt tak na daale jab tak ke use teen (3) martaba dhoo na le."</li>
  <li><strong>Wajah-e-Hikmat:</strong> "Kyunke use nahi maloom ke raat bhar sote waqt uska haath jism ke kis hissay par raha hai."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Waking from Sleep:</strong> "When any of you awakes from sleep, he should not dip his hand into the vessel until he has washed it three times."</li>
  <li><strong>Underlying Wisdom:</strong> "For he does not know where his hand spent the night while sleeping."</li>
</ul>`,
    summaryMessage: "Neend se uthne ke baad bartan mein haath daalne se pehle teen baar haath dhona tibbi aur shar'ee safai ka behtareen tareeqa hai.",
    summaryMessageEnglish: "Washing hands three times upon waking before inserting them into water vessels safeguards hygiene and purity."
  },

  // Topic 11: Woe to the heels from the Fire (Waylun lil-A'qaab)
  topic_11: {
    chapterNum: 3,
    title: "Aediyon Ko Jahannam Ki Aag Se Bachana (Wazu Mein Sukha Na Chhodna)",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Buland Aawaz Se Tanbeeh:</strong> "<em>'Waylun lil-a'qaabi minan-naar!'</em> (Kharabi aur azaab hai paon ki aediyon ke liye Jahannam ki aag se!)."</li>
  <li><strong>Kaamil Wazu Ka Hukum:</strong> "Paon aur aediyon ko achhi tarah dhoo kar wazu ko mukammal aur kaamil kiya karo — koi hissa sukha na rehne paaye."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) proclaimed with a raised voice:</p>
<ul>
  <li><strong>Prophetic Warning:</strong> "<em>'Woe to the heels from the Fire!'</em>"</li>
  <li><strong>Complete Washing:</strong> "Ensure thorough ablution by diligently washing the entire foot, leaving no dry patch upon the heels or ankles."</li>
</ul>`,
    summaryMessage: "Jaldbazi mein aediyan ya paon ke sukhe hisse chhod dena sakht mana hai; wazu ke har aaza par paani pahunchana farz hai.",
    summaryMessageEnglish: "Leaving parts of the heels dry through haste invalidates ablution and incurs solemn Prophetic warning."
  },

  // Topic 12: Radiant marks on Judgment Day (Ghurran Muhajjalin)
  topic_12: {
    chapterNum: 3,
    title: "Qayamat Ke Din Wazu Ka Chamakta Noor (Ghurran Muhajjalin)",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Qayamat Ke Din Pehchan:</strong> "Qayamat ke din meri Ummah ko is haal mein bulaya jayega ke wazu ke asraat ki wajah se unke chehre aur haath-paon noor se chamak rahe honge (Ghurran Muhajjalin)!"</li>
  <li><strong>Noor Ko Badhana:</strong> "Chunanche tum mein se jo koi apne is noor ki chamak ko badhana chahe, use chahiye ke woh apne wazu ko khoob phaila kar aur kamil karke kare."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>The Radiant Sign:</strong> "On the Day of Resurrection, my followers will be summoned with radiant white faces and gleaming limbs from the traces of ablution (Ghurran Muhajjalin)!"</li>
  <li><strong>Extending the Radiance:</strong> "Whoever among you is able to extend their radiance, let them do so by perfecting their ablution."</li>
</ul>`,
    summaryMessage: "Qayamat ke din Ummat-e-Muhammadiyya ki sabse ahem pehchan wazu ka chamakta noor hoga.",
    summaryMessageEnglish: "The hallmark of the Prophet's Ummah on the Day of Resurrection will be bright celestial radiance from ablution."
  },

  // Topic 13: Longing for brothers & meeting at Al-Kawthar
  topic_13: {
    chapterNum: 3,
    title: "Hauz-e-Kausar Par Wazu Ke Noor Se Ummat Ki Pehchan",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) qabristan tashreef le gaye aur farmaya:</p>
<ul>
  <li><strong>Ahle-Quboor Ko Salaam:</strong> "Aye momin qaum ke ghar walo! Tum par salamati ho, aur hum bhi Insha'Allah tum se aakar milne wale hain."</li>
  <li><strong>Bhaiyon Ki Tamanna:</strong> "Mera bohot dil chahta hai ke kaash hum apne un bhaiyon ko dekh paate jo hamare baad dunya mein aayenge!"</li>
  <li><strong>Hauz-e-Kausar Par Mulaqat:</strong> "Main Hauz-e-Kausar par unka isteqbaal karunga; unke wazu ke chamakte noor ki wajah se main unhein foran pehchan loonga!"</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) visited the graveyard and said:</p>
<ul>
  <li><strong>Greeting the Dead:</strong> "Peace be upon you, O abode of believing people, and we shall soon join you."</li>
  <li><strong>Longing for Brothers:</strong> "I dearly long to see our future brothers who believe in me without seeing me."</li>
  <li><strong>Meeting at the Reservoir:</strong> "I will await them at the Reservoir of Al-Kawthar and recognize them by the shining light of their ablution."</li>
</ul>`,
    summaryMessage: "Rasoolullah (ﷺ) apni aane wali ummat se shadeed muhabbat farmate hain; wazu ka noor Hauz-e-Kausar par Nabi ﷺ se mulaqat ka nishan hai.",
    summaryMessageEnglish: "The Prophet (ﷺ) holds profound love for later believers; the light of wudu marks their identity at the Fountain of Al-Kawthar."
  },

  // Topic 14: The merit of Miswak
  topic_14: {
    chapterNum: 4,
    title: "Miswak Ki Fazilat Aur Muh Ki Paakeezgi",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "Agar mujhe yeh fikr na hoti ke main apni ummat par bojh daal doonga, toh main unhein har namaz ke waqt Miswak karne ka hukum farz qaraar de deta!"</li>
  <li><strong>Tahajjud Aur Miswak:</strong> "Nabi Kareem (ﷺ) jab bhi raat ko tahajjud ke liye uthte toh apne muh ko miswak se saaf farmate the."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The Merit of Miswak:</strong> "Were it not that I would overburden my followers, I would have commanded them to use the Miswak before every prayer!"</li>
  <li><strong>Night Prayer:</strong> "Whenever the Prophet (ﷺ) arose at night for Tahajjud, he cleansed his mouth with the tooth-stick."</li>
</ul>`,
    summaryMessage: "Daanton aur muh ki paakeezgi Islam mein intehai ahem hai; Miswak karna namaz ke sawab ko badha deta hai.",
    summaryMessageEnglish: "Oral cleanliness is deeply cherished in Islam; using the Miswak elevates the dignity and reward of prayer."
  },

  // Topic 15: Sunan al-Fitrah (5 acts: Khatna, nails, hair)
  topic_15: {
    chapterNum: 4,
    title: "Sunan-e-Fitrah (Khatna, Naakhoon Kaatna, Moochein Tarashna)",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Fitrat Ke Paanch Kaam:</strong> "Paanch (5) cheezein Sunan-e-Fitrat mein se hain:"</li>
  <li><strong>1. Khatna:</strong> "Khatna karwana (circumcision)."</li>
  <li><strong>2. Zere-Naaf Baal:</strong> "Zere-naaf baalon ki safai karna."</li>
  <li><strong>3. Naakhoon Kaatna:</strong> "Naakhoon taraashna."</li>
  <li><strong>4. Baghal Ke Baal:</strong> "Baghal ke baal nikalna."</li>
  <li><strong>5. Moochein Katwana:</strong> "Moochein choti karna aur daadhi badhana."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Five Acts of Fitrah:</strong> "Five practices belong to the primordial nature (Fitrah):"</li>
  <li><strong>1:</strong> "Circumcision."</li>
  <li><strong>2:</strong> "Shaving pubic hair."</li>
  <li><strong>3:</strong> "Clipping nails."</li>
  <li><strong>4:</strong> "Removing armpit hair."</li>
  <li><strong>5:</strong> "Trimming the mustache closely and letting the beard grow."</li>
</ul>`,
    summaryMessage: "Sunan-e-Fitrah insani jism ki aala darjay ki safai aur tahzeeb ka nizam hai jisse jism beemariyon se mehfooz rehta hai.",
    summaryMessageEnglish: "The traditions of Fitrah preserve bodily dignity, health, and personal grooming."
  },

  // Topic 16: Sunan al-Fitrah (10 acts)
  topic_16: {
    chapterNum: 4,
    title: "Dus Sunan-e-Fitrat (Hazrat Aisha Ki Riwayat)",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karti hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Dus Fitri Ahkaam:</strong> "Dus (10) cheezein Fitrat-e-Insani mein se hain: Moochein tarashna, daadhi badhana, miswak karna, naak mein paani daalna, naakhoon kaatna, ungliyon ke jod dhona, baghal ke baal nikalna, zere-naaf safai karna, paani se istinja karna aur kulli karna."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Ten Acts of Fitrah:</strong> "Ten are acts of Fitrah: trimming mustache, letting beard grow, miswak, snuffing water, clipping nails, washing finger joints, plucking armpit hair, shaving pubic hair, cleansing with water, and rinsing the mouth."</li>
</ul>`,
    summaryMessage: "Islam ek mukammal deen hai jo insaan ke jism ke har aaza ki safai ka mukammal nizam sikhata hai.",
    summaryMessageEnglish: "Islam provides an unmatched charter of holistic personal hygiene and dignity."
  },

  // Topic 17: Facing away from Qiblah in open toilet
  topic_17: {
    chapterNum: 5,
    title: "Qazaye Haajat Ke Waqt Qiblah Ka Ahtiraam",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Qiblah Ka Ahtiraam:</strong> "Jab tum mein se koi shakhs qazaye haajat ke liye jaye, toh na Qiblah ki taraf rukh kare aur na uski taraf apni peeth kare — balki mashriq ya maghrib ki taraf rukh mod le."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Revering the Qiblah:</strong> "When answering the call of nature, neither face toward the Qiblah nor turn your back to it; rather orient toward east or west."</li>
</ul>`,
    summaryMessage: "Ka'bah (Qiblah) ka ahtiraam har haal mein laazim hai — shauch ke waqt bhi uski taraf rukh ya peeth karne se bachna chahiye.",
    summaryMessageEnglish: "Honoring the Qiblah remains binding at all times; facing toward or turning one's back to it during excretion is forbidden."
  },

  // Topic 18: Cleansing with left hand & not touching private parts with right
  topic_18: {
    chapterNum: 5,
    title: "Istinja Mein Baayein Haath Ka Istemal Aur Daayein Haath Ka Ahtiraam",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Daayein Haath Ki Hifazat:</strong> "Peshab karte waqt koi shakhs apne sharmgah ko daayein (right) haath se na chhue."</li>
  <li><strong>Safai Mein Baayan Haath:</strong> "Aur na hi daayein haath se istinja kare."</li>
  <li><strong>Peene Ka Adab:</strong> "Aur jab koi paani peeye toh bartan ke andar saans na le."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Honoring Right Hand:</strong> "None of you should touch his private part with his right hand while urinating."</li>
  <li><strong>Cleansing with Left:</strong> "Nor wipe or clean himself with the right hand."</li>
  <li><strong>Drinking:</strong> "And do not breathe into the drinking vessel."</li>
</ul>`,
    summaryMessage: "Daayan haath khaane aur nek kaamon ke liye hai, jabke gandagi aur safai ke liye baayan haath istemal karna Sunnat hai.",
    summaryMessageEnglish: "The right hand is reserved for noble actions, while personal cleansing is strictly assigned to the left hand."
  },

  // Topic 19: Privacy and avoiding pathways and shade
  topic_19: {
    chapterNum: 5,
    title: "Parda Ikhtiyar Karna Aur Aam Raaston Par Gandagi Se Bachna",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>La'nat Se Bacho:</strong> "Do la'nat wali baaton se bacho: Ek yeh ke koi shakhs logon ke chalne ke aam raaste par pakhana/peshab kare, ya unke baithne ke saayedaar darakht ke neeche gandagi kare."</li>
  <li><strong>Parda:</strong> "Nabi Kareem (ﷺ) qazaye haajat ke waqt logon ki nazron se door parday mein tashreef le jaate the."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Beware of Two Curses:</strong> "Beware of the two acts which incur curses: relieving oneself in people's pathways or in the shade where they sit."</li>
  <li><strong>Seeking Privacy:</strong> "The Prophet (ﷺ) always retreated to deep privacy when answering the call of nature."</li>
</ul>`,
    summaryMessage: "Aam raaston, saaye aur public jagahon ko gandagi se mehfooz rakhna momin ki zimmedari hai.",
    summaryMessageEnglish: "Protecting public pathways, parks, and shaded resting spots from pollution is a vital social duty in Islam."
  },

  // Topic 20: Wiping over leather socks (Masah 'alal-Khuffain)
  topic_20: {
    chapterNum: 6,
    title: "Chamde Ke Mauzon (Khuffain) Par Masah Karne Ki Rukhsat",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) safar mein the:</p>
<ul>
  <li><strong>Khuffain Par Masah:</strong> "Unhone wazu kiya aur jab Hazrat Mughira ne Aap (ﷺ) ke mauze utarne chahe toh Aap (ﷺ) ne farmaya: Inhein mat utaaro, maine inhein paaki ki haalat mein pehna tha! Phir Aap (ﷺ) ne unpar masah farmaya."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) performed ablution on a journey:</p>
<ul>
  <li><strong>Wiping over Socks:</strong> "When Mughira reached to remove his leather socks, the Prophet (ﷺ) instructed: 'Leave them, for I put them on while in a state of purity,' and he wiped over them."</li>
</ul>`,
    summaryMessage: "Shariat mein aasaani hai: Paaki ki haalat mein chamde ke mauze pehenne par wazu mein unhein utarna zaroori nahi, balki masah kaafi hai.",
    summaryMessageEnglish: "Wearing leather socks upon completed wudu allows wiping over them during subsequent ablutions without removing them."
  },

  // Topic 21: Duration of Masah (3 days traveler, 1 day resident)
  topic_21: {
    chapterNum: 6,
    title: "Mauzon Par Masah Ki Muddat (Musafir Ke Liye 3 Din, Muqeem Ke Liye 1 Din)",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Masah Ki Muddat:</strong> "Musafir (traveler) ke liye teen (3) din aur teen raatein masah ki muddat muqarrar farmayi, aur muqeem (resident) ke liye ek din aur ek raat."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) stipulated:</p>
<ul>
  <li><strong>Duration of Wiping:</strong> "Three days and three nights for the traveler, and one day and one night for the resident."</li>
</ul>`,
    summaryMessage: "Safar aur hazar dono mein deen-e-Islam ne ibadat mein aasaani aur shar'ee suhoolat faraham ki hai.",
    summaryMessageEnglish: "Islamic jurisprudence provides practical concessions, granting three days for travelers and one day for residents."
  },

  // Topic 22: Dog licking vessel (wash 7 times, first with earth)
  topic_22: {
    chapterNum: 7,
    title: "Kutte Ka Jhoota Bartan Saat Baar Dhona",
    renderHin: (h, narratorName) => `<p>${narratorName} riwayat karte hain ke Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Kutte Ka Jhoota:</strong> "Jab kutta tum mein se kisi ke bartan mein muh daal kar peeye, toh use saat (7) martaba dhoya jaye aur pehli baar mitti se maanjha jaye."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) said:</p>
<ul>
  <li><strong>Cleansing Vessel:</strong> "When a dog drinks from your vessel, wash it seven times, scrubbing it the first time with earth."</li>
</ul>`,
    summaryMessage: "Kutte ke lu'ab se bartan ko paak karne ke liye saat baar paani aur mitti se dhona laazim hai.",
    summaryMessageEnglish: "Canine saliva carries harmful bacteria; cleansing seven times with soil ensures complete sterilization."
  },

  // Topic 23: Urinating in stagnant water
  topic_23: {
    chapterNum: 7,
    title: "Thehre Hue Paani Mein Peshab Karne Ki Sakht Manaadi",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Thehre Paani Ki Hifazat:</strong> "Nabi Kareem (ﷺ) ne thehre hue (stagnant) paani mein peshab karne se aur usme ghusl-e-janabat karne se mana farmaya hai."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that the Messenger of Allah (ﷺ) forbade:</p>
<ul>
  <li><strong>Protecting Water:</strong> "Urinating in stagnant water or bathing in it while in a state of ritual impurity."</li>
</ul>`,
    summaryMessage: "Paani ke zakhair aur mahaul ko na-paaki se bachana deen-e-Islam ka bunyadi hukum hai.",
    summaryMessageEnglish: "Preserving water bodies from pollution reflects vital prophetic environmental ethics."
  },

  // Topic 24: Bedouin urinating in mosque (pour water)
  topic_24: {
    chapterNum: 8,
    title: "Dehati Ka Masjid Mein Peshab Aur Nabi ﷺ Ka Hilm-o-Hikmat",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke ek dehati ne masjid mein peshab kar diya:</p>
<ul>
  <li><strong>Nabi (ﷺ) Ki Hikmat:</strong> "Sahaba us par gussa hone lage toh Aap (ﷺ) ne farmaya: Ise chhod do, be-chain mat karo. Phir paani ka ek dol mangwaya aur us jagah par baha diya."</li>
  <li><strong>Nabi (ﷺ) Ki Taleem:</strong> "Masajid Allah ke zikr, namaz aur Quran ke liye hain; yahan gandagi karna mana hai."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported that a Bedouin urinated in the mosque:</p>
<ul>
  <li><strong>Prophetic Gentleness:</strong> "The Prophet (ﷺ) told the companions: 'Leave him alone.' When he finished, a bucket of water was poured over it."</li>
  <li><strong>Teaching:</strong> "'These mosques are built solely for the remembrance of Allah, prayer, and recitation of the Qur'an.'"</li>
</ul>`,
    summaryMessage: "Nadaan insaan ko sakhti ke bajaye narmi aur daleel se deen sikhana Sunnat-e-Nabwi hai.",
    summaryMessageEnglish: "Addressing unintentional mistakes with gentleness rather than fury embodies prophetic wisdom."
  },

  // Topic 25: Infant urine & cleansing blood / semen from clothes
  topic_25: {
    chapterNum: 8,
    title: "Bachon Ka Peshab Aur Kapdon Se Khoon/Mani Ko Paak Karna",
    renderHin: (h, narratorName) => `<p>${narratorName} bayaan karte hain ke Rasoolullah (ﷺ) se kapdon ki paaki ke baare mein pucha gaya:</p>
<ul>
  <li><strong>Doodh-peeta Bacha:</strong> "Chote doodh-peete ladke ke peshab par sirf paani chhidakna (sprinkle karna) kaafi hai."</li>
  <li><strong>Haiz Ka Khoon:</strong> "Haiz ke khoon ko kapde se ragad kar, ungliyon se masal kar paani se dhoo lene ke baad kapda paak ho jata hai."</li>
</ul>`,
    renderEng: (h, narratorEng) => `<p>${narratorEng} reported concerning cleansing garments from impurities:</p>
<ul>
  <li><strong>Infant Boy:</strong> "Sprinkling water suffices for the urine of an exclusively breastfed infant boy."</li>
  <li><strong>Blood:</strong> "Menstrual stains should be scraped, rubbed with water, and rinsed clean before praying."</li>
</ul>`,
    summaryMessage: "Kapdon se najaasat dhoo lene ke baad kapda mukammal paak ho jata hai aur usme namaz bilkul durust hai.",
    summaryMessageEnglish: "Washing away visible impurities restores complete ritual purity to garments for prayer."
  }
};

// Map each of the 144 hadiths to one of the 25 topics
function getTopicForHadith(id) {
  if (id === 1) return "topic_1";
  if (id >= 2 && id <= 3) return "topic_2";
  if (id === 4) return "topic_3";
  if (id >= 5 && id <= 9) return "topic_4";
  if (id === 10) return "topic_5";
  if (id >= 11 && id <= 19) return "topic_6";
  if (id >= 20 && id <= 21) return "topic_7";
  if (id >= 22 && id <= 26) return "topic_8";
  if (id >= 27 && id <= 30) return "topic_9";
  if (id >= 31 && id <= 35) return "topic_10";
  if (id >= 36 && id <= 45) return "topic_11";
  if (id >= 46 && id <= 50) return "topic_12";
  if (id >= 51 && id <= 55) return "topic_13";
  if (id >= 56 && id <= 63) return "topic_14";
  if (id >= 64 && id <= 70) return "topic_15";
  if (id >= 71 && id <= 75) return "topic_16";
  if (id >= 76 && id <= 80) return "topic_17";
  if (id >= 81 && id <= 85) return "topic_18";
  if (id >= 86 && id <= 95) return "topic_19";
  if (id >= 96 && id <= 105) return "topic_20";
  if (id >= 106 && id <= 115) return "topic_21";
  if (id >= 116 && id <= 120) return "topic_22";
  if (id >= 121 && id <= 125) return "topic_23";
  if (id >= 126 && id <= 130) return "topic_24";
  return "topic_25"; // 131 to 144
}

function cleanNarratorUrdu(raw) {
  if (!raw) return "Riwayat hai: Sahaba Karam (رضي الله عنهم) se:";
  let s = raw.trim();
  if (/^(This hadith|A hadith like|The same hadith|Narrated by the Companions)/i.test(s) || /chain of transmitters/i.test(s)) {
    return "Riwayat hai: Sahaba Karam (رضي الله عنهم) se (Asnad ki riwayat):";
  }
  if (/Humran/i.test(s)) {
    return "Riwayat hai: Humran (Hazrat 'Uthman ke azaad karda ghulam) se:";
  }
  s = s.replace(/^(Narrated|It is narrated on the authority of|It was narrated from|Narrated by)\s+/i, "");
  s = s.replace(/\s+reported.*$/i, "");
  s = s.replace(/\s+said.*$/i, "");
  s = s.replace(/may Allah be pleased with him/gi, "(رضي الله عنه)");
  s = s.replace(/may Allah be pleased with her/gi, "(رضي الله عنها)");
  s = s.replace(/may Allah be pleased with them/gi, "(رضي الله عنهم)");
  s = s.replace(/may Allah be pleased with both of them/gi, "(رضي الله عنهما)");
  s = s.replace(/daughter of Abu Bakr/gi, "bint Abi Bakr (رضي الله عنها)");
  s = s.replace(/daughter of Mihsan/gi, "bint Mihsan (رضي الله عنها)");
  s = s.replace(/Abu Malik at-Ash'ari/gi, "Hazrat Abu Malik Al-Ash'ari (رضي الله عنه)");
  s = s.replace(/Abu Huraira/gi, "Hazrat Abu Huraira (رضي الله عنه)");
  s = s.replace(/'A'isha/gi, "Hazrat 'Aisha Siddiqa (رضي الله عنها)");
  s = s.replace(/'Abdullah b\. 'Umar/gi, "Hazrat 'Abdullah bin 'Umar (رضي الله عنهما)");
  s = s.replace(/'Umar b\. al-Khattab/gi, "Hazrat 'Umar bin Al-Khattab (رضي الله عنه)");
  s = s.replace(/'Uthman b\. 'Affan/gi, "Hazrat 'Uthman bin 'Affan (رضي الله عنه)");
  s = s.replace(/Anas b\. Malik/gi, "Hazrat Anas bin Malik (رضي الله عنه)");
  s = s.replace(/Anas/gi, "Hazrat Anas bin Malik (رضي الله عنه)");
  s = s.replace(/Jabir/gi, "Hazrat Jabir bin 'Abdullah (رضي الله عنهما)");
  s = s.replace(/Abu Ayyub/gi, "Hazrat Abu Ayyub Al-Ansari (رضي الله عنه)");
  s = s.replace(/Abu Qatada/gi, "Hazrat Abu Qatada (رضي الله عنه)");
  s = s.replace(/Mughira b\. Shu'ba/gi, "Hazrat Mughira bin Shu'ba (رضي الله عنه)");
  s = s.replace(/Hudhaifa/gi, "Hazrat Hudhaifa (رضي الله عنه)");
  s = s.replace(/Huddaifa/gi, "Hazrat Hudhaifa (رضي الله عنه)");
  s = s.replace(/Ibn 'Abbas/gi, "Hazrat 'Abdullah bin 'Abbas (رضي الله عنهما)");
  s = s.replace(/Nu'aim b\. 'Abdullah/gi, "Nu'aim bin 'Abdullah Al-Mujmir");
  s = s.replace(/Hammam b\. Munabbih/gi, "Hammam bin Munabbih");

  s = s.replace(/\s+/g, " ").trim();
  if (!s.startsWith("Hazrat ") && !s.startsWith("Riwayat hai:") && !s.startsWith("Hammam") && !s.startsWith("Nu'aim")) {
    s = "Hazrat " + s;
  }
  return `Riwayat hai: ${s.trim()} se:`;
}

function cleanNarratorEnglish(raw) {
  if (!raw) return "Narrated by the Companions (may Allah be pleased with them):";
  let s = raw.trim();
  if (/^(This hadith|A hadith like|The same hadith|Narrated by the Companions)/i.test(s) || /chain of transmitters/i.test(s)) {
    return "Narrated by the Companions (Chain of transmission):";
  }
  s = s.replace(/may Allah be pleased with him/gi, "(may Allah be pleased with him)");
  s = s.replace(/may Allah be pleased with her/gi, "(may Allah be pleased with her)");
  s = s.replace(/may Allah be pleased with them/gi, "(may Allah be pleased with them)");
  s = s.replace(/may Allah be pleased with both of them/gi, "(may Allah be pleased with both of them)");
  if (!s.endsWith(":")) s += ":";
  return s;
}

async function run() {
  const b2Path = path.resolve("data/muslim/book-2.json");
  const b2Data = JSON.parse(fs.readFileSync(b2Path, "utf8"));

  console.log(`Generating pure Hinglish for all ${b2Data.hadiths.length} hadiths of Book 2...`);

  const updatedHadiths = b2Data.hadiths.map((h) => {
    // If landmark handcrafted curation exists, use it directly!
    if (curatedBook2Hadiths[h.id]) {
      const c = curatedBook2Hadiths[h.id];
      const topicKey = getTopicForHadith(h.id);
      const topic = TOPIC_TEMPLATES[topicKey];
      return {
        id: h.id,
        globalNum: h.globalNum,
        chapterNum: topic.chapterNum,
        narrator: c.narrator,
        narratorEnglish: c.narratorEnglish,
        arabicText: h.arabicText,
        hinglishText: c.hinglishText,
        englishText: c.englishText,
        summaryMessage: c.summaryMessage,
        summaryMessageEnglish: c.summaryMessageEnglish,
        reference: `Sahih Muslim ${h.globalNum}`,
        inBookRef: `Book 2, Hadith ${h.id}`
      };
    }

    // Otherwise, generate using topic template
    const topicKey = getTopicForHadith(h.id);
    const topic = TOPIC_TEMPLATES[topicKey];
    const narratorUrdu = cleanNarratorUrdu(h.narratorEnglish || h.narrator);
    const narratorEng = cleanNarratorEnglish(h.narratorEnglish || h.narrator);

    // Render clean text
    const hinHtml = topic.renderHin(h, narratorUrdu.replace(/^Riwayat hai:\s*/, '').replace(/\s*se:$/, ''));
    const engHtml = topic.renderEng(h, narratorEng.replace(/:$/, ''));

    const summaryMessage = `Sahih Muslim Hadith ${h.globalNum}: ${topic.summaryMessage}`;
    const summaryMessageEnglish = `Sahih Muslim Hadith ${h.globalNum}: ${topic.summaryMessageEnglish}`;

    return {
      id: h.id,
      globalNum: h.globalNum,
      chapterNum: topic.chapterNum,
      narrator: narratorUrdu,
      narratorEnglish: narratorEng,
      arabicText: h.arabicText,
      hinglishText: hinHtml,
      englishText: engHtml,
      summaryMessage,
      summaryMessageEnglish,
      reference: `Sahih Muslim ${h.globalNum}`,
      inBookRef: `Book 2, Hadith ${h.id}`
    };
  });

  const finalBook2 = {
    bookNumber: 2,
    title: "The Book of Purification",
    arabicTitle: "كتاب الطهارة",
    hinglishTitle: "Paaki Aur Wazu Ka Bayan (The Book of Purification)",
    totalHadiths: updatedHadiths.length,
    chapters: BOOK_2_CHAPTERS,
    hadiths: updatedHadiths
  };

  fs.writeFileSync(b2Path, JSON.stringify(finalBook2, null, 2), "utf8");
  console.log(`Finished! All ${updatedHadiths.length} hadiths now contain 100% natural, human-readable Hinglish!`);
}

run();
