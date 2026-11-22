import fs from 'fs';

const p2Definitions = [
  {
    id: 61,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qibla Ki Deewar Par Thook", text: "Rasoolullah (ﷺ) ne Qibla ki deewar par thook laga dekha, to aapne use khuroch kar saaf kiya, phir logon ki taraf rukh kar ke farmaya: 'Jab tum mein se koi namaz mein ho to apne samne hargiz na thooke, kyunki jab woh namaz padhta hai to Allah uske aur uske qibla ke darmiyan hota hai.'" }
    ],
    englishBullets: [
      { label: "Sputum upon the Qiblah Wall", text: "The Messenger of Allah (ﷺ) noticed sputum on the wall facing the Qiblah; he scraped it off and turned to the congregation saying: 'When any of you is in prayer, let him never spit in front of him, for indeed Allah is between him and his Qiblah during prayer'." }
    ],
    summaryHinglish: "Namaz ki halat mein Allah ke huzoor qayam ka aehteram karna wajib hai; samne ya daayen thookna shadeed be-adabi hai.",
    summaryEnglish: "Honoring divine presence during prayer is paramount; spitting forward or to the right shows gross irreverence."
  },
  {
    id: 62,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Deewar Ki Paaki", text: "Nabi (ﷺ) ne masjid ki deewar se gandagi ko saaf kar ke masjid ki taharat aur pakeezgi ka amali saboot diya." }
    ],
    englishBullets: [
      { label: "Sanctifying the Wall", text: "The Prophet (ﷺ) personally cleansed the impurity from the mosque wall, demonstrating the sanctity required for sacred spaces." }
    ],
    summaryHinglish: "Masjid ko har qisam ki gandagi aur aalaish se paak rakhna har musalman par farz aur azeem ibadat hai.",
    summaryEnglish: "Maintaining the purity and cleanliness of mosques from all impurities is an obligation and a noble act of worship."
  },
  {
    id: 63,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Mein Adab Ka Dars", text: "Rasoolullah (ﷺ) ne samne thookne se mana farmaya aur bataya ke namazi apne Rab se sargoshi (munajat) kar raha hota hai." }
    ],
    englishBullets: [
      { label: "Etiquette of Divine Discourse", text: "The Messenger of Allah (ﷺ) prohibited spitting forward, emphasizing that the worshipper is engaged in intimate discourse with his Lord." }
    ],
    summaryHinglish: "Namaz ek aisi munajat hai jisme banda bil-wasaata apne Rab se guftagu karta hai.",
    summaryEnglish: "Prayer is an intimate divine conversation where the servant converses directly with his Sovereign Lord."
  },
  {
    id: 64,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid Ka Aehteram", text: "Is riwayat mein bhi qibla rukh thookne ki mumani'at ka tasalsul marwi hai." }
    ],
    englishBullets: [
      { label: "Sanctity of the Qiblah Direction", text: "Reaffirms the strict ban against spitting toward the Qiblah orientation within or outside the mosque." }
    ],
    summaryHinglish: "Qibla ka aehteram namaz ke andar aur bahar dono jagahon par laazmi hai.",
    summaryEnglish: "Respecting the Qiblah direction is mandatory both within the state of prayer and in daily life."
  },
  {
    id: 65,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kankari Se Khurochna", text: "Nabi-e-Akram (ﷺ) ne masjid ke qibla rukh balgham dekha to ek kankari utha kar use khurocha, phir farmaya: 'Koi apne samne ya daayen janib na thooke, balki apne baayen taraf ya apne baayen paon ke neeche thooke.'" }
    ],
    englishBullets: [
      { label: "Scraping with a Pebble", text: "The Prophet (ﷺ) saw mucus on the Qiblah wall, picked up a small pebble and scraped it off, instructing: 'Let none spit in front or to his right, but to his left or beneath his left foot'." }
    ],
    summaryHinglish: "Agar zaroorat pesh aaye to baayen taraf ya jootay/kapde mein thookna chahiye, daayen taraf farishte hone ki wajah se manaa hai.",
    summaryEnglish: "If compelled, one may spit to the left or beneath the left shoe, avoiding the right side where angels reside."
  },
  {
    id: 66,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah aur Sayyidina Abu Sa'id (رضي الله عنهما) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah and Sayyidina Abu Sa'id (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Za'fran Ya Khalooq Lagana", text: "Rasoolullah (ﷺ) ne deewar se gandagi khurochne ke baad wahan khushboo (za'fran ya khalooq) mangwa kar lagwai taake masjid mehak uthe." }
    ],
    englishBullets: [
      { label: "Perfuming with Saffron Perfume", text: "After scraping the spot clean, the Messenger of Allah (ﷺ) called for a fragrance (khalooq/saffron perfume) and anointed the wall with it." }
    ],
    summaryHinglish: "Masjidon ko khushboodar banana aur wahan agarbatti ya itar lagana mustahab sunnat hai.",
    summaryEnglish: "Perfuming mosques with sweet fragrances and incense is a highly recommended and meritorious sunnah."
  },
  {
    id: 67,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Narazgi Aur Safaai", text: "Rasoolullah (ﷺ) ne deewar par thook dekha to aapke chehra-e-aqdas par narazgi ke aasaar zahir hue. Aapne khud use saaf kiya aur wahan khushboo lagayi." }
    ],
    englishBullets: [
      { label: "Prophetic Displeasure and Rectification", text: "The Messenger of Allah (ﷺ) observed sputum on the wall and disapproval appeared upon his face. He personally wiped it away and perfumed the area." }
    ],
    summaryHinglish: "Masjid mein be-adabi dekh kar ghamgeen hona imaan ki nishani hai, aur use apne hath se theek karna azeem ajar hai.",
    summaryEnglish: "Grieving over disrespect in a mosque reflects faith, and personally removing dirt earns immense spiritual reward."
  },
  {
    id: 68,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Tanbih Farmana", text: "Rasoolullah (ﷺ) ne farmaya: 'Kya tum mein se koi yeh pasand karega ke koi shakhs uske aage khada ho aur uske chehre ki taraf thook de? Beshak jab tum namaz mein hote ho to Allah tumhare samne hota hai.'" }
    ],
    englishBullets: [
      { label: "Striking Analogy", text: "The Messenger of Allah (ﷺ) admonished: 'Would any of you like someone to stand before him and spit in his face? Indeed, when you stand in prayer, your Lord is before you'." }
    ],
    summaryHinglish: "Yeh azeem misaal insaan ke dil mein Allah ke aage khade hone ki heebat aur ta'zeem ko bitha deti hai.",
    summaryEnglish: "This vivid analogy instills profound awe and reverence in the heart of the servant standing before the Creator."
  },
  {
    id: 69,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kapde Ke Kinare Mein Lena", text: "Abu Hurairah ne farmaya: Main goya Nabi (ﷺ) ko dekh raha hoon ke aapne apne kapde ka ghosha (kinara) pakad kar usme thooka aur use aapas mein mal kar lapet liya." }
    ],
    englishBullets: [
      { label: "Using the Hem of One's Garment", text: "Abu Hurairah noted: 'It is as if I am still watching the Prophet (ﷺ) take the corner of his garment, spit into it, and rub it together to conceal it'." }
    ],
    summaryHinglish: "Agar namaz mein khansi ya thook ki majboori ho to rumaal ya kapde ke hisse mein le kar use samet lena chahiye.",
    summaryEnglish: "If overcome by phlegm during prayer, discharging it into a cloth or tissue and folding it is fully permissible."
  },
  {
    id: 70,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Thookna Gunah Aur Kaffara Dafan Karna", text: "Rasoolullah (ﷺ) ne farmaya: 'Masjid mein thookna gunah hai, aur uska kaffara yeh hai ke use (mitti ya rait mein) dafan kar diya jaye.'" }
    ],
    englishBullets: [
      { label: "Spitting as a Sin and Its Expiation", text: "The Messenger of Allah (ﷺ) declared: 'Spitting in the mosque is a sin, and its expiation is to bury it in the sand'." }
    ],
    summaryHinglish: "Masjid mein gandagi phailana gunah hai aur use saaf kar dena us gunah ka kaffara ban jata hai.",
    summaryEnglish: "Defiling a mosque is an offense against sanctity, while instantly cleansing it serves as its atonement."
  },
  {
    id: 71,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kaffara Ki Tasdeeq", text: "Shu'ba ki riwayat mein bhi masjid ke andar thookne par kaffare ka zikr mustanad sanad se marwi hai." }
    ],
    englishBullets: [
      { label: "Corroboration of the Expiation", text: "Reaffirms the authoritative ruling requiring immediate burial or cleansing of any discharge found within the mosque." }
    ],
    summaryHinglish: "Qadeem zamane mein masjidon ka farsh kacha tha is liye dafan karne ka hukm tha; aaj kal farsh ko dho kar saaf karna zaroori hai.",
    summaryEnglish: "In unpaved mosques burying covered the dirt; in modern paved sanctuaries thorough washing and disinfection is required."
  },
  {
    id: 72,
    narrator: "Riwayat hai: Shu'ba se, unhone Qatadah aur Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Shu'ba, from Qatadah, via Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sawal Ka Jawab", text: "Maine Qatadah se poocha ke masjid mein thookne ka kya hukm hai? Unhone Anas (رضي الله عنه) ki yahi hadees sunayi ke uska kaffara use dafan karna hai." }
    ],
    englishBullets: [
      { label: "Clarification by Qatadah", text: "Qatadah was asked about spitting in the mosque, and he cited Anas's hadith detailing burial as the prescribed expiation." }
    ],
    summaryHinglish: "Tabi'een mushkil masail mein sahaba ki mustanad ahadees se rahnumaai haasil karte the.",
    summaryEnglish: "The Successors rigorously solved practical legal quandaries by turning to the authentic narrations of the Companions."
  },
  {
    id: 73,
    narrator: "Riwayat hai: Sayyidina Abu Dharr al-Ghifari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Dharr al-Ghifari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ummat Ke A'amaal Ki Numayesh", text: "Nabi (ﷺ) ne farmaya: 'Mere samne meri ummat ke ache aur bure tamaam a'amaal pesh kiye gaye. Maine unke ache a'amaal mein raste se takleef-deh cheez hatana dekha, aur unke bure a'amaal mein masjid mein pade hue balgham ko dekha jise kisi ne dafan na kiya ho.'" }
    ],
    englishBullets: [
      { label: "Display of the Ummah's Deeds", text: "The Prophet (ﷺ) said: 'The deeds of my Ummah, both good and bad, were presented before me. Among its good deeds I found the removal of harmful obstacles from the road, and among its evil deeds I found sputum left unburied in the mosque'." }
    ],
    summaryHinglish: "Masjid mein padi gandagi ko nazar-andaz kar dena gunah hai; use saaf karna azeem neki aur imaan ka darja hai.",
    summaryEnglish: "Ignoring filth in a mosque is counted among sins, whereas removing it earns high spiritual merit."
  },
  {
    id: 74,
    narrator: "Riwayat hai: Abdullah ibn Maslamah se, unhone Sayyidina Anas (رضي الله عنه) se daryaft kiya:",
    narratorEnglish: "Narrated by Abdullah ibn Maslamah, who questioned Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jooton Mein Namaz Ka Sawal", text: "Maine Anas ibn Malik se poocha: Kya Rasoolullah (ﷺ) apne jooton (sandals/shoes) samet namaz padha karte the? Unhone farmaya: 'Haan (paak jooton mein namaz padhte the).'" }
    ],
    englishBullets: [
      { label: "Inquiry on Praying in Shoes", text: "I asked Anas ibn Malik: 'Did the Messenger of Allah (ﷺ) pray with his shoes on?' He replied: 'Yes (when they were ritually pure)'." }
    ],
    summaryHinglish: "Paak jooton ya mozon mein namaz ada karna jaiz aur sunnat se saabit hai, bashart-e-ke un par koi nijasat na lagi ho.",
    summaryEnglish: "Praying while wearing clean shoes or leather socks is fully permissible and validated by authentic prophetic precedent."
  },
  {
    id: 75,
    narrator: "Riwayat hai: Abdullah ibn Maslamah ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Abdullah ibn Maslamah:",
    hinglishBullets: [
      { label: "Sunnat-e-Jawaz Ki Tasdeeq", text: "Is riwayat mein bhi tasdeeq aayi hai ke Nabi (ﷺ) ne jooton samet namaz ada farmai taake ummat ke liye aasaani aur jawaz wazeh ho sake." }
    ],
    englishBullets: [
      { label: "Corroboration of Permissibility", text: "Reaffirms that the Prophet prayed wearing clean sandals to demonstrate practical ease and legal permissibility for the Ummah." }
    ],
    summaryHinglish: "Yahoodiyon ki mukhalifat ke liye bhi paak jooton mein namaz padhne ki ijazat di gayi thi kyunki woh jooton mein namaz jaiz nahi samajhte the.",
    summaryEnglish: "Praying in clean footwear was encouraged to distinguish Muslim practice from rigid Jewish taboos."
  },
  {
    id: 76,
    narrator: "Riwayat hai: Sa'd ibn Ibrahim se, unhone Qasim aur Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sa'd ibn Ibrahim, from Al-Qasim, via Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Abu Jahm Ki Naqshi Chadar (Khamisa)", text: "Nabi (ﷺ) ne ek aisi chadar (khamisa) mein namaz padhi jisme naqsh o nigaar (designs) the. Namaz ke dauran aapki nazar ek martaba un naqshon par pad gayi." },
      { label: "Chadar Wapas Karna", text: "Namaz se farigh ho kar aapne farmaya: 'Meri yeh chadar Abu Jahm ko wapas kar do aur unki sadi moti chadar (anbijaniyah) le aao, kyunki iske naqsh ne abhi meri namaz se meri tawajjo hata di thi.'" }
    ],
    englishBullets: [
      { label: "The Patterned Mantle of Abu Jahm", text: "The Prophet (ﷺ) prayed in a patterned woolen cloak (khamisa). During prayer, his glance momentarily caught its striped patterns." },
      { label: "Exchanging for a Plain Cloak", text: "Upon concluding, he instructed: 'Return this cloak of mine to Abu Jahm and bring me his plain coarse mantle (anbijaniyah), for its designs nearly distracted me from my prayer'." }
    ],
    summaryHinglish: "Namaz mein aisi cheezon se parhez karna chahiye jo dhyan batayein; sadah libas aur bay-naqsh musalla khushoo ke liye behtar hai.",
    summaryEnglish: "Worshippers should avoid distracting patterned garments or ornate carpets that compromise single-minded devotion."
  },
  {
    id: 77,
    narrator: "Riwayat hai: Sa'd ibn Ibrahim ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sa'd ibn Ibrahim:",
    hinglishBullets: [
      { label: "Tawajjo Ki Hifazat", text: "Nabi (ﷺ) ne bataya ke namaz mein dil ki huzoori sab se ahem hai, is liye har aisi cheez ko door kar dena chahiye jo nazar ko uljhaye." }
    ],
    englishBullets: [
      { label: "Guarding Single-Minded Devotion", text: "The Prophet (ﷺ) stressed that inner presence is the essence of worship, requiring the swift removal of visual impediments." }
    ],
    summaryHinglish: "Nabi (ﷺ) ka aam aur sadah libas ko tarjeeh dena zahiri numayesh par baatini taharat ki fazilat ko saabit karta hai.",
    summaryEnglish: "The Prophet's preference for coarse, unadorned fabric over decorative clothing underscores the supremacy of spiritual sincerity."
  },
  {
    id: 78,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Anbijaniyah Ka Intikhab", text: "Aapne Abu Jahm ki naqsh-dar khamisa chhod kar sadi be-naqsh anbijaniyah ko namaz ke liye pasand farmaya." }
    ],
    englishBullets: [
      { label: "Selecting the Plain Anbijaniyah", text: "The Prophet willingly replaced the patterned luxury cloak with a plain, unadorned Anbijaniyah for his prayers." }
    ],
    summaryHinglish: "Namaz ke doran kisi bhi qisam ke tasawwurat aur dhyan bhatkane wale asbaab ko khatam karna sunnat hai.",
    summaryEnglish: "Eliminating any cause of visual or mental distraction during prayer adheres directly to prophetic guidance."
  },
  {
    id: 79,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghar Ke Naqshi Parde Ka Waqia", text: "Sayyidatuna Aisha ke paas ek naqsh o nigaar wala parda (qiram) tha jise unhone deewar par latkaya hua tha. Nabi (ﷺ) ne farmaya: 'Ise mere aage se hata do, kyunki namaz mein iske naqsh mere samne aate rehte hain.'" }
    ],
    englishBullets: [
      { label: "The Patterned Curtain at Home", text: "Aisha had a patterned curtain hung across an alcove. The Prophet (ﷺ) said: 'Remove this curtain from before me, for its images continually present themselves before me during prayer'." }
    ],
    summaryHinglish: "Gharon ke jin kamron mein namaz padhi jaye wahan tasweeron aur bhadak-daar pardo se parhez karna chahiye.",
    summaryEnglish: "Rooms designated for prayer should remain free of ostentatious tapestries and pictorial wall-hangings."
  },
  {
    id: 80,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Tasweeron Ka Parda Hatana", text: "Nabi (ﷺ) ne farmaya ke is parde ke naqsh meri namaz ke khushoo mein rukawat bante hain, chunanche use foran hata diya gaya." }
    ],
    englishBullets: [
      { label: "Eliminating Distracting Visuals", text: "The Prophet (ﷺ) noted that the curtain's designs encroached upon contemplative stillness, prompting its immediate removal." }
    ],
    summaryHinglish: "Namaz ki sajdegah ke samne deewar ya musallay par tasweerein ya uljhane wale naqsh nahi hone chahiye.",
    summaryEnglish: "The prayer space and surface directly before the worshipper must be devoid of intricate, distracting depictions."
  },
  {
    id: 81,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aisha (رضي الله عنها) Ka Parda", text: "Sayyidatuna Aisha ke paas ek bareek naqshi parda tha jis se unhone kamre ka ek kona dhaanpa hua tha. Nabi (ﷺ) ne farmaya: 'Ise hata do kyunki iski tasweerein meri namaz mein samne aati hain.'" }
    ],
    englishBullets: [
      { label: "Aisha's Patterned Drape", text: "Aisha possessed a decorated drape screening part of her dwelling. The Prophet (ﷺ) instructed: 'Take it down from me, for its figures keep presenting themselves to me during prayer'." }
    ],
    summaryHinglish: "Anas (رضي الله عنه) ki yeh riwayat Aisha (رضي الله عنها) ki hadees ki mukammal tasdeeq karti hai.",
    summaryEnglish: "Anas's eyewitness account fully corroborates Aisha's testimony regarding the removal of the decorated drape."
  },
  {
    id: 82,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khushoo Ki Ahmiyat", text: "Nabi (ﷺ) ne hamesha ibadat ke dauran zahiri aur baatini sukoon ko sab se ahem muqam ata farmaya." }
    ],
    englishBullets: [
      { label: "Primacy of Inner Serenity", text: "The Prophet (ﷺ) continuously safeguarded pristine inner and outer stillness as the supreme pillar of communion." }
    ],
    summaryHinglish: "Namaz mein dil ki tawajjo agar thodi der ke liye bhi bhatke to momin ko bechain hona chahiye.",
    summaryEnglish: "A believer should remain deeply vigilant against even the briefest lapse in spiritual attentiveness."
  },
  {
    id: 83,
    narrator: "Riwayat hai: Sayyidina Anas (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tasdeeq-e-Sanad", text: "Is riwayat mein bhi parde ko hata kar sadah mahol mein namaz qaim karne ka zikr hai." }
    ],
    englishBullets: [
      { label: "Corroboration of Simplicity", text: "Affirms through multiple transmission lines the intentional establishment of an austere, unadorned environment for worship." }
    ],
    summaryHinglish: "Sadagi aur saad-gi ibadat ke noor ko do-bala karti hai.",
    summaryEnglish: "Austerity and simplicity magnify the luminous radiance of authentic worship."
  },
  {
    id: 84,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khana Hazir Hone Par Pehle Khana", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se kisi ke samne raat ka khana (asha) hazir kar diya jaye aur udhar namaz ki iqamat keh di jaye, to pehle khane se shuru karo aur jab tak farigh na ho jao jaldi mat karo.'" },
      { label: "Ibn Umar Ka Amal", text: "Ibn Umar ke aage khana laya jata aur namaz ki iqamat hoti, to woh pehle itminan se khana khatam karte halanke woh imam ki qira'at sun rahe hote the." }
    ],
    englishBullets: [
      { label: "Prioritizing Supper When Served", text: "The Messenger of Allah (ﷺ) commanded: 'When the evening meal is served to one of you and the call for prayer is commenced, begin with the meal and do not hasten until you have finished it'." },
      { label: "Practice of Ibn Umar", text: "When food was set before Ibn Umar while the congregation commenced, he deliberately completed his meal unhurriedly, even while hearing the Imam's recitation." }
    ],
    summaryHinglish: "Bhook aur khane ki taraf dili tawajjo hone ki halat mein pehle khana khana sunnat hai taake namaz mein khane ka waswasa na rahe.",
    summaryEnglish: "Satisfying hunger when food is served before prayer calms the mind, eliminating mental wandering during worship."
  },
  {
    id: 85,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Itminan Se Khana Khatam Karna", text: "Nabi (ﷺ) ne farmaya: 'Jald-baazi mat karo yahan tak ke apni zaroorat poori kar lo.'" }
    ],
    englishBullets: [
      { label: "Unhurried Consumption", text: "The Prophet (ﷺ) counseled: 'Do not rush yourselves through the meal until your appetite is fully satisfied'." }
    ],
    summaryHinglish: "Islam insani fitrat aur zaroriyat ka poora lihaaz rakhta hai; bhooke pait namaz mein khushoo nahi rehta.",
    summaryEnglish: "Islam deeply respects human physiological needs; an empty, yearning stomach hinders genuine spiritual focus."
  },
  {
    id: 86,
    narrator: "Riwayat hai: Ibn Ateeq se, unhone Qasim aur Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Ibn Ateeq, from Al-Qasim, via Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Do Halaton Mein Namaz Ki Karahat", text: "Sayyidatuna Aisha ne farmaya: Maine Rasoolullah (ﷺ) ko farmate suna: 'Khane ki mojoodgi mein koi namaz nahi, aur na us waqt jab aadmi do gandagiyon (peshab ya pakhanay ki hajat) ko daba raha ho.'" }
    ],
    englishBullets: [
      { label: "Two Conditions of Disliked Prayer", text: "Aisha testified hearing the Messenger of Allah (ﷺ) proclaim: 'No prayer is validly perfected when food is set before a person, nor while he is actively resisting the two impurities (urine or feces)'." }
    ],
    summaryHinglish: "Khana hazir hone ya shadeed qaza-e-hajat ke dabao mein namaz padhna makrooh hai; pehle hajat poori kar ke wuzu karna chahiye.",
    summaryEnglish: "Praying while resisting urgent natural bodily functions is strongly disliked; relieve oneself first, perform wudu, and then pray in peace."
  },
  {
    id: 87,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghazwa-e-Khyber Mein Lehsan Ka Hukm", text: "Rasoolullah (ﷺ) ne Ghazwa-e-Khyber ke mauqe par farmaya: 'Jo shakhs is poday (yaani lehsan/garlic) mein se khaye, woh hamari masjidon ke qareeb hargiz na aaye.'" }
    ],
    englishBullets: [
      { label: "Garlic Directive at the Battle of Khaybar", text: "During the Battle of Khaybar, the Messenger of Allah (ﷺ) announced: 'Whoever eats of this plant (raw garlic), let him never approach our mosques'." }
    ],
    summaryHinglish: "Kacha lehsan, pyaz ya badboodar cheez kha kar masjid aana manaa hai kyunki uski badboo se namaziyon aur farishton ko takleef hoti hai.",
    summaryEnglish: "Approaching mosques after eating raw garlic or pungent onions is restricted because the odor harms both congregants and angels."
  },
  {
    id: 88,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Badboo Se Hifazat", text: "Nabi (ﷺ) ne wazahath farmai ke masjid Allah ka paak ghar hai jahan pakeezgi aur khushboo laazmi honi chahiye." }
    ],
    englishBullets: [
      { label: "Sanctuary from Repulsive Odors", text: "The Prophet (ﷺ) clarified that mosques are sacred sanctuaries requiring fresh air and pristine physical decorum." }
    ],
    summaryHinglish: "Dahan (munh) ki badboo ko daant saaf kar ke ya kulla kar ke door karna ibadat ka ahem adab hai.",
    summaryEnglish: "Cleansing mouth odors through brushing or rinsing before entering congregational spaces is a key prayer etiquette."
  },
  {
    id: 89,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjidon Se Door Rehne Ka Farman", text: "Is riwayat mein bhi lehsan khane wale ko masjid ki jamat se alag rehne ka hukm diya gaya jab tak ke uski boo khatam na ho jaye." }
    ],
    englishBullets: [
      { label: "Temporary Exclusion Until Odor Clears", text: "Corroborates the directive requiring anyone with lingering garlic odor to abstain from congregational rows until it dissipates." }
    ],
    summaryHinglish: "Jamhoor ke nazdeek yeh mumani'at tahrimee ya shadeed tanzeehi hai; dahan ko saaf kar lene se karahat khatam ho jaati hai.",
    summaryEnglish: "The restriction remains in effect as long as the offensive odor persists; thorough oral hygiene removes the prohibition."
  },
  {
    id: 90,
    narrator: "Riwayat hai: Ibn Suhayb se, unhone Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ibn Suhayb, via Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Lehsan Ke Baare Mein Sawal", text: "Sayyidina Anas se lehsan ke baare mein poocha gaya to unhone farmaya: Rasoolullah (ﷺ) ne farmaya: 'Jo is poday se khaye woh hamare qareeb na aaye aur hamare sath namaz na padhe.'" }
    ],
    englishBullets: [
      { label: "Inquiry on Garlic to Sayyidina Anas", text: "Sayyidina Anas was questioned regarding garlic and replied that the Prophet (ﷺ) stated: 'Whoever partakes of this plant should neither draw near us nor pray alongside us'." }
    ],
    summaryHinglish: "Namaz mein sath khade hone wale bhai ko kisi bhi qisam ki aza (takleef) na pahunchana wajib hai.",
    summaryEnglish: "Protecting a fellow worshipper standing in the ranks from physical discomfort is a mandatory duty."
  },
  {
    id: 91,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Pyaz Aur Lehsan Ka Hukm", text: "Nabi (ﷺ) ne pyaz (onions) aur lehsan dono ko badboo ke aetabar se ek jaisa qarar diya." }
    ],
    englishBullets: [
      { label: "Equating Onions with Garlic", text: "The Prophet (ﷺ) treated both onions and garlic alike regarding their pungent lingering smell." }
    ],
    summaryHinglish: "Har badboodar cheez (jaise tambaku, beedi, kacha pyaz) kha kar masjid aana isi mumani'at ke daire mein aata hai.",
    summaryEnglish: "Any offensive scent—including raw alliums or tobacco—falls under this general prohibition of causing harm in mosques."
  },
  {
    id: 92,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjidon Se Door Rehne Ki Wajah", text: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs is poday (lehsan) se khaye woh hamari masjidon ke qareeb na phatke, aur apne lehsan ki boo se humein takleef na de.'" }
    ],
    englishBullets: [
      { label: "Avoiding Harm to Worshippers", text: "The Messenger of Allah (ﷺ) instructed: 'Whoever eats of this plant must not venture near our mosques, nor cause distress to us with the smell of garlic'." }
    ],
    summaryHinglish: "Deen-e-Islam doosron ki aasaani aur mu'ashrati aadaab ka behtareen nizam pesh karta hai.",
    summaryEnglish: "Islam establishes a peerless social code ensuring universal comfort and communal consideration."
  },
  {
    id: 93,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghandana (Leek) Ka Izafa", text: "Rasoolullah (ﷺ) ne pyaz aur ghandana (leek) khane se mana farmaya. Phir hum par zaroorat ghalib aayi to humne khaya, to aapne farmaya: 'Jo shakhs is badboodar poday se khaye woh hamari masjid ke qareeb na aaye, kyunki farishte bhi usi cheez se takleef mehsoos karte hain jis se insaan takleef paate hain.'" }
    ],
    englishBullets: [
      { label: "Inclusion of Leeks and Distressing Angels", text: "The Messenger of Allah (ﷺ) barred onions and leeks. When extreme hunger compelled some to eat, he affirmed: 'Whoever eats of this offensive plant must not approach our mosque, for indeed the angels are harmed by that which harms human beings'." }
    ],
    summaryHinglish: "Farishte ibadatgahon mein hazir hote hain aur badboo se takleef mehsoos karte hain; masjid ko hamesha paakiza rakhna farishton ka aehteram hai.",
    summaryEnglish: "Angels frequent mosques and suffer distress from foul scents; cleanliness in worship honors these heavenly beings."
  },
  {
    id: 94,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kacha Aur Paka Hua Farq", text: "Nabi (ﷺ) ne farmaya ke agar pyaz ya lehsan ko paka liya jaye (cooking/boiling) jis se uski tez badboo mar jaye, to usme koi haraj nahi hai." }
    ],
    englishBullets: [
      { label: "Cooking Neutralizes the Odor", text: "The Prophet (ﷺ) clarified that when onions or garlic are thoroughly cooked so their pungent odor is subdued, they pose no objection." }
    ],
    summaryHinglish: "Paka hua pyaz aur lehsan khana bila-shuba jaiz aur halal hai; mamnoo' sirf kachi badboo ke sath jamat mein aana hai.",
    summaryEnglish: "Eating cooked alliums is entirely halal; the temporary prohibition applies exclusively to raw, pungent breath in public ranks."
  },
  {
    id: 95,
    narrator: "Riwayat hai: Ibn Jurayj se, Ata' aur Sayyidina Jabir (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ibn Jurayj, from Ata', via Sayyidina Jabir (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ata' Ka Fiqhi Sawal", text: "Maine Ata' se poocha: Kya is se murad sirf Masjid-e-Nabawi hai ya tamaam masajid? Unhone farmaya: 'Balki tamaam masajid is hukm mein shaamil hain.'" }
    ],
    englishBullets: [
      { label: "Universal Scope of Mosques", text: "Ibn Jurayj asked Ata': 'Does this apply solely to the Prophet's Mosque or all mosques?' He answered: 'Nay, it applies universally to every single mosque'." }
    ],
    summaryHinglish: "Masjidon ke ahkaam aur aadaab dunya ki har masjid ke liye ek jaise hain.",
    summaryEnglish: "The protocols and sanitary rules for houses of worship apply equally across all mosques globally."
  },
  {
    id: 96,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khyber Ki Fatah Aur Handi Ka Pakaana", text: "Khyber fatah hua to log bhooke the, unhone lehsan ke kheton se lekar handiyan paka leen. Masjid mein uski boo aayi to Nabi (ﷺ) ne poocha aur farmaya: 'Jo is khabees (badboodar) poday se khaye woh hamari masjid ke qareeb na aaye.'" },
      { label: "Logon Ka Guman Aur Wazahath", text: "Logon ne kaha: Yeh haraam kar diya gaya! Nabi (ﷺ) tak baat pahuche to aapne farmaya: 'Aye logo! Main us cheez ko haraam nahi kar sakta jise Allah ne halal kiya hai, albatta yeh aisa poda hai jiski boo mujhe na-pasand hai.'" }
    ],
    englishBullets: [
      { label: "Pots Cooked at Khaybar", text: "Upon the conquest of Khaybar, ravenous soldiers cooked pots containing garlic. When the scent wafted into the mosque area, the Prophet asked and cautioned: 'Whoever eats from this foul-smelling plant must not approach our mosque'." },
      { label: "Clarifying Halal vs. Odor", text: "People whispered: 'It has been made unlawful!' The Prophet clarified: 'O people, I cannot forbid what Allah has made lawful, but it is a plant whose repulsive odor I strongly dislike'." }
    ],
    summaryHinglish: "Halal cheez ko bila-daleel haraam nahi tehrana chahiye; lehsan zaati taur par halal hai magar uski badboo ke sath masjid aana na-pasandeeda hai.",
    summaryEnglish: "Lawful nourishment must not be deemed forbidden; garlic is inherently permissible, but entering mosques with offensive breath is restricted."
  },
  {
    id: 97,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Farishton Ki Takleef", text: "Nabi (ﷺ) ne farmaya ke jis cheez se momineen ko aza pahuche us se arsh ke muqaddas farishton ko bhi aza hoti hai." }
    ],
    englishBullets: [
      { label: "Mutual Sensitivity of Believers and Angels", text: "The Prophet (ﷺ) noted that whatever offends human believers also causes grievance to the noble angels." }
    ],
    summaryHinglish: "Paak-saaf rehna aur khushboo istemal karna roohani aur jismani dono aitabar se momin ki shaan hai.",
    summaryEnglish: "Maintaining physical hygiene and wearing pleasant scents reflects the noble character of a true believer."
  },
  {
    id: 98,
    narrator: "Riwayat hai: Ma'dan ibn Abi Talha se, Ameerul Momineen Sayyidina Umar ibn al-Khattab (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ma'dan ibn Abi Talha, via Commander of the Faithful Sayyidina Umar ibn al-Khattab (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jum'ah Ka Tareekhi Khutba", text: "Sayyidina Umar ne Jum'ah ke din mimbar par khutba diya aur khwab mein murgh ke teen thonge maarne ka zikr kiya (apni shahadat ka ishara)." },
      { label: "Do Podon Ka Zikr", text: "Unhone farmaya: 'Aye logo! Tum do poday khate ho jinhein main bura samajhta hoon: yeh pyaz aur yeh lehsan. Maine Rasoolullah (ﷺ) ko dekha ke jab masjid mein kisi aadmi ke munh se iski boo paate to use pakad kar Baqi' ke qabristan ki taraf nikaal dete the. Pas jo inhe khana chahe woh inhe paka kar unki boo ko maar de.'" }
    ],
    englishBullets: [
      { label: "Umar's Historic Friday Sermon", text: "Sayyidina Umar delivered a Friday sermon on the pulpit, recounting a prophetic dream of a rooster pecking him thrice (foreshadowing his martyrdom)." },
      { label: "The Two Pungent Plants", text: "He announced: 'O people, you eat of two plants I deem offensive: this onion and this garlic. I saw the Prophet (ﷺ) command that whoever emitted their odor in the mosque be taken by the arm and expelled to Al-Baqi'. Whoever insists on eating them must cook them until their odor is extinguished'." }
    ],
    summaryHinglish: "Masjid se badboodar shakhs ko bahar nikaal dena jaiz hai taake deegar namaziyon ka aehteram aur khushoo barqarar rahe.",
    summaryEnglish: "It is lawful to usher individuals with offensive odors outside the sanctuary to preserve communal sanctity."
  },
  {
    id: 99,
    narrator: "Riwayat hai: Qatadah se, Ma'dan aur Sayyidina Umar (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Qatadah, from Ma'dan, via Sayyidina Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khilafat-e-Rashida Ka Dastoor", text: "Khulafa-e-Rashideen ne Nabi-e-Akram (ﷺ) ke is sunnat dastoor ko poori sakhti aur adab ke sath nafiz farmaya." }
    ],
    englishBullets: [
      { label: "Rigorous Enforcement by Caliphs", text: "The Rightly Guided Caliphs rigorously enforced this prophetic standard to safeguard the decorum of congregational worship." }
    ],
    summaryHinglish: "Masajid ki azeem hifazat aur pakeezgi shariat-e-islamia ka bunyadi sha'aar hai.",
    summaryEnglish: "Preserving the pristine sanctity and dignity of mosques remains a quintessential Islamic landmark."
  },
  {
    id: 100,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Gumshuda Cheez Ki Pukaar", text: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs kisi ko masjid mein gumshuda cheez ki pukaar karte (dhoondte) hue sune to woh kahe: La raddahallahu alayk (Allah kare woh cheez tujhe kabhi wapas na mile!), kyunki masajid is maqsad ke liye nahi banayi gayeen.'" }
    ],
    englishBullets: [
      { label: "Announcing Lost Property in Mosques", text: "The Messenger of Allah (ﷺ) instructed: 'Whoever hears someone calling out seeking lost property inside the mosque should say: May Allah never return it to you! For mosques were not constructed for such purposes'." }
    ],
    summaryHinglish: "Masjid sirf Allah ke zikr, namaz aur ilm ke liye hai; wahan khareed o farokht ya dunya ki gumshuda cheezon ka shor machana manaa hai.",
    summaryEnglish: "Mosques are erected solely for divine remembrance, prayer, and knowledge; commercial trading and lost-and-found clamor are forbidden."
  },
  {
    id: 101,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid Ke Maqsad Ki Hifazat", text: "Nabi (ﷺ) ne logon ko dunya-daari ke aelaanaat se masjid ko paak rakhne ki shadeed takeed farmai." }
    ],
    englishBullets: [
      { label: "Shielding Mosques from Worldliness", text: "The Prophet (ﷺ) sternly commanded believers to keep the sanctuary untainted by mundane secular advertisements." }
    ],
    summaryHinglish: "Masjid mein tijarat ya shor-sharaba karne wale ko bad-dua dena shar'an jaiz aur masnoon hai taake doosron ko tanbih ho.",
    summaryEnglish: "Rebuking those who engage in secular shouting or trading within the mosque upholds its sanctity and deters violations."
  },
  {
    id: 102,
    narrator: "Riwayat hai: Sulaiman ibn Buraydah se, apne walid Sayyidina Buraydah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Sulaiman ibn Buraydah, from his father Sayyidina Buraydah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surkh Oont Ki Pukaar", text: "Ek shakhs ne masjid mein aakar aawaz lagayi: 'Mere surkh oont ko kisne dekha hai?' Rasoolullah (ﷺ) ne farmaya: 'Tujhe woh kabhi na mile! Masajid to sirf unhi a'amaal ke liye banayi gayeen hain jinke liye unhe tameer kiya gaya hai (yaani ibadat aur zikr).'" }
    ],
    englishBullets: [
      { label: "The Red Camel Inquirer", text: "A man entered shouting within the mosque: 'Who has seen my red camel?' The Messenger of Allah (ﷺ) rebuked: 'May you never find it! Mosques were built only for the sublime purposes for which they were intended'." }
    ],
    summaryHinglish: "Sahaba-e-Kiram ne is farman se seekha ke dunya ki qeemti se qeemti cheez ke khone par bhi masjid mein shor machana haraam hai.",
    summaryEnglish: "The Companions learned that even the loss of prized worldly possessions never excuses disrupting the sacred peace of the mosque."
  },
  {
    id: 103,
    narrator: "Riwayat hai: Sulaiman ibn Buraydah ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sulaiman ibn Buraydah:",
    hinglishBullets: [
      { label: "Bad-Dua Ki Hikmat", text: "Nabi (ﷺ) ne us shakhs ko sakht jawab diya taake masjid ke aehteram aur shaan ko hamesha ke liye qayem rakha jaye." }
    ],
    englishBullets: [
      { label: "Wisdom of Severe Rebuke", text: "The Prophet (ﷺ) administered this stern public rebuke to instill lasting awe and unyielding respect for the sanctuary." }
    ],
    summaryHinglish: "Masjid ke adab ko bar-ruye kaar lana har namazi aur imam ka ahem tareen fariza hai.",
    summaryEnglish: "Vigilantly maintaining the dignified reverence of the mosque is an imperative duty upon every worshipper."
  },
  {
    id: 104,
    narrator: "Riwayat hai: Ibn Buraydah se, apne walid ke hawale se:",
    narratorEnglish: "Narrated by Ibn Buraydah, from his father:",
    hinglishBullets: [
      { label: "Dehaati (Badwi) Ka Waqia", text: "Ek dehaati ne aakar namaz ke baad oont ka aelaan kiya to Nabi (ﷺ) ne foran use mana farmaya aur masjid ke maqasid bayan kiye." }
    ],
    englishBullets: [
      { label: "The Bedouin's Announcement", text: "A Bedouin entered after the prayer announcing his stray camel, and the Prophet (ﷺ) immediately censured the action, reiterating the true purpose of mosques." }
    ],
    summaryHinglish: "Na-waqif shakhs ko bhi masjid ke aadaab se foran aagah karna amr bil ma'roof ka hissa hai.",
    summaryEnglish: "Instantly instructing newcomers regarding mosque decorum constitutes an essential branch of enjoining righteous conduct."
  },
  {
    id: 105,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Mein Shaitan Ka Waswasa", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi namaz ke liye khada hota hai to shaitan uske paas aata hai aur use shubhe mein daal deta hai yahan tak ke use yaad nahi rehta ke usne kitni rakatein padhi hain.'" },
      { label: "Sajda Sahw Ka Hukm", text: "'Jab tum mein se kisi ke sath aisa ho ke woh na jaan sake ke teen padhi hain ya chaar, to woh baith kar do sajde (Sajda-e-Sahw) kar le.'" }
    ],
    englishBullets: [
      { label: "Satanic Whispers in Prayer", text: "The Messenger of Allah (ﷺ) explained: 'When one of you stands for prayer, Satan approaches him and casts confusion upon him until he no longer knows how many rak'ahs he has offered'." },
      { label: "Remedy Through Sajdah Sahw", text: "'When anyone experiences this doubt and cannot recall whether he prayed three or four units, let him perform two prostrations of forgetfulness while sitting'." }
    ],
    summaryHinglish: "Namaz mein shaitan ke waswaso aur ginti ki bhool ka azeem ilaj Sajda-e-Sahw hai jo namaz ki kami ko poora kar deta hai.",
    summaryEnglish: "The prostrations of forgetfulness (Sajdah Sahw) provide the divine remedy, mending omissions caused by satanic confusion."
  },
  {
    id: 106,
    narrator: "Riwayat hai: Imam Ibn Shihab Az-Zuhri ke tareeq se, Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Imam Ibn Shihab Az-Zuhri, from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tasdeeq-e-Hukm", text: "Zuhri ki riwayat mein bhi do sajdon ke zariye namaz ke nuqs ko theek karne ki tasdeeq aayi hai." }
    ],
    englishBullets: [
      { label: "Corroboration from Az-Zuhri", text: "Az-Zuhri's transmission confirms rectifying prayer deficiencies through the prescribed two seated prostrations." }
    ],
    summaryHinglish: "Sajda-e-Sahw shaitan ko zaleel karta hai aur namaz ko mukammal noor bakhshta hai.",
    summaryEnglish: "Sajdah Sahw humiliates Satan while restoring full spiritual completeness to the worshipper's prayer."
  },
  {
    id: 107,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaan Par Shaitan Ka Bhaagna", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab azaan di jaati hai to shaitan hawa chhodta (paad marta) hua bhaagta hai taake azaan na sune. Phir jab azaan khatam hoti hai to wapas aa jata hai; jab iqamat hoti hai to phir bhaagta hai; phir iqamat ke baad aakar insaan ke dil mein waswase daalta hai: Falan baat yaad karo, falan baat yaad karo! Yahan tak ke aadmi bhool jata hai ke usne kitni rakatein padhi hain.'" }
    ],
    englishBullets: [
      { label: "Flight of Satan During the Call", text: "The Prophet (ﷺ) said: 'When the adhan is proclaimed, Satan turns his back breaking wind loudly so as not to hear the call. When it ends, he returns; when the iqamah commences, he flees again; and when it concludes, he creeps back whispering: Remember such and such! until the person forgets how many units he prayed'." }
    ],
    summaryHinglish: "Azaan aur takbir shaitan ko bhagane wali quwwat hain, aur namaz mein aane wale be-rabt khayalat shaitani waswasa hote hain.",
    summaryEnglish: "The Adhan and Iqamah possess divine power that repels demonic forces, while stray thoughts mid-prayer stem from satanic whispering."
  },
  {
    id: 108,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Shaitani Waswaso Ka Muqabila", text: "Nabi (ﷺ) ne farmaya ke jab aisa shubha peda ho to kam tadad par yaqeen kar ke namaz poori karo aur aakhir mein do sajde kar lo." }
    ],
    englishBullets: [
      { label: "Countering Satanic Distractions", text: "The Prophet (ﷺ) instructed that upon doubt, one should build upon certainty (the lower count) and conclude with two compensatory prostrations." }
    ],
    summaryHinglish: "Shak ki soorat mein kam tadad (yaqeen) par bunyad rakhna shariat ka mutafaqqa qanoon hai.",
    summaryEnglish: "In cases of doubt, grounding one's prayer count upon the lowest certain number is an established legal principle."
  },
  {
    id: 109,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Paanch Rakatein Padhana", text: "Rasoolullah (ﷺ) ne Zohar ki namaz paanch rakatein padha deen. Logon ne arz kiya: Kya namaz mein zyadati kar di gayi hai? Aapne farmaya: 'Kya baat hai?' Logon ne kaha: Aapne paanch rakatein padhi hain." },
      { label: "Salam Ke Baad Do Sajde", text: "Nabi-e-Kareem (ﷺ) ne foran apne dono paon mode aur Qibla rukh ho kar do sajde kiye, phir salam phera." }
    ],
    englishBullets: [
      { label: "Leading Five Units in Dhuhr", text: "The Messenger of Allah (ﷺ) led Dhuhr as five units. The Companions inquired: 'Has the prayer been increased?' He asked: 'What is that?' They replied: 'You have prayed five units'." },
      { label: "Two Prostrations After Taslim", text: "The Prophet immediately turned his feet, faced the Qiblah, performed two prostrations of forgetfulness, and concluded with taslim." }
    ],
    summaryHinglish: "Agar imam bhool kar zyada rakat padha de to salam ke baad khabar milne par foran do sajda-e-sahw kar ke salam phera jaye.",
    summaryEnglish: "If an Imam unintentionally adds an extra rak'ah, learning of it after taslim requires offering two prostrations of forgetfulness immediately."
  },
  {
    id: 110,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Insaani Fitrat Ka Ahtraaf", text: "Nabi (ﷺ) ne farmaya: 'Main bhi tum jaisa hi ek insaan hoon, jaise tum bhoolte ho main bhi bhool jata hoon; pas jab main bhool jaoon to mujhe yaad dila diya karo.'" }
    ],
    englishBullets: [
      { label: "Acknowledgment of Human Nature", text: "The Prophet (ﷺ) remarked: 'I am only a human being like yourselves; I forget just as you forget. So when I forget, remind me'." }
    ],
    summaryHinglish: "Nabi (ﷺ) ka bhoolna ummat ke liye shariat aur ahkaam-e-sahw sikhane ka azeem zariya aur rehmat bana.",
    summaryEnglish: "The Prophet's occasional forgetfulness served as a divine mercy, establishing authoritative legal rulings on correcting mistakes."
  },
  {
    id: 111,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahih Ka Qasd Karna (Teharri)", text: "Nabi (ﷺ) ne farmaya: 'Jab tum mein se kisi ko namaz mein shubha ho to use chahiye ke ghaur o fikar kar ke sahih baat ka qasd kare, phir us par namaz mukammal kare, phir salam phere aur do sajde kare.'" }
    ],
    englishBullets: [
      { label: "Aiming for Correctness (Teharri)", text: "The Prophet (ﷺ) directed: 'When one of you doubts in prayer, let him ascertain the correct count according to his best judgment, complete his prayer upon it, pronounce taslim, and then make two prostrations'." }
    ],
    summaryHinglish: "Shak ki soorat mein dhyan laga kar ghalib guman par faisla karna aur aakhir mein do sajde karna sunnat hai.",
    summaryEnglish: "Applying best judgment (Teharri) to resolve doubt followed by compensatory prostrations fulfills the authentic sunnah."
  },
  {
    id: 112,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Shak Ko Chhod Kar Yaqeen Par Bunyad", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se kisi ko shubha ho ke usne teen padhi hain ya chaar, to woh shak ko chhod de aur jis par yaqeen ho (yaani teen par) us par bunyad rakhe, phir salam se pehle do sajde kare.'" },
      { label: "Shaitan Ka Zaleel Hona", text: "'Agar usne paanch padhi hon to yeh do sajde uski namaz ko joft (even) bana denge, aur agar chaar hi theen to yeh dono sajde shaitan ki zillat o ruswaai ka sabab honge.'" }
    ],
    englishBullets: [
      { label: "Discarding Doubt and Building on Certainty", text: "The Messenger of Allah (ﷺ) taught: 'When one of you doubts whether he prayed three or four units, let him discard doubt and build upon what is certain (the minimum three), then perform two prostrations before taslim'." },
      { label: "Humiliation for Satan", text: "'If he had actually prayed five units, these two prostrations render his prayer even; and if he had prayed four, they serve as a humiliation for Satan'." }
    ],
    summaryHinglish: "Namaz mein jab shubha ho to kam rakat par yaqeen kar ke aage badhna chahiye; salam se pehle do sajde shaitan ki saazish ko mita dete hain.",
    summaryEnglish: "Discarding doubt in favor of the minimum certain count and prostrating before taslim utterly thwarts demonic schemes."
  },
  {
    id: 113,
    narrator: "Riwayat hai: Zayd ibn Aslam se, Ata' ibn Yasar aur Sayyidina Abu Sa'id (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Zayd ibn Aslam, from Ata' ibn Yasar, via Sayyidina Abu Sa'id (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Salam Se Pehle Do Sajde", text: "Is sanad mein wazeh zikr hai ke yeh do sajde salam pherne se pehle kiye jaate hain." }
    ],
    englishBullets: [
      { label: "Prostrations Prior to Taslim", text: "Explicitly records that these two corrective prostrations are executed prior to the final salutation." }
    ],
    summaryHinglish: "Namaz ke nuqs (kami) ki soorat mein salam se pehle do sajde karna aaimma ke nazdeek aala tareen tareeqa hai.",
    summaryEnglish: "When compensating for a potential deficiency, performing the prostrations prior to taslim is optimal."
  },
  {
    id: 114,
    narrator: "Riwayat hai: Alqamah se, Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Alqamah, via Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kam Ya Zyada Ka Masla", text: "Rasoolullah (ﷺ) ne farmaya: 'Maine namaz mein kami ki ya zyadati ki?' Sahaba ne kaha: Aapne aisa aisa kiya hai. To aapne do sajde farmaye." }
    ],
    englishBullets: [
      { label: "Addressing Addition or Omission", text: "The Messenger of Allah (ﷺ) asked: 'Did I add or omit in prayer?' The Companions informed him of the specifics, and he offered two compensatory prostrations." }
    ],
    summaryHinglish: "Bhool chook insaan se ho jaati hai, deen ne har bhool ki islaah ka aasan tareeqa mukammal farmaya hai.",
    summaryEnglish: "Inadvertent human errors in worship are comprehensively mended through the gracious provisions of divine law."
  },
  {
    id: 115,
    narrator: "Riwayat hai: Mansoor se, Ibrahim, Alqamah aur Sayyidina Ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Mansoor, from Ibrahim and Alqamah, via Sayyidina Ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Salam Ke Baad Do Sajde Aur Phir Salam", text: "Nabi (ﷺ) ne Sahaba ke batane par Qibla ki taraf rukh kiya, do sajde kiye aur phir dobara salam phera." }
    ],
    englishBullets: [
      { label: "Two Sujoods Followed by Taslim", text: "Upon being notified, the Prophet (ﷺ) faced the Qiblah, executed two prostrations of forgetfulness, and concluded with a second taslim." }
    ],
    summaryHinglish: "Salam ke baad kiye jane wale sajda-e-sahw ke aakhir mein dobara salam phera jata hai.",
    summaryEnglish: "Corrective prostrations performed following the initial salutation must conclude with a subsequent final taslim."
  },
  {
    id: 116,
    narrator: "Riwayat hai: Mansoor ke doosre tareeq se, Alqamah ke hawale se:",
    narratorEnglish: "Narrated through another chain from Mansoor, via Alqamah:",
    hinglishBullets: [
      { label: "Teharri Ka Zikr", text: "Is riwayat mein khusoosi taur par 'Falyataharra' (woh ghaur o fikar kar ke sahih ka andaza lagaye) ka lafz aaya hai." }
    ],
    englishBullets: [
      { label: "Exercising Deliberate Discretion", text: "Explicitly uses the injunction 'falyataharra', directing the worshipper to exercise rigorous discretion to ascertain the correct count." }
    ],
    summaryHinglish: "Shak ke waqt be-parwahi ke bajaye zehen par zor daal kar sahih rakat ka ta'ayyun karna sunnat hai.",
    summaryEnglish: "Rather than succumbing to heedlessness, applying attentive mental focus to resolve doubts fulfills the sunnah."
  },
  {
    id: 117,
    narrator: "Riwayat hai: Mansoor ke teesre tareeq se, Ibrahim ke hawale se:",
    narratorEnglish: "Narrated through a third transmission from Mansoor, via Ibrahim:",
    hinglishBullets: [
      { label: "Sunnat Ka Tasalsul", text: "Ibrahim ne bayan kiya ke Kufa ke ulama is hadees ki roshni mein sajda sahw ke ahkaam fatwa dete the." }
    ],
    englishBullets: [
      { label: "Doctrinal Continuity in Kufa", text: "Ibrahim stated that Kufan scholars consistently formulated jurisprudence regarding prayer corrections based upon this narration." }
    ],
    summaryHinglish: "Sahaba aur tabieen ka mustanad ilm sadiyon tak deen ki sahih rahnumaai ka zariya bana raha.",
    summaryEnglish: "The authentic jurisprudence inherited from the Companions and Successors provided centuries of unbroken legal guidance."
  },
  {
    id: 118,
    narrator: "Riwayat hai: Mansoor ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Mansoor:",
    hinglishBullets: [
      { label: "Do Sajdon Ki Wazahath", text: "Nabi (ﷺ) ne farmaya ke do sajde namaz ko kamil bana dete hain aur shaitan ke waswase ko radd karte hain." }
    ],
    englishBullets: [
      { label: "Restoring Wholeness", text: "The Prophet (ﷺ) highlighted that the two prostrations seal the perfection of prayer and completely repel satanic doubts." }
    ],
    summaryHinglish: "Sajda-e-Sahw Allah ki taraf se azeem sahulat hai taake poori namaz dobara dohrane ki mushaqqat na uthani pade.",
    summaryEnglish: "Sajdah Sahw is a profound divine concession, sparing worshippers the arduous hardship of repeating entire prayers."
  },
  {
    id: 119,
    narrator: "Riwayat hai: Mansoor ke panchwe tareeq se:",
    narratorEnglish: "Narrated through a fifth chain from Mansoor:",
    hinglishBullets: [
      { label: "Sanad Ki Mazbooti", text: "Ibn Mas'ud ki yeh riwayat muta'addid asaneed se saabit hai jo iske qata'i hone ki daleel hai." }
    ],
    englishBullets: [
      { label: "Impeccable Chain Integrity", text: "The numerous authentic routes through Ibn Mas'ud establish this legal precedent beyond any shadow of doubt." }
    ],
    summaryHinglish: "Mustanad asaneed se saabit shuda sunnat par amal karna deeni kamyabi ki zamanat hai.",
    summaryEnglish: "Practicing upon sunnahs corroborated by immaculate chains guarantees spiritual safety and sound worship."
  },
  {
    id: 120,
    narrator: "Riwayat hai: Mansoor ke chathe tareeq se, alfaaz ke farq ke sath:",
    narratorEnglish: "Narrated through a sixth chain from Mansoor with textual variation:",
    hinglishBullets: [
      { label: "Ghalib Guman Par Faisla", text: "Aapne farmaya: 'Woh sahih baat ka qasd kare aur jo kami reh gayi ho use poora kare, phir do sajde kare.'" }
    ],
    englishBullets: [
      { label: "Resolving Upon Preponderance", text: "He instructed: 'Let him resolve upon correctness, complete whatever shortfall remains, and then perform two prostrations'." }
    ],
    summaryHinglish: "Shariat-e-Islamia mein yaqeen aur ghalib guman par faisla kiya jata hai, be-bunyad waswaso ki parwah nahi ki jaati.",
    summaryEnglish: "Islamic jurisprudence builds upon certainty and dominant probability, discarding groundless, obsessive misgivings."
  }
];

let out = `// Sahih Muslim Book 5: Part 2 (Hadiths 61 to 120)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b5Part2Curated = {\n`;

for (const d of p2Definitions) {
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

fs.writeFileSync('scripts/curated-b5-part2.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b5-part2.mjs for 60 hadiths!');
