// Generate scripts/b65-data-part3.mjs (Hadiths 101-150) for Book 65: Kitab at-Tafseer
import fs from 'fs';

const part3Data = [
  // 101
  {
    id: 101,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke farman-e-Ilahi ke mutalliq:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Aye imaan walo! Tumhare liye halal nahi ke auraton ke zabardasti waris ban baitho, aur na unhein is niyat se roko ke jo mehar tumne unhein diya hai usmein se kuch wapas cheen lo' (Surah An-Nisa: 19). Zamana-e-jahiliyyat mein jab koi shakhs faut hota toh uske rishtedaar uski bewa par apna kapda daal kar uske waris ban jate the; agar chahte toh bina mehar ke khud nikah kar lete, ya kisi aur se nikah karke uska mehar khud kha jate, ya usey nikah se roke rakhte taake woh mehar wapas karke apni jaan chhudaye. Is par Allah Ta'ala ne is zulm ko qata'ee haram qaraar diya!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Regarding the divine verse:</p><ul><li><strong>Ibn Abbas explained:</strong> \"'O you who believe! You are forbidden to inherit women against their will, nor should you detain them with harshness that you may take back part of the dower you gave them' (Quran 4:19). In pre-Islamic ignorance, when a man died, his male kin would cast a garment over the widow claiming inheritance rights over her: they would either marry her without new dowry, marry her off and usurp her dowry, or prevent her from remarrying until she ransomed herself. Allah abolished this oppression entirely!\"</li></ul>",
    summaryMessage: "Islam ne aurat ko jaidad banaye jane ki jahili rasm ka khatma karke usey azaadi, aabroo aur maali huqooq ata kiye.",
    summaryMessageEnglish: "Islam permanently abolished treating widowed women as inheritable chattel, safeguarding their autonomy, dignity, and wealth."
  },
  // 102
  {
    id: 102,
    narrator: "Hazrat Abdullah bin Abbas (رضI الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Wa li-kullin ja'alna mawaliya' (Surah An-Nisa: 33) mein 'Mawali' se murad waris hain. Aur 'Wal-ladheena aqadat aymanukum' se murad hijrat ke shuruati daur ka mu'akhah (bhai-chara) hai jab ek Muhajir apne Ansari bhai ka waris banta tha, rishtedaron ko chhod kar. Phir aayat 'Wa oolul arhami ba'duhum awla bi-ba'd' (Rishtedaar aapas mein ek doosre ke zyada haqdar hain) naazil hui aur yeh hukum mansookh ho gaya, albata unke liye madad, khair-khwahi aur wasiyyat baaqi rahi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas stated:</strong> \"In the verse: 'To everyone We have appointed heirs' (Quran 4:33), 'Mawali' signifies legal inheritors. And 'those to whom your right hands have pledged' referred to the early covenant of brotherhood (Mu'akhah) in Medina, where an Emigrant inherited from his Ansari brother to the exclusion of distant kin. Subsequently, Allah revealed that blood relations hold priority over one another, restoring inheritance to relatives while retaining mutual assistance and bequests.\"</li></ul>",
    summaryMessage: "Meeras ka nizaam nasabi aur qareebi rishton par mabni hai; deeni bhai-chare mein madad aur wasiyyat ka darwaza khula hai.",
    summaryMessageEnglish: "Mandatory inheritance rests strictly upon kin and marital bonds, while voluntary bequests and charity remain open for spiritual brotherhood."
  },
  // 103
  {
    id: 103,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Sa`id Al-Khudri (رضي الله عنه)",
    text: "<p>Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) riwayat karte hain ke sahaba ne Rasoolullah (ﷺ) se daryaft kiya:</p><ul><li><strong>Sahaba ne arz kiya:</strong> \"Ya Rasoolullah! Kya hum Qiyamat ke din apne Rab ka deedar karenge?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kya tumhein dopahar ke waqt be-badal aasmaan mein suraj dekhne mein koi dushwari hoti hai? Ya chaudhween raat ke chaand ko dekhne mein koi takleef hoti hai?\" Sahaba ne arz kiya nahi. Aap (ﷺ) ne farmaya: \"Isi tarah tum bila-rok-tok apne Rab ka deedar karoge!\"</li><li><strong>Aap (ﷺ) ne Pul-Siraat aur Shafa'at ka zikr farmaya:</strong> \"Momineen jahannam ke azaab se najaat paa kar apne un bhaiyon ke liye sifarish karenge jo aag mein honge. Allah Ta'ala farmayega: Jao aur jiske dil mein zarra barabar bhi imaan pao usey aag se nikaal lo! Yahi matlab hai is aayat ka: 'Beshak Allah zarra barabar bhi zulm nahi farmata, aur agar koi neki ho toh usey dugna kar deta hai' (Surah An-Nisa: 40).\"</li></ul>",
    englishText: "<p>Narrated Abu Sa`id Al-Khudri (رضي الله عنه): The Companions asked Allah's Messenger (ﷺ):</p><ul><li><strong>They asked:</strong> \"O Messenger of Allah! Shall we see our Lord on the Day of Resurrection?\"</li><li><strong>Allah's Messenger (ﷺ) countered:</strong> \"Do you face any difficulty in viewing the midday sun in a cloudless sky, or the full moon on a clear night?\" They replied no. He declared: \"Just as clearly shall you behold your Lord!\"</li><li><strong>He then described the Traverse (Sirat) and Intercession:</strong> \"Believers granted salvation will plead for their brothers engulfed in the Fire. Allah will decree: 'Go and bring forth anyone in whose heart you find even an atom's weight of faith!' This fulfills the divine declaration: 'Surely Allah wrongs not even the weight of an atom, and if there is a good deed, He doubles it' (Quran 4:40).\"</li></ul>",
    summaryMessage: "Roze-mehshar Deedar-e-Ilahi ahl-e-imaan ka sabse azeem inaam hoga; zarra barabar imaan wala bhi bil-aakhir azaab se najaat payega.",
    summaryMessageEnglish: "Beholding the Divine Countenance on the Day of Judgment is the supreme bliss for believers; even an atom's weight of faith secures ultimate salvation."
  },
  // 104
  {
    id: 104,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne mujhse farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Mere saamne Quran ki tilawat karo!\"</li><li><strong>Maine arz kiya:</strong> \"Ya Rasoolullah! Main aapke saamne Quran padhoon halanke Quran toh aap par hi naazil hua hai?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Mera dil chahta hai ke main doosre se Quran sunoon!\"</li><li><strong>Maine Surah An-Nisa padhna shuru ki:</strong> Yahan tak ke jab main is aayat par pahuoncha: 'Fa kayfa idha ji'na min kulli ummatim bi-shaheedin wa ji'na bika ala ha'ulaa'i shaheeda' (Pas us waqt kya haal hoga jab Hum har ummat mein se ek gawah layenge aur aapko in sab par gawah bana kar layenge! - Surah An-Nisa: 41).</li><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Bas ab thehar jao!\" Maine dekha toh Aap (ﷺ) ki chashm-e-mubarak se aansuon ki ladiyan beh rahi theen!</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه): Allah's Messenger (ﷺ) bade me:</p><ul><li><strong>Allah's Messenger (ﷺ) instructed:</strong> \"Recite the Quran to me!\"</li><li><strong>I pleaded:</strong> \"O Messenger of Allah! Shall I recite it to you while it was revealed directly upon you?\"</li><li><strong>The Prophet (ﷺ) replied:</strong> \"I love to hear it recited by someone else!\"</li><li><strong>I commenced reciting Surah An-Nisa:</strong> Until I arrived at the verse: 'How will it be then, when We bring from each nation a witness and We bring you as a witness against these people!' (Quran 4:41).</li><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Enough, pause here!\" I looked up, and tears were flowing profusely from his blessed eyes!</li></ul>",
    summaryMessage: "Doosron se khushoo ke saath Quran sunna Sunnat-e-Nabawi hai; ummat ki gawaahi aur aakhirat ki fikr se rona azeem roohani darja hai.",
    summaryMessageEnglish: "Listening attentively to Quranic recitation is a cherished Sunnah; weeping out of awe regarding prophetic witness evokes profound spiritual reverence."
  },
  // 105
  {
    id: 105,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke safar mein Sayyida Asma ka haar gum ho gaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne talash ke liye sahaba ko bheja:</strong> Namaz ka waqt ho gaya aur unke paas wudu ka paani na tha, toh unhone baghair wudu ke hi namaz adaa kar li. Wapas aakar Rasoolullah (ﷺ) se zikr kiya.</li><li><strong>Usi waqt Allah Ta'ala ne Aayat-e-Tayammum naazil farmayi:</strong> 'Fatayammamu sa'eedan tayyiban' (Pas paak mitti se tayammum kar lo - Surah An-Nisa: 43 / Al-Ma'idah: 6).</li><li><strong>Hazrat Usaid bin Hudair (رضي الله عنه) ne khush hokar kaha:</strong> \"Aye Aale-Abu Bakr! Yeh tumhari pehli barkat nahi hai (balke tumhari wajah se hamesha ummat par aasaani aur barkatein aayi hain)!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): During a journey, the necklace of Asma was lost:</p><ul><li><strong>The Prophet (ﷺ) dispatched men to search for it:</strong> Prayer time arrived while they lacked water for ablution, so they offered the prayer without water. Returning, they informed Allah's Messenger (ﷺ).</li><li><strong>Thereupon Allah revealed the verse of Tayammum (dry ablution):</strong> 'Then perform Tayammum with clean earth' (Quran 4:43 and 5:6).</li><li><strong>Usaid bin Hudair (رضي الله عنه) exclaimed joyfully:</strong> \"O family of Abu Bakr! This is by no means the first blessing that has reached the Ummah through you!\"</li></ul>",
    summaryMessage: "Tayammum ki shar'i rukhsat ummat-e-Muhammadiyya ke liye azeem naimat aur aasaani hai jab paani mayassar na ho.",
    summaryMessageEnglish: "Dry ablution (Tayammum) constitutes a profound divine blessing and facilitation granted exclusively to this Ummah when water is unavailable."
  },
  // 106
  {
    id: 106,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke farman-e-Ilahi ke mutalliq:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Atee'ullaha wa atee'ur-Rasoola wa oolil amri minkum' (Allah ki ita'at karo aur Rasool ki ita'at karo aur unki jo tum mein se hukm wale hain - Surah An-Nisa: 59), yeh aayat Hazrat Abdullah bin Huzafa bin Qais (رضي الله عنه) ke silsile mein naazil hui thi jab Rasoolullah (ﷺ) ne unhein ek lashkar (sariyya) ka ameer muqarrar farmaya tha.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Regarding the divine command:</p><ul><li><strong>Ibn Abbas stated:</strong> \"'Obey Allah, and obey the Messenger, and those in authority among you' (Quran 4:59) was revealed regarding Abdullah bin Hudhafa bin Qais (رضي الله عنه) when Allah's Messenger (ﷺ) appointed him commander over an expeditionary detachment.\"</li></ul>",
    summaryMessage: "Hukmarano aur ameeran ki ita'at maroof (shariat ke daire) mein laazim hai; asal ita'at Allah aur Uske Rasool (ﷺ) ki hai.",
    summaryMessageEnglish: "Obedience to lawful leaders is mandatory within the bounds of righteousness, while supreme obedience belongs solely to Allah and His Messenger."
  },
  // 107
  {
    id: 107,
    narrator: "Hazrat Urwa bin Az-Zubair apne walid Hazrat Zubair (رضي الله عنه) se",
    narratorEnglish: "Narrated Urwa from his father Az-Zubair (رضي الله عنه)",
    text: "<p>Hazrat Zubair bin Al-Awwam (رضي الله عنه) ka Madinah ke pahaadi nale (Shuraj-e-Harra) ke paani par ek Ansari sahabi se tanaza hua:</p><ul><li><strong>Rasoolullah (ﷺ) ne aapas mein narmi ka mashwara diya:</strong> \"Aye Zubair! Apne baagh ko paani pila lo, phir apne padosi ke liye paani chhod do.\"</li><li><strong>Ansari ne gusse mein aakar gustakhi ki:</strong> \"Ya Rasoolullah! Kya isliye ke Zubair aapke phuphi-zaad bhai hain?\"</li><li><strong>Rasoolullah (ﷺ) ka chehra ghusse se surkh ho gaya aur unhone mukammal shar'i faisla sunaya:</strong> \"Aye Zubair! Apne baagh ko paani pilao yahan tak ke paani munderon tak chadh jaye, phir poora haq lene ke baad padosi ke liye paani chhoro!\"</li><li><strong>Is par Allah Ta'ala ne qasam kha kar aayat naazil farmayi:</strong> 'Fala wa Rabbika la yu'minoon hatta yuhakkimooka feema shajara baynahum thumma la yajidoo fi anfusihim harajam mimma qadayta wa yusallimoo tasleema' (Aapke Rab ki qasam! Yeh log momin nahi ho sakte jab tak apne aapsi ikhtilaafaat mein aapko faisla karne wala na maan lein, phir jo faisla aap farmayein us par dilon mein tangi na payein aur poori tarah sar-tasleem kham kar dein! - Surah An-Nisa: 65).</li></ul>",
    englishText: "<p>Narrated Urwa from his father Az-Zubair (رضي الله عنه): Az-Zubair had a dispute with an Ansari regarding the irrigation stream of Al-Harra:</p><ul><li><strong>Allah's Messenger (ﷺ) initially advised a gentle compromise:</strong> \"Irrigate your garden, O Zubair, and then release the water to your neighbor.\"</li><li><strong>The Ansari insolently blurted out:</strong> \"Is it because he is the son of your paternal aunt, O Messenger of Allah?\"</li><li><strong>The Prophet's face flushed with anger, and he enforced complete legal right:</strong> \"Irrigate your garden, O Zubair, until the water rises up to the retaining walls, and only then release it to your neighbor!\"</li><li><strong>Thereupon Allah revealed by solemn oath:</strong> 'But no, by your Lord, they can have no faith until they make you the judge in all disputes between them, and find in their souls no resistance against your decisions, but accept them with full submission' (Quran 4:65).</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ke har faisle ko dil-o-jaan se qubool karna imaan ki shart hai; unke faisle par aitraz karna imaan ko salb kar leta hai.",
    summaryMessageEnglish: "Complete internal submission to the Prophet's judgments is the indispensable prerequisite of faith; questioning his verdict compromises true belief."
  },
  // 108
  {
    id: 108,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Rasoolullah (ﷺ) ne farmaya tha:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Har nabi ko wisaal se pehle dunya aur aakhirat ke darmiyan ikhtiyar diya jata hai.\" Maraz-e-wisaal mein maine unhein kharrate jaisi aawaz mein aayat padhte suna: 'Ma'al-ladheena an'amallahu alayhim minan-nabiyyeena was-siddeeqeena wash-shuhadaa'i was-saliheen' (Surah An-Nisa: 69). Maine jaan liya ke Aap (ﷺ) ne aakhirat ko chun liya hai!</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Allah's Messenger (ﷺ) had stated:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Every prophet is granted the choice before death between the earthly life and the Hereafter.\" In his final illness, I heard him recite in a strained breath: 'In the company of those on whom Allah has bestowed favor: the prophets, the truthful, the martyrs, and the righteous' (Quran 4:69). I recognized that he had chosen eternity!</li></ul>",
    summaryMessage: "Ambiya, Siddiqeen, Shuhada aur Saliheen ki ma'iyyat aakhirat ka sabse aala maqam hai jise Rasoolullah (ﷺ) ne ikhtiyar farmaya.",
    summaryMessageEnglish: "The exalted companionship of the prophets, truthful, martyrs, and righteous represents the supreme celestial station chosen by the Prophet."
  },
  // 109
  {
    id: 109,
    narrator: "Hazrat Zaid bin Thabit (رضي الله عنه)",
    narratorEnglish: "Narrated Zaid bin Thabit (رضي الله عنه)",
    text: "<p>Hazrat Zaid bin Thabit (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne mujh par aayat imla karwayi: 'La yastawil qa'idoona minal mu'mineen wal-mujahidoona fi sabeelillah' (Ghar baithne wale momin aur Allah ki raah mein ladne wale barabar nahi - Surah An-Nisa: 95):</p><ul><li><strong>Usi waqt Hazrat Ibn Umm Maktum (nabina sahabi) haazir hue aur ro kar arz kiya:</strong> \"Ya Rasoolullah! Khuda ki qasam agar main jihad ki taqat rakhta toh zaroor jihad karta!\" Woh nabina the.</li><li><strong>Usi waqt Nabi Kareem (ﷺ) par dobara wahi naazil hone lagi:</strong> Unki raan meri raan par thi aur itni bhaari ho gayi ke mujhe laga meri raan ki haddi toot jayegi! Phir kefiyat hatne par Aap (ﷺ) ne farmaya: \"Likho: 'Ghayru oolid-darari' (Siwaye ma'zooron ke)!\" Aur Allah ne ma'zoor logon ko mustasna qaraar de diya!</li></ul>",
    englishText: "<p>Narrated Zaid bin Thabit (رضي الله عنه): Allah's Messenger (ﷺ) was dictating to me: 'Not equal are those of the believers who sit at home and those who strive in the cause of Allah' (Quran 4:95):</p><ul><li><strong>Just then, the blind companion Ibn Umm Maktum arrived, weeping:</strong> \"O Messenger of Allah! By Allah, were I capable of participating in Jihad, I would certainly strive!\"</li><li><strong>At that very moment, divine revelation descended upon the Prophet (ﷺ):</strong> His thigh rested upon mine, growing so intensely heavy that I feared my femur bone would fracture! When the state lifted, he instructed: \"Inscribe: 'Except those with disabling injury' (Ghayru oolid-darari)!\" And Allah explicitly exempted the incapacitated!</li></ul>",
    summaryMessage: "Wahi-e-Ilahi ka wazan aur shiddat nihayat bhaari thi; Allah ne ma'zoor aur be-bas logon ki dili aah par foran aasaani naazil farma di.",
    summaryMessageEnglish: "Divine revelation descended with profound physical weight; Allah answered the sincere lament of the disabled with immediate gracious exemption."
  },
  // 110
  {
    id: 110,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain ke jab aayat 'La yastawil qa'idoona minal mu'mineen' naazil hui toh Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Zaid ko takhti aur dawat ke sath bulao taake likhein.\" Jab Zaid likhne lage toh Ibn Umm Maktum ne apni ma'zoori ka zikr kiya, jis par Allah ne fauran 'Ghayru oolid-darar' (siwaye uzr walon ke) naazil farma diya!</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه): When the verse 'Not equal are those believers who sit at home' was revealed, the Prophet (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Call Zaid with his tablet and inkpot to write.\" As Zaid began writing, Ibn Umm Maktum appealed regarding his blindness, whereupon Allah immediately revealed the exemption: 'Except those with disabling impairment'!</li></ul>",
    summaryMessage: "Allah Ta'ala niyaton ka aalim hai; mazoor logon ka ajar unke khuloos ki wajah se kam nahi hota.",
    summaryMessageEnglish: "Allah is fully cognizant of intentions; those prevented by genuine disabilities forfeit none of their spiritual rewards."
  },
  // 111
  {
    id: 111,
    narrator: "Hazrat Sa'id bin Jubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Sa'id bin Jubair (رحمة الله عليه)",
    text: "<p>Hazrat Sa'id bin Jubair riwayat karte hain ke maine Hazrat Abdullah bin Abbas (رضي الله عنهما) se daryaft kiya:</p><ul><li><strong>Maine pucha:</strong> \"Kya kisi momin ko jaan-boojh kar qatal karne wale ki tauba qubool ho sakti hai?\"</li><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Nahi! Maine unke saamne Surah Furqan ki aayat padhi jismein tauba ka zikr hai, toh unhone farmaya: 'Surah Furqan ki aayat Makki hai jismein shirk aur kufr ke daur ki baat hai, jabke Surah Nisa ki aayat: 'Wa man yaqtul mu'minam muta'ammidan fa-jaza'uhu Jahannamu khalidan feeha' (Surah An-Nisa: 93) Madinah mein sabse aakhir mein utri hai aur ise kisi aayat ne mansookh nahi kiya!'\"</li></ul>",
    englishText: "<p>Narrated Sa'id bin Jubair: I questioned Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>I asked:</strong> \"Can repentance be accepted for one who deliberately murders a believer?\"</li><li><strong>Ibn Abbas replied:</strong> \"No! When I cited the verse of Surah Al-Furqan mentioning repentance, he retorted: 'The verse of Al-Furqan is Meccan regarding polytheism before Islam, whereas the verse of Surah An-Nisa: Whoever kills a believer intentionally, his recompense is Hell to abide therein (Quran 4:93) was revealed in Medina last, and no verse ever abrogated it!'\"</li></ul>",
    summaryMessage: "Kisi momin ka nahaq qatal kabira gunaahon mein intehayi sangin tareen gunaah hai jis par azeem azaab ki waeed aayi hai.",
    summaryMessageEnglish: "Premeditated murder of an innocent believer constitutes one of the gravest sins under divine law, met with dire threats of eternal torment."
  },
  // 112
  {
    id: 112,
    narrator: "Hazrat Sa'id bin Jubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Sa'id bin Jubair (رحمة الله عليه)",
    text: "<p>Hazrat Sa'id bin Jubair riwayat karte hain ke Kufa ke logon mein is mas'ale par ikhtilaf hua toh main Hazrat Ibn Abbas (رضي الله عنهما) ke paas gaya:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Surah Nisa ki aayat aakhri daur mein naazil hui aur usey kisi cheez ne mansookh nahi kiya; jaan-boojh kar qatal karne wale ka thikana Jahannam hai!\"</li></ul>",
    englishText: "<p>Narrated Sa'id bin Jubair: When the scholars of Kufa differed over this ruling, I traveled to Ibn Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas reaffirmed:</strong> \"The verse of Surah An-Nisa was among the last revealed and nothing ever abrogated it; the willful murderer of a believer faces the severe retribution of Hell!\"</li></ul>",
    summaryMessage: "Insani jaan ki hurmat shariat ka laazmi asool hai; qatle-amadd se hamesha darna chahiye.",
    summaryMessageEnglish: "The inviolability of human life is paramount in Islam; intentional bloodshed invokes supreme divine condemnation."
  },
  // 113
  {
    id: 113,
    narrator: "Hazrat Sa'id bin Jubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Sa'id bin Jubair (رحمة الله عليه)",
    text: "<p>Hazrat Sa'id bin Jubair riwayat karte hain ke Hazrat Ibn Abbas (رضي الله عنهما) ne mazeed farmaya:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Qiyamat ke din maqtool apne qatil ko peshani ke baalon se pakad kar Allah ke huzoor le aayega aur uski ragon se khoon beh raha hoga, aur kahega: 'Aye Rab! Isse poochiye isne mujhe kyun qatal kiya tha?' Phir qatil ke liye kya bachega?\"</li></ul>",
    englishText: "<p>Narrated Sa'id bin Jubair: Ibn Abbas (رضي الله عنهما) added:</p><ul><li><strong>Ibn Abbas depicted:</strong> \"On the Day of Resurrection, the slain victim will drag his killer by his forelock before Allah while blood gushes from his jugular veins, crying: 'O Lord! Ask this man why he murdered me!' What hope then remains for the murderer?\"</li></ul>",
    summaryMessage: "Qiyamat ke din sabse pehla faisla bando ke darmiyan khoon-rezi (qatal) ka hoga.",
    summaryMessageEnglish: "The very first grievance adjudicated among people on the Day of Resurrection will be matters of bloodshed and murder."
  },
  // 114
  {
    id: 114,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Qiyamat ke din logon ke darmiyan sabse pehla faisla khoon (qatal aur zakhmon) ke baare mein kiya jayega!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"The very first disputes to be judged between mankind on the Day of Resurrection will concern cases of bloodshed!\"</li></ul>",
    summaryMessage: "Khoon ki hurmat tamaam huqooq-ul-ibaad mein sabse ahem hai; kisi begunah ko qatal karna poori insaniyat ke qatal ke barabar hai.",
    summaryMessageEnglish: "The sanctity of life is paramount among interpersonal rights; slaying an innocent equates morally to slaughtering all mankind."
  },
  // 115
  {
    id: 115,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke aayat 'La yastawil qa'idoona minal mu'mineen... wal-mujahidoona fi sabeelillah':</p><ul><li><strong>Yeh aayat Badr ke mujahideen aur ghar baithne walon ke baare mein thi:</strong> Phir jab Badr ke baad aam jihad ka daur aaya toh ma'zoor logon ke liye 'Ghayru oolid-darar' ka istisna naazil hua.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Regarding the verse 'Not equal are those believers who sit at home... and those who strive in the cause of Allah':</p><ul><li><strong>Ibn Abbas said:</strong> \"This was initially revealed contrasting veterans of Badr with those who remained behind; later with universal expeditions, the exception 'Except those with disabling injury' was granted for the handicapped.\"</li></ul>",
    summaryMessage: "Badr ke mujahideen ka darja tamaam momineen par buland tareen hai.",
    summaryMessageEnglish: "The veterans of the Battle of Badr hold an unrivaled station of excellence above all other believers."
  },
  // 116
  {
    id: 116,
    narrator: "Hazrat Sahl bin Sa'd As-Sa'idi (رضي الله عنه)",
    narratorEnglish: "Narrated Sahl bin Sa`d As-Sa'idi (رضي الله عنه)",
    text: "<p>Hazrat Sahl bin Sa'd As-Sa'idi (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Sahl ne farmaya:</strong> \"Maine Hazrat Marwan bin Al-Hakam ko dekha jab woh masjid mein the, unhone Zaid bin Thabit se pucha toh Zaid ne bataya ke Nabi Kareem (ﷺ) par 'Ghayru oolid-darar' ka nuzool Ibn Umm Maktum ke aane ke baad hua tha.\"</li></ul>",
    englishText: "<p>Narrated Sahl bin Sa`d As-Sa'idi (رضي الله عنه):</p><ul><li><strong>Sahl recounted:</strong> \"Marwan bin Al-Hakam inquired of Zaid bin Thabit in the mosque, and Zaid related that the words 'Except those with disabling injury' were revealed immediately following Ibn Umm Maktum's appeal.\"</li></ul>",
    summaryMessage: "Quran Majeed ka har lafz barhaq wahi-e-Ilahi hai jo mukammal hifazat ke sath mehfooz kiya gaya.",
    summaryMessageEnglish: "Every syllable of the Quran is divine revelation preserved with absolute linguistic perfection."
  },
  // 117
  {
    id: 117,
    narrator: "Hazrat Zaid bin Thabit (رضي الله عنه)",
    narratorEnglish: "Narrated Zaid bin Thabit (رضي الله عنه)",
    text: "<p>Hazrat Zaid bin Thabit (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Zaid ne farmaya:</strong> \"Allah Ta'ala ne 'Ghayru oolid-darar' ka lafz khas tor par naazil farmaya taake ma'zoor aur nabina sahaba ko gham aur mayoosi se nijaat miley aur unhein ajar-e-azeem ki khushkhabri ho.\"</li></ul>",
    englishText: "<p>Narrated Zaid bin Thabit (رضي الله عنه):</p><ul><li><strong>Zaid stated:</strong> \"Allah revealed the clause 'Except those with disabling injury' specifically to reassure blind and impaired believers of their full divine reward without sorrow.\"</li></ul>",
    summaryMessage: "Allah Ta'ala apne kamzor bandon par be-had meharban hai aur unke uzr ko qubool farmata hai.",
    summaryMessageEnglish: "Allah is infinitely merciful toward His impaired servants, accepting their genuine disabilities with grace."
  },
  // 118
  {
    id: 118,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Makkah mein kuch musalman kuffar ke darmiyan ruke rahe aur unki taadad badhate rahe:</p><ul><li><strong>Ghazwa-e-Badr ke roz mushrikeen unhein zabardasti saath le gaye:</strong> Ladayi ke dauran teer ya talwar lagne se unmein se baaz mare gaye. Is par Allah Ta'ala ne aayat naazil farmayi: 'Innal-ladheena tawaffahumul malaa'ikatu zalimee anfusihim qaloo feema kuntum, qaloo kunna mustad'afeena fil-ard...' (Beshak jin logon ki rooh farishte is halat mein qabz karte hain ke woh apni jaanon par zulm karne wale the, farishte puchte hain: Tum kis halat mein the? Woh kehte hain: Hum zameen mein kamzor the... - Surah An-Nisa: 97).</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Some Muslims remained residing among the Meccan polytheists, swelling their numbers:</p><ul><li><strong>At Badr, the pagans coerced them to march along:</strong> Stray arrows and sword strikes killed some of them in combat. Thereupon Allah revealed: 'Verily, when the angels take the souls of those who wrong themselves, the angels say: In what condition were you? They reply: We were oppressed in the land...' (Quran 4:97).</li></ul>",
    summaryMessage: "Kuffar ke darmian ruk kar unke lashkar ki ginti badhana aur hijrat na karna apni jaan par zulm qaraar diya gaya.",
    summaryMessageEnglish: "Remaining voluntarily among oppressors and swelling their ranks when capable of emigration is condemned as self-wrongdoing."
  },
  // 119
  {
    id: 119,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Main aur meri walida (Ummul Fadl) un kamzoron (mustad'afeen) mein se the jinhein Allah ne uzr ki bina par mustasna kiya tha: 'Siwaye un be-bas mardon, auraton aur bacchon ke jo nikalne ka koi rasta nahi paate' (Surah An-Nisa: 98).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas said:</strong> \"My mother (Umm Al-Fadl) and I were among the helpless weak whom Allah explicitly excused: 'Except the weak among men, women, and children who cannot devise a plan nor are directed to a way' (Quran 4:98).\"</li></ul>",
    summaryMessage: "Jo majboor aur lachaar afrad hijrat ki taqat nahi rakhte unhein Allah Ta'ala ne apni khaas rehmat se muaaf farmaya hai.",
    summaryMessageEnglish: "Those truly incapacitated and lacking the means to emigrate are divinely excused and pardoned by Allah's mercy."
  },
  // 120
  {
    id: 120,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Main aur meri walida un afrad mein the jinhein Allah ne 'mustad'afeen' mein se hone ki wajah se chhoot di thi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما) via another chain:</p><ul><li><strong>Ibn Abbas stated:</strong> \"My mother and I were among those whom Allah exempted under the category of the helpless oppressed.\"</li></ul>",
    summaryMessage: "Shariat mein har hukum qudrat aur istita'at ke sath mashroot hai.",
    summaryMessageEnglish: "Divine accountability is strictly conditioned upon personal capacity and practical ability."
  },
  // 121
  {
    id: 121,
    narrator: "Hazrat Zaid bin Arqam (رضي الله عنه)",
    narratorEnglish: "Narrated Zaid bin Arqam (رضي الله عنه)",
    text: "<p>Hazrat Zaid bin Arqam (رضي الله عنه) riwayat karte hain ke Ghazwa Banu Mustaliq ke dauran maine Abdullah bin Ubayy (munafiq) ko yeh kehte suna:</p><ul><li><strong>Abdullah bin Ubayy ne kaha:</strong> \"Rasoolullah ke sathiyon par kharch na karo taake woh bikhar jayein, aur agar hum Madinah laute toh izzat wala wahan se zaleel ko nikaal bahar karega!\"</li><li><strong>Maine yeh baat apne chacha aur Nabi Kareem (ﷺ) ko batayi:</strong> Nabi Kareem (ﷺ) ne Ibn Ubayy ko bulaya toh usne qasamein kha kar jhoot bol diya ke maine yeh nahi kaha. Rasoolullah (ﷺ) ne usey sachha samjha aur mujhe jhoota khayal kiya. Mujhe itna shadeed gham hua ke main ghar mein chup kar baith gaya.</li><li><strong>Tab Allah Ta'ala ne Surah Al-Munafiqun naazil farmayi:</strong> 'Idha jaa'akal munafiqoona... Humul-ladheena yaqooloona la tunfiqoo ala man inda Rasoolillah... Yaqooloona la'in raja'na ilal Madeenati la-yukhrijannal a'azzu minhal adhalla!' Rasoolullah (ﷺ) ne mera kaan pakad kar farmaya: \"Aye ladke! Tere kaan ne sach suna tha aur tere Rab ne teri tasdeeq farma di!\"</li></ul>",
    englishText: "<p>Narrated Zaid bin Arqam (رضي الله عنه): During the expedition of Banu Al-Mustaliq, I overheard Abdullah bin Ubayy (the arch-hypocrite) declare:</p><ul><li><strong>Ibn Ubayy uttered:</strong> \"Spend not on those who are with Allah's Messenger until they disperse; and if we return to Medina, the more honorable will surely expel the lowlier therefrom!\"</li><li><strong>I conveyed this to my uncle and the Prophet (ﷺ):</strong> The Prophet summoned Ibn Ubayy who swore false oaths denying the statement. The Prophet believed him and doubted my report. I felt crushed by unbearable grief and confined myself to my home.</li><li><strong>Thereupon Allah revealed Surah Al-Munafiqun:</strong> Confirming every word I reported. Allah's Messenger (ﷺ) took hold of my ear saying: \"O boy! Your ear heard the truth, and your Lord has verified your veracity!\"</li></ul>",
    summaryMessage: "Allah Ta'ala apne sachhe bandon ki sachhai ko zaroor aashkar farmata hai aur munafiqon ke makr ko be-naqaab karta hai.",
    summaryMessageEnglish: "Allah unfailingly vindicates the truthfulness of His sincere servants, exposing the deceptive oaths of hypocrites."
  },
  // 122
  {
    id: 122,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"'In yasha' yudh-hibkum ayyuhan-naasu wa ya'ti bi-aakhareen' (Agar Allah chahe toh aye logo tumhein le jaye aur doosron ko le aaye - Surah An-Nisa: 133), isse murad Faras (Ajam ke ahl-e-Imaan) hain!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Regarding the divine decree:</p><ul><li><strong>Allah's Messenger (ﷺ) explained:</strong> \"'If He wills, He can take you away, O people, and bring others' (Quran 4:133) refers to the people of Persia (the sincere non-Arab believers)!\"</li></ul>",
    summaryMessage: "Deen-e-Islam kisi makhsoos nasal ya watan ka paband nahi; jo qoum deen ki qadr karegi Allah usey sarbulandi ata farmayega.",
    summaryMessageEnglish: "Islam transcends ethnic lineage; whichever nation honors divine truth is elevated to leadership by Allah."
  },
  // 123
  {
    id: 123,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Quran Majeed ki aakhri soorat jo poori naazil hui woh Surah Bara'ah (At-Tawbah) thi, aur aakhri aayat jo naazil hui woh Kalalah ki aayat thi: 'Yastaftoonaka qulillahu yuftikum fil-kalalah...' (Surah An-Nisa: 176).\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>Al-Bara related:</strong> \"The last complete Surah revealed in full was Surah Bara'ah (At-Tawba), and the last verse revealed was the verse of Kalalah: 'They request from you a legal ruling. Say: Allah directs you concerning the Kalalah...' (Quran 4:176).\"</li></ul>",
    summaryMessage: "Kalalah (jis mayyit ka na baap ho na beta) ke meeras ke ahkaam shariat ke aakhri kamil tareen qawaneen mein se hain.",
    summaryMessageEnglish: "The laws regarding Kalalah (an estate with neither direct ascendants nor descendants) formed the culminating statutes of Islamic inheritance."
  },
  // 124
  {
    id: 124,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Sabse aakhri aayat jo naazil hui woh Surah An-Nisa ki aakhri aayat thi: 'Yastaftoonaka qulillahu yuftikum fil-kalalah' (Surah An-Nisa: 176).\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه) via another chain:</p><ul><li><strong>Al-Bara stated:</strong> \"The very last verse of the Quran revealed was the final verse of Surah An-Nisa regarding the inheritance of Kalalah.\"</li></ul>",
    summaryMessage: "Ahkaam-e-Shariat ki takmeel nuzool-e-wahi ke aakhri lamhaat tak musalsal jaari rahi.",
    summaryMessageEnglish: "The divine legislative perfection of Islam proceeded continuously up to the final moments of revelation."
  },
  // 125
  {
    id: 125,
    narrator: "Hazrat Abu Ishaq As-Sabi'i (رحمة الله عليه)",
    narratorEnglish: "Narrated Abu Ishaq (رحمة الله عليه)",
    text: "<p>Hazrat Abu Ishaq riwayat karte hain ke Hazrat Al-Bara (رضي الله عنه) ne bayaan kiya:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Surah Bara'ah aakhri mukammal soorat thi aur Surah An-Nisa ka aakhri hissa aakhri aayat thi.\"</li></ul>",
    englishText: "<p>Narrated Abu Ishaq: Al-Bara (رضي الله عنه) recounted:</p><ul><li><strong>Al-Bara said:</strong> \"Surah Bara'ah was the last complete chapter revealed, and the conclusion of Surah An-Nisa was the last individual verse.\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram Quran ki har aayat aur soorat ke nuzool ki tareekh aur tarteeb ko nihayat ehtiyaat se yaad rakhte the.",
    summaryMessageEnglish: "The Companions meticulously memorized the chronological sequence and contexts of every revealed chapter and verse."
  },
  // 126
  {
    id: 126,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) se riwayat hai:</p><ul><li><strong>Hazrat Al-Bara ne mazeed farmaya:</strong> \"Aakhri aayat Kalalah ke mutalliq utri jismein bhaiyon aur behnon ke hisson ki wazahat farmayi gayi hai.\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>Al-Bara added:</strong> \"The final verse revealed concerned Kalalah, clarifying the definitive inheritance shares of siblings.\"</li></ul>",
    summaryMessage: "Bhai-behnon ke shar'i huqooq aur hisson ka ta'ayyun shariat ka azeem adl hai.",
    summaryMessageEnglish: "Explicitly delineating the inheritance rights of brothers and sisters reflects supreme divine equity."
  },
  // 127
  {
    id: 127,
    narrator: "Hazrat Tariq bin Shihab (رحمة الله عليه)",
    narratorEnglish: "Narrated Tariq bin Shihab (رحمة الله عليه)",
    text: "<p>Hazrat Tariq bin Shihab riwayat karte hain ke ek Yahoodi ne Hazrat Umar (رضي الله عنه) se kaha:</p><ul><li><strong>Yahoodi ne kaha:</strong> \"Aapki kitaab mein aisi aayat hai ke agar hum par naazil hoti toh hum usey Eid bana lete: 'Al-yawma akmaltu lakum deenakum wa atmamtu alaikum ni'mati wa radheetu lakumul Islama deena' (Aaj Maine tumhare liye tumhara deen mukammal kar diya aur apni naimat poori kar di - Surah Al-Ma'idah: 3).\"</li><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Hum us din aur us jagah ko khoob jaante hain: yeh Juma ke roz Arafat ke din naazil hui thi jab Rasoolullah (ﷺ) khade the! (Aur hamare liye woh din waqayi Eid-ul-Adha aur Juma ki do-tarafah Eid hai).\"</li></ul>",
    englishText: "<p>Narrated Tariq bin Shihab: A Jewish man remarked to Umar bin Al-Khattab (رضي الله عنه):</p><ul><li><strong>The Jewish man said:</strong> \"There is a verse in your Book which, had it been revealed to us, we would have adopted as an annual feast: 'This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as your religion' (Quran 5:3).\"</li><li><strong>Umar (رضي الله عنه) replied:</strong> \"We know the exact day and location where it was revealed: it descended on a Friday at Arafat while Allah's Messenger (ﷺ) was standing! (And that day is indeed doubly our Eid).\"</li></ul>",
    summaryMessage: "Deen-e-Islam ki takmeel ka elaan Arafat ke azeem maidaan mein hua jo ummat-e-muslima ke liye sabse azeem naimat hai.",
    summaryMessageEnglish: "The proclamation of the perfection of Islam took place on the majestic plains of Arafat, marking the ultimate divine blessing."
  },
  // 128
  {
    id: 128,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Surah Bara'ah aakhri soorat naazil hui aur aakhri aayat 'Yastaftoonaka' (Surah An-Nisa: 176) naazil hui.\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>Al-Bara stated:</strong> \"Surah Bara'ah was the last full Surah revealed, and the last verse was 'Yastaftoonaka' (Quran 4:176).\"</li></ul>",
    summaryMessage: "Nuzool-e-Quran ki takmeel shariat ke mukammal hone ki sanad hai.",
    summaryMessageEnglish: "The conclusion of Quranic revelation finalized the comprehensive legal structure of Islam."
  },
  // 129
  {
    id: 129,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke safar mein haar kho jane par jab paani na mila:</p><ul><li><strong>Sahaba ne bila-wudu namaz padhi:</strong> Toh Allah Ta'ala ne Surah Al-Ma'idah ki aayat (6) naazil farmayi jismein wudu, ghusl aur tayammum ke mukammal ahkaam bayaan farmaye gaye.</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): During a journey when her necklace was lost and no water was found:</p><ul><li><strong>The Companions prayed without ablution:</strong> Thereupon Allah revealed verse 6 of Surah Al-Ma'idah establishing the comprehensive rulings of Wudu, Ghusl, and Tayammum.</li></ul>",
    summaryMessage: "Taharat ke shar'i ahkaam (wudu, ghusl aur tayammum) ummat ke liye aasaani aur roohani pakeezgi ka baais hain.",
    summaryMessageEnglish: "The ordinances of purification (Wudu, Ghusl, and Tayammum) provide practical hygiene and spiritual cleanliness."
  },
  // 130
  {
    id: 130,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضI الله عنهما) riwayat karte hain ke farman-e-Ilahi ke mutalliq:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Fa-in jaa'ooka fah-kum baynahum aw a'rid anhum' (Pas agar woh aapke paas aayein toh unke darmiyan faisla kijiye ya unse roo-gardani farmayein - Surah Al-Ma'idah: 42), yeh ikhtiyar agli aayat 'Wa anih-kum baynahum bima anzalallahu' (Surah Al-Ma'idah: 49) ke zariye mansookh ho gaya ke jab faisla karein toh sirf Allah ke naazil karda hukum ke mutabiq adl se karein.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Regarding the divine statement:</p><ul><li><strong>Ibn Abbas said:</strong> \"'If they come to you, judge between them or turn away from them' (Quran 5:42) was qualified by the subsequent command: 'And judge between them by what Allah has revealed' (Quran 5:49), mandating that whenever a judgment is passed, it must conform to divine revelation with equity.\"</li></ul>",
    summaryMessage: "Faislon mein adl-o-insaaf aur Qanoon-e-Ilahi ki pabandi har haal mein laazmi hai.",
    summaryMessageEnglish: "Adjudicating disputes must be grounded strictly upon divine revelation and impartial justice."
  },
  // 131
  {
    id: 131,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Surah Al-Ma'idah ki aayat (42) mein jo aaraabi ikhtiyar tha, usey aayat (49) ne lazmi hukum bana diya ke agar faisla karein toh insaaf aur hukum-e-Ilahi ke mutabiq karein.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما) via another chain:</p><ul><li><strong>Ibn Abbas stated:</strong> \"The discretion initially mentioned in Surah Al-Ma'idah (5:42) was clarified by verse 49, binding judgments firmly to divine truth and equity.\"</li></ul>",
    summaryMessage: "Adl-o-insaaf islami qaza (court) ka sabse ahem tareen fareeza hai.",
    summaryMessageEnglish: "Equitable justice constitutes the supreme moral and legal duty of Islamic jurisprudence."
  },
  // 132
  {
    id: 132,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne bayaan kiya:</strong> \"Nabi Kareem (ﷺ) ko hukum diya gaya ke jab ghair-muslim aapke paas muqadma layein toh bila-taassub haq aur sachhai ke mutabiq faisla farmaiye.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas recounted:</strong> \"The Prophet (ﷺ) was divinely commanded that whenever non-Muslims present disputes before him, he must adjudicate with absolute impartiality according to divine truth.\"</li></ul>",
    summaryMessage: "Insaaf sabke liye barabar hai, chahe samne aane wala kisi bhi deen ya mazhab ka ho.",
    summaryMessageEnglish: "Divine justice applies universally without prejudice, irrespective of the creed of the litigants."
  },
  // 133
  {
    id: 133,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Mere saamne Quran ki tilawat karo.\" Maine Surah An-Nisa padhi yahan tak ke jab main aayat-e-shaheed par pahuoncha toh Rasoolullah (ﷺ) ki aankhon se aansu behne lage aur farmaya: 'Bas karo!'</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه):</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Recite the Quran to me.\" I recited Surah An-Nisa until I reached the verse of witness (4:41), whereupon the Prophet's eyes overflowed with tears and he said: 'Stop!'</li></ul>",
    summaryMessage: "Tilawat-e-Quran par qalb ka pighalna aur aansu bahana sachhe imaan ki nishani hai.",
    summaryMessageEnglish: "Tears shed during Quranic recitation reflect deep faith and profound spiritual receptivity."
  },
  // 134
  {
    id: 134,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهma) riwayat karte hain ke Rasoolullah (ﷺ) ne khutba dete hue farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye logo! Tum Qiyamat ke din barhana (nange) paon, nange jism aur baghair khatne ke Allah ke huzoor jama kiye jaoge! Jaise Humne pehli baar paida kiya tha waise hi dobara lautayenge (Surah Al-Anbiya: 104).\"</li><li><strong>Aap (ﷺ) ne mazeed farmaya:</strong> \"Sun lo! Tamaam makhlooq mein sabse pehle Hazrat Ibrahim (عليه السلام) ko libaas pehnaya jayega! Phir meri ummat ke kuch logon ko baayein taraf (Jahannam ki taraf) le jaya jayega, toh main pukaarunga: 'Ya Rabb! Yeh mere saathi hain!' Toh kaha jayega: 'Aap nahi jaante ke unhone aapke baad deen mein kya nayi baatein (biddat) nikali theen!'\"</li><li><strong>Us waqt main wahi kahunga jo nek bande Hazrat Isa (عليه السلام) ne kaha tha:</strong> \"'Wa kuntu alayhim shaheedam ma dumtu feehim... In tu'adh-dhibhum fa-innahum ibaduk, wa in taghfir lahum fa-innaka antal Azeezul Hakeem' (Aur main un par us waqt tak gawah tha jab tak unmein raha... Agar Tu unhein azaab de toh woh Tere bande hain, aur agar Tu unhein bakhsh de toh beshak Tu hi Ghalib aur Hikmat wala hai! - Surah Al-Ma'idah: 117-118).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Allah's Messenger (ﷺ) delivered a sermon proclaiming:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"O people! You will be assembled before Allah barefooted, naked, and uncircumcised! As We began the first creation, We shall repeat it (Quran 21:104).\"</li><li><strong>He continued:</strong> \"Behold! The first of all creation to be clothed will be Abraham (peace be upon him)! Then some men of my followers will be seized toward the left (toward Hell), and I will cry: 'O Lord! My followers!' It will be said: 'You do not know what heresies they innovated after you!'\"</li><li><strong>Thereupon I will utter the words of the righteous servant Jesus:</strong> \"'And I was a witness over them while I remained among them... If You punish them, they are Your servants; and if You forgive them, verily You are the All-Mighty, the All-Wise' (Quran 5:117-118).\"</li></ul>",
    summaryMessage: "Deen mein biddat aur inhiraf karne wale roze-mehshar Hauz-e-Kausar aur shafa'at se dhoor kar diye jayenge.",
    summaryMessageEnglish: "Religious innovators and deviants will be turned away from the Prophet's Basin (Kawthar) on the Day of Judgment."
  },
  // 135
  {
    id: 135,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Qiyamat ke roz pehli shakhsiyat jinhein libaas pehnaya jayega woh Hazrat Ibrahim (عليه السلام) honge.\" Phir Aap (ﷺ) ne Hazrat Isa (عليه السلام) ke kalimaat dohraye: 'In tu'adh-dhibhum fa-innahum ibaduk...' (Surah Al-Ma'idah: 118).</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما) via another chain:</p><ul><li><strong>The Prophet (ﷺ) affirmed:</strong> \"The very first being to be adorned with clothing on the Day of Resurrection will be Abraham (peace be upon him).\" Then he recited Jesus's words: 'If You punish them, they are Your servants...' (Quran 5:118).</li></ul>",
    summaryMessage: "Hazrat Ibrahim Khaleelullah (عليه السلام) ko mehshar mein sabse pehla libaas pehnane ka azeem tareen aizaaz haasil hoga.",
    summaryMessageEnglish: "Abraham, the intimate friend of Allah (Khalilullah), will be divinely honored as the first to be robed on Judgment Day."
  },
  // 136
  {
    id: 136,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضI الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Meri ummat ke kuch logon ko pakad kar aag ki taraf le jaya jayega toh main arz karunga: Ya Rabb! Yeh mere ummati hain! Kaha jayega: Unhone aapke baad deen ko badal dala tha, toh main kahunga: Duri ho unke liye jinhone mere baad badlaav kiya!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Some of my community will be driven toward the Fire, and I will plead: 'My Lord, my followers!' It will be replied: 'They altered the religion after you departed!' Whereupon I will say: 'Away with them, away with those who altered after me!'\"</li></ul>",
    summaryMessage: "Sunnat-e-Nabawi par qaim rehna hi najaat ka zariya hai; deen mein radd-o-badal halakat ka bais hai.",
    summaryMessageEnglish: "Steadfast adherence to the authentic Sunnah brings salvation; altering divine religion results in perdition."
  },
  // 137
  {
    id: 137,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Hazrat Isa (عليه السلام) Qiyamat ke din arz karenge: 'Maine unhein wahi hukum diya tha jo Tune mujhe hukum diya tha ke sirf Allah ki ibadat karo jo mera Rab bhi hai aur tumhara Rab bhi hai' (Surah Al-Ma'idah: 117).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Allah's Messenger (ﷺ) related:</strong> \"Jesus (peace be upon him) will declare on Judgment Day: 'I said to them nothing except what You commanded me: Worship Allah, my Lord and your Lord' (Quran 5:117).\"</li></ul>",
    summaryMessage: "Hazrat Isa (عليه السلام) ne hamesha Tauheed ki dawat di aur shirk se be-zaari ka izhaar farmaya.",
    summaryMessageEnglish: "Jesus preached pure monotheism exclusively, disavowing any association of partners with Allah."
  },
  // 138
  {
    id: 138,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Qiyamat ke din Hazrat Isa (عليه السلام) ko unki qoum ke shirk ke mutalliq pucha jayega, toh woh arz karenge: 'Subhanaka! Mere liye zaiba na tha ke main aisi baat kehta jiska mujhe koi haq na tha! Agar maine kaha hota toh Tu zaroor usey jaanta, Tu mere dil ki baat jaanta hai aur main Tere Ilm ko nahi jaanta, beshak Tu hi tamaam ghaibon ka janne wala hai!' (Surah Al-Ma'idah: 116).\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"On the Day of Resurrection, Jesus will be questioned concerning his followers' polytheism, and he will reply: 'Glory be to You! It was never for me to say what I had no right to say! If I had said it, You would surely have known it; You know what is in my soul and I do not know what is in Yours; verily You are the All-Knower of the unseen!' (Quran 5:116).\"</li></ul>",
    summaryMessage: "Hazrat Isa (عليه السلام) Allah ke bargazeedah Rasool hain jinhone shirk ke har daawe se apni bariyyat ka aelan farmaya.",
    summaryMessageEnglish: "Jesus is Allah's noble Messenger who will publicly disassociate himself from all polytheistic fabrications."
  },
  // 139
  {
    id: 139,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke logon ne Rasoolullah (ﷺ) se be-ja sawaalat puchne shuru kiye:</p><ul><li><strong>Rasoolullah (ﷺ) ne naraz hokar mimbar par tashreef laaye aur farmaya:</strong> \"Poocho! Aaj tum mujhse jis cheez ke baare mein bhi poochoge main usey bayaan kar doonga!\"</li><li><strong>Ek shakhs (Abdullah bin Huzafa) ne khade hokar pucha:</strong> \"Ya Rasoolullah! Mera baap koun hai?\" Aap (ﷺ) ne farmaya: \"Tera baap Huzafa hai!\" Phir Aap (ﷺ) ne baar-baar farmaya: \"Poocho mujhse!\"</li><li><strong>Hazrat Umar (رضي الله عنه) ne Nabi (ﷺ) ke chehre par jalal dekha:</strong> Toh fauran ghutnon ke bal gir pade aur arz kiya: \"Radeena billahi Rabba, wa bil-Islami deena, wa bi-Muhammadin Nabiyya! (Hum Allah ke Rab hone par, Islam ke deen hone par aur Muhammad ke Nabi hone par raazi hue!).\" Tab Nabi (ﷺ) ka gussa thanda hua, aur aayat naazil hui: 'Aye imaan walo! Aisi cheezon ke baare mein sawaal na karo jo agar tum par zaahir kar di jayein toh tumhein takleef dein' (Surah Al-Ma'idah: 101).</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): People began asking Allah's Messenger (ﷺ) persistent unnecessary questions:</p><ul><li><strong>The Prophet (ﷺ) mounted the pulpit in displeasure, saying:</strong> \"Ask me! By Allah, you will not ask me about anything today except that I will explain it to you!\"</li><li><strong>A man (Abdullah bin Hudhafa) stood up asking:</strong> \"Who is my father?\" The Prophet (ﷺ) replied: \"Your father is Hudhafa!\" He repeatedly urged: \"Ask me!\"</li><li><strong>Seeing displeasure upon his countenance, Umar (رضي الله عنه) knelt before him pleading:</strong> \"We are well-pleased with Allah as our Lord, with Islam as our religion, and with Muhammad as our Prophet!\" Thereupon the Prophet's wrath subsided, and Allah revealed: 'O you who believe! Ask not about things which, if made plain to you, may cause you grief' (Quran 5:101).</li></ul>",
    summaryMessage: "Be-ja, la-ya'ni aur fitna-angez sawaalat se parhez karna chahiye; Hazrat Umar (رضي الله عنه) ki adab aur baseerat la-jawab thi.",
    summaryMessageEnglish: "Refraining from pointless intrusive questioning preserves harmony; Umar's profound reverence calmed the solemn occasion."
  },
  // 140
  {
    id: 140,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) se doosri sanad se riwayat hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Agar tum woh dekh lete jo maine dekha hai toh tum kam hanste aur bohat zyada rote!\" Sahaba ne apne chehron ko dhaanp liya aur unke ronay ki aawazein aane lagin.</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه) via another chain:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"If you knew that which I know, you would laugh little and weep much!\" The Companions covered their faces, sobbing deeply with trembling shoulders.</li></ul>",
    summaryMessage: "Aakhirat ki haibaat aur azaab-e-Ilahi ki haqeeqat ko jaan kar rona aur khauf-e-Khuda ikhtiyar karna momin ka shiaar hai.",
    summaryMessageEnglish: "Realizing the terrifying majesty of the Hereafter inspires deep humility, solemnity, and heartfelt tears of awe."
  },
  // 141
  {
    id: 141,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Umar ne ghutnon ke bal baith kar arz kiya:</strong> \"Hum Allah ke Rab hone par aur Muhammad (ﷺ) ke Rasool hone par poori tarah raazi hain, hum fitnon se Allah ki panah maangte hain!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>Umar knelt humbly before the Prophet pleading:</strong> \"We are completely pleased with Allah as our Lord and with Muhammad (ﷺ) as His Messenger, and we seek refuge in Allah from trials and afflictions!\"</li></ul>",
    summaryMessage: "Fitnon aur aazmaishon se hamesha Allah ki panah mangte rehna chahiye.",
    summaryMessageEnglish: "Constantly seeking refuge in Allah from spiritual trials and fitnah is an essential prophetic practice."
  },
  // 142
  {
    id: 142,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Mujhe Jannat aur Dozakh dono dikhayi gayi hain, aur aaj jaisi bhalai aur shar maine kabhi nahi dekhi!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Paradise and the Fire were displayed before me, and never did I behold good and evil as vividly as today!\"</li></ul>",
    summaryMessage: "Jannat ki nematein aur Dozakh ki holnakiya barhaq hain jinse aagah hona lazim hai.",
    summaryMessageEnglish: "The delights of Paradise and terrors of Hell are absolute realities demanding moral vigilance."
  },
  // 143
  {
    id: 143,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Nabi Kareem (ﷺ) ne aisa ba-asar khutba diya jaisa pehle kabhi nahi suna tha:</strong> Farmaya: \"Agar tum woh jaan lete jo main jaanta hoon toh tum kam hanste aur bohat rote!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>The Prophet (ﷺ) delivered a sermon the like of which was never heard before:</strong> Saying: \"If you but knew what I know, you would laugh little and weep much!\"</li></ul>",
    summaryMessage: "Maw'iza aur naseehat se dilon ko narm karna aur aakhirat ki tayyari karna zaroori hai.",
    summaryMessageEnglish: "Impactful prophetic exhortation softens hearts and directs believers toward earnest preparation for the Hereafter."
  },
  // 144
  {
    id: 144,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke kuch log mazaqan Rasoolullah (ﷺ) se sawaal puchte the:</p><ul><li><strong>Koi shakhs kehta:</strong> \"Mera baap koun hai?\" Aur koi kehta: \"Meri oontni kahan chali gayi?\"</li><li><strong>Is be-adabi par Allah Ta'ala ne yeh aayat utaari:</strong> 'Aye imaan walo! Aisi baaton ke baare mein sawaal na karo jo agar zaahir kar di jayein toh tumhein buri lagein' (Surah Al-Ma'idah: 101).</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Some people used to question the Prophet (ﷺ) flippantly:</p><ul><li><strong>One would ask mockingly:</strong> \"Who is my biological father?\" And another whose camel strayed would ask: \"Where is my camel?\"</li><li><strong>Thereupon Allah revealed rebuking irreverence:</strong> 'O you who believe! Ask not about things which, if made plain to you, may cause you grief' (Quran 5:101).</li></ul>",
    summaryMessage: "Nabuwwat aur risalat ka muqaddas maqam mazaq ya la-ya'ni baaton ke liye nahi hai; adab-e-Rasool farz hai.",
    summaryMessageEnglish: "Prophetic authority is sacred and purposeful; trivial or mocking questions are strictly condemned."
  },
  // 145
  {
    id: 145,
    narrator: "Hazrat Sa'id bin Al-Musayyab aur Hazrat Abu Huraira (رضي الله عنهما)",
    narratorEnglish: "Narrated Sa'id bin Al-Musayyab and Abu Huraira (رضي الله عنهما)",
    text: "<p>Hazrat Sa'id bin Al-Musayyab riwayat karte hain ke jahiliyyat ke jaanwaron ke rasm-o-riwaaj yeh the:</p><ul><li><strong>Bahirah:</strong> Woh oontni jiska doodh buthon ke liye makhsoos kiya jata aur koi usey dohta na tha.</li><li><strong>Sa'ibah:</strong> Woh janwar jise buthon ke naam par azaad chhod diya jata aur uspe bojh na laada jata.</li><li><strong>Waseelah:</strong> Woh bakri jo lagataar nar aur mada bache deti toh mada ko buthon ke naam chhod dete.</li><li><strong>Haam:</strong> Woh nar oont jiski nasl se muqarrar bache paida ho jate toh usey sawari aur bojh se azaad kar dete.</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Maine Amr bin Luhayy Al-Khuza'i ko Jahannam mein apni aantein ghasitte hue dekha, kyunki yahi pehla shakhs tha jisne buthon ke naam par janwar azaad chhodne ki biddat shuru ki thi!\" (Surah Al-Ma'idah: 103).</li></ul>",
    englishText: "<p>Narrated Sa'id bin Al-Musayyab and Abu Huraira (رضي الله عنهما): Explaining the superstitious pre-Islamic animal dedications:</p><ul><li><strong>Bahira:</strong> A she-camel whose milk was reserved solely for idols, forbidden to be milked by anyone else.</li><li><strong>Sa'iba:</strong> An animal turned loose for idols, freed from burden or riding.</li><li><strong>Wasila:</strong> A goat bearing twins, dedicated to false gods.</li><li><strong>Haam:</strong> A stallion camel siring a designated number of offspring, exempt from all labor.</li><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"I saw Amr bin Luhayy Al-Khuza'i dragging his intestines in Hell, for he was the very first person to institute the superstition of dedicating loose beasts to idols!\" (Quran 5:103).</li></ul>",
    summaryMessage: "Shirk aur biddat ki rasoomat shuru karne wale hamesha ke liye azaab aur laanat ke mustahiq hain.",
    summaryMessageEnglish: "Originating idolatrous superstitions and innovated religious rituals incurs lasting punishment and condemnation in Hell."
  },
  // 146
  {
    id: 146,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Mujhe Jahannam dikhayi gayi toh uske mukhtalif hisse ek doosre ko tod-phod kar kha rahe the, aur maine Amr bin Luhayy ko dekha jo apni aantein aag mein ghasit raha tha; kyunki wahi pehla shakhs tha jisne buthon ke naam par janwar chhodne ki buraayi shuru ki thi!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) related:</strong> \"The Hellfire was displayed before me, its chambers consuming one another, and I beheld Amr bin Luhayy dragging his entrails through the fire, for he was the pioneer who introduced dedicating animals to idols!\"</li></ul>",
    summaryMessage: "Buri rasmein shuru karne wale ko apna gunaah bhi milta hai aur un tamaam logon ka bhi jo uski pairwi karte hain.",
    summaryMessageEnglish: "Whoever institutes an evil innovation bears both its sin and the accumulated guilt of all who replicate it thereafter."
  },
  // 147
  {
    id: 147,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Rasoolullah (ﷺ) ne khutba dete hue farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tum sab Qiyamat ke roz barhana-pa, barhana-jism aur baghair khatne ke uthaye jaoge. Sabse pehle jise libaas pehnaya jayega woh Hazrat Ibrahim (عليه السلام) honge.\" Phir Aap (ﷺ) ne Surah Al-Anbiya ki aayat (104) tilawat farmayi.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Allah's Messenger (ﷺ) delivered a sermon proclaiming:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"You will be resurrected on the Day of Judgment barefoot, unclad, and uncircumcised. The very first person to be granted garments will be Abraham (peace be upon him).\" Then he recited Quran 21:104.</li></ul>",
    summaryMessage: "Hasr aur ba'as ba'ad al-mawt barhaq hai; dunya ki saari zaahiri daulat wahan khatam ho jayegi aur sirf imaan kaam aayega.",
    summaryMessageEnglish: "Resurrection after death is absolute reality; worldly vanity vanishes completely, leaving only faith and righteous deeds."
  },
  // 148
  {
    id: 148,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai ke Nabi Kareem (ﷺ) ne farmaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Qiyamat ke din meri ummat ke kuch logon ko aag ki taraf le jaya jayega toh main Hazrat Isa (عليه السلام) ki tarah kahunga: 'Agar Tu unhein azaab de toh woh Tere bande hain, aur agar bakhsh de toh Tu Ghalib aur Hikmat wala hai' (Surah Al-Ma'idah: 118).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"On the Day of Resurrection, some of my community will be driven toward the Fire, and I will utter the words of Jesus: 'If You punish them, they are Your servants; and if You forgive them, You are the All-Mighty, the All-Wise' (Quran 5:118).\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ki shafaqat aur ambiya-e-kiram ke aala tareen tawakkul ka izhaar.",
    summaryMessageEnglish: "The supreme compassion of Allah's Messenger (ﷺ) mirrors the sublime submission of earlier prophets to divine will."
  },
  // 149
  {
    id: 149,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Ghaib ki chaabiyan paanch (5) hain jinhein Allah ke siwa koi nahi jaanta: Qiyamat ka ilm sirf Allah ke paas hai, wahi baarish barsaata hai, wahi jaanta hai jo maaon ke paiton mein hai, koi jaan nahi jaanti ke kal kya kamaayegi, aur koi jaan nahi jaanti ke kis zameen mein maregi! Beshak Allah sab kuch janne wala aur ba-khabar hai!\" (Surah Luqman: 34 / Surah Al-An'am: 59).</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"The keys of the Unseen are five, which none knows except Allah: Verily with Allah alone is the knowledge of the Hour; He sends down the rain; He knows what is in the wombs; no soul knows what it will earn tomorrow; and no soul knows in what land it will die! Verily Allah is All-Knowing, All-Aware!\" (Quran 31:34 and 6:59).</li></ul>",
    summaryMessage: "Ghaib-e-Mutlaq ka Ilm sirf aur sirf Allah Ta'ala ki zaat-e-aqdas ke sath makhsoos hai.",
    summaryMessageEnglish: "Absolute knowledge of the unseen (Ghayb) belongs exclusively to Allah Almighty alone."
  },
  // 150
  {
    id: 150,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما)",
    narratorEnglish: "Narrated Jabir bin Abdullah (رضي الله عنهما)",
    text: "<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) riwayat karte hain ke jab yeh aayat naazil hui:</p><ul><li><strong>'Kaho: Woh is par qaadir hai ke tum par tumhare upar se azaab bheje' (Surah Al-An'am: 65):</strong> Rasoolullah (ﷺ) ne fauran dua farmayi: \"A'oodhu bi-wajhika! (Main Teri zaat ki panah maangta hoon!).\"</li><li><strong>'Ya tumhare paon ke neeche se azaab bheje':</strong> Rasoolullah (ﷺ) ne phir farmaya: \"A'oodhu bi-wajhika! (Main Teri zaat ki panah maangta hoon!).\"</li><li><strong>'Ya tumhein girohon mein baant kar aapas mein ladwa de aur ek doosre ki ladayi ka maza chakhaaye':</strong> Rasoolullah (ﷺ) ne farmaya: \"Yeh pehle do azaabon ke muqable mein halka aur aasan hai!\"</li></ul>",
    englishText: "<p>Narrated Jabir bin Abdullah (رضي الله عنهما): When this verse was revealed:</p><ul><li><strong>'Say: He has power to send torment upon you from above you' (Quran 6:65):</strong> Allah's Messenger (ﷺ) immediately supplicated: \"I seek refuge in Your Face!\"</li><li><strong>'Or from beneath your feet':</strong> Allah's Messenger (ﷺ) supplicated again: \"I seek refuge in Your Face!\"</li><li><strong>'Or to divide you into sectarian factions and make you taste the violence of one another':</strong> Allah's Messenger (ﷺ) remarked: \"This is lighter and more bearable than the former calamities!\"</li></ul>",
    summaryMessage: "Aasmani aur zameeni azaabat se hamesha Allah ke Wajh-e-Kareem ki panah maangni chahiye; aapsi ikhtilaaf aur tafriqa bhi ek aazmaish hai.",
    summaryMessageEnglish: "One must seek refuge in Allah's glorious Face from devastating natural catastrophes and debilitating sectarian discord."
  }
];

const fileContent = `// Part 3: Hadiths 101-150 for Book 65: Prophetic Commentary on the Quran (Kitab at-Tafseer)
export const b65DataPart3 = ${JSON.stringify(part3Data, null, 2)};
`;

fs.writeFileSync('scripts/b65-data-part3.mjs', fileContent);
console.log(`Successfully generated scripts/b65-data-part3.mjs with ${part3Data.length} hadiths.`);

