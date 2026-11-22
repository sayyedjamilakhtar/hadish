import fs from 'fs';

const allHadiths = JSON.parse(fs.readFileSync('scratch/b3_all_src.json', 'utf8'));

// Part 1: Hadiths 1 to 40
const part1Data = {};

// Helper to sanitize
const h = (id) => allHadiths.find(x => x.id === id);

// Definition of 1 to 40
const p1Definitions = [
  {
    id: 1,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Haiz Mein Izaar Ka Hukm", text: "Hum azwaaj-e-mutahharat mein se jab kisi ko haiz (mahinaari) aati, toh Rasoolullah (ﷺ) use izaar (tehband/chadar) baandhne ka hukm farmate." },
      { label: "Pakeezah Mubasharat", text: "Uske baad Rasoolullah (ﷺ) uske sath bistar par lette aur mubasharat farmate (yani baghair jima ke unsiyat o shafqat ka izhar farmate)." }
    ],
    englishBullets: [
      { label: "Instruction for Waist-Wrapper", text: "Whenever any one of us (the wives of the Prophet) menstruated, the Messenger of Allah (ﷺ) would instruct her to tie an izar (waist-wrapper) around her waist." },
      { label: "Permissible Affection", text: "Then he would embrace her and lie beside her with affectionate physical contact above the garment." }
    ],
    summaryHinglish: "Haiz ki halat mein aurat napak ya achhoot nahi hoti; shohar ke liye tehband ke upar se unsiyat o mubasharat karna bilkul jaiz hai, sirf jima (intercourse) se parhez lazim hai.",
    summaryEnglish: "A menstruating woman is not physically impure; physical affection above the waist-wrapper is fully permissible, with sexual intercourse alone being strictly prohibited."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Khoon Ki Shiddat Ke Ayyam", text: "Hum mein se kisi ko jab haiz aata aur khoon ka bahao zyada hota, toh Rasoolullah (ﷺ) izaar baandhne ka irshad farmate aur phir mubasharat farmate the." },
      { label: "Nafs Par Zabt", text: "Sayyidatuna Aisha (رضي الله عنها) ne farmaya: Tum mein se kaun hai jo apne nafs aur khwahishat par itna kaamil qabu rakhta ho jitna Rasoolullah (ﷺ) apne nafs par zabt rakhte the!" }
    ],
    englishBullets: [
      { label: "Peak of Menstrual Flow", text: "When anyone among us menstruated during the heavy flow, the Messenger of Allah (ﷺ) would order her to tie her waist-wrapper firmly and would then embrace her." },
      { label: "Self-Restraint", text: "Aisha remarked: 'And which of you has such complete mastery over his desires as the Messenger of Allah (ﷺ) had over his?'" }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) ka uswah yeh sikhata hai ke insaan ko apni khwahishat par mukammal zabt hona chahiye taake shariat ki hudood qayam rahein.",
    summaryEnglish: "The Prophet (ﷺ) exemplified supreme emotional and physical self-control, teaching believers to maintain moral boundaries with tenderness and discipline."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Maimuna bint Al-Harith (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Izaar Ke Sath Mubasharat", text: "Rasoolullah (ﷺ) apni azwaaj se unke haiz ki halat mein izaar (chadar) ke upar se mubasharat aur pehlu-ba-pehlu letna pasand farmate the." },
      { label: "Shar'ee Hifazat", text: "Khoon ke muqaam ko tehband se dhank kar shohar ka apni biwi ko dilaasa dena aur qareeb rakhna sunnat-e-nabawi hai." }
    ],
    englishBullets: [
      { label: "Embrace Over the Wrapper", text: "The Messenger of Allah (ﷺ) would contact and embrace his wives over the waist-wrapper when they were menstruating." },
      { label: "Domestic Harmony", text: "Maintaining spousal closeness and comfort while observing legal garments is an authentic Prophetic tradition." }
    ],
    summaryHinglish: "Islam shohar aur biwi ke darmian rishtay ko har haal mein qareeb aur ba-izzat rakhta hai, mahinaari ke dauran bhi biwi ko alag-thalag nahi kiya jata.",
    summaryEnglish: "Islam elevates marital intimacy and compassion, affirming that menstruation must never become an occasion for emotional distance or neglect."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Sayyidina Kuraib (Ibn Abbas ke azaad kardah ghulam) se, Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Kuraib (freed slave of Ibn Abbas), from Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Namaz Na Padhne Ke Din", text: "Sayyidatuna Maimuna (رضي الله عنها) ne farmaya: Jab main haiz ki halat mein hoti aur namaz nahi padhti thi, tab bhi main Rasoolullah (ﷺ) ke sath unke bistar (musalle) par let ti thi." },
      { label: "Dono Ke Izaar Ka Ehkaam", text: "Hum dono izaar lapete hote the aur jab Aap (ﷺ) sajdah farmate toh Aapka kapda mujhse chhoo jata tha." }
    ],
    englishBullets: [
      { label: "Resting on the Prophet's Bed", text: "Maimuna narrated that while she was menstruating and not praying, she would still lie with the Messenger of Allah (ﷺ) on his mat." },
      { label: "Garment Contact During Prayer", text: "Both were covered with waist-wrappers, and whenever he prostrated in prayer, his garment would touch her." }
    ],
    summaryHinglish: "Namaz padhte waqt agar namazi ka kapda haiz wali aurat se chhoo jaye toh namaz bilkul sahi rehti hai kyunki aurat ka jism pak hota hai.",
    summaryEnglish: "The touch of a menstruating woman's garment or body during prayer does not invalidate the prayer, reaffirming inherent human ritual purity."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Umm Salama (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Umm Salama (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Chadar Se Nikalna", text: "Main Rasoolullah (ﷺ) ke sath ek roonedaar chadar (khameesa) mein leti hui thi ke mujhe achanak haiz shuru ho gaya, toh main chupke se sarak kar bahar nikal aayi." },
      { label: "Makhsoos Libaas Aur Bulawa", text: "Maine apne haiz ke makhsoos kapde pehan liye. Rasoolullah (ﷺ) ne farmaya: 'Kya tumhe haiz aa gaya?' Maine arz kiya: 'Jee haan.' Aap (ﷺ) ne mujhe wapas bulaya aur main usi chadar mein Aapke sath let gayi." }
    ],
    englishBullets: [
      { label: "Slipping Out of the Blanket", text: "While I was lying with the Messenger of Allah (ﷺ) under a woolen blanket, my menses began, so I quietly slipped away to change into my menstruation clothes." },
      { label: "Prophetic Call", text: "The Prophet (ﷺ) asked: 'Have you menstruated?' I said: 'Yes.' He called me back, and I lay with him again under the same blanket." }
    ],
    summaryHinglish: "Haiz ke dauran makhsoos kapde pehanna mustahab hai, aur biwi ka shohar ke sath ek hi bistar o chadar mein sona bila-shuba jaiz aur sunnat hai.",
    summaryEnglish: "Changing into designated clothes for menstruation is commendable, and sharing bedding and quilts with one's spouse remains entirely permissible."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "I'tikaf Mein Sar Qareeb Karna", text: "Rasoolullah (ﷺ) jab masjid mein I'tikaf farma rahe hote, toh apna sar mubarak (masjid se) mere hujre ki taraf jhuka dete aur main haiz ki halat mein hote hue Aapke baalon mein kanghi karti thi." },
      { label: "Insani Hajat Ke Siwa Ghar Na Aana", text: "Aap (ﷺ) I'tikaf ke dauran insani hajat (qazaye hajat) ke siwa ghar ke andar dakhil nahi hote the." }
    ],
    englishBullets: [
      { label: "Hair Combing During I'tikaf", text: "When the Messenger of Allah (ﷺ) was observing I'tikaf in the mosque, he would incline his head towards my chamber, and I would comb his hair while menstruating." },
      { label: "Staying in Mosque", text: "He did not enter the living quarters during I'tikaf except to attend to essential human bodily needs." }
    ],
    summaryHinglish: "Haiz wali aurat ke haath pak hain aur uska shohar ke baalon mein kanghi karna jaiz hai; I'tikaf mein baithe shakhs ka masjid se sar bahar nikalna I'tikaf ko nahi todta.",
    summaryEnglish: "A menstruating woman's hands are pure and she may groom her husband; protruding the head outside the mosque does not break I'tikaf."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Amra bint Abdur-Rahman se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Amra bint Abdur-Rahman, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "I'tikaf Mein Mareez Ki Khairiyat", text: "Sayyidatuna Aisha (رضي الله عنها) ne farmaya: Jab main I'tikaf mein hoti toh ghar mein sirf qazaye hajat ke liye aati, aur agar koi mareez hota toh chalte chalte baghair thehre uska haal daryaft kar leti." },
      { label: "Hujre Se Khidmat", text: "Rasoolullah (ﷺ) masjid se sar meri taraf nikaalte aur main haiza hote hue Aapka sar dho deti ya kanghi karti thi." }
    ],
    englishBullets: [
      { label: "Inquiring of the Sick", text: "Aisha stated: When observing I'tikaf, she would only enter the house for biological necessity, asking after any sick person in passing without stopping." },
      { label: "Washing the Head", text: "The Prophet (ﷺ) would lean his head out of the mosque into her room, and she would wash and comb his hair during her menses." }
    ],
    summaryHinglish: "I'tikaf ke aadaab mein yeh dars milta hai ke ibadat ka waqt zaya na kiya jaye, aur haiz ki halat mein aurat pakeezah tareeqe se khidmat anjaam de sakti hai.",
    summaryEnglish: "Preserving the sanctity and dedication of I'tikaf while demonstrating that a menstruating woman is ritually clean for domestic service."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sar Dhona", text: "Rasoolullah (ﷺ) I'tikaf ki halat mein masjid se apna sar mere hujre ki taraf badha dete aur main use dho deti thi." },
      { label: "Haid Ki Halat", text: "Yeh khidmat main us waqt anjaam deti thi jab main khud haiz ki halat mein hoti thi." }
    ],
    englishBullets: [
      { label: "Extending the Head", text: "The Messenger of Allah (ﷺ) would put out his head from the mosque into my room while observing I'tikaf, and I would wash it." },
      { label: "State of Menses", text: "She performed this affectionate duty while she was in a state of menstruation." }
    ],
    summaryHinglish: "Haiza aurat ke chhoone se ya uske paani daalne se paani napak nahi hota, uska wujood aur haath mukammal pak hain.",
    summaryEnglish: "A menstruating woman's touch does not contaminate water, verifying the intrinsic ritual cleanliness of believers."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Urwah ibn Az-Zubair se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Urwah ibn Az-Zubair, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Hujre Mein Rehte Hue Khidmat", text: "Rasoolullah (ﷺ) apna sar mubarak mere qareeb farmate jabke main apne hujre mein hoti aur Aap (ﷺ) masjid mein tashreef farma hote." },
      { label: "Baalon Mein Kanghi", text: "Main haiz ki halat mein hote hue Aapke mooy-e-mubarak mein kanghi kiya karti thi." }
    ],
    englishBullets: [
      { label: "Inclining the Head", text: "The Messenger of Allah (ﷺ) inclined his head towards me from the mosque into my room." },
      { label: "Combing While Menstruating", text: "I would comb his blessed hair even while I was menstruating." }
    ],
    summaryHinglish: "Masjid aur hujre ke darmiyan parda ya deewar hone ke bawajood sar nikalna aur khidmat lena I'tikaf ke manafi nahi hai.",
    summaryEnglish: "Physical grooming from across the mosque boundary does not invalidate I'tikaf nor violate spiritual purity."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Al-Aswad ibn Yazid se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Al-Aswad ibn Yazid, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sar Dhone Ka Bayan", text: "Sayyidatuna Aisha (رضي الله عنها) ne farmaya: Main haiz ke ayyam mein Rasoolullah (ﷺ) ka sar mubarak dho diya karti thi." }
    ],
    englishBullets: [
      { label: "Washing the Prophet's Head", text: "Aisha stated: 'I used to wash the head of the Messenger of Allah (ﷺ) while I was in a state of menstruation.'" }
    ],
    summaryHinglish: "Haiz ke dauran aurat ka shohar ke sar ko dhona aur uski khidmat karna sunnat-e-sahaba aur khair-ul-quroon ka tareeqa hai.",
    summaryEnglish: "A wife washing her husband's hair during her monthly period is firmly rooted in the pristine Sunnah of the Prophet (ﷺ)."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Masjid Se Khumrah Mangwana", text: "Rasoolullah (ﷺ) ne mujhse farmaya: 'Mujhe masjid se khumrah (namaz ki choti chatai) pakda do.' Maine arz kiya: 'Main toh haiz se hoon.'" },
      { label: "Nabi (ﷺ) Ka Farman", text: "Aap (ﷺ) ne farmaya: 'Tumhara haiz tumhare haath mein nahi hai (yani haath napak nahi hote).'" }
    ],
    englishBullets: [
      { label: "Request for Prayer Mat", text: "The Messenger of Allah (ﷺ) said to me: 'Hand me the khumrah (prayer mat) from the mosque.' I replied: 'I am menstruating.'" },
      { label: "Prophetic Clarification", text: "He said: 'Your menstruation is not in your hand (your hands are ritually pure).'" }
    ],
    summaryHinglish: "Haiz aurat ke jism ya haath ko napak nahi banata; woh masjid se cheez utha kar de sakti hai aur uska chhoona pak hai.",
    summaryEnglish: "Menstruation does not make a woman's hands impure; she may touch and pass clean objects and prayer mats without hesitation."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Thabit ibn Ubaid se, Qasim ibn Muhammad ke zariye, Umm-ul-Momineen Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Thabit ibn Ubaid, via Qasim ibn Muhammad, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Hukm-e-Rasool (ﷺ)", text: "Rasoolullah (ﷺ) ne mujhe masjid se chatai laane ka hukm diya, maine kaha main haiza hoon." },
      { label: "Wazahat", text: "Aap (ﷺ) ne wahi baat dohrayi ke haiz tumhare haath mein nahi hai, lihaza cheez pakadna jaiz hai." }
    ],
    englishBullets: [
      { label: "Repeated Command", text: "The Messenger of Allah (ﷺ) commanded me to fetch the mat from the mosque. When I mentioned my menses, he reiterated the same clarification." },
      { label: "Clarity on Purity", text: "He reaffirmed: 'Your menstruation is not in your hand.'" }
    ],
    summaryHinglish: "Shar'ee ahkaam ki wazahat baar baar farma kar Nabi (ﷺ) ne ummat se jahiliyat ke ghalat wahmon ko hamesha ke liye khatam kiya.",
    summaryEnglish: "The Prophet (ﷺ) repeatedly dispelled ancient superstitions, clarifying that natural bodily cycles carry no spiritual uncleanness in daily tasks."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masjid Se Kapda Mangna", text: "Rasoolullah (ﷺ) masjid mein the, Aap (ﷺ) ne farmaya: 'Aye Aisha! Mujhe woh kapda pakda do.' Unhone arz kiya: 'Main haiz ki halat mein hoon.'" },
      { label: "Nabi (ﷺ) Ka Irshad", text: "Aap (ﷺ) ne irshad farmaya: 'Tumhara haiz tumhare haath mein thodi hai!' Chunanche unhone kapda pesh kar diya." }
    ],
    englishBullets: [
      { label: "Passing the Garment", text: "While the Messenger of Allah (ﷺ) was in the mosque, he called: 'O Aisha, hand me that garment.' She said: 'I am menstruating.'" },
      { label: "Handing Over Purely", text: "He said: 'Your menstruation is not in your hand!' So she handed it to him." }
    ],
    summaryHinglish: "Abu Hurairah (رضي الله عنه) ki yeh riwayat sabit karti hai ke haiz wali aurat se kapda ya saaman lena sunnat-e-nabawi ke ain mutabiq hai.",
    summaryEnglish: "Receiving garments and articles from a menstruating woman is an authentic Sunnah, firmly established across multiple Companions' testimonies."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ek Hi Bartan Se Peena", text: "Main haiz ki halat mein bartan se paani ya doodh peeti, phir wahi bartan Rasoolullah (ﷺ) ko deti toh Aap (ﷺ) apna munh mubarak theek usi jagah rakhte jahan se maine piya tha." },
      { label: "Haddi Ka Gosht Khana", text: "Main haddi se gosht nochti aur Aap (ﷺ) ko deti, toh Aap (ﷺ) apna munh usi muqaam par rakh kar tanawul farmate jahan mere hont lage the." }
    ],
    englishBullets: [
      { label: "Drinking from the Same Vessel", text: "I would drink while menstruating and hand the vessel to the Prophet (ﷺ); he would place his mouth directly over the place where my lips had touched." },
      { label: "Eating from the Same Meat", text: "I would chew meat from a bone and pass it to him, and he would place his mouth precisely where I had bitten." }
    ],
    summaryHinglish: "Biwi ke jhoote bartan se usi jagah hont rakh kar peena aur khana Rasoolullah (ﷺ) ki be-misaal shafqat, mohabbat aur pakeezah husn-e-muasharat ki daleel hai.",
    summaryEnglish: "Placing one's lips where one's wife drank or ate demonstrates supreme romantic tenderness, mutual respect, and marital beauty in Islam."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Goud Mein Sar Rakh Kar Tilawat", text: "Rasoolullah (ﷺ) mere haiz ke dauran meri goud mein sar mubarak rakh kar tek lagate aur Quran-e-Majeed ki tilawat farmate the." }
    ],
    englishBullets: [
      { label: "Reciting Qur'an in the Lap", text: "The Messenger of Allah (ﷺ) would recline his head in my lap while I was menstruating, and he would recite the Holy Qur'an." }
    ],
    summaryHinglish: "Haiza aurat ki goud mein sar rakh kar Quran padhna jaiz hai, jo yeh wazeh karta hai ke uski maujoodgi se noor-e-Quran ya pakeezgi par koi asar nahi padta.",
    summaryEnglish: "Reciting the Qur'an while resting against a menstruating spouse proves that her presence does not diminish spiritual sanctity or Quranic veneration."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Yahoodiyon Ka Rawaiyya", text: "Yahoodi jab unki aurat haiza hoti toh use ghar se nikal dete aur uske sath khana peena band kar dete the. Sahaba-e-Kiram ne Rasoolullah (ﷺ) se is baare mein sawaal kiya." },
      { label: "Nazool-e-Wahi Aur Irshad-e-Nabawi", text: "Allah Ta'ala ne Surah Baqarah ki aayat (2:222) nazil farmayi. Nabi (ﷺ) ne farmaya: 'Jima (intercourse) ke alawa sab kuch karo (saath khao, peeyo, so aur pyaar karo).'" },
      { label: "Yahoodiyon Ka Radde-Amal", text: "Yahoodiyon ne yeh sun kar kaha: Yeh shakhs (Muhammad ﷺ) hamare har tareeqe ki mukhalifat kiye baghair nahi chhodta!" }
    ],
    englishBullets: [
      { label: "Custom of the Jews", text: "When Jewish women menstruated, they were banished from meals and domestic life. The Companions questioned the Messenger of Allah (ﷺ) regarding this custom." },
      { label: "Divine Revelation", text: "Allah revealed Surah Al-Baqarah (2:222). The Prophet (ﷺ) declared: 'Do everything except sexual intercourse.'" },
      { label: "Reaction of the Jewish Community", text: "Hearing this, the Jews exclaimed: 'This man does not leave a single matter of our customs without establishing the opposite!'" }
    ],
    summaryHinglish: "Islam ne aurat ko zalimana rusoomat se azaadi di; haiz ke dauran sirf jima haram hai, baaqi tamam dunyawee aur jazbati ta'alluqaat poori tarah jaiz hain.",
    summaryEnglish: "Islam liberated women from oppressive taboos; menses only restricts penetrative intercourse while preserving full domestic, emotional, and social companionship."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ali ibn Abi Talib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kasrat Se Madhi Aana", text: "Sayyidina Ali (رضي الله عنه) ne farmaya: Mujhe kasrat se madhi (pre-seminal fluid) kharij hoti thi, lekin Rasoolullah (ﷺ) ki beti (Sayyidatuna Fatima) ke mere nikah mein hone ki wajah se mujhe khud daryaft karne mein haya aati thi." },
      { label: "Miqdad (رضي الله عنه) Ko Bhejna", text: "Maine Miqdad ibn Al-Aswad (رضي الله عنه) se kaha ke woh Rasoolullah (ﷺ) se iska hukm daryaft karein." },
      { label: "Hukm-e-Nabawi", text: "Rasoolullah (ﷺ) ne irshad farmaya: 'Is mein sirf wudu lazim hai (ghusl farz nahi).'" }
    ],
    englishBullets: [
      { label: "Excessive Prostatic Fluid", text: "Sayyidina Ali stated: 'I was a man whose prostatic fluid (madhi) discharged frequently, but I felt shy to ask the Prophet (ﷺ) due to the status of his daughter Fatima (my wife).'" },
      { label: "Asking via Al-Miqdad", text: "He requested Al-Miqdad ibn Al-Aswad to inquire on his behalf." },
      { label: "Prophetic Verdict", text: "The Messenger of Allah (ﷺ) ruled: 'In such a case, only ablution (wudu) is required (not full bath).'" }
    ],
    summaryHinglish: "Madhi nikalne se sirf wudu tootta hai, ghusl farz nahi hota; aur shareeq-e-hayat ke azeezon ke ahtiram mein shar'ee masail ba-waqar tareeqe se daryaft karna adab hai.",
    summaryEnglish: "Prostatic fluid necessitates only wudu, not ghusl; observing decorum and modesty with family in-laws when asking sensitive matters is a virtuous ethic."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ali ibn Abi Talib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sharmgah Dhone Ka Hukm", text: "Sayyidina Ali (رضي الله عنه) ne farmaya ke Miqdad ke puchne par Rasoolullah (ﷺ) ne farmaya: 'Woh apni sharmgah (private parts) ko dho le aur phir wudu kar le.'" }
    ],
    englishBullets: [
      { label: "Washing the Private Parts", text: "Ali narrated that upon Miqdad's inquiry, the Prophet (ﷺ) instructed: 'He should wash his private parts and then perform ablution (wudu).'" }
    ],
    summaryHinglish: "Madhi nikalne par pehle sharmgah aur aaspas ki jagah ko dho kar saaf karna zaroori hai, phir namaz jaisa wudu kiya jaye.",
    summaryEnglish: "When prostatic fluid is emitted, washing the affected private parts thoroughly before performing ritual ablution is obligatory."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se, Sayyidina Ali (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him), from Sayyidina Ali (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahaba Ki Tehqeeq", text: "Sayyidina Ali ne farmaya: Humne Miqdad ko bheja toh Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi madhi dekhe toh woh apni sharmgah ko paani se dho le aur namaz jaisa wudu kare.'" }
    ],
    englishBullets: [
      { label: "Companions' Investigation", text: "Ali recounted: We sent Miqdad, and the Prophet (ﷺ) answered: 'When anyone of you notices prostatic fluid, let him wash his private parts with water and perform wudu as for prayer.'" }
    ],
    summaryHinglish: "Madhi ke masle par Rasoolullah (ﷺ) ka yeh farman har momin ke liye taharat ka asan aur mustanad rasta hai.",
    summaryEnglish: "Washing the localized area and performing standard prayer ablution resolves prostatic discharge without placing hardship on the believer."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Raat Ko Jaagna", text: "Nabi Kareem (ﷺ) raat ko neend se bedar hue, qazaye hajat farmayi, phir apna chehra aur dono haath dhoye aur dobara aaram farmaya." }
    ],
    englishBullets: [
      { label: "Waking at Night", text: "The Messenger of Allah (ﷺ) woke up during the night, relieved himself, washed his face and hands, and then returned to sleep." }
    ],
    summaryHinglish: "Raat ko qazaye hajat ke baad mukammal wudu ke bajaye chehra aur haath dho kar so jaana jaiz aur aasaani ka baes hai.",
    summaryEnglish: "Washing the face and hands after nighttime toilet relief before going back to sleep is a permissible and comforting Sunnah."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Janabat Mein Sona", text: "Rasoolullah (ﷺ) jab janabat (ghusl ki zaroorat) ki halat mein sona chahte, toh sone se pehle namaz jaisa mukammal wudu farma lete the." }
    ],
    englishBullets: [
      { label: "Ablution Before Sleeping in Janabah", text: "Whenever the Messenger of Allah (ﷺ) intended to sleep while in a state of major ritual impurity (janabah), he would perform ablution (wudu) as for prayer." }
    ],
    summaryHinglish: "Junubi shakhs agar foran ghusl na kar sake toh sone se qabl wudu kar lena sunnat-e-muakkadah hai taake roohani pakeezgi barqarar rahe.",
    summaryEnglish: "Performing wudu before sleeping in a state of major ritual impurity is a strongly encouraged Sunnah that maintains spiritual cleanliness."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Khane Ya Sone Ka Irada", text: "Rasoolullah (ﷺ) jab halat-e-janabat mein khana khana chahte ya sona chahte, toh pehle namaz ke wudu ki tarah wudu farmate the." }
    ],
    englishBullets: [
      { label: "Eating or Sleeping in Janabah", text: "Whenever the Messenger of Allah (ﷺ) was in a state of janabah and wished to eat or sleep, he would perform ablution as for prayer." }
    ],
    summaryHinglish: "Ghusl-e-janabat se pehle khana khane ya aaram karne ke liye wudu karna adab aur sehat dono ke aetebar se behtareen amal hai.",
    summaryEnglish: "Washing and performing ablution before partaking of food or sleeping while in major ritual impurity is highly recommended."
  },
  {
    id: 23,
    narrator: "Riwayat hai: Shu'ba se, Al-Hakam ke zariye, Ibrahim, Aswad aur Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Shu'ba, from Al-Hakam, Ibrahim, Al-Aswad, and Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi wahi mazmoon marwi hai ke Nabi Kareem (ﷺ) janabat ki halat mein khane ya sone se qabl wudu farmate the." }
    ],
    englishBullets: [
      { label: "Supporting Chain", text: "Transmitted through another authentic chain affirming that the Prophet (ﷺ) performed ablution prior to eating or sleeping in a state of janabah." }
    ],
    summaryHinglish: "Hadith ke muta'addid asanid se marwi hona is baat ka thos saboot hai ke yeh Nabi (ﷺ) ka mustaqil aur pasandeedah ma'mool tha.",
    summaryEnglish: "Multiple authentic chains corroborate that performing wudu before eating or sleeping in janabah was the consistent habit of the Prophet (ﷺ)."
  },
  {
    id: 24,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sayyidina Umar (رضي الله عنه) Ka Sawaal", text: "Sayyidina Umar (رضي الله عنه) ne Rasoolullah (ﷺ) se daryaft kiya: 'Kya hum mein se koi janabat ki halat mein so sakta hai?'" },
      { label: "Jawab-e-Nabawi", text: "Rasoolullah (ﷺ) ne farmaya: 'Haan, jab tum mein se koi wudu kar le toh woh so sakta hai.'" }
    ],
    englishBullets: [
      { label: "Umar's Question", text: "Sayyidina Umar inquired of the Messenger of Allah (ﷺ): 'May any one of us sleep while in a state of major ritual impurity?'" },
      { label: "Prophetic Permission", text: "The Prophet (ﷺ) answered: 'Yes, when one of you has performed ablution, let him sleep.'" }
    ],
    summaryHinglish: "Janabat ki halat mein foran ghusl na karna gunaah nahi, albata wudu kar ke sona zaroori aur masnoon tareeqa hai.",
    summaryEnglish: "Delaying ghusl to sleep is permissible provided one performs wudu first, relieving difficulty while observing hygiene."
  },
  {
    id: 25,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fatwa Talab Karna", text: "Sayyidina Umar (رضي الله عنه) ne Rasoolullah (ﷺ) se shar'ee hukm daryaft kiya ke kya junubi so sakta hai?" },
      { label: "Irshad-e-Nabawi", text: "Aap (ﷺ) ne irshad farmaya: 'Wudu karo, apni sharmgah ko dho lo, aur phir chaho toh so jao.'" }
    ],
    englishBullets: [
      { label: "Seeking Legal Verdict", text: "Umar sought a formal ruling from the Prophet (ﷺ) regarding sleeping in a state of major impurity." },
      { label: "Prophetic Direction", text: "The Prophet (ﷺ) instructed: 'Perform wudu, wash your private parts, and then sleep if you wish.'" }
    ],
    summaryHinglish: "Pehle sharmgah ko dhona aur phir wudu karna junubi ke liye aaram karne ki shar'ee ijazat ka hissa hai.",
    summaryEnglish: "Cleansing the private parts and performing wudu fulfills the religious prerequisite for resting prior to complete ghusl."
  },
  {
    id: 26,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Raat Ke Waqt Janabat", text: "Sayyidina Umar ne zikr kiya ke raat ko unhein janabat laahiq ho gayi." },
      { label: "Hukm", text: "Rasoolullah (ﷺ) ne farmaya: 'Wudu kar lo aur apna uzw (sharmgah) dho lo, phir so jao.'" }
    ],
    englishBullets: [
      { label: "Janabah at Night", text: "Umar mentioned to the Prophet (ﷺ) that he incurred major ritual impurity during the night." },
      { label: "Ruling", text: "The Messenger of Allah (ﷺ) instructed: 'Perform wudu, wash your organ, and then sleep.'" }
    ],
    summaryHinglish: "Raat ki thakawat ya sardi ke waqt wudu kar ke so jaana aur subah ghusl karna shariat ki aasanion mein se hai.",
    summaryEnglish: "Nighttime flexibility allowing wudu before sleep and postponing the full bath until morning exemplifies Islamic ease."
  },
  {
    id: 27,
    narrator: "Riwayat hai: Abdullah ibn Abi Qais se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Abdullah ibn Abi Qais, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Ma'mool", text: "Maine Sayyidatuna Aisha se pucha: Rasoolullah (ﷺ) janabat ke waqt kya karte the? Kya sone se pehle ghusl karte the ya ghusl se pehle sote the?" },
      { label: "Sayyidatuna Aisha Ka Jawab", text: "Unhone farmaya: 'Aap (ﷺ) yeh dono tareeqe ikhtiyar farmate the; kabhi ghusl kar ke sote aur kabhi sirf wudu kar ke so jaate the.' Maine kaha: 'Tamam tareefein Allah ke liye hain Jisne deen mein wus'at aur aasaani rakhi hai.'" }
    ],
    englishBullets: [
      { label: "Questioning Aisha", text: "I asked Aisha: 'How did the Messenger of Allah (ﷺ) act regarding janabah? Did he bathe before sleeping or sleep before bathing?'" },
      { label: "Aisha's Comprehensive Answer", text: "She answered: 'He did both; sometimes he bathed before sleeping, and sometimes he performed wudu and slept.' I exclaimed: 'Praise be to Allah Who has made wide latitude in the religion!'" }
    ],
    summaryHinglish: "Deen-e-Islam mein sakhti nahi balki gunjaish hai; kabhi foran ghusl karna afzal hai aur kabhi wudu kar ke aaram karna jaiz o masnoon hai.",
    summaryEnglish: "Islam embraces latitude and mercy: taking an immediate bath is excellent, while performing wudu and resting is equally sanctioned."
  },
  {
    id: 28,
    narrator: "Riwayat hai: Mu'awiyah ibn Salih se, Abdullah ibn Abi Qais ke hawale se:",
    narratorEnglish: "Narrated from Mu'awiyah ibn Salih, via Abdullah ibn Abi Qais:",
    hinglishBullets: [
      { label: "Deen Mein Wus'at Ki Ta'eed", text: "Yeh riwayat bhi Sayyidatuna Aisha (رضي الله عنها) se marwi hai jisme Nabi (ﷺ) ke dono aamaal (foran ghusl ya wudu kar ke aaram) ki mukammal ta'eed hai." }
    ],
    englishBullets: [
      { label: "Corroboration of Latitude", text: "Transmitted via another sound chain affirming that the Prophet (ﷺ) practiced both immediate ghusl and sleeping after wudu." }
    ],
    summaryHinglish: "Sahaba-e-Kiram Nabi (ﷺ) ke aamaal par ghaur kar ke Allah ki aasaaniyon par shukr ada karte the.",
    summaryEnglish: "The Companions deeply appreciated the Divine wisdom and practical mercy demonstrated in the Prophet's flexible daily practices."
  },
  {
    id: 29,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dobara Sohbat Ka Irada", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi apni biwi se sohbat kare aur phir dobara (sohbat ka) irada kare, toh use chahiye ke darmiyan mein wudu kar le.'" }
    ],
    englishBullets: [
      { label: "Repeating Intercourse", text: "The Messenger of Allah (ﷺ) said: 'When one of you has intercourse with his wife and then desires to repeat it, let him perform ablution (wudu) between the two.'" }
    ],
    summaryHinglish: "Dobara sohbat se pehle wudu karna taazgi, pakeezgi aur shariat ke adab ka baes hai.",
    summaryEnglish: "Performing wudu between marital acts revives physical vitality and upholds moral and hygienic discipline."
  },
  {
    id: 30,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ek Hi Ghusl Se Dora", text: "Rasoolullah (ﷺ) baaz auqat ek hi ghusl ke sath apni muta'addid azwaaj ke paas tashreef le jaate the (yani aakhir mein ek hi martaba ghusl farmate the)." }
    ],
    englishBullets: [
      { label: "Single Bath After Visiting Wives", text: "The Messenger of Allah (ﷺ) used to visit his wives with a single bath at the conclusion." }
    ],
    summaryHinglish: "Har martaba ghusl karna lazmi nahi, darmiyan mein wudu ya aakhir mein ek hi ghusl kar lena poori tarah jaiz hai.",
    summaryEnglish: "Taking a single ghusl after marital relations with one's spouses is permissible and establishes legal ease."
  },
  {
    id: 31,
    narrator: "Riwayat hai: Sayyidatuna Umm Sulaim (رضي الله عنها) se, Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidatuna Umm Sulaim (may Allah be pleased with her), via Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Umm Sulaim Ka Sawaal", text: "Sayyidatuna Umm Sulaim Rasoolullah (ﷺ) ke paas aayi jabke Sayyidatuna Aisha bhi maujood theen. Unhone arz kiya: 'Kya aurat ko bhi ghusl karna hoga jab woh khwab mein wahi dekhe jo mard dekhta hai (ehtilam)?'" },
      { label: "Nabi (ﷺ) Ka Jawab", text: "Rasoolullah (ﷺ) ne farmaya: 'Haan! Jab woh paani (mani/wetness) dekhe toh ghusl farz hai.'" },
      { label: "Aisha (رضي الله عنها) Ki Hairat", text: "Sayyidatuna Aisha ne aahista se kaha: 'Afsos tum par! Kya aurat ko bhi ehtilam hota hai?' Nabi (ﷺ) ne farmaya: 'Agar aisa na hota toh bacha maa ke mushabah kaise hota?'" }
    ],
    englishBullets: [
      { label: "Umm Sulaim's Inquiry", text: "Umm Sulaim came to the Prophet (ﷺ) in the presence of Aisha and asked: 'Must a woman bathe if she sees in a dream what a man sees (wet dream)?'" },
      { label: "Prophetic Affirmation", text: "The Prophet (ﷺ) replied: 'Yes, when she sees fluid/wetness, ghusl is obligatory.'" },
      { label: "Resemblance of Child", text: "When Aisha expressed surprise, the Prophet (ﷺ) clarified: 'How else would the child resemble her?'" }
    ],
    summaryHinglish: "Ilm-e-deen seekhne mein haya rukawat nahi banni chahiye; aurat ko khwab mein ehtilam hone par agar tari nazar aaye toh ghusl farz hota hai.",
    summaryEnglish: "Modesty should never hinder religious education; a woman must perform ghusl if she experiences a nocturnal emission and notices fluid."
  },
  {
    id: 32,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tari Dekhne Ki Shart", text: "Umm Sulaim ne daryaft kiya ke kya aurat par ghusl hai? Nabi (ﷺ) ne farmaya: 'Haan, basharteke woh tari (paani) dekhe.'" }
    ],
    englishBullets: [
      { label: "Condition of Fluid", text: "Umm Sulaim asked whether a bath was obligatory for a woman. The Prophet (ﷺ) confirmed: 'Yes, provided she observes moisture/fluid.'" }
    ],
    summaryHinglish: "Ehtilam ka shar'ee hukm tari dekhne se wabasta hai; khwab yaad ho par tari na ho toh ghusl nahi, aur tari ho toh ghusl farz hai.",
    summaryEnglish: "The legal obligation of ghusl hinges entirely on the physical presence of fluid upon waking, regardless of dream recall."
  },
  {
    id: 33,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aurat Ka Khwab Mein Dekhna", text: "Ek aurat ne Rasoolullah (ﷺ) se arz kiya: 'Aurat jab khwab mein wahi dekhe jo mard dekhta hai toh kya kare?' Aap (ﷺ) ne farmaya: 'Ghusl kare jab paani nazar aaye.'" }
    ],
    englishBullets: [
      { label: "Women Experiencing Erotic Dreams", text: "A woman asked the Prophet (ﷺ) about a woman seeing what a man sees in a dream. He replied: 'She must perform ghusl if she sees fluid.'" }
    ],
    summaryHinglish: "Shariat mein mard aur aurat dono par taharat ke buniyadi qawaneen barabar laagu hote hain.",
    summaryEnglish: "The fundamentals of ritual purification apply equally to men and women without distinction."
  },
  {
    id: 34,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Umm Salama (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Umm Salama (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Haq Baat Mein Haya Nahi", text: "Sayyidatuna Umm Sulaim ne Rasoolullah (ﷺ) se arz kiya: 'Beshak Allah Ta'ala haq baat bayan karne se haya nahi farmata; kya aurat par ghusl hai jab use ehtilam ho?'" },
      { label: "Irshad-e-Nabawi", text: "Rasoolullah (ﷺ) ne irshad farmaya: 'Haan, jab woh paani (tari) dekhe.'" },
      { label: "Umm Salama Ka Munh Chhupana", text: "Umm Salama ne haya ke maare apna chehra dhaanp liya aur kaha: 'Ya Rasoolullah! Kya aurat ko bhi ehtilam hota hai?' Aap (ﷺ) ne farmaya: 'Haan, bhala bacha uske mushabah kaise hota hai!'" }
    ],
    englishBullets: [
      { label: "No Shame in Truth", text: "Umm Sulaim addressed the Prophet (ﷺ): 'Allah is not ashamed of the truth. Is a bath obligatory for a woman who has a wet dream?'" },
      { label: "Prophetic Answer", text: "The Prophet (ﷺ) replied: 'Yes, if she sees moisture.'" },
      { label: "Maternal Heredity", text: "Umm Salama covered her face out of shyness and asked if women experience this; the Prophet (ﷺ) reaffirmed: 'Yes, how else does her child resemble her?'" }
    ],
    summaryHinglish: "Deen ke ahem masail samajhne mein sharam ko rukawat na banne dena momina aurat ki daleerana pakeezgi ki alamat hai.",
    summaryEnglish: "Asking essential religious questions with dignity embodies pious courage, dispelling ignorance through enlightened guidance."
  },
  {
    id: 35,
    narrator: "Riwayat hai: Hisham ibn Urwah se, unke walid, Zainab bint Abi Salama aur Umm Salama (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Hisham ibn Urwah, via his father, Zainab bint Abi Salama, and Umm-ul-Momineen Umm Salama (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Riwayat Ka Izafa", text: "Is riwayat mein yeh alfaz marwi hain ke Nabi (ﷺ) ne farmaya: 'Tere haath khaak-aalood hon! Bhala bacha maa ke mushabah kaise hota hai?'" }
    ],
    englishBullets: [
      { label: "Textual Addition", text: "This narration adds the affectionate Arabic expression of the Prophet (ﷺ): 'May your hands be dusted! In what way would the child resemble her otherwise?'" }
    ],
    summaryHinglish: "Nabi (ﷺ) ke tarbiyati alfaz muhabbat aur samjhane ke liye hote the, bad-dua ke liye nahi.",
    summaryEnglish: "The Prophet's rhetorical expressions served as gentle educational emphasis rather than literal reproof."
  },
  {
    id: 36,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Aisha (رضي الله عنها) Ka Dars", text: "Sayyidatuna Aisha ne bayan kiya ke jab Umm Sulaim ne yeh sawaal kiya toh maine unse kaha: 'Tumne auraton ko ruswa kar diya!' Lekin Rasoolullah (ﷺ) ne wazahat farma kar masla hal farma diya." }
    ],
    englishBullets: [
      { label: "Aisha's Observation", text: "Aisha recalled saying: 'You have disgraced the women!' Yet the Prophet (ﷺ) lovingly addressed the inquiry and established the universal ruling." }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) ne auraton ke qudrati jismaani masail ko ilm o hikmat ke sath bayan farma kar deeni sharam o haya ke daire ko wazeh kiya.",
    summaryEnglish: "The Prophet (ﷺ) validated natural human physiology, turning sensitive inquiries into timeless legal wisdom."
  },
  {
    id: 37,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Aurat Ka Ehtilam", text: "Ek aurat ne daryaft kiya ke jab aurat khwab mein tari dekhe toh kya ghusl kare? Rasoolullah (ﷺ) ne farmaya: 'Haan, ghusl kare.'" }
    ],
    englishBullets: [
      { label: "Inquiry on Bathing", text: "A woman asked: 'Should a woman bathe when she has a wet dream and sees fluid?' The Messenger of Allah (ﷺ) said: 'Yes, let her bathe.'" }
    ],
    summaryHinglish: "Tari dekhne ki soorat mein ghusl farz hone par poori ummat ka ijma hai.",
    summaryEnglish: "Consensus is firmly established that the discharge of fluid following a nocturnal dream mandates a complete ritual bath."
  },
  {
    id: 38,
    narrator: "Riwayat hai: Sayyidina Thauban (Rasoolullah ﷺ ke azaad kardah ghulam) se:",
    narratorEnglish: "Narrated by Sayyidina Thauban (freed slave of the Messenger of Allah ﷺ):",
    hinglishBullets: [
      { label: "Yahoodi Aalim Ka Imtehan", text: "Ek Yahoodi aalim ne aakar Rasoolullah (ﷺ) se teen pechida sawaal kiye: Qayamat ke din pehla tohfa kya hoga? Jannatiyon ka pehla khana kya hoga? Aur bacha maa ya baap ke mushabah kaise hota hai?" },
      { label: "Bache Ki Shabihat Ka Jawab", text: "Nabi (ﷺ) ne farmaya: 'Mard ka mani safaid aur gaadha hota hai, aur aurat ka paani peela aur patla hota hai. Dono mein se jiska paani ghalib aa jaye, bacha usi ki shabihat ikhtiyar karta hai aur jiska pehle kharij ho us jaisi jins banti hai.'" },
      { label: "Yahoodi Ka Imaan Laana", text: "Yahoodi aalim ne kaha: 'Aapne bilkul sach farmaya, main gawaahi deta hoon ke Aap Allah ke sachay Rasool hain!'" }
    ],
    englishBullets: [
      { label: "Rabbi's Challenging Inquiry", text: "A Jewish rabbi tested the Prophet (ﷺ) with three deep questions regarding the Day of Resurrection, Paradise delicacies, and the conception and resemblance of children." },
      { label: "Characteristics of Fluids", text: "The Prophet (ﷺ) explained: 'Man's fluid is white and thick, while woman's fluid is yellow and thin. Whichever dominates or precedes determines the resemblance and gender by Allah's leave.'" },
      { label: "Affirmation of Prophethood", text: "The rabbi confessed: 'You have spoken the undeniable truth; I bear witness that you are indeed the Messenger of Allah!'" }
    ],
    summaryHinglish: "Takhleeq-e-insaani aur genetics ke yeh haqaiq Nabi-e-Akram (ﷺ) ke sachay Rasool hone aur wahi-e-ilahi ke mo'jaza hone ki azeem daleel hain.",
    summaryEnglish: "The Prophet's profound exposition of conception and heredity serves as a miraculous testament to divine revelation."
  },
  {
    id: 39,
    narrator: "Riwayat hai: Sayyidina Thauban (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Thauban (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Mu'awiyah ibn Sallam ne isi sanad se riwayat bayan ki jisme Thauban (رضي الله عنه) ne farmaya: 'Main Nabi Kareem (ﷺ) ke paas baitha hua tha jab woh Yahoodi aaya...'" }
    ],
    englishBullets: [
      { label: "Alternate Chain", text: "Transmitted via another sound chain with the slight variation: 'I was sitting beside the Messenger of Allah (ﷺ) when the Jewish rabbi arrived...'" }
    ],
    summaryHinglish: "Sahaba-e-Kiram Nabi (ﷺ) ke har har lafz aur majlis ke manzar ko poori amanatdari se mehfooz rakhte the.",
    summaryEnglish: "The meticulous preservation of minor observational details underscores the unmatched integrity of Hadith transmission."
  },
  {
    id: 40,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghusl-e-Janabat Ka Sunnat Tareeqa", text: "Rasoolullah (ﷺ) jab janabat ka ghusl farmate toh sabse pehle apne dono haath dhote the." },
      { label: "Pehle Safai Phir Wudu", text: "Phir daayein haath se baayein haath par paani daal kar apni sharmgah ko dho kar saaf farmate, phir namaz jaisa wudu farmate." },
      { label: "Sar Ke Baalon Ki Jadhon Tak Paani", text: "Uske baad paani lekar ungliyon se sar ke baalon ki jadhon ka khilaal karte, phir teen chullu sar par daalte, aur aakhir mein poore jism par paani baha dete aur paon dhote the." }
    ],
    englishBullets: [
      { label: "Washing Hands First", text: "When the Messenger of Allah (ﷺ) performed ghusl from janabah, he began by washing his hands thoroughly." },
      { label: "Cleansing Private Parts and Wudu", text: "He poured water with his right hand onto his left hand to wash his private parts, then performed ablution like that for prayer." },
      { label: "Hair Roots and Full Body Wash", text: "He took water and ran his fingers through the roots of his hair, poured three handfuls over his head, and finally washed his entire body and feet." }
    ],
    summaryHinglish: "Ghusl-e-janabat ka yeh nabawi tareeqa safai, ahtiram aur ibadat ka kaamil namoona hai jisme sar ki jadhon tak paani pahunchana aur aaza ko tarteeb se dhona masnoon hai.",
    summaryEnglish: "The comprehensive Prophetic method of ghusl exemplifies perfect hygiene and devotion, ensuring water reaches the roots of the hair and the entire body."
  }
];

// Write curated-b3-part1.mjs
let out = `// Sahih Muslim Book 3: Part 1 (Hadiths 1 to 40)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b3Part1Curated = {\n`;

for (const d of p1Definitions) {
  const orig = h(d.id);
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

fs.writeFileSync('scripts/curated-b3-part1.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b3-part1.mjs for 40 hadiths!');
