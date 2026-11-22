import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

// Helper to get source hadith
function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b5_all_src`);
  return found;
}

// Map of curated data for Hadiths 241 to 300
const part5Data = {
  241: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Jahannam Ki Faryad", text: "Rasoolullah (ﷺ) ne farmaya ke Aag ne apne Rab ke samne shikayat ki aur kaha: 'Aye mere Rab! Mere ek hisse ne doosre hisse ko kha liya hai.'" },
      { label: "Do Saans Ki Ijazat", text: "Chunache Allah Ta'ala ne use do saans lene ki ijazat ata farmai: ek saans sardi ke mausam mein aur doosri saans garmi ke mausam mein." },
      { label: "Shadeed Mausam Ka Asar", text: "Isi bina par jo intehai shadeed garmi tum mehsoos karte ho aur jo intehai shadeed sardi (zamhareer) tum mehsoos karte ho, yeh usi aag ke saans lene ka asar hai." }
    ],
    summaryMessage: "Mausam ki intehai shiddat jahannam ki aag ke asraat mein se hai, jo momin ko aakhirat ke azaab ki yaad dilati hai aur nek a'maal par ubharti hai.",
    summaryMessageEnglish: "The extremes of seasonal heat and cold are remnants of Hellfire's breaths, serving as a visceral worldly reminder of the eternal consequences of the Hereafter."
  },
  242: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Shiddat-e-Gharmi Mein Takhfeef", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab garmi shadeed ho jaye to Zohar ki namaz ko thanda karke (dhoop dhalne aur garmi ki tezi tootne par) ada karo.'" },
      { label: "Garmi Ki Shiddat Ka Sabab", text: "Kyunke dhoop ki shadeed garmi jahannam ke josh (aur bhadakne) ka asar hoti hai." }
    ],
    summaryMessage: "Deen-e-Islam mein aasani aur khushoo ko muqaddam rakha gaya hai; intehai dhoop mein thodi der thehar kar namaz padhna mustahab hai taake zehan aasaish ke sath ibadat mein lage.",
    summaryMessageEnglish: "Islam prioritizes tranquility and presence of heart in prayer; delaying noon prayer slightly during scorching heat ensures worshippers can pray with devotion without physical distress."
  },
  243: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Doosri Sanad Se Riwayat", text: "Unhone Nabi Kareem (ﷺ) se isi tarah riwayat kiya ke Aag ne apne Rab se arzi pesh ki: 'Aye mere Rab, mere ba'az ajza ne ba'az ko nigal liya hai.'" },
      { label: "Dono Saanso Ki Tafseel", text: "To Allah ne use sardi mein ek saans aur garmi mein ek saans ki ijazat di, jis se shadeed thand aur shadeed garmi ke mausam numayan hote hain." }
    ],
    summaryMessage: "Tabiyaati mausam aur qudrati taghayyurat Allah Ta'ala ke taqdeer aur aalam-e-barzakh ke nizamat ke taabe hain.",
    summaryMessageEnglish: "Climatic realities and natural extremes operate under divine decree and reflect unseen metaphysical realities designed to awaken human consciousness."
  },
  244: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Samurah (رضي الله عنه) se:",
    bullets: [
      { label: "Zohar Ka Ma'mool", text: "Rasoolullah (ﷺ) Zohar ki namaz us waqt ada farmate the jab sooraj dhal jata (zawaal ho jata) tha." },
      { label: "Awwal Waqt Ki Pabandi", text: "Mo'tadil dino mein Nabi (ﷺ) baghair ta'kheer ke zawaal ke foran baad namaz parha karte the." }
    ],
    summaryMessage: "Aam dino mein zawaal-e-aftab ke foran baad Zohar ki namaz awwal waqt par ada karna Rasoolullah (ﷺ) ka mustaqil tareeqa-e-mubarak tha.",
    summaryMessageEnglish: "Under normal conditions, offering the Dhuhr prayer promptly as soon as the sun declines from its zenith reflects the exemplary practice of the Messenger of Allah (ﷺ)."
  },
  245: {
    hinglishNarrator: "Riwayat hai: Sayyidina Khabbab bin al-Aratt (رضي الله عنه) se:",
    bullets: [
      { label: "Tapte Ret Ki Shikayat", text: "Unhone farmaya: 'Humne Rasoolullah (ﷺ) se tapte hue ret aur pathro par Peshani aur Hatheliyan rakh kar namaz padhne ki takleef ki shikayat ki.'" },
      { label: "Nabi (ﷺ) Ka Faislah", text: "Lekin Huzoor (ﷺ) ne hamari shikayat par us waqt Mazeed ta'kheer ki ijazat na di (kyunke Zohar ka muqarrara waqt fa'ut hone ka andesha tha)." }
    ],
    summaryMessage: "Ibadat mein aane wali aam qudrati mushaqqato par sabr karna azeem ajar ka sabab hai, jab tak ke rukhsaat ki shar'i hadood mein dakhil na ho.",
    summaryMessageEnglish: "Patience through physical discomforts encountered in sincere worship earns immense divine reward within established boundaries of the sacred law."
  },
  246: {
    hinglishNarrator: "Riwayat hai: Sayyidina Khabbab (رضي الله عنه) se ek aur sanad se:",
    bullets: [
      { label: "Garmi Ki Shikayat", text: "Unhone bayan kiya ke hum Rasoolullah (ﷺ) ki bargah mein hazir hue aur shadeed dhoop aur zameen ki garmi ki shikayat ki, magar Aap (ﷺ) ne use qabool na farmaya (yani namaz ko uske waqt se bahar nikalne ki ijazat na di)." }
    ],
    summaryMessage: "Farz namaz ke awqaat ki hifazat kisi bhi jismooni takleef par muqaddam hai, aur farz ibadat ko uske waqt par ada karna fariza hai.",
    summaryMessageEnglish: "Guarding prescribed prayer timings takes precedence over transient personal hardships, upholding obedience to foundational obligations."
  },
  247: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Tapte Farsh Par Sajdah", text: "Unhone farmaya: 'Hum Rasoolullah (ﷺ) ke sath shadeed garmi mein namaz padhte the, to jab hum mein se koi shakhs zameen par apni peshani jamane ki taqat na rakhta...'" },
      { label: "Kapde Ka Sahara", text: "'...To wo apne kapde (chadar ya aasteen) ko zameen par bichha kar usi par sajdah kar leta tha.'" }
    ],
    summaryMessage: "Namaz mein shadeed garmi ya tapte hue farsh par chadar ya kapde ka hissa bichha kar sajdah karna bila-karahat jaiz hai.",
    summaryMessageEnglish: "Placing a fold of one's clean garment beneath the forehead during prostration to protect against burning ground heat is completely permissible."
  },
  248: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Asr Ka Awwal Waqt", text: "Rasoolullah (ﷺ) Asr ki namaz us waqt ada farmate the jab sooraj buland aur chamakdaar (safed) hota tha." },
      { label: "Quba Ka Safar", text: "Phir namaz se farigh hokar koi shakhs Awaali (Madinah ke buland ilaaqon) ki taraf jata aur wahan pahunch jata, jabke sooraj abhi bhi buland hota tha." }
    ],
    summaryMessage: "Asr ki namaz ko uske ibtedai waqt mein ada karna sunnat-e-muakkadah hai, jab dhoop zard na hui ho balki chamakdaar aur roshan ho.",
    summaryMessageEnglish: "Offering the Asr prayer at the earliest onset of its time while the sunlight remains bright and white is an emphasized prophetic practice."
  },
  249: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi yahi bayan hua ke Rasoolullah (ﷺ) Asr ki namaz us waqt padhte the jab sooraj khoob chamak raha hota tha aur aasaani se Awaali tak safar mukammal ho jata tha." }
    ],
    summaryMessage: "Asr ki namaz jaldi padhna sahaba-e-kiram ka mushtarka ma'mool tha, jis se baqi rozmarra kamon ke liye din ka kafi hissa mehfooz rehta tha.",
    summaryMessageEnglish: "The Companions consistently followed the Prophet (ﷺ) in early Asr performance, maximizing time for beneficial daily endeavors before dusk."
  },
  250: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Quba Ki Masafat", text: "Unhone farmaya: 'Hum Asr ki namaz ada karte, phir koi shakhs Quba (jo Madinah se takreeban 2 se 3 meel door hai) jata aur wahan pahunch jata, aur sooraj abhi bhi buland hota tha.'" }
    ],
    summaryMessage: "Madinah se Quba tak paidal safar karne ke baad bhi dhoop ka buland rehna saabit karta hai ke Rasoolullah (ﷺ) Asr ka aaghaz foran farmate the.",
    summaryMessageEnglish: "Reaching distant localities like Quba on foot after Asr while sunlight stayed vibrant underscores the early scheduling of the afternoon prayer."
  },
  251: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Banu Amr bin Awf Ka Maqam", text: "Hum Asr is waqt padhte the ke jane wala shakhs Banu Amr bin Awf (Ahl-e-Quba) ke paas jata to unhe bhi namaz-e-Asr hi padhte pata tha." }
    ],
    summaryMessage: "Madinah-e-Munawwarah ke tamam mohallon aur qabail mein awwal waqt par Asr ada karne ka aam chalan tha.",
    summaryMessageEnglish: "All tribal quarters surrounding Madinah united in observing Asr early in its window, upholding communal adherence to prophetic guidance."
  },
  252: {
    hinglishNarrator: "Riwayat hai: Sayyidina Al-Ala' bin Abd al-Rahman (رحمة الله عليه) se:",
    bullets: [
      { label: "Anas (رضي الله عنه) Ke Ghar Hazri", text: "Unhone farmaya ke hum Basra mein Zohar ke baad Sayyidina Anas bin Malik (رضي الله عنه) ke ghar gaye. Unka ghar masjid ke qareeb tha. Jab hum dakhil hue to unhone poocha: 'Kya tumne Asr padh li?' Humne kaha: 'Hum to abhi Zohar padh kar aaye hain.'" },
      { label: "Munafiq Ki Namaz Ka Bayan", text: "Sayyidina Anas ne farmaya: 'Utho aur Asr padho.' Phir farmaya: Maine Rasoolullah (ﷺ) ko farmate suna: 'Yeh munafiq ki namaz hai jo baitha sooraj ka intezar karta rehta hai, yahan tak ke jab sooraj shaitan ke do seengo ke darmiyan (ghuroob ke qareeb) ho jata hai, to wo uthta hai aur char thongay maar leta hai jin mein wo Allah ko bohot hi kam yaad karta hai.'" }
    ],
    summaryMessage: "Asr ki namaz ko aakhri waqt tak taalne aur baghair khushoo-o-khuzoo ke jaldi jaldi ada karne ko Rasoolullah (ﷺ) ne nifaaq ki alaamat qarar diya.",
    summaryMessageEnglish: "Delaying Asr until the twilight hour and pecking through four rushed prostrations devoid of remembrance is condemned as a hallmark of hypocritical indifference."
  },
  253: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Umamah bin Sahl bin Hunaif (رضي الله عنه) se:",
    bullets: [
      { label: "Umar bin Abd al-Aziz Ke Sath Namaz", text: "Humne Sayyidina Umar bin Abd al-Aziz ke piche Zohar padhi, phir hum Sayyidina Anas bin Malik ke paas gaye to humne unhe Asr padhte hue paya." },
      { label: "Nabi (ﷺ) Ki Namaz Ki Mushabihat", text: "Maine poocha: 'Aye Chacha! Yeh konsi namaz hai jo aapne padhi?' Unhone farmaya: 'Yeh Asr hai, aur yahi Rasoolullah (ﷺ) ki namaz hai jise hum Aap (ﷺ) ke sath padha karte the.'" }
    ],
    summaryMessage: "Banu Umayyah ke dor mein jab namazon mein takheer shuru hui, to Sahaba ne Rasoolullah (ﷺ) ki sunnat ko zinda rakha aur logon ko aagah farmaya.",
    summaryMessageEnglish: "When political administrators began postponing congregational schedules, veteran Companions courageously preserved and demonstrated genuine prophetic timings."
  },
  254: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Asr Ke Baad Faryad", text: "Rasoolullah (ﷺ) ne hamein Asr ki namaz padhai. Namaz se farigh hokar ek shakhs Banu Salima se aaya aur arz kiya: 'Ya Rasoolullah! Hum apna oont zabh karna chahte hain aur chahte hain ke Aap bhi shareek hon.'" },
      { label: "Waqt Ki Wus'at", text: "Nabi (ﷺ) tashreef le gaye, oont zabh hua, uski botiyaan bani aur pakaya gaya, aur humne sooraj ghuroob hone se pehle uska gosht kha liya." }
    ],
    summaryMessage: "Awwal waqt par Asr padhne ki wajah se din mein itni barakat aur gunjaish bachi rehti thi ke bade ijtemai kaam ghuroob-e-aftab se qabl anjam pa jate the.",
    summaryMessageEnglish: "Praying Asr early bestowed immense barakah upon the day, leaving sufficient daylight to slaughter, prepare, and share communal sustenance before sundown."
  },
  255: {
    hinglishNarrator: "Riwayat hai: Sayyidina Rafi' bin Khadij (رضي الله عنه) se:",
    bullets: [
      { label: "Oont Zabh Karne Ka Waqia", text: "Unhone farmaya: 'Hum Rasoolullah (ﷺ) ke sath Asr padhte the, phir oont zabh kiya jata aur uske das hissay banaye jate, phir hum pakka hua gosht sooraj ghuroob hone se pehle kha lete the.'" }
    ],
    summaryMessage: "Asr ki pabandi se aam ma'moolat-e-zindagi aur ibadat dono mein intehai husn aur nazm paida hota hai.",
    summaryMessageEnglish: "Strict punctuality in Asr prayer synchronizes worship with social responsibilities in harmonious balance before the night sets in."
  },
  256: {
    hinglishNarrator: "Riwayat hai: Sayyidina Rafi' bin Khadij (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Imam Awza'i ne isi sanad se riwayat kiya ke hum Asr ke baad oont zabh karte aur ghuroob se pehle uska gosht paka kar kha lete the." }
    ],
    summaryMessage: "Mutaddid riwayaat se yeh huroof saabit hain ke Asr ki namaz ibtedai roshan dhoop ke waqt hi padhi jati thi.",
    summaryMessageEnglish: "Multiple canonical transmissions affirm that Asr was consistently completed while the afternoon sun was fully luminous and elevated."
  },
  257: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Asr Chhodne Ka Azaab", text: "Rasoolullah (ﷺ) ne farmaya: 'Wo shakhs jiski Asr ki namaz chhoot gayi (fa'ut ho gayi), goya uska ahal-o-ayal aur maal-o-daulat sab lut gaya aur tabah ho gaya.'" }
    ],
    summaryMessage: "Asr ki namaz ka chhootna ahl-o-ayal aur poori jaidad lut jane se bhi bada roohani aur aakhirat ka khasaara hai.",
    summaryMessageEnglish: "Missing the Asr prayer carries catastrophic consequences exceeding the devastating worldly tragedy of losing one's entire family and worldly wealth."
  },
  258: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Marfoo Sanad", text: "Yahi hadith doosri muttasil sanad se Nabi (ﷺ) ke marfoo farman ke taur par riwayat ki gayi hai." }
    ],
    summaryMessage: "Asr ki namaz ki hifazat momin ki shanakht hai, aur iski kotaahi azeem azaab ko dawat deti hai.",
    summaryMessageEnglish: "Guarding the Asr prayer safeguards a believer's faith, while neglect exposes the soul to irreparable divine forfeiture."
  },
  259: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim bin Abdullah se, unhone apne walid (Ibn Umar) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Irshad", text: "Unhone farmaya: 'Jo shakhs Asr ki namaz zaya kar de, goya uska poora gharana aur maal loot liya gaya.'" }
    ],
    summaryMessage: "Asr ki qadr-o-qeemat har duniyawi daulat aur azeez rishte se badh kar hai.",
    summaryMessageEnglish: "The irreplaceable value of the afternoon prayer vastly transcends any temporal wealth, companionship, or worldly possession."
  },
  260: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali bin Abi Talib (رضي الله عنه) se:",
    bullets: [
      { label: "Ghazwah-e-Ahzab Ka Din", text: "Unhone farmaya: Jab Ahzab (Khandaq) ka din tha, to Rasoolullah (ﷺ) ne kuffar ke haq mein farmaya: 'Allah unke gharo aur unki qabro ko aag se bhar de!'" },
      { label: "Asr Mein Rukawat", text: "'Unhone hamein darmiyani namaz (Salat al-Wusta) yani Asr ki namaz se yahan tak roke rakha ke sooraj ghuroob ho gaya.'" }
    ],
    summaryMessage: "Salat al-Wusta se muraad Asr ki namaz hai, aur dushmano ke hamle aur shadeed jung ki wajah se agar takheer ho jaye to baad mein ada ki jayegi.",
    summaryMessageEnglish: "The Qur'anic 'Middle Prayer' is explicitly identified as Asr, and involuntary delays caused by intense warfare require prompt compensatory makeup."
  },
  261: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Hisham Ki Sanad", text: "Hisham bin Urwah ne Muhammad bin Ali ke raste se Sayyidina Ali (رضي الله عنه) ka yahi farman naqal kiya." }
    ],
    summaryMessage: "Sahaba-e-kiram namaz ke fau't hone par shadeed gham aur iztirab mehsoos karte the.",
    summaryMessageEnglish: "The Companions experienced acute spiritual anguish whenever worldly conflicts obstructed immediate observance of their prescribed prayers."
  },
  262: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali (رضي الله عنه) se:",
    bullets: [
      { label: "Salat al-Wusta Ki Wazahat", text: "Nabi (ﷺ) ne farmaya: 'Ahzab ke din mushrikeen ne hamein darmiyani namaz ya'ni Salat-e-Asr se rokay rakha, Allah unke peton aur unki qabron ko aag se bhar de!'" }
    ],
    summaryMessage: "Rasoolullah (ﷺ) ne wazahat farmai ke 'Salat al-Wusta' Asr ki namaz hai jiski takeed Quran Majeed mein khas taur par aayi hai.",
    summaryMessageEnglish: "The Prophet (ﷺ) definitively affirmed that Salat al-Wusta is Asr, highlighting its pivotal sanctity among the five daily obligatory prayers."
  },
  263: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali (رضي الله عنه) se Qatadah ke raste se:",
    bullets: [
      { label: "Alfaz Ki Wus'at", text: "Is riwayat mein hai: 'Allah unke gharo aur unke peton ko aag se bhar de.'" }
    ],
    summaryMessage: "Deen-e-Haq aur ibadat ke raste mein rukaawat banne wale zalimon par bad-dua karna jaiz hai.",
    summaryMessageEnglish: "Supplicating against oppressors who systematically obstruct believers from fulfilling their fundamental religious worship is legitimate."
  },
  264: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali (رضي الله عنه) se Yahya ke zariye:",
    bullets: [
      { label: "Khandaq Ke Kinare", text: "Rasoolullah (ﷺ) ne Ahzab ke din khandaq ke kinare baith kar farmaya: 'In zalimo ne hamein darmiyani namaz se mashghool rakha yahan tak ke sooraj dhal gaya, Allah unki qabron aur gharon ko aag se bhar de.'" }
    ],
    summaryMessage: "Jung ke intehai naazuk halaat mein bhi namaz ka chhootna Rasoolullah (ﷺ) ke liye sab se bada sadma tha.",
    summaryMessageEnglish: "Even amidst existential military battles, the inadvertent postponement of prayer remained the gravest concern for the Prophet (ﷺ)."
  },
  265: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali (رضي الله عنه) se mazeed asnaad se:",
    bullets: [
      { label: "Salat al-Asr Ka Bayan", text: "Rasoolullah (ﷺ) ne farmaya: ' inhone hamein darmiyani namaz ya'ni Asr ki namaz se mashghool rakha, yahan tak ke aaftab ghuroob ho gaya.'" }
    ],
    summaryMessage: "Ijma-e-Sahaba se saabit hai ke darmiyani namaz Asr hi hai jis par khas tawajjuh deni chahiye.",
    summaryMessageEnglish: "Scholarly consensus across the Companions firmly establishes that Asr is the central prayer demanding vigilant safeguarding."
  },
  266: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Mushrikeen Ki Rukaawat", text: "Mushrikeen ne Ghazwah-e-Khandaq ke din Rasoolullah (ﷺ) ko Asr ki namaz se yahan tak rokay rakha ke sooraj zard ho kar doob gaya." },
      { label: "Nabi (ﷺ) Ka Farman", text: "To Rasoolullah (ﷺ) ne farmaya: 'Inhone hamein darmiyani namaz se rokay rakha, Allah unke peton aur qabron ko aag se bhar de!'" }
    ],
    summaryMessage: "Ghazwah-e-Khandaq mein sooraj ghuroob hone ke baad Huzoor (ﷺ) ne Asr ki namaz qaza padhi aur fir Maghrib ada farmai.",
    summaryMessageEnglish: "At the Trench, the Prophet (ﷺ) compensated for Asr immediately after sunset before proceeding with the Maghrib congregation."
  },
  267: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Yunus (Mawla Sayyidah Aisha) se:",
    bullets: [
      { label: "Quran Ki Kitabat", text: "Ummul Momineen Sayyidah Aisha (رضي الله عنها) ne mujhe hukm diya ke main unke liye Quran Majeed ka nuskha likhoon, aur farmaya: 'Jab tum is aayat par pahuncho: {حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ} to mujhe khabar karna.'" },
      { label: "Aisha (رضي الله عنها) Ka Imla", text: "Chunache jab main wahan pahuncha to maine unhe aagah kiya. Unhone farmaya: Likho: {حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَصَلَاةِ الْعَصْرِ وَقُومُوا لِلَّهِ قَانِتِينَ} aur farmaya ke maine yeh Rasoolullah (ﷺ) se isi tarah suna hai." }
    ],
    summaryMessage: "Sayyidah Aisha (رضي الله عنها) ke is bayan se qata'i taur par wazeh hota hai ke Salat al-Wusta Asr hi ki namaz hai.",
    summaryMessageEnglish: "The explicit transcription dictated by Mother of the Believers Aisha (رضي الله عنها) leaves no doubt that the Middle Prayer designates Asr."
  },
  268: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jarir bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Deedar-e-Ilahi Ki Basharat", text: "Rasoolullah (ﷺ) ne farmaya: 'Anqareeb tum apne Rab ke samne pesh kiye jaoge, aur tum Apne Rab ko bilkul aise dekhoge jaise is chodhween raat ke chaand ko dekh rahe ho, Uske deedar mein koi bheed ya rukaawat nahi hogi.'" },
      { label: "Do Namazon Ki Hifazat", text: "Phir Aap (ﷺ) ne farmaya: 'Agar tum se ho sake to sooraj nikalne se pehle wali namaz (Fajr) aur sooraj doobne se pehle wali namaz (Asr) par kisi cheez ko ghalib na aane do, aur phir aayat padhi: {وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ الشَّمْسِ وَقَبْلَ غُرُوبِهَا}.'" }
    ],
    summaryMessage: "Jannat mein Allah Ta'ala ka be-hijaab deedar naseeb hone ka sab se bada waseela Fajr aur Asr ki namazon ki ba-qaidgi se hifazat karna hai.",
    summaryMessageEnglish: "Vigilant preservation of Fajr and Asr prayers serves as the supreme spiritual pathway to beholding the majestic Countenance of Allah in Paradise."
  },
  269: {
    hinglishNarrator: "Riwayat hai: Sayyidina Umarah bin Ruwaibah (رضي الله عنه) se:",
    bullets: [
      { label: "Aag Se Najaat Ki Zamanat", text: "Maine Rasoolullah (ﷺ) ko farmate hue suna: 'Wo shakhs hargiz jahannam ki aag mein dakhil nahi hoga jisne sooraj nikalne se pehle (Fajr) aur sooraj ghuroob hone se pehle (Asr) namaz ada ki.'" }
    ],
    summaryMessage: "Fajr aur Asr ki pabandi insaan ko jahannam ke dahemi azaab se mehfooz rakhne ka ilaahi zameen hai.",
    summaryMessageEnglish: "Steadfast devotion to dawn and afternoon prayers guarantees divine immunity from experiencing the torment of Hellfire."
  },
  270: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Umar (رضي الله عنه) Ki Khandaq Par Amad", text: "Ghazwah-e-Khandaq ke din Sayyidina Umar bin al-Khattab sooraj doobne ke baad aaye aur kuffar-e-Quraish ko bura bhala kehne lage, aur arz kiya: 'Ya Rasoolullah! Main Asr nahi padh saka yahan tak ke sooraj doob gaya.'" },
      { label: "Nabi (ﷺ) Ka Amal", text: "Rasoolullah (ﷺ) ne farmaya: 'Wallah! Maine bhi abhi tak nahi padhi.' Phir hum Buthan (wadi) ki taraf gaye, Aap (ﷺ) ne wudu kiya aur humne bhi wudu kiya, phir Aap ne ghuroob ke baad pehle Asr padhai aur uske baad Maghrib ada farmai." }
    ],
    summaryMessage: "Agar uzr ya bhool se namaz qaza ho jaye to tartib se pehle qaza shuda namaz padhi jayegi aur uske baad waqt wali namaz ada hogi.",
    summaryMessageEnglish: "When obligatory prayers are delayed due to legitimate emergency, chronological order must be maintained by making up missed prayers prior to current ones."
  },
  271: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Hadees", text: "Yahya bin Abi Katheer ne isi sanad se riwayat naqal ki ke Nabi (ﷺ) ne Asr ki namaz ghuroob ke baad padhi aur phir Maghrib ki namaz ada farmayi." }
    ],
    summaryMessage: "Namaz ki qaza mein ta'kheer nahi karni chahiye, jaise hi mouqa mile foran ada kar leni chahiye.",
    summaryMessageEnglish: "Missed prayers should be redeemed immediately at the earliest opportunity without unwarranted hesitation."
  },
  272: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Farishton Ka Ijtema", text: "Rasoolullah (ﷺ) ne farmaya: 'Raat aur din ke farishte baari baari tumhare darmiyan aate hain, aur wo Fajr aur Asr ki namaz mein ek jagah jama hote hain.'" },
      { label: "Allah Ta'ala Ka Sawal", text: "Phir jo farishte tumhare paas raat guzaar chuke the wo ooper aasmaan par chadh jate hain, to unka Rab unse poochta hai—halanke Wo unse behtar janta hai: 'Tumne mere bando ko kis haal mein chhoda?' Farishte arz karte hain: 'Humne unhe namaz padhte chhoda aur hum jab unke paas gaye the tab bhi wo namaz hi padh rahe the.'" }
    ],
    summaryMessage: "Fajr aur Asr wo ba-barkat awqaat hain jab aasmaani farishte Allah ke darbaar mein bandon ki ibadatguzari ki gawahi pesh karte hain.",
    summaryMessageEnglish: "Dawn and dusk represent celestial changing-of-the-guard moments where recording angels testify before Allah regarding believers engaged in devoted worship."
  },
  273: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Hammam Ki Riwayat", text: "Hammam bin Munabbih ne Abu Hurairah (رضي الله عنه) ke hawale se yahi hadith mukammal alfaz ke sath bayan farmai." }
    ],
    summaryMessage: "Farishton ki yeh gawahi aakhirat mein momin ke liye najaat aur azeem darjaat ka ba'is banegi.",
    summaryMessageEnglish: "Angelic witness during the dawn and afternoon transitions becomes a glorious testimony of righteousness on the Day of Judgment."
  },
  274: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jarir bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Chodhween Ka Chaand", text: "Hum Rasoolullah (ﷺ) ke sath baithe the ke Aap (ﷺ) ne chodhween raat ke chaand ki taraf dekha aur farmaya: 'Bila-shuba tum apne Rab ko aamne saamne dekhoge jaise is chaand ko dekh rahe ho, Uske deedar mein tum par koi dushwari ya bheed nahi hogi.'" },
      { label: "Suraj Nikalne Aur Doobne Se Pehle", text: "'Pas agar tum taqat rakho ke sooraj tulu hone se pehle (Fajr) aur uske ghuroob se pehle (Asr) ki namaz se maghloob na ho, to zaroor karo.'" }
    ],
    summaryMessage: "Allah ka deedar jannatiyon ke liye azeem tareen inaam hoga, aur iski tayyari Fajr aur Asr ki hifazat se hoti hai.",
    summaryMessageEnglish: "The beatific vision of the Divine is the supreme culmination of Paradise, cultivated through steadfast diligence in Fajr and Asr prayers."
  },
  275: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jarir bin Abdullah (رضي الله عنه) se Waki' ke zariye:",
    bullets: [
      { label: "Waki' Ki Riwayat", text: "Waki' ne isi sanad se riwayat kiya ke Nabi (ﷺ) ne farmaya: 'Anqareeb tum apne Rab ko aise dekhoge jaise is chaand ko dekhte ho.'" }
    ],
    summaryMessage: "Deedar-e-Ilahi ki aashuftagi momin ke dil ko dunya ki har aasaish se be-niyaz kar deti hai.",
    summaryMessageEnglish: "Yearning for the divine vision inspires a believer to transcend worldly distractions and prioritize eternal communion with their Lord."
  },
  276: {
    hinglishNarrator: "Riwayat hai: Sayyidina Umarah bin Ruwaibah (رضي الله عنه) se:",
    bullets: [
      { label: "Basra Ke Shakhs Ka Sawal", text: "Basra ke ek ahl-e-ilm ne Umarah se poocha: 'Kya tumne yeh Rasoolullah (ﷺ) se khud suna hai?' Unhone farmaya: 'Haan, mere kaanon ne suna aur mere dil ne use yaad rakha.'" },
      { label: "Nabi (ﷺ) Ka Irshad", text: "'Wo shakhs hargiz aag mein nahi jayega jo sooraj tulu hone se pehle aur uske doobne se pehle namaz padhta hai.'" }
    ],
    summaryMessage: "Fajr aur Asr ki namaz jahannam ki aag ke aage dhaal ban jati hai.",
    summaryMessageEnglish: "The faithful execution of the two transitional prayers serves as an impenetrable celestial shield against the torments of the Fire."
  },
  277: {
    hinglishNarrator: "Riwayat hai: Sayyidina Umarah bin Ruwaibah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi unhone gawaahi di ke Nabi (ﷺ) ne farmaya: 'Jo sooraj nikalne aur doobne se qabl namaz ada kare wo jahannam mein dakhil nahi hoga.'" }
    ],
    summaryMessage: "Sahaba-e-kiram ne is basharat ko ahem tareen amanaat samajh kar agle logon tak pohnchaya.",
    summaryMessageEnglish: "The Companions treasured and diligently transmitted these immense glad tidings to subsequent generations with unwavering accuracy."
  },
  278: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Bakr bin Abi Musa (رضي الله عنه) se, apne walid se:",
    bullets: [
      { label: "Bardan (Do Thandi Namazein)", text: "Rasoolullah (ﷺ) ne farmaya: 'Jis shakhs ne do thandi namazein (Bardan: Fajr aur Asr) ada keen, wo Jannat mein dakhil hoga.'" }
    ],
    summaryMessage: "Fajr aur Asr ko 'Bardan' isliye kaha jata hai kyunke yeh din ke do thande hisson (subah ke aaghaz aur shaam ke aaghaz) mein padhi jati hain.",
    summaryMessageEnglish: "Fajr and Asr are designated as 'the two cool prayers' because they grace the refreshing bookends of day and night, directly leading to Paradise."
  },
  279: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Bakr bin Abi Musa (رضي الله عنه) se Hammam ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Hammam ne Abu Bakr bin Abi Musa se apne walid (Abu Musa al-Ash'ari) ke hawale se yahi hadith riwayat ki." }
    ],
    summaryMessage: "Jannat mein dakhile ki azeem basharat un logon ke liye hai jo mushkil awqaat mein bhi ibadat ko chhodte nahi.",
    summaryMessageEnglish: "Direct entry into eternal Paradise is pledged to those whose devotion persists across the most demanding times of daily rest and routine."
  },
  280: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salamah bin al-Akwa' (رضي الله عنه) se:",
    bullets: [
      { label: "Maghrib Ka Waqt", text: "Rasoolullah (ﷺ) Maghrib ki namaz us waqt ada farmate the jab sooraj (poora) doob jata aur parde (ufaq) ke piche chhip jata tha." }
    ],
    summaryMessage: "Maghrib ka waqt sooraj ki qurs poori tarah doobte hi shuru ho jata hai aur isme ta'kheer kiye baghair foran namaz padhna mustahab hai.",
    summaryMessageEnglish: "The time for Maghrib commences immediately upon the full disappearance of the solar disc beneath the horizon, making swift performance highly recommended."
  },
  281: {
    hinglishNarrator: "Riwayat hai: Sayyidina Rafi' bin Khadij (رضي الله عنه) se:",
    bullets: [
      { label: "Teer Girne Ki Jagah", text: "Unhone farmaya: 'Hum Rasoolullah (ﷺ) ke sath Maghrib ki namaz padhte the, phir jab hum mein se koi shakhs namaz se farigh hota to (roshni ki wajah se) wo apne teer girne ki jagah ko dekh sakta tha.'" }
    ],
    summaryMessage: "Rasoolullah (ﷺ) Maghrib itni jaldi padhte the ke namaz ke ikhtetaam par bhi shaam ki roshni itni baqi rehti thi ke door gira teer nazar aa jata.",
    summaryMessageEnglish: "The Prophet (ﷺ) conducted Maghrib so promptly that upon completion, an archer could still discern the exact landing spot of his arrow in remaining twilight."
  },
  282: {
    hinglishNarrator: "Riwayat hai: Sayyidina Rafi' bin Khadij (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Shu'bah aur digar ruwaat ne isi sanad se teer girne ki jagah dekhne wali riwayat ko naqal kiya." }
    ],
    summaryMessage: "Maghrib mein ta'kheer na karna sunnat-e-nabawi ka hissa hai taake waqt-e-fazilat haasil ho.",
    summaryMessageEnglish: "Avoiding unwarranted delays in Maghrib reflects adherence to the sunnah, capturing the optimum virtue of the prayer window."
  },
  283: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidah Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Isha Mein Ta'kheer", text: "Rasoolullah (ﷺ) ne ek raat Isha ki namaz ko bohot mo'khar kiya, yahan tak ke raat ka bada hissa guzar gaya aur ahl-e-masjid (aurat aur bachay) so gaye." },
      { label: "Nabi (ﷺ) Ka Farman", text: "Phir Aap (ﷺ) bahar tashreef laye aur namaz padhai, phir farmaya: 'Bila-shuba yahi is namaz ka behtareen waqt hai, agar mujhe meri ummat par mashaqqat ka darr na hota.'" }
    ],
    summaryMessage: "Isha ki namaz ko raat ke pehle tehai tak mo'khar karke padhna ba-zaat-e-khud afzal hai, lekin ba-jamat namaz mein logon ki aasani ke liye awwal waqt padhaya jata hai.",
    summaryMessageEnglish: "Delaying Isha until the first third of the night holds intrinsic superiority, though early communal congregating is observed out of mercy and ease for the community."
  },
  284: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidah Aisha (رضي الله عنها) se Ibn Shihab ke zariye:",
    bullets: [
      { label: "Sanad Ki Riwayat", text: "Ibn Shihab ne yahi riwayat naqal ki magar usme yeh jumla naqal nahi kiya ke 'agar meri ummat par mashaqqat na hoti'." }
    ],
    summaryMessage: "Muhaddiseen ne asnaad aur matn ke har ek lafz ki bareeki se hifazat ki hai.",
    summaryMessageEnglish: "Hadith scholars meticulously preserved every linguistic variation across transmissions to ensure complete historical fidelity."
  },
  285: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidah Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Umar (رضي الله عنه) Ki Nida", text: "Rasoolullah (ﷺ) ne Isha ko mo'khar kiya yahan tak ke Sayyidina Umar (رضي الله عنه) ne aawaaz di: 'Aurat aur bachay so gaye hain!' To Nabi (ﷺ) bahar tashreef laye." },
      { label: "Zameen Par Munfarid Giroh", text: "Aap (ﷺ) ne farmaya: 'Rooye zameen par tumhare siwa koi bhi is namaz ka intezar nahi kar raha hai.' Aur un dino Madinah ke siwa kahin namaz nahi padhi jati thi." }
    ],
    summaryMessage: "Namaz ka intezar karna khud azeem ibadat hai, aur Sahaba-e-kiram ka yeh imtiaz tha ke wo akele is aalmi sharaf ke hamil the.",
    summaryMessageEnglish: "Waiting in contemplation for prayer constitutes an elevated act of worship; the Companions held the unique historic distinction of guarding this global vigil."
  },
  286: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Aakhri Namaz Ka Intezar", text: "Unhone farmaya: 'Humne ek raat Rasoolullah (ﷺ) ka aakhri namaz (Isha) ke liye intezar kiya, Aap tashreef laye jab raat ka ek tehai ya uske qareeb hissa guzar chuka tha.'" },
      { label: "Intezar Karne Walo Ki Fazilat", text: "Aap (ﷺ) ne farmaya: 'Tum log aisi namaz ka intezar kar rahe ho jiska rooye zameen par kisi deen wale intezar nahi karte, agar meri ummat par bhaari na hota to main unhe hamesha isi waqt namaz padhata.'" }
    ],
    summaryMessage: "Namaz-e-Isha ke liye be-sabr huye baghair khamoshi aur azeemat se intezar karna ajar-o-sawab ko doguna kar deta hai.",
    summaryMessageEnglish: "Patiently awaiting the night prayer elevates spiritual stature, reflecting steadfast dedication surpassing earlier faith traditions."
  },
  287: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Raat Ki Mashghuliyat", text: "Rasoolullah (ﷺ) ek raat kisi mu'amle mein mashghool rahe aur namaz ko yahan tak mo'khar kiya ke hum masjid mein so so kar uthe." },
      { label: "Nabi (ﷺ) Ki Aamad", text: "Phir Aap (ﷺ) tashreef laye aur farmaya: 'Rooye zameen par tumhare ilawa koi aisa nahi jo namaz ka intezar kar raha ho.'" }
    ],
    summaryMessage: "Rasoolullah (ﷺ) ummat ki taseel aur deeni o samaji masail ke hal ke liye baz auqat namaz mein ta'kheer farmate the.",
    summaryMessageEnglish: "The Prophet (ﷺ) occasionally deferred the late prayer when engaged in crucial communal leadership affairs without neglecting worship."
  },
  288: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Chandi Ki Angoothi Ki Chamak", text: "Logon ne Sayyidina Anas se Nabi (ﷺ) ki angoothi ke bare mein poocha, to unhone farmaya: 'Nabi (ﷺ) ne ek raat Isha ko aadhi raat tak mo'khar kiya, phir jab Aap bahar aaye to goya main Aapki chandi ki angoothi ki chamak dekh raha tha.'" },
      { label: "Namaz Mein Masroofiyat", text: "Aap (ﷺ) ne farmaya: 'Log namaz padh kar so chuke hain, lekin tum jab tak namaz ka intezar kar rahe the tab tak musalsal namaz hi ki halat mein the.'" }
    ],
    summaryMessage: "Masjid mein namaz ke aaghaz ka intezar karne wala shakhs jab tak baitha rehta hai, farishte uske naama-e-a'maal mein musalsal namaz ka sawab likhte hain.",
    summaryMessageEnglish: "As long as a believer awaits the commencement of communal prayer, divine scribes record them as being in a continuous state of active prayer."
  },
  289: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Aadhi Raat Tak Intezar", text: "Humne Rasoolullah (ﷺ) ka ek raat aadhi raat tak intezar kiya, Aap tashreef laye, namaz padhai aur farmaya: 'Log so chuke hain, magar tum jab tak intezar kar rahe the goya namaz hi mein the.'" }
    ],
    summaryMessage: "Sabar ke sath ibadat ka muntazir rehna azeem roohani darjat hasil karne ka zariya hai.",
    summaryMessageEnglish: "Patient expectancy for sacred assembly rewards the worshipper with uninterrupted spiritual elevation throughout their waiting vigil."
  },
  290: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se Qurrah ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Qurrah ne isi sanad se riwayat naqal ki magar unhone angoothi ki chamak ka zikr nahi kiya." }
    ],
    summaryMessage: "Riwayat-e-hadees mein mukhtalif raawiyon ke alfaz ka ikhtelaf unke mutabiq naqal hota hai jo hadith ki hifazat ka saboot hai.",
    summaryMessageEnglish: "Textual precision across narrators confirms the rigorous historical documentation characterizing the Sahih Hadith methodology."
  },
  291: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Musa al-Ash'ari (رضي الله عنه) se:",
    bullets: [
      { label: "Kashti Walo Ka Giroh", text: "Main aur mere kashti wale saathi Wadi Buthan mein utre hue the. Hum baari baari Isha ki namaz ke liye Rasoolullah (ﷺ) ke paas hazir hote the." },
      { label: "Aadhi Raat Ki Namaz", text: "Ek raat Nabi (ﷺ) ne Isha ko aadhi raat tak mo'khar kiya, phir tashreef laye aur namaz padhai. Phir farmaya: 'Khush ho jao! Allah ki azeem naimat hai ke logon mein tumhare siwa koi aisa nahi jo is waqt namaz padh raha ho.'" }
    ],
    summaryMessage: "Jab aadhi raat ko dunya khwab-e-khargosh mein so rahi ho, us waqt Allah ke samne sajda-rez hona khas fazilat aur wilayat ka ba'is hai.",
    summaryMessageEnglish: "Prostrating before the Divine while mankind rests in deep slumber reflects a rare and distinguished station of extraordinary devotion."
  },
  292: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Juraij se, unhone Ata' se poocha:",
    bullets: [
      { label: "Isha Ka Pasandeeda Waqt", text: "Maine Ata' se poocha: 'Aapke nazdeek Isha ki namaz ka konsa waqt behtar hai, chahe Imam ho ya akele?' Unhone farmaya: 'Mere nazdeek wahi waqt behtar hai jise Rasoolullah (ﷺ) ne pasand farmaya.'" },
      { label: "Sayyidah Aisha Ki Riwayat", text: "Phir unhone Sayyidah Aisha (رضي الله عنها) ki riwayat bayan ki ke Nabi (ﷺ) ne farmaya: 'Agar meri ummat par bojh na hota to yahi is namaz ka haqeeqi waqt hai.'" }
    ],
    summaryMessage: "Tabi'een Sahaba ke tareeqe aur sunnat-e-nabawi ki pairwi ko har shakhsi raye par muqaddam rakhte the.",
    summaryMessageEnglish: "The Successors consistently subordinated subjective opinion to demonstrated prophetic practice and apostolic guidance."
  },
  293: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Samurah (رضي الله عنه) se:",
    bullets: [
      { label: "Isha Ko Mo'khar Karna", text: "Rasoolullah (ﷺ) aakhri namaz (Isha) ko mo'khar kiya karte the." }
    ],
    summaryMessage: "Isha ko thodi ta'kheer ke sath padhna mustahab hai taake shafaq mukammal taur par ghayab ho jaye aur khushoo naseeb ho.",
    summaryMessageEnglish: "Moderate delay in the night prayer is desirable to ensure complete twilight dispersion and enhance inner contemplative peace."
  },
  294: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Samurah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Awqaat Ki Mushabihat", text: "Rasoolullah (ﷺ) tamam namazein tumhari namazon ki tarah (awwal waqt par) padhte the, siwaye Isha ke jise Aap mo'khar farmate the, aur Aap namaz ko mukhtasar (halki) padhate the." }
    ],
    summaryMessage: "Imam ko chahiye ke namaz mein aam muqtadiyon ki riayat karte hue qira'at ko aasan aur halka rakhe.",
    summaryMessageEnglish: "Imams are enjoined to maintain considerate moderation in prayer length to accommodate elderly, weak, and busy congregation members."
  },
  295: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Isha Ke Naam Ki Hifazat", text: "Rasoolullah (ﷺ) ne farmaya: 'Badwi log tum par tumhari namaz ke naam ke mu'amle mein ghalib na aane payein! Dekho, Allah ne iska naam Isha rakha hai, jabke wo ise Atamah kehte hain kyunke wo oontniyon ke dohne mein der karte hain.'" }
    ],
    summaryMessage: "Shar'i istelahaat aur Quran ke muqarrar karda naamo (jaise Salat al-Isha) ko mehfooz rakhna chahiye aur unhe urf ke naamo se badalna nahi chahiye.",
    summaryMessageEnglish: "Believers are instructed to uphold revealed Quranic nomenclature for Islamic rituals—specifically naming the night prayer 'Isha' rather than cultural terms."
  },
  296: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Shu'bah ne isi sanad se riwayat kiya ke dehati logon ke urf ki wajah se namaz-e-Isha ko Atamah na kaho balki ise Isha hi kaho." }
    ],
    summaryMessage: "Islami shanakht aur shar'i alfaz ki hifazat mominaana ghairat ka taqaza hai.",
    summaryMessageEnglish: "Preserving authentic revealed terms anchors the spiritual identity of the Muslim community across shifting linguistic fashions."
  },
  297: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidah Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Momin Auratein Fajr Mein", text: "Momin auratein Rasoolullah (ﷺ) ke sath Fajr ki namaz padha karti theen, wo apni chaadaron mein lipti hui hoti theen." },
      { label: "Ghalas (Andhere) Mein Wapsi", text: "Phir jab namaz se farigh hokar apne gharon ko lout-tein to subah ke andhere (Ghalas) ki wajah se koi unhe pehchan nahi pata tha." }
    ],
    summaryMessage: "Fajr ki namaz ko awwal waqt (andhere/subah-e-sadiq ke foran baad) ada karna (Taghlis) Afzal aur sunnat-e-Rasool hai.",
    summaryMessageEnglish: "Praying dawn prayer promptly at true daybreak while darkness lingers enables women to attend in full modesty without recognition."
  },
  298: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidah Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Chadar Mein Mulaffaf", text: "Unhone farmaya: 'Momin auratein apni chaadaron mein poori tarah lipat kar Huzoor (ﷺ) ke sath subah ki namaz padhti theen aur andhere mein lout jaati theen.'" }
    ],
    summaryMessage: "Khawateen ke liye parda aur sharm-o-haya ke sath masjid mein namaz ada karne ki shar'i ijazat saabit hai.",
    summaryMessageEnglish: "Women are permitted to attend communal dawn prayers properly veiled with utmost modesty and dignified circumspection."
  },
  299: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidah Aisha (رضي الله عنها) se Yahya ke zariye:",
    bullets: [
      { label: "Awwal Waqt Ki Dalil", text: "Unhone bayan kiya ke auratein andhere mein wapis jati theen to pehchani nahi jati theen, yeh is baat ki wazeh daleel hai ke Nabi (ﷺ) Fajr ko awwal waqt hi padha dete the." }
    ],
    summaryMessage: "Taghlis (andhere mein Fajr padhna) Sahaba aur Ummul Momineen ke nazdeek maroof tareeqa tha.",
    summaryMessageEnglish: "Observing Fajr in early dawn darkness constitutes the established prophetic paradigm witnessed by the mothers of the believers."
  },
  300: {
    hinglishNarrator: "Riwayat hai: Sayyidina Muhammad bin Amr bin al-Hasan bin Ali (رحمة الله عليه) se:",
    bullets: [
      { label: "Hajjaj Ki Amad Par Sawal", text: "Unhone farmaya: Jab Hajjaj bin Yusuf Madinah aaya to humne Sayyidina Jabir bin Abdullah (رضي الله عنه) se Rasoolullah (ﷺ) ke namazon ke awqaat ke bare mein daryaft kiya." },
      { label: "Nabi (ﷺ) Ke 5 Awqaat", text: "Sayyidina Jabir ne farmaya: 'Rasoolullah (ﷺ) Zohar theek zawaal ke waqt padhte the; Asr us waqt padhte the jab sooraj saaf aur chamakdaar hota; Maghrib sooraj doobte hi ada farmate; aur Isha mein agar logon ko jama dekhte to jaldi padha dete aur agar dekhte ke log der kar rahe hain to khud bhi ta'kheer farmate; jabke Fajr ko Aap (ﷺ) andhere (Ghalas) mein ada farmate the.'" }
    ],
    summaryMessage: "Paanchon namazon ke awqaat ka khulasa: Zohar zawaal par, Asr roshan dhoop mein, Maghrib foran ghuroob par, Isha jamat ki suhoolat ke mutabiq, aur Fajr subah ke andhere mein padhna sunnat hai.",
    summaryMessageEnglish: "A comprehensive summary of prophetic prayer timings: Dhuhr at solar noon, Asr in bright daylight, Maghrib at sundown, Isha adapted to congregational readiness, and Fajr in the morning twilight."
  }
};

// Build output file
let output = `// Authentic Book 5 Hadiths (Part 5: Hadiths 241 to 300)
// Total hadiths: 60
// Fully curated in pure Roman Urdu (Hinglish) with structured bullets and unique takeaway summaries

export const curatedB5Part5 = [
`;

for (let id = 241; id <= 300; id++) {
  const h = getH(id);
  const data = part5Data[id];
  if (!data) throw new Error(`Missing curation data for hadith ${id}`);

  // Build hinglish HTML
  let hinglishText = `<p>${data.hinglishNarrator}</p><ul>`;
  for (const b of data.bullets) {
    hinglishText += `<li><strong>${b.label}:</strong> "${b.text}"</li>`;
  }
  hinglishText += `</ul>`;

  const record = {
    id: h.id,
    globalNum: h.hadithnumber,
    chapterNum: h.chapterNum,
    arabicText: h.ara,
    englishText: h.eng,
    hinglishText: hinglishText,
    summaryMessage: data.summaryMessage,
    summaryMessageEnglish: data.summaryMessageEnglish
  };

  output += `  ${JSON.stringify(record, null, 2)},\n`;
}

output += `];\n`;

fs.writeFileSync('scripts/curated-b5-part5.mjs', output, 'utf8');
console.log('Successfully wrote scripts/curated-b5-part5.mjs for 60 hadiths!');
