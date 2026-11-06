// Generate scripts/b65-data-part2.mjs (Hadiths 51-100) for Book 65: Kitab at-Tafseer
import fs from 'fs';

const part2Data = [
  // 51
  {
    id: 51,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما)",
    narratorEnglish: "Narrated Jabir bin Abdullah (رضي الله عنهما)",
    text: "<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) riwayat karte hain ke Yahoodi kaha karte the ke agar koi shakhs apni biwi ke paas peeche ki taraf se (magar qubul yani sharmgah mein) aaye toh bacha bhenga (squint-eyed) paida hota hai:</p><ul><li><strong>Is par Allah Ta'ala ne unke jhoot ko radd karte hue aayat naazil farmayi:</strong> 'Nisaa'ukum harthul lakum fa'too harthakum anna shi'tum' (Tumhari biwiyan tumhari kheti hain, pas apni kheti mein aao jaise chaho - aage se ya peeche se, jab tak maqam-e-wiladat mein ho - Surah Baqarah: 223).</li></ul>",
    englishText: "<p>Narrated Jabir bin Abdullah (رضي الله عنهما): The Jews used to claim that if a man had intercourse with his wife from behind (into the vagina), the child would be born cross-eyed:</p><ul><li><strong>Thereupon Allah revealed, refuting their superstitious myth:</strong> 'Your wives are a tilth for you, so go to your tilth when or how you will' (from the front or behind, provided it is in the place of cultivation - Quran 2:223).</li></ul>",
    summaryMessage: "Islam ne batil wahmon aur yahoodi khurafat ko mita kar fitri aur halal tareeqon ki azaadi ata farmayi.",
    summaryMessageEnglish: "Islam abolished baseless Jewish superstitions, affirming the permissibility of lawful intimacy within natural bounds."
  },
  // 52
  {
    id: 52,
    narrator: "Hazrat Ma'qil bin Yasar (رضي الله عنه)",
    narratorEnglish: "Narrated Ma'qil bin Yasar (رضي الله عنه)",
    text: "<p>Hazrat Hasan Basri riwayat karte hain ke Hazrat Ma'qil bin Yasar (رضي الله عنه) ki behen ko unke shohar ne talaq de di aur iddat guzar gayi, phir shohar pachtaya aur dono dubara nikah karna chahte the:</p><ul><li><strong>Hazrat Ma'qil ne ghusse mein kaha:</strong> \"Maine tera ikram kiya aur apni behen ka nikah tujhse karwaya, magar tune usey talaq de di! Khuda ki qasam ab woh kabhi tere paas wapas nahi aayegi!\"</li><li><strong>Allah Ta'ala ne is par aayat naazil farmayi:</strong> 'Aur jab tum auraton ko talaq do aur woh apni iddat poori kar lein, toh unhein apne shoharon se nikah karne se na roko jab woh aapas mein bhalai ke sath raazi hon' (Surah Baqarah: 232).</li><li><strong>Hazrat Ma'qil ne fauran arz kiya:</strong> \"Maine apne Rab ka hukum suna aur ita'at ki!\" Phir unhone apni qasam ka kaffara ada kiya aur apni behen ka nikah usi shohar se dobara karwa diya.</li></ul>",
    englishText: "<p>Narrated Al-Hasan: The sister of Ma'qil bin Yasar (رضي الله عنه) was divorced by her husband, and her waiting period (Iddah) expired; both later regretted and wished to remarry:</p><ul><li><strong>Ma'qil refused out of wounded pride, declaring:</strong> \"I honored you and gave my sister to you in marriage, yet you divorced her! By Allah, she shall never return to you!\"</li><li><strong>Thereupon Allah revealed:</strong> 'And when you have divorced women and they have fulfilled their term, do not prevent them from remarrying their husbands if they mutually agree in a fair manner' (Quran 2:232).</li><li><strong>Ma'qil instantly submitted:</strong> \"I hear and obey the command of my Lord!\" He expiated his oath and remarried his sister to her husband.</li></ul>",
    summaryMessage: "Shar'i ahkaam ke aage zati ghusse aur anaa ko qurban kar dena sachhe momin ka shiaar hai.",
    summaryMessageEnglish: "True believers immediately subordinate personal pride and anger to divine commandments without reservation."
  },
  // 53
  {
    id: 53,
    narrator: "Hazrat Abdullah bin Az-Zubair (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Az-Zubair (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Az-Zubair (رضي الله عنهما) riwayat karte hain ke maine Ameerul Momineen Hazrat Uthman bin Affan (رضي الله عنه) se pucha:</p><ul><li><strong>Maine arz kiya:</strong> \"Aayat 'Wal-ladheena yutawaffawna minkum wa yadharoona azwajan wasiyyatal li-azwajihim mata'an ilal hawl' (Surah Baqarah: 240) agli aayat ke zariye mansookh ho chuki hai, phir aap usey Mushaf (Quran) mein kyun likhte hain?\"</li><li><strong>Hazrat Uthman (رضي الله عنه) ne farmaya:</strong> \"Aye mere bhatije! Main Quran ki kisi bhi aayat ko uski jagah se hargiz nahi hataunga! (Kyunki tilawat baaqi hai chahe hukum mansookh ho).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Az-Zubair (رضي الله عنهما): I asked Uthman bin Affan (رضي الله عنه) during the compilation of the Quran:</p><ul><li><strong>I asked:</strong> \"The verse: 'And those of you who die and leave wives should bequeath for them maintenance for a year' (Quran 2:240) has been abrogated by the verse of four months and ten days; why then do you write it in the text of the Quran?\"</li><li><strong>Uthman (رضي الله عنه) answered:</strong> \"O my nephew! I shall never alter or remove any verse of the Quran from its divinely appointed place!\"</li></ul>",
    summaryMessage: "Quran-e-Majeed ki hifazat aur uski tarteeb-e-Tauqeefi qiyamat tak mehfooz hai; mansookh-ut-tilawat na hone wali aayatein ba-dastoor padhi jaati hain.",
    summaryMessageEnglish: "The structural arrangement of the Holy Quran is divinely decreed and inviolable; abrogated rulings whose text remains are preserved perpetually."
  },
  // 54
  {
    id: 54,
    narrator: "Hazrat Mujahid bin Jabr (رحمة الله عليه)",
    narratorEnglish: "Narrated Mujahid bin Jabr (رحمة الله عليه)",
    text: "<p>Hazrat Mujahid riwayat karte hain ke bewah aurat ki iddat ke mutalliq:</p><ul><li><strong>Pehle saal-bhar ki wasiyyat ka hukum tha:</strong> Phir Allah Ta'ala ne chaar mahine das din ki iddat 'Wal-ladheena yutawaffawna minkum wa yadharoona azwajan yatarabbadna bi-anfusihinna arba'ata ash-hurin wa ashra' (Surah Baqarah: 234) ke zariye pichle hukum ko mansookh kar diya.</li></ul>",
    englishText: "<p>Narrated Mujahid bin Jabr: Regarding the waiting period of a widow:</p><ul><li><strong>Initially, a year's maintenance was prescribed:</strong> Subsequently, Allah established the decisive period of four months and ten days through the verse: 'And those of you who die and leave behind wives, they shall wait four months and ten days' (Quran 2:234), abrogating the previous ruling.</li></ul>",
    summaryMessage: "Bewa aurat ki shar'i iddat char mahine das din tay hai jismein shariat ki azeem hikmat aur aasaani hai.",
    summaryMessageEnglish: "The prescribed waiting period for a widow is four months and ten days, embodying divine balance and wisdom."
  },
  // 55
  {
    id: 55,
    narrator: "Hazrat Muhammad bin Sirin (رحمة الله عليه)",
    narratorEnglish: "Narrated Muhammad bin Sirin (رحمة الله عليه)",
    text: "<p>Hazrat Muhammad bin Sirin riwayat karte hain ke main Ansar ke buzurgon ki majlis mein baitha tha jismein Abdur Rahman bin Abi Laila bhi the:</p><ul><li><strong>Maine Subay'ah bint Al-Harith ka waqia bayaan kiya:</strong> Ke unke shohar ki wafat ke chand din baad bacha paida ho gaya, toh Rasoolullah (ﷺ) ne unhein doosra nikah karne ki ijazat marhamat farma di thi.</li><li><strong>Hazrat Abu Huraira aur Abdullah bin Umar ne bhi iski tasdeeq farmayi:</strong> Ke hamla aurat ki iddat bacha paida hone par hi khatam ho jaati hai, chahe shohar ki wafat ko chand lamhe hi kyun na hue hon!</li></ul>",
    englishText: "<p>Narrated Muhammad bin Sirin: I sat in an assembly of senior Ansar including Abdur Rahman bin Abi Laila:</p><ul><li><strong>I mentioned the ruling regarding Subay'ah bint Al-Harith:</strong> Whose child was born shortly after her husband's death, whereupon Allah's Messenger (ﷺ) permitted her to remarry immediately.</li><li><strong>Abu Huraira and Ibn Umar confirmed:</strong> That the waiting period (Iddah) of a pregnant woman concludes upon childbirth, even if only moments have passed following her husband's demise.</li></ul>",
    summaryMessage: "Hamla aurat ki iddat wiladat (bache ki paidaish) se mukammal ho jaati hai, chahe wafat ki iddat ke char mahine das din poore hue hon ya nahi.",
    summaryMessageEnglish: "The waiting period for a pregnant widow concludes definitively upon delivery, regardless of how recently the husband passed away."
  },
  // 56
  {
    id: 56,
    narrator: "Hazrat Ali ibn Abi Talib (رضي الله عنه)",
    narratorEnglish: "Narrated Ali bin Abi Talib (رضي الله عنه)",
    text: "<p>Hazrat Ali (رضي الله عنه) riwayat karte hain ke Ghazwa-e-Khandaq ke din dushman ke shadeed hamlon ki wajah se musalmanon ki Asr ki namaz qaza ho gayi:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"In kuffar ne hamein Darmiyani Namaz (Salat-ul-Wusta yani Namaz-e-Asr) se roke rakha yahan tak ke suraj ghuroob ho gaya! Allah unki qabron aur unke gharon ko aag se bhar de!\" Phir Aap (ﷺ) ne Maghrib aur Isha ke darmiyan uski qaza adaa farmayi.</li></ul>",
    englishText: "<p>Narrated Ali bin Abi Talib (رضي الله عنه): On the day of the Battle of the Trench (Al-Khandaq), relentless pagan assaults delayed the Asr prayer:</p><ul><li><strong>Allah's Messenger (ﷺ) exclaimed:</strong> \"They prevented us from offering the Middle Prayer (Salat-ul-Wusta, i.e., the Asr prayer) until the sun had set! May Allah fill their graves and their homes with fire!\" He then made up the missed prayer between Maghrib and Isha.</li></ul>",
    summaryMessage: "Salat-ul-Wusta se murad Namaz-e-Asr hai jiski hifazat aur pabandi ki shariat mein sakht taakeed aayi hai.",
    summaryMessageEnglish: "The 'Middle Prayer' explicitly designates the Asr prayer, the observance of which carries paramount spiritual significance."
  },
  // 57
  {
    id: 57,
    narrator: "Hazrat Zaid bin Arqam (رضي الله عنه)",
    narratorEnglish: "Narrated Zaid bin Arqam (رضي الله عنه)",
    text: "<p>Hazrat Zaid bin Arqam (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Zaid ne farmaya:</strong> \"Ibteda-e-Islam mein hum namaz ke dauran guftagu kar liya karte the; ek shakhs namaz padhte hue apne barabar wale se apni zaroorat ki baat kar leta tha. Yahan tak ke yeh aayat naazil hui: 'Namazo ki pabandi karo, khas tor par darmiyani namaz ki, aur Allah ke huzoor khamoshi aur adab se khade raho (wa qoomoo lillahi qaniteen)' (Surah Baqarah: 238). Iske baad hamein namaz mein khamosh rehne ka hukum diya gaya aur baat-cheet se sakhti se mana farma diya gaya!\"</li></ul>",
    englishText: "<p>Narrated Zaid bin Arqam (رضي الله عنه):</p><ul><li><strong>Zaid recounted:</strong> \"In early Islam, we used to speak during prayer; a man would talk to his companion beside him about personal needs while praying, until Allah revealed: 'Guard strictly the prayers, especially the middle prayer, and stand before Allah with obedience and silent reverence' (Quran 2:238). Thereupon we were commanded to maintain absolute silence and strictly forbidden from talking in prayer!\"</li></ul>",
    summaryMessage: "Namaz mein dunya ki guftagu karna haram aur namaz ko batil karne wala hai; khushoo aur khuzoo namaz ki jaan hai.",
    summaryMessageEnglish: "Worldly conversation invalidates prayer; solemn silence and devotional concentration constitute the soul of worship."
  },
  // 58
  {
    id: 58,
    narrator: "Hazrat Nafi' Maula Ibn Umar (رحمة الله عليه)",
    narratorEnglish: "Narrated Nafi' (رحمة الله عليه)",
    text: "<p>Hazrat Nafi' riwayat karte hain ke Hazrat Abdullah bin Umar (رضي الله عنهما) se jab Salat-ul-Khawf (jung ke khauf ki namaz) ke baare mein pucha jata toh farmate:</p><ul><li><strong>Hazrat Ibn Umar ne bataya:</strong> \"Imam ek giroh ko ek rakat padhata hai jabke doosra giroh dushman ke saamne pehra deta hai. Phir pehla giroh dushman ke aage chala jata hai aur doosra giroh aakar Imam ke saath ek rakat padhta hai. Aur agar khauf isse bhi shadeed ho toh piyadah (paidal) ya sawaar, jis rukh bhi ho sake, ishaare se namaz padh lein; jaisa ke Allah ne farmaya: 'Pas agar tumhein khauf ho toh piyadah ya sawaar ho kar namaz padh lo' (Surah Baqarah: 239).\"</li></ul>",
    englishText: "<p>Narrated Nafi': When Abdullah bin Umar (رضي الله عنهما) was asked regarding the Prayer of Fear (Salat-ul-Khawf), he explained:</p><ul><li><strong>Ibn Umar stated:</strong> \"The Imam steps forward with one faction, leading them in one rak'ah while another faction stands guard facing the enemy. Then they exchange places and the second group prays their rak'ah with the Imam. If the danger is too acute, they pray walking on foot or mounted, facing whichever direction they can, as Allah decreed: 'And if you fear, then pray on foot or riding' (Quran 2:239).\"</li></ul>",
    summaryMessage: "Jung aur shadeed khauf ke aalam mein bhi namaz maaf nahi hoti; shariat ne halaat ke mutabiq aasaani faraham ki hai.",
    summaryMessageEnglish: "Even amid raging combat and peril, prayer is never excused; divine law provides practical adaptations to preserve worship."
  },
  // 59
  {
    id: 59,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Mashriq aur maghrib ke darmiyan jo hissa hai woh sab Qiblah hai!\" (Yani Madinah walon ke liye junoob ki simt Kaaba hai aur thoda bhatkav maaf hai).</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Whatever is between the east and the west constitutes the Qiblah (for people of Medina facing south)!\"</li></ul>",
    summaryMessage: "Qiblah ki simt talaash karne mein thodi bohot tabdeeli ya koshish ke baad rukh karna jaa'iz hai; shariat mein mushkil nahi.",
    summaryMessageEnglish: "Slight variations in alignment toward the Kaaba do not compromise validity, reflecting divine ease and accommodation."
  },
  // 60
  {
    id: 60,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne tawazu se farmaya:</strong> \"Hum Hazrat Ibrahim (عليه السلام) ke muqable mein shak karne ke zyada haqdar hain jab unhone arz kiya tha: 'Aye Rab! Mujhe dikha de ke Tu murdon ko kaise zinda karta hai? Farmaya: Kya tum imaan nahi laaye? Arz kiya: Kyun nahi, magar mere dil ke sukoon aur itminan ke liye!' (Surah Baqarah: 260). Aur Allah Ta'ala Lut (عليه السلام) par raham farmaye ke woh kisi mazboot sahare ki panah chahte the!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said with profound humility:</p><ul><li><strong>Allah's Messenger (ﷺ) remarked:</strong> \"We are more liable to doubt than Abraham when he said: 'My Lord! Show me how You give life to the dead. He said: Do you not believe? Abraham replied: Yes, but to put my heart at ease' (Quran 2:260). And may Allah bestow mercy upon Lot, for he sought refuge in a firm support!\"</li></ul>",
    summaryMessage: "Hazrat Ibrahim (عليه السلام) ka sawal shak ki bina par nahi balke aynul-yaqeen aur qalbi itminan ke husool ke liye tha.",
    summaryMessageEnglish: "Abraham's plea did not stem from doubt, but sought the supreme tranquility of witnessing divine creative power firsthand."
  },
  // 61
  {
    id: 61,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Hazrat Umar (رضي الله عنه) ne sahaba se daryaft farmaya:</p><ul><li><strong>Hazrat Umar ne pucha:</strong> \"Tumhare khayal mein yeh aayat kis ke baare mein naazil hui hai: 'Kya tum mein se koi yeh pasand karega ke uska khajooron aur angooron ka ek baagh ho...' (Surah Baqarah: 266)?\" Sahaba ne kaha Allah behtar jaanta hai. Hazrat Umar ranjeeda hue aur farmaya: \"Kaho ke hum jaante hain ya nahi jaante!\"</li><li><strong>Hazrat Ibn Abbas ne arz kiya:</strong> \"Ameerul Momineen! Mere dil mein iska ek mafhoom hai.\" Umar ne farmaya: \"Aye mere bhatije! Kaho aur apne aap ko chhota na samjho.\"</li><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Yeh aamal ki ek misaal hai: ek maaldaar shakhs jo zindagi bhar nek aamaal karta raha, phir burhape mein jab uske kamzor bachhe the aur woh khud mohtaaj tha, shaitan ne usey behka kar gunahon mein mubtala kar diya aur aag bhari aandhi ne uske saare aamaal ke baagh ko jala kar raakh kar diya!\" Hazrat Umar ne farmaya: \"Beshak yahi iska haqeeqi mafhoom hai!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Umar bin Al-Khattab (رضي الله عنه) questioned the Companions:</p><ul><li><strong>Umar asked:</strong> \"Regarding whom was this verse revealed: 'Would any of you wish to have a garden with date-palms and vines...' (Quran 2:266)?\" They replied Allah knows best. Umar grew annoyed, saying: \"Say either we know or we do not know!\"</li><li><strong>Ibn Abbas said:</strong> \"O Commander of the Faithful! I have a thought concerning it.\" Umar said: \"Speak, nephew, and do not belittle yourself.\"</li><li><strong>Ibn Abbas explained:</strong> \"It represents an allegory of human deeds: a wealthy man who performs righteous deeds all his life, until in old age with helpless offspring, Satan seduces him into sin, and a fiery whirlwind strikes, incinerating his garden of deeds!\" Umar affirmed: \"That is precisely its true meaning!\"</li></ul>",
    summaryMessage: "Riyakari aur gunaahon mein mubtala hokar pichle tamaam nek aamaal ko barbad karne se hamesha Allah ki panah maangni chahiye.",
    summaryMessageEnglish: "One must continuously seek divine protection against ruining a lifetime of good deeds through late arrogance and sin."
  },
  // 62
  {
    id: 62,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Haqeeqi miskeen woh nahi jo logon ke darwazon par ghoomta hai aur usey ek do luqme ya ek do khajoorein lauta deti hain; balke haqeeqi miskeen woh ghairat-mand shakhs hai jiske paas itna maal na ho jo usey be-niyaz kar de, aur na log uski haajat ko jaan paate hain ke usey sadqa dein, aur na woh khud logon ke aage haath phailata hai! Yahi matlab hai Allah ke farman ka: 'Woh logon se chimat kar sawaal nahi karte' (Surah Baqarah: 273).\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"The true pauper (Miskeen) is not the one who roams among people, turned away by a morsel or two, or a date or two. Rather, the true pauper is the dignified person who possesses insufficient means to enrich himself, yet his destitution goes unnoticed so no charity is given to him, nor does he beg from people! This embodies the verse: 'They do not beg from people importunately' (Quran 2:273).\"</li></ul>",
    summaryMessage: "Haqeeqi mustahiq woh khud-daar ghareeb hain jo kisi ke aage dast-e-sawaal daraz nahi karte; unki dhoondh kar madad karna azeem ibadat hai.",
    summaryMessageEnglish: "The most deserving of charity are the dignified impoverished who conceal their need and refrain from begging."
  },
  // 63
  {
    id: 63,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Surah Al-Baqarah ki aakhri aayatein (Sood aur Riba ki hurmat ke mutalliq) Rasoolullah (ﷺ) par aakhri daur mein naazil huin. Nabi Kareem (ﷺ) ne masjid mein tashreef le ja kar un aayaton ki tilawat farmayi, aur uske baad sharab aur har nasha-aawar cheez ki tijarat ko qata'ee tor par haram qaraar de diya!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha related:</strong> \"The concluding verses of Surah Al-Baqarah concerning the prohibition of Riba (usury) were revealed toward the end of the Prophet's life. Allah's Messenger (ﷺ) went forth into the mosque, recited these verses publicly, and then categorically forbade trade in alcoholic intoxicants!\"</li></ul>",
    summaryMessage: "Sood (Riba) aur sharab ka karobar Islam mein qata'ee haram aur maashre ke liye zehar-e-qatil hai.",
    summaryMessageEnglish: "Usury and the intoxicant trade are categorically forbidden in Islam, constituting severe social and spiritual poison."
  },
  // 64
  {
    id: 64,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke farman-e-Ilahi:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Fa-adhanoo bi-harbim minallahi wa Rasoolihi' (Surah Baqarah: 279), jis shakhs ne sood chhodne se inkar kiya uske khilaaf islami hukmaran ko hukum hai ke usey tauba karwaye, aur agar baaz na aaye toh usey saza de.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Regarding the declaration of Allah:</p><ul><li><strong>Ibn Abbas said:</strong> \"'Then take notice of war from Allah and His Messenger' (Quran 2:279). Whoever insists upon consuming usury must be summoned to repentance by the ruler, and penalized if he refuses.\"</li></ul>",
    summaryMessage: "Sood-khori Allah aur Uske Rasool ke khilaaf elaan-e-jang ke mutradif hai.",
    summaryMessageEnglish: "Engaging in usury equates to waging active warfare against Allah and His Messenger."
  },
  // 65
  {
    id: 65,
    narrator: "Hazrat Abu Huraira aur Hazrat Abdullah bin Mas'ud (رضي الله عنهما)",
    narratorEnglish: "Narrated Abu Huraira and Abdullah bin Mas'ud (رضي الله عنهما)",
    text: "<p>Hazrat Abu Huraira riwayat karte hain ke jab yeh aayat naazil hui: 'Aur khwah tum apne dil ki baat zaahir karo ya usey chupao, Allah tumse uska hisaab lega' (Surah Baqarah: 284):</p><ul><li><strong>Sahaba-e-Kiram par yeh baat nihayat bhaari guzri:</strong> Woh Rasoolullah (ﷺ) ke paas ghutnon ke bal baith gaye aur ro kar arz kiya: 'Ya Rasoolullah! Hamein namaz, roza, jihad aur sadqaat ka hukum hua jinki hum taqat rakhte hain, magar yeh aayat hamari bardasht se bahar hai ke dil ke waswason par bhi hisaab hoga!'</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kya tum pehli ummaton ki tarah kehna chahte ho ke humne suna aur na-farmani ki? Balke kaho: 'Humne suna aur ita'at ki, Aye Rab hamari maghfirat farma aur Teri hi taraf laut kar jana hai!'\"</li><li><strong>Jab logon ne yeh keh kar dil se ita'at qubool ki:</strong> Toh Allah ne aasaani farma kar aakhri aayat naazil farmayi: 'La yukallifullahu nafsan illa wus'aha' (Allah kisi jaan par uski taqat se zyada bojh nahi daalta - Surah Baqarah: 286).</li></ul>",
    englishText: "<p>Narrated Abu Huraira: When the verse was revealed: 'Whether you disclose what is in your souls or conceal it, Allah will call you to account for it' (Quran 2:284):</p><ul><li><strong>The Companions were deeply distressed:</strong> Kneeling before Allah's Messenger (ﷺ), they wept and pleaded: 'O Messenger of Allah! We were charged with prayer, fasting, charity, and striving, which we can bear; but this verse holds us accountable for passing fleeting thoughts in the heart!'</li><li><strong>Allah's Messenger (ﷺ) cautioned:</strong> \"Do you wish to say as the People of the Scriptures said: 'We hear and disobey'? Rather declare: 'We hear and obey; grant us Your forgiveness, our Lord, and unto You is the return!'\"</li><li><strong>When they submitted sincerely with complete humility:</strong> Allah eased their distress by revealing: 'Allah burdens not a soul beyond its capacity' (Quran 2:286), forgiving unintended passing thoughts.</li></ul>",
    summaryMessage: "Tasleem-o-raza aur istighfar se Allah Ta'ala dilon ke bojh door farma kar aasaani aur maghfirat ata farmata hai.",
    summaryMessageEnglish: "Humble submission and repentance bring divine solace; Allah does not burden souls with involuntary fleeting thoughts."
  },
  // 66
  {
    id: 66,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Rasoolullah (ﷺ) ne Surah Aal-e-Imran ki aayat (7) tilawat farmayi:</p><ul><li><strong>Aap (ﷺ) ne yeh aayat padhi:</strong> \"'Usi ne aap par Kitaab utaari jismein mohkamaat aayatein hain jo kitaab ki asal buniyaad hain aur doosri mutashabihaat hain... Pas jin ke dilon mein kadhi (teedha-pan) hai woh fitnah barpa karne ke liye mutashabihaat ke peeche padte hain...'\"</li><li><strong>Phir Rasoolullah (ﷺ) ne hidayat farmayi:</strong> \"Jab tum un logon ko dekho jo aisi mutashabih aayaton ke peeche padte hain, toh jaan lo ke yeh wahi log hain jinka Allah ne zikr farmaya hai, pas unse hoshiyar aur bach kar raho!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Allah's Messenger (ﷺ) recited verse 7 of Surah Aal-Imran:</p><ul><li><strong>He recited:</strong> \"'It is He Who has sent down to you the Book; in it are verses that are entirely clear (Muhkamat), which are the foundation of the Book, and others that are allegorical (Mutashabihat). As for those in whose hearts is deviation, they follow the allegorical seeking discord...'\"</li><li><strong>The Prophet (ﷺ) then warned:</strong> \"When you see those who pursue the allegorical verses, know that they are the ones whom Allah has designated, so beware of them!\"</li></ul>",
    summaryMessage: "Deen mein shubaat aur mutashabihaat ke peeche padna gumraahi ki nishani hai; mohkam ahkaam par amal karna lazim hai.",
    summaryMessageEnglish: "Pursuing obscure allegorical texts to sow doubt reflects spiritual deviance; holding firmly to foundational clear rulings preserves guidance."
  },
  // 67
  {
    id: 67,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) se doosri sanad se riwayat hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab tum un logon ko dekho jo Quran ke pechida aur mutashabih hisson par behas karte hain, toh yeh wahi log hain jinhe Allah ne pehchana hai; unse dori ikhtiyar karo!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها) via another chain:</p><ul><li><strong>Allah's Messenger (ﷺ) warned:</strong> \"Whenever you encounter those who dispute over the ambiguous parts of the Quran, they are indeed the ones Allah singled out; avoid their company!\"</li></ul>",
    summaryMessage: "Be-faida manaziron aur fitna-angez behason se parhez karna aqeedah ki salamati ke liye zaroori hai.",
    summaryMessageEnglish: "Steering clear of contentious theological disputes safeguards the purity and serenity of faith."
  },
  // 68
  {
    id: 68,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne bayaan kiya:</strong> \"Nabi Kareem (ﷺ) ne Surah Aal-e-Imran ki aayat tilawat farma kar ummat ko aagah farmaya ke fitnah-parwar log qalb ki kaji ki wajah se saaf ahkaam ko chhod kar uljhanein paida karte hain, pas momin ko unke fitnon se bachte rehna chahiye.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضI الله عنها):</p><ul><li><strong>Aisha related:</strong> \"The Prophet (ﷺ) recited the verse of Surah Aal-Imran alerting the community that instigators of discord abandon clear commandments to chase ambiguities out of inner deviance, so believers must remain vigilant against their plots.\"</li></ul>",
    summaryMessage: "Hidayat-e-Quran par qana'at karna aur dilon ki kaji se Allah ki panah maangna sunnat hai.",
    summaryMessageEnglish: "Being content with clear Quranic guidance and seeking refuge from inner crookedness is the way of the righteous."
  },
  // 69
  {
    id: 69,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Ibn-e-Adam ka koi bacha aisa nahi paida hota jise paidaish ke waqt shaitan choota na ho, aur shaitan ke choone ki wajah se hi bacha cheekh kar rota hai! Siwaye Maryam aur unke bete Isa (عليهما السلام) ke!\"</li><li><strong>Hazrat Abu Huraira farmate the:</strong> \"Agar tum chaho toh yeh aayat padh lo: 'Wa inni u'eedhuha bika wa zurriyyataha minash-shaytanir rajeem' (Aur main is bachhi aur iski aulaad ko Shaitan mardood se Teri panah mein deti hoon - Surah Aal-e-Imran: 36).\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) explained:</strong> \"No child of Adam is born except that Satan touches him at birth, causing the infant to cry out loudly from the touch of Satan, with the sole exception of Mary and her son Jesus (peace be upon them)!\"</li><li><strong>Abu Huraira added:</strong> \"Recite if you wish: 'And I seek refuge with You for her and her offspring from Satan, the outcast' (Quran 3:36).\"</li></ul>",
    summaryMessage: "Nek maa ki dua ki barkat se Allah Ta'ala ne Hazrat Maryam aur Hazrat Isa (عليهما السلام) ko shaitan ke asar se mehfooz rakha.",
    summaryMessageEnglish: "Through the sincere supplication of a pious mother, Allah granted Mary and Jesus divine protection against Satan's touch."
  },
  // 70
  {
    id: 70,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jo shakhs kisi musalman ka maal hathiyane ke liye jhooti qasam khaye, woh Qiyamat ke din Allah ke huzoor is halat mein pesh hoga ke Allah us par sakht ghazabnaak hoga!\"</li><li><strong>Hazrat Ash'ath bin Qais ne aakar pucha:</strong> \"Abdullah tumhein kya bayaan kar rahe hain? Yeh aayat mere baare mein naazil hui thi! Mere aur ek Yahoodi ke darmiyan zameen ka jhagda tha, maine Nabi (ﷺ) se arz kiya toh Aapne farmaya: 'Tere paas saboot hai?' Maine kaha nahi. Nabi (ﷺ) ne Yahoodi se farmaya: 'Qasam khao!' Maine arz kiya: 'Yeh jhooti qasam kha kar mera maal le jayega!' Is par Allah ne aayat naazil farmayi: 'Innal-ladheena yashtaroona bi-ahdillahi wa aymanihim thamanan qaleela...' (Surah Aal-e-Imran: 77).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه): Allah's Messenger (ﷺ) stated:</p><ul><li><strong>Allah's Messenger (ﷺ) warned:</strong> \"Whoever swears a false oath to usurp the property of a Muslim will meet Allah on the Day of Resurrection while He is exceedingly angry with him!\"</li><li><strong>Al-Ash'ath bin Qais entered asking:</strong> \"What is Abdullah narrating to you? This verse was revealed regarding my case! I had a land dispute with a Jewish man. The Prophet asked me: 'Do you have proof?' I replied no. He instructed the Jew: 'Take an oath!' I objected: 'He will swear falsely and seize my land!' Thereupon Allah revealed: 'Verily those who purchase a small gain at the cost of Allah's covenant and their oaths, they shall have no portion in the Hereafter...' (Quran 3:77).\"</li></ul>",
    summaryMessage: "Jhooti qasam kha kar kisi ka maal dabana azeem tareen jurm aur Allah ke qahr-o-ghazab ko dawat dena hai.",
    summaryMessageEnglish: "Swearing false oaths to expropriate another's wealth constitutes an abominable sin incurring divine wrath."
  },
  // 71
  {
    id: 71,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) se doosri sanad se riwayat hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jisne jhooti qasam khayi taake kisi ka maal cheen sake, Allah us par naraz hoga.\" Phir Nabi Kareem (ﷺ) ne Surah Aal-e-Imran ki aayat (77) ki tilawat farma kar iski tasdeeq farmayi.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه) via another chain:</p><ul><li><strong>Allah's Messenger (ﷺ) reaffirmed:</strong> \"Whoever swears a deceitful oath to unlawfully seize wealth will find Allah wrathful upon him.\" The Prophet (ﷺ) then recited Surah Aal-Imran (Quran 3:77) confirming this solemn truth.</li></ul>",
    summaryMessage: "Imaan-dari aur adl har muamle mein laazim hai; jhoot aur fareb se kamaya hua maal dunya aur aakhirat dono mein aag hai.",
    summaryMessageEnglish: "Integrity and justice are mandatory; wealth acquired through deceitful oaths becomes fire in this world and the next."
  },
  // 72
  {
    id: 72,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضI الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Mas'ud ne farmaya:</strong> \"Jhooti qasam kha kar maal hadap karne wale ke liye aakhirat mein koi hissa nahi hoga, na Allah usse baat karega aur na uski taraf dekhega aur uske liye dardnak azaab hoga.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه):</p><ul><li><strong>Ibn Mas'ud stated:</strong> \"For the one who usurps property through perjury, there is no share in the Hereafter; Allah will neither speak to him nor look upon him with mercy, and for him is a painful torment.\"</li></ul>",
    summaryMessage: "Roze-mehshar Allah ki rehmat aur deedar se mehroom ho jana sabse bada khusara hai.",
    summaryMessageEnglish: "Being deprived of Allah's speech and merciful gaze on Judgment Day is the ultimate calamity."
  },
  // 73
  {
    id: 73,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:</p><ul><li><strong>Hazrat Ash'ath bin Qais ne tasdeeq ki:</strong> \"Yeh aayat mere hi muqadme ke baare mein utri thi jab mere aur mere chachazad bhai ke darmiyan kuyein (well) par tanaza hua tha aur Nabi (ﷺ) ne bila-saboot qasam ka faisla diya tha.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه):</p><ul><li><strong>Al-Ash'ath bin Qais confirmed:</strong> \"This verse descended concerning my dispute over a well with a cousin, where the Prophet ruled requiring evidence from the plaintiff or an oath from the defendant.\"</li></ul>",
    summaryMessage: "Shariat ka azeem usool: daawa karne wale par saboot (Gawah) aur inkar karne wale par qasam laazim hai.",
    summaryMessageEnglish: "A fundamental principle of Islamic law: burden of proof lies upon the claimant, and an oath upon the defendant."
  },
  // 74
  {
    id: 74,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne Shah-e-Room (Heraclius) ko jo khat tehreer farmaya usmein yeh aayat darj thi:</p><ul><li><strong>Khat-e-Mubarak mein farmaya gaya:</strong> \"'Bismillahir Rahmanir Raheem... Kaho: Aye Ahle-Kitaab! Aao ek aisi baat ki taraf jo hamare aur tumhare darmiyan barabar aur mushtarak hai ke hum Allah ke siwa kisi ki ibadat na karein aur na kisi ko Uska shareek thehrayein aur na hum mein se koi kisi ko Allah ke siwa apna rab banaye; pas agar woh munh pherein toh kaho ke gawah raho hum musalman hain' (Surah Aal-e-Imran: 64).\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): In the diplomatic epistle dispatched by Allah's Messenger (ﷺ) to Heraclius, Emperor of Byzantium, he included this verse:</p><ul><li><strong>The blessed letter quoted:</strong> \"'In the Name of Allah, the Most Gracious, the Most Merciful... Say: O People of the Scripture! Come to a common word between us and you, that we shall worship none but Allah and associate no partner with Him, and that none of us shall take others as lords besides Allah; but if they turn away, say: Bear witness that we are Muslims' (Quran 3:64).\"</li></ul>",
    summaryMessage: "Tauheed-e-Khaalis tamaam samawi deenon ka mushtarak markaz hai jiski taraf dawat dena dawat-e-Nabawi ka azeem tareeqa tha.",
    summaryMessageEnglish: "Pure monotheism is the universal core of all divine revelations, forming the central appeal of prophetic diplomacy."
  },
  // 75
  {
    id: 75,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Madinah mein Ansar mein sabse zyada khajoor ke baaghat Hazrat Abu Talha (رضي الله عنه) ke paas the:</p><ul><li><strong>Unka sabse pyara baagh 'Bayruha' tha jo Masjid-e-Nabawi ke theek saamne tha:</strong> Rasoolullah (ﷺ) wahan tashreef le jate aur uska meetha paani nosh farmate the.</li><li><strong>Jab yeh aayat naazil hui:</strong> 'Tum hargiz bhalai (Jannat) ko nahi paa sakte jab tak apni mehboob tareen cheezon mein se kharch na karo' (Surah Aal-e-Imran: 92).</li><li><strong>Hazrat Abu Talha fauran khade hue aur arz kiya:</strong> \"Ya Rasoolullah! Mera sabse mehboob maal Bayruha hai, main usey Allah ki raah mein sadqa karta hoon aur Allah ke haan iske ajr ka umeed-war hoon! Aap jahan munasib samjhein ise kharch farmaiye!\"</li><li><strong>Rasoolullah (ﷺ) ne khush hokar farmaya:</strong> \"Shabash! Yeh toh bohat nafa-bakhsh maal hai! Main munasib samajhta hoon ke tum ise apne qareebi rishtedaron mein taqseem kar do.\" Chunanche unhone usey Hassan bin Thabit aur Ubayy bin Ka'b waghaira mein baant diya.</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): Among the Ansar in Medina, Abu Talha (رضي الله عنه) possessed the most date-palm orchards:</p><ul><li><strong>His most cherished orchard was 'Bayruha', facing the Prophet's Mosque:</strong> Allah's Messenger (ﷺ) used to visit it and drink from its cool fresh water.</li><li><strong>When this verse was revealed:</strong> 'Never will you attain righteousness until you spend from that which you love' (Quran 3:92).</li><li><strong>Abu Talha immediately arose and pleaded:</strong> \"O Messenger of Allah! My most beloved possession is Bayruha; I surrender it as charity for Allah, seeking its reward with Him! Allocate it wherever Allah directs you!\"</li><li><strong>Allah's Messenger (ﷺ) rejoiced:</strong> \"Splendid! That is indeed profitable wealth! I recommend that you distribute it among your needy relatives.\" So Abu Talha divided it among his kin, including Hassan bin Thabit and Ubai bin Ka'b.</li></ul>",
    summaryMessage: "Apni mehboob tareen daulat ko deen aur rishtedaron par kharch karna qurb-e-Ilahi aur aala darjaat pane ka behtareen rasta hai.",
    summaryMessageEnglish: "Sacrificing one's most prized worldly possessions for Allah's sake and kin earns the highest spiritual honors in Paradise."
  },
  // 76
  {
    id: 76,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهma) riwayat karte hain ke Yahoodi Rasoolullah (ﷺ) ke paas aaye aur ek mard aur aurat ko pesh kiya jinhone badkaari (zina) ki thi:</p><ul><li><strong>Rasoolullah (ﷺ) ne pucha:</strong> \"Tumhari Taurat mein Rajm (sangsaari) ke baare mein kya hukm hai?\" Unhone jhooth bola: \"Hum unhein ruswa karte hain aur kode maarte hain.\"</li><li><strong>Hazrat Abdullah bin Salam (رضي الله عنه) ne farmaya:</strong> \"Tum jhoote ho! Taurat mein Rajm ka hukum maujood hai, Taurat le aao!\"</li><li><strong>Taurat kholi gayi toh Yahoodi aalim ne Rajm wali aayat par apna haath rakh diya:</strong> Aur aage peeche padhne laga. Abdullah bin Salam ne farmaya: \"Apna haath uthao!\" Haath uthate hi Rajm ki aayat saaf chamak rahi thi. Yahoodi ne majboor hokar kaha: \"Aye Muhammad! Isne sach kaha, Taurat mein Rajm ka hukum hai.\" Chunanche Nabi Kareem (ﷺ) ne un dono ko sangsaar karne ka hukum farmaya.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): Jewish rabbis came to the Prophet (ﷺ) presenting a man and woman who committed adultery:</p><ul><li><strong>Allah's Messenger (ﷺ) inquired:</strong> \"What do you find in the Torah regarding stoning (Rajm)?\" They lied: \"We dishonor them and flog them.\"</li><li><strong>Abdullah bin Salam (رضي الله عنه) retorted:</strong> \"You lie! The Torah contains the command of Rajm; bring the Torah and recite it!\"</li><li><strong>They unfurled the Torah scroll, and a rabbi placed his hand over the verse of Rajm:</strong> Reading only what was before and after it. Abdullah bin Salam ordered: \"Lift your hand!\" Under his hand, the verse of stoning was clearly revealed. The rabbi admitted: \"Muhammad spoke the truth; the Torah commands stoning.\" Thereupon the Prophet (ﷺ) ordered them stoned according to divine law.</li></ul>",
    summaryMessage: "Asmani kitabon mein tehreef karna Yahood ki aadat thi; Quran-e-Kareem ne unke tamaam posheeda jhooth ko be-naqaab kar diya.",
    summaryMessageEnglish: "Scriptural concealment characterized the rabbis; the Prophet (ﷺ) unveiled their omissions, demonstrating divine justice."
  },
  // 77
  {
    id: 77,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke farman-e-Ilahi ke mutalliq:</p><ul><li><strong>Hazrat Abu Huraira ne farmaya:</strong> \"'Kuntum khayra ummatin ukhrijat lin-naas' (Tum behtareen ummat ho jo logon ke faide ke liye paida ki gayi ho - Surah Aal-e-Imran: 110), iska matlab hai ke tum dunya ke logon ke liye sabse behtar ho, tum dushmanon ko zanjeeron mein jakad kar laate ho yahan tak ke woh musalman hokar Jannat mein dakhil ho jaate hain!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Regarding the verse:</p><ul><li><strong>Abu Huraira explained:</strong> \"'You are the best of peoples ever raised up for mankind' (Quran 3:110) signifies that you are the most beneficial people for humanity: you capture enemies in chains of war until they embrace Islam and enter Paradise!\"</li></ul>",
    summaryMessage: "Ummat-e-Muhammadiyya ka maqsad poori insaniyat ko jahannum ki aag se bacha kar Jannat ki taraf le aana hai.",
    summaryMessageEnglish: "The ultimate mission of the Muslim Ummah is leading humanity away from perdition into the eternal salvation of Paradise."
  },
  // 78
  {
    id: 78,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما)",
    narratorEnglish: "Narrated Jabir bin Abdullah (رضي الله عنهما)",
    text: "<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Jabir ne farmaya:</strong> \"Yeh aayat hamare baare mein naazil hui thi: 'Jab tum mein se do girohon ne buzdili dikhane ka irada kiya halanke Allah unka madadgar tha' (Surah Aal-e-Imran: 122). Yeh do giroh Banu Harithah aur Banu Salimah the; aur mujhe yeh pasand nahi ke yeh aayat naazil na hoti kyunki ismein Allah ne farmaya ke 'Allah un dono ka Madadgar aur Haami hai'!\"</li></ul>",
    englishText: "<p>Narrated Jabir bin Abdullah (رضي الله عنهما):</p><ul><li><strong>Jabir stated:</strong> \"This verse was revealed concerning us: 'When two parties among you were about to lose heart, though Allah was their Protector' (Quran 3:122). The two parties were Banu Haritha and Banu Salima; and I would not rejoice had this verse not been revealed, for Allah declared therein: 'Allah was their Protector!'\"</li></ul>",
    summaryMessage: "Insani kamzori ke bawajood jab Allah Ta'ala ki rehmat aur nusrat shamil-e-haal ho jaye toh kamiyabi naseeb hoti hai.",
    summaryMessageEnglish: "Despite human moments of hesitation, divine alliance and mercy ensure triumphant steadfastness for sincere believers."
  },
  // 79
  {
    id: 79,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain ke unhone Rasoolullah (ﷺ) ko Fajr ki namaz ki doosri rakat mein ruku se sar uthane ke baad bad-dua karte suna:</p><ul><li><strong>Aap (ﷺ) farmate the:</strong> \"Sami'allahu liman hamidah, Rabbana lakal hamd... Aye Allah! Safwan bin Umayyah, Suhail bin Amr aur Harith bin Hisham par laanat farma!\"</li><li><strong>Is par Allah Ta'ala ne yeh aayat naazil farmayi:</strong> 'Laysa laka minal amri shay'un aw yatooba alayhim aw yu'adh-dhibahum fa-innahum zalimoon' (Aye Nabi! Is faisle mein aapka koi ikhtiyar nahi, khwah Allah unki tauba qubool kare ya unhein azaab de kyunki woh zalim hain - Surah Aal-e-Imran: 128). Baad mein Allah ne un sabko hidayat di aur woh azeem musalman bane!</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): He heard Allah's Messenger (ﷺ) invocating against pagan chiefs in the second rak'ah of the dawn prayer after rising from bowing:</p><ul><li><strong>He prayed:</strong> \"Sami'allahu liman hamidah, Rabbana lakal hamd... O Allah! Curse Safwan bin Umayyah, Suhail bin Amr, and Al-Harith bin Hisham!\"</li><li><strong>Thereupon Allah revealed:</strong> 'Not for you is the decision, whether He turns in mercy to them or punishes them, for they are wrongdoers' (Quran 3:128). Subsequently, Allah guided them all to embrace Islam sincerely!</li></ul>",
    summaryMessage: "Hidayat aur bakhshish sirf Allah ke ikhtiyar mein hai; bad-tareen dushman bhi kal ko mukhlis momin ban sakte hain.",
    summaryMessageEnglish: "Guidance belongs exclusively to Allah; even hardened adversaries may be blessed with sincere repentance and faith."
  },
  // 80
  {
    id: 80,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Ghazwa-e-Uhud ke roz Nabi Kareem (ﷺ) ka daant mubarak shaheed hua aur sar-e-aqdas zakhmi hua:</p><ul><li><strong>Nabi Kareem (ﷺ) apne chehre se khoon ponch rahe the aur farmate the:</strong> \"Woh qoum kaise kamiyab ho sakti hai jisne apne Nabi ka chehra zakhmi kar diya jabke woh unhein unke Rab ki taraf bula raha tha!\"</li><li><strong>Is par Allah Ta'ala ne yeh aayat utaari:</strong> 'Laysa laka minal amri shay'un' (Aye Nabi! Faisle ka ikhtiyar aapke haath mein nahi balke Allah ke haath mein hai - Surah Aal-e-Imran: 128).</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): On the day of Uhud, the Prophet's incisor was broken and his head was wounded:</p><ul><li><strong>Allah's Messenger (ﷺ) wiped blood from his face, saying:</strong> \"How can a people prosper who wound their Prophet while he summons them to their Lord!\"</li><li><strong>Thereupon Allah revealed:</strong> 'Not for you is the decision' (Quran 3:128), establishing that divine grace alone decides guidance.</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ne deen ki khatir shadeed takaleef bardasht keen magar Allah ne sabr aur afo ka aala dars diya.",
    summaryMessageEnglish: "The Prophet (ﷺ) endured immense bodily suffering for faith, while revelation emphasized divine sovereignty and forbearance."
  },
  // 81
  {
    id: 81,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain ke Uhud ke roz Nabi Kareem (ﷺ) ne 50 teer-andazon ko pahaadi par taynaat kiya tha:</p><ul><li><strong>Rasoolullah (ﷺ) ne sakht taakeed farmayi thi:</strong> \"Chahe tum dekho ke parinde hamare gosht ko noch rahe hain, apni jagah se hargiz na hilna jab tak main paighaam na bhejoon!\" Magar jab musalman shuru mein jeete toh teer-andaz ghaneemat ke liye utar pade.</li><li><strong>Khalid bin Walid ne ghoom kar hamla kiya aur afra-tafri machi:</strong> Shaitan ne aawaz lagayi ke Muhammad qatal ho gaye! Us sakht waqt mein Rasoolullah (ﷺ) sahaba ke peeche khade unhein pukaar rahe the: 'Ilayya ibadallah! (Meri taraf aao Allah ke bando!)' Yahi matlab hai is aayat ka: 'Jab Rasool tumhare peeche se tumhein pukaar rahe the' (Surah Aal-e-Imran: 153).</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه): On the day of Uhud, the Prophet (ﷺ) stationed fifty archers upon the mountain pass:</p><ul><li><strong>He strictly commanded them:</strong> \"Even if you see birds snatching our flesh, do not abandon your post until I send for you!\" Yet when the initial victory appeared, most archers abandoned their posts seeking war spoils.</li><li><strong>Khalid bin Walid encircled the rear triggering sudden chaos:</strong> Satan screamed that Muhammad had been slain! In that dire peril, Allah's Messenger (ﷺ) stood firm behind them calling: 'To me, O servants of Allah!' This is the meaning of: 'While the Messenger was in your rear calling you back' (Quran 3:153).</li></ul>",
    summaryMessage: "Hukum-e-Rasool ki mukhalifat maidaan-e-jung mein fatah ko aazmaish mein badal sakti hai; ata'at-e-amir laazmi hai.",
    summaryMessageEnglish: "Disregarding prophetic orders jeopardizes victory; strict adherence to command is the prerequisite of success."
  },
  // 82
  {
    id: 82,
    narrator: "Hazrat Abu Talha (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Talha (رضي الله عنه)",
    text: "<p>Hazrat Abu Talha (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Abu Talha ne farmaya:</strong> \"Uhud ke din jab hum safon mein khade the toh hum par aisi oongh (sukoon bhari neend) taari hui ke meri talwar mere haath se kayi martaba chhoot kar giri aur main usey uthata tha; yeh Allah ki taraf se azeem tasalli aur sukoon tha jiska zikr aayat mein hua: 'Phir Gham ke baad Allah ne tum par aisi oongh naazil ki jisne ek giroh ko dhaanp liya' (Surah Aal-e-Imran: 154).\"</li></ul>",
    englishText: "<p>Narrated Abu Talha (رضي الله عنه):</p><ul><li><strong>Abu Talha recounted:</strong> \"On the day of Uhud while standing in ranks, slumber enveloped us so peacefully that my sword slipped repeatedly from my hand and I kept picking it up; it was a divine tranquility sent down by Allah, as mentioned in: 'Then after sorrow, He sent down security for you: slumber overcoming a faction of you' (Quran 3:154).\"</li></ul>",
    summaryMessage: "Maidaan-e-jung mein achanak sukoon aur oongh ka aana momineen ke liye Allah ki taraf se ghaibi madad aur tasalli hoti hai.",
    summaryMessageEnglish: "Peaceful slumber amid mortal battlefield terror represents miraculous divine tranquility granted exclusively to sincere believers."
  },
  // 83
  {
    id: 83,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke unhone Hazrat Urwa se farmaya:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Aye mere bhatije! Tumhare dono walid (walid Zubair aur nana Abu Bakr Siddiq) un logon mein se the jinhone zakham khane ke bawajood Allah aur Uske Rasool ki pukaar par labbaik kaha tha! Uhud ke agle din jab mushrikeen chale gaye toh Nabi (ﷺ) ne darr mehsoos kiya ke kahin woh palat kar hamla na karein, toh 70 jaanbaazon ko lekar Hamra al-Asad tak unka peecha kiya, aur unmein Abu Bakr aur Zubair (رضي الله عنهما) pesh-pesh the!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): She said to Urwa bin Az-Zubair:</p><ul><li><strong>Aisha said:</strong> \"O nephew! Both your fathers (your father Az-Zubair and maternal grandfather Abu Bakr) were among those who answered the call of Allah and His Messenger after being wounded! On the morrow of Uhud, fearing the pagans might return, the Prophet pursued them to Hamra al-Asad with seventy wounded heroes, and Abu Bakr and Az-Zubair were in the vanguard!\"</li></ul>",
    summaryMessage: "Zakhmi aur nidhaal hone ke bawajood dushman ke ta'aqub mein nikalna Sahaba-e-Kiram ki be-misaal himmat aur imaan ki daleel hai.",
    summaryMessageEnglish: "Marching forth to pursue adversaries despite agonizing wounds demonstrated the peerless bravery of the Companions."
  },
  // 84
  {
    id: 84,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa riwayat karte hain ke Hazrat Aisha (رضي الله عنها) ne farmaya:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Aayat 'Alladheenastajaboo lillahi war-rasooli mim ba'di ma asabahumul qarh' (Surah Aal-e-Imran: 172) Ghazwa Hamra al-Asad ke jaanbaazon ke baare mein utri thi jinhone zakhmon ki parwah kiye baghair Rasoolullah (ﷺ) ke humrah dushman ka peecha kiya.\"</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair: Aisha (رضي الله عنها) stated:</p><ul><li><strong>Aisha explained:</strong> \"The verse: 'Those who answered the call of Allah and the Messenger after being wounded' (Quran 3:172) was revealed regarding the expedition of Hamra al-Asad, where wounded warriors marched steadfastly with the Prophet.\"</li></ul>",
    summaryMessage: "Allah ke deen ke liye har takleef ko bhol kar aage badhna azeem ajr-o-sawab ka zariya hai.",
    summaryMessageEnglish: "Disregarding personal agony to champion the cause of Allah secures immense divine rewards."
  },
  // 85
  {
    id: 85,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Hasbunallahu wa ni'mal wakeel' (Hamein Allah kafi hai aur Woh behtareen Kaarsaaz hai), yeh kalimah Hazrat Ibrahim (عليه السلام) ne us waqt farmaya tha jab unhein aag mein phenka gaya tha; aur yahi kalimah Sayyidina Muhammad (ﷺ) ne us waqt farmaya jab logon ne aakar kaha: 'Dushmanon ne tumhare khilaaf bada lashkar jama kiya hai unse daro', toh unka imaan aur badh gaya aur unhone kaha: Hasbunallahu wa ni'mal wakeel! (Surah Aal-e-Imran: 173).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas said:</strong> \"'Hasbunallahu wa ni'mal wakeel' (Allah is sufficient for us, and He is the best disposer of affairs) was uttered by Abraham (peace be upon him) when cast into the fire, and was uttered by Muhammad (ﷺ) when people warned: 'Verily the enemy have gathered a great force against you, so fear them', but it only increased their faith, and they declared: Hasbunallahu wa ni'mal wakeel! (Quran 3:173).\"</li></ul>",
    summaryMessage: "'Hasbunallahu wa ni'mal wakeel' aisi azeem dua aur tawakkul hai jo aag ko gulzar aur mushkilat ko fatah mein badal deti hai.",
    summaryMessageEnglish: "'Hasbunallahu wa ni'mal wakeel' is the ultimate declaration of trust that transforms blazing fires into peace and mortal perils into triumph."
  },
  // 86
  {
    id: 86,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Hazrat Ibrahim (عليه السلام) ka aakhri qaul aag mein girte waqt yahi tha: 'Hasbi Allahu wa ni'mal wakeel!'\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما) via another chain:</p><ul><li><strong>Ibn Abbas said:</strong> \"The final statement uttered by Abraham as he was flung into the roaring flames was: 'Hasbi Allahu wa ni'mal wakeel!'\"</li></ul>",
    summaryMessage: "Mushkil tareen waqt mein faqat Allah ki zaat par aetemaad karna ambiya-e-kiram ka shiaar hai.",
    summaryMessageEnglish: "Exclusive reliance upon Allah in the direst tribulations is the hallmark of noble prophets."
  },
  // 87
  {
    id: 87,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضI الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jise Allah ne maal diya aur usne uski zakat ada na ki, toh Qiyamat ke din uska maal ek ganje zehreelay saanp (Shuja' Aqra) ki shakl mein laya jayega jiske sar par do nuqte honge. Woh saanp uski gardan ka tauq ban jayega aur uske dono jabdon ko pakad kar kahega: 'Main tera maal hoon, main tera jama kiya hua khazana hoon!'\" Phir Aap (ﷺ) ne yeh aayat padhi: 'Wala yahsabannal-ladheena yabkhaloona bima ataahumullahu min fazlihi...' (Surah Aal-e-Imran: 180).</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"Whoever is granted wealth by Allah and fails to pay its Zakat, his wealth will be transformed on Judgment Day into a bald, venomous serpent with two black spots over its eyes. It will encircle his neck, bite him on both jaws, saying: 'I am your wealth! I am your hoarded treasure!'\" Then the Prophet (ﷺ) recited Surah Aal-Imran (Quran 3:180).</li></ul>",
    summaryMessage: "Zakat na dene wale ka maal aakhirat mein uske liye azaab-e-ilaahi ka bais banega; bukhl halakat ka rasta hai.",
    summaryMessageEnglish: "Withholding obligatory Zakat transforms hoarded wealth into agonizing punishment on the Day of Resurrection."
  },
  // 88
  {
    id: 88,
    narrator: "Hazrat Usama bin Zaid (رضي الله عنهما)",
    narratorEnglish: "Narrated Usama bin Zaid (رضي الله عنهما)",
    text: "<p>Hazrat Usama bin Zaid (رضي الله عنهما) riwayat karte hain ke Rasoolullah (ﷺ) ek gadhay par sawaar hue aur mujhe apne peeche bithaya, Sa'd bin Ubadah ki ayadat ke liye nikle:</p><ul><li><strong>Raaste mein Abdullah bin Ubayy (munafiq) ki majlis ke paas se guzre:</strong> Jab sawari ki dhool majlis par padi toh Abdullah bin Ubayy ne apni chadar se naak dhaanp li aur kaha: 'Hum par gard na udaao!' Rasoolullah (ﷺ) ne utar kar unhein dawat-e-Islam di aur Quran padha.</li><li><strong>Abdullah bin Ubayy ne gustakhi se kaha:</strong> 'Aye shakhs! Jo tum kehte ho agar sach bhi ho toh hamari majlison mein aakar hamein takleef na do, apne ghar baitho aur jo aaye usey sunao!' Is par musalman aur mushrik aapas mein ladne lage, magar Nabi (ﷺ) ne unhein shant kiya aur sabr farmaya. Is par aayat naazil hui: 'Wa la-tasma'unna minal-ladheena ootul kitaaba... adhan katheera wa in tasbiroo wa tattaqoo fa-inna dhalika min azmil umoor' (Surah Aal-e-Imran: 186).</li></ul>",
    englishText: "<p>Narrated Usama bin Zaid (رضي الله عنهما): Allah's Messenger (ﷺ) rode a donkey, seating me behind him, to visit Sa'd bin Ubadah during his illness:</p><ul><li><strong>On the way, he passed an assembly where Abdullah bin Ubayy was seated:</strong> When dust from the mount reached them, Ibn Ubayy covered his nose with his garment scoffing: 'Do not raise dust over us!' The Prophet (ﷺ) dismounted, greeted them, invited them to Islam, and recited Quran.</li><li><strong>Ibn Ubayy insolently uttered:</strong> 'O man! If what you speak is truth, do not disturb us in our gatherings; sit at home, and preach only to those who visit you!' The Muslims and polytheists clashed furiously, but the Prophet calmed them and exercised forbearance. Thereupon was revealed: 'And you shall certainly hear much abuse from those given Scripture before you and from polytheists; but if you persevere and fear Allah, that is of the matters of steadfast determination' (Quran 3:186).</li></ul>",
    summaryMessage: "Tableegh-e-deen mein bad-zabaani aur dushmani par sabr-o-tahamul ikhtiyar karna azm-o-himmat ka azeem tareen amal hai.",
    summaryMessageEnglish: "Exercising patient forbearance against insolence and verbal hostility during the propagation of faith reflects resolute spiritual maturity."
  },
  // 89
  {
    id: 89,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Sa`id Al-Khudri (رضي الله عنه)",
    text: "<p>Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ke zamane mein munafiqeen jab Nabi (ﷺ) ghazwe ke liye nikalte toh peeche reh jaate aur khush hote:</p><ul><li><strong>Wapsi par jhoote bahane banate:</strong> Aur chahte ke baghair kiye unki tareef ki jaye. Is par Allah Ta'ala ne yeh aayat naazil farmayi: 'La tahsabannal-ladheena yafrahoona bima ataw wa yuhibboona an yuhmadoo bima lam yaf'aloo fala tahsabannahum bi-mafazatim minal adhab...' (Tum un logon ko azaab se najaat paane wala na samjho jo apne bure kaamon par khush hote hain aur chahte hain ke un kaamon par unki tareef ki jaye jo unhone nahi kiye! - Surah Aal-e-Imran: 188).</li></ul>",
    englishText: "<p>Narrated Abu Sa`id Al-Khudri (رضي الله عنه): In the era of the Prophet (ﷺ), certain hypocrites stayed behind from military campaigns and rejoiced at their absence:</p><ul><li><strong>Upon the Prophet's return, they offered fabricated excuses:</strong> Craving praise for things they had never accomplished. Thereupon Allah revealed: 'Think not that those who exult in what they have done and love to be praised for what they have not done—think not that they are safe from the torment; for them is a painful penalty' (Quran 3:188).</li></ul>",
    summaryMessage: "Baghair karkardagi ke jhooti shohrat aur tareef ki talash nifaaq ki aalaamat hai; aamaal ka ajar sirf ikhlaas par milta hai.",
    summaryMessageEnglish: "Craving unearned praise and gloating over evasion of duty is the hallmark of hypocrisy; genuine reward lies in sincere action."
  },
  // 90
  {
    id: 90,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke maine apni khala Ummul Momineen Hazrat Maimuna (رضي الله عنها) ke ghar raat guzari:</p><ul><li><strong>Rasoolullah (ﷺ) aadhi raat tak soye:</strong> Phir bedar hue, apne chehre se neend ke aasaar ko haathon se poncha aur Surah Aal-e-Imran ki aakhri 10 aayatein 'Inna fi khalqis-samawati wal-ardi...' tilawat farmaiyeen.</li><li><strong>Phir latki hui mashak se halka aur kaamil wudu farmaya:</strong> Aur Tahajjud ki namaz padhne lage. Main utha aur wudu karke unke baayein janib khada ho gaya, toh Nabi Kareem (ﷺ) ne mera sar pakad kar mujhe ghumaya aur apni daayein taraf khada kar liya! Phir Aap (ﷺ) ne 13 rakaat namaz adaa farmayi.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): I stayed overnight in the dwelling of my maternal aunt, Ummul Momineen Maimuna (رضي الله عنها):</p><ul><li><strong>Allah's Messenger (ﷺ) slept until midnight:</strong> Then awoke, wiped the traces of sleep from his face with his hands, and recited the concluding ten verses of Surah Aal-Imran ('Verily, in the creation of the heavens and earth...').</li><li><strong>He performed a light yet thorough ablution from a hanging waterskin:</strong> And stood to offer the Tahajjud night prayer. I arose, performed ablution, and stood at his left side; he took me by the head and turned me around to his right side! He then offered thirteen rak'ahs of prayer.</li></ul>",
    summaryMessage: "Raat ko uth kar Surah Aal-e-Imran ki aakhri aayaton ki tilawat karna aur ba-jamat tahajjud mein muktadi ka imam ke daayein khada hona sunnat hai.",
    summaryMessageEnglish: "Reciting the closing verses of Surah Aal-Imran upon waking and positioning a single follower to the right of the Imam are authentic prophetic sunnahs."
  },
  // 91
  {
    id: 91,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Nabi Kareem (ﷺ) raat ko uthe aur Surah Aal-e-Imran ki aakhri aayatein tilawat farmate rahe, phir khubsoorat wudu farmaya aur aisi taweel namaz padhi jisse behtar namaz maine kabhi nahi dekhi thi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما) via another chain:</p><ul><li><strong>Ibn Abbas said:</strong> \"The Prophet (ﷺ) arose in the night, recited the closing verses of Surah Aal-Imran, made a beautiful ablution, and offered a prayer so serene and prolonged that I never witnessed a finer worship.\"</li></ul>",
    summaryMessage: "Shab-bedari aur Tahajjud mein khushoo-o-khuzoo ke sath tilawat-e-Quran roohani taraqqi ka sabab hai.",
    summaryMessageEnglish: "Devotional night vigils and tranquil Quranic contemplation nurture supreme spiritual elevation."
  },
  // 92
  {
    id: 92,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضI الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne bayaan kiya:</strong> \"Rasoolullah (ﷺ) raat ko bedar hue, qaza-e-haajat ke baad chehra aur haath dhoye, phir aasmaan ki taraf nigah karke aayat 'Inna fi khalqis-samawati wal-ardi wakhtilafil-layli wan-nahar...' padhi aur wudu karke namaz adaa farmayi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas recounted:</strong> \"Allah's Messenger (ﷺ) awoke at night, washed his face and hands after answering the call of nature, then gazed toward the celestial canopy reciting: 'Verily, in the creation of the heavens and earth and the alternation of night and day...' (Quran 3:190), then made ablution and prayed.\"</li></ul>",
    summaryMessage: "Aasmanon aur kainaat ki paidaish par ghaur-o-fikr karna arifana feham aur aql-mandon ka tareeqa hai.",
    summaryMessageEnglish: "Contemplating the wonders of the cosmos and the rhythm of celestial creation is the hallmark of the wise."
  },
  // 93
  {
    id: 93,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Main takiye ke aadhay hisse par leta aur Nabi (ﷺ) aur unki ahlia lambai ke rukh soye. Raat ke aakhri hisse mein Nabi (ﷺ) uthe aur Surah Aal-e-Imran ki aayatein padh kar ba-barkat wudu farmaya aur witr ki namaz mukammal farmayi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas said:</strong> \"I lay crosswise upon the cushion while the Prophet and his wife slept lengthwise. In the latter portion of the night, the Prophet arose, recited the verses of Aal-Imran, performed an immaculate ablution, and completed the Witr prayer.\"</li></ul>",
    summaryMessage: "Bacchon ko buzurgon ki ibadaat dekhne aur seekhne ka mauqa dena azeem tarbiyat hai.",
    summaryMessageEnglish: "Exposing young relatives to righteous worship and nighttime devotion is a cornerstone of sound spiritual upbringing."
  },
  // 94
  {
    id: 94,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) se mazeed riwayat hai:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Fajr ki azaan tak aaram farmaya, phir uth kar do halki rakat sunnatein padhein aur masjid mein tashreef le ja kar Fajr ki imamat farmayi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas added:</strong> \"Allah's Messenger (ﷺ) rested until the dawn call to prayer, then arose and offered two brief Sunnah rak'ahs, proceeding to the mosque to lead the congregational dawn prayer.\"</li></ul>",
    summaryMessage: "Fajr ki sunnatein halki aur mukhtasar padhna Sunnat-e-Nabawi ka hissa hai.",
    summaryMessageEnglish: "Performing the two Sunnah rak'ahs of Fajr briefly with light recitation embodies the prophetic practice."
  },
  // 95
  {
    id: 95,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke ek shakhs ke zere-kafalat ek yateem ladki thi jiska khajoor ka baagh tha:</p><ul><li><strong>Us shakhs ne uske baagh aur maal ki wajah se usse nikah kar liya:</strong> Magar woh usey pasand nahi karta tha aur na usey munasib mehar deta tha. Is par Allah Ta'ala ne aayat naazil farmayi: 'Aur agar tumhein andeshah ho ke tum yateem ladkiyon ke sath insaaf na kar sakoge toh unse nikah na karo balke doosri auraton se do do, teen teen, chaar chaar nikah kar lo' (Surah An-Nisa: 3).</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): An orphan girl was under the guardianship of a man, and she owned a date-palm orchard:</p><ul><li><strong>The guardian married her purely to control her wealth:</strong> Without treating her with affection or granting her customary dowry. Thereupon Allah revealed: 'And if you fear that you shall not be able to deal justly with orphan girls, then marry of other women who please you, two or three or four' (Quran 4:3).</li></ul>",
    summaryMessage: "Yateem ladkiyon ke amwaal aur mehar mein be-insaafi karna sakht mamnoo hai; adl aur insaaf nikah ki pehli shart hai.",
    summaryMessageEnglish: "Exploiting orphan wards for their wealth or withholding fair dowries is strictly prohibited; equitable justice is paramount."
  },
  // 96
  {
    id: 96,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa riwayat karte hain ke unhone Hazrat Aisha (رضي الله عنها) se Surah Nisa ki aayat (3) ke baare mein pucha:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Aye mere bhatije! Yeh us yateem ladki ka zikr hai jo apne sarparast ke ghar palti thi aur uska sarparast uske husn ya maal ki wajah se usse kam mehar par nikah karna chahta tha. Allah ne mana farmaya ke jab tak unhein aam auraton jaisa poora mehar na do unse nikah na karo, warna doosri auraton se nikah kar lo.\"</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair: I questioned Aisha (رضي الله عنها) regarding the verse of orphan women:</p><ul><li><strong>Aisha explained:</strong> \"O nephew! This refers to an orphan girl raised by her guardian whose guardian desired to marry her for her beauty or property while paying less than standard dowry. Allah forbade marrying them unless treated with complete equity, otherwise directing them to marry other women.\"</li></ul>",
    summaryMessage: "Kamzor aur be-sahara yateemon ke huqooq ki hifazat shariat-e-Islamiya ka bunyadi satoon hai.",
    summaryMessageEnglish: "Protecting the rights and dignity of vulnerable orphans forms a foundational pillar of Islamic ethics."
  },
  // 97
  {
    id: 97,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke farman-e-Ilahi ke mutalliq:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"'Wa man kaana ghaniyyan fal-yasta'fif, wa man kaana faqeeran fal-ya'kul bil-ma'roof' (Aur jo sarparast maaldar ho woh yateem ke maal se bache, aur jo mohtaaj ho woh dastoor ke mutabiq ujrat kha le - Surah An-Nisa: 6), yeh aayat yateem ke maal ki dekh-bhaal karne wale ke baare mein naazil hui hai ke agar woh ghareeb ho toh uski khidmat ke badle munasib kharcha le sakta hai.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Regarding the verse of Allah:</p><ul><li><strong>Aisha said:</strong> \"'And whoever is rich, let him abstain, and whoever is poor, let him consume thereof justly' (Quran 4:6) was revealed concerning the guardian of an orphan's estate: if affluent, he must refrain from taking compensation; if impoverished, he may consume reasonably for managing it.\"</li></ul>",
    summaryMessage: "Yateem ke maal ki hifazat amanat hai; ghareeb sarparast ke liye zaroorat aur dastoor ke mutabiq ujrat lena jaa'iz hai.",
    summaryMessageEnglish: "Guarding an orphan's wealth is a sacred trust; an impoverished guardian may take only fair and necessary compensation."
  },
  // 98
  {
    id: 98,
    narrator: "Hazrat Ikrima Maula Ibn Abbas (رحمة الله عليه)",
    narratorEnglish: "Narrated Ikrima (رحمة الله عليه)",
    text: "<p>Hazrat Ikrima riwayat karte hain ke Hazrat Abdullah bin Abbas (رضي الله عنهما) ne farmaya:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Wa idha hadaral qismata oolul qurba wal-yatama wal-masakeenu farzuqoohum minhu' (Aur jab meeras ki taqseem ke waqt rishtedaar, yateem aur miskeen haazir hon toh unhein bhi usmein se kuch de do - Surah An-Nisa: 8), yeh aayat mohkam aur laazmi hai, mansookh nahi hui! Log is par amal karne mein kotahi karte hain halanke yeh baaqi hai.\"</li></ul>",
    englishText: "<p>Narrated Ikrima: Abdullah bin Abbas (رضي الله عنهما) stated:</p><ul><li><strong>Ibn Abbas affirmed:</strong> \"'And when relatives, orphans, and the needy are present at the division of heritage, provide for them out of the wealth' (Quran 4:8) is firm, valid, and not abrogated! People neglect its practice, yet it remains a permanent moral injunction.\"</li></ul>",
    summaryMessage: "Meeras ki taqseem ke waqt ghareeb rishtedaron aur miskeenon ko kuch hissa dena sakhavat aur baais-e-barkat amal hai.",
    summaryMessageEnglish: "Bestowing gifts upon needy non-heir relatives present at the distribution of inheritance brings immense blessing and goodwill."
  },
  // 99
  {
    id: 99,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما)",
    narratorEnglish: "Narrated Jabir bin Abdullah (رضي الله عنهما)",
    text: "<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) riwayat karte hain ke main Banu Salima ke mohalle mein shadeed bimaar tha:</p><ul><li><strong>Rasoolullah (ﷺ) aur Hazrat Abu Bakr (رضي الله عنه) paidal chal kar meri ayadat ko aaye:</strong> Unhone mujhe behosh paaya. Rasoolullah (ﷺ) ne paani mangwa kar wudu kiya aur uska paani mujh par chhidka. Mujhe hosh aa gaya.</li><li><strong>Maine arz kiya:</strong> \"Ya Rasoolullah! Main apne maal ka kya karoon kyunki mere koi beta ya baap nahi hai, sirf behenein hain?\" Tab Allah Ta'ala ne meeras ki aayat naazil farmayi: 'Yooseekumullahu fi awladikum lidh-dhakari mithlu hazzil unthayayn' (Surah An-Nisa: 11).</li></ul>",
    englishText: "<p>Narrated Jabir bin Abdullah (رضي الله عنهما): I fell gravely ill in the quarters of Banu Salima:</p><ul><li><strong>The Prophet (ﷺ) and Abu Bakr (رضي الله عنه) walked on foot to visit me:</strong> Finding me unconscious, the Prophet performed ablution and sprinkled water over me. I regained consciousness.</li><li><strong>I asked:</strong> \"O Messenger of Allah! What should I do with my property, as I have no direct ascendants or descendants, only sisters?\" Thereupon Allah revealed the verse of inheritance: 'Allah commands you regarding your children: for the male, a share equal to that of two females' (Quran 4:11).</li></ul>",
    summaryMessage: "Hazrat Jabir (رضي الله عنه) ke sawaal par Allah Ta'ala ne meeras ke qanoon aur hisson ki azeem aayatein naazil farmaiyeen.",
    summaryMessageEnglish: "In response to Jabir's inquiry, Allah revealed the monumental ordinances governing Islamic inheritance and shares."
  },
  // 100
  {
    id: 100,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Zamana-e-jahiliyyat mein saara maal sirf beton ko milta tha aur walidain ko sirf wasiyyat ke zariye hissa diya jata tha. Allah Ta'ala ne is nizaam ko badal diya aur farman naazil farmaya: 'Ladke ka hissa do ladkiyon ke barabar hoga' (Surah An-Nisa: 11); aur walidain mein se har ek ke liye chhattha (1/6) hissa muqarrar kiya, aur biwi ke liye aathwan (1/8) ya choutha (1/4) hissa, aur shohar ke liye aadha (1/2) ya choutha (1/4) hissa tay farma diya!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas explained:</strong> \"In pre-Islamic times, the entirety of property was inherited exclusively by sons, while parents received only through wills. Allah abrogated that custom, decreeing: 'For the male is the portion of two females' (Quran 4:11), designating one-sixth for each parent, one-eighth or one-fourth for the wife, and one-half or one-fourth for the husband.\"</li></ul>",
    summaryMessage: "Islam ne auraton aur kamzoron ko meeras mein mustaqil shar'i haq ata karke dunya mein adl-o-insaaf ka naya inqilaab barpa kiya.",
    summaryMessageEnglish: "Islam revolutionized property rights by guaranteeing women and parents mandatory legal inheritance portions."
  }
];

const fileContent = `// Part 2: Hadiths 51-100 for Book 65: Prophetic Commentary on the Quran (Kitab at-Tafseer)
export const b65DataPart2 = ${JSON.stringify(part2Data, null, 2)};
`;

fs.writeFileSync('scripts/b65-data-part2.mjs', fileContent);
console.log(`Successfully generated scripts/b65-data-part2.mjs with ${part2Data.length} hadiths.`);

