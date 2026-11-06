// scripts/generate-b67-part2.mjs
// Book 67: Wedlock, Marriage (Kitab an-Nikah)
// Part 2: Hadiths 36-70

import fs from 'fs';

const part2Hadiths = [
  // 36
  {
    id: 36,
    chapterId: 20,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    urduText: "<p>Surah An-Nisa ki aayat ke tanazur mein yateem ladkiyon ke huqooq aur chaar auraton tak mehdood karne ka hukum:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Allah Ta'ala ke farmaan: <em>'Wa in khiftum alla tuqsitoo...'</em> ke mutabiq yeh aayat us yateem ladki ke baare mein nazil hui jo kisi sarparast ki nigraani mein ho aur woh uske maal ki wajah se us se nikah karna chahe magar usey poora mahr na de aur na uske sath insaaf kare; is liye Allah ne unhein aisi auraton se nikah se rok diya jab tak ke woh insaaf na karein aur doosri chaar auraton tak nikah ki ijazat di!\"</li></ul>",
    englishText: "<p>Contextualizing orphan protection and the restriction to four wives under Surat An-Nisa:</p><ul><li><strong>`Aisha (may Allah be pleased with her) stated:</strong> \"Regarding the verse: <em>'And if you fear that you cannot treat the orphan girls justly...'</em> (Quran 4:3): It concerned an orphan girl under a guardian's custody whose wealth tempted him to marry her without granting her fair dowry or equitable treatment; Allah therefore forbade them such marriages unless they practiced absolute equity, permitting other women up to four!\"</li></ul>",
    summaryMessage: "Islam ne auraton ke mahr aur huqooq ki hifazat farmayi aur zulm-o-zillat ka darwaza hamesha ke liye band kiya.",
    summaryMessageEnglish: "Islam firmly secured women's bridal entitlements, outlawing economic exploitation of orphan wards."
  },
  // 37
  {
    id: 37,
    chapterId: 21,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Raza'at (doodh peene) se mehram banne ka sharai asool:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rasoolullah (ﷺ) mere paas tashreef farma the ke maine kisi mard ki aawaz suni jo Hazrat Hafsa (رضي الله عنها) ke ghar dakhil hone ki ijazat maang raha tha. Maine arz kiya: 'Ya Rasoolullah! Ek shakhs aapke ghar aane ki ijazat mangta hai.' Nabi Kareem (ﷺ) ne farmaya: 'Mera khayal hai ke woh falaan shakhs (Hafsa ka raza'i chacha) hai.' Maine pucha: 'Agar falaan (mera raza'i chacha) zinda hota toh kya woh mere paas dakhil ho sakta tha?' Aap (ﷺ) ne farmaya: 'Haan! Raza'at (doodh pilana) un tamaam rishton ko haraam aur mehram bana deta hai jinhein nasab haraam karta hai!'\"</li></ul>",
    englishText: "<p>Establishing that foster suckling mirrors biological consanguinity in creating mahram ties:</p><ul><li><strong>`Aisha (may Allah be pleased with her) narrated:</strong> \"While the Prophet (ﷺ) was with me, I heard a man asking permission to enter Hafsa's residence. I said: 'O Messenger of Allah! A man seeks entry into your house.' The Prophet (ﷺ) remarked: 'I reckon he is such-and-such (Hafsa's foster uncle).' I asked: 'If my own foster uncle were alive, could he enter upon me?' The Prophet (ﷺ) affirmed: 'Yes! Foster suckling establishes prohibitions identical to biological blood descent!'\"</li></ul>",
    summaryMessage: "Raza'at se wahi rishte haraam hote hain jo nasabi rishton se haraam hote hain.",
    summaryMessageEnglish: "Foster milk-kinship mirrors biological lineage in establishing marital prohibitions and mahram relations."
  },
  // 38
  {
    id: 38,
    chapterId: 21,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Hazrat Hamza ki sahebzadi se nikah ki mumaana'at aur raza'i bhatiji hone ka bayaan:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) se arz kiya gaya: 'Kya aap Hazrat Hamza (رضي الله عنه) ki beti se nikah nahi farmayenge?' Rasoolullah (ﷺ) ne farmaya: 'Woh mere liye halal nahi hain; kyunki woh mere raza'i bhai ki beti (raza'i bhatiji) hain, aur raza'at se wahi rishte haraam hote hain jo nasab se haraam hote hain!'\"</li></ul>",
    englishText: "<p>The prohibition of marrying the daughter of Hamza due to foster sibling relationship:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) reported:</strong> \"The Prophet (ﷺ) was asked: 'Will you not marry the daughter of Hamza?' He answered: 'She is not lawful for me to marry; she is the daughter of my foster brother (Hamza), and suckling makes unlawful whatever blood lineage makes unlawful!'\"</li></ul>",
    summaryMessage: "Raza'i bhai ki beti (bhatiji) se nikah karna qatai taur par haraam hai.",
    summaryMessageEnglish: "Marrying the daughter of a foster brother is strictly impermissible, identical to a biological niece."
  },
  // 39
  {
    id: 39,
    chapterId: 21,
    narrator: "Ummul Momineen Hazrat Umme Habiba (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Um Habiba (may Allah be pleased with her):",
    urduText: "<p>Do sagi behnon ko ek hi waqt mein nikah mein jama karne ki hurmat:</p><ul><li><strong>Hazrat Umme Habiba (رضي الله عنها) ne farmaya:</strong> \"Maine arz kiya: 'Ya Rasoolullah! Meri behen (Abu Sufyan ki beti Izza) se nikah farma lijiye!' Aap (ﷺ) ne farmaya: 'Kya tum yeh pasand karogi (ke tumhari behen tumhari sautan bane)?' Maine arz kiya: 'Aap mere akele ke toh nahi hain, aur main chahti hoon ke meri behen mere sath is khair mein shareek ho.' Aap (ﷺ) ne farmaya: 'Woh mere liye halal nahi hai (kyunki do behnon ko ek waqt mein jama karna haraam hai)!'\"</li><li><strong>Hazrat Umme Habiba ne mazeed arz kiya:</strong> \"Humein khabar mili hai ke aap Durrah bint Abi Salama se nikah ka irada rakhte hain?' Aap (ﷺ) ne farmaya: 'Agar woh meri rabeeba (parwarish-karda sauteli beti) na bhi hoti tab bhi halal na hoti, kyunki uske walid Abu Salama mere raza'i bhai the; pas tum log apni betiyan aur behnein mere samne pesh na kiya karo!'\"</li></ul>",
    englishText: "<p>The prohibition of combining two sisters in marriage and the inviolability of foster ties:</p><ul><li><strong>Umm Habiba (may Allah be pleased with her) related:</strong> \"I said: 'O Messenger of Allah, marry my sister, the daughter of Abu Sufyan!' He asked: 'Would you truly desire that (having your sister as a co-wife)?' I said: 'I am not your only wife, and I love that my sister should share this blessing with me.' He replied: 'She is not lawful for me to marry (as combining two sisters is forbidden)!'\"</li><li><strong>Umm Habiba continued:</strong> \"I added: 'We heard you intend to marry Durrah bint Abi Salama.' He stated: 'Even if she were not my stepdaughter raised in my house, she would be unlawful for me, for her father Abu Salama was my foster brother; therefore, never propose your sisters or your daughters to me!'\"</li></ul>",
    summaryMessage: "Do behnon ya aurat aur uski sauteli beti ko ek nikah mein jama karna haraam-e-qatai hai.",
    summaryMessageEnglish: "Combining two sisters simultaneously or marrying a foster brother's daughter is decisively forbidden in Islam."
  },
  // 40
  {
    id: 40,
    chapterId: 22,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Raza'at ka shuba door karna aur doodh pilane ke doran-e-bhook hone ki shart:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) mere paas tashreef laaye jabke mere paas ek mard baitha hua tha. Aap ke chehra-e-aqdas par sakht na-gawari ke aasaar zaahir hue. Maine arz kiya: 'Ya Rasoolullah! Yeh mera raza'i bhai hai.' Aap (ﷺ) ne farmaya: 'Ghor kar liya karo ke tumhare raza'i bhai koun hain! Kyunki motabar raza'at wahi hai jo doodh chhudane ki umr se pehle bhook door karne ke liye doodh peene se saabit ho!'\"</li></ul>",
    englishText: "<p>Verifying legitimate foster relationships established through infant suckling:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"The Prophet (ﷺ) entered upon me while a man was seated in my room, and displeasure was apparent on his countenance. I said: 'O Messenger of Allah! He is my foster brother.' The Prophet (ﷺ) cautioned: 'Scrutinize thoroughly who your foster brothers are! For authentic foster suckling is that which satisfies infant hunger during the weaning period!'\"</li></ul>",
    summaryMessage: "Raza'at wahi motabar hoti hai jo bachpan mein do saal ke andar doodh peene se saabit ho.",
    summaryMessageEnglish: "Valid legal foster kinship is established strictly during infancy within the first two years of life."
  },
  // 41
  {
    id: 41,
    chapterId: 23,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    urduText: "<p>Laban-ul-Fahl (doodh pilane wali ke shohar) ke bhai ka mehram hona:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Aflah (Abu Al-Qu'ais ke bhai, jo mere raza'i chacha the) parde ka hukm nazil hone ke baad mere paas aane ki ijazat maangne lage. Maine unhein ijazat na di. Jab Rasoolullah (ﷺ) tashreef laaye toh maine zikr kiya. Aap (ﷺ) ne farmaya: 'Usey aane ki ijazat de do kyunki woh tumhara chacha hai!' Maine kaha: 'Mujhe toh aurat ne doodh pilaya tha, mard ne nahi.' Aap (ﷺ) ne farmaya: 'Tumhare hath khaak-aalood hon! Woh tumhare chacha hain, pas unhein dakhil hone do!'\"</li></ul>",
    englishText: "<p>Laban al-Fahl: The husband of the nursing mother establishing paternal uncle foster status:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"Aflah, the brother of Abu Al-Qu'ais (her foster uncle), sought permission to visit her after the verse of Hijab was revealed. She denied him entry. When the Prophet (ﷺ) returned, she mentioned it; he said: 'Permit him, for he is your uncle!' She asked: 'The woman suckled me, not the man.' The Prophet (ﷺ) replied: 'May your hands be dusted! He is indeed your paternal uncle through milk, so let him enter!'\"</li></ul>",
    summaryMessage: "Raza'i maa ke shohar ke rishtedaar (chacha, phuphi) bhi raza'at ki roo se mehram shumar hote hain.",
    summaryMessageEnglish: "The relatives of the nursing mother's husband acquire mahram status through foster paternity (Laban al-Fahl)."
  },
  // 42
  {
    id: 42,
    chapterId: 24,
    narrator: "Hazrat Uqbah bin Al-Harith (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Uqba bin Al-Harith (may Allah be pleased with him):",
    urduText: "<p>Ek aurat ki raza'at ki gawahi par nikah todne ka waqia:</p><ul><li><strong>Hazrat Uqbah (رضي الله عنه) ne farmaya:</strong> \"Maine (Abu Ihab ki beti se) nikah kiya. Phir ek sia-faam aurat aayi aur boli: 'Maine tum dono ko doodh pilaya hai!' Main foran Rasoolullah (ﷺ) ki khidmat mein haazir hua aur arz kiya: 'Ya Rasoolullah! Maine falaan se nikah kiya, phir ek aurat aakar daawa karne lagi ke usne hum dono ko doodh pilaya hai, halanke woh jhooti hai!' Rasoolullah (ﷺ) ne farmaya: 'Tum us aurat ko apne nikah mein kaise rakh sakte ho jabke yeh baat keh di gayi hai?' Chunanche Hazrat Uqbah ne usey fauran talaq de di aur usne doosre mard se nikah kiya!\"</li></ul>",
    englishText: "<p>Dissolving marriage upon the single testimony of a nursing woman:</p><ul><li><strong>`Uqba bin Al-Harith (may Allah be pleased with him) reported:</strong> \"I married the daughter of Abu Ihab. A dark-complexioned woman came asserting: 'I suckled both of you!' I came to Allah's Messenger (ﷺ) saying: 'She claims she suckled both of us, yet she is lying!' The Prophet (ﷺ) remarked: 'How can you remain married to her when that claim has been openly proclaimed?' `Uqba immediately divorced her and she subsequently wed another!\"</li></ul>",
    summaryMessage: "Raza'at ke shuba aur gawahi par ehtiyaat barat kar alahdagi ikhtiyar karna deen ki salamati hai.",
    summaryMessageEnglish: "Exercising piety and dissolving doubt-laden marriages upon testimony of common nursing preserves religious sanctity."
  },
  // 43
  {
    id: 43,
    chapterId: 25,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn 'Abbas (may Allah be pleased with them):",
    urduText: "<p>Nasab aur musaharat (sasurali rishton) se haraam hone wali auraton ki fehrist:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Saat (7) auratein nasab (khoon ke rishte) ki wajah se haraam hain aur saat (7) auratein musaharat (nikah wa sasurali rishte) ki wajah se haraam hain! Phir unhone Surah An-Nisa ki aayat tilawat farmayi: <em>'Hurrimat alaykum ummahatukum wa banatukum wa akhawatukum...' (Tum par haraam ki gayi hain tumhari maayein, tumhari betiyan, tumhari behnein, phoopiyan, khalaayein, bhatijiyan aur bhanjiyan...)</em> (Surah An-Nisa: 23).\"</li></ul>",
    englishText: "<p>The comprehensive enumeration of fourteen prohibited categories in blood and marital affinity:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) expounded:</strong> \"Seven categories of women are permanently forbidden for marriage through blood descent, and seven through marital affinity! He then recited: <em>'Forbidden to you are your mothers, your daughters, your sisters, your paternal aunts, your maternal aunts, your brother's daughters, and your sister's daughters...'</em> (Quran 4:23).\"</li></ul>",
    summaryMessage: "Allah Ta'ala ne mehram rishton ki hurmat ko nihayat wazeh aur qatai qaraar diya hai.",
    summaryMessageEnglish: "Divine law established explicit, unalterable prohibitions defining incestuous ties and mahram sanctity."
  },
  // 44
  {
    id: 44,
    chapterId: 27,
    narrator: "Ummul Momineen Hazrat Umme Habiba (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Um Habiba (may Allah be pleased with her):",
    urduText: "<p>Do behnon ko jama karne ki hurmat par Rasoolullah (ﷺ) ka qatai irshad:</p><ul><li><strong>Hazrat Umme Habiba (رضي الله عنها) ne farmaya:</strong> \"Maine arz kiya: 'Ya Rasoolullah! Kya aap meri behen (Bint Abi Sufyan) se nikah farmayenge?' Aap (ﷺ) ne farmaya: 'Woh mere liye kisi soorat halal nahi hai kyunki woh tumhari behen hai aur do behnon ko ek waqt mein jama karna shariat mein qatai haraam hai!'\"</li></ul>",
    englishText: "<p>Reaffirming the strict prohibition against wedding two sisters simultaneously:</p><ul><li><strong>Umm Habiba (may Allah be pleased with her) narrated:</strong> \"I asked: 'O Messenger of Allah, would you wed my sister?' He proclaimed: 'She is completely unlawful for me, for she is your sister, and combining two sisters under one man is absolutely forbidden in divine law!'\"</li></ul>",
    summaryMessage: "Do behnon ko ek hi waqt mein ek shakhs ke nikah mein jama karna ba-ittefaq-e-ummat haraam hai.",
    summaryMessageEnglish: "Uniting two biological sisters simultaneously under one husband is universally forbidden by consensus."
  },
  // 45
  {
    id: 45,
    chapterId: 26,
    narrator: "Ummul Momineen Hazrat Umme Habiba (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Um Habiba (may Allah be pleased with her):",
    urduText: "<p>Rabeeba (parwarish-karda sauteli beti) ki hurmat ka bayaan:</p><ul><li><strong>Hazrat Umme Habiba ne farmaya:</strong> \"Maine pucha: 'Log kehte hain ke aap Durrah bint Abi Salama se nikah ka irada rakhte hain?' Nabi (ﷺ) ne farmaya: 'Kaisi baat karti ho! Woh meri biwi Umme Salama ki beti (meri rabeeba) hai, agar main Umme Salama se nikah na bhi karta tab bhi woh mere raza'i bhai ki beti hone ki wajah se haraam thi!'\"</li></ul>",
    englishText: "<p>The dual prohibition concerning stepdaughters and foster nieces:</p><ul><li><strong>Umm Habiba reported:</strong> \"I mentioned rumors regarding marriage to Durrah bint Abi Salama; the Prophet (ﷺ) clarified: 'She is the daughter of my wife Umm Salama raised in my household, and even were she not my stepdaughter, she is unlawful as the daughter of my foster brother Abu Salama!'\"</li></ul>",
    summaryMessage: "Sauteli beti (rabeeba) jiski maa se sohbat ho chuki ho hamesha ke liye haraam ho jaati hai.",
    summaryMessageEnglish: "A stepdaughter whose biological mother has consummated marriage with the stepfather is permanently forbidden."
  },
  // 46
  {
    id: 46,
    chapterId: 27,
    narrator: "Ummul Momineen Hazrat Umme Habiba (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Um Habiba (may Allah be pleased with her):",
    urduText: "<p>Do behnon aur raza'i bhatijiyon ko pesh na karne ki hidayat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tum apni behnon aur apni betiyon ko mere samne nikah ke liye pesh mat kiya karo (kyunki hurmat-e-musaharat aur raza'at ki wajah se woh halal nahi hain)!\"</li></ul>",
    englishText: "<p>Admonition against proposing prohibited relatives:</p><ul><li><strong>Allah's Messenger (ﷺ) commanded:</strong> \"Do not present your sisters nor your daughters to me for marriage (for they are rendered unlawful through marital affinity and foster suckling)!\"</li></ul>",
    summaryMessage: "Sharai hudood aur mehram rishton ke ehtiram ka dars nabawi muashirat ka ahem hissa hai.",
    summaryMessageEnglish: "Respecting marital boundaries and prohibited relations is foundational to Islamic domestic ethics."
  },
  // 47
  {
    id: 47,
    chapterId: 28,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Aurat aur uski phuphi ya khala ko ek nikah mein jama karne ki mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kisi aurat aur uski phuphi ko ek nikah mein jama na kiya jaye, aur na kisi aurat aur uski khala ko ek nikah mein jama kiya jaye!\"</li></ul>",
    englishText: "<p>The prohibition against combining a woman and her paternal or maternal aunt in marriage:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"A woman and her paternal aunt shall not be married to the same man simultaneously, nor shall a woman and her maternal aunt be married to the same man simultaneously!\"</li></ul>",
    summaryMessage: "Aurat aur uski phuphi ya khala ko ek nikah mein jama karna qata'a-e-rehmi (rishte todne) ka sabab banta hai, is liye haraam hai.",
    summaryMessageEnglish: "Marrying a woman alongside her paternal or maternal aunt causes familial discord and is strictly prohibited."
  },
  // 48
  {
    id: 48,
    chapterId: 28,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Phuphi aur khala ko jama karne ki hurmat ki tousee':</p><ul><li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne mana farmaya ke kisi aurat ko uski phuphi ya uski khala ke sath jama kiya jaye. Imam Zuhri farmate hain ke yahi hukum biwi ke baap ki phuphi aur maa ki khala ke baare mein bhi laagu hota hai!\"</li></ul>",
    englishText: "<p>Corroboration extending prohibition to great-aunts:</p><ul><li><strong>Abu Huraira (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) forbade combining a woman with her paternal aunt or maternal aunt. Imam Az-Zuhri added: The same ruling extends to the paternal aunt of her father and the maternal aunt of her mother!\"</li></ul>",
    summaryMessage: "Khandani qarabt-daari aur rishton ki hifazat Islam ke nikah ke usoolon ka mehwari nuqta hai.",
    summaryMessageEnglish: "Protecting kinship ties and harmonious family bonds remains central to Islamic marital jurisprudence."
  },
  // 49
  {
    id: 49,
    chapterId: 30,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Shighar (badle ke nikah jismein mahr na ho) ki sakht mumaana'at:</p><ul><li><strong>Hazrat Abdullah bin Umar (رضي الله عنهما) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne 'Shighar' se sakhti se mana farmaya. Shighar yeh hai ke ek shakhs apni beti ka nikah doosre shakhs se is shart par kar de ke doosra apni beti ka nikah is se karega, aur dono ke darmiyan koi Mahr na ho!\"</li></ul>",
    englishText: "<p>The strict prohibition of Nikah ash-Shighar (reciprocal marriage without Mahr):</p><ul><li><strong>Ibn `Umar (may Allah be pleased with them) reported:</strong> \"Allah's Messenger (ﷺ) prohibited Ash-Shighar: where a man gives his daughter in marriage to another on condition that the other marries his daughter to him, with no bridal dowry paid between them!\"</li></ul>",
    summaryMessage: "Aurat ko tijarati samaan ki tarah aapas mein badalna aur mahr se mehroom karna jahiliyat ka tareeqa hai jo Islam mein baatil hai.",
    summaryMessageEnglish: "Trading female dependents without independent dowries is a pre-Islamic injustice abolished by Islam."
  },
  // 50
  {
    id: 50,
    chapterId: 37,
    narrator: "Hazrat Urwah bin Az-Zubair apne walid se riwayat karte hain:",
    narratorEnglish: "Narrated Hisham's father (may Allah be pleased with them):",
    urduText: "<p>Hazrat Khaula bint Hakeem ka khud ko pesh karna aur Hazrat Aisha ka rashk:</p><ul><li><strong>Hazrat Urwah ne farmaya:</strong> \"Hazrat Khaula bint Hakeem (رضي الله عنها) un khawateen mein se theen jinhone apna nafs Nabi Kareem (ﷺ) ke liye heba (pesh) kiya tha. Hazrat Aisha ne (ghairat-e-fitria ke tehat) kaha: 'Kya aurat ko sharam nahi aati ke woh khud ko kisi mard ke samne pesh kare?' Lekin jab aayat nazil hui: <em>'Turjee man tashaau minhunna wa tu'wee ilayka man tashaau...' (Aap apni azwaaj mein se jise chahein peeche rakhein aur jise chahein apne paas jagah dein)</em> (Surah Al-Ahzab: 51), toh Hazrat Aisha ne farmaya: 'Khuda ki qasam! Main dekhti hoon ke aapka Rab aapki khwahish ko poora karne mein kitni jaldi farmata hai!'\"</li></ul>",
    englishText: "<p>Khaula bint Hakim offering herself to the Prophet and Aisha's human reaction:</p><ul><li><strong>Urwa narrated:</strong> \"Khaula bint Hakim was among the women who offered themselves in marriage to the Prophet (ﷺ). `Aisha remarked: 'Does not a woman feel bashful offering herself to a man?' Yet when Allah revealed: <em>'You may defer whom you will of them and take to yourself whom you will...'</em> (Quran 33:51), `Aisha exclaimed: 'By Allah, I see that your Lord hastens to fulfill your wishes!'\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ke liye khusoosi ahkaam aur Azwaaj-e-Mutahharat ke dilon mein Aap ki mohabbat ka azeem maqam tha.",
    summaryMessageEnglish: "The Prophet enjoyed unique divine dispensations, and his wives revered him with profound devotion."
  },
  // 51
  {
    id: 51,
    chapterId: 31,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Ehram ki haalat mein nikah ke baare mein Hazrat Ibn Abbas ki riwayat:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Hazrat Maimoona (رضي الله عنها) se nikah farmaya jabke Aap (ﷺ) ehram ki haalat mein the (agarche Hazrat Maimoona aur deegar Sahaba ne wazahat ki ke nikah halaal hone ke baad hua tha).\"</li></ul>",
    englishText: "<p>Ibn `Abbas's narration regarding marriage while in the state of Ihram:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) stated:</strong> \"The Prophet (ﷺ) married Maimuna while he was in the state of Ihram (though Maimuna herself and others clarified that consummation and contract occurred after desacralization).\"</li></ul>",
    summaryMessage: "Fiqhi ikhtilafat mein Sahaba ki mukhtalif riwayat ummat ke liye tehqeeq aur sahoolat ka darwaza kholti hain.",
    summaryMessageEnglish: "Varying narrations among companions on legal nuances provide rich juristic depth and investigative rigor."
  },
  // 52
  {
    id: 52,
    chapterId: 31,
    narrator: "Ameerul Momineen Hazrat Ali bin Abi Talib (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Ali (may Allah be pleased with him):",
    urduText: "<p>Ghazwa-e-Khaibar ke din Nikah-e-Mut'ah aur gharelu gadhon ke gosht ki qatai hurmat:</p><ul><li><strong>Hazrat Ali (رضي الله عنه) ne Hazrat Ibn Abbas se farmaya:</strong> \"Rasoolullah (ﷺ) ne Ghazwa-e-Khaibar ke din Nikah-e-Mut'ah (chand dino ke muwaqqat nikah) se aur gharelu gadhon ka gosht khane se qatai taur par mana farma diya!\"</li></ul>",
    englishText: "<p>The definitive prohibition of temporary marriage (Mut'a) and domestic donkey meat at Khaibar:</p><ul><li><strong>`Ali bin Abi Talib (may Allah be pleased with him) addressed Ibn `Abbas:</strong> \"Allah's Messenger (ﷺ) strictly forbade Nikah al-Mut`a (temporary marriage) and the consumption of domestic donkey meat on the day of the Battle of Khaibar!\"</li></ul>",
    summaryMessage: "Nikah-e-Mut'ah qiyamat tak ke liye haraam aur mansookh ho chuka hai; daaimi nikah hi shariat ka qanoon hai.",
    summaryMessageEnglish: "Temporary marriage was permanently abrogated and outlawed until the Day of Judgment."
  },
  // 53
  {
    id: 53,
    chapterId: 31,
    narrator: "Hazrat Abu Jamra (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Jamra (may Allah be pleased with him):",
    urduText: "<p>Iztiraar (sakht majboori) mein rukhsaat aur aam halaat mein Mut'ah ki hurmat:</p><ul><li><strong>Hazrat Abu Jamra ne farmaya:</strong> \"Maine Hazrat Abdullah bin Abbas (رضي الله عنهما) ko Mut'ah ke baare mein fatwa dete suna jab un se pucha gaya, toh unhone sakht zaroorat ke waqt rukhsaat ka zikr kiya. Unke ghulaam ne arz kiya: 'Yeh toh sirf us waqt tha jab auraton ki sakht qillat ho aur jaan ka andesha ho?' Ibn Abbas ne tasdeeq farmayi: 'Haan! Yeh murdaar gosht ki tarah sirf iztiraar mein tha!'\"</li></ul>",
    englishText: "<p>Ibn `Abbas explaining that early dispensations were strictly confined to dire necessity:</p><ul><li><strong>Abu Jamra reported:</strong> \"I heard Ibn `Abbas when questioned regarding temporary marriage; his freedman commented: 'That was only when women were scarce and extreme necessity arose.' Ibn `Abbas confirmed: 'Yes, exactly like consuming carrion in dire hunger!'\"</li></ul>",
    summaryMessage: "Shariat ke qatai ahkaam aane ke baad Mut'ah ki rukhsaat hamesha ke liye mansookh kar di gayi.",
    summaryMessageEnglish: "Any exceptional early dispensation was completely superseded by universal, permanent prohibition."
  },
  // 54
  {
    id: 54,
    chapterId: 31,
    narrator: "Hazrat Jabir bin Abdullah aur Hazrat Salama bin Al-Akwa' (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah and Salama bin Al-Akwa` (may Allah be pleased with them):",
    urduText: "<p>Ibtidaai dor mein safar-e-jihad ki aarzi rukhsaat ka zikr:</p><ul><li><strong>Dono Sahaba (رضي الله عنهما) ne farmaya:</strong> \"Hum ek lashkar mein the ke Rasoolullah (ﷺ) hamare paas tashreef laaye aur farmaya: 'Tumhein (majboori ke tehat) Mut'ah ki rukhsaat di gayi thi, so tum kar lo (lekin baad mein Aap ne ise hamesha ke liye haraam farma diya)!'\"</li></ul>",
    englishText: "<p>Early temporary license during early military campaigns prior to permanent abrogation:</p><ul><li><strong>Both Companions (may Allah be pleased with them) related:</strong> \"We were on an expedition when Allah's Messenger (ﷺ) arrived and permitted: 'You have been granted license for temporary marriage, so you may do so (an early dispensation later definitively rescinded)!'\"</li></ul>",
    summaryMessage: "Shariat-e-Islami ne tadreeji marahal ke baad aakhri daur mein daaimi nikah ko laazmi qaraar diya.",
    summaryMessageEnglish: "Islamic law transitioned through pedagogical stages before cementing permanent lifelong marriage exclusively."
  },
  // 55
  {
    id: 55,
    chapterId: 31,
    narrator: "Hazrat Salama bin Al-Akwa' (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Salama bin Al-Akwa` (may Allah be pleased with him):",
    urduText: "<p>Aarzi shart ki ibtidaai miqdar aur aakhri hukm-e-hurmat:</p><ul><li><strong>Hazrat Salama bin Al-Akwa' (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne farmaya: 'Agar mard aur aurat aapas mein teen raaton ke liye ittefaq karein toh woh reh sakte hain, chahein toh aage badhein aur chahein toh alag ho jayein.' Lekin baad mein Aap (ﷺ) ne farmaya: 'Suno! Allah ne ise Qiyamat ke din tak ke liye haraam kar diya hai!'\"</li></ul>",
    englishText: "<p>The initial three-night parameter followed by the eternal prohibition of temporary marriage:</p><ul><li><strong>Salama bin Al-Akwa` (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) originally allowed: 'If a man and woman agree upon three nights, they may continue or separate.' But subsequently he declared: 'Behold! Allah has prohibited it until the Day of Resurrection!'\"</li></ul>",
    summaryMessage: "Nikah sirf daaimi ulfat, zimmedari aur khandani mustahkam nizaam ka naam hai, aarzi lutf ka nahi.",
    summaryMessageEnglish: "True marriage is established upon enduring commitment and family preservation, not temporary recreation."
  },
  // 56
  {
    id: 56,
    chapterId: 37,
    narrator: "Hazrat Thabit Al-Banani (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Thabit Al-Banani (may Allah be pleased with him):",
    urduText: "<p>Aurat ka khud ko Nabi Kareem (ﷺ) ke samne pesh karna aur Hazrat Anas ki beti par unka tabsera:</p><ul><li><strong>Hazrat Thabit ne farmaya:</strong> \"Main Hazrat Anas bin Malik (رضي الله عنه) ke paas tha aur unki beti bhi maujood theen. Hazrat Anas ne bayaan kiya: 'Ek aurat Rasoolullah (ﷺ) ke paas aayi aur boli: Ya Rasoolullah! Kya aapko meri zaroorat hai (kya aap mujh se nikah farmayenge)?' Is par Anas ki beti ne kaha: 'Uff! Us aurat mein kitni kam sharam thi!' Hazrat Anas ne farmaya: 'Woh aurat tujh se behtar thi; usne Nabi Kareem (ﷺ) se sachi mohabbat ki aur unki zaujiat mein aane ke liye khud ko pesh kiya!'\"</li></ul>",
    englishText: "<p>A woman proposing herself to the Prophet and Anas commending her noble intention:</p><ul><li><strong>Thabit Al-Banani reported:</strong> \"I was with Anas bin Malik while his daughter was seated nearby. Anas related: 'A woman presented herself to Allah's Messenger (ﷺ) asking: O Messenger of Allah, have you any need of me?' Anas's daughter exclaimed: 'How lacking in modesty she was!' Anas rebuked: 'She was better than you! She loved the Prophet (ﷺ) sincerely and sought the honor of marrying him!'\"</li></ul>",
    summaryMessage: "Kisi saleh aur mutaqqi mard se nikah ki khwahish zaahir karna aurat ke liye baais-e-sharam nahi balke azeem qadr ki baat hai.",
    summaryMessageEnglish: "Seeking marriage with a righteous, noble individual is an act of high virtue and dignity for a woman."
  },
  // 57
  {
    id: 57,
    chapterId: 37,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Peshkash karne wali aurat ka doosre Sahabi se Quran ke mahr par nikah hona:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Ek aurat ne Nabi (ﷺ) ke samne khud ko pesh kiya. Ek Sahabi ne arz kiya: 'Ya Rasoolullah! Agar aapko hajat nahi toh iska mujh se nikah farma dein.' Aap ne pucha: 'Tere paas mahr mein dene ke liye kya hai?' Usne kaha: 'Meri tehband!' Aap (ﷺ) ne farmaya: 'Agar tu tehband de dega toh tere paas pehanne ke liye kya bachega? Talaash karo!' Usne kuch na paaya toh Aap (ﷺ) ne uske hifz-e-Quran ke badle uska nikah farma diya!\"</li></ul>",
    englishText: "<p>A woman who proposed herself married to an indigent companion for his Quranic mastery:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) narrated:</strong> \"A woman presented herself for marriage. A man requested: 'O Messenger of Allah, marry her to me if you have no need for her.' The Prophet asked what he possessed; he replied: 'My waist-wrap.' The Prophet noted: 'What will she wear if you give it? Search for something else!' Finding nothing, the Prophet wed her to him for the Surahs he had memorized!\"</li></ul>",
    summaryMessage: "Islam ne nikah ko be-had aasan banaya taake muashira fitnon aur gunaahon se paak rahe.",
    summaryMessageEnglish: "Islam minimized matrimonial obstacles, prioritizing character and piety over material wealth."
  },
  // 58
  {
    id: 58,
    chapterId: 36,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them):",
    urduText: "<p>Hazrat Umar Farooq ka apni bewa beti Hazrat Hafsa ke liye rishta talaash karna:</p><ul><li><strong>Hazrat Umar bin Al-Khattab (رضي الله عنه) ne farmaya:</strong> \"Jab meri beti Hafsa ke shohar Khunais bin Hudhaifa As-Sahmi (Badri Sahabi) wafaat pa gaye, toh maine Hazrat Uthman bin Affan se mulaqat ki aur arz kiya: 'Agar aap chahein toh main Hafsa ka nikah aap se kar doon.' Uthman ne chand din baad kaha: 'Mera abhi nikah ka irada nahi.' Phir main Hazrat Abu Bakr Siddiq ke paas gaya aur peshkash ki. Abu Bakr khamosh rahe aur mujhe koi jawab na diya, jis par mujhe Uthman se zyada sadma hua!\"</li><li><strong>Hazrat Umar ne aage farmaya:</strong> \"Chand raatein guzri theen ke Rasoolullah (ﷺ) ne khud Hafsa ke liye nikah ka paighaam bhej diya aur maine unka nikah Nabi (ﷺ) se kar diya! Baad mein Abu Bakr ne mujh se farmaya: 'Umar! Jab tumne peshkash ki thi aur maine jawab na diya toh shayad tum naraz hue the? Dar-asl maine Rasoolullah (ﷺ) ko Hafsa ka zikr karte suna tha aur main Aap (ﷺ) ka raaz faash nahi karna chahta tha; agar Nabi (ﷺ) unhein na apnate toh main zaroor un se nikah kar leta!'\"</li></ul>",
    englishText: "<p>`Umar seeking a worthy husband for his widowed daughter Hafsa and her marriage to the Prophet:</p><ul><li><strong>`Umar bin Al-Khattab (may Allah be pleased with him) reported:</strong> \"When my daughter Hafsa became widowed upon the passing of Khunais bin Hudhaifa, I approached `Uthman bin `Affan offering: 'If you wish, I will marry Hafsa to you.' Days later, `Uthman stated he did not intend to marry at present. I then went to Abu Bakr, who remained completely silent and offered no reply, which hurt me even more than `Uthman's declination!\"</li><li><strong>`Umar continued:</strong> \"A few nights later, Allah's Messenger (ﷺ) himself asked for Hafsa's hand, and I married her to him! Abu Bakr subsequently met me saying: 'Perhaps you felt hurt when you offered Hafsa and I kept silent? The truth is I heard Allah's Messenger (ﷺ) mention her, and I could never disclose the Prophet's secret; had he left her, I would surely have married her!'\"</li></ul>",
    summaryMessage: "Beti ke liye baap ka khud nek aur ba-waqar rishta talaash karna Sahaba-e-Kiram ka azeem sunnat-e-tareeqa hai.",
    summaryMessageEnglish: "A father actively seeking an honorable, pious suitor for his daughter is a noble tradition exemplified by the Companions."
  },
  // 59
  {
    id: 59,
    chapterId: 26,
    narrator: "Hazrat Zainab bint Abi Salama (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Zainab bint Salama (may Allah be pleased with her):",
    urduText: "<p>Durrah bint Abi Salama ki hurmat ka doosra tareeq:</p><ul><li><strong>Hazrat Zainab ne farmaya:</strong> \"Hazrat Umme Habiba ne Rasoolullah (ﷺ) se pucha: 'Humne suna hai ke aap Durrah bint Abi Salama se nikah ka irada rakhte hain?' Aap (ﷺ) ne farmaya: 'Kya Umme Salama ke hote hue uski beti se nikah ho sakta hai? Agar main Umme Salama se shadi na bhi karta tab bhi woh mere raza'i bhai Abu Salama ki beti thi!'\"</li></ul>",
    englishText: "<p>Durrah bint Abi Salama's double marital prohibition:</p><ul><li><strong>Zainab bint Abi Salama reported:</strong> \"Umm Habiba questioned the Prophet (ﷺ) about marrying Durrah; he replied: 'Could she be wed while her mother Umm Salama is my wife? Even had I not wed her mother, she would be unlawful as the daughter of my foster brother Abu Salama!'\"</li></ul>",
    summaryMessage: "Aurat aur uski beti dono se ba-yak-waqt ya dukhool ke baad nikah haraam hai.",
    summaryMessageEnglish: "Marrying both mother and daughter or a stepdaughter following marital consummation is categorically forbidden."
  },
  // 60
  {
    id: 60,
    chapterId: 36,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Iddat ke dauran kinaye (hint) mein nikah ka paighaam dene ka sharai tareeqa:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Allah Ta'ala ke farmaan: <em>'Wa la junaha alaykum feema arradtum bihee min khitbatin-nisaa'...' (Aur tum par koi gunaah nahi agar tum kinaye mein auraton ko nikah ka paighaam do)</em> (Surah Al-Baqarah: 235) se murad yeh hai ke mard iddat ke dauran aurat se kahe: 'Mera nikah ka irada hai aur meri khwahish hai ke Allah mujhe koi nek biwi ata farmaye.' Aur Qasim ne farmaya ke kahe: 'Aap mere nazdeek behad muhtaram hain aur main aap mein dilchaspi rakhta hoon!'\"</li></ul>",
    englishText: "<p>Permissibility of discreet hints (Ta`ridh) of marriage during a widow's waiting period (`Iddah):</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) explained:</strong> \"Regarding the verse: <em>'There is no sin upon you in hinting a proposal to women...'</em> (Quran 2:235): It means one may subtly say: 'I intend to marry and hope Allah blesses me with a pious spouse.' Al-Qasim added: One may say: 'You are highly esteemed in my eyes and I find you admirable!'\"</li></ul>",
    summaryMessage: "Iddat ke dauran sareeh (khula) paighaam dena mana hai lekin ba-adab kinaya karna jaiz hai.",
    summaryMessageEnglish: "Explicit proposals during waiting periods are prohibited, whereas respectful indirect hints are legally permissible."
  },
  // 61
  {
    id: 61,
    chapterId: 38,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Aisha ke chehre se parda utha kar khwab mein dekhne ka mukammal bayaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Aisha! Tumhein khwab mein mere samne laya gaya, ek farishta resham ke tukde mein tumhein uthaye hue aaya aur bola: 'Yeh aapki zauja hain.' Maine parda hataya toh tum theen. Maine kaha: 'Agar yeh Allah ki taraf se hai toh Allah zaroor ise poora karega!'\"</li></ul>",
    englishText: "<p>Prophetic vision of `Aisha wrapped in pure silk reaffirming divine predestination:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"O `Aisha, you were presented to me in a dream wrapped in silk by an angel who said: 'This is your wife.' I lifted the veil and behold, it was you! I remarked: 'If this is from Allah, He will surely consummate it!'\"</li></ul>",
    summaryMessage: "Hazrat Aisha ka Nabi Kareem (ﷺ) ke nikah mein aana qudrat ka khusoosi intekhab tha.",
    summaryMessageEnglish: "The marriage of `Aisha to the Prophet was a divinely orchestrated union of monumental consequence."
  },
  // 62
  {
    id: 62,
    chapterId: 37,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Nabi Kareem (ﷺ) ka nigaah neechi farmana aur sael ka Quran par nikah hona:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Aurat ne aakar kaha: 'Ya Rasoolullah! Main apne aap ko aapke hawalay karti hoon.' Nabi Kareem (ﷺ) ne nigaah utha kar dekha aur phir sar jhuka liya. Phir ek Sahabi ne arz kiya ke mera nikah is se kar dein. Nabi (ﷺ) ne farmaya: 'Quran ki jo sooratein tujhe yaad hain unke badle maine iska nikah tere sath kar diya!'\"</li></ul>",
    englishText: "<p>The Prophet's modesty and authorizing marriage with Quranic knowledge as Mahr:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) reported:</strong> \"A lady presented herself to Allah's Messenger (ﷺ). He gazed gently, lowered his head, and remained silent. A companion pleaded for her hand, whereupon the Prophet concluded: 'I have given her to you in marriage for the Quran that you hold in your memory!'\"</li></ul>",
    summaryMessage: "Haya aur paak-damani Nabawi muashirat ka aala tareen zevar hai.",
    summaryMessageEnglish: "Bashfulness and moral rectitude crowned every prophetic interaction with absolute decorum."
  },
  // 63
  {
    id: 63,
    chapterId: 35,
    narrator: "Hazrat Urwah bin Az-Zubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Urwa bin Az-Zubair (may Allah be pleased with him):",
    urduText: "<p>Zamana-e-Jahiliyat ke chaar qisam ke nikah aur Islam ka paakeeza qanoon:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Jahiliyat ke daur mein chaar qisam ke nikah hote the: Ek nikah toh wahi tha jo aaj Musalmano mein raa'ij hai (mard wali se rishta mangta hai, mahr deta hai aur nikah karta hai). Doosra nikah yeh tha ke shohar apni biwi ko kisi sardar ya shareef mard ke paas bhejta taake achhi nasal ka bacha paida ho (Nikah-e-Istibza'). Teesri qisam yeh thi ke das (10) se kam mard ek aurat ke paas aate aur jab bacha hota toh woh un mein se kisi ek ko baap thehra deti. Aur chauthi qisam yeh thi ke fahisha auraton ke darwazon par jhande lage hote the, unke bache ka faisla qiyafa-shanaas (pehchanne wale) karte the!\"</li><li><strong>Hazrat Aisha ne farmaya:</strong> \"Jab Allah Ta'ala ne Sayyidina Muhammad (ﷺ) ko haq ke saath mab'oos farmaya, toh Aap (ﷺ) ne Jahiliyat ke tamaam fasid aur gande tareeqon ko mitta diya aur sirf aur sirf Islami nikah ko baaqi rakha!\"</li></ul>",
    englishText: "<p>Aisha detailing the four forms of marriage during Jahiliyyah and Islam's moral purification:</p><ul><li><strong>`Aisha (may Allah be pleased with her) explained:</strong> \"During the Pre-Islamic Era of Ignorance, four forms of marriage existed: The first resembled today's Islamic practice: a man proposing through a guardian, fixing a dowry, and contracting marriage. The second was Nikah al-Istibza`, where a husband ordered his wife to cohabit with a nobleman to acquire superior offspring. The third was polyandry where fewer than ten men visited a woman, and upon childbirth she assigned paternity to whomever she chose. The fourth was prostitution marked by banners, where physiognomists later determined paternity!\"</li><li><strong>`Aisha affirmed:</strong> \"When Allah sent Muhammad (ﷺ) with the Truth, he demolished all corrupt Jahiliyyah practices and preserved exclusively the pure, lawful Islamic marriage!\"</li></ul>",
    summaryMessage: "Islam ne aurat ko jinsiyat aur tehqeer ki gandi daldal se nikaal kar izzat, sharafat aur kamil huqooq ata kiye.",
    summaryMessageEnglish: "Islam eradicated degrading pagan matrimonial practices, elevating women to supreme legal and domestic dignity."
  },
  // 64
  {
    id: 64,
    chapterId: 44,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Surah An-Nisa ki aayat 127 ki tafseer aur yateem ladkiyon ke mahr ki hifazat:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Allah Ta'ala ke farmaan: <em>'Wa yastaftoonaka fin-nisaa'i qulillahu yufteekum feehinna...' (Woh aapse auraton ke baare mein hukm puchte hain, keh dijiye Allah tumhein unke baare mein fatwa deta hai)</em> (Surah An-Nisa: 127). Yeh un yateem ladkiyon ke baare mein hai jo kisi shakhs ki parwarish mein hoti theen, woh unke maal aur husn ki wajah se unhein poora mahr diye baghair nikah karna chahte the, ya agar woh bad-soorat hotin toh unhein rokk kar rakhte the taake doosra koi nikah na kare; Allah ne is be-insaafi se mana farmaya!\"</li></ul>",
    englishText: "<p>Exegesis of Surat An-Nisa verse 127 regarding the protection of orphan girls' rights:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Regarding the verse: <em>'They ask your legal instruction concerning women; say: Allah instructs you concerning them...'</em> (Quran 4:127): This concerned female orphans whose guardians sought to marry them without paying customary dowries if they were wealthy and fair, or conversely prevented them from marrying others if they were plain; Allah strictly forbade such oppressive exploitation!\"</li></ul>",
    summaryMessage: "Yateem ladkiyon ke mahr aur unki marzi ka ehtiram karna har sarparast par farz hai.",
    summaryMessageEnglish: "Rendering full bridal endowments and honoring the consent of orphan charges is an inescapable legal obligation."
  },
  // 65
  {
    id: 65,
    chapterId: 36,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them):",
    urduText: "<p>Hazrat Hafsa ke nikah ke qissay ka doosra tareeq:</p><ul><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Maine Uthman aur Abu Bakr ko Hafsa ke nikah ki peshkash ki. Phir Rasoolullah (ﷺ) ne unka rishta maanga aur maine Aap (ﷺ) se nikah kar diya. Abu Bakr ne baad mein wazahat ki ke Rasoolullah (ﷺ) ke raaz ki wajah se unhone khamoshi ikhtiyar ki thi!\"</li></ul>",
    englishText: "<p>Corroborating transmission regarding Hafsa's betrothal and Abu Bakr's discretion:</p><ul><li><strong>`Abdullah bin `Umar (may Allah be pleased with them) related:</strong> \"`Umar offered Hafsa to `Uthman and Abu Bakr; subsequently Allah's Messenger (ﷺ) proposed and married her. Abu Bakr afterward explained that his silence was out of profound loyalty to preserve the Prophet's private intention!\"</li></ul>",
    summaryMessage: "Bhaiyon ke raaz ki hifazat karna aur doosron ke jazbaat ka khayal rakhna aala Islami akhlaaq hai.",
    summaryMessageEnglish: "Guarding private confidences and nurturing fraternal understanding embodies exemplary Islamic character."
  },
  // 66
  {
    id: 66,
    chapterId: 42,
    narrator: "Hazrat Al-Hasan Al-Basri (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Hasan (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Baqarah ki aayat 'Fala ta'duloohunna' ke sabab-e-nuzool ka waqia:</p><ul><li><strong>Hazrat Ma'qil bin Yasar (رضي الله عنه) ne farmaya:</strong> \"Maine apni behen ka nikah ek shakhs se kiya. Usne usey talaq de di aur jab iddat guzar gayi toh woh dobara nikah ka paighaam lekar aaya. Maine (ghairat mein aakar) kaha: 'Maine teri izzat ki, apni behen ka nikah tujh se kiya, aur tune usey talaq de di! Khuda ki qasam, ab woh kabhi tere paas wapas nahi aayegi!' Halanke meri behen bhi us se raazi thi aur woh bhi behen se raazi tha. Tab Allah Ta'ala ne yeh aayat nazil farmayi: <em>'Fala ta'duloohunna an yankihna azwajahunna idha taradaw baynahum bil-ma'roof' (Toh unhein apne purane shoharon se nikah karne se mat roko jab woh aapas mein bhalai ke sath raazi ho jayein)</em> (Surah Al-Baqarah: 232). Maine fauran arz kiya: 'Ya Rasoolullah! Main apne Rab ka hukm sunta aur maanta hoon!' Chunanche maine unka dobara nikah kar diya aur apni qasam ka kaffara ada kiya!\"</li></ul>",
    englishText: "<p>The revelation of Surat Al-Baqarah 2:232 regarding Ma`qil bin Yasar and his sister:</p><ul><li><strong>Ma`qil bin Yasar (may Allah be pleased with him) narrated:</strong> \"I married my sister to a man who subsequently divorced her. Once her `Iddah elapsed, he came proposing to remarry her. Out of pride, I refused, saying: 'I honored you and gave her to you, yet you divorced her; by Allah, she will never return to you!' Both of them loved each other. Thereupon Allah revealed: <em>'Do not prevent them from remarrying their husbands when they agree between themselves in an acceptable manner'</em> (Quran 2:232). I immediately submitted: 'I hear and obey the command of my Lord!' I remarried her to him and expiated my oath!\"</li></ul>",
    summaryMessage: "Apni zaati ana aur gusse ki wajah se do raazi shohar-o-biwi ko dobara nikah se rokna haraam hai.",
    summaryMessageEnglish: "Obstinately preventing a reconciled divorced couple from remarrying out of personal pride is prohibited in Islam."
  },
  // 67
  {
    id: 67,
    chapterId: 44,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Yateem ladkiyon ke sath husn-e-sulook aur adl-o-insaaf ki taakeed:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Surah An-Nisa ki aayat 127 mein Allah Ta'ala ne sarparaston ko hukm diya ke agar woh yateem ladkiyon se nikah karein toh unhein unke hasab-o-nasab ke mutabiq poora mahr dein, warna unhein azaad karein taake woh jahan chahein ba-izzat nikah karein!\"</li></ul>",
    englishText: "<p>Reaffirming equitable dowries and full rights for orphan wards under Surat An-Nisa:</p><ul><li><strong>`Aisha (may Allah be pleased with her) explained:</strong> \"In Quran 4:127, Allah commanded guardians that if they desire marriage with their orphan wards, they must provide full, equitable dowries corresponding to their status, or otherwise leave them free to marry suitors of their choice!\"</li></ul>",
    summaryMessage: "Yateemon ke maal aur unki aazadi ka tahaffuz shariat ka azeem tareen maqsad hai.",
    summaryMessageEnglish: "Protecting the property and autonomy of orphan charges is a paramount objective of divine law."
  },
  // 68
  {
    id: 68,
    chapterId: 37,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Aurat ka khud ko pesh karna aur lohe ki angoothi na milne par Quran par nikah hona:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Hum Nabi Kareem (ﷺ) ke paas baithe the ke ek aurat ne aakar khud ko pesh kiya. Nabi (ﷺ) ne usey dekha magar koi faisla na farmaya. Ek Sahabi ne arz kiya: 'Mera nikah is se kar dein!' Nabi (ﷺ) ne farmaya: 'Tere paas mahr ke liye kya hai?' Usne kaha kuch nahi. Aap ne farmaya: 'Lohe ki angoothi hi talaash kar lao!' Usne kaha kuch nahi milta. Aap (ﷺ) ne farmaya: 'Quran ki falaan falaan sooratein sikhane ke badle maine iska nikah tere sath kar diya!'\"</li></ul>",
    englishText: "<p>Further transmission of contracting marriage via Quranic recitation:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) reported:</strong> \"While seated with the Prophet (ﷺ), a lady presented herself. The Prophet observed her and withheld decision. A companion pleaded: 'Marry her to me!' After establishing that the suitor possessed not even an iron ring, the Prophet (ﷺ) contracted the marriage for the Quranic Surahs he knew!\"</li></ul>",
    summaryMessage: "Mahr ka maqsad aurat ka aizaaz hai; ilm-e-quran har dunyawi daulat se aala tareen mahr hai.",
    summaryMessageEnglish: "The bridal dowry is an honorific endowment; teaching the Quran surpasses all transient material wealth."
  },
  // 69
  {
    id: 69,
    chapterId: 39,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Aisha ka Nabi Kareem (ﷺ) ke sath aqd-e-nikah aur rukhsati ki umr ka bayaan:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne mujh se nikah farmaya jab meri umr chhe (6) saal thi, aur meri rukhsati us waqt hui jab meri umr nau (9) saal thi, aur main Aap (ﷺ) ke humrah nau (9) saal tak (Aap ke wisaal tak) hayaat rahi!\"</li></ul>",
    englishText: "<p>`Aisha's marriage and consummation timeline in historical context:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"The Prophet (ﷺ) betrothed me when I was six years of age, and consummated our marriage when I was nine years of age, and I remained his companion for nine years until his passing!\"</li></ul>",
    summaryMessage: "Hazrat Aisha (رضي الله عنها) ka nabi kareem ke ghar aana ummat-e-muslima ke liye ilm-o-fiqh ka azeem sarchashma bana.",
    summaryMessageEnglish: "The blessed marriage of `Aisha nurtured the foremost female jurist and prolific transmitter of prophetic knowledge."
  },
  // 70
  {
    id: 70,
    chapterId: 39,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Aisha ki umr-e-mubarak ka doosri sanad se bayaan:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne chhe (6) saal ki umr mein nikah farmaya aur nau (9) saal ki umr mein rukhsati hui; aur Hisham kehte hain ke Hazrat Aisha Nabi (ﷺ) ke wisaal ke waqt athara (18) saal ki theen!\"</li></ul>",
    englishText: "<p>Corroboration regarding `Aisha's age at betrothal and consummation:</p><ul><li><strong>`Aisha (may Allah be pleased with her) narrated:</strong> \"The Prophet (ﷺ) married her at six and consummated the union at nine; Hisham added: `Aisha was eighteen years old at the passing of the Prophet (ﷺ)!\"</li></ul>",
    summaryMessage: "Hazrat Aisha ne apni nojawani mein deen ke hazaaron masail mehfooz karke ummat tak pohanchaye.",
    summaryMessageEnglish: "`Aisha preserved thousands of authentic traditions in her youthful brilliance, guiding generations of scholars."
  }
];

// Write out to scripts/b67-data-part2.mjs
const fileContent = `// Book 67 Part 2 Data (Hadiths 36-70)
export const b67Part2Hadiths = ${JSON.stringify(part2Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b67-data-part2.mjs', fileContent, 'utf8');
console.log('Successfully written b67-data-part2.mjs with', part2Hadiths.length, 'hadiths');

