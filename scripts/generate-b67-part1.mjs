// scripts/generate-b67-part1.mjs
// Book 67: Wedlock, Marriage (Kitab an-Nikah)
// Part 1: Hadiths 1-35

import fs from 'fs';

const part1Hadiths = [
  // 1
  {
    id: 1,
    chapterId: 1,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Teen afrad ka Ummahat-ul-Momineen ke paas aakar Nabi (ﷺ) ki ibadat ke baare mein daryaft karna aur rahbaniyat ki mumaana'at:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Teen afraad Nabi Kareem (ﷺ) ki azwaaj-e-mutahharat ke gharon mein aaye aur Aap (ﷺ) ki ibadat ke baare mein maloomat lene lage. Jab unhein bataya gaya toh unhone is ibadat ko kam samjha aur aapas mein kaha: 'Hamara Rasoolullah (ﷺ) se kya muqabla! Allah ne Aap ke agle pichle gunah maaf farma diye hain.' Un mein se ek ne kaha: 'Main saari zindagi raat bhar namaz padha karunga.' Doosre ne kaha: 'Main hamesha bila-nagha roza rakhunga aur kabhi iftar nahi karunga.' Aur teesre ne kaha: 'Main auraton se alag rahunga aur kabhi shadi nahi karunga.'\"</li><li><strong>Rasoolullah (ﷺ) tashreef laaye aur farmaya:</strong> \"Kya tumhi log ho jinhone aisi aisi baatein kahi hain? Suno! Khuda ki qasam, main tum sab se zyada Allah se darne wala aur Uska taqwa ikhtiyar karne wala hoon, lekin main roza rakhta bhi hoon aur iftar bhi karta hoon; raat ko namaz bhi padhta hoon aur sota bhi hoon; aur auraton se nikah bhi karta hoon! Pas jisne meri sunnat se moonh moda, uska mujh se koi talluq nahi!\"</li></ul>",
    englishText: "<p>Three men inquiring about the Prophet's worship from his wives and the prohibition of monasticism:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"Three men visited the dwellings of the Prophet's wives asking about his devotional practices. Upon being informed, they seemed to consider them modest in quantity and said: 'Where do we stand relative to the Prophet (ﷺ), whose prior and subsequent sins have been forgiven?' One declared: 'I shall pray all night endlessly.' Another pledged: 'I shall fast continuously every day without breaking.' The third vowed: 'I shall keep away from women and never marry.'\"</li><li><strong>Allah's Messenger (ﷺ) arrived and addressed them:</strong> \"'Are you the ones who said such-and-such? By Allah, I am the most fearful of Allah and mindful of Him among you all; yet I fast and break my fast, I pray at night and I sleep, and I marry women! Whoever turns away from my Sunnah is not of me!'\"</li></ul>",
    summaryMessage: "Nikah karna aur deen mein aiteqaad wa amal ka tawazun qayam rakhna sunnat-e-nabawi ka bunyadi sotoon hai.",
    summaryMessageEnglish: "Marriage and practicing moderate, balanced devotion constitute the cornerstone of the prophetic tradition."
  },
  // 2
  {
    id: 2,
    chapterId: 1,
    narrator: "Hazrat Urwah bin Az-Zubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Urwa (may Allah be pleased with him):",
    urduText: "<p>Surah An-Nisa ki aayat-e-nikah ke sabab-e-nuzool ke baare mein Hazrat Aisha se daryaft karna:</p><ul><li><strong>Hazrat Urwah ne farmaya:</strong> \"Maine Ummul Momineen Hazrat Aisha (رضي الله عنها) se Allah Ta'ala ke is farmaan ke baare mein pucha: <em>'Wa in khiftum alla tuqsitoo fil-yatama fankihoo ma taba lakum minan-nisaa'i mathna wa thulatha wa ruba'...' (Aur agar tumhein darr ho ke yateem ladkiyon ke baare mein insaaf na kar sakoge toh doosri auraton mein se jo pasand hon do-do, teen-teen, chaar-chaar se nikah kar lo)</em> (Surah An-Nisa: 3).\"</li><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Aye mere bhanje! Is aayat se murad woh yateem ladki hai jo apne sarparast (wali) ki tarbiyat mein ho aur uske maal mein shareek ho. Sarparast uske maal aur husn ki taraf raghbat karke us se aam auraton ke barabar mahr diye baghair nikah karna chahta tha. Allah Ta'ala ne unhein aisi yateem ladkiyon se nikah karne se mana farma diya jab tak ke woh unhein poora mahr na dein, aur unhein hukm diya ke woh unke alawa doosri auraton se nikah kar lein!\"</li></ul>",
    englishText: "<p>Urwa inquiring of Aisha regarding the legal context of the verse on polygyny and orphans:</p><ul><li><strong>'Urwa narrated:</strong> \"I asked `Aisha (may Allah be pleased with her) concerning the verse: <em>'If you fear that you cannot treat the orphan girls justly, then marry women of your choice, two or three or four...'</em> (Quran 4:3).\"</li><li><strong>`Aisha (may Allah be pleased with her) explained:</strong> \"O my nephew! This refers to an orphan girl under the guardianship of a guardian who shared her inheritance. Attracted by her wealth and beauty, he sought to marry her without granting her fair dowry customary among other women. Allah prohibited guardians from marrying such orphans unless they treated them equitably with full dowry, commanding them otherwise to seek marriage among other permissible women!\"</li></ul>",
    summaryMessage: "Yateem ladkiyon ke huqooq aur unke mahr ki hifazat karna deen-e-Islam ka azeem tareen adl hai.",
    summaryMessageEnglish: "Safeguarding the rights and full bridal endowments of orphan charges represents an imperative principle of Islamic justice."
  },
  // 3
  {
    id: 3,
    chapterId: 2,
    narrator: "Hazrat Alqama (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Alqama (may Allah be pleased with him):",
    urduText: "<p>Hazrat Uthman Ghani ka Hazrat Ibn Mas'ud ko nikah ki targheeb dena aur jawani yaad dilana:</p><ul><li><strong>Hazrat Alqama ne farmaya:</strong> \"Main Mina mein Hazrat Abdullah bin Mas'ud ke saath chal raha tha ke Hazrat Uthman Ghani (رضي الله عنه) unhein mile aur farmaya: 'Aye Abu Abdur-Rahman! Mujhe aap se ek zaroori baat karni hai.' Chunanche dono alag ho gaye. Hazrat Uthman ne farmaya: 'Aye Abu Abdur-Rahman! Kya hum aapka nikah kisi aisi nojawan dosheeza (bikrah) se na kar dein jo aapko aapke guzre hue daur-e-shabab ki yaad dila de?'\"</li><li><strong>Hazrat Abdullah bin Mas'ud (رضي الله عنه) ne jawab diya:</strong> \"Agar aap yeh kehte hain toh Rasoolullah (ﷺ) ne bhi hum se farmaya tha: 'Aye nojawano ki jama'at! Tum mein se jo koi nikah ke akhrajaat aur quwwat rakhta ho usey chahiye ke nikah kare; kyunki yeh nigaah ko neecha rakhta hai aur sharamgah ki hifazat karta hai; aur jo iski taaqat na rakhe woh roza rakhe kyunki roza uski shahwat ko todne wala (wija) hai!'\"</li></ul>",
    englishText: "<p>Caliph `Uthman encouraging Ibn Mas`ud to marry and citing the prophetic directive for youth:</p><ul><li><strong>'Alqama reported:</strong> \"While I was walking with `Abdullah bin Mas`ud at Mina, `Uthman approached him saying: 'O Abu `Abdur-Rahman, I have a private matter to discuss with you.' Stepping aside, `Uthman asked: 'Shall we not marry you to a young virgin who may revive your bygone youth?'\"</li><li><strong>`Abdullah replied:</strong> \"Since you propose this, Allah's Messenger (ﷺ) indeed enjoined upon us: 'O young people! Whoever among you possesses the means to marry should marry, for it lowers the gaze and guards modesty; and whoever is unable should resort to fasting, for fasting diminishes sexual desire!'\"</li></ul>",
    summaryMessage: "Isteta'at milte hi nikah karna paak-damani aur fitnon se bachao ka sab se motabar zariya hai.",
    summaryMessageEnglish: "Entering into wedlock upon possessing financial and physical means preserves moral chastity and lowers the gaze."
  },
  // 4
  {
    id: 4,
    chapterId: 2,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Nojawano ke liye nikah aur ghair-mustatee' ke liye roza rakhne ka mashhoor nabawi farmaan:</p><ul><li><strong>Hazrat Abdullah bin Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Hum Nabi Kareem (ﷺ) ke humrah the jabke hum nojawan the aur hamare paas koi maal-o-daulat na thi. Rasoolullah (ﷺ) ne hum se farmaya: 'Aye nojawano! Tum mein se jo koi nikah ki taaqat rakhta ho woh zaroor nikah kare; kyunki yeh nigaah ko behakne se rokkta hai aur sharamgah ki hifazat karta hai; aur jo shakhs iski isteta'at na rakhe usey chahiye ke roza rakhe, kyunki roza uski shahwat ke josh ko thanda karne ka zariya hai!'\"</li></ul>",
    englishText: "<p>The timeless prophetic counsel directed toward young adults concerning marriage and fasting:</p><ul><li><strong>`Abdullah (may Allah be pleased with him) narrated:</strong> \"We were young men in the company of the Prophet (ﷺ) possessing no wealth. Allah's Messenger (ﷺ) proclaimed: 'O young people! Whoever among you can afford the burden of marriage should marry, for it is more effective in lowering the gaze and safeguarding chastity; and whoever cannot afford it should fast, for fasting serves as a shield against carnal desires!'\"</li></ul>",
    summaryMessage: "Roza rakhna ghair-shadi-shuda nojawano ke liye shahwat par qabu paane ka roohani ilaj hai.",
    summaryMessageEnglish: "Fasting provides an effective spiritual discipline to temper passions when marital means are unavailable."
  },
  // 5
  {
    id: 5,
    chapterId: 4,
    narrator: "Hazrat Ata bin Abi Rabah (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Ata (may Allah be pleased with him):",
    urduText: "<p>Ummul Momineen Hazrat Maimoona ke janazay mein Hazrat Ibn Abbas ki naseehat aur Nabi (ﷺ) ki azwaaj ka zikr:</p><ul><li><strong>Hazrat Ata ne farmaya:</strong> \"Hum Hazrat Abdullah bin Abbas (رضي الله عنهما) ke humrah Sarif ke maqaam par Ummul Momineen Hazrat Maimoona (رضي الله عنها) ke janazay mein haazir the. Hazrat Ibn Abbas ne farmaya: 'Yeh Nabi Kareem (ﷺ) ki zawja-e-mutahhara hain; pas jab tum inka janaza uthao toh ise jhatka mat do aur na hilaao, balke narmi aur aahistagi se chalo; kyunki Nabi Kareem (ﷺ) ke nikah mein nau (9) azwaaj theen jin mein se aath (8) ke darmiyan Aap baari taqseem farmate the aur ek (Hazrat Sauda) ke liye baari muqarrar na thi kyunki unhone apni baari Hazrat Aisha ko heba kar di thi!'\"</li></ul>",
    englishText: "<p>Ibn `Abbas at the funeral of Maimuna and detailing the Prophet's nine wives:</p><ul><li><strong>'Ata reported:</strong> \"We accompanied Ibn `Abbas (may Allah be pleased with them) at the funeral of Ummul Momineen Maimuna at Sarif. Ibn `Abbas instructed: 'This is the blessed wife of the Prophet (ﷺ); when you bear her bier, do not jerk or jolt it violently, but walk gently and smoothly; for Allah's Messenger (ﷺ) had nine wives, among eight of whom he distributed regular nights, whereas one (Sauda) had gifted her assigned night to `Aisha!'\"</li></ul>",
    summaryMessage: "Ummahat-ul-Momineen ka ehtiram aur janazay mein azeem waqar-o-adab barta jana lazim hai.",
    summaryMessageEnglish: "Honoring the Mothers of the Believers with dignified reverence during funerary rites is an enduring duty."
  },
  // 6
  {
    id: 6,
    chapterId: 4,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Nabi Kareem (ﷺ) ki jismaani quwwat aur tamam azwaaj-e-mutahharat ke paas tashreef-awari:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ek hi raat mein apni tamaam azwaaj-e-mutahharat ke paas dhar-aate the (unke huqooq ada farmate the), aur us waqt Aap ke paas nau (9) azwaaj theen. Qatada kehte hain ke maine Anas se pucha: 'Kya Aap (ﷺ) mein itni quwwat thi?' Anas ne farmaya: 'Hum Sahaba aapas mein guftagu kiya karte the ke Aap (ﷺ) ko tees (30) mardon ke barabar jismaani quwwat bakhshi gayi thi!'\"</li></ul>",
    englishText: "<p>The extraordinary physical vitality and visits of the Prophet to his wives in a single night:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) would visit all his wives in a single night, and at that period he had nine wives. Qatada asked Anas: 'Did the Prophet possess the physical strength for that?' Anas replied: 'We companions used to say that he was endowed with the strength of thirty men!'\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ko roohani qurb ke saath be-misaal jismaani quwwat aur kamalat bhi ata kiye gaye the.",
    summaryMessageEnglish: "Along with spiritual perfection, the Prophet was granted exceptional physical vitality and wholesome strength."
  },
  // 7
  {
    id: 7,
    chapterId: 4,
    narrator: "Hazrat Sa'eed bin Jubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Sa`id bin Jubair (may Allah be pleased with him):",
    urduText: "<p>Hazrat Ibn Abbas ka Sa'eed bin Jubair ko nikah ki targheeb dena aur afzal-ul-ummat ki misal pesh karna:</p><ul><li><strong>Hazrat Sa'eed bin Jubair ne farmaya:</strong> \"Hazrat Abdullah bin Abbas (رضي الله عنهما) ne mujh se pucha: 'Kya tumne nikah kar liya hai?' Maine arz kiya: 'Nahi.' Unhone farmaya: 'Nikah karo! Kyunki is ummat ke sab se behtareen aur afzal tareen shakhs (yaani Sayyidina Muhammad ﷺ) tamaam logon se zyada azwaaj rakhne wale the!'\"</li></ul>",
    englishText: "<p>Ibn `Abbas encouraging Sa`id bin Jubair to marry, citing the example of the Prophet (ﷺ):</p><ul><li><strong>Sa`id bin Jubair reported:</strong> \"Ibn `Abbas (may Allah be pleased with them) asked me: 'Have you married?' I answered: 'No.' He urged: 'Get married! For the foremost and most virtuous individual of this Ummah (the Prophet Muhammad ﷺ) was the one with the most wives!'\"</li></ul>",
    summaryMessage: "Nikah karna musalman ki zindagi ka husn aur Nabi Kareem (ﷺ) ki azeem tareen sunnat hai.",
    summaryMessageEnglish: "Entering matrimony reflects the highest moral standard and emulation of the noble Messenger of Allah."
  },
  // 8
  {
    id: 8,
    chapterId: 5,
    narrator: "Ameerul Momineen Hazrat Umar bin Al-Khattab (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Umar bin Al-Khattab (may Allah be pleased with him):",
    urduText: "<p>Aamaal ka daar-o-madaar niyyaton par hona aur aurat se nikah ke liye hijrat karne ka hukum:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Beshak aamaal ka daromadar niyyaton par hai, aur har shakhs ke liye wahi hai jiski usne niyyat ki. Pas jiski hijrat Allah aur Uske Rasool ki taraf ho, uski hijrat Allah aur Uske Rasool ke liye shumaar hogi; aur jis shakhs ki hijrat dunya haasil karne ke liye ho ya kisi aurat se nikah karne ki khatir ho, toh uski hijrat usi cheez ke liye maani jayegi jiski taraf usne hijrat ki!\"</li></ul>",
    englishText: "<p>The foundational principle that actions are judged by intentions regarding emigration and marriage:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Actions are judged solely by intentions, and every person will attain what he intended. Thus, whoever emigrated for the sake of Allah and His Messenger, his migration is truly for Allah and His Messenger; and whoever emigrated to attain worldly gain or to marry a woman, his migration remains for that which motivated him!\"</li></ul>",
    summaryMessage: "Har deeni amal aur nikah mein ikhlaas-e-niyyat hona laazmi hai taake Allah ke haan ajar mile.",
    summaryMessageEnglish: "Sincerity of purpose is the indispensable prerequisite for earning divine reward in every action, including marriage."
  },
  // 9
  {
    id: 9,
    chapterId: 8,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Ibn Mas`ud (may Allah be pleased with him):",
    urduText: "<p>Ghazwat ke dauran Sahaba ka khassi (castrate) hone ki ijazat talab karna aur uski mumaana'at:</p><ul><li><strong>Hazrat Abdullah bin Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Hum Rasoolullah (ﷺ) ke saath jihad aur ghazwat mein shareek hote the aur hamare saath hamari biwiyan na theen. Humne arz kiya: 'Ya Rasoolullah! Kya hum apne aap ko khassi (namard) na kar lein?' Aap (ﷺ) ne humein is amal se sakhti se mana farma diya!\"</li></ul>",
    englishText: "<p>Companions seeking permission for castration on military expeditions and its strict prohibition:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) narrated:</strong> \"We used to participate in military expeditions alongside Allah's Messenger (ﷺ) having no wives accompanying us. We asked: 'O Messenger of Allah! Shall we castrate ourselves?' He strictly forbade us from doing so!\"</li></ul>",
    summaryMessage: "Insani jism ko nuqsan pohanchana ya quwwat-e-tawallud (paidaish ki salahiyat) ko khatam karna haraam hai.",
    summaryMessageEnglish: "Mutilating the human body or surgically extinguishing reproductive capacity is categorically prohibited in Islam."
  },
  // 10
  {
    id: 10,
    chapterId: 8,
    narrator: "Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sa`d bin Abi Waqqas (may Allah be pleased with him):",
    urduText: "<p>Hazrat Uthman bin Maz'oon ke tajjarrud (rahbaniyat) ko Nabi Kareem (ﷺ) ka radd farmana:</p><ul><li><strong>Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Hazrat Uthman bin Maz'oon ko tajjarrud (auraton aur dunya se alag hokar mujarrad rehne) se mana farma diya. Aur agar Aap (ﷺ) unhein iski ijazat de dete toh hum sab apne aap ko khassi karwa lete!\"</li></ul>",
    englishText: "<p>The Prophet's definitive rejection of monastic celibacy proposed by Uthman bin Maz'un:</p><ul><li><strong>Sa`d bin Abi Waqqas (may Allah be pleased with him) reported:</strong> \"Allah's Messenger (ﷺ) rejected the proposal of `Uthman bin Maz`un to adopt celibacy (Tabattul). Had the Prophet permitted him, we would surely have castrated ourselves!\"</li></ul>",
    summaryMessage: "Islam mein koi rahbaniyat nahi hai; dunya aur aakhirat dono ke huqooq ada karna hi deen-e-fitrat hai.",
    summaryMessageEnglish: "Monastic asceticism is foreign to Islam; fulfilling balanced worldly and spiritual duties represents the natural faith."
  },
  // 11
  {
    id: 11,
    chapterId: 8,
    narrator: "Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sa`d bin Abi Waqqas (may Allah be pleased with him):",
    urduText: "<p>Tajjarrud ke radd hone par Sahaba ka khassi hone ke khayal se baaz aana:</p><ul><li><strong>Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Uthman bin Maz'oon ke tajjarrud ko na-manzoor farma diya; agar Aap unhein ijazat de dete toh hum zaroor khassi ho jate!\"</li></ul>",
    englishText: "<p>Reaffirming the rejection of monasticism among the early believers:</p><ul><li><strong>Sa`d bin Abi Waqqas (may Allah be pleased with him) related:</strong> \"Allah's Messenger (ﷺ) refused permission to `Uthman bin Maz`un for lifelong celibacy; had he granted it, we would certainly have resorted to castration!\"</li></ul>",
    summaryMessage: "Fitrat-e-insani ke khilaf jakad-bandiyan ikhtiyar karna shariat mein qabil-e-muzammat hai.",
    summaryMessageEnglish: "Adopting severe lifestyle restrictions contrary to human nature is censured under divine law."
  },
  // 12
  {
    id: 12,
    chapterId: 8,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Hazrat Abu Huraira ka fatah-e-shahwat se darr kar sawaal karna aur taqdeer ke faisle ka bayaan:</p><ul><li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> \"Maine arz kiya: 'Ya Rasoolullah! Main ek nojawan aadmi hoon aur mujhe apne baare mein zina mein mubtala hone ka andesha rehta hai, jabke mere paas nikah ke wasail nahi hain; kya main apne aap ko khassi kar loon?' Nabi Kareem (ﷺ) khamosh rahe. Maine dobara yahi pucha, Aap khamosh rahe. Maine teesri baar pucha toh Aap (ﷺ) ne farmaya: 'Aye Abu Huraira! Jo taqdeer tumhare hisse mein likhi ja chuki hai us par qalam khushk ho chuka hai (faisla ho chuka hai); ab tum chahe khassi ho jao ya usey chhod do (taqdeer nahi badal sakti)!'\"</li></ul>",
    englishText: "<p>Abu Huraira expressing fear of temptation and the Prophet's response concerning divine decree:</p><ul><li><strong>Abu Huraira (may Allah be pleased with him) reported:</strong> \"I said: 'O Messenger of Allah, I am a young man and I fear falling into sin, yet I lack the financial means to marry; should I castrate myself?' The Prophet remained silent. I repeated my plea, and he remained silent. When I asked a third time, he answered: 'O Abu Huraira! The pen has dried concerning whatever is decreed for you; so whether you castrate yourself or refrain, divine destiny is already established!'\"</li></ul>",
    summaryMessage: "Taqdeer par kamil imaan rakhna aur gunahon se bachne ke liye mashroo' roohani tadabeer ikhtiyar karna laazmi hai.",
    summaryMessageEnglish: "Relying firmly upon divine decree while adopting lawful spiritual safeguards is incumbent upon every believer."
  },
  // 13
  {
    id: 13,
    chapterId: 8,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated 'Abdullah (may Allah be pleased with him):",
    urduText: "<p>Ghazwat ke dauran ibtidaai rukhsaat aur baad mein uski hurmat ka zikr:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Hum Rasoolullah (ﷺ) ke saath jangon mein jaate the aur hamare paas biwiyan na theen. Humne pucha: 'Kya hum khassi na ho jayein?' Aap (ﷺ) ne humein is se mana farmaya. Phir (ibtidaai zamane mein jab tak qatai hurmat na aayi thi) Aap ne humein kapde ke badle kisi aurat se muqarrara muddat ke liye nikah ki ijazat di thi, phir Abdullah ne aayat padhi: <em>'Ya ayyuhallazeena aamanoo la tuharrimoo tayyibaati ma ahallallahu lakum...' (Aye imaan walo! Un paakeeza cheezon ko haraam mat thehrao jo Allah ne tumhare liye halal ki hain)</em> (Surah Al-Ma'idah: 87).\"</li></ul>",
    englishText: "<p>Prohibiting castration and noting early temporary dispensations prior to definitive abrogation:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) narrated:</strong> \"We fought in campaigns alongside Allah's Messenger (ﷺ) with no wives with us. We asked: 'Shall we castrate ourselves?' He prohibited us from that. Later, he granted an initial dispensation allowing marriage for a temporary stipulated duration in exchange for a garment, whereupon `Abdullah recited: <em>'O you who believe! Do not make unlawful the good things which Allah has made lawful for you'</em> (Quran 5:87).\"</li></ul>",
    summaryMessage: "Deen-e-Islam ne fitri taqazon ka hal nikah ke zariye diya aur jism ko nuqsan pohanchane se hamesha mana kiya.",
    summaryMessageEnglish: "Islam channeled human instinct exclusively through lawful marriage while outlawing bodily harm."
  },
  // 14
  {
    id: 14,
    chapterId: 8,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Shahwat ke khauf aur taqdeer-e-ilahi par itminaan ka doosra tareeq:</p><ul><li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) se arz kiya: 'Main nojawan hoon aur gunah ka darr hai.' Aap (ﷺ) ne aakhir-kaar farmaya: 'Qalam khushk ho chuka hai jo tumhari taqdeer mein likha hai, pas chahe tum khassi karo ya chhod do (yeh jaiz nahi hai aur taqdeer nahi badal sakti)!'\"</li></ul>",
    englishText: "<p>Alternative chain reaffirming the prohibition of castration in light of destiny:</p><ul><li><strong>Abu Huraira (may Allah be pleased with him) reported:</strong> \"I expressed apprehension of falling into temptation to the Prophet (ﷺ); he concluded: 'The pen has run dry with that which you shall encounter, so castrate or refrain!'\"</li></ul>",
    summaryMessage: "Gunah se bachne ke liye haram zariye (jaise khassi hona) ikhtiyar karna sakht mana hai.",
    summaryMessageEnglish: "Resorting to unlawful means such as mutilation to combat sexual temptation is strictly forbidden."
  },
  // 15
  {
    id: 15,
    chapterId: 9,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Aisha ka darakhton ki misal dekar apne bikr (kunwari) hone ki fazeelat bayaan karna:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Maine arz kiya: 'Ya Rasoolullah! Batayein, agar aap kisi aisi waadi mein utrein jahan kuch darakhton se (oontein) char chuki hon aur kuch aise darakht hon jinhein kisi ne chhua bhi na ho, toh aap apne oont ko kis darakht par charayenge?' Aap (ﷺ) ne farmaya: 'Us darakht par jise kisi ne na chara ho!' (Hazrat Aisha ka maqsad yeh tha ke Nabi Kareem ﷺ ne unke siwa kisi kunwari aurat se nikah nahi farmaya tha).\"</li></ul>",
    englishText: "<p>`Aisha's parable regarding her unique status as the Prophet's sole virgin bride:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"I asked: 'O Messenger of Allah! Suppose you descended into a valley having trees from which some grazing had already occurred, alongside trees completely untouched; upon which tree would you let your camel graze?' He replied: 'Upon the untouched tree!' (Referring subtly to the fact that among all his wives, she was the only virgin he wed).\"</li></ul>",
    summaryMessage: "Hazrat Aisha (رضي الله عنها) ka bikr hona aur Nabawi tarbiyat mein aana unka khusoosi imtiyaz tha.",
    summaryMessageEnglish: "Being the Prophet's sole virgin bride endowed `Aisha with an unmatched degree of intellectual and spiritual closeness."
  },
  // 16
  {
    id: 16,
    chapterId: 9,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Khwab mein resham ke kapde mein Hazrat Aisha ko Nabi (ﷺ) ke samne pesh kiye jaane ka waqia:</p><ul><li><strong>Rasoolullah (ﷺ) ne Hazrat Aisha se farmaya:</strong> \"Tumhein mere khwab mein do martaba dikhaya gaya! Ek shakhs (farishta) resham ke kapde mein tumhein uthaye hue aaya aur mujh se kaha: 'Yeh aapki zawja (biwi) hain!' Maine chehre se parda hataya toh dekha ke tum hi theen. Maine apne dil mein kaha: 'Agar yeh khwab Allah Ta'ala ki taraf se hai toh Allah zaroor ise poora farmayega!'\"</li></ul>",
    englishText: "<p>The prophetic dream displaying `Aisha wrapped in fine silk as his destined bride:</p><ul><li><strong>Allah's Messenger (ﷺ) said to `Aisha:</strong> \"You were displayed to me twice in my dreams! An angel came bearing you wrapped in a silk cloth saying: 'This is your wife!' I uncovered your face and behold, it was you! I said to myself: 'If this dream is from Allah, He will surely bring it to pass!'\"</li></ul>",
    summaryMessage: "Ambiya-e-Kiram ke khwab sachhi wahi hote hain aur Hazrat Aisha ka nikah amr-e-ilahi se hua tha.",
    summaryMessageEnglish: "Prophetic dreams constitute divine revelation, signifying that the Prophet's marriage to `Aisha was divinely ordained."
  },
  // 17
  {
    id: 17,
    chapterId: 10,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with them):",
    urduText: "<p>Hazrat Jabir ka bewa/sayyiba aurat se nikah karna aur Nabi Kareem (ﷺ) ka oont ko barkat ata farmana:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Hum Nabi Kareem (ﷺ) ke humrah ek ghazwa se laut rahe the. Mera oont sust tha is liye peeche reh gaya. Nabi (ﷺ) ne aakar usey ek chabuk mara toh woh sab se tez chalne laga. Phir Aap (ﷺ) ne pucha: 'Jabir! Kya tumne nikah kar liya?' Maine arz kiya: 'Jee haan!' Aap ne pucha: 'Kunwari se ya sayyiba (bewa/mutallaqa) se?' Maine arz kiya: 'Sayyiba se!' Aap ne farmaya: 'Kisi kunwari dosheeza se kyun na kiya taake tum us se khelte aur woh tum se khelti?'\"</li><li><strong>Hazrat Jabir ne wajah bayaan ki:</strong> \"Maine arz kiya: 'Mere walid (Abdullah bin Amr) Jang-e-Uhud mein shaheed ho gaye aur mere peeche saat ya nau choti behnein chhod gaye; is liye maine munasib na samjha ke unke barabar hi ki kisi ladki se nikah karun, balke maine aisi tajraba-kar aurat se nikah kiya jo unki dekhbhal kare aur unhein adab sikhaye!' Nabi Kareem (ﷺ) ne farmaya: 'Tumne bilkul theek aur behtareen faisla kiya!'\"</li></ul>",
    englishText: "<p>Jabir bin `Abdullah marrying a matron to support his orphaned sisters and the Prophet's ratification:</p><ul><li><strong>Jabir bin `Abdullah (may Allah be pleased with them) related:</strong> \"We were returning with the Prophet (ﷺ) from a campaign. My camel was exhausted and lagged behind. The Prophet spurred it with a prick and it bounded forward ahead of all. He then asked: 'O Jabir, have you married?' I said: 'Yes.' He asked: 'A virgin or a matron?' I replied: 'A matron.' He asked: 'Why not a young virgin so you could play with her and she with you?'\"</li><li><strong>Jabir explained his noble motive:</strong> \"I replied: 'My father fell as a martyr at Uhud leaving behind seven or nine young daughters; I felt it inappropriate to bring home someone like them who could not manage them, so I wed an experienced matron who could care for them and teach them manners!' The Prophet (ﷺ) responded: 'You have done well and made the right decision!'\"</li></ul>",
    summaryMessage: "Khandan ki zimmedari aur chote yateemon ki dekhbhal ki niyat se tajraba-kar sayyiba aurat se shadi karna azeem ajar ka sabab hai.",
    summaryMessageEnglish: "Marrying an experienced matron out of familial duty toward orphaned siblings earns profound divine merit."
  },
  // 18
  {
    id: 18,
    chapterId: 10,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with them):",
    urduText: "<p>Hazrat Jabir ke nikah par Nabi Kareem (ﷺ) ki khusoosi naseehat aur azeem barkat:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne farmaya: 'Jabir! Jab tum shab-e-uroosi mein dakhil hone lago toh zahanat aur hikmat se kaam lena.' Aur Aap (ﷺ) ne farmaya: 'Bikrah dosheeza kyun na chuni jiske sath tum dil-lagi karte?' Maine apni yateem behnon ki tarbiyat ka zikr kiya toh Aap (ﷺ) ne mere faisle ko khoob pasand farmaya aur mere oont ke badle mujhe qeemat bhi di aur oont bhi wapas lauta diya!\"</li></ul>",
    englishText: "<p>The Prophet's fond counsel to Jabir and subsequent blessings bestowed on him:</p><ul><li><strong>Jabir bin `Abdullah (may Allah be pleased with them) narrated:</strong> \"The Prophet (ﷺ) asked why I had not wed a virgin for companionship and mutual joy. When I described the need for someone to nurse and comb the hair of my young sisters, he praised my wisdom, purchased my camel, reimbursed me with its full price, and magnanimously gifted the camel back to me!\"</li></ul>",
    summaryMessage: "Bahanon aur ahl-o-ayaal ki parwarish ki khatir apni zaati khwahishat par qurbani dena Sahaba ka azeem shiaar tha.",
    summaryMessageEnglish: "Sacrificing personal preferences to provide nurturing care for vulnerable siblings exemplifies the Companions' nobility."
  },
  // 19
  {
    id: 19,
    chapterId: 11,
    narrator: "Hazrat Urwah bin Az-Zubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Urwa (may Allah be pleased with him):",
    urduText: "<p>Hazrat Abu Bakr Siddiq se Hazrat Aisha ka rishta maangna aur deeni bhai charay ki wazahat:</p><ul><li><strong>Hazrat Urwah ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Hazrat Abu Bakr Siddiq (رضي الله عنه) se Hazrat Aisha ke nikah ka paighaam diya. Hazrat Abu Bakr ne (hairat se) arz kiya: 'Lekin main toh aapka bhai hoon!' Rasoolullah (ﷺ) ne farmaya: 'Aap Allah ke deen aur Uski Kitab mein mere deeni bhai hain, aur Aisha mere liye halal hain!'\"</li></ul>",
    englishText: "<p>The Prophet seeking `Aisha's hand from Abu Bakr and clarifying spiritual brotherhood:</p><ul><li><strong>'Urwa reported:</strong> \"The Prophet (ﷺ) proposed to Abu Bakr for `Aisha's hand in marriage. Abu Bakr remarked in hesitation: 'Am I not your brother?' The Prophet (ﷺ) clarified: 'You are my brother in Allah's religion and His scripture, and she is perfectly lawful for me to marry!'\"</li></ul>",
    summaryMessage: "Deeni bhai chara nasabi bhai charay ki tarah nikah ki hurmat ka sabab nahi banta.",
    summaryMessageEnglish: "Spiritual brotherhood in faith does not establish marital prohibitions like consanguineous ties."
  },
  // 20
  {
    id: 20,
    chapterId: 12,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Quraish ki nek aurat aur oont par sawaar hone wali Arab khawateen ki shaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Oonton par sawari karne wali (Arab) auraton mein sab se behtar auratein Quraish ki saleha auratein hain: Jo bachpan mein apni aulaad par sab se zyada shafqat aur reham karne wali hain, aur apne shohar ke maal ki sab se behtareen hifazat karne wali hain!\"</li></ul>",
    englishText: "<p>Praise for the righteous women of Quraish regarding maternal care and marital stewardship:</p><ul><li><strong>The Prophet (ﷺ) stated:</strong> \"The finest women who ride upon camels are the righteous women of Quraish: They are the tenderest toward their offspring during childhood, and the most scrupulous protectors of their husbands' wealth!\"</li></ul>",
    summaryMessage: "Aulaad ki parwarish mein shafqat aur shohar ke maal ki amanat-dari aurat ke azeem tareen ausaaf hain.",
    summaryMessageEnglish: "Maternal tenderness toward young children and faithful custody over a spouse's estate are prime virtues."
  },
  // 21
  {
    id: 21,
    chapterId: 13,
    narrator: "Hazrat Abu Burda apne walid Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) se riwayat karte hain:",
    narratorEnglish: "Narrated Abu Burda's father (may Allah be pleased with him):",
    urduText: "<p>Teen afrad jinhein Allah Ta'ala dohra (double) ajar ata farmata hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Teen afrad aise hain jinhein dohra ajar ata kiya jayega: Ek woh Ahl-e-Kitab jo apne nabi par imaan laya aur phir Nabi Kareem (ﷺ) par bhi imaan laya; doosra woh ghulaam jo Allah ka haq bhi ada kare aur apne maalik ka haq bhi ada kare; aur teesra woh shakhs jis ke paas koi londi (kaneez) ho, woh usey achha adab sikhaye aur behtareen taleem de, phir usey aazad karke us se ba-qaida nikah kar le—toh uske liye dohra ajar hai!\"</li></ul>",
    englishText: "<p>Three categories of individuals who receive a twofold divine reward:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Three persons will receive a double reward: A person from the People of the Scripture who believed in his own prophet and then believed in Prophet Muhammad; a slave who fulfills both Allah's duties and his master's dues; and a man possessing a slave-girl who educates her with excellent refinement, instructs her well, manumits her, and marries her—he shall attain a twofold reward!\"</li></ul>",
    summaryMessage: "Zulm-o-ghulami ko khatam karke aurat ko taleem dekar ba-izzat zauja banana Islam ka azeem inqilaab hai.",
    summaryMessageEnglish: "Liberating and educating a servant to wed her as an honored free wife earns immense dual divine reward."
  },
  // 22
  {
    id: 22,
    chapterId: 13,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Hazrat Ibrahim (عليه السلام) aur Hazrat Sarah ka waqia aur Hazrat Hajira ka ata kiya jana:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Hazrat Ibrahim (عليه السلام) ne siwaye teen baaton ke kabhi koi (tawriya/zahir-misl-e-kizb) baat nahi kahi. Un mein se ek yeh thi ke jab woh ek zalim badshah ke ilaqe se guzre aur unki biwi Hazrat Sarah unke saath theen. Zalim ne Sarah ko pakadna chaha lekin Allah ne usey jakad diya. Usne haar maan kar Hazrat Hajira ko Sarah ki khidmat ke liye ata kiya. Sarah ne aakar Hazrat Ibrahim se farmaya: 'Allah ne kaafir ke fareb ko usi par ulta diya aur Hajira ko hamare supurd kar diya!'\"</li></ul>",
    englishText: "<p>The ordeal of Prophet Abraham, Sarah, and the tyrant leading to the gifting of Hajar:</p><ul><li><strong>The Prophet (ﷺ) narrated:</strong> \"Abraham told no equivocal words except on three occasions. One was when passing through a tyrant's territory accompanied by his wife Sarah. The tyrant attempted to seize her, but Allah incapacitated him until he surrendered and gifted Hajar to her. Sarah returned to Abraham announcing: 'Allah thwarted the wicked scheme of the disbeliever and provided Hajar to us!'\"</li></ul>",
    summaryMessage: "Iffat aur paak-damani ki hifazat karne walo ke sath Allah Ta'ala ki ghaibi madad hamesha rehti hai.",
    summaryMessageEnglish: "Divine assistance shields the chaste against oppressors, turning worldly trials into sources of triumph."
  },
  // 23
  {
    id: 23,
    chapterId: 14,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Hazrat Safiyya bint Huyayy se nikah aur aazadi ko hi unka Mahr qaraar dena:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) Khaibar aur Madinah ke darmiyan teen din qayam-pazeer rahe jahan Aap (ﷺ) ne Hazrat Safiyya bint Huyayy ke saath shab-e-uroosi manayi. Maine Musalmano ko waleeme ki dawat di jismein na gosht tha na roti, balke dastarkhwan bichhaya gaya aur us par khajoor, paneer aur ghee mila kar 'Hais' ka maleda pesh kiya gaya; aur yahi Aap (ﷺ) ka waleema tha!\"</li></ul>",
    englishText: "<p>Consummating marriage with Safiyya bint Huyai and the simple wedding banquet (Walima):</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) halted for three days between Khaibar and Medina where he consummated his marriage to Safiyya bint Huyai. I invited the Muslims to a wedding banquet devoid of meat or bread; leather sheets were spread out upon which dates, curd, and clarified butter were placed to form 'Hais'—and that served as his banquet!\"</li></ul>",
    summaryMessage: "Sadgi aur ikhlaas par mabni waleema sab se ba-barkat hota hai.",
    summaryMessageEnglish: "A modest wedding banquet hosted with sincere hospitality carries immense divine blessings."
  },
  // 24
  {
    id: 24,
    chapterId: 14,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Ummul Momineen Hazrat Safiyya ko aazad karke aazadi ko Mahr banana:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Hazrat Safiyya (رضي الله عنها) ko aazad farmaya aur unki aazadi ko hi unka Mahr qaraar dekar un se nikah farmaya!\"</li></ul>",
    englishText: "<p>Manumitting Safiyya and assigning her freedom as her bridal dowry:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) narrated:</strong> \"Allah's Messenger (ﷺ) manumitted Safiyya and designated her emancipation itself as her Mahr (bridal dowry)!\"</li></ul>",
    summaryMessage: "Aurat ko ghulami se nikaal kar aazadi bakhshna itna qeemati sarmaya hai jo mahr ka mutabadil bana.",
    summaryMessageEnglish: "Granting freedom to an enslaved woman is a monumental gift recognized as a noble bridal endowment."
  },
  // 25
  {
    id: 25,
    chapterId: 15,
    narrator: "Hazrat Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d As-Sa`idi (may Allah be pleased with him):",
    urduText: "<p>Aurat ka khud ko heba karna aur muflis shakhs ka Quran ki aayaton ke mahr par nikah hona:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Ek aurat Rasoolullah (ﷺ) ke paas aayi aur boli: 'Main apne aap ko aapke sapurd karti hoon.' Nabi (ﷺ) ne usey dekha aur sar jhuka liya. Ek Sahabi ne arz kiya: 'Ya Rasoolullah! Agar aapko hajat nahi toh iska mujh se nikah kar dein.' Aap ne pucha: 'Tere paas mahr ke liye kya hai?' Usne kaha kuch nahi. Aap ne farmaya: 'Lohe ki angoothi hi dhoond lao!' Woh kuch na la saka. Aap (ﷺ) ne pucha: 'Quran ki koun si sooratein yaad hain?' Usne bataya falaan falaan. Aap (ﷺ) ne farmaya: 'Maine is aurat ka nikah tere sath us Quran ke badle kar diya jo tujhe yaad hai!'\"</li></ul>",
    englishText: "<p>A woman offering herself and married to an indigent companion for his Quranic memorization:</p><ul><li><strong>Sahl bin Sa`d As-Sa`idi (may Allah be pleased with him) narrated:</strong> \"A woman presented herself to Allah's Messenger (ﷺ) offering herself. He observed her in silence and looked downward. A companion rose saying: 'If you have no need for her, wed her to me.' The Prophet asked: 'What dowry can you provide?' Finding nothing, not even an iron ring, the Prophet asked what Quran he possessed. Upon his reciting the Surahs he memorized, the Prophet pronounced: 'I have married her to you for the portions of the Quran you memorize!'\"</li></ul>",
    summaryMessage: "Mahr mein aasaani paida karna aur deeni ilm ko qadr dena nikah ko ba-barkat banata hai.",
    summaryMessageEnglish: "Facilitating affordable bridal endowments and honoring sacred knowledge brings enduring marital harmony."
  },
  // 26
  {
    id: 26,
    chapterId: 16,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Deen mein kufu (barabari) ka saboot aur Salim Maula Abi Hudhaifa ka aala khandani aurat se nikah:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Hazrat Abu Hudhaifa bin Utbah ne Salim (jo ek Ansari aurat ke aazad-karda ghulaam the) ko apna le-paalak beta banaya aur apni bhatiji Hind bint Al-Waleed bin Utbah ka nikah Salim se kar diya! Halanke Hind Quraish ke sab se aala khandan se theen aur Salim aazad-karda ghulaam the; is se saabit hua ke asal kufu aur izzat deen aur taqwa mein hai!\"</li></ul>",
    englishText: "<p>Salim's marriage to an aristocratic Quraishi lady illustrating egalitarian parity in faith:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Abu Hudhaifa adopted Salim as his son and wed him to his noble niece Hind bint Al-Walid, even though Salim was the freed slave of an Ansari woman. This established that ultimate parity and honor in marriage reside in Islamic faith and piety!\"</li></ul>",
    summaryMessage: "Islam mein zaat-paat aur nasab ke bajaye taqwa aur deen-daari hi asli meyaar-e-sharafat hai.",
    summaryMessageEnglish: "Piety and upright character represent the true determinants of noble lineage and compatibility in Islam."
  },
  // 27
  {
    id: 27,
    chapterId: 16,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Duba'ah bint Az-Zubair ka Hajj mein shart lagana aur unka nikah Hazrat Miqdad se hona:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) apni phuphi-zaad behen Hazrat Duba'ah bint Az-Zubair ke paas gaye aur pucha: 'Kya Hajj ka irada hai?' Unhone arz kiya: 'Main beemar hoon.' Aap (ﷺ) ne farmaya: 'Hajj ka ehram baandh lo aur yeh shart laga lo: <em>Mahallee haythu habastanee</em> (Aye Allah! Meri halalat wahin hogi jahan Tu mujhe rok dega).' Aur Duba'ah Hazrat Miqdad bin Al-Aswad ki zawja theen!\"</li></ul>",
    englishText: "<p>Duba'ah bint Az-Zubair's conditional pilgrimage and her marriage to Miqdad:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Allah's Messenger (ﷺ) visited Duba'ah bint Az-Zubair and asked if she intended to perform Hajj; she replied that she felt unwell. He instructed: 'Assume Ihram and condition: My place of desacralization shall be wherever You hinder me.' And Duba'ah was wed to Miqdad bin Al-Aswad!\"</li></ul>",
    summaryMessage: "Deen-e-Islam ne nasabi tafawut ko khatam karke aala khandan ki khatoon ka nikah mukhlis Sahabi se karwaya.",
    summaryMessageEnglish: "Islamic equality transcended social stratifications by endorsing unions between highborn ladies and sincere believers."
  },
  // 28
  {
    id: 28,
    chapterId: 16,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Aurat se nikah ke chaar asbaab aur deen-daari ko tarjeeh dene ka farmaan-e-nabawi:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aurat se chaar cheezon ki wajah se nikah kiya jata hai: Uske maal ki wajah se, uske hasab-o-nasab (khandan) ki wajah se, uske husn-o-jamal ki wajah se, aur uske deen ki wajah se! Pas tum deen-daar aurat ko hasil karke kamyabi pao, tumhare hath khaak-aalood hon (yaani tumhara bhala ho)!\"</li></ul>",
    englishText: "<p>The four primary considerations in seeking a spouse and the supremacy of religious piety:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"A woman is married for four reasons: Her wealth, her lineage, her beauty, and her religious devotion. Therefore, achieve victory by selecting the woman of religious piety, or else your hands will be dusted with impoverishment!\"</li></ul>",
    summaryMessage: "Kamyab aur pur-sukoon azdawaji zindagi ka raaz sirf aur sirf deen-daari aur husn-e-akhlaaq mein hai.",
    summaryMessageEnglish: "Spiritual rectitude and virtuous character are the ultimate guarantees of domestic peace and enduring marital bliss."
  },
  // 29
  {
    id: 29,
    chapterId: 17,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl (may Allah be pleased with him):",
    urduText: "<p>Mutaqabbir daulat-mand aur muflis momin ke darmiyan zameen aasmaan ka farq:</p><ul><li><strong>Hazrat Sahl (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ke samne se ek maaldar shakhs guzra. Aap ne pucha: 'Iske baare mein kya kehte ho?' Sahaba ne kaha: 'Agar yeh nikah ka paighaam de toh qubool kiya jaye, aur sifarish kare toh maani jaye.' Nabi (ﷺ) khamosh rahe. Phir ek ghareeb muflis musalman guzra. Aap ne pucha: 'Iske baare mein kya raye hai?' Sahaba ne kaha: 'Agar yeh paighaam de toh koi nikah na kare, sifarish kare toh radd ki jaye.' Rasoolullah (ﷺ) ne farmaya: 'Yeh ghareeb momin pehle wale jaise poori zameen bhar ke maaldaron se behtar hai!'\"</li></ul>",
    englishText: "<p>The supreme contrast between a humble poor believer and an entire world of affluent worldly men:</p><ul><li><strong>Sahl (may Allah be pleased with him) reported:</strong> \"A prominent wealthy man passed by and the Prophet (ﷺ) asked his companions their opinion of him. They said: 'If he proposes, his marriage offer deserves acceptance, and if he intercedes, his word is heeded.' The Prophet remained silent. Then an indigent Muslim passed by; the Prophet asked regarding him. They replied: 'If he proposes, he will be rejected, and if he speaks, he is ignored.' Allah's Messenger (ﷺ) affirmed: 'This impoverished believer is superior to an earth full of men like the other!'\"</li></ul>",
    summaryMessage: "Allah ke nazdeek izzat maal-o-daulat se nahi balke imaan aur ikhlaas se tapti hai.",
    summaryMessageEnglish: "Divine esteem is measured exclusively by authentic faith and sincerity, not wealth or secular prominence."
  },
  // 30
  {
    id: 30,
    chapterId: 18,
    narrator: "Hazrat Urwah bin Az-Zubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Urwa (may Allah be pleased with him):",
    urduText: "<p>Yateem ladki ke sarparast ka uske sath be-insaafi karne se roknay ki tafseer:</p><ul><li><strong>Hazrat Urwah ne farmaya:</strong> \"Hazrat Aisha (رضي الله عنها) ne aayat: <em>'Wa in khiftum alla tuqsitoo...'</em> ke baare mein wazahat farmayi ke is se murad woh sarparast hai jo kisi yateem ladki ke maal ki lalach mein us se nikah kar leta tha magar usey poora mahr nahi deta tha; Allah ne unhein aisi be-insaafi se sakhti se mana farmaya!\"</li></ul>",
    englishText: "<p>Detailed exegesis of preventing guardians from exploiting orphaned charges:</p><ul><li><strong>'Urwa narrated:</strong> \"`Aisha (may Allah be pleased with her) explained that the verse addressed guardians who, coveting an orphan's wealth or beauty, married her without bestowing equitable dowry. Allah barred them from such exploitation unless they rendered absolute justice!\"</li></ul>",
    summaryMessage: "Kamzoron aur yateemon ke huqooq par daaka daalna shariat-e-Islami mein sakht tareen jurm hai.",
    summaryMessageEnglish: "Exploiting vulnerable orphans or depriving them of fair bridal rights constitutes a grave transgression in Islam."
  },
  // 31
  {
    id: 31,
    chapterId: 18,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them):",
    urduText: "<p>Ghar, aurat aur ghode mein paayi jaane wali takleef-deh baaton se aagahi:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Manhoosiat (yaani aazmaish aur takleef) teen cheezon mein ho sakti hai: Aurat mein (bad-akhlaaqi ki soorat mein), ghar mein (tangi aur bura pados hone ki soorat mein), aur ghode mein (sarkashi ki soorat mein)!\"</li></ul>",
    englishText: "<p>Cautionary reflection regarding trials arising in spouse, residence, and steed:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Misfortune (trials and discord) can reside in three things: In a woman (through ill temper), in a dwelling (through cramped space or malicious neighbors), and in a horse (through stubborn rebellion)!\"</li></ul>",
    summaryMessage: "Shohar aur biwi ka ba-ham husn-e-sulook ghar ko aman ka gehwara banata hai jabke bad-akhlaaqi ghar ko jahannam bana deti hai.",
    summaryMessageEnglish: "Gentle demeanor and moral harmony transform a household into a sanctuary, whereas ill temper fosters relentless grief."
  },
  // 32
  {
    id: 32,
    chapterId: 18,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Manhoosiat ke shakk ko radd karte hue Nabi (ﷺ) ka conditional irshad:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Agar kisi cheez mein manhoosiat hoti, toh woh ghar mein, aurat mein aur ghode mein hoti (lekin deen-e-Islam mein faal-e-bad ya bad-shaguni ki koi asal haqeeqat nahi)!\"</li></ul>",
    englishText: "<p>Conditional negation of intrinsic omens highlighting domestic harmony:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"If there were an evil omen in anything, it would be in the house, the woman, and the horse (yet intrinsic omens have no reality in Islam)!\"</li></ul>",
    summaryMessage: "Islam mein bad-shaguni ka tasawwur baatil hai; asal cheez bando ke aamaal aur fitnaat se hifazat hai.",
    summaryMessageEnglish: "Superstitious fatalism is invalid in Islam; genuine misfortune stems from sinful actions and moral discord."
  },
  // 33
  {
    id: 33,
    chapterId: 18,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Teen cheezon mein paayi jaane wali aazmaish ka teesra tareeq:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Agar kisi cheez mein bad-shaguni ya takleef ka shuba hota, toh woh ghode, aurat aur ghar mein hota!\"</li></ul>",
    englishText: "<p>Alternative corroboration regarding the loci of domestic trials:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"If at all there were an ill omen, it would reside in the horse, the woman, and the residence!\"</li></ul>",
    summaryMessage: "Achha saathi, kushada ghar aur farmabardar sawari dunya ki khush-naseebi ke ahem asbaab hain.",
    summaryMessageEnglish: "A pious spouse, spacious abode, and reliable conveyance are the prime worldly contributors to domestic happiness."
  },
  // 34
  {
    id: 34,
    chapterId: 18,
    narrator: "Hazrat Usama bin Zaid (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Usama bin Zaid (may Allah be pleased with both of them):",
    urduText: "<p>Mardon ke liye auraton ki aazmaish aur fitne ke baare mein intebah:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Maine apne baad mardon ke liye auraton ke fitne (aazmaish) se zyada nuqsan-deh aur sakht koi fitna nahi chhoda!\"</li></ul>",
    englishText: "<p>Solemn warning concerning the trial of allure and worldly entanglements for men:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"After me, I have not left behind any trial more severe or perilous for men than women!\"</li></ul>",
    summaryMessage: "Aurat ki mohabbat mein shariat ke hudood todna mard ki aakhirat ko barbad kar sakta hai; taqwa lazim hai.",
    summaryMessageEnglish: "Transgressing divine boundaries out of uncontrolled passion jeopardizes a believer's eternal salvation."
  },
  // 35
  {
    id: 35,
    chapterId: 19,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Bareera ki aazadi ke zariye shariat ke teen azeem qawaneen ka tayyab hona:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Hazrat Bareera ke waqiye se teen sharai usool saabit hue: Pehla yeh ke jab Bareera ko aazad kiya gaya toh unhein ikhtiyar diya gaya ke woh chahein toh apne ghulaam shohar ke nikah mein rahein ya alag ho jayein (unhone alahdagi ikhtiyar ki); doosra yeh ke Rasoolullah (ﷺ) ne farmaya: 'Wala (wirasat ka haq) usi ka hai jo aazad kare'; aur teesra yeh ke Nabi (ﷺ) ne unhein mile hue sadqay ke gosht ko unke liye sadqah aur Aap ke liye hadya qaraar dekar tanawul farmaya!\"</li></ul>",
    englishText: "<p>Three fundamental legal precedents established through the emancipation of Barira:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Three distinct legal rulings were decreed on account of Barira: When she was manumitted, she was granted the marital option to remain with her enslaved husband Mughith or dissolve the marriage; secondly, the Prophet decreed: 'The right of inheritance (Wala) belongs exclusively to the emancipator'; and thirdly, charity given to her became a lawful gift when offered to the Prophet!\"</li></ul>",
    summaryMessage: "Aazad hone par aurat ko ghulaam shohar ke sath rehne ya fasakh-e-nikah ka sharai haq milta hai.",
    summaryMessageEnglish: "A manumitted female servant acquires full legal autonomy to annul her prior marital tie to an enslaved spouse."
  }
];

// Write out to scripts/b67-data-part1.mjs
const fileContent = `// Book 67 Part 1 Data (Hadiths 1-35)
export const b67Part1Hadiths = ${JSON.stringify(part1Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b67-data-part1.mjs', fileContent, 'utf8');
console.log('Successfully written b67-data-part1.mjs with', part1Hadiths.length, 'hadiths');

