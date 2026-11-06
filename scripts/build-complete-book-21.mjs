// scripts/build-complete-book-21.mjs
import fs from 'fs';

const b21Path = 'data/bukhari/book-21.json';
const book21 = JSON.parse(fs.readFileSync(b21Path, 'utf8'));

// 1. Update book-level metadata
book21.hinglishTitle = 'Namaz Ke Dauran Ke Aamaal Aur Afaal';

// 2. Chapters data with Hinglish titles and intros
const chapterMap = {
  1: {
    titleHinglish: "Namaz Ke Dauran Zaroorat Ke Waqt Haath Ka Sahara Lena",
    introHinglish: `Ibn Abbas (رضي الله عنهما) ne farmaya: "Insaan namaz mein apne jism ke kisi hisse se madad le sakta hai." Aur Abu Ishaq ne namaz ke dauran apni topi utaari aur phir wapas pehan li. Aur Ali (رضي الله عنه) apni daayein hatheli ko baayein kalai par rakhte the, siwaye us waqt ke jab jism par khujli karni hoti ya kapda theek karna hota (to haath utha lete the).`
  },
  2: {
    titleHinglish: "Namaz Mein Baat-Cheet Ki Mumaaniat",
  },
  3: {
    titleHinglish: "Namaz Mein Mardon Ke Liye 'SubhanAllah' Aur 'Alhamdulillah' Kehna",
  },
  4: {
    titleHinglish: "Namaz Mein Kisi Ka Naam Lena Ya Na-Waqfiyat Mein Salaam Ka Jawab Dena",
  },
  5: {
    titleHinglish: "Namaz Mein Dastak Ya Taali (Tasfeeq) Sirf Auraton Ke Liye Hai",
  },
  6: {
    titleHinglish: "Namaz Ke Dauran Kisi Zaroorat Ke Tehat Aage Badhna Ya Peeche Hatna",
    introHinglish: `Yeh riwayat Sahl bin Sa'd (رضي الله عنه) ne Nabi Kareem (ﷺ) se bayaan farmayi hai.`
  },
  7: {
    titleHinglish: "Agar Maa Apne Bete Ko Namaz Ke Dauran Pukare To Kya Kare",
  },
  8: {
    titleHinglish: "Namaz Ke Dauran Sajde Ki Jagah Se Kankariyan Hatana",
  },
  9: {
    titleHinglish: "Sajde Ki Jagah Kapda Bichhana (Garmi Ya Gard Se Bachne Ke Liye)",
  },
  10: {
    titleHinglish: "Namaz Ke Dauran Jaayez Aur Mubah Harakat (Jaise Bachhe Ko Uthana)",
  },
  11: {
    titleHinglish: "Agar Namaz Ke Dauran Sawari Ya Janwar Chhoot Kar Bhaag Jaye",
    introHinglish: `Qatada ne farmaya: "Agar chor kisi namazi ke kapde chura kar bhaag jaye, to woh namaz chhod kar chor ke peeche daud sakta hai."`
  },
  12: {
    titleHinglish: "Namaz Ke Dauran Phoonk Maarna Ya Thookna",
    introHinglish: `Aur Abdullah bin Amr (رضي الله عنهما) ne riwayat kiya ke Nabi Kareem (ﷺ) ne namaz-e-kusoof (sooraj grahan) ke sajde mein phoonk maari thi.`
  },
  13: {
    titleHinglish: "Agar Mard Na-Waqfiyat Mein Namaz Mein Taali Baja De To Namaz Faasid Nahi Hoti",
    introHinglish: `(Yeh riwayat Sahl bin Sa'd ne Nabi Kareem ﷺ se bayaan ki hai).`
  },
  14: {
    titleHinglish: "Jab Namazi Se Aage Badhne Ya Intezar Karne Ko Kaha Jaye Aur Woh Intezar Kare To Koi Haraj Nahi",
  },
  15: {
    titleHinglish: "Namaz Ki Halat Mein Salaam Ka Jawab Zuban Se Na Dena",
  },
  16: {
    titleHinglish: "Namaz Mein Kisi Ahem Zaroorat Ke Waqt Haath Uthana (Dua Ya Ishaare Ke Liye)",
  },
  17: {
    titleHinglish: "Namaz Mein Kamar Par Haath Rakhne (Khasr) Ki Mumaaniat",
  },
  18: {
    titleHinglish: "Namaz Ke Dauran Kisi Deeni Ya Duniwi Maamle Ka Khayal Aana",
    introHinglish: `Umar Farooq (رضي الله عنه) ne farmaya: "Main namaz mein rehte hue (Allah ke raste mein) apne lashkaron ki tayyari aur tanzim ke baare mein soch leta hoon."`
  }
};

book21.chapters = book21.chapters.map(c => {
  const upd = chapterMap[c.num];
  if (upd) {
    if (upd.titleHinglish) c.titleHinglish = upd.titleHinglish;
    if (upd.introHinglish) c.introHinglish = upd.introHinglish;
  }
  return c;
});

// 3. Hadiths data
const updatedHadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Kuraib (rahimahullah) se:",
    narratorEnglish: "Narrated: Kuraib (rahimahullah):",
    hinglishText: `<p>Abdullah bin Abbas (رضي الله عنهما) ne bayaan kiya ke unhone apni khala Ummul Momineen Maimuna (رضي الله عنها) ke ghar ek raat guzaari:</p>
<ul>
  <li><strong>Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> "Main bistar ke arzan (chaudaai ke rukh) par soya jabke Rasoolullah (ﷺ) aur meri khala bistar ke tool (lambaai ke rukh) par soye. Rasoolullah (ﷺ) aadhi raat tak ya usse thoda pehle ya baad tak sote rahe. Phir Aap (ﷺ) bedaar hue aur baith kar apne haath se chehre mubarak se neend ke asraat ko mitane lage. Phir Aapne Surah Aal-e-Imran ki aakhri das (10) aayatein tilawat farmayi. Uske baad Aap ek latke hue mashkize ki taraf gaye aur behtareen halka wuzu farmaya, phir namaz ke liye khade ho gaye."</li>
  <li><strong>Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> "Main bhi utha aur usi tarah wuzu kiya jaise Aapne kiya tha, phir ja kar Aapke baayein (left) taraf khada ho gaya. Rasoolullah (ﷺ) ne apna daayaan haath mere sar par rakha, mera daayaan kaan pakad kar usey maroda aur mujhe ghuma kar apne daayein (right) taraf khada kar liya."</li>
</ul>`,
    englishText: `<p>Abdullah bin Abbas (رضي الله عنهما) reported spending a night in the apartment of his maternal aunt, Mother of the Believers Maymuna (رضي الله عنها):</p>
<ul>
  <li><strong>Ibn Abbas (رضي الله عنهما) said:</strong> "I slept across the width of the mattress, while the Messenger of Allah (ﷺ) and his wife slept along its length. The Messenger of Allah (ﷺ) slept until midnight or slightly before or after it. He then woke up, sat upright, and wiped sleep from his face with his hand. He recited the concluding ten verses of Surah Ali 'Imran. Then he walked over to a suspended waterskin, performed a light yet thorough ablution, and stood up to pray."</li>
  <li><strong>Ibn Abbas (رضي الله عنهما) added:</strong> "I also stood up and performed ablution exactly as he had done, then positioned myself on his left side. The Messenger of Allah (ﷺ) placed his right hand upon my head, gently took hold of my right ear, twisting it slightly, and drew me around to stand on his right side."</li>
</ul>`,
    summaryMessage: 'Namaz ke dauran agar koi galat taraf khada ho to imam usey haath pakad kar sahi jagah (daayein janib) kar sakta hai.',
    summaryMessageEnglish: 'Minor physical adjustments during prayer, such as guiding a follower from the left to the right side of the Imam, do not invalidate the prayer.'
  },
  {
    id: 2,
    narrator: "Riwayat hai: Zaid bin Arqam (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Zaid bin Arqam (رضي الله عنه):",
    hinglishText: `<p>Zaid bin Arqam (رضي الله عنه) ne namaz mein guftagu ki mumaaniat ke baare mein bayaan kiya:</p>
<ul>
  <li><strong>Zaid bin Arqam (رضي الله عنه) ne farmaya:</strong> "Hum Rasoolullah (ﷺ) ke zamaane mein namaz ke dauran baatein kar liya karte the; ek shakhs namaz hi mein apne barabar wale se apni zaroorat ki baat keh deta tha. Yahan tak ke Quran-e-Kareem ki yeh aayat naazil hui: 'Hafizoo 'alas-salawati was-salatil-wusta wa qoomoo lillahi qaniteen' (Apni namazon ki hifazat karo khaas kar darmiyani namaz ki, aur Allah ke huzoor ba-adab khamosh khade raho — Surah Al-Baqarah: 238). Iske baad humein namaz mein khamosh rehne ka hukm diya gaya aur baat karne se mana farma diya gaya."</li>
</ul>`,
    englishText: `<p>Zaid bin Arqam (رضI الله عنه) explained the historical transition prohibiting verbal conversation during prayer:</p>
<ul>
  <li><strong>Zaid bin Arqam (رضي الله عنه) said:</strong> "We used to speak during prayer in the lifetime of the Messenger of Allah (ﷺ); a man would speak to his companion standing beside him concerning his personal needs, until the divine revelation descended: 'Maintain with care the [obligatory] prayers and [in particular] the middle prayer and stand before Allah, devoutly obedient [in silent devotion]' (Surah Al-Baqarah: 2:238). We were subsequently commanded to observe silence and forbidden from conversing."</li>
</ul>`,
    summaryMessage: 'Namaz mein aam guftagu karna qatai haraam hai; namaz sirf Allah ke zikr, quran aur dua ke liye makhsoos hai.',
    summaryMessageEnglish: 'Ordinary conversation is strictly prohibited during prayer; the prayer is exclusively dedicated to the remembrance of Allah and Qur’anic recitation.'
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abdullah bin Mas'ood (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Mas'ud (رضي الله عنه):",
    hinglishText: `<p>Abdullah bin Mas'ood (رضي الله عنه) ne namaz mein salaam ke jawab ke baare mein farmaya:</p>
<ul>
  <li><strong>Ibn Mas'ood (رضي الله عنه) ne farmaya:</strong> "Hum Nabi Kareem (ﷺ) ko namaz ki halat mein salaam kiya karte the aur Aap (ﷺ) hamare salaam ka jawab diya karte the. Phir jab hum Najashi (Habsha) ke mulk se wapas aaye, to maine Nabi Kareem (ﷺ) ko namaz padhte dekha aur salaam arz kiya, magar Aapne jawab nahi diya. Namaz se faarigh hokar Aap (ﷺ) ne farmaya: 'Inna fis-salati shughla' (Beshak namaz mein bandah ek azeem mashghuliyat aur khushu mein hota hai)."</li>
</ul>`,
    englishText: `<p>Abdullah bin Mas'ud (رضي الله عنه) described the abrogation of verbally returning greetings in prayer:</p>
<ul>
  <li><strong>Ibn Mas'ud (رضي الله عنه) said:</strong> "We used to greet the Prophet (ﷺ) while he was engaged in prayer and he would return our greeting. However, when we returned from the land of the Negus (Abyssinia), I approached the Prophet (ﷺ) while he was praying and greeted him, but he did not respond. Upon concluding the prayer, he turned and said: 'Indeed, in prayer one is occupied with a far more serious matter.'"</li>
</ul>`,
    summaryMessage: 'Namaz ke dauran zuban se salaam ka jawab dena jaayez nahi kyunki namazi Allah ke huzoor mashghool hota hai.',
    summaryMessageEnglish: 'Verbally returning peace greetings during prayer is invalid, as the worshipper is completely engrossed in direct communion with Allah.'
  },
  {
    id: 4,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Banu Amr bin Awf (Quba) ke darmiyan aapas mein kuch ikhtilaaf ho gaya tha. Rasoolullah (ﷺ) kuch Sahaba ke sath unke darmiyan sulah karane ke liye tashreef le gaye:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) wahan ruk gaye aur namaz ka waqt ho gaya. Bilal (رضي الله عنه) ne Abu Bakr (رضي الله عنه) ke paas aakar arz kiya: 'Rasoolullah (ﷺ) ruk gaye hain aur namaz ka waqt ho gaya hai, kya aap logon ko namaz padhayenge?' Abu Bakr ne farmaya: 'Haan! Agar tum chaho.' Bilal ne iqamat kahi aur Abu Bakr aage badh kar namaz padhane lage."</li>
  <li><strong>Sahl ne farmaya:</strong> "Namaz ke dauran hi Rasoolullah (ﷺ) tashreef le aaye aur safo ko cheerte hue pehli saf mein khade ho gaye. Logon ne Abu Bakr ko mutawajjeh karne ke liye taaliyan (tasfeeq) bajana shuru ki. Abu Bakr namaz mein idhar udhar mutawajjeh nahi hote the, lekin jab taaliyon ki aawaz badhi to unhone rukh phera aur Rasoolullah (ﷺ) ko dekha. Nabi Kareem (ﷺ) ne ishaara kiya: 'Apni jagah qayam raho!' Lekin Abu Bakr ne apne dono haath utha kar Allah ki tareef ki ke Rasoolullah (ﷺ) ne unhein yeh martaba diya, phir woh ulte paanv peeche hat kar saf mein shamil ho gaye aur Rasoolullah (ﷺ) aage badhe aur namaz padhai."</li>
  <li><strong>Namaz ke baad Rasoolullah (ﷺ) ne farmaya:</strong> "Tumhein kya hua ke jab namaz mein koi maamla pesh aaya to tum taaliyan bajane lage? Taaliyan bajana to auraton ke liye hai; jis shakhs ko namaz mein koi baat pesh aaye to usey 'SubhanAllah' kehna chahiye."</li>
  <li><strong>Phir Aapne Abu Bakr se farmaya:</strong> "Ae Abu Bakr! Jab maine tumhein ishaara kiya tha to tumhein apni jagah namaz padhane se kis cheez ne roka?"</li>
  <li><strong>Abu Bakr (رضي الله عنه) ne arz kiya:</strong> "Abu Quhafa ke bete ki yeh majal kahan ke woh Allah ke Rasool (ﷺ) ke aage khada hokar namaz padhaye!"</li>
</ul>`,
    englishText: `<p>A dispute arose among the people of Banu 'Amr bin 'Auf at Quba. The Messenger of Allah (ﷺ) departed with some companions to establish reconciliation among them:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضي الله عنه) recounted:</strong> "The Prophet (ﷺ) was delayed there and the time for congregational prayer arrived. Bilal came to Abu Bakr and said: 'The Messenger of Allah (ﷺ) has been detained and the prayer is due; will you lead the people in prayer?' Abu Bakr replied: 'Yes, if you wish.' Bilal called the Iqama and Abu Bakr stepped forward to lead."</li>
  <li><strong>Sahl continued:</strong> "While the prayer was underway, the Messenger of Allah (ﷺ) arrived, passing through the rows until he joined the first row. The people began clapping their hands to alert Abu Bakr. Abu Bakr never glanced about in prayer, but as clapping intensified, he turned and saw the Prophet (ﷺ). The Prophet (ﷺ) gestured: 'Remain in your place!' Abu Bakr raised both hands, praising Allah for the honor, then stepped backwards until he leveled with the row, and the Prophet (ﷺ) advanced and led the prayer."</li>
  <li><strong>Following prayer, the Prophet (ﷺ) asked:</strong> "Why did you clap so much when an incident occurred in prayer? Clapping is only for women; whoever notices something amiss in prayer should pronounce: 'Subhan Allah!'"</li>
  <li><strong>Then he addressed Abu Bakr:</strong> "O Abu Bakr, what prevented you from continuing when I signaled to you?"</li>
  <li><strong>Abu Bakr (رضي الله عنه) replied:</strong> "It does not befit the son of Abu Quhafa to lead the prayer in the presence of the Messenger of Allah (ﷺ)!"</li>
</ul>`,
    summaryMessage: 'Namaz mein imam ko mutawajjeh karne ke liye mardon ke liye "SubhanAllah" kehna aur auraton ke liye dastak dena mashroo hai.',
    summaryMessageEnglish: 'In prayer, men draw the Imam’s attention by saying "Subhan Allah," while women clap, and modest backward movement does not nullify prayer.'
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abdullah bin Mas'ood (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Mas'ud (رضي الله عنه):",
    hinglishText: `<p>Tashahhud (Attahiyyat) ki taleem ke baare mein Abdullah bin Mas'ood (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Ibn Mas'ood (رضي الله عنه) ne farmaya:</strong> "Hum Rasoolullah (ﷺ) ke peeche namaz padhte hue kaha karte the: 'Assalamu 'alallah, assalamu 'ala falan' (Allah par salaam ho, falan par salaam ho). Ek roz Rasoolullah (ﷺ) ne hamari taraf rukh karke farmaya: 'Innallaha huwas-salam (Beshak Allah to khud Salam hai). Isliye jab tum mein se koi shakhs namaz mein baithe to yeh kahe: At-tahiyyatu lillahi was-salawatu wat-tayyibat, as-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh, as-salamu 'alayna wa 'ala 'ibadillahis-saliheen...'"</li>
</ul>`,
    englishText: `<p>Abdullah bin Mas'ud (رضي الله عنه) related the transmission of the Tashahhud supplication:</p>
<ul>
  <li><strong>Ibn Mas'ud (رضي الله عنه) said:</strong> "When praying behind the Prophet (ﷺ), we used to say: 'Peace be upon Allah, peace be upon so-and-so.' One day the Messenger of Allah (ﷺ) turned to us and said: 'Indeed, Allah Himself is As-Salam (the Source of Peace). Therefore, when anyone among you sits in prayer, let him recite: All compliments, prayers, and pure words belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous slaves of Allah...'"</li>
</ul>`,
    summaryMessage: 'Allah Ta’ala As-Salam hai; namaz mein tashahhud ki sunnat ada karke nabi par aur tamam saleheen par salamti bheji jaati hai.',
    summaryMessageEnglish: 'Allah is As-Salam; the prescribed Tashahhud honors the Prophet and encompasses all righteous servants in divine peace.'
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne namaz mein khalal ke waqt mutawajjeh karne ka qanoon bayaan farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "At-tasbeeh lir-rijal, wat-tasfeeq lin-nisa' (Namaz mein SubhanAllah kehna mardon ke liye hai aur taali bajana auraton ke liye hai)."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) established the gender-specific decorum for rectifying errors during congregational prayer:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Saying 'Subhan Allah' is for men, and clapping is for women."</li>
</ul>`,
    summaryMessage: 'Imam ki ghalti par mardon ko buland aawaz se SubhanAllah kehna chahiye jabke khawateen ko sirf haath par haath maarna chahiye.',
    summaryMessageEnglish: 'Men alert the Imam verbally by saying "Subhan Allah," while women clap gently to maintain vocal modesty.'
  },
  {
    id: 7,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Sahl bin Sa'd (رضي الله عنه) ne Quba mein sulah aur Abu Bakr (رضي الله عنه) ke namaz padhane ke waqiye ki riwayat ki:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne namaz ke baad farmaya:</strong> "Jab namaz mein koi baat pesh aaye to mard 'SubhanAllah' kahein aur auratein taali bajayein."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) recounted the concluding guidance from the event at Quba:</p>
<ul>
  <li><strong>The Prophet (ﷺ) affirmed:</strong> "When something arises during prayer, men should declare 'Subhan Allah' and women should clap."</li>
</ul>`,
    summaryMessage: 'Namaz ke aadaab mein se hai ke mard tasbih aur auratein tasfeeq ke zariye imam ko aagah karein.',
    summaryMessageEnglish: 'Preserving the reverence of prayer requires adhering to tasbih for men and clapping for women when correcting errors.'
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne bani Israeel ke aabid Juraij ka mashhoor waqiya bayaan farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Juraij apne ibadat-khane mein nafl namaz padh rahe the ke unki walida ne aakar aawaz di: 'Ae Juraij!' Juraij ne dil mein socha: 'Ae mere Rab! Ek taraf meri namaz hai aur doosri taraf meri maa!' Unhone namaz jaari rakhi. Maa ne bad-dua di: 'Ae Allah! Isey maut na dena jab tak yeh badkaar auraton ke chehre na dekh le.' Phir ek bad-chalan aurat ne Juraij par ilzaam lagaya ke uska paida hone wala bachha Juraij ka hai. Logon ne Juraij ka ibadat-khana tod diya aur unhein maara. Juraij ne wuzu kiya, do rakat namaz padhi aur us naw-zaida bachhe ke pet par ungli maar kar poocha: 'Tera baap kaun hai?' Bachhe ne qudrat-e-ilahi se bol kar kaha: 'Mera baap falan charwaha hai!'"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) narrated the famous historical event of Jurayj, the righteous worshipper of the Children of Israel:</p>
<ul>
  <li><strong>The Prophet (ﷺ) recounted:</strong> "Jurayj was offering voluntary prayer inside his hermitage when his mother called him: 'O Jurayj!' He debated within himself: 'O Lord! My prayer or my mother?' and decided to continue praying. His mother supplicated against him: 'O Allah! Do not let him die until he looks upon the faces of harlots.' Later, an immoral woman falsely accused Jurayj of fathering her newborn child. The townspeople demolished his sanctuary and beat him. Jurayj performed ablution, prayed two rak'at, and gently prodded the newborn's stomach, asking: 'Who is your father?' The infant miraculously spoke: 'My father is so-and-so, the shepherd!'"</li>
</ul>`,
    summaryMessage: 'Nafl namaz ke dauran maa-baap ki aawaz par jawab dena zaroori hai agar unhein shadeed hajat ho.',
    summaryMessageEnglish: 'Responding to a parent’s urgent call takes precedence over optional voluntary prayers, as demonstrated by the trial of Jurayj.'
  },
  {
    id: 9,
    narrator: "Riwayat hai: Mu'aiqib (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Mu'aiqib (رضي الله عنه):",
    hinglishText: `<p>Sajde ki jagah kankariyan barabar karne ke baare mein Mu'aiqib (رضي الله عنه) ne daryaft kiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Agar zaroorat ho to sirf ek martaba aisa karo (yani kankariyon ko barabar karna ho to sirf ek dafa haath se saaf kar lo, baar baar na karo)."</li>
</ul>`,
    englishText: `<p>Mu'aiqib (رضي الله عنه) asked the Prophet (ﷺ) regarding leveling pebbles at the spot of prostration:</p>
<ul>
  <li><strong>The Prophet (ﷺ) answered:</strong> "If you must do it, then do so only once (level the pebbles with a single motion, avoiding repeated distractions)."</li>
</ul>`,
    summaryMessage: 'Namaz mein be-faida harakaat se bachna chahiye; sajde ki jagah saaf karni ho to sirf ek martaba haath pherna kafi hai.',
    summaryMessageEnglish: 'Minimizing physical movement in prayer preserves focus; smoothing prostration pebbles should be done at most once.'
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abu Sa'eed Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Sa'id Al-Khudri (رضي الله عنه):",
    hinglishText: `<p>Abu Sa'eed Al-Khudri (رضي الله عنه) ne 21wi Ramadan ki subah Rasoolullah (ﷺ) ki namaz ka manzar bayaan kiya:</p>
<ul>
  <li><strong>Abu Sa'eed (رضي الله عنه) ne farmaya:</strong> "Raat ko shadeed baarish hui aur masjid ki chhat (jo khajoor ki shaakhon se bani thi) tapakne lagi. Maine apni aankhon se dekha ke Subah ki namaz ke baad Rasoolullah (ﷺ) ke peshani aur naak mubarak par geeli mitti aur paani ka asar saaf dikhai de raha tha."</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri (رضي الله عنه) described the dawn prayer led by the Messenger of Allah (ﷺ) on the 21st night of Ramadan:</p>
<ul>
  <li><strong>Abu Sa'id (رضي الله عنه) said:</strong> "Rain fell heavily that night and water leaked through the thatch of date-palm branches. I saw with my own eyes the marks of wet mud and water upon the forehead and nose of the Messenger of Allah (ﷺ) following the morning prayer."</li>
</ul>`,
    summaryMessage: 'Geeli zameen ya mitti par sajda karna jaayez hai aur namaz ke dauran har sajde ke baad peshani se mitti poonchhna munasib nahi.',
    summaryMessageEnglish: 'Prostrating directly on wet earth or mud is fully valid, and wiping away the mud during prayer should be avoided.'
  },
  {
    id: 11,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Shadeed garmi mein namaz ada karne ke baare mein Anas (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Anas bin Malik (رضي الله عنه) ne farmaya:</strong> "Hum Rasoolullah (ﷺ) ke sath shadeed garmi mein namaz padha karte the. Agar hum mein se koi shakhs zameen ki garmi ki wajah se peshani zameen par na rakh sakta, to woh apna kapda (chaadar ya aasteen) bichha kar us par sajda kar leta tha."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) explained how the companions adapted to praying in extreme desert heat:</p>
<ul>
  <li><strong>Anas bin Malik (رضي الله عنه) said:</strong> "We used to pray with the Messenger of Allah (ﷺ) under intense heat. Whenever any of us could not place his forehead directly against the burning ground, he would spread his garment and prostrate upon it."</li>
</ul>`,
    summaryMessage: 'Shadeed dhoop ya garmi ki wajah se apne kapde ya rumaal par sajda karna shar’an jaayez hai.',
    summaryMessageEnglish: 'Prostrating upon one’s garment to alleviate the discomfort of scorching ground is explicitly permitted in the Sunnah.'
  },
  {
    id: 12,
    narrator: "Riwayat hai: Abu Qatada Al-Ansari (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Qatada Al-Ansari (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ki bachhon par shafqat aur namaz mein unhein uthane ke baare mein Abu Qatada (رضي الله عنه) ne bayaan kiya:</p>
<ul>
  <li><strong>Abu Qatada (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) namaz padh rahe the aur Aapne Umama bint Zainab (Aapki nawasi) ko apne kandhe par uthaya hua tha. Jab Aap ruku ya sajda farmate to unhein zameen par bitha dete, aur jab khade hote to unhein dobara utha lete the."</li>
</ul>`,
    englishText: `<p>Abu Qatada Al-Ansari (رضي الله عنه) observed the profound paternal tenderness of the Prophet (ﷺ) during prayer:</p>
<ul>
  <li><strong>Abu Qatada (رضي الله عنه) said:</strong> "The Messenger of Allah (ﷺ) was leading the prayer while carrying his granddaughter, Umama bint Zainab, upon his shoulder. When he bowed or prostrated, he gently placed her on the ground, and when he stood upright, he lifted her up again."</li>
</ul>`,
    summaryMessage: 'Namaz ke dauran kisi chhote bachhe ko god mein uthana ya zameen par rakhna jaayez hai aur isse namaz nahi toot-ti.',
    summaryMessageEnglish: 'Gently holding or carrying a small child during prayer is fully permissible and demonstrates supreme prophetic compassion.'
  },
  {
    id: 13,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne ek sarkash jinn ke namaz mein khalal daalne ka waqiya bayaan farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Raat ko jinnaat mein se ek sarkash ifreet achanak mere samne aa gaya taake meri namaz mein khalal daal sake. Lekin Allah ne mujhe us par qaboo ata farmaya aur maine usey jakad liya. Mera iraada hua ke usey masjid ke kisi sutoon (pillar) se baandh doon taake subah tum sab usey dekh sako. Lekin tabhi mujhe apne bhai Sulaiman (عليه السلام) ki dua yaad aa gayi: 'Rabbi hab li mulkan la yambaghi li-ahadim mim ba'di' (Ae mere Rab! Mujhe aisi saltanat ata farma jo mere baad kisi ke layeq na ho — Surah Saad: 35). Chunanche maine usey zaleel-o-khwar karke chhod diya."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) revealed an unseen confrontation with an evil spirit during his night prayer:</p>
<ul>
  <li><strong>The Prophet (ﷺ) recounted:</strong> "Last night a defiant demon from the jinn suddenly attacked me to interrupt my prayer. But Allah granted me power over him and I choked him. I intended to tie him securely to one of the Mosque pillars so that you all might gaze upon him in the morning. However, I remembered the supplication of my brother Solomon (peace be upon him): 'My Lord, grant me a kingdom such as will not belong to anyone after me' (Surah Sad: 38:35). Consequently, I dismissed him disgraced and thwarted."</li>
</ul>`,
    summaryMessage: 'Namaz mein shaitani waswason aur rukawaton se nijaat ke liye Allah ki panah maangna aur deen ki hifazat karna lazmi hai.',
    summaryMessageEnglish: 'Defending against demonic distractions during prayer is vital, and the Prophet displayed humble respect for Solomon’s unique station.'
  },
  {
    id: 14,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ke aakhri ayyam-e-hayat ka raste-e-khushboodar manzar bayaan karte hue Anas (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Anas bin Malik (رضي الله عنه) ne farmaya:</strong> "Peer ke din musalman Abu Bakr (رضي الله عنه) ke peeche Fajr ki namaz mein the ke achanak Rasoolullah (ﷺ) ne Aisha (رضي الله عنها) ke hujre ka parda hataya aur khade hokar humein dekha. Aapka chehra mubarak quran ke warq ki tarah chamak raha tha aur Aap muskurane lage. Hum khushi ke maare itne be-khud ho gaye ke qareeb tha ke namaz tod baithein! Abu Bakr peeche hatne lage taake saf mein shamil hon kyunki unhone samjha ke Nabi Kareem (ﷺ) namaz ke liye bahar tashreef la rahe hain. Magar Nabi (ﷺ) ne ishaara farmaya: 'Apni namaz poori karo!' aur phir parda gira diya. Aur usi din Aapka wisaal hua."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) recalled the deeply moving final sight of the Prophet (ﷺ) during congregational prayer:</p>
<ul>
  <li><strong>Anas bin Malik (رضي الله عنه) said:</strong> "On Monday morning, the Muslims were offering Fajr prayer behind Abu Bakr when the Messenger of Allah (ﷺ) lifted the curtain of Aisha's apartment and stood gazing upon us. His radiant face was as luminous as a page of the Qur'an and he smiled with pure delight. We were so overwhelmed with joy that we were nearly tempted to break our prayer! Abu Bakr stepped backward to join the row, thinking the Prophet (ﷺ) was coming out to lead. But the Prophet (ﷺ) signaled to them: 'Complete your prayer!' and let the curtain fall. He passed away later that very day."</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) apni aakhri ghadiyon mein bhi ummat ko ba-jamaat namaz padhte dekh kar khush aur mutmain hue.',
    summaryMessageEnglish: 'Seeing his community united in congregational prayer brought ultimate solace and joy to the Prophet (ﷺ) in his concluding earthly hours.'
  },
  {
    id: 15,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Namaz ke dauran muzi (nuqsaan-deh) cheezon ko halak karne ke baare mein Rasoolullah (ﷺ) ne hukm farmaya:</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Uqtulul-aswadayni fis-salat: al-hayyata wal-'aqrab (Namaz ki halat mein bhi do kaali cheezon ko maar daalo: saanp aur bichhoo ko)."</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) commanded decisive action against lethal venomous creatures encountered during prayer:</p>
<ul>
  <li><strong>The Messenger of Allah (ﷺ) instructed:</strong> "Kill the two black things even while engaged in prayer: the snake and the scorpion."</li>
</ul>`,
    summaryMessage: 'Namaz ke dauran saanp ya bichhoo jaise jaanleva jaanwaron ko marna jaayez hai aur isse namaz nahi toot-ti.',
    summaryMessageEnglish: 'Neutralizing immediate threats to human life, such as scorpions or snakes, is mandatory even during active prayer.'
  },
  {
    id: 16,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Quba ke waqiye ki doosri sanad se riwayat hai jismein Abu Bakr (رضي الله عنه) ke namaz padhane ka zikr hai:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> "Abu Bakr (رضي الله عنه) ne namaz ke dauran Rasoolullah (ﷺ) ko dekh kar apne dono haath utha kar Allah ka shukr ada kiya aur peeche hate, phir Rasoolullah (ﷺ) ne aage badh kar namaz padhai."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) reiterated the actions of Abu Bakr upon seeing the Prophet (ﷺ) arrive:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضي الله عنه) reported:</strong> "Abu Bakr raised both hands thanking Allah, then stepped backward, allowing the Prophet (ﷺ) to step forward and lead the congregation."</li>
</ul>`,
    summaryMessage: 'Bargah-e-risalat ka adab tamam aamaal par muqaddam hai; Abu Bakr ka peeche hatna intihayi adab ki misaal hai.',
    summaryMessageEnglish: 'Reverence for the Messenger of Allah superseded all ranks, as Abu Bakr humbly receded to let the Prophet lead.'
  },
  {
    id: 17,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne namaz ke dauran tasbih aur taali ke farq ko wazeh farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Mardon ke liye tasbih (SubhanAllah kehna) hai aur auraton ke liye taali bajana hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) clarified the distinct alert mechanisms during prayer:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Saying tasbih ('Subhan Allah') is designated for men, and clapping is designated for women."</li>
</ul>`,
    summaryMessage: 'Namaz mein mutawajjeh karne ka sharee tareeqa mardon ke liye tasbih aur auraton ke liye tasfeeq hai.',
    summaryMessageEnglish: 'Prescribed alerting protocols maintain order and dignity within the congregational prayer.'
  },
  {
    id: 18,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Sahl bin Sa'd (رضي الله عنه) ne shuru-e-islam mein sahaba ki ghareebi aur libaas ki tangi ka haal bayaan kiya:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضI الله عنه) ne farmaya:</strong> "Log Nabi Kareem (ﷺ) ke sath is haal mein namaz padhte the ke unke paas poore kapde na the, woh chhotey tehband apni gardano par baandhe rehte the jaise bachhe baandhte hain. Isliye auraton ko hidayat di gayi thi ke jab tak mard sajde se uth kar seedhe na baith jayein, woh apna sar sajde se na uthayein (taake kisi ki be-satari na dikhe)."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) illustrated the extreme poverty endured by early Muslims and the resulting prayer etiquette:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضي الله عنه) said:</strong> "Men used to pray with the Prophet (ﷺ) tying their tight lower garments around their necks like young boys due to scarcity of clothes. Therefore, the women were instructed not to raise their heads from prostration until the men had sat up completely."</li>
</ul>`,
    summaryMessage: 'Sahaba-e-Kiram ne shadeed ghurbat mein bhi namaz aur parda-daari ke aadaab ki poori hifazat ki.',
    summaryMessageEnglish: 'Early Muslims safeguarded modesty and communal prayer despite acute material hardship and clothing scarcity.'
  },
  {
    id: 19,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Sahl bin Sa'd (رضي الله عنه) ne isi riwayat ki mazeed takeed farmayi:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> "Auraton ko hukm diya gaya tha ke woh mardon ke seedhe baith jaane tak apne sar sajde se na uthayein."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) affirmed the precautionary measure observed by the women:</p>
<ul>
  <li><strong>Sahl bin Sa'd (رضي الله عنه) stated:</strong> "The women were commanded not to raise their heads from prostration until the men had sat upright."</li>
</ul>`,
    summaryMessage: 'Parda aur satar-poshi namaz ki sehat aur aadaab ka bunyadi rukan hai.',
    summaryMessageEnglish: 'Preserving modesty and concealing private parts are fundamental requirements of valid prayer.'
  },
  {
    id: 20,
    narrator: "Riwayat hai: Abdullah bin Mas'ood (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Mas'ud (رضي الله عنه):",
    hinglishText: `<p>Namaz mein guftagu ki mumaaniat ke baare mein Ibn Mas'ood (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Ibn Mas'ood (رضي الله عنه) ne farmaya:</strong> "Main pehle Nabi Kareem (ﷺ) ko namaz ki halat mein salaam karta tha aur Aap jawab dete the. Magar Habsha se wapsi par jab maine salaam kiya to Aapne jawab na diya, aur namaz ke baad farmaya: 'Inna fis-salati shughla' (Beshak namaz mein banda Allah ki azeem yaad mein mashghool hota hai)."</li>
</ul>`,
    englishText: `<p>Abdullah bin Mas'ud (رضي الله عنه) recounted the clear prohibition of engaging in worldly speech during prayer:</p>
<ul>
  <li><strong>Ibn Mas'ud (رضي الله عنه) said:</strong> "I used to greet the Prophet (ﷺ) while he was in prayer and he would answer. Upon returning from Abyssinia, I greeted him again while he was praying, but he did not respond. After completing the prayer he told me: 'Indeed, in prayer one is occupied with a far greater matter.'"</li>
</ul>`,
    summaryMessage: 'Namaz mein insaan ka dhyan poori tarah Allah ki taraf hona chahiye aur duniwi guftagu band honi chahiye.',
    summaryMessageEnglish: 'Prayer commands undivided attention and pure concentration upon the Creator, excluding all worldly dialogue.'
  },
  {
    id: 21,
    narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Jabir bin Abdullah (رضي الله عنه):",
    hinglishText: `<p>Jabir bin Abdullah (رضي الله عنه) ne ek ahem safar ke waqiye ka zikr farmaya:</p>
<ul>
  <li><strong>Jabir (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) ne mujhe kisi kaam ke liye bheja tha. Jab main kaam poora karke wapas aaya to Aap namaz padh rahe the. Maine Aapko salaam kiya magar Aapne koi jawab na diya. Mere dil mein aisi ghabrahat aur ranj paida hua jise sirf Allah hi jaanta hai; maine socha ke shayad mujhse dair hone par Rasoolullah (ﷺ) naraz ho gaye hain. Phir maine dobara salaam kiya to bhi Aapne jawab na diya. Lekin jab Aapne namaz mukammal farmayi to farmaya: 'Mujhe tumhare salaam ka jawab dene se sirf is baat ne roka ke main namaz padh raha tha' — aur us waqt Aap sawari par qibla-rukh ke alawa rukh par namaz padh rahe the."</li>
</ul>`,
    englishText: `<p>Jabir bin Abdullah (رضي الله عنه) described an anxious moment when greeting the Prophet (ﷺ):</p>
<ul>
  <li><strong>Jabir (رضي الله عنه) recounted:</strong> "The Messenger of Allah (ﷺ) sent me on a mission. When I accomplished it and returned, I found him praying. I greeted him, but he did not answer. A deep grief gripped my heart, known only to Allah, thinking he was displeased because I had delayed. I greeted him a second time, but he remained silent. Upon finishing the prayer, he turned and said: 'Nothing prevented me from returning your greeting except that I was praying' — and at that time he was offering prayer on his mount facing away from the Qibla."</li>
</ul>`,
    summaryMessage: 'Namaz mein salaam ka jawab na dena qanoon-e-shariat hai, narazgi ki wajah se nahi.',
    summaryMessageEnglish: 'Refraining from returning greetings during prayer stems strictly from divine law, not personal displeasure.'
  },
  {
    id: 22,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Sahl bin Sa'd (رضي الله عنه) ne Quba mein sulah aur namaz ke maamle ki mukammal tafseel dohrate hue farmaya:</p>
<ul>
  <li><strong>Sahl ne farmaya:</strong> "Banu Amr bin Awf mein sulah karwane ke baad Rasoolullah (ﷺ) masjid mein dakhil hue, Abu Bakr (رضي الله عنه) peeche hate aur Nabi Kareem (ﷺ) ne aage badh kar baaqi namaz mukammal karwayi."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) reaffirmed the sequence of leadership transfer at Quba:</p>
<ul>
  <li><strong>Sahl reported:</strong> "After establishing reconciliation among Banu 'Amr bin 'Auf, the Prophet (ﷺ) arrived at the Mosque; Abu Bakr yielded gracefully and stepped back, whereupon the Prophet (ﷺ) led the remainder of the congregation."</li>
</ul>`,
    summaryMessage: 'Musalmanon ke darmiyan aapas mein sulah karwana itna azeem amal hai ke iske liye Nabi (ﷺ) ne namaz mein takheer ko gawara farmaya.',
    summaryMessageEnglish: 'Reconciling estranged believers holds immense spiritual worth, for which the Prophet temporarily delayed congregational prayer.'
  },
  {
    id: 23,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Namaz ke aadaab ke baare mein Abu Huraira (رضي الله عنه) ne riwayat kiya:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Namaz ke dauran kamar par haath rakhne (khasr) se sakhti se mana kiya gaya hai."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) conveyed the explicit disapproval of resting hands upon the hips during prayer:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) stated:</strong> "It was strictly forbidden to place one's hands upon the hips (al-khasr) during prayer."</li>
</ul>`,
    summaryMessage: 'Kamar par haath rakh kar namaz padhna makrooh hai kyunki yeh mutakabbiron aur ahl-e-jahannam ka tareeqa hai.',
    summaryMessageEnglish: 'Resting hands on the hips during prayer is prohibited because it mirrors arrogance and the posture of the condemned.'
  },
  {
    id: 24,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضي الله عنه) ne isi mumaaniat ko mazeed bayaan kiya:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Namaz mein kisi shakhs ke apni kokh (kamar) par haath rakhne ki mumaaniat aayi hai."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reiterated the Prophetic prohibition:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) said:</strong> "It was forbidden to offer prayer with one's hands resting over the hips."</li>
</ul>`,
    summaryMessage: 'Namaz mein ajizi aur khushu ke sath seene par haath baandhna sunnat hai.',
    summaryMessageEnglish: 'Standing with arms clasped in humility across the chest reflects true submission, unlike resting hands on the hips.'
  },
  {
    id: 25,
    narrator: "Riwayat hai: Uqba bin Al-Harith (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Uqba bin Al-Harith (رضي الله عنه):",
    hinglishText: `<p>Uqba bin Al-Harith (رضي الله عنه) ne Rasoolullah (ﷺ) ke khairaat mein jaldi karne ka be-misaal waqiya bayaan kiya:</p>
<ul>
  <li><strong>Uqba (رضي الله عنه) ne farmaya:</strong> "Maine Rasoolullah (ﷺ) ke peeche Asr ki namaz padhi. Salaam pherte hi Aap foran uthe aur logon ki gardano ko phalaangte hue apni baaz azwaaj ke hujre mein tashreef le gaye, aur phir jaldi se wapas bahar aaye. Logon ke chehron par Aapki is taizi par taajjub dekh kar Aapne farmaya: 'Mujhe namaz ke dauran yaad aaya ke hamare paas (sadqe ka) sone ka ek tukda pada reh gaya hai, mujhe yeh baat na-gawar guzri ke woh raat bhar mere paas rahe, isliye maine foran ja kar usey taqseem karne ka hukm diya.'"</li>
</ul>`,
    englishText: `<p>Uqba bin Al-Harith (رضي الله عنه) reported an inspiring example of the Prophet’s promptness in charity:</p>
<ul>
  <li><strong>Uqba (رضي الله عنه) said:</strong> "I offered the Asr prayer behind the Prophet (ﷺ). Immediately upon uttering the Taslim, he stood up quickly, stepped over the shoulders of the congregants, entered the dwelling of one of his wives, and promptly emerged. Noticing the look of amazement on people’s faces at his haste, he said: 'While in prayer, I remembered a piece of gold (for charity) left in our possession; I disliked that it should remain with me overnight, so I went to order its distribution immediately.'"</li>
</ul>`,
    summaryMessage: 'Sadqa aur khairaat karne mein foran jaldi karni chahiye aur nek kaam mein taakheer nahi karni chahiye.',
    summaryMessageEnglish: 'Righteous deeds and charity must be executed promptly without delay, avoiding hoarding wealth overnight.'
  },
  {
    id: 26,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne azaan ke asar aur shaitan ke waswason ke baare mein khabar di:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Jab namaz ke liye azaan pukari jaati hai, to shaitan hawa chhodta (paadta) hua peeth pher kar bhaag khada hota hai taake azaan ki aawaz na sun sake. Jab azaan khatam hoti hai to wapas aa jaata hai. Phir jab iqamat kahi jaati hai to phir bhaag nikalta hai, aur jab iqamat khatam hoti hai to wapas aakar namazi ke dil mein waswase daalta hai: 'Falan baat yaad kar, falan cheez yaad kar'—aisi baatein jo usey pehle yaad bhi na thi—yahan tak ke insaan ko yeh bhi yaad nahi rehta ke usne kitni rakatein padhi hain."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) revealed the dramatic effect of the call to prayer upon Satan and his stealthy return:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "When the Adhan is proclaimed, Satan turns his back and flees, passing wind loudly so that he does not hear the call. When the Adhan ends, he returns. When the Iqama is pronounced, he flees again, and when it finishes, he returns to whisper doubts into the worshipper's heart, urging: 'Remember such-and-such, recall such-and-such'—things the person had forgotten—until the person no longer remembers how many rak'at he has prayed."</li>
</ul>`,
    summaryMessage: 'Azaan aur iqamat ki barkat se shaitan bhaag jaata hai; namaz mein khushu qayam rakh kar shaitani waswason ka muqabla karna chahiye.',
    summaryMessageEnglish: 'The Adhan repels Satan, yet he returns to sow distraction; maintaining vigilant presence of heart defeats his whispers.'
  },
  {
    id: 27,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضI الله عنه):",
    hinglishText: `<p>Abu Huraira (رضي الله عنه) ne apne hifz aur ba-khabar rehne ke baare mein bayaan kiya:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Log kehte hain ke Abu Huraira Nabi Kareem (ﷺ) se bahut zyada ahadith riwayat karta hai. Halanke Rasoolullah (ﷺ) ke zamaane mein maine ek shakhs se mulaqaat ki aur daryaft kiya: 'Kal raat Isha ki namaz mein Rasoolullah (ﷺ) ne kaunsi surah tilawat farmayi thi?' To usne jawab diya: 'Mujhe maloom nahi.' Maine kaha: 'Lekin mujhe achhi tarah yaad hai ke Aapne falan aur falan surah padhi thi.'"</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) illustrated his acute attentiveness and memory compared to casual observers:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) said:</strong> "People allege that Abu Huraira narrates too many traditions from the Prophet (ﷺ). Yet during the lifetime of the Messenger of Allah (ﷺ), I encountered a man and asked: 'Which Surah did the Messenger of Allah (ﷺ) recite yesterday in the Isha prayer?' The man replied: 'I do not know.' Whereupon I told him: 'Indeed, I know; he recited such-and-such chapters.'"</li>
</ul>`,
    summaryMessage: 'Namaz mein tilawat ko ghaur se sunna aur ahadith-o-sunnat ko mehfooz rakhna Sahaba ki azeem khoobi thi.',
    summaryMessageEnglish: 'Listening attentively to recitation in prayer and faithfully preserving the Prophet’s practices was the hallmark of Abu Huraira.'
  }
];

const hadithMap = new Map();
updatedHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book21.hadiths = book21.hadiths.map(h => {
  const upd = hadithMap.get(h.id);
  if (upd) {
    updatedCount++;
    return {
      ...h,
      narrator: upd.narrator,
      narratorEnglish: upd.narratorEnglish,
      hinglishText: upd.hinglishText,
      englishText: upd.englishText,
      summaryMessage: upd.summaryMessage,
      summaryMessageEnglish: upd.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(b21Path, JSON.stringify(book21, null, 2), 'utf8');

console.log(`Successfully updated Book 21:`);
console.log(`- Updated ${updatedCount} of ${book21.hadiths.length} hadiths.`);
console.log(`- Updated ${book21.chapters.length} chapters.`);

