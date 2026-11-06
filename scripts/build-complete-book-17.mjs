import fs from 'fs';

const rawData = JSON.parse(fs.readFileSync('data/bukhari/book-17.json', 'utf8'));

rawData.title = "Prostration During Recital of Quran";
rawData.arabicTitle = "كتاب سجود القرآن";
rawData.hinglishTitle = "Sujood-ul-Quran (Sajda-e-Tilawat)";

const chaptersConfig = {
  1: {
    title: "What is said regarding prostration during the recitation of the Qur'an and its Sunnah",
    arabicTitle: "باب مَا جَاءَ فِي سُجُودِ الْقُرْآنِ وَسُنَّتِهَا"
  },
  2: {
    title: "Prostration during the recitation of Surah As-Sajdah (Surah 32)",
    arabicTitle: "باب سَجْدَةِ تَنْزِيلُ السَّجْدَةُ"
  },
  3: {
    title: "Prostration while reciting Surah Sad (Surah 38)",
    arabicTitle: "بَابُ سَجْدَةِ {ص}"
  },
  4: {
    title: "The prostration in Surah An-Najm (Surah 53)",
    arabicTitle: "باب سَجْدَةِ النَّجْمِ",
    introArabic: "سَجَدَ فِيهَا ابْنُ مَسْعُودٍ، وَابْنُ عَبَّاسٍ، وَأَبُو هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُمْ.",
    introEnglish: 'Ibn Mas\'ud, Ibn Abbas, and Abu Hurairah (may Allah be pleased with them) prostrated during its recitation.',
    introHinglish: 'Hazrat Ibn Mas\'ud, Ibn Abbas aur Abu Hurairah (رضي الله عنهم) ne Surah An-Najm ki tilawat ke waqt sajda farmaya.'
  },
  5: {
    title: "The prostration of Muslims along with the pagans",
    arabicTitle: "باب سُجُودِ الْمُسْلِمِينَ مَعَ الْمُشْرِكِينَ. وَالْمُشْرِكُ نَجَسٌ لَيْسَ لَهُ وُضُوءٌ.",
    introArabic: "وَكَانَ ابْنُ عُمَرَ يَسْجُدُ عَلَى غَيْرِ وُضُوءٍ.",
    introEnglish: 'And Ibn Umar used to perform the prostration of recitation without ritual ablution.',
    introHinglish: 'Aur Hazrat Abdullah bin Umar (رضي الله عنهما) tilawat-e-quran ke sajde ko baghair wuzu ke bhi ada farma liya karte the.'
  },
  6: {
    title: "Whoever recited the verse of prostration and did not prostrate",
    arabicTitle: "باب مَنْ قَرَأَ السَّجْدَةَ وَلَمْ يَسْجُدْ"
  },
  7: {
    title: "Prostration while reciting Surah Al-Inshiqaq (Idha as-Sama'un-Shaqqat)",
    arabicTitle: "باب سَجْدَةِ ‏{‏إِذَا السَّمَاءُ انْشَقَّتْ‏}‏"
  },
  8: {
    title: "Whoever prostrated along with the prostration of the reciter (Qari)",
    arabicTitle: "باب مَنْ سَجَدَ لِسُجُودِ الْقَارِئِ",
    introArabic: "وَقَالَ ابْنُ عُمَرَ: سَجَدْنَا مَعَ النَّبِيِّ صلى الله عليه وسلم حَتَّى مَا يَجِدُ أَحَدُنَا مَوْضِعًا لِجَبْهَتِهِ.",
    introEnglish: 'And Ibn Umar said: "We prostrated with the Prophet ﷺ until some of us found no place for their foreheads."',
    introHinglish: 'Hazrat Ibn Umar (رضي الله عنهما) ne farmaya: "Hum Nabi Kareem ﷺ ke saath sajda karte the yahan tak ke bheed ki wajah se baaz ko sajda karne ki jagah na milti thi."'
  },
  9: {
    title: "The crowding of people when the Imam recites the verse of prostration",
    arabicTitle: "باب ازْدِحَامِ النَّاسِ إِذَا قَرَأَ الإِمَامُ السَّجْدَةَ"
  },
  10: {
    title: "Whoever holds that Allah has not made the prostration of recitation obligatory (fard)",
    arabicTitle: "باب مَنْ رَأَى أَنَّ اللَّهَ عَزَّ وَجَلَّ لَمْ يُوجِبِ السُّجُودَ",
    introArabic: "وَقَالَ عُمَرُ رَضِيَ اللَّهُ عَنْهُ: يَا أَيُّهَا النَّاسُ، إِنَّا نَمُرُّ بِالسُّجُودِ، فَمَنْ سَجَدَ فَقَدْ أَصَابَ، وَمَنْ لَمْ يَسْجُدْ فَلاَ إِثْمَ عَلَيْهِ.",
    introEnglish: 'Umar (may Allah be pleased with him) said: "O people! We pass by verses of prostration; whoever prostrates does well, and whoever does not prostrate commits no sin."',
    introHinglish: 'Hazrat Umar (رضي الله عنه) ne farmaya: "Aye logon! Hum aayat-e-sajda se guzarte hain, pas jisne sajda kiya usne achha kiya, aur jisne sajda na kiya us par koi gunaah nahi."'
  },
  11: {
    title: "Whoever recited the verse of Sajdah during prayer and prostrated",
    arabicTitle: "باب مَنْ قَرَأَ السَّجْدَةَ فِي الصَّلاَةِ فَسَجَدَ بِهَا"
  },
  12: {
    title: "Whoever does not find a place for prostration due to heavy crowding",
    arabicTitle: "باب مَنْ لَمْ يَجِدْ مَوْضِعًا لِلسُّجُودِ مِنَ الزِّحَامِ"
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

const b17Hadiths = {
  1067: {
    narrator: "Riwayat hai: Abdullah bin Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem ﷺ ne Makkah Mukarrama mein Surah An-Najm (Surah 53) ki tilawat farmayi aur aakhir mein sajda-e-tilawat kiya:</p>
<ul>
  <li><strong>Tamaam hazireen ka sajda:</strong> "Aap ﷺ ke saath wahan maujood tamaam logon ne sajda kiya, siwaye ek mutakabbir boodhe (Umayya bin Khalaf ya Utbah bin Rabi'ah) ke, usne zameen se ek mutthi kankariyan ya mitti uthayi aur apni peshani par laga kar kehne laga: 'Mere liye bas itna hi kafi hai!'"</li>
  <li><strong>Bad-tarin anjam:</strong> "Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya: 'Maine baad mein dekha ke wo shakhs Jung-e-Badr mein kufr ki halat hi mein qatal hua.'"</li>
</ul>`,
    englishText: `<p>The Prophet ﷺ recited Surah An-Najm (Surah 53) in Mecca and performed the prostration of recitation at its conclusion:</p>
<ul>
  <li><strong>Universal prostration:</strong> "Everyone present prostrated along with him, except an arrogant old man who took a handful of pebbles or earth, pressed it against his forehead, and said: 'This is sufficient for me!'"</li>
  <li><strong>Tragic end:</strong> "Ibn Mas'ud (may Allah be pleased with him) remarked: 'I witnessed that very man subsequently killed as a disbeliever at the Battle of Badr.'"</li>
</ul>`,
    summaryMessage: "Allah ke kalaam ke aage aji-zi aur sajda karna imaan ki alamat hai. Takabbur aur ghurur karne wale anjam-kaar zillat aur barbadi ka shikar hote hain.",
    summaryMessageEnglish: "Bowing in humility before the Divine Word is the supreme mark of faith. Arrogance and refusal to prostrate yield ignominious ruin.",
    reference: "Sahih al-Bukhari 1067",
    inBookRef: "Book 17, Hadith 1",
    uscMsaRef: "Vol. 2, Book 17, Hadith 1"
  },

  1068: {
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Hurairah (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Hurairah (رضي الله عنه) ne Jumu'ah ke din Fajr ki namaz ki masnoon qirat bayaan farmayi:</p>
<ul>
  <li><strong>Pehli rakat mein Surah As-Sajdah:</strong> "Nabi Kareem ﷺ Jumu'ah ke din Fajr ki namaz ki pehli rakat mein 'Alif-Lam-Meem Tanzeel' (Surah As-Sajdah, Surah 32) padha karte the aur sajda-e-tilawat ada farmate the."</li>
  <li><strong>Doosri rakat mein Surah Ad-Dahr:</strong> "Aur doosri rakat mein 'Hal ata 'alal-insan' (Surah Ad-Dahr / Al-Insan, Surah 76) tilawat farmaya karte the."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (may Allah be pleased with him) detailed the Sunnah recitation of Friday dawn prayer:</p>
<ul>
  <li><strong>Surah As-Sajdah in the first rak'a:</strong> "On Fridays, the Prophet ﷺ used to recite Surah As-Sajdah (Surah 32) in the first rak'a of Fajr prayer, performing the prostration of recitation."</li>
  <li><strong>Surah Ad-Dahr in the second rak'a:</strong> "And he recited Surah Ad-Dahr / Al-Insan (Surah 76) in the second rak'a."</li>
</ul>`,
    summaryMessage: "Jumu'ah ke din Fajr ki namaz mein Surah As-Sajdah aur Surah Ad-Dahr ki tilawat sunnat hai, kyunki in dono suraton mein insaniyat ki takhleeq, roohani anjam aur Qayamat ka zikr hai.",
    summaryMessageEnglish: "Reciting Surah As-Sajdah and Surah Ad-Dahr in Friday Fajr prayer is an established Sunnah, reminding believers of creation, the resurrection, and ultimate accountability.",
    reference: "Sahih al-Bukhari 1068",
    inBookRef: "Book 17, Hadith 2",
    uscMsaRef: "Vol. 2, Book 17, Hadith 2"
  },

  1069: {
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Abbas (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) ne Surah Sad (Surah 38) ke sajde ke muta'alliq farmaya:</p>
<ul>
  <li><strong>Sajda-e-Tauba o Shukr:</strong> "Surah Sad ka sajda aza'im-e-sujood (wajib ya taakidi sajdon) mein se nahi hai, lekin maine Nabi Kareem ﷺ ko is aayat par sajda karte hue dekha hai."</li>
</ul>`,
    englishText: `<p>Abdullah bin Abbas (may Allah be pleased with both of them) stated concerning Surah Sad (Surah 38):</p>
<ul>
  <li><strong>Prostration of repentance and gratitude:</strong> "The prostration in Surah Sad is not among the strictly emphasized prostrations ('Aza'im), yet I observed the Prophet ﷺ prostrating while reciting it."</li>
</ul>`,
    summaryMessage: "Surah Sad mein Hazrat Dawood (عليه السلام) ki tauba aur unki bargah-e-ilahi mein ruju ka zikr hai. Is par sajda karna sunnat-e-anbiya aur bakhshish ki iltija hai.",
    summaryMessageEnglish: "The prostration in Surah Sad commemorates the repentance of Prophet Dawud (peace be upon him); prostrating upon it aligns with prophetic gratitude and humble return to Allah.",
    reference: "Sahih al-Bukhari 1069",
    inBookRef: "Book 17, Hadith 3",
    uscMsaRef: "Vol. 2, Book 17, Hadith 3"
  },

  1070: {
    narrator: "Riwayat hai: Abdullah bin Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem ﷺ ne Surah An-Najm (Surah 53) tilawat farmayi aur aakhir mein sajda kiya:</p>
<ul>
  <li><strong>Poore majme ka sajda:</strong> "Wahan maujood logon mein se koi ek shakhs bhi aisa na bacha jisne sajda na kiya ho; siwaye ek mutakabbir shakhs ke jisne zameen se kankariyan utha kar peshani se laga leen aur kaha: 'Mere liye yehi kafi hai!' Baad mein maine dekha ke wo kufr ki halat mein mara gaya."</li>
</ul>`,
    englishText: `<p>The Prophet ﷺ recited Surah An-Najm (Surah 53) and prostrated at its end:</p>
<ul>
  <li><strong>A collective bowing:</strong> "Not a single soul among the congregation remained except that they prostrated, save one arrogant man who merely lifted a handful of pebbles to his face, saying: 'This is enough for me!' Later I witnessed him slain as an unrepentant disbeliever."</li>
</ul>`,
    summaryMessage: "Quran-e-Majeed ki aayat-e-sajda sun kar khushu aur inkisari ke saath sajda-raiz ho jana chahiye, kyunki sajda na karna shaitani takabbur ki nishani hai.",
    summaryMessageEnglish: "Hearing verses of prostration commands reverent submission; scorning the physical act of prostration mirrors Satanic pride and leads to spiritual ruin.",
    reference: "Sahih al-Bukhari 1070",
    inBookRef: "Book 17, Hadith 4",
    uscMsaRef: "Vol. 2, Book 17, Hadith 4"
  },

  1071: {
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Abbas (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) ne Surah An-Najm ke azeem ijtima ka zikr karte hue farmaya:</p>
<ul>
  <li><strong>Kalam-e-Rabbani ka aijaz:</strong> "Nabi Kareem ﷺ ne Surah An-Najm ki tilawat par sajda kiya, aur aapke saath musalmano, mushrikeen, jinnaat aur insano sabhi ne sajda kiya (Quran ke taaseer-o-haibat ke aage kisi ka bas na chala)."</li>
</ul>`,
    englishText: `<p>Abdullah bin Abbas (may Allah be pleased with both of them) recounted the extraordinary impact of Surah An-Najm:</p>
<ul>
  <li><strong>The overpowering majesty of the Quran:</strong> "The Prophet ﷺ prostrated upon reciting Surah An-Najm, and with him prostrated the Muslims, the pagans, the jinn, and all mankind present (compelled by the sheer transcendent majesty of the Quran)."</li>
</ul>`,
    summaryMessage: "Kalamullah mein aisi be-misaal haibat aur roohani taseer hai ke Makkah ke mutakabbir mushrikeen bhi be-ikhtiyar sajde mein gir pade the.",
    summaryMessageEnglish: "The Word of Allah possesses such transcendent majesty that even stubborn pagan persecutors fell involuntarily into prostration upon hearing its awe-inspiring verses.",
    reference: "Sahih al-Bukhari 1071",
    inBookRef: "Book 17, Hadith 5",
    uscMsaRef: "Vol. 2, Book 17, Hadith 5"
  },

  1072: {
    narrator: "Riwayat hai: Zaid bin Thabit (رضي الله عنه) se:",
    narratorEnglish: "Narrated Zaid bin Thabit (may Allah be pleased with him):",
    hinglishText: `<p>Ata bin Yasar ne bataya ke maine Hazrat Zaid bin Thabit (رضي الله عنه) se sajda-e-tilawat ke baare mein daryaft kiya:</p>
<ul>
  <li><strong>Surah An-Najm ki tilawat:</strong> "Zaid bin Thabit (رضي الله عنه) ne farmaya: 'Maine Nabi Kareem ﷺ ke samne Surah An-Najm ki tilawat ki, aur aap ﷺ ne us mein sajda nahi kiya (kyunki sajda-e-tilawat har haal mein wajib nahi balki sunnat-o-ikhtiyari hai).'"</li>
</ul>`,
    englishText: `<p>Ata bin Yasar reported that he asked Zaid bin Thabit (may Allah be pleased with him) concerning the prostration of recitation:</p>
<ul>
  <li><strong>Reciting Surah An-Najm before the Prophet:</strong> "Zaid bin Thabit replied: 'I recited Surah An-Najm before the Prophet ﷺ, and he did not prostrate upon that occasion (demonstrating that prostration of recitation is permissible to omit without sin).'"</li>
</ul>`,
    summaryMessage: "Sajda-e-tilawat har martaba lazmi aur farz nahi hota; Rasoolullah ﷺ ne baaz auqat sajda na karke ummat ko aasani aur jawaz ki daleel ata farmayi.",
    summaryMessageEnglish: "The prostration of recitation is not an immutable obligation on every single recital; omitting it on occasion affirms flexibility and legal permissibility for the Ummah.",
    reference: "Sahih al-Bukhari 1072",
    inBookRef: "Book 17, Hadith 6",
    uscMsaRef: "Vol. 2, Book 17, Hadith 6"
  },

  1073: {
    narrator: "Riwayat hai: Zaid bin Thabit (رضي الله عنه) se:",
    narratorEnglish: "Narrated Zaid bin Thabit (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Zaid bin Thabit (رضي الله عنه) ne riwayat farmayi:</p>
<ul>
  <li><strong>Sajda na karna:</strong> "Maine Nabi Kareem ﷺ ke samne Surah An-Najm ki qirat ki, to aap ﷺ ne us mein sajda ada nahi farmaya."</li>
</ul>`,
    englishText: `<p>Zaid bin Thabit (may Allah be pleased with him) narrated:</p>
<ul>
  <li><strong>Non-prostration on that occasion:</strong> "I recited Surah An-Najm in the presence of the Prophet ﷺ, and he did not perform a prostration."</li>
</ul>`,
    summaryMessage: "Sajda-e-tilawat chhod dene par koi gunaah nahi hota, albatta sajda karna azeem ajr aur sunnat-e-nabawi par amal hai.",
    summaryMessageEnglish: "Omitting the prostration of recitation does not incur sin, while performing it remains highly rewarded and praiseworthy.",
    reference: "Sahih al-Bukhari 1073",
    inBookRef: "Book 17, Hadith 7",
    uscMsaRef: "Vol. 2, Book 17, Hadith 7"
  },

  1074: {
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Hurairah (may Allah be pleased with him):",
    hinglishText: `<p>Abu Salama ne bataya ke maine Hazrat Abu Hurairah (رضي الله عنه) ko Surah Al-Inshiqaq ('Idha as-Sama'un-Shaqqat', Surah 84) tilawat karte dekha aur unhone us par sajda kiya:</p>
<ul>
  <li><strong>Abu Salama ka sawal:</strong> "Maine pucha: 'Aye Abu Hurairah! Kya aap is surat par sajda karte hain?'"</li>
  <li><strong>Abu Hurairah (رضي الله عنه) ka irshad:</strong> "Unhone farmaya: 'Agar maine Rasoolullah ﷺ ko is par sajda karte na dekha hota, to main kabhi is par sajda na karta (mera har amal Rasoolullah ﷺ ki iqtida mein hai).'"</li>
</ul>`,
    englishText: `<p>Abu Salama reported that he observed Abu Hurairah (may Allah be pleased with him) reciting Surah Al-Inshiqaq (Surah 84) and prostrating upon it:</p>
<ul>
  <li><strong>Abu Salama's question:</strong> "I asked: 'O Abu Hurairah! Do you perform prostration upon this Surah?'"</li>
  <li><strong>Abu Hurairah's conviction:</strong> "He replied: 'Had I not witnessed Allah's Messenger ﷺ prostrating upon it, I would never have prostrated upon it (my action strictly adheres to prophetic example).'"</li>
</ul>`,
    summaryMessage: "Sahaba-e-Kiram ka har amal mutlaqan Rasoolullah ﷺ ki sunnat ki iqtida aur pairwi par mabni hota tha; Mufassal suraton mein bhi sajda-e-tilawat saabit hai.",
    summaryMessageEnglish: "The Companions based their religious devotions purely upon authentic prophetic precedence; prostrating in the short Mufassal chapters is firmly confirmed.",
    reference: "Sahih al-Bukhari 1074",
    inBookRef: "Book 17, Hadith 8",
    uscMsaRef: "Vol. 2, Book 17, Hadith 8"
  },

  1075: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Abdullah bin Umar (رضي الله عنهما) ne Rasoolullah ﷺ ki iqtida mein sajde ka tareeqa bayaan farmaya:</p>
<ul>
  <li><strong>Imam ke saath sajda:</strong> "Nabi Kareem ﷺ jab aisi surat tilawat farmate jismein sajda-e-tilawat hota, to aap ﷺ sajda karte aur hum bhi aapke saath sajda karte the; yahan tak ke bheed ki wajah se hum mein se baaz ko apni peshani rakhne ki jagah tak na milti thi (to wo apne aage wale bhai ki pusht par sajda kar lete the)."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (may Allah be pleased with both of them) recounted prostrating behind Allah's Messenger ﷺ:</p>
<ul>
  <li><strong>Prostrating with the Prophet:</strong> "Whenever the Prophet ﷺ recited a Surah containing a verse of prostration, he would prostrate and we would immediately prostrate along with him; to the extent that due to dense crowding, some of us could barely find space on the floor for their foreheads."</li>
</ul>`,
    summaryMessage: "Jab Imam aayat-e-sajda tilawat kare to muqtadiyon par lazim hai ke wo Imam ke saath foran sajda karein. Agar bheed ki wajah se zameen par jagah na mile to aage wale ki pusht par sajda kar lena jaiz hai.",
    summaryMessageEnglish: "Followers must prostrate promptly when the Imam recites a verse of Sajdah. In extreme overcrowding, prostrating upon the back of the companion in front is legally accommodated.",
    reference: "Sahih al-Bukhari 1075",
    inBookRef: "Book 17, Hadith 9",
    uscMsaRef: "Vol. 2, Book 17, Hadith 9"
  },

  1076: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Abdullah bin Umar (رضي الله عنهما) ne riwayat farmayi:</p>
<ul>
  <li><strong>Surah As-Sajdah par ijtemai sajda:</strong> "Jab Nabi Kareem ﷺ Surah As-Sajdah tilawat farmate aur hum aapke hamrah hote, to aap ﷺ sajda karte aur hum bhi aapke saath sajda karte the; aur itna shadeed izdeham (rush) hota tha ke hum mein se kisi ko apni peshani rakhne ki jagah na milti thi."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (may Allah be pleased with both of them) narrated:</p>
<ul>
  <li><strong>Congregational prostration upon Surah As-Sajdah:</strong> "Whenever the Prophet ﷺ recited Surah As-Sajdah while we were in his company, he would prostrate and we would all prostrate with him; the rush was so dense that some among us could find no open spot to place their foreheads."</li>
</ul>`,
    summaryMessage: "Sajda-e-tilawat par poori jama'at ka ba-yak-waqt sajde mein gir padna roohani ittehad aur deen-e-Islam ki azeem shan ka ailaan hai.",
    summaryMessageEnglish: "The entire congregation dropping simultaneously into prostration manifests profound spiritual harmony and communal reverence for the divine word.",
    reference: "Sahih al-Bukhari 1076",
    inBookRef: "Book 17, Hadith 10",
    uscMsaRef: "Vol. 2, Book 17, Hadith 10"
  },

  1077: {
    narrator: "Riwayat hai: Rabiah bin Abdullah bin al-Hudayr (رحمه الله) se:",
    narratorEnglish: "Narrated Rabiah bin Abdullah bin al-Hudayr (may Allah have mercy on him):",
    hinglishText: `<p>Rabiah bin Abdullah ne Hazrat Umar bin Khattab (رضي الله عنه) ka waqia bayan kiya:</p>
<ul>
  <li><strong>Pehle Jumu'ah par sajda karna:</strong> "Hazrat Umar (رضي الله عنه) ne Jumu'ah ke din minbar par khade hokar Surah An-Nahl (Surah 16) ki tilawat farmayi; jab aayat-e-sajda aayi to aap minbar se neeche utare, sajda kiya aur tamaam logon ne bhi sajda kiya."</li>
  <li><strong>Agle Jumu'ah par wazahat:</strong> "Agle Jumu'ah aapne dobara wahi surat padhi aur jab aayat-e-sajda aayi to farmaya: 'Aye logon! Hum aayat-e-sajda se guzarte hain; pas jisne sajda kiya usne theek kiya aur sawab paya, aur jisne sajda na kiya us par koi gunaah nahi!' Aur Hazrat Umar ne is baar sajda nahi kiya."</li>
  <li><strong>Ibn Umar ka azafa:</strong> "Hazrat Nafi' ne Ibn Umar se mazeed riwayat kiya ke Allah ne sajda-e-tilawat ko hum par farz nahi kiya, balki ye hamari marzi (ikhtiyar) par hai."</li>
</ul>`,
    englishText: `<p>Rabiah bin Abdullah bin al-Hudayr recounted an insightful episode concerning Umar bin Al-Khattab (may Allah be pleased with him):</p>
<ul>
  <li><strong>Prostrating on the first Friday:</strong> "Umar bin Al-Khattab recited Surah An-Nahl (Surah 16) on the pulpit on a Friday; upon reaching the verse of prostration, he descended from the minbar, prostrated, and all the people prostrated along with him."</li>
  <li><strong>Educating the congregation the following week:</strong> "On the subsequent Friday he recited the same Surah, and reaching the verse of prostration he declared: 'O people! We recite verses of prostration; whoever prostrates has done correctly, but whoever does not prostrate commits no sin!' And Umar chose not to prostrate on that day."</li>
  <li><strong>Ibn Umar's addition:</strong> "Nafi' added from Ibn Umar: 'Indeed Allah has not made the prostration of recitation obligatory, unless we choose to perform it.'"</li>
</ul>`,
    summaryMessage: "Sajda-e-tilawat wajib ya farz nahi balki sunnat-e-muakkadah hai. Hazrat Umar (رضي الله عنه) ne ummat ko feham-e-deen aur aasani sikhane ke liye amlan sajda chhod kar dikhaya taake log ise farz na samajh baithein.",
    summaryMessageEnglish: "The prostration of recitation is a praised Sunnah rather than an immutable obligation. Umar's (may Allah be pleased with him) conscious omission on the minbar demonstrated foundational pedagogical wisdom, ensuring believers did not mistake voluntary worship for mandatory duty.",
    reference: "Sahih al-Bukhari 1077",
    inBookRef: "Book 17, Hadith 11",
    uscMsaRef: "Vol. 2, Book 17, Hadith 11"
  },

  1078: {
    narrator: "Riwayat hai: Abu Rafi' (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Rafi' (may Allah be pleased with him):",
    hinglishText: `<p>Abu Rafi' ne farmaya: "Maine Hazrat Abu Hurairah (رضي الله عنه) ke peeche Isha ki namaz ada ki, unhone 'Idha as-Sama'un-Shaqqat' (Surah Al-Inshiqaq) tilawat ki aur namaz ke andar sajda-e-tilawat kiya:</p>
<ul>
  <li><strong>Abu Rafi' ka istifsaar:</strong> "Maine namaz ke baad pucha: 'Ye kaisa sajda tha?'"</li>
  <li><strong>Abu Hurairah (رضي الله عنه) ka jawaab:</strong> "Unhone farmaya: 'Maine Abul Qasim (Rasoolullah ﷺ) ke peeche is aayat par namaz mein sajda kiya tha, pas main hamesha is par sajda karta rahunga yahan tak ke main aap ﷺ se (Aakhirat mein) mulaqat karoon.'"</li>
</ul>`,
    englishText: `<p>Abu Rafi' reported: "I offered the 'Isha prayer behind Abu Hurairah (may Allah be pleased with him); he recited Surah Al-Inshiqaq and prostrated during the prayer:</p>
<ul>
  <li><strong>Abu Rafi's inquiry:</strong> "After concluding the prayer, I asked: 'What was this prostration?'"</li>
  <li><strong>Abu Hurairah's steadfast commitment:</strong> "He answered: 'I prostrated upon this verse behind Abul-Qasim (the Prophet ﷺ), and I shall never cease prostrating upon it until I meet him again in the Hereafter.'"</li>
</ul>`,
    summaryMessage: "Farz namaz (jaise Isha) ke dauran aayat-e-sajda aane par namaz hi ke andar sajda-e-tilawat ada karna sunnat hai.",
    summaryMessageEnglish: "Performing the prostration of recitation mid-prayer upon reciting an applicable verse during obligatory prayers like 'Isha is an established Sunnah.",
    reference: "Sahih al-Bukhari 1078",
    inBookRef: "Book 17, Hadith 12",
    uscMsaRef: "Vol. 2, Book 17, Hadith 12"
  },

  1079: {
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Abdullah bin Umar (رضي الله عنهما) ne riwayat farmayi:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ki iqtida:</strong> "Nabi Kareem ﷺ jab aisi surat tilawat farmate jismein sajda hota, to aap ﷺ sajda karte aur hum bhi aapke saath sajda karte the; yahan tak ke hum mein se baaz logon ko bheed ki shiddat ki wajah se peshani zameen par rakhne ki jagah tak na milti thi."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (may Allah be pleased with both of them) narrated:</p>
<ul>
  <li><strong>Following the Prophet:</strong> "Whenever the Prophet ﷺ recited a Surah containing a verse of prostration, he would prostrate and we would prostrate along with him; to the extent that due to the heavy crowding, some of us could not even find an empty place on the floor for our foreheads."</li>
</ul>`,
    summaryMessage: "Sajda-e-tilawat sunte hi foran tasleem-o-raza ke saath sajde mein girna momin ki sifat hai, aur zameen par jagah na milne par jahan mumkin ho tawazu se sajda kiya jaye.",
    summaryMessageEnglish: "Dropping into prostration immediately upon hearing the Divine command is the hallmark of believers, accommodated with flexibility whenever physical space is constrained.",
    reference: "Sahih al-Bukhari 1079",
    inBookRef: "Book 17, Hadith 13",
    uscMsaRef: "Vol. 2, Book 17, Hadith 13"
  }
};

rawData.hadiths = rawData.hadiths.map(h => {
  const upd = b17Hadiths[h.globalNum];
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

fs.writeFileSync('data/bukhari/book-17.json', JSON.stringify(rawData, null, 2), 'utf8');
console.log('Successfully written complete Book 17 with all', rawData.hadiths.length, 'hadiths and', rawData.chapters.length, 'chapters.');

