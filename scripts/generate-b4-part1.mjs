import fs from 'fs';

const allHadiths = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));
const h = (id) => allHadiths.find(x => x.id === id);

const p1Definitions = [
  {
    id: 1,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Ke Waqt Ka Andaza", text: "Jab musalman Hijrat kar ke Madina Munawwarah aaye, toh woh namaz ke waqt ka andaza laga kar jama hote the kyunki us waqt namaz ke liye aawaz nahi di jaati thi." },
      { label: "Sahaba Ki Mashawarat", text: "Ek din sahaba ne is par mashwara kiya: Baaz ne kaha Isaaiyon ki tarah naaqoos (bell/ghanta) baja liya jaye, baaz ne kaha Yahoodiyon ki tarah qarn (singha/horn) phoonka jaye." },
      { label: "Sayyidina Umar (رضي الله عنه) Ka Mashwara Aur Farman-e-Nabawi", text: "Sayyidina Umar ne farmaya: 'Kyun na ek aadmi ko bheja jaye jo namaz ke liye pukaare?' Rasoolullah (ﷺ) ne farmaya: 'Aye Bilal! Utho aur namaz ke liye ailaan karo (pukaaro).'" }
    ],
    englishBullets: [
      { label: "Gathering for Prayer in Medina", text: "When the Muslims arrived in Medina, they used to estimate the prayer times and assemble without any formal call to prayer." },
      { label: "Consultation Among Companions", text: "They deliberated together: some suggested a bell like the Christians, others suggested a horn like the Jews." },
      { label: "Umar's Proposal and Prophetic Order", text: "Umar suggested: 'Why not commission a man to announce the prayer?' The Messenger of Allah (ﷺ) commanded: 'O Bilal, stand up and call the people to prayer!'" }
    ],
    summaryHinglish: "Azaan insani aawaz aur kalimaat-e-tauheed ke zariye namaz ki dawat hai jise Islam ne ghante ya shinghay par tarjeeh di.",
    summaryEnglish: "The Adhan elevates human voice and monotheistic testimony as the supreme call to prayer over inanimate bells or horns."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaan Aur Iqamat Ka Hukm", text: "Sayyidina Bilal (رضي الله عنه) ko hukm diya gaya ke woh Azaan ke kalimaat ko do do martaba (jift) kahein, aur Iqamat ke kalimaat ko ek ek martaba (taaq) kahein." },
      { label: "Qad Qamatis-Salah Ka Istisna", text: "Siwaye 'Qad Qamatis-Salah' ke, jise Iqamat mein bhi do martaba dohraya jata hai." }
    ],
    englishBullets: [
      { label: "Formula of Adhan and Iqamah", text: "Bilal was commanded to repeat the phrases of Adhan twice and to say the phrases of Iqamah once." },
      { label: "Exception for Qad Qamati-Salah", text: "Except for the phrase 'Qad qamatis-salah' (prayer has begun), which is proclaimed twice in the Iqamah." }
    ],
    summaryHinglish: "Azaan logon ko door se aagah karne ke liye dohra kar buland aawaz se kahi jaati hai, jabke Iqamat masjid ke hazireen ke liye mukhtasar hoti hai.",
    summaryEnglish: "The phrases of Adhan are doubled for public proclamation across distances, while Iqamah is rendered concisely for the gathered assembly."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aag Aur Ghante Ka Mashwara", text: "Sahaba ne aag roshan karne ya ghanta bajane ka mashwara diya taake log namaz ke liye jama hon, magar yeh tareeqe ghairon ke mushabah the." },
      { label: "Bilal (رضي الله عنه) Ko Hukm", text: "Chunanche Nabi Kareem (ﷺ) ne Bilal ko Azaan ke kalimaat do do baar aur Iqamat ek ek baar kehne ki hidayat farmai." }
    ],
    englishBullets: [
      { label: "Deliberation on Fire and Bells", text: "The Companions discussed lighting a fire or ringing a bell to signal prayer, but these mirrored non-Islamic customs." },
      { label: "Instruction to Bilal", text: "Thus the Prophet (ﷺ) directed Bilal to pronounce the Adhan in pairs and the Iqamah singularly." }
    ],
    summaryHinglish: "Islam ibadat ke sha'aar mein apni mukammal anfradiyat aur tawheed parasti ko qayam rakhta hai.",
    summaryEnglish: "Islamic rituals maintain unique identity and pristine monotheism, avoiding imitation of foreign religious practices."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Khalid Al-Hadhdha se, Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Khalid Al-Hadhdha, from Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Musalmano Ki Tadaad Mein Izafa", text: "Jab musalmano ki tadaad badh gayi toh namaz ke waqt aagahi ki zaroorat hui, aur shariat ne kalimaat-e-azaan ko muqarrar farmaya." }
    ],
    englishBullets: [
      { label: "Growing Muslim Community", text: "As the Muslim population expanded in Medina, the established words of Adhan provided a universal auditory signal." }
    ],
    summaryHinglish: "Jama'at ki tausi' ke sath sath ilahi renumai ne musalmano ko behtareen nizam-e-azaan ataa farmaya.",
    summaryEnglish: "With community expansion, Divine guidance instituted the Adhan as an enduring system of spiritual notification."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Ayyub As-Sakhtiyani se, Abu Qilabah aur Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ayyub As-Sakhtiyani, via Abu Qilabah, from Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Bilal (رضي الله عنه) ke Azaan ko dohra kar aur Iqamat ko ikhara kehne ki tasdeeq hai." }
    ],
    englishBullets: [
      { label: "Chain Confirmation", text: "Reiterates through another authentic chain the paired formulation of Adhan and singular phrasing of Iqamah." }
    ],
    summaryHinglish: "Mustanad asanid Azaan ke masnoon kalimaat ki hifazat ki pukhta daleel hain.",
    summaryEnglish: "Multiple authentic chains testify to the preserved prophetic formula of the Muslim call to prayer."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Sayyidina Abu Mahdhurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Mahdhurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Azaan Sikhana", text: "Rasoolullah (ﷺ) ne mujhe khud Azaan ke 19 kalimaat sikhaye: Pehle chaar baar 'Allahu Akbar', phir do baar Shahadatain aahista aawaz mein, phir buland aawaz se Shahadatain, phir 'Hayya alas-Salah' aur 'Hayya alal-Falah', aur aakhir mein Takbeer o Tahleel." },
      { label: "Tarji' Ka Tareeqa", text: "Is tareeqe ko 'Tarji'' kaha jata hai jisme kalimaat-e-shahadat ko pehle aahista keh kar dil mein jamaya jata hai aur phir buland aawaz se ada kiya jata hai." }
    ],
    englishBullets: [
      { label: "Prophetic Instruction of 19 Phrases", text: "The Messenger of Allah (ﷺ) directly taught Abu Mahdhurah the nineteen phrases of Adhan including four Takbirs, followed by the testimonies." },
      { label: "The Manner of Tarji'", text: "This method incorporates Tarji', where the testimonies are pronounced in a subdued tone before proclaiming them loudly." }
    ],
    summaryHinglish: "Abu Mahdhurah ki Azaan Makkah Mukarrama mein shariat ka mustanad tareeqa bani jisme kalimaat ki ta'zeem o tarji' shamil hai.",
    summaryEnglish: "Abu Mahdhurah's narration preserves the Makkah tradition of Adhan with the deeply reverent practice of Tarji'."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Mu'adh-dhin", text: "Rasoolullah (ﷺ) ki masjid mein do mu'adh-dhin the: Sayyidina Bilal aur Sayyidina Abdullah ibn Umm Maktum jo nabina (blind) the." }
    ],
    englishBullets: [
      { label: "Two Mu'adh-dhins for One Mosque", text: "The Messenger of Allah (ﷺ) appointed two Mu'adh-dhins: Bilal and Abdullah ibn Umm Maktum, who was sightless." }
    ],
    summaryHinglish: "Ek masjid ke liye do mu'adh-dhin muqarrar karna jaiz hai; aur nabina shakhs ka mu'adh-dhin banna bilkul sahi hai.",
    summaryEnglish: "Appointing multiple callers to prayer for a mosque is lawful, and physical blindness does not prevent one from being a Mu'adh-dhin."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضI الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ibn Umm Maktum Ki Azaan", text: "Sayyidatuna Aisha ne bhi tasdeeq farmai ke Ibn Umm Maktum nabina hone ke bawajood Rasoolullah (ﷺ) ke hukm se Azaan diya karte the." }
    ],
    englishBullets: [
      { label: "Aisha's Corroboration", text: "Aisha affirmed that Ibn Umm Maktum called the Adhan at the direct appointment of the Messenger of Allah (ﷺ)." }
    ],
    summaryHinglish: "Islam insaan ki salahiyat aur taqwa ko daad deta hai, zahiri maazoori deeni zimmedariyon mein rukawat nahi banti.",
    summaryEnglish: "Islam values piety and vocal integrity, welcoming disabled individuals to prominent roles of communal honor."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sahri Aur Subah Ki Azaan", text: "Sayyidatuna Aisha ne bataya ke Bilal raat ke aakhri hisse mein Azaan dete the taake sote hue bedar hon, aur Ibn Umm Maktum subah sadiq par Fajr ki Azaan kehte the." }
    ],
    englishBullets: [
      { label: "Pre-Dawn and Dawn Adhans", text: "Aisha clarified that Bilal called the Adhan during late night to awaken sleepers, while Ibn Umm Maktum called at true dawn." }
    ],
    summaryHinglish: "Ramadan aur aam dino mein tahajjud o sahri ki aagahi ke liye pehli azaan dena masnoon tareeqa hai.",
    summaryEnglish: "Proclaiming a pre-dawn call to alert worshippers for Suhur and night prayer is an established Sunnah."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Hisham ibn Urwah se, unke walid aur Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Hisham ibn Urwah, via his father, from Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Ibn Umm Maktum ki azaan ka zikr hai jab log unhein batate ke subah ho gayi hai." }
    ],
    englishBullets: [
      { label: "Timing of Dawn Call", text: "Confirmed that Ibn Umm Maktum proclaimed Fajr when bystanders informed him that dawn had distinctly broken." }
    ],
    summaryHinglish: "Nabina mu'adh-dhin ko waqt ki aagahi de kar azaan dilwana jaiz o mustahsan hai.",
    summaryEnglish: "A sightless caller may reliably proclaim prayer upon the trustworthy verification of community members."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Subah Ka Hamla Aur Azaan Sunna", text: "Rasoolullah (ﷺ) dushman par subah ke waqt hamla farmate the aur pehle kaan laga kar Azaan sunte the: Agar Azaan sunte toh hamle se ruk jaate, warna hamla karte." },
      { label: "Bhed-Bakri Charane Wale Ka Iman", text: "Ek shakhs ko kehte suna: 'Allahu Akbar, Allahu Akbar', toh Aap (ﷺ) ne farmaya: 'Yeh fitrat (Islam) par hai.' Phir usne kaha: 'Ash-hadu alla ilaha illallah', toh farmaya: 'Tu aag se nikal gaya!' Dekha toh woh ek charwaha tha." }
    ],
    englishBullets: [
      { label: "Dawn Military Restraint", text: "The Messenger of Allah (ﷺ) raided hostile territories at dawn and listened carefully: if he heard the Adhan he halted, otherwise he advanced." },
      { label: "Shepherd's Testimony", text: "Hearing a man say 'Allahu Akbar', he remarked: 'He follows the innate faith (Islam).' When the man proclaimed the Shahada, he declared: 'You have been rescued from the Fire!'" }
    ],
    summaryHinglish: "Azaan kisi basti ke musalman hone ki azeem tareen alamat hai jo dushman se aman aur jaan o maal ki hifazat ka zameen banti hai.",
    summaryEnglish: "The Adhan serves as the supreme public proclamation of a community's Islamic identity, safeguarding lives and securing peace."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaan Ka Jawab Dena", text: "Rasoolullah (ﷺ) ne irshad farmaya: 'Jab tum Azaan suno toh wahi kaho jo mu'adh-dhin kehta hai.'" }
    ],
    englishBullets: [
      { label: "Repeating the Adhan", text: "The Messenger of Allah (ﷺ) instructed: 'Whenever you hear the call to prayer, repeat what the Mu'adh-dhin pronounces.'" }
    ],
    summaryHinglish: "Azaan sunte waqt guftagu chhod kar mu'adh-dhin ke kalimaat dohraye jaana azeem barkat aur ajar ka sabab hai.",
    summaryEnglish: "Pausing speech to attentively echo the words of the Mu'adh-dhin brings immense spiritual rewards."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Amr ibn Al-Aas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Amr ibn Al-Aas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Durood Aur Waseelah Ki Dua", text: "Nabi (ﷺ) ne farmaya: 'Jab mu'adh-dhin ko suno toh wahi kaho, phir mujh par Durood bhejo; kyunki jo mujh par ek baar durood bhejta hai Allah us par 10 rahmatein nazil farmata hai.'" },
      { label: "Maqam-e-Waseelah", text: "Aap (ﷺ) ne mazeed farmaya: 'Phir mere liye Allah se 'Waseelah' maango, jo Jannat ka ek aala tareen muqaam hai jo Allah ke bandon mein se sirf ek ko milega aur mujhe umeed hai ke woh main hi hoon. Jo shakhs mere liye waseelah mangega uske liye meri shafa'at wajib ho jayegi!'" }
    ],
    englishBullets: [
      { label: "Blessings and Wasilah Supplication", text: "The Prophet (ﷺ) said: 'When you hear the caller, repeat his words, then send blessings upon me, for whoever sends one blessing upon me, Allah grants him ten mercies.'" },
      { label: "Intercession Guaranteed", text: "He added: 'Then supplicate for Al-Wasilah for me—a supreme rank in Paradise reserved for one servant alone. Whoever begs Wasilah for me shall receive my intercession!'" }
    ],
    summaryHinglish: "Azaan ke baad Nabi (ﷺ) par durood aur waseelah ki dua maangna Qayamat ke din Aapki shafa'at hasil karne ka yaqeeni zariya hai.",
    summaryEnglish: "Invoking blessings and requesting Al-Wasilah after the Adhan guarantees the intercession of the Prophet (ﷺ) on the Day of Resurrection."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Sayyidina Umar ibn Al-Khattab (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Umar ibn Al-Khattab (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaan Ke Har Kalme Ka Jawab", text: "Rasoolullah (ﷺ) ne farmaya: Jab mu'adh-dhin 'Allahu Akbar' kahe toh tum bhi 'Allahu Akbar' kaho; jab 'Ash-hadu alla ilaha illallah' kahe toh tum bhi wahi kaho; jab 'Ash-hadu anna Muhammadar Rasoolullah' kahe toh wahi kaho." },
      { label: "Hayya alas-Salah Par La Hawla", text: "Jab woh 'Hayya alas-Salah' aur 'Hayya alal-Falah' kahe, toh tum kaho: 'La hawla wala quwwata illa billah' (Na gunah se bachne ki taqat hai na neki karne ki quwwat magar Allah ki madad se)." },
      { label: "Dil Ke Ikhlaas Se Jannat Ka Waada", text: "Aap (ﷺ) ne farmaya: 'Jo shakhs sachay dil ke ikhlaas ke sath yeh jawab dega woh bila-shuba Jannat mein dakhil hoga!'" }
    ],
    englishBullets: [
      { label: "Step-by-Step Response to Adhan", text: "The Prophet (ﷺ) detailed responding to each Takbir and Shahada in exact kind." },
      { label: "Responding to the Call to Prayer", text: "When the caller says 'Come to prayer' and 'Come to success', respond: 'La hawla wala quwwata illa billah' (There is no might nor power except with Allah)." },
      { label: "Promise of Paradise", text: "He concluded: 'Whoever utters this sincerely from his heart shall enter Paradise!'" }
    ],
    summaryHinglish: "Azaan ka dil se mukammal jawab dena aur 'La hawla' kehna bandah ko apni aajzi ka aiteerof karwa kar Jannat ka mustahiq banata hai.",
    summaryEnglish: "Responding wholeheartedly to each phrase of the Adhan and professing absolute reliance upon Allah unlocks the gates of Paradise."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Sayyidina Sa'd ibn Abi Waqqas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Sa'd ibn Abi Waqqas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Radheetu Billahi Rabba", text: "Rasoolullah (ﷺ) ne farmaya: Jo shakhs mu'adh-dhin ki azaan sun kar yeh kahe: 'Wa ana ash-hadu alla ilaha illallahu wahdahu la shareeka lah, wa anna Muhammadan abduhu wa rasooluh; radheetu billahi Rabba, wa bi-Muhammadir-Rasoola, wa bil-Islami deena', uske pichle tamam gunah bakhsh diye jaate hain!" }
    ],
    englishBullets: [
      { label: "Supplication of Contentment in Faith", text: "The Messenger of Allah (ﷺ) stated: 'Whoever says upon hearing the caller: I testify that there is no god but Allah alone, and Muhammad is His servant and Messenger; I am pleased with Allah as my Lord, with Muhammad as Messenger, and with Islam as my religion—his sins shall be forgiven!'" }
    ],
    summaryHinglish: "Allah ki ruboobiyat, Nabi (ﷺ) ki risalat aur Islam par dil se raazi hone ka ailaan maghfirat ka azeem zariya hai.",
    summaryEnglish: "Expressing joyful contentment with Allah as Lord, Muhammad as Prophet, and Islam as faith brings complete absolution of sins."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Shaitan Ka Rauha Tak Bhaagna", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab namaz ke liye Azaan pukari jaati hai, toh Shaitan Madina se bhaag kar Rauha ke muqaam tak chala jaata hai (jo 36 meel door hai) taake Azaan ki aawaz na sune!'" }
    ],
    englishBullets: [
      { label: "Satan Flees to Rauha", text: "The Messenger of Allah (ﷺ) said: 'When the call to prayer is proclaimed, Satan flees to the distance of Rauha (roughly 36 miles away) to avoid hearing the Adhan!'" }
    ],
    summaryHinglish: "Tawheed aur Takbeer ki aawaz shaitani quwwaton ke liye na-qabil-e-bardasht hai, azaan se gharon aur mahollon se shar door hota hai.",
    summaryEnglish: "The proclamation of Divine greatness shatters demonic presence, banishing Satan far beyond hearing distance."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Abu Mu'awiyah se, A'mash aur Sayyidina Jabir (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Abu Mu'awiyah, from A'mash, via Sayyidina Jabir (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Shaitan ke Rauha tak bhaagne ki mazboot tasdeeq bayan hui hai." }
    ],
    englishBullets: [
      { label: "Corroborated Flight of Satan", text: "Affirms through another chain the extreme terror and flight of Satan upon hearing the Adhan." }
    ],
    summaryHinglish: "Azaan ki quwwat roohani faza ko shaitani asraat se pak o saaf kar deti hai.",
    summaryEnglish: "The spiritual resonance of the Adhan purges the atmosphere of satanic mischief and evil whispers."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hawa Chhodte Hue Bhaagna", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab namaz ki Azaan hoti hai toh Shaitan peeth pher kar ghaflat aur zillat ke sath tezi se bhaagta hai aur hawa kharij karta hai taake azaan na sun sake.'" },
      { label: "Waswasay Daalna", text: "Jab Azaan khatam hoti hai toh wapas aa jata hai, phir Iqamat par bhaagta hai; phir wapas aakar namazi ke dil mein waswasay daalta hai: 'Falan baat yaad kar, falan cheez soch', yahan tak ke insaan bhool jata hai ke usne kitni rakatein padhi hain!" }
    ],
    englishBullets: [
      { label: "Fleeing with Flatulence", text: "The Prophet (ﷺ) said: 'When Adhan is called, Satan turns his back and flees breaking wind with noise so as not to hear the call.'" },
      { label: "Instigating Distractions", text: "When it ends he returns, fleeing again during Iqamah, then returns to whisper into the worshipper's heart: 'Remember such and such,' until the person forgets how many rak'ahs he has prayed!" }
    ],
    summaryHinglish: "Namaz mein dhyan bhatkane wala Shaitan wahi hai jo azaan se bhaagta hai; isliye namaz mein khushoo aur azaan par tawajjoh lazmi hai.",
    summaryEnglish: "Satan exploits distractions during prayer to steal spiritual presence; maintaining focused devotion defeats his whispered traps."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajda-e-Sahw Ka Hal", text: "Nabi (ﷺ) ne farmaya: 'Jab kisi ko namaz mein yeh yaad na rahe ke teen padhi ya chaar, toh woh baith kar do sajde (Sajda-e-Sahw) ada kare.'" }
    ],
    englishBullets: [
      { label: "Remedy Through Prostrations of Forgetfulness", text: "The Prophet (ﷺ) guided: 'If anyone forgets whether he prayed three or four rak'ahs, let him perform two prostrations of forgetfulness while seated.'" }
    ],
    summaryHinglish: "Shariat ne shaitan ke waswaso se namaz ko mehfooz rakhne ke liye Sajda-e-Sahw ka aasan aur mukammal kaffara diya hai.",
    summaryEnglish: "Divine law provides the prostrations of forgetfulness (Sajdah Sahw) as a complete remedy against demonic confusion in prayer."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Suhail ibn Abi Salih se:",
    narratorEnglish: "Narrated by Suhail ibn Abi Salih:",
    hinglishBullets: [
      { label: "Ghaibi Aawaz Par Azaan Ka Hukm", text: "Mere walid ne mujhe Banu Haritha ki taraf bheja. Deewar ke peeche se kisi ne mera naam pukara magar koi nazar na aaya. Mere walid ne farmaya: 'Agar aainda aisi aawaz suno toh foran Azaan pukaaro, kyunki Abu Hurairah ne farmaya ke Azaan sunte hi Shaitan bhaag jata hai!'" }
    ],
    englishBullets: [
      { label: "Adhan Dispels Phantom Voices", text: "Suhail's father instructed him: 'If you ever encounter uncanny disembodied voices, proclaim the Adhan immediately, for the Prophet taught that Satan flees from it.'" }
    ],
    summaryHinglish: "Khauf, vehshat ya shaitani asraat ke waqt Azaan kehna hifazat aur taskeen ka behtareen shar'ee amal hai.",
    summaryEnglish: "Pronouncing the Adhan during moments of supernatural fright or isolation serves as a powerful spiritual protection."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Is riwayat mein bhi mu'adh-dhin ki azaan par Shaitan ke bhaagne aur namaz mein waswasay daalne ka bayan hai." }
    ],
    englishBullets: [
      { label: "Corroboration of Shaitan's Flight", text: "Reaffirms the flight of Satan at Adhan and his insidious return to distract worshippers." }
    ],
    summaryHinglish: "Namaz mein dil ko bandh kar rakhna aur shaitan ke waswaso ko jhatakna momin ka daimi muqabla hai.",
    summaryEnglish: "Vigorously repelling mental wanderings during prayer is an ongoing spiritual struggle rewarded by Allah."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaan Ki Fazeelat", text: "Mukhtalif asanid se marwi hai ke azaan ki bulandi shaitan ke jhurmut ko tehas-nehas kar deti hai." }
    ],
    englishBullets: [
      { label: "Virtue of the Call", text: "Transmitted through parallel chains emphasizing the immense purifying potency of the Adhan." }
    ],
    summaryHinglish: "Azaan ki sada dunya mein shaitani jadoo aur shar ka kaat hai.",
    summaryEnglish: "The sacred call to prayer shatters occult mischief and evil influences in the land."
  },
  {
    id: 23,
    narrator: "Riwayat hai: Salim ibn Abdullah se, unke walid Sayyidina Abdullah ibn Umar (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Salim ibn Abdullah, from his father Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Rafa' al-Yadayn Ka Sunnat Tareeqa", text: "Maine Rasoolullah (ﷺ) ko dekha ke jab Aap namaz shuru karte toh apne dono haath kandhon ke barabar uthate the (Takbeer-e-Tehrima ke sath)." },
      { label: "Ruku Mein Jaate Aur Uth-te Waqt", text: "Jab ruku ke liye 'Allahu Akbar' kehte tab bhi haath uthate, aur jab ruku se sar uthate aur 'Sami' Allahu Liman Hamidah, Rabbana Walakal Hamd' farmate tab bhi kandhon tak haath uthate the." },
      { label: "Sajdon Ke Darmiyan Na Uthana", text: "Aur Aap (ﷺ) sajdon ke darmiyan (sajday mein jaate ya uth-te waqt) haath nahi uthate the." }
    ],
    englishBullets: [
      { label: "Raising Hands at Opening Takbir", text: "I saw the Messenger of Allah (ﷺ) raise his hands level with his shoulders when commencing prayer." },
      { label: "At Bowing and Rising from Ruku", text: "He raised them likewise upon bowing with Takbir, and upon rising from ruku saying: 'Sami' Allahu Liman Hamidah, Rabbana Walakal Hamd.'" },
      { label: "Not Between Prostrations", text: "He did not raise his hands when moving between the prostrations." }
    ],
    summaryHinglish: "Namaz ki shuruat, ruku mein jaate aur ruku se uth-te waqt Rafa' Yadain karna Rasoolullah (ﷺ) ki mustanad aur mashhoor sunnat hai.",
    summaryEnglish: "Raising the hands to shoulder height at the opening Takbir, before bowing, and upon rising from ruku is a celebrated Prophetic Sunnah."
  },
  {
    id: 24,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kandhon Ke Barabar Haath Uthana", text: "Nabi (ﷺ) jab namaz ke liye khade hote toh dono haath kandhon ke barabar uthate aur takbeer kehte the." }
    ],
    englishBullets: [
      { label: "Shoulder-Level Elevation", text: "When standing for prayer, the Prophet (ﷺ) raised his hands level with his shoulders and proclaimed Takbir." }
    ],
    summaryHinglish: "Rafa' Yadain namaz mein tawajjo aur Allah ki kibriyaee ke aagay khud ko samarpit karne ki daleel hai.",
    summaryEnglish: "Raising the hands signifies total submission and surrender before the supreme majesty of Allah."
  },
  {
    id: 25,
    narrator: "Riwayat hai: Ibn Juraij se, Ibn Umar (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ibn Juraij, from Ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Ibn Juraij ki sanad se bhi Rasoolullah (ﷺ) ka ruku se pehle aur baad mein haath uthana marwi hai." }
    ],
    englishBullets: [
      { label: "Chain Confirmation of Rafa' Yadain", text: "Recorded with another sound chain affirming the Prophet's regular practice of Rafa' al-Yadayn." }
    ],
    summaryHinglish: "Sahaba-e-Kiram ne namaz ke har har fel ko nihayat daryaft aur ba-qaidgi se naqal kiya.",
    summaryEnglish: "The Companions preserved every physical movement of the Prophet's prayer with flawless precision."
  },
  {
    id: 26,
    narrator: "Riwayat hai: Abu Qilabah se, Sayyidina Malik ibn Al-Huwairith (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Qilabah, from Sayyidina Malik ibn Al-Huwairith (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kaanon Ki Lau Tak Haath Uthana", text: "Maine Malik ibn Al-Huwairith ko dekha ke unhone namaz shuru karte waqt, ruku karte waqt aur ruku se sar uthate waqt haath uthaye yahan tak ke unki ungliyan kaanon ki lau ke barabar pohanch gayin, aur unhone farmaya ke Nabi (ﷺ) aisa hi karte the." }
    ],
    englishBullets: [
      { label: "Raising Hands to Ear Lobes", text: "I saw Malik ibn Al-Huwairith raise his hands to the lobes of his ears at opening Takbir, bowing, and rising from ruku, stating that the Prophet (ﷺ) did so." }
    ],
    summaryHinglish: "Rafa' Yadain mein haath kandhon se le kar kaanon ki lau tak uthana dono sunnat se sabit hain.",
    summaryEnglish: "Raising hands either to shoulder level or to the ear lobes are both authentically confirmed traditions."
  },
  {
    id: 27,
    narrator: "Riwayat hai: Sayyidina Malik ibn Al-Huwairith (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Malik ibn Al-Huwairith (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sunnat-e-Nabawi Ka Amal", text: "Nabi Kareem (ﷺ) jab Takbeer kehte toh dono haath kaanon ke samne tak uthate the." }
    ],
    englishBullets: [
      { label: "Prophetic Demonstration", text: "Whenever the Prophet (ﷺ) proclaimed the Takbir, he elevated his hands level with his ears." }
    ],
    summaryHinglish: "Malik ibn Huwairith ki hadith 'Salloo kama ra'aytumooni usalli' (Namaz waise padho jaise mujhe dekhte ho) ka hissa hai.",
    summaryEnglish: "Malik ibn Huwairith's narration fulfills the universal command: 'Pray as you have seen me pray.'"
  },
  {
    id: 28,
    narrator: "Riwayat hai: Qatadah se, Nasr ibn Asim aur Malik ibn Al-Huwairith (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Qatadah, from Nasr ibn Asim, via Malik ibn Al-Huwairith (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Mazbooti", text: "Is riwayat mein bhi kaanon ke kinaron tak haath uthane ka zikr hai." }
    ],
    englishBullets: [
      { label: "Parallel Transmission", text: "Reaffirms the elevation of hands opposite the ears before bowing and after rising." }
    ],
    summaryHinglish: "Namaz ki adaigi mein sunnat par amal dil mein itminan paida karta hai.",
    summaryEnglish: "Conforming precisely to Prophetic prayer postures instills spiritual peace in the heart."
  },
  {
    id: 29,
    narrator: "Riwayat hai: Abu Salama ibn Abdur-Rahman se:",
    narratorEnglish: "Narrated by Abu Salama ibn Abdur-Rahman:",
    hinglishBullets: [
      { label: "Abu Hurairah (رضي الله عنه) Ki Imamat", text: "Abu Hurairah ne logon ko namaz padhai: Jab jhukte toh Takbeer kehte, jab khade hote toh Takbeer kehte, jab ruku se sar uthate toh 'Sami' Allahu Liman Hamidah, Rabbana Walakal Hamd' kehte, aur sajday mein jaate aur uth-te waqt Takbeer kehte the." },
      { label: "Shabihat Ka Dawa", text: "Namaz se farigh ho kar farmaya: 'Allah ki qasam! Tum sab mein meri namaz Rasoolullah (ﷺ) ki namaz ke sabse zyada mushabah hai!'" }
    ],
    englishBullets: [
      { label: "Abu Hurairah Leading Prayer", text: "Abu Hurairah led the prayer, saying Takbir every time he lowered or raised himself, and saying 'Sami' Allahu Liman Hamidah, Rabbana Walakal Hamd' upon rising from ruku." },
      { label: "Resemblance to the Prophet's Prayer", text: "Upon concluding he testified: 'By Allah, my prayer resembles the prayer of the Messenger of Allah (ﷺ) the closest among you!'" }
    ],
    summaryHinglish: "Namaz ke har rukan ke sath 'Allahu Akbar' kehna (Takbeeraat-e-Intiqal) sunnat-e-nabawi ka laazmi hissa hai.",
    summaryEnglish: "Uttering 'Allahu Akbar' at every transitional movement in prayer is a definitive Sunnah preserved by the closest Companions."
  },
  {
    id: 30,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Rasoolullah (ﷺ) Ki Takbeerat", text: "Rasoolullah (ﷺ) jab namaz ke liye khade hote toh khade hote hi Takbeer kehte, phir ruku ke waqt, phir ruku se qad seedha karte waqt, phir sajday mein jaate aur uth-te waqt, poori namaz mein aakhri salam tak yahi karte the." }
    ],
    englishBullets: [
      { label: "Continuous Takbirs Throughout Prayer", text: "When the Messenger of Allah (ﷺ) stood for prayer, he uttered Takbir while standing, then upon bowing, then upon straightening his back, then prostrating and rising, throughout the entire prayer." }
    ],
    summaryHinglish: "Takbeer namaz ke ek rukan se doosre rukan ki taraf muntaqil hone ka paak elaan hai.",
    summaryEnglish: "The Takbir serves as a sacred audible marker transitioning the believer seamlessly between prayer postures."
  },
  {
    id: 31,
    narrator: "Riwayat hai: Ibn Al-Harith se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ibn Al-Harith, from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Daimi Ma'mool", text: "Abu Hurairah ne farmaya ke Rasoolullah (ﷺ) apni har namaz mein isi tarah Takbeerein kaha karte the." }
    ],
    englishBullets: [
      { label: "Perpetual Prophetic Habit", text: "Abu Hurairah declared that the Messenger of Allah (ﷺ) observed these transitional Takbirs in every single prayer." }
    ],
    summaryHinglish: "Farz aur nafl tamam namazon mein Takbeeraat-e-intiqal sunnat-e-mutawatira hai.",
    summaryEnglish: "Transitional Takbirs remain an established unbroken Sunnah across obligatory and voluntary prayers alike."
  },
  {
    id: 32,
    narrator: "Riwayat hai: Abu Salama ibn Abdur-Rahman se:",
    narratorEnglish: "Narrated by Abu Salama ibn Abdur-Rahman:",
    hinglishBullets: [
      { label: "Madina Ke Daure Ka Waqia", text: "Jab Marwan ne Abu Hurairah ko Madina par apna naib banaya, toh Abu Hurairah ne masjid mein isi sunnat ke mutabiq namaz padhai." }
    ],
    englishBullets: [
      { label: "Governance in Medina", text: "When Marwan appointed Abu Hurairah as acting governor of Medina, he led prayers adhering strictly to this Prophetic model." }
    ],
    summaryHinglish: "Sahaba hakimon ke daur mein bhi sunnat ko be-khauf o khatar zindah rakhte the.",
    summaryEnglish: "The Companions fearlessly upheld pristine Sunnah traditions regardless of political administration."
  },
  {
    id: 33,
    narrator: "Riwayat hai: Abu Salama se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Abu Salama, from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Rakaton Ke Baad Uthna", text: "Pehli do rakaton ke baad jab Abu Hurairah teesri rakat ke liye uthte toh buland aawaz se 'Allahu Akbar' kehte the." }
    ],
    englishBullets: [
      { label: "Rising from First Tashahhud", text: "Upon rising for the third rak'ah following the first Tashahhud, Abu Hurairah proclaimed Takbir aloud." }
    ],
    summaryHinglish: "Qa'ada-e-oola se teesri rakat ke liye uthte waqt Takbeer kehna sunnat hai.",
    summaryEnglish: "Saying Takbir when rising for the third rak'ah after the middle sitting is an authentic Sunnah."
  },
  {
    id: 34,
    narrator: "Riwayat hai: Suhail se, unke walid aur Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Suhail, from his father, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is sanad se bhi Abu Hurairah ka Takbeerat ke sath namaz ada karna aur Nabi (ﷺ) se mushabihat ka bayan hai." }
    ],
    englishBullets: [
      { label: "Confirmation of Postures", text: "Corroborated by Suhail's father, detailing the comprehensive conformity of Abu Hurairah's prayer to the Prophet (ﷺ)." }
    ],
    summaryHinglish: "Imam ko chahiye ke woh aawaz se takbeer kahe taake muqtadiyon ko harkat ka ilm ho.",
    summaryEnglish: "The Imam must articulate Takbirs audibly to guide the congregation smoothly through prayer phases."
  },
  {
    id: 35,
    narrator: "Riwayat hai: Mutarrif ibn Abdullah se:",
    narratorEnglish: "Narrated by Mutarrif ibn Abdullah:",
    hinglishBullets: [
      { label: "Sayyidina Ali (رضي الله عنه) Ke Peeche Namaz", text: "Main aur Sayyidina Imran ibn Husain ne Basra mein Sayyidina Ali ibn Abi Talib ke peeche namaz padhi. Unhone har jhukte aur uth-te waqt 'Allahu Akbar' kaha." },
      { label: "Imran ibn Husain Ka Jazba", text: "Namaz ke baad Imran ibn Husain ne mera haath pakad kar farmaya: 'Unhone (Ali ne) aaj humein Muhammad (ﷺ) ki namaz yaad dila di!' ya farmaya: 'Unhone humein theek wahi namaz padhai jo Rasoolullah (ﷺ) padhaya karte the!'" }
    ],
    englishBullets: [
      { label: "Praying Behind Ali ibn Abi Talib", text: "I and Imran ibn Husain prayed behind Ali ibn Abi Talib. Ali uttered Takbir at every lowering and raising." },
      { label: "Imran's Joyful Testimony", text: "After the prayer, Imran grasped my hand and exclaimed: 'He has reminded us today of the prayer of Muhammad (ﷺ)!' or 'He led us in the exact prayer of the Messenger of Allah!'" }
    ],
    summaryHinglish: "Sayyidina Ali (رضي الله عنه) ki namaz ne khilafat ke daur mein sunnat-e-nabawi ki asaliyat ko zindah kiya aur sahaba ne is par shukr ada kiya.",
    summaryEnglish: "Ali's faithful leadership revived the exact pristine prayer of the Prophet (ﷺ), eliciting deep admiration from senior Companions."
  },
  {
    id: 36,
    narrator: "Riwayat hai: Sayyidina Ubadah ibn As-Samit (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ubadah ibn As-Samit (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Al-Fatiha Ka Qata'ee Wujoob", text: "Rasoolullah (ﷺ) ne irshad farmaya: 'Us shakhs ki koi namaz nahi jisne Surah Al-Fatiha (Fatihat-ul-Kitab) nahi padhi!'" }
    ],
    englishBullets: [
      { label: "Absolute Obligation of Al-Fatiha", text: "The Messenger of Allah (ﷺ) declared: 'There is no prayer for the one who does not recite the Opening of the Book (Surah Al-Fatiha)!'" }
    ],
    summaryHinglish: "Surah Al-Fatiha namaz ka azeem tareen rukan hai, iske baghair farz ya nafl koi namaz mukammal nahi hoti.",
    summaryEnglish: "Surah Al-Fatiha is the indispensable pillar of prayer; no prayer is valid without its recitation."
  },
  {
    id: 37,
    narrator: "Riwayat hai: Sayyidina Ubadah ibn As-Samit (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ubadah ibn As-Samit (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Fatiha Aur Us Se Zyaada", text: "Nabi Kareem (ﷺ) ne farmaya: 'Us shakhs ki namaz nahi jo Surah Fatiha aur uske sath kuch aur (surah) na padhe.'" }
    ],
    englishBullets: [
      { label: "Al-Fatiha and Additional Verses", text: "The Prophet (ﷺ) ruled: 'He who does not recite Surah Al-Fatiha and something additional has not prayed.'" }
    ],
    summaryHinglish: "Surah Fatiha ke baad kisi doosri surah ka milana pehli do rakaton mein sunnat-e-muakkadah hai.",
    summaryEnglish: "Combining an additional portion of the Qur'an with Surah Al-Fatiha in the first two rak'ahs is an established Sunnah."
  },
  {
    id: 38,
    narrator: "Riwayat hai: Mahmud ibn Ar-Rabi' (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Mahmud ibn Ar-Rabi' (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mahmud Ka Bayan", text: "Mahmud ibn Ar-Rabi' (jinke chehre par bachpan mein Nabi ﷺ ne dol se paani ki kulli farmai thi) ne Ubadah ibn As-Samit se yeh hadith naqal farmai ke Fatiha ke baghair namaz nahi." }
    ],
    englishBullets: [
      { label: "Historic Recollection", text: "Mahmud ibn Ar-Rabi' (upon whose face the Prophet ﷺ spat water playfully from a bucket in his youth) transmitted Ubadah's hadith regarding Al-Fatiha." }
    ],
    summaryHinglish: "Sahaba ke bachpan ke yaadein aur riwayaat hadith ke naqabil-e-tardeed saboot hain.",
    summaryEnglish: "Childhood memories of Companions preserve intimate snapshots of Prophetic benevolence alongside decisive rulings."
  },
  {
    id: 39,
    narrator: "Riwayat hai: Ma'mar se, Az-Zuhri, Mahmud ibn Ar-Rabi' aur Ubadah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ma'mar, from Az-Zuhri, via Mahmud ibn Ar-Rabi' and Ubadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Surah Fatiha ke laazmi hone ka farman marwi hai." }
    ],
    englishBullets: [
      { label: "Chain Corroboration", text: "Reaffirms the indispensability of reciting Surah Al-Fatiha across all categories of prayers." }
    ],
    summaryHinglish: "Umm-ul-Quran har momin ki namaz ki rooh hai.",
    summaryEnglish: "The 'Mother of the Qur'an' is the vibrant soul of every believer's daily communion with Allah."
  },
  {
    id: 40,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Ka Naaqis (Khidaj) Hona", text: "Rasoolullah (ﷺ) ne farmaya: 'Jisne aisi namaz padhi jisme Surah Al-Fatiha (Umm-ul-Quran) na padhi ho, toh uski namaz naaqis hai, naaqis hai, naaqis hai — mukammal nahi hai!'" },
      { label: "Imam Ke Peeche Kya Karein?", text: "Abu Hurairah se pucha gaya: 'Hum imam ke peeche hote hain toh kya karein?' Unhone farmaya: 'Ise apne dil mein (aahista) padho!'" },
      { label: "Hadith Qudsi (Namaz Ki Taqseem)", text: "Nabi (ﷺ) ne farmaya: Allah Ta'ala farmata hai: 'Maine namaz ko Apne aur Apne bande ke darmiyan aadhi aadhi taqseem kiya hai: Jab banda kehta hai 'Alhamdu lillahi Rabbil Aalameen', Allah farmata hai: Mere bande ne Meri hamd bayan ki...'" }
    ],
    englishBullets: [
      { label: "Deficient Without Fatiha", text: "The Prophet (ﷺ) declared: 'Whoever offers a prayer without reciting Umm al-Qur'an (Al-Fatiha), his prayer is defective, defective, defective—incomplete!'" },
      { label: "Reciting Behind the Imam", text: "Asked about praying behind an Imam, Abu Hurairah advised: 'Recite it silently within yourself!'" },
      { label: "Hadith Qudsi: Divided Between Allah and Servant", text: "The Prophet (ﷺ) said: Allah declares: 'I have divided the prayer between Myself and My servant into two halves; when he says All praise is due to Allah, Allah responds: My servant has praised Me...'" }
    ],
    summaryHinglish: "Surah Al-Fatiha banda aur Parwardigaar ke darmiyan aamne-saamne ka haseen mukalma hai; iske har lafz par Allah Ta'ala seedha jawab ata farmata hai.",
    summaryEnglish: "Surah Al-Fatiha is an intimate bilateral dialogue where Allah directly answers and honors each verse recited by His servant."
  },
  {
    id: 41,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bande Ki Dua Ka Jawab", text: "Hadith Qudsi mein aage hai: Jab banda 'Iyyaka na'budu wa iyyaka nasta'een' kehta hai, Allah farmata hai: 'Yeh Mere aur Mere bande ke darmiyan hai, aur Mere bande ke liye woh hai jo usne maanga!'" }
    ],
    englishBullets: [
      { label: "Divine Acceptance of Request", text: "The Hadith Qudsi continues: When the servant recites 'You alone we worship and You alone we ask for help', Allah responds: 'This is between Me and My servant, and My servant shall have what he asked!'" }
    ],
    summaryHinglish: "Surah Fatiha mein hidayat ki dua maangte hi Allah ki taraf se qubooliyat ka parwana jari hota hai.",
    summaryEnglish: "The supplication for guidance in Al-Fatiha receives an immediate Divine pledge of fulfillment."
  },
  {
    id: 42,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Ka Na-Mukammal Hona", text: "Is riwayat mein bhi 'Khidaj' (na-mukammal/adhuri) ka lafz teen baar dohraya gaya hai jisme Fatiha na padhi gayi ho." }
    ],
    englishBullets: [
      { label: "Incomplete Prayer", text: "Affirms with triple emphasis that any prayer lacking Surah Al-Fatiha is legally flawed and incomplete." }
    ],
    summaryHinglish: "Fatiha ke baghair namaz ki sehat mumkin nahi.",
    summaryEnglish: "Recitation of Surah Al-Fatiha is fundamentally indispensable to ritual validity."
  },
  {
    id: 43,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fatiha Aur Zaid Surah", text: "Rasoolullah (ﷺ) ne farmaya: 'Har namaz mein qira'at ki jaye; jo Nabi (ﷺ) ne humein sunayi humne tumhe sunayi, aur jo chupke padhi humne chupke padhi. Agar tum sirf Umm-ul-Quran par iktifa karo toh kaafi hai, aur agar izafa karo toh behtar hai.'" }
    ],
    englishBullets: [
      { label: "Fatiha Suffices, More is Better", text: "The Messenger of Allah (ﷺ) said: 'In every prayer there is recitation. What he made audible to us we make audible to you, and what he recited quietly we recite quietly. If you recite only Umm al-Qur'an it suffices, but if you add more, it is better.'" }
    ],
    summaryHinglish: "Sirf Surah Fatiha padhna namaz ke jawaaz ke liye kaafi hai, aur doosri surah milana fazeelat o sunnat hai.",
    summaryEnglish: "Reciting Al-Fatiha alone fulfills the baseline requirement of prayer, while adding further verses secures greater reward."
  },
  {
    id: 44,
    narrator: "Riwayat hai: Ata ibn Abi Rabah se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ata ibn Abi Rabah, from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ata Ka Sawaal", text: "Maine Abu Hurairah se pucha: 'Kya sirf Surah Fatiha kaafi hai?' Unhone farmaya: 'Haan, agar tum is se zyada na padho tab bhi tumhari namaz ho jayegi, lekin zyada padhna behtar hai.'" }
    ],
    englishBullets: [
      { label: "Ata's Questioning", text: "Ata asked Abu Hurairah if Fatiha alone sufficed. He replied: 'Yes, if you add nothing more your prayer is valid, but adding is superior.'" }
    ],
    summaryHinglish: "Fiqh-e-sahaba aasaani aur fazeelat dono ka darwaza khula rakhti hai.",
    summaryEnglish: "The jurisprudence of the Companions balances fundamental sufficiency with supererogatory excellence."
  },
  {
    id: 45,
    narrator: "Riwayat hai: Ata ibn Abi Rabah se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ata ibn Abi Rabah, from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Is sanad se bhi wahi wazahat naqal hui hai ke Fatiha buniyadi farz hai aur mazeed tilawat afzal hai." }
    ],
    englishBullets: [
      { label: "Corroborated Sufficiency", text: "Reaffirms the principle that Al-Fatiha establishes validity while supplementary recitation yields greater virtue." }
    ],
    summaryHinglish: "Deen mein shariat ke maratib (farz o sunnat) ko samajhna zaroori hai.",
    summaryEnglish: "Distinguishing between mandatory prerequisites and virtuous enhancements clarifies Islamic worship."
  },
  {
    id: 46,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid Mein Galat Namaz Padhne Wala (Al-Musi' fi Salatih)", text: "Ek shakhs masjid mein aaya aur namaz padhi, phir Nabi (ﷺ) ko salam kiya. Aap (ﷺ) ne farmaya: 'Wapas jao aur dobara namaz padho, kyunki tumne namaz nahi padhi!' Teen baar aisa hua." },
      { label: "Nabi (ﷺ) Ka Sikhaya Hua Tareeqa", text: "Us shakhs ne arz kiya: 'Us Zaat ki qasam Jisne Aapko haq ke sath bheja, mujhe is se behtar nahi aati, Aap mujhe sikhayein!' Nabi (ﷺ) ne farmaya: 'Jab namaz ke liye khade ho toh Takbeer kaho, phir Quran mein se jo aasan ho padho, phir ruku karo yahan tak ke itminan se ruku mein thehro, phir seedhe khade ho kar itminan pao, phir itminan se sajdah karo, phir baith kar itminan hasil karo, phir doosra sajdah itminan se karo; poori namaz mein yahi karo.'" }
    ],
    englishBullets: [
      { label: "The Man Who Prayed Badly", text: "A man entered the mosque, prayed hastily, and greeted the Prophet (ﷺ). The Prophet responded: 'Return and pray, for you have not prayed!' This occurred three times." },
      { label: "Prophetic Masterclass on Prayer", text: "The man pleaded: 'By Him Who sent you with truth, I know no better, teach me!' The Prophet (ﷺ) instructed: 'When you stand for prayer, utter Takbir, recite what is easy for you of the Qur'an, then bow until you are tranquil in ruku, rise until you stand erect with composure, then prostrate until you are tranquil in sujud, sit until peaceful, and prostrate again with composure; do this in all your prayers.'" }
    ],
    summaryHinglish: "Hadees-e-Musi' fi Salatih namaz ka sabse azeem qanoon hai: Tuma'neenat (itminan o sukoon se arkaan ada karna) farz hai, jaldbazi mein padhi gayi namaz baatil hoti hai.",
    summaryEnglish: "The Hadith of the poorly praying man establishes tranquility (Ta'deel al-Arkan) as an indispensable condition; rushed prayer is completely invalid."
  },
  {
    id: 47,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Wudu Ka Hukm Pehle", text: "Is riwayat mein Nabi (ﷺ) ne namaz sikhane se pehle farmaya: 'Jab namaz ka irada karo toh pehle kamil wudu karo, phir Qibla rukh ho kar Takbeer kaho.'" }
    ],
    englishBullets: [
      { label: "Perfecting Wudu First", text: "This narration adds the preliminary instruction: 'When you intend to pray, first perform ablution thoroughly, then face the Qibla and utter Takbir.'" }
    ],
    summaryHinglish: "Mukammal wudu aur Istiqbal-e-Qibla namaz ki qubooliyat ki pehli shart hain.",
    summaryEnglish: "Thorough ritual purification and facing the Qibla are foundational prerequisites for valid prayer."
  },
  {
    id: 48,
    narrator: "Riwayat hai: Sayyidina Imran ibn Husain (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Imran ibn Husain (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Ke Peeche Buland Qira'at", text: "Rasoolullah (ﷺ) ne Zohar ya Asr ki namaz padhai. Ek shakhs ne peeche zor se Surah Al-A'la (Sabbihisma Rabbikal A'la) padhna shuru kar diya." },
      { label: "Nabi (ﷺ) Ki Tanbeeh", text: "Namaz ke baad Aap (ﷺ) ne farmaya: 'Tum mein se kisne yeh surah padhi?' Us shakhs ne arz kiya: 'Maine, ya Rasoolullah!' Aap (ﷺ) ne farmaya: 'Maine mehsoos kiya ke koi mere sath qira'at mein jhagad raha hai (meri qira'at mein khalal daal raha hai)!'" }
    ],
    englishBullets: [
      { label: "Loud Recitation Behind the Imam", text: "The Messenger of Allah (ﷺ) led Dhuhr or Asr prayer, during which a man recited Surah Al-A'la audibly behind him." },
      { label: "Prophetic Reproof", text: "After finishing, the Prophet (ﷺ) asked who had recited. The man identified himself, and the Prophet remarked: 'I felt that someone was contending with me in my recitation!'" }
    ],
    summaryHinglish: "Imam ke peeche muqtadi ko zor se qira'at karne ki sakht mumanat hai taake imam aur doosre namaziyon ki tawajjoh mein khalal na pade.",
    summaryEnglish: "Followers are strictly forbidden from reciting audibly behind the Imam to prevent distracting the leader and fellow worshippers."
  },
  {
    id: 49,
    narrator: "Riwayat hai: Sayyidina Imran ibn Husain (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Imran ibn Husain (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Ki Tarteeb", text: "Nabi Kareem (ﷺ) ne namaz mein khamoshi aur adab se sunne ka hukm diya aur qira'at mein taqaza-e-sukoon samjhaya." }
    ],
    englishBullets: [
      { label: "Reverent Silence", text: "The Prophet (ﷺ) enjoined silent discipline during congregational prayers to safeguard collective harmony." }
    ],
    summaryHinglish: "Jama'at ki namaz mein nizam aur khamoshi hi ibadat ka husn hai.",
    summaryEnglish: "Orderliness, discipline, and serene silence constitute the spiritual dignity of congregational worship."
  },
  {
    id: 50,
    narrator: "Riwayat hai: Qatadah se, Zurarah aur Sayyidina Imran ibn Husain (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Qatadah, from Zurarah, via Sayyidina Imran ibn Husain (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Zohar ki namaz mein buland qira'at par Nabi (ﷺ) ke aitraz ki tasdeeq marwi hai." }
    ],
    englishBullets: [
      { label: "Corroborated Reproof", text: "Transmitted via another reliable line confirming the Prophet's gentle censure of audible recitation behind the leader." }
    ],
    summaryHinglish: "Sahaba ne Nabi (ﷺ) ke irshad ke baad foran apni ghalti ki islaah farmai.",
    summaryEnglish: "The Companions immediately reformed their conduct upon receiving prophetic instruction."
  }
];

let out = `// Sahih Muslim Book 4: Part 1 (Hadiths 1 to 50)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b4Part1Curated = {\n`;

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

fs.writeFileSync('scripts/curated-b4-part1.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b4-part1.mjs for 50 hadiths!');
