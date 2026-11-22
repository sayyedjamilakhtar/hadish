import fs from 'fs';

const p1Definitions = [
  {
    id: 1,
    narrator: "Riwayat hai: Sayyidina Abu Dharr al-Ghifari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Dharr al-Ghifari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zameen Ki Pehli Masjid", text: "Maine Rasoolullah (ﷺ) se daryaft kiya: Ya Rasoolullah! Zameen par sab se pehle kaun si masjid banayi gayi? Aapne farmaya: 'Masjid-e-Haram'." },
      { label: "Bait-ul-Maqdis Ka Fasla", text: "Maine poocha: Phir kaun si? Farmaya: 'Masjid-e-Aqsa'. Maine arz kiya: Dono ki tameer ke darmiyan kitna zamana tha? Farmaya: 'Chalees (40) saal'." },
      { label: "Zameen Ka Sajdegah Hona", text: "Aapne farmaya: 'Aur jahan kahin bhi namaz ka waqt ho jaye, wahi namaz padh lo, kyunki wohi jagah tumhare liye masjid hai.'" }
    ],
    englishBullets: [
      { label: "The First Mosque on Earth", text: "I asked the Messenger of Allah (ﷺ): 'O Messenger of Allah, which mosque was first established upon the earth?' He replied: 'Al-Masjid al-Haram'." },
      { label: "Interval Until Al-Aqsa", text: "I asked: 'Then which next?' He said: 'Al-Masjid al-Aqsa'. I asked: 'How much time elapsed between them?' He said: 'Forty years'." },
      { label: "The Earth as a Sanctuary", text: "He instructed: 'Wherever the time of prayer overtakes you, pray there, for that place is a mosque for you'." }
    ],
    summaryHinglish: "Masjid-e-Haram aur Masjid-e-Aqsa zameen ke qadeem tareen muqaddas markaz hain, aur Allah ne is ummat ke liye poori zameen ko masjid bana diya hai.",
    summaryEnglish: "Al-Masjid al-Haram and Al-Masjid al-Aqsa are humanity's primeval sanctuaries, while the entire earth is consecrated as a place of prayer for Muslims."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Ibrahim At-Taymi se, apne walid aur Sayyidina Abu Dharr (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ibrahim At-Taymi, from his father, via Sayyidina Abu Dharr (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Quran Aur Aayat-e-Sajda Ka Dars", text: "Main apne walid ke sath dehleez par Quran padh raha tha, jab sajde ki aayat aayi to unhone wahi sajda kiya; maine poocha to unhone Abu Dharr (رضي الله عنه) ki yeh riwayat sunayi ke jahan namaz ka waqt ho wahi sajda karna jaiz hai." }
    ],
    englishBullets: [
      { label: "Recitation and Prostration Outside the Mosque", text: "I recited Quran with my father outside our door, and upon reaching a verse of prostration, he prostrated right there, citing Abu Dharr's hadith that wherever prayer arrives, that ground is a valid mosque." }
    ],
    summaryHinglish: "Namaz aur sajda-e-tilawat ke liye kisi makhsoos imaarat ka intezar zaroori nahi, paak zameen har jagah sajde ke laaiq hai.",
    summaryEnglish: "Neither regular prayers nor prostrations of recitation require a physical structure; any clean spot on earth is lawful for worship."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Paanch Bemisaal Khususiyat", text: "Rasoolullah (ﷺ) ne farmaya: 'Mujhe paanch aisi cheezein ata ki gayi hain jo mujh se pehle kisi nabi ko nahi di gayi theen:'" },
      { label: "Ro'ab Aur Zameen Ki Paaki", text: "1. Ek maah ki musafat tak ro'ab ke zariye meri madad ki gayi hai. 2. Mere liye poori zameen ko masjid aur paak karne wali bana diya gaya hai, pas meri ummat ke jis shakhs par namaz ka waqt aaye woh wahi namaz padh le." },
      { label: "Ghaneemat, Shafa'at Aur Umoomi Risalat", text: "3. Mere liye maal-e-ghaneemat halal kiya gaya. 4. Mujhe azeem shafa'at ka maqaam diya gaya. 5. Pehle har nabi khas apni qaum ki taraf bheja jata tha, jabke mujhe tamaam insaniyat ki taraf maboos kiya gaya.'" }
    ],
    englishBullets: [
      { label: "Five Distinctive Favors", text: "The Messenger of Allah (ﷺ) declared: 'I have been granted five privileges that were never bestowed upon any prophet before me:'" },
      { label: "Awe and Purity of the Earth", text: "1. I have been aided with awe spanning a month's journey. 2. The entire earth has been made for me a mosque and a means of purification, so whenever prayer reaches anyone of my nation, let him pray." },
      { label: "Spoils, Intercession, and Universal Mission", text: "3. War spoils have been made lawful for me. 4. I have been granted the supreme intercession. 5. Past prophets were dispatched solely to their own people, whereas I have been sent universally to all humanity'." }
    ],
    summaryHinglish: "Nabi-e-Akram (ﷺ) ki shariat aalamgeer aur aasaani wali hai jisme poori zameen ko ibadatgah bana kar ummat par rehmat farmai gayi.",
    summaryEnglish: "The Prophet's universal mission is characterized by divine ease, granting the entire globe as a consecrated ground of worship."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fazail-e-Nabawi Ki Tasdeeq", text: "Is sanad mein bhi unhi paanch azeem khususiyat ka tasalsul bayan hua hai jo Nabi (ﷺ) ke martabe ki bulandi ko saabit karti hain." }
    ],
    englishBullets: [
      { label: "Corroboration of the Five Privileges", text: "Reaffirms through an authentic chain the five unique divine gifts bestowed exclusively upon the Prophet Muhammad (ﷺ)." }
    ],
    summaryHinglish: "Pehle ummaton ke liye sirf makhsoos ibadatgahon mein namaz lazim thi, magar is ummat ke liye zameen ka har kona sajdegah bana diya gaya.",
    summaryEnglish: "Unlike earlier nations confined to specific temples, this Ummah is blessed to worship Allah upon every clean expanse of earth."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Sayyidina Hudhayfah ibn al-Yaman (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Hudhayfah ibn al-Yaman (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Teen Baaton Mein Fazilat", text: "Rasoolullah (ﷺ) ne farmaya: 'Humein deegar logon par teen cheezon mein fazilat di gayi hai:'" },
      { label: "Farishton Ki Saffein Aur Mitti Ka Tahoor Hona", text: "1. Hamari saffein farishton ki saffon jaisi banayi gayi hain. 2. Hamare liye tamaam zameen masjid bana di gayi. 3. Aur jab humein paani na mile to zameen ki mitti hamare liye paak karne wali (tahoor) bana di gayi.'" }
    ],
    englishBullets: [
      { label: "Three Distinctive Excellences", text: "The Messenger of Allah (ﷺ) stated: 'We have been favored over other peoples in three aspects:'" },
      { label: "Angelic Ranks and Purifying Soil", text: "1. Our prayer rows are aligned like the rows of celestial angels. 2. The whole earth has been made a mosque for us. 3. Its soil has been made a valid purifier for us whenever water is unavailable'." }
    ],
    summaryHinglish: "Namaz ki saffon ki durustagi farishton ki ibadat ki mushabihat hai, aur tayammum Allah ki azeem rehmat aur aasaani ka zariya hai.",
    summaryEnglish: "Straight prayer rows mirror the disciplined ranks of angels, while dry ablution (Tayammum) provides profound divine mercy."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Sayyidina Hudhayfah (رضي الله عنه) se, Abu Malik al-Ashja'i ke hawale se:",
    narratorEnglish: "Narrated through Abu Malik al-Ashja'i, from Sayyidina Hudhayfah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mitti Ka Zikr", text: "Is riwayat mein khusoosi taur par 'turbatuha' (uski mitti) ka lafz aaya hai jise paani na milne par wuzu ka mutabadil banaya gaya." }
    ],
    englishBullets: [
      { label: "Explicit Mention of Soil", text: "Explicitly uses the specific term 'turbatuha' (its dust/soil) as the ordained substitute for ritual ablution when water is lacking." }
    ],
    summaryHinglish: "Paak mitti se tayammum karna shariat ka azeem tohfa hai jo namaz ko kisi haal mein chhootne nahi deta.",
    summaryEnglish: "Purification through clean earth ensures that prayer is never abandoned under any hardship or water shortage."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضI الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chhe Aala Imtiyazaat", text: "Rasoolullah (ﷺ) ne farmaya: 'Mujhe anbiya par chhe (6) baaton mein fazilat di gayi hai:'" },
      { label: "Jawami' al-Kalim Aur Khatam-e-Nabuwwat", text: "1. Mujhe Jawami' al-Kalim (jaam'e aur mukhtasar pur-hikmat kalam) ata kiya gaya. 2. Ro'ab ke zariye meri nusrat hui. 3. Maal-e-ghaneemat halal kiya gaya. 4. Zameen ko paak aur masjid banaya gaya. 5. Mujhe saari makhlooq ke liye bheja gaya. 6. Aur mujh par silsila-e-nabuwwat khatam kar diya gaya.'" }
    ],
    englishBullets: [
      { label: "Six Supreme Distinctions", text: "The Messenger of Allah (ﷺ) announced: 'I have been granted preference over the prophets in six things:'" },
      { label: "Profound Eloquence and Finality of Prophethood", text: "1. I was bestowed Jawami' al-Kalim (profoundly concise, all-encompassing speech). 2. I was aided by awe. 3. Spoils were made lawful for me. 4. The earth was made pure and a sanctuary. 5. I was sent to the entirety of creation. 6. And the chain of prophets was sealed through me'." }
    ],
    summaryHinglish: "Nabi-e-Kareem (ﷺ) ka aakhri nabi (Khatam-un-Nabiyyin) hona aur aapka deen tamaam jahanon ke liye aakhri hidayat hona bunyadi aqeeda hai.",
    summaryEnglish: "The finality of the Prophet Muhammad's mission as the Seal of the Prophets establishes universal, perpetual guidance for all creation."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chhe Khususiyat Ki Tasdeeq", text: "Is sanad mein bhi un chhe azeem maratib ka zikr hai jo Rasoolullah (ﷺ) ki shaan aur aalamgeer risalat ko zahir karte hain." }
    ],
    englishBullets: [
      { label: "Corroboration of the Six Distinctions", text: "Reaffirms through an additional transmission the six supreme virtues and the universal mission of the Prophet (ﷺ)." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke kalamat jaam'e aur mukhtasar hone ke bawajood dunya o aakhirat ki tamaam hidayat ka khazana hain.",
    summaryEnglish: "The Prophet's speech was remarkably concise yet encapsulated boundless treasures of wisdom for this world and the next."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mitti Aur Paani Par Sajda", text: "Rasoolullah (ﷺ) ne 21wi Ramazan ki subah aisi haalat mein namaz padhai ke masjid ki chhat (khajoor ki shaakhon) se barish ka paani tapak raha tha, aur maine aapki peshani aur naak par geele ghaare aur mitti ke aasaar dekhe." }
    ],
    englishBullets: [
      { label: "Prostration in Rain and Mud", text: "The Prophet (ﷺ) led the morning prayer on the 21st of Ramadan while rainwater dripped through the palm-frond roof, and I witnessed traces of water and wet clay upon his forehead and nose." }
    ],
    summaryHinglish: "Namaz mein aala tareen ajzi yeh hai ke aadmi zameen aur mitti par bila-jhijhak sajda kare jaisa ke Nabi (ﷺ) ne farmaya.",
    summaryEnglish: "True spiritual humility is exemplified by prostrating directly upon bare earth and clay without hesitation."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ali ibn Abi Talib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zameen Ka Paak Hona", text: "Rasoolullah (ﷺ) ne farmaya ke Allah Ta'ala ne is ummat ke liye zameen ke har hisse ko paak aur ibadat ke qabil banaya hai." }
    ],
    englishBullets: [
      { label: "The Inherent Purity of Earth", text: "The Messenger of Allah (ﷺ) affirmed that Allah has blessed this Ummah with the purity of the earth, sanctioning worship wherever one stands." }
    ],
    summaryHinglish: "Musalman jahan bhi ho, waqt hone par bila-tasweesh zameen par namaz ada kar sakta hai.",
    summaryEnglish: "A believer anywhere on the globe can readily establish prayer upon the clean ground without impediment."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kahin Bhi Namaz Padhne Ka Hukm", text: "Nabi-e-Akram (ﷺ) ne farmaya ke jab namaz ka waqt aaye to aadmi jahan ho wahi apni namaz qaim kare." }
    ],
    englishBullets: [
      { label: "Praying Wherever Duty Calls", text: "The Prophet (ﷺ) instructed that whenever the appointed hour arrives, a person should establish prayer immediately wherever he finds himself." }
    ],
    summaryHinglish: "Namaz ko uske mustahab waqt par ada karna sab se ahem fariza hai, jagah ki pabandi se zyada waqt ki pabandi zaroori hai.",
    summaryEnglish: "Offering prayer at its appointed time takes precedence over seeking distant, idealized physical enclosures."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ummat Par Azeem Nemat", text: "Nabi (ﷺ) ne farmaya ke zameen ka har hissa is ummat ke liye masjid bana diya gaya hai taake ibadat mein koi rukaawat na rahe." }
    ],
    englishBullets: [
      { label: "The Gift of Limitless Sanctuary", text: "The Prophet (ﷺ) praised the divine blessing whereby the earth was consecrated as an open sanctuary for his followers." }
    ],
    summaryHinglish: "Yeh aasaani is ummat ki azeem khususiyat hai jo pehli shariaton mein mayassar nahi thi.",
    summaryEnglish: "Universal access to prayer grounds represents a distinctive mercy granted exclusively to the Islamic community."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hijrat Aur Medina Mein Aamad", text: "Nabi (ﷺ) jab Medina tashreef laaye to pehle Medina ke buland ilaaqe mein Banu Amr ibn Awf ke haan 14 raatein thehre, phir Banu Najjar ke mahalle mein tashreef laaye." },
      { label: "Masjid Ke Liye Zameen Ki Khareedari", text: "Wahan Banu Najjar ke do yateem bachon (Sahl aur Suhayl) ka ek baagh tha jisme khajoor ke darakht, purani qabrein aur khandar the. Aapne bachon se zameen ki qeemat maangi to unhone kaha: 'Hum iski qeemat sirf Allah se chahte hain', magar aapne qeemat ada farma kar khareedi." },
      { label: "Tameer-e-Masjid Aur Sahaba Ka Tarana", text: "Mushrikeen ki purani qabrein ukhaad kar barabar ki gayeen, khajoor ke darakht kaate gaye, aur kacchi eenton se masjid ki deewarein banayi gayeen. Sahaba aur Nabi (ﷺ) patthar uthate hue yeh tarana padhte the: 'Allahumma la khayra illa khayrul-akhirah, faghfir lil-ansari wal-muhajirah'." }
    ],
    englishBullets: [
      { label: "Arrival and Encampment in Medina", text: "Upon reaching Medina, the Prophet (ﷺ) first lodged for fourteen nights among Banu Amr ibn Awf, then proceeded to the quarter of Banu Najjar." },
      { label: "Acquiring Land for the Mosque", text: "The plot belonged to two orphan boys from Banu Najjar, containing date-palms, ancient pagan graves, and ruins. Although the youths offered it free for Allah's sake, the Prophet insisted on paying its full price." },
      { label: "Construction and Prophetic Chants", text: "The pagan graves were exhumed and leveled, date-palms felled for the Qiblah wall, and mud bricks laid while the Prophet and Companions carried stones singing: 'O Allah, there is no true good except the good of the Hereafter, so forgive the Ansar and the Muhajiroon'." }
    ],
    summaryHinglish: "Masjid-e-Nabawi ki tameer azeem sadagi, yateemon ke huqooq ki ada'igi aur aakhirat ki fikar ke sath anjaam paayi.",
    summaryEnglish: "The Prophet's Mosque was erected upon principles of pristine simplicity, scrupulous justice toward orphans, and profound focus on the Hereafter."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bakriyon Ke Baade Mein Namaz", text: "Nabi-e-Akram (ﷺ) Masjid-e-Nabawi ki tameer se pehle jahan namaz ka waqt hota wahi namaz padh lete the, yahan tak ke bakriyon ke baade (marabid al-ghanam) mein bhi namaz ada farma lete the." }
    ],
    englishBullets: [
      { label: "Praying in Sheep Enclosures", text: "Prior to the erection of the Prophet's Mosque, the Prophet (ﷺ) offered prayers wherever the hour arrived, even within clean sheepfolds." }
    ],
    summaryHinglish: "Bakriyon ke baade paak hote hain aur unme namaz padhna jaiz hai, jabke oonton ke baade mein namaz manaa hai.",
    summaryEnglish: "Sheepfolds are ritually permissible for prayer, unlike camel resting stations which are explicitly restricted."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Patthar Uthane Ka Waqia", text: "Sahaba-e-Kiram Masjid ki tameer mein patthar dho rahe the aur Rasoolullah (ﷺ) khud unke sath patthar utha kar shaamil the." }
    ],
    englishBullets: [
      { label: "Personal Participation in Construction", text: "The Prophet (ﷺ) personally laboured alongside his Companions, lifting and hauling heavy stones to construct the sanctuary." }
    ],
    summaryHinglish: "Nabi-e-Kareem (ﷺ) ka khud mazdooron ki tarah masjid ke patthar uthana azeem tawazo aur qayadat ki behtareen misaal hai.",
    summaryEnglish: "The Prophet's personal participation in manual labor embodies supreme humility and transformative spiritual leadership."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bait-ul-Maqdis Ki Taraf Namaz", text: "Humne Rasoolullah (ﷺ) ke sath 16 ya 17 maah tak Bait-ul-Maqdis ki taraf rukh kar ke namaz padhi, halanke Rasoolullah (ﷺ) chahte the ke Ka'ba ki taraf rukh ho." },
      { label: "Tehweel-e-Qibla Ka Hukm", text: "Allah Ta'ala ne aayat nazil farmayi: 'Qad nara taqalluba wajhika fis-samaa' (Hum aapke chehre ka bar bar aasman ki taraf uthna dekh rahe hain). Phir Asr ki namaz mein Ka'ba ki taraf rukh kiya gaya." },
      { label: "Ruku Mein Simt Badalna", text: "Ek shakhs ne Nabi (ﷺ) ke sath namaz padhi aur nikal kar doosri masjid ke logon ke paas se guzra jo ruku mein the. Usne pukara: 'Main gawahi deta hoon ke maine Nabi ke sath Ka'ba ki taraf namaz padhi hai', to woh log ruku hi ki halat mein Ka'ba ki taraf ghoom gaye." }
    ],
    englishBullets: [
      { label: "Sixteen Months Facing Jerusalem", text: "We prayed facing Bait-ul-Maqdis alongside the Messenger of Allah (ﷺ) for sixteen or seventeen months, though he yearned for the Qiblah of Abraham toward the Ka'bah." },
      { label: "Divine Order of Redirection", text: "Allah revealed: 'Verily We see the turning of your face toward the heaven,' commanding him to face the Sacred Mosque during an Asr prayer." },
      { label: "Turning While in Ruku", text: "A worshipper who offered that prayer passed by another congregation while they were bowing, announcing: 'I bear witness that I prayed facing Mecca with the Prophet', and the entire congregation rotated toward the Ka'bah whilst in bowing." }
    ],
    summaryHinglish: "Sahaba-e-Kiram ka ruku ki halat mein foran Ka'ba ki taraf ghoom jana hukm-e-ilahi ki bila-khauf aur fori itaat ka aala tareen saboot hai.",
    summaryEnglish: "The Companions' immediate rotation toward the Ka'bah while mid-bowing demonstrates instant, unquestioning obedience to divine revelation."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Guzishta Namazon Ka Sawal", text: "Jab Qibla tabdeel hua to logon ne poocha: Un musalmano ki namazon ka kya hoga jo Ka'ba ki taraf rukh hone se pehle wafaat pa gaye the? To Allah ne aayat utari: 'Wa ma kanallahu liyudee'a eemanakum' (Allah tumhare imaan aur namazon ko hargiz zaaya nahi karega)." }
    ],
    englishBullets: [
      { label: "Status of Past Prayers", text: "When the Qiblah shifted, believers inquired regarding comrades who passed away while praying toward Jerusalem. Allah revealed: 'And never would Allah cause your faith (prayers) to be lost'." }
    ],
    summaryHinglish: "Hukm aane se pehle jo namazein Bait-ul-Maqdis ki taraf ada ki gayeen theen woh poori tarah maqbool aur azeem ajar wali theen.",
    summaryEnglish: "Devotions performed sincerely under prior divine commands remain fully accepted and eternally rewarded."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid-e-Quba Mein Tehweel-e-Qibla", text: "Log Masjid-e-Quba mein Fajr ki namaz padh rahe the ke ek aane wale ne aakar aawaz di: 'Raat ko Rasoolullah (ﷺ) par Quran nazil hua hai aur unhe Ka'ba ki taraf rukh karne ka hukm diya gaya hai, pas tum bhi usi taraf rukh kar lo!' Unke chehre Shaam ki taraf the, woh foran Ka'ba ki janib ghoom gaye." }
    ],
    englishBullets: [
      { label: "Qiblah Shift at Masjid Quba", text: "While worshippers were engaged in the Fajr prayer at Quba, an announcer arrived calling out: 'Revelation descended upon the Prophet tonight commanding him to face the Ka'bah, so face it!' Their faces were oriented toward Syria, and they pivoted immediately toward the Ka'bah." }
    ],
    summaryHinglish: "Haq baat ki khabar aate hi baghair kisi jhijhak ke foran rukh badal lena sahaba ki sachi bandagi ka me'yar tha.",
    summaryEnglish: "Pivoting instantly upon hearing the truth without waiting to conclude the prayer epitomizes authentic faith."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid Qiblatain Ka Waqia", text: "Rasoolullah (ﷺ) Bait-ul-Maqdis ki taraf namaz padh rahe the ke aayat utari: 'Fa walli wajhaka shatral Masjidil Haram'. Banu Salama ke log namaz mein the, unhone aawaz sun kar do rakatein Ka'ba ki taraf mukammal keen." }
    ],
    englishBullets: [
      { label: "The Two-Qiblah Incident", text: "The Messenger of Allah (ﷺ) was praying toward Jerusalem when the verse descended: 'Turn your face toward the Sacred Mosque'. Believers in Banu Salama heard the call and redirected their remaining units toward Mecca." }
    ],
    summaryHinglish: "Masjid-e-Qiblatain woh azeem tareekhi maqam hai jahan ek hi namaz do mukhtalif qiblon ki taraf ada ki gayi.",
    summaryEnglish: "The historic shift commemorated at the Mosque of the Two Qiblahs witnessed a single prayer offered toward two divine destinations."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ita'at Ka Tasalsul", text: "Is riwayat mein bhi sahaba ki fori ita'at aur ruku o qayam ke darmiyan Ka'ba rukh hone ki tasdeeq aayi hai." }
    ],
    englishBullets: [
      { label: "Corroboration of Instant Compliance", text: "Reaffirms the immediate realignment of the worshippers mid-prayer upon receiving the prophetic announcement." }
    ],
    summaryHinglish: "Deen mein asal cheez Allah aur Rasool (ﷺ) ke hukm ki farmabardari hai, simt ka ta'ayyun bhi Allah ke hukm ka tabe hai.",
    summaryEnglish: "True righteousness lies not in geographical orientation but in absolute obedience to Allah and His Messenger."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) aur Sayyidatuna Umm Salamah (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha and Sayyidatuna Umm Salamah (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Habsha Ke Girje (Church) Ka Zikr", text: "Umm Salamah ne Habsha (Abyssinia) ke safar mein dekhe hue ek girje (Kanesa Maryam) aur uski tasweeron ka zikr Rasoolullah (ﷺ) ke samne kiya." },
      { label: "Bad-tareen Makhlooq Ka Fatwa", text: "Rasoolullah (ﷺ) ne farmaya: 'Yeh woh log hain ke jab un mein koi nek shakhs wafaat pata to woh uski qabr par masjid bana lete aur usme yeh tasweerein bana dete; yeh log qayamat ke din Allah ke nazdeek bad-tareen makhlooq honge.'" }
    ],
    englishBullets: [
      { label: "The Abyssinian Church of Maryam", text: "Umm Salamah mentioned to the Prophet (ﷺ) a church she visited in Abyssinia adorned with statues and painted icons." },
      { label: "Condemned as the Worst of Creation", text: "The Prophet (ﷺ) declared: 'When a righteous man died among them, they erected a place of worship over his grave and fashioned those pictures; they are the worst of creation before Allah on the Day of Resurrection'." }
    ],
    summaryHinglish: "Nek logon ki qabron par masjidein banana aur tasweerein lagana shirk ka rasta kholta hai, is liye yeh bad-tareen amal hai.",
    summaryEnglish: "Erecting places of worship over graves and venerating icons opens the floodgates to idolatry, incurring divine condemnation."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Tawheed Ki Hifazat", text: "Nabi (ﷺ) ne apni marz-e-wafaat mein farmaya ke anbiya aur saleheen ki qabron ko ibadatgah banana pehli qaumon ki gumraahi ka sabab bana." }
    ],
    englishBullets: [
      { label: "Guarding Pure Monotheism", text: "During his final illness, the Prophet (ﷺ) warned that converting prophets' graves into shrines was the fatal downfall of prior communities." }
    ],
    summaryHinglish: "Islam shirk ke har darwaze ko band karta hai taake ibadat sirf aur sirf Allah ke liye makhsoos rahe.",
    summaryEnglish: "Islam forcefully closes every avenue to polytheism, ensuring that veneration belongs solely to Allah."
  },
  {
    id: 23,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Aakhri Lamhaat Ki Wasiyat", text: "Rasoolullah (ﷺ) par jab marz ki shiddat hui to aap chadar apne chehre par daalte aur jab sans lene mein dushwari hoti to use hata dete. Isi haalat mein farmaya: 'Yahood o Nasara par Allah ki la'nat ho, unhone apne anbiya ki qabron ko sajdegah bana liya.' Aap unke is amal se apni ummat ko dara rahe the." },
      { label: "Hujre Mein Tadfeen Ki Hikmat", text: "Agar yeh dar na hota to aapki qabr khuli jagah banayi jaati, magar khauf yeh tha ke log use masjid na bana lein." }
    ],
    englishBullets: [
      { label: "Deathbed Warning and Admonition", text: "In his mortal illness, the Prophet (ﷺ) drew a sheet over his face, tossing it off as breath grew tight, saying: 'May Allah's curse be upon the Jews and Christians; they took the graves of their prophets as mosques', warning against their practice." },
      { label: "Wisdom of Burial in the Chamber", text: "Had it not been for this danger, his grave would have been made prominent, but it was feared people might turn it into a place of worship." }
    ],
    summaryHinglish: "Nabi (ﷺ) ko aakhri waqt tak is baat ki fikar thi ke ummat qabr-parasti aur shirk ki taraf na chali jaye.",
    summaryEnglish: "Even in his final moments, the Prophet was consumed with safeguarding his nation from grave worship and idolatry."
  },
  {
    id: 24,
    narrator: "Riwayat hai: Sayyidatuna Aisha aur Sayyidina Ibn Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha and Sayyidina Ibn Abbas (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Qabron Ko Masjid Banane Par La'nat", text: "Unhone farmaya: Rasoolullah (ﷺ) ne farmaya: 'Allah ki la'nat ho Yahood aur Nasara par, unhone apne anbiya ki qabron ko masjidein bana liya.'" }
    ],
    englishBullets: [
      { label: "Curse Upon Shrines over Graves", text: "They reported that the Messenger of Allah (ﷺ) said: 'May the curse of Allah be upon the Jews and Christians; they took the graves of their prophets as places of worship'." }
    ],
    summaryHinglish: "Qabron par imarat khadi karna, deeye jalana ya unki taraf rukh kar ke sajda karna shariat mein qata'i haraam hai.",
    summaryEnglish: "Erecting domes, illuminating graves, or prostrating toward tombs is categorically prohibited in Islamic law."
  },
  {
    id: 25,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Halakat Ki Bad-Dua", text: "Rasoolullah (ﷺ) ne farmaya: 'Allah Yahood o Nasara ko halak kare! Unhone apne anbiya ki qabron ko masajid bana liya.'" }
    ],
    englishBullets: [
      { label: "Divine Destruction of Grave Worshippers", text: "The Messenger of Allah (ﷺ) proclaimed: 'May Allah destroy the Jews and Christians; they transformed the graves of their prophets into mosques'." }
    ],
    summaryHinglish: "Qabron ki ghair-shar'ee ta'zeem aur unhe ibadatgah banana Allah ke azaab aur ghazab ko dawat deta hai.",
    summaryEnglish: "Inappropriate veneration of tombs invites divine retribution and divine displeasure upon societies."
  },
  {
    id: 26,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qabron Par Masajid Ki Mumani'at", text: "Nabi (ﷺ) ne sakhti se mutanabbih farmaya ke anbiya ki qabron ko ibadat aur sajde ki jagah banana pehli qomon ki sab se badi gumraahi thi." }
    ],
    englishBullets: [
      { label: "Stern Prohibition Against Tomb-Mosques", text: "The Prophet (ﷺ) sternly reiterated that converting graves into sanctuaries was the greatest distortion of previous scriptures." }
    ],
    summaryHinglish: "Qabron ki ziyarat maut ki yaad ke liye hoti hai, wahan mangne ya sajda karne ke liye nahi.",
    summaryEnglish: "Visiting graves is intended solely to remember mortality and supplicate for the deceased, not for seeking intercession."
  },
  {
    id: 27,
    narrator: "Riwayat hai: Sayyidina Jundab ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jundab ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Wisaal Se Paanch Din Pehle Ka Farman", text: "Maine Rasoolullah (ﷺ) ko aapki wafaat se paanch din pehle yeh farmate suna: 'Main Allah ke samne is baat se bari hoon ke tum mein se mera koi Khalil (khas dili dost) ho, kyunki Allah ne mujhe waise hi Khalil banaya jaise Ibrahim (alaihissalam) ko banaya tha.'" },
      { label: "Abu Bakr (رضي الله عنه) Ka Maqaam", text: "'Agar main apni ummat mein se kisi ko Khalil banata to Abu Bakr ko banata.'" },
      { label: "Qabron Ko Masajid Na Banao", text: "'Khabardar! Tum se pehle log apne anbiya aur saleheen ki qabron ko masjidein bana liya karte the. Sun lo! Tum qabron ko masjidein hargiz na banana; main tumhein is se sakhti se mana karta hoon.'" }
    ],
    englishBullets: [
      { label: "Counsel Five Days Before Demise", text: "I heard the Messenger of Allah (ﷺ) five days before his death saying: 'I declare before Allah that I have no Khalil (intimate beloved) among you, for Allah has taken me as an intimate friend just as He took Abraham as a Khalil'." },
      { label: "Honoring Abu Bakr", text: "'Had I taken a Khalil from my nation, I would have chosen Abu Bakr'." },
      { label: "Explicit Ban on Shrine-Mosques", text: "'Beware! Those who preceded you took the tombs of their prophets and righteous as mosques. Behold! Never take graves as places of worship; I unequivocally forbid you from this'." }
    ],
    summaryHinglish: "Nabi-e-Akram (ﷺ) ka aakhri paighamat mein se ek qabr-parasti se rokna tha; qabron par melay aur masjidein banana haraam hai.",
    summaryEnglish: "One of the Prophet's final earthly counsels was the total ban on sanctifying tombs and turning graves into worship sites."
  },
  {
    id: 28,
    narrator: "Riwayat hai: Zayd ibn Aslam se, Ata' ibn Yasar aur Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Zayd ibn Aslam, from Ata' ibn Yasar, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Musalmano Ke Liye Hifazati Dheel", text: "Nabi (ﷺ) ne dua farmayi: 'Aye Allah! Meri qabr ko buth (idol) na banana jiski pooja ki jaye; un logon par Allah ka shadeed ghazab nazil hua jinhone apne anbiya ki qabron ko masjidein banaya.'" }
    ],
    englishBullets: [
      { label: "Supplication Against Idolization", text: "The Prophet (ﷺ) supplicated: 'O Allah, do not let my grave be turned into an idol to be worshipped; Allah's wrath burns fiercely against people who made the graves of their prophets into sanctuaries'." }
    ],
    summaryHinglish: "Allah Ta'ala ne Nabi (ﷺ) ki dua qabool farmai aur aapki qabr-e-anwar ko shirk aur buth-parasti se hamesha ke liye mehfooz rakha.",
    summaryEnglish: "Allah answered the Prophet's prayer, preserving his noble resting chamber behind walls and safe from idolatrous veneration."
  },
  {
    id: 29,
    narrator: "Riwayat hai: Ameerul Momineen Sayyidina Uthman ibn Affan (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Commander of the Faithful Sayyidina Uthman ibn Affan (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid-e-Nabawi Ki Tausee' Par Aitraz Ka Jawab", text: "Jab Sayyidina Uthman ne Masjid-e-Nabawi ko patthar aur kunda-kari se shaandar tareeqe par dobara tameer kiya to logon ne aitraz kiya. Unhone farmaya: Tumne bohat baatein bana li hain!" },
      { label: "Jannat Mein Ghar Ki Basharat", text: "Maine Rasoolullah (ﷺ) ko farmate suna: 'Jis shakhs ne Allah ke liye koi masjid banayi, Allah Ta'ala uske liye Jannat mein waisa hi ek ghar tameer farma deta hai.'" }
    ],
    englishBullets: [
      { label: "Refuting Critics of Mosque Expansion", text: "When Sayyidina Uthman rebuilt the Prophet's Mosque using carved stones and teakwood, some people criticized the renovations. He responded: 'You have spoken excessively!'" },
      { label: "A Palace in Paradise", text: "He said: 'I heard the Messenger of Allah (ﷺ) declare: Whoever builds a mosque for Allah, Allah will construct for him a similar abode in Paradise'." }
    ],
    summaryHinglish: "Masjid tameer karna sadqa-e-jariya hai jiska badla Allah Ta'ala aakhirat mein Jannat ke azeem mehal ki soorat mein ata farmata hai.",
    summaryEnglish: "Constructing a mosque constitutes perpetual charity (Sadaqah Jariyah), earning a splendid eternal palace in Paradise."
  },
  {
    id: 30,
    narrator: "Riwayat hai: Mahmud ibn Labid se, Sayyidina Uthman ibn Affan (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Mahmud ibn Labid, via Sayyidina Uthman ibn Affan (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ikhlas Ki Shart", text: "Is riwayat mein khusoosi lafz hai: 'Yabtahgi bihi wajh-Allah' (jisne Allah ki raza aur khushnoodi talab karne ke liye masjid banayi), Allah uske liye Jannat mein azeem ghar banata hai." }
    ],
    englishBullets: [
      { label: "Condition of Pure Sincerity", text: "Explicitly adds the vital condition: 'seeking thereby the Face of Allah', affirming that divine reward hinges entirely on pure intentions." }
    ],
    summaryHinglish: "Masjid ki tameer mein riya-kari aur naam o namood se bachna aur sirf Allah ki raza ka irada karna qabooliyat ki shart hai.",
    summaryEnglish: "Mosque construction must remain entirely free of ostentation, dedicated solely to the pleasure of Allah."
  },
  {
    id: 31,
    narrator: "Riwayat hai: Mus'ab ibn Sa'd se, apne walid Sayyidina Sa'd ibn Abi Waqqas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Mus'ab ibn Sa'd, from his father Sayyidina Sa'd ibn Abi Waqqas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tatbiq (Raanon Ke Darmiyan Hath Rakhna)", text: "Maine namaz mein apne walid Sa'd (رضي الله عنه) ke pehlu mein namaz padhi, aur ruku ke waqt dono hath jod kar dono raanon ke darmiyan rakh liye (Tatbiq)." },
      { label: "Walid Ki Tanbih Aur Naya Hukm", text: "Sa'd ne mere hath par mara aur farmaya: 'Aisa mat karo! Hum shuru mein yeh karte the, phir humein is se mana kar diya gaya aur humein ruku mein ghutnon par hath rakhne ka hukm diya gaya.'" }
    ],
    englishBullets: [
      { label: "The Practice of Tatbiq", text: "I prayed beside my father Sa'd and clasped my hands together, placing them between my thighs during bowing (Tatbiq)." },
      { label: "Correction and New Injunction", text: "Sa'd struck my hands, warning: 'Do not do that! We used to practice this initially, but we were subsequently forbidden and commanded to place our hands upon our knees'." }
    ],
    summaryHinglish: "Ruku mein dono hathon se ghutnon ko mazbooti se pakadna sunnat hai; shuruati dor ka 'Tatbiq' hamesha ke liye mansookh ho chuka hai.",
    summaryEnglish: "Placing the palms firmly upon the knees in bowing is the definitive sunnah; the early practice of Tatbiq was permanently abrogated."
  },
  {
    id: 32,
    narrator: "Riwayat hai: Mus'ab ibn Sa'd ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Mus'ab ibn Sa'd:",
    hinglishBullets: [
      { label: "Hath Ghutnon Par Rakhna", text: "Sayyidina Sa'd ne farmaya: 'Tatbiq mansookh ho gaya hai aur humein ghutnon ko thaamne ka hukm mila hai.'" }
    ],
    englishBullets: [
      { label: "Clasping the Knees Mandated", text: "Sa'd clarified: 'Tatbiq was abrogated, and we were explicitly commanded to hold our knees during ruku'." }
    ],
    summaryHinglish: "Sahaba-e-Kiram apne bachon ko namaz ki har har sunnat aur naskh ke ahkaam amali taur par sikhate the.",
    summaryEnglish: "The Companions actively taught their offspring the precise postures of prayer, explaining historical legal developments."
  },
  {
    id: 33,
    narrator: "Riwayat hai: Shu'ba se, Mus'ab ibn Sa'd ke hawale se:",
    narratorEnglish: "Narrated through Shu'ba, from Mus'ab ibn Sa'd:",
    hinglishBullets: [
      { label: "Sunnat-e-Ruku Ki Tasdeeq", text: "Is sanad se bhi tasdeeq aayi hai ke ruku mein ungliyan khol kar ghutnon par jamana sunnat-e-nabawi hai." }
    ],
    englishBullets: [
      { label: "Firm Grasp on the Knees", text: "Affirms that grasping the knees with spread fingers during bowing conforms to the final prophetic practice." }
    ],
    summaryHinglish: "Ruku mein peeth seedhi rakhna aur ghutnon ko hathon se pakadna namaz ke khushoo aur aitadal ko kamil karta hai.",
    summaryEnglish: "Leveling the back while grasping the knees with spread fingers perfects physical balance and inner reverence."
  },
  {
    id: 34,
    narrator: "Riwayat hai: Al-Aswad aur Alqamah se, Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Al-Aswad and Alqamah, via Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ibn Mas'ud (رضي الله عنه) Ka Amal", text: "Hum dono Abdullah ibn Mas'ud ke paas gaye, unhone hum dono ko apne daayen aur baayen khada kiya aur ruku mein apne dono hath jod kar ghutnon ke darmiyan rakhe (Tatbiq kiya)." }
    ],
    englishBullets: [
      { label: "Ibn Mas'ud's Retention of Tatbiq", text: "We visited Abdullah ibn Mas'ud; he positioned one of us on his right and the other on his left, and performed Tatbiq by clasping his hands between his knees during ruku." }
    ],
    summaryHinglish: "Sayyidina Ibn Mas'ud (رضي الله عنه) tak Tatbiq ke mansookh hone ki khabar nahi pahunchi thi, is liye unhone apne ilm ke mutabiq amal kiya.",
    summaryEnglish: "Ibn Mas'ud had not received the news of Tatbiq's abrogation, illustrating that even great scholars act upon the extent of their knowledge."
  },
  {
    id: 35,
    narrator: "Riwayat hai: Al-Aswad aur Alqamah ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Al-Aswad and Alqamah:",
    hinglishBullets: [
      { label: "Sanad Ki Wazahath", text: "Muhadditheen ne Ibn Mas'ud ke is waqie ko sanad ke aitabar se darj kiya taake naskh (abrogation) ki tareekh wazeh ho sake." }
    ],
    englishBullets: [
      { label: "Historical Documentation of Abrogation", text: "Hadith masters preserved Ibn Mas'ud's practice to document the chronological stages of Islamic prayer legislation." }
    ],
    summaryHinglish: "Jamhoor sahaba aur aaimma ka ijma hai ke Sa'd ibn Abi Waqqas ki riwayat ke mutabiq hath ghutnon par rakhna hi aakhri sunnat hai.",
    summaryEnglish: "The unanimous consensus of the Companions and jurists affirms Sa'd's narration: holding the knees is the final, established sunnah."
  },
  {
    id: 36,
    narrator: "Riwayat hai: Ibrahim An-Nakha'i se, Alqamah aur Al-Aswad ke hawale se:",
    narratorEnglish: "Narrated by Ibrahim An-Nakha'i, from Alqamah and Al-Aswad:",
    hinglishBullets: [
      { label: "Kufa Ke Ulama Ka Fiqh", text: "Ibrahim ne bayan kiya ke Kufa ke baaz ahl-e-ilm ne shuru mein is asar ko liya, magar baad mein jumhoor ne Sa'd (رضي الله عنه) ki naskh wali hadees par amal kiya." }
    ],
    englishBullets: [
      { label: "Juridical Reconciliation in Kufa", text: "Ibrahim described early Kufan discussions before scholarly consensus universally adopted the definitive abrogation transmitted by Sa'd." }
    ],
    summaryHinglish: "Ilm-e-hadees mein daleel ki quwwat aur aakhri sunnat ko pehle amal par tarjeeh di jaati hai.",
    summaryEnglish: "In prophetic jurisprudence, subsequent legislation and definitive abrogation always supersede earlier practices."
  },
  {
    id: 37,
    narrator: "Riwayat hai: Ziyad ibn 'Ilaqah se, Mus'ab ibn Sa'd aur Sayyidina Sa'd (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ziyad ibn 'Ilaqah, via Mus'ab ibn Sa'd, from Sayyidina Sa'd (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qata'i Faisla", text: "Sayyidina Sa'd ne saaf lafzon mein farmaya: 'Humein tatbiq se mana kiya gaya aur ghutnon par hath rakhne ka farman diya gaya.'" }
    ],
    englishBullets: [
      { label: "Definitive Ruling", text: "Sayyidina Sa'd explicitly testified: 'We were forbidden from tatbiq and ordered to place our palms over our knees'." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke aakhri daur ka tareeqa hi ummat ke liye hamesha ke liye qabil-e-amal sunnat hai.",
    summaryEnglish: "The Prophet's concluding practice serves as the everlasting standard of ritual observance for the Ummah."
  },
  {
    id: 38,
    narrator: "Riwayat hai: Tawus se, unhone Sayyidina Abdullah ibn Abbas (رضي الله عنه) se poocha:",
    narratorEnglish: "Narrated by Tawus, who inquired from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Sajdon Ke Darmiyan Ediyon Par Baithna", text: "Humne Ibn Abbas se do sajdon ke darmiyan dono ediyon ko khada kar ke un par baithne (Al-Iq'a alas-saqayn/aqibayn) ke baare mein poocha, to unhone farmaya: 'Yeh tumhare Nabi (ﷺ) ki sunnat hai.'" },
      { label: "Tawus Ka Ta'ajjub", text: "Humne kaha: Hum to ise insaan par bojh ya dushwari samajhte hain? Unhone farmaya: 'Nahi, balki yeh tumhare Nabi (ﷺ) ki sunnat hai.'" }
    ],
    englishBullets: [
      { label: "Resting upon the Heels Between Sujoods", text: "We questioned Ibn Abbas regarding squatting upon the balls of the feet and upright heels between the two prostrations. He replied: 'It is the authentic sunnah of your Prophet (ﷺ)'." },
      { label: "Tawus's Surprise", text: "We remarked: 'We consider it harsh and difficult upon the feet'. He insisted: 'Nay, it is indeed the established sunnah of your Prophet (ﷺ)'." }
    ],
    summaryHinglish: "Do sajdon ke darmiyan baaz auqaat ediyan khadi kar ke un par baithna (Iq'a masnoon) jaiz hai, albatta shaitan wala iq'a (kutton ki tarah chutar zameen par tekna) manaa hai.",
    summaryEnglish: "Resting briefly upon erect heels between two prostrations is a valid sunnah, distinct from the forbidden canine squatting."
  },
  {
    id: 39,
    narrator: "Riwayat hai: Sayyidina Zayd ibn Arqam (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Zayd ibn Arqam (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Mein Baat Cheet Ka Daur", text: "Shuru-e-Islam mein hum namaz ke dauran aapas mein baat kar lete the; ek shakhs apne sath wale se apni zaroorat ki baat keh deta tha." },
      { label: "Khamoshi Ka Hukm-e-Ilahi", text: "Yahan tak ke Surah Al-Baqarah ki aayat nazil hui: 'Waqumoo lillahi qaniteen' (Aur Allah ke aage ba-adab khamosh khade raho). Pas humein khamosh rehne ka hukm diya gaya aur namaz mein baat karne se sakhti se rok diya gaya." }
    ],
    englishBullets: [
      { label: "Early Period of Speaking in Prayer", text: "In the early phase of Islam, we freely spoke during prayer; a man would converse with his companion beside him about personal needs." },
      { label: "Divine Mandate of Silence", text: "Then Allah revealed: 'And stand before Allah in devout silence' (Surah Al-Baqarah 2:238). Consequently, we were commanded to maintain strict silence and strictly forbidden from all human speech." }
    ],
    summaryHinglish: "Namaz mein dunya ki kisi bhi qisam ki baat cheet karna namaz ko batil kar deta hai; namaz sirf Allah ke zikr aur khushoo ke liye makhsoos hai.",
    summaryEnglish: "Uttering worldly speech invalidates prayer; Islamic prayer is consecrated exclusively to divine remembrance and silent awe."
  },
  {
    id: 40,
    narrator: "Riwayat hai: Sayyidina Zayd ibn Arqam (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Zayd ibn Arqam (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kalaam Ki Mumani'at Ki Tasdeeq", text: "Is riwayat mein bhi saaf zikr hai ke aayat utarne ke baad sahaba ne namaz mein guftagu ko mukammal taur par tark kar diya." }
    ],
    englishBullets: [
      { label: "Corroboration of the Prohibition of Speech", text: "Reaffirms that following the revelation of the Quranic injunction, talking during worship ceased completely and permanently." }
    ],
    summaryHinglish: "Quran-e-Majeed ki aayat ne namaz ke adab ko aala tareen muqam par pahocha diya jahan banda ma-siwallah se be-ta'alluq ho jata hai.",
    summaryEnglish: "The Quranic revelation elevated the decorum of prayer, requiring total detachment from all worldly distractions."
  },
  {
    id: 41,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Makkah Mein Salam Ka Jawab", text: "Hum Makkah mein Rasoolullah (ﷺ) ko namaz ki halat mein salam karte to aap humein salam ka jawab dete the." },
      { label: "Habsha Se Wapsi Aur Naya Hukm", text: "Jab hum Najjashi (Habsha) se wapas aaye, to maine Nabi (ﷺ) ko namaz mein salam kiya magar aapne koi jawab na diya. Mujhe azeem gham lahaq hua. Jab aapne namaz mukammal farmayi to farmaya: 'Beshak namaz mein insaan ke liye azeem mashghooliyat hoti hai (yaani namaz mein baat karne ki gunjaish nahi).'" }
    ],
    englishBullets: [
      { label: "Returning Greetings in Early Mecca", text: "In Mecca, we used to greet the Messenger of Allah (ﷺ) while he prayed, and he would verbally return our salutations." },
      { label: "Return from Abyssinia and Silence", text: "When we returned from the Negus in Abyssinia, I greeted him during prayer but he did not answer, causing me deep apprehension. Upon finishing, he explained: 'Indeed, in prayer there is sufficient occupation to engross the heart'." }
    ],
    summaryHinglish: "Namaz mein banda apne Parwardigar ke sath aisi roohani mashghooliyat mein hota hai jisme kisi makhlooq ke salam ya guftagu ki gunjaish nahi hoti.",
    summaryEnglish: "Prayer fully engrosses the worshipper in divine communion, leaving no room for human greetings or conversations."
  },
  {
    id: 42,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Allah Ka Naya Hukm", text: "Nabi (ﷺ) ne farmaya: 'Allah Ta'ala apne ahkaam mein jo chahta hai naya faisla farmata hai, aur Usne ab yeh faisla farmaya hai ke namaz mein guftagu na ki jaye.'" }
    ],
    englishBullets: [
      { label: "Divine Prerogative in Legislation", text: "The Prophet (ﷺ) stated: 'Allah decrees whatever new command He pleases, and He has decreed that you shall not speak while praying'." }
    ],
    summaryHinglish: "Shariat ke ahkaam tadreejan (step by step) nazil hue taake logon ke dilon mein pukaargi aur adab qaim ho sake.",
    summaryEnglish: "Islamic legal rulings unfolded progressively, gently acclimating the community to the highest spiritual discipline."
  },
  {
    id: 43,
    narrator: "Riwayat hai: Sayyidina Mu'awiyah ibn al-Hakam as-Sulami (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Mu'awiyah ibn al-Hakam as-Sulami (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Cheenk Par 'Yarhamukallah' Kehna", text: "Main Rasoolullah (ﷺ) ke peeche namaz padh raha tha ke ek shakhs ko cheenk aayi. Maine namaz mein keh diya: 'Yarhamukallah!' Log mujhe aankhein phad phad kar ghoorne lage." },
      { label: "Sahaba Ki Khamoshi Ka Ishara", text: "Maine kaha: Meri maa mujhe roye! Tum log mujhe aise kyun ghoor rahe ho? Unhone apne hathon se apni raanein thapthapayein taake main chup ho jaoon, to main khamosh ho gaya." },
      { label: "Nabi (ﷺ) Ki Bemisaal Shafqat Aur Dars", text: "Mere maa baap aap par qurban! Maine na aap se pehle aur na aapke baad aap jaisa behtareen ustad aur mo'allim dekha. Khuda ki qasam, aapne na mujhe jhidka, na maara aur na bura bhala kaha. Sirf yeh farmaya: 'Is namaz mein logon ki aam guftagu durust nahi, yeh to sirf tasbih, takbir aur Quran ki tilawat ke liye hai.'" }
    ],
    englishBullets: [
      { label: "Responding to a Sneeze in Prayer", text: "While praying behind the Prophet (ﷺ), a man sneezed and I blurted out: 'May Allah have mercy on you!' The congregation cast reproaching glares at me." },
      { label: "Congregation's Signal for Silence", text: "I exclaimed: 'Woe to me, why do you look at me so?' They tapped their hands on their thighs to signal silence, so I held my peace." },
      { label: "Peerless Teacher and Divine Protocol", text: "May my parents be ransomed for him! I never saw a better teacher before or after him. He neither rebuked, struck, nor insulted me, but gently said: 'In this prayer of ours, human conversation is not permissible; it is purely tasbih, takbir, and the recitation of the Quran'." }
    ],
    summaryHinglish: "Rasoolullah (ﷺ) ka tarz-e-taleem intehayi narm aur pur-shafqat tha; ghalti karne wale ko daantne ke bajaye muhabbat se sahih baat samjhai.",
    summaryEnglish: "The Prophet's teaching methodology was matchless in gentle patience, reforming ignorance through compassion rather than harsh reproach."
  },
  {
    id: 44,
    narrator: "Riwayat hai: Sayyidina Mu'awiyah ibn al-Hakam as-Sulami (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Mu'awiyah ibn al-Hakam as-Sulami (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bandi Ka Imaan Aur Azaadi", text: "Is riwayat mein bakriyon ko bhediye ke le jaane aur londi (slave-girl) ko thappad marne ka zikr hai. Nabi (ﷺ) ne londi se poocha: 'Allah kahan hai?' Usne kaha: 'Aasman mein (Fis-Sama)'. Poocha: 'Main kaun hoon?' Usne kaha: 'Aap Allah ke rasool hain'. Aapne farmaya: 'Ise azaad kar do, kyunki yeh momina hai.'" }
    ],
    englishBullets: [
      { label: "Examining the Faith of a Slave-Girl", text: "Contains the celebrated incident of testing the shepherd girl after a wolf seized a sheep. The Prophet asked her: 'Where is Allah?' She responded: 'In the heavens'. He asked: 'Who am I?' She replied: 'You are the Messenger of Allah'. He ordered: 'Emancipate her, for she is a true believer'." }
    ],
    summaryHinglish: "Allah Ta'ala ki bulandi (Uluww) aur Nabi (ﷺ) ki risalat ki gawaahi imaan ki bunyad hai, aur ghalti par londi ko azaad karna kaffara bana.",
    summaryEnglish: "Affirming Allah's sublime transcendence and the Prophet's messengership forms the bedrock of Islamic faith, while freeing slaves expiates rash anger."
  },
  {
    id: 45,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Safar Mein Salam Ka Jawab", text: "Rasoolullah (ﷺ) ne mujhe ek zaroori kaam par bheja. Jab main wapas aaya to aap sawari par namaz padh rahe the. Maine aapko salam kiya to aapne zuban se jawab nahi diya balki haath ke ishare se salam ka jawab diya." },
      { label: "Farigh Hone Par Wazahath", text: "Jab namaz se farigh hue to farmaya: 'Mujhe tumhare salam ka jawab dene se sirf is baat ne roka ke main namaz padh raha tha.'" }
    ],
    englishBullets: [
      { label: "Greeting While Praying on a Mount", text: "The Prophet (ﷺ) dispatched me on a mission. When I returned, he was praying atop his mount; I greeted him and he responded by gesturing with his hand rather than speaking." },
      { label: "Explanation Upon Conclusion", text: "When he concluded his prayer, he explained: 'Nothing prevented me from answering your salutation except that I was engaged in prayer'." }
    ],
    summaryHinglish: "Namaz ki halat mein zuban se salam ka jawab dena manaa hai, albatta haath ke halkay ishare se jawab dena sunnat se saabit hai.",
    summaryEnglish: "Verbal responses to greetings in prayer are prohibited, whereas answering with a subtle hand gesture is permissible sunnah."
  },
  {
    id: 46,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Haath Ke Ishare Ki Tasdeeq", text: "Nabi (ﷺ) ne namaz ke dauran Jabir (رضي الله عنه) ki aamad par apne haath mubarak se ishara farma kar unki aamad ka ehsaas dilaya." }
    ],
    englishBullets: [
      { label: "Gesture of Acknowledgment", text: "The Prophet (ﷺ) subtly motioned with his hand during prayer to acknowledge Jabir's presence and greeting." }
    ],
    summaryHinglish: "Namaz mein qaleel (mamooli) ishara khushoo ko nuqsan nahi pahunchata agar woh kisi zaroorat ke tehat ho.",
    summaryEnglish: "Minor, purposeful gestures during prayer to acknowledge greetings do not undermine spiritual concentration."
  },
  {
    id: 47,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Ki Wazahath", text: "Rasoolullah (ﷺ) ne namaz khatam hone ke foran baad Jabir se guftagu farmai aur pehle jawab na dene ka uzr bayan kiya." }
    ],
    englishBullets: [
      { label: "Immediate Courtesy Post-Prayer", text: "Immediately after taslim, the Messenger of Allah (ﷺ) addressed Jabir, courteously explaining why he withheld verbal reply while praying." }
    ],
    summaryHinglish: "Doosron ke jazbaat ka khayal rakhna aur unki baat ka shafqat se baad mein jawab dena nabi ka aala tareen akhlaaq hai.",
    summaryEnglish: "Explaining delays or perceived slights immediately following worship reflects the consummate prophetic character."
  },
  {
    id: 48,
    narrator: "Riwayat hai: Sayyidina Jabir (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Jabir (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Simt Ka Zikr", text: "Nabi (ﷺ) mashriq (east) ki taraf rukh kar ke apni sawari par nafl namaz padh rahe the aur usi halat mein ishara farmaya." }
    ],
    englishBullets: [
      { label: "Oriented Eastward on the Mount", text: "The Prophet (ﷺ) was praying voluntary units eastward atop his camel when he acknowledged Jabir with a subtle gesture." }
    ],
    summaryHinglish: "Safar mein nafl namaz sawari ke rukh par ada ki ja sakti hai, khwah rukh kisi bhi taraf ho.",
    summaryEnglish: "Supererogatory travel prayers may be offered facing whichever direction one's riding beast or vehicle heads."
  },
  {
    id: 49,
    narrator: "Riwayat hai: Sayyidina Abu ad-Darda' (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu ad-Darda' (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Mein Shaitan Ka Hamla", text: "Rasoolullah (ﷺ) namaz ke liye khade hue to humne aapko farmate suna: 'A'udhu billahi minka' (Main tujh se Allah ki panah mangta hoon), phir farmaya: 'Al'anuka bi la'natillahit-tammah' (Main tujh par Allah ki mukammal la'nat bhejta hoon) teen martaba, aur aapne haath aage badhaya jaise kisi cheez ko pakad rahe hon." },
      { label: "Aag Ka Shola Aur Shaitan Ki La'nat", text: "Namaz ke baad humne arz kiya: Ya Rasoolullah! Aaj aapne aisi baatein kaheen jo humne pehle kabhi nahi suni theen? Aapne farmaya: 'Allah ka dushman Iblees aag ka shola le kar aaya tha taake use mere chehre par phenke, to maine teen baar Allah ki la'nat ki.'" },
      { label: "Sulaiman (alaihissalam) Ki Dua Ka Lihaaz", text: "'Khuda ki qasam! Agar hamare bhai Sulaiman (alaihissalam) ki dua na hoti to yeh subah tak masjid ke sutoon se bandha rehta aur Medina ke bache us se khelte.'" }
    ],
    englishBullets: [
      { label: "Encountering Satan Mid-Prayer", text: "The Messenger of Allah (ﷺ) stood in prayer and we heard him say: 'I seek refuge in Allah from you', then repeat thrice: 'I curse you with the complete curse of Allah', extending his hand as though seizing something." },
      { label: "A Brand of Fire", text: "After finishing, we asked regarding words we had never heard him utter before. He explained: 'The enemy of Allah, Iblis, brought a brand of fire to thrust into my face, so I cursed him thrice with the curse of Allah'." },
      { label: "Deference to Prophet Solomon", text: "'By Allah! Had it not been for the supplication of our brother Solomon, Iblis would have remained bound to a mosque pillar till morning for the children of Medina to play with'." }
    ],
    summaryHinglish: "Namaz mein waswaso aur shaitan ke hamle se bachne ke liye dil hi dil mein a'uzubillah padhna aur shaitan par la'nat bhejna jaiz hai.",
    summaryEnglish: "Seeking divine refuge from satanic incursions during prayer is fully warranted, while honoring prior prophetic covenants displays sublime humility."
  },
  {
    id: 50,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ifrit (Shaitan Jinn) Ka Hamla", text: "Rasoolullah (ﷺ) ne farmaya: 'Kal raat jinnaat mein se ek sarkash ifrit achanak mere samne aaya taake meri namaz tod de, magar Allah ne mujhe us par qaboo ata farmaya aur maine uska gala ghoont diya.'" },
      { label: "Masjid Ke Khambay Se Baandhna", text: "Aapne farmaya: 'Mera irada tha ke main use masjid ke kisi sutoon se baandh doon taake tum sab subah use dekho, lekin mujhe apne bhai Sulaiman ki dua yaad aa gayi: Rabbi hab li mulkan la yambaghi li-ahadin min ba'di (Aye mere Rab! Mujhe aisi baadshahat de jo mere baad kisi ke paas na ho). Pas maine use zaleel o ruswa kar ke chhod diya.'" }
    ],
    englishBullets: [
      { label: "Assault by a Demonic Ifrit", text: "The Messenger of Allah (ﷺ) reported: 'A rebellious ifrit from among the jinn leaped suddenly before me last night seeking to interrupt my prayer, but Allah granted me power over him and I seized him by the throat'." },
      { label: "Restraint out of Respect for Solomon", text: "He said: 'I intended to tie him to one of the mosque's pillars so that all of you could behold him in the morning, but I recalled the prayer of my brother Solomon: My Lord, grant me a kingdom such as shall not belong to any after me. So I turned him away humiliated'." }
    ],
    summaryHinglish: "Nabi-e-Akram (ﷺ) ki quwwat-e-roohani ke aage shaitan be-bas ho gaya, aur aapka use chhod dena doosre nabi ke ehtaram ki aala misaal hai.",
    summaryEnglish: "The Prophet effortlessly overpowered the demon through divine might, yet restrained himself in deference to Prophet Solomon's unique status."
  },
  {
    id: 51,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Shaitani Chaal Ka Nakaam Hona", text: "Is riwayat mein bhi ifrit ke achanak hamle aur Nabi (ﷺ) ke dast-e-mubarak se uske pakde jane ki tasdeeq marwi hai." }
    ],
    englishBullets: [
      { label: "Neutralizing the Demonic Intrusion", text: "Reaffirms through an authentic route the capture and subsequent release of the demonic ifrit during nocturnal devotions." }
    ],
    summaryHinglish: "Namaz momin ka hathyar hai jo shaitan ke har fassad aur makr ko pash pash kar deta hai.",
    summaryEnglish: "Prayer serves as the believer's invincible fortress, neutralizing the malice and deceit of demonic entities."
  },
  {
    id: 52,
    narrator: "Riwayat hai: Sayyidina Abu Qatadah al-Ansari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Qatadah al-Ansari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nawasi Umamah Ko Utha Kar Namaz", text: "Maine Rasoolullah (ﷺ) ko logon ko namaz padhate dekha jabke aapne apni nawasi Umamah bint Zaynab (aur Abu al-As ibn ar-Rabi') ko apne kandhe par uthaya hua tha." },
      { label: "Ruku Aur Sujood Ka Tareeqa", text: "Jab aap ruku ya sajda karne lagte to bachi ko zameen par bitha dete, aur jab qayam ke liye khade hote to use dobara god ya kandhe par utha lete the." }
    ],
    englishBullets: [
      { label: "Carrying His Granddaughter Umamah", text: "I witnessed the Messenger of Allah (ﷺ) leading the people in prayer while carrying his infant granddaughter Umamah, daughter of Zaynab and Abu al-As, resting upon his shoulder." },
      { label: "Manner of Descending and Standing", text: "When he prepared to bow or prostrate, he gently placed her upon the ground, and when he arose to stand, he lifted her back onto his shoulder." }
    ],
    summaryHinglish: "Namaz mein chote bachon ko shafqat se uthana jaiz hai; deen-e-Islam buraayi nahi balki rehmat aur narm-dili sikhata hai.",
    summaryEnglish: "Carrying infants during congregational prayer is entirely permissible, demonstrating the compassionate warmth of Islamic worship."
  },
  {
    id: 53,
    narrator: "Riwayat hai: Sayyidina Abu Qatadah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Qatadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid-e-Nabawi Mein Jamat Ka Manzar", text: "Yeh namaz Masjid-e-Nabawi mein aam jamat ke samne ada ki gayi jisme Sahaba-e-Kiram aapke peeche saffon mein the." }
    ],
    englishBullets: [
      { label: "Public Congregational Setting", text: "This prayer occurred openly inside the Prophet's Mosque before the entire assembled congregation of Companions." }
    ],
    summaryHinglish: "Bachon ke sath shafqat ka izhaar ibadat ke waqt bhi pasandeeda hai aur yeh amal namaz ke khushoo ke khilaf nahi.",
    summaryEnglish: "Showing maternal and paternal affection toward children does not detract from pristine spiritual devotion."
  },
  {
    id: 54,
    narrator: "Riwayat hai: Sayyidina Abu Qatadah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abu Qatadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bachi Ki Hifazat Ka Ehsaas", text: "Rasoolullah (ﷺ) ne bachi ke rone ya girne ke khadshay se use apne hath aur kandhe par mehfooz rakha." }
    ],
    englishBullets: [
      { label: "Gentle Parental Vigilance", text: "The Prophet (ﷺ) held the child securely against his shoulder to keep her safe and tranquil while leading." }
    ],
    summaryHinglish: "Imam aur namazi ke liye zaroorat ke waqt bache ko uthana aur utarna amali taur par sunnat se saabit hai.",
    summaryEnglish: "Lifting and gently setting down a dependent child during prayer is thoroughly grounded in authentic prophetic precedent."
  },
  {
    id: 55,
    narrator: "Riwayat hai: Sayyidina Abu Qatadah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abu Qatadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mukammal Namaz Ki Ada'igi", text: "Aapne poori namaz isi tarah har rakat mein bachi ko uthate aur bithaate hue mukammal farmayi." }
    ],
    englishBullets: [
      { label: "Completion of All Units", text: "The Prophet completed the entire prayer cycle rhythmically lifting and placing down the child across each unit." }
    ],
    summaryHinglish: "Islam mein ibadat sakhti aur be-rehmi ka naam nahi, balki rehmat aur insani jazbaat ki ta'zeem ka paigham hai.",
    summaryEnglish: "Islam elevates human compassion, proving that devotion to the Creator harmonizes with gentle mercy toward His creation."
  },
  {
    id: 56,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Darwaza Kholne Ke Liye Qadam Badhana", text: "Rasoolullah (ﷺ) ghar mein andar se kundi lage darwaze ke paas namaz padh rahe the. Main aayi aur maine darwaza khatkhataya. Aapne namaz hi ki halat mein aage badh kar darwaza khol diya aur phir apni namaz ki jagah wapas laut aaye." }
    ],
    englishBullets: [
      { label: "Walking to Open the Latch in Prayer", text: "The Messenger of Allah (ﷺ) was praying voluntary units inside the apartment while the entrance door was latched. I arrived and knocked; he walked forward while still in prayer, unlatched the door for me, and returned to his station." }
    ],
    summaryHinglish: "Namaz mein kisi zaroorat ke tehat seedhi simt mein ek do qadam aage peeche chalna (amal-e-qaleel) namaz ko batil nahi karta.",
    summaryEnglish: "Taking a few measured steps forward without turning away from the Qiblah to open a door (minor movement) does not void prayer."
  },
  {
    id: 57,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Amal-e-Qaleel Ka Jawaz", text: "Nabi (ﷺ) ne Qibla rukh rehte hue darwaza khola aur apni namaz ko musalsal jari rakha." }
    ],
    englishBullets: [
      { label: "Permissibility of Minor Movement", text: "The Prophet (ﷺ) opened the door while maintaining his Qiblah orientation and continued his devotional worship without interruption." }
    ],
    summaryHinglish: "Shariat mein har aisi harkat jo namaz ke khushoo ke manafi na ho aur zaroorat ke tehat ho jaiz qarar di gayi hai.",
    summaryEnglish: "Necessary minor actions that do not disrupt the sacred posture or turn one away from Qiblah are fully lawful."
  },
  {
    id: 58,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kamar Par Hath Rakhne (Ikhtisar) Ki Mumani'at", text: "Rasoolullah (ﷺ) ne kisi shakhs ke namaz mein apni kamar (kokh) par hath rakh kar khade hone se sakhti se mana farmaya." }
    ],
    englishBullets: [
      { label: "Prohibition of Hands on Hips (Ikhtisar)", text: "The Messenger of Allah (ﷺ) strictly forbade a person from praying with his hands placed upon his hips or waistline." }
    ],
    summaryHinglish: "Kamar par hath rakhna mutakabbir logon aur ahl-e-dozakh ka tareeqa hai; namaz mein seene ya naaf par adab se hath bandhna lazim hai.",
    summaryEnglish: "Resting hands upon the hips reflects arrogance and the posture of the damned; folding hands reverently upon the chest is mandatory."
  },
  {
    id: 59,
    narrator: "Riwayat hai: Sayyidina Mu'ayqib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Mu'ayqib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kankariyan Hatane Ka Sawal", text: "Logon ne Rasoolullah (ﷺ) se namaz mein sajde ki jagah se kankariyan (pebbles) saaf karne ke baare mein poocha, to aapne farmaya: 'Agar zaroor karna hi ho to sirf ek baar karo (bar bar hath mat hilaao).'" }
    ],
    englishBullets: [
      { label: "Smoothing Pebbles in Prayer", text: "The Companions inquired from the Messenger of Allah (ﷺ) regarding leveling pebbles at the prostration spot during prayer. He answered: 'If you must do so, do it only once'." }
    ],
    summaryHinglish: "Namaz mein bar bar zameen saaf karna ya kankariyan hatana makrooh hai; agar takleef ho to sirf ek baar saaf karne ki ijazat hai.",
    summaryEnglish: "Repeatedly fidgeting with pebbles or smoothing the ground during prayer is disliked; doing so at most once for genuine necessity is pardoned."
  },
  {
    id: 60,
    narrator: "Riwayat hai: Sayyidina Mu'ayqib (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Mu'ayqib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajdegah Ki Safaai Ka Aitadal", text: "Nabi-e-Kareem (ﷺ) ne farmaya: 'Ek baar (chhoo sakte ho), warna chhod dena us se behtar hai.'" }
    ],
    englishBullets: [
      { label: "Moderation at the Place of Prostration", text: "The Prophet (ﷺ) counseled: 'At most once, but refraining altogether is far superior for complete devotion'." }
    ],
    summaryHinglish: "Namaz mein jism aur hathon ko be-ja harkat se roke rakhna qalb ke khushoo aur huzoori ka ahem saboot hai.",
    summaryEnglish: "Restraining the hands and body from unnecessary movements during prayer demonstrates true inner presence before Allah."
  }
];

let out = `// Sahih Muslim Book 5: Part 1 (Hadiths 1 to 60)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b5Part1Curated = {\n`;

for (const d of p1Definitions) {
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

fs.writeFileSync('scripts/curated-b5-part1.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b5-part1.mjs for 60 hadiths!');
