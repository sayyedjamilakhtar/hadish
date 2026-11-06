import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-50.json', 'utf8'));

const updatedChapters = [
  {
    num: 1,
    title: "The Mukatab and Installments (Makatabat)",
    titleArabic: "بَابُ الْمُكَاتَبِ وَنُجُومِهِ فِي كُلِّ سَنَةٍ نَجْمٌ",
    titleHinglish: "Mukatab (Muahida Karne Wale Gulaam) Aur Uski Qiston Ka Bayan",
    introArabic: "وَقَوْلِ اللَّهِ تَعَالَى: {وَالَّذِينَ يَبْتَغُونَ الْكِتَابَ مِمَّا مَلَكَتْ أَيْمَانُكُمْ فَكَاتِبُوهُمْ إِنْ عَلِمْتُمْ فِيهِمْ خَيْرًا وَآتُوهُمْ مِنْ مَالِ اللَّهِ الَّذِي آتَاكُمْ}",
    introEnglish: "And Allah’s Statement: “…And such of your slaves as seek a writing (of emancipation), give them such writing, if you find that there is good and honesty in them. And give them something (yourselves) out of the wealth of Allah which He has bestowed upon you…” (V.24:33)\n\nNarrated Ibn Juraij: I asked ‘Ata’, “Will it be necessary for me to give a slave the writing of emancipation if I come to know that such a slave has money or property?” ‘Ata’ replied, “I consider it obligatory.”\n\n‘Amr bin Dinar asked ‘Ata’, “Have you a proof (narration) for your verdict?” He replied in the negative and added that Musa bin Anas told him that Sirin sought from Anas a writing of emancipation, and Sirin was a very rich slave, but Anas refused to grant him his desire. Sirin went to ‘Umar (رضي الله عنه) who ordered Anas with his lash and recited: “Give them such writing, if you find that there is good and honesty in them…” (V.24:33). Anas then gave him a writing (of emancipation).",
    introHinglish: "Aur Allah Ta'ala ka farman: 'Aur tumhare zair-e-dast (gulaamon) me se jo shakhs mukatabat (azadi ka tehreeri muahida) chahein, to unse mukatabat kar lo agar tum unme koi bhalayi dekho, aur unhe Allah ke us maal me se do jo Usne tumhe ataa farmaya hai...' (Surah An-Noor: 33)\n\nIbn Juraij ne bayan kiya: Maine Ata se poocha: 'Kya mere liye lazim hoga ke main gulaam ko mukatabat ka tehreeri parwana doon jab mujhe maloom ho ke uske paas maal hai?' Ata ne farmaya: 'Main ise wajib samajhta hoon.'\n\nAmr bin Dinar ne Ata se poocha: 'Kya aapke paas is faisle ki koi daleel hai?' Unhone nafi ki aur bataya ke Moosa bin Anas ne unse bayan kiya ke Seereen (Hazrat Muhammad bin Seereen ke walid) ne Hazrat Anas (رضي الله عنه) se mukatabat ki darkhwast ki, aur Seereen kaafi maaldaar gulaam the, lekin Hazrat Anas ne inkar kiya. To Seereen Hazrat Umar (رضي الله عنه) ke paas gaye, Hazrat Umar ne apna koda uthaya aur Anas ko hukm diya aur ye aayat tilawat farmayi: 'To unse mukatabat kar lo agar tum unme bhalayi dekho...' Chunanche Hazrat Anas ne unhe mukatabat likh kar de di."
  },
  {
    num: 2,
    title: "Writing of Emancipation and Conditions",
    titleArabic: "بَابُ شُرُوطِ الْمُكَاتَبِ",
    titleHinglish: "Mukatabat Me Sharaait Tay Karna",
    introArabic: "رَوَاهُ ابْنُ عُمَرَ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
    introEnglish: "Ibn ‘Umar (may Allah be pleased with them both) narrated (the above) from the Prophet ﷺ.",
    introHinglish: "Ise Hazrat Ibn Umar (رضي الله عنهما) ne Nabi Kareem ﷺ se riwayat kiya hai."
  },
  {
    num: 3,
    title: "Al-Mukatab is Permitted to Ask Others for Help",
    titleArabic: "بَابُ اسْتِعَانَةِ الْمُكَاتَبِ وَسُؤَالِهِ النَّاسَ",
    titleHinglish: "Mukatab Gulaam Ka Logon Se Maali Madad Mangna Jaiz Hai"
  },
  {
    num: 4,
    title: "The Selling of a Mukatab on His Agreement",
    titleArabic: "بَابُ بَيْعِ الْمُكَاتَبِ إِذَا رَضِيَ",
    titleHinglish: "Mukatab Ki Raza-mandi Se Uski Farokht Ka Bayan",
    introArabic: "وَقَالَتْ عَائِشَةُ هُوَ عَبْدٌ مَا بَقِيَ عَلَيْهِ شَيْءٌ. وَقَالَ زَيْدُ بْنُ ثَابِتٍ مَا بَقِيَ عَلَيْهِ دِرْهَمٌ. وَقَالَ ابْنُ عُمَرَ هُوَ عَبْدٌ إِنْ عَاشَ وَإِنْ مَاتَ وَإِنْ جَنَّ مَا بَقِيَ عَلَيْهِ شَيْءٌ",
    introEnglish: "'Aishah said, \"A Mukatab remains a slave as long as he has not paid the whole amount.\" Zaid bin Thabit said, \"He remains a slave even if he owed one Dirham.\" Ibn 'Umar said, \"He remains a slave whether living or dead, or became insane, so long as he still has to pay something (from the writing of emancipation).\"",
    introHinglish: "Hazrat Aisha (رضي الله عنها) ne farmaya: 'Mukatab us waqt tak gulaam hi rehta hai jab tak us par thoda sa hissa bhi baaqi rahe.' Hazrat Zaid bin Thabit (رضي الله عنه) ne farmaya: 'Wo gulaam rehta hai chahe ek dirham hi baaqi kyu na ho.' Aur Hazrat Ibn Umar (رضي الله عنهما) ne farmaya: 'Wo gulaam hi hai chahe zinda rahe ya mar jaye ya majnoon ho jaye, jab tak us par qist ka kuch hissa baaqi rahe.'"
  },
  {
    num: 5,
    title: "If a Mukatab Slave Asks Somebody to Buy and Free Him",
    titleArabic: "بَابُ إِذَا قَالَ الْمُكَاتَبُ اشْتَرِنِي وَأَعْتِقْنِي",
    titleHinglish: "Jab Mukatab Kisi Se Kahe Ke Mujhe Khareed Kar Azaad Kar Do"
  }
];

const hadithsData = [
  {
    id: 1,
    chapterNum: 1,
    narrator: "Riwayat hai: Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated 'Aishah (may Allah be pleased with her):",
    hinglishText: `<p>Bareera (رضي الله عنها) unke paas aayin taake apni mukatabat (azadi ke tehreeri muahide) ke silsile me unse maali madad maangein. Unpar paanch saal me paanch ooqiya (chandi/sona) ada karne ki qistein muqarrar thi. Hazrat Aisha (رضي الله عنها) ne unse farmaya ke unhe ye baat pasand hai:</p>
<ul>
  <li><strong>Hazrat Aisha ne farmaya:</strong> "Agar main tumhare maalik ko ye poori raqam ek hi martaba ada kar doon, to kya wo tumhe mere haath bech denge taake main tumhe azaad kar doon aur tumhara wala' (wirasat o dosti ka haq) mera ho?"</li>
</ul>
<p>Bareera apne maalik ke paas gayin aur ye baat unke samne pesh ki, to unke maalik ne kaha:</p>
<ul>
  <li><strong>Unhone jawab diya:</strong> "Hamein ye manzoor nahi, magar is shart par ke wala' hamare hi paas rahega."</li>
</ul>
<p>Hazrat Aisha (رضي الله عنها) farmati hain ke main Rasoolullah ﷺ ki khidmat me hazir hui aur ye sara waqia arz kiya.</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Tum use khareed lo aur azaad kar do, kyunki wala' to usi ka hota hai jo azaad kare."</li>
</ul>
<p>Phir Rasoolullah ﷺ khade hue aur khutba dete hue farmaya:</p>
<ul>
  <li><strong>Aap ﷺ ne farmaya:</strong> "Logon ka kya haal hai ke wo aisi shartein lagate hain jo Allah ki Kitaab me nahi hain? Jo shakhs aisi shart lagaye jo Allah ki Kitaab me na ho, wo baatil hai; Allah ki shart hi sab se zyada barhaq aur mazboot hai."</li>
</ul>`,
    englishText: `<p>Barira came to seek her help in her writing of emancipation (Mukatabat), and she had to pay five Uqiyas in five yearly installments. 'Aishah said to her:</p>
<ul>
  <li><strong>'Aishah said:</strong> "If I pay the whole amount to your masters at once, will they sell you to me so that I may manumit you and the Wala' will belong to me?"</li>
</ul>
<p>Barira went to her masters and conveyed the offer to them, but they said:</p>
<ul>
  <li><strong>They replied:</strong> "We will not agree unless the right of Wala' remains with us."</li>
</ul>
<p>'Aishah said: "I went to Allah's Messenger (ﷺ) and mentioned that to him."</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Buy her and manumit her, for the Wala' belongs only to the one who frees."</li>
</ul>
<p>Then Allah's Messenger (ﷺ) stood up and addressed the people:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "What is the matter with people who stipulate conditions that are not in the Book of Allah? Whoever stipulates a condition which is not in Allah's Book, it is invalid; Allah's condition is more rightful and more trustworthy."</li>
</ul>`,
    summaryMessage: "Allah ki shariat ke khilaf tay ki gayi koi bhi shart baatil hoti hai, aur azaadi ka shar'i haq (wala') azaad karne wale ko hi milta hai.",
    summaryMessageEnglish: "Any contractual condition that contradicts Allah's revealed law is null and void, and the right of Wala' belongs exclusively to the liberator."
  },
  {
    id: 2,
    chapterNum: 2,
    narrator: "Riwayat hai: Urwah bin Az-Zubair (رضي الله عنه) se:",
    narratorEnglish: "Narrated `Urwa (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) ne unhe bataya ke Bareera (رضي الله عنها) unke paas aayin taake apni mukatabat ke silsile me madad maangein. Unhone abhi tak kuch bhi ada nahi kiya tha. Hazrat Aisha (رضي الله عنها) ne unse farmaya:</p>
<ul>
  <li><strong>Hazrat Aisha ne farmaya:</strong> "Tum apne maalik ke paas jao; agar wo raazi hon ke main tumhari taraf se poori raqam unhe ada kar doon aur tumhara wala' mera ho jaye, to main aisa karne ko tayyar hoon."</li>
</ul>
<p>Bareera ne ye baat apne maalik ke samne rakhi, lekin unhone inkar kiya aur kaha:</p>
<ul>
  <li><strong>Unhone kaha:</strong> "Agar Aisha tum par sawab hasil karna chahein to kar lein, lekin tumhara wala' hamare hi paas rahega."</li>
</ul>
<p>Hazrat Aisha ne Rasoolullah ﷺ se iska zikr kiya, to Rasoolullah ﷺ ne farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Tum use khareed lo aur azaad kar do, kyunki wala' to usi ka haq hai jo azaad kare."</li>
</ul>
<p>Phir Rasoolullah ﷺ khade hue aur farmaya:</p>
<ul>
  <li><strong>Aap ﷺ ne farmaya:</strong> "Logon ka kya haal hai ke wo aisi shartein lagate hain jo Allah ki Kitaab me nahi hain? Jo shakhs aisi shart lagaye jo Allah ki Kitaab me na ho, wo baatil hai, chahe wo sau martaba shart lagaye. Allah ki shart hi sab se zyada sach aur mazboot hai."</li>
</ul>`,
    englishText: `<p>'Aisha told him that Barira came to seek her help in her contract of emancipation, having not paid anything of it yet. 'Aisha said to her:</p>
<ul>
  <li><strong>'Aisha said:</strong> "Go back to your masters, and if they agree that I pay the entire amount on your behalf and your Wala' belongs to me, I will do so."</li>
</ul>
<p>Barira mentioned this to her masters, but they refused and said:</p>
<ul>
  <li><strong>They said:</strong> "If she wishes to seek reward for you she may do so, but your Wala' shall belong to us."</li>
</ul>
<p>'Aisha mentioned this to Allah's Messenger (ﷺ), and he said:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Buy her and manumit her, for the right of Wala' belongs strictly to the one who frees."</li>
</ul>
<p>Then Allah's Messenger (ﷺ) stood up and said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "What is the matter with people who lay down conditions which are not in the Book of Allah? Whoever lays down a condition not in Allah's Book, it is invalid even if he lays down a hundred conditions. Allah's condition is more rightful and reliable."</li>
</ul>`,
    summaryMessage: "Shar'i ahkaam ke muqable me insani rasm o riwaj aur na-jaiz sharaait ki koi hesiyat nahi, aur bhalayi ka badla shar'i usoolon ke mutabiq hi milta hai.",
    summaryMessageEnglish: "Man-made conditions that contradict Islamic law hold no weight, and legal loyalty (Wala') remains firmly tied to the person granting liberation."
  },
  {
    id: 3,
    chapterNum: 2,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them both):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) ne ek baandi (Bareera) ko khareed kar azaad karne ka irada kiya. Baandi ke maalik ne kaha:</p>
<ul>
  <li><strong>Unhone shart rakhi:</strong> "Hum use is shart par bechein ge ke uska wala' hamare hi paas rahega."</li>
</ul>
<p>Hazrat Aisha ne Rasoolullah ﷺ se iska zikr kiya, to Aap ﷺ ne farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Unki ye shart tumhe use khareedne se na roke, kyunki wala' to usi ka haq hai jo azaad kare."</li>
</ul>`,
    englishText: `<p>'Aisha intended to purchase a slave-girl in order to manumit her. The girl's masters said:</p>
<ul>
  <li><strong>They stipulated:</strong> "We will sell her to you on condition that her Wala' shall belong to us."</li>
</ul>
<p>'Aisha mentioned this to Allah's Messenger (ﷺ), whereupon he said:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Let not their stipulation prevent you from buying her, for the Wala' belongs only to the one who manumits."</li>
</ul>`,
    summaryMessage: "Agar bechne wala ghair-shar'i shart lagaye, tab bhi nek maqsad ke liye khareedna jaiz hai kyunki baatil shart khud-bakhud be-asar ho jati hai.",
    summaryMessageEnglish: "An invalid condition imposed by a seller does not invalidate the righteous purchase, as the unlawful condition is automatically void."
  },
  {
    id: 4,
    chapterNum: 3,
    narrator: "Riwayat hai: Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Bareera (رضي الله عنها) Hazrat Aisha ke paas aayin aur arz kiya:</p>
<ul>
  <li><strong>Bareera ne arz kiya:</strong> "Maine apne ahl se har saal ek ooqiya ke hisab se kul nau ooqiya par mukatabat (azadi ka muahida) ki hai, lihaza aap meri madad farmayein."</li>
  <li><strong>Hazrat Aisha ne farmaya:</strong> "Agar tumhare ahl raazi hon ke main unhe poori raqam ek hi dafa gin doon aur tumhara wala' mera ho, to main aisa kar deti hoon."</li>
</ul>
<p>Bareera apne ahl ke paas gayin, magar unhone inkar kiya aur kaha ke wala' unhi ka rahega. Hazrat Aisha ne farmaya ke main ne Rasoolullah ﷺ ko ye baat batayi, to Aap ﷺ ne farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Tum use le lo aur azaad kar do, kyunki wala' to usi ka hota hai jo azaad kare."</li>
</ul>
<p>Phir Rasoolullah ﷺ shaam ke waqt logon ke samne tashreef laye, Allah ki hamd o sana bayan ki, aur farmaya:</p>
<ul>
  <li><strong>Aap ﷺ ne farmaya:</strong> "Amma ba'ad! Logon ka kya haal hai ke wo aisi shartein lagate hain jo Allah ki Kitaab me nahi hain? Jo shart Allah ki Kitaab me na ho wo baatil hai, chahe koi sau shartein laga le. Allah ka faisla sab se zyada barhaq hai aur Allah ki shart sab se zyada pukhta hai. Aur wala' sirf usi ka haq hai jo azaad kare."</li>
</ul>`,
    englishText: `<p>Barira came to 'Aisha and said:</p>
<ul>
  <li><strong>Barira said:</strong> "I have contracted with my masters for my emancipation for nine Uqiyas, to be paid at one Uqiya each year, so please help me."</li>
  <li><strong>'Aisha said:</strong> "If your masters agree that I count out the entire sum to them in one payment and your Wala' belongs to me, I will do so."</li>
</ul>
<p>Barira went to her masters, but they refused and insisted that the Wala' must remain theirs. 'Aisha reported that to Allah's Messenger (ﷺ), and he said:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Take her and manumit her, for the Wala' belongs only to the person who manumits."</li>
</ul>
<p>Then Allah's Messenger (ﷺ) stood before the people in the evening, praised and glorified Allah as He deserves, and said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "To proceed: What is the matter with people who stipulate conditions not found in the Book of Allah? Any condition not in Allah's Book is invalid, even if there are a hundred conditions. Allah's verdict is more binding and Allah's condition is more firm. Indeed, the Wala' belongs only to the one who frees."</li>
</ul>`,
    summaryMessage: "Rasoolullah ﷺ ne aam khutba de kar baatil sharaait ko radd farmaya aur azaadi dene wale ke haqq-e-wala ki hifazat farmayi.",
    summaryMessageEnglish: "The Prophet ﷺ publicly proclaimed that invalid stipulations cannot overturn the rightful privileges earned by granting freedom."
  },
  {
    id: 5,
    chapterNum: 4,
    narrator: "Riwayat hai: Amrah bint Abdur-Rahman (رضي الله عنها) se:",
    narratorEnglish: "Narrated `Amra bint `Abdur-Rahman (may Allah be pleased with her):",
    hinglishText: `<p>Bareera (رضي الله عنها) Ummul Momineen Hazrat Aisha (رضي الله عنها) ke paas aayin taake apni azadi me unse madad maangein. Hazrat Aisha ne unse farmaya:</p>
<ul>
  <li><strong>Hazrat Aisha ne farmaya:</strong> "Agar tumhare ahl is par raazi hon, to main tumhari qeemat unhe ek hi baar ada kar doongi aur tumhe azaad kar doongi."</li>
</ul>
<p>Bareera ne apne ahl se iska zikr kiya, magar unhone bechne se inkar kar diya jab tak ke wala' unke liye na ho. Hazrat Aisha ne Rasoolullah ﷺ ko iski khabar di.</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Tum use khareed kar azaad kar do, kyunki wala' to usi ka hai jo azaad kare."</li>
</ul>`,
    englishText: `<p>Barira came to Aisha, the Mother of the Believers, seeking her assistance for her emancipation. Aisha said to her:</p>
<ul>
  <li><strong>Aisha said:</strong> "If your masters agree, I will pay them your price in a lump sum and manumit you."</li>
</ul>
<p>Barira conveyed this offer to her masters, but they refused to sell her unless the Wala' was reserved for them. 'Aisha informed Allah's Messenger (ﷺ) about it.</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Buy her and manumit her, as the right of Wala' belongs strictly to the liberator."</li>
</ul>`,
    summaryMessage: "Gulaami se nijaat dilana azeem sadqa aur ibaadat hai, aur shariat me azaad karne wale ko hi 'wala' ka shar'i haq milta hai.",
    summaryMessageEnglish: "Liberating a bonded servant is an immense act of worship, and Islamic law guarantees the bond of Wala' solely to the benefactor."
  },
  {
    id: 6,
    chapterNum: 5,
    narrator: "Riwayat hai: Abdul Wahid bin Aiman apne walid Aiman (رضي الله عنهما) se:",
    narratorEnglish: "Narrated `Abdul Wahid bin Aiman from his father Aiman (may Allah be pleased with them both):",
    hinglishText: `<p>Aiman bayan karte hain ke main Hazrat Aisha (رضي الله عنها) ki khidmat me hazir hua aur arz kiya:</p>
<ul>
  <li><strong>Aiman ne arz kiya:</strong> "Main Utbah bin Abi Lahab ka gulaam tha. Utbah ka inteqal ho gaya aur uske beton ne mujhe wirasat me paaya. Unhone mujhe Ibn Abi Amr ke haath becha, aur Ibn Abi Amr ne mujhe azaad kar diya, lekin Utbah ke beton ne shart lagayi thi ke mera wala' unke paas rahega."</li>
  <li><strong>Hazrat Aisha ne farmaya:</strong> "Bareera mere paas aayi thi aur wo mukataba thi. Usne kaha ke aap mujhe khareed kar azaad kar dijiye. Maine haan keh di, to usne bataya ke uske maalik use nahi bechein ge jab tak wo mere wala' ki shart na lagayein. To maine kaha ke mujhe aisi shart ki zaroorat nahi."</li>
</ul>
<p>Nabi Kareem ﷺ ne ye baat suni ya Aap tak ye khabar pohnchi, to Aap ﷺ ne Hazrat Aisha se poocha. Hazrat Aisha ne bataya jo Bareera ne kaha tha.</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Tum use khareed kar azaad kar do, aur unhe jo chahein shart lagane do! Wala' usi ka hai jo azaad kare, chahe wo sau martaba shart lagayein."</li>
</ul>
<p>Chunanche Hazrat Aisha ne use khareed kar azaad kar diya, halanke uske ahl ne wala' ki shart lagayi thi. Magar Nabi ﷺ ne farmaya:</p>
<ul>
  <li><strong>Aap ﷺ ne farmaya:</strong> "Wala' sirf usi ka haq hai jo azaad kare, chahe wo sau shartein lagayein."</li>
</ul>`,
    englishText: `<p>Aiman narrated: I went to 'Aisha (رضي الله عنها) and said:</p>
<ul>
  <li><strong>Aiman said:</strong> "I was a slave of 'Utba bin Abi Lahab. 'Utba died and his sons inherited me; they then sold me to Ibn Abi 'Amr who manumitted me, but the sons of 'Utba stipulated that my Wala' should belong to them."</li>
  <li><strong>'Aisha said:</strong> "Barira came to me as a contracted slave (Mukataba) and asked me to buy and manumit her. I agreed, but she said her masters would not sell her unless they retained the Wala'. I said I had no need for that."</li>
</ul>
<p>When the Prophet (ﷺ) heard about it, he asked 'Aisha, and she explained what Barira had said.</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Buy her and manumit her, and let them stipulate whatever they like. The Wala' belongs to the one who frees, even if they stipulate a hundred conditions."</li>
</ul>
<p>So 'Aisha bought and manumitted her, while her masters retained their stipulation. But the Prophet (ﷺ) declared:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "The Wala' belongs exclusively to the one who manumits, even if they make a hundred conditions."</li>
</ul>`,
    summaryMessage: "Bhalayi karne wale ka shar'i haq kisi doosre ki ghair-qanooni shart se zaya nahi ho sakta, aur shariat baatil sharton ko be-asar bana deti hai.",
    summaryMessageEnglish: "The legal privileges of a benefactor cannot be forfeited by unlawful stipulations, as divine law overrides any contradictory human contracts."
  }
];

const updatedHadiths = hadithsData.map((d, idx) => {
  const orig = rawBook.hadiths[idx] || {};
  return {
    ...orig,
    id: d.id,
    globalNum: orig.globalNum || orig.id,
    chapterNum: d.chapterNum,
    narrator: d.narrator,
    narratorEnglish: d.narratorEnglish,
    arabicText: orig.arabicText,
    hinglishText: d.hinglishText,
    englishText: d.englishText,
    summaryMessage: d.summaryMessage,
    summaryMessageEnglish: d.summaryMessageEnglish,
    reference: orig.reference || { book: 50, hadith: d.id },
    inBookRef: orig.inBookRef || { book: 50, hadith: d.id }
  };
});

const updatedBook = {
  ...rawBook,
  title: "The Mukatab (Contract of Slave Emancipation)",
  arabicTitle: "كتاب المكاتب",
  nameHinglish: "Makatib (Mukatab Gulaam Ka Bayan)",
  chapters: updatedChapters,
  hadiths: updatedHadiths
};

fs.writeFileSync('data/bukhari/book-50.json', JSON.stringify(updatedBook, null, 2), 'utf8');

// Also update index.json for Book 50
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const b50Idx = indexData.findIndex(b => b.num === 50);
if (b50Idx !== -1) {
  indexData[b50Idx] = {
    ...indexData[b50Idx],
    title: "The Mukatab (Contract of Slave Emancipation)",
    arabicTitle: "كتاب المكاتب",
    nameHinglish: "Makatib (Mukatab Gulaam Ka Bayan)"
  };
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
}

console.log("Book 50 built successfully!");
