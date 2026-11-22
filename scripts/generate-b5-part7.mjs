import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b5_all_src`);
  return found;
}

const part7Data = {
  356: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se:",
    bullets: [
      { label: "Ansar Ke Sab Se Door Shakhs", text: "Unhone farmaya: Ansar mein se ek shakhs the jinka ghar Madinah ke aakhri kinare par waqia tha aur unka ghar masjid se sab se door tha, magar unki koi namaz jamat se kabhi faut nahi hoti thi." },
      { label: "Gadhay Par Sawari Ka Mashwara", text: "Maine unse kaha: 'Agar tum ek gadha khareed lo jis par andheri raat aur shadeed dhoop mein sawaar hokar aa sako to kitna behtar ho?'" },
      { label: "Qadmon Ka Ajar", text: "Unhone jawab diya: 'Mujhe pasand nahi ke mera ghar masjid ke bilkul barabar ho, kyunke main chahta hoon ke masjid ki taraf mera aana aur wapsi par ghar lautna sab naama-e-a'maal mein likha jaye.' Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala ne tumhare liye yeh poora ajar jama kar diya hai!'" }
    ],
    summaryMessage: "Masjid aane aur wapis jane ke dono safaron ka ajar Allah Ta'ala ke darbar mein mehfooz rehta hai; doori jitni zyada ho ajar utna hi dugna hota hai.",
    summaryMessageEnglish: "Every stride taken toward the mosque and returning back to one's household is meticulously cataloged in divine ledgers, multiplying spiritual honors."
  },
  357: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se Asim ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Asim ne Abu Uthman ke raste se Ubayy bin Ka'b (رضي الله عنه) ka yahi qissa mukammal alfaz ke sath naqal kiya." }
    ],
    summaryMessage: "Nek niyat se ki gayi mushaqqat Allah ki bargah mein azeem martaba dilati hai.",
    summaryMessageEnglish: "Devotional hardships embraced with pure intentionality elevate the believer's standing before Almighty Allah."
  },
  358: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Banu Salima Ka Irada", text: "Unhone farmaya: Hamare ghar masjid-e-nabawi se kafi door the, to humne apne ghar bech kar masjid ke qareeb aane ka faisla kiya." },
      { label: "Nabi (ﷺ) Ka Farman", text: "Rasoolullah (ﷺ) ne hamein is se mana farmaya aur farmaya: 'Aye Banu Salima! Apne gharon mein hi aabaad raho, kyunke tumhare qadam (masjid aane ke nishan) aamaal-naame mein darj kiye jate hain!'" }
    ],
    summaryMessage: "Masjid se door rehne walo ke har qadam par gunah jhadte aur darjaat buland hote hain; isliye Banu Salima ko Rasoolullah (ﷺ) ne doori par rehte hue qadmon ka sawab haasil karne ki hidayat di.",
    summaryMessageEnglish: "The Prophet (ﷺ) advised the Banu Salima clan to retain their distant dwellings, reassuring them that every single footstep trodden toward the sanctuary is permanently rewarded."
  },
  359: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Masjid Ke Qareeb Khali Jagah", text: "Masjid ke ird-gird kuch zameenein khali theen, to Banu Salima ne chaha ke wahan muntaqil ho jayein." },
      { label: "Qadam Likhe Jate Hain", text: "Jab Nabi (ﷺ) ko pata chala to Aapne farmaya: 'Mujhe khabar mili hai ke tum masjid ke paas aana chahte ho?' Unhone kaha: 'Jee haan Ya Rasoolullah!' Aap (ﷺ) ne farmaya: 'Diyarakum tuktab aathaarukum—Apne gharon par qayam raho, tumhare qadam likhe jate hain!'" }
    ],
    summaryMessage: "'Diyarakum tuktab aathaarukum' (apne gharon mein raho, tumhare qadam likhe jate hain) Rasoolullah (ﷺ) ka ek azeem sunheri usool hai jo thakaan ko ajar mein badal deta hai.",
    summaryMessageEnglish: "'Stay in your dwellings, for your footprints are recorded' is a golden prophetic maxim transforming mundane walking fatigue into enduring heavenly merit."
  },
  360: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Ghar Na Badalne Par Khushi", text: "Banu Salima ne farmaya: Jab Rasoolullah (ﷺ) ne yeh farmaya to hamein apne ghar badalna pasand na raha aur hum apni pehli jagah par hi khush rahe." }
    ],
    summaryMessage: "Sahaba-e-kiram ka har faisla Rasoolullah (ﷺ) ke irshaad par mukammal itminan aur shouq ke sath jhuk jata tha.",
    summaryMessageEnglish: "The Companions cheerfully adapted their entire living arrangements in immediate submission to prophetic counsel."
  },
  361: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Ghar Se Ba-Wudu Nikalna", text: "Rasoolullah (ﷺ) ne farmaya: 'Jis shakhs ne apne ghar mein paakizgi haasil ki (achhi tarah wudu kiya), phir Allah ke gharon mein se kisi ghar (masjid) ki taraf chala taake Allah ke farzon mein se kisi farz ko ada kare...'" },
      { label: "Qadmon Ka Inaam", text: "'...To uske do qadmon mein se ek qadam uske gunaah ko girata hai aur doosra qadam uska ek darja buland karta hai.'" }
    ],
    summaryMessage: "Ghar se kamil wudu karke farz namaz ke liye masjid jane wale ke har qadam par gunaah maaf hota hai aur aakhirat ka darja buland hota hai.",
    summaryMessageEnglish: "Purifying oneself meticulously at home before setting out to observe an obligatory prayer transforms alternate footsteps into sin expiation and heavenly rank elevation."
  },
  362: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Fazilat", text: "Is sanad mein bhi wahi bayan hai ke ghar se wudu karke nikalne wale ke qadam gunaah mitaate aur darjaat buland karte hain." }
    ],
    summaryMessage: "Masjid ka rasta jannat ki raahon mein se ek roshan rasta ban jata hai jab niyat paakizgi aur ibadat ki ho.",
    summaryMessageEnglish: "The walkway to the sanctuary becomes a celestial highway to Paradise when motivated by pure worship and ritual purity."
  },
  363: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Panch Namazon Ki Misaal", text: "Rasoolullah (ﷺ) ne farmaya: 'Paanchon namazon ki misaal aisi hai jaise kisi shakhs ke darwaze par ek gehri behti hui meethi nehar ho, jisme wo har roz paanch martaba ghusl karta ho.'" },
      { label: "Misaal Ka Nateeja", text: "Aap (ﷺ) ne farmaya: 'Kya uske jism par koi mail-kuchail baqi reh sakti hai?' Sahaba ne kaha: 'Hargiz nahi!' Aap (ﷺ) ne farmaya: 'Isi tarah Allah Ta'ala paanchon namazon ke zariye tamaam gunahon ko mita deta hai.'" }
    ],
    summaryMessage: "Paanch waqt ki namaz roohani aab-e-hayat hai jo insaan ke dil aur aamaal se har tarah ke sagheera gunahon aur aaloodgiyon ko dho daalti hai.",
    summaryMessageEnglish: "The five daily prayers resemble an abundant, cleansing river outside one's threshold; bathing within it five times daily washes away every trace of minor sin."
  },
  364: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ata' bin Yasar se, unhone Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Masjid Ki Aamad-o-Raft", text: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs subah ya shaam masjid jata hai, to jab jab wo subah ya shaam jata hai, Allah Ta'ala uske liye jannat mein mehmaandari (Nuzul) ka ehtimam farmata hai.'" }
    ],
    summaryMessage: "Subah-o-shaam masjid jane wale ko Allah Ta'ala jannat mein khas mehmaan banata hai aur uske liye azeem roohani ziafat tayyar rakhta hai.",
    summaryMessageEnglish: "For every dawn or evening venture to the mosque, Allah prepares an exquisite, honorable hospitable banquet (Nuzul) for the servant in eternal Paradise."
  },
  365: {
    hinglishNarrator: "Riwayat hai: Sayyidina Simak bin Harb se:",
    bullets: [
      { label: "Jabir bin Samurah (رضي الله عنه) Se Sawal", text: "Maine Sayyidina Jabir bin Samurah (رضي الله عنه) se poocha: 'Kya aap Rasoolullah (ﷺ) ki majlis mein baithte the?'" },
      { label: "Fajr Ke Baad Ka Ma'mool", text: "Unhone farmaya: 'Haan, aksar baitha karta tha. Rasoolullah (ﷺ) jis jagah Fajr ki namaz padhte the, wahan se us waqt tak nahi uthte the jab tak sooraj poori tarah tulu na ho jata.'" },
      { label: "Jahiliyyah Ki Baatein Aur Muskurahat", text: "'Jab sooraj nikal jata to Aap uthte the. Is dauran Sahaba dor-e-jahiliyyah ki baatein aur ashaar sunate aur hanste the, aur Rasoolullah (ﷺ) muskura diya karte the.'" }
    ],
    summaryMessage: "Fajr ke baad apni namaz ki jagah par sooraj nikalne tak baith kar zikr karna sunnat-e-nabawi hai; is majlis mein ba-adab hansi mazaq aur baatein jaiz hain.",
    summaryMessageEnglish: "Lingering in remembrance at one's prayer spot following dawn until sunrise constitutes an established prophetic sunnah, adorned with gentle smiling and dignified camaraderie."
  },
  366: {
    hinglishNarrator: "Riwayat hai: Sayyidina Simak se, Jabir bin Samurah (رضي الله عنه) ke hawale se:",
    bullets: [
      { label: "Chahar-Zanu (Murabba) Baithna", text: "Jab Nabi Kareem (ﷺ) Fajr padha chukte to sooraj achhi tarah nikalne tak chahar-zanu (murabba/palthi maar kar) baithte the." }
    ],
    summaryMessage: "Namaz ke baad zikr-o-azkaar ke dauran murabba (sukoon se palthi maar kar) baithna sunnat-e-Rasool hai.",
    summaryMessageEnglish: "Sitting cross-legged in calm contemplative repose after the dawn prayer until sunrise embodies the serene physical posture of the Prophet (ﷺ)."
  },
  367: {
    hinglishNarrator: "Riwayat hai: Sayyidina Simak se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Simak ne isi sanad se riwayat naqal ki magar isme chahar-zanu baithne ka zikr nahi kiya." }
    ],
    summaryMessage: "Hadith ke riwayati mutoon ki hifazat aala tareen muhtat tareeqe se anjam di gayi hai.",
    summaryMessageEnglish: "Immaculate fidelity in transmitting hadith texts preserves minute distinctions across multiple narration chains."
  },
  368: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Allah Ko Mehboob Tareen Jagah", text: "Rasoolullah (ﷺ) ne farmaya: 'Zameen par Allah Ta'ala ko sab se zyada mehboob jagah uski masajid hain.'" },
      { label: "Allah Ko Mabghooz Tareen Jagah", text: "'Aur zameen par Allah Ta'ala ke nazdeek sab se zyada mabghooz (napasandeeda) jagah bazaar hain (kyunke wahan jhoot, dhoka aur ghaflat zyada hoti hai).'" }
    ],
    summaryMessage: "Masajid zameen par Allah ke noor aur rehmat ke marakaz hain jabke bazaar ghaflat aur firaib ki aamaajgah hain; isliye dil ka talluq masjid se mazboot hona chahiye.",
    summaryMessageEnglish: "Mosques are the most beloved places on earth to Allah, while markets are the most detested due to prevailing deceit, oath-breaking, and spiritual heedlessness."
  },
  369: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    bullets: [
      { label: "Teen Afraad Ka Giroh", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab teen afraad hon to un mein se ek shakhs unki imamat kare.'" },
      { label: "Imamat Ka Mustahiq", text: "'Aur un mein imamat ka sab se zyada haqdaar wo shakhs hai jo Quran ka sab se bada qari (aur aalim) ho.'" }
    ],
    summaryMessage: "Jamat ke ahem tareen mansab (imamat) ke liye sab se pehla mayaar Quran Majeed ki tilawat aur uske ahkaam ka ilm hai.",
    summaryMessageEnglish: "When three individuals gather, congregational prayer becomes incumbent; leadership belongs primarily to the one best versed in the recitation and knowledge of the Qur'an."
  },
  370: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se Qatadah ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Qatadah ne Abu Nadrah ke raste se Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se yahi hadith riwayat ki." }
    ],
    summaryMessage: "Quran ke huffaz aur ahl-e-ilm ko musalmanon ki qiyadat aur imamat mein hamesha awwaliyat haasil honi chahiye.",
    summaryMessageEnglish: "Scholars and reciters well grounded in the Holy Qur'an legitimately hold priority in spiritual and liturgical leadership."
  },
  371: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se teesri sanad se:",
    bullets: [
      { label: "Misl Bayan", text: "Is sanad mein bhi wahi hukm hai ke teen afrad mein se jo sab se behtar qari ho wo unki imamat karwaye." }
    ],
    summaryMessage: "Imamat mein mayaar sifarish ya umar nahi balki deen aur Quran ki fehm aur hifz hai.",
    summaryMessageEnglish: "Spiritual qualifications in prayer leadership are firmly anchored in meritocratic mastery of sacred scripture and devotion."
  },
  372: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Ansari (رضي الله عنه) se:",
    bullets: [
      { label: "Imamat Ka Asal Haqdaar (Aqr'ahum)", text: "Rasoolullah (ﷺ) ne farmaya: 'Qaum ki imamat wo shakhs kare jo Allah ki Kitab ka sab se bada qari aur aalim ho.'" },
      { label: "Agar Qira'at Mein Barabar Hon", text: "'Agar wo qira'at mein barabar hon, to wo jo Sunnat ka sab se zyada ilm rakhta ho.'" },
      { label: "Agar Sunnat Mein Bhi Barabar Hon", text: "'Agar wo Sunnat ke ilm mein bhi barabar hon, to wo jisne pehle hijrat ki ho; aur agar hijrat mein bhi barabar hon, to wo jo umar mein sab se bada ho (ya jisne pehle Islam qabool kiya ho).'" },
      { label: "Sultanat Aur Zaati Ghar Mein Imamat", text: "'Aur koi shakhs kisi doosre shakhs ki saltanat ya uske ghar mein uski ijazat ke baghair imamat na kare, aur na hi uske ghar mein uski makhsoos jagah (masnad) par uski ijazat ke baghair baithe.'" }
    ],
    summaryMessage: "Imamat ki shar'i tarteeb: 1. Kitabullah ka aalim/qari, 2. Sunnat ka aalim, 3. Sabqat ba-Islam/hijrat, 4. Umar mein bada. Ghar ke maalik ya saheb-e-ikhteyar ki ijazat ke baghair uske ghar mein imamat nahi karni chahiye.",
    summaryMessageEnglish: "A definitive legal hierarchy governs prayer leadership: mastery of the Qur'an, depth of Sunnah scholarship, seniority in righteousness, and advanced age; leading an authority in his personal domain without permission is prohibited."
  },
  373: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Ansari (رضي الله عنه) se A'mash ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "A'mash ne Ismail bin Raja ke raste se yahi shar'i tartib mukammal alfaz ke sath naqal farmai." }
    ],
    summaryMessage: "Yeh hadith fiqh-e-Islami mein imamat ke mayaar ka bunyadi sarchashma hai.",
    summaryMessageEnglish: "This foundational hadith serves as the paramount juridical cornerstone defining imamah qualifications across classical schools of jurisprudence."
  },
  374: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Ansari (رضي الله عنه) se:",
    bullets: [
      { label: "Umar Ki Jagah Islam Mein Pehl", text: "Is riwayat mein 'pehle hijrat' ke baad 'aur agar hijrat mein barabar hon to wo jiska Islam qadeem ho' ke alfaz aaye hain." }
    ],
    summaryMessage: "Deen-e-Islam mein pehle dakhil hona aur qadeem khidmatgar hona azeem sharaf aur fazilat ka ba'is hai.",
    summaryMessageEnglish: "Early precedence in embracing Islam represents a venerable badge of spiritual nobility honored in communal ranking."
  },
  375: {
    hinglishNarrator: "Riwayat hai: Sayyidina Malik bin al-Huwairith (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ki Khidmat Mein Naujawan", text: "Hum hum-umar naujawano ka ek wafd Rasoolullah (ﷺ) ki khidmat mein hazir hua aur humne Aapke paas bees (20) raatein qayam kiya. Rasoolullah (ﷺ) intehai rafeeq aur shafiq the." },
      { label: "Ghar Walo Ka Ishtiyaaq", text: "Jab Aap (ﷺ) ne mehsoos kiya ke hum apne ghar walo ke mushtaaq hain, to Aapne hamare ghar walo ke bare mein poocha aur humne bataya. Phir Aapne farmaya: 'Apne ghar walo ke paas wapis jao, unke sath raho, unhe deen sikhao aur unhe neki ka hukm do.'" },
      { label: "Nabi (ﷺ) Ka Azeem Farman", text: "'{وَصَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي} Aur namaz us tarah padho jaise tumne mujhe namaz padhte dekha hai! Aur jab namaz ka waqt aaye to tum mein se ek shakhs azaan kahe aur jo umar mein sab se bada ho wo tumhari imamat kare.'" }
    ],
    summaryMessage: "Rasoolullah (ﷺ) ka azeem tareen usool: 'Namaz us tarah padho jaise tumne mujhe padhte dekha hai.' Jab ilm aur fazeelat barabar ho to umar mein bade shakhs ko imamat deni chahiye.",
    summaryMessageEnglish: "The ultimate prophetic paradigm: 'Pray as you have seen me pray.' When knowledge is comparable, liturgical precedence is awarded to the senior in age."
  },
  376: {
    hinglishNarrator: "Riwayat hai: Sayyidina Malik bin al-Huwairith (رضي الله عنه) se Ayyub ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Ayyub ne Abu Qilaba ke raste se Malik bin al-Huwairith ki yeh riwayat bilkul usi tarah naqal farmai." }
    ],
    summaryMessage: "Namaz ki har ek harakat aur dua mein Nabi (ﷺ) ki kamil itteba hi qabooliyat ki asal shart hai.",
    summaryMessageEnglish: "Complete visual and structural adherence to the Prophet's physical worship constitutes the fundamental benchmark for valid prayer."
  },
  377: {
    hinglishNarrator: "Riwayat hai: Sayyidina Malik bin al-Huwairith (رضي الله عنه) se:",
    bullets: [
      { label: "Azaan Aur Iqamat Ka Hukm", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab namaz ka waqt aa jaye to azaan do aur iqamat kaho, phir tum mein jo sab se bada ho wo imamat karwaye.'" }
    ],
    summaryMessage: "Safar aur hazar dono mein azaan aur iqamat keh kar ba-jamat namaz padhna sunnat-e-muakkadah hai.",
    summaryMessageEnglish: "Proclaiming the Adhan and Iqamah before communal prayer remains an emphasized prophetic duty in both travel and residence."
  },
  378: {
    hinglishNarrator: "Riwayat hai: Sayyidina Malik bin al-Huwairith (رضي الله عنه) se:",
    bullets: [
      { label: "Do Saathiyon Ka Safar", text: "Main aur mera ek saathi Nabi (ﷺ) ke paas aaye, jab humne wapsi ka irada kiya to Aapne farmaya: 'Jab namaz ka waqt aaye to azaan kehna, iqamat kehna, phir tum mein se bada imamat kare.'" }
    ],
    summaryMessage: "Sirf do afraad bhi hon to unhe azaan aur iqamat keh kar jamat karni chahiye aur bada shakhs imam bane.",
    summaryMessageEnglish: "Even when a travel party consists of merely two individuals, observing the Adhan, Iqamah, and congregation is commanded."
  },
  379: {
    hinglishNarrator: "Riwayat hai: Sayyidina Malik bin al-Huwairith (رضي الله عنه) se Hadra' ke zariye:",
    bullets: [
      { label: "Ilm Ki Barabari", text: "Is riwayat mein yeh azafa hai: 'Kyunke wo dono qira'at aur ilm mein bilkul barabar the (isliye umar mein bade ko tarjeeh di gayi).'" }
    ],
    summaryMessage: "Umar ki badai ko us waqt tarjeeh di jati hai jab deeni ilm aur qira'at mein dono afraad hum-palla hon.",
    summaryMessageEnglish: "Chronological age serves as the decisive tiebreaker only when candidates demonstrate parity in scriptural knowledge."
  },
  380: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se, Abu Salamah ke hawale se:",
    bullets: [
      { label: "Qunut Nazilah Ki Dua", text: "Rasoolullah (ﷺ) jab kisi ke haq mein bhalai ki dua mangna chahte ya kisi kuffar par bad-dua karna chahte, to ruku ke baad Qunut padhte the." },
      { label: "Mazloom Musalmanon Ke Liye Dua", text: "Jab Aap (ﷺ) kehte: {سَمِعَ اللهُ لِمَنْ حَمِدَهُ، رَبَّنَا وَلَكَ الْحَمْدُ} to farmate: 'Aye Allah! Walid bin al-Walid, Salamah bin Hisham, Ayyash bin Abi Rabi'ah aur kamzor-o-bebas musalmanon ko najaat ata farma.'" },
      { label: "Zalimon Par Sakhti Ki Dua", text: "'Aye Allah! Qabeela-e-Mudar par apni pakad shadeed farma, aur un par Yusuf (عليه السلام) ke qahat jaisa qahat taari farma!' Aur Aap ise Fajr mein aawaz se padhte the." }
    ],
    summaryMessage: "Museebat aur sakht aazmaish ke waqt farz namazon ke ruku ke baad mazloom momino ke haq mein aur zalimon ke sharr se hifazat ke liye Qunut-e-Nazilah padhna sunnat hai.",
    summaryMessageEnglish: "Supplicating Qunut Nazilah after ruku in obligatory prayers during crises to rescue oppressed believers and restrain tyrants is an established sunnah."
  },
  381: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi wahi alfaz hain ke Rasoolullah (ﷺ) ruku se sar uthane ke baad Qunut-e-Nazilah padhte the." }
    ],
    summaryMessage: "Qunut-e-Nazilah aam dino ka ma'mool nahi balki shadeed umoor-o-fitan ke waqt ki sunnat hai.",
    summaryMessageEnglish: "Qunut Nazilah represents a specialized liturgy reserved for extraordinary communal distress and existential threats."
  },
  382: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Ruku Ke Baad Qunut", text: "Rasoolullah (ﷺ) namaz-e-Fajr mein ruku ke baad Qunut padha karte the jab ahl-e-iman par museebat aati thi." }
    ],
    summaryMessage: "Fajr ki aakhri rak'at mein ruku ke baad Rabbana Lakal Hamd keh kar Qunut mangna mashroo' hai.",
    summaryMessageEnglish: "Pronouncing Qunut in the second rak'ah of Fajr following the upright return from ruku is fully validated."
  },
  383: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Isha Ki Namaz Mein Qunut", text: "Rasoolullah (ﷺ) ne Isha ki aakhri rak'at mein jab {سَمِعَ اللهُ لِمَنْ حَمِدَهُ} kaha to Qunut padha aur kamzor musalmano ke chhutkare ki dua farmai." }
    ],
    summaryMessage: "Qunut-e-Nazilah sirf Fajr mein hi nahi balki deegar jahri namazon (jaise Isha aur Maghrib) mein bhi padha ja sakta hai.",
    summaryMessageEnglish: "Qunut Nazilah extends beyond dawn prayer and may appropriately be recited in other audible prayers such as Isha during calamities."
  },
  384: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ki Namaz Ki Mushabihat", text: "Sayyidina Abu Hurairah ne farmaya: 'Khuda ki qasam! Main tumhare samne Rasoolullah (ﷺ) ki namaz ki bilkul misl namaz padhunga.' Chunache wo Zohar, Isha aur Fajr mein Qunut-e-Nazilah padhte the." }
    ],
    summaryMessage: "Sahaba-e-kiram azeem mushkilat mein deegar farz namazon mein bhi Qunut-e-Nazilah ka ehtimam farmate the.",
    summaryMessageEnglish: "The Companions demonstrated elasticity in invoking Qunut Nazilah across various prayers to relieve profound community emergencies."
  },
  385: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Tees (30) Din Ka Qunut", text: "Rasoolullah (ﷺ) ne subah ki namaz mein tees (30) din tak musalsal Qunut padha aur arab ke un qabail par bad-dua ki jinhone Bi'r Ma'una ke qariyon ko shaheed kiya tha." }
    ],
    summaryMessage: "Bi'r Ma'una ke saniha mein 70 ahl-e-Quran qurra ki shahadat par Rasoolullah (ﷺ) ne ek maah tak Qunut-e-Nazilah farmai.",
    summaryMessageEnglish: "Following the tragic massacre of seventy Qur'anic reciters at Bi'r Ma'una, the Prophet (ﷺ) invoked Qunut Nazilah continuously for thirty days."
  },
  386: {
    hinglishNarrator: "Riwayat hai: Sayyidina Muhammad bin Sirin (رحمة الله عليه) se:",
    bullets: [
      { label: "Anas (رضي الله عنه) Se Daryaft", text: "Maine Sayyidina Anas bin Malik se daryaft kiya: 'Kya Rasoolullah (ﷺ) Fajr mein Qunut padhte the?' Unhone farmaya: 'Haan, ruku ke baad thodi muddat (ek maah) ke liye padha tha.'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ka Qunut-e-Nazilah ek makhsoos aarzi muddat ke liye tha, jo museebat talne par khatam ho gaya.",
    summaryMessageEnglish: "The Prophet's regular practice of audible Qunut was temporary and circumstance-driven, ceasing once the crisis receded."
  },
  387: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Ek Mahina Qunut", text: "Rasoolullah (ﷺ) ne ek maah tak subah ki namaz mein ruku ke baad Qunut padha, jisme Ri'l aur Dhakwan par bad-dua ki aur farmaya: 'Usayyah ne Allah aur Uske Rasool ki na-farmani ki.'" }
    ],
    summaryMessage: "Dhoka de kar qatl-o-gharat karne wale ghadaron ke khilaf bad-dua karna deen-e-haq ka hissa hai.",
    summaryMessageEnglish: "Invoking divine justice against treacherous factions guilty of slaughtering innocent scholars reflects authentic prophetic practice."
  },
  388: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi yahi bayan hua ke Huzoor (ﷺ) ne ruku ke baad un mushrik qabail par Qunut padha." }
    ],
    summaryMessage: "Zulm ke khilaf ehtijaj aur Allah se madad talab karna ibadat ka aala tareen maqsad hai.",
    summaryMessageEnglish: "Seeking divine intervention against entrenched tyranny fulfills a primary objective of supplication within prayer."
  },
  389: {
    hinglishNarrator: "Riwayat hai: Sayyidina Asim al-Ahwal (رحمة الله عليه) se:",
    bullets: [
      { label: "Ruku Se Pehle Ya Baad?", text: "Maine Sayyidina Anas bin Malik (رضي الله عنه) se poocha: 'Qunut ruku se pehle hai ya baad mein?' Unhone farmaya: 'Ruku se pehle.' Maine kaha: 'Lekin fulaan log kehte hain ke ruku ke baad hai?'" },
      { label: "Anas (رضي الله عنه) Ki Wazahat", text: "Sayyidina Anas ne farmaya: 'Unhone ghalat samjha! Rasoolullah (ﷺ) ne sirf ek maah ruku ke baad Qunut padha tha jab Aapne un qabail par bad-dua farmai thi jinhone 70 qurra ko dhoke se shaheed kiya tha.'" }
    ],
    summaryMessage: "Aam duayein ruku se pehle aur Qunut-e-Nazilah (museebat ki dua) ruku ke baad mashroo' hai.",
    summaryMessageEnglish: "Regular supplications are traditionally offered prior to bowing, while Qunut Nazilah for crises is performed standing upright after ruku."
  },
  390: {
    hinglishNarrator: "Riwayat hai: Sayyidina Asim al-Ahwal se, unhone Anas (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Shadeed Ranj", text: "Sayyidina Anas ne farmaya: 'Maine Rasoolullah (ﷺ) ko kisi baat par itna shadeed ghamzada nahi dekha jitna Aap un 70 qariyon (Sariyyah al-Qurra) ki shahadat par ghamgeen the jinhe Bi'r Ma'una par shaheed kiya gaya tha.'" }
    ],
    summaryMessage: "Ahl-e-ilm aur ahl-e-Quran musalmano ka asal sarmaya hain; unke ziya par ghamzada hona aur dua mangna imaan ki alaamat hai.",
    summaryMessageEnglish: "Scholars and teachers of the Qur'an are the priceless treasure of the Ummah; mourning their unjust loss manifests sincere faith."
  },
  391: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi 70 qurra ki shahadat aur ek maah tak Qunut padhne ka zikr hai." }
    ],
    summaryMessage: "Sahaba-e-kiram ne is saniha-e-arjiya ko intehai dard ke sath hamesha yaad rakha.",
    summaryMessageEnglish: "The tragedy of Bi'r Ma'una remained indelibly engraved upon the collective memory of the prophetic generation."
  },
  392: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Qabail Ke Naam", text: "Nabi (ﷺ) ne ek maah tak Ri'l, Dhakwan aur Lihyan qabail par bad-dua farmai jinhone musalmano ke sath ghadaari ki thi." }
    ],
    summaryMessage: "Ghadaaron aur qatiloon ke naam le kar bad-dua karna ba-waqt-e-zaroorat jaiz hai.",
    summaryMessageEnglish: "Explicitly naming treacherous entities in supplication during times of active warfare is legally sanctioned."
  },
  393: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas (رضي الله عنه) se mukhtasar sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi ek maah ke Qunut ka bayan hai." }
    ],
    summaryMessage: "Sunnat-e-nabawi ka har gosha mukammal taur par riwayat hua hai.",
    summaryMessageEnglish: "Every facet of prophetic praxis has been authenticated and meticulously chronicled for posterity."
  },
  394: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas (رضي الله عنه) se mazeed sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Nabi (ﷺ) ne arab ke un zalim qabail par bad-dua farmai jinhone Sahaba ko shaheed kiya tha." }
    ],
    summaryMessage: "Haq aur baatil ki kashmakash mein ahl-e-haq ka sahara sirf Allah ki zaat hai.",
    summaryMessageEnglish: "In the ongoing struggle between truth and falsehood, believers rely unreservedly upon Almighty Allah's divine support."
  },
  395: {
    hinglishNarrator: "Riwayat hai: Sayyidina Al-Bara' bin Azib (رضي الله عنه) se:",
    bullets: [
      { label: "Fajr Aur Maghrib Mein Qunut", text: "Rasoolullah (ﷺ) subah ki namaz aur Maghrib ki namaz mein Qunut padha karte the." }
    ],
    summaryMessage: "Qunut-e-Nazilah Maghrib ki namaz mein bhi padha gaya hai jo iske deegar namazon mein jawaz ka saboot hai.",
    summaryMessageEnglish: "The historic practice of reciting Qunut in Maghrib establishes the validity of supplicating during evening congregations in emergencies."
  },
  396: {
    hinglishNarrator: "Riwayat hai: Sayyidina Al-Bara' bin Azib (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Subah Aur Shaam", text: "Unhone bayan kiya ke Nabi Kareem (ﷺ) Fajr aur Maghrib dono namazon mein Qunut-e-Nazilah ada farmate the." }
    ],
    summaryMessage: "Jahri namazon mein imamat ke dauran musalmano ki najaat ke liye aawaz se dua karna sunnat hai.",
    summaryMessageEnglish: "Audibly leading the congregation in supplications for the deliverance of believers is an affirmed sunnah during crises."
  },
  397: {
    hinglishNarrator: "Riwayat hai: Sayyidina Khufaf bin Ima' al-Ghifari (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ke Alfaz", text: "Rasoolullah (ﷺ) ne namaz mein farmaya: 'Aye Allah! Lihyan, Ri'l aur Dhakwan par la'nat farma, aur Usayyah ne Allah aur Uske Rasool ki na-farmani ki.'" },
      { label: "Qabail Ke Haq Mein Bhalai", text: "'Ghifar par Allah maghfirat farmaye aur Aslam ko Allah salamat rakhe!'" }
    ],
    summaryMessage: "Nabi (ﷺ) ne farma-bardar qabail (Ghifar aur Aslam) ke liye salamati ki dua ki aur ghaddaron par bad-dua farmai.",
    summaryMessageEnglish: "The Prophet (ﷺ) invoked divine mercy upon loyal, peace-loving tribes while seeking divine restraint against deceitful aggressors."
  },
  398: {
    hinglishNarrator: "Riwayat hai: Sayyidina Khufaf bin Ima' (رضي الله عنه) se:",
    bullets: [
      { label: "Sajde Mein Jane Se Pehle", text: "Rasoolullah (ﷺ) ne ruku kiya, phir sar uthaya aur farmaya: 'Ghifar ko Allah bakhsh de aur Aslam ko salamat rakhe', phir Aap (ﷺ) sajdah mein chale gaye." }
    ],
    summaryMessage: "Qunut mukammal karne ke baad baghair rukaawat ke seedhe sajdah mein jana chahiye.",
    summaryMessageEnglish: "Upon concluding the standing supplication of Qunut, the Imam transitions smoothly and directly into prostration."
  },
  399: {
    hinglishNarrator: "Riwayat hai: Sayyidina Khufaf bin Ima' (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi wahi alfaaz riwayat hue hain." }
    ],
    summaryMessage: "Sahaba-e-kiram ne Nabi (ﷺ) ke duaon ke alfaaz ko hifazat se mehfooz rakha.",
    summaryMessageEnglish: "The pristine phrases of prophetic supplications have been protected across eras with exceptional fidelity."
  },
  400: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    bullets: [
      { label: "Ghazwah-e-Khaybar Se Wapsi", text: "Rasoolullah (ﷺ) jab Ghazwah-e-Khaybar se wapis laut rahe the to raat bhar chalte rahe yahan tak ke jab neend ka ghalba hua to aakhri raat mein padao dala." },
      { label: "Bilal (رضي الله عنه) Ki Nigrani", text: "Aap (ﷺ) ne Sayyidina Bilal se farmaya: 'Hamari raat (subah ki azaan) ki nigrani karo.' Bilal ne apni sawari se tek laga kar fajar ki taraf rukh kiya, lekin unki aankh lag gayi." },
      { label: "Sooraj Ki Garmi Se Bedari", text: "Huzoor (ﷺ) aur Sahaba us waqt uthe jab sooraj ki garmi unhe mehsoos hui. Sab se pehle Nabi (ﷺ) bedar hue aur ghabra kar farmaya: 'Aye Bilal!' Bilal ne arz kiya: 'Mere walidain aap par qurban! Mujhe usi neend ne pakad liya jisne Aapko pakad liya tha.'" },
      { label: "Wadi Se Kooch Aur Namaz", text: "Nabi (ﷺ) ne farmaya: 'Chalo yahan se kooch karo!' Phir thodi door ja kar Aapne wudu kiya, Bilal ne azaan di aur Aapne do rak'at sunnat ke baad Fajr ki ba-jamat namaz padhai." },
      { label: "Hukm-e-Ilahi", text: "Namaz ke baad farmaya: 'Jo shakhs namaz padhna bhool jaye to jab use yaad aaye wo use ada kar le, kyunke Allah Ta'ala ka farman hai: {وَأَقِمِ الصَّلَاةَ لِذِكْرِي} (Aur meri yaad ke liye namaz qayam karo).'" }
    ],
    summaryMessage: "Agar neend ya bhool ki wajah se namaz qaza ho jaye to bedar hone ya yaad aane par foran ada karna farz hai; neend mein qaza hona gunah nahi hai.",
    summaryMessageEnglish: "Unintentional oversleeping does not incur sin; upon awakening, the missed prayer must be compensated immediately, in accordance with the divine command to establish prayer for His remembrance."
  },
  401: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Shaitan Ka Maqam", text: "Is riwayat mein Nabi (ﷺ) ne farmaya: 'Is wadi se aage chalo, kyunke yahan shaitan hamare paas aaya tha (aur sab ko sula diya tha).'" }
    ],
    summaryMessage: "Jis maqam par shaitan ka asar ya ghaflat hui ho wahan se thoda aage hat kar ibadat karna behtar hai.",
    summaryMessageEnglish: "Relocating slightly from an area where collective sleep or spiritual distraction occurred before resuming worship is a recommended prophetic precaution."
  },
  402: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Qatadah (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Khutba Aur Safar", text: "Rasoolullah (ﷺ) ne hamein khitab farmaya aur hum raat bhar safar karte rahe. Sayyidina Abu Qatadah farmate hain: Main Huzoor ke barabar chal raha tha, jab Huzoor ko neend ka jhonka aata to main Aapko sahara deta." },
      { label: "Peshani Mubarak Ka Jhukna", text: "Sehri ke qareeb Aap (ﷺ) ne rukh badal kar aaraam farmaya aur farmaya: 'Hamari namaz ki hifazat karo.' Lekin sabhi par neend ghalib aa gayi aur sooraj khoob nikalne par sab se pehle Rasoolullah (ﷺ) bedar hue." },
      { label: "Aftaaba (Bartan) Ka Paani", text: "Nabi (ﷺ) ke paas thoda sa paani tha. Aapne ba-hifazat thode paani se kamil wudu kiya aur Abu Qatadah se farmaya: 'Is aaftaabe ko sambhal kar rakho, anqareeb iski ek azeem shaan hogi!'" },
      { label: "Jamat Aur Ba-Qaidgi", text: "Sayyidina Bilal ne azaan di, pehle sabne do rak'at Fajr ki sunnat padhi, phir iqamat hui aur Nabi (ﷺ) ne Fajr ki farz namaz bilkul usi tarah jamat ke sath padhai jaise har roz padhate the." },
      { label: "Neend Mein Koi Kotaahi Nahi", text: "Namaz ke baad farmaya: 'Neend ki halat mein koi kotaahi (tafreet) nahi hai! Kotaahi to bedari ki halat mein hai ke aadmi ek namaz ko yahan tak taale ke doosri namaz ka waqt aa jaye. Jo shakhs bhool jaye ya so jaye, wo bedar hote hi foran namaz padhe!'" },
      { label: "Agli Subah Ka Ma'mool", text: "Logon ne poocha: 'Ya Rasoolullah! Kal subah hum Fajr kis waqt padhenge?' Aap (ﷺ) ne farmaya: 'Kya Allah Ta'ala tumhe sood se mana karta hai aur khud sood leta hai? Kal apne theek waqt par hi namaz padhna!'" },
      { label: "Paani Ka Azeem Maujiza", text: "Agli manzil par jab lashkar pyas se be-haal hua to Nabi (ﷺ) ne usi aaftaabe ka paani nikala aur poore lashkar (hazaron logon) ne sairab hokar piya aur apne mashkeeze bhar liye, aur paani jyun ka tyun bacha raha!" }
    ],
    summaryMessage: "Bedar hote hi qaza shuda namaz ba-jamat sunnat aur farz samet ada karni chahiye; neend mein kotaahi nahi hoti, asal gunah jaan boojh kar namaz ko uske waqt se taalne mein hai.",
    summaryMessageEnglish: "A missed prayer due to sleep is redeemed completely in congregation including its preparatory sunnahs; sleep carries no spiritual negligence—the true sin lies in consciously delaying prayer until its valid window expires."
  }
};

let output = `// Authentic Book 5 Hadiths (Part 7: Hadiths 356 to 402)
// Total hadiths: 47
// Fully curated in pure Roman Urdu (Hinglish) with structured bullets and unique takeaway summaries

export const curatedB5Part7 = [
`;

for (let id = 356; id <= 402; id++) {
  const h = getH(id);
  const data = part7Data[id];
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

fs.writeFileSync('scripts/curated-b5-part7.mjs', output, 'utf8');
console.log('Successfully wrote scripts/curated-b5-part7.mjs for 47 hadiths!');
