// scripts/generate-b67-part3.mjs
// Book 67: Wedlock, Marriage (Kitab an-Nikah)
// Part 3: Hadiths 71-105

import fs from 'fs';

const part3Hadiths = [
  // 71
  {
    id: 71,
    chapterId: 41,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Hukmaran (wali) ke zariye aurat ka nikah karwaya jana aur Quran ka Mahr banna:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Ek aurat Rasoolullah (ﷺ) ke paas aayi aur arz kiya: 'Main apne aap ko aapke liye heba karti hoon.' Woh kaafi dair khadi rahi. Ek Sahabi ne arz kiya: 'Ya Rasoolullah! Agar aapko hajat nahi toh iska nikah mujh se kar dein.' Aap (ﷺ) ne pucha: 'Mahr dene ke liye kuch hai?' Usne kaha kuch nahi. Aap ne farmaya: 'Lohe ki angoothi hi dhoond lao!' Usne kaha woh bhi nahi. Aap (ﷺ) ne farmaya: 'Quran ki jo sooratein tujhe yaad hain unki taleem ke badle maine iska nikah tere sath kar diya!'\"</li></ul>",
    englishText: "<p>The authority of the Prophet acting as guardian and authorizing marriage through Quranic instruction:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) reported:</strong> \"A woman presented herself to Allah's Messenger (ﷺ) saying: 'I offer myself to you.' She waited a long time. A companion pleaded: 'If you have no need for her, marry her to me.' The Prophet asked: 'What dowry can you give?' He answered: 'Nothing.' The Prophet said: 'Search even for an iron ring!' Finding nothing, the Prophet (ﷺ) declared: 'I marry her to you for the Surahs of the Quran that you memorize!'\"</li></ul>",
    summaryMessage: "Sultan ya hakim har us aurat ka sharai sarparast (wali) hota hai jiska koi zaati wali na ho.",
    summaryMessageEnglish: "The ruler or legitimate judge serves as the legal guardian for any individual without kin."
  },
  // 72
  {
    id: 72,
    chapterId: 42,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Bewa aur kunwari aurat ki ijazat-o-razamandi ka sharai hukum:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Sayyiba (bewa ya mutallaqa) aurat ka nikah uske mashware aur sareeh ijazat ke baghair na kiya jaye; aur bikrah (kunwari dosheeza) ka nikah uski ijazat ke baghair na kiya jaye!\" Sahaba ne arz kiya: 'Ya Rasoolullah! Kunwari ladki toh sharam ke maare chup rehti hai, uski ijazat kaise maloom hogi?' Aap (ﷺ) ne farmaya: 'Uski khamoshi hi uski ijazat (razamandi) hai!'\"</li></ul>",
    englishText: "<p>Enjoining consultation and consent for both matrons and virgins before marriage:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"A previously married woman (matron) shall not be married without her explicit consultation and consent, and a virgin shall not be married without her permission!\" The companions asked: 'O Messenger of Allah, a virgin is bashful; how is her permission recognized?' He replied: 'Her silence indicates her consent!'\"</li></ul>",
    summaryMessage: "Aurat ki dili razamandi ke baghair nikah karna shariat mein baatil aur na-jaiz hai.",
    summaryMessageEnglish: "A woman's genuine consent is an absolute legal prerequisite for a valid Islamic marriage."
  },
  // 73
  {
    id: 73,
    chapterId: 42,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Kunwari dosheeza ki haya aur khamoshi ko ijazat qarar dena:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Maine arz kiya: 'Ya Rasoolullah! Kunwari ladki sharmati hai aur bol nahi paati!' Nabi Kareem (ﷺ) ne farmaya: 'Uski razamandi uski khamoshi hi hai!'\"</li></ul>",
    englishText: "<p>Virgin bashfulness acknowledged and silence accepted as valid consent:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"I said: 'O Messenger of Allah! A virgin feels shy to speak.' He answered: 'Her consent is expressed through her silence!'\"</li></ul>",
    summaryMessage: "Haya aur sharam aurat ka qudrati husn hai jiska shariat ne mukammal lihaz rakha hai.",
    summaryMessageEnglish: "Modesty is an inherent feminine virtue fully respected within Islamic procedural rulings."
  },
  // 74
  {
    id: 74,
    chapterId: 43,
    narrator: "Hazrat Khansa bint Khidham Al-Ansariyah (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Khansa bint Khidam Al-Ansariya (may Allah be pleased with her):",
    urduText: "<p>Zabardasti ke nikah ko Nabi Kareem (ﷺ) ka radd wa baatil qaraar dena:</p><ul><li><strong>Hazrat Khansa bint Khidham (رضي الله عنها) ne farmaya:</strong> \"Mere walid ne mera nikah meri na-pasandagi ke bawajood (zabardasti) ek shakhs se kar diya jabke main sayyiba (pehle se shadi-shuda) thi. Main Rasoolullah (ﷺ) ki khidmat-e-aqdas mein haazir hui aur saara maajra bayaan kiya; toh Aap (ﷺ) ne us nikah ko foran radd (baatil wa mansookh) farma diya!\"</li></ul>",
    englishText: "<p>The Prophet nullifying a forced marriage contracted against a woman's will:</p><ul><li><strong>Khansa bint Khidam al-Ansariya (may Allah be pleased with her) reported:</strong> \"Her father married her off against her explicit consent while she was a matron. She approached Allah's Messenger (ﷺ) explaining the grievance, whereupon the Prophet (ﷺ) declared that marriage completely invalid and annulled!\"</li></ul>",
    summaryMessage: "Wali ko ladki par zabardasti nikah thopne ka koi haq nahi; na-pasandeeda zabardasti ka nikah shar'an baatil hai.",
    summaryMessageEnglish: "Guardians hold no right to compel women into unwanted marriages; forced unions are legally void in Islam."
  },
  // 75
  {
    id: 75,
    chapterId: 43,
    narrator: "Hazrat Abdur Rahman bin Yazeed aur Hazrat Mujammi' bin Yazeed (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdur-Rahman bin Yazid and Majammi bin Yazid (may Allah be pleased with them):",
    urduText: "<p>Hazrat Khansa ke waqiye ki tasdeeq aur baap ke zabardasti nikah ka radd hona:</p><ul><li><strong>Dono Sahaba ne farmaya:</strong> \"Khidham naam ke shakhs ne apni beti (Khansa) ka nikah uski razamandi ke baghair kar diya tha. Nabi Kareem (ﷺ) ne jab unki na-pasandagi dekhi toh unka nikah mansookh kar diya aur unhein apni marzi se nikah karne ki aazadi di!\"</li></ul>",
    englishText: "<p>Corroboration of the annulment of Khansa's compelled wedlock:</p><ul><li><strong>Both narrators reported:</strong> \"A man named Khidam forced his daughter into marriage against her consent. The Prophet (ﷺ) annulled the marriage and restored to her the full freedom to wed whomever she chose!\"</li></ul>",
    summaryMessage: "Islam ne aurat ko apne mustaqbil aur sharik-e-hayat ke chunav ka mukammal haq ata farmaya.",
    summaryMessageEnglish: "Islam firmly guarantees women the autonomous right to choose their life partners."
  },
  // 76
  {
    id: 76,
    chapterId: 44,
    narrator: "Hazrat Urwah bin Az-Zubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Urwa bin Az-Zubair (may Allah be pleased with him):",
    urduText: "<p>Surah An-Nisa ki aayat ke mutabiq yateem ladkiyon ki hifazat ka silsila:</p><ul><li><strong>Hazrat Urwah ne farmaya:</strong> \"Maine Hazrat Aisha se pucha ke aayat <em>'Wa in khiftum alla tuqsitoo fil-yatama...'</em> ka kya matlab hai? Unhone farmaya: 'Aye mere bhanje! Yeh us yateem ladki ke baare mein hai jiske maal par sarparast qabiz ho aur be-insaafi karte hue usey mahr na de; Allah ne unhein aisi be-insaafi se rokk kar doosri auraton se nikah ka hukm diya!'\"</li></ul>",
    englishText: "<p>Further exegesis by `Aisha upholding fairness toward orphan wards:</p><ul><li><strong>'Urwa related:</strong> \"He questioned `Aisha regarding the orphan verse in Surat An-Nisa. She clarified: 'O nephew, this warns guardians against marrying female wards while unjustly withholding their fair mahr due to greed for their estates!'\"</li></ul>",
    summaryMessage: "Yateemon ke maal par khayanat karna ya unki be-basi ka faida uthana azeem gunaah hai.",
    summaryMessageEnglish: "Misappropriating an orphan's estate or taking advantage of her helplessness is a grave sin."
  },
  // 77
  {
    id: 77,
    chapterId: 48,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl (may Allah be pleased with him):",
    urduText: "<p>Lohe ki angoothi na milne par Quran Majeed ke mahr par nikah hona:</p><ul><li><strong>Hazrat Sahl (رضي الله عنه) ne farmaya:</strong> \"Aurat ne aakar khud ko pesh kiya. Nabi (ﷺ) ne farmaya: 'Mujhe auraton ki hajat nahi.' Ek Sahabi ne arz kiya ke mera nikah is se kar dein. Nabi (ﷺ) ne farmaya: 'Usey kuch do chahe lohe ki angoothi hi ho!' Jab kuch na mila toh Aap (ﷺ) ne farmaya: 'Quran ki jo sooratein tujhe yaad hain unke badle maine iska nikah tere sath kar diya!'\"</li></ul>",
    englishText: "<p>The minimal material threshold for dowry and concluding marriage with scripture:</p><ul><li><strong>Sahl (may Allah be pleased with him) reported:</strong> \"A lady offered herself in marriage. The Prophet remarked he had no need. A companion asked to wed her. The Prophet urged: 'Give her something, even if only an iron ring!' Finding nothing, the Prophet (ﷺ) contracted the marriage for the Quranic Surahs he memorized!\"</li></ul>",
    summaryMessage: "Mahr mein aasaani karna shariat ka ahem husn hai taake koi shakhs tang-dasti ki wajah se nikah se mehroom na rahe.",
    summaryMessageEnglish: "Making marriage affordable prevents societal corruption and ensures righteous unions for all."
  },
  // 78
  {
    id: 78,
    chapterId: 39,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Kisi musalman bhai ke paighaam-e-nikah par apna paighaam bhejne ki sakht mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Koi shakhs apne musalman bhai ke saude par sauda na kare (zyada qeemat dekar sauda na tode), aur koi shakhs apne musalman bhai ke paighaam-e-nikah par apna paighaam na bheje, jab tak ke pehla paighaam bhejne wala khud ijazat na de de ya dast-bardar na ho jaye!\"</li></ul>",
    englishText: "<p>Prohibiting proposing over another Muslim brother's active marriage proposal:</p><ul><li><strong>The Prophet (ﷺ) decreed:</strong> \"No one should outbid another over a transaction already agreed upon, nor should a man propose for the hand of a woman who is already engaged to his Muslim brother, unless the prior suitor withdraws or grants explicit permission!\"</li></ul>",
    summaryMessage: "Musalman bhai ke rishte par rishta bhejna dilon mein bughz aur dushmani paida karta hai, is liye na-jaiz hai.",
    summaryMessageEnglish: "Proposing over a brother's accepted betrothal sows rancor and is strictly forbidden."
  },
  // 79
  {
    id: 79,
    chapterId: 39,
    narrator: "Hazrat Abu Huraira (رضI الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Bad-gumani, jasoosi, hasad aur paighaam par paighaam bhejne ki mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Bad-gumani (shakk) se bacho kyunki bad-gumani sab se jhooti baat hai! Aur aapas mein jasoosi na karo, aib na talaash karo, ek doosre ke saude par sauda na karo, hasad na karo, bughz na rakho, aur peeth peeche burai na karo; balke Allah ke bande aur aapas mein bhai bhai ban kar raho! Aur koi shakhs apne bhai ke paighaam-e-nikah par apna paighaam na bheje!\"</li></ul>",
    englishText: "<p>Comprehensive prohibitions against suspicion, espionage, envy, and rival proposals:</p><ul><li><strong>Allah's Messenger (ﷺ) proclaimed:</strong> \"Beware of suspicion, for suspicion is the most mendacious of speech! Do not spy, do not probe private flaws, do not outbid one another, do not harbor mutual hatred, do not sever ties; but be servants of Allah and brothers to one another! And let no man propose marriage over his brother's proposal!\"</li></ul>",
    summaryMessage: "Musalmano ke aapas ke talluqaat ko hifazat bakhshna aur dilon ki safai rakhna imaan ki rooh hai.",
    summaryMessageEnglish: "Fostering communal love and eliminating suspicion, malice, and rivalry embodies authentic faith."
  },
  // 80
  {
    id: 80,
    chapterId: 51,
    narrator: "Hazrat Uqbah bin Aamir (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Uqba (may Allah be pleased with him):",
    urduText: "<p>Nikah ki sharaait ko poora karne ki sab se zyada ahmiyat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tamaam sharton mein se sab se zyada poora kiye jaane ki haqdaar woh shart hai jis ke zariye tumne auraton ki sharamgahon ko apne liye halal kiya hai (yaani nikah ki sharai sharaait aur mahr)!\"</li></ul>",
    englishText: "<p>The paramount obligation to fulfill the conditions of the marriage contract:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"Of all stipulations, the ones most entitled to be faithfully fulfilled are those by virtue of which intimacy with women was rendered lawful to you (the marriage contract and mahr)!\"</li></ul>",
    summaryMessage: "Nikah ke waqt tay shuda jaiz sharaait aur mahr ki adaigi shohar par farz-e-ain hai.",
    summaryMessageEnglish: "Honoring agreed marital covenants and dowry obligations is a supreme religious duty."
  },
  // 81
  {
    id: 81,
    chapterId: 52,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Aurat ka apni deeni behen (sautan) ki talaq ka mutaliba karne ki mumaana'at:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kisi aurat ke liye halal nahi hai ke woh nikah ke waqt apni (deeni) behen ki talaq ka mutaliba kare taake uska pyala apne liye ulat le (uski rozi aur shohar ko akele chheen le); kyunki usey wahi milega jo uski taqdeer mein likha ja chuka hai!\"</li></ul>",
    englishText: "<p>Prohibiting a prospective bride from demanding the divorce of a co-wife:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"It is unlawful for a woman to demand the divorce of her sister (co-wife) in order to empty her vessel for herself; for she will receive nothing except what has been preordained for her!\"</li></ul>",
    summaryMessage: "Doosri aurat ka ghar ujad kar apna ghar basane ki tamanna karna sakht gunaah aur zulm hai.",
    summaryMessageEnglish: "Demanding the destruction of another woman's marriage to secure exclusive privilege is sinful and unjust."
  },
  // 82
  {
    id: 82,
    chapterId: 54,
    narrator: "Hazrat Rubayyi' bint Mu'awwidh (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Ar-Rabi` bint Mu`awwidh (may Allah be pleased with her):",
    urduText: "<p>Shadi ke din daf bajana aur shuhada-e-Badr ke marasi padhne par Nabi (ﷺ) ki naseehat:</p><ul><li><strong>Hazrat Rubayyi' bint Mu'awwidh (رضي الله عنها) ne farmaya:</strong> \"Meri shadi ki subah Nabi Kareem (ﷺ) tashreef laaye aur mere bistar par isi tarah baith gaye jaise tum baithe ho. Hamari choti bachiyan daf baja kar mere un aaba-o-ajdad ki tareef ke geet gaane lageen jo Jang-e-Badr mein shaheed hue the. Gaate gaate ek bachi ne yeh sher padh diya: <em>'Wa feena nabiyyun ya'lamu ma fee ghad' (Aur hamare darmiyan aisi shaan wale Nabi hain jo kal ki baat bhi jaante hain)</em>. Rasoolullah (ﷺ) ne foran farmaya: 'Ise chhod do aur wahi gaati raho jo pehle gaa rahi theen (kyunki ghaib ka mutlaq ilm sirf Allah ke paas hai)!'\"</li></ul>",
    englishText: "<p>Wedding morning daff percussion and correcting exaggerated eulogies:</p><ul><li><strong>Ar-Rabi` bint Mu`awwidh (may Allah be pleased with her) related:</strong> \"On the morning of my wedding, the Prophet (ﷺ) came and sat upon my mattress. Young maidens began beating the daff and chanting verses commemorating our forefathers martyred at Badr. One girl chanted: <em>'And among us is a Prophet who knows what tomorrow holds.'</em> The Prophet (ﷺ) immediately corrected: 'Cease this line and resume what you were chanting earlier (for unseen knowledge belongs to Allah alone)!'\"</li></ul>",
    summaryMessage: "Shadi ke moqe par daf ke sath masnoon khushi manana jaiz hai magar shirkia ya ghulu-amez alfaaz se bachna farz hai.",
    summaryMessageEnglish: "Celebrating weddings with rhythmic daff is permissible, provided creedal purity is strictly maintained."
  },
  // 83
  {
    id: 83,
    chapterId: 48,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Hazrat Abdur Rahman bin Auf ka khajoor ki guthli ke barabar sone ke mahr par nikah:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Hazrat Abdur Rahman bin Auf ne ek Ansari aurat se nikah kiya aur khajoor ki guthli ke barabar (panch dirham wazni) sona mahr mein diya. Jab Nabi Kareem (ﷺ) ne unke chehre par khushi aur zard khushboo (sufra) ke aasaar dekhe toh pucha: 'Yeh kya hai?' Unhone nikah ka bataya. Aap (ﷺ) ne farmaya: 'Allah tumhein barkat ata farmaye! Waleema karo chahe ek bakri hi kyu na ho!'\"</li></ul>",
    englishText: "<p>`Abdur-Rahman bin `Auf's marriage with gold equal to a date stone and the command to host Walima:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"`Abdur-Rahman bin `Auf married an Ansari woman giving her gold equal to the weight of a date stone as dowry. Seeing yellow perfume traces upon him, the Prophet (ﷺ) asked and was informed of the marriage. The Prophet (ﷺ) prayed: 'May Allah bless you! Provide a wedding banquet, even if with only a single sheep!'\"</li></ul>",
    summaryMessage: "Mahr ki miqdar mein aitedaal aur shadi par barkat ki dua ke sath waleema karna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Moderation in dowry and hosting a celebratory wedding banquet conform to noble prophetic practice."
  },
  // 84
  {
    id: 84,
    chapterId: 49,
    narrator: "Hazrat Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d As-Sa`idi (may Allah be pleased with him):",
    urduText: "<p>Sael aurat ka majlis-e-nabawi mein aana aur deeni ilm par nikah tay hona:</p><ul><li><strong>Hazrat Sahl (رضي الله عنه) ne farmaya:</strong> \"Ek aurat ne majlis mein khade hokar arz kiya: 'Maine apna nafs aapko heba kiya.' Nabi (ﷺ) ne koi radd-o-amal na diya. Sahabi ne arz kiya: 'Mera nikah is se kar dein.' Nabi (ﷺ) ne unke hifz-e-Quran ki tasdeeq farmane ke baad unka nikah us Quran ki taleem ke badle farma diya!\"</li></ul>",
    englishText: "<p>Recitation of scripture serving as the bridal dowry:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) related:</strong> \"A woman offered herself before the prophetic assembly. A companion requested to marry her. Upon verifying the Surahs he memorized, the Prophet (ﷺ) contracted the marriage for his teaching her the Quran!\"</li></ul>",
    summaryMessage: "Biwi ko Quran aur deen ki taleem dena dunya ki har maali daulat se aala tareen mahr hai.",
    summaryMessageEnglish: "Instructing one's spouse in the Holy Quran surpasses any material endowment."
  },
  // 85
  {
    id: 85,
    chapterId: 48,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Lohe ki angoothi ke mahr par bhi nikah karne ki naseehat:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Nikah karo chahe lohe ki ek angoothi hi mahr mein de sako!\"</li></ul>",
    englishText: "<p>Encouraging marriage even with a token iron ring as Mahr:</p><ul><li><strong>The Prophet (ﷺ) advised:</strong> \"Marry, even if you can provide only an iron ring as Mahr!\"</li></ul>",
    summaryMessage: "Mahr ki kam miqdar nikah mein rukawat nahi honi chahiye; deen-daari asal sarmaya hai.",
    summaryMessageEnglish: "Modest material dowry should never hinder marriage when character and piety are present."
  },
  // 86
  {
    id: 86,
    chapterId: 51,
    narrator: "Hazrat Uqbah bin Aamir (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Uqba (may Allah be pleased with him):",
    urduText: "<p>Nikah ki sharaait ki pabandi ki azeem ahmiyat ka dohrana:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Sharton mein se sab se zyada wafa kiye jaane ki haqdaar woh shart hai jis ke zariye tum auraton ko halal thehrate ho!\"</li></ul>",
    englishText: "<p>Reaffirming fidelity to matrimonial covenants:</p><ul><li><strong>The Prophet (ﷺ) stated:</strong> \"The conditions most worthy of strict observance are those through which marital relations were rendered lawful to you!\"</li></ul>",
    summaryMessage: "Aqd-e-nikah mein kiye gaye waadon aur sharaait ko poora karna imaan ki shart hai.",
    summaryMessageEnglish: "Fulfilling terms pledged during marriage contracts is an inescapable demand of faith."
  },
  // 87
  {
    id: 87,
    chapterId: 52,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Sautan ki talaq ka mutaliba karne ki mumaana'at ka doosra tareeq:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aurat apni behen ki talaq ka mutaliba na kare taake uske hisse ki rozi par qabza kare; kyunki usey wahi milega jo uske muqaddar mein likha gaya hai!\"</li></ul>",
    englishText: "<p>Reiterating prohibition against seeking the divorce of a co-wife:</p><ul><li><strong>The Prophet (ﷺ) stated:</strong> \"A woman must not solicit the divorce of her sister to monopolize sustenance, for her allotted portion is already decreed!\"</li></ul>",
    summaryMessage: "Rizq aur naseeb Allah ke dast-e-qudrat mein hai; doosron ka haq chheen kar barkat nahi milti.",
    summaryMessageEnglish: "Destiny and sustenance are apportioned by God; depriving others never yields true blessing."
  },
  // 88
  {
    id: 88,
    chapterId: 56,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Dulha ke jism par khushboo dekh kar Nabi Kareem (ﷺ) ka barkat ki dua farmana:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Hazrat Abdur Rahman bin Auf Nabi (ﷺ) ke paas aaye aur un par zard khushboo (sufra/zafran) ke aasaar the. Aap ne pucha: 'Yeh kya hai?' Unhone bataya ke unhone ek Ansari aurat se nikah kiya hai. Aap (ﷺ) ne pucha: 'Kitna mahr diya?' Kaha: 'Khajoor ki guthli ke barabar sona.' Nabi (ﷺ) ne farmaya: 'Allah tumhein barkat de, waleema karo chahe ek bakri hi kyu na ho!'\"</li></ul>",
    englishText: "<p>The Prophet blessing `Abdur-Rahman bin `Auf upon seeing matrimonial perfume:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"`Abdur-Rahman bin `Auf approached the Prophet (ﷺ) bearing traces of yellow scent. The Prophet asked regarding it; he replied he had married an Ansari woman. When asked about dowry, he stated it was gold equal to a date stone. The Prophet (ﷺ) invoked: 'May Allah bless you; hold a banquet, even if with only a single sheep!'\"</li></ul>",
    summaryMessage: "Naye shadi-shuda jode ko barkat ki dua dena aur waleeme ka ahtamam karna masnoon hai.",
    summaryMessageEnglish: "Praying for divine blessing upon newlyweds and hosting a wedding banquet are established Sunnahs."
  },
  // 89
  {
    id: 89,
    chapterId: 58,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Hazrat Zainab ke nikah par azeem waleema aur tamaam Azwaaj-e-Mutahharat ko salaam karna:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Hazrat Zainab bint Jahsh se nikah ke moqe par Musalmano ko behtareen khana khilaya. Phir Aap (ﷺ) bahar tashreef laaye jaisa ke Aap ka dastoor tha, aur tamaam Ummahat-ul-Momineen ke hujron mein tashreef le gaye aur farmaya: <em>'As-salamu alaykum ahlal bayti wa rahmatullah'</em>; unhone jawab diya: 'Wa alaykas-salam ya Rasoolullah! Aapne apni nayi zauja ko kaisa paaya? Allah aapko barkat ata farmaye!'\"</li></ul>",
    englishText: "<p>The banquet for Zainab and the Prophet visiting the Mothers of the Believers with greetings:</p><ul><li><strong>Anas (may Allah be pleased with him) narrated:</strong> \"The Prophet (ﷺ) hosted a generous wedding banquet upon marrying Zainab. Afterward, he visited the dwellings of the Mothers of the Believers as was his custom, greeting: 'Peace be upon you, O people of the household, and Allah's mercy.' They responded: 'And upon you be peace, O Messenger of Allah! How did you find your new bride? May Allah bless you!'\"</li></ul>",
    summaryMessage: "Nayi shadi ke baad pehli biwiyon ke paas jaakar salaam karna aur unki dil-johi karna aala husn-e-muashirat hai.",
    summaryMessageEnglish: "Visiting established wives with warm greetings following a new marriage exemplifies supreme marital sensitivity."
  },
  // 90
  {
    id: 90,
    chapterId: 69,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>'Awlim walaw bishaatin' (Waleema karo chahe ek bakri se hi) ka mashhoor irshad:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Hazrat Abdur Rahman bin Auf ke chehre par zard khushboo dekhi toh pucha: 'Yeh kya hai?' Unhone bataya ke maine khajoor ki guthli ke barabar sone ke mahr par nikah kiya hai. Nabi Kareem (ﷺ) ne farmaya: 'Allah tumhein barkat ata farmaye! Waleema zaroor karo chahe ek bakri hi kyu na ho!'\"</li></ul>",
    englishText: "<p>The famous command to host a wedding feast even with a single sheep:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) related:</strong> \"Seeing saffron-tinted perfume upon `Abdur-Rahman bin `Auf, the Prophet asked what it was. He explained his marriage for gold equal to a date stone. The Prophet (ﷺ) blessed him: 'May Allah grant you blessing! Offer a banquet, even if with a single sheep!'\"</li></ul>",
    summaryMessage: "Waleema shadi ke elaan aur shukr-guzari ka behtareen sharai zariya hai.",
    summaryMessageEnglish: "The Walima banquet serves as a joyous public celebration and expression of gratitude for marital union."
  },
  // 91
  {
    id: 91,
    chapterId: 64,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Ansari khawateen ka Hazrat Aisha ko dulhan bana kar barkat ki duayein dena:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Jab Nabi Kareem (ﷺ) se meri rukhsati hui toh meri walida (Umme Rooman) mujhe le kar ghar dakhil huin jahan Ansar ki auratein maujood theen. Unhone mujhe dekh kar duayein deen: <em>'Alal-khayri wal-barakati wa ala khayri taa'ir' (Khair, barkat aur behtareen naseeb tumhein mubarak ho)</em>! Unhone mujhe tayyar kiya aur din chadhe achanak Rasoolullah (ﷺ) tashreef laaye aur meri rukhsati anjam paayi!\"</li></ul>",
    englishText: "<p>Ansari women adorning `Aisha and invoking blessings of prosperity upon the bride:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"When my marriage was consummated, my mother brought me into the house where Ansari women welcomed me with supplications: 'May you enjoy goodness, divine blessings, and auspicious fortune!' They assisted in grooming me, and Allah's Messenger (ﷺ) arrived in the forenoon!\"</li></ul>",
    summaryMessage: "Dulhan ko tayyar karna aur barkat ki duayein dekar rukhsat karna masnoon tariqa hai.",
    summaryMessageEnglish: "Grooming the bride with love and bidding her farewell with prayers for prosperity is a cherished tradition."
  },
  // 92
  {
    id: 92,
    chapterId: 60,
    narrator: "Hazrat Abu Huraira (رضI الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Nabi Yusha (عليه السلام) ka nayi shadi karne wale ko jihad mein sath na le jaane ka waqia:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Guzishta ambiya mein se ek nabi (Hazrat Yusha bin Noon) ne jihad par rawana hote waqt apni qaum se farmaya: 'Mere saath aisa koi shakhs na chale jisne kisi aurat se nikah kiya ho aur abhi rukhsati na hui ho aur woh shab-e-uroosi ka intezar kar raha ho; aur na woh shakhs chale jisne makaan banaya ho aur chhat na daali ho; aur na woh shakhs jisne bakriyan khareedi hon aur unke bache jan-ne ka muntazir ho!' (Kyunki inka dhyan dunya mein atka rahega aur jihad mein dileri nahi dikha sakenge).\"</li></ul>",
    englishText: "<p>Prophet Joshua exempting newlywed men from military campaigns to consummate marriage:</p><ul><li><strong>Allah's Messenger (ﷺ) recounted:</strong> \"A prophet of old set out on an expedition and instructed: 'No man shall accompany me who has betrothed a woman and awaits consummation; nor anyone who has built walls without roofing them; nor anyone awaiting the offspring of pregnant flocks!' (So that divided domestic attention would not hinder martial resolve).\"</li></ul>",
    summaryMessage: "Nayi shadi shuda jode ke jazbaat aur unki suhag raat ke huqooq ki riaayat shariat-e-anbiya mein ahem rahi hai.",
    summaryMessageEnglish: "Respecting the initial domestic intimacy of newlyweds has always been recognized across prophetic dispensations."
  },
  // 93
  {
    id: 93,
    chapterId: 59,
    narrator: "Hazrat Urwah bin Az-Zubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Urwa (may Allah be pleased with him):",
    urduText: "<p>Hazrat Aisha ke aqd aur rukhsati ki muddat ka dohrana:</p><ul><li><strong>Hazrat Urwah ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Hazrat Aisha se nikah farmaya jab unki umr chhe (6) saal thi, aur nau (9) saal ki umr mein rukhsati hui, aur Aap ke wisaal tak nau saal Aap ke nikah mein rahein!\"</li></ul>",
    englishText: "<p>Reiterating `Aisha's timeline of betrothal, consummation, and nine-year companionship:</p><ul><li><strong>'Urwa reported:</strong> \"The Prophet (ﷺ) contracted marriage with `Aisha at age six and consummated it at age nine, and she remained his beloved wife for nine years until his passing!\"</li></ul>",
    summaryMessage: "Hazrat Aisha ki Nabawi tarbiyat ne unhein aalmi satah par fiqh aur shariat ki sab se azeem muallimah banaya.",
    summaryMessageEnglish: "Growing up under direct prophetic mentorship transformed `Aisha into the preeminent female scholar of Islam."
  },
  // 94
  {
    id: 94,
    chapterId: 61,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Safar ke dauran shab-e-uroosi manana aur Hais ka saada waleema karna:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Khaibar se Madinah ke raaste mein Hazrat Safiyya bint Huyayy se shab-e-uroosi manayi. Dastarkhwan par khajoor, paneer aur ghee ka Hais mila kar pesh kiya gaya aur yahi Aap (ﷺ) ka waleema tha!\"</li></ul>",
    englishText: "<p>Consummating marriage during an expedition and hosting the simple Hais banquet:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) halted between Khaibar and Medina consummating marriage with Safiyya bint Huyai. A meal of Hais (dates, cheese, and butter) was served as the wedding banquet!\"</li></ul>",
    summaryMessage: "Safar ke dauran rukhsati aur ba-barkat mukhtasar waleema karna sunnat se saabit hai.",
    summaryMessageEnglish: "Consummating marriage while traveling and offering a modest banquet are validated prophetic practices."
  },
  // 95
  {
    id: 95,
    chapterId: 62,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    urduText: "<p>Din ke waqt baghair tamtaraq ke sadgi se rukhsati anjam paana:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Meri walida mujhe lekar ghar mein dakhil huin aur din ke chadhne par achanak Rasoolullah (ﷺ) tashreef laaye aur baghair kisi shor-sharabe ya aatish-baazi ke sadgi se rukhsati anjam paayi!\"</li></ul>",
    englishText: "<p>Daytime consummation conducted with quiet serenity without pomp or ostentation:</p><ul><li><strong>`Aisha (may Allah be pleased with her) narrated:</strong> \"My mother ushered me into the house, and to my surprise Allah's Messenger (ﷺ) arrived in the forenoon, consummating the marriage with serene simplicity devoid of pomp or fireworks!\"</li></ul>",
    summaryMessage: "Shadi aur rukhsati mein fizool-kharchi, aatish-baazi aur dikhawe se bachna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Eschewing ostentatious spending and noise in favor of serene simplicity aligns with the Sunnah."
  },
  // 96
  {
    id: 96,
    chapterId: 63,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Auraton ke aaraam ke liye gharelu saamaan (Anmat) rakhne ki peshangoi:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne mujh se pucha: 'Kya tumne (shadi ke baad biwi ke liye) Anmat (ooni patterned gadde aur parde) haasil kar liye hain?' Maine arz kiya: 'Hamare paas Anmat kahan se aayenge!' Aap (ﷺ) ne farmaya: 'Anqareeb tumhein yeh saamaan mayassar ho jayega!' Chunanche jab baad mein mere paas parde aaye aur biwi lagane lagi toh main kehta: 'Nabi (ﷺ) ne farmaya tha ke tumhein yeh mayassar honge!'\"</li></ul>",
    englishText: "<p>Prophetic foresight regarding patterned furnishings (Anmat) for domestic comfort:</p><ul><li><strong>Jabir bin `Abdullah (may Allah be pleased with him) reported:</strong> \"Allah's Messenger (ﷺ) asked: 'Have you acquired Anmat (patterned floor coverings)?' I said: 'Whence would we get Anmat?' He remarked: 'Soon you shall possess them!' Later in life when carpets were spread, I recalled the Prophet's prophecy!\"</li></ul>",
    summaryMessage: "Ghar ko aaraam-deh banana aur sharai hudood mein biwi ke liye saamaan-e-rahat faraham karna jaiz aur mustahsan hai.",
    summaryMessageEnglish: "Providing lawful domestic furnishings for spousal comfort reflects thoughtful marital stewardship."
  },
  // 97
  {
    id: 97,
    chapterId: 64,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated 'Aisha (may Allah be pleased with her):",
    urduText: "<p>Shadi ke moqe par Ansar ke geeton aur sharai tafreeh ki ijazat:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Unhone ek Ansari yateem ladki ki shadi ek Ansari mard se karwayi. Nabi Kareem (ﷺ) ne pucha: 'Aye Aisha! Kya tumhare paas koi tafreeh (geet aur daf) nahi tha? Kyunki Ansar ko shadi mein lahw (shari geet aur khushi) pasand hai!'\"</li></ul>",
    englishText: "<p>Permissibility of festive songs and daff for Ansar weddings:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"She prepared an Ansari orphan girl as a bride. The Prophet (ﷺ) inquired: 'O `Aisha! Did you arrange any festive amusement (singing with daff)? For the Ansar take delight in musical celebration!'\"</li></ul>",
    summaryMessage: "Shadi ke moqe par sharai hudood mein rehte hue khushi ka izhar aur geet gana sunnat se saabit hai.",
    summaryMessageEnglish: "Innocent cultural singing and joy during wedding celebrations are explicitly permitted within Islamic limits."
  },
  // 98
  {
    id: 98,
    chapterId: 65,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Umm Sulaim ka shadi ke din Hais ka hadya bhejna aur dawat-e-nabawi mein barkat ka mo'jiza:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Hazrat Zainab ke nikah ke din meri walida Umme Sulaim ne Hais ka halwa tayyar karke ek pyale mein bheja aur kaha: 'Yeh Rasoolullah (ﷺ) ko pesh kar do aur arz karo ke yeh hamari taraf se mukhtasar sa hadya hai.' Nabi Kareem (ﷺ) ne farmaya: 'Ise rakh do aur falaan falaan ko bula lao.' Chunanche teen sau (300) Sahaba ne ser hokar khaya aur pyala waise ka waisa hi bhara raha!\"</li></ul>",
    englishText: "<p>Umm Sulaim gifting Hais upon the Prophet's wedding and the miracle of food multiplication:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"Upon the wedding with Zainab, my mother Umm Sulaim sent a bowl of Hais as a wedding gift. The Prophet (ﷺ) accepted it and invited companions in groups; over three hundred men ate until fully satiated while the bowl remained overflowing!\"</li></ul>",
    summaryMessage: "Naye shadi-shuda jode ko khane ka tohfa bhejna azeem sunnat aur baais-e-barkat amal hai.",
    summaryMessageEnglish: "Gifting festive food to newlyweds embodies a gracious Sunnah that attracts immense blessing."
  },
  // 99
  {
    id: 99,
    chapterId: 66,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Dulhan ke liye haar maangna, uske ghum hone par aayat-e-tayammum ka nuzool:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Unhone apni behen Hazrat Asma se ek haar aariatan (mang kar) pehna jo safar mein gum ho gaya. Rasoolullah (ﷺ) ne Sahaba ko talaash ke liye bheja. Namaz ka waqt ho gaya aur paani na tha toh unhone baghair wuzu namaz padhi. Phir Allah ne <em>Aayat-e-Tayammum</em> nazil farmayi! Hazrat Usaid bin Hudair ne arz kiya: 'Aye Aal-e-Abi Bakr! Yeh tumhari pehli barkat nahi hai (balke tumhari wajah se ummat ko aasaani mili)!'\"</li></ul>",
    englishText: "<p>Borrowing a necklace for bridal adornment, its loss, and the revelation of Tayammum:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"She borrowed a necklace from her sister Asma' which went missing on a journey. Companions dispatched to search were overtaken by prayer time with no water, offering prayer without ablution. Thereupon Allah revealed the verse of Tayammum! Usaid bin Hudair proclaimed: 'This is not the first blessing originating through you, O family of Abu Bakr!'\"</li></ul>",
    summaryMessage: "Shadi ke moqe par kapde ya zewar aariatan lena jaiz hai aur sabr se deen mein aasaani nazil hoti hai.",
    summaryMessageEnglish: "Borrowing jewelry or attire for bridal adornment is permissible and brought great relief to the Ummah."
  },
  // 100
  {
    id: 100,
    chapterId: 67,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Sohbat (hambastari) ke waqt ki masnoon dua jiske zariye aulaad shaitan se mehfooz rehti hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab tum mein se koi shakhs apni biwi ke paas aane (sohbat karne) lage toh yeh dua padhe: <em>'Bismillahi, Allahumma jannibnish-shaitana wa jannibish-shaitana ma razaqtana' (Allah ke naam se shuru, Aye Allah! Humein shaitan se bacha aur jo aulaad Tu humein ata farmaye usey bhi shaitan se mehfooz rakh)</em>! Pas agar is sohbat se unke muqaddar mein bacha likha ho, toh shaitan usey kabhi koi nuqsan nahi pohancha sakega!\"</li></ul>",
    englishText: "<p>The prescribed supplication prior to marital intimacy protecting future offspring from Satan:</p><ul><li><strong>The Prophet (ﷺ) instructed:</strong> \"Whenever one of you approaches his wife for intimacy, let him recite: <em>'Bismillah, Allahumma jannibnish-Shaitan wa jannibish-Shaitana ma razaqtana' (In the Name of Allah; O Allah, keep Satan away from us and keep Satan away from what You bestow upon us)</em>! If a child is destined from that union, Satan will never be able to harm him!\"</li></ul>",
    summaryMessage: "Hambastari ke waqt masnoon dua padhna aane wali nasal ko shaitani shar aur asraat se mehfooz rakhta hai.",
    summaryMessageEnglish: "Reciting the prophetic invocation before marital intimacy establishes divine immunity for future offspring."
  },
  // 101
  {
    id: 101,
    chapterId: 68,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Hazrat Zainab ke waleeme ke moqe par aayat-e-hijab (parde ke ahkaam) ka nuzool:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Hazrat Zainab ke nikah ke waleeme mein logon ne khana khaya aur phir chand log baatein karne mein mashghool rahe. Nabi Kareem (ﷺ) sharmate the ke unhein uthne ko kahein. Tab Allah Ta'ala ne <em>Aayat-e-Hijab</em> nazil farmayi: <em>'Ya ayyuhallazeena aamanoo la tadkhuloo buyootan-nabiyyi illa an yu'dhana lakum ila ta'amin ghayra naazireena inaahu...' (Aye imaan walo! Nabi ke gharon mein bina ijazat dakhil na ho... aur jab khana kha chuko toh muntashir ho jao)</em> (Surah Al-Ahzab: 53)!\"</li></ul>",
    englishText: "<p>The revelation of the Verse of Hijab during the wedding banquet of Zainab:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"At the wedding banquet of Zainab, people ate and a small group lingered engaged in idle conversation. The Prophet (ﷺ) felt shy to bid them depart. Thereupon Allah revealed the Verse of Hijab: <em>'O you who believe! Do not enter the houses of the Prophet unless permission is granted for a meal... and when you have dined, disperse...'</em> (Quran 33:53)!\"</li></ul>",
    summaryMessage: "Mehmanon ko khana khane ke baad foran rukhsaat hona chahiye taake ghar walo ke sukoon mein khalal na pade.",
    summaryMessageEnglish: "Guests should promptly disperse after dining to respect the privacy and tranquillity of the hosts."
  },
  // 102
  {
    id: 102,
    chapterId: 69,
    narrator: "Hazrat Anas bin Malik (رضI الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Mahaajireen aur Ansar ka muwakhat (bhai chara) aur Abdur Rahman bin Auf ka waleema:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Jab Sahaba Madinah aaye toh Nabi (ﷺ) ne Abdur Rahman bin Auf aur Sa'd bin Ar-Rabi' ke darmiyan bhai chara qayam kiya. Sa'd ne apna aadha maal aur do mein se ek biwi pesh ki, magar Abdur Rahman ne shukriya ada karke farmaya: 'Mujhe bazaar ka raasta dikha do.' Unhone tijarat shuru ki aur chand dino mein khajoor ki guthli ke barabar sone ke mahr par nikah kiya. Nabi (ﷺ) ne farmaya: 'Allah barkat de, waleema karo chahe ek bakri se hi!'\"</li></ul>",
    englishText: "<p>Fraternal solidarity in Medina and `Abdur-Rahman bin `Auf's self-reliance leading to marriage:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) narrated:</strong> \"Upon arriving in Medina, the Prophet established brotherhood between `Abdur-Rahman bin `Auf and Sa`d bin Ar-Rabi`. Sa`d offered half his wealth and one of his wives, but `Abdur-Rahman thanked him saying: 'Direct me to the marketplace.' He traded diligently, earned wealth, and soon married for a date stone of gold. The Prophet blessed him: 'May Allah bless you; hold a banquet, even if with a single sheep!'\"</li></ul>",
    summaryMessage: "Khud-daari, mehnat se kamayi karna aur aasaani ke sath shadi karke waleema karna deen ka sunehri usool hai.",
    summaryMessageEnglish: "Self-reliance through honest trade coupled with modest marriage feasting reflects the golden Islamic ethos."
  },
  // 103
  {
    id: 103,
    chapterId: 70,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Hazrat Zainab bint Jahsh ke nikah par ek bakri ka kaseer waleema karna:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne apni azwaaj mein se kisi ke nikah par itna wasee' waleema nahi farmaya jitna Hazrat Zainab ke nikah par farmaya; aur yeh waleema ek mukammal bakri ke gosht aur roti par mushtamil tha!\"</li></ul>",
    englishText: "<p>The banquet for Zainab bint Jahsh featuring a whole sheep:</p><ul><li><strong>Anas (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) did not offer a larger wedding banquet upon marrying any of his wives than the one he provided upon marrying Zainab, and that banquet consisted of a whole sheep with bread!\"</li></ul>",
    summaryMessage: "Apni isteta'at aur haisiyat ke mutabiq gosht aur roti ka waleema karna azeem sunnat hai.",
    summaryMessageEnglish: "Providing meat and bread according to one's financial means fulfills the honorable prophetic Sunnah."
  },
  // 104
  {
    id: 104,
    chapterId: 71,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Hazrat Safiyya ke nikah par Hais ke halwe ka mukhtasar waleema:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Hazrat Safiyya ko aazad kiya aur unki aazadi ko unka mahr banaya, aur Hais (khajoor, paneer aur ghee) se Musalmano ka waleema farmaya!\"</li></ul>",
    englishText: "<p>Safiyya's emancipation as dowry and the sweet Hais wedding feast:</p><ul><li><strong>Anas (may Allah be pleased with him) reported:</strong> \"Allah's Messenger (ﷺ) manumitted Safiyya, designating her emancipation as her dowry, and hosted a wedding banquet with Hais!\"</li></ul>",
    summaryMessage: "Baghair gosht ke bhi jo khana mayassar ho us se waleema karna bilkul durust aur ba-barkat hai.",
    summaryMessageEnglish: "Hosting a banquet with whatever wholesome food is available, even without meat, is fully blessed."
  },
  // 105
  {
    id: 105,
    chapterId: 68,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    urduText: "<p>Waleeme ki dawat ke liye logon ko bulane ke liye bhejna:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Hazrat Zainab ke sath shab-e-uroosi manayi, toh Aap (ﷺ) ne mujhe bheja taake main Musalmano ko khane (waleeme) ki dawat ke liye bula kar laoon!\"</li></ul>",
    englishText: "<p>Dispatching messengers to summon guests to the wedding banquet:</p><ul><li><strong>Anas (may Allah be pleased with him) narrated:</strong> \"The Prophet (ﷺ) consummated his marriage with Zainab, so he dispatched me to invite men to the wedding feast!\"</li></ul>",
    summaryMessage: "Bhaiyon ko ba-zaabta dawat-e-waleema mein bulana aur aapas mein khushiyan baantna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Formally extending invitations to community members for wedding banquets fosters fraternal joy."
  }
];

// Write out to scripts/b67-data-part3.mjs
const fileContent = `// Book 67 Part 3 Data (Hadiths 71-105)
export const b67Part3Hadiths = ${JSON.stringify(part3Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b67-data-part3.mjs', fileContent, 'utf8');
console.log('Successfully written b67-data-part3.mjs with', part3Hadiths.length, 'hadiths');

