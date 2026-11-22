import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b6_all_src`);
  return found;
}

const part4Data = {
  196: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Witr Ka Afzal Tareen Waqt", text: "Rasoolullah (ﷺ) ne farmaya: 'Jise aakhri raat uthne ka khauf ho woh shuru mein witr padh le, aur jise aakhri hisse mein jaagne ki umeed ho woh aakhir mein padhe; kyunke aakhri raat ka qiyam farishton ki haziri ka waqt hai aur yeh sabse afzal hai.'" }
    ],
    summaryMessage: "Raat ki aakhri ghadiyon mein padhi jane wali namaz par rehmat ke farishte gawah bante hain.",
    summaryMessageEnglish: "Prayers offered in the deepest pre-dawn moments are enveloped in divine grace and witnessed directly by attending angels."
  },
  197: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Afzal Tareen Namaz", text: "Rasoolullah (ﷺ) ne farmaya: '{أَفْضَلُ الصَّلاَةِ طُولُ الْقُنُوتِ} (Sabse afzal namaz woh hai jisme qiyam aur khushoo-bhari tilawat lambi ho).'" }
    ],
    summaryMessage: "Namaz mein qiyam (khade rehne) aur qira'at ka lamba hona ruku aur sujood ki tadaad se zyada fazilat rakhta hai.",
    summaryMessageEnglish: "Prolonged standing (Qiyam) and extended reflective recitation rank as the supreme qualitative measure of accepted prayer."
  },
  198: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Suwal Aur Jawab", text: "Rasoolullah (ﷺ) se daryaft kiya gaya ke kaun si namaz sabse behtar hai? Aapne farmaya: 'Jisme qiyam ki muddat lambi ho.'" }
    ],
    summaryMessage: "Qiyam mein Quran-e-Majeed ki tilawat par ghaur karna namazi ke roohani darjaat ko buland karta hai.",
    summaryMessageEnglish: "Absorbing the meanings of the Quran during prolonged upright standing profoundly elevates the worshipper's spiritual station."
  },
  199: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Qabooliyat Ki Khas Ghadi", text: "Unhone Rasoolullah (ﷺ) ko farmate suna: 'Raat ke waqt ek aisi ghadi aati hai ke koi musalman banda us waqt dunya o aakhirat ki kisi bhi bhalai ka suwal kare, to Allah Ta'ala use zaroor ata farmata hai; aur yeh lamha har raat aata hai!'" }
    ],
    summaryMessage: "Har raat mein dua ki qabooliyat ka ek mutlaq lamha hota hai jise talash karne ke liye tahajjud mein bedari behtareen zariya hai.",
    summaryMessageEnglish: "Every single night contains an hour of guaranteed divine response for any sincere petition of worldly or eternal good."
  },
  200: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Har Raat Ki Nemat", text: "Unhone Nabi Kareem (ﷺ) se wahi basharat naqal farmai ke har raat qabooliyat ki ek ghadi aati hai jisme mangi gayi dua radd nahi hoti." }
    ],
    summaryMessage: "Allah Ta'ala ki rahmat ka darwaza har raat khulta hai; banda agar thodi der bhi bedar ho to azeem nematon se jholi bhar sakta hai.",
    summaryMessageEnglish: "The gates of heavenly benevolence open nightly, rewarding anyone who awakens even briefly to knock at the door of divine mercy."
  },
  201: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Nuzool-e-Ilahi", text: "Rasoolullah (ﷺ) ne farmaya: 'Hamara Parwardigar Tabaraka wa Ta'ala har raat aasman-e-dunya par nuzool-e-ijlal farmata hai jab raat ka aakhri ek tehai (1/3) hissa baqi reh jata hai; aur farmata hai: {مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ مَنْ يَسْأَلُنِي فَأُعْطِيَهُ مَنْ يَسْتَغْفِرُنِي فَأَغْفِرَ لَهُ} (Kaun hai jo Mujhse dua kare ke Main uski dua qabool karoon? Kaun hai jo Mujhse maange ke Main use ata karoon? Kaun hai jo Mujhse bakhshish talab kare ke Main use bakhsh doon?)'" }
    ],
    summaryMessage: "Aakhri tehai raat mein Allah Ta'ala ka khas nuzool-e-rahmat hota hai aur bandon ko talab, suwal aur tauba ki aam dawat di jati hai.",
    summaryMessageEnglish: "In the final third of the night, Allah descends in majesty to the nearest heaven, issuing a direct divine invitation to forgive, grant, and answer."
  },
  202: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Subah Tak Nida", text: "Nabi Kareem (ﷺ) ne farmaya ke Allah Ta'ala farmata hai: 'Kaun hai jo Mujhse mangta hai? Kaun hai jo tauba karta hai?' Aur yeh nida subah tulu hone tak jaari rehti hai." }
    ],
    summaryMessage: "Sahar ke lamhaat mein maghfirat ki aawaz subah sadiq tak goonjti hai; is waqt sona khusran aur bedari azeem sa'adat hai.",
    summaryMessageEnglish: "The divine proclamation of unreserved forgiveness echoes until the crack of dawn, turning vigilance into boundless salvation."
  },
  203: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se teesri sanad se:",
    bullets: [
      { label: "Aadhi Raat Ya Do Tehai", text: "Unhone Nabi (ﷺ) se riwayat kiya ke jab aadhi raat ya do tehai raat guzar jati hai to Allah Ta'ala aasman-e-dunya par nuzool farmata hai aur mangne walon ko atayein bakhshta hai." }
    ],
    summaryMessage: "Raat ka nisf-e-aakhir poora ka poora barkat, qurbat aur anwaar ka khazeena hai.",
    summaryMessageEnglish: "The entire latter half of the night is a treasury of intimate closeness, divine radiance, and perpetual bounty."
  },
  204: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se chauthi sanad se:",
    bullets: [
      { label: "Misl Irshad", text: "Huzoor (ﷺ) ne farmaya ke Allah Ta'ala aasman-e-dunya par nuzool farma kar farmata hai: 'Kaun hai jo mujh se maghfirat chahta hai?'" }
    ],
    summaryMessage: "Gunahgaron ke liye aakhri raat Allah se sulah karne aur apni taqdeer badalne ka sabse behtareen waqt hai.",
    summaryMessageEnglish: "For repentant sinners, the late night offers the most receptive sanctuary to reconcile with their Creator and reshape destiny."
  },
  205: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri aur Sayyidina Abu Huraira (رضي الله عنهما) se:",
    bullets: [
      { label: "Do Sahaba Ki Gawahi", text: "Dono ne gawaahi di ke Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala intizar farmata hai yahan tak ke raat ka pehla tehai hissa guzar jaye, phir aakhri hisse mein nuzool farma kar farmata hai: Kya koi maghfirat mangne wala hai? Kya koi tauba karne wala hai? Kya koi suwal karne wala hai?'" }
    ],
    summaryMessage: "Do jaleel-ul-qadr sahaba ki mushtarka riwayat aakhri raat ki fazilat par azeem mohar-e-tasdeeq hai.",
    summaryMessageEnglish: "The joint testimony of two venerable Companions seals the indisputable eminence of late-night supplication."
  },
  206: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira aur Abu Sa'id se Mansur ke zariye:",
    bullets: [
      { label: "Mukammal Riwayat", text: "Is sanad mein wahi azeem farman mazeed tafseel ke sath marwi hua hai." }
    ],
    summaryMessage: "Kareem Rab apne bandon ko nawazne ke bahane talash farmata hai; hume mangne mein kotahi nahi karni chahiye.",
    summaryMessageEnglish: "The Most Generous Lord seeks every opportunity to shower His servants; negligence lies solely in our reluctance to ask."
  },
  207: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Ramadan Ke Qiyam (Taraweeh) Ki Fazilat", text: "Rasoolullah (ﷺ) ne farmaya: '{مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ} (Jo shakhs Ramadan ki raaton mein imaan aur ajar ki umeed ke sath qiyam karega, uske pichle tamam gunah maaf kar diye jayenge).'" }
    ],
    summaryMessage: "Ramadan-ul-Mubarak mein Taraweeh aur shabina ibadat imaan aur ikhlas ke sath ada karne se pichle tamam sagheera gunah bakhsh diye jate hain.",
    summaryMessageEnglish: "Whoever stands in prayer throughout Ramadan with sincere faith and hopeful anticipation receives total pardon for previous minor sins."
  },
  208: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Shauq-o-Targhib", text: "Rasoolullah (ﷺ) Ramadan ke qiyam ki shauq-o-targhib dilate the lekin use hatmi taur par farz nahi qarar dete the; farmate the ke jo imaan aur sawab ki niyat se qiyam karega uske pichle gunah maaf ho jayenge." }
    ],
    summaryMessage: "Taraweeh sunnat-e-muakkadah hai jise nabi-e-paak ne azeem basharat ke sath ummat ko ata farmaya.",
    summaryMessageEnglish: "Tarawih is a highly emphasized Sunnah bequeathed with magnificent promises of forgiveness without the rigid burden of obligation."
  },
  209: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se teesri sanad se:",
    bullets: [
      { label: "Roze Aur Qiyam Ka Ajar", text: "Rasoolullah (ﷺ) ne farmaya ke jisne Ramadan ke roze imaan aur ehtisab ke sath rakhe uske sab pichle gunah maaf kar diye jayenge." }
    ],
    summaryMessage: "Din ko roza aur raat ko qiyam, yeh dono mil kar momin ki rooh ko gunahon se bilkul paak kar dete hain.",
    summaryMessageEnglish: "Daytime fasting paired with nocturnal standing in Ramadan completely purifies the believer's soul from spiritual stains."
  },
  210: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Laylat-ul-Qadr Ka Qiyam", text: "Rasoolullah (ﷺ) ne farmaya: '{مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ} (Jisne Shab-e-Qadr mein imaan aur sawab ki niyat se qiyam kiya, uske pichle tamam gunah bakhsh diye jayenge).'" }
    ],
    summaryMessage: "Laylat-ul-Qadr ki ek raat ka qiyam hazaar mahinon (83 saal 4 maah) ki ibadat se behtar aur maghfirat-e-kamil ka zariya hai.",
    summaryMessageEnglish: "Vigil on the Night of Decree (Laylat al-Qadr) with faith and expectation secures forgiveness and outweighs eighty-three years of solitary devotion."
  },
  211: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Masjid Mein Jamat Ka Waqia", text: "Rasoolullah (ﷺ) ne ek raat masjid mein tahajjud/taraweeh padhi to logon ne Aapke piche namaz padhi. Agli raat log aur zyada ho gaye. Teesri ya chauthi raat masjid namaziyon se bhar gayi lekin Huzoor (ﷺ) bahar tashreef na laye." },
      { label: "Fajr Ke Baad Wajah Ka Bayan", text: "Subah Fajr ke baad Aapne farmaya: 'Maine dekha jo tumne kiya, aur mujhe tumhare pas aane se kisi cheez ne nahi roka siwaye is andeshe ke ke kahin yeh tum par farz na kar di jaye! Aur yeh Ramadan ka waqia tha.'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ki shafqat-e-ummat: Aapne ba-jamat taraweeh is khauf se tark farmai ke kahin ummat par farz hokar mushaqqat ka sabab na ban jaye.",
    summaryMessageEnglish: "Prophetic mercy paused the public nightly congregation of Tarawih solely out of tender fear that it might be rendered an onerous obligation."
  },
  212: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Puri Raat Ka Jam' Ghafeer", text: "Unhone bayan kiya ke log masjid mein jama ho gaye aur nabi-e-akram ki iqteda mein namaz padhte rahe yahan tak ke masjid tang pad gayi, phir nabi ne subah wazahat farmai." }
    ],
    summaryMessage: "Sahaba-e-kiram ka nabi ke sath ibadat mein shareek hone ka shauq be-misaal aur jazba-e-ishq se ma'moor tha.",
    summaryMessageEnglish: "The Companions' passionate eagerness to pray behind the Prophet (ﷺ) filled the mosque to capacity in spiritual devotion."
  },
  213: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zirr bin Hubaish (رحمة الله عليه) se:",
    bullets: [
      { label: "Ibn Mas'ud Ka Qawl Aur Ubayy Ka Jawab", text: "Sayyidina Abdullah bin Mas'ud (رضي الله عنه) ne farmaya tha: 'Jo shakhs saal bhar har raat qiyam karega woh Laylat-ul-Qadr pa lega.' Yeh baat Sayyidina Ubayy bin Ka'b (رضي الله عنه) ko batayi gayi." },
      { label: "Ubayy (رضي الله عنه) Ka Qasam Khana", text: "Sayyidina Ubayy ne farmaya: 'Allah Abu Abdur Rahman par raham farmaye! Khuda ki qasam, woh khoob jante the ke yeh Ramadan mein hai aur 27ween raat hai, lekin unhone chaha ke log sirf ek raat par takya karke baqi raaton ko na chhod baithein!'" }
    ],
    summaryMessage: "Shab-e-Qadr ki azeem taaq raaton khas kar 27ween raat mein shab-bedari aur saal bhar ibadat ka zauq qayam rakhna ahl-e-ilm ka maqsood tha.",
    summaryMessageEnglish: "Scholars encouraged year-round devotion so seekers would not restrict their spiritual efforts exclusively to a single solitary evening."
  },
  214: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se:",
    bullets: [
      { label: "Sattaeesween (27) Raat Aur Nishani", text: "Unhone qasam kha kar farmaya: 'Khuda ki qasam, main Laylat-ul-Qadr ko khoob janta hoon; yeh wahi sattaeesween raat hai jiski subah ko suraj bila shuaa (bina chubhnewali kirnon ke, thanda safed tabaaq ban kar) tulu hota hai, jaise Rasoolullah (ﷺ) ne hamein khabar di thi!'" }
    ],
    summaryMessage: "Shab-e-Qadr ki mubarak nishaniyon mein subah ke suraj ka noorani aur thanda tulu hona shamil hai.",
    summaryMessageEnglish: "Among the distinct celestial signs of the Night of Decree is the rising of a serene, rayless sun on its morning."
  },
  215: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b se Shu'bah ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi Ubayy bin Ka'b ki qasam aur 27ween raat ki nishani ka bayan naqal kiya gaya hai." }
    ],
    summaryMessage: "Ramadan ke aakhri ashray ki taaq raaton mein ibadat karna sunnat-e-muakkadah hai.",
    summaryMessageEnglish: "Seeking Laylat al-Qadr within the odd nights of Ramadan's final third remains a firmly established prophetic injunction."
  },
  216: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Khala Maimuna Ke Ghar Qiyam", text: "Main apni khala Ummul Momineen Sayyidatuna Maimuna (رضي الله عنها) ke ghar soya. Nabi (ﷺ) raat ko uthe, qaza-e-hajat farmayi, hath munh dhoya aur so gaye. Phir uthe, mashkeeza se halka wudu kiya aur namaz shuru farmai." },
      { label: "Bayein Se Dayein Karna", text: "Main utha, wudu kiya aur Aapke bayein (left) taraf khada ho gaya. Rasoolullah (ﷺ) ne mera sar (kaan) pakad kar mujhe ghumaya aur apne dayein (right) taraf khada kar liya. Phir Aapne 13 rakat padheen aur aaram farmaya." }
    ],
    summaryMessage: "Imam ke sath jab ek hi muqtadi ho to use imam ke dayein janib barabar khada hona chahiye; agar bayein khada ho to imam use dayein taraf kar le.",
    summaryMessageEnglish: "A single follower must stand on the right flank of the Imam; should he align on the left, the Imam gently guides him to the right."
  },
  217: {
    hinglishNarrator: "Riwayat hai: Sayyidina Kuraib se Sayyidina Ibn Abbas ke hawale se:",
    bullets: [
      { label: "Takiye Ki Chauraee Par Sona", text: "Nabi (ﷺ) aur unki ahiliya takiye ki lambai par soye aur main uski chauraee par soya. Nabi (ﷺ) aadhi raat ke qareeb uthe, chehre se neend ke aasaar mitaye aur Surah Al-Imran ki aakhri das (10) aayatein padheen." }
    ],
    summaryMessage: "Neend se jaagne ke baad hath se chehra saaf karna aur Surah Al-Imran ki aakhri aayaat ki tilawat karna masnoon amal hai.",
    summaryMessageEnglish: "Wiping sleep from one's eyes upon awakening and reciting the concluding verses of Surah Al-Imran is an exquisite prophetic habit."
  },
  218: {
    hinglishNarrator: "Riwayat hai: Sayyidina Makhrama bin Sulaiman se Ibn Abbas ke hawale se:",
    bullets: [
      { label: "Miswak Aur Kamil Wudu", text: "Unhone zikr kiya ke Nabi (ﷺ) ne uth kar miswak farmai, acchi tarah kamil wudu kiya aur khushoo ke sath namaz shuru farmai." }
    ],
    summaryMessage: "Tahajjud ke liye bedar hokar miswak karna aur wudu mein pakeezgi ikhtiyar karna roohani safaee ka zariya hai.",
    summaryMessageEnglish: "Cleansing the mouth with the tooth-stick (Miswak) upon waking at night purifies the breath for divine recitation."
  },
  219: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Aasman Ki Taraf Dekhna", text: "Nabi Kareem (ﷺ) ne bedar hokar aasman ki taraf nigah uthai aur farmaya: {إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ} (Beshak aasmanon aur zameen ki pedaish aur raat o din ke ulat-pher mein aql walon ke liye nishaniyan hain)." }
    ],
    summaryMessage: "Kainat ke nizam par ghaur-o-fikr karna aur qudrat-e-ilahi ke shahaakar dekh kar dunya ki be-sabati ka ehsas karna aql-mandon ka shewa hai.",
    summaryMessageEnglish: "Gazing upward at the night sky and meditating upon celestial creation elevates intellectual contemplation into acts of sincere worship."
  },
  220: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se doosri sanad se:",
    bullets: [
      { label: "Khala Se Guzaarish", text: "Maine apni khala Maimuna se kaha: 'Jab Rasoolullah (ﷺ) namaz ke liye uthein to mujhe bhi jaga dena!' Chunanche unhone mujhe jagaya aur maine nabi ke piche namaz ada ki." }
    ],
    summaryMessage: "Bachpan hi se nek amaal aur ibadat ka shauq paalna aur ahl-e-ilm ki suhbat talash karna ba'is-e-kamyabi hai.",
    summaryMessageEnglish: "Cultivating a passionate yearning for devotions from tender youth under the guidance of the righteous yields lifelong excellence."
  },
  221: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se teesri sanad se:",
    bullets: [
      { label: "Halka Wudu", text: "Nabi Kareem (ﷺ) ne latke hue mashkeeza se halka sa wudu farmaya aur namaz ke liye khade ho gaye." }
    ],
    summaryMessage: "Paani ke istemal mein kifayat-shi'ari aur qillat-e-wasaail ke bawajood wudu ki shar'i sharaait poori karna sunnat hai.",
    summaryMessageEnglish: "Practicing moderation in water usage while fulfilling ritual requirements exemplifies harmonious prophetic stewardship."
  },
  222: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas (رضي الله عنهما) se chauthi sanad se:",
    bullets: [
      { label: "Mushahida-e-Namaz", text: "Main is niyat se soya tha ke dekhon Rasoolullah (ﷺ) raat ko kaise namaz padhte hain. Chunanche maine Aapke har amal aur qiyam ka bareeki se mushahida kiya." }
    ],
    summaryMessage: "Ilm seekhne ke liye amli mushahida sabse behtareen tareeqa hai.",
    summaryMessageEnglish: "Direct, attentive observational learning serves as the premier methodology for mastering prophetic ritual details."
  },
  223: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salama se Kuraib ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi Ibn Abbas ka apni khala Maimuna ke ghar qiyam aur nabi ke sath namaz ka waqia naqal hua hai." }
    ],
    summaryMessage: "Rasoolullah (ﷺ) ki sunnat ko mukhtalif sanadon se riwayat karna iske tawatur aur sehat ka wazeh saboot hai.",
    summaryMessageEnglish: "Multiple authentic transmission lines corroborate the historical veracity of the Prophet's domestic nocturnal rituals."
  },
  224: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se paanchween sanad se:",
    bullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi nabi ka kaan pakad kar dayein taraf karna bayan hua hai." }
    ],
    summaryMessage: "Namaz ke dauran bache ya bade ko theek jagah khada karne ke liye halki harakat se namaz fasid nahi hoti.",
    summaryMessageEnglish: "Gently repositioning a follower during prayer to ensure correct liturgical alignment does not invalidate the prayer."
  },
  225: {
    hinglishNarrator: "Riwayat hai: Sayyidina Kuraib se Ibn Abbas ke hawale se:",
    bullets: [
      { label: "Wudu Ka Andaaz", text: "Nabi (ﷺ) ne mashk ke pas ja kar nihayat itminan se wudu farmaya aur qibla rukh khade hokar takbeer kahi." }
    ],
    summaryMessage: "Ibadat ke har marhale mein sukoon, viqar aur qalb ka hazir hona rooh-e-namaz hai.",
    summaryMessageEnglish: "Dignified tranquility and conscious presence of mind during ablution set the sacred tone for accepted communion."
  },
  226: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Tahajjud Ki Niyat", text: "Main khas taur par Huzoor (ﷺ) ke shabana ibadat ka andaaz dekhne ke liye ruka tha taake use hamesha ke liye yaad rakh sakoon." }
    ],
    summaryMessage: "Ulama aur mashayakh ki khalwat ke a'maal se sabaq hasil karna talib-e-ilm ke liye noor ka sabab hai.",
    summaryMessageEnglish: "Witnessing the private devotions of righteous mentors illuminates the student's personal spiritual development."
  },
  227: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Dua-e-Tahajjud", text: "Nabi Kareem (ﷺ) jab raat ko uthte to zikr o tilawat ke sath Allah ke huzoor nihayat azeem aur jame' duayein mangte the." }
    ],
    summaryMessage: "Tahajjud ki namaz duaon ki qubooliyat ka azeem markaz hai jahan banda apne Rab se hum-kalam hota hai.",
    summaryMessageEnglish: "The night vigil provides the supreme intimate arena for expansive, deeply moving heartfelt supplications."
  },
  228: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Noor Ki Azeem Dua", text: "Nabi (ﷺ) ne raat ko yeh dua farmai: '{اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا وَفِي بَصَرِي نُورًا وَفِي سَمْعِي نُورًا وَعَنْ يَمِينِي نُورًا وَعَنْ يَسَارِي نُورًا وَفَوْقِي نُورًا وَتَحْتِي نُورًا وَأَمَامِي نُورًا وَخَلْفِي نُورًا وَاجْعَلْ لِي نُورًا} (Ae Allah! Mere dil mein noor daal de, meri aankh mein noor kar de, mere kaan mein noor kar de, mere dayein noor kar de, mere bayein noor kar de, mere upar noor kar de, mere niche noor kar de, mere aage noor kar de, mere piche noor kar de, aur mujhe sarapa noor bana de!)'" }
    ],
    summaryMessage: "Yeh dua roohani baseerat, a'za ki pakeezgi aur har taraf se hidayat-e-ilahi ke anwaar hasil karne ka be-nazeer masnoon wazifa hai.",
    summaryMessageEnglish: "The comprehensive prayer for light in heart, sight, hearing, and every cardinal direction envelops the soul in transcendent guidance."
  },
  229: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se doosri sanad se:",
    bullets: [
      { label: "Walid Ka Bhejna", text: "Mujhe mere walid Sayyidina Abbas ne Rasoolullah (ﷺ) ke pas bheja tha, to maine wahan raat guzari aur yeh mubarak dua yaad ki." }
    ],
    summaryMessage: "Walidain ka apne bachhon ko ahl-e-ilm aur nabi ki khidmat mein bhejna unke mustaqbil ko roshan karta hai.",
    summaryMessageEnglish: "Righteous parents dispatching their children to serve prophets and sages instills indelible piety across generations."
  },
  230: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se Ata' ke zariye:",
    bullets: [
      { label: "Misl Dua", text: "Is riwayat mein bhi noor ki tamam mubarak jihaat aur kalimaat ka zikr marwi hua hai." }
    ],
    summaryMessage: "Noor-e-ilahi momin ki zindagi ke andheron ko door karta hai aur aakhirat ke pul-sirat par rehnumai karta hai.",
    summaryMessageEnglish: "Divine illumination dispels worldly darkness while serving as the believer's beacon across the perilous bridge to Paradise."
  },
  231: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Jamra (رحمة الله عليه) se:",
    bullets: [
      { label: "Terah Rakat Ka Qawl", text: "Maine Sayyidina Ibn Abbas ko farmate suna ke Rasoolullah (ﷺ) raat ko terah (13) rakat ada farmate the." }
    ],
    summaryMessage: "Ibn Abbas (رضي الله عنهما) ka zati mushahida nabi-e-akram ke shabina qiyam ki tadaad ka mazboot saboot hai.",
    summaryMessageEnglish: "Ibn Abbas's firsthand eyewitness account corroborates the thirteen-unit structure of the nocturnal prophetic vigil."
  },
  232: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zaid bin Khalid al-Juhani (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ki Namaz Ka Mushahida", text: "Unhone farmaya: 'Maine irada kiya ke main raat ko Rasoolullah (ﷺ) ki namaz ka ghaur se mushahida karunga. Aapne do halki rakat padheen, phir do nihayat lambi, lambi, lambi rakat padheen, phir do rakat pichli se thodi kam lambi padheen, phir do rakat us se thodi kam padheen, phir do rakat us se kam padheen, phir do rakat mazeed padheen, aur phir aakhir mein ek rakat witr ada farmai; pas yeh kul terah (13) rakat huween.'" }
    ],
    summaryMessage: "Tahajjud ka aaghaz do halki rakat se karna, phir intehai tawil qiyam karna, aur bil-tarteeb raka'at ko mukhtasar karte hue witr par ikhtitam karna azeem masnoon tariqa hai.",
    summaryMessageEnglish: "Inaugurating Tahajjud with two light units, peaking with deeply immersive extended pairs, and tapering gradually to Witr reveals masterly balance."
  },
  233: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Safar Mein Namaz Ka Waqia", text: "Main ek safar mein Rasoolullah (ﷺ) ke sath tha. Hum paani ke chashme par pahuche. Huzoor (ﷺ) ne mujhe sath khada farmaya aur humne ba-jamat nafl namaz ada farmai." }
    ],
    summaryMessage: "Safar ke dauran bhi suhbat-e-nabawi mein ibadat aur namaz ki pabandi barkaraar rahi.",
    summaryMessageEnglish: "Even amidst expeditionary travel, devotional communion alongside the Prophet (ﷺ) remained the paramount priority."
  },
  234: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Do Halki Rakat Se Aaghaz", text: "Rasoolullah (ﷺ) jab raat ko qiyam (tahajjud) ke liye khade hote to apni namaz ka aaghaz do halki (mukhtasar) rakat se farmate the." }
    ],
    summaryMessage: "Tahajjud shuru karte waqt pehle do halki rakat padhna mustahab hai taake neend ki susti door ho jaye aur lambi qira'at ke liye dil tayyar ho.",
    summaryMessageEnglish: "Commencing the nocturnal vigil with two light units refreshes bodily alertness, preparing the heart for profound subsequent recitation."
  },
  235: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Halka Padhne Ka Farman", text: "Rasoolullah (ﷺ) ne farmaya: '{إِذَا قَامَ أَحَدُكُمْ مِنَ اللَّيْلِ فَلْيَفْتَتِحْ صَلاَتَهُ بِرَكْعَتَيْنِ خَفِيفَتَيْنِ} (Jab tum mein se koi raat ko uthe to apni namaz ka aaghaz do halki rakat se kare).'" }
    ],
    summaryMessage: "Nabi ka yeh hukm shab-bedari ke adaab mein se hai taake ibadat mein shuru hi se bojh mehsus na ho.",
    summaryMessageEnglish: "This explicit prophetic injunction safeguards devotion, ensuring the worshipper shakes off slumber smoothly before arduous standing."
  },
  236: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Tahajjud Ki Azeem Shan Dua", text: "Nabi (ﷺ) jab raat ko qiyam farmate to yeh dua padhte the: '{اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ وَلَكَ الْحَمْدُ أَنْتَ قَيَّامُ السَّمَاوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ... أَنْتَ الْحَقُّ وَوَعْدُكَ الْحَقُّ وَلِقَاؤُكَ حَقٌّ وَالْجَنَّةُ حَقٌّ وَالنَّارُ حَقٌّ وَالنَّبِيُّونَ حَقٌّ وَمُحَمَّدٌ حَقٌّ وَالسَّاعَةُ حَقٌّ... اللَّهُمَّ لَكَ أَسْلَمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ... فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ} (Ae Allah! Tere hi liye tamam tareef hai, Tu aasmanon aur zameen ka noor hai... Tu hi barhaqq hai, Tera wada sacha hai, Teri mulaqat barhaqq hai, Jannat barhaqq hai, Jahannum barhaqq hai, Ambiya barhaqq hain, Muhammad (ﷺ) barhaqq hain, aur Qayamat barhaqq hai... Mere pichle aur agle, posheedah aur zahir tamam gunah bakhsh de!)'" }
    ],
    summaryMessage: "Tahajjud ki yeh dua aqaid-e-islam, tauheed-e-khalis, tawakkul aur maghfirat-e-tamam ka azeem tareen majmooa hai.",
    summaryMessageEnglish: "This monumental opening supplication crystallizes Islamic creed, affirming absolute truth of resurrection, Paradise, Hell, and complete reliance upon Allah."
  },
  237: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se doosri sanad se:",
    bullets: [
      { label: "Misl Dua", text: "Is sanad mein bhi lafz 'Anta Qayyim' (Tu nigehban aur sambhalne wala hai) ke sath yahi azeem dua riwayat hui hai." }
    ],
    summaryMessage: "Allah Ta'ala ki sifateen qaiyyumiyat aur kibriyaee ka iqrar banda ko be-panah ajz o inkisari ata karta hai.",
    summaryMessageEnglish: "Acknowledging Allah's sustaining majesty (Qayyum) humbles human conceit and anchors sincere devotion."
  },
  238: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas se teesri sanad se:",
    bullets: [
      { label: "Sanad Ki Riwayat", text: "Huzoor (ﷺ) se qiyam-e-lail ki wahi mubarak istiftah ki dua marwi hui hai." }
    ],
    summaryMessage: "Is dua ko yaad karke tahajjud mein padhna sunnat-e-auliya o saleheen hai.",
    summaryMessageEnglish: "Memorizing and uttering this prayer during nocturnal standing reflects the noble tradition of the righteous."
  },
  239: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdur Rahman bin Awf (رضي الله عنه) se:",
    bullets: [
      { label: "Aisha (رضي الله عنها) Se Dua Ka Sawal", text: "Maine Ummul Momineen Sayyidatuna Aisha se poocha ke Rasoolullah (ﷺ) raat ko namaz ka aaghaz kin kalimaat se karte the? Unhone farmaya ke Aap farmate the: '{اللَّهُمَّ رَبَّ جَبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ فَاطِرَ السَّمَاوَاتِ وَالأَرْضِ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ} (Ae Allah! Jibreel, Mikaeel aur Israfeel ke Rab! Aasmanon aur zameen ke peda karne wale! Chhupe aur khule ke janne wale! Tu hi apne bando ke darmiyan un baaton ka faisla farmata hai jinme woh ikhtelaf karte the; jis haq baat mein ikhtelaf hua hai usme apne hukm se meri rehnumai farma! Beshak Tu jise chahta hai seedhe raste ki taraf hidayat deta hai).'" }
    ],
    summaryMessage: "Fikri aur aqaidi fitnon ke daur mein haq ki talash aur seedhi raah par qayam rehne ke liye yeh dua azeem taryaaq hai.",
    summaryMessageEnglish: "Pleading for guidance amidst human ideological confusion by invoking the Lord of the Archangels shields the believer along the straight path."
  },
  240: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali bin Abi Talib (رضي الله عنه) se:",
    bullets: [
      { label: "Wajjahtu Wajhiya Ki Dua-e-Istiftah", text: "Rasoolullah (ﷺ) jab raat ko namaz ke liye khade hote to farmate: '{وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ إِنَّ صَلاَتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ... اللَّهُمَّ أَنْتَ الْمَلِكُ لاَ إِلَهَ إِلاَّ أَنْتَ أَنْتَ رَبِّي وَأَنَا عَبْدُكَ ظَلَمْتُ نَفْسِي وَاعْتَرَفْتُ بِذَنْبِي فَاغْفِرْ لِي ذُنُوبِي جَمِيعًا... وَاهْدِنِي لأَحْسَنِ الأَخْلاَقِ... لَبَّيْكَ وَسَعْدَيْكَ وَالْخَيْرُ كُلُّهُ فِي يَدَيْكَ وَالشَّرُّ لَيْسَ إِلَيْكَ} (Maine apna rukh poori tarah Us Zaat ki taraf kar liya jisne aasmanon aur zameen ko peda kiya... Meri namaz, meri qurbani, mera jeena aur mera marna sab Allah Rabbul Aalameen ke liye hai... Ae Allah! Behtareen akhlaq ki taraf meri rehnumai farma... Main hazir hoon, saari bhalai Tere hathon mein hai aur burai ki nisbat Teri taraf nahi ki ja sakti!)'" }
    ],
    summaryMessage: "Ikhlas, tauheed, husn-e-akhlaq aur gunahon ke aiteraz par mushtamil yeh mubarak dua namaz ka sabse azeem aaghaz hai.",
    summaryMessageEnglish: "Surrendering all life, death, and devotion to the Lord while pleading for noble character and complete absolution epitomizes supreme piety."
  },
  241: {
    hinglishNarrator: "Riwayat hai: Sayyidina Al-A'raj se Sayyidina Ali ke hawale se:",
    bullets: [
      { label: "Takbeer Ke Baad Istiftah", text: "Unhone farmaya ke Huzoor (ﷺ) pehle 'Allahu Akbar' kehte, phir yeh poori azeem dua-e-istiftah tilawat farmate the." }
    ],
    summaryMessage: "Takbeer-e-tahreema ke foran baad dil ko dunya se kaat kar Allah ki kibriyaee mein gum kar dena khushoo ki kunji hai.",
    summaryMessageEnglish: "Pronouncing the opening Takbir followed by sincere praise detaches the heart from temporal distractions into sacred presence."
  },
  242: {
    hinglishNarrator: "Riwayat hai: Sayyidina Hudhaifa bin al-Yaman (رضي الله عنه) se:",
    bullets: [
      { label: "Baqarah, Nisa Aur Al-Imran Ka Qiyam", text: "Main ek raat Nabi (ﷺ) ke sath namaz mein shareek hua. Aapne Surah Al-Baqarah shuru ki; maine socha 100 aayaton par ruku karenge, magar Aap aage badh gaye; maine socha poori surah padh kar ruku karenge, magar Aapne Surah An-Nisa shuru kar di aur poori padhi, phir Surah Al-Imran shuru ki aur poori padhi! Aap thehar thehar kar (tartil se) padhte the; jahan tasbih aati tasbih karte, jahan suwal aata maangte, aur jahan panah ka zikr hota panah maangte the." },
      { label: "Lamba Ruku Aur Sajda", text: "Phir Aapne ruku kiya to Aapka ruku qiyam ke qareeb qareeb lamba tha, aur farmate rahe: {سُبْحَانَ رَبِّيَ الْعَظِيمِ}. Phir sar utha kar ruku ke barabar khade rahe, phir sajda kiya to sajda bhi qiyam ke qareeb qareeb lamba tha aur farmate rahe: {سُبْحَانَ رَبِّيَ الأَعْلَى}." }
    ],
    summaryMessage: "Rasoolullah (ﷺ) ka shabana qiyam be-misaal khushoo aur toul ka aalam tha; ek rakat mein paanch se zyada parey nihayat tadabbur aur tasbih ke sath tilawat farmate the.",
    summaryMessageEnglish: "The Prophet's nocturnal devotion embraced reciting Surah Al-Baqarah, An-Nisa, and Al-Imran in a single unit with reflective pause, followed by equally prolonged bowings and prostrations."
  },
  243: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Lamba Qiyam Aur Bura Khayal", text: "Maine ek raat Rasoolullah (ﷺ) ke sath tahajjud padhi. Aapne itna lamba qiyam farmaya ke mere dil mein ek bura khayal aane laga! Logon ne poocha: 'Kaisa bura khayal aaya tha?' Farmaya: 'Maine irada kiya ke main baith jaoon aur Huzoor (ﷺ) ko akela khada chhod doon!'" }
    ],
    summaryMessage: "Sahaba-e-kiram azeem taqatwar hone ke bawajood nabi-e-akram ke shabana qiyam ki lambai ke aage thak jate the; yeh nabi ki azeem quwwat-e-roohani ka bayan hai.",
    summaryMessageEnglish: "Even remarkably resilient Companions found the extreme length of the Prophet's standing challenging, illustrating his incomparable spiritual endurance."
  },
  244: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud se A'mash ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi Ibn Mas'ud ka yahi waqia riwayat hua hai ke lambi namaz mein baith jane ka khayal aaya tha." }
    ],
    summaryMessage: "Sahaba apni kamzoriyon ko bhi bila jhijhak sachai ke sath bayan karte the jo unke azeem ikhlas ki daleel hai.",
    summaryMessageEnglish: "The Companions candidly confessed their inner human struggles, embodying the purest transparency and truthfulness."
  },
  245: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Puri Raat Sone Wale Par Shaitan Ka Peshaab", text: "Rasoolullah (ﷺ) ke samne ek aise shakhs ka zikr kiya gaya jo subah tak poori raat sota raha aur namaz ke liye na utha. Aapne farmaya: '{ذَاكَ رَجُلٌ بَالَ الشَّيْطَانُ فِي أُذُنَيْهِ} (Yeh woh shakhs hai jiske kaano mein shaitan ne peshaab kar diya hai!)'" }
    ],
    summaryMessage: "Fajr ki namaz chhod kar ghaflat ki neend sote rehna shaitan ke tasallut aur zillat ka sabab banta hai.",
    summaryMessageEnglish: "Sleeping heedlessly past the dawn prayer subjects the individual to demonic humiliation, symbolized by Satan urinating into his ears."
  },
  246: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ali bin Abi Talib (رضي الله عنه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Rat Ko Aana", text: "Rasoolullah (ﷺ) ek raat mere aur Sayyidatuna Fatimah (رضي الله عنها) ke pas tashreef laye aur farmaya: 'Kya tum dono namaz (tahajjud) nahi padhte?' Maine arz kiya: 'Ya Rasoolallah! Hamari jaanein Allah ke hath mein hain, jab woh chahta hai hamein utha deta hai.'" },
      { label: "Raan Par Hath Marna", text: "Jab maine yeh kaha to Aap palat gaye aur koi jawab na diya; phir maine Aapko wapas jate hue apni raan par hath maarte hue yeh aayat padhte suna: {وَكَانَ الْإِنْسَانُ أَكْثَرَ شَيْءٍ جَدَلًا} (Aur insaan har cheez se zyada jhagdaloo aur behes karne wala hai!)." }
    ],
    summaryMessage: "Nek a'maal mein taqdeer ka sahara lekar behas karne ke bajaye fauran itaat aur bedari ka jazba dikhana chahiye.",
    summaryMessageEnglish: "Rather than offering philosophical excuses regarding divine predestination to justify spiritual lethargy, one should hasten to comply with virtue."
  },
  247: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Shaitan Ki Teen Girhein (Knots)", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi sota hai to shaitan uski gardan ke pichle hisse par teen girhein baandh deta hai, aur har girah par thapthapa kar kehta hai: 'Tujh par lambi raat hai, soye raho!''" },
      { label: "Girhein Khulne Ka Tareeqa", text: "'Phir agar woh bedar hokar Allah ka zikr kare to ek girah khul jati hai; wudu kare to doosri girah khul jati hai; aur agar namaz padhe to teeno girhein khul jati hain! Subah ko woh ba-shash aur khush-mizaj uthta hai; warna bad-dil aur sust uthta hai!'" }
    ],
    summaryMessage: "Subah zikr, wudu aur namaz se shaitan ke tamam bandhan toot jate hain aur insaan din bhar chust aur roohani taur par tawanah rehta hai.",
    summaryMessageEnglish: "Remembering Allah, making ablution, and praying untie all three satanic knots, launching the day with vitality and cheerful tranquility."
  },
  248: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Gharon Ko Qabristan Na Banao", text: "Rasoolullah (ﷺ) ne farmaya: '{اجْعَلُوا فِي بُيُوتِكُمْ مِنْ صَلاَتِكُمْ وَلاَ تَتَّخِذُوهَا قُبُورًا} (Apni namazon (nawafil) ka kuch hissa apne gharon mein ada karo aur apne gharon ko murda qabristan na banao).'" }
    ],
    summaryMessage: "Gharon mein nafl aur sunnatein padhna gharon ko aabaad karta hai; jis ghar mein namaz na padhi jaye woh murdon ke qabristan jaisa be-barkat ho jata hai.",
    summaryMessageEnglish: "Designating voluntary prayers for the household enlivens domestic dwellings; a home devoid of prayer resembles a desolate graveyard."
  },
  249: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Gharon Mein Namaz", text: "Nabi Kareem (ﷺ) ne ta'keed farmai ke apne gharon mein namazein padho aur unhe qabron ki tarah khamosh o veeran na hone do." }
    ],
    summaryMessage: "Bachhon aur ahl-e-khana ke samne namaz padhna unki amli tarbiyat ka sabse behtareen zariya hai.",
    summaryMessageEnglish: "Modeling devotion in front of family members nurtures natural habits of prayer and reverence in children."
  },
  250: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Ghar Ke Liye Hissa", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi masjid mein apni (farz) namaz mukammal kar le, to use chahiye ke apni namaz ka kuch hissa (sunnatein) apne ghar ke liye bacha kar rakhe; kyunke Allah Ta'ala uski namaz ki barkat se uske ghar mein be-panah bhalai peda farma deta hai!'" }
    ],
    summaryMessage: "Ghar mein nafl namaz padhne se Allah Ta'ala ghar mein khair, barkat, aasaani aur aapas ki muhabbat ata farmata hai.",
    summaryMessageEnglish: "Reserving voluntary prayers for the home invites profound divine goodness, blessings, and domestic tranquility into the family."
  },
  251: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Musa al-Ash'ari (رضي الله عنه) se:",
    bullets: [
      { label: "Zikr Wale Aur Be-Zikr Ghar Ki Misaal", text: "Rasoolullah (ﷺ) ne farmaya: '{مَثَلُ الْبَيْتِ الَّذِي يُذْكَرُ اللَّهُ فِيهِ وَالْبَيْتِ الَّذِي لاَ يُذْكَرُ اللَّهُ فِيهِ مَثَلُ الْحَىِّ وَالْمَيِّتِ} (Jis ghar mein Allah ka zikr kiya jata hai aur jis ghar mein Allah ka zikr nahi kiya jata, un dono ki misaal zinda aur murda ki tarah hai).'" }
    ],
    summaryMessage: "Zikr-e-ilahi ghar ki rooh hai; jis ghar mein Quran aur namaz ki goonj ho woh zinda hai, aur jahan ghaflat ho woh murda lashon ka dher hai.",
    summaryMessageEnglish: "The household vibrant with the remembrance of Allah is alive with celestial spirit, while the negligent home is akin to a spiritual tomb."
  },
  252: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Surah Baqarah Aur Shaitan Ka Farar", text: "Rasoolullah (ﷺ) ne farmaya: 'Apne gharon ko qabristan na banao! Beshak shaitan us ghar se dum daba kar bhagta hai jisme Surah Al-Baqarah ki tilawat ki jati hai!'" }
    ],
    summaryMessage: "Ghar se aaseb, shaitan, jadu aur manhoosiat ko door bhagane ke liye Surah Al-Baqarah ki tilawat azeem hisar aur dhaal hai.",
    summaryMessageEnglish: "Reciting Surah Al-Baqarah within the household banishes demonic forces, shielding the dwelling from malevolent spiritual harm."
  },
  253: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zaid bin Thabit (رضي الله عنه) se:",
    bullets: [
      { label: "Chattai Ka Hujra Aur Shabina Ibadat", text: "Rasoolullah (ﷺ) ne masjid mein khajoor ki chattiyon se ek chhota sa hujra (partition) banaya aur usme raat ko namaz padhne lage. Log aakar Aapke piche padhne lage. Phir ek raat Aap bahar na nikle to log aawazein nikaalne lage aur darwaze par kankariyan phenkane lage." },
      { label: "Nabi (ﷺ) Ka Ghussa Aur Naseehat", text: "Rasoolullah (ﷺ) nihayat narazi ki halat mein bahar tashreef laye aur farmaya: 'Tumhara yeh amal musalsal raha yahan tak ke mujhe andesha hua ke yeh tum par farz na kar di jaye! Ae logo! Apne gharon mein namaz padha karo; kyunke farz namaz ke siwa insaan ki sabse behtareen namaz woh hai jo woh apne ghar mein padhe!'" }
    ],
    summaryMessage: "Farz namaz masjid mein ba-jamat padhna wajib/sunnat-e-muakkadah hai, jabke nafl aur sunnat namazein ghar mein padhna afzal tareen amal hai.",
    summaryMessageEnglish: "While obligatory prayers belong in the congregation of the mosque, a person's premier voluntary worship is performed in the privacy of home."
  },
  254: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zaid bin Thabit (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Unhone wahi bayan kiya ke Huzoor (ﷺ) ne farmaya ke farz ke alawah aadmi ki behtareen namaz uske ghar ki namaz hai." }
    ],
    summaryMessage: "Gharon ko ibadat-gah banana ahl-e-khana mein deen-dari aur taqwa peda karne ka behtareen zareea hai.",
    summaryMessageEnglish: "Transforming the home into a sanctuary of voluntary prayer fosters righteousness, piety, and peace among all family members."
  },
  255: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Boriya (Mat) Ka Parda", text: "Rasoolullah (ﷺ) ke pas ek chattai thi jise Aap raat ko parda bana kar namaz padhte aur din mein bichha lete the. Log jam' ho kar piche padhne lage to Aapne unhe gharon mein padhne ki hidayat farmai." }
    ],
    summaryMessage: "Shariat mein aisi ibadaat par zor diya gaya hai jin par insaan hamesha isteqamat se qayam reh sake.",
    summaryMessageEnglish: "Islamic spirituality emphasizes sustainable devotions that worshippers can carry out perpetually with joy rather than exhaustion."
  }
};

const curatedPart4 = [];

for (let id = 196; id <= 255; id++) {
  const h = getH(id);
  const c = part4Data[id];
  if (!c) throw new Error(`Missing curation for Hadith ${id}`);

  let hinglishHtml = `<p><strong>${c.hinglishNarrator}</strong></p><ul>`;
  for (const b of c.bullets) {
    hinglishHtml += `<li><strong>${b.label}:</strong> "${b.text}"</li>`;
  }
  hinglishHtml += `</ul>`;

  curatedPart4.push({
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

const fileContent = `// Curated Hadiths 196 to 255 for Sahih Muslim Book 6
export const curatedPart4 = ${JSON.stringify(curatedPart4, null, 2)};
`;

fs.writeFileSync('scripts/curated-b6-part4.mjs', fileContent, 'utf8');
console.log('Successfully generated scripts/curated-b6-part4.mjs with', curatedPart4.length, 'hadiths!');
