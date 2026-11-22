import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b6_all_src`);
  return found;
}

const part6Data = {
  316: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Ek Tehai Quran Sunane Ka Farman", text: "Rasoolullah (ﷺ) ne farmaya: 'Jama ho jao, kyunke main tumhare samne ek tehai (1/3) Quran padhne laga hoon!' Chunanche log jama ho gaye. Nabi Kareem (ﷺ) bahar tashreef laye aur Surah Ikhlas {قُلْ هُوَ اللَّهُ أَحَدٌ} padh kar wapas ghar tashreef le gaye." },
      { label: "Sahaba Ka Ta'ajjub Aur Wazahat", text: "Sahaba ne aapas mein kaha ke shayad aasman se koi wahi aa gayi hai. Phir Aap bahar tashreef laye aur farmaya: 'Maine tum se kaha tha ke main tum par ek tehai Quran padhunga; suno! Yeh Surah ek tehai Quran ke barabar ajar o sawab rakhti hai!'" }
    ],
    summaryMessage: "Surah Ikhlas pure tauheed ka khulasa hai jiska ajar poore Quran ke ek tehai hisse ke barabar hai.",
    summaryMessageEnglish: "Surah Al-Ikhlas crystallizes pure monotheism, rewarded equivalently to reciting an entire third of the Holy Quran."
  },
  317: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Surah Ikhlas Ka Ajar", text: "Huzoor (ﷺ) ne farmaya ke main tumhare samne ek tehai quran padhunga, phir Aapne {قُلْ هُوَ اللَّهُ أَحَدٌ} ki tilawat farmai." }
    ],
    summaryMessage: "Tauheed-e-khalis ka iqrar insaan ko azeem ajar aur Allah ki qurbat ata karta hai.",
    summaryMessageEnglish: "Affirming unadulterated divine oneness grants immense spiritual reward and brings the believer close to Allah."
  },
  318: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Har Rakat Ke Aakhir Mein Surah Ikhlas", text: "Rasoolullah (ﷺ) ne ek lashkar par ek sahabi ko ameer muqarrar farmaya; woh jab bhi apne sathiyon ko namaz padhate to har qira'at ka ikhtitam {قُلْ هُوَ اللَّهُ أَحَدٌ} par karte the. Wapsi par sathiyon ne Nabi (ﷺ) se zikr kiya." },
      { label: "Sifat-e-Rahman Se Muhabbat", text: "Aapne farmaya: 'Unse poocho woh aisa kyun karte the?' Unhone arz kiya: 'Kyunke is surah mein Rahman ki sift-e-khas ka bayan hai, aur main ise padhna be-hadd mehboob rakhta hoon!' Rasoolullah (ﷺ) ne farmaya: 'Unhe khabar de do ke Allah Ta'ala bhi unse muhabbat farmata hai!'" }
    ],
    summaryMessage: "Surah Ikhlas se muhabbat aur uski tilawat insaan ko Allah Ta'ala ki khas muhabbat aur Jannat ka mustahiq bana deti hai.",
    summaryMessageEnglish: "Cherishing Surah Al-Ikhlas because it describes the Merciful earns the ultimate celestial accolade: the boundless love of Allah."
  },
  319: {
    hinglishNarrator: "Riwayat hai: Sayyidina Uqba bin Aamir (رضي الله عنه) se:",
    bullets: [
      { label: "Be-Misaal Aayaat Ka Nuzool", text: "Rasoolullah (ﷺ) ne farmaya: 'Kya tumne nahi dekha ke aaj raat mujh par aisi be-misaal aayatein nazil hui hain jin jaisi pehle kabhi nahi dekhi gayeen?! Woh {قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ} (Surah Falaq) aur {قُلْ أَعُوذُ بِرَبِّ النَّاسِ} (Surah Nas) hain!'" }
    ],
    summaryMessage: "Mu'awwidhatayn (Surah Falaq aur Nas) hasad, jadu, aaseb aur shaitan ke waswason se bachne ke liye be-nazeer azeem hisar hain.",
    summaryMessageEnglish: "Surah Al-Falaq and Surah An-Nas represent unrivaled divine shields protecting humanity from witchcraft, jealousy, and whispers."
  },
  320: {
    hinglishNarrator: "Riwayat hai: Sayyidina Uqba bin Aamir (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Mu'awwidhatayn Ki Fazilat", text: "Nabi Kareem (ﷺ) ne farmaya ke mujh par aisi suratein utari gayi hain jinki nazeer aur misaal kainat mein nahi milti." }
    ],
    summaryMessage: "Panaah maangne ke liye in dono suraton se behtar koi kalam nahi hai.",
    summaryMessageEnglish: "Seeking divine asylum through the two protective chapters surpasses all other forms of spiritual refuge."
  },
  321: {
    hinglishNarrator: "Riwayat hai: Sayyidina Uqba bin Aamir se teesri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi Mu'awwidhatayn ke azeem fazaail ka wahi bayan riwayat kiya gaya hai." }
    ],
    summaryMessage: "Subah o shaam aur har namaz ke baad Surah Falaq aur Nas padhna masnoon hifazat hai.",
    summaryMessageEnglish: "Reciting the two protective surahs after prayers and morning and evening forms a perpetual spiritual armor."
  },
  322: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim apne walid Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Sirf Do Shakhson Par Rashk (Ghibtah)", text: "Rasoolullah (ﷺ) ne farmaya: '{لاَ حَسَدَ إِلاَّ فِي اثْنَتَيْنِ} (Rashk yaani ghibtah sirf do shakhson par jaiz hai: 1. Ek woh shakhs jise Allah ne Quran ki daulat di aur woh raat din uske sath qiyam karta hai; 2. Aur doosra woh shakhs jise Allah ne maal diya aur woh raat din use nek kaamon mein kharch karta hai).'" }
    ],
    summaryMessage: "Hasad (jalan) haram hai, magar rashk (ghibtah/kash mujhe bhi aisi taufeeq mile) sirf quran ke aalim aur sakhi par jaiz o pasandida hai.",
    summaryMessageEnglish: "Constructive aspiration (Ghibtah) is permissible only toward two: one blessed with Quran who prays it day and night, and a generous spender in Allah's cause."
  },
  323: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Misl Bayan", text: "Unhone Nabi (ﷺ) se wahi marwi farmaya ke Quran ki tilawat karne wale aur raah-e-khuda mein kharch karne wale hi dunya ke asal khush-naseeb hain." }
    ],
    summaryMessage: "Asal daulat Quran aur ilm hai jise aakhirat ke ajar ke liye istemal kiya jaye.",
    summaryMessageEnglish: "True enduring wealth consists of divine knowledge and sacred wealth deployed selflessly for eternal salvation."
  },
  324: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Hikmat Aur Faisla Karne Wala", text: "Rasoolullah (ﷺ) ne farmaya: 'Rashk sirf do shakhson par hai: Ek woh jise Allah ne maal diya aur use haq ke raste mein lutane ki taqat di; aur doosra woh jise Allah ne hikmat o ilm ata kiya aur woh uske mutabiq faisle karta hai aur logon ko uski taleem deta hai!'" }
    ],
    summaryMessage: "Hikmat-e-deen seekhna, us par amal karna aur logon ko sikhana dunya ki sabse aala rif'at hai.",
    summaryMessageEnglish: "Possessing divine wisdom, adjudicating by it, and teaching it to others elevates the soul to the pinnacle of worldly and eternal nobility."
  },
  325: {
    hinglishNarrator: "Riwayat hai: Sayyidina Aamir bin Wathila (رضي الله عنه) se:",
    bullets: [
      { label: "Usfan Mein Umar (رضي الله عنه) Ki Mulaqat", text: "Nafi' bin Abdul Harith ne Usfan ke maqam par Sayyidina Umar bin al-Khattab se mulaqat ki; Sayyidina Umar ne unhe Makkah ka governor muqarrar kiya tha. Umar ne poocha: 'Makkah walon par kisko apna naib chhod kar aaye ho?' Unhone kaha: 'Ibn Abza ko.' Umar ne poocha: 'Ibn Abza kaun hai?' Farmaya: 'Hamare azaad karda ghulamon (Mawla) mein se ek shakhs!'" },
      { label: "Quran Ki Wajah Se Bulandi", text: "Sayyidina Umar ne ta'ajjub se farmaya: 'Tumne ahl-e-Makkah par ek ghulam ko hakim bana diya?!' Nafi' ne arz kiya: 'Ameerul Momineen! Woh Allah ki kitaab ka bada aalim (qari/hafiz) hai aur meeras ke ahkaam ka maahir hai!' Sayyidina Umar ne farmaya: 'Beshak tumhare Nabi (ﷺ) ne farmaya tha: {إِنَّ اللَّهَ يَرْفَعُ بِهَذَا الْكِتَابِ أَقْوَامًا وَيَضَعُ بِهِ آخَرِينَ} (Beshak Allah Ta'ala is Quran ki wajah se qoumon ko sar-bulandi ata farmata hai aur is se door rehne walon ko zaleel o ruswa kar deta hai!).'" }
    ],
    summaryMessage: "Islam mein nasab aur rang-o-nasl ki koi qadar nahi; Quran aur shari ilm ghulam ko bhi azeem qoumon ka sardar aur imam bana deta hai.",
    summaryMessageEnglish: "Islam disregards pedigree and race; mastery of the Quran elevates a former slave to govern the most honorable sanctuaries on earth."
  },
  326: {
    hinglishNarrator: "Riwayat hai: Sayyidina Aamir bin Wathila se Zuhri ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi Sayyidina Umar ka Ibn Abza ke quran-dani par fakhr karna aur nabi-e-akram ka irshad-e-girami riwayat hua hai." }
    ],
    summaryMessage: "Jo qoumein Quran ko apna dastoor banati hain Allah unhe azeem urooj bakhshta hai.",
    summaryMessageEnglish: "Societies that anchor their constitution in the Holy Quran are granted divine elevation, dignity, and enduring leadership."
  },
  327: {
    hinglishNarrator: "Riwayat hai: Ameerul Momineen Sayyidina Umar bin al-Khattab (رضي الله عنه) se:",
    bullets: [
      { label: "Hisham Bin Hakeem Ki Qira'at Par Giraft", text: "Maine Hisham bin Hakeem ko Surah Al-Furqan aise lahje mein padhte suna jisme maine nabi se nahi seekha tha. Main namaz hi mein un par toot padne laga, magar sabr kiya; salam ke baad unki chaadar gale mein lapet kar nabi ki khidmat mein laya aur arz kiya: 'Ya Rasoolallah! Maine ise mukhtalif tareeqe se padhte suna hai!'" },
      { label: "Saat (7) Ahruf Ka Bayan", text: "Rasoolullah (ﷺ) ne farmaya: 'Umar! Ise chhodo. Hisham, padho!' Unhone padha to farmaya: 'Isi tarah nazil hua hai.' Phir farmaya: 'Umar, tum padho!' Maine padha to farmaya: 'Isi tarah nazil hua hai. Beshak yeh Quran saat ahruf (mukhtalif lahjon aur qira'aton) par nazil hua hai, pas jo tumhare liye aasan ho use padho!'" }
    ],
    summaryMessage: "Quran Majeed mukhtalif arab qabail ki zubani aasaani ke liye saat ahruf par nazil hua taake har qabila bila dushwari kalaam-e-ilahi samajh sake.",
    summaryMessageEnglish: "The Quran was revealed in seven distinct modes (Ahruf) to accommodate dialectical ease across Arabic tribes without altering divine meaning."
  },
  328: {
    hinglishNarrator: "Riwayat hai: Sayyidina Umar bin al-Khattab (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi Hisham bin Hakeem ke sath waqia aur saat ahruf par Quran ke nazil hone ka bayan marwi hua hai." }
    ],
    summaryMessage: "Deen-e-Islam mein rehmat aur aasaani ki gunjaish har marhale par maujood hai.",
    summaryMessageEnglish: "Divine mercy facilitates human limitations, embedding legal easements and vocal breadth directly into scriptural revelation."
  },
  329: {
    hinglishNarrator: "Riwayat hai: Sayyidina Umar se Zuhri ke zariye:",
    bullets: [
      { label: "Sanad Ki Ta'eed", text: "Zuhri ne wahi azeem hadith riwayat farmai ke Quran saat ahruf par nazil hua hai." }
    ],
    summaryMessage: "Sahaba-e-kiram ka Quran ke har lafz par gheyrat-mandana pehra unke kamil imaan ka saboot tha.",
    summaryMessageEnglish: "The Companions' passionate vigilance over scriptural pronunciation demonstrated their supreme jealousy for scriptural integrity."
  },
  330: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Jibreel (عليه السلام) Se Izafe Ki Darkhwast", text: "Rasoolullah (ﷺ) ne farmaya: 'Hazrat Jibreel ne mujhe pehle ek harf par Quran padhaya. Maine unse mazeed maang ki aur main musalsal badhane ki darkhwast karta raha aur woh badhate rahe yahan tak ke silsila saat ahruf (7 modes) par pohach kar mukammal hua!'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ne apni ummat ki aasaani aur bhalai ke liye barah-e-raast Hazrat Jibreel ke zariye saat ahruf ki manzoori karwayi.",
    summaryMessageEnglish: "The Prophet's persistent petitioning of Gabriel for dialectical easements reflected his boundless pastoral care for the Ummah."
  },
  331: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas se Zuhri ke zariye:",
    bullets: [
      { label: "Misl Hadith", text: "Is sanad mein bhi Nabi (ﷺ) ka Jibreel (عليه السلام) se aasaani talab karne ka waqia naqal kiya gaya hai." }
    ],
    summaryMessage: "Saat ahruf ummat ke liye azeem rehmat aur teer-ba-hadaf aasaani hain.",
    summaryMessageEnglish: "The seven modes granted immense communal relief, harmonizing diverse regional tribes into one unified faith."
  },
  332: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se:",
    bullets: [
      { label: "Masjid Mein Qira'aton Ka Ikhtelaf", text: "Masjid mein do admiyon ne aakar mukhtalif qira'at padhi. Main dono ko nabi ke samne laya. Aapne dono ki qira'at ko durust qarar diya to mere dil mein Jahiliyyat se badh kar shubha aane laga!" },
      { label: "Seene Par Hath Aur Aabdeeda Shafa'at", text: "Nabi (ﷺ) ne mere seene par hath mara to main pasine se tar ho gaya goya main Allah ko dekh raha hoon! Aapne farmaya: 'Ubayy! Allah ne pehle ek harf par nazil kiya, maine darkhwast ki meri ummat par aasaani farma; phir aakhir mein saat ahruf par nazil hua aur mujhe teen duayein ata kee gayeen. Maine do duayein mang leen: Ae Allah meri ummat ko bakhsh de! Aur teesri dua maine Qayamat ke din ke liye bacha kar rakhi hai jis din saari makhlooq meri shafa'at ki mohtaaj hogi, yahan tak ke Sayyidina Ibrahim bhi!'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ne Qayamat ke azeem tareen din ke liye apni khas mustajaab dua ko mehfooz rakha hai taake har gunahgar ummati ki shafa'at farma sakein.",
    summaryMessageEnglish: "The Prophet (ﷺ) reserved his ultimate guaranteed supplication for the Day of Reckoning to intercede for his entire Ummah, when all creation will seek his aid."
  },
  333: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Waqia", text: "Is riwayat mein bhi Ubayy bin Ka'b ke seene par hath marne aur shafa'at-e-kubra ki basharat ka bayan hua hai." }
    ],
    summaryMessage: "Shafa'at-e-Mustafa (ﷺ) ahl-e-imaan ke liye azeem tareen umeed aur roohani sahara hai.",
    summaryMessageEnglish: "The grand intercession of the Prophet (ﷺ) represents the paramount spiritual hope for all believers on the Day of Judgment."
  },
  334: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se:",
    bullets: [
      { label: "Banu Ghifar Ke Hauz Par Nuzool", text: "Rasoolullah (ﷺ) Banu Ghifar ke hauz ke pas the jab Hazrat Jibreel aaye aur kaha: 'Allah hukm deta hai ke apni ummat ko ek harf par padhayein.' Aapne farmaya: 'Main Allah se uski maafi aur maghfirat chahta hoon, meri ummat iski taqat nahi rakhti!' Yahan tak ke chauthi martaba aakar farmaya ke saat ahruf par padhayein." }
    ],
    summaryMessage: "Nabi (ﷺ) ne ummat ki kamzori aur arabi lahjon ke farq ko dekh kar Allah se aasaani ki iltija farmai thi.",
    summaryMessageEnglish: "Deeply mindful of human frailty, the Prophet (ﷺ) repeatedly pleaded for divine ease to accommodate all regional accents."
  },
  335: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b se Shu'bah ke zariye:",
    bullets: [
      { label: "Misl Bayan", text: "Shu'bah ne wahi riwayat naqal ki ke Banu Ghifar ke talaab par saat ahruf ki manzoori hui thi." }
    ],
    summaryMessage: "Shariat-e-Islamiya mein mushaqqat ko door karna aur aasaani peda karna maqsood-e-asli hai.",
    summaryMessageEnglish: "Lifting spiritual and cognitive hardship is an intrinsic foundational objective of divine Islamic law."
  },
  336: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Wa'il (رحمة الله عليه) se:",
    bullets: [
      { label: "Nahik Bin Sinan Ka Dawa", text: "Nahik bin Sinan ne Sayyidina Abdullah bin Mas'ud se kaha: 'Maine raat ko ek hi rakat mein poora Mufassal (chhoti suratein) padh liya!' Sayyidina Ibn Mas'ud ne narazi se farmaya: 'Kya shayeri ki tarah jaldi jaldi ratte ki tarah padh dala?!'" },
      { label: "Tartil Aur Nazaa'ir Ka Bayan", text: "'Aise log aayenge jo Quran padhenge magar woh unke halaq se niche nahi utrega; balke Quran jab dil mein utar jaye aur wahan raseekh ho jaye tab faida deta hai! Rasoolullah (ﷺ) to ek rakat mein do milti-julti suratein (Nazaa'ir) thehar thehar kar padhte the; 10 rakaton mein 20 suratein ada farmate the!'" }
    ],
    summaryMessage: "Quran ko shayeri ki tarah tezi se daudana makrooh hai; thehar thehar kar samajh kar padhna aur do do suratein mila kar tartil se ada karna sunnat hai.",
    summaryMessageEnglish: "Rattling off Quranic chapters hastily like trivial poetry is firmly censured; deliberate measured recitation (Tartil) that penetrates the heart reflects the Sunnah."
  },
  337: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Wa'il se doosri sanad se:",
    bullets: [
      { label: "Alqama Ki Maujoodgi", text: "Alqama unke pas aaye to unhone Ibn Mas'ud ki naseehat ka zikr kiya ke quran samajh kar padha jaye." }
    ],
    summaryMessage: "Quran-e-Majeed hidayat ki kitab hai jiska asal maqsad faham aur tadabbur hai.",
    summaryMessageEnglish: "The Holy Quran is a manual of guidance intended primarily for thoughtful reflection and conscious contemplation."
  },
  338: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Wa'il se A'mash ke zariye:",
    bullets: [
      { label: "Bees (20) Suraton Ka Joda", text: "Sayyidina Ibn Mas'ud ne farmaya: 'Main khoob janta hoon ke Rasoolullah (ﷺ) kin do do suraton ko mila kar ek rakat mein padhte the; Mufassal ki bees suratein theen jinhe Aap 10 rakaton mein ada farmate the.'" }
    ],
    summaryMessage: "Namaz mein ek rakat ke andar do suraton ko mila kar padhna bilkul jaiz aur sunnat se sabit hai.",
    summaryMessageEnglish: "Combining two thematic chapters within a single unit of prayer is an authentic prophetic practice attested by Ibn Mas'ud."
  },
  339: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Wa'il (رحمة الله عليه) se:",
    bullets: [
      { label: "Fajr Ke Baad Mulaqat", text: "Hum Fajr ke baad Ibn Mas'ud ke ghar gaye to unki bandi ne aane ki ijazat di; woh zikr mein mashghool the aur unhone tilawat ke adaab par roshni daali." }
    ],
    summaryMessage: "Fajr ke baad se tulu-e-aftab tak ka waqt zikr aur tasbih ke liye nihayat qeemti hai.",
    summaryMessageEnglish: "The interval between dawn and sunrise is supremely precious for private remembrance and quiet adoration."
  },
  340: {
    hinglishNarrator: "Riwayat hai: Sayyidina Shaqiq se doosri sanad se:",
    bullets: [
      { label: "Banu Bajeela Ka Shakhs", text: "Nahik bin Sinan ne poora Mufassal ek rakat mein padhne ka dawa kiya to Ibn Mas'ud ne use shayeri ki tarah bhagane se mana farmaya." }
    ],
    summaryMessage: "Tilawat mein raftar ke bajaye khushoo aur lafzon ke adaab ka lihaaz rakhna laazim hai.",
    summaryMessageEnglish: "Quality of recitation, spiritual awe, and clear diction far outrank sheer numerical velocity in reading scripture."
  },
  341: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Wa'il se chauthi sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi wahi bayan hai ke Quran seene mein utarna chahiye na ke sirf zaban par daudna chahiye." }
    ],
    summaryMessage: "Kalaam-e-Pak ka asar kirdar aur aamaal par zahir hona imaan ka thosa saboot hai.",
    summaryMessageEnglish: "Transforming personal conduct and morality provides the ultimate empirical proof that the Quran has taken root in the heart."
  },
  342: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Ishaq (رحمة الله عليه) se:",
    bullets: [
      { label: "Aswad Bin Yazeed Se Qira'at Ka Sawal", text: "Maine dekha ek shakhs ne masjid mein Aswad bin Yazeed se poocha ke {فَهَلْ مِنْ مُدَّكِرٍ} ko 'Dal' se padhein ya 'Zal' se? Unhone farmaya: 'Dal se padho! Kyunke maine Ibn Mas'ud se daryaft kiya tha to unhone farmaya ke nabi ne unhe Dal {مُدَّكِرٍ} se padhaya tha.'" }
    ],
    summaryMessage: "Quran ke huroof aur aeraab ki hifazat nabi ke talaffuz ke mutabiq karna farz hai.",
    summaryMessageEnglish: "Preserving the precise phonetic enunciation of every Quranic letter conforms directly to the Prophet's spoken instruction."
  },
  343: {
    hinglishNarrator: "Riwayat hai: Sayyidina Aswad se Ibn Mas'ud ke hawale se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Talaffuz", text: "Sayyidina Abdullah bin Mas'ud ne farmaya ke Rasoolullah (ﷺ) ne mujhe yeh aayat {مُدَّكِرٍ} Dal ke sath hi padhai thi." }
    ],
    summaryMessage: "Sanad ki zanjeer nabi ke mubarak labon tak ja kar milti hai.",
    summaryMessageEnglish: "The unbroken chains of Tajweed link the modern reader directly to the blessed lips of the Messenger of Allah (ﷺ)."
  },
  344: {
    hinglishNarrator: "Riwayat hai: Sayyidina Alqama (رحمة الله عليه) se:",
    bullets: [
      { label: "Shaam Mein Abu Darda' (رضي الله عنه) Se Mulaqat", text: "Hum Shaam (Syria) gaye to Sayyidina Abu Darda' ne poocha: 'Tum mein se koi Abdullah bin Mas'ud ki qira'at janta hai?' Maine kaha: 'Main janta hoon.' Unhone poocha: 'Surah Al-Layl mein Ibn Mas'ud kaise padhte the?' Maine kaha: '{وَاللَّيْلِ إِذَا يَغْشَى وَالنَّهَارِ إِذَا تَجَلَّى وَالذَّكَرِ وَالأُنْثَى} (bina 'wa ma khalaqa' ke).'" },
      { label: "Abu Darda' Ki Gawahi", text: "Sayyidina Abu Darda' ne qasam kha kar farmaya: 'Khuda ki qasam, Rasoolullah (ﷺ) ne mere munh mein bhi barah-e-raast isi tarah padhaya tha! Lekin yeh Shaam wale chahte hain ke main {وَمَا خَلَقَ} padhoon, aur main unki baat nahi manunga!'" }
    ],
    summaryMessage: "Sahaba-e-kiram nabi-e-akram se seekhi hui har qira'at aur har lafz par marte dam tak qayam rehte the.",
    summaryMessageEnglish: "The Companions steadfastly guarded the alternate readings personally imparted to them by the Prophet (ﷺ) across far-flung lands."
  },
  345: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibrahim se Alqama ke hawale se:",
    bullets: [
      { label: "Dimashq Ki Masjid Ka Manzar", text: "Alqama Dimashq (Damascus) ki jame masjid mein gaye aur Abu Darda' ke halqa-e-ilm mein baith kar is qira'at ki tasdeeq farmai." }
    ],
    summaryMessage: "Mukhtalif shehron ke Sahaba aur Tabieen ka aapas mein ilm ka tabadla sunnat ko zinda rakhta tha.",
    summaryMessageEnglish: "Scholarly exchanges between Iraqi and Syrian authorities solidified mutual consensus on authentic prophetic recitations."
  },
  346: {
    hinglishNarrator: "Riwayat hai: Sayyidina Alqama se doosri sanad se:",
    bullets: [
      { label: "Kufa Ka Qari", text: "Abu Darda' ne poocha kahan se ho? Kaha Kufa se. Farmaya kya tum Ibn Mas'ud ki qira'at yaad rakhte ho? Unhone wahi aayat padh kar sunai." }
    ],
    summaryMessage: "Kufa ahl-e-quran aur ahl-e-ilm ka azeem markaz tha jahan Ibn Mas'ud ke talaba ne quran ki hifazat ki.",
    summaryMessageEnglish: "Kufa flourished as a paramount center of Quranic scholarship, nurtured by the premier students of Abdullah bin Mas'ud."
  },
  347: {
    hinglishNarrator: "Riwayat hai: Sayyidina Alqama se teesri sanad se:",
    bullets: [
      { label: "Sanad Ki Riwayat", text: "Is sanad mein bhi Surah Al-Layl ke alfaz ki sehat par Abu Darda' aur Ibn Mas'ud ka ittefaq bayan hua hai." }
    ],
    summaryMessage: "Riwayat ki quwwat qira'at ke mustanad hone ka saboot hai.",
    summaryMessageEnglish: "The unimpeachable reliability of these transmissions confirms the profound integrity of classical Quranic traditions."
  },
  348: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Auqaat-e-Mamnoo'ah", text: "Rasoolullah (ﷺ) ne Asr ki namaz ke baad suraj ghuroob hone tak, aur Subah (Fajr) ki namaz ke baad suraj tulu hone tak namaz padhne se sakhti se mana farmaya hai." }
    ],
    summaryMessage: "Fajr ke baad suraj nikalne tak aur Asr ke baad suraj doobne tak nafl namaz padhna mamnoo' aur makrooh-e-tahreemi hai.",
    summaryMessageEnglish: "Offering supererogatory prayers is strictly prohibited after the dawn prayer until sunrise, and after the afternoon prayer until sunset."
  },
  349: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Mutaddid Sahaba Ki Gawahi", text: "Maine Rasoolullah (ﷺ) ke mutaddid as-haab se yeh baat suni hai jinme sabse zyada mehboob Sayyidina Umar bin al-Khattab hain ke Nabi Kareem (ﷺ) ne Fajr ke baad tulu tak aur Asr ke baad ghuroob tak namaz se mana farmaya hai." }
    ],
    summaryMessage: "Sahaba-e-kiram ka is baat par ijma tha ke Fajr aur Asr ke baad nafl namaz nahi padhi ja sakti.",
    summaryMessageEnglish: "The Companions unanimously confirmed the prophetic prohibition against voluntary units following dawn and afternoon prayers."
  },
  350: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se Qatada ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi Sayyidina Umar aur deegar sahaba ke hawale se mumani'at ka zikr naqal kiya gaya hai." }
    ],
    summaryMessage: "Shariat ke muqarrar karda auqaat ki pabandi bandagi ka asal imtiyaz hai.",
    summaryMessageEnglish: "Adhering to divinely demarcated prayer times manifests pure submission to the Sovereign Lawgiver."
  },
  351: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    bullets: [
      { label: "Wazeh Farman", text: "Rasoolullah (ﷺ) ne farmaya: '{لاَ صَلاَةَ بَعْدَ صَلاَةِ الْعَصْرِ حَتَّى تَغْرُبَ الشَّمْسُ وَلاَ صَلاَةَ بَعْدَ صَلاَةِ الْفَجْرِ حَتَّى تَطْلُعَ الشَّمْسُ} (Asr ke baad koi namaz nahi yahan tak ke suraj ghuroob ho jaye, aur Fajr ke baad koi namaz nahi yahan tak ke suraj tulu ho jaye).'" }
    ],
    summaryMessage: "In do auqaat mein nafl namaz na padhna khud shariat ka hukm hai jiska maqsad mushrikeen ki mushabahat se bachna hai.",
    summaryMessageEnglish: "Abstaining from prayer during these intervals avoids imitating solar worshippers while honoring divine boundaries."
  },
  352: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Suraj Nikalte Aur Doobte Waqt Ka Qasd", text: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se koi shakhs suraj nikalte waqt ya suraj doobte waqt qasdan namaz padhne ka irada na kare!'" }
    ],
    summaryMessage: "Tulu aur ghuroob ke ain waqt namaz padhna sakht mana hai kyunke yeh aaftaab-paraston ka waqt-e-ibadat hai.",
    summaryMessageEnglish: "Deliberately scheduling prayer at the precise moments of sunrise or sunset is strictly forbidden to eradicate all pagan solar associations."
  },
  353: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Shaitan Ke Do Seeng (Horns)", text: "Huzoor (ﷺ) ne farmaya: 'Suraj nikalte aur doobte waqt namaz ka qasd na karo; kyunke suraj shaitan ke do seengon ke darmiyan se tulu hota hai (yaani shaitan us waqt uske samne hota hai aur mushrik use sajda karte hain).'" }
    ],
    summaryMessage: "Islam ne tauheed ki hifazat ke liye har us lamhe mein sajda karne se rok diya jahan mushrikeen aag ya suraj ko poojte the.",
    summaryMessageEnglish: "Islam erected strict barriers against polytheism by barring prostrations at exact astral transitions associated with pagan idolatry."
  },
  354: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se teesri sanad se:",
    bullets: [
      { label: "Kinara Namudar Hone Ka Waqt", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab suraj ka kinara nikalne lage to namaz rok do yahan tak ke poora nikal aaye; aur jab kinara doobne lage to namaz rok do yahan tak ke poora ghuroob ho jaye!'" }
    ],
    summaryMessage: "Suraj ki qurs poori tarah buland ya poori tarah ghuroob hone tak intezar karna wajib hai.",
    summaryMessageEnglish: "Worshippers must wait until the solar disc has completely cleared the horizon before resuming any prayer."
  },
  355: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Basra al-Ghifari (رضي الله عنه) se:",
    bullets: [
      { label: "Mukhammas Mein Asr Ki Namaz", text: "Rasoolullah (ﷺ) ne Mukhammas ke maqam par hamein Asr padhai aur farmaya: 'Yeh namaz tum se pehli ummaton par bhi pesh ki gayi thi magar unhone ise zaya kar diya. Jo iski hifazat karega use dohra ajar milega; aur iske baad koi namaz nahi yahan tak ke Shahid (shaam ka sitara) chamak uthe!'" }
    ],
    summaryMessage: "Namaz-e-Asr (Salat-ul-Wusta) ki pabandi par dohra ajar hai; pehli ummaton ne isme kotahi karke khusran uthaya tha.",
    summaryMessageEnglish: "The middle prayer (Asr) yields double reward for vigilant preservation, correcting the tragic negligence of previous dispensations."
  },
  356: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Basra al-Ghifari se doosri sanad se:",
    bullets: [
      { label: "Misl Hadith", text: "Is sanad mein bhi Asr ki hifazat aur dohre ajar ki basharat marwi hui hai." }
    ],
    summaryMessage: "Salat-ul-Asr ki hifazat azaab se najaat aur Jannat mein dakhile ki zameen hai.",
    summaryMessageEnglish: "Safeguarding the Asr prayer protects against divine wrath while securing entry into heavenly bliss."
  },
  357: {
    hinglishNarrator: "Riwayat hai: Sayyidina Uqba bin Aamir (رضي الله عنه) se:",
    bullets: [
      { label: "Teen Auqaat-e-Mamnoo'ah", text: "Unhone farmaya: 'Teen auqaat aise hain jin mein Rasoolullah (ﷺ) ne hamein namaz padhne aur apne murdon ko dafan karne se mana farmaya hai: 1. Jab suraj nikal raha ho yahan tak ke buland ho jaye; 2. Jab theek do-pehar ka waqt ho yahan tak ke dhal jaye (istewa-e-shams); 3. Aur jab suraj doobne lage yahan tak ke poora ghuroob ho jaye!'" }
    ],
    summaryMessage: "Yeh teen auqaat (tulu-e-aftab, zawal/nisf-un-nahar, aur ghuroob-e-aftab) aise hain jinme farz, wajid ya janaza padhna sakht mana hai.",
    summaryMessageEnglish: "Three specific temporal intervals are totally barred from prayer and burials: exact sunrise, the solar meridian zenith, and active sunset."
  },
  358: {
    hinglishNarrator: "Riwayat hai: Sayyidina Amr bin Abasah al-Sulami (رضي الله عنه) se:",
    bullets: [
      { label: "Jahiliyyat Mein Haq Ki Talash", text: "Main zamana-e-jahiliyyat hi mein yeh samajhta tha ke log gumraahi par hain aur buthon ki koi auqat nahi. Mujhe khabar mili ke Makkah mein ek shakhs ne nubuwwat ka dawa kiya hai. Main chupte chupate Makkah pahuche aur Nabi (ﷺ) se mulaqat ki." },
      { label: "Nabi (ﷺ) Se Suwal O Jawab", text: "Maine poocha: 'Aap kya hain?' Farmaya: 'Main Nabi hoon.' Maine poocha: 'Nabi kya hota hai?' Farmaya: 'Mujhe Allah ne bheja hai.' Maine poocha: 'Kis paigham ke sath?' Farmaya: 'Rishtedaari jodne, buthon ko todne, aur Allah ki akele ibadat karne ke sath jisme koi shareek na ho!' Maine fauran imaan qabool kiya." },
      { label: "Auqaat-e-Namaz Aur Wudu Ki Fazilat", text: "Nabi (ﷺ) ne mujhe Madinah aane ke baad namaz ki taleem di: 'Fajr padho, phir suraj buland hone tak namaz se ruko; phir zawal tak namaz padho kyunke yeh mashhoodah hai; phir do-pehar ko ruko kyunke Jahannum dahkaayi jati hai; phir zawal ke baad Asr tak padho; phir ghuroob tak ruko. Aur jab wudu karo to munh, hath aur paon dhone se tamam gunah paani ke qatron ke sath jhad jate hain yahan tak ke insaan us din ki tarah paak ho jata hai jis din uski maa ne use jana tha!'" }
    ],
    summaryMessage: "Sayyidina Amr bin Abasah ka azeem waqia-e-islam, shariat ke auqaat-e-namaz ki tafseel, aur kamil wudu se gunahon ki kamil maghfirat ka be-nazeer bayan.",
    summaryMessageEnglish: "The magnificent conversion of Amr bin Abasah lays out the complete architectural framework of prayer timings, prohibitions, and ablution's miraculous cleansing of all sin."
  },
  359: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Umar (رضي الله عنه) Ke Faham Ki Wazahath", text: "Sayyidatuna Aisha ne farmaya ke Sayyidina Umar ko is mas'ale mein shubha hua tha; Rasoolullah (ﷺ) ne Asr ke baad mutlaq namaz se mana nahi kiya tha balke suraj ke ghuroob hone ke ain waqt qasdan namaz padhne se mana kiya tha. Aur Huzoor (ﷺ) ne khud mere ghar mein Asr ke baad do rakat kabhi tark nahi farmai!" }
    ],
    summaryMessage: "Asr ke baad nabi ki do rakat khas thi jo Zohar ki chooti hui sunnaton ki qaza ke taur par shuru hui theen aur nabi ne un par mudawamat farmai.",
    summaryMessageEnglish: "Lady Aisha clarifies that the Prophet's two rak'ahs after Asr originated as missed Dhuhr Sunnahs, sustained by him privately at home."
  },
  360: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Suraj Doobne Ka Qasd Na Karo", text: "Nabi Kareem (ﷺ) ne Asr ke baad do rakat hamesha padheen, magar logon ko farmaya ke suraj doobne ke waqt namaz padhne ki aadat na banao." }
    ],
    summaryMessage: "Nabi ke khas a'maal aur ummat ke aam ahkaam ke darmiyan farq ko samajhna zaroori hai.",
    summaryMessageEnglish: "Discerning between exclusive prophetic devotional habits and broad communal prohibitions is crucial in Islamic jurisprudence."
  },
  361: {
    hinglishNarrator: "Riwayat hai: Sayyidina Kuraib se Sayyidina Ibn Abbas aur Sayyidatuna Umm Salamah ke hawale se:",
    bullets: [
      { label: "Asr Ke Baad Do Rakat Ki Haqeeqat", text: "Ibn Abbas aur Miswar ne Kuraib ko Sayyidatuna Aisha ke pas bheja kyunke Umar logon ko Asr ke baad marte the. Aisha ne unhe Sayyidatuna Umm Salamah ke pas bheja. Umm Salamah ne farmaya: 'Maine nabi ko padhte dekha to daryaft kiya. Aapne farmaya: Ae Abu Umayyah ki beti! Qabila Abd al-Qais ke wafad ne aakar mujhe Zohar ke baad ki do sunnaton se mashghool kar diya tha; pas yeh wahi do rakat hain jinhe maine ab Asr ke baad ada kiya hai!''" }
    ],
    summaryMessage: "Agar Zohar ki sunnatein kisi uzr ki wajah se chhoot jayein to unhe Asr ke farz ke baad qaza ke taur par padhna jaiz hai.",
    summaryMessageEnglish: "If regular Dhuhr Sunnahs are accidentally omitted due to urgent communal engagements, offering their makeup after Asr is legitimate."
  },
  362: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Salama se Sayyidatuna Aisha ke hawale se:",
    bullets: [
      { label: "Amal Par Isbat", text: "Nabi Kareem (ﷺ) jab koi nafl namaz ada farmate to use hamesha sabit aur jari rakhte the, isliye Aapne un do rakaton ko barqarar rakha." }
    ],
    summaryMessage: "Nabi (ﷺ) ka khas tareeqa tha ke jab koi amal shuru farmate to use hamesha ada farmate the.",
    summaryMessageEnglish: "It was the noble habit of the Prophet (ﷺ) that once he inaugurated an act of worship, he maintained it perpetually."
  },
  363: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se teesri sanad se:",
    bullets: [
      { label: "Ghar Mein Do Rakat", text: "Nabi (ﷺ) ne mere ghar mein Asr ke baad do rakat padhna kabhi tark nahi farmaya." }
    ],
    summaryMessage: "Aapka yeh amal ghar ke andar khalwat mein tha, masjid mein aam logon ke samne nahi.",
    summaryMessageEnglish: "This private devotion took place inside the home rather than publicly in the mosque to avert confusion."
  },
  364: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se chauthi sanad se:",
    bullets: [
      { label: "Do Namazein Jo Kabhi Na Chhodi", text: "Unhone farmaya: 'Do namazein aisi hain jinhe Rasoolullah (ﷺ) ne mere ghar mein chhupe ya khule kabhi nahi chhoda: 1. Fajr se pehle do rakat sunnat, aur 2. Asr ke baad do rakat!'" }
    ],
    summaryMessage: "Sayyidatuna Aisha ne nabi-e-paak ke gharelu shab-o-roz ko kamil amanat ke sath ummat tak pahunchaya.",
    summaryMessageEnglish: "Lady Aisha faithfully transmitted the intimate domestic devotions of the Prophet (ﷺ) with flawless integrity."
  },
  365: {
    hinglishNarrator: "Riwayat hai: Sayyidina Aswad aur Sayyidina Masruq (رحمة الله عليهما) se:",
    bullets: [
      { label: "Do Tabieen Ki Gawahi", text: "Dono ne gawahi di ke Sayyidatuna Aisha ne farmaya ke koi din aisa na guzra jab nabi mere pas tashreef laye hon aur unhone Asr ke baad do rakat na padhi hon." }
    ],
    summaryMessage: "Tabieen-e-izaam ne Sahaba se deen ki rooh ko pukhta sanadon ke sath hasil kiya.",
    summaryMessageEnglish: "Distinguished Successors received the foundational spirit of prophetic practice through pristine eyewitness testimonies."
  },
  366: {
    hinglishNarrator: "Riwayat hai: Sayyidina Mukhtar bin Fulful se Sayyidina Anas bin Malik ke hawale se:",
    bullets: [
      { label: "Maghrib Se Pehle Do Rakat Nafl", text: "Maine Anas se poocha kya Asr ke baad nafl padhein? Unhone farmaya ke Umar Asr ke baad namaz par sakhti karte the; lekin hum Rasoolullah (ﷺ) ke zamane mein Maghrib ki azaan ke baad aur farz se pehle do rakat nafl padha karte the. Maine poocha: 'Kya nabi ne padhi theen?' Unhone farmaya: 'Aap hamein padhte dekhte the, na hukm dete the aur na mana farmate the (taqreeri sunnat)!'" }
    ],
    summaryMessage: "Maghrib ki farz namaz se pehle do rakat halki nafl padhna mustahab aur jaiz hai, jis par nabi ne iqrar farmaya.",
    summaryMessageEnglish: "Praying two brief voluntary units prior to the obligatory Maghrib prayer is a permissible and affirmed prophetic tradition."
  },
  367: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Sutoonon Ki Taraf Lapakna", text: "Unhone bayan kiya: 'Jab hum Madinah Munawwarah mein the to jaise hi mu'adhdhin Maghrib ki azaan kehta, Sahaba-e-kiram masjid ke sutoonon ki taraf lapak kar do rakat nafl shuru kar dete the; yahan tak ke koi musafir masjid mein dakhil hota to yeh samajhta ke farz jamat ho chuki hai, is wajah se ke log kasrat se do rakat padh rahe hote the!'" }
    ],
    summaryMessage: "Sahaba ka Maghrib ki azaan ke baad do rakat padhne ka aam ma'mool tha jo iske mustahab hone ki wazeh daleel hai.",
    summaryMessageEnglish: "The Companions routinely rushed to the pillars to pray two rak'ahs after the Maghrib call, demonstrating its widespread practice."
  },
  368: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mughaffal (رضي الله عنه) se:",
    bullets: [
      { label: "Har Do Azaano Ke Darmiyan Namaz", text: "Rasoolullah (ﷺ) ne teen martaba farmaya: '{بَيْنَ كُلِّ أَذَانَيْنِ صَلاَةٌ} (Har do azaano yaani azaan aur iqamat ke darmiyan ek namaz hai).' Aur teesri ya chauthi martaba farmaya: '{لِمَنْ شَاءَ} (Us shakhs ke liye jo padhna chahe).'" }
    ],
    summaryMessage: "Azaan aur iqamat ke darmiyani waqt mein nafl namaz padhna mustahab hai, taham yeh ikhtiyari hai kisi par lazmi bojh nahi.",
    summaryMessageEnglish: "Offering voluntary units between every call to prayer and its Iqamah is recommended, qualified with 'for whoever wills' to preserve ease."
  },
  369: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mughaffal (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Chauthi Martaba Ikhtiyar", text: "Nabi Kareem (ﷺ) ne farmaya ke har azaan aur iqamat ke darmiyan namaz hai, aur chauthi martaba farmaya: 'Uske liye jo chahe.'" }
    ],
    summaryMessage: "Shariat mein nafl a'maal ko farz ka darja dene se bachaya gaya hai taake bando par tangi na ho.",
    summaryMessageEnglish: "Clarifying that optional prayers remain voluntary prevents supererogatory devotions from turning into rigid impositions."
  },
  370: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim apne walid Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Salat al-Khawf (Dushman Ke Khauf Ki Namaz)", text: "Rasoolullah (ﷺ) ne dushman ke muqable mein Salat al-Khawf padhai: Ek giroh ne Aapke sath ek rakat padhi jabke doosra giroh dushman ke samne dhaal ban kar khada raha; phir pehla giroh piche chala gaya aur doosra giroh aaya, Aapne unhe ek rakat padhai; phir dono girohon ne apni apni ek ek rakat akele mukammal kar li." }
    ],
    summaryMessage: "Jung aur shaded khauf ke aalam mein bhi namaz maaf nahi hoti; shariat ne Salat al-Khawf ka nizam muqarrar karke dushman se hifazat aur ibadat dono ko jodh diya.",
    summaryMessageEnglish: "Even amidst active military combat, prayer is never abandoned; Salat al-Khawf structures tactical rotations to balance vigilance with divine worship."
  },
  371: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim bin Abdullah se Flih ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi Sayyidina Ibn Umar ke hawale se Salat al-Khawf ka wahi tareeqa naqal hua hai." }
    ],
    summaryMessage: "Namaz momin ka sabse bada hathyar hai jo jung ke maidan mein bhi quwwat-e-imani bakhshta hai.",
    summaryMessageEnglish: "Prayer serves as the believer's supreme armor, infusing courage and spiritual resolve upon the perilous battlefield."
  },
  372: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Ghazwa-e-Najd Mein Namaz", text: "Humne Najd ki taraf ghazwa (Dhat al-Riqa') mein nabi ke sath namaz-e-khauf ada ki; safon ko baant kar baari baari dushman ke samne pehra diya aur namaz poori ki." }
    ],
    summaryMessage: "Sahaba ne nabi ke sath jungon mein namaz-e-khauf ke mukhtalif tareeqon par amal kiya.",
    summaryMessageEnglish: "The Companions executed diverse tactical variations of the Fear Prayer alongside the Prophet (ﷺ) across military campaigns."
  },
  373: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Do Safon Ka Tareeqa", text: "Humne Rasoolullah (ﷺ) ke sath namaz-e-khauf padhi. Dushman hamare aur qiblah ke darmiyan tha. Huzoor (ﷺ) ne sabko sath takbeer kehlayi aur sabne ruku kiya; lekin jab sajde mein gaye to sirf pehli saf ne sajda kiya aur doosri saf khadi ho kar dushman par nigah rakhti rahi; phir jab pehli saf uthi to doosri saf ne sajda kiya!" }
    ],
    summaryMessage: "Jab dushman qiblah ki taraf ho to tamam log ruku sath karte hain aur sajde baari baari ada karte hain taake hifazat bani rahe.",
    summaryMessageEnglish: "When the adversary faces the Qiblah direction, both ranks bow together while alternating prostrations to maintain uninterrupted visual guard."
  },
  374: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Qabila Juhaynah Se Ma'arka", text: "Humne Qabila Juhaynah ke sath jung ki. Zohar ke baad kuffar ne socha ke Asr ke waqt yeh sab namaz mein honge to hum achanak hamla kar denge! Allah ne Hazrat Jibreel ko bhej kar Asr mein Salat al-Khawf ka tareeqa nazil farma diya aur kuffar ka mansooba khak mein mila diya!" }
    ],
    summaryMessage: "Allah Ta'ala ne wahi ke zariye kuffar ki saazishon ko be-naqab kiya aur mominon ko ba-hifazat namaz ada karne ka nizam bakhsha.",
    summaryMessageEnglish: "Divine revelation thwarted enemy ambushes by descending with the Fear Prayer, shielding Muslim ranks while completing their worship."
  },
  375: {
    hinglishNarrator: "Riwayat hai: Sayyidina Sahl bin Abi Hathmah (رضي الله عنه) se:",
    bullets: [
      { label: "Dhat ar-Riqa' Ki Mashhoor Salat al-Khawf", text: "Nabi (ﷺ) ne ek giroh ko ek rakat padhai aur doosra dushman ke samne raha; nabi khade rahe aur pehle giroh ne apni doosri rakat khud mukammal karke salam phera aur dushman ke samne chale gaye; phir doosra giroh aaya, nabi ne unhe apni doosri rakat padhai aur tashahhud mein baithe rahe; unhone apni doosri rakat mukammal ki aur nabi ne unke sath salam phera!" }
    ],
    summaryMessage: "Imam ke dono girohon ko barabar hissa dene aur quran ki aayat ke mutabiq hifazat ke sath namaz mukammal karne ka yeh mashhoor tareeqa hai.",
    summaryMessageEnglish: "This celebrated form accommodates both military contingents fairly, allowing each group to complete units behind the Imam while maintaining tactical defense."
  },
  376: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salih bin Khawwat (رحمة الله عليه) se:",
    bullets: [
      { label: "Ghazwa-e-Dhat ar-Riqa' Ka Bayan", text: "Unhone wahi mashhoor aur motabar tareeqa riwayat kiya jisme dono giroh bakhubi baari baari hissa lete hain." }
    ],
    summaryMessage: "Fiqh-e-Islami mein yeh tareeqa Imam Shafi'i aur jumhoor ahl-e-ilm ke nazdeek sabse pasandida hai.",
    summaryMessageEnglish: "This variant of the Fear Prayer is celebrated among classical jurists as a pinnacle of tactical and devotional elegance."
  },
  377: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهma) se:",
    bullets: [
      { label: "Dhat ar-Riqa' Mein Darakht Aur Talwar Ka Mojaza", text: "Nabi (ﷺ) ek ghane darakht ke niche aaram farma rahe the aur talwar darakht par latki thi. Ek mushrik (Ghawrath bin al-Harith) aaya aur usne nabi ki talwar kheench li aur kaha: 'Ab tumhe mujhse kaun bachayega?!' Nabi (ﷺ) ne be-khauf hokar farmaya: '{اللَّهُ} (Allah!)' Yeh sunte hi talwar uske hath se chhoot kar gir gayi! Nabi ne talwar uthai aur farmaya: 'Ab tujhe mujhse kaun bachayega?!' Woh maafi mangne laga aur nabi ne use azaad farma diya!" },
      { label: "Namaz-e-Khauf Ki Adaigi", text: "Phir Nabi (ﷺ) ne wahan namaz-e-khauf padhai: Do rakat ek giroh ke sath aur do rakat doosre giroh ke sath; pas nabi ki char rakat huween aur sahaba ki do do rakat huween." }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ka be-misaal tawakkul aur dushman par rehmat o darguzar ka azeem mojaza, aur char rakat padh kar dono girohon ko do do rakat namaz padhana.",
    summaryMessageEnglish: "The miraculous encounter where 'Allah!' caused the assassin's drawn sword to drop highlights supreme prophetic trust and mercy, sealed by leading the Fear Prayer."
  },
  378: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Salama bin Abdur Rahman se Sayyidina Jabir (رضي الله عنه) ke hawale se:",
    bullets: [
      { label: "Nabi (ﷺ) Ki Char Rakat Aur Sahaba Ki Do Do", text: "Rasoolullah (ﷺ) ne Dhat ar-Riqa' ke din dushman ke khauf ki namaz padhai; pehle giroh ko do rakat padha kar salam phera, phir doosre giroh ko do rakat padha kar salam phera; pas Huzoor (ﷺ) ki char rakat huween aur dono girohon ki do do rakat mukammal huween." }
    ],
    summaryMessage: "Imam ke liye nafl aur muqtadiyon ke liye farz namaz hona jaiz hai; aur jung ke aalam mein bhi namaz ka ehtimam deen-e-Islam ki azmat ki daleel hai.",
    summaryMessageEnglish: "The Imam offering four units while leading two separate groups for two units each demonstrates theological breadth, cementing devotion even in the shadow of war."
  }
};

const curatedPart6 = [];

for (let id = 316; id <= 378; id++) {
  const h = getH(id);
  const c = part6Data[id];
  if (!c) throw new Error(`Missing curation for Hadith ${id}`);

  let hinglishHtml = `<p><strong>${c.hinglishNarrator}</strong></p><ul>`;
  for (const b of c.bullets) {
    hinglishHtml += `<li><strong>${b.label}:</strong> "${b.text}"</li>`;
  }
  hinglishHtml += `</ul>`;

  curatedPart6.push({
    id: h.id,
    chapterNum: h.chapterNum,
    globalNum: h.globalNum,
    arabicText: h.ara,
    englishText: h.eng,
    hinglishText: hinglishHtml,
    summaryMessage: c.summaryMessage,
    summaryMessageEnglish: c.summaryMessageEnglish,
    reference: { book: 6, hadith: h.id },
    inBookRef: { book: 6, hadith: h.id }
  });
}

const fileContent = `// Curated Hadiths 316 to 378 for Sahih Muslim Book 6
export const curatedPart6 = ${JSON.stringify(curatedPart6, null, 2)};
`;

fs.writeFileSync('scripts/curated-b6-part6.mjs', fileContent, 'utf8');
console.log('Successfully generated scripts/curated-b6-part6.mjs with', curatedPart6.length, 'hadiths!');
