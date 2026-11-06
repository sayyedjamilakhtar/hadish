// scripts/generate-b67-part4.mjs
// Book 67: Wedlock, Marriage (Kitab an-Nikah)
// Part 4: Hadiths 106-145

import fs from 'fs';

const part4Hadiths = [
  // 106
  {
    id: 106,
    chapterId: 70,
    narrator: "Hazrat Thabit Al-Banani (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Thabit (may Allah be pleased with him):",
    urduText: "<p>Hazrat Zainab bint Jahsh ke nikah par ek bakri ka kaseer tareen waleema:</p><ul><li><strong>Hazrat Thabit ne farmaya:</strong> \"Hazrat Anas bin Malik (رضي الله عنه) ke paas Hazrat Zainab ke nikah ka zikr hua toh unhone farmaya: 'Maine Nabi Kareem (ﷺ) ko apni kisi zauja ke nikah par itna behtareen aur wasee' waleema karte nahi dekha jitna Hazrat Zainab ke nikah par farmaya; Aap (ﷺ) ne is moqe par poori ek bakri ka gosht khilaya!'\"</li></ul>",
    englishText: "<p>The banquet for Zainab bint Jahash featuring a whole sheep:</p><ul><li><strong>Thabit related:</strong> \"The marriage of Zainab bint Jahash was recalled before Anas who stated: 'I never observed the Prophet (ﷺ) offering a more generous banquet for any of his wives than for Zainab, for he offered a banquet consisting of a whole sheep!'\"</li></ul>",
    summaryMessage: "Ghar basane ke shukriye mein ahl-e-iman ko achha khana khilana azeem barkat ka bais hai.",
    summaryMessageEnglish: "Feasting fellow believers with generous hospitality upon marriage invites immense divine blessings."
  },
  // 107
  {
    id: 107,
    chapterId: 71,
    narrator: "Hazrat Safiyya bint Shaiba (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Safiyya bint Shaiba (may Allah be pleased with her):",
    urduText: "<p>Do mudd jau (barley) ke sath mukhtasar waleema farmana:</p><ul><li><strong>Hazrat Safiyya bint Shaiba ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne apni baaz azwaaj ke nikah par do (2) mudd (taqreeban teen kilo) jau se waleema farmaya!\"</li></ul>",
    englishText: "<p>Modest banquet provided with two Mudds of barley:</p><ul><li><strong>Safiyya bint Shaiba reported:</strong> \"The Prophet (ﷺ) hosted a wedding banquet with two Mudds of barley upon marrying some of his wives!\"</li></ul>",
    summaryMessage: "Waleema har shakhs apni maali haisiyat ke mutabiq sadgi se kar sakta hai; dikhava zaroori nahi.",
    summaryMessageEnglish: "Hosting a banquet in accordance with one's modest means without ostentation fulfills the Sunnah."
  },
  // 108
  {
    id: 108,
    chapterId: 72,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them):",
    urduText: "<p>Dawat-e-waleema ko qubool karne ka laazmi hukum:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab tum mein se kisi ko waleeme ki dawat di jaye, toh usey chahiye ke woh zaroor hazir ho (dawat qubool kare)!\"</li></ul>",
    englishText: "<p>The mandatory obligation to accept an invitation to a wedding feast:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Whenever any one of you is invited to a wedding banquet, he must attend and accept the invitation!\"</li></ul>",
    summaryMessage: "Bila-sharai uzr dawat-e-waleema ko thukrana na-jaiz aur musalman bhai ki dil-shikani hai.",
    summaryMessageEnglish: "Accepting wedding invitations is a religious duty that preserves fraternal bonds and community joy."
  },
  // 109
  {
    id: 109,
    chapterId: 72,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Musa (may Allah be pleased with him):",
    urduText: "<p>Qaidi chhudana, beemar-pursi karna aur dawat qubool karne ka nabawi farmaan:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Qaidiyon ko aazad karwao, dawat-e-waleema qubool karo, aur beemar ki ayaadat (beemar-pursi) kiya karo!\"</li></ul>",
    englishText: "<p>Commands to ransom captives, accept wedding invitations, and visit the ailing:</p><ul><li><strong>The Prophet (ﷺ) enjoined:</strong> \"Liberate the captives, accept invitations to wedding banquets, and visit the sick!\"</li></ul>",
    summaryMessage: "Muashirati hamdardi, dawat ki qubooliyat aur mazloomon ki imdad Islam ke roshan usool hain.",
    summaryMessageEnglish: "Ransoming prisoners, sharing communal banquets, and tending to the ill represent the hallmarks of Islamic compassion."
  },
  // 110
  {
    id: 110,
    chapterId: 72,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Bara' bin `Azib (may Allah be pleased with him):",
    urduText: "<p>Saat ahem baton ka hukm jismein dawat qubool karna shamil hai:</p><ul><li><strong>Hazrat Bara bin Azib (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne humein saat (7) baaton ka hukm diya: Beemar ki ayaadat karna, janazay ke peeche chalna, chheenkne wale ka jawab 'Yarhamukallah' keh kar dena, salaam ko aam karna, mazloom ki madad karna, dawat dene wale ki dawat qubool karna, aur qasam khane wale ki qasam poori karna!\"</li></ul>",
    englishText: "<p>Seven ethical injunctions including honoring invitations:</p><ul><li><strong>Al-Bara' bin `Azib (may Allah be pleased with him) narrated:</strong> \"The Prophet (ﷺ) commanded us seven deeds: Visiting the sick, following funeral processions, saying 'Yarhamukallah' to the one who sneezes, spreading greetings of peace, aiding the oppressed, accepting the caller's invitation, and helping an oath-maker fulfill his oath!\"</li></ul>",
    summaryMessage: "Musalman ke doosre musalman par huqooq mein se ek yeh hai ke uski dawat ko qubool kare.",
    summaryMessageEnglish: "Honoring invitations forms an essential reciprocal right among believers within Islamic brotherhood."
  },
  // 111
  {
    id: 111,
    chapterId: 78,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Abu Usaid ki shadi mein dulhan ka khud Nabi Kareem (ﷺ) ki khidmat karna aur khajoor ka sharbat pilana:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Hazrat Abu Usaid As-Sa'idi ne apni shadi ke waleeme mein Rasoolullah (ﷺ) aur Sahaba ki dawat ki. Aur unki biwi (jo khud dulhan theen) parde ke sath unki khidmat kar rahi theen! Kya tum jaante ho unhone Rasoolullah (ﷺ) ko koun sa sharbat pilaya? Unhone pathar ke katoray mein raat ko khajoorein bhigo kar rakhi theen, aur jab Nabi (ﷺ) ne khana kha liya toh unhone usey masal kar Aap (ﷺ) ko pesh kiya!\"</li></ul>",
    englishText: "<p>The bride serving date-water (Naqi`) to the Prophet at Abu Usaid's wedding party:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) reported:</strong> \"Abu Usaid As-Sa`idi invited Allah's Messenger (ﷺ) to his wedding banquet, and his wife, the bride herself, served them modestly. She had soaked dates in water overnight within a stone vessel, and after the Prophet finished his meal, she mashed them and offered the sweet infused drink to him!\"</li></ul>",
    summaryMessage: "Parde aur sharafat ke dayre mein rehte hue dulhan ka mehmanon ki khidmat karna jaiz aur mustahsan hai.",
    summaryMessageEnglish: "A bride respectfully serving guests within modesty and propriety is permissible in Islamic tradition."
  },
  // 112
  {
    id: 112,
    chapterId: 73,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Sab se bura waleema jismein ameer bulaye jayein aur ghareeb chhode jayein:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Sab se bura khana us waleeme ka khana hai jismein sirf maaldaron ko bulaya jaye aur ghareebon wa miskeeno ko chhod diya jaye! Aur jis shakhs ne (bila uzr) dawat qubool na ki, usne Allah aur Uske Rasool (ﷺ) ki na-farmani ki!\"</li></ul>",
    englishText: "<p>Censure of elitist wedding banquets that exclude the impoverished:</p><ul><li><strong>The Prophet (ﷺ) stated:</strong> \"The worst food is that of a wedding banquet to which the affluent are invited while the poor are excluded! And whoever refuses an invitation without valid excuse has indeed disobeyed Allah and His Messenger!\"</li></ul>",
    summaryMessage: "Dawat-e-waleema mein ghareebon aur mohtajon ko shareek karna barkat aur qabooliyat ka sabab hai.",
    summaryMessageEnglish: "Inviting the indigent to wedding feasts attracts divine grace, whereas elitist exclusion brings censure."
  },
  // 113
  {
    id: 113,
    chapterId: 74,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Baqri ke paye (Kura'a) ki sadah dawat bhi khushi se qubool farmana:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Agar mujhe bakri ke paaye ya dast ki taraf dawat di jaye toh main zaroor qubool karunga; aur agar mujhe bakri ka paaya hi hadya diya jaye toh main usey khushi se qabool karunga!\"</li></ul>",
    englishText: "<p>Prophetic humility in accepting even humble meals of trotters:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"If I am invited to a meal of trotters or a sheep's shank, I will accept it; and if a trotter is gifted to me, I will graciously accept it!\"</li></ul>",
    summaryMessage: "Sadagi, tawazo' aur choti se choti naimat ki qadr karna Sayyid-ul-Ambiya (ﷺ) ka azeem shiaar tha.",
    summaryMessageEnglish: "Humble graciousness in accepting modest meals and gifts exemplifies the Prophet's sublime character."
  },
  // 114
  {
    id: 114,
    chapterId: 75,
    narrator: "Hazrat Nafi' (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Nafi` (may Allah be pleased with him):",
    urduText: "<p>Hazrat Ibn Umar ka roze ki haalat mein bhi dawat mein shareek hona:</p><ul><li><strong>Hazrat Nafi' ne farmaya:</strong> \"Hazrat Abdullah bin Umar (رضي الله عنهما) ne farmaya: Rasoolullah (ﷺ) ne farmaya ke jab tumhein shadi ki dawat di jaye toh usey qubool karo. Aur Hazrat Ibn Umar ka mamool tha ke woh dawat chahe shadi ki ho ya aam mehfil ki, zaroor hazir hote the chahe woh nafl roze se hi kyu na hon!\"</li></ul>",
    englishText: "<p>Ibn `Umar attending banquets unfailingly even while observing voluntary fasts:</p><ul><li><strong>Nafi` reported:</strong> \"`Abdullah bin `Umar cited the Prophet (ﷺ): 'Accept the wedding invitation when called.' Ibn `Umar would attend banquets unfailingly, whether weddings or other gatherings, even while he was fasting!\"</li></ul>",
    summaryMessage: "Roze ki haalat mein bhi dawat mein shareek hokar mezbaan ko barkat ki dua dena sunnat hai.",
    summaryMessageEnglish: "Attending banquets even while fasting to gladden the host and invoke blessings reflects prophetic etiquette."
  },
  // 115
  {
    id: 115,
    chapterId: 76,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Shadi se aane wali auraton aur bachon ko dekh kar Nabi Kareem (ﷺ) ka qasam kha kar mohabbat jatana:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne auraton aur bachon ko dekha jo shadi ki mehfil se laut rahe the. Aap (ﷺ) khushi ke sath seedhe khade ho gaye aur farmaya: <em>'Allahumma antum min ahabbin-naasi ilayya' (Aye logo! Allah gawah hai ke tum sab log mere nazdeek tamaam logon mein sab se zyada mehboob ho)</em>! Aap (ﷺ) ne yeh baat teen martaba dohrayi!\"</li></ul>",
    englishText: "<p>The Prophet's profound affection upon witnessing women and children returning from a wedding:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) saw women and children returning from a wedding party. He stood upright with joy and declared thrice: <em>'By Allah, you are among the most beloved of all people to me!'</em>\"</li></ul>",
    summaryMessage: "Ansar aur kamzor ahl-e-khana se be-panah mohabbat aur shafqat ka izhar karna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Expressing heartfelt tenderness toward the Ansar, women, and children reflects the Prophet's compassionate heart."
  },
  // 116
  {
    id: 116,
    chapterId: 76,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Ansar ke bachon aur khawateen ke sath mohabbat ka doosra tareeq:</p><ul><li><strong>Hazrat Anas ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne shadi se aate hue Ansar ko dekha toh khade hokar farmaya: 'Khuda ki qasam! Tum mere nazdeek sab se pyare ho!'\"</li></ul>",
    englishText: "<p>Corroboration of the Prophet's joyous greeting to wedding guests:</p><ul><li><strong>Anas reported:</strong> \"The Prophet (ﷺ) stood welcoming the wedding party of Ansar declaring: 'By Allah, you are truly the dearest of people to me!'\"</li></ul>",
    summaryMessage: "Musalmano ko aapas mein khushi ke lamhaat mein mohabbat aur qurbat ka ehsaas dilana chahiye.",
    summaryMessageEnglish: "Affirming genuine love and closeness during celebratory moments cements communal solidarity."
  },
  // 117
  {
    id: 117,
    chapterId: 78,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Dulhan ka apne shohar ke mehmanon ko khajoor ka sharbat pesh karna:</p><ul><li><strong>Hazrat Sahl (رضي الله عنه) ne farmaya:</strong> \"Abu Usaid ki shadi mein dulhan ne pathar ke katoray mein raat ko khajoorein bhigo kar rakhi theen aur dawat ke aakhir mein khud unhein masal kar Rasoolullah (ﷺ) ko pesh kiya!\"</li></ul>",
    englishText: "<p>The bride personally presenting date-water to the Prophet:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) related:</strong> \"At Abu Usaid's wedding, the bride prepared date infusion overnight in a stone bowl and personally offered it to Allah's Messenger (ﷺ) upon concluding the feast!\"</li></ul>",
    summaryMessage: "Mehman-nawazi aur khidmat deen-e-Islam ka azeem husn hai.",
    summaryMessageEnglish: "Thoughtful hospitality and serving wholesome food crown the excellence of Islamic gatherings."
  },
  // 118
  {
    id: 118,
    chapterId: 79,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Naqee' (ghair-nasheeli khajoor ka sharbat) shadi ke moqe par pilane ka jawaz:</p><ul><li><strong>Hazrat Sahl ne farmaya:</strong> \"Abu Usaid ki shadi mein unki biwi ne raat ko khajoorein bhigo kar jo Naqee' tayyar kiya tha, wahi Rasoolullah (ﷺ) ki khidmat mein pesh kiya gaya!\"</li></ul>",
    englishText: "<p>The permissibility of non-intoxicating date infusions (Naqi`) at weddings:</p><ul><li><strong>Sahl bin Sa`d reported:</strong> \"At Abu Usaid's wedding, his bride prepared Naqi` (non-intoxicating date water soaked overnight) and served it to Allah's Messenger (ﷺ)!\"</li></ul>",
    summaryMessage: "Halaal aur paak sharbat se mehmanon ki tawaza karna shariat mein pasandeeda hai.",
    summaryMessageEnglish: "Offering fresh, non-fermented fruit beverages to guests is wholesome and endorsed by the Sunnah."
  },
  // 119
  {
    id: 119,
    chapterId: 80,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Aurat pasli ki tarah hone ki nabawi misal aur narmi baranne ki taakeed:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aurat pasli ki tarah (nazuk) paida ki gayi hai; agar tu usey bilkul seedha karne lagega toh usey tod baithega! Pas agar tu us se nafa uthana chahta hai toh uski fitri teedh-pan (nazuk mizaji) ke bawajood us se faida utha!\"</li></ul>",
    englishText: "<p>The parable of the rib enjoining gentleness and realistic expectations with women:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Woman is created like a rib; if you try to straighten her forcibly, you will fracture her! So if you wish to enjoy companionship with her, do so while accommodating her natural delicacy!\"</li></ul>",
    summaryMessage: "Shohar ko chahiye ke biwi ki nazuk mizaji aur fitrat ko samjhe aur sakhti karne ke bajaye sabr-o-taham-mul barta kare.",
    summaryMessageEnglish: "Husbands must practice patience and gentle understanding, accommodating natural emotional delicacy."
  },
  // 120
  {
    id: 120,
    chapterId: 81,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Auraton ke sath khair-khwahi aur padosi ke huqooq ki azeem wasiyat:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Jo shakhs Allah aur Qiyamat ke din par imaan rakhta hai woh apne padosi ko dukh na pohanchaye! Aur main tumhein auraton ke sath bhalai aur narmi karne ki wasiyat karta hoon; kyunki aurat pasli se paida ki gayi hai aur pasli ka sab se zyada teedha hissa upar ka hota hai; agar tu usey seedha karne lagega toh tod dega, aur agar chhod dega toh teedha hi rahega; pas auraton ke sath hamesha husn-e-sulook aur khair-khwahi barto!\"</li></ul>",
    englishText: "<p>The golden commandment urging chivalry toward women and respecting neighbors:</p><ul><li><strong>The Prophet (ﷺ) urged:</strong> \"Whoever believes in Allah and the Last Day should not cause distress to his neighbor! And I enjoin you to treat women with consummate kindness, for they are created from a rib, and the most delicate curvature of a rib is its uppermost portion; if you attempt to straighten it rigidly, you will break it, and if you leave it untouched, it remains bent; therefore, uphold mutual kindness toward women!\"</li></ul>",
    summaryMessage: "Auraton ke huqooq ada karna aur unke sath narmi se paish aana imaan ki azeem nishani hai.",
    summaryMessageEnglish: "Treating women with unyielding gentleness and honoring neighbors are fundamental hallmarks of faith."
  },
  // 121
  {
    id: 121,
    chapterId: 80,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Ahd-e-Risalat mein nuzool-e-wahi ke darr se biwiyon ke sath sakhti se bachna:</p><ul><li><strong>Hazrat Abdullah bin Umar (رضي الله عنهما) ne farmaya:</strong> \"Hum Nabi Kareem (ﷺ) ke mubarak zamane mein apni biwiyon ke sath be-takkallufi aur aazadi se bolne se parhez karte the is darr se ke kahin hamare baare mein aasmaan se koi aayat nazil na ho jaye! Phir jab Nabi Kareem (ﷺ) ka wisaal ho gaya, tab hum unke sath khul kar guftagu karne lage!\"</li></ul>",
    englishText: "<p>The Companions' reverent caution in treating wives during the era of revelation:</p><ul><li><strong>`Abdullah bin `Umar (may Allah be pleased with them) reported:</strong> \"During the lifetime of the Prophet (ﷺ), we used to exercise immense caution in how we spoke with our wives fearing divine revelation might descend censuring us! Once the Prophet passed away, we spoke with them more openly!\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram biwiyon ke huqooq mein Allah ke azaab se is qadar darte the ke har lafz toal kar bolte the.",
    summaryMessageEnglish: "The Companions exercised supreme care regarding spousal treatment, acutely aware of divine oversight."
  },
  // 122
  {
    id: 122,
    chapterId: 81,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them):",
    urduText: "<p>Kullukum raa'in (Tum mein se har shakhs zimmedar aur nigran hai) ka azeem farmaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tum mein se har ek shakhs nigran (ra'ee) hai aur har ek se uski riaaya ke baare mein baaz-purs hogi! Hukmaran nigran hai aur us se uski riaaya ke baare mein pucha jayega; mard apne ghar walo ka nigran hai aur us se uske ahl-o-ayaal ke baare mein pucha jayega; aurat apne shohar ke ghar aur bachon ki nigran hai aur us se unke baare mein pucha jayega; aur ghulaam apne maalik ke maal ka nigran hai aur us se uske baare mein pucha jayega! Pas tum mein se har ek nigran hai aur har ek se uski zimmedari ka hisab hoga!\"</li></ul>",
    englishText: "<p>The timeless declaration that every individual is a shepherd held accountable for his flock:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Every one of you is a shepherd and responsible for his flock! The ruler is a shepherd and accountable for his citizens; a man is a shepherd of his family and accountable for them; a wife is a shepherdess of her husband's home and children and accountable for them; and a servant is a guardian of his master's wealth and accountable for it! Verily, each of you is a shepherd and each will be questioned regarding his responsibility!\"</li></ul>",
    summaryMessage: "Gharailu aur ijtimai zindagi mein har fard par zimmedari aaid hoti hai jiska Qiyamat ke din hisab dena hoga.",
    summaryMessageEnglish: "Every individual bears social and domestic accountability before God for those entrusted to their stewardship."
  },
  // 123
  {
    id: 123,
    chapterId: 83,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Gyarah (11) auraton ka mashhoor qissa (Hadith Umme Zar') aur Nabi (ﷺ) ka Hazrat Aisha se mohabbat jatana:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Gyarah auratein ek jagah jama huin aur unhone ahad kiya ke woh apne shoharon ke tamaam haalaat sach sach bayaan karengi aur kuch na chhupayengi... Aakhir mein gyarhween aurat (Umme Zar') ne apne shohar Abu Zar' ki be-panah tareef ki ke usne usey zewarat se laad diya, izzat di aur aaraam diya, lekin baad mein usey chhod kar doosri aurat se nikah kar liya!\"</li><li><strong>Rasoolullah (ﷺ) ne Hazrat Aisha se nihayat mohabbat se farmaya:</strong> \"Aye Aisha! Main tumhare liye waisa hi hoon jaisa Umme Zar' ke liye Abu Zar' tha, siwaye iske ke Abu Zar' ne usey talaq di thi jabke main tumhein kabhi talaq nahi doonga!\"</li></ul>",
    englishText: "<p>The celebrated Hadith of Umm Zar` detailing eleven marital archetypes and the Prophet's loyalty:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"Eleven women gathered swearing to describe their husbands without concealment... The eleventh, Umm Zar`, lavishly praised Abu Zar` for showering her with jewels, honoring her, and pampering her, though he later divorced her.\"</li><li><strong>Allah's Messenger (ﷺ) turned affectionately to `Aisha and said:</strong> \"O `Aisha, I am to you as Abu Zar` was to Umm Zar`, except that Abu Zar` divorced her while I shall never divorce you!\"</li></ul>",
    summaryMessage: "Biwi ke sath dilchaspi se guftagu sunna aur usey daaimi wafa aur mohabbat ka yaqeen dilana Sunnat-e-Nabawi ka shahkaar hai.",
    summaryMessageEnglish: "Attentive listening and reassuring one's spouse of lifelong fidelity and tenderness reflect the highest prophetic grace."
  },
  // 124
  {
    id: 124,
    chapterId: 83,
    narrator: "Hazrat Urwah bin Az-Zubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Urwa (may Allah be pleased with him):",
    urduText: "<p>Habshiyon ke kartab dekhne ke dauran Nabi Kareem (ﷺ) ka Hazrat Aisha ko parde mein khada rakhna:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Habshi log masjid ke sehan mein nezon se kartab dikha rahe the. Rasoolullah (ﷺ) ne mujhe apni chadar ke peeche parda karke khada kiya aur main unka khel dekhti rahi yahan tak ke main khud thak kar wapas na aayi! Pas tum andaza lagao ke ek kam-umr ladki jo khel-tamashay ki shauqeen ho usey kitni riaayat deni chahiye!\"</li></ul>",
    englishText: "<p>The Prophet accommodating `Aisha's youthful desire to watch the Abyssinians' spear display:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"While Abyssinians performed spearplay in the mosque courtyard, Allah's Messenger (ﷺ) screened me behind his cloak as I watched from over his shoulder until I became satisfied and retired. Appreciate therefore the leisure needs of a youthful girl!\"</li></ul>",
    summaryMessage: "Biwi ki dil-johi, uski umr ke taqazon ka lihaz aur uske sukoon ka intezam karna husn-e-muashirat hai.",
    summaryMessageEnglish: "Accommodating a spouse's legitimate recreational interests with warmth and patience is true Sunnah."
  },
  // 125
  {
    id: 125,
    chapterId: 84,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Hazrat Umar ka apni beti Hazrat Hafsa ko Nabi (ﷺ) ke samne zabaan-darazi se roknay ka waqia:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Maine Hazrat Umar bin Al-Khattab se pucha ke Surah At-Tahreem mein un do azwaaj se koun murad hain jinke baare mein farmaya gaya: <em>'In tatooba ilallahi faqad saghat quloobukuma...'</em>? Hazrat Umar ne farmaya: 'Woh Aisha aur Hafsa theen!' Phir unhone bayaan kiya ke unki biwi ne jab unhein jawab diya toh unhone daanta. Biwi ne kaha ke Nabi (ﷺ) ki azwaaj bhi unhein jawab deti hain aur saara din baat nahi kartin. Hazrat Umar fauran Hafsa ke paas gaye aur farmaya: 'Beti! Aisha ki rees mat karo kyunki woh Rasoolullah (ﷺ) ko behad mehboob hain, aur Rasoolullah (ﷺ) ko na-khush karne se bacho warna Allah ka azaab naazil ho jayega!'\"</li></ul>",
    englishText: "<p>`Umar counseling his daughter Hafsa regarding deferential conduct toward the Prophet:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) related:</strong> \"I asked `Umar regarding the two wives mentioned in Surat At-Tahrim: <em>'If you two repent to Allah, your hearts are inclined...'</em> `Umar replied: 'They were `Aisha and Hafsa.' He described how, upon learning that wives sometimes answered back, he rushed to admonish Hafsa: 'Do not be misled by `Aisha's favored standing; beware of angering the Prophet, lest Allah's wrath befall you!'\"</li></ul>",
    summaryMessage: "Baap ka apni beti ko shohar ke adab aur gharelu aman ki naseehat karte rehna ahem fariza hai.",
    summaryMessageEnglish: "Fathers must actively counsel their married daughters toward spousal respect, patience, and domestic peace."
  },
  // 126
  {
    id: 126,
    chapterId: 85,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Shohar ki maujoodgi mein uski ijazat ke baghair nafl roza rakhne ki mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aurat ke liye halal nahi hai ke woh apne shohar ki maujoodgi mein (ghar par hote hue) uski ijazat ke baghair nafl roza rakhe!\"</li></ul>",
    englishText: "<p>Prohibiting voluntary fasts without the husband's permission while he is present:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"It is not lawful for a woman to observe voluntary fasting while her husband is present at home except with his explicit permission!\"</li></ul>",
    summaryMessage: "Shohar ke huqooq-e-zaujiyat nafl ibadaat par muqaddam hain.",
    summaryMessageEnglish: "Fulfilling marital rights takes precedence over supererogatory voluntary devotional acts."
  },
  // 127
  {
    id: 127,
    chapterId: 86,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Shohar ke bulane par bila-sharai uzr inkaar karne wali aurat par farishton ki laanat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab koi mard apni biwi ko apne bistar par bulaye aur woh aane se inkaar kar de, jiski wajah se shohar raat bhar naraz rahe, toh subah tak aasmaan ke farishte us aurat par laanat bhejte rehte hain!\"</li></ul>",
    englishText: "<p>Angels cursing a woman who unjustly abandons her husband's bed:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"If a man invites his wife to bed and she refuses to come, causing him to spend the night in anger, the angels continue to curse her until the morning!\"</li></ul>",
    summaryMessage: "Baghair sharai ya tibbi uzr ke shohar ki khwahish ko radd karna shariat mein sakht gunaah hai.",
    summaryMessageEnglish: "Refusing intimacy without valid legal or medical justification causes divine displeasure and discord."
  },
  // 128
  {
    id: 128,
    chapterId: 86,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Shohar ke bistar ko chhod kar raat guzaarne wali aurat ka doosra tareeq:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab aurat apne shohar ke bistar se rooth kar alag raat guzaarti hai, toh farishte us par laanat bhejte hain yahan tak ke woh wapas lout aaye!\"</li></ul>",
    englishText: "<p>Reaffirming the censure against spousal desertion:</p><ul><li><strong>The Prophet (ﷺ) stated:</strong> \"Whenever a woman spends the night deserting her husband's bed, the angels curse her until she returns!\"</li></ul>",
    summaryMessage: "Aapas ke ikhtilafat ko hambastari rokk kar badtameezi ka hathiyar banana haram hai.",
    summaryMessageEnglish: "Weaponizing emotional withholding to punish a spouse is heavily censured in divine law."
  },
  // 129
  {
    id: 129,
    chapterId: 87,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Shohar ki ijazat ke baghair roza na rakhna aur kisi ko ghar dakhil na hone dena:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kisi aurat ke liye jaiz nahi ke woh shohar ki maujoodgi mein uski ijazat ke baghair nafl roza rakhe; aur na usey yeh haq hai ke woh shohar ki ijazat ke baghair kisi ko uske ghar mein dakhil hone de; aur agar woh shohar ke maal mein se uski ijazat ke baghair kharch karegi toh shohar ko aadha sawaab milega!\"</li></ul>",
    englishText: "<p>Injunctions against fasting, admitting guests, or spending without spousal permission:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"It is unlawful for a woman to observe voluntary fasts without her husband's leave while he is at home; nor may she allow anyone into his home without his consent; and if she spends from his earnings without explicit order, half the reward accrues to him!\"</li></ul>",
    summaryMessage: "Ghar ki hifazat aur shohar ke aetimad ki laaj rakhna ba-wafa biwi ka sunehri wasf hai.",
    summaryMessageEnglish: "Protecting household sanctity and honoring spousal trust represent the golden virtues of a faithful wife."
  },
  // 130
  {
    id: 130,
    chapterId: 88,
    narrator: "Hazrat Usama bin Zaid (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Usama (may Allah be pleased with him):",
    urduText: "<p>Jannat mein ghareebon ki kasrat aur Jahannam mein auraton ki aksariyat ka mushahida:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Maine Jannat ke darwaze par khade hokar dekha toh wahan dakhil hone walo ki aksariyat ghareebon aur miskeeno ki thi, jabke maaldaron ko hisab ke liye rok diya gaya tha. Aur maine Jahannam ke darwaze par dekha toh wahan aag mein dakhil hone walo mein aksariyat auraton ki thi!\"</li></ul>",
    englishText: "<p>The vision of Paradise predominantly entered by the poor and Hell by ungrateful women:</p><ul><li><strong>The Prophet (ﷺ) related:</strong> \"I stood at the gate of Paradise and saw that the majority of those who entered were the poor, while the affluent were detained for accounting. And I stood at the gate of Hell and observed that the majority of those consigned to it were women!\"</li></ul>",
    summaryMessage: "Auraton ko shohar ki na-shukri aur ghibat se bachna chahiye taake aakhirat ke azaab se mehfooz rahein.",
    summaryMessageEnglish: "Women must diligently guard against ungratefulness and backbiting to secure salvation from the Fire."
  },
  // 131
  {
    id: 131,
    chapterId: 88,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Abbas (may Allah be pleased with them):",
    urduText: "<p>Kusoof (suraj grahan) ki namaz mein Jahannam aur shohar ki na-shukri (Kufran-ul-Ashir) ka bayaan:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Rasoolullah (ﷺ) ke daur mein suraj grahan hua toh Aap ne taweel namaz padhi. Sahaba ne pucha: 'Ya Rasoolullah! Humne dekha ke aapne kisi shai ko pakadna chaha phir peeche hate?' Aap (ﷺ) ne farmaya: 'Maine Jannat dekhi aur angoor ka guchha lena chaha, agar le leta toh tum dunya khatam hone tak usey khate rehte! Aur maine Jahannam dekhi jaisa khofnaak manzar maine kabhi nahi dekha tha, aur maine dekha ke uske aksar ahl auratein theen!'\"</li><li><strong>Sahaba ne arz kiya:</strong> \"'Kis wajah se ya Rasoolullah?' Aap (ﷺ) ne farmaya: 'Unke kufr (na-shukri) ki wajah se!' Pucha gaya: 'Kya woh Allah ke sath kufr karti hain?' Aap (ﷺ) ne farmaya: 'Woh shohar ki na-shukri karti hain aur ehsaan ko bhula deti hain; agar tum un mein se kisi ke sath umr bhar bhalai karte raho, phir woh tum se koi ek na-gawar baat dekh le, toh foran keh uthti hai: Maine tum se kabhi koi bhalai dekhi hi nahi!'\"</li></ul>",
    englishText: "<p>The Solar Eclipse prayer and the depiction of ingratitude toward spouses (Kufran al-Ashir):</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) narrated:</strong> \"During an eclipse, the Prophet led an extensive prayer. Asked why he stepped forward then drew back, he explained: 'I saw Paradise and reached for a cluster of grapes; had I plucked it, you would have eaten from it as long as the world endured! Then I was shown Hell, a sight more terrifying than any I had ever witnessed, and I saw that the majority of its inhabitants were women!'\"</li><li><strong>The Companions asked:</strong> \"'Why, O Messenger of Allah?' He replied: 'On account of their ingratitude (Kufr)!' They asked: 'Do they disbelieve in Allah?' He answered: 'They are ungrateful to their spouses and ungrateful for favors; if you treat one of them with kindness throughout a lifetime, then she encounters a single annoyance, she exclaims: I have never seen any good from you!'\"</li></ul>",
    summaryMessage: "Shohar ke ehsaanat ki qadr karna aur gusse mein saari bhalaiyon par paani na pherna azeem Islami tarbiyat hai.",
    summaryMessageEnglish: "Acknowledging a spouse's lifelong favors and refraining from ungrateful outbursts in anger preserves faith."
  },
  // 132
  {
    id: 132,
    chapterId: 88,
    narrator: "Hazrat Imran bin Husain (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Imran (may Allah be pleased with him):",
    urduText: "<p>Jahannam mein auraton ki aksariyat ki nabi ki gawahi:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Maine Jannat mein jhaank kar dekha toh uske aksar basne wale miskeen the; aur maine aag (Jahannam) mein dekha toh uske aksar rehne wale auratein theen!\"</li></ul>",
    englishText: "<p>Corroboration regarding the demographics of Paradise and Hell:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"I gazed into Paradise and observed that the majority of its dwellers were the poor; and I gazed into Hell and saw that the majority of its inmates were women!\"</li></ul>",
    summaryMessage: "Miskeeni aur tawazo' Jannat ki raah hai jabke na-shukri aur takabbur aag ka sabab banta hai.",
    summaryMessageEnglish: "Humility and spiritual poverty open the gates of Paradise, while arrogance and ingratitude lead to ruin."
  },
  // 133
  {
    id: 133,
    chapterId: 89,
    narrator: "Hazrat Abdullah bin Amr bin Al-Aas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Amr bin Al-`As (may Allah be pleased with them):",
    urduText: "<p>Biwi ke huqooq ko ibadat par qurban na karne ki taakeed-e-nabawi:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Abdullah! Kya mujhe khabar nahi mili ke tu din bhar roza rakhta hai aur raat bhar namaz padhta hai? Aisa mat kar! Roza rakh bhi aur chhod bhi; raat ko namaz padh bhi aur so bhi; kyunki tere jism ka tujh par haq hai, teri aankh ka tujh par haq hai, aur teri biwi ka bhi tujh par haq hai!\"</li></ul>",
    englishText: "<p>The Prophet counseling balance between spiritual devotion and spousal rights:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"O `Abdullah! Have I not been informed that you fast all day and pray all night? Do not do so! Fast on some days and break fast on others; stand in prayer and sleep; for your body has a right upon you, your eyes have a right upon you, and your wife has a right upon you!\"</li></ul>",
    summaryMessage: "Biwi ke jazbaati aur jismaani huqooq ada karna shariat ka ahem farz hai jise nafl ibadat ke naam par nazar-andaz nahi kiya ja sakta.",
    summaryMessageEnglish: "Fulfilling a wife's emotional and physical needs is a sacred duty that cannot be neglected for voluntary devotions."
  },
  // 134
  {
    id: 134,
    chapterId: 90,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Shohar aur biwi ki aapas ki zimmedariyon ka dohrana:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tum mein se har ek shakhs nigran hai aur har ek se uski riaaya ke baare mein pucha jayega: Mard apne ahl-o-ayaal ka nigran hai aur aurat apne shohar ke ghar ki nigran hai!\"</li></ul>",
    englishText: "<p>Reaffirming the mutual domestic stewardship of husband and wife:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"Every one of you is a shepherd and responsible for his charge: A man is a shepherd over his household and a woman is a shepherdess over her husband's home!\"</li></ul>",
    summaryMessage: "Ghar ko jannat-nazeer banana shohar aur biwi ki mushtaraka zimmedari hai.",
    summaryMessageEnglish: "Cultivating a tranquil, godly home is the shared sacred responsibility of both spouses."
  },
  // 135
  {
    id: 135,
    chapterId: 91,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Zainab ke paas shehad peene par Hazrat Aisha aur Hafsa ka qissa (Surah At-Tahreem ka sabab):</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) Hazrat Zainab bint Jahsh ke paas rukte aur shehad nosh farmate the. Maine aur Hafsa ne aapas mein faisla kiya ke hum mein se jiske paas bhi Nabi (ﷺ) tashreef laayein, woh kahe: 'Aap ke dahan-e-mubarak se Maghafeer (ek bad-boo-daar gond) ki boo aati hai, kya aapne Maghafeer khaya hai?' Jab Aap (ﷺ) ne yeh suna toh farmaya: 'Maine toh sirf Zainab ke paas shehad piya tha, ab main qasam khata hoon ke kabhi shehad nahi piyunga!' Tab Allah Ta'ala ne Surah At-Tahreem nazil farmayi: <em>'Ya ayyuhan-nabiyyu lima tuharrimu ma ahallallahu laka...' (Aye Nabi! Aap us cheez ko apne upar kyu haraam karte hain jo Allah ne aapke liye halal ki hai)</em>!\"</li></ul>",
    englishText: "<p>The honey incident and the context of Surat At-Tahrim:</p><ul><li><strong>`Aisha (may Allah be pleased with her) narrated:</strong> \"The Prophet (ﷺ) used to linger with Zainab bint Jahsh partaking of honey. Hafsa and I agreed that whichever of us he visited next would say: 'I detect the pungent odor of Maghafir (a strong-smelling resin); have you consumed Maghafir?' He replied: 'I merely drank honey with Zainab; by Allah, I shall never taste it again!' Thereupon Allah revealed Surat At-Tahrim: <em>'O Prophet! Why do you prohibit that which Allah has made lawful to you...'</em> (Quran 66:1)!\"</li></ul>",
    summaryMessage: "Allah Ta'ala ne apne Rasool (ﷺ) ko halal cheezon ko apne par haraam karne se mana farma kar ummat ko aasaani ata farmayi.",
    summaryMessageEnglish: "Surat At-Tahrim established that believers must not prohibit lawful bounties upon themselves."
  },
  // 136
  {
    id: 136,
    chapterId: 92,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Ilaa (ek maheene tak biwiyon se alag rehne ki qasam) aur bala-khaane mein qayam:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne apni azwaaj se ek maheene tak alag rehne ki qasam (Ilaa) khayi aur unka paanv moch kha gaya tha. Aap (ﷺ) ne bala-khaane (mashrooba) mein qayam farmaya. Untis (29) din baad Aap neeche tashreef laaye toh Sahaba ne arz kiya: 'Ya Rasoolullah! Aapne toh ek maheene ki qasam khayi thi?' Aap (ﷺ) ne farmaya: 'Yeh maheena untis (29) din ka hai!'\"</li></ul>",
    englishText: "<p>The Prophet's month-long separation (Ila`) in an upper room and lunar calculation:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) vowed to stay away from his wives for a month and had dislocated his foot, residing in an upper chamber. On the twenty-ninth day he descended. When asked regarding the month's duration, he clarified: 'This month is twenty-nine days!'\"</li></ul>",
    summaryMessage: "Gharelu ikhtilaaf ke waqt qasam ki muddat poori karna aur narmi ke sath masla hal karna sunnat hai.",
    summaryMessageEnglish: "Fulfilling vows accurately and using temporary disengagement to restore domestic tranquility aligns with the Sunnah."
  },
  // 137
  {
    id: 137,
    chapterId: 92,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Azwaaj-e-Mutahharat ke rone ka manzar aur Hazrat Umar ka bala-khaane mein tashreef le jaana:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Ek subah humne dekha ke Nabi Kareem (ﷺ) ki azwaaj ro rahi theen aur unke khandan ke log unke paas baithe the. Main masjid gaya toh dekha ke log ghamgeen the aur keh rahe the ke Nabi (ﷺ) ne apni biwiyon ko talaq de di hai. Tab Hazrat Umar aaye aur bala-khaane par chadhe jahan Ghulam Rabah pehra de raha tha. Umar ne Nabi (ﷺ) se pucha: 'Ya Rasoolullah! Kya aapne apni azwaaj ko talaq de di?' Aap (ﷺ) ne farmaya: 'Nahi!' Umar ne Allahu Akbar ka naara lagaya aur logon ko khush-khabri di ke talaq nahi hui balke sirf azeem tarbiyat ke liye alahdagi hai!\"</li></ul>",
    englishText: "<p>`Umar verifying that the Prophet had not divorced his wives during the month of Ila`:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) related:</strong> \"One morning the Prophet's wives were weeping and rumors spread in the mosque that he had divorced them. `Umar climbed to the Prophet's upper chamber and asked: 'Have you divorced your wives, O Messenger of Allah?' The Prophet (ﷺ) answered: 'No!' `Umar cried out: 'Allahu Akbar!' and descended joyously dispelling the rumor!\"</li></ul>",
    summaryMessage: "Afwahon par yaqeen karne ke bajaye tehqeeq karna aur sachhai ko aashkara karna laazmi hai.",
    summaryMessageEnglish: "Investigating rumors directly at the source dispels falsehood and restores public and domestic peace."
  },
  // 138
  {
    id: 138,
    chapterId: 93,
    narrator: "Hazrat Abdullah bin Zam'ah (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Zam`a (may Allah be pleased with him):",
    urduText: "<p>Biwi par zulm karne aur usey ghulaam ki tarah peetne ki sakht mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tum mein se koi shakhs apni biwi ko ghulaam ki tarah kode na maare (sakht maar-peet na kare), phir din ke aakhir mein uske sath hambastari karne lage (yeh kitni sharam-naak aur mutanffar baat hai)!\"</li></ul>",
    englishText: "<p>The severe prohibition against brutalizing or flogging one's wife:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"None of you should flog his wife as he flogs a slave, and then at the end of the day lie with her in intimacy!\"</li></ul>",
    summaryMessage: "Gharelu tashaddud (violence) shariat-e-Islami mein nihayat qabeeh aur na-pasandeeda amal hai; biwi ke sath izzat aur narmi farz hai.",
    summaryMessageEnglish: "Domestic abuse is severely condemned; a husband must treat his wife with dignity, tenderness, and mutual respect."
  },
  // 139
  {
    id: 139,
    chapterId: 94,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Baalon mein masnooi baal (wig/false hair) jodne par laanat ka hukum:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Ek Ansari aurat ne apni beti ka nikah kiya. Ladki beemar hui aur uske sar ke baal jhad gaye. Walida ne Nabi Kareem (ﷺ) se arz kiya: 'Uska shohar chahta hai ke main uske sar mein doosre masnooi baal jod doon (wasl kar doon)?' Nabi Kareem (ﷺ) ne farmaya: 'Allah Ta'ala ne baal jodne wali (wasilah) aur judwane wali (mustawsilah) dono par laanat farmayi hai (dhoke aur qudrati banawat badalne ki wajah se)!'\"</li></ul>",
    englishText: "<p>The prohibition against adding false hair (Wasl) for deceptive beautification:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"An Ansari woman married her daughter whose hair fell out due to illness. She asked: 'Her husband suggests that I attach false hair to her head?' The Prophet (ﷺ) responded: 'Allah has cursed the woman who adds false hair and the one who has it added!'\"</li></ul>",
    summaryMessage: "Dhoka-dahi aur qudrat ki banawat mein na-jaiz tabdeeli se bachna har musalman par lazim hai.",
    summaryMessageEnglish: "Deceptive alterations of natural appearance through artificial hair extensions are strictly prohibited."
  },
  // 140
  {
    id: 140,
    chapterId: 95,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    urduText: "<p>Surah An-Nisa ki aayat 128 (Sulh/Samjhota) ki tafseer aur Hazrat Sauda ka apni baari Hazrat Aisha ko dena:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Allah Ta'ala ke farmaan: <em>'Wa in imra'atun khaafat min ba'liha nushoozan aw i'raadan...' (Aur agar kisi aurat ko apne shohar ki taraf se be-rukhi ya be-raghbati ka andesha ho)</em> (Surah An-Nisa: 128) se murad yeh hai ke shohar biwi ki kahoalati umr ya be-raghbati ki wajah se usey talaq dena chahe, toh aurat kahe: 'Tum mujhe nikah mein rakho, chahe mujhe baari na do ya mera mahr kam kar do.' Chunanche Hazrat Sauda (رضي الله عنها) ne jab dekha ke woh buzurg ho chuki hain toh unhone apni baari Hazrat Aisha ko heba kar di taake woh Nabi (ﷺ) ke nikah mein baaqi rahein!\"</li></ul>",
    englishText: "<p>Exegesis of Surat An-Nisa 4:128 regarding amicable spousal compromise and Sauda gifting her turn:</p><ul><li><strong>`Aisha (may Allah be pleased with her) explained:</strong> \"Regarding the verse: <em>'If a woman fears ill-treatment or desertion from her husband...'</em> (Quran 4:128): It addresses a situation where a husband contemplates divorce due to diminishing attraction, and the wife proposes: 'Retain me in marriage while relinquishing my allotted turn.' Thus did Sauda bint Zam`a gift her night to `Aisha to remain honored as the Prophet's wife!\"</li></ul>",
    summaryMessage: "Ghar ko tootne se bachane ke liye aapas mein samjhota (sulh) karna shariat mein behtareen aur qabil-e-tareef amal hai.",
    summaryMessageEnglish: "Making mutually agreeable marital compromises to preserve household stability reflects profound wisdom."
  },
  // 141
  {
    id: 141,
    chapterId: 96,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir (may Allah be pleased with him):",
    urduText: "<p>Ahd-e-Risalat mein Azl (coitus interruptus) karne ka jawaz:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Hum Rasoolullah (ﷺ) ke mubarak zamane mein Azl (hambastari ke waqt inzal bahar) kiya karte the!\"</li></ul>",
    englishText: "<p>The practice of coitus interruptus (Azl) during the prophetic era:</p><ul><li><strong>Jabir (may Allah be pleased with him) stated:</strong> \"We used to practice coitus interruptus (Azl) during the lifetime of Allah's Messenger (ﷺ)!\"</li></ul>",
    summaryMessage: "Shariat mein ba-ham razamandi se azl (mani bahar kharij karna) jaiz hai.",
    summaryMessageEnglish: "Coitus interruptus for birth spacing with mutual consent is legally permissible in Islam."
  },
  // 142
  {
    id: 142,
    chapterId: 96,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir (may Allah be pleased with him):",
    urduText: "<p>Nuzool-e-Quran ke dauran Azl par koi mumaana'at na aana:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Hum Azl kiya karte the jabke Quran Majeed nazil ho raha tha; agar yeh cheez haraam hoti toh Quran Majeed humein is se zaroor rokk deta!\"</li></ul>",
    englishText: "<p>Absence of Quranic prohibition confirming the permissibility of Azl:</p><ul><li><strong>Jabir (may Allah be pleased with him) reported:</strong> \"We used to practice coitus interruptus while the Quran was being revealed; had it been unlawful, the Quran would surely have forbidden it!\"</li></ul>",
    summaryMessage: "Nuzool-e-wahi ke dauran kisi amal par taqreer (khamoshi) uske jawaz ki daleel hoti hai.",
    summaryMessageEnglish: "Silent tacit approval during the era of revelation confirms the permissibility of a practice."
  },
  // 143
  {
    id: 143,
    chapterId: 96,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Sa`id Al-Khudri (may Allah be pleased with him):",
    urduText: "<p>Azl ke baare mein sawaal aur taqdeer-e-ilahi ka hatmi faisla:</p><ul><li><strong>Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) ne farmaya:</strong> \"Humne Rasoolullah (ﷺ) se Azl ke baare mein daryaft kiya toh Aap (ﷺ) ne farmaya: 'Kya tum waqai aisa karte ho? Qiyamat tak jis jaan ne paida hona hai woh zaroor paida hokar rahegi (chahe tum azl karo ya na karo)!'\"</li></ul>",
    englishText: "<p>The Prophet addressing Azl and affirming the certainty of divine decree:</p><ul><li><strong>Abu Sa`id Al-Khudri (may Allah be pleased with him) reported:</strong> \"We asked the Prophet (ﷺ) about Azl; he responded: 'Do you really do that? Every single soul destined to exist until the Day of Resurrection will certainly come into being!'\"</li></ul>",
    summaryMessage: "Tadbeer apni jagah hai lekin paidaish aur zindagi ka faisla sirf Allah ke qabzay mein hai.",
    summaryMessageEnglish: "Human precautions operate within divine destiny; every decreed soul will inevitably come into existence."
  },
  // 144
  {
    id: 144,
    chapterId: 97,
    narrator: "Hazrat Al-Qasim bin Muhammad (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated al-Qasim (may Allah be pleased with him):",
    urduText: "<p>Safar ke waqt qura-andazi karna aur Hazrat Aisha wa Hafsa ka oont badalna:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) jab safar ka irada farmate toh apni azwaaj ke darmiyan qura-andazi (lottery) farmate. Ek safar mein Hazrat Aisha aur Hazrat Hafsa ka qura nikla. Raat ko Nabi (ﷺ) Hazrat Aisha ke oont ke sath chalte aur baatein karte the. Hafsa ne Aisha se kaha: 'Kyu na aaj raat tum mere oont par sawaar ho aur main tumhare oont par sawaar hoon taake hum ek doosre ka manzar dekhein?' Chunanche Nabi (ﷺ) Aisha ke oont ke paas aaye jahan Hafsa theen aur unke sath chale. Aisha ko jab ghaflat ka ehsaas hua toh unhone apne pair Izkhar ghaas mein daal diye aur dua maangne lageen: 'Aye Allah! Kisi bichhoo ya saanp ko bhej jo mujhe kaat le, main Aap (ﷺ) se kuch kehne ki jurrat nahi kar sakti!'\"</li></ul>",
    englishText: "<p>Casting lots before travel and the camel exchange between `Aisha and Hafsa:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"Whenever the Prophet (ﷺ) intended to travel, he cast lots among his wives. On one journey, the lot fell on `Aisha and Hafsa. At night the Prophet rode alongside `Aisha conversing with her. Hafsa proposed switching camels to enjoy a different perspective. The Prophet approached `Aisha's usual camel and rode with Hafsa. Realizing her self-inflicted predicament, `Aisha put her feet into wild rue asking Allah's pardon for her innocent jealousy!\"</li></ul>",
    summaryMessage: "Azwaaj ke darmiyan qura-andazi adl-o-insaaf ka behtareen tareeqa hai aur fitri rashk-o-mohabbat insani taqaza hai.",
    summaryMessageEnglish: "Casting lots ensures impartiality among co-wives, while affectionate human jealousy is met with gentle forbearance."
  },
  // 145
  {
    id: 145,
    chapterId: 98,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Sauda bint Zam'ah ka apni baari Hazrat Aisha ko heba kar dena:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Hazrat Sauda bint Zam'ah (رضي الله عنها) ne apni baari ka din mujhe heba kar diya tha, is liye Nabi Kareem (ﷺ) meri baari aur Sauda ki baari dono din mere paas qayam farmate the!\"</li></ul>",
    englishText: "<p>Sauda bint Zam`a gifting her allotted turn to `Aisha:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Sauda bint Zam`a surrendered her turn to me, so the Prophet (ﷺ) used to spend both my day and Sauda's day with me!\"</li></ul>",
    summaryMessage: "Biwi apni khushi aur razamandi se apni baari doosri sautan ko heba kar sakti hai.",
    summaryMessageEnglish: "A co-wife may willingly gift her assigned turn to another spouse with mutual approval."
  }
];

// Write out to scripts/b67-data-part4.mjs
const fileContent = `// Book 67 Part 4 Data (Hadiths 106-145)
export const b67Part4Hadiths = ${JSON.stringify(part4Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b67-data-part4.mjs', fileContent, 'utf8');
console.log('Successfully written b67-data-part4.mjs with', part4Hadiths.length, 'hadiths');

