import fs from 'fs';

const p4Definitions = [
  {
    id: 181,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Pehli Rakat Ka Lamba Hona", text: "Zohar ki namaz ki iqamat keh di jaati, aur koi shakhs Baqi' ja kar apni qaza-e-hajat se farigh hota, phir wuzu karta aur masjid aata, tab bhi Rasoolullah (ﷺ) pehli hi rakat mein hote kyunki aap pehli rakat ko bohat lamba farmate the." }
    ],
    englishBullets: [
      { label: "Prolonging the First Rak'ah", text: "The Dhuhr prayer would commence and a person could walk to al-Baqi', attend to his needs, perform ablution, and return to the mosque while the Prophet (ﷺ) was still in the first rak'ah due to its deliberate length." }
    ],
    summaryHinglish: "Zohar ki pehli rakat ko lamba karna sunnat hai taake door se aane wale namazi jamat mein shaamil ho sakein.",
    summaryEnglish: "Prolonging the initial rak'ah of Dhuhr facilitates latecomers in joining the congregational prayer."
  },
  {
    id: 182,
    narrator: "Riwayat hai: Qaz'ah se, unhone Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Qaz'ah, via Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qira'at Ka Andaza", text: "Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) ne logo ke samne Zohar ki namaz ki pehli do rakato mein Surah As-Sajdah ke barabar qira'at ka andaza bayan farmaya." }
    ],
    englishBullets: [
      { label: "Estimated Length of Recitation", text: "Sayyidina Abu Sa'id detailed that the recitation in the first two rak'ahs of Dhuhr roughly corresponded to the length of Surah As-Sajdah." }
    ],
    summaryHinglish: "Namaz mein qira'at ki miqdar sunnat-e-nabawi ke mutabiq taye karna ibadat mein itminan bakhshta hai.",
    summaryEnglish: "Measuring prayer recitation against prophetic standards establishes balance and tranquility in worship."
  },
  {
    id: 183,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Sa'ib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Sa'ib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fajr Mein Surah Al-Mu'minoon", text: "Rasoolullah (ﷺ) ne Fatah-e-Makkah ke din subah ki namaz padhai aur Surah Al-Mu'minoon shuru farmayi." },
      { label: "Khansi Aane Par Ruku", text: "Jab aap Sayyidina Moosa aur Sayyidina Haroon ya Sayyidina Isa (alaihissalam) ke zikr par pahuche to aapko khansi aayi, chunanche aapne wahi ruku farma liya." }
    ],
    englishBullets: [
      { label: "Recitation of Surah Al-Mu'minoon", text: "The Messenger of Allah (ﷺ) led the morning prayer in Mecca and began reciting Surah Al-Mu'minoon." },
      { label: "Bowing Upon a Fit of Coughing", text: "When he reached the mention of Moses and Aaron or Jesus, a cough overcame him, so he concluded the recitation and bowed." }
    ],
    summaryHinglish: "Namaz mein achanak khansi ya takleef aane par qira'at ko wahi mukhtasar kar ke ruku mein chale jana sunnat se saabit hai.",
    summaryEnglish: "It is established sunnah to conclude recitation and bow immediately if overtaken by coughing or illness."
  },
  {
    id: 184,
    narrator: "Riwayat hai: Sayyidina Amr ibn Huraith (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Amr ibn Huraith (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fajr Mein Surah At-Takwir", text: "Maine Rasoolullah (ﷺ) ko Fajr ki namaz mein 'Wal-layli idha 'as'as' (Surah At-Takwir) padhte hue suna." }
    ],
    englishBullets: [
      { label: "Reciting Surah At-Takwir in Fajr", text: "I heard the Messenger of Allah (ﷺ) reciting in the dawn prayer: 'And by the night when it departs' (Surah At-Takwir)." }
    ],
    summaryHinglish: "Fajr ki namaz mein mufassal suraton ki tilawat se subah ke waqt dil o dimagh quranic hidayat se munawwar hote hain.",
    summaryEnglish: "Reciting vibrant Mufassal surahs in the dawn prayer illuminates the heart and mind at the start of the day."
  },
  {
    id: 185,
    narrator: "Riwayat hai: Sayyidina Qutbah ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Qutbah ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fajr Mein Surah Qaf", text: "Maine Rasoolullah (ﷺ) ke saath subah ki namaz padhi, to aapne pehli rakat mein Surah Qaf ki aayat 'Wan-nakhla basiqatin laha tal'un nadeed' tilawat farmayi." }
    ],
    englishBullets: [
      { label: "Reciting Surah Qaf in Dawn Prayer", text: "I prayed the dawn prayer behind the Messenger of Allah (ﷺ) and he recited in the first rak'ah from Surah Qaf: 'And tall date-palms, having clustered fruit'." }
    ],
    summaryHinglish: "Surah Qaf aakhirat aur qayamat ki yaad dilati hai, is liye Fajr ki namaz mein iska padhna dil ko ghaflat se jagata hai.",
    summaryEnglish: "Surah Qaf awakens the heart to the realities of the Resurrection, making it most fitting for the Fajr prayer."
  },
  {
    id: 186,
    narrator: "Riwayat hai: Sayyidina Qutbah ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Qutbah ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Qaf Ki Tilawat", text: "Unhone Rasoolullah (ﷺ) se Fajr mein Surah Qaf ki aayaton ki tilawat sunne ki tasdeeq farmayi." }
    ],
    englishBullets: [
      { label: "Corroboration of Surah Qaf", text: "Corroborates hearing the Prophet (ﷺ) reciting verses of Surah Qaf during the congregational morning prayer." }
    ],
    summaryHinglish: "Kayi mustanad asaneed se saabit hai ke Nabi-e-Kareem (ﷺ) Fajr mein ghaur o fikar wali lambi suratein tilawat farmate the.",
    summaryEnglish: "Multiple authentic chains affirm the Prophet's regular practice of reciting profound surahs in Fajr."
  },
  {
    id: 187,
    narrator: "Riwayat hai: Ziyad ibn 'Ilaqah se, apne chacha Sayyidina Qutbah ibn Malik (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ziyad ibn 'Ilaqah, from his uncle Sayyidina Qutbah ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Subah Ki Namaz Ka Aehkam", text: "Nabi-e-Akram (ﷺ) ne Fajr ki pehli rakat mein Surah Qaf ki aayatein padhein aur Sahaba-e-Kiram ne poore khushoo ke saath use suna." }
    ],
    englishBullets: [
      { label: "Devout Recitation in Morning Prayer", text: "The Prophet (ﷺ) recited verses from Surah Qaf in the first rak'ah while the Companions listened in deep contemplation." }
    ],
    summaryHinglish: "Subah ke aaghaz mein Quran ki pur-asar aayatein sunna rooh ko taazgi aur imaan ko quwwat bakhshta hai.",
    summaryEnglish: "Listening to powerful Quranic verses at dawn invigorates the soul and fortifies faith for the day ahead."
  },
  {
    id: 188,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fajr Aur Deegar Namazon Ka Farq", text: "Nabi (ﷺ) Fajr mein Surah Qaf jaisi suratein padhte the, jabke iske baad ki namazein (Zohar, Asr, Maghrib, Isha) iske muqable halki hoti theen." }
    ],
    englishBullets: [
      { label: "Differentiation of Fajr from Other Prayers", text: "The Prophet (ﷺ) used to recite Surah Qaf and similar surahs in Fajr, whereas his subsequent prayers were lighter in length." }
    ],
    summaryHinglish: "Namazo ke auqaat ke mutabiq qira'at ki miqdar mein farq rakhna sunnat-e-nabawi ka azeem husn hai.",
    summaryEnglish: "Varying the length of recitation according to the specific prayer reflects prophetic wisdom and balance."
  },
  {
    id: 189,
    narrator: "Riwayat hai: Simak ibn Harb se, unhone Sayyidina Jabir ibn Samurah (رضي الله عنه) se poocha:",
    narratorEnglish: "Narrated by Simak ibn Harb, who inquired from Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Namaz Ka Wasaf", text: "Unhone farmaya ke Nabi-e-Kareem (ﷺ) ki namaz halki aur aitadal par mabni hoti thi, aur aap Fajr mein Surah Qaf aur us jaisi suratein padhte the." }
    ],
    englishBullets: [
      { label: "Prophetic Balance in Prayer", text: "He replied that the Prophet's prayer was balanced and light, reciting Surah Qaf and comparable surahs in the dawn prayer." }
    ],
    summaryHinglish: "Nabi (ﷺ) ki ibadat mein aasaani aur aitadal tha, na be-ja tool tha aur na hi koi be-tarteebi.",
    summaryEnglish: "The Prophet's prayer exemplified moderation and ease, avoiding both excessive hardship and deficiency."
  },
  {
    id: 190,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zohar Aur Asr Ki Qira'at", text: "Nabi (ﷺ) Zohar mein 'Wal-layli idha yaghsha' (Surah Al-Layl) jaisi suratein padhte the, Asr mein bhi isi tarah padhte the, aur Subah ki namaz in se taweel hoti thi." }
    ],
    englishBullets: [
      { label: "Recitation in Dhuhr and Asr", text: "The Prophet (ﷺ) recited surahs like 'By the night when it covers' (Surah Al-Layl) in Dhuhr and similarly in Asr, while his dawn prayer was noticeably longer." }
    ],
    summaryHinglish: "Din ki masroofiyat ke auqaat (Zohar o Asr) mein qira'at ko motadil rakhna namaziyon ki sahulat ke liye behtar hai.",
    summaryEnglish: "Keeping daytime recitations moderate accommodates the active commitments of the congregation."
  },
  {
    id: 191,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Al-A'la Ki Tilawat", text: "Rasoolullah (ﷺ) Zohar mein 'Sabbi hisma Rabbikal A'la' aur 'Hal ataka hadeethul ghashiyah' jaisi suratein padhte the." }
    ],
    englishBullets: [
      { label: "Recitation of Surah Al-A'la", text: "The Messenger of Allah (ﷺ) used to recite in Dhuhr surahs such as 'Glorify the name of your Most High Lord' and 'Has the news of the Overwhelming reached you?'." }
    ],
    summaryHinglish: "Namaz mein Allah Ta'ala ki tasbih aur aakhirat ki aagahi dene wali suraton ka intikhab sunnat hai.",
    summaryEnglish: "Selecting surahs that exalt Allah's majestic names and warn of the Day of Judgment is an authentic sunnah."
  },
  {
    id: 192,
    narrator: "Riwayat hai: Sayyidina Abu Barzah al-Aslami (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Barzah al-Aslami (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fajr Mein Aayaton Ki Tadad", text: "Rasoolullah (ﷺ) subah ki namaz mein 60 se lekar 100 aayaton tak tilawat farmaya karte the." }
    ],
    englishBullets: [
      { label: "Verse Count in Fajr", text: "The Messenger of Allah (ﷺ) used to recite between sixty and one hundred verses in the morning prayer." }
    ],
    summaryHinglish: "Subah ke waqt lamba Quran padhna gunaho ka kaffara aur rooh ki shifa banta hai.",
    summaryEnglish: "Lengthening recitation during the dawn prayer purifies the heart and invigorates spiritual vitality."
  },
  {
    id: 193,
    narrator: "Riwayat hai: Sayyidina Abu Barzah al-Aslami (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abu Barzah al-Aslami (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fajr Ki Paband Qira'at", text: "Is riwayat mein bhi tasdeeq hai ke Nabi (ﷺ) subah ki namaz mein 60 se 100 aayatein padha karte the." }
    ],
    englishBullets: [
      { label: "Confirmation of Morning Verses", text: "Reaffirms that the Prophet's regular practice in the morning prayer spanned between sixty and a hundred verses." }
    ],
    summaryHinglish: "Quran-e-Majeed ki tartil ke saath 60 se 100 aayatein Fajr mein padhna mustahab aur masnoon miqdar hai.",
    summaryEnglish: "Reciting sixty to a hundred verses with measured cadence during dawn represents an established recommended practice."
  },
  {
    id: 194,
    narrator: "Riwayat hai: Sayyidatuna Umm al-Fadl bint al-Harith (رضي الله عنها) se, Sayyidina Ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidatuna Umm al-Fadl bint al-Harith (may Allah be pleased with her), via Sayyidina Ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Al-Mursalat Ki Yaad", text: "Unhone Ibn Abbas ko 'Wal-Mursalat' padhte suna to farmaya: Aye bete! Tumhari qira'at ne mujhe Rasoolullah (ﷺ) ki aakhri namaz yaad dila di jo aapne Maghrib mein padhai thi aur usme yehi surah tilawat farmayi thi." }
    ],
    englishBullets: [
      { label: "Remembrance of Surah Al-Mursalat", text: "Hearing Ibn Abbas recite Surah Al-Mursalat, she remarked: 'My son, your recitation reminded me of the last congregational prayer the Prophet (ﷺ) led for us, in Maghrib, reciting this very surah'." }
    ],
    summaryHinglish: "Rasoolullah (ﷺ) ne apni aakhri ba-jamat Maghrib mein Surah Al-Mursalat padhi, jo is surah ki azeem fazilat ko zahir karti hai.",
    summaryEnglish: "Reciting Surah Al-Mursalat in the Prophet's final congregational prayer highlights its enduring sublime importance."
  },
  {
    id: 195,
    narrator: "Riwayat hai: Imam Ibn Shihab Az-Zuhri ke tareeq se:",
    narratorEnglish: "Narrated through Imam Ibn Shihab Az-Zuhri:",
    hinglishBullets: [
      { label: "Aakhri Imamat Ka Zikr", text: "Is riwayat mein wazahath hai ke Maghrib mein Surah Al-Mursalat padhane ke baad Nabi-e-Akram (ﷺ) ne wisaal tak dobara namaz ki imamat nahi farmayi." }
    ],
    englishBullets: [
      { label: "Final Congregational Imamat", text: "Contains the explicit addition that after leading Maghrib with Surah Al-Mursalat, the Prophet (ﷺ) did not lead prayer again until his demise." }
    ],
    summaryHinglish: "Nabi (ﷺ) ne shadeed takleef ke bawajood aakhri lamhaat tak jamat ki imamat ko qaim rakha.",
    summaryEnglish: "The Prophet's dedication to leading the congregation even during severe illness demonstrates the supreme rank of prayer."
  },
  {
    id: 196,
    narrator: "Riwayat hai: Sayyidina Jubair ibn Mut'im (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jubair ibn Mut'im (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Maghrib Mein Surah At-Tur", text: "Maine Rasoolullah (ﷺ) ko Maghrib ki namaz mein Surah At-Tur padhte hue suna." }
    ],
    englishBullets: [
      { label: "Reciting Surah At-Tur in Maghrib", text: "I heard the Messenger of Allah (ﷺ) reciting Surah At-Tur during the Maghrib prayer." }
    ],
    summaryHinglish: "Maghrib ki namaz mein baaz martaba taweel surah jaise Surah At-Tur padhna bhi sunnat se saabit hai.",
    summaryEnglish: "Occasionally reciting a longer surah like At-Tur in Maghrib is fully validated by prophetic precedent."
  },
  {
    id: 197,
    narrator: "Riwayat hai: Sayyidina Jubair ibn Mut'im (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Jubair ibn Mut'im (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tasdeeq-e-Qira'at", text: "Is sanad mein bhi tasdeeq aayi hai ke Nabi (ﷺ) ne Maghrib mein Surah At-Tur tilawat farmayi." }
    ],
    englishBullets: [
      { label: "Corroboration of Surah At-Tur", text: "Corroborates that the Prophet (ﷺ) recited Surah At-Tur in the Maghrib prayer." }
    ],
    summaryHinglish: "Imam ko chahiye ke waqt aur halat ke mutabiq kabhi halki aur kabhi darmiyani suratein padhe.",
    summaryEnglish: "An Imam should flexibly vary his recitation between concise and medium surahs according to circumstance."
  },
  {
    id: 198,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) se, Adi ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him), via Adi:",
    hinglishBullets: [
      { label: "Safar Mein Isha Ki Qira'at", text: "Nabi (ﷺ) ne ek safar ke dauran Isha ki namaz padhai aur do rakato mein se ek mein 'Wat-teeni waz-zaytoon' (Surah At-Tin) tilawat farmayi." }
    ],
    englishBullets: [
      { label: "Isha Recitation During Travel", text: "The Prophet (ﷺ) led the night prayer while traveling and recited 'By the fig and the olive' (Surah At-Tin) in one of the two rak'ahs." }
    ],
    summaryHinglish: "Safar ki halat mein namaz ko mukhtasar karna aur choti suratein padhna sunnat-e-nabawi ka hissa hai.",
    summaryEnglish: "Keeping recitation brief during travel exemplifies the sunnah of ease and consideration."
  },
  {
    id: 199,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Khush-Alhani", text: "Maine Rasoolullah (ﷺ) ko Isha mein Surah At-Tin padhte suna, aur maine kisi shakhs ko aap se zyada khush-aawaz aur khoobsurat qira'at karte nahi dekha." }
    ],
    englishBullets: [
      { label: "The Prophet's Exquisite Voice", text: "I heard the Prophet (ﷺ) recite Surah At-Tin in Isha, and I never heard anyone with a sweeter voice or more beautiful recitation than him." }
    ],
    summaryHinglish: "Quran ko achi aur khush-alhan aawaz se padhna sunnat hai, jo sunne walo ke dilo par asar karti hai.",
    summaryEnglish: "Reciting the Quran with a melodious, sincere voice penetrates hearts and reflects prophetic tradition."
  },
  {
    id: 200,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qira'at Ki Mithas", text: "Shu'ba ki riwayat mein mazeed tasdeeq aayi hai ke safar mein Isha ke waqt aapki qira'at intehayi purkashish thi." }
    ],
    englishBullets: [
      { label: "Confirmation of Melodious Travel Recitation", text: "Reaffirms the exceptional beauty and spiritual resonance of the Prophet's recitation during nocturnal journeys." }
    ],
    summaryHinglish: "Safar ki thakan ke bawajood namaz mein khushoo aur qira'at ka husn barqarar rakhna momin ka shewa hai.",
    summaryEnglish: "Maintaining beauty and devotion in prayer even amidst the fatigue of travel is the hallmark of true faith."
  },
  {
    id: 201,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sayyidina Mu'adh (رضي الله عنه) Ki Imamat", text: "Sayyidina Mu'adh Nabi (ﷺ) ke saath Isha padhte aur phir apni qaum mein ja kar unhe namaz padhate. Ek raat unhone Surah Al-Baqarah shuru kar di." },
      { label: "Mehnat-Kash Namazi Ka Masla", text: "Ek shakhs ne lambi qira'at dekh kar alag namaz padh li. Jab logo ne use munafiq kaha to woh Rasoolullah (ﷺ) ke paas faryad le kar gaya." },
      { label: "Nabi (ﷺ) Ki Tanbih", text: "Nabi (ﷺ) ne Mu'adh se farmaya: 'Aye Mu'adh! Kya tum logo ko aazmaish (fitne) mein daalna chahte ho? Tum 'Wash-shamsi wa duhaha', 'Sabbihisma Rabbika', aur 'Wal-layli idha yaghsha' jaisi suratein kyun nahi padhte?'" }
    ],
    englishBullets: [
      { label: "Sayyidina Mu'adh Leading His Tribe", text: "Mu'adh prayed Isha with the Prophet (ﷺ) then led his tribe, commencing with Surah Al-Baqarah." },
      { label: "A Hardworking Laborer's Plight", text: "An exhausted agricultural worker separated and prayed alone, facing wrongful accusations until he appealed to the Prophet (ﷺ)." },
      { label: "The Prophet's Direct Admonition", text: "The Prophet (ﷺ) sternly asked: 'Are you putting people to trial, Mu'adh? Why didn't you recite Surah Ash-Shams, Surah Al-A'la, or Surah Al-Layl?'" }
    ],
    summaryHinglish: "Imam ko chahiye ke muqtadiyo ki kamzori aur thakan ka khayal rakhe; be-ja lambi namaz padhana logo ko jamat se door kar sakta hai.",
    summaryEnglish: "Imams must remain sensitive to the fatigue of laborers; excessive length can drive people away from congregational prayer."
  },
  {
    id: 202,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "A-Fattanun Anta Ya Mu'adh", text: "Nabi (ﷺ) ne do ya teen baar farmaya: 'Kya tum fitna barpa karne wale ho, aye Mu'adh?' Aur unhe ausat darje ki suratein padhne ka hukm diya." }
    ],
    englishBullets: [
      { label: "Repeated Warning Against Imposing Hardship", text: "The Prophet (ﷺ) repeated two or three times: 'Are you putting people to severe trial, Mu'adh?' directing him to recite moderate surahs." }
    ],
    summaryHinglish: "Deen mein aasaani peda karna hukm-e-nabawi hai; logon par unki taqat se zyada bojh daalna manaa hai.",
    summaryEnglish: "Facilitating religious ease is an essential prophetic command; burdening worshippers beyond their capacity is prohibited."
  },
  {
    id: 203,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Naujawan Ki Faryad", text: "Us mehnat-kash naujawan ne arz kiya: Ya Rasoolullah! Hum oonto par paani dho kar thak jaate hain, aur Mu'adh ne aakar Surah Baqarah shuru kar di." }
    ],
    englishBullets: [
      { label: "Worker's Genuine Explanation", text: "The young laborer explained that after watering camels and working tirelessly all day, Mu'adh began reciting Surah Al-Baqarah." }
    ],
    summaryHinglish: "Awam aur mazdoor tabqe ki mushkilaat ko samajhna aur unhe namaz mein sahulat dena deeni fariza hai.",
    summaryEnglish: "Acknowledging the physical demands upon working worshippers and lightening prayer for them is a religious obligation."
  },
  {
    id: 204,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mu'tadil Suraton Ki Hidayat", text: "Rasoolullah (ﷺ) ne farmaya: 'Sabbihisma Rabbikal A'la, Wash-Shamsi wa Duhaha, aur Iqra Bismi Rabbika' padha karo." }
    ],
    englishBullets: [
      { label: "Recommended Surahs for Isha", text: "The Messenger of Allah (ﷺ) advised reciting Surah Al-A'la, Surah Ash-Shams, and Surah Al-Alaq during night prayers." }
    ],
    summaryHinglish: "Isha ki jamat mein ausat mufassal suratein padhna masnoon aur muqtadiyo ke liye mufeed tareeqa hai.",
    summaryEnglish: "Reciting medium-length Mufassal surahs during Isha aligns with the sunnah and benefits all worshippers."
  },
  {
    id: 205,
    narrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Ansari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Mas'ud al-Ansari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jamat Se Peeche Hatne Ki Wajah", text: "Ek shakhs ne aakar arz kiya: Ya Rasoolullah! Falan imam ki lambi namaz ki wajah se main subah ki jamat mein aane se katrata hoon." },
      { label: "Nabi (ﷺ) Ka Shadeed Ghazab", text: "Maine Rasoolullah (ﷺ) ko naseehat karte waqt us din se zyada gusse mein kabhi nahi dekha. Aapne farmaya: 'Logo! Tum mein se baaz log nafrat dilane wale hain! Jo koi logo ko namaz padhaye, woh halki padhaye, kyunki unme kamzor, boodhe aur zarooratmand hote hain.'" }
    ],
    englishBullets: [
      { label: "Hesitation Due to Lengthy Prayers", text: "A man complained that he delayed attending morning congregational prayer because a certain leader prolonged it excessively." },
      { label: "Unprecedented Prophetic Anger", text: "The narrator observed the Prophet (ﷺ) angrier in admonition than ever before, declaring: 'O people, among you are those who repel others! Whoever leads people in prayer must be brief, for among them are the weak, aged, and those with urgent needs'." }
    ],
    summaryHinglish: "Imam ki be-ja lambi namaz agar logo ko jamat se bhagane ka sabab bane to yeh shadeed na-pasandeeda amal hai.",
    summaryEnglish: "Prolonging prayer so much that worshippers are repelled from the congregation incurs severe prophetic censure."
  },
  {
    id: 206,
    narrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Ansari (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Mas'ud al-Ansari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nafarat Phailane Ki Mumani'at", text: "Is riwayat mein bhi Nabi (ﷺ) ke us farman ki tasdeeq hai ke namaz mein tangee peda kar ke logon ko deen aur jamat se door na kiya jaye." }
    ],
    englishBullets: [
      { label: "Prohibition of Repelling Worshippers", text: "Reaffirms the Prophet's stern command against creating hardship that repels worshippers from congregational devotion." }
    ],
    summaryHinglish: "Deen-e-Islam aasaani aur rehmat ka paigham hai, ibadaat mein sakhti baratna maqsad-e-shariat ke khilaf hai.",
    summaryEnglish: "Islam represents mercy and ease; imposing uncalled-for rigidity in worship contradicts Islamic objectives."
  },
  {
    id: 207,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jamat Aur Tanha Namaz Ka Farq", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi logo ko namaz padhaye to woh takhfeef (halka-pan) ikhtiyar kare, kyunki unme chote, bade, kamzor aur mareez hote hain. Aur jab akela padhe to jitna chahe lamba padhe.'" }
    ],
    englishBullets: [
      { label: "Leading vs. Individual Prayer", text: "The Messenger of Allah (ﷺ) instructed: 'When any of you leads people in prayer, let him make it light, for among them are the young, elderly, weak, and sick. But when he prays alone, he may prolong it as much as he wishes'." }
    ],
    summaryHinglish: "Jamat ki imamat mein kamzoron ki ri'ayat farz hai, jabke akele mein insaan jitna chahe lamba qayam o sujood kare.",
    summaryEnglish: "Considering the vulnerable is mandatory when leading others, while voluntary solo prayer permits unlimited extension."
  },
  {
    id: 208,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se, Hammam ibn Munabbih ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him), via Hammam ibn Munabbih:",
    hinglishBullets: [
      { label: "Boodho Aur Bimaroon Ki Ri'ayat", text: "Nabi (ﷺ) ne farmaya ke jamat ke dauran kamzoron aur hajat-mando ke aehwal ka lihaz rakhna imam par wajib hai." }
    ],
    englishBullets: [
      { label: "Consideration for the Frail and Needy", text: "The Prophet (ﷺ) reiterated that accommodating the frail and those with pressing obligations is obligatory upon the prayer leader." }
    ],
    summaryHinglish: "Imam ko apni marzi ke bajaye poori jamat ke haalaat aur sahulat ka nigahban hona chahiye.",
    summaryEnglish: "The prayer leader must serve as a guardian of the congregation's welfare rather than indulging personal preferences."
  },
  {
    id: 209,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third transmission from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Karu-Bari Logo Ki Ri'ayat", text: "Rasoolullah (ﷺ) ne farmaya: 'Namaz halki padhao kyunki logo mein kamzor, beemar aur woh log bhi hote hain jinko zaroori kaam hote hain.'" }
    ],
    englishBullets: [
      { label: "Accommodating Those with Pressing Business", text: "The Messenger of Allah (ﷺ) commanded lightening congregational prayer because worshippers include the sick, weak, and those with urgent affairs." }
    ],
    summaryHinglish: "Dunyawi jaiz zarooriyat aur masroofiyat rakhne walo ka aehteram karna deeni nizam ka hissa hai.",
    summaryEnglish: "Respecting the legitimate worldly responsibilities of congregants is an integral part of Islamic guidance."
  },
  {
    id: 210,
    narrator: "Riwayat hai: Abu Bakr ibn Abdur Rahman se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Bakr ibn Abdur Rahman, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Halki Namaz Ka Shar'i Hukm", text: "Nabi-e-Kareem (ﷺ) ne imamo ko jamat ki namaz ko mukhtasar magar mukammal rakhne ki takeed farmayi." }
    ],
    englishBullets: [
      { label: "Guideline for Concise Yet Complete Prayer", text: "The Prophet (ﷺ) emphasized that congregational prayer must remain brief without compromising its full essential components." }
    ],
    summaryHinglish: "Namaz ki takhfeef ka matlab arkaan mein jaldi-baazi nahi, balki qira'at ko aasaani ke ddayre mein rakhna hai.",
    summaryEnglish: "Lightening the prayer does not mean rushing pillars, but keeping recitation reasonably manageable."
  },
  {
    id: 211,
    narrator: "Riwayat hai: Sayyidina Uthman ibn Abi al-As (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Uthman ibn Abi al-As (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kamzor Tareen Shakhs Ka Andaza", text: "Rasoolullah (ﷺ) ne farmaya: 'Apni qaum ki imamat karo, aur unme jo sab se kamzor shakhs ho uski taqat ke mutabiq namaz padhao, aur aisa mu'azzin muqarrar karo jo azaan par ujrat na le.'" }
    ],
    englishBullets: [
      { label: "Pacing by the Weakest Member", text: "The Messenger of Allah (ﷺ) commanded: 'Lead your people in prayer, gauge its pace by the weakest among them, and appoint a caller to prayer who takes no wage for his adhan'." }
    ],
    summaryHinglish: "Imam ko jamat ke sab se za'eef aur beemar fard ke hisab se raftaar rakhni chahiye taake sab ko aasaani ho.",
    summaryEnglish: "A prayer leader must set the prayer pace according to the most vulnerable worshipper in the gathering."
  },
  {
    id: 212,
    narrator: "Riwayat hai: Sayyidina Uthman ibn Abi al-As (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Uthman ibn Abi al-As (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Wasiyat", text: "Rasoolullah (ﷺ) ne unhe unki qaum ka imam banate waqt sab se zaroori baat yeh wasiyat farmayi ke namaz mein sab se za'eef aadmi ki ri'ayat karna." }
    ],
    englishBullets: [
      { label: "Prophetic Charge to Leaders", text: "Upon appointing him as imam, the Prophet's paramount counsel was to accommodate the weakest individual among his followers." }
    ],
    summaryHinglish: "Imamat ek zimmedari hai jisme rafaqat aur narm-dili sab se ahem siffat hai.",
    summaryEnglish: "Religious leadership demands empathy and gentle forbearance toward all constituents."
  },
  {
    id: 213,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Halki Aur Mukammal Namaz", text: "Rasoolullah (ﷺ) ki namaz sab se zyada mukhtasar (halki) aur sab se zyada kamil o mukammal hoti thi." }
    ],
    englishBullets: [
      { label: "Brief Yet Complete Worship", text: "The prayer of the Messenger of Allah (ﷺ) was the most concise yet the most flawless and complete." }
    ],
    summaryHinglish: "Nabi (ﷺ) ki namaz halki hone ke bawajood arkaan ke aehteram aur khushoo mein mukammal tareen thi.",
    summaryEnglish: "Prophetic prayer was concise without compromising supreme perfection, calmness, and spiritual depth."
  },
  {
    id: 214,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kamil Namaz Ka Wasaf", text: "Rasoolullah (ﷺ) un sab logo mein se the jinki namaz sab se halki aur kamil hua karti thi." }
    ],
    englishBullets: [
      { label: "Perfection in Lightness", text: "The Messenger of Allah (ﷺ) was exemplary in keeping prayer effortlessly light while maintaining full excellence." }
    ],
    summaryHinglish: "Behtareen ibadat woh hai jisme sahulat bhi ho aur Allah ke samne poora khuzoo o khushoo bhi.",
    summaryEnglish: "True spiritual excellence harmonizes practical ease with sincere, serene reverence before Allah."
  },
  {
    id: 215,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bemisaal Imamat", text: "Maine Rasoolullah (ﷺ) se zyada halki aur mukammal namaz padhane wala koi imam kabhi nahi dekha." }
    ],
    englishBullets: [
      { label: "Unmatched Leadership in Prayer", text: "I never prayed behind any leader whose prayer was lighter and more complete than that of the Prophet (ﷺ)." }
    ],
    summaryHinglish: "Sahaba-e-Kiram Nabi-e-Akram (ﷺ) ki namaz ke aitadal aur khushoo ki ta-umr gawaahi dete rahe.",
    summaryEnglish: "The Companions consistently bore witness to the peerless equilibrium of the Prophet's prayer."
  },
  {
    id: 216,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bache Ke Rone Par Takhfeef", text: "Rasoolullah (ﷺ) namaz mein kisi chote bache ke rone ki aawaz sunte jo apni maa ke saath hota, to aap foran choti surah padh kar namaz mukhtasar kar dete taake maa bechain na ho." }
    ],
    englishBullets: [
      { label: "Shortening Prayer for a Crying Infant", text: "The Messenger of Allah (ﷺ) would hear an infant crying in the company of his mother during prayer, and he would recite a brief surah out of compassion for the mother." }
    ],
    summaryHinglish: "Bache ke rone par namaz mukhtasar karna Nabi (ﷺ) ki azeem rehmat aur shafqat ki misaal hai.",
    summaryEnglish: "Shortening the congregational prayer upon hearing a baby cry exemplifies the Prophet's sublime mercy."
  },
  {
    id: 217,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Maa Ki Bechaini Ka Ehsaas", text: "Nabi (ﷺ) ne farmaya: 'Main namaz lambi padhane ka irada karta hoon, phir kisi bache ke rone ki aawaz sun kar uski maa ki beqarari ke khayal se namaz mukhtasar kar deta hoon.'" }
    ],
    englishBullets: [
      { label: "Compassion for Maternal Distress", text: "The Prophet (ﷺ) said: 'I stand up intending to prolong prayer, but upon hearing a child cry, I shorten it knowing the deep distress his mother feels'." }
    ],
    summaryHinglish: "Ibadat ke dauran bhi doosro ki pareshani aur dukh ka ehsaas karna rooh-e-islam hai.",
    summaryEnglish: "Demonstrating active consideration for maternal hardship even while in prayer embodies the true soul of Islam."
  },
  {
    id: 218,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Arkaan-e-Namaz Mein Aitadal", text: "Nabi (ﷺ) ka ruku, sajda, ruku se sar uthane ke baad ka qayam, aur do sajdon ke darmian ka baithna—yeh sab taqreeban ek barabar waqt ke hote the." }
    ],
    englishBullets: [
      { label: "Symmetry Among Prayer Pillars", text: "The bowing, prostrations, standing after bowing, and sitting between the two prostrations of the Prophet (ﷺ) were almost equal in duration." }
    ],
    summaryHinglish: "Namaz ke tamam arkaan (ruku, qawmah, sujud, jalsa) ko ek jaisa motadil waqt dena mustahab aur sunnat hai.",
    summaryEnglish: "Maintaining proportional duration across bowing, standing upright, and prostrating reflects ideal sunnah balance."
  },
  {
    id: 219,
    narrator: "Riwayat hai: Hakam se, unhone Abdur Rahman ibn Abi Layla aur Sayyidina Al-Bara' (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Hakam, via Abdur Rahman ibn Abi Layla, from Sayyidina Al-Bara' (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kufa Mein Sunnat Ka Qayam", text: "Unhone Kufa mein logon ke samne Sayyidina Al-Bara' (رضي الله عنه) ki namaz dekhi jisme ruku, qayam aur sajde poori barabari aur itminan se ada kiye gaye the." }
    ],
    englishBullets: [
      { label: "Demonstrating the Sunnah in Kufa", text: "Witnessed Sayyidina Al-Bara' model the balanced prayer where bowing, standing upright, and prostrations were harmoniously proportional." }
    ],
    summaryHinglish: "Sahaba-e-Kiram har shehar mein logo ko Nabi (ﷺ) ki sunnat ke azaem arkaan sikhate the.",
    summaryEnglish: "The Companions faithfully transmitted and embodied the precise prophetic prayer across every city."
  },
  {
    id: 220,
    narrator: "Riwayat hai: Hakam ke doosre tareeq se, Sayyidina Al-Bara' (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through another chain from Hakam, from Sayyidina Al-Bara' (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Motadil Namaz Ki Wazahath", text: "Rasoolullah (ﷺ) ke ruku, sujud aur jalsa ka waqt aik jaisa hota tha, jisme koi rukn be-ja chota ya bada nahi tha." }
    ],
    englishBullets: [
      { label: "Proportional Equilibrium", text: "The Prophet's bowing, prostrations, and pause between them were held for harmonious, virtually identical lengths." }
    ],
    summaryHinglish: "Namaz ke har hisse ko uska poora haq dena khushoo aur itminan ka ahem tareen baais hai.",
    summaryEnglish: "Giving each element of prayer its due time cultivates tranquility and true presence of heart."
  },
  {
    id: 221,
    narrator: "Riwayat hai: Thabit se, Sayyidina Anas ibn Malik (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Thabit, via Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qawmah Aur Jalsa Ki Lambaai", text: "Sayyidina Anas ne farmaya: 'Main tumhein Rasoolullah (ﷺ) jaisi namaz padhata hoon: aap ruku se sar utha kar itni der seedhe khade rehte ke dekhne wala samajhta ke aap bhool gaye hain, aur do sajdon ke darmian itni der baithte ke lagta aap bhool gaye hain.'" }
    ],
    englishBullets: [
      { label: "Prolonged Standing and Sitting", text: "Sayyidina Anas stated: 'I pray with you as I saw the Prophet pray: when he raised his head from bowing, he stood upright so long one would think he had forgotten, and between prostrations he paused so long one would assume he had forgotten'." }
    ],
    summaryHinglish: "Ruku ke baad itminan se seedha khada hona aur do sajdon ke darmian sukoon se baithna zaroori sunnat hai.",
    summaryEnglish: "Standing upright calmly after bowing and sitting unhurriedly between prostrations are indispensable sunnahs."
  },
  {
    id: 222,
    narrator: "Riwayat hai: Thabit ke doosre tareeq se, Sayyidina Anas ibn Malik (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through another chain from Thabit, via Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Itminan-e-Namaz Ki Tasdeeq", text: "Maine Rasoolullah (ﷺ) se behtar halki magar mukammal namaz kisi ki nahi dekhi jisme har rukn ka itminan poora kiya jata tha." }
    ],
    englishBullets: [
      { label: "Confirmation of Tranquil Perfection", text: "Reaffirms that no prayer surpassed the Prophet's in blending light pace with complete, deliberate composure in every posture." }
    ],
    summaryHinglish: "Namaz mein jald-baazi se parhez karna aur har rukn mein 'ta'deel-e-arkaan' barqarar rakhna wajib jaisa ahem hai.",
    summaryEnglish: "Avoiding haste and ensuring complete composure in every posture is essential for valid worship."
  },
  {
    id: 223,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Ki Pairwi Ka Tareeqa", text: "Sahaba-e-Kiram jab Rasoolullah (ﷺ) ke peeche namaz padhte, to jab aap 'Sami'allahu liman hamidah' keh kar ruku se uthte to koi shakhs sajde ke liye apni kamar nahi jhukata tha jab tak ke Rasoolullah (ﷺ) apni peshani zameen par na rakh dete." }
    ],
    englishBullets: [
      { label: "Strict Sequential Following of the Imam", text: "When praying behind the Prophet (ﷺ), after he said 'Sami'allahu liman hamidah', none of the Companions bent his back until the Messenger of Allah had placed his forehead upon the ground." }
    ],
    summaryHinglish: "Muqtadi ko chahiye ke jab tak imam mukammal sajde mein na chala jaye, tab tak jhukne ki shuruat na kare.",
    summaryEnglish: "A follower behind an Imam must not initiate prostration until the leader's forehead is fully on the earth."
  },
  {
    id: 224,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) se (aur woh sache the):",
    narratorEnglish: "Narrated by Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him)—and he was fully truthful:",
    hinglishBullets: [
      { label: "Ghair-Jald-baazi Ki Gawahi", text: "Unhone qasam kha kar tasdeeq ki ke hum mein se koi shakhs apni peeth nahi jhukata tha jab tak Nabi (ﷺ) sajde mein na pahunch jaate, uske baad hum sajde mein jaate the." }
    ],
    englishBullets: [
      { label: "Testimony of Unhurried Succession", text: "He verified with solemn sincerity: 'None of us bent our back until the Prophet (ﷺ) had prostrated, and only then did we descend into prostration'." }
    ],
    summaryHinglish: "Imam se aage badhna ya uske sath sath jhukna galat hai; har amal imam ke baad hona chahiye.",
    summaryEnglish: "Preceding or moving simultaneously with the Imam is impermissible; actions must sequentially follow."
  },
  {
    id: 225,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ruku Aur Sajde Ki Pairwi", text: "Sahaba Rasoolullah (ﷺ) ke jhukne ke baad hi ruku karte the, aur aapke zameen par theharne ke baad hi sajda karte the." }
    ],
    englishBullets: [
      { label: "Sequential Bowing and Prostration", text: "The Companions bowed only after the Prophet (ﷺ) had bowed, and prostrated only after he was firmly settled upon the ground." }
    ],
    summaryHinglish: "Jamat ki namaz ka husn yeh hai ke tamaam muqtadi ek nizam aur tarteeb ke sath imam ke peeche chalein.",
    summaryEnglish: "The beauty of congregational worship lies in disciplined, synchronized movement following the Imam."
  },
  {
    id: 226,
    narrator: "Riwayat hai: Sayyidina Al-Bara' ibn Azib (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Al-Bara' ibn Azib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajde Ki Deed", text: "Hum mein se koi apni peeth nahi modta tha yahan tak ke hum dekh lete ke Rasoolullah (ﷺ) sajde mein ja chuke hain." }
    ],
    englishBullets: [
      { label: "Visual Confirmation of Prostration", text: "None among us bent his back until we visually confirmed that the Messenger of Allah (ﷺ) had reached the posture of prostration." }
    ],
    summaryHinglish: "Imam ke harkaat o sakanaat ka mutala'a kar ke hi apne arkaan shuru karne chahiye.",
    summaryEnglish: "Followers should ensure the Imam has settled into a posture before initiating their own transition."
  },
  {
    id: 227,
    narrator: "Riwayat hai: Amr ibn Maymoon se, Sayyidina Abdullah ibn Yazid aur Sayyidina Al-Bara' (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Amr ibn Maymoon, from Sayyidina Abdullah ibn Yazid, via Sayyidina Al-Bara' (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Muqtadiyon Ki Ita'at Ka Me'yar", text: "Nabi-e-Akram (ﷺ) ke sahaba ki namaz aisi muntazam thi ke ek fard bhi imam se pehle harkat nahi karta tha." }
    ],
    englishBullets: [
      { label: "Standard of Obedience in Prayer", text: "The Companions' discipline was so immaculate that not a single worshipper moved prematurely ahead of the Prophet (ﷺ)." }
    ],
    summaryHinglish: "Sahaba-e-Kiram ka amal hamare liye jamat ki ita'at aur ta'zeem ka aala tareen namoona hai.",
    summaryEnglish: "The disciplined devotion of the Companions serves as the supreme model of unity behind the Imam."
  },
  {
    id: 228,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abi Awfa (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abi Awfa (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ruku Se Uthne Ki Masnoon Dua", text: "Jab Rasoolullah (ﷺ) ruku se apni kamar seedhi farmate to yeh dua padhte: 'Sami'allahu liman hamidah. Allahumma Rabbana lakal hamd, mil'as-samawati wa mil'al-ardi wa mil'a ma shi'ta min shay'in ba'd'." }
    ],
    englishBullets: [
      { label: "Supplication Upon Rising from Bowing", text: "When the Messenger of Allah (ﷺ) straightened his back from ruku, he recited: 'Allah listens to whoever praises Him. O Allah, our Lord! To You belongs all praise, filling the heavens, filling the earth, and filling whatever else You will thereafter'." }
    ],
    summaryHinglish: "Ruku se uth kar Allah Ta'ala ki azeem tareen hamd bayan karna aasman o zameen ki wusa'at ko noor se bhar deta hai.",
    summaryEnglish: "Praising Allah upon rising from bowing with boundless adoration fills the heavens and the earth with light."
  },
  {
    id: 229,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abi Awfa (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Abi Awfa (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Gunaho Se Paaki Ki Dua", text: "Rasoolullah (ﷺ) ruku ke baad yeh bhi padhte: 'Allahumma tahhirni bith-thalji wal-baradi wal-ma'il-barid; Allahumma tahhirni minadh-dhunoobi wal-khataya kama yunaqqa ath-thawbul-abyadu minad-danas' (Aye Allah! Mujhe barf, oley aur thande paani se paak kar de, aur mujhe gunaho se aise saaf kar de jaise safed kapda mail se saaf kiya jata hai)." }
    ],
    englishBullets: [
      { label: "Dua for Complete Purification", text: "The Prophet (ﷺ) also supplicated after ruku: 'O Allah! Purify me with snow, hail, and cool water; O Allah! Cleanse me of sins and shortcomings as a pristine white garment is cleansed of all stains'." }
    ],
    summaryHinglish: "Thande paani aur barf se paaki ki dua rooh ke gunaho ki jalan ko bujhane aur dil ko dho daalne ka behtareen zariya hai.",
    summaryEnglish: "Seeking purification through snow and ice symbolizes extinguishing the inner heat and stain of sins."
  },
  {
    id: 230,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abi Awfa (رضي الله عنه) se, Shu'ba ke hawale se:",
    narratorEnglish: "Narrated through Shu'ba, from Sayyidina Abdullah ibn Abi Awfa (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Maghfirat Ki Dua Ki Tasdeeq", text: "Is sanad se bhi ruku se uthne ke baad azeem hamd aur paaki maangne ki dua sabit hai." }
    ],
    englishBullets: [
      { label: "Corroboration of Cleansing Prayer", text: "Reaffirms the profound supplication of praise and spiritual cleansing uttered upon rising from ruku." }
    ],
    summaryHinglish: "Ruku ke foran baad dua mangna qabooliyat ka azeem lamha hota hai.",
    summaryEnglish: "The standing posture immediately after bowing is a blessed moment for the acceptance of sincere supplications."
  },
  {
    id: 231,
    narrator: "Riwayat hai: Shu'ba ke tareeq se, Mu'adh aur Yazid ke alfaaz ke sath:",
    narratorEnglish: "Narrated through Shu'ba with variants from Mu'adh and Yazid:",
    hinglishBullets: [
      { label: "Alfaaz Ki Wazahath", text: "Mu'adh ki riwayat mein 'safed kapda mail-kuchail se paak kiya jata hai' ke alfaaz hain, aur Yazid ki riwayat mein 'durd' (gandagi) ka lafz aaya hai." }
    ],
    englishBullets: [
      { label: "Linguistic Clarification", text: "Mu'adh's narration specifies 'cleansed from filth', while Yazid's transmission uses the expression 'cleansed from dirt'." }
    ],
    summaryHinglish: "Muhadditheen ne Nabi (ﷺ) ke alfaaz ke har har lafz ko azeem ehtiyat se mehfooz farmaya.",
    summaryEnglish: "Hadith scholars preserved every precise word uttered by the Prophet with utmost meticulous care."
  },
  {
    id: 232,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azeem Qawmah Ki Dua", text: "Rasoolullah (ﷺ) jab ruku se sar uthate to farmate: 'Rabbana lakal hamd, mil'as-samawati wa mil'al-ardi wa mil'a ma shi'ta min shay'in ba'd. Ahlath-thana'i wal-majd, ahaqqu ma qalal-abdu wa kulluna laka abd. Allahumma la mani'a lima a'tayta, wala mu'tiya lima mana'ta, wala yanfa'u dhal-jaddi minkal-jadd'." },
      { label: "Dua Ka Mafhoom", text: "'Aye ta'reef aur buzurgi ke laaiq Rab! Sab se sachi baat jo bande ne kahi—aur hum sab Tere bande hain: Jo Tu de use koi rokne wala nahi, aur jise Tu rok le use koi dene wala nahi, aur kisi daulatmand ko uski daulat Tere azaab se nahi bacha sakti.'" }
    ],
    englishBullets: [
      { label: "The Supreme Dua of Standing", text: "Upon rising from bowing, the Messenger of Allah (ﷺ) said: 'Our Lord, to You belongs all praise, filling the heavens, filling the earth, and filling whatever else You will thereafter. Worthy of praise and glory! The truest words a servant can utter—and all of us are Your servants: O Allah, none can withhold what You give, none can give what You withhold, and no fortune can benefit the fortunate against Your will'." }
    ],
    summaryHinglish: "Namaz mein Allah Ta'ala ki qudrat aur kibriyaee ka iqrar insaan ke dil se ghuroor aur takabbur ko jadd se mita deta hai.",
    summaryEnglish: "Confessing Allah's absolute sovereignty after bowing eradicates arrogance and anchors humility within the heart."
  },
  {
    id: 233,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zameen o Aasman Ki Hamd", text: "Rasoolullah (ﷺ) ruku se uthne par farmate: 'Allahumma Rabbana lakal hamd, mil'as-samawati wa mil'al-ardi wa ma baynahuma wa mil'a ma shi'ta min shay'in ba'd' (Aasmano, zameen aur jo kuch inke darmiyan hai uske bharne ke barabar ta'reef)." }
    ],
    englishBullets: [
      { label: "Praise Filling Space Between Heavens and Earth", text: "Upon rising from bowing, the Prophet (ﷺ) prayed: 'O Allah, our Lord! To You belongs all praise filling the heavens, filling the earth, filling whatever lies between them, and filling whatever else You will thereafter'." }
    ],
    summaryHinglish: "Kaayenaat ki har shai Allah ki tasbih karti hai, aur yeh dua un sab tasbeehat ka ihata karti hai.",
    summaryEnglish: "This expansive supplication encompasses the universal praise vibrating throughout all celestial creation."
  },
  {
    id: 234,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mukhtasar Sanad Ki Riwayat", text: "Is riwayat mein 'wa mil'a ma shi'ta min shay'in ba'd' tak ke alfaaz bayan kiye gaye hain." }
    ],
    englishBullets: [
      { label: "Variant Recital of the Standing Supplication", text: "Transmits the phrase 'and filling whatever else You will thereafter' without recording the remaining phrases." }
    ],
    summaryHinglish: "Namaz mein qawmah ki mukhtalif masnoon duaon ko yaad karna aur padhna ibadat ko roohani banata hai.",
    summaryEnglish: "Memorizing and rotating authentic supplications in the standing posture enriches one's spiritual experience."
  },
  {
    id: 235,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Wisaal Se Pehle Parda Uthana", text: "Rasoolullah (ﷺ) ne apni marz-e-wafaat ke dauran apne hujre ka parda uthaya, to dekha ke log Sayyidina Abu Bakr (رضي الله عنه) ke peeche saffon mein khade namaz padh rahe the." },
      { label: "Khushkhabri Aur Hukm", text: "Aapne farmaya: 'Aye logo! Nabuwwat ki khushkhabriyon mein se ab ache khwab ke siwa kuch baaqi nahi bacha jise musalman dekhta hai ya use dikhaya jata hai.'" },
      { label: "Ruku Aur Sajde Ka Hukm", text: "'Khabardar! Mujhe ruku aur sajde mein Quran padhne se mana kiya gaya hai. Chunanche ruku mein Rabbe Azeem ki azmat bayan karo, aur sajde mein khoob dil laga kar dua maango, kyunki woh tumhari dua qabool hone ka sab se ahem muqam hai.'" }
    ],
    englishBullets: [
      { label: "Lifting the Chamber Curtain Before Demise", text: "During his final illness, the Messenger of Allah (ﷺ) withdrew the curtain of his apartment and beheld the people standing in neat ranks praying behind Abu Bakr." },
      { label: "Remaining Glad Tidings of Prophethood", text: "He said: 'O people! Nothing remains of the glad tidings of prophethood except righteous dreams seen by a Muslim or shown to him'." },
      { label: "Prohibition and Instruction in Ruku and Sujood", text: "'Beware! I have been forbidden from reciting the Quran while bowing or prostrating. As for bowing, glorify therein your Supreme Lord; as for prostration, strive intensely in supplication, for it is most worthy of being answered'." }
    ],
    summaryHinglish: "Ruku aur sajde mein Quran ki tilawat haraam hai; ruku Allah ki azmat ke liye aur sajda azeem duaon ki qabooliyat ka muqam hai.",
    summaryEnglish: "Reciting the Quran during bowing and prostration is forbidden; reserve ruku for glorification and sujud for heartfelt supplication."
  },
  {
    id: 236,
    narrator: "Riwayat hai: Abdullah ibn Ma'bad Az-Zimmani se, Sayyidina Ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abdullah ibn Ma'bad Az-Zimmani, via Sayyidina Ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajde Mein Dua Ki Fazeelat", text: "Nabi (ﷺ) ne farmaya ke sajda dua ki qabooliyat ka sab se qareebi zariya hai, isme kasrat se duayein mangni chahiye." }
    ],
    englishBullets: [
      { label: "Preeminence of Supplication in Sujood", text: "The Prophet (ﷺ) declared that prostration provides the most certain avenue for prayers to be answered, urging frequent supplication therein." }
    ],
    summaryHinglish: "Banda jab sajde mein hota hai to woh Allah ke sab se qareeb hota hai, is liye sajde mein apni hajatain pesh karni chahiye.",
    summaryEnglish: "A worshipper is closest to Allah in prostration; hence sincere needs should be poured out during sujood."
  },
  {
    id: 237,
    narrator: "Riwayat hai: Ameerul Momineen Sayyidina Ali ibn Abi Talib (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Commander of the Faithful Sayyidina Ali ibn Abi Talib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chaar Cheezon Se Mumani'at", text: "Rasoolullah (ﷺ) ne mujhe ruku aur sajde mein Quran padhne se, sone ki angoothi pehanne se, resham (qissi) ke libas se, aur zard (kusumbh) range hue kapde se mana farmaya." }
    ],
    englishBullets: [
      { label: "Four Specific Prohibitions", text: "The Messenger of Allah (ﷺ) forbade me from reciting the Quran while bowing or prostrating, wearing gold rings, donning silk-embroidered garments (qissi), and wearing garments dyed with safflower." }
    ],
    summaryHinglish: "Namaz mein ruku aur sajde ki halat mein Quran padhna manaa hai, aur mardo ke liye sona aur resham haraam hai.",
    summaryEnglish: "Reciting the Quran while bowing or prostrating is prohibited, just as gold and silk are impermissible for men."
  },
  {
    id: 238,
    narrator: "Riwayat hai: Sayyidina Ali ibn Abi Talib (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Ali ibn Abi Talib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ruku Aur Sajde Mein Qira'at Ki Mumani'at", text: "Unhone farmaya: Mujhe mere mehboob (ﷺ) ne ruku aur sajde mein Quran padhne se mana farmaya hai." }
    ],
    englishBullets: [
      { label: "Reiteration of Prohibition in Ruku and Sujood", text: "He stated: 'My beloved Prophet (ﷺ) strictly forbade me from reciting the Quran while bowing or prostrating'." }
    ],
    summaryHinglish: "Quran ka muqam qayam (khade hone) ki halat hai; ruku aur sajda ajzi aur tasbih ke liye makhsoos hain.",
    summaryEnglish: "The dignified posture of standing is designated for Quranic recitation, while bowing and prostration are set for humility and glorification."
  },
  {
    id: 239,
    narrator: "Riwayat hai: Sayyidina Ali ibn Abi Talib (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Ali ibn Abi Talib (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tasdeeq-e-Hukm", text: "Is riwayat mein bhi ruku aur sajde mein qira'at ki mumani'at par ittefaq marwi hai." }
    ],
    englishBullets: [
      { label: "Corroboration from Sayyidina Ali", text: "Reaffirms the unbroken consensus prohibiting Quranic recitation while in the postures of bowing and prostration." }
    ],
    summaryHinglish: "Shariat ke har adab ki pabandi namaz ko noor aur qubooliyat bakhshti hai.",
    summaryEnglish: "Observing every detailed protocol of prayer infuses worship with light and acceptance."
  },
  {
    id: 240,
    narrator: "Riwayat hai: Sayyidina Ali (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Ali (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Farman", text: "'Mere mehboob ne mujhe mana farmaya ke main ruku ya sajde ki halat mein Quran ki tilawat karoon.'" }
    ],
    englishBullets: [
      { label: "Affectionate Acknowledgment of Prohibition", text: "'My beloved (ﷺ) instructed me never to recite the Holy Quran while in bowing or prostration'." }
    ],
    summaryHinglish: "Sahaba-e-Kiram Nabi (ﷺ) ke har hukm ko poore ishq aur itaat ke sath qubool karte the.",
    summaryEnglish: "The Companions embraced every instruction of the Prophet with profound love and uncompromising obedience."
  },
  {
    id: 241,
    narrator: "Riwayat hai: Zuhri, Zayd ibn Aslam aur Sayyidina Ali (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Az-Zuhri and Zayd ibn Aslam, from Sayyidina Ali (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajde Ki Mumani'at Ka Zikr", text: "Riwayat ke mukhtalif asaneed mein sajde ke andar qira'at ki mumani'at ka khusoosi zikr mojood hai." }
    ],
    englishBullets: [
      { label: "Explicit Mention of Prostration", text: "Multiple transmission routes explicitly affirm the restriction against Quranic recitation during prostration." }
    ],
    summaryHinglish: "Sajda bandagi ki aakhri inteha hai jisme banda apne ma'bood ke aage apni ajezana duaen pesh karta hai.",
    summaryEnglish: "Prostration represents the zenith of servant hood where a believer pours out humble supplications."
  },
  {
    id: 242,
    narrator: "Riwayat hai: Sayyidina Ali (رضي الله عنه) ke ek aur tareeq se:",
    narratorEnglish: "Narrated through another route from Sayyidina Ali (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ruku Ki Mumani'at", text: "Is sanad mein ruku mein tilawat na karne ka zikr hai." }
    ],
    englishBullets: [
      { label: "Focus on Bowing Prohibition", text: "Transmits the explicit prohibition against reciting the Quran while in the state of bowing." }
    ],
    summaryHinglish: "Ruku mein 'Subhana Rabbiyal Azeem' keh kar Rab ki kibriyaee bayan karna sunnat hai.",
    summaryEnglish: "Declaring Allah's majestic grandeur through 'Subhana Rabbiyal Azeem' constitutes the sunnah of bowing."
  },
  {
    id: 243,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ruku Mein Tilawat Ki Mumani'at", text: "Unhone farmaya: Mujhe ruku ki halat mein Quran padhne se mana kiya gaya hai." }
    ],
    englishBullets: [
      { label: "Prohibition Affirmed by Ibn Abbas", text: "He affirmed: 'I was expressly forbidden from reciting the Quran while in the posture of bowing'." }
    ],
    summaryHinglish: "Ibn Abbas (رضي الله عنه) ki yeh riwayat Ali (رضي الله عنه) ki riwayat ki mukammal taeed karti hai.",
    summaryEnglish: "Ibn Abbas's testimony provides powerful independent corroboration to Sayyidina Ali's narration."
  },
  {
    id: 244,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Rab Ke Sab Se Qareeb Lamha", text: "Rasoolullah (ﷺ) ne farmaya: 'Banda apne Rab ke sab se zyada qareeb us waqt hota hai jab woh sajde ki halat mein hota hai, pas (sajde mein) kasrat se dua maanga karo.'" }
    ],
    englishBullets: [
      { label: "Closest Proximity to the Divine", text: "The Messenger of Allah (ﷺ) declared: 'A servant is nearest to his Lord when he is in prostration, so supplicate abundantly therein'." }
    ],
    summaryHinglish: "Sajda insaan ko Allah ki qurbat ke aala tareen darje par pahocha deta hai; yahan mangi gayi dua radd nahi hoti.",
    summaryEnglish: "Prostration elevates a servant to the closest proximity to Allah; supplications made in this posture are profoundly beloved."
  },
  {
    id: 245,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajde Ki Masnoon Maghfirat Dua", text: "Rasoolullah (ﷺ) sajde mein yeh dua padha karte the: 'Allahumma-ghfir li dhanbi kullahu: diqqahu wa jillahu, wa awwalahu wa akhirahu, wa alaniyatahu wa sirrahu' (Aye Allah! Mere tamaam gunah maaf farma de: chote aur bade, pehle aur pichle, khule aur chupe hue)." }
    ],
    englishBullets: [
      { label: "Comprehensive Supplication in Sujood", text: "The Messenger of Allah (ﷺ) used to say in prostration: 'O Allah! Forgive me all my sins: the minor and major, the first and the last, the open and the secret'." }
    ],
    summaryHinglish: "Yeh dua tamaam gunaho ki bakhshish ka azeem zariya hai, ise sajdon mein laazmi padhna chahiye.",
    summaryEnglish: "This comprehensive prayer seeks pardon for every category of wrongdoing and is deeply recommended in prostration."
  },
  {
    id: 246,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ruku Aur Sajde Ki Masnoon Dua", text: "Rasoolullah (ﷺ) ruku aur sajde mein kasrat se yeh dua padhte the: 'Subhanakallahumma Rabbana wa bihamdika Allahumma-ghfir li' (Aye Allah, hamare Rab! Tu paak hai aur Teri hi ta'reef hai, Aye Allah mujhe bakhsh de). Aap Quran (Surah An-Nasr) ke hukm par amal farmate the." }
    ],
    englishBullets: [
      { label: "Dua Fulfilling Surah An-Nasr", text: "The Messenger of Allah (ﷺ) frequently recited in ruku and sujud: 'Glory be to You, O Allah, our Lord, and praise be to You; O Allah, forgive me,' acting in compliance with the Quranic command in Surah An-Nasr." }
    ],
    summaryHinglish: "Nabi (ﷺ) ne Surah An-Nasr ki aayat 'Fasabbih bihamdi Rabbika wastaghfirh' ko ruku o sajde ki dua bana kar amali taur par apnaaya.",
    summaryEnglish: "The Prophet transformed the divine command of Surah An-Nasr into a living supplication within ruku and sujud."
  },
  {
    id: 247,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Wisaal Se Pehle Kasrat-e-Istighfar", text: "Rasoolullah (ﷺ) apni wisaal se pehle kasrat se yeh dua padhte the: 'Subhanaka wa bihamdika, astaghfiruka wa atoobu ilayk' (Tu paak hai apni hamd ke saath, main Tujh se bakhshish chahta hoon aur Teri taraf tauba karta hoon)." }
    ],
    englishBullets: [
      { label: "Abundant Istighfar Before Demise", text: "Prior to his departure from this world, the Prophet (ﷺ) frequently supplicated: 'Glory be to You and praise be to You; I seek Your forgiveness and turn to You in repentance'." }
    ],
    summaryHinglish: "Zindagi ke aakhri lamhaat mein kasrat se tasbih aur tauba o istighfar karna sunnat-e-nabawi ka azeem paigham hai.",
    summaryEnglish: "Multiplying glorification and repentance as one approaches the end of life reflects noble prophetic guidance."
  },
  {
    id: 248,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Fatah-e-Makkah Ke Baad Ka Amal", text: "Jab se Surah An-Nasr nazil hui, maine Rasoolullah (ﷺ) ko kisi namaz mein aisa nahi dekha jisme aapne ruku o sajde mein 'Subhanakallahumma Rabbana wa bihamdika Allahumma-ghfir li' na padha ho." }
    ],
    englishBullets: [
      { label: "Consistent Practice Post-Victory", text: "Following the revelation of Surah An-Nasr, I never observed the Prophet (ﷺ) offer any prayer without reciting 'Glory be to You, our Lord, and praise; O Allah, forgive me' in his bowing and prostration." }
    ],
    summaryHinglish: "Fatah aur kamyabi ke waqt takabbur ke bajaye shukr, tasbih aur maghfirat talab karna momin ki shaan hai.",
    summaryEnglish: "Meeting success and triumph with deep gratitude, praise, and seeking forgiveness is the true sign of a believer."
  },
  {
    id: 249,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Dua-e-Tauba Ki Pabandi", text: "Nabi (ﷺ) aksar farmate the: 'Subhanallahi wa bihamdihi astaghfirullaha wa atoobu ilayh' aur poochne par bataya ke mujhe meri ummat mein fatah ka nishan dikhaya gaya hai jiske baad is tasbih ka hukm mila." }
    ],
    englishBullets: [
      { label: "Divine Signs and Repentance", text: "The Prophet (ﷺ) frequently recited: 'Glory be to Allah and His praise; I seek Allah's pardon and repent to Him,' explaining that Allah had foretold him signs regarding his nation that called for this praise." }
    ],
    summaryHinglish: "Nematon ki takmeel par Allah ki hamd aur tauba ka izhaar karna darjaat ki bulandi ka baais hai.",
    summaryEnglish: "Expressing divine praise and humble repentance upon the completion of blessings elevates spiritual status."
  },
  {
    id: 250,
    narrator: "Riwayat hai: Ibn Jurayj se, unhone Ata' ibn Abi Rabah se daryaft kiya:",
    narratorEnglish: "Narrated by Ibn Jurayj, who inquired from Ata' ibn Abi Rabah:",
    hinglishBullets: [
      { label: "Ruku Ki Dua Ka Masla", text: "Ibn Jurayj ne Ata' se poocha ke aap ruku mein kya padhte hain? Unhone kaha: 'Subhanaka wa bihamdika la ilaha illa Anta' (Tu paak hai apni ta'reef ke saath, Tere siwa koi ma'bood nahi), kyunki Aisha (رضي الله عنها) ne Rasoolullah (ﷺ) se yeh riwayat bayan ki hai." }
    ],
    englishBullets: [
      { label: "Bowing Supplication Inquiry", text: "Ibn Jurayj asked Ata' regarding what he recited in ruku. Ata' answered: 'Glory be to You and Your praise; there is no deity worthy of worship except You,' citing Sayyidatuna Aisha from the Prophet (ﷺ)." }
    ],
    summaryHinglish: "Tabi'een Sahaba-e-Kiram se sunnat-e-nabawi daryaft kar ke apne ruku aur sajdon ko masnoon duaon se aaraasta karte the.",
    summaryEnglish: "The Successors diligently acquired prophetic supplications from the Companions to adorn their prayer postures."
  }
];

let out = `// Sahih Muslim Book 4: Part 4 (Hadiths 181 to 250)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b4Part4Curated = {\n`;

for (const d of p4Definitions) {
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

fs.writeFileSync('scripts/curated-b4-part4.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b4-part4.mjs for 70 hadiths!');
