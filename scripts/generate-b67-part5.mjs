// scripts/generate-b67-part5.mjs
// Book 67: Wedlock, Marriage (Kitab an-Nikah)
// Part 5: Hadiths 146-183

import fs from 'fs';

const part5Hadiths = [
  // 146
  {
    id: 146,
    chapterId: 99,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Kunwari aur sayyiba biwi ke sath ibtidaai qayam ki sharai sunnat:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Sunnat-e-Nabawi yeh hai ke jab koi shakhs pehle se shadi-shuda hote hue kisi kunwari dosheeza (bikrah) se nikah kare, toh shab-e-uroosi ke baad saat (7) din uske paas rahe (aur phir baari muqarrar kare); aur agar kisi sayyiba (bewa ya mutallaqa) aurat se nikah kare, toh uske paas teen (3) din qayam kare aur phir tamaam biwiyon mein baari barabar taqseem kare!\"</li></ul>",
    englishText: "<p>The Sunnah governing the initial stay when wedding a virgin versus a matron:</p><ul><li><strong>Anas (may Allah be pleased with him) reported:</strong> \"The Sunnah of the Prophet is that if someone already married weds a virgin, he should reside with her for seven days continuously before commencing regular turns; and if he weds a previously married woman (matron), he should stay with her for three days and then distribute equal turns among all his wives!\"</li></ul>",
    summaryMessage: "Nayi dulhan ke dil-johi ke liye kunwari ko saat din aur sayyiba ko teen din dena masnoon qanoon hai.",
    summaryMessageEnglish: "Spending seven initial days with a virgin and three with a matron establishes emotional comfort before rotation."
  },
  // 147
  {
    id: 147,
    chapterId: 99,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Nayi aurat ke sath qayam ke baad baari barabar karne ka farmaan:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Yeh sunnat-e-mubarak hai ke kunwari ke paas saat din aur sayyiba ke paas teen din guzarein, aur uske baad tamaam azwaaj ke darmiyan baari baari adl ke sath qayam karein!\"</li></ul>",
    englishText: "<p>Corroboration of the rotational Sunnah following initial nuptial days:</p><ul><li><strong>Anas (may Allah be pleased with him) narrated:</strong> \"It is the prophetic Sunnah to stay seven days with a virgin and three days with a matron, followed by equitable nightly rotation among all wives!\"</li></ul>",
    summaryMessage: "Kasrat-e-azwaaj mein adl-o-insaaf aur barabari qayam rakhna har musalman par farz hai.",
    summaryMessageEnglish: "Maintaining scrupulous equity in night rotation among co-wives is an imperative Islamic duty."
  },
  // 148
  {
    id: 148,
    chapterId: 100,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Nabi Kareem (ﷺ) ka ek hi raat mein apni azwaaj ke huqooq ada farmana:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ek hi raat mein apni tamaam nau (9) azwaaj-e-mutahharat ke paas tashreef le jaate the aur unke huqooq ada farmate the!\"</li></ul>",
    englishText: "<p>The Prophet attending to all nine of his wives within a single night:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) would visit all his nine wives in a single night fulfilling their marital rights!\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ki jismaani quwwat aur tamaam azwaaj ke sath husn-e-sulook Aap ke khusoosi kamalat mein se tha.",
    summaryMessageEnglish: "The Prophet's exceptional physical constitution and equitable benevolence reflected divine favor."
  },
  // 149
  {
    id: 149,
    chapterId: 101,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Asr ke baad tamaam Azwaaj-e-Mutahharat ke paas tashreef-awari aur haal-chaal daryaft karna:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rasoolullah (ﷺ) Asr ki namaz se farigh hokar apni tamaam azwaaj ke paas tashreef le jaate aur un mein se har ek ke paas thodi dair thehar kar unka haal daryaft farmate the. Ek din Aap Hazrat Hafsa ke paas maamool se zyada dair thehre kyunki unke paas shehad ka tohfa aaya tha!\"</li></ul>",
    englishText: "<p>The Prophet's daily post-`Asr visits to all his wives inquiring of their welfare:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"Whenever Allah's Messenger (ﷺ) concluded the `Asr prayer, he visited each of his wives in turn to inquire after their welfare. One day he lingered longer with Hafsa because she had received a gift of honey!\"</li></ul>",
    summaryMessage: "Rozana ahl-e-khana ki khairiat daryaft karna aur unki dil-johi karna behtareen shohar ka wasf hai.",
    summaryMessageEnglish: "Daily personal check-ins with one's family to ensure their comfort exemplifies ideal husbandly care."
  },
  // 150
  {
    id: 150,
    chapterId: 102,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Maradh-ul-Wafaat mein Azwaaj-e-Mutahharat ka ba-khushi Nabi (ﷺ) ko Hazrat Aisha ke haan qayam ki ijazat dena:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) apne maradh-ul-wafaat (aakhri beemari) mein daryaft farmate the: 'Kal main kahan hounga? Kal meri baari kiske paas hai?' Aap (ﷺ) Hazrat Aisha ki baari ke muntazir the. Chunanche tamaam Azwaaj-e-Mutahharat ne ba-khushi Aap ko ijazat de di ke Aap jahan chahein qayam farmein; aur Aap (ﷺ) ne meri hi aaghosh mein wisaal farmaya!\"</li></ul>",
    englishText: "<p>The wives consensually permitting the ailing Prophet to reside in `Aisha's chamber:</p><ul><li><strong>`Aisha (may Allah be pleased with her) narrated:</strong> \"During his terminal illness, Allah's Messenger (ﷺ) gently inquired: 'Where am I scheduled tomorrow?' longing for `Aisha's turn. Realizing this, all his wives magnanimously consented that he remain wherever he wished, and he passed away in my lap!\"</li></ul>",
    summaryMessage: "Beemari ke dauran shohar ki rahat ka khayal rakhna aur aapas ki ranga-rangi ko qurban karna Azwaaj-e-Mutahharat ka azeem kirdar tha.",
    summaryMessageEnglish: "Prioritizing the comfort of a sick spouse above personal rights exemplifies supreme feminine grace."
  },
  // 151
  {
    id: 151,
    chapterId: 103,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Hazrat Umar ka apni beti Hazrat Hafsa ko naseehat farmana:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Hazrat Umar (رضي الله عنه) ne apni beti Hafsa ke paas jaakar farmaya: 'Aye beti! Us aurat (Aisha) ke husn aur Rasoolullah (ﷺ) ki mohabbat ko dekh kar dhoke mein na padna; Aap (ﷺ) ko naraz na karna!' Umar ne baad mein Nabi (ﷺ) ko yeh waqia sunaya toh Aap (ﷺ) muskuraye!\"</li></ul>",
    englishText: "<p>`Umar's affectionate counsel to Hafsa reminding her of the Prophet's stature:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) related:</strong> \"`Umar visited Hafsa saying: 'O daughter! Do not be misled by `Aisha's favored standing and beauty in the Prophet's eyes; never provoke him!' When `Umar recounted this to the Prophet (ﷺ), he smiled!\"</li></ul>",
    summaryMessage: "Buzurgon ki naseehat aur gharelu muamlaat mein samajhdari se kaam lena azdawaji zindagi ko mehfooz rakhta hai.",
    summaryMessageEnglish: "Parental wisdom and mindful respect safeguard marital harmony from unnecessary friction."
  },
  // 152
  {
    id: 152,
    chapterId: 104,
    narrator: "Hazrat Asma bint Abi Bakr (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Asma (may Allah be pleased with her):",
    urduText: "<p>Sautan ko jalaane ke liye jhoota daawa karne ki sakht mumaana'at (Al-Mutashabbi'):</p><ul><li><strong>Hazrat Asma (رضي الله عنها) ne farmaya:</strong> \"Ek aurat ne arz kiya: 'Ya Rasoolullah! Meri ek sautan hai, kya mujh par koi gunaah hoga agar main (usey jalaane ke liye) yeh zaahir karun ke shohar ne mujhe aisi cheez di hai jo usne nahi di?' Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs aisi cheez par fakhr jataye jo usey nahi di gayi, woh aisi shakhs ki tarah hai jisne jhoot ke do libas (faraib ke kapde) pehan rakhe hon!'\"</li></ul>",
    englishText: "<p>Prohibiting false pretenses to spite a co-wife (The Wearer of Two False Robes):</p><ul><li><strong>Asma' (may Allah be pleased with her) reported:</strong> \"A woman asked: 'O Messenger of Allah, I have a co-wife; is it sinful if I falsely pretend my husband gifted me something he did not give, merely to spite her?' Allah's Messenger (ﷺ) warned: 'One who boasts falsely of being given that which was not given is like one who wears two garments of falsehood!'\"</li></ul>",
    summaryMessage: "Dikhawa karna, jhoota fakhr jatana aur doosron ko jalanay ke liye jhoot bolna shariat mein sakht haraam hai.",
    summaryMessageEnglish: "Boasting of fictitious gifts to incite jealousy is equated with wearing garments of sheer deception."
  },
  // 153
  {
    id: 153,
    chapterId: 105,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Masud (may Allah be pleased with him):",
    urduText: "<p>Ghayrat-e-Ilahi ka bayaan aur behayai ki hurmat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Allah Ta'ala se badh kar koi zaat ghayrat-mand nahi hai; aur isi wajah se Allah ne tamaam behayaiyon (zina aur badkaari) ko haraam qaraar diya hai, chahe woh khuli hon ya chhipi hon! Aur Allah se badh kar kisi ko apni tareef pasand nahi, is liye Usne apne liye tareef-o-sana ko muqarrar farmaya hai!\"</li></ul>",
    englishText: "<p>The divine Ghirah (protective jealousy) prohibiting all obscenities:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"There is none possessing a greater sense of Ghirah (protective honor) than Allah, and for that reason He has forbidden all immoralities, whether open or concealed! And there is none who loves praise more than Allah, which is why He praised Himself!\"</li></ul>",
    summaryMessage: "Ghayrat Allah Ta'ala ki siffat-e-kamila hai jo buraiyon aur behayai ko mitaati hai.",
    summaryMessageEnglish: "Divine protective honor outlaws all indecency and upholds moral purity across the universe."
  },
  // 154
  {
    id: 154,
    chapterId: 105,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Ghayrat-e-Ilahi ke baare mein Ummat-e-Muhammadiyya ko jhanjhodne wala khutba:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Ummat-e-Muhammad! Allah ki qasam, Allah Ta'ala se zyada ghayrat-mand koi nahi jab Uska koi banda ya bandi zina (badkaari) mein mubtala ho! Aye Ummat-e-Muhammad! Khuda ki qasam, agar tum woh jaan lete jo main jaanta hoon, toh tum bohot kam hanste aur bohot zyada rote!\"</li></ul>",
    englishText: "<p>Solemn warning to the Ummah concerning divine Ghirah against adultery:</p><ul><li><strong>Allah's Messenger (ﷺ) proclaimed:</strong> \"O Ummah of Muhammad! By Allah, there is none with a greater sense of Ghirah than Allah when His male or female servant commits fornication! O Ummah of Muhammad! By Allah, if you knew what I know, you would laugh little and weep much!\"</li></ul>",
    summaryMessage: "Zina aur fahaashi Allah Ta'ala ke qahr-o-ghazab ko dawat dete hain; iffat ki hifazat farz hai.",
    summaryMessageEnglish: "Fornication incites divine wrath; preserving chastity is an uncompromisable sacred trust."
  },
  // 155
  {
    id: 155,
    chapterId: 105,
    narrator: "Hazrat Mughira bin Shu'bah (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Mughira bin Shu`ba (may Allah be pleased with him):",
    urduText: "<p>Hazrat Sa'd bin Ubadah ki ghayrat par Nabi Kareem (ﷺ) ka farmaan:</p><ul><li><strong>Hazrat Sa'd bin Ubadah (رضي الله عنه) ne farmaya:</strong> \"Agar main kisi ajnabi mard ko apni biwi ke sath dekh loon toh main usey talwar ki dhaar se qatal kar doonga!\" Nabi Kareem (ﷺ) ne Sahaba se farmaya: \"Kya tum Sa'd ki ghayrat par tajjub karte ho? Khuda ki qasam! Main Sa'd se zyada ghayrat-mand hoon, aur Allah Ta'ala mujh se bhi zyada ghayrat-mand hai! Aur isi ghayrat ki wajah se Allah ne tamaam fahash kaamon ko haraam qaraar diya hai!\"</li></ul>",
    englishText: "<p>Sa`d bin `Ubadah's protective honor and the Prophet affirming divine Ghirah:</p><ul><li><strong>Al-Mughira bin Shu`ba reported:</strong> \"Sa`d bin `Ubadah declared: 'If I were to see a stranger with my wife, I would strike him with the sharp edge of the sword!' The Prophet (ﷺ) remarked: 'Do you marvel at Sa`d's Ghirah? By Allah, I possess more Ghirah than Sa`d, and Allah possesses more Ghirah than I! And out of His Ghirah He forbade all indecencies!'\"</li></ul>",
    summaryMessage: "Ghairat-mand hona imaan ka hissa hai; be-ghairat shakhs bargah-e-ilahi mein marghoob nahi.",
    summaryMessageEnglish: "Protective honor over family chastity is a branch of faith, whereas shameless apathy is despised."
  },
  // 156
  {
    id: 156,
    chapterId: 105,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Momin ki ghayrat aur Allah ki ghayrat ka bayaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Beshak momin ghayrat-mand hota hai, aur Allah Ta'ala sab se badh kar ghayrat-mand hai! Aur Allah ki ghayrat us waqt josh mein aati hai jab momin banda us cheez ka irtikaab kare jo Allah ne us par haraam ki hai!\"</li></ul>",
    englishText: "<p>The honor of the believer and the boundaries of divine prohibition:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Verily, the believer possesses Ghirah, and Allah possesses the supreme Ghirah! And Allah's Ghirah is provoked when a believer commits that which Allah has forbidden him!\"</li></ul>",
    summaryMessage: "Momin ki pehchan yeh hai ke woh gunahon aur behayai se nafrat karta hai.",
    summaryMessageEnglish: "A genuine believer loathes sinful indecencies and upholds moral integrity with holy jealousy."
  },
  // 157
  {
    id: 157,
    chapterId: 106,
    narrator: "Hazrat Asma bint Abi Bakr (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Asma bint Abi Bakr (may Allah be pleased with her):",
    urduText: "<p>Hazrat Asma ka sar par khajoor ki guthliyan dhona aur Hazrat Zubair ki ghayrat ka lihaz rakhna:</p><ul><li><strong>Hazrat Asma (رضي الله عنها) ne farmaya:</strong> \"Hazrat Zubair bin Al-Awwam ne mujh se nikah kiya toh unke paas ghode ke siwa na koi maal tha na ghulaam. Main unke ghode ko ghaas khilati, paani bharti aur do meel door se khajoor ki guthliyan sar par utha kar laati thi. Ek din main guthliyan sar par liye aa rahi thi ke Rasoolullah (ﷺ) apne Sahaba ke sath mile. Aap (ﷺ) ne apna oont bithaaya taake mujhe peeche sawaar kar lein. Lekin mujhe sharam aayi aur mujhe Zubair ki ghayrat yaad aa gayi kyunki woh bohot ghayrat-mand the! Nabi (ﷺ) ne meri sharam ko bhaamp liya aur aage badh gaye!\"</li><li><strong>Hazrat Asma ne farmaya:</strong> \"Maine Zubair ko bataya toh unhone farmaya: 'Khuda ki qasam, tumhara sar par guthliyan dho kar lana mere nazdeek Nabi (ﷺ) ke sath sawaar hone se kahin zyada bhari tha!' Phir Hazrat Abu Bakr ne ek khadim bhej diya jisne mujhe ghode ki dekhbhal se aazad kar diya!\"</li></ul>",
    englishText: "<p>Asma's domestic toil and honoring Zubair's sense of protective jealousy:</p><ul><li><strong>Asma' bint Abi Bakr (may Allah be pleased with her) related:</strong> \"When Zubair married me, he had neither wealth nor servants besides a horse. I tended his horse, drew water, and carried date stones on my head from two miles away. One day Allah's Messenger (ﷺ) encountered me with a group of companions and knelt his camel to offer me a ride. I felt bashful, remembering Zubair's intense sense of Ghirah. The Prophet discerned my modesty and rode ahead.\"</li><li><strong>Asma' added:</strong> \"When I told Zubair, he said: 'By Allah, seeing you carrying date stones on your head is heavier upon me than your riding with the Prophet!' Later, Abu Bakr sent a servant, relieving me of managing the horse!\"</li></ul>",
    summaryMessage: "Biwi ka shohar ki ghayrat ka ehtiram karna aur shohar ka biwi ki mushaqqat ka ehsaas karna ba-barkat azdawaji zindagi ki daleel hai.",
    summaryMessageEnglish: "Honoring a husband's modesty while empathizing with a wife's labor creates exemplary domestic harmony."
  },
  // 158
  {
    id: 158,
    chapterId: 107,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>'Gharat Ummukum' (Tumhari maa ko ghayrat aa gayi): Biwi ke bartan todne par Nabi (ﷺ) ka muskurana aur adl farmana:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) apni ek biwi (Hazrat Aisha) ke ghar tashreef farma the ke doosri Ummul Momineen ne khadim ke hath ek pyale mein khana bheja. Aisha ne khadim ke hath par haath mara jis se pyala gir kar toot gaya aur khana bikhar gaya! Nabi Kareem (ﷺ) ne gusse ke bajaye muskurate hue toota hua pyala aur khana sametna shuru kiya aur farmaya: 'Tumhari maa ko ghayrat (rashk) aa gayi hai!' Phir Aap (ﷺ) ne Aisha ke ghar se sahih pyala mangwa kar khadim ko diya aur toota hua pyala Aisha ke ghar chhod diya!\"</li></ul>",
    englishText: "<p>'Your mother felt jealous': The Prophet's sublime forbearance when a dish was broken:</p><ul><li><strong>Anas (may Allah be pleased with him) reported:</strong> \"While the Prophet (ﷺ) was at `Aisha's dwelling, another Mother of the Believers dispatched a dish of food with a servant. `Aisha struck the servant's hand causing the bowl to shatter and spill. The Prophet (ﷺ) smiled gently, gathered the fragments and food, remarking: 'Your mother felt jealous!' He then detained the servant until obtaining an unbroken bowl from `Aisha to replace the broken one!\"</li></ul>",
    summaryMessage: "Gharelu noak-jhoank aur fitri rashk par aapa khone ke bajaye muskurana aur adl ke sath maamla suljhana Sayyid-ul-Mursaleen ka azeem tareen akhlaaq hai.",
    summaryMessageEnglish: "Responding to domestic jealousy with good-humored equanimity and equitable restitution reflects sublime prophetic wisdom."
  },
  // 159
  {
    id: 159,
    chapterId: 108,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir (may Allah be pleased with him):",
    urduText: "<p>Jannat mein Hazrat Umar ka mahal dekh kar Nabi (ﷺ) ka unki ghayrat ka lihaz rakhna:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Maine khwab mein Jannat mein dakhil hokar ek azeem mahal dekha. Maine pucha: 'Yeh mahal kiska hai?' Farishton ne kaha: 'Yeh Umar bin Al-Khattab ka hai!' Maine us mahal ke andar jaana chaha, lekin aye Umar! Mujhe tumhari ghayrat yaad aa gayi is liye main andar dakhil nahi hua!\" Yeh sun kar Hazrat Umar ro pade aur arz kiya: 'Ya Rasoolullah! Kya main aap par ghayrat karunga?'\"</li></ul>",
    englishText: "<p>The Prophet honoring `Umar's Ghirah by refraining from entering his palace in Paradise:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"I entered Paradise and beheld a splendid palace. I inquired: 'Whose palace is this?' The angels answered: 'It belongs to `Umar bin Al-Khattab.' I wished to enter it, but O `Umar, I recalled your sense of Ghirah and refrained! `Umar wept, exclaiming: 'Could I ever feel Ghirah toward you, O Messenger of Allah?!'\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram ki ghayrat aur unke jazbaat ka lihaz rakhna Nabi Kareem (ﷺ) ki azeem qadr-dani thi.",
    summaryMessageEnglish: "Honoring the personal sensitivities and protective honor of noble companions highlights prophetic empathy."
  },
  // 160
  {
    id: 160,
    chapterId: 108,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Hazrat Umar ke jannati mahal aur unke girya karne ka doosra tareeq:</p><ul><li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne farmaya: 'Maine khwab mein ek aurat ko mahal ke paas wuzu karte dekha. Maine pucha kiska mahal hai? Kaha gaya Umar ka. Mujhe Umar ki ghayrat yaad aayi toh main peeth pher kar laut aaya.' Umar ne ro kar kaha: 'Mere maa baap aap par qurban ya Rasoolullah! Kya main aap par ghayrat karunga?'\"</li></ul>",
    englishText: "<p>Corroboration of the heavenly palace and `Umar's tearful humility:</p><ul><li><strong>Abu Huraira (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) described seeing a woman making ablution near a palace belonging to `Umar, turning away out of respect for `Umar's Ghirah. `Umar wept: 'May my parents be ransomed for you, O Messenger of Allah! Would I ever feel Ghirah against you?'\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ki shaan-e-rehmat ne Sahaba ke dil mein aisi aqeedat paida ki jo dunya ki har cheez par bhari thi.",
    summaryMessageEnglish: "The Prophet's delicate courtesy earned him unparalleled devotion from his noble companions."
  },
  // 161
  {
    id: 161,
    chapterId: 109,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    urduText: "<p>'Rabbu Muhammad' aur 'Rabbu Ibrahim': Narazgi aur khushi mein Hazrat Aisha ke alfaaz ko pehchanna:</p><ul><li><strong>Rasoolullah (ﷺ) ne Hazrat Aisha se farmaya:</strong> \"Main bakhoobi jaan leta hoon jab tum mujh se khush hoti ho aur jab mujh se rooth jaati (naraz) hoti ho!\" Hazrat Aisha ne pucha: 'Aap kaise jaan lete hain?' Aap (ﷺ) ne farmaya: \"Jab tum mujh se raazi hoti ho toh qasam khate waqt kehti ho: <em>'La wa Rabbi Muhammad' (Nahi, Muhammad ke Rab ki qasam)</em>; aur jab tum naraz hoti ho toh kehti ho: <em>'La wa Rabbi Ibrahim' (Nahi, Ibrahim ke Rab ki qasam)</em>!\" Hazrat Aisha ne arz kiya: 'Khuda ki qasam ya Rasoolullah! Aapne sach farmaya, main sirf aapka naam chhodti hoon (dil se mohabbat kabhi nahi chhoot-ti)!'\"</li></ul>",
    englishText: "<p>The Prophet discerning `Aisha's state of mood through her choice of oaths:</p><ul><li><strong>Allah's Messenger (ﷺ) said to `Aisha:</strong> \"I certainly know when you are pleased with me and when you are upset with me!\" She asked: 'From what do you recognize that?' He replied: \"When pleased, you swear: <em>'No, by the Lord of Muhammad!'</em> But when upset, you swear: <em>'No, by the Lord of Abraham!'</em> `Aisha admitted: 'By Allah, you have spoken truth, O Messenger of Allah; I omit only your name, but never your love in my heart!'\"</li></ul>",
    summaryMessage: "Biwi ke naaz-o-ada aur uske mizaj ki tabdeeli ko khoob samajhna aur narmi barna kamil shohar ki nishani hai.",
    summaryMessageEnglish: "Understanding a spouse's subtle emotional nuances with humor and tender tolerance reflects ideal marital intimacy."
  },
  // 162
  {
    id: 162,
    chapterId: 110,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Khadijah (رضي الله عنها) ki yaad par Hazrat Aisha ka fitri rashk bayaan karna:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Maine Nabi Kareem (ﷺ) ki kisi biwi par itna rashk (ghairat) nahi kiya jitna Hazrat Khadijah par kiya halanke maine unhein kabhi nahi dekha tha! Lekin Nabi Kareem (ﷺ) unka zikr itni kasrat se farmate the ke jab bhi bakri zibah hoti toh unki saheliyon ke gharon mein hissa bhejte the! Aur Allah ne Aap ko hukm diya tha ke Khadijah ko Jannat mein motiyon ke mahal ki khush-khabri dein jahan na koi shor hoga na ranj!\"</li></ul>",
    englishText: "<p>`Aisha's natural jealousy regarding the enduring memory of Khadija:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"I never felt as jealous of any of the Prophet's wives as I felt of Khadija, though I never saw her! For Allah's Messenger (ﷺ) remembered and praised her so frequently; whenever he slaughtered a sheep, he dispatched portions to her friends! And Allah commanded him to convey glad tidings to Khadija of a palace of pearls in Paradise with neither clamor nor toil!\"</li></ul>",
    summaryMessage: "Guzishta marhooma biwi ki wafa aur uski saheliyon ke sath husn-e-sulook karna azeem Nabawi wafa-daari hai.",
    summaryMessageEnglish: "Cherishing the memory and honoring the friends of a deceased spouse represents supreme prophetic fidelity."
  },
  // 163
  {
    id: 163,
    chapterId: 111,
    narrator: "Hazrat Miswar bin Makhrama (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Miswar bin Makhrama (may Allah be pleased with him):",
    urduText: "<p>'Fatima mera tukda hai': Bibi Fatima par sautan laane ki mumaana'at aur Nabi (ﷺ) ka minbar par khutba:</p><ul><li><strong>Hazrat Miswar bin Makhrama (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ko minbar par farmate hue suna: 'Banu Hisham bin Al-Mugheera ne mujh se ijazat maangi ke woh apni beti (Juwayriya bint Abi Jahl) ka nikah Ali bin Abi Talib se kar dein. Suno! Main iski hargiz ijazat nahi deta, phir ijazat nahi deta, phir ijazat nahi deta! Haan agar Ali meri beti ko talaq de de aur unki beti se shadi kar le toh alag baat hai! Kyunki Fatima mera tukda hai, jo cheez usey takleef deti hai woh mujhe takleef deti hai, aur jo cheez usey satati hai woh mujhe satati hai! Khuda ki qasam, Allah ke dushman ki beti aur Allah ke Rasool ki beti ek mard ke nikah mein jama nahi ho saktein!' Chunanche Hazrat Ali ne us rishte ko hamesha ke liye chhod diya!\"</li></ul>",
    englishText: "<p>'Fatima is part of me': The Prophet forbidding co-marriage with Abu Jahl's daughter upon Fatima:</p><ul><li><strong>Al-Miswar bin Makhrama (may Allah be pleased with him) reported:</strong> \"I heard Allah's Messenger (ﷺ) declare from the pulpit: 'The clan of Hisham bin Al-Mughira sought my permission to marry their daughter to `Ali bin Abi Talib. Behold! I grant no permission, nor shall I ever grant permission, unless `Ali divorces my daughter and weds theirs! For Fatima is a part of me: whatever troubles her troubles me, and whatever harms her harms me! By Allah, the daughter of the enemy of Allah and the daughter of the Messenger of Allah shall never be united under one man!' Thereupon `Ali abandoned the proposal completely!\"</li></ul>",
    summaryMessage: "Syeda Fatima Az-Zahra (رضي الله عنها) ka maqam-o-martaba tamaam jahanon ki auraton se aala hai; unki dil-azari Rasoolullah (ﷺ) ki dil-azari hai.",
    summaryMessageEnglish: "Fatima holds an unmatched spiritual station; guarding her heart was an imperative extension of honoring the Prophet."
  },
  // 164
  {
    id: 164,
    chapterId: 112,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Alamaat-e-Qiyamat mein auraton ki kaseer taadad aur mardon ki qillat ki peshangoi:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ko farmate hue suna: 'Qiyamat ki nishaniyon mein se yeh hai ke ilm utha liya jayega, jahalat phel jayegi, zina aam ho jayega, sharab-noshi badh jayegi, mard kam ho jayenge aur auratein itni zyada ho jayengi ke pachaas (50) auraton ka nigran sirf ek mard hoga!'\"</li></ul>",
    englishText: "<p>Prophecy of the end times: Scarcity of men and prevalence of women:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) narrated:</strong> \"I heard Allah's Messenger (ﷺ) say: 'Among the portents of the Hour are that knowledge will be taken away, ignorance will prevail, fornication will be widespread, alcohol will be openly consumed, men will diminish, and women will proliferate until fifty women are maintained by a single man!'\"</li></ul>",
    summaryMessage: "Aakhri zamane mein fitnon ke urooj par imaan aur iffat ki hifazat karna sab se bada jihad hoga.",
    summaryMessageEnglish: "Guarding chastity and faith amid end-time tribulations represents the greatest spiritual struggle."
  },
  // 165
  {
    id: 165,
    chapterId: 113,
    narrator: "Hazrat Uqbah bin Aamir (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Uqba bin 'Amir (may Allah be pleased with him):",
    urduText: "<p>'Al-Hamwu al-Mawt' (Dewar/Jeth maut ki tarah hai): Ghair-mehram auraton ke paas tanhai mein jaane ki sakht mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"(Ghair-mehram) auraton ke paas tanhai mein dakhil hone se bacho!\" Ek Ansari Sahabi ne arz kiya: 'Ya Rasoolullah! Dewar (shohar ke bhai ya qareebi rishtedar) ke baare mein kya hukm hai?' Aap (ﷺ) ne farmaya: 'Dewar toh maut hai (yaani fitne aur tabahi ke aetibar se maut ki tarah khatarnaak hai)!'\"</li></ul>",
    englishText: "<p>'The in-law is death': Warning against private seclusion with non-mahram in-laws:</p><ul><li><strong>Allah's Messenger (ﷺ) cautioned:</strong> \"Beware of entering upon women in seclusion!\" An Ansari man asked: 'O Messenger of Allah, what of the husband's in-laws (such as brother-in-law)?' He replied: 'The in-law is death (the gravest peril for moral destruction)!'\"</li></ul>",
    summaryMessage: "Dewar aur jeth ke sath be-takallufi aur tanhai se bachna laazmi hai kyunki wahan fitne ka andesha sab se zyada hota hai.",
    summaryMessageEnglish: "Casual seclusion with brothers-in-law is strictly barred because familiarity masks immense moral peril."
  },
  // 166
  {
    id: 166,
    chapterId: 114,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Baghair mehram ke aurat ke sath khilwat (tanhai) aur safar karne ki mumaana'at:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Koi mard kisi aurat ke sath tanhai mein hargiz na baithe magar is haal mein ke uske sath uska mehram maujood ho; aur koi aurat kisi mehram ke baghair safar na kare!\" Ek shakhs ne uth kar arz kiya: 'Ya Rasoolullah! Meri biwi Hajj ke liye nikal chuki hai jabke mera naam falaan ghazwa (jihad) ke lashkar mein likha gaya hai?' Aap (ﷺ) ne farmaya: 'Wapas jao aur apni biwi ke sath Hajj ada karo!'\"</li></ul>",
    englishText: "<p>Prohibiting private seclusion without a Mahram and prioritizing spousal pilgrimage guardianship:</p><ul><li><strong>The Prophet (ﷺ) instructed:</strong> \"No man should be in private seclusion with a woman unless accompanied by a Mahram; nor should a woman travel without a Mahram!\" A man stood asking: 'O Messenger of Allah, my wife has departed for Hajj while I have been enlisted for such-and-such military campaign?' The Prophet (ﷺ) ordered: 'Turn back and perform Hajj alongside your wife!'\"</li></ul>",
    summaryMessage: "Aurat ki hifazat aur izzat ke liye mehram ka sath hona farz hai, yahan tak ke nafl jihad par biwi ke sath Hajj ko tarjeeh di gayi.",
    summaryMessageEnglish: "Providing a male Mahram's protection for a traveling woman takes priority even over voluntary military expeditions."
  },
  // 167
  {
    id: 167,
    chapterId: 115,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Ansari aurat ki baat akele sun kar Ansar se be-panah mohabbat ka ailaan:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Ek Ansari aurat Nabi Kareem (ﷺ) ke paas aayi. Aap (ﷺ) ne ek taraf hokar (khuli jagah mein jahan log dekh rahe the magar aawaz nahi sun rahe the) uski hajat suni aur farmaya: 'Khuda ki qasam! Tum Ansar log mere nazdeek tamaam logon se zyada mehboob ho!'\"</li></ul>",
    englishText: "<p>Granting an Ansari woman a discreet hearing and professing love for the Ansar:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"An Ansari woman approached the Prophet (ﷺ). He stepped aside into an open, visible area to hear her private counsel and affirmed: 'By Allah, you the Ansar are the most beloved of people to me!'\"</li></ul>",
    summaryMessage: "Aurat ki hajat aur masail ko ahtiram aur parde ke sath sunna rehmat-e-aalam ka shiaar tha.",
    summaryMessageEnglish: "Listening to women's grievances with dignified accessibility in open view reflects true prophetic leadership."
  },
  // 168
  {
    id: 168,
    chapterId: 116,
    narrator: "Ummul Momineen Hazrat Umme Salama (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Um Salama (may Allah be pleased with her):",
    urduText: "<p>Mukhan-nath (khawaja-sira/effeminate man) ka aurat ke jism ki banawat bayaan karne par ghar se nikaalna:</p><ul><li><strong>Hazrat Umme Salama (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) mere paas the aur ghar mein ek mukhan-nath (jis par auraton ka parda laazim nahi samjha jata tha) baitha tha. Usne mere bhai Abdullah bin Abi Umayyah se kaha: 'Agar kal Ta'if fatah ho jaye toh Ghailan ki beti se shadi karna, kyunki aate waqt uske pet par chaar shikan (bal) padte hain aur jaate waqt aath bal dikhte hain!' Nabi Kareem (ﷺ) ne jab yeh suna toh farmaya: 'Yeh shakhs auraton ke posheeda aousaaf jaanta hai; khabardar! Ab yeh kabhi tumhare gharon mein dakhil na hone paaye!' Chunanche Aap ne usey shehar-badar farma diya!\"</li></ul>",
    englishText: "<p>Expelling an effeminate man from domestic quarters for describing women's private anatomy:</p><ul><li><strong>Umm Salama (may Allah be pleased with her) reported:</strong> \"While the Prophet was in her home, an effeminate man was present who whispered to her brother: 'If Ta'if is conquered tomorrow, seek the daughter of Ghailan, for she approaches with four abdominal folds and departs with eight!' Hearing this anatomical description, the Prophet (ﷺ) ordered: 'This man discerns women's private features; never permit him into your households again!' He subsequently banished him!\"</li></ul>",
    summaryMessage: "Parde aur ghar ki auraton ki posheedagi ka tahaffuz har musalman par laazmi hai.",
    summaryMessageEnglish: "Preserving feminine modesty and domestic sanctuary requires barring anyone who violates private decorum."
  },
  // 169
  {
    id: 169,
    chapterId: 117,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Chadar ke parde mein Habshiyon ke khel dekhne ka doosra tareeq:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) mujhe apni chadar se dhaanp kar khada kiye rahe aur main masjid ke sehan mein Habshiyon ke kartab dekhti rahi yahan tak ke main khud thak kar wapas laut aayi!\"</li></ul>",
    englishText: "<p>Reaffirming the Prophet screening `Aisha with his cloak while she watched spear sports:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"The Prophet (ﷺ) shielded me with his cloak while I observed the Abyssinians playing in the mosque courtyard until I was fully content and retired!\"</li></ul>",
    summaryMessage: "Shohar ko chahiye ke biwi ki khushi aur jaiz tafreeh ka khayal rakhe.",
    summaryMessageEnglish: "Husbands should graciously accommodate the innocent recreational preferences of their spouses."
  },
  // 170
  {
    id: 170,
    chapterId: 118,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Sauda ka raat ko qazaye-hajat ke liye nikalna aur parde ki aayat ke baad zaroorat ke liye bahar nikalne ki ijazat:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Hazrat Sauda bint Zam'ah raat ko qazaye-hajat ke liye bahar nikleen (kyunki woh lambe qadd ki theen aur pehchan li jati theen). Hazrat Umar ne dekh kar farmaya: 'Aye Sauda! Tum hum se chhip nahi saktin!' Sauda ne wapas aakar Nabi (ﷺ) se zikr kiya jabke Aap sham ka khana kha rahe the. Usi waqt wahi nazil hui aur Nabi (ﷺ) ne farmaya: 'Beshak Allah Ta'ala ne tumhein apni zarooriyaat ke liye bahar nikalne ki ijazat di hai!'\"</li></ul>",
    englishText: "<p>Divine permission for women to go out for legitimate necessities established:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"Sauda bint Zam`a went out at night for her need, and `Umar recognized her tall stature calling out: 'By Allah, Sauda, you cannot hide from us!' She returned to the Prophet (ﷺ) during supper and reported it. Revelation descended and the Prophet (ﷺ) decreed: 'Indeed, Allah has permitted you women to go out for your genuine necessities!'\"</li></ul>",
    summaryMessage: "Parde ke bawajood sharai zaroorat aur haajat ke liye aurat ka ghar se ba-waqar tareeqe se nikalna bilkul jaiz hai.",
    summaryMessageEnglish: "Observing modesty does not preclude women from venturing outside for authentic personal necessities."
  },
  // 171
  {
    id: 171,
    chapterId: 119,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Salim's father (may Allah be pleased with him):",
    urduText: "<p>Masjid jaane ki ijazat maangne par aurat ko na rokne ka farmaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab tum mein se kisi ki biwi masjid mein (namaz ke liye) aane ki ijazat maange, toh usey mat roko!\"</li></ul>",
    englishText: "<p>Command not to forbid women from attending prayers in the mosque upon request:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"If the wife of any one of you seeks permission to attend the mosque, he should not prevent her!\"</li></ul>",
    summaryMessage: "Baghair khushboo aur saadgi ke sath aurat ka masjid mein ba-jamaat namaz ke liye aana jaiz hai.",
    summaryMessageEnglish: "Women may attend congregational prayers in mosques provided they observe modesty and avoid perfume."
  },
  // 172
  {
    id: 172,
    chapterId: 120,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Raza'i chacha ko ghar dakhil hone ki ijazat milna:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Mere raza'i chacha ne aane ki ijazat maangi toh maine inkaar kiya yahan tak ke Nabi (ﷺ) se pucha. Aap (ﷺ) ne farmaya: 'Woh tumhara chacha hai, pas usey apne paas dakhil hone do!'\"</li></ul>",
    englishText: "<p>Confirming foster uncles as lawful mahrams permitted entry:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"My foster uncle sought entry; I refused until asking the Prophet (ﷺ). He answered: 'He is your uncle, so permit him to enter upon you!'\"</li></ul>",
    summaryMessage: "Raza'at ke zariye banne wale mehram rishton ke sath parde ki pabandi nahi hoti.",
    summaryMessageEnglish: "Foster mahram relatives established through milk-kinship share the domestic access of biological kin."
  },
  // 173
  {
    id: 173,
    chapterId: 121,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Mas`ud (may Allah be pleased with him):",
    urduText: "<p>Aurat ka kisi doosri aurat ke husn-o-jamal ko apne shohar ke samne bayaan karne ki sakht mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Koi aurat kisi doosri aurat se mil kar (uski jismaani banawat aur husn ko) apne shohar ke samne is tarah bayaan na kare jaise uska shohar usey apni aankhon se dekh raha ho!\"</li></ul>",
    englishText: "<p>Prohibiting a woman from describing another woman's physical attributes to her husband:</p><ul><li><strong>The Prophet (ﷺ) warned:</strong> \"No woman should physically touch or observe another woman so as to describe her bodily charms to her husband as though he were gazing directly upon her!\"</li></ul>",
    summaryMessage: "Doosri aurat ke husn ko shohar ke samne bayaan karna dilon mein fitna, be-wafaai aur tabahi paida karta hai.",
    summaryMessageEnglish: "Describing another woman's anatomy to a spouse inflames illicit desires and poisons marital loyalty."
  },
  // 174
  {
    id: 174,
    chapterId: 121,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Ghair-aurat ki jismaani siffat bayaan karne ki mumaana'at ka doosra tareeq:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Aurat doosri aurat ke jism ko chhoo kar ya dekh kar apne shohar ke samne aisi tafseel bayaan na kare jaise shohar usey barah-e-raast dekh raha ho!\"</li></ul>",
    englishText: "<p>Reaffirming the strict prohibition against detailing feminine charms to spouses:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"A woman must not depict the bodily charms of another woman to her husband in such detail that it resembles direct sight!\"</li></ul>",
    summaryMessage: "Aankhon aur khayalat ki pakeezgi rakhna har musalman jode par farz hai.",
    summaryMessageEnglish: "Guarding the imagination and gaze from illicit temptations preserves marital chastity."
  },
  // 175
  {
    id: 175,
    chapterId: 122,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Hazrat Sulaiman (عليه السلام) ka baghair 'Insha'Allah' kahe biwiyon ke paas jaane ka waqia:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Hazrat Sulaiman (عليه السلام) ne farmaya: 'Aaj raat main apni sau (100) biwiyon ke paas jaunga aur har ek se ek aisa bacha paida hoga jo Allah ki raah mein jihad karega!' Farishte ne kaha: 'Kahiye: Insha'Allah (agar Allah ne chaha)!' Lekin woh (bhool kar) kehna bhool gaye. Unhone sab ke paas dhar-aaya magar siwaye ek biwi ke kisi ke haan bacha na hua aur woh bhi na-mukammal (aadha) bacha paida hua!\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Qasam hai us Zaat ki jis ke qabze mein meri jaan hai! Agar Hazrat Sulaiman 'Insha'Allah' keh dete toh unki qasam na toot-ti aur woh sab ke sab ghudsawaar hokar Allah ki raah mein jihad karte!\"</li></ul>",
    englishText: "<p>Prophet Solomon's omission of 'Insha'Allah' regarding offspring and the necessity of divine reliance:</p><ul><li><strong>The Prophet (ﷺ) recounted:</strong> \"Solomon vowed: 'Tonight I shall visit a hundred wives, each of whom will give birth to a warrior fighting in Allah's cause!' The angel prompted: 'Say: If Allah wills (Insha'Allah)!' Yet he forgot to say it. He visited them all, but none bore a child except one who delivered a half-formed infant!\"</li><li><strong>The Prophet (ﷺ) asserted:</strong> \"By Him in Whose Hand is my soul! Had he said 'Insha'Allah', his oath would not have been breached, and every one of those sons would have ridden as a knight striving in the path of Allah!\"</li></ul>",
    summaryMessage: "Har azm aur irade ke sath 'Insha'Allah' kehna aur qudrat-e-ilahi par bharosa karna laazmi hai.",
    summaryMessageEnglish: "Anchoring every plan in 'Insha'Allah' recognizes divine sovereignty over all human endeavor."
  },
  // 176
  {
    id: 176,
    chapterId: 123,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Safar se laut kar raat ke waqt achanak ghar dakhil hone ki na-pasandagi:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) is baat ko na-pasand farmate the ke koi shakhs safar se wapas aakar raat ke waqt achanak apne ghar walo ke paas dakhil ho!\"</li></ul>",
    englishText: "<p>Dislike of startling the household by returning unexpectedly from journeys at night:</p><ul><li><strong>Jabir bin `Abdullah (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) disliked that a traveler should arrive home unexpectedly at night to his family!\"</li></ul>",
    summaryMessage: "Safar se wapsi par biwi ko pehle aagah karna taake woh safai aur singhar kar sake sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Announcing one's arrival from long travel allows the spouse to groom and prepare comfortably."
  },
  // 177
  {
    id: 177,
    chapterId: 123,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Taweel safar ke baad achanak raat ko dakhil na hone ki hidayat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab tum mein se koi shakhs lambe arsay tak safar mein ghayab rahe, toh usey chahiye ke raat ke waqt achanak apne ghar walo ke paas na pohanche!\"</li></ul>",
    englishText: "<p>Command against surprising family at night after prolonged absence:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"When any of you has been away on an extended journey, he should not return to his family unannounced at night!\"</li></ul>",
    summaryMessage: "Ghar walo ke aitebaar aur shubhaat se bachne ke liye safar se din ke waqt aana ya khabar dekar aana behtar hai.",
    summaryMessageEnglish: "Avoiding unexpected nighttime arrivals preserves mutual trust and domestic dignity."
  },
  // 178
  {
    id: 178,
    chapterId: 124,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir (may Allah be pleased with him):",
    urduText: "<p>Hazrat Jabir ka tez chalne ki wajah batana aur Nabi (ﷺ) ka bistar ki naseehat farmana:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Hum ek ghazwe se laut rahe the toh maine apna oont tezi se daudaya. Nabi (ﷺ) ne pucha: 'Itni jaldi kyu kar rahe ho?' Maine kaha: 'Maine nayi shadi ki hai!' Aap ne pucha: 'Kunwari se ya bewa se?' Maine bataya: 'Bewa se!' Phir Aap (ﷺ) ne farmaya: 'Jab tum ghar pohancho toh narmi aur zahanat se qayam karna.' Aur farmaya: 'Bistar ka intezam kar lena!'\"</li></ul>",
    englishText: "<p>Jabir's haste to rejoin his newlywed bride and prophetic counsel on domestic arrangements:</p><ul><li><strong>Jabir (may Allah be pleased with him) related:</strong> \"Returning from a battle, I urged my camel rapidly. The Prophet asked why I hastened; I replied: 'I am newly married!' After inquiring about my bride, he advised: 'When you arrive, act with wisdom and affection, and prepare proper bedding!'\"</li></ul>",
    summaryMessage: "Nayi azdawaji zindagi mein mohabbat, sukoon aur munasib gharelu asbaab faraham karna lazim hai.",
    summaryMessageEnglish: "Fostering affectionate domestic comfort is essential for establishing stable newlywed life."
  },
  // 179
  {
    id: 179,
    chapterId: 124,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Biwi ko tayyari aur zeenat ka moqa dene ke liye raat ke dukhool se roknay ki hikmat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab tum raat ke waqt shahar pohancho toh apne ghar walo ke paas dakhil na ho, yahan tak ke jis aurat ka shohar ghayab tha woh zere-naaf baal saaf kar le aur bikhre baalon wali kangi karke zeenat ikhtiyar kar le!\"</li></ul>",
    englishText: "<p>The psychological and hygienic wisdom of delaying domestic entry until dawn:</p><ul><li><strong>The Prophet (ﷺ) stated:</strong> \"If you arrive in town by night, do not enter upon your family until the woman whose husband was away has removed excess body hair and the woman with disheveled hair has combed it!\"</li></ul>",
    summaryMessage: "Biwi ki safai-suthrai aur shohar ke samne khoobsurat ban kar aane ka moqa dena sunnat-e-nabawi ka azeem adab hai.",
    summaryMessageEnglish: "Allowing a spouse time for hygienic grooming before reunion preserves romantic allure and mutual delight."
  },
  // 180
  {
    id: 180,
    chapterId: 124,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Oont ke daudne aur Madinah mein dakhil hone ke aadaab ka doosra tareeq:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne mere sust oont ko tez kiya aur jab Madinah qareeb aaya toh farmaya: 'Thehar jao yahan tak ke din chadh jaye taake bikhre baalon wali kangi kar le aur ghayab shohar ki biwi safai mukammal kar le!'\"</li></ul>",
    englishText: "<p>Further transmission of the camel spurring and waiting until daylight before reunion:</p><ul><li><strong>Jabir (may Allah be pleased with him) reported:</strong> \"The Prophet energized my fatigued camel, and near Medina instructed: 'Halt until morning so that wives may comb their hair and prepare for their returning husbands!'\"</li></ul>",
    summaryMessage: "Azdawaji talluqaat mein husn-o-jamal aur paakeezgi ko bar-qarar rakhna deen ki azeem taleem hai.",
    summaryMessageEnglish: "Nurturing physical elegance and personal hygiene within marriage is a cornerstone of prophetic guidance."
  },
  // 181
  {
    id: 181,
    chapterId: 125,
    narrator: "Hazrat Abu Hazim (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Hazim (may Allah be pleased with him):",
    urduText: "<p>Jang-e-Uhud mein Syeda Fatima aur Hazrat Ali ka Nabi Kareem (ﷺ) ke zakhmon ka ilaj karna:</p><ul><li><strong>Hazrat Sahl bin Sa'd As-Sa'idi (رضي الله عنه) ne farmaya:</strong> \"Jang-e-Uhud ke din Nabi Kareem (ﷺ) ka chehra-e-mubarak zakhmi hua, daant shaheed hua aur khud toot kar sar mein dhas gaya. Syeda Fatima (رضي الله عنها) khoon dho rahi theen aur Hazrat Ali (رضي الله عنه) dhaal mein paani daal kar baha rahe the. Jab Fatima ne dekha ke paani se khoon aur tezi se nikal raha hai, toh unhone boriya ka ek tukda jala kar uski raakh zakhmon par chipka di, jis se khoon foran behna band ho gaya!\"</li></ul>",
    englishText: "<p>Fatima and `Ali tending to the wounds of the Prophet at the Battle of Uhud:</p><ul><li><strong>Sahl bin Sa`d As-Sa`idi (may Allah be pleased with him) reported:</strong> \"On the day of Uhud, the Prophet's face was wounded, his tooth chipped, and his helmet smashed. Fatima was washing the blood while `Ali poured water from a shield. When Fatima realized water only increased bleeding, she burned a mat fragment and applied the ashes directly, whereupon the hemorrhage immediately ceased!\"</li></ul>",
    summaryMessage: "Beti aur daamaad ki taraf se walid ki dukh-dard mein khidmat aur jan-fishani azeem khandani husn hai.",
    summaryMessageEnglish: "Filial devotion demonstrated by Fatima and `Ali during crisis represents the epitome of familial love."
  },
  // 182
  {
    id: 182,
    chapterId: 126,
    narrator: "Hazrat Abdur Rahman bin Abis (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdur-Rahman bin `Abis (may Allah be pleased with him):",
    urduText: "<p>Namaz-e-Eid ke baad Nabi Kareem (ﷺ) ka auraton ke paas jakar khusoosi khutba aur sadqah ki targheeb dena:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Eid ki namaz padhayi, phir khutba diya. Phir Aap (ﷺ) Hazrat Bilal ke humrah auraton ki taraf tashreef le gaye kyunki Aap ne mehsoos kiya ke auratein khutba nahi sun saki theen. Aap (ﷺ) ne unhein naseehat farmayi aur aakhirat ki yaad dila kar sadqah karne ka hukm diya. Khawateen ne apni baaliyan, angoothiyan aur zewaraat utaar kar Hazrat Bilal ki chadar mein daalna shuru kar diye!\"</li></ul>",
    englishText: "<p>The Prophet addressing women specifically on Eid and encouraging charity:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) related:</strong> \"The Prophet (ﷺ) concluded the Eid prayer and sermon, then crossed over to the women accompanied by Bilal, suspecting they had not heard. He exhorted them to piety and urged charity. The women began tossing their earrings, rings, and necklaces into Bilal's spread garment!\"</li></ul>",
    summaryMessage: "Khawateen ki taleem-o-tarbiyat par khusoosi tawajjoh dena aur unhein sadqah-o-khairaat ki targheeb dena Sunnat-e-Nabawi hai.",
    summaryMessageEnglish: "Directing dedicated spiritual instruction and charitable appeals toward women is an essential prophetic legacy."
  },
  // 183
  {
    id: 183,
    chapterId: 127,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Abu Bakr ka beti ko daantna aur Nabi (ﷺ) ke aaraam ki khatir Hazrat Aisha ka sabr:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Haar gum hone ke waqt jab paani na hone ki wajah se log pareshan hue, toh mere walid Hazrat Abu Bakr Siddiq (رضي الله عنه) mere paas aaye aur sakht gusse mein mujhe daanta aur apne hath se meri kokh (pehlu) mein kohni maari! Mujhe sakht dard hua magar maine harkat tak na ki kyunki Rasoolullah (ﷺ) ka sar-e-mubarak meri raan par tha aur Aap aaraam farma rahe the (taake Aap ki neend mein khalal na aaye)!\"</li></ul>",
    englishText: "<p>Abu Bakr's fatherly reprimand and `Aisha enduring pain to preserve the Prophet's rest:</p><ul><li><strong>`Aisha (may Allah be pleased with her) narrated:</strong> \"When people were detained seeking the lost necklace without water, my father Abu Bakr entered upon me angrily reproaching me and prodded my flank forcefully with his hand! Despite the acute pain, I did not stir an inch solely because Allah's Messenger (ﷺ) was resting his head upon my thigh and sleeping peacefully!\"</li></ul>",
    summaryMessage: "Shohar ke aaraam-o-sukoon ki khatir takleef par sabr karna aur walidain ki sarzanish ko bardasht karna azeem imaan ka saboot hai.",
    summaryMessageEnglish: "Enduring physical discomfort patiently to safeguard a sleeping spouse's rest reflects monumental devotion."
  }
];

// Write out to scripts/b67-data-part5.mjs
const fileContent = `// Book 67 Part 5 Data (Hadiths 146-183)
export const b67Part5Hadiths = ${JSON.stringify(part5Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b67-data-part5.mjs', fileContent, 'utf8');
console.log('Successfully written b67-data-part5.mjs with', part5Hadiths.length, 'hadiths');

