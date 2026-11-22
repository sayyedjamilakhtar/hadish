import fs from 'fs';

const p5Definitions = [
  {
    id: 251,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Bistar Se Nabi (ﷺ) Ki Talaash", text: "Ek raat maine bistar par Rasoolullah (ﷺ) ko na paaya, to maine andhere mein talaash kiya. Mera haath aapke dono qadmon ke talwon par pada jo sajde ki halat mein khade the." },
      { label: "Sajde Ki Azeem Dua", text: "Aap yeh dua farma rahe the: 'Allahumma inni a'udhu bi ridaka min sakhatika, wa bi mu'afatika min uqubatika, wa a'udhu bika minka, la uhsi thana'an alayka Anta kama athnayta ala nafsik' (Aye Allah! Main Teri narazgi se Teri raza ki panah chahta hoon, aur Tere azaab se Teri maafi ki panah mangta hoon, aur Tujh se Teri hi panah chahta hoon; main Teri ta'reef ka shumar nahi kar sakta, Tu waisa hi hai jaisi Tu ne khud apni tareef ki hai)." }
    ],
    englishBullets: [
      { label: "Seeking the Prophet in the Night", text: "One night I noticed the Messenger of Allah (ﷺ) missing from the bed, so I felt around in the darkness. My hand touched the soles of his feet while he was upright in prostration." },
      { label: "Profound Supplication of Refuge", text: "He was supplicating: 'O Allah! I seek refuge in Your pleasure from Your anger, and in Your pardon from Your retribution, and I seek refuge in You from You. I cannot count Your praises; You are as You have praised Yourself'." }
    ],
    summaryHinglish: "Sajde mein Allah ke ghazab se Usi ki rehmat ki panah maangna aur bandagi ka ahtraaf karna azeem ma'rifat hai.",
    summaryEnglish: "Seeking refuge in Allah's pleasure from His displeasure during prostration expresses the peak of spiritual devotion."
  },
  {
    id: 252,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Mala'ika Ki Tasbih", text: "Rasoolullah (ﷺ) apne ruku aur sajde mein yeh dua padhte the: 'Subboohun Quddoosun, Rabbul mala'ikati war-Rooh' (Nihayat paak aur nihayat muqaddas hai farishton aur Jibreel-e-Ameen ka Rab)." }
    ],
    englishBullets: [
      { label: "The Angelic Glorification", text: "The Messenger of Allah (ﷺ) used to pronounce in his bowing and prostration: 'All-Glorious, All-Holy, Lord of the angels and the Spirit (Gabriel)'." }
    ],
    summaryHinglish: "Ruku aur sajde mein 'Subboohun Quddoos' kehna arsh ke farishton ki ibadat ke barabar azeem tasbih hai.",
    summaryEnglish: "Reciting 'Subboohun Quddoos' in bowing and prostration connects the worshipper to the celestial praise of angels."
  },
  {
    id: 253,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Tasdeeq-e-Tasbih", text: "Is sanad se bhi tasdeeq aayi hai ke Nabi (ﷺ) ruku aur sajde mein 'Subboohun Quddoos' ki tasbih ko kasrat se padha karte the." }
    ],
    englishBullets: [
      { label: "Corroboration of Angelic Praise", text: "Reaffirms the regular prophetic recitation of the divine purity and holiness of the Lord of angels." }
    ],
    summaryHinglish: "Allah Ta'ala ki quddosiyat aur buzurgi ka iqrar sajde ki rooh hai.",
    summaryEnglish: "Affirming Allah's absolute holiness and magnificence constitutes the living core of prostration."
  },
  {
    id: 254,
    narrator: "Riwayat hai: Ma'dan ibn Abi Talha se, Sayyidina Thawban (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ma'dan ibn Abi Talha, via Sayyidina Thawban (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jannat Mein Daakhile Ka Amal", text: "Maine Thawban (رضي الله عنه) se poocha ke mujhe aisa amal batayein jo mujhe Jannat mein daakhil kare. Unhone farmaya: Maine Rasoolullah (ﷺ) se daryaft kiya tha to aapne farmaya: 'Kasrat se sajde kiya karo, kyunki tum jab bhi Allah ke liye ek sajda karte ho to Allah tumhara ek darja buland farmata hai aur ek gunah mita deta hai.'" }
    ],
    englishBullets: [
      { label: "Deed Leading to Paradise", text: "I asked Thawban for an action that guarantees entry into Jannah. He replied: I asked the Prophet (ﷺ) and he said: 'Cultivate abundant prostrations, for you never prostrate once for Allah except that He elevates your rank by a degree and expiates a sin for you'." }
    ],
    summaryHinglish: "Har ek sajda banda ke gunahon ko dho deta hai aur aakhirat mein darjaat ki bulandi ka zariya banta hai.",
    summaryEnglish: "Every single prostration for the sake of Allah erases a fault and elevates one's spiritual station in the Hereafter."
  },
  {
    id: 255,
    narrator: "Riwayat hai: Sayyidina Rabi'ah ibn Ka'b al-Aslami (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Rabi'ah ibn Ka'b al-Aslami (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Khidmat Aur Sawal", text: "Main raat ko Rasoolullah (ﷺ) ke paas theharta aur wuzu ka paani aur zaroorat ka saman lata. Ek din aapne farmaya: 'Maang, kya maangta hai?' Maine arz kiya: 'Main Jannat mein aapki rafaqat (saath) maangta hoon.'" },
      { label: "Kasrat-e-Sujood Ki Hidayat", text: "Aapne farmaya: 'Iske siwa kuch aur?' Maine kaha: 'Bas yehi chahiye.' To aapne farmaya: 'Phir kasrat se sajde kar ke apne nafs ke khilaf meri madad karo (yaani zyada nawafil padho).'" }
    ],
    englishBullets: [
      { label: "Serving the Prophet and the Ultimate Request", text: "I spent nights attending to the Prophet (ﷺ), fetching his wudu water. He generously said: 'Ask me'. I replied: 'I ask for your eternal companionship in Paradise'." },
      { label: "Aiding Through Abundant Prostrations", text: "He asked: 'Anything else?' I affirmed: 'Only that'. He said: 'Then assist me concerning yourself by making abundant prostrations (praying numerous voluntary units)'." }
    ],
    summaryHinglish: "Jannat mein Rasoolullah (ﷺ) ka qurb aur sath paane ka wahid nuskha kasrat se sajde aur nawafil ada karna hai.",
    summaryEnglish: "Attaining the eternal companionship of the Prophet in Paradise is unlocked through devotion in abundant voluntary prostrations."
  },
  {
    id: 256,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Saat Haddiyon Par Sajde Ka Hukm", text: "Rasoolullah (ﷺ) ko hukm diya gaya ke woh saat aaza (haddiyon) par sajda karein, aur kapdo aur balon ko sametne (tuck karne) se mana farmaya gaya." }
    ],
    englishBullets: [
      { label: "Command to Prostrate on Seven Bones", text: "The Messenger of Allah (ﷺ) was commanded to prostrate upon seven bones and was forbidden from tucking back hair or garments." }
    ],
    summaryHinglish: "Sajde ke dauran saat aaza ka zameen par lagna farz/wajib jaisa ahem hai, aur kapde sametna makrooh hai.",
    summaryEnglish: "Grounding the seven designated limbs in prostration is essential, while tucking clothes or hair is strongly discouraged."
  },
  {
    id: 257,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hukm-e-Ilahi Ki Wazahath", text: "Nabi (ﷺ) ne farmaya: 'Mujhe saat haddiyon par sajda karne ka hukm mila hai aur is baat se roka gaya hai ke main namaz mein baal ya libas lapetoon.'" }
    ],
    englishBullets: [
      { label: "Divine Injunction Regarding Limbs", text: "The Prophet (ﷺ) affirmed: 'I have been instructed to prostrate on seven bones and forbidden to fold back my garments or braid my hair'." }
    ],
    summaryHinglish: "Namaz mein aadmi ko sadagi aur be-sakhtagi ke sath zameen par peshani tikani chahiye, libas ki numayesh nahi karni chahiye.",
    summaryEnglish: "Prayer calls for unpretentious submission before Allah without fussing over garments or personal appearance."
  },
  {
    id: 258,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aaza-e-Sujood Ka Aehteram", text: "Is sanad mein bhi saat aaza par sajda karne aur kapde ya balon ko baandhne ki mumani'at ka tasalsul bayan hua hai." }
    ],
    englishBullets: [
      { label: "Sanctity of the Prostrating Limbs", text: "Corroborates the foundational requirement of prostrating on the seven distinct limbs while refraining from gathering clothes." }
    ],
    summaryHinglish: "Peshani ke sath naak, dono hath, dono ghutne aur dono panje poori tarah zameen par jamne chahiye.",
    summaryEnglish: "The forehead, nose, palms, knees, and toes must all participate firmly in the physical act of prostration."
  },
  {
    id: 259,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Saat Aaza Ki Tafseel", text: "Rasoolullah (ﷺ) ne farmaya: 'Mujhe saat haddiyon par sajda karne ka hukm diya gaya hai: peshani (aur aapne haath se apni naak ki taraf bhi ishara farmaya), dono hath, dono ghutne, aur dono pairon ki ungliyan; aur humein kapde aur baal sametne se roka gaya hai.'" }
    ],
    englishBullets: [
      { label: "Detailed Enumeration of Seven Limbs", text: "The Prophet (ﷺ) declared: 'I was commanded to prostrate on seven bones: the forehead—pointing with his hand towards his nose—the two hands, the two knees, and the tips of the toes; and we were forbidden to tuck hair or garments'." }
    ],
    summaryHinglish: "Peshani aur naak ko ek hi rukn (chehra) shumar kiya gaya hai, is liye sajde mein dono ka zameen par lagna zaroori hai.",
    summaryEnglish: "The forehead and nose count together as the facial limb, making contact with both essential during prostration."
  },
  {
    id: 260,
    narrator: "Riwayat hai: Tawus se, Sayyidina Ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Tawus, via Sayyidina Ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kamil Sajde Ki Shart", text: "Nabi (ﷺ) ke farman ki roshni mein kamil sajda wahi hai jisme jism ke saaton aaza poore sukoon se zameen par qayam hon." }
    ],
    englishBullets: [
      { label: "Criterion of Complete Sujood", text: "Reiterates that complete, valid prostration requires all seven physical points of contact to rest tranquilly upon the floor." }
    ],
    summaryHinglish: "Agar panje ya ghutne hawa mein uthe rahein to sajda na-mukammal reh jata hai.",
    summaryEnglish: "If feet or knees are lifted off the ground, the physical integrity of prostration is compromised."
  },
  {
    id: 261,
    narrator: "Riwayat hai: Sayyidina Al-Abbas ibn Abdul Muttalib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Al-Abbas ibn Abdul Muttalib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Saaton Aaza Ka Sajda", text: "Unhone Rasoolullah (ﷺ) ko farmate suna: 'Jab banda sajda karta hai to uske saath uske saat aaza sajda karte hain: uska chehra, uske dono haath, uske dono ghutne, aur uske dono qadam.'" }
    ],
    englishBullets: [
      { label: "Seven Limbs Prostrating Together", text: "He heard the Messenger of Allah (ﷺ) say: 'When a servant prostrates, seven body parts prostrate along with him: his face, his two hands, his two knees, and his two feet'." }
    ],
    summaryHinglish: "Insaan ka har ahem jismaani hissa sajde mein Allah ke aage jhuk kar apni bandagi ki gawahi deta hai.",
    summaryEnglish: "Every vital faculty of the human body bows before Allah, testifying to complete physical submission."
  },
  {
    id: 262,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Baal Bandhe Hue Namaz Padhna", text: "Ibn Abbas ne Abdullah ibn Harith ko dekha ke woh peeche baal baandh kar namaz padh rahe the. Ibn Abbas ne ja kar unke baal khol diye. Jab unhone gusse ka izhaar kiya to Ibn Abbas ne farmaya: 'Maine Rasoolullah (ﷺ) ko farmate suna: Aisa shakhs us aadmi ki tarah hai jo apne dono haath bandhe hue namaz padh raha ho.'" }
    ],
    englishBullets: [
      { label: "Untying Bound Hair in Prayer", text: "Ibn Abbas saw Abdullah ibn Harith praying with his hair tied in a rear knot and untied it. When the man expressed resentment, Ibn Abbas cited the Prophet (ﷺ): 'The likeness of this man is like one who prays with his hands bound behind his back'." }
    ],
    summaryHinglish: "Namaz mein balon aur kapdon ko azaad chhodna chahiye taake woh bhi sajdah-rez hon; unhein jakadna roohani bandagi ko mehdood karta hai.",
    summaryEnglish: "Hair and garments should fall naturally in prostration; restricting them resembles praying with bound hands."
  },
  {
    id: 263,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kutte Ki Tarah Baazu Bichhane Ki Mumani'at", text: "Rasoolullah (ﷺ) ne farmaya: 'Sajde mein aitadal ikhtiyar karo, aur tum mein se koi shakhs apne baazu (kohniyan) zameen par kutte ki tarah mat bichhaye.'" }
    ],
    englishBullets: [
      { label: "Prohibition of Spreading Forearms Like a Beast", text: "The Messenger of Allah (ﷺ) commanded: 'Maintain moderation in prostration, and let none of you spread his forearms flat upon the earth like a dog'." }
    ],
    summaryHinglish: "Sajde mein kohniyon ko zameen se utha kar rakhna wajib jaisa adab hai; darindon ki mushabihat se mana kiya gaya hai.",
    summaryEnglish: "Lifting elbows off the ground during prostration is mandatory etiquette; imitating beasts is forbidden."
  },
  {
    id: 264,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se, Shu'ba ke hawale se:",
    narratorEnglish: "Narrated through Shu'ba, from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajde Ka Motadil Tareeqa", text: "Is riwayat mein bhi kohniyan zameen par tekne se sakhti se mana farmaya gaya hai." }
    ],
    englishBullets: [
      { label: "Confirmation of Elevated Elbows", text: "Reaffirms the strict prohibition against flattening one's forearms upon the ground during sujood." }
    ],
    summaryHinglish: "Namaz mein har rukn ko waqar aur sharafat ke sath ada karna deen ka husn hai.",
    summaryEnglish: "Carrying out each prayer posture with dignity and poise embodies the inherent beauty of Islamic worship."
  },
  {
    id: 265,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hatheliyan Rakhna Aur Kohniyan Uthana", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum sajda karo to apni dono hatheliyan (zameen par) rakho aur apni dono kohniyon ko upar utha kar rakho.'" }
    ],
    englishBullets: [
      { label: "Placing Palms and Raising Elbows", text: "The Messenger of Allah (ﷺ) instructed: 'When you prostrate, place your palms firmly on the ground and raise your elbows upwards'." }
    ],
    summaryHinglish: "Hatheliyon ko qibla rukh zameen par tikana aur baazuon ko pehluon se juda rakhna masnoon tareeqa hai.",
    summaryEnglish: "Placing the flat palms facing Qiblah while keeping elbows elevated away from the torso is pure sunnah."
  },
  {
    id: 266,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Malik ibn Buhaynah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Malik ibn Buhaynah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Baghalon Ki Safedi Ka Numayan Hona", text: "Nabi-e-Akram (ﷺ) jab sajda farmate to apne dono hath (pehluon se) itne door rakhte ke aapki dono baghalon ki safedi saaf nazar aane lagti thi." }
    ],
    englishBullets: [
      { label: "Visible Whiteness of the Armpits", text: "When the Prophet (ﷺ) prostrated, he kept his arms so far separated from his flanks that the whiteness of his armpits was visible from behind." }
    ],
    summaryHinglish: "Nabi (ﷺ) ka sajda nihayat wus'at aur quwwat wala hota tha jisme baazu pehluon se bilkul alag rehte the.",
    summaryEnglish: "The Prophet's prostration was expansive and open, with arms extended well away from his ribs."
  },
  {
    id: 267,
    narrator: "Riwayat hai: Ja'far ibn Rabi'ah se, Al-A'raj aur Sayyidina Buhaynah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ja'far ibn Rabi'ah, via Al-A'raj, from Sayyidina Buhaynah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajde Ki Wus'at", text: "Is sanad mein bhi tasdeeq aayi hai ke sajde mein kohniyan pait aur pehluon se kaafi door rehti theen." }
    ],
    englishBullets: [
      { label: "Confirmation of Expansive Sujood", text: "Corroborates the broad separation of the elbows from the stomach and flanks during prostration." }
    ],
    summaryHinglish: "Mardo ke liye sajde mein baazu khol kar rakhna sunnat hai (bashart-e-ke jamat mein sath wale ko takleef na ho).",
    summaryEnglish: "Men are encouraged to extend their arms outward in prostration, provided it causes no discomfort to neighbors."
  },
  {
    id: 268,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Maymunah (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Maymunah (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Bakri Ke Bache Ka Guzar Jana", text: "Rasoolullah (ﷺ) jab sajda farmate to apne baazu itne phailate ke agar bakri ka chota bacha aapke dono baazuon ke darmiyan se guzarna chahta to asani se guzar sakta tha." }
    ],
    englishBullets: [
      { label: "Clearance for a Lamb to Pass", text: "When the Messenger of Allah (ﷺ) prostrated, he opened his arms so generously that if a young lamb wished to pass beneath them, it could easily pass." }
    ],
    summaryHinglish: "Yeh riwayat sajde ki mukammal wus'at aur pait ko raano se alag rakhne ki zinda tasveer pesh karti hai.",
    summaryEnglish: "This vivid narration illustrates the expansive posture keeping the abdomen elevated above the thighs."
  },
  {
    id: 269,
    narrator: "Riwayat hai: Sayyidatuna Maymunah (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Maymunah (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Baazuon Ko Phailana", text: "Nabi (ﷺ) sajde mein apne hath pehluon se itna door rakhte ke dekhne wale ko aapki dono baghalein roshan nazar aati theen." }
    ],
    englishBullets: [
      { label: "Spreading Arms in Prostration", text: "The Prophet (ﷺ) separated his arms from his sides so distinctly that the brightness of his armpits became visible to onlookers." }
    ],
    summaryHinglish: "Sajde mein azeem ajzi aur jism ki behtareen hay'at sunnat-e-nabawi ka imtiyaz hai.",
    summaryEnglish: "Humility combined with a noble posture distinguishes the prophetic method of prostration."
  },
  {
    id: 270,
    narrator: "Riwayat hai: Sayyidatuna Maymunah bint al-Harith (رضي الله عنها) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidatuna Maymunah bint al-Harith (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Peeche Se Deed", text: "Peeche se dekhne par saaf zahir hota tha ke aapke baazu zameen ya pehlu se chhue bina buland aur juda the." }
    ],
    englishBullets: [
      { label: "Perspective from the Rear", text: "Viewed from behind, his arms were clearly elevated and completely separated from the torso and the floor." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke sajde ki tarah sajda karna badan mein himmat aur dil mein khushoo peda karta hai.",
    summaryEnglish: "Prostrating according to the prophetic posture enlivens physical vigor and deepens spiritual devotion."
  },
  {
    id: 271,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Namaz Ka Aaghaz Aur Qira'at", text: "Rasoolullah (ﷺ) namaz ka aaghaz Takbir-e-Tehrima se farmate the aur qira'at ka shuru 'Alhamdu lillahi Rabbil Aalameen' se karte the." },
      { label: "Ruku Aur Qawmah Ki Hay'at", text: "Jab ruku karte to sar ko na bilkul upar uthate aur na zyada jhukate balki darmiyan mein barabar rakhte; aur ruku se uth kar jab tak seedhe khade na ho jaate sajde mein na jaate." },
      { label: "Do Sajdon Ka Darmiyani Sukoon", text: "Pehle sajde se sar utha kar jab tak seedhe baith na jaate doosre sajde ke liye na jhukte." },
      { label: "Tashahhud Aur Baithne Ka Tareeqa", text: "Har do rakat ke baad 'At-Tahiyyat' padhte; apna baayan paon bichha kar us par baithte aur daayan paon khada rakhte (Iftirash)." },
      { label: "Mamnoo' Hay'atein Aur Salam", text: "Aapne shaitan ki tarah ediyon par baithne (Uqbah ash-shaytan) aur kutte ki tarah baazu zameen par bichhane se mana farmaya; aur namaz ka ikhtetaam salam (Tasleem) par farmate the." }
    ],
    englishBullets: [
      { label: "Opening and Initial Recitation", text: "The Messenger of Allah (ﷺ) commenced prayer with the Takbir and began recitation with 'Praise be to Allah, Lord of the worlds'." },
      { label: "Manner of Bowing and Standing", text: "In ruku, he kept his head neither arched upwards nor lowered too low, but perfectly level; rising from bowing, he never descended to prostrate until standing fully upright." },
      { label: "Composure Between Prostrations", text: "Rising from the first prostration, he never descended for the second until he sat fully upright." },
      { label: "Sitting and Tashahhud", text: "He recited the Tashahhud after every two units, resting upon his spread left foot while keeping the right foot upright (Iftirash)." },
      { label: "Prohibited Postures and Conclusion", text: "He forbade squatting like Satan on heels, barred spreading forearms like a wild beast, and concluded the entire prayer with Taslim." }
    ],
    summaryHinglish: "Sayyidatuna Aisha (رضي الله عنها) ki yeh riwayat namaz ki mukammal sunnat aur tamam arkaan ka jaam'e tareen nuskha hai.",
    summaryEnglish: "Sayyidatuna Aisha's narration provides the most comprehensive blueprint of the complete prophetic prayer."
  },
  {
    id: 272,
    narrator: "Riwayat hai: Sayyidina Musa ibn Talha se, unke walid Sayyidina Talha ibn Ubaidullah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Musa ibn Talha, from his father Sayyidina Talha ibn Ubaidullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kajaway Ki Pichli Lakdi Ka Andaza", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tumhare aage kajaway ki pichli lakdi (mu'khirat ar-rahl taqreeban ek haath unchi) ke barabar sutrah ho, to phir uske aage se jo koi guzre uski koi parwah mat karo.'" }
    ],
    englishBullets: [
      { label: "Sutrah Equal to the Back of a Saddle", text: "The Messenger of Allah (ﷺ) said: 'When you place in front of you something like the back of a camel's saddle (approx. one cubit high), then do not mind whoever passes beyond it'." }
    ],
    summaryHinglish: "Namaz padhte waqt samne takreeban ek balisht ya ek haath uncha sutrah rakhna sunnat hai taake namazi ka khushoo mehfooz rahe.",
    summaryEnglish: "Placing a barrier roughly one cubit high in front of a worshipper safeguards focus and fulfills the sunnah."
  },
  {
    id: 273,
    narrator: "Riwayat hai: Musa ibn Talha se, apne walid Talha (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Musa ibn Talha, from his father Talha (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sutrah Ki Ahmiyat", text: "Unhone farmaya ke hum namaz padhte aur janwar hamare aage se guzarte the, to Nabi (ﷺ) ne kajaway ki lakdi ke barabar sutrah qaim karne ki hidayat farmayi." }
    ],
    englishBullets: [
      { label: "Importance of Establishing a Barrier", text: "Related that when beasts passed while they prayed, the Prophet (ﷺ) instructed placing an object like the rear saddle peg as a protective screen." }
    ],
    summaryHinglish: "Khuli jagah ya raste mein namaz ada karte waqt sutrah rakhna shariat ka ahem adab hai.",
    summaryEnglish: "Erecting a sutrah when praying in open spaces represents an essential rule of Islamic prayer etiquette."
  },
  {
    id: 274,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sutrah Ki Miqdar Ka Sawal", text: "Rasoolullah (ﷺ) se namazi ke sutrah ki unchaai ke baare mein poocha gaya, to aapne farmaya: 'Kajaway ki pichli lakdi ke barabar.'" }
    ],
    englishBullets: [
      { label: "Inquiry on Height of the Sutrah", text: "The Messenger of Allah (ﷺ) was asked about the height of a worshipper's sutrah, and he answered: 'Equal to the back of a saddle'." }
    ],
    summaryHinglish: "Kajaway ki pichli lakdi taqreeban ek fit ya ek balisht unchi hoti thi, jo sutrah ke liye kaafi hai.",
    summaryEnglish: "The saddle's back peg was roughly a foot high, serving as the benchmark minimal height for a sutrah."
  },
  {
    id: 275,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghazwa-e-Tabook Mein Sutrah", text: "Ghazwa-e-Tabook ke safar mein Rasoolullah (ﷺ) se namazi ke sutrah ke baare mein daryaft kiya gaya to aapne wahi farmaya: 'Kajaway ki pichli lakdi jaisa.'" }
    ],
    englishBullets: [
      { label: "Sutrah During the Tabuk Expedition", text: "During the Expedition of Tabuk, the Prophet (ﷺ) was asked about the sutrah and replied: 'Like the back of a saddle'." }
    ],
    summaryHinglish: "Safar aur jung ke doraan bhi sunnat-e-sutrah par amal karna iski daimi ahmiyat ko saabit karta hai.",
    summaryEnglish: "Maintaining the practice of the sutrah even during travel and military expeditions underscores its lasting importance."
  },
  {
    id: 276,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Eid Ke Din Harbah Gaadna", text: "Rasoolullah (ﷺ) jab Eid ke din Eidgah ki taraf nikalte to unke aage naiza (harbah) le jaane ka hukm dete; use aapke aage zameen mein gaad diya jata aur aap uski taraf rukh kar ke namaz padhate aur log aapke peeche hote the." }
    ],
    englishBullets: [
      { label: "Fixing a Spear on Eid Day", text: "When the Messenger of Allah (ﷺ) went out on the Day of Eid, he ordered a spear to be carried before him; it was planted in the ground, and he prayed facing it while the people stood behind him." }
    ],
    summaryHinglish: "Eidgah ya khuli zameen mein imam ke aage naiza ya lakdi gaadna poori jamat ke liye sutrah ban jata hai.",
    summaryEnglish: "Planting a spear or staff before the Imam in an open prayer ground serves as the sutrah for the entire congregation."
  },
  {
    id: 277,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Lohe Ki Nok Wala Naiza", text: "Rasoolullah (ﷺ) ke aage lohe ki nok wala naiza zameen mein gaad diya jata tha aur aap uski taraf rukh kar ke namaz ada farmate the." }
    ],
    englishBullets: [
      { label: "Iron-Tipped Staff as Barrier", text: "An iron-tipped staff was firmly planted before the Messenger of Allah (ﷺ) to serve as his direction and screen during prayer." }
    ],
    summaryHinglish: "Imam ka sutrah tamam muqtadiyon ke liye kaafi hota hai, pichli saffon ko alag sutrah ki zaroorat nahi hoti.",
    summaryEnglish: "The Imam's sutrah suffices for all congregants behind him, negating the need for individual row barriers."
  },
  {
    id: 278,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Oont Ko Sutrah Banana", text: "Rasoolullah (ﷺ) apne oont ko aage bitha kar uski taraf rukh karke namaz ada farmaya karte the." }
    ],
    englishBullets: [
      { label: "Praying Towards One's Camel", text: "The Messenger of Allah (ﷺ) used to position his camel in front of him and pray facing its direction." }
    ],
    summaryHinglish: "Safar ke dauran sawari ke jaanwar (oont waghaira) ko baandh kar use sutrah banana durust aur masnoon hai.",
    summaryEnglish: "Utilizing one's riding beast as an impromptu barrier while traveling is fully authentic and permissible."
  },
  {
    id: 279,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Oont Ki Simt Namaz", text: "Is riwayat mein bhi tasdeeq aayi hai ke Nabi (ﷺ) ne oont ko samne rakh kar namaz ada farmayi." }
    ],
    englishBullets: [
      { label: "Corroboration of Praying Towards Camels", text: "Reaffirms that the Prophet (ﷺ) offered prayers oriented directly toward his stationary camel." }
    ],
    summaryHinglish: "Halaat ke mutabiq jo bhi paak cheez mayassar ho use sutrah banaya ja sakta hai.",
    summaryEnglish: "Any clean, upright object available under the circumstances can legitimately function as a sutrah."
  },
  {
    id: 280,
    narrator: "Riwayat hai: Sayyidina Abu Juhaifah (رضي الله عنه) se, unke walid ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abu Juhaifah (may Allah be pleased with him), from his father:",
    hinglishBullets: [
      { label: "Surkh Chamde Ka Khema", text: "Main Makkah mein Al-Abtah ke muqam par Rasoolullah (ﷺ) ki khidmat mein hazir hua, aap surkh chamde ke kheme mein tashreef farma the." },
      { label: "Bilal (رضي الله عنه) Ka Azaan Dena", text: "Sayyidina Bilal (رضي الله عنه) ne wuzu ka bacha hua paani laya jise logo ne tabarruk ke taur par liya, phir Bilal ne azaan di aur daayen baayen munh pher kar 'Hayya alas-Salah' pukara." },
      { label: "Chote Naize Ke Peeche Namaz", text: "Nabi (ﷺ) surkh hilla pehan kar nikle, unke aage chota naiza gaada gaya aur aapne Zohar aur Asr ki do do rakatein padhein, jabke naize ke paar se auratein aur gadhe guzar rahe the." }
    ],
    englishBullets: [
      { label: "The Red Leather Pavilion", text: "I visited the Prophet (ﷺ) at Al-Abtah in Mecca while he resided within a red leather pavilion." },
      { label: "Bilal's Call to Prayer", text: "Sayyidina Bilal brought the remaining wudu water which people sought for blessing, then pronounced the adhan turning his face right and left for the calls." },
      { label: "Prayer Facing the Spear", text: "The Prophet emerged in a red mantle, an anazah was planted before him, and he led Dhuhr and Asr as two units while passersby traversed beyond the spear." }
    ],
    summaryHinglish: "Sutrah qaim ho to uske aage se kisi ka guzar jana namaz ko nuqsan nahi pahunchata.",
    summaryEnglish: "Once a valid sutrah is established, movements beyond it in no way detract from the validity of the prayer."
  },
  {
    id: 281,
    narrator: "Riwayat hai: Sayyidina Abu Juhaifah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Juhaifah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Al-Batha Mein Qasr Namaz", text: "Rasoolullah (ﷺ) ne Al-Batha mein safar ke dauran Zohar aur Asr ki do do rakatein qasr ada farmayein." }
    ],
    englishBullets: [
      { label: "Shortened Prayers at Al-Batha", text: "The Prophet (ﷺ) shortened Dhuhr and Asr to two rak'ahs each while encamped at Al-Batha." }
    ],
    summaryHinglish: "Safar mein char rakat wali namazon ko qasr (do rakat) karna Allah ki taraf se azeem tohfa aur aasaani hai.",
    summaryEnglish: "Shortening four-unit prayers to two units during travel is a divine gift and designated concession."
  },
  {
    id: 282,
    narrator: "Riwayat hai: Awn ibn Abi Juhaifah se, unke walid ke hawale se:",
    narratorEnglish: "Narrated by Awn ibn Abi Juhaifah, from his father:",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Khoobsurat Libas", text: "Maine Rasoolullah (ﷺ) ko surkh libas mein dekha jaise aapki shaan chamak rahi thi, aur aapke aage naiza gaad kar namaz ada ki gayi." }
    ],
    englishBullets: [
      { label: "The Prophet's Noble Attire", text: "I beheld the Messenger of Allah (ﷺ) wearing a radiant red mantle, praying behind the planted staff." }
    ],
    summaryHinglish: "Paakiza aur khoobsurat libas pehan kar namaz ada karna mustahab hai.",
    summaryEnglish: "Wearing clean, dignified, and respectable attire for congregational prayer is recommended."
  },
  {
    id: 283,
    narrator: "Riwayat hai: Abu Juhaifah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Abu Juhaifah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zohar Ke Waqt Naiza", text: "Dopahar ke waqt Rasoolullah (ﷺ) ne wuzu farmaya aur naize ki taraf rukh kar ke do do rakatein ada farmayein." }
    ],
    englishBullets: [
      { label: "Midday Prayer Behind the Staff", text: "At midday the Prophet (ﷺ) performed wudu and offered two units of prayer oriented toward the upright staff." }
    ],
    summaryHinglish: "Dopahar ke waqt safar mein do do rakat jamat ke sath ada karna masnoon hai.",
    summaryEnglish: "Offering two-unit prayers in congregation during midday travels follows the prophetic path."
  },
  {
    id: 284,
    narrator: "Riwayat hai: Abu Juhaifah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Abu Juhaifah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sutrah Ke Paar Se Guzarna", text: "Gadhon aur janwaron ka guzar naize ke aage se hua, aur namaz mein koi khalal waqe nahi hua." }
    ],
    englishBullets: [
      { label: "Passersby Beyond the Spear", text: "Donkeys and beasts moved beyond the spear without causing any invalidation to the ongoing prayer." }
    ],
    summaryHinglish: "Sutrah namazi aur raste ke darmian ek hisaar ban jata hai jo namaz ko har khalal se bachata hai.",
    summaryEnglish: "A sutrah creates a spiritual perimeter that immunizes the prayer against outside disturbances."
  },
  {
    id: 285,
    narrator: "Riwayat hai: Abu Juhaifah (رضي الله عنه) ke panchwe tareeq se:",
    narratorEnglish: "Narrated through a fifth chain from Abu Juhaifah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tabarruk Ki Tasdeeq", text: "Sahaba-e-Kiram Nabi (ﷺ) ke wuzu ke bache hue paani ko barkat ke liye apne chehron aur hathon par malte the." }
    ],
    englishBullets: [
      { label: "Seeking Blessings from Ablution Water", text: "The Companions reverently caught droplets of the Prophet's remaining wudu water, wiping it over their faces for divine blessing." }
    ],
    summaryHinglish: "Nabi-e-Akram (ﷺ) ki zaat-e-aqdas aur aapke aasaar sarapa barkat aur rehmat the.",
    summaryEnglish: "The person and touch of the Messenger of Allah were uniquely endowed with sacred grace and blessing."
  },
  {
    id: 286,
    narrator: "Riwayat hai: Abu Juhaifah (رضي الله عنه) ke chathe tareeq se:",
    narratorEnglish: "Narrated through a sixth chain from Abu Juhaifah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaan Mein Gardan Pherna", text: "Sayyidina Bilal (رضي الله عنه) ne azaan ke dauran 'Hayya alas-Salah' aur 'Hayya alal-Falah' par daayen aur baayen gardan pheri taake sab ko aawaz pahuche." }
    ],
    englishBullets: [
      { label: "Turning During the Call", text: "Bilal turned his head right and left when uttering 'Come to prayer' and 'Come to success' so the call resounded widely." }
    ],
    summaryHinglish: "Azaan dete waqt qibla rukh rehte hue gardan daayen baayen modna sunnat hai.",
    summaryEnglish: "Turning the head to the right and left during specific adhan phrases while facing Qiblah is an established sunnah."
  },
  {
    id: 287,
    narrator: "Riwayat hai: Abu Juhaifah (رضي الله عنه) ke saatwe tareeq se:",
    narratorEnglish: "Narrated through a seventh chain from Abu Juhaifah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dono Pairo Ki Safedi", text: "Maine Nabi (ﷺ) ke paon mubarak ki chamak dekhi jab aap namaz ke liye tashreef laaye." }
    ],
    englishBullets: [
      { label: "Luminous Appearance", text: "Observed the radiant beauty of the Prophet's feet as he stepped forward to lead the congregation." }
    ],
    summaryHinglish: "Sahaba-e-Kiram ne Nabi (ﷺ) ke jism-e-aqdas ke har adab aur husn ko poori shafqat se mehfooz kiya.",
    summaryEnglish: "The Companions preserved every luminous detail of the Prophet's physical composure with boundless love."
  },
  {
    id: 288,
    narrator: "Riwayat hai: Shu'ba ke tareeq se, Abu Juhaifah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Shu'ba, from Abu Juhaifah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hajjat-ul-Wida Ya Fatah-e-Makkah", text: "Yeh waqia Hajjat-ul-Wida ya Fatah-e-Makkah ke azeem tareen mauqe par paish aaya tha." }
    ],
    englishBullets: [
      { label: "Historical Context", text: "Clarifies that this celebrated incident occurred either during the Farewell Pilgrimage or the Conquest of Mecca." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke asfaar aur unme ada ki gayi namazein ummat ke liye hamesha ke liye mustanad dastoor hain.",
    summaryEnglish: "The prayers offered during the Prophet's historic journeys establish timeless legal precedents for the Ummah."
  },
  {
    id: 289,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namazi Ke Aage Se Guzarne Ko Rokna", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi shakhs sutrah ke samne namaz padh raha ho, to woh kisi ko apne aage se na guzarne de; agar woh na maane to use narm tareeqe se roke, aur agar woh phir bhi zid kare to use quwwat se roke kyunki woh shaitan (ke asar mein) hai.'" }
    ],
    englishBullets: [
      { label: "Preventing Passersby in Front of Prayer", text: "The Messenger of Allah (ﷺ) instructed: 'When one of you is praying facing a sutrah, let him not permit anyone to pass before him. If the person refuses, let him turn him back; and if he persists stubbornly, let him repel him firmly, for he is accompanied by a devil'." }
    ],
    summaryHinglish: "Namazi ke aage se guzarne wale ko haath ke ishare ya roknay se mana karna sunnat hai taake ibadat ka aehteram qaim rahe.",
    summaryEnglish: "Actively repelling anyone who attempts to cross directly before a praying person protects the sanctity of worship."
  },
  {
    id: 290,
    narrator: "Riwayat hai: Abu Salih as-Samman se, unhone Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Salih as-Samman, via Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jum'ah Ke Din Waqia", text: "Abu Salih ne dekha ke Sayyidina Abu Sa'id al-Khudri Jum'ah ke din sutrah rakh kar namaz padh rahe the. Banu Umayyah ka ek naujawan unke samne se zabardasti nikalne laga to unhone uske seene par haath maar kar peeche hata diya." },
      { label: "Marwan Ke Paas Faryad", text: "Naujawan ne Marwan ke paas ja kar shikayat ki. Abu Sa'id ne Marwan ke samne Rasoolullah (ﷺ) ka farman bayan farmaya ke agar koi na maane to use roko kyunki uske sath shaitan hota hai." }
    ],
    englishBullets: [
      { label: "Incident on Friday Prayer", text: "Abu Salih observed Sayyidina Abu Sa'id praying behind a sutrah on Friday when a youth tried to push across his front; Abu Sa'id firmly pushed him back by the chest." },
      { label: "Appeal to the Governor Marwan", text: "The young man complained to Governor Marwan. Abu Sa'id cited the prophetic injunction to physically repel the passerby because a devil spurs him on." }
    ],
    summaryHinglish: "Sahaba-e-Kiram sunnat-e-nabawi par bila-khauf amal karte the aur kisi ameer ya hakim ke samne bhi haq baat se peeche nahi hatte the.",
    summaryEnglish: "The Companions upheld prophetic directives uncompromisingly, regardless of social status or governmental pressure."
  },
  {
    id: 291,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zid Karne Wale Se Muqabila", text: "Nabi (ﷺ) ne farmaya: 'Apne aage se kisi ko mat guzarne do, agar woh inkar kare to us se laddo (sakhti se roko) kyunki uske sath uska hamzad (shaitan) hai.'" }
    ],
    englishBullets: [
      { label: "Resisting the Defiant Passerby", text: "The Prophet (ﷺ) warned: 'Allow no one to walk in front of you while praying; if he refuses to desist, fight him off, for indeed he has an evil companion with him'." }
    ],
    summaryHinglish: "Namazi ke samne se guzarne ki zid shaitani harkat hai jise rokna namaz ki hifazat ke liye zaroori hai.",
    summaryEnglish: "Stubbornly trampling across a praying person's space is a satanic prompt that must be decisively checked."
  },
  {
    id: 292,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hamzad Ka Zikr", text: "Is riwayat mein bhi shaitan/hamzad ki mojoodgi ki bina par sakhti se roknay ka hukm dohraya gaya hai." }
    ],
    englishBullets: [
      { label: "Corroboration Regarding the Companion", text: "Reaffirms the instruction to firmly deter the transgressor owing to the demonic instigator prompting the intrusion." }
    ],
    summaryHinglish: "Namaz mein Allah ke samne khade hone ka aehteram har doosre musalman par farz hai.",
    summaryEnglish: "Honoring the sacred state of a servant standing before Allah is an obligation upon every surrounding Muslim."
  },
  {
    id: 293,
    narrator: "Riwayat hai: Busr ibn Sa'id se, unhe Zayd ibn Khalid al-Juhani ne Sayyidina Abu Juhaim al-Ansari (رضي الله عنه) ke paas bheja:",
    narratorEnglish: "Narrated by Busr ibn Sa'id, sent by Zayd ibn Khalid al-Juhani to Sayyidina Abu Juhaim al-Ansari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chalees Din/Saal Theharna Behtar Hai", text: "Sayyidina Abu Juhaim ne farmaya ke Rasoolullah (ﷺ) ne farmaya: 'Agar namazi ke aage se guzarne wale ko pata chal jaye ke us par kitna bada gunah hai, to woh uske aage se guzarne ke bajaye chalees (din, mahine ya saal) tak khada rehna zyada behtar samjhega.'" }
    ],
    englishBullets: [
      { label: "Better to Wait Forty Than Pass", text: "Abu Juhaim reported the Messenger of Allah (ﷺ) saying: 'If the one walking in front of a praying person knew the gravity of his sin, it would be far better for him to stand waiting for forty (days, months, or years) than to pass in front of him'." }
    ],
    summaryHinglish: "Namazi ke sajde ki jagah se aage guzarna kabeera gunah jaisa sangeen jurm hai; intezar karna behtar hai.",
    summaryEnglish: "Crossing immediately in front of a praying person carries immense sin; patient waiting is far superior."
  },
  {
    id: 294,
    narrator: "Riwayat hai: Sayyidina Abu Juhaim al-Ansari (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abu Juhaim al-Ansari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sangeen Wabaal Ka Bayan", text: "Is sanad mein bhi chalees ki muddat tak thehar jaane ko guzarne se behtar qarar diya gaya hai." }
    ],
    englishBullets: [
      { label: "Gravity of the Transgression", text: "Corroborates that waiting forty intervals is vastly preferable to committing the transgression of walking before a worshipper." }
    ],
    summaryHinglish: "Masjidon mein aane jane walo ko namaziyon ke aage se guzarne ke baare mein intehayi muhtat rehna chahiye.",
    summaryEnglish: "Worshippers moving inside mosques must exercise extreme caution to never intersect the space of praying individuals."
  },
  {
    id: 295,
    narrator: "Riwayat hai: Sayyidina Sahl ibn Sa'd as-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Sahl ibn Sa'd as-Sa'idi (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajde Ki Jagah Aur Deewar Ka Fasla", text: "Rasoolullah (ﷺ) ki namaz ki jagah (sajdegah) aur deewar ke darmiyan sirf itna fasla hota tha jisme se ek bakri guzar sake." }
    ],
    englishBullets: [
      { label: "Distance Between Sujood and the Wall", text: "Between the prostration spot of the Messenger of Allah (ﷺ) and the front wall was only a narrow gap sufficient for a sheep to pass." }
    ],
    summaryHinglish: "Deewar ya sutrah ke bilkul qareeb khada hona sunnat hai taake samne se guzarne ki gunjaish hi na rahe.",
    summaryEnglish: "Standing closely adjacent to the wall or sutrah eliminates unnecessary open space and conforms to the sunnah."
  },
  {
    id: 296,
    narrator: "Riwayat hai: Sayyidina Salama ibn al-Akwa' (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Salama ibn al-Akwa' (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khas Sutoon Ke Paas Namaz", text: "Yazid ibn Abi Ubaid ne dekha ke Salama ibn al-Akwa' khas taur par us sutoon ke paas aakar namaz padhte the jahan Quran-e-Kareem ke nuskhe rakhe jaate the." }
    ],
    englishBullets: [
      { label: "Seeking Prayer Beside the Pillar", text: "Yazid observed Salama intentionally seeking out the specific pillar where copies of the Quran were stored to offer his prayers." }
    ],
    summaryHinglish: "Masjid-e-Nabawi ke mubarak sutoonon ke paas jahan Nabi (ﷺ) ne namaz padhi wahan nawafil padhna tabarruk aur sunnat hai.",
    summaryEnglish: "Offering voluntary prayers near the historic pillars where the Prophet stood in his mosque carries immense virtue."
  },
  {
    id: 297,
    narrator: "Riwayat hai: Yazid ibn Abi Ubaid se, unhone Salama (رضي الله عنه) se poocha:",
    narratorEnglish: "Narrated by Yazid ibn Abi Ubaid, who questioned Sayyidina Salama (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Jagah Ki Talash", text: "Maine pucha: Aye Abu Muslim! Main dekhta hoon aap khas isi sutoon ke paas namaz dhoondte hain? Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko khas isi sutoon ke paas namaz padhte hue dekha tha.'" }
    ],
    englishBullets: [
      { label: "Emulating the Prophet's Exact Station", text: "I asked: 'Why do you deliberately seek prayer near this particular pillar?' He replied: 'I frequently witnessed the Prophet (ﷺ) intentionally pray right beside it'." }
    ],
    summaryHinglish: "Sahaba-e-Kiram Nabi (ﷺ) ke qadmon ke nishan aur ibadat ke muqamaat ko dhoond dhoond kar unki pairwi karte the.",
    summaryEnglish: "The Companions sought out the exact physical spots blessed by the Prophet's worship to emulate him precisely."
  },
  {
    id: 298,
    narrator: "Riwayat hai: Sayyidina Abu Dharr al-Ghifari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Dharr al-Ghifari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sutrah Na Hone Ki Halat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi namaz ke liye khada ho aur uske aage kajaway ki lakdi jaisa sutrah na ho, to uski namaz (ke khushoo) ko aurat, gadha aur kaala kutta munqata' kar dete hain.' Maine pucha: Kaale kutte mein kya khas baat hai? Aapne farmaya: 'Kaala kutta shaitan hota hai.'" }
    ],
    englishBullets: [
      { label: "Absence of a Sutrah and Distractions", text: "The Prophet (ﷺ) said: 'When one stands for prayer without a barrier equal to the back of a saddle, his prayer is disrupted by a passing donkey, woman, or black dog.' I asked: 'Why the black dog?' He replied: 'The black dog is a devil'." }
    ],
    summaryHinglish: "Sutrah ka na hona namaz ke roohani tawajjo aur khushoo ko shadeed mutaasir karta hai; sutrah lagana hifazat hai.",
    summaryEnglish: "The absence of a sutrah exposes the worshipper to grave distractions; erecting a barrier preserves spiritual focus."
  },
  {
    id: 299,
    narrator: "Riwayat hai: Humaid ibn Hilal ke tareeq se, Sayyidina Abu Dharr (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Humaid ibn Hilal, from Sayyidina Abu Dharr (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sutrah Ki Hifazat", text: "Is riwayat mein bhi tasdeeq aayi hai ke kajaway ki pichli lakdi jaisa sutrah rakhne se har tarah ka khalal door ho jata hai." }
    ],
    englishBullets: [
      { label: "Protection Conferred by the Saddle Peg", text: "Corroborates that placing a barrier equal to the saddle peg secures the prayer completely against visual disruption." }
    ],
    summaryHinglish: "Sunnat-e-sutrah par amal karne se namaz shaitani waswaso aur tawajjuh batne se mehfooz ho jaati hai.",
    summaryEnglish: "Adhering to the sunnah of the sutrah insulates the worshipper against satanic intrusions and mental wandering."
  },
  {
    id: 300,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sutrah Ki Dhaal", text: "Rasoolullah (ﷺ) ne farmaya: 'Aurat, gadha aur kutta namaz (ke khushoo) ko qata' karte hain, magar kajaway ki lakdi jaisi cheez is se dhaal ban jaati hai.'" }
    ],
    englishBullets: [
      { label: "Sutrah as an Impenetrable Shield", text: "The Messenger of Allah (ﷺ) said: 'A woman, donkey, and dog disrupt the prayer, but something like the back of a saddle guards against that'." }
    ],
    summaryHinglish: "Sutrah namazi ke aage ek aisi roohani dhaal ban jata hai jo har qisam ki rukawat ko be-asar kar deta hai.",
    summaryEnglish: "The sutrah functions as a spiritual shield that renders outside movements harmless to the worshipper's state."
  },
  {
    id: 301,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Tahajjud Mein Aisha (رضي الله عنها) Ka Samne Sona", text: "Rasoolullah (ﷺ) raat ko namaz (Tahajjud) padhte the jabke main aapke aur Qibla ke darmian charpaai par aise leti hoti thi jaise janaza rakha hota hai." }
    ],
    englishBullets: [
      { label: "Sleeping in Front During Tahajjud", text: "The Prophet (ﷺ) offered night prayers while I lay stretched across between him and the Qiblah upon the bed, like a corpse on a bier." }
    ],
    summaryHinglish: "Samne kisi soye hue shakhs ka hona namaz ko batil nahi karta agar woh samne se chal kar na guzre.",
    summaryEnglish: "A stationary person sleeping in front does not invalidate prayer; only active passing across is restricted."
  },
  {
    id: 302,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Poori Raat Ki Namaz", text: "Nabi (ﷺ) apni raat ki poori namaz ada farmate the aur main aapke aur Qibla ke darmian leti rehti thi." }
    ],
    englishBullets: [
      { label: "Entire Night Devotion", text: "The Prophet (ﷺ) conducted his complete nocturnal prayer while I remained lying directly between him and the Qiblah." }
    ],
    summaryHinglish: "Ghar ke chote kamre mein biwi ka samne hona namaz ke qabool hone mein koi rukaawat nahi banta.",
    summaryEnglish: "A wife resting in front of her husband in a confined room creates no impediment to prayer validity."
  },
  {
    id: 303,
    narrator: "Riwayat hai: Urwah ibn Az-Zubair se, Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Urwah ibn Az-Zubair, via Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Witr Se Pehle Jagana", text: "Rasoolullah (ﷺ) raat bhar namaz padhte rehte jabke Aisha samne leti rehti theen, phir jab witr padhne lagte to unhein jaga dete aur woh bhi witr ada kar leteen." }
    ],
    englishBullets: [
      { label: "Awakening for the Witr Prayer", text: "The Messenger of Allah (ﷺ) prayed during the night while Aisha lay before him; then when he was about to pray Witr, he would gently wake her so she could pray her Witr." }
    ],
    summaryHinglish: "Shohar ko chahiye ke tahajjud aur witr ke azeem waqt par apni ahl-e-khana ko bhi ibadat ke liye jagaye.",
    summaryEnglish: "Husbands are encouraged to gently awaken their households to partake in the blessing of the dawn Witr prayer."
  },
  {
    id: 304,
    narrator: "Riwayat hai: Masrooq se, unhone Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Masrooq, via Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Kutte Aur Gadhe Se Tashbeeh Ka Radd", text: "Sayyidatuna Aisha ke samne zikr kiya gaya ke aurat, kutte aur gadhe ke guzarne se namaz toot jaati hai. Unhone farmaya: 'Tum ne to humein kutton aur gadhon ke barabar kar diya! Khuda ki qasam, main bistar par leti hoti thi aur Rasoolullah (ﷺ) mere aage namaz padhte the.'" }
    ],
    englishBullets: [
      { label: "Refutation of Equalization with Animals", text: "When someone claimed before Aisha that prayer is nullified by a dog, donkey, or woman, she objected: 'You have equated us with dogs and donkeys! By Allah, I lay upon the bed while the Prophet prayed facing me'." }
    ],
    summaryHinglish: "Sayyidatuna Aisha ne wazahath farmayi ke aurat ki mojoodgi namaz ko batil nahi karti balki Islam ne aurat ko azeem izzat aur muqam diya hai.",
    summaryEnglish: "Sayyidatuna Aisha clarified that a woman's presence does not invalidate prayer, upholding the dignity Islam accords to women."
  },
  {
    id: 305,
    narrator: "Riwayat hai: Al-Aswad ibn Yazeed se, Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Al-Aswad ibn Yazeed, via Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Charpaai Ke Darmiyan Khade Hona", text: "Unhone farmaya: 'Tumne humein kutton aur gadhon jaisa bura qarar de diya, halanke main charpaai par hoti thi aur Rasoolullah (ﷺ) aakar charpaai ke darmiyan khade hokar namaz ada farmate the.'" }
    ],
    englishBullets: [
      { label: "Standing Centered Before the Bed", text: "She noted: 'You have made us comparable to beasts, whereas I lay upon the couch and the Prophet (ﷺ) stood facing toward its middle offering prayer'." }
    ],
    summaryHinglish: "Ahl-e-bait ki amali zindagi sunnat-e-nabawi ko samajhne ka behtareen aur mustanad tareen sarchashma hai.",
    summaryEnglish: "The domestic practice of the Prophet's household provides the most authentic lens for interpreting prophetic teachings."
  },
  {
    id: 306,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sajde Ke Waqt Paon Sametna", text: "Main Rasoolullah (ﷺ) ke aage so rahi hoti thi aur mere paon aapke Qibla ki janib hote the. Jab aap sajda karne lagte to mere paon ko ungli se chhoo dete, main apne paon samet leti; phir jab aap khade hote to main paon phaila leti thi, aur us zamaane mein gharon mein chiraagh nahi hote the." }
    ],
    englishBullets: [
      { label: "Touching the Feet During Sujood", text: "I used to sleep before the Messenger of Allah (ﷺ) with my legs in his Qiblah direction. When he intended to prostrate, he gently touched my foot and I drew them in; when he stood, I extended them again; in those days houses had no lamps." }
    ],
    summaryHinglish: "Sajde ke waqt jism ka kapde ya biwi ke paon se chhoona wuzu ko nahi todta aur namaz mein koi khalal nahi dalta.",
    summaryEnglish: "Inadvertently touching a spouse's foot during prostration does not nullify wudu or compromise the validity of prayer."
  },
  {
    id: 307,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Maymunah (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Maymunah (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Haiz Ki Halat Mein Samne Letna", text: "Rasoolullah (ﷺ) namaz padhte the aur main haiz (menses) ki halat mein aapke samne leti hoti thi, aur baaz auqaat jab aap sajda karte to aapka kapda mujhe chhoo jata tha." }
    ],
    englishBullets: [
      { label: "Lying Opposite During Menses", text: "The Messenger of Allah (ﷺ) prayed while I lay opposite him during my menstrual period, and occasionally when he prostrated, his garment touched mine." }
    ],
    summaryHinglish: "Haiza aurat ka paas hona ya uske libas ka namazi ke libas se chhoo jana namaz ke sahih hone par asar-andaz nahi hota.",
    summaryEnglish: "The proximity of a menstruating spouse or contact with her clothing does not affect the purity or validity of prayer."
  },
  {
    id: 308,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Chadar Ka Mushtarka Istemaal", text: "Rasoolullah (ﷺ) raat ko namaz padhte the aur main haiz ki halat mein aapke pehlu mein hoti thi, aur mujh par ek aisi chadar hoti thi jiska ek hissa aapke upar bhi hota tha." }
    ],
    englishBullets: [
      { label: "Sharing a Single Mantle", text: "The Prophet (ﷺ) prayed at night while I was beside him during my menses, wrapped beneath a single sheet of which a portion covered him as well." }
    ],
    summaryHinglish: "Islam ne ahl-e-khana ke sath shafqat, qurbat aur paakiza muhabbat ko namaz aur ibadat mein bhi barkat ka zariya banaya.",
    summaryEnglish: "Islam blends domestic affection and mutual respect seamlessly into the sacred rhythm of nocturnal devotions."
  },
  {
    id: 309,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ek Hi Kapde Mein Namaz Ka Sawal", text: "Ek shakhs ne Rasoolullah (ﷺ) se poocha: Kya hum mein se koi ek kapde mein namaz padh sakta hai? Aapne farmaya: 'Kya tum mein se har ek ke paas do do kapde mojood hain?'" }
    ],
    englishBullets: [
      { label: "Inquiry on Praying in a Single Garment", text: "A questioner asked the Messenger of Allah (ﷺ) about offering prayer wrapped in a single garment. He responded: 'Does every single one of you possess two garments?'" }
    ],
    summaryHinglish: "Ghareeb aur zarooratmand ke liye ek hi kapde mein satar dhaanp kar namaz ada karna bila-shuba jaiz aur durust hai.",
    summaryEnglish: "Praying in a single garment that sufficiently covers the nakedness is fully permissible for anyone in need."
  },
  {
    id: 310,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahulat Ka Shar'i Usool", text: "Nabi (ﷺ) ne is sawal ke zariye bataya ke deen mein tangi nahi hai, jiske paas ek kapda ho woh usi mein namaz ada kare." }
    ],
    englishBullets: [
      { label: "Principle of Legal Ease", text: "The Prophet demonstrated that the religion imposes no undue hardship; whoever owns only one garment offers prayer within it." }
    ],
    summaryHinglish: "Deen-e-Islam mein sadagi aur aasaani hai; libas ki kami ibadat ada karne mein rukaawat nahi ban sakti.",
    summaryEnglish: "Islam values simplicity; lack of lavish clothing can never justify delaying or abandoning prayer."
  },
  {
    id: 311,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third transmission from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Satar Ki Hifazat", text: "Is riwayat mein bhi tasdeeq hai ke namaz ke liye satar ka chupna bunyadi shart hai, do kapde shart-e-wujub nahi hain." }
    ],
    englishBullets: [
      { label: "Essential Requirement of Covering", text: "Reaffirms that covering the essentials of modesty is the fundamental condition, not the possession of multiple garments." }
    ],
    summaryHinglish: "Asal shart satar ka chupa hona hai, kapdon ki tadad nahi.",
    summaryEnglish: "The decisive criterion in prayer is safeguarding modesty, not the sheer multiplicity of clothing items."
  },
  {
    id: 312,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضI الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kandhon Par Kapda Rakhna", text: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se koi shakhs aise akele kapde mein namaz na padhe jiska koi hissa uske kandhon par na ho (yaani kandhe nange na hon).'" }
    ],
    englishBullets: [
      { label: "Placing the Garment Across the Shoulders", text: "The Messenger of Allah (ﷺ) instructed: 'None of you must pray in a single garment with no part of it resting upon his shoulders'." }
    ],
    summaryHinglish: "Namaz mein mard ko chahiye ke sirf tehband na baandhe balki chadar ka hissa kandhe par bhi daale taake satar khulne ka khatra na rahe.",
    summaryEnglish: "A worshipper should ensure the garment crosses over the shoulders to avoid unintentional exposure while moving."
  },
  {
    id: 313,
    narrator: "Riwayat hai: Sayyidina Umar ibn Abi Salamah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Umar ibn Abi Salamah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Umm Salamah Ke Ghar Mein Namaz", text: "Maine Rasoolullah (ﷺ) ko apni walida Umm Salamah (رضي الله عنها) ke ghar mein ek kapda lapet kar namaz padhte dekha, jiske dono kinare aapne apne dono kandhon par daal rakhe the." }
    ],
    englishBullets: [
      { label: "Prayer in the House of Umm Salamah", text: "I saw the Messenger of Allah (ﷺ) praying in the house of Umm Salamah wrapped in a single sheet, with its two ends thrown across his shoulders." }
    ],
    summaryHinglish: "Ek hi kapde ko kandhon par lapet kar (iltifaf) namaz ada karna Nabi (ﷺ) ka mustanad tareeqa tha.",
    summaryEnglish: "Draping a single expansive cloth securely across both shoulders reflects direct prophetic precedent."
  },
  {
    id: 314,
    narrator: "Riwayat hai: Hisham ibn Urwah ke tareeq se, Umar ibn Abi Salamah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Hisham ibn Urwah, via Umar ibn Abi Salamah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kinaron Ka Ulatna", text: "Nabi (ﷺ) ne chadar ke dono ghoshe (kinare) aapas mein ulat kar kandhon par baandh rakhe the taake kapda phisal na jaye." }
    ],
    englishBullets: [
      { label: "Crossing the Ends Over the Shoulders", text: "The Prophet (ﷺ) crossed the ends of the garment across his shoulders so it remained firmly in place throughout worship." }
    ],
    summaryHinglish: "Kapde ko mazbooti se bandhna taake ruku aur sajde mein khulne ka andesha na ho sunnat ka adab hai.",
    summaryEnglish: "Fastening the garment securely ensures complete dignity and composure through all movements."
  },
  {
    id: 315,
    narrator: "Riwayat hai: Sayyidina Umar ibn Abi Salamah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Umar ibn Abi Salamah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tasdeeq-e-Libas", text: "Unhone dekha ke Nabi (ﷺ) ne ek chadar mein namaz padhi jiska aaghaz se anjam tak poora satar dhanka hua tha." }
    ],
    englishBullets: [
      { label: "Confirmation of Full Modesty", text: "Affirms that the Prophet offered prayer within a single mantle ensuring comprehensive and dignified coverage." }
    ],
    summaryHinglish: "Sadagi ke sath shariat ke aehkam ki paabandi karna azeem imaan ki nishani hai.",
    summaryEnglish: "Combining unvarnished simplicity with flawless adherence to legal limits marks deep faith."
  },
  {
    id: 316,
    narrator: "Riwayat hai: Sayyidina Umar ibn Abi Salamah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Umar ibn Abi Salamah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Satar Ka Pukhta Intezaam", text: "Rasoolullah (ﷺ) ne chadar ke dono siron ko aapas mein lapet kar dono kandhon ke ooper mazboot kiya hua tha." }
    ],
    englishBullets: [
      { label: "Firm Fastening Over Shoulders", text: "The Prophet had the opposing borders of the sheet crossed and firmly stabilized over his shoulders." }
    ],
    summaryHinglish: "Namaz mein libas ki durustagi aur be-fikri khushoo ko barqarar rakhne mein madadgar hoti hai.",
    summaryEnglish: "Ensuring stable attire before prayer allows one to concentrate wholly without distraction."
  },
  {
    id: 317,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chadar Ke Kinare Ulat Kar Namaz", text: "Maine Rasoolullah (ﷺ) ko ek hi kapde mein namaz padhte dekha jiske dono kinaron ko aapne aapas mein ulat kar (kandhon par) daal rakha tha." }
    ],
    englishBullets: [
      { label: "Crossing the Edges of a Single Cloth", text: "I witnessed the Messenger of Allah (ﷺ) praying in a single garment, crossing the opposing ends over his shoulders." }
    ],
    summaryHinglish: "Jabir (رضي الله عنه) ki yeh riwayat saabit karti hai ke Rasoolullah (ﷺ) aam halaat mein bhi ek chadar mein namaz ada farmate the.",
    summaryEnglish: "Jabir's eyewitness account confirms that offering prayer in a single wrapped sheet was an established practice."
  },
  {
    id: 318,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke doosre tareeq se, Sufyan aur Numair ke alfaaz ke sath:",
    narratorEnglish: "Narrated through Sufyan and Numair, from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Khidmat Mein Haziri", text: "Numair ki riwayat mein hai: 'Main Rasoolullah (ﷺ) ki khidmat mein hazir hua to dekha ke aap ek hi chadar lapete hue namaz ada farma rahe the.'" }
    ],
    englishBullets: [
      { label: "Visiting the Prophet in Prayer", text: "Numair's variant states: 'I entered upon the Messenger of Allah (ﷺ) and found him offering prayer wrapped in a single sheet'." }
    ],
    summaryHinglish: "Sahaba-e-Kiram ne Nabi (ﷺ) ke har har amal ko dekh kar deen ke aehkam aur jawaz ko seekha.",
    summaryEnglish: "The Companions observed the Prophet's intimate daily practices to learn the living rules of the faith."
  },
  {
    id: 319,
    narrator: "Riwayat hai: Abu Az-Zubair se, unhone Sayyidina Jabir ibn Abdullah (رضي الله عنه) ko dekha:",
    narratorEnglish: "Narrated by Abu Az-Zubair, who observed Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khunti Par Kapde Chhod Kar Namaz", text: "Unhone Jabir (رضي الله عنه) ko dekha ke unhone apne doosre kapde khunti par taang diye aur sirf ek chadar mein namaz padhi taake logon ko batayein ke yeh Rasoolullah (ﷺ) ki sunnat aur jaiz tareeqa hai." }
    ],
    englishBullets: [
      { label: "Demonstrating the Sunnah Publicly", text: "Saw Jabir leave his additional clothes on a peg and deliberately pray in a single wrapped garment to teach the people the permissibility established by the Prophet." }
    ],
    summaryHinglish: "Ulama aur sahaba logon ko deen ki aasaani aur sunnat ka jawaz sikhane ke liye amali namoona pesh karte the.",
    summaryEnglish: "Scholars and Companions demonstrated the sunnah practically to eliminate undue hesitation and show religious ease."
  },
  {
    id: 320,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chataai (Mat) Par Namaz Aur Sajda", text: "Main Rasoolullah (ﷺ) ki khidmat mein hazir hua to maine dekha ke aap khajoor ki teeliyon se bani chataai (haseer) par namaz padh rahe the aur usi par sajda farma rahe the." },
      { label: "Ek Chadar Ka Libas", text: "Aap ek aisi chadar mein namaz padh rahe the jise aapne apne upar lapeta hua tha." }
    ],
    englishBullets: [
      { label: "Praying and Prostrating on a Reed Mat", text: "I entered upon the Messenger of Allah (ﷺ) and saw him praying upon a woven reed mat, making prostration directly upon it." },
      { label: "Wrapped in a Single Mantle", text: "He was praying wrapped within a single garment drawn around his body." }
    ],
    summaryHinglish: "Paak chataai, taat ya zameen par sajda karna sunnat-e-nabawi hai; namaz ke liye qeemti qaleen shart nahi.",
    summaryEnglish: "Prostrating upon a clean reed mat, fabric, or bare earth is pure sunnah; lavish carpets are never a requirement."
  },
  {
    id: 321,
    narrator: "Riwayat hai: Al-A'mash ke tareeq se, Abu Kuraib, Abu Bakr aur Suwayd ke alfaaz ke sath:",
    narratorEnglish: "Narrated through Al-A'mash with variants from Abu Kuraib, Abu Bakr, and Suwayd:",
    hinglishBullets: [
      { label: "Chadar Ke Kinare Kandhon Par", text: "Abu Kuraib ki riwayat mein hai ke aapne chadar ke kinare apne kandhon par daal rakhe the, aur Abu Bakr o Suwayd ki riwayat mein hai ke dono kinare aapas mein ulte hue (cross kiye hue) the." }
    ],
    englishBullets: [
      { label: "Ends Crossed Over the Shoulders", text: "Abu Kuraib's version describes placing the cloak's ends upon his shoulders, while Abu Bakr and Suwayd describe crossing the two ends across each other." }
    ],
    summaryHinglish: "Sahih Muslim ki Kitab As-Salat ki yeh aakhri hadees namaz mein sadagi, paakiza satar aur sunnat ki hifazat ka dars deti hai.",
    summaryEnglish: "The concluding hadith of the Book of Prayer in Sahih Muslim celebrates simplicity, modesty, and pristine devotion."
  }
];

let out = `// Sahih Muslim Book 4: Part 5 (Hadiths 251 to 321)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b4Part5Curated = {\n`;

for (const d of p5Definitions) {
  const hBulletsHtml = `<ul>\n${d.hinglishBullets.map(b => `  <li><strong>${b.label}:</strong> "${b.text}"</li>`).join('\n')}\n</ul>`;
  const eBulletsHtml = `<ul>\n${d.englishBullets.map(b => `  <li><strong>${b.label}:</strong> "${b.text}"</li>`).join('\n')}\n</ul>`;
  
  const hinglishText = `<p>${d.narrator.replace('Riwayat hai: ', '').replace(' se:', '')} bayan karte hain:</p>\n${hBulletsHtml}`;
  const englishText = `<p>${d.narratorEnglish.replace('Narrated by ', '').replace(':', '')} reported:</p>\n${eBulletsHtml}`;

  out += `  ${d.id}: {\n`;
  out += `    narrator: ${JSON.stringify(d.narrator)},\n`;
  out += `    narratorEnglish: ${JSON.stringify(d.narratorEnglish)},\n`;
  out += `    hinglishText: ${JSON.stringify(hinglishText)},\n`;
  out += `    englishText: ${JSON.stringify(englishText)},\n`;
  out += `    summaryMessage: ${JSON.stringify(d.summaryHinglish)},\n`;
  out += `    summaryMessageEnglish: ${JSON.stringify(d.summaryEnglish)}\n`;
  out += `  },\n`;
}

out += `};\n`;

fs.writeFileSync('scripts/curated-b4-part5.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b4-part5.mjs for 71 hadiths!');
