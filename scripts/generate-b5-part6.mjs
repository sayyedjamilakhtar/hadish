import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b5_all_src`);
  return found;
}

const part6Data = {
  301: {
    hinglishNarrator: "Riwayat hai: Sayyidina Muhammad bin Amr bin Hasan bin Ali (رحمة الله عليه) se:",
    bullets: [
      { label: "Hajjaj Ki Ta'kheer", text: "Hajjaj bin Yusuf namazon ko unke mustahab waqt se mo'khar karta tha, to humne Sayyidina Jabir bin Abdullah (رضي الله عنه) se poocha." },
      { label: "Sunnat-e-Rasool (ﷺ)", text: "Unhone farmaya ke Rasoolullah (ﷺ) Zohar theek zawaal par, Asr roshan dhoop mein, Maghrib sooraj doobte hi, Isha logon ke ikattha hone par, aur Fajr subah ke andhere mein ada farmate the." }
    ],
    summaryMessage: "Hukmarano ki taraf se namaz mein bila-wajah ta'kheer ke ba-wajood sunnat-e-nabawi par qayam rehna har daur ke ahl-e-ilm ka shewa raha hai.",
    summaryMessageEnglish: "Adhering steadfastly to authentic prophetic prayer timings remains the noble duty of believers, irrespective of politically motivated administrative delays."
  },
  302: {
    hinglishNarrator: "Riwayat hai: Sayyidina Sayyar bin Salamah (رحمة الله عليه) se:",
    bullets: [
      { label: "Abu Barzah (رضي الله عنه) Se Daryaft", text: "Maine apne walid ko Sayyidina Abu Barzah al-Aslami (رضي الله عنه) se Rasoolullah (ﷺ) ki namazon ke bare mein poochte suna." },
      { label: "Panchon Namazon Ka Bayan", text: "Abu Barzah ne farmaya: 'Aap (ﷺ) Zohar (jise tum pehli kehte ho) us waqt padhte the jab sooraj dhal jata; Asr padh kar koi shakhs Madinah ke aakhri kinare apne ghar laut-ta to sooraj chamak raha hota; Maghrib par Aapko ta'kheer ki parwah na hoti; Isha ko raat ke ek tehai tak mo'khar karna pasand farmate; aur Isha se pehle sone aur uske baad fuzool baatcheet ko napasand farmate the; aur Fajr aisi roshni mein khatam hoti ke aadmi apne paas baithe shakhs ko pehchan leta, aur Aap usme 60 se 100 aayatein padha karte the.'" }
    ],
    summaryMessage: "Isha se qabl sona aur Isha ke baad be-maqsad guftagu karna makrooh hai taake Fajr ki jamat mutassir na ho aur raat ka aakhri pehar ibadat mein guzre.",
    summaryMessageEnglish: "Sleeping prior to Isha and engaging in idle nocturnal chatter afterwards are strongly discouraged to preserve the purity of dawn prayer vigil."
  },
  303: {
    hinglishNarrator: "Riwayat hai: Sayyidina Sayyar bin Salamah (رحمة الله عليه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Unhone Abu Barzah (رضي الله عنه) se riwayat kiya ke Rasoolullah (ﷺ) Isha ko raat ke ek tehai tak mo'khar karna pasand farmate the aur usse pehle sone aur baad mein baaton ko napasand karte the." }
    ],
    summaryMessage: "Isha ke baad foran sone ki aadat insaan ko qiyam-ul-lail aur subah-e-sadiq par ba-asaani uthne mein madad deti hai.",
    summaryMessageEnglish: "Retiring promptly following the night prayer ensures physical rejuvenation and facilitates consistent rising for pre-dawn worship and congregational Fajr."
  },
  304: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Barzah al-Aslami (رضي الله عنه) se:",
    bullets: [
      { label: "Isha Ki Ta'kheer", text: "Nabi Kareem (ﷺ) Isha ki namaz ko raat ke ek tehai tak mo'khar farmate the, aur Isha se pehle sone ko aur uske baad be-ja baatein karne ko sakhti se napasand farmate the." }
    ],
    summaryMessage: "Waqt ki hifazat aur shab-bedari ke fuzool mashaghal se bachna Islami tarbiyat ka ahem juz hai.",
    summaryMessageEnglish: "Disciplining one's nighttime routine by shunning frivolous diversions safeguards precious hours for spiritual growth and wholesome rest."
  },
  305: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Dharr Ghifari (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Sawal", text: "Rasoolullah (ﷺ) ne mujhse farmaya: 'Abu Dharr! Tumhara kya haal hoga jab tum par aise ameer (umara) honge jo namaz ko uske waqt se maar denge (fau't kar denge ya mo'khar karenge)?'" },
      { label: "Sahabi Ka Sawal Aur Hukm-e-Nabawi", text: "Maine arz kiya: 'Ya Rasoolullah! Aap mujhe kya hukm dete hain?' Aap (ﷺ) ne farmaya: 'Tum namaz ko uske muqarrara waqt par padh lo. Phir agar tum un hukmarano ke sath bhi namaz pao to dobara padh lo, yeh tumhare liye nafl ban jayegi.'" }
    ],
    summaryMessage: "Agar hukmaran ya aima namaz ko mo'khar karein to momin ko pehle apne waqt par farz ada kar lena chahiye, phir jamat ke sath dobara padh kar nafl ka sawab le aur fitna na phelaye.",
    summaryMessageEnglish: "If authorities unjustifiably postpone communal prayers, one must pray individually on time and subsequently join the late gathering as a voluntary offering to preserve social harmony."
  },
  306: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Dharr (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Anqareeb Aane Wale Umara", text: "Rasoolullah (ﷺ) ne farmaya: 'Aye Abu Dharr! Mere baad anqareeb aise hukmaran aayenge jo namaz ko uske waqt se hata denge. Tum namaz ko uske awwal waqt par padh lena.'" },
      { label: "Nafl Ka Ajar", text: "'Agar unke sath pao to padh lo aur yeh na kaho ke maine to padh li hai isliye ab nahi padhunga.'" }
    ],
    summaryMessage: "Ijtemaiyat aur ittehad ki hifazat ke liye nafl ki niyat se jamat mein shareek hona ba'is-e-barkat aur daf'a-e-fasad hai.",
    summaryMessageEnglish: "Participating in congregations with voluntary intent despite prior performance forestalls discord and reinforces the visible unity of the Muslim community."
  },
  307: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Dharr (رضي الله عنه) se:",
    bullets: [
      { label: "Ita'at Aur Namaz", text: "Nabi Kareem (ﷺ) ne mujhe wasiyyat farmai ke main ameer ki baat sunoon aur maanoon khwah wo nak-kata habshi ghulam hi kyun na ho, aur namaz ko uske waqt par ada karoon." },
      { label: "Imam Ke Sath Shirkat", text: "Agar imam ke sath namaz ka waqt mile to unke sath bhi ada karo taake tumhari pehli namaz farz aur doosri nafl ho jaye." }
    ],
    summaryMessage: "Islami nizam mein shiyasi ita'at aur deeni ibadat dono ka apna apna muqam hai; ikhtelaf ke bawajood fitna-o-fasaad se bachna lazim hai.",
    summaryMessageEnglish: "Civic obedience to lawful authority and precise observance of religious rites are balanced in Islam to maintain public order while honoring divine commands."
  },
  308: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Dharr (رضي الله عنه) se:",
    bullets: [
      { label: "Raan Par Dastak", text: "Rasoolullah (ﷺ) ne meri raan par thapki maar kar farmaya: 'Tumhara kya amal hoga jab tum aise logon mein baqi rahoge jo namaz ko uske waqt se peeche kar denge?'" },
      { label: "Waqt Par Namaz", text: "Aap (ﷺ) ne farmaya: 'Namaz ko uske waqt par padho, phir apni zaroorat ke liye chale jao, aur agar jamat khadi ho to unke sath bhi padh lo.'" }
    ],
    summaryMessage: "Nabi (ﷺ) ka dasti pyar aur tarbiyat Sahaba ke quloob mein raseekh ho jati thi, jis se shar'i masail hamesha ke liye zehan-nasheen ho gaye.",
    summaryMessageEnglish: "The affectionate instructional methods of the Prophet (ﷺ) engraved vital theological and juridical lessons deeply within the hearts of his Companions."
  },
  309: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu al-Aliyah al-Barra (رحمة الله عليه) se:",
    bullets: [
      { label: "Ibn Ziyad Ki Ta'kheer", text: "Ubaidullah bin Ziyad ne namaz ko mo'khar kiya. To Sayyidina Abdullah bin Samit (رضي الله عنه) mere paas aaye. Maine unke liye kursi rakhi to wo uspe baithe." },
      { label: "Abu Dharr Ka Bayan", text: "Maine unse Ibn Ziyad ke amal ka zikr kiya, to unhone meri raan par thapki maari jaise Abu Dharr ne unki raan par maari thi aur farmaya ke Rasoolullah (ﷺ) ne Abu Dharr ko hukm diya tha ke namaz ko uske waqt par padho aur fir ameer ke sath mile to dobara nafl padh lo." }
    ],
    summaryMessage: "Sahaba aur Tabi'een hadith bayan karte waqt Nabi (ﷺ) ki adaaon aur harkaat ko bhi ba-jinsahi naqal karte the taake sunnat ki kamil pairwi ho.",
    summaryMessageEnglish: "Early scholars faithfully replicated both the verbal teachings and physical gestures of the Prophet (ﷺ), preserving complete behavioral authenticity."
  },
  310: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Dharr (رضي الله عنه) se mukhtasar sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Rasoolullah (ﷺ) ne farmaya: 'Namaz ko uske mustahab waqt par ada karo, phir agar jamat pao to unke sath bhi padh lo.'" }
    ],
    summaryMessage: "Namaz-e-farz ka asal waqt fauto hone se pehle use ada karna har musalman par wajib hai.",
    summaryMessageEnglish: "Safeguarding the core window of obligatory prayer is paramount, superseding external administrative alterations."
  },
  311: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu al-Aliyah al-Barra (رحمة الله عليه) se:",
    bullets: [
      { label: "Jumu'ah Ki Namaz Ka Sawal", text: "Maine Abdullah bin Samit se poocha: 'Hum in umara ke piche Jumu'ah padhte hain jo namaz ko mo'khar karte hain, hum kya karein?'" },
      { label: "Pehli Namaz Ka Hukm", text: "Unhone farmaya: 'Tum apne ghar mein namaz padh lo, phir unke sath Jumu'ah ada karo aur use nafl shumar karo.'" }
    ],
    summaryMessage: "Deeni amanaat ki hifazat karte hue fitne se bachne ka tareeqa yeh hai ke farz ki pabandi pehle ki jaye aur ijtema mein bhi shirkat qayam rakhi jaye.",
    summaryMessageEnglish: "Prudence in turbulent eras dictates securing one's primary duty punctually while actively maintaining outward solidarity with the broader Muslim assembly."
  },
  312: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Ba-Jamat Namaz Ka Sawab", text: "Rasoolullah (ﷺ) ne farmaya: 'Jamat ke sath namaz padhna akele ghar ya bazaar mein namaz padhne se pachchis (25) darje zyada fazilat rakhta hai.'" },
      { label: "Har Qadam Par Barkat", text: "Jab koi shakhs achhi tarah wudu karke masjid ki taraf nikalta hai, to uske har qadam par ek darja buland hota hai aur ek gunaah maaf hota hai." },
      { label: "Farishton Ki Dua", text: "Jab tak wo apni namaz ki jagah par baitha rehta hai aur wudu nahi toot-ta, farishte uske liye dua karte hain: 'Aye Allah! Is par raham farma, ise bakhsh de.'" }
    ],
    summaryMessage: "Ba-jamat namaz akele namaz se 25 guna afzal hai; wudu ke sath masjid aane wale ke har qadam par darjat buland hote hain aur farishte uski bakhshish ki dua karte hain.",
    summaryMessageEnglish: "Congregational prayer surpasses solitary prayer by twenty-five degrees; every step toward the mosque elevates spiritual rank, expiates sins, and summons angelic supplications."
  },
  313: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Pachchis Darje Fazilat", text: "Nabi (ﷺ) ne farmaya: 'Aadmi ki jamat ke sath namaz uski akele namaz se pachchis guna zyada ajar rakhti hai.'" }
    ],
    summaryMessage: "Masjid ki jamat musalmanon ke ijtemai shaoor aur roohani taraqqi ka behtareen markaz hai.",
    summaryMessageEnglish: "The communal congregation in the mosque fosters collective spiritual consciousness and amplifies divine blessings multifold."
  },
  314: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Abu Zinad ne A'raj ke raste se Abu Hurairah se yahi 25 darje wali riwayat naqal farmai." }
    ],
    summaryMessage: "Ba-jamat namaz ki fazilat par mutaddid asnaad se ahadees marwi hain jo iski azeem ahmiyat par dalalat karti hain.",
    summaryMessageEnglish: "The multiplicity of authentic narrations emphasizing congregational superiority corroborates its indispensable station in Islamic life."
  },
  315: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Pachchis Namazon Ke Barabar", text: "Rasoolullah (ﷺ) ne farmaya: 'Jamat ke sath ada ki gayi namaz pachchis namazon ke ajar ke barabar hai.'" }
    ],
    summaryMessage: "Ek waqt ki jamat se insaan ko 25 namazon ka sawab haasil hota hai jo Allah Ta'ala ka be-misaal fazl hai.",
    summaryMessageEnglish: "Attending a single congregational prayer yields the magnificent divine reward equivalent to twenty-five individual prayers."
  },
  316: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Imam Ke Sath Namaz", text: "Rasoolullah (ﷺ) ne farmaya: 'Imam ke sath namaz padhna akele namaz padhne se pachchis darje afzal hai.'" }
    ],
    summaryMessage: "Imam ki iqtida mein saf-basta hokar khade hona dilo mein ulfat aur a'maal mein noor paida karta hai.",
    summaryMessageEnglish: "Standing shoulder-to-shoulder behind an Imam weaves communal brotherhood and infuses deeds with radiant divine acceptance."
  },
  317: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Sattaees (27) Darje Fazilat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jamat ki namaz akele namaz padhne se sattaees (27) darje zyada fazilat rakhti hai.'" }
    ],
    summaryMessage: "Sattaees guna ajar momin ko masjid ki jamat mein shamil hone ka shouq aur jazba ata karta hai.",
    summaryMessageEnglish: "The twenty-seven-fold multiplier reported by Ibn Umar provides a stirring incentive for every believer to frequent the house of Allah."
  },
  318: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Misl Hadees", text: "Ubaidullah ne Nafi' ke zariye Sayyidina Ibn Umar (رضي الله عنهما) se yahi 27 darje wali riwayat naqal farmai." }
    ],
    summaryMessage: "Sahih Bukhari aur Sahih Muslim dono mein jamat ki 27 darje fazilat ki hadith intehai saheeh tareen darje par sabit hai.",
    summaryMessageEnglish: "Both primary Sahih collections corroborate the twenty-seven-fold excellence of congregational prayer with unimpeachable authenticity."
  },
  319: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Bees Se Zyada Darjaat", text: "Ibn Numair ne apne walid se riwayat kiya ke Rasoolullah (ﷺ) ne bees se zyada darjaat ka ajar bayan farmaya." }
    ],
    summaryMessage: "Allah Ta'ala ki rehmat be-paya hai, jamat ke ajar mein 20 se lekar 27 guna tak ka azeem azafa farmata hai.",
    summaryMessageEnglish: "Divine generosity multiplies the spiritual merits of congregational attendance beyond twenty to twenty-seven celestial ranks."
  },
  320: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Takhfeef-o-Afzaliyat", text: "Rasoolullah (ﷺ) ne farmaya ke jamat ki namaz akele par bees se zyada darjaat fauqiyat rakhti hai." }
    ],
    summaryMessage: "Har musalman ko chahiye ke akele padhne ki bajaye ba-jamat namaz ki koshish kare.",
    summaryMessageEnglish: "Every believer should strive unremittingly to pray in congregation rather than settling for individual performance."
  },
  321: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Ghar Jalane Ka Irada", text: "Rasoolullah (ﷺ) ne ba'az namazon mein kuch logon ko ghaib paya to farmaya: 'Mera irada hua ke kisi shakhs ko hukm doon ke wo logon ko namaz padhaye, phir main un mardon ke paas jaaoon jo jamat mein nahi aate aur lakdiyon ke gath-on samet unke gharon ko aag laga doon!'" }
    ],
    summaryMessage: "Jamat ko bila-uzr chhodne walon par Huzoor (ﷺ) ka ghar jalane ka irada zahir karna is baat ki daleel hai ke mardon ke liye masjid ki jamat intehai takeedi wajib ya sunnat-e-muakkadah hai.",
    summaryMessageEnglish: "The stern prophetic inclination to torch the dwellings of absent men underscores the paramount necessity of congregational attendance for able-bodied men."
  },
  322: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Munafiqeen Par Bhaari Namazein", text: "Rasoolullah (ﷺ) ne farmaya: 'Munafiqon par Isha aur Fajr ki namaz se zyada bhaari koi namaz nahi hai.'" },
      { label: "Ghutno Ke Bal Aana", text: "'Agar wo jaan lete ke in do namazon mein kitna ajar-o-sawab hai, to wo inme zaroor aate khwah unhe ghutno ke bal ghaseet kar hi kyun na aana padta!'" },
      { label: "Aag Lagane Ki Dhamki", text: "'Mera dil chahta hai ke muezzin ko iqamat ka hukm doon aur un logon ke ghar un par phoonk doon jo jamat mein hazir nahi hote.'" }
    ],
    summaryMessage: "Fajr aur Isha ki namazein nifaaq ka paimana hain; susti chhod kar ghutno ke bal ghisat kar bhi jamat mein aane ki fazilat hai.",
    summaryMessageEnglish: "Fajr and Isha serve as decisive touchstones separating hypocritical lethargy from genuine faith; even crawling on knees to reach them is worthwhile."
  },
  323: {
    hinglishNarrator: "Riwayat hai: Sayyidina Hammam bin Munabbih (رحمة الله عليه) se:",
    bullets: [
      { label: "Hammam Ka Sahifa", text: "Unhone Abu Hurairah (رضي الله عنه) se naqal kiya ke Rasoolullah (ﷺ) ne farmaya: 'Mera irada hua ke lakdiyan jama karwaoon, namaz ki azaan ho, phir un logon ke paas jaaoon aur unke ghar aag se jala doon.'" }
    ],
    summaryMessage: "Sahifa-e-Hammam bin Munabbih hadith ki qadeem tareen mustanad tehreeron mein se hai jo is takeedi farman ki tasdeeq karta hai.",
    summaryMessageEnglish: "The pristine parchment of Hammam bin Munabbih confirms with early textual precision the grave gravity of deserting congregational worship."
  },
  324: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi yahi bayan hua ke Huzoor (ﷺ) ne jamat se piche rehne walo ke gharon ko aag lagane ka qasd farmaya." }
    ],
    summaryMessage: "Namaz-e-ba-jamat se be-parwahi momin ki shaan ke khilaf hai.",
    summaryMessageEnglish: "Indifference toward congregational prayers directly contradicts the vibrant fidelity expected of a committed Muslim."
  },
  325: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Jumu'ah Se Ghaib Log", text: "Rasoolullah (ﷺ) ne un logon ke bare mein farmaya jo Jumu'ah ki namaz se baghair uzr ke piche reh jate hain: 'Mera dil chahta hai ke kisi shakhs ko namaz padhane ka hukm doon, phir un logon ke gharon ko un par aag laga kar jala doon jo Jumu'ah mein nahi aate.'" }
    ],
    summaryMessage: "Jumu'ah ki namaz tark karna azeem gunah-e-kabeera hai jiske nateeje mein dil par mohar lag jati hai.",
    summaryMessageEnglish: "Willful desertion of the Friday Jumu'ah prayer constitutes a grave transgression risking spiritual ruin and the sealing of one's heart."
  },
  326: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Nabina Sahabi Ki Arz", text: "Ek nabina shakhs (Sayyidina Abdullah bin Umm Maktum) Rasoolullah (ﷺ) ki khidmat mein hazir hue aur arz kiya: 'Ya Rasoolullah! Mera koi rehnuma nahi jo mujhe haath pakad kar masjid laye, to kya mere liye ghar mein namaz padhne ki rukhsaat hai?'" },
      { label: "Nabi (ﷺ) Ka Sawal Aur Hukm", text: "Pehle to Nabi (ﷺ) ne unhe ijazat di, lekin jab wo wapis muray to Aap ne pukara aur poocha: 'Kya tum namaz ki azaan sunte ho?' Unhone kaha: 'Jee haan.' Aap (ﷺ) ne farmaya: 'To phir azaan ka jawab do (masjid aao, main tumhare liye koi rukhsaat nahi pata).'" }
    ],
    summaryMessage: "Jab ek nabina sahabi ko jiska koi rasta dikhane wala bhi na tha azaan sunne par masjid aane ka hukm mila, to aam tandrust afraad ke liye jamat se peeche rehne ka koi jawaz nahi banta.",
    summaryMessageEnglish: "When even a sightless companion lacking a walking guide was instructed to attend upon hearing the Adhan, able-bodied individuals possess zero excuse to forgo congregation."
  },
  327: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Sahaba Ka Dor Aur Jamat", text: "Unhone farmaya: 'Humne apne daur mein dekha ke namaz-e-jamat se wahi shakhs piche rehta tha jiska nifaaq sab par khula aur maloom hota tha, ya fir koi shadeed beemar hota tha.'" },
      { label: "Do Aadmiyo Ka Sahara", text: "'Yahan tak ke beemar aadmi ko do aadmion ke kandho ka sahara dekar laya jata aur use saf mein khada kiya jata tha.'" }
    ],
    summaryMessage: "Sahaba-e-kiram shadeed beemari ki halat mein bhi do afrad ke sahare se ghisat kar masjid aate the taake jamat ka thawab fa'ut na ho.",
    summaryMessageEnglish: "Companions endured severe illnesses supported between two comrades just to stand upright in the congregational rows, proving immense reverence for the mosque."
  },
  328: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Musalman Hone Ki Halat Mein Mulaqat", text: "Unhone farmaya: 'Jo shakhs kal qayamat ke din Allah Ta'ala se musalman hone ki halat mein milna chahta hai, use chahiye ke in paanchon namazon ki wahan hifazat kare jahan azaan di jati hai (masajid mein).'" },
      { label: "Sunan-ul-Huda", text: "'Allah ne tumhare Nabi (ﷺ) ke liye Sunan-ul-Huda (hidayat ke tareeqe) muqarrar farmaye hain, aur yeh namazein Sunan-ul-Huda mein se hain. Agar tum apne gharon mein namaz padhne lago jaise yeh peeche rehne wala padhta hai, to tum apne Nabi ki sunnat ko chhod doge, aur agar apne Nabi ki sunnat chhod doge to gumrah ho jaoge.'" }
    ],
    summaryMessage: "Masjid mein ba-jamat namaz padhna Sunan-ul-Huda hai; isko chhod kar gharon mein akele namaz padhne ki aadat daalna gumraahi ka darwaza kholta hai.",
    summaryMessageEnglish: "Attending congregational prayers in mosques embodies the 'Paths of Guidance'; forsaking them for solitary home prayer represents abandonment of the prophetic way and leads to spiritual misdirection."
  },
  329: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu al-Sha'tha' al-Muharibi (رحمة الله عليه) se:",
    bullets: [
      { label: "Azaan Ke Baad Masjid Se Nikalna", text: "Hum Sayyidina Abu Hurairah (رضي الله عنه) ke sath masjid mein baithe the ke muezzin ne azaan di. Usi dauran ek shakhs uth kar masjid se bahar nikalne laga." },
      { label: "Abu Hurairah (رضي الله عنه) Ka Farman", text: "Abu Hurairah ne use ghoor kar dekha yahan tak ke wo darwaze se bahar nikal gaya, phir farmaya: 'Is shakhs ne bila-shuba Abu al-Qasim (ﷺ) ki na-farmani ki hai.'" }
    ],
    summaryMessage: "Azaan hone ke baad baghair kisi shadeed majboori ya uzr ke masjid se nikal jana najaiz aur Rasoolullah (ﷺ) ki nafarmani hai.",
    summaryMessageEnglish: "Exiting the mosque after the Adhan without a pressing legitimate necessity constitutes direct disobedience to the Prophet Abu al-Qasim (ﷺ)."
  },
  330: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu al-Sha'tha' al-Muharibi (رحمة الله عليه) se apne walid ke hawale se:",
    bullets: [
      { label: "Misl Riwayat", text: "Unhone apne walid se suna ke unhone Abu Hurairah (رضي الله عنه) ko yahi kehte suna ke azaan ke baad masjid chhod kar jane wale ne Rasoolullah (ﷺ) ki na-farmani ki." }
    ],
    summaryMessage: "Masjid mein dakhil hone ke baad jab azaan ho jaye to farz namaz ba-jamat ada karke hi bahar nikalna chahiye.",
    summaryMessageEnglish: "Once inside the sanctuary and the call to prayer is proclaimed, one should remain to participate in the congregation before departing."
  },
  331: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abd al-Rahman bin Abi Amrah (رحمة الله عليه) se:",
    bullets: [
      { label: "Uthman (رضي الله عنه) Ka Amal", text: "Sayyidina Uthman bin Affan (رضي الله عنه) Maghrib ke baad masjid mein aaye aur akele baith gaye. Main bhi unke paas ja kar baith gaya." },
      { label: "Isha Aur Fajr Ki Jamat Ka Ajar", text: "Sayyidina Uthman ne farmaya: 'Aye Bhatije! Maine Rasoolullah (ﷺ) ko farmate suna: Jisne Isha ki namaz jamat ke sath padhi to goya usne aadhi raat qiyam kiya, aur jisne Fajr ki namaz bhi jamat ke sath padhi to goya usne poori raat namaz padhi.'" }
    ],
    summaryMessage: "Isha aur Fajr ki jamat mein shirkat se poori raat ke nafl shab-bedari ka kamil sawab naseeb hota hai.",
    summaryMessageEnglish: "Offering Isha in congregation equals spending half the night in vigilant prayer, while attending Fajr in congregation equals a full night of continuous worship."
  },
  332: {
    hinglishNarrator: "Riwayat hai: Sayyidina Uthman bin Affan (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Abu Sahl Ki Riwayat", text: "Abu Sahl Uthman bin Hakeem ne Abd al-Rahman bin Abi Amrah ke raste se yahi riwayat mukammal alfaz ke sath naqal farmai." }
    ],
    summaryMessage: "Yeh hadith ummat-e-Muhammadiyyah ke liye azeem tohfa hai ke do namazon ki jamat se poori raat ki ibadat ka ajar likh diya jata hai.",
    summaryMessageEnglish: "This hadith provides an immense divine concession, conferring the reward of an entire night's sleepless devotion upon those observing Isha and Fajr in assembly."
  },
  333: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jundab bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Allah Ki Zimmedari (Dhimmah)", text: "Rasoolullah (ﷺ) ne farmaya: 'Jis shakhs ne subah (Fajr) ki namaz ada ki, wo Allah ki panah aur hifazat (dhimmah) mein aa gaya.'" },
      { label: "Allah Ke Dhimmah Se Dushmani Ki Tanbih", text: "'Khabardar! Allah Ta'ala tumse apni panah mein shamil shakhs ke bare mein koi mutalba na kare, kyunke jisse Wo aisa mutalba karega use pakad kar aundhe moonh jahannam mein phenk dega.'" }
    ],
    summaryMessage: "Fajr ki namaz padhne wala shakhs Allah ki amaan aur hifazat mein hota hai; aise nek musalman ko takleef dena Allah ke qahr ko dawat dena hai.",
    summaryMessageEnglish: "Whoever offers the dawn prayer enters into the divine sanctuary and protection of Allah; harming such a devotee invites severe divine retribution."
  },
  334: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jundab bin Qasri (رضي الله عنه) se:",
    bullets: [
      { label: "Fajr Ki Hifazat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jo subah ki namaz padhta hai wo Allah ke ahad aur zimme mein rehta hai, pas Allah ke zimme mein khiyanat na karo.'" }
    ],
    summaryMessage: "Fajr ki pabandi insaan ko shaitan ke sharr aur dunya ke tamam haadsaat se Allah ki hifazat mein le leti hai.",
    summaryMessageEnglish: "Commencing the day with dawn prayer wraps the servant in comprehensive divine shielding against spiritual and mundane perils."
  },
  335: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jundab bin Sufyan (رضي الله عنه) se:",
    bullets: [
      { label: "Misl Riwayat", text: "Jundab bin Sufyan ne isi sanad se riwayat kiya ke Rasoolullah (ﷺ) ne farmaya ke subah ki namaz padhne wala Allah ke zimme mein hai." }
    ],
    summaryMessage: "Momin ki subah ka aaghaz sajde se hona chahiye taake poora din barkat aur aman mein guzre.",
    summaryMessageEnglish: "Beginning the morning in sacred prostration infuses every subsequent hour of the day with serenity, purpose, and barakah."
  },
  336: {
    hinglishNarrator: "Riwayat hai: Sayyidina Mahmud bin al-Rabi' (رضي الله عنه) se, Sayyidina Itban bin Malik (رضي الله عنه) ke hawale se:",
    bullets: [
      { label: "Itban (رضي الله عنه) Ki Beemari Aur Sailab", text: "Itban bin Malik (jo Badr ke ghazi the) ne Rasoolullah (ﷺ) se arz kiya: 'Ya Rasoolullah! Meri nazar kamzor ho gayi hai, aur mere aur meri qaum ki masjid ke darmiyan barsati naala behta hai, jab barish ho to mere liye masjid jana dushwar ho jata hai.'" },
      { label: "Nabi (ﷺ) Ko Ghar Bulana", text: "'Meri khwahish hai ke Aap mere ghar tashreef layein aur kisi jagah namaz ada farmayein taake main use apni namaz ki jagah bana loon.' Rasoolullah (ﷺ) ne farmaya: 'Main anqareeb aisa karoonga.'" },
      { label: "Nabi (ﷺ) Ki Tashreef Aawri", text: "Agli subah dhoop chadhe Rasoolullah (ﷺ) aur Sayyidina Abu Bakr tashreef laye. Huzoor ne pucha: 'Ghar ke kis hisse mein tum chahte ho ke main namaz padhoon?' Unhone ishara kiya, to Huzoor ne Takbeer kahi, piche humne saf banayi aur Aapne do rak'atein padhai." },
      { label: "Malik bin Dukhshum Ka Tazkirah", text: "Ghar walo ne Huzoor ke liye Khazeerah (gosht aur aate ka khana) pakaya. Mohalle ke log jama ho gaye aur ba'az ne kaha: 'Malik bin Dukhshum kahan hai? Wo to munafiq hai.' Rasoolullah (ﷺ) ne farmaya: 'Aisa mat kaho! Kya tum nahi dekhte ke usne {لَا إِلٰهَ إِلَّا الله} kaha hai aur is se uska maqsad Allah ki raza hai? Allah ne har us shakhs par jahannam haraam kar di hai jo khuloos-e-dil se kalma-e-tauheed padhta hai.'" }
    ],
    summaryMessage: "Uzr (jaise binayi ka kamzor hona ya raste mein sailab) ki soorat mein ghar par namaz padhna jaiz hai, aur khuloos-e-dil se La Ilaha Illallah kehne wale par jahannam haraam ho jati hai.",
    summaryMessageEnglish: "Physical infirmity and perilous flash floods constitute valid excuses for praying at home; sincere proclamation of the Tawheed shields the believer eternally from Hellfire."
  },
  337: {
    hinglishNarrator: "Riwayat hai: Sayyidina Itban bin Malik (رضي الله عنه) se mukhtasar sanad se:",
    bullets: [
      { label: "Misl Waqia", text: "Itban bin Malik ne isi tarah bayan kiya ke Nabi (ﷺ) ne unke ghar aakar do rak'atein padhai aur Malik bin Dukhshum ke bare mein farmaya ke jo khuloos se kalma padhe use aag nahi chhu sakti." }
    ],
    summaryMessage: "Bila-tahqeeq kisi musalman ko munafiq kehna qata'an mana hai; zawaahir aur dil ke ikhlaas ka faisla Allah ke haath mein hai.",
    summaryMessageEnglish: "Rashly accusing fellow believers of hypocrisy is strictly forbidden; true inward sincerity is judged solely by Almighty Allah."
  },
  338: {
    hinglishNarrator: "Riwayat hai: Sayyidina Mahmud bin al-Rabi' (رضي الله عنه) se:",
    bullets: [
      { label: "Bachpan Ki Yaad (Dhol Ki Kulli)", text: "Unhone farmaya: 'Mujhe achhi tarah yaad hai ke jab main paanch baras ka larka tha to Rasoolullah (ﷺ) ne hamare kuye ke dol se paani ka ghoont lekar mere chehre par kulli (fawwara) farmayi thi.'" }
    ],
    summaryMessage: "Rasoolullah (ﷺ) bachhon ke sath intehai shafqat aur laad-pyar farmate the, aur sahaba ki bachpan ki baatein bhi hadith ke sahih naqal hone ka saboot hain.",
    summaryMessageEnglish: "The Prophet's playful, tender interactions with young children reflect his boundless warmth, while Companions' childhood memories demonstrate immaculate historic recall."
  },
  339: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Dadi Mulaikah Ki Dawat", text: "Unki dadi Mulaikah (رضي الله عنها) ne Rasoolullah (ﷺ) ke liye khana pakaya aur dawat di. Aap (ﷺ) ne khana tanawul farmaya, phir farmaya: 'Utho, main tumhe namaz padha doon.'" },
      { label: "Purani Haseer (Chatai) Par Namaz", text: "Sayyidina Anas farmate hain: Maine apni ek chatai uthayi jo muddat tak istemal ki wajah se kaali ho chuki thi, uspe maine paani chhidka (taake narm aur saaf ho jaye). Phir Rasoolullah (ﷺ) uspe khade hue, main aur ek yateem bachha Aapke piche khade hue, aur budhi aurat (Mulaikah) hamare piche khadi hui, aur Aapne hamein do rak'atein padhai." }
    ],
    summaryMessage: "Ghar mein nafl namaz ba-jamat padhna, safon mein mardon ka aage aur auraton ka peeche akele saf banana, aur paak chatai par namaz padhna sunnat se saabit hai.",
    summaryMessageEnglish: "Offering voluntary prayers in congregation at home, positioning men in forward rows and women in the rear, and praying upon clean palm mats are all established sunnahs."
  },
  340: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Husn-e-Khulq", text: "Rasoolullah (ﷺ) tamaam logon mein sab se behtareen akhlaaq ke maalik the. Ba'az auqat namaz ka waqt hamare ghar mein ho jata jabke Aap hamare haan tashreef farma hote." },
      { label: "Bichhone Par Namaz", text: "To Aap (ﷺ) us bichhone par namaz padhte jis par Aap baithe hote the, hum us par paani chhidak dete aur Huzoor usi par namaz ada farmate the." }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ki saadgi aur tawazu ka aalam yeh tha ke ghar ke aam bichhone aur chatai par bila-takalluf namaz ada farma lete the.",
    summaryMessageEnglish: "The pristine humility of the Prophet (ﷺ) shone through his readiness to pray upon ordinary household mats without ostentation or rigid formalities."
  },
  341: {
    hinglishNarrator: "Riwayat hai: Sayyidina Thabit al-Bunani se, unhone Anas (رضي الله عنه) se:",
    bullets: [
      { label: "Ghar Mein Huzoor (ﷺ) Ki Tashreef Aawri", text: "Nabi Kareem (ﷺ) hamare ghar tashreef laye aur ghar mein mere, meri walidah (Umm Sulaim) aur meri khala (Umm Haram) ke siwa koi na tha." },
      { label: "Nabi (ﷺ) Ka Imamat Karna", text: "Aap (ﷺ) ne farmaya: 'Utho, main tumhe namaz padhaoon.' Unhone hamein farz ke alawah (nafl) namaz padhai, mujhe apne dayein taraf khada kiya aur aurat ko hamare peeche khada kiya." },
      { label: "Ahl-e-Khana Ke Liye Dua", text: "Phir Aap (ﷺ) ne hamare ahl-e-bait ke liye dunya aur aakhirat ki har bhalai ki dua farmai. Meri maa ne kaha: 'Ya Rasoolullah! Apne is chhotay khadim (Anas) ke liye dua farmaiye.' To Aapne mere liye har khair ki dua ki aur aakhir mein farmaya: 'Aye Allah! Iske maal aur aulaad mein azafa farma aur jo kuch tu ise ata kare usme barkat daal.'" }
    ],
    summaryMessage: "Nafl namaz mein akela muqtadi imam ke dayein janib khada hota hai, aur bache ke liye saalha-saal dunya-o-aakhirat ki barkat ki dua mangna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "A single follower stands to the right of the Imam in prayer; supplications for righteous lineage, abundant sustenance, and barakah yield lifelong divine fruits."
  },
  342: {
    hinglishNarrator: "Riwayat hai: Sayyidina Musa bin Anas se, unhone apne walid Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Misl Riwayat", text: "Nabi (ﷺ) ne unke ghar mein namaz padhai, Anas ko apne piche ya dayein taraf khada kiya aur Umm Sulaim ko unke peeche khada kiya." }
    ],
    summaryMessage: "Namaz mein saf-bandi ke usool wazeh hain: mard aage honge aur khawateen piche alag saf banayengi.",
    summaryMessageEnglish: "Gender row alignment in prayer is definitively structured with men occupying forward spaces and women forming subsequent rows behind."
  },
  343: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas (رضي الله عنه) se Shu'bah ke zariye:",
    bullets: [
      { label: "Misl Hadees", text: "Shu'bah ne isi sanad se riwayat naqal ki ke Rasoolullah (ﷺ) ne unhe aur unki walidah ko namaz padhai." }
    ],
    summaryMessage: "Ghar ke afrad ke sath mil kar ba-jamat nafl namaz padhna ghar mein noor aur barkat ka sabab banta hai.",
    summaryMessageEnglish: "Praying voluntary prayers collectively within household walls infuses the home with spiritual illumination, serenity, and harmony."
  },
  344: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidah Maimunah (رضي الله عنها) se:",
    bullets: [
      { label: "Bistar Ke Barabar Namaz", text: "Unhone farmaya: 'Rasoolullah (ﷺ) namaz padhte the aur main Aapke barabar mein bistar par laiti hoti thi, aur main haiz ki halat mein hoti thi.'" },
      { label: "Kapde Ka Chhoona", text: "'Kabhi kabhar jab Aap sajdah karte to Aapka kapda mujhe chhoo jata tha, aur Aap (ﷺ) khumrah (chhoti chatai) par sajdah farmate the.'" }
    ],
    summaryMessage: "Namaz padhte waqt barabar mein haiz wali aurat ka sona jaiz hai aur khumrah (chhoti chatai) par sajdah karna sunnat hai.",
    summaryMessageEnglish: "Prostrating upon a compact palm mat (khumrah) is authentically verified, and praying alongside resting family members remains unblemished."
  },
  345: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    bullets: [
      { label: "Haseer (Chatai) Par Namaz", text: "Unhone farmaya ke wo Rasoolullah (ﷺ) ki khidmat mein hazir hue to unhone Aap (ﷺ) ko ek haseer (khajoor ke patton ki bani chatai) par namaz padhte dekha, jis par Aap sajdah farma rahe the." }
    ],
    summaryMessage: "Zameen, mitti, chatai ya paak farsh par sajdah karna bil-ittifaq jaiz aur sunnat ke ain mutabiq hai.",
    summaryMessageEnglish: "Prostrating upon clean earth, natural palm mats, and woven rugs aligns flawlessly with comprehensive prophetic practice."
  },
  346: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Bazaar Aur Ghar Se Afzal", text: "Rasoolullah (ﷺ) ne farmaya: 'Aadmi ki jamat ke sath namaz uske bazaar ya ghar mein namaz padhne se bees se zyada darje afzal hai.'" },
      { label: "Masjid Ke Qadam", text: "Yeh isliye ke jab wo kamil wudu karke masjid aata hai aur sirf namaz ka irada rakhta hai, to har qadam par uska darja buland hota hai aur gunaah jhadta hai." },
      { label: "Musalsal Namaz Ka Sawab", text: "Aur jab tak wo namaz ke intezar mein baitha rehta hai, wo musalsal namaz hi ki halat mein shumar hota hai." }
    ],
    summaryMessage: "Masjid aane aur namaz ka intezar karne ka har lamha ajar-o-sawab aur gunaaho ki bakhshish ka zariya banta hai.",
    summaryMessageEnglish: "Every measured step toward the house of Allah elevates heavenly honor, while quiet expectation of the prayer sustains continuous reward."
  },
  347: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se A'mash ke zariye:",
    bullets: [
      { label: "Misl Hadees", text: "A'mash ne Abu Saleh ke raste se Abu Hurairah (رضي الله عنه) se yahi hadith mukammal roohani fazail ke sath bayan farmai." }
    ],
    summaryMessage: "Masjid ka intezar momin ke dil ko dunya ki be-saati se nikaal kar aakhirat se jod deta hai.",
    summaryMessageEnglish: "Contemplative waiting within the mosque detaches the heart from transient worldly chaos and anchors it to eternal divine peace."
  },
  348: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Farishton Ki Rehmat Ki Dua", text: "Rasoolullah (ﷺ) ne farmaya: 'Farishte tum mein se us shakhs ke liye musalsal dua karte rehte hain jab tak wo apni us jagah par baitha rahe jahan usne namaz padhi hai.'" },
      { label: "Dua Ke Alfaz", text: "Farishte kehte hain: 'Aye Allah! Ise bakhsh de, Aye Allah! Is par raham farma, jab tak ke wo be-wudu na ho jaye ya kisi ko takleef na de.'" }
    ],
    summaryMessage: "Namaz ke baad apni jagah par baith kar ba-wudu zikr-o-azkaar karna farishton ki maghfirat aur rehmat ki duao ka mustahiq banata hai.",
    summaryMessageEnglish: "Remaining seated in remembrance following prayer with active purification invites incessant angelic prayers for mercy and divine pardon."
  },
  349: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Musalsal Namaz Mein", text: "Rasoolullah (ﷺ) ne farmaya: 'Banda jab tak apni namaz ki jagah par baitha agli namaz ka intezar karta hai, wo goya namaz hi mein hota hai aur farishte us par raham ki dua mangte rehte hain.'" }
    ],
    summaryMessage: "Ek namaz ke baad doosri namaz ke intezar mein rehna 'Ribaat' (sarhad par pehra dene) ke barabar azeem ajar rakhta hai.",
    summaryMessageEnglish: "Anticipating the next prayer while lingering in remembrance parallels spiritual vigilance, constantly counted as active prayer."
  },
  350: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Namaz Ka Qaidi", text: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se har shakhs us waqt tak namaz hi mein shumar hota hai jab tak namaz use roke rakhti hai aur use apne ghar jane se siwaye namaz ke koi cheez mana nahi karti.'" }
    ],
    summaryMessage: "Masjid mein bitaaye gaye lamhaat zaya nahi hote balki aala tareen ibadat ke khazane mein jama hote hain.",
    summaryMessageEnglish: "Time spent secluded in sacred halls awaiting divine assembly is treasured in the highest ledgers of divine acceptance."
  },
  351: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Be-Wudu Hone Tak", text: "Nabi (ﷺ) ne farmaya: 'Tum mein se jo shakhs masjid mein baith kar namaz ka intezar karta hai wo namaz hi mein rehta hai jab tak ke hadas (be-wudu) na ho jaye.'" }
    ],
    summaryMessage: "Wudu ki hifazat roohani paakizgi ki kunji hai jo intezar ke ajar ko qayam rakhti hai.",
    summaryMessageEnglish: "Maintaining ritual purity while in waiting guards the integrity of continuous spiritual reward awarded to the worshipper."
  },
  352: {
    hinglishNarrator: "Riwayat hai: Sayyidina Hammam bin Munabbih se, unhone Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Hammam Ka Sahifa", text: "Unhone Abu Hurairah se yahi hadith riwayat ki ke namaz ka intezar karne wala musalsal namazi shumar hota hai aur farishte uske liye dua karte hain." }
    ],
    summaryMessage: "Ahadees-e-nabawiyyah ka aapas mein ittefaq is baat ka bayyin saboot hai ke yeh ta'leemat bilkul mehfooz hain.",
    summaryMessageEnglish: "Unanimous textual coherence across diverse transmission lines confirms the infallible preservation of prophetic teachings."
  },
  353: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Musa al-Ash'ari (رضي الله عنه) se:",
    bullets: [
      { label: "Sab Se Zyada Ajar Wala", text: "Rasoolullah (ﷺ) ne farmaya: 'Logon mein namaz mein sab se zyada ajar us shakhs ka hai jo sab se door se chalkar masjid aata hai, jitna faasla zyada hoga utna ajar bada hoga.'" },
      { label: "Imam Ke Sath Namaz Ka Intezar", text: "'Aur wo shakhs jo intezar karta hai yahan tak ke imam ke sath namaz padhe, wo us shakhs se ajar mein bohot bada hai jo akele padh kar so jata hai.'" }
    ],
    summaryMessage: "Masjid jitni door ho paidal aane par utna hi zyada sawab milta hai, aur imam ke sath jamat ka intezar akele padh kar so jane se laakh guna behtar hai.",
    summaryMessageEnglish: "The greatest spiritual dividends accrue to worshippers traveling the furthest distances on foot to reach the congregation, patient for the Imam."
  },
  354: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se:",
    bullets: [
      { label: "Door Tareen Ghar Wale Sahabi", text: "Ansar mein se ek shakhs the jinka ghar masjid-e-nabawi se sab se zyada door tha, magar unki koi namaz jamat se kabhi nahi chhootti thi." },
      { label: "Gadhay Ki Tajweez", text: "Unse kaha gaya: 'Kaash tum ek gadha khareed lo jis par andheri raat aur tapte hue ret mein sawaar hokar aa sako?'" },
      { label: "Azeem Jawab", text: "Unhone farmaya: 'Mujhe yeh baat hargiz pasand nahi ke mera ghar masjid ke bilkul paas ho! Main chahta hoon ke mera masjid ki taraf chalna aur wapis mere ghar lautna sab mere aamaal mein likha jaye.' Rasoolullah (ﷺ) ne farmaya: 'Allah ne tumhare liye yeh tamam ajar jama kar diya hai!'" }
    ],
    summaryMessage: "Masjid aane aur ghar wapis jane ke har qadam ka ajar Allah ke haan mehfooz hota hai, isliye door se chalkar aane par khush hona chahiye.",
    summaryMessageEnglish: "Every step taken journeying toward the mosque and returning home is individually inscribed in divine records, amplifying spiritual merit."
  },
  355: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se Taymi ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Taymi ne Abu Uthman ke raste se Ubayy bin Ka'b se isi Ansari sahabi ka waqia mukammal taur par bayan farmaya." }
    ],
    summaryMessage: "Ibadat mein aane wali mashaqqat ajar ko badha deti hai, aur niyat ka ikhlaas azeem fatah lata hai.",
    summaryMessageEnglish: "Honest physical exertion undertaken in sacred devotion compounds divine reward when animated by pure and steadfast intentionality."
  }
};

let output = `// Authentic Book 5 Hadiths (Part 6: Hadiths 301 to 355)
// Total hadiths: 55
// Fully curated in pure Roman Urdu (Hinglish) with structured bullets and unique takeaway summaries

export const curatedB5Part6 = [
`;

for (let id = 301; id <= 355; id++) {
  const h = getH(id);
  const data = part6Data[id];
  if (!data) throw new Error(`Missing curation data for hadith ${id}`);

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

fs.writeFileSync('scripts/curated-b5-part6.mjs', output, 'utf8');
console.log('Successfully wrote scripts/curated-b5-part6.mjs for 55 hadiths!');
