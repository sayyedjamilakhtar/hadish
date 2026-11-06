// Generate scripts/b64-data-part9.mjs (Hadiths 401-450)
import fs from 'fs';

const part9Data = [
  // 401
  {
    id: 401,
    narrator: "Hazrat Abu Raja Al-Utaridi (رحمة الله عليه)",
    narratorEnglish: "Narrated Abu Raja Al-Utaridi (رحمة الله عليه)",
    text: "<p>Hazrat Abu Raja Al-Utaridi riwayat karte hain ke hum zamana-e-jahiliyyat mein buth-parasti ki aisi halat mein the:</p><ul><li><strong>Hazrat Abu Raja ne bayaan kiya:</strong> \"Hum patharon ki pooja kiya karte the; jab humein pehle se zyada khoobsurat pathar milta toh hum pehle ko phenk kar doosre ko mabood bana lete! Aur agar koi pathar na milta toh mitti ka dher banate, phir bakri laakar us par doodh dohte aur us dher ka tawaf shuru kar dete! Phir jab Rajab ka mahina aata toh hum talwaron aur teeron se loha nikaal lete taake aman qayam rahe aur kehte ke yeh teeron ko nikaalne ka mahina hai.\"</li></ul>",
    englishText: "<p>Narrated Abu Raja Al-Utaridi: Describing the conditions of pre-Islamic ignorance (Jahiliyyah):</p><ul><li><strong>Abu Raja recounted:</strong> \"We used to worship stones; whenever we found a stone more attractive than the first, we would cast away the former and adopt the latter! If no stone could be found, we would heap up a mound of earth, bring a ewe to milk over it, and proceed to circumambulate that mound! When the sacred month of Rajab commenced, we would extract the iron tips from our arrows and spears to maintain peace, referring to it as the month of removing blades.\"</li></ul>",
    summaryMessage: "Islam ne insaniyat ko jahiliyyat aur be-bunyad khurafat ke andheron se nikaal kar Tauheed aur hidayat ka noor bakhsha.",
    summaryMessageEnglish: "Islam liberated humanity from the degrading depths of superstition and idol-worship into the illuminated clarity of pure monotheism."
  },
  // 402
  {
    id: 402,
    narrator: "Hazrat Ubaidullah bin Abdullah bin Utba (رحمة الله عليه)",
    narratorEnglish: "Narrated Ubaidullah bin Abdullah (رحمة الله عليه)",
    text: "<p>Hazrat Ubaidullah bin Abdullah riwayat karte hain ke Musaylimah Kazzab Madinah aaya aur Bint Al-Harith ke makan mein thehra:</p><ul><li><strong>Rasoolullah (ﷺ) khajoor ki shaakh haath mein liye uske paas tashreef le gaye:</strong> Aur farmaya: \"Agar tu mujhse khajoor ki yeh shaakh bhi talab kare toh main tujhe hargiz nahi doonga; agar tu peeth pherega toh Allah tujhe halak karega! Khuda ki qasam main tere anjaam ko wahi dekh raha hoon jo mujhe khwaab mein dikhaya gaya tha!\"</li></ul>",
    englishText: "<p>Narrated Ubaidullah bin Abdullah: Musailima the Liar came to Medina and lodged at the house of the daughter of Al-Harith:</p><ul><li><strong>Allah's Messenger (ﷺ) approached him holding a small date-palm twig:</strong> And declared: \"If you were to demand from me even this withered palm twig, I would never yield it to you; if you turn away, Allah shall destroy you! By Allah, I see your ultimate ruin precisely as was shown to me in divine vision!\"</li></ul>",
    summaryMessage: "Deen-e-Haq kisi jhoote muddayi ke aage jhukne ke liye tayyar nahi hota; batil ka anjaam hamesha ruswai aur tabahi hai.",
    summaryMessageEnglish: "Divine truth never compromises with false claimants; falsehood is inevitably consigned to disgrace and destruction."
  },
  // 403
  {
    id: 403,
    narrator: "Hazrat Hudhaifa bin Al-Yaman (رضي الله عنه)",
    narratorEnglish: "Narrated Hudhaifa bin Al-Yaman (رضي الله عنه)",
    text: "<p>Hazrat Hudhaifa (رضي الله عنه) riwayat karte hain ke Najran ke Eesayi sardar (Al-Aaqib aur As-Sayyid) Rasoolullah (ﷺ) ke paas Mubahala (laanat bhejne ka muqabla) karne ke irade se aaye:</p><ul><li><strong>Ek ne doosre se kaha:</strong> \"Mubahala hargiz na karna! Khuda ki qasam agar yeh sachhe nabi hain aur humne mubahala kiya toh na hum zinda bachenge aur na hamare baad hamari aane wali naslein panap sakengi!\"</li><li><strong>Chunanche unhone Rasoolullah (ﷺ) se sulah ki darkhwast ki:</strong> \"Aap jo jizya maangein hum denge, bas hamare saath kisi aisi shakhsiyat ko bhejiye jo nihayat ameen aur qabil-e-aetemaad ho.\" Nabi Kareem (ﷺ) ne farmaya: \"Main tumhare saath ek aisa ameen bhejunga jo haqeeqi maano mein ameen hai.\"</li></ul>",
    englishText: "<p>Narrated Hudhaifa (رضي الله عنه): The Christian chiefs of Najran, Al-Aqib and As-Sayyid, arrived intending to engage in mutual imprecation (Mubahala) with the Prophet (ﷺ):</p><ul><li><strong>One privately warned the other:</strong> \"Do not engage in Mubahala! By God, if he is a true prophet and we engage in mutual cursing, neither shall we survive nor will any of our descendants prosper after us!\"</li><li><strong>Thereupon they proposed a peaceful settlement:</strong> \"We will pay whatever tribute you prescribe; only send with us a man of utmost honesty and trustworthiness.\" The Prophet (ﷺ) responded: \"I will dispatch with you a trustworthy man who is truly faithful to his trust.\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ki sachhai ka ilm ghair-muslim dushmanon ko bhi tha; ameer aur ameen sahaba ummat ka iftikhar the.",
    summaryMessageEnglish: "Even non-Muslim adversaries acknowledged the undeniable truth of the Prophet (ﷺ); trustworthy companions were the pride of the Ummah."
  },
  // 404
  {
    id: 404,
    narrator: "Hazrat Hudhaifa bin Al-Yaman (رضي الله عنه)",
    narratorEnglish: "Narrated Hudhaifa bin Al-Yaman (رضي الله عنه)",
    text: "<p>Hazrat Hudhaifa (رضي الله عنه) se riwayat hai ke Najran ke logon ne Rasoolullah (ﷺ) se guzarish ki:</p><ul><li><strong>Najran walon ne arz kiya:</strong> \"Hamare saath kisi ba-aetemaad aur ameen aadmi ko rawana kijiye.\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Main tumhare saath ek aisa ameen bhejunga jo sachha aur kamil ameen hai.\" Sahaba-e-Kiram is azeem laqab ko paane ke mushtaaq the, magar Nabi Kareem (ﷺ) ne Hazrat Abu Ubaidah bin Al-Jarrah (رضي الله عنه) ka haath pakda aur farmaya: \"Yeh is ummat ke ameen hain!\"</li></ul>",
    englishText: "<p>Narrated Hudhaifa (رضي الله عنه): The people of Najran petitioned Allah's Messenger (ﷺ):</p><ul><li><strong>They requested:</strong> \"Send with us an honest and trustworthy man.\"</li><li><strong>Allah's Messenger (ﷺ) said:</strong> \"I will send with you a man who is honest in the truest sense of the word.\" Every companion hoped to be chosen for this great honor, but the Prophet (ﷺ) took the hand of Abu Ubaida bin Al-Jarrah (رضي الله عنه) and declared: \"This is the trustworthy man of this nation!\"</li></ul>",
    summaryMessage: "Hazrat Abu Ubaidah bin Al-Jarrah (رضي الله عنه) ko 'Ameen-ul-Ummah' hone ka azeem tareen sharaf haasil hua.",
    summaryMessageEnglish: "Abu Ubaida bin Al-Jarrah (رضي الله عنه) was granted the supreme prophetic distinction of being named the 'Trustworthy of this Ummah'."
  },
  // 405
  {
    id: 405,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Har ummat ka ek ameen (sabse ba-aetemaad shakhs) hota hai, aur hamari is ummat ke ameen Abu Ubaidah bin Al-Jarrah (رضي الله عنه) hain!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): Allah's Messenger (ﷺ) declared:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Every nation has a trustworthy guardian (Amin), and the trustworthy man of this Ummah is Abu Ubaida bin Al-Jarrah (رضي الله عنه)!\"</li></ul>",
    summaryMessage: "Amanat-dari aur dainat-dari momin ka sabse aala jauhar hai jismein Hazrat Abu Ubaidah sab par sabqat le gaye.",
    summaryMessageEnglish: "Trustworthiness and integrity are the crown virtues of faith, in which Abu Ubaida excelled above all."
  },
  // 406
  {
    id: 406,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما)",
    narratorEnglish: "Narrated Jabir bin Abdullah (رضي الله عنهما)",
    text: "<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) riwayat karte hain ke Rasoolullah (ﷺ) ne mujhse wada farmaya tha:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab Bahrain ka maal aayega toh main tumhein itna, itna aur itna (teen lap bhar kar) doonga.\" Magar Rasoolullah (ﷺ) ke wisaal tak woh maal na aaya. Jab Hazrat Abu Bakr (رضي الله عنه) ke daur-e-khilafat mein Bahrain ka maal aaya toh unhone aawaz lagwayi: \"Jiski taraf Nabi Kareem (ﷺ) ka koi qarz ya wada ho woh aaye!\"</li><li><strong>Hazrat Jabir ne farmaya:</strong> \"Main haazir hua aur bataya. Hazrat Abu Bakr ne lap bhar kar diya, maine gina toh 500 dirham the. Unhone farmaya: Iska dugna mazeed le lo (yani poore 1500 dirham le lo)!\"</li></ul>",
    englishText: "<p>Narrated Jabir bin Abdullah (رضي الله عنهما): Allah's Messenger (ﷺ) had promised me:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"When the wealth of Bahrain arrives, I will grant you this much, and this much, and this much (three handfuls).\" However, the Prophet (ﷺ) passed away before its arrival. During the caliphate of Abu Bakr (رضي الله عنه), when the wealth arrived, he had an announcer proclaim: \"Whoever had a debt or promise from the Prophet (ﷺ), let him come forth!\"</li><li><strong>Jabir recounted:</strong> \"I presented myself and informed him. Abu Bakr scooped out a handful which amounted to 500 dirhams, and then said: 'Take twice as much again (completing 1,500 dirhams)!'\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ke wadon ko poora karna khulafa-e-rashideen ki pehli tarjeeh thi; Abu Bakr Siddiq (رضي الله عنه) ki dayanat la-jawab thi.",
    summaryMessageEnglish: "Fulfilling the promises of the Prophet (ﷺ) was paramount for the Rightly Guided Caliphs; Abu Bakr exemplified impeccable fidelity."
  },
  // 407
  {
    id: 407,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Musa Al-Ash'ari (رضي الله عنه)",
    text: "<p>Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Abu Musa ne farmaya:</strong> \"Main aur mera bhai Yemen se aaye aur ek arse tak yahi samajhte rahe ke Hazrat Abdullah bin Mas'ud aur unki walida Rasoolullah (ﷺ) ke ahl-e-bait (khandan) mein se hain, kyunki woh har waqt Nabi (ﷺ) ke ghar aate jaate rehte the aur Aap (ﷺ) ke sath nihayat qareeb the.\"</li></ul>",
    englishText: "<p>Narrated Abu Musa Al-Ash'ari (رضي الله عنه):</p><ul><li><strong>Abu Musa recounted:</strong> \"My brother and I arrived from Yemen and spent a considerable period believing that Abdullah bin Mas'ud and his mother belonged to the immediate household of the Prophet (ﷺ), owing to their unrestricted entrance into his residence and their constant proximity to him.\"</li></ul>",
    summaryMessage: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) ka Rasoolullah (ﷺ) se qurb aur unki khidmat itni azeem thi ke ajnabi log unhein ahl-e-bait samajhte the.",
    summaryMessageEnglish: "Abdullah bin Mas'ud's devotion and constant domestic service to the Prophet (ﷺ) was so close that newcomers took him for family."
  },
  // 408
  {
    id: 408,
    narrator: "Hazrat Zahdam Al-Jarmi (رحمة الله عليه)",
    narratorEnglish: "Narrated Zahdam Al-Jarmi (رحمة الله عليه)",
    text: "<p>Hazrat Zahdam riwayat karte hain ke Hazrat Abu Musa (رضي الله عنه) Kufa mein the aur murghi ka gosht tanawul farma rahe the. Ek shakhs alag baitha raha aur khane se inkar kiya:</p><ul><li><strong>Abu Musa ne daryaft farmaya:</strong> \"Khao! Maine Rasoolullah (ﷺ) ko murghi ka gosht khate dekha hai.\" Usne kaha: \"Maine usey gandagi khate dekha tha isliye qasam kha li ke kabhi nahi khaunga.\"</li><li><strong>Abu Musa (رضي الله عنه) ne farmaya:</strong> \"Aao khao! Main tumhe qasam ka kaffara batata hoon. Hum Ash'ari log Rasoolullah (ﷺ) ke paas Ghazwa-e-Tabuk mein sawari maangne aaye the toh Aap (ﷺ) ne qasam khayi ke sawari nahi denge. Phir Allah ne unhein oonth bhej diye toh Aap (ﷺ) ne hamein 6 oonth ata farmaye aur farmaya: 'Jab main koi qasam khaaon aur doosri baat behtar samjhoon, toh jo behtar hai wahi karta hoon aur qasam ka kaffara ada kar deta hoon!'\"</li></ul>",
    englishText: "<p>Narrated Zahdam Al-Jarmi: While visiting Abu Musa (رضي الله عنه) in Kufa, chicken meat was served, but a man refrained from eating:</p><ul><li><strong>Abu Musa urged:</strong> \"Come and eat, for I witnessed Allah's Messenger (ﷺ) eating chicken.\" The man said: \"I saw it eating filth and swore never to eat it.\"</li><li><strong>Abu Musa said:</strong> \"Come and eat, and I will narrate to you the expiation of oaths: We, the Ash'ari clan, came to the Prophet (ﷺ) seeking riding mounts during Tabuk; he swore an oath that he would not mount us. Later, camels were brought to him, and he granted us six white-humped camels, declaring: 'Whenever I swear an oath and find something better, I perform what is superior and expiate my oath!'\"</li></ul>",
    summaryMessage: "Halal cheezon ko be-wajah haram nahi thehrana chahiye; qasam tod kar behtar amal ikhtiyar karna aur kaffara dena sunnat hai.",
    summaryMessageEnglish: "Wholesome lawful foods should not be shunned arbitrarily; choosing the better course and expiating one's oath embodies prophetic wisdom."
  },
  // 409
  {
    id: 409,
    narrator: "Hazrat Imran bin Husain (رضي الله عنهما)",
    narratorEnglish: "Narrated Imran bin Husain (رضي الله عنهما)",
    text: "<p>Hazrat Imran bin Husain (رضي الله عنهما) riwayat karte hain ke Banu Tamim aur phir Yemen ke ahl-e-wafd Rasoolullah (ﷺ) ke huzoor haazir hue:</p><ul><li><strong>Yemen walon ne arz kiya:</strong> \"Ya Rasoolullah! Hum aapke paas deen ki samajh haasil karne aaye hain aur yeh daryaft karne aaye hain ke kainaat ki ibteda kaise hui thi?\"</li><li><strong>Rasoolullah (ﷺ) ne azeem haqeeqat bayan farmayi:</strong> \"Allah Ta'ala hamesha se tha aur Uske siwa koi cheez maujood na thi! Uska Arsh paani par tha, phir Usne Lauh-e-Mahfooz mein har cheez ko likha, aur zameen-o-aasmaan ko paida farmaya!\" Ussi waqt ek shakhs ne aakar aawaz di: 'Aye Imran! Teri oontni rassi tuda kar bhaag gayi!' Imran kehte hain ke kaash main usey chhod deta aur Rasoolullah (ﷺ) ka bayaan sunta rehta!</li></ul>",
    englishText: "<p>Narrated Imran bin Husain (رضي الله عنهما): Delegations of Banu Tamim and Yemen came before Allah's Messenger (ﷺ):</p><ul><li><strong>The people of Yemen said:</strong> \"O Messenger of Allah! We have come to gain deep understanding of faith, and to ask you about the beginning of creation.\"</li><li><strong>Allah's Messenger (ﷺ) revealed:</strong> \"Allah existed eternally and there was nothing prior to Him! His Throne was over the water, then He inscribed everything in the Preserved Tablet (Al-Lawh Al-Mahfuz), and created the heavens and the earth!\" Just then a man shouted: 'O Imran! Your she-camel has broken loose!' Imran lamented: 'How I wish I had left her and continued listening to the words of Allah's Messenger (ﷺ)!'</li></ul>",
    summaryMessage: "Kainaat ka asal Maalik aur Khaliq sirf Allah Ta'ala hai; deeni majalis aur Ilm-e-Nabawi dunya ke saare amwaal se barh kar hain.",
    summaryMessageEnglish: "Allah is the eternal Creator of everything from nothingness; sacred assemblies of divine wisdom surpass all transient worldly gains."
  },
  // 410
  {
    id: 410,
    narrator: "Hazrat Abu Mas'ud Al-Ansari (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abu Mas'ud (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Abu Mas'ud ne bayaan kiya:</strong> \"Nabi Kareem (ﷺ) ne apne dast-e-mubarak se Yemen ki taraf ishara farmaya aur farmaya: 'Imaan wahan (Yemen) hai! Aur sakhti aur be-rehmi un logon mein hai jo oonthon ki dumon ke peeche lage rehte hain (mashriq ki taraf jahan se shaitan ka seeng nikalta hai)!'\"</li></ul>",
    englishText: "<p>Narrated Abu Mas'ud (رضي الله عنه):</p><ul><li><strong>Abu Mas'ud recounted:</strong> \"The Prophet (ﷺ) pointed with his blessed hand towards Yemen and said: 'Faith resides over there (in Yemen)! While harshness and calloused hearts belong to those preoccupied with camel tails (towards the east, where the horns of Satan emerge)!'\"</li></ul>",
    summaryMessage: "Yemen ke ahl-e-imaan ki narmi aur deendari ki tareef Rasoolullah (ﷺ) ne ba-zaat-e-khud farmayi.",
    summaryMessageEnglish: "The Prophet (ﷺ) explicitly lauded the tenderheartedness, profound faith, and humility of the believers of Yemen."
  },
  // 411
  {
    id: 411,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tumhare paas Yemen ke log aaye hain, woh nihayat narm-dil aur pakeeza jazbaat wale hain. Imaan Yemen ka hai aur Hikmat Yemen ki hai! Fakhr aur ghuroor oonthon walon (badviyon) mein hai, aur sukoon-o-waqar bakriyon ke charwahon mein hai!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"The people of Yemen have come to you; they possess gentler hearts and softer spirits. Faith is Yemenite and Wisdom is Yemenite! Pride and haughtiness reside among camel-owners, while tranquility and solemnity belong to keepers of sheep!\"</li></ul>",
    summaryMessage: "Narm-dili aur tawazu imaan ki nishani hain, jabke takabbur aur ghuroor shaitan ki khislat hain.",
    summaryMessageEnglish: "Gentleness and humility reflect true faith, whereas arrogance and boastfulness are the traits of heedlessness."
  },
  // 412
  {
    id: 412,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Imaan toh Yemen ka hai, aur fitne mashriq ki taraf se uthenge jahan se shaitan ka seeng taloo' hota hai!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Faith is Yemenite, while tribulations shall emerge from the east, whence the horn of Satan rises!\"</li></ul>",
    summaryMessage: "Yemen walon ka khuloos aur imaan tareekh ka hissa hai; fitnon se bachna har momin ke liye zaroori hai.",
    summaryMessageEnglish: "The sincere faith of the Yemenis remains renowned throughout history; vigilant caution against fitnah is essential."
  },
  // 413
  {
    id: 413,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) se riwayat hai ke Nabi Kareem (ﷺ) ne farmaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Tumhare paas Yemen ke log aaye hain, unke dil nihayat narm aur tabiyat nihayat raqeeq hai; deen ki gehri samajh (fiqh) Yemen ki hai aur daanayi (hikmat) Yemen ki hai!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): The Prophet (ﷺ) declared:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"The people of Yemen have come to you; their hearts are exceedingly tender and their dispositions most refined. Religious comprehension (Fiqh) is Yemenite and Wisdom is Yemenite!\"</li></ul>",
    summaryMessage: "Deen-e-Islam ki samajh aur hikmat qalb ki pakeezgi aur narmi se haasil hoti hai.",
    summaryMessageEnglish: "Deep religious insight and wisdom flourish naturally within gentle, sincere, and humble hearts."
  },
  // 414
  {
    id: 414,
    narrator: "Hazrat Alqama bin Qais (رحمة الله عليه)",
    narratorEnglish: "Narrated Alqama bin Qais (رحمة الله عليه)",
    text: "<p>Hazrat Alqama riwayat karte hain ke hum Hazrat Abdullah bin Mas'ud (رضي الله عنه) ki majlis mein the ke Hazrat Khabbab (رضي الله عنه) tashreef laaye:</p><ul><li><strong>Hazrat Khabbab ne pucha:</strong> \"Aye Abu Abdur Rahman! Kya yeh naujawan usi tarah Quran padh sakte hain jaise aap padhte hain?\"</li><li><strong>Hazrat Ibn Mas'ud ne farmaya:</strong> \"Agar aap chahein toh main inhein hukum doon ke aapko sunayein.\" Khabbab ne kaha: \"Haan.\" Ibn Mas'ud ne Alqama se farmaya: \"Surah Maryam padho.\" Alqama kehte hain maine padhi.</li><li><strong>Hazrat Khabbab ne farmaya:</strong> \"Main gawahi deta hoon ke Nabi Kareem (ﷺ) ne bhi usey isi tarah padha tha jaise tumne padha!\"</li></ul>",
    englishText: "<p>Narrated Alqama: While we sat with Abdullah bin Mas'ud (رضي الله عنه), Khabbab (رضي الله عنه) arrived asking:</p><ul><li><strong>Khabbab inquired:</strong> \"O Abu Abdur Rahman! Can these young students recite the Quran as properly as you recite it?\"</li><li><strong>Ibn Mas'ud replied:</strong> \"If you wish, I can instruct one to recite for you.\" Khabbab consented. Ibn Mas'ud instructed Alqama: \"Recite Surah Maryam.\" Alqama recited.</li><li><strong>Khabbab exclaimed:</strong> \"I bear witness that Allah's Messenger (ﷺ) recited it precisely as you have just recited!\"</li></ul>",
    summaryMessage: "Quran Majeed ko tajweed aur tartil ke saath seena-ba-seena seekhna aur sunna Sahaba-e-Kiram ka azeem tareeqa tha.",
    summaryMessageEnglish: "Reciting the Holy Quran with precise pronunciation transmitted directly through scholarly chains reflects the Companions' tradition."
  },
  // 415
  {
    id: 415,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Hazrat Tufail bin Amr Ad-Dawsi (رضي الله عنه) Nabi Kareem (ﷺ) ke paas aaye aur arz kiya:</p><ul><li><strong>Tufail ne kaha:</strong> \"Ya Rasoolullah! Qabilah Daws ne na-farmani ki aur Islam laane se inkar kar diya, aap un par bad-dua farmaiye!\" Logon ne socha ke ab Daws halak ho jayega.</li><li><strong>Magar Rahmatullil Aalameen (ﷺ) ne qiblah-roo hokar dua farmayi:</strong> \"Aye Allah! Qabilah Daws ko hidayat naseeb farma aur unhein (musalman bana kar) le aa!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Tufail bin Amr Ad-Dawsi approached the Prophet (ﷺ) complaining:</p><ul><li><strong>Tufail said:</strong> \"O Messenger of Allah! The tribe of Daws has rebelled and refused Islam, so invoke Allah's curse upon them!\" The people feared Daws would be destroyed.</li><li><strong>Instead, the Mercy to the Worlds (ﷺ) faced the Qiblah and prayed:</strong> \"O Allah! Guide the tribe of Daws and bring them into Islam!\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) bad-dua karne ke bajaye hidayat ki dua farmate the; rehm-o-karam dawat-e-deen ka rooh-e-rawan hai.",
    summaryMessageEnglish: "The Prophet (ﷺ) invoked guidance rather than destruction upon recalcitrant tribes, illustrating his boundless mercy."
  },
  // 416
  {
    id: 416,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke jab main hijrat karke Nabi Kareem (ﷺ) ki bargah mein haazir ho raha tha:</p><ul><li><strong>Maine raaste mein yeh ashar padhe:</strong> \"Aye lambi thaka dene wali raat! Tere dukhon ke bawajood tune mujhe kufr ke des se nijaat dila di!\"</li><li><strong>Raaste mein mera ghulam bhaag gaya:</strong> Jab main Rasoolullah (ﷺ) ke paas pahuoncha aur bay'at ki, toh achanak woh ghulam wahan aa khada hua. Nabi Kareem (ﷺ) ne farmaya: \"Aye Abu Huraira! Yeh tumhara ghulam hai!\" Maine arz kiya: \"Main aapko gawah banata hoon ke maine ise Allah ki raza ke liye azaad kar diya!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): While journeying to Medina to embrace Islam before the Prophet (ﷺ):</p><ul><li><strong>I recited along the way:</strong> \"O what a long, wearisome night! Yet despite its toil, it delivered me from the abode of disbelief!\"</li><li><strong>My slave ran away on the road:</strong> When I reached Allah's Messenger (ﷺ) and pledged my allegiance, the runaway slave suddenly appeared. The Prophet (ﷺ) remarked: \"O Abu Huraira! Here is your slave!\" I declared: \"I take you as witness that I free him purely for the sake of Allah!\"</li></ul>",
    summaryMessage: "Islam qubool karne ki khushi mein ghulam ko azaad karna Hazrat Abu Huraira (رضي الله عنه) ke azeem jazba-e-shukr ki daleel hai.",
    summaryMessageEnglish: "Emancipating a servant in celebration of entering Islam demonstrates extraordinary gratitude and devotion to Allah."
  },
  // 417
  {
    id: 417,
    narrator: "Hazrat Adi bin Hatim (رضي الله عنه)",
    narratorEnglish: "Narrated Adi bin Hatim (رضي الله عنه)",
    text: "<p>Hazrat Adi bin Hatim (رضي الله عنه) riwayat karte hain ke hum Hazrat Umar (رضي الله عنه) ki khilafat mein wafd ke saath aaye. Hazrat Umar sabko naam lekar bula rahe the, jab mera naam lene mein dair hui toh maine kaha:</p><ul><li><strong>Hazrat Adi ne arz kiya:</strong> \"Aye Ameerul Momineen! Kya aap mujhe nahi pehchante?\"</li><li><strong>Hazrat Umar (رضي الله عنه) ne muskura kar farmaya:</strong> \"Kyun nahi! Tum toh woh ho jo us waqt imaan laaye jab logon ne inkar kiya tha, tumne us waqt deen ko qubool kiya jab log peeth pher rahe the, aur tumne us waqt wafa ki jab doosron ne ghaddari ki! Pehla sadqa jo Nabi (ﷺ) ke chehre par muskurahat laya woh tumhare qabile Tayy ka sadqa tha!\"</li></ul>",
    englishText: "<p>Narrated Adi bin Hatim (رضي الله عنه): We arrived in a delegation before Umar (رضي الله عنه) during his caliphate. Umar called delegates forward by name, and when he delayed calling me, I addressed him:</p><ul><li><strong>Adi asked:</strong> \"O Commander of the Faithful! Do you not recognize me?\"</li><li><strong>Umar (رضي الله عنه) smiled warmly:</strong> \"Indeed I do! You embraced faith when others disbelieved, stepped forward when others retreated, and remained loyal when others betrayed! And the very first charity that brought joy to the face of Allah's Messenger (ﷺ) was the charity of your tribe of Tayy!\"</li></ul>",
    summaryMessage: "Mazaamin-e-Haq par sabqat le jane walon aur mushkil waqt mein deen ka saath dene walon ki qadr-afzayi azeem sunnat hai.",
    summaryMessageEnglish: "Honoring pioneers who stood firm during testing trials exemplifies the profound appreciation taught by Islam."
  },
  // 418
  {
    id: 418,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke hum Hajjatul Wida mein Rasoolullah (ﷺ) ke humrah nikle:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jiske paas qurbani ka janwar (Hadi) ho woh Hajj aur Umrah dono ka ahram baandhe aur qurbani ke din tak ahram na khole; aur jiske paas janwar na ho woh Umrah karke ahram khol de.\" Hazrat Aisha farmati hain ke mujhe haiz aa gaya toh Nabi (ﷺ) ne mujhe Hajj ke tamaam manasik adaa karne ka hukum diya siwaye Kaaba ke tawaf ke.</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): We departed with Allah's Messenger (ﷺ) on the Farewell Pilgrimage:</p><ul><li><strong>Allah's Messenger (ﷺ) instructed:</strong> \"Whoever has brought sacrificial animals should assume Ihram for both Hajj and Umrah, maintaining Ihram until slaughter; whereas whoever lacks animals should exit Ihram after Umrah.\" Aisha noted that her menses began, so the Prophet (ﷺ) instructed her to perform all rites of Hajj except circumambulating the Kaaba until purified.</li></ul>",
    summaryMessage: "Hajj-e-Qiran aur Hajj-e-Tamattu ke ahkaam mein aasaani hai; khawateen makhsoos ayyam mein tawaf ke siwa baaqi tamaam manasik ada kar sakti hain.",
    summaryMessageEnglish: "Facilitating pilgrimage methods accommodates all circumstances; women experiencing menses perform all rites except circumambulating the Kaaba."
  },
  // 419
  {
    id: 419,
    narrator: "Hazrat Ata bin Abi Rabah (رحمة الله عليه)",
    narratorEnglish: "Narrated Ata bin Abi Rabah (رحمة الله عليه)",
    text: "<p>Hazrat Ata riwayat karte hain ke Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Jis shakhs ne Umrah ki niyat se Baitullah ka tawaf aur Safa-o-Marwah ki sa'ee kar li, uska ahram khatam ho gaya chahe woh Hajj ka irada rakhta ho ya na rakhta ho (kyunki Nabi ne Sahaba ko ahram kholne ka hukum diya tha).\"</li></ul>",
    englishText: "<p>Narrated Ata bin Abi Rabah: Abdullah bin Abbas (رضي الله عنهما) held:</p><ul><li><strong>Ibn Abbas stated:</strong> \"Whoever circumambulates the Kaaba and performs Sa'ee between Safa and Marwah for Umrah has dissolved his Ihram, whether he brought intention for Hajj or not (as the Prophet commanded the companions to exit Ihram into Tamattu).\"</li></ul>",
    summaryMessage: "Umrah mukammal hote hi halaq ya qasr ke baad tamam mamnooat-e-ahram halal ho jate hain.",
    summaryMessageEnglish: "Upon completing Umrah through Sa'ee and haircutting, all prohibitions of Ihram are completely lifted."
  },
  // 420
  {
    id: 420,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Musa Al-Ash'ari (رضي الله عنه)",
    text: "<p>Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) riwayat karte hain ke main Al-Batha ke maqam par Rasoolullah (ﷺ) ke paas aaya:</p><ul><li><strong>Aap (ﷺ) ne daryaft farmaya:</strong> \"Tumne kis niyat se ahram baandha?\" Maine kaha: 'Usi niyat se jo Nabi Kareem (ﷺ) ki hai.' Aap (ﷺ) ne pucha: 'Kya janwar laya hai?' Maine kaha nahi. Aap (ﷺ) ne farmaya: 'Tawaf aur sa'ee karke ahram khol do.' Chunanche maine ahram khol diya.</li></ul>",
    englishText: "<p>Narrated Abu Musa Al-Ash'ari (رضي الله عنه): I met the Prophet (ﷺ) at Al-Batha:</p><ul><li><strong>He inquired:</strong> \"How did you express your intention?\" I answered: 'With the intention of the Prophet (ﷺ).' He asked: 'Have you brought a sacrificial animal?' I replied no. He instructed: 'Perform Tawaf and Sa'ee, then exit Ihram.' So I dissolved my Ihram accordingly.</li></ul>",
    summaryMessage: "Qurbani ka janwar na hone ki soorat mein Hajj ko Tamattu mein badalna sunnat aur shariat ki aasaani hai.",
    summaryMessageEnglish: "Converting Hajj to Tamattu in the absence of sacrificial cattle represents established Sunnah and divine ease."
  },
  // 421
  {
    id: 421,
    narrator: "Ummul Momineen Hazrat Hafsa (رضي الله عنها)",
    narratorEnglish: "Narrated Hafsa (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Hafsa (رضي الله عنها) riwayat karti hain ke Nabi Kareem (ﷺ) ne Hajjatul Wida mein apni tamaam azwaaj ko ahram kholne ka hukum diya:</p><ul><li><strong>Hazrat Hafsa ne arz kiya:</strong> \"Ya Rasoolullah! Aapko ahram kholne se kis cheez ne roka hai?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Maine apne sar ke balon ko jamaya (talbeed kiya) hai aur apni qurbani ke janwar ke gale mein qulaada daal diya hai, pas jab tak main qurbani na kar loon ahram se bahar nahi aa sakta!\"</li></ul>",
    englishText: "<p>Narrated Hafsa (رضي الله عنها): The Prophet (ﷺ) commanded all his wives to dissolve their Ihram during the Farewell Pilgrimage:</p><ul><li><strong>Hafsa asked:</strong> \"O Messenger of Allah! What prevents you from dissolving your Ihram?\"</li><li><strong>Allah's Messenger (ﷺ) explained:</strong> \"I have matted my hair with gum and garlanded my sacrificial offering, so I cannot exit Ihram until I have completed the sacrifice!\"</li></ul>",
    summaryMessage: "Qurbani ka janwar saath laane wala qarin shakhs qurbani ke din tak ahram mein hi rehta hai.",
    summaryMessageEnglish: "A pilgrim who brings sacrificial cattle alongside remains in the sanctified state of Ihram until the day of sacrifice."
  },
  // 422
  {
    id: 422,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Hajjatul Wida mein Hazrat Fadl bin Abbas Nabi Kareem (ﷺ) ke peeche sawari par baithe the:</p><ul><li><strong>Qabilah Khath'am ki ek khoobsurat aurat mas'ala puchne aayi:</strong> Hazrat Fadl usey dekhne lage aur woh Fadl ko dekhne lagi. Rasoolullah (ﷺ) ne dast-e-mubarak se Fadl ka chehra doosri taraf pher diya.</li><li><strong>Us aurat ne arz kiya:</strong> \"Ya Rasoolullah! Mere walid par Hajj is halat mein farz hua hai ke woh intehayi boodhe hain aur sawari par baith nahi sakte, kya main unki taraf se Hajj ada kar sakti hoon?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Haan, unki taraf se Hajj ada karo!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): During the Farewell Pilgrimage, Al-Fadl bin Abbas was riding pillion behind the Prophet (ﷺ):</p><ul><li><strong>A comely woman from Khath'am approached to ask a legal verdict:</strong> Al-Fadl began looking at her and she looked at him. Allah's Messenger (ﷺ) reached back and turned Al-Fadl's face to the other side.</li><li><strong>The woman asked:</strong> \"O Messenger of Allah! The obligation of Hajj has reached my father in extreme old age, such that he cannot remain seated upon a mount; may I perform Hajj on his behalf?\"</li><li><strong>The Prophet (ﷺ) answered:</strong> \"Yes, perform Hajj on his behalf!\"</li></ul>",
    summaryMessage: "Ghair-mehram par nazar padte hi chehra pher lena lazmi hai; ma'zoor walidain ki taraf se Hajj-e-Badal karna jaa'iz aur baais-e-sawab hai.",
    summaryMessageEnglish: "Averting the gaze from non-mahrams is mandatory; performing proxy Hajj (Hajj-e-Badal) on behalf of incapacitated parents is fully valid."
  },
  // 423
  {
    id: 423,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain ke Fath-e-Makkah ke roz Nabi Kareem (ﷺ) tashreef laaye:</p><ul><li><strong>Aap (ﷺ) apni oontni Qaswa par sawaar the:</strong> Aur peeche Hazrat Usama the, aur saath Bilal aur Uthman bin Talha (رضي الله عنهم) the. Nabi (ﷺ) ne Kaaba ke andar dakhil hokar do rakat namaz padhi aur bahar tashreef laaye.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): On the day of the Conquest of Mecca, the Prophet (ﷺ) arrived:</p><ul><li><strong>Mounted upon his she-camel Al-Qaswa:</strong> Riding pillion with Usama, while Bilal and Uthman bin Talha accompanied him. He entered inside the Kaaba, offered two rak'ahs, and emerged.</li></ul>",
    summaryMessage: "Baitullah ke andar namaz padhna aur chaabi-bardaaron ka ehtiram karna shariat ka tareeqa hai.",
    summaryMessageEnglish: "Praying inside the Sacred Kaaba and honoring the appointed keyholders is an established prophetic precedent."
  },
  // 424
  {
    id: 424,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Hajjatul Wida mein Ummul Momineen Hazrat Safiyyah (رضي الله عنها) ko haiz aa gaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Kya yeh hamein roke rakhegi?\" Sahaba ne arz kiya: 'Unhone 10 Zil-Hijjah ko Farz Tawaf (Tawaf-e-Ziyarat) kar liya tha.'</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Phir koi haraj nahi, ab woh Madinah rawana ho sakti hain (un par Tawaf-e-Wida saaqit ho gaya).\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): During the Farewell Pilgrimage, Safiyya bint Huyayy (رضي الله عنها) began menstruating:</p><ul><li><strong>The Prophet (ﷺ) asked:</strong> \"Will she detain us?\" They informed him: 'She already performed the obligatory Tawaf al-Ifadah on the day of Nahr.'</li><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Then there is no impediment; let her depart for Medina (as the Farewell Tawaf is waived for her).\"</li></ul>",
    summaryMessage: "Haiza aurat ke liye Tawaf-e-Wida maaf hai agar usne Tawaf-e-Ziyarat pehle kar liya ho.",
    summaryMessageEnglish: "The Farewell Circumambulation (Tawaf al-Wada') is waived for women experiencing menses provided Tawaf al-Ifadah was completed."
  },
  // 425
  {
    id: 425,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain ke hum Hajjatul Wida mein Rasoolullah (ﷺ) ke saath the aur humein maloom na tha ke yeh Alwidaee Hajj hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne khutba diya:</strong> Allah ki hamd-o-sana ke baad Dajjal ka tafseeli zikr farmaya aur farmaya: \"Allah ne jis nabi ko bhi bheja usne apni qoum ko Dajjal se daraya; Nooh (عليه السلام) aur unke baad ke ambiya ne daraya. Main tumhein aisi baat batata hoon jo kisi nabi ne apni qoum ko nahi batayi: 'Yaad rakho! Dajjal kaana (ek aankh se andha) hoga, jabke tumhara Rab hargiz kaana nahi hai!'\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): We spoke of the Farewell Pilgrimage while the Prophet (ﷺ) was with us, not comprehending its parting significance:</p><ul><li><strong>Allah's Messenger (ﷺ) delivered a sermon:</strong> Praising Allah and warning extensively against the Dajjal: \"Every prophet sent by Allah warned his people against the Dajjal; Noah and the prophets after him warned against him. But I impart to you a distinction no prophet revealed before: 'Know that the Dajjal is one-eyed, whereas your Lord is certainly not one-eyed!'\"</li></ul>",
    summaryMessage: "Dajjal ke fitne se aagahi aur Allah Ta'ala ki be-aib sifaat par pukhta yaqeen har momin ke liye zaroori hai.",
    summaryMessageEnglish: "Recognizing the deceit of the Dajjal and affirming Allah's absolute perfection forms essential protection against end-time tribulations."
  },
  // 426
  {
    id: 426,
    narrator: "Hazrat Zaid bin Arqam (رضي الله عنه)",
    narratorEnglish: "Narrated Zaid bin Arqam (رضي الله عنه)",
    text: "<p>Hazrat Zaid bin Arqam (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Zaid bin Arqam ne bataya:</strong> \"Rasoolullah (ﷺ) ne 19 ghazwaat lade aur hijrat ke baad sirf ek hi Hajj farmaya jo Hajjatul Wida tha, iske alawa Aap (ﷺ) ne hijrat ke baad koi doosra hajj nahi kiya.\"</li></ul>",
    englishText: "<p>Narrated Zaid bin Arqam (رضي الله عنه):</p><ul><li><strong>Zaid bin Arqam related:</strong> \"Allah's Messenger (ﷺ) engaged in nineteen military expeditions, and performed only one Hajj after his migration to Medina, which was the Farewell Pilgrimage; he performed no other Hajj after the Hijrah.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ka ek Hajj farmana is baat ki daleel hai ke zindagi mein Hajj ek martaba hi farz hai.",
    summaryMessageEnglish: "The Prophet's singular performance of Hajj after Hijrah confirms that the pilgrimage is an obligation required only once in a lifetime."
  },
  // 427
  {
    id: 427,
    narrator: "Hazrat Jarir bin Abdullah (رضي الله عنه)",
    narratorEnglish: "Narrated Jarir bin Abdullah (رضي الله عنه)",
    text: "<p>Hazrat Jarir bin Abdullah (رضي الله عنه) riwayat karte hain ke Hajjatul Wida ke din Rasoolullah (ﷺ) ne mujhse farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne hukum diya:</strong> \"Logon ko khamosh karao!\" Phir Aap (ﷺ) ne farmaya: \"Mere baad dobara kafir na ban jana ke ek doosre ki gardanein kaatne lago!\"</li></ul>",
    englishText: "<p>Narrated Jarir bin Abdullah (رضي الله عنه): During the Farewell Pilgrimage, Allah's Messenger (ﷺ) instructed me:</p><ul><li><strong>Allah's Messenger (ﷺ) commanded:</strong> \"Silence the people to listen!\" Then he proclaimed: \"Do not revert after me to disbelief, striking the necks of one another!\"</li></ul>",
    summaryMessage: "Musalmanon ka aapas mein khoon bahana aur qital karna kufr jaisa shadeed gunaah hai.",
    summaryMessageEnglish: "Shedding the blood of fellow Muslims and engaging in mutual warfare constitutes a grave sin bordering on disbelief."
  },
  // 428
  {
    id: 428,
    narrator: "Hazrat Abu Bakra (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Bakra (رضي الله عنه)",
    text: "<p>Hazrat Abu Bakra (رضي الله عنه) riwayat karte hain ke Nabi Kareem (ﷺ) ne Hajjatul Wida ke din Mina mein khutba dete hue farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Zamana ghoom kar usi halat par wapas aa gaya hai jis par Allah ne zameen-o-aasmaan ko paida kiya tha; saal ke 12 mahine hain jinmein se chaar hurmat wale hain: teen lagataar (Zil-Qadah, Zil-Hijjah aur Muharram) aur choutha Rajab Mudar jo Jumada aur Shaban ke darmiyan hai.\"</li><li><strong>Phir farmaya:</strong> \"Yeh koun sa shehar hai? Yeh koun sa mahina hai? Yeh koun sa din hai?\" Sahaba ne har baar arz kiya Allah aur Uska Rasool behtar jaante hain. Aap (ﷺ) ne farmaya: \"Beshak tumhara khoon, tumhare amwaal aur tumhari aabroo ek doosre par isi tarah haram aur mohtaram hain jaise tumhare is din ki hurmat tumhare is mahine aur is shehar mein hai! Jo haazir hai woh gaayab tak pahuoncha de!\"</li></ul>",
    englishText: "<p>Narrated Abu Bakra (رضي الله عنه): Allah's Messenger (ﷺ) addressed the pilgrims at Mina during the Farewell Hajj:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"Time has rotated back to the original cycle established when Allah created the heavens and the earth; a year consists of twelve months, four of which are sacred: three consecutive (Dhul-Qa'dah, Dhul-Hijjah, Muharram) and Rajab of Mudar between Jumada and Sha'ban.\"</li><li><strong>He then asked:</strong> \"What city is this? What month is this? What day is this?\" To each, the Companions reverently replied that Allah and His Messenger know best. He proclaimed: \"Verily, your blood, your property, and your honor are inviolable among you, just as the sacredness of this day of yours, in this month of yours, in this city of yours! Let the one who is present convey it to the one who is absent!\"</li></ul>",
    summaryMessage: "Insani jaan, maal aur aabroo ki hurmat deen-e-Islam ka sabse ahem aur bunyadi qanoon hai.",
    summaryMessageEnglish: "The sanctity of human life, property, and honor constitutes the bedrock foundation of Islamic humanitarian law."
  },
  // 429
  {
    id: 429,
    narrator: "Hazrat Tariq bin Shihab (رحمة الله عليه)",
    narratorEnglish: "Narrated Tariq bin Shihab (رحمة الله عليه)",
    text: "<p>Hazrat Tariq bin Shihab riwayat karte hain ke ek Yahoodi ne Hazrat Umar bin Khattab (رضي الله عنه) se kaha:</p><ul><li><strong>Yahoodi ne kaha:</strong> \"Aye Ameerul Momineen! Aapki kitaab mein ek aisi aayat hai ke agar woh hum par naazil hoti toh hum us din ko Eid bana lete!\"</li><li><strong>Hazrat Umar ne pucha:</strong> \"Koun si aayat?\" Yahoodi ne padha: 'Al-yawma akmaltu lakum deenakum wa atmamtu alaikum ni'mati wa radheetu lakumul Islama deena' (Aaj Maine tumhare liye tumhara deen mukammal kar diya aur apni naimat poori kar di aur tumhare liye Islam ko ba-haisiyat deen pasand kiya).</li><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Khuda ki qasam! Main us din aur us maqam ko khoob jaanta hoon jab yeh aayat Rasoolullah (ﷺ) par naazil hui; yeh Juma ka din tha aur Aap (ﷺ) Arafat ke maidaan mein khade the! (Aur hamare liye woh din waqayi Eid ka din hai).\"</li></ul>",
    englishText: "<p>Narrated Tariq bin Shihab: A Jewish man remarked to Umar bin Al-Khattab (رضي الله عنه):</p><ul><li><strong>The Jewish man said:</strong> \"O Commander of the Faithful! There is a verse in your scripture which, had it been revealed to us, we would have celebrated that day as an annual festival (Eid)!\"</li><li><strong>Umar asked:</strong> \"Which verse?\" He quoted: 'This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as your religion' (Quran 5:3).</li><li><strong>Umar (رضي الله عنه) responded:</strong> \"By Allah! I know the exact day and location where this verse was revealed to Allah's Messenger (ﷺ); it was on a Friday, while he was standing in the plain of Arafat! (And that day is indeed doubly an Eid for us).\"</li></ul>",
    summaryMessage: "Deen-e-Islam kamil aur mukammal ho chuka hai; naimat-e-Islam par Allah ka shukr ada karna har momin par wajib hai.",
    summaryMessageEnglish: "Islam is the finalized, perfected religion of Allah; expressing continuous gratitude for this divine favor is an everlasting duty."
  },
  // 430
  {
    id: 430,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Hajjatul Wida mein mukhtalif sahaba ne mukhtalif tareeqon se ahram baandha:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Hum mein se baaz ne sirf Umrah ka ahram baandha, baaz ne sirf Hajj ka, aur baaz ne Hajj aur Umrah dono ka jama ahram baandha. Rasoolullah (ﷺ) ne Hajj ka ahram baandha tha. Pas jinhone Hajj ya qurbani ka ahram baandha tha unka ahram qurbani ke din tak baaqi raha, aur jinke paas janwar na tha unhone Umrah karke ahram khol diya.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضI الله عنها): During the Farewell Pilgrimage, companions assumed varying forms of Ihram:</p><ul><li><strong>Aisha stated:</strong> \"Some of us assumed Ihram for Umrah, some for Hajj alone, and others combined both Hajj and Umrah. Allah's Messenger (ﷺ) assumed Ihram for Hajj with sacrificial animals. Those who had animals maintained Ihram until the Day of Sacrifice, while those without cattle completed Umrah and exited Ihram.\"</li></ul>",
    summaryMessage: "Hajj ki tehreek mein shariat ne halaat ke mutabiq tanoo (variety) aur aasaani rakhi hai.",
    summaryMessageEnglish: "Islamic jurisprudence accommodates diverse circumstances through multiple validated forms of pilgrimage."
  },
  // 431
  {
    id: 431,
    narrator: "Hazrat Sa'd bin Abi Waqqas (رضي الله عنه)",
    narratorEnglish: "Narrated Sa'd bin Abi Waqqas (رضي الله عنه)",
    text: "<p>Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) riwayat karte hain ke Hajjatul Wida ke saal Makkah mein main shadeed bimaar ho gaya aur maut ke qareeb pahuonch gaya:</p><ul><li><strong>Rasoolullah (ﷺ) meri ayadat ke liye tashreef laaye toh maine arz kiya:</strong> \"Ya Rasoolullah! Mera maal bohat hai aur meri sirf ek beti waris hai, kya main apne do-tihayi (2/3) maal ki wasiyyat sadqa karne ki kar doon?\" Aap (ﷺ) ne farmaya: \"Nahi.\" Maine pucha: \"Aadha maal?\" Aap (ﷺ) ne farmaya: \"Nahi.\"</li><li><strong>Maine pucha:</strong> \"Ek-tihayi (1/3)?\" Rasoolullah (ﷺ) ne farmaya: \"Haan ek-tihayi, aur ek-tihayi bhi bohat hai! Tum apne warison ko maaldar chhod kar jao yeh isse behtar hai ke unhein mohtaaj chhod jao aur woh logon ke aage haath phailate phirein! Aur jo kuch bhi tum Allah ki raza ke liye kharch karte ho uska ajar milta hai, yahan tak ke us luqme ka bhi jo tum apni biwi ke munh mein daalte ho!\"</li><li><strong>Aap (ﷺ) ne dua farmayi:</strong> \"Aye Allah! Sa'd ko shifa ata farma aur uski hijrat ko poora farma!\" Chunanche Hazrat Sa'd shifa pa gaye aur unhone saalon tak azeem islami fatah ki khidmat anjaam di.</li></ul>",
    englishText: "<p>Narrated Sa'd bin Abi Waqqas (رضي الله عنه): During the year of the Farewell Pilgrimage, I fell critically ill in Mecca nearing death:</p><ul><li><strong>Allah's Messenger (ﷺ) visited me, so I said:</strong> \"O Messenger of Allah! I possess substantial wealth and have only one daughter as my heir; may I bequeath two-thirds of my estate in charity?\" He replied: \"No.\" I asked: \"Half?\" He replied: \"No.\"</li><li><strong>I asked:</strong> \"One-third?\" Allah's Messenger (ﷺ) said: \"One-third, and one-third is still substantial! Leaving your heirs wealthy is far better than leaving them destitute, begging from people! Whatever you spend seeking Allah's pleasure will be rewarded, even the morsel of food you place into your wife's mouth!\"</li><li><strong>He then prayed:</strong> \"O Allah! Grant healing to Sa'd and complete his Hijrah!\" Consequently, Sa'd recovered and lived for decades leading monumental Islamic triumphs.</li></ul>",
    summaryMessage: "Wasiyyat mein ek-tihayi (1/3) se zyada ki ijazat nahi taake warison ka haq na maara jaye; ahl-o-ayaal par kharch karna bhi baais-e-ajar hai.",
    summaryMessageEnglish: "Testamentary bequests cannot exceed one-third to protect heirs' rights; spending generously on one's family earns divine reward."
  },
  // 432
  {
    id: 432,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Umar ne bataya:</strong> \"Hajjatul Wida ke din Rasoolullah (ﷺ) ne apna sar-e-mubarak mundwaya (halaq karwaya).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما):</p><ul><li><strong>Ibn Umar related:</strong> \"On the day of the Farewell Pilgrimage, Allah's Messenger (ﷺ) had his blessed head shaved completely.\"</li></ul>",
    summaryMessage: "Hajj aur Umrah mein sar mundwana (halaq) afzal tareen sunnat hai.",
    summaryMessageEnglish: "Shaving the head completely (Halaq) constitutes the most rewarded prophetic sunnah in pilgrimage."
  },
  // 433
  {
    id: 433,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"Hajjatul Wida ke din Rasoolullah (ﷺ) aur baaz sahaba ne apne sar mundwaye (halaq karwaya) aur baaz sahaba ne baal chhotey karwaye (taqseer kiya). Nabi Kareem (ﷺ) ne sar mundwane walon ke liye teen martaba rahamat ki dua farmayi aur chhotey karwane walon ke liye chouthi martaba dua farmayi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما):</p><ul><li><strong>Ibn Umar said:</strong> \"During the Farewell Pilgrimage, the Prophet (ﷺ) and some companions shaved their heads (Halaq) while other companions clipped their hair short (Taqsir). Allah's Messenger (ﷺ) supplicated thrice for mercy upon those who shaved, and on the fourth time for those who clipped.\"</li></ul>",
    summaryMessage: "Sar mundwane wale ko teen darja zyada dua-e-Nabawi naseeb hoti hai, jabke baal chhotey karwana bhi jaa'iz hai.",
    summaryMessageEnglish: "Those who shave their heads receive triple prophetic supplications for mercy, though clipping hair remains valid."
  },
  // 434
  {
    id: 434,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Main Hajjatul Wida ke mauqe par gadhay par sawaar hokar Mina aaya jabke Rasoolullah (ﷺ) logon ko namaz padha rahe the. Mera gadha namaziyon ki saf ke saamne se guzra. Main utra aur gadhe ko charne ke liye chhod kar saf mein dakhil ho gaya, aur kisi ne bhi mujh par koi aitraz nahi kiya (kyunki Imam ka sutra sabke liye kafi hota hai).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas said:</strong> \"During the Farewell Hajj, I arrived at Mina riding a female donkey while Allah's Messenger (ﷺ) was leading the congregation in prayer. The donkey passed in front of part of the praying rows. I dismounted, turned the beast loose to graze, and joined the row, and no one objected to my action (as the Imam's sutrah suffices for all followers).\"</li></ul>",
    summaryMessage: "Bama'at namaz mein Imam ka sutra muktadiyon ke liye kafi hota hai; safon ke aage se janwar ya aadmi ke guzarne se namaz batil nahi hoti.",
    summaryMessageEnglish: "The Imam's barrier (sutrah) serves for the entire congregation; passing before secondary rows does not invalidate congregational prayer."
  },
  // 435
  {
    id: 435,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa riwayat karte hain ke Hazrat Usama bin Zaid (رضي الله عنهما) se pucha gaya:</p><ul><li><strong>Sawal kiya gaya:</strong> \"Hajj ke dauran Rasoolullah (ﷺ) ki sawari ki raftaar kaisi thi?\"</li><li><strong>Hazrat Usama ne farmaya:</strong> \"Aap (ﷺ) ki raftaar 'Anaq' (darmiyani aur aasaani wali) hoti thi, lekin jab khula maidan aata toh Aap (ﷺ) thodi tezi 'Nass' ikhtiyar farmate the.\"</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair: Usama bin Zaid (رضي الله عنهما) was questioned:</p><ul><li><strong>He was asked:</strong> \"What was the pace of Allah's Messenger (ﷺ) during the pilgrimage?\"</li><li><strong>Usama answered:</strong> \"His pace was moderate and smooth ('Anaq'), but when he reached an open expanse, he would accelerate ('Nass').\"</li></ul>",
    summaryMessage: "Safar aur haj ke dauran aam logon ka khayal rakhna aur ittehaad-o-waqar se chalna sunnat hai.",
    summaryMessageEnglish: "Maintaining a considerate, composed pace during travel and pilgrimage reflects thoughtful prophetic conduct."
  },
  // 436
  {
    id: 436,
    narrator: "Hazrat Abu Ayyub Al-Ansari (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Ayyub Al-Ansari (رضي الله عنه)",
    text: "<p>Hazrat Abu Ayyub Al-Ansari (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Abu Ayyub ne farmaya:</strong> \"Hajjatul Wida ke safar mein maine Muzdalifah ke maqam par Rasoolullah (ﷺ) ke humrah Maghrib aur Isha ki namazein jama karke (jama ta'kheer) adaa keen.\"</li></ul>",
    englishText: "<p>Narrated Abu Ayyub Al-Ansari (رضي الله عنه):</p><ul><li><strong>Abu Ayyub related:</strong> \"During the Farewell Pilgrimage, I offered the Maghrib and Isha prayers combined together at Muzdalifah in the company of Allah's Messenger (ﷺ).\"</li></ul>",
    summaryMessage: "Muzdalifah mein Maghrib aur Isha ko Isha ke waqt mein jama karke padhna sunnat-e-muakkadah hai.",
    summaryMessageEnglish: "Combining Maghrib and Isha prayers at Muzdalifah during the time of Isha is an established prophetic mandate."
  },
  // 437
  {
    id: 437,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Musa Al-Ash'ari (رضي الله عنه)",
    text: "<p>Hazrat Abu Musa Al-Ash'ari (رضI الله عنه) riwayat karte hain ke meri qoum ke sahaba ne mujhe Ghazwa-e-Tabuk (Jaysh al-Usrah) ke dauran sawari maangne ke liye Rasoolullah (ﷺ) ke paas bheja:</p><ul><li><strong>Hazrat Abu Musa ne arz kiya:</strong> \"Ya Nabi-Allah! Mere sathiyon ne sawari ke liye bheja hai.\" Nabi Kareem (ﷺ) ne (tang-dasti ki wajah se) farmaya: \"Khuda ki qasam main tumhein sawari nahi de sakta!\" Main ghamgeen hokar lauta.</li><li><strong>Thodi dair baad Hazrat Bilal ne bulaya:</strong> Nabi Kareem (ﷺ) ne farmaya: \"Yeh cheh (6) oonth le jao jo Allah ne Saad bin Ubadah ke zariye bheje hain!\" Maine kaha main akele nahi jaunga taake log yeh na samjhein ke maine jhooti baat ki thi.</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Main jab koi qasam khaaon aur doosri baat behtar paon, toh behtar amal karta hoon aur qasam ka kaffara de deta hoon!\"</li></ul>",
    englishText: "<p>Narrated Abu Musa Al-Ash'ari (رضي الله عنه): My companions sent me to Allah's Messenger (ﷺ) seeking riding beasts during the arduous campaign of Tabuk (Army of Hardship):</p><ul><li><strong>Abu Musa requested:</strong> \"O Prophet of Allah! My companions sent me to request mounts.\" Under strained circumstances, the Prophet (ﷺ) exclaimed: \"By Allah, I have no mounts for you!\" I returned brokenhearted.</li><li><strong>Shortly after, Bilal summoned me back:</strong> The Prophet (ﷺ) said: \"Take these six fine camels sent by Allah!\" I asked a companion to accompany me so none would doubt my earlier report.</li><li><strong>Allah's Messenger (ﷺ) explained:</strong> \"Whenever I swear an oath and perceive a better course, I adopt the superior deed and expiate my oath!\"</li></ul>",
    summaryMessage: "Qasam tod kar bhalai ka kaam karna aur kaffara ada karna shariat ka khoobsurat usool hai.",
    summaryMessageEnglish: "Adopting the superior righteous action and expiating a restrictive oath embodies divine benevolence and flexibility."
  },
  // 438
  {
    id: 438,
    narrator: "Hazrat Sa'd bin Abi Waqqas (رضي الله عنه)",
    narratorEnglish: "Narrated Sa'd bin Abi Waqqas (رضي الله عنه)",
    text: "<p>Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) jab Ghazwa-e-Tabuk ke liye rawana hue toh unhone Hazrat Ali (رضي الله عنه) ko Madinah mein apna naayab muqarrar farmaya:</p><ul><li><strong>Hazrat Ali ne arz kiya:</strong> \"Ya Rasoolullah! Kya aap mujhe auraton aur bacchon ke darmiyan peeche chhod kar ja rahe hain?\"</li><li><strong>Rasoolullah (ﷺ) ne azeem tareen fazilat bayaan farmayi:</strong> \"Kya tum is baat par raazi nahi ho ke tum mere liye waise hi ho jaise Haroon (عليه السلام) Moosa (عليه السلام) ke liye the? Siwaye iske ke mere baad koi nabi nahi hai!\"</li></ul>",
    englishText: "<p>Narrated Sa'd bin Abi Waqqas (رضي الله عنه): When Allah's Messenger (ﷺ) marched out for Tabuk, he appointed Ali (رضي الله عنه) as his deputy over Medina:</p><ul><li><strong>Ali asked with longing to join the battle:</strong> \"O Messenger of Allah! Do you leave me behind among the women and children?\"</li><li><strong>Allah's Messenger (ﷺ) pronounced the renowned declaration:</strong> \"Are you not well pleased that you stand to me in the same station as Aaron stood to Moses, except that there is no prophet after me?\"</li></ul>",
    summaryMessage: "Hazrat Ali (رضي الله عنه) ka martaba Hazrat Haroon (عليه السلام) jaisa muqarrar hua, aur sath hi Khatm-e-Nabuwwat ka qata'ee faisla bayan hua.",
    summaryMessageEnglish: "Ali's distinguished stature was affirmed akin to Aaron's deputy-ship, alongside the definitive finality of Prophet Muhammad's prophethood."
  },
  // 439
  {
    id: 439,
    narrator: "Hazrat Safwan bin Ya'la apne walid Ya'la bin Umayya (رضي الله عنه) se",
    narratorEnglish: "Narrated Safwan from his father Ya'la bin Umayya (رضي الله عنه)",
    text: "<p>Hazrat Ya'la bin Umayya (رضي الله عنه) riwayat karte hain ke maine Ghazwa-e-Tabuk (Jaysh al-Usrah) mein shirkat ki aur yeh mera sabse behtareen amal hai:</p><ul><li><strong>Mera ek mazdoor doosre aadmi se lada:</strong> Ek ne doosre ka haath daant se kaat liya, toh kaate jane wale ne apna haath zor se kheencha jisse kaatne wale ka agla daant toot kar gir gaya. Woh faryad le kar Rasoolullah (ﷺ) ke paas aaya.</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kya woh apna haath tere munh mein chhod deta taake tu usey nar-oont ki tarah chabata rahe? Tere daant ka koi badla ya diyyat nahi hai!\"</li></ul>",
    englishText: "<p>Narrated Safwan from his father Ya'la bin Umayya (رضI الله عنه): I participated in Tabuk (Army of Hardship), which was my finest deed:</p><ul><li><strong>A hired hand of mine brawled with another man:</strong> One bit the other's hand, so the victim yanked his hand away, dislodging the biter's front tooth. The biter came appealing to the Prophet (ﷺ) for compensation.</li><li><strong>Allah's Messenger (ﷺ) dismissed his claim, saying:</strong> \"Would he leave his hand in your mouth so you could gnaw on it like a stallion? There is no compensation (Diyyah) for your lost tooth!\"</li></ul>",
    summaryMessage: "Zulm aur dushmanana hamle ke difa mein agar hamla-awar ko nuqsaan pahuonche toh uska koi tawaan nahi hota.",
    summaryMessageEnglish: "Injuries sustained by an aggressor while lawfully defending oneself incur no legal liability or financial indemnity."
  },
  // 440
  {
    id: 440,
    narrator: "Hazrat Abdullah bin Ka'b apne walid Hazrat Ka'b bin Malik (رضي الله عنه) se",
    narratorEnglish: "Narrated Abdullah bin Ka'b from his father Ka'b bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Ka'b bin Malik (رضي الله عنه) riwayat karte hain ke Ghazwa-e-Tabuk mein piche reh jane ka waqia azeem aazmaish tha:</p><ul><li><strong>Hazrat Ka'b ne bayaan kiya:</strong> \"Maine Ghazwa-e-Badr ke siwa Rasoolullah (ﷺ) ke kisi ghazwe mein peechhe rehna pasand nahi kiya tha. Tabuk ke mauqe par mere paas do sawariyan theen aur main maali aitbaar se intehayi khushhal tha. Garmi sakht thi, safar lamba tha aur dushman (Roomi) taqatwar the. Main roz sochna tha ke kal nikal padunga magar tayaari mein susti hoti gayi yahan tak ke lashkar nikal gaya.\"</li><li><strong>Ka'b ne farmaya:</strong> \"Jab Madinah mein maine dekha toh ya toh munafiq bache the ya mazoor log! Wapsi par Nabi Kareem (ﷺ) ne farmaya: 'Tumhein kis cheez ne roka?' Maine sach sach arz kiya: 'Ya Rasoolullah! Khuda ki qasam agar main kisi dunya-daar ke paas hota toh jhoota bahaana bana kar nikal jata, magar main jaanta hoon ke sach bolne par hi Allah Ta'ala nijaat dega, mere paas koi uzr nahi tha!' Nabi (ﷺ) ne farmaya: 'Is shakhs ne sach kaha, jao yahan tak ke Allah tumhara faisla farmaye!'\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Ka'b from his father Ka'b bin Malik (رضي الله عنه): Recounting his trial during the expedition of Tabuk:</p><ul><li><strong>Ka'b recounted:</strong> \"I never lagged behind Allah's Messenger (ﷺ) in any battle except Badr. At Tabuk, I possessed two mounts and unprecedented affluence. The season was blistering, the route arduous, and the Roman adversaries formidable. I procrastinated daily saying 'I will prepare tomorrow,' until the army had advanced far ahead.\"</li><li><strong>Ka'b continued:</strong> \"Looking around Medina, I saw only confirmed hypocrites or excused invalids! Upon the Prophet's return, he asked: 'What held you back?' I resolved to tell the utter truth: 'By Allah, were I before a worldly sovereign, I could invent excuses, but I know Allah's pleasure lies only in truth; I had no excuse!' The Prophet (ﷺ) remarked: 'As for this man, he has spoken truthfully; depart until Allah issues His decree!'\"</li></ul>",
    summaryMessage: "Har haal mein sach bolna momin ki shaan hai; sachhai aazmaish zaroor lati hai magar aakhir-kaar azeem maghfirat ka sabab banti hai.",
    summaryMessageEnglish: "Absolute truthfulness anchors true faith; candor may bring temporary ordeal but ultimately yields divine forgiveness."
  },
  // 441
  {
    id: 441,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهma) riwayat karte hain ke Ghazwa-e-Tabuk ke safar mein jab Nabi Kareem (ﷺ) Al-Hijr (Qoum-e-Samood ke khandar) ke paas se guzre:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Un logon ki bastiyon mein jinhone apni jaanon par zulm kiya tha roote hue dakhil hona, aur agar rona na aaye toh dakhil na hona, taake kahin tum par bhi wahi azaab na aa jaye jo un par naazil hua tha!\" Aur Aap (ﷺ) ne apni chadar se chehra dhaanp kar tezi se wahan se guzre.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): When Allah's Messenger (ﷺ) passed by Al-Hijr (the ruins of the destroyed people of Thamud) en route to Tabuk:</p><ul><li><strong>Allah's Messenger (ﷺ) cautioned:</strong> \"Do not enter upon the dwellings of those who wronged themselves unless you enter weeping; and if you weep not, do not enter, lest there befall you the identical punishment that afflicted them!\" He veiled his face with his cloak and hurried his mount through the valley.</li></ul>",
    summaryMessage: "Azaab-e-Ilahi ke maqaamat se ibrat haasil karni chahiye aur khauf-e-Khuda ke saath guzar jana chahiye.",
    summaryMessageEnglish: "Visiting sites of ancient divine chastisement requires solemn reflection, fear of Allah, and tearful reverence."
  },
  // 442
  {
    id: 442,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Rasoolullah (ﷺ) ne Al-Hijr par sahaba se farmaya:</strong> \"In saza-yafta logon ke maqamat par rone ki kefiyat mein dakhil ho, kahin aisa na ho ke tum par bhi unki jaisi aafat aa pade!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما) via another chain:</p><ul><li><strong>Allah's Messenger (ﷺ) stated to the companions at Al-Hijr:</strong> \"Do not enter upon these chastised people except in a state of weeping, lest the same calamity as befell them should strike you!\"</li></ul>",
    summaryMessage: "Ghairon ki halakat se ibrat lena aur aafiat ki dua maangna momin ka tareeqa hai.",
    summaryMessageEnglish: "Taking admonition from the ruins of perished transgressors and imploring divine safety is the way of the believers."
  },
  // 443
  {
    id: 443,
    narrator: "Hazrat Urwa bin Al-Mughira apne walid Hazrat Al-Mughira bin Shu'ba (رضي الله عنه) se",
    narratorEnglish: "Narrated Urwa from his father Al-Mughira bin Shu'ba (رضي الله عنه)",
    text: "<p>Hazrat Mughira bin Shu'ba (رضي الله عنه) riwayat karte hain ke Ghazwa-e-Tabuk ke dauran Nabi Kareem (ﷺ) qaza-e-haajat ke liye tashreef le gaye:</p><ul><li><strong>Hazrat Mughira ne farmaya:</strong> \"Main paani ka bartan lekar khidmat mein haazir hua aur Aap (ﷺ) ke wudu ke liye paani ulaida. Aap (ﷺ) ne chehra aur dono baazu dhoye. Jab main chamde ke mozey (khuffayn) utaarne laga toh Nabi Kareem (ﷺ) ne farmaya: 'Inhein rehne do, kyunki maine inhein paaki ki halat mein pehna tha!' Phir Aap (ﷺ) ne un par masah farmaya.\"</li></ul>",
    englishText: "<p>Narrated Urwa from his father Al-Mughira bin Shu'ba (رضي الله عنه): During the expedition of Tabuk, the Prophet (ﷺ) went to answer the call of nature:</p><ul><li><strong>Al-Mughira recounted:</strong> \"I brought a vessel of water and poured for his ablution. He washed his face and forearms. When I bent down to remove his leather socks (khuffayn), Allah's Messenger (ﷺ) bade me: 'Leave them, for I put them on while in a state of ritual purity!' And he wiped over them.\"</li></ul>",
    summaryMessage: "Taharat ki halat mein pehne gaye chamde ke mozon (Khuffayn) par masah karna sunnat-e-Nabawi ki azeem aasaani hai.",
    summaryMessageEnglish: "Wiping over leather socks (Khuffayn) put on in ritual purity is an authentic Sunnah providing great ease."
  },
  // 444
  {
    id: 444,
    narrator: "Hazrat Abu Humaid As-Sa'idi (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Humaid As-Sa'idi (رضي الله عنه)",
    text: "<p>Hazrat Abu Humaid (رضي الله عنه) riwayat karte hain ke hum Ghazwa-e-Tabuk se Rasoolullah (ﷺ) ke humrah wapas laute:</p><ul><li><strong>Jab Madinah Munawwarah par nazar padi toh Aap (ﷺ) ne farmaya:</strong> \"Yeh Taabah (pakeeza shehar) hai, aur yeh Uhud ka pahaad hai jo humse mohabbat karta hai aur hum isse mohabbat karte hain!\"</li></ul>",
    englishText: "<p>Narrated Abu Humaid As-Sa'idi (رضي الله عنه): We returned from the expedition of Tabuk with Allah's Messenger (ﷺ):</p><ul><li><strong>When Medina came into sight, the Prophet (ﷺ) exclaimed:</strong> \"This is Taabah (the pleasant city), and this is the mountain of Uhud—it loves us and we love it!\"</li></ul>",
    summaryMessage: "Madinah Tayyibah aur Pahaad-e-Uhud se mohabbat imaan aur sunnat ka hissa hai.",
    summaryMessageEnglish: "Cherishing the blessed city of Medina and Mount Uhud is a profound manifestation of prophetic love."
  },
  // 445
  {
    id: 445,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Ghazwa-e-Tabuk se wapsi par jab Nabi Kareem (ﷺ) Madinah ke qareeb pahuonche toh farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Madinah mein kuch log aise hain ke tumne jo bhi rasta tay kiya aur jis ghaati ko bhi paar kiya, woh sawab mein barabar tumhare shareek the; unhein uzr aur bimaari ne rok rakha tha!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): Upon approaching Medina on the return from Tabuk, Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"In Medina there are people who were with you all along: you traversed no path nor crossed any valley except that they shared the reward with you; genuine illness and legitimate disability alone detained them!\"</li></ul>",
    summaryMessage: "Niyat ki sachhai aisi azeem cheez hai ke ghar baithe majboor shakhs ko bhi maidaan-e-jihad ka ajar mil jata hai.",
    summaryMessageEnglish: "Sincerity of intention allows a person detained by legitimate affliction to share fully in the reward of active striving."
  },
  // 446
  {
    id: 446,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Rasoolullah (ﷺ) ne Hazrat Abdullah bin Huzafa As-Sahmi (رضي الله عنه) ke zariye Khusro (Kisra Shahenshah-e-Fars) ko dawat-e-Islam ka khat bheja:</p><ul><li><strong>Kisra ne khat padh kar phad dala:</strong> Jab Rasoolullah (ﷺ) ko khabar mili toh Aap (ﷺ) ne bad-dua farmayi: \"Aye Allah! Uski saltanat ko reza-reza (tukde-tukde) kar de!\" Chunanche Iran ki sadiyon purani saltanat bilkul paash-paash ho gayi.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Allah's Messenger (ﷺ) dispatched a letter summoning Khosrau (Chosroes of Persia) to Islam via Abdullah bin Hudhafa As-Sahmi:</p><ul><li><strong>Khosrau arrogantly tore the prophetic epistle into pieces:</strong> When informed, Allah's Messenger (ﷺ) supplicated: \"O Allah! Tear his kingdom into utter pieces!\" Consequently, the Persian empire was completely shattered into pieces.</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ke naam aur khatam-e-risalat ki tauheen karne wale takabbur-pasand hukmaran zillat-amez maut marte hain.",
    summaryMessageEnglish: "Arrogant tyrants who disrespect the message of the Prophet (ﷺ) suffer inevitable ruin and collapse."
  },
  // 447
  {
    id: 447,
    narrator: "Hazrat Abu Bakra (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Bakra (رضI الله عنه)",
    text: "<p>Hazrat Abu Bakra (رضي الله عنه) riwayat karte hain ke Jang-e-Jamal ke dino mein Allah ne mujhe Rasoolullah (ﷺ) ke ek farman se mehfooz rakha:</p><ul><li><strong>Hazrat Abu Bakra ne farmaya:</strong> \"Jab Rasoolullah (ﷺ) ko khabar mili ke Ahle-Fars ne Kisra ki beti (Buran) ko apna baadshah bana liya hai, toh Aap (ﷺ) ne farmaya: 'Woh qoum kabhi falah (kamiyabi) nahi paa sakti jisne apne maamlaat ki hukmrani kisi aurat ke supurd kar di ho!'\"</li></ul>",
    englishText: "<p>Narrated Abu Bakra (رضي الله عنه): During the turmoil of the Battle of the Camel, Allah benefited me through a statement I heard from the Prophet (ﷺ):</p><ul><li><strong>Abu Bakra recounted:</strong> \"When Allah's Messenger (ﷺ) was informed that the Persians had crowned the daughter of Khosrau as their empress, he declared: 'Never shall a nation prosper that entrusts its governance to a woman!'\"</li></ul>",
    summaryMessage: "Aamla-e-mumlikat aur sarbarahi ki zimmedariyon ke liye shariat ke rehnuma usoolon par chalna zaroori hai.",
    summaryMessageEnglish: "Adhering to divinely ordained principles regarding public leadership and state governance ensures societal prosperity."
  },
  // 448
  {
    id: 448,
    narrator: "Hazrat Sa'ib bin Yazid (رضي الله عنه)",
    narratorEnglish: "Narrated As-Sa'ib bin Yazid (رضي الله عنه)",
    text: "<p>Hazrat Sa'ib bin Yazid (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Sa'ib ne bayaan kiya:</strong> \"Mujhe achhi tarah yaad hai ke jab Rasoolullah (ﷺ) wapas tashreef la rahe the toh main bacchon ke saath 'Thaniyat-ul-Wada' tak Aap (ﷺ) ke istaqbaal ke liye nikla tha.\"</li></ul>",
    englishText: "<p>Narrated As-Sa'ib bin Yazid (رضي الله عنه):</p><ul><li><strong>As-Sa'ib recounted:</strong> \"I remember well going out with other boys to Thaniyat-ul-Wada' to warmly welcome the arrival of Allah's Messenger (ﷺ).\"</li></ul>",
    summaryMessage: "Safar se wapas aane par Nabi Kareem (ﷺ) ka walhana istaqbaal karna Madinah ke ahl-e-iman ka shiaar tha.",
    summaryMessageEnglish: "Greeting the Prophet (ﷺ) upon his return from journeys was an eager, joyful tradition among the believers of Medina."
  },
  // 449
  {
    id: 449,
    narrator: "Hazrat Sa'ib bin Yazid (رضي الله عنه)",
    narratorEnglish: "Narrated As-Sa'ib bin Yazid (رضي الله عنه)",
    text: "<p>Hazrat Sa'ib bin Yazid (رضي الله عنه) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Sa'ib ne farmaya:</strong> \"Mujhe yaad hai ke jab Nabi Kareem (ﷺ) Ghazwa-e-Tabuk se wapas laute toh main bacchon ke saath Thaniyat-ul-Wada' tak unke istaqbaal ke liye gaya tha.\"</li></ul>",
    englishText: "<p>Narrated As-Sa'ib bin Yazid (رضي الله عنه) via another chain:</p><ul><li><strong>As-Sa'ib said:</strong> \"I vividly recall going out with the children to Thaniyat-ul-Wada' to receive the Prophet (ﷺ) upon his return from the expedition of Tabuk.\"</li></ul>",
    summaryMessage: "Tabuk ke azeem kamiyabi ke baad Rasoolullah (ﷺ) ka pur-shauq istaqbaal Madinah ke bachon aur bazurgon ne kiya.",
    summaryMessageEnglish: "The triumphant return of Allah's Messenger (ﷺ) from Tabuk was celebrated enthusiastically across generations in Medina."
  },
  // 450
  {
    id: 450,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Nabi Kareem (ﷺ) apne maraz-e-wisaal mein farmaya karte the:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Aisha! Main Khaybar ke us zehar-aaloode gosht ki takleef hamesha mehsoos karta raha, aur is waqt mujhe lag raha hai ke meri rag-e-jaan (aorta) us zehar ke asar se kat rahi hai!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): During his mortal illness, the Prophet (ﷺ) used to say:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"O Aisha! I continued to feel the lingering pain of the poisoned morsel I ate at Khaybar, and right now I feel as if my aorta is being severed by that poison!\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ko shahaadat ka azeem tareen darja naseeb hua ke zehar ke asar se unka wisaal mubarak hua.",
    summaryMessageEnglish: "Allah blessed His Messenger (ﷺ) with the sublime crown of martyrdom through the lingering effects of that poison."
  }
];

const fileContent = `// Part 9: Hadiths 401-450 for Book 64: Military Expeditions (Kitab al-Maghazi)
export const b64DataPart9 = ${JSON.stringify(part9Data, null, 2)};
`;

fs.writeFileSync('scripts/b64-data-part9.mjs', fileContent);
console.log(`Successfully generated scripts/b64-data-part9.mjs with ${part9Data.length} hadiths.`);

