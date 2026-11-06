// Generate scripts/b64-data-part7.mjs (Hadiths 301-350)
import fs from 'fs';

const part7Data = [
  // 301
  {
    id: 301,
    narrator: "Hazrat Nu'man bin Bashir (رضي الله عنه)",
    narratorEnglish: "Narrated Nu'man bin Bashir (رضي الله عنه)",
    text: "<p>Hazrat Nu'man bin Bashir (رضي الله عنه) riwayat karte hain ke Hazrat Abdullah bin Rawaha (رضي الله عنه) ek martaba behosh hokar gir pade, toh unki behen Amra rone lagin aur cheekh-cheekh kar unke ausaaf bayan karne lagin:</p><ul><li><strong>Amra (behen) ne kaha:</strong> \"Haaye mere pahaad! Haaye fulaan! Haaye fulaan!\"</li><li><strong>Hazrat Abdullah bin Rawaha (رضي الله عنه) ne hosh aane par farmaya:</strong> \"Jo kuch tum keh rahi theen, mujhse (Allah ke haan) pucha ja raha tha: Kya tu waqayi aisa hi tha?\"</li></ul>",
    englishText: "<p>Narrated Nu'man bin Bashir (رضي الله عنه): Abdullah bin Rawaha (رضي الله عنه) once fell down unconscious, so his sister Amra started weeping and lamenting loudly, enumerating his virtues:</p><ul><li><strong>Amra (his sister) wailed:</strong> \"O my mountain! O such-and-such! O such-and-such!\"</li><li><strong>Hazrat Abdullah bin Rawaha (رضي الله عنه) said upon regaining consciousness:</strong> \"Whenever you said something about me, I was asked (by the angels): 'Were you really like that?'\"</li></ul>",
    summaryMessage: "Bimaar ya marte hue shakhs par cheekh-pukaar aur nauha (waawaila) karna bura amal hai kyunki mayyit se un tareefon ki baaz-purs hoti hai.",
    summaryMessageEnglish: "Lamenting loudly and mourning excessively over the sick or dying is disapproved, as the deceased is questioned concerning those exaggerated praises."
  },
  // 302
  {
    id: 302,
    narrator: "Hazrat Amir Ash-Sha'bi (رحمة الله عليه)",
    narratorEnglish: "Narrated Ash-Sha'bi (رحمة الله عليه)",
    text: "<p>Hazrat Ash-Sha'bi se riwayat hai ke Hazrat Nu'man bin Bashir (رضي الله عنه) ne mazkoorah baala hadees bayaan ki aur mazeed farmaya:</p><ul><li><strong>Hazrat Nu'man bin Bashir (رضي الله عنه) ne farmaya:</strong> \"Chunanche jab Hazrat Abdullah bin Rawaha (رضي الله عنه) (Jang-e-Mu'tah mein) shaheed hue, toh unki behen ne un par bilkul nauha (cheekh-pukaar) nahi kiya.\"</li></ul>",
    englishText: "<p>Narrated Ash-Sha'bi: Nu'man bin Bashir (رضي الله عنه) narrated the aforementioned hadith and added:</p><ul><li><strong>Nu'man bin Bashir (رضي الله عنه) said:</strong> \"Therefore, when Abdullah bin Rawaha (رضي الله عنه) was later martyred (at the Battle of Mu'tah), his sister did not wail or lament over him at all.\"</li></ul>",
    summaryMessage: "Nasihat qubool karke sunnat ke mutabiq sabr karna aur ghair-islami rasoomat (nauha) ko chhod dena Sahaba-e-Kiram ka tareeqa tha.",
    summaryMessageEnglish: "Accepting counsel, observing patient perseverance, and abandoning un-Islamic mourning practices exemplified the noble Companions."
  },
  // 303
  {
    id: 303,
    narrator: "Hazrat Usama bin Zaid (رضي الله عنهما)",
    narratorEnglish: "Narrated Usama bin Zaid (رضي الله عنهما)",
    text: "<p>Hazrat Usama bin Zaid (رضي الله عنهما) bayan karte hain ke Rasoolullah (ﷺ) ne hamein Al-Huraqa (Qabilah Juhaynah) ki taraf bheja. Humne subah ke waqt un par hamla kiya aur unhein shikast di. Maine aur ek Ansari sahabi ne unke ek shakhs ka peecha kiya, jab humne us par qaboo pa liya toh usne 'La ilaha illallah' keh diya:</p><ul><li><strong>Hazrat Usama (رضي الله عنه) ne bayaan kiya:</strong> \"Ansari sahabi toh ruk gaye, lekin maine usey apne neze se qatal kar diya. Jab hum Madinah wapas aaye toh Nabi Kareem (ﷺ) ko yeh baat maloom hui.\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Usama! Kya tumne usey 'La ilaha illallah' kehne ke bawajood qatal kar diya?\"</li><li><strong>Maine arz kiya:</strong> \"Ya Rasoolullah! Usne yeh sirf talwar ke khauf aur jaan bachane ke liye kaha tha.\"</li><li><strong>Rasoolullah (ﷺ) ne baar-baar farmaya:</strong> \"Kya tumne uska dil cheer kar dekha tha ke usne dil se kaha tha ya nahi?\"</li></ul>",
    englishText: "<p>Narrated Usama bin Zaid (رضي الله عنهما): Allah's Messenger (ﷺ) sent us to Al-Huraqa (of the Juhayna tribe). We attacked them in the morning and defeated them. An Ansari companion and I pursued one of their men, and when we overtook him, he exclaimed: 'La ilaha illallah' (None has the right to be worshipped but Allah):</p><ul><li><strong>Usama (رضي الله عنه) narrated:</strong> \"The Ansari companion withheld, but I struck him with my spear and killed him. When we returned to Medina, the Prophet (ﷺ) was informed of this.\"</li><li><strong>Allah's Messenger (ﷺ) questioned:</strong> \"O Usama! Did you kill him after he had said 'La ilaha illallah'?\"</li><li><strong>I pleaded:</strong> \"O Allah's Messenger! He only said it seeking refuge out of fear of the weapon.\"</li><li><strong>Allah's Messenger (ﷺ) repeatedly asked:</strong> \"Did you tear open his heart to ascertain whether he said it sincerely from his heart or not?\"</li></ul>",
    summaryMessage: "Islam zaahiri iqraar par faisla karta hai; dilon ke bhed sirf Allah Ta'ala jaanta hai, kisi ke kalimah padhne ke baad uski jaan mehfooz ho jaati hai.",
    summaryMessageEnglish: "Islam judges people by their outward declaration; the secrets of the heart belong solely to Allah, and professing the Shahadah grants immediate sanctity to life."
  },
  // 304
  {
    id: 304,
    narrator: "Hazrat Salama bin Al-Akwa' (رضي الله عنه)",
    narratorEnglish: "Narrated Salama bin Al-Akwa' (رضي الله عنه)",
    text: "<p>Hazrat Salama bin Al-Akwa' (رضي الله عنه) riwayat karte hain ke unhone Rasoolullah (ﷺ) ke saath aur sariyaat mein shirkat ki:</p><ul><li><strong>Hazrat Salama (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ke humrah 7 ghazwaat lade, aur un lashkaron ke saath 9 saraya (jungon) mein shirkat ki jinhein Nabi Kareem (ﷺ) ne rawana farmaya tha. Ek dafa hamare ameer Hazrat Abu Bakr (رضي الله عنه) the aur doosri dafa Hazrat Usama bin Zaid (رضي الله عنه) the.\"</li></ul>",
    englishText: "<p>Narrated Salama bin Al-Akwa' (رضي الله عنه): He participated in expeditions alongside Allah's Messenger (ﷺ) as well as detachments:</p><ul><li><strong>Salama (رضي الله عنه) said:</strong> \"I fought in seven military expeditions (Ghazwat) along with Allah's Messenger (ﷺ), and took part in nine expeditions dispatched by him. Once Abu Bakr (رضي الله عنه) was our commander, and at another time Usama bin Zaid (رضي الله عنه) was our commander.\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram ne Rasoolullah (ﷺ) ki qayadat aur unke muqarrar karda ameeran ke tehat deen ki hifazat ke liye musalsal jihad kiya.",
    summaryMessageEnglish: "The noble Companions strove continuously for the cause of Islam both under the direct command of the Prophet (ﷺ) and under appointed expedition leaders."
  },
  // 305
  {
    id: 305,
    narrator: "Hazrat Salama bin Al-Akwa' (رضي الله عنه)",
    narratorEnglish: "Narrated Salama bin Al-Akwa' (رضي الله عنه)",
    text: "<p>Hazrat Salama bin Al-Akwa' (رضي الله عنه) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Salama (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ki maujoodgi mein 7 ghazwaat kiye aur 9 un lashkaron mein shamil raha jo Nabi (ﷺ) ne mukhtalif simt bheje the; ek martaba Abu Bakr (رضي الله عنه) ameer the aur ek martaba Usama (رضي الله عنه).\"</li></ul>",
    englishText: "<p>Narrated Salama bin Al-Akwa' (رضي الله عنه) through another chain of transmission:</p><ul><li><strong>Salama (رضي الله عنه) said:</strong> \"I fought in seven expeditions directly alongside the Prophet (ﷺ), and joined nine expeditions dispatched by him; on one expedition Abu Bakr (رضي الله عنه) commanded us, and on another Usama (رضي الله عنه).\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ne jawan aur tajarbekar dono tarah ke Sahaba ko qiyadat ki zimmedariyan sonpin.",
    summaryMessageEnglish: "Allah's Messenger (ﷺ) entrusted leadership responsibilities to both seasoned elders and competent younger companions."
  },
  // 306
  {
    id: 306,
    narrator: "Hazrat Salama bin Al-Akwa' (رضي الله عنه)",
    narratorEnglish: "Narrated Salama bin Al-Akwa' (رضي الله عنه)",
    text: "<p>Hazrat Salama bin Al-Akwa' (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Salama (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ke humrah 9 ghazwaat mein hissa liya, aur maine Hazrat Zaid bin Haritha (رضي الله عنه) ke saath bhi jung ladi jab Rasoolullah (ﷺ) ne unhein hamara ameer muqarrar farmaya tha.\"</li></ul>",
    englishText: "<p>Narrated Salama bin Al-Akwa' (رضي الله عنه):</p><ul><li><strong>Salama (رضي الله عنه) said:</strong> \"I fought in nine expeditions alongside the Prophet (ﷺ), and also fought under Zaid bin Haritha (رضي الله عنه) when Allah's Messenger (ﷺ) appointed him as our commander.\"</li></ul>",
    summaryMessage: "Hazrat Zaid bin Haritha (رضي الله عنه) ki imarat aur Sahaba ki itaat unki azeem deeni khidmaat ki daleel hai.",
    summaryMessageEnglish: "The military leadership of Zaid bin Haritha (رضي الله عنه) and the companions' obedience illustrate his distinguished status and contributions."
  },
  // 307
  {
    id: 307,
    narrator: "Hazrat Yazid bin Abi Ubaid (رحمة الله عليه)",
    narratorEnglish: "Narrated Yazid bin Abi Ubaid (رحمة الله عليه)",
    text: "<p>Hazrat Yazid bin Abi Ubaid riwayat karte hain ke Hazrat Salama bin Al-Akwa' (رضI الله عنه) ne farmaya:</p><ul><li><strong>Hazrat Salama (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ke humrah 7 ghazwaat lade.\" Phir unhone Khaybar, Al-Hudaybiyyah, Ghazwa Hunayn aur Ghazwa Zi-Qarad ka zikr kiya, aur rawi kehte hain ke baaqi ghazwaat ke naam unke zehan se nikal gaye.</li></ul>",
    englishText: "<p>Narrated Yazid bin Abi Ubaid: Salama bin Al-Akwa' (رضي الله عنه) said:</p><ul><li><strong>Salama (رضي الله عنه) said:</strong> \"I fought in seven expeditions alongside the Prophet (ﷺ).\" He then enumerated Khaybar, Al-Hudaybiyyah, the Battle of Hunayn, and the day of Dhi-Qarad, while the sub-narrator forgot the names of the remaining ones.</li></ul>",
    summaryMessage: "Ghazwa-e-Qarad aur Khaybar mein Hazrat Salama bin Al-Akwa' (رضي الله عنه) ki shujaat aur bahaduri tareekh ka hissa hai.",
    summaryMessageEnglish: "Salama bin Al-Akwa' (رضي الله عنه) demonstrated extraordinary valor and agility during crucial expeditions such as Dhi-Qarad and Khaybar."
  },
  // 308
  {
    id: 308,
    narrator: "Hazrat Ali ibn Abi Talib (رضي الله عنه)",
    narratorEnglish: "Narrated Ali bin Abi Talib (رضي الله عنه)",
    text: "<p>Hazrat Ali (رضي الله عنه) riwayat karte hain ke Fath-e-Makkah se pehle Rasoolullah (ﷺ) ne mujhe, Hazrat Zubair aur Hazrat Miqdad (رضي الله عنهم) ko rawana farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Rawzat Khakh tak jao, wahan ek sawar aurat milegi jiske paas ek khat hai, usse woh khat cheen lo.\"</li><li><strong>Hazrat Ali (رضي الله عنه) ne bayaan kiya:</strong> \"Humne apne ghode daudaye aur Rawzat Khakh par us aurat ko pakad liya. Humne kaha: 'Khat nikaal!' Usne inkar kiya, toh humne kaha: 'Khat nikaal warna hum kapde utaar kar talashi lenge.' Usne apni joti (choti) ke balon se khat nikaala. Hum usey Nabi Kareem (ﷺ) ke paas laaye; woh Hatib bin Abi Balta'ah ka khat tha jo unhone Makkah ke mushrikeen ko Rasoolullah (ﷺ) ki aamad ki khabar dene ke liye likha tha.\"</li><li><strong>Rasoolullah (ﷺ) ne pucha:</strong> \"Aye Hatib! Yeh kya kiya?\"</li><li><strong>Hatib (رضي الله عنه) ne arz kiya:</strong> \"Ya Rasoolullah! Mere bare mein jaldi na kijiye. Quraish mein mera koi rishta-dar nahi jo mere bacchon ki hifazat kare, maine yeh un par ehsaan ke tor par kiya taake woh mere ahl-o-ayal ko mehfooz rakhein; maine kufr ya irtidad ki wajah se aisa nahi kiya.\"</li><li><strong>Hazrat Umar (رضي الله عنه) ne arz kiya:</strong> \"Ya Rasoolullah! Mujhe ijazat dein ke is munafiq ki gardan uda doon!\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Umar! Yeh shakhs Badr mein shareek hua tha! Tumhein kya maloom, beshak Allah Ta'ala ne Ahle-Badr par nazr-e-rehmat dali aur farmaya: 'Tum jo chaho karo, Maine tumhein bakhsh diya hai!'\"</li></ul>",
    englishText: "<p>Narrated Ali bin Abi Talib (رضي الله عنه): Before the Conquest of Mecca, Allah's Messenger (ﷺ) dispatched me, Az-Zubair, and Al-Miqdad saying:</p><ul><li><strong>Allah's Messenger (ﷺ) instructed:</strong> \"Proceed until you reach Rawdat Khakh, where there is a lady traveling with a letter; seize that letter from her.\"</li><li><strong>Ali (رضي الله عنه) related:</strong> \"We galloped our horses until we reached Rawdat Khakh and found the woman. We ordered: 'Produce the letter!' She denied having any, so we declared: 'Produce the letter, or we will strip off your garments to search!' She brought it out from her hair braids. We delivered it to the Prophet (ﷺ); it was written by Hatib bin Abi Balta'ah alerting the Meccan polytheists of the Prophet's intended campaign.\"</li><li><strong>The Prophet (ﷺ) questioned:</strong> \"O Hatib, what prompted you to do this?\"</li><li><strong>Hatib (رضي الله عنه) pleaded:</strong> \"O Allah's Messenger! Do not be hasty with me. I have no tribal kin among the Quraish to protect my family, and wished to do them a favor so they might safeguard my kin; I did not do it out of apostasy or favoring disbelief.\"</li><li><strong>Umar (رضي الله عنه) exclaimed:</strong> \"O Allah's Messenger! Permit me to strike off the neck of this hypocrite!\"</li><li><strong>Allah's Messenger (ﷺ) replied:</strong> \"O Umar! He participated in the Battle of Badr! What makes you know? Perhaps Allah looked upon the people of Badr and said: 'Do whatever you will, for I have indeed forgiven you!'\"</li></ul>",
    summaryMessage: "Ahle-Badr ka martaba itna buland hai ke unki lagzishon par bhi Allah ne maghfirat ka elaan farmaya; faislon mein husn-e-zann aur adl lazmi hai.",
    summaryMessageEnglish: "The status of the veterans of Badr is exceptionally exalted, receiving divine forgiveness; justice and considering underlying motivations remain paramount."
  },
  // 309
  {
    id: 309,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Ubaidullah bin Abdullah se riwayat hai ke Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Fath-e-Makkah ka ghazwa Ramzan ke mahine mein kiya tha.\"</li></ul>",
    englishText: "<p>Narrated Ubaidullah bin Abdullah: Abdullah bin Abbas (رضي الله عنهما) stated:</p><ul><li><strong>Ibn Abbas (رضي الله عنهما) said:</strong> \"Allah's Messenger (ﷺ) conducted the military campaign of the Conquest of Mecca during the holy month of Ramadan.\"</li></ul>",
    summaryMessage: "Fath-e-Makkah jaisa azeem tareekhi marhala mah-e-Ramzan mein pesh aaya, jismein Haq ki numaya fatah hui.",
    summaryMessageEnglish: "The monumental Conquest of Mecca occurred in the month of Ramadan, culminating in the decisive victory of divine truth."
  },
  // 310
  {
    id: 310,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) Ramzan ke mahine mein 10,000 musalmanon ke lashkar ke saath Madinah se Makkah ke liye rawana hue; yeh hijrat ke aath saal aur cheh mahine baad ka waqia tha. Aap (ﷺ) aur sahaba roze ki halat mein chale yahan tak ke jab 'Usfan' pahuchein toh roza khol liya.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas (رضي الله عنهما) said:</strong> \"The Prophet (ﷺ) departed from Medina towards Mecca in the company of ten thousand Muslims in Ramadan, eight and a half years after the Hijrah. He and the Muslims traveled while fasting until reaching 'Usfan, where he broke his fast.\"</li></ul>",
    summaryMessage: "Safar aur mashaqqat ki halat mein roza chhodne ki shar'i rukhsat hai taake qowwat baaqi rahe.",
    summaryMessageEnglish: "Religious concession permits breaking the fast during travel and strenuous conditions to preserve vital physical strength."
  },
  // 311
  {
    id: 311,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضI الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Fath-e-Makkah ke safar mein baaz log rozedar the aur baaz ne roza nahi rakha tha:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne bayaan kiya:</strong> \"Jab Rasoolullah (ﷺ) apni oontni par sawaar hue, toh unhone doodh ya paani ka pyaala mangwaya aur usey apni hatheli ya oontni par buland farmaya taake tamaam log dekh lein, phir Aap (ﷺ) ne usey nosh farmaya aur roza tod diya.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): On the journey toward the Conquest of Mecca, some people were fasting while others were not:</p><ul><li><strong>Ibn Abbas (رضي الله عنهما) narrated:</strong> \"When the Prophet (ﷺ) mounted his camel, he called for a vessel containing milk or water, held it high upon his palm or camel so all the people could see, and drank it openly to break the fast.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ne aam logon ki aasani aur rehnumai ke liye khullam-khulla rukhsat par amal karke dikhaya.",
    summaryMessageEnglish: "The Prophet (ﷺ) visibly demonstrated religious concessions in public to guide and ease matters for the Muslim community."
  },
  // 312
  {
    id: 312,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Ibn Abbas (رضي الله عنهما) ne mazeed farmaya:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) Fath-e-Makkah ke saal (aathween Hijri) mein Makkah tashreef le gaye the.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas (رضي الله عنهما) added:</strong> \"The Prophet (ﷺ) set out on the campaign during the Year of the Conquest (8 AH).\"</li></ul>",
    summaryMessage: "San 8 Hijri mein Fath-e-Makkah ka azeem waqia ruma hua jismein shirk ka qila hamesha ke liye dhaa diya gaya.",
    summaryMessageEnglish: "The year 8 AH witnessed the momentous Conquest of Mecca, dismantling polytheism in the Arabian peninsula forever."
  },
  // 313
  {
    id: 313,
    narrator: "Hazrat Tawus (رحمة الله عليه)",
    narratorEnglish: "Narrated Tawus (رحمة الله عليه)",
    text: "<p>Hazrat Tawus riwayat karte hain ke Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Ramzan mein safar farmaya aur 'Usfan' tak roza rakha, phir Aap (ﷺ) ne paani mangwa kar din ke waqt sabke saamne piya taake log dekh lein. Iske baad Aap (ﷺ) ne Makkah dakhil hone tak roza nahi rakha.\"</li><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) farmate the:</strong> \"Rasoolullah (ﷺ) ne safar mein roza rakha bhi aur chhora bhi; pas jo chahe safar mein roza rakhe aur jo chahe na rakhe.\"</li></ul>",
    englishText: "<p>Narrated Tawus: Abdullah bin Abbas (رضي الله عنهما) said:</p><ul><li><strong>Ibn Abbas (رضي الله عنهما) narrated:</strong> \"Allah's Messenger (ﷺ) traveled during Ramadan and fasted until reaching 'Usfan, then called for water and drank it publicly during the daytime so people could observe him. Thereafter, he did not fast until entering Mecca.\"</li><li><strong>Ibn Abbas (رضي الله عنهما) used to say:</strong> \"The Prophet (ﷺ) both fasted and broke his fast while traveling; so whoever wishes may fast, and whoever wishes may break it.\"</li></ul>",
    summaryMessage: "Safar mein roza rakhna ya chhodna dono jaa'iz hain; shariat ne musafir ke liye dono rukhsatein faraham ki hain.",
    summaryMessageEnglish: "Both fasting and breaking the fast are permissible during travel, providing practical divine flexibility for wayfarers."
  },
  // 314
  {
    id: 314,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa bin Zubair riwayat karte hain ke jab Fath-e-Makkah ke saal Rasoolullah (ﷺ) ka lashkar Marr az-Zahran pahuoncha, toh Abu Sufyan, Hakim bin Hizam aur Budail bin Warqa khabar lene nikle:</p><ul><li><strong>Hazrat Abbas (رضي الله عنه) ne Abu Sufyan se mulaqat par farmaya:</strong> \"Yeh Rasoolullah (ﷺ) apne das hazar jaanbaaz lashkar ke saath tashreef laaye hain! Agar unhone tum par qaboo pa liya toh jaan bakhshi mushkil hogi, chalo mere saath Nabi (ﷺ) ki bargah mein chalo.\"</li><li><strong>Abu Sufyan ne Rasoolullah (ﷺ) ke huzoor pesh hokar Islam qabool kiya, toh Hazrat Abbas (رضي الله عنه) ne arz kiya:</strong> \"Ya Rasoolullah! Abu Sufyan fakhr pasand shakhs hain, unhein koi khas imtiyaz ata farmaiye.\"</li><li><strong>Rasoolullah (ﷺ) ne elaan farmaya:</strong> \"Jo shakhs Abu Sufyan ke ghar dakhil ho jaye woh aman mein hai, jo apna darwaza band kar le woh aman mein hai, aur jo Masjid-e-Haram mein dakhil ho jaye woh bhi aman mein hai!\"</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair: When the Prophet's army halted at Marr az-Zahran during the Conquest of Mecca, Abu Sufyan, Hakim bin Hizam, and Budail bin Warqa ventured out to gather intelligence:</p><ul><li><strong>Abbas (رضي الله عنه) met Abu Sufyan and said:</strong> \"Here is Allah's Messenger (ﷺ) advancing with ten thousand soldiers! Come with me to seek his protection before he enters the city.\"</li><li><strong>Abu Sufyan embraced Islam before the Prophet (ﷺ), and Abbas (رضي الله عنه) requested:</strong> \"O Allah's Messenger! Abu Sufyan is a man of pride, so grant him some distinction.\"</li><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"Whoever enters the house of Abu Sufyan is safe, whoever locks his own door is safe, and whoever enters the Sacred Mosque is safe!\"</li></ul>",
    summaryMessage: "Fath-e-Makkah azeem raham-o-karam aur aam maafi ka be-misaal namoona tha, jismein bina khoon-kharabe ke fatah naseeb hui.",
    summaryMessageEnglish: "The Conquest of Mecca demonstrated unparalleled clemency and general amnesty, securing bloodless victory through prophetic wisdom."
  },
  // 315
  {
    id: 315,
    narrator: "Hazrat Abdullah bin Mughaffal (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mughaffal (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mughaffal (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Abdullah bin Mughaffal (رضي الله عنه) ne farmaya:</strong> \"Maine Fath-e-Makkah ke din Rasoolullah (ﷺ) ko apni oontni par sawaar dekha, Aap (ﷺ) khush-ilhani aur khushoo ke saath lehan mein (tarjee' karte hue) Surah Al-Fath ki tilawat farma rahe the.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mughaffal (رضي الله عنه):</p><ul><li><strong>Abdullah bin Mughaffal (رضي الله عنه) said:</strong> \"I saw Allah's Messenger (ﷺ) on the day of the Conquest of Mecca riding his she-camel, reciting Surah Al-Fath in a melodic, resonant, and vibrant quivering tone (tarji').\"</li></ul>",
    summaryMessage: "Fatah aur kamiyabi ke waqt takabbur ke bajaye tawazu, shukr aur Quran-e-Majeed ki tilawat Rasoolullah (ﷺ) ki sunnat hai.",
    summaryMessageEnglish: "Celebrating victory through deep humility, gratitude, and reciting the Quran embodies the authentic Prophetic sunnah."
  },
  // 316
  {
    id: 316,
    narrator: "Hazrat Usama bin Zaid (رضي الله عنهما)",
    narratorEnglish: "Narrated Usama bin Zaid (رضي الله عنهما)",
    text: "<p>Hazrat Usama bin Zaid (رضي الله عنهما) riwayat karte hain ke unhone Fath-e-Makkah ke din pucha:</p><ul><li><strong>Hazrat Usama (رضي الله عنه) ne arz kiya:</strong> \"Ya Rasoolullah! Kal hum Makkah mein kahan qayaam farmayenge (kya apne aabai ghar mein)?\"</li><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Kya Aqeel (bin Abi Talib) ne hamare liye koi ghar ya makan chhora hai?\" (Kyunki Aqeel ne hijrat ke baad sab baich diya tha).</li></ul>",
    englishText: "<p>Narrated Usama bin Zaid (رضي الله عنهما): On the day of the Conquest of Mecca, he inquired:</p><ul><li><strong>Usama (رضي الله عنه) asked:</strong> \"O Allah's Messenger! Where will we lodge tomorrow (in our ancestral home)?\"</li><li><strong>The Prophet (ﷺ) replied:</strong> \"Has Aqeel (bin Abi Talib) left any house or lodging for us?\" (referring to Aqeel having sold their ancestral properties after their migration).</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ne Makkah wapas aakar apne purane maali amlaak par qabza karne ki koshish nahi ki balke dunya se be-raghbati dikhayi.",
    summaryMessageEnglish: "Upon his triumphant return to Mecca, the Prophet (ﷺ) renounced reclaiming forfeited ancestral property, reflecting supreme worldly detachment."
  },
  // 317
  {
    id: 317,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Agar Allah ne hamein fatah ata farmayi toh kal hamara qayaam 'Al-Khaif' (Muhassab) mein hoga, jahan kuffar ne kufr par qaim rehne aur (Banu Hashim ke) social boycott ki qasamein khayi theen.\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"If Allah grants us victory, our encampment tomorrow will be at Al-Khaif (in the valley of Mina), the exact spot where the disbelievers took mutual oaths to enforce the boycott against Banu Hashim.\"</li></ul>",
    summaryMessage: "Jahan kuffar ne deen ko dabane ke liye sazish ki thi, Allah ne usi maqam par Islam ki aalishan fatah ka jhanda lehra diya.",
    summaryMessageEnglish: "At the very site where pagan clans conspired against Islam, Allah established the triumphant banner of His faith."
  },
  // 318
  {
    id: 318,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) se riwayat hai ke jab Rasoolullah (ﷺ) ne Hunayn aur Fath-e-Makkah ka irada farmaya toh farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Insha'Allah kal hamara padav Khaif Bani Kinana mein hoga, jahan unhone (Quraish aur Kinana ne) kufr aur dushmani par aapas mein qasamein khayi theen.\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): When Allah's Messenger (ﷺ) intended to march, he declared:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Tomorrow, if Allah wills, our encamping ground will be Khaif Bani Kinana, where the tribes had pledged their pagan covenant of hostility.\"</li></ul>",
    summaryMessage: "Har ahem faisle aur mustaqbil ke iradon mein 'Insha'Allah' (agar Allah ne chaha) kehna mustahab aur sunnat hai.",
    summaryMessageEnglish: "Conditioning future intentions upon the will of Allah by uttering 'Insha'Allah' remains an essential prophetic sunnah."
  },
  // 319
  {
    id: 319,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Fath-e-Makkah ke din Rasoolullah (ﷺ) sar par lohe ka khod (helmet) pehne hue Makkah dakhil hue:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne bayaan kiya:</strong> \"Jab Aap (ﷺ) ne khod utara toh ek shakhs ne aakar khabar di: 'Ya Rasoolullah! Ibn Khatal Kaaba ke ghilaf se chipka hua hai!'\"</li><li><strong>Rasoolullah (ﷺ) ne hukum farmaya:</strong> \"Usey qatal kar do!\" (Kyunki woh murtad hokar begunah musalman ko qatal karke bhaaga tha).</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): On the day of the Conquest of Mecca, the Prophet (ﷺ) entered the city wearing an iron helmet:</p><ul><li><strong>Anas (رضي الله عنه) narrated:</strong> \"When he took it off, a man arrived and reported: 'Ibn Khatal is clinging to the curtains of the Kaaba!'\"</li><li><strong>Allah's Messenger (ﷺ) commanded:</strong> \"Execute him!\" (due to his treason, murder of an innocent Muslim, and apostasy).</li></ul>",
    summaryMessage: "Aam maafi ke bawajood sangin ghaddaron aur qatilon ke liye shariat mein hisaab aur saza ka kanoon nafiz rehta hai.",
    summaryMessageEnglish: "Despite universal clemency, unrepentant war criminals and murderers remain accountable under divine justice."
  },
  // 320
  {
    id: 320,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Abdullah (رضي الله عنه) ne farmaya:</strong> \"Fath-e-Makkah ke din jab Nabi Kareem (ﷺ) Baitullah mein dakhil hue toh Kaaba ke ird-gird 360 but nasb the. Nabi Kareem (ﷺ) apne dast-e-mubarak ki chadi se unhein giraate ja rahe the aur yeh aayat padhte ja rahe the: 'Haq aa gaya aur baatil mit gaya, beshak baatil toh mitne hi wala tha' aur 'Haq aa gaya aur baatil na kuch shuru kar sakta hai na dohrasakta hai.'\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه):</p><ul><li><strong>Abdullah (رضي الله عنه) said:</strong> \"On the day of the Conquest of Mecca, the Prophet (ﷺ) entered the sanctuary while there were 360 idols surrounding the Kaaba. He began striking them with the stick in his hand, reciting: 'Truth has arrived, and falsehood has vanished; indeed falsehood is ever bound to vanish' (Quran 17:81) and 'Truth has arrived, and falsehood can neither originate nor regenerate' (Quran 34:49).\"</li></ul>",
    summaryMessage: "Baitullah ko buthon aur shirk ki aalaishon se paak karna Tauheed ka sabse azeem zahoor tha.",
    summaryMessageEnglish: "Purging the Sacred Kaaba of idols marked the definitive triumph of pure monotheism over polytheistic darkness."
  },
  // 321
  {
    id: 321,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke jab Rasoolullah (ﷺ) Makkah tashreef laaye toh unhone Kaaba ke andar dakhil hone se inkar farmaya jab tak wahan buth aur tasweerein maujood theen:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne bayaan kiya:</strong> \"Aap (ﷺ) ne hukum diya ke unhein bahar nikaal kar mita diya jaye. Jab Hazrat Ibrahim aur Hazrat Ismail (عليهما السلام) ki tasweerein nikaali gayin jinmein unke haathon mein paanse (teer) dikhaye gaye the, toh Rasoolullah (ﷺ) ne farmaya: 'Allah un kuffar ko halak kare! Khuda ki qasam woh dono paighambar jaante the ke unhone kabhi paanson se qismat ka haal maloom nahi kiya!' Phir Aap (ﷺ) Kaaba mein dakhil hue aur har taraf Takbeer kahi, lekin wahan namaz nahi padhi (baad mein bahar aakar padhi).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): When Allah's Messenger (ﷺ) reached Mecca, he refused to enter the Kaaba as long as idols and images remained inside:</p><ul><li><strong>Ibn Abbas (رضي الله عنهma) narrated:</strong> \"He ordered that they all be removed and effaced. When representations of Abraham and Ishmael (peace be upon them) holding divination arrows were brought out, Allah's Messenger (ﷺ) declared: 'May Allah destroy the pagans! By Allah, they well knew that neither ever practiced divination with arrows!' Then he entered the Kaaba, glorified Allah with Takbir in all its corners, and exited without praying inside on that visit.\"</li></ul>",
    summaryMessage: "Ambiya-e-Kiram par jhooti nisbatein lagana kufr hai; ibadatgaahon ko har tarah ki tasweeron aur buthon se paak rakhna farz hai.",
    summaryMessageEnglish: "Falsely attributing pagan practices to holy Prophets is grave slander; places of worship must be kept entirely free from statues and images."
  },
  // 322
  {
    id: 322,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain ke Fath-e-Makkah ke din Rasoolullah (ﷺ) balaai hisse se dakhil hue:</p><ul><li><strong>Hazrat Ibn Umar (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) apni oontni 'Qaswa' par sawaar the aur Hazrat Usama bin Zaid (رضي الله عنه) unke peeche baithe the. Unke saath Hazrat Bilal aur Kaaba ke chaabi-bardaar Hazrat Uthman bin Talha (رضي الله عنهم) the. Nabi (ﷺ) ne Kaaba khulwaya, andar dakhil hue aur darwaza band kar liya. Jab darwaza khula toh maine sabse pehle Bilal (رضي الله عنه) se pucha ke Rasoolullah (ﷺ) ne kahan namaz padhi? Unhone bataya ke do sutoonon ke darmiyan do rakat namaz adaa farmayi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): On the day of the Conquest of Mecca, the Prophet (ﷺ) entered from the elevated side of Mecca:</p><ul><li><strong>Ibn Umar (رضي الله عنهما) said:</strong> \"The Prophet (ﷺ) was mounted on his she-camel, riding pillion with Usama bin Zaid (رضي الله عنه). Bilal and Uthman bin Talha (the keeper of the key) accompanied him. The Prophet (ﷺ) had the Kaaba opened, entered, and closed the door. When he emerged, I rushed to Bilal (رضي الله عنه) asking: 'Where did the Prophet pray?' Bilal indicated the spot between the two pillars where he offered two rak'ahs.\"</li></ul>",
    summaryMessage: "Baitullah ke andar nafl namaz padhna sunnat-e-Nabawi hai aur Sahaba sunnat ki pairwi ke liye nihayat mutajassas rehte the.",
    summaryMessageEnglish: "Offering voluntary prayers within the Kaaba represents prophetic sunnah, and the Companions eagerly pursued every detail of his worship."
  },
  // 323
  {
    id: 323,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Fath-e-Makkah ke saal Nabi Kareem (ﷺ) Makkah ke unche raste 'Kada' ki taraf se dakhil hue the jo Makkah ki bulandi par waqea hai.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha (رضي الله عنها) said:</strong> \"During the Year of the Conquest of Mecca, the Prophet (ﷺ) entered Mecca from the upper pass called Kada.\"</li></ul>",
    summaryMessage: "Makkah Mukarramah mein dakhil hote waqt buland raste (Kada) se dakhil hona sunnat-e-Nabawi hai.",
    summaryMessageEnglish: "Entering Mecca from its elevated mountain pass (Kada) constitutes the authentic Sunnah of the Prophet (ﷺ)."
  },
  // 324
  {
    id: 324,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa bin Zubair apne walid se riwayat karte hain:</p><ul><li><strong>Hazrat Urwa ne farmaya:</strong> \"Fath-e-Makkah ke din Nabi Kareem (ﷺ) Makkah ke balaai hisse Kada se dakhil hue aur Makkah ke nichle hisse Kuda se rawana hue.\"</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair from his father:</p><ul><li><strong>Urwa said:</strong> \"On the day of the Conquest, the Prophet (ﷺ) entered Mecca through Kada from its upper region, and departed from Kuda at its lower elevation.\"</li></ul>",
    summaryMessage: "Mukhtalif raaston se aana aur jaana sunnat-e-Nabawi ka hissa hai taake sha'air-e-Islam ka izhaar ho.",
    summaryMessageEnglish: "Taking varying routes when arriving and departing reflects the Prophetic practice of displaying the emblems of Islam."
  },
  // 325
  {
    id: 325,
    narrator: "Hazrat Abdur Rahman bin Abi Laila (رحمة الله عليه)",
    narratorEnglish: "Narrated Abdur Rahman bin Abi Laila (رحمة الله عليه)",
    text: "<p>Hazrat Abdur Rahman bin Abi Laila riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abi Laila ne farmaya:</strong> \"Hamein Umm Hani (رضي الله عنها) ke siwa kisi ne yeh khabar nahi di ke unhone Nabi (ﷺ) ko Chasht (Duha) ki namaz padhte dekha ho. Umm Hani ne bataya ke Fath-e-Makkah ke din Nabi Kareem (ﷺ) ne unke ghar ghusl farmaya aur aath (8) rakat namaz adaa farmayi; unhone farmaya ke maine Aap (ﷺ) ko isse halki namaz padhte kabhi nahi dekha, magar Aap (ﷺ) ruku aur sujood poore waqar se ada farma rahe the.\"</li></ul>",
    englishText: "<p>Narrated Abdur Rahman bin Abi Laila:</p><ul><li><strong>Ibn Abi Laila stated:</strong> \"None informed us of witnessing the Prophet (ﷺ) offering the forenoon (Duha) prayer except Umm Hani (رضي الله عنها). She reported that on the Day of the Conquest of Mecca, the Prophet (ﷺ) bathed in her home and prayed eight rak'ahs; she noted that she never saw him perform a lighter prayer, yet he perfected both the bowings and prostrations completely.\"</li></ul>",
    summaryMessage: "Fath-e-Makkah ke shukrane mein Salat al-Fath ya Chasht ki aath raka'at namaz ada karna azeem fazilat hai.",
    summaryMessageEnglish: "Offering the prayer of victory or Duha consists of eight rak'ahs, observing thorough bowings and prostrations with grace."
  },
  // 326
  {
    id: 326,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rasoolullah (ﷺ) apni aakhri umr mein ruku aur sajdon mein kasrat se yeh dua padha karte the: 'Subhanakallahumma Rabbana wa bihamdika, Allahummaghfir li' (Aye Allah! Hamare Rab, Tu paak hai apni tareef ke saath, Aye Allah mujhe bakhsh de), Aap (ﷺ) Quran Majeed ke hukum (Surah An-Nasr) par amal farmate the.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha (رضي الله عنها) said:</strong> \"In his later life, Allah's Messenger (ﷺ) used to repeat frequently in his bowings and prostrations: 'Subhanak Allahumma Rabbana wa bihamdik, Allahummaghfir li' (Glory be to You, O Allah our Lord, and all praise is Yours; O Allah, forgive me), acting upon the command of the Quran in Surah An-Nasr.\"</li></ul>",
    summaryMessage: "Kamiyabi aur zafaryabi ke waqt tasbeeh, tehmeed aur istighfar ki kasrat karni chahiye.",
    summaryMessageEnglish: "Moments of victory and triumph call for abundant glorification of Allah, praise, and earnest repentance."
  },
  // 327
  {
    id: 327,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Hazrat Umar (رضي الله عنه) mujhe badri shuyookh (Badr ke bazurg sahaba) ke saath apni majlis mein bithate the:</p><ul><li><strong>Baaz buzurgon ne aitraz kiya:</strong> \"Aap is naujawan ko hamare saath kyun bithate hain jabke iski umr ke hamare ladke bhi hain?\"</li><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Iski qabiliyat aur martaba tum sab par zaahir hai.\" Phir ek din Umar (رضي الله عنه) ne sabko bulaya aur pucha: \"Allah ke is farman 'Idha ja'a nasrullahi wal-fath' ke baare mein tum kya kehte ho?\" Baaz ne kaha hamein shukr aur istighfar ka hukum hua hai, aur baaz khamosh rahe.</li><li><strong>Hazrat Umar ne pucha:</strong> \"Aye Ibn Abbas! Kya tum bhi yahi kehte ho?\"</li><li><strong>Hazrat Ibn Abbas ne jawab diya:</strong> \"Nahi, yeh aayat Rasoolullah (ﷺ) ke wisaal (rehlat) ki khabar thi jo Allah ne unhein bata di thi, ke jab fatah aa jaye toh samajh lijiye ke wisaal ka waqt qareeb aa gaya hai.\"</li><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Jo tumne samjha hai, main bhi iske siwa kuch nahi jaanta.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Umar (رضي الله عنه) used to seat me among the senior veterans of Badr in his consultative council:</p><ul><li><strong>Some elders complained:</strong> \"Why do you admit this youth among us when we have sons of his age?\"</li><li><strong>Umar (رضي الله عنه) replied:</strong> \"You well know his knowledge and standing.\" One day Umar gathered them and asked: \"What do you say regarding Allah's words: 'When the help of Allah and the victory come...' (Surah An-Nasr)?\" Some said it instructs praise and repentance upon victory, while others remained silent.</li><li><strong>Umar then turned to me:</strong> \"Do you hold the same interpretation, O Ibn Abbas?\"</li><li><strong>I replied:</strong> \"No; it was the divine announcement of the impending passing of Allah's Messenger (ﷺ), informing him that once victory and people entering Islam occurred, his appointed time was near.\"</li><li><strong>Umar (رضي الله عنه) remarked:</strong> \"I know nothing from it except what you have just explained.\"</li></ul>",
    summaryMessage: "Ilm ki fazilat umr ki badolat nahi balke feham aur hikmat ki bina par hoti hai; Hazrat Ibn Abbas (رضي الله عنهما) ka fiqhi darja nihayat buland tha.",
    summaryMessageEnglish: "True scholarly virtue is measured by profound comprehension and divine insight rather than mere age, affirming Ibn Abbas's eminent status."
  },
  // 328
  {
    id: 328,
    narrator: "Hazrat Abu Shuraih Al-Adawi (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Shuraih Al-Adawi (رضي الله عنه)",
    text: "<p>Hazrat Abu Shuraih Al-Adawi (رضي الله عنه) riwayat karte hain ke unhone Amr bin Sa'id se farmaya jab woh Makkah par lashkar bhej raha tha:</p><ul><li><strong>Hazrat Abu Shuraih ne farmaya:</strong> \"Aye ameer! Mujhe ijazat dijiye ke main aapko woh hadees sunaoon jo Rasoolullah (ﷺ) ne Fath-e-Makkah ke agle din farmayi thi; mere kaanon ne usey suna aur dil ne yaad rakha: 'Beshak Makkah ko Allah ne hurmat wala banaya hai, logon ne nahi banaya. Pas kisi shakhs ke liye jo Allah aur aakhirat par imaan rakhta ho halal nahi ke yahan khoon bahaye ya iska darakht kaate. Agar koi Rasoolullah (ﷺ) ke qital se daleel pakde toh kaho ke Allah ne apne Rasool ko ijazat di thi tumhein nahi di, aur mere liye bhi din ki sirf ek ghadi ke liye halal kiya gaya tha, aur aaj uski hurmat waise hi palat aayi jaise kal thi; pas haazir shakhs ghayab tak yeh baat pahuoncha de!'\"</li></ul>",
    englishText: "<p>Narrated Abu Shuraih Al-Adawi (رضي الله عنه): He said to Amr bin Sa'id who was dispatching troops against Mecca:</p><ul><li><strong>Abu Shuraih warned:</strong> \"O commander! Permit me to relate what Allah's Messenger (ﷺ) proclaimed on the morrow of the Conquest of Mecca, which my ears heard and my heart retained: 'Verily, Allah has sanctified Mecca, and mankind did not sanctify it. Thus, it is unlawful for any believer in Allah and the Last Day to shed blood therein or fell its trees. If anyone seeks justification citing the Prophet's fighting, tell him: Allah permitted His Messenger, but has not permitted you; and it was made lawful for me only for an hour of a single day, and its sanctity has returned today as it was yesterday. Let the one present convey it to the absent!'\"</li></ul>",
    summaryMessage: "Haram-e-Makkah ki hurmat qiyamat tak ke liye daaimi hai; wahan khoon bahana aur zulm karna sakht haram hai.",
    summaryMessageEnglish: "The inviolable sanctity of Mecca endures until the Day of Resurrection, rendering bloodshed and violence strictly prohibited therein."
  },
  // 329
  {
    id: 329,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما)",
    narratorEnglish: "Narrated Jabir bin Abdullah (رضي الله عنهما)",
    text: "<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) riwayat karte hain ke unhone Fath-e-Makkah ke saal Rasoolullah (ﷺ) ko farmate hue suna:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Beshak Allah aur Uske Rasool ne sharab, murdaar, khinzeer (suar) aur buthon ki tijarat (kharid-o-farokht) ko haram qaraar de diya hai.\"</li><li><strong>Sahaba ne arz kiya:</strong> \"Ya Rasoolullah! Murdaar ki charbi ke baare mein kya hukm hai kyunki usey kishtiyon par mala jata hai aur charaghon mein jalaya jata hai?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Nahi, woh haram hai! Allah Ta'ala Yahood ko halak kare, jab un par charbi haram ki gayi toh unhone usey pighla kar baicha aur uski qeemat khayi!\"</li></ul>",
    englishText: "<p>Narrated Jabir bin Abdullah (رضي الله عنهما): He heard Allah's Messenger (ﷺ) declare in Mecca during the Year of the Conquest:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Verily Allah and His Messenger have prohibited the sale of alcoholic beverages, dead animals (carrion), swine, and idols.\"</li><li><strong>The Companions inquired:</strong> \"O Allah's Messenger! What about the fat of dead animals, for it is used to grease boats, treat hides, and light lamps?\"</li><li><strong>Allah's Messenger (ﷺ) replied:</strong> \"No, it is unlawful! May Allah curse the Jews; when Allah forbade them animal fat, they melted it down, sold it, and consumed its proceeds!\"</li></ul>",
    summaryMessage: "Haram cheezon ki khareed-o-farokht aur heele-bahaane karke unki qeemat khana shariat mein sakht mamnoo hai.",
    summaryMessageEnglish: "Trading in forbidden items and using legal stratagems to profit from unlawful commodities is strictly condemned."
  },
  // 330
  {
    id: 330,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Humne Rasoolullah (ﷺ) ke humrah Makkah mein 10 din qayaam farmaya aur is doran hum qasr namaz (char rakat wali farz namazein do rakat) padha karte the.\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>Anas (رضي الله عنه) said:</strong> \"We stayed in Mecca with the Prophet (ﷺ) for ten days and used to offer shortened prayers (Qasr) throughout that stay.\"</li></ul>",
    summaryMessage: "Safar ke dauran qayaam ki muddat mein namaz-e-qasr adaa karna sunnat aur aasaani ka zariya hai.",
    summaryMessageEnglish: "Shortening four-rak'ah prayers during travel represents an established Prophetic facility."
  },
  // 331
  {
    id: 331,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Fath-e-Makkah ke waqt Makkah mein 19 din qayaam farmaya aur is dauran do-do rakat (qasr) namaz adaa farmate rahe.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas (رضي الله عنهما) said:</strong> \"The Prophet (ﷺ) remained in Mecca for nineteen days during which he prayed two rak'ahs in each four-rak'ah prayer (as Qasr).\"</li></ul>",
    summaryMessage: "Safar mein jab tak mustaqil thehrne ka pukhta irada na ho, tab tak qasr padhna sunnat hai.",
    summaryMessageEnglish: "While on a journey without permanent intention of settling, shortening prayers remains the authentic practice."
  },
  // 332
  {
    id: 332,
    narrator: "Hazrat Ikrima Maula Ibn Abbas (رحمة الله عليه)",
    narratorEnglish: "Narrated Ikrima (رحمة الله عليه)",
    text: "<p>Hazrat Ikrima riwayat karte hain ke Hazrat Abdullah bin Abbas (رضي الله عنهما) ne farmaya:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Hum Rasoolullah (ﷺ) ke saath safar mein unnis (19) din thehre aur namaz qasr padhte rahe. Pas hum jab 19 din safar mein thehrete hain toh qasr karte hain, aur jab isse zyada thehrete hain toh poori namaz padhte hain.\"</li></ul>",
    englishText: "<p>Narrated Ikrima: Abdullah bin Abbas (رضي الله عنهما) said:</p><ul><li><strong>Ibn Abbas (رضي الله عنهما) said:</strong> \"We remained with the Prophet (ﷺ) on a journey for nineteen days offering shortened prayers. Thus, whenever we travel and stay for nineteen days we shorten prayers, but if we stay longer we pray the complete prayer.\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram Rasoolullah (ﷺ) ke har fe'l aur muddat-e-qayaam ko apne fiqhi faislon ki daleel banate the.",
    summaryMessageEnglish: "The Companions deduced jurisprudence directly from the precise duration and practices observed by the Prophet (ﷺ)."
  },
  // 333
  {
    id: 333,
    narrator: "Hazrat Abdullah bin Tha'laba bin Su'air (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Tha'laba bin Su'air (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Tha'laba bin Su'air (رضي الله عنه) se riwayat hai:</p><ul><li><strong>Hazrat Abdullah bin Tha'laba (رضي الله عنه) ne bayaan kiya:</strong> \"Fath-e-Makkah ke saal Rasoolullah (ﷺ) ne unke chehre par apna dast-e-mubarak phera tha aur unhein barkat ki dua di thi.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Tha'laba bin Su'air (رضي الله عنه):</p><ul><li><strong>Abdullah bin Tha'laba (رضي الله عنه) related:</strong> \"During the Year of the Conquest of Mecca, Allah's Messenger (ﷺ) stroked his face with his blessed hand and supplicated for his blessing.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ka bacchon par shafaqat karna aur dast-e-mubarak pher kar barkat ki dua dena azeem rahmat hai.",
    summaryMessageEnglish: "The Prophet's affectionate gesture of stroking children's faces and blessing them exemplifies his boundless compassion."
  },
  // 334
  {
    id: 334,
    narrator: "Hazrat Sunain Abu Jamila (رضي الله عنه)",
    narratorEnglish: "Narrated Sunain Abu Jamila (رضي الله عنه)",
    text: "<p>Hazrat Sunain Abu Jamila se riwayat hai ke unhone Sayeed bin Al-Musayyab ki majlis mein bataya:</p><ul><li><strong>Abu Jamila (رضي الله عنه) ne bayaan kiya:</strong> \"Unhone Rasoolullah (ﷺ) ka daur-e-mubarak paaya tha aur Fath-e-Makkah ke saal Nabi (ﷺ) ke humrah Makkah ke safar mein shareek hue the.\"</li></ul>",
    englishText: "<p>Narrated Sunain Abu Jamila: In the gathering of Said bin Al-Musayyab, he mentioned:</p><ul><li><strong>Abu Jamila (رضي الله عنه) recounted:</strong> \"He lived during the era of Allah's Messenger (ﷺ) and accompanied him on the expedition to Mecca in the Year of the Conquest.\"</li></ul>",
    summaryMessage: "Fath-e-Makkah ke azeem lashkar mein shareek rehna Sahaba ke liye zindagibhar ka fakhr aur azeem barkat thi.",
    summaryMessageEnglish: "Accompanying the Prophet (ﷺ) in the historic Conquest of Mecca remained an enduring honor for the Companions."
  },
  // 335
  {
    id: 335,
    narrator: "Hazrat Amr bin Salama (رضي الله عنه)",
    narratorEnglish: "Narrated Amr bin Salama (رضي الله عنه)",
    text: "<p>Hazrat Amr bin Salama (رضي الله عنه) riwayat karte hain ke hamara qabilah raaste par aabaad tha, qaafile hamare paas se guzarte toh hum puchte:</p><ul><li><strong>Hum logon se puchte:</strong> \"Makkah ke logon ka kya haal hai? Aur woh nabi hone ka daawa karne wala shakhs kaisa hai?\" Log kehte ke woh kehte hain ke Allah ne unhein bheja hai. Arab qabaail Fath-e-Makkah ka intezaar kar rahe the aur kehte: \"Inhein aur inki qoum ko chhod do, agar yeh un par ghalib aa gaye toh waqayi sacche nabi hain.\"</li><li><strong>Hazrat Amr bin Salama ne farmaya:</strong> \"Jab Makkah fatah hua toh har qabilah ne Islam qabool karne mein jaldi ki, aur mere walid ne aakar farmaya: 'Khuda ki qasam main sacche nabi ke paas se aaya hoon!' Rasoolullah (ﷺ) ne farmaya tha: 'Namaz ke waqt jo Quran ka sabse zyada ilm rakhta ho woh imamat karaye.' Chunanche logon ne dekha toh qabile mein mujhse zyada Quran kisi ko yaad nahi tha, lehaza unhone mujhe imam banaya halanke meri umr sirf 6 ya 7 saal thi!\"</li></ul>",
    englishText: "<p>Narrated Amr bin Salama (رضي الله عنه): Our tribe resided along a major thoroughfare, and whenever caravans passed by, we would inquire:</p><ul><li><strong>We would ask:</strong> \"What is the news of the people? Who is that claimant of prophecy?\" They replied that he claimed divine revelation. The Arab tribes awaited the outcome of Mecca, saying: \"Leave him and his people; if he prevails over them, he is genuinely a true Prophet.\"</li><li><strong>Amr bin Salama narrated:</strong> \"When Mecca was conquered, all tribes hastened to embrace Islam. My father returned declaring: 'By Allah, I come to you from the true Prophet!' The Prophet (ﷺ) had instructed: 'When prayer time arrives, let the one among you who knows the most Quran lead the prayer.' Upon searching, none had memorized more Quran than me, so they made me their Imam while I was only six or seven years of age!\"</li></ul>",
    summaryMessage: "Imamat ka asal me'yaar hifz aur fehm-e-Quran hai; agar kisi kam-sin bache ko Quran zyada yaad ho toh uski imamat jaa'iz hai.",
    summaryMessageEnglish: "The primary criterion for leading prayer is proficiency in the Quran; a knowledgeable youth may validly lead the congregational prayer."
  },
  // 336
  {
    id: 336,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Utba bin Abi Waqqas ne marte waqt apne bhai Sa'd bin Abi Waqqas ko wasiyyat ki thi ke Zam'a ki laundi ka ladka mera beta hai usey apni tehweel mein lena:</p><ul><li><strong>Hazrat Sa'd bin Abi Waqqas ne Fath-e-Makkah ke din kaha:</strong> \"Yeh mere bhai ka beta hai aur unhone mujhe wasiyyat ki thi.\"</li><li><strong>Abd bin Zam'a ne kaha:</strong> \"Yeh mera bhai aur mere baap ki laundi ka ladka hai jo uske bistar par paida hua.\" Dono muqadma Nabi Kareem (ﷺ) ke paas le gaye.</li><li><strong>Rasoolullah (ﷺ) ne shariat ka azeem qanoon bayan farmaya:</strong> \"Aye Abd bin Zam'a! Yeh bacha tera bhai hai; bachha usi ka hai jiske bistar par paida hua (Al-waladu lil-firash), aur zani (badkaar) ke liye pathar hain.\" Phir chehre par shabah dekh kar Hazrat Sauda (رضي الله عنها) se farmaya: \"Aye Sauda! Tu is ladke se parda kiya kar.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Utba bin Abi Waqqas had willed his brother Sa'd to take custody of the son of the slave-girl of Zam'a, claiming paternity:</p><ul><li><strong>Sa'd bin Abi Waqqas claimed during the Conquest:</strong> \"He is my nephew by my brother's testament.\"</li><li><strong>Abd bin Zam'a contested:</strong> \"He is my brother, born on my father's bed from his slave-girl.\" They brought the dispute to the Prophet (ﷺ).</li><li><strong>Allah's Messenger (ﷺ) pronounced the foundational legal ruling:</strong> \"He is your brother, O Abd bin Zam'a! The child belongs to the legal marriage bed (Al-waladu lil-firash), and for the adulterer is deprivation (or stoning).\" Then noticing a resemblance to Utba, he instructed Sawda (رضي الله عنها): \"Observe hijab before him, O Sawda.\"</li></ul>",
    summaryMessage: "Shariat mein nasab ka faisla nikah/milkiyat ke bistar par hota hai, aur shubaat se bachne ke liye ehtiyaat zaroori hai.",
    summaryMessageEnglish: "Islamic law establishes legitimacy through legal marital beds, while precautionary measures are observed to avoid doubtful affinities."
  },
  // 337
  {
    id: 337,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa bin Zubair riwayat karte hain ke Fath-e-Makkah ke ghazwe mein Makhzoom qabile ki ek aurat ne chori ki, toh uski qoum ko fikr hui ke iska hath katne se qabile ki badnami hogi:</p><ul><li><strong>Logon ne mashwara kiya:</strong> \"Rasoolullah (ﷺ) se sifarish karne ki jur'at kismein hai siwaye Usama bin Zaid ke jo Aap (ﷺ) ke chheetay hain?\" Chunanche Hazrat Usama (رضي الله عنه) ne baat ki.</li><li><strong>Rasoolullah (ﷺ) ka chehra ghusse se surkh ho gaya aur farmaya:</strong> \"Kya tum Allah ki hadood (muqarrar karda saza) mein sifarish karte ho?\"</li><li><strong>Phir Aap (ﷺ) ne khutba dete hue elaan farmaya:</strong> \"Tumse pehli qaumein isliye tabah huin ke jab koi azeem shakhs chori karta toh usey chhod dete, aur jab koi kamzor chori karta toh usey saza dete! Khuda ki qasam! Agar Muhammad (ﷺ) ki beti Fatimah bhi chori karti toh main uska bhi hath kaat deta!\"</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair: During the expedition of the Conquest of Mecca, an elite Makhzumi woman committed theft, causing her clan great anxiety over the dishonor of the amputation penalty:</p><ul><li><strong>They conferred:</strong> \"Who dares intercede with Allah's Messenger (ﷺ) except Usama bin Zaid, the beloved companion?\" So Usama pleaded on her behalf.</li><li><strong>The Prophet's countenance flushed with anger, and he said:</strong> \"Do you dare intercede concerning one of the prescribed penalties of Allah?\"</li><li><strong>He then addressed the people in a sermon:</strong> \"Nations before you were destroyed because if a noble stole, they left him unpunished, but if a weak person stole, they enforced the penalty! By Allah! If Fatima bint Muhammad were to steal, I would surely cut off her hand!\"</li></ul>",
    summaryMessage: "Insaaf aur qanoon ke saamne ameer aur gareeb barabar hain; hudood-ullah mein sifarish sakht haram hai.",
    summaryMessageEnglish: "Divine law applies equally regardless of status; intercession in prescribed legal penalties is categorically forbidden."
  },
  // 338
  {
    id: 338,
    narrator: "Hazrat Mujashi bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Mujashi bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Mujashi (رضي الله عنه) riwayat karte hain ke Fath-e-Makkah ke baad main apne bhai ko lekar Nabi Kareem (ﷺ) ki khidmat mein haazir hua:</p><ul><li><strong>Hazrat Mujashi ne arz kiya:</strong> \"Ya Rasoolullah! Main apne bhai ko laya hoon taake aap isse hijrat par bay'at lein.\"</li><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Hijrat ka azeem fazl toh Hijrat karne walon ke saath rukhsat ho chuka (kyunki Fath-e-Makkah ke baad ab Makkah se Madinah hijrat nahi).\"</li><li><strong>Mujashi ne pucha:</strong> \"Phir aap isse kis cheez par bay'at lenge?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Main isse Islam, Imaan aur Jihad par bay'at leta hoon.\"</li></ul>",
    englishText: "<p>Narrated Mujashi bin Mas'ud (رضي الله عنه): After the Conquest of Mecca, I brought my brother to the Prophet (ﷺ):</p><ul><li><strong>Mujashi said:</strong> \"O Allah's Messenger! I have brought my brother so that you may accept his pledge of allegiance for migration (Hijrah).\"</li><li><strong>The Prophet (ﷺ) replied:</strong> \"The special reward of migration has passed with those who migrated earlier (as migration from Mecca ceased after its conquest).\"</li><li><strong>Mujashi inquired:</strong> \"Upon what then will you accept his pledge?\"</li><li><strong>Allah's Messenger (ﷺ) said:</strong> \"I accept his pledge of allegiance upon Islam, faith (Iman), and striving in the cause of Allah (Jihad).\"</li></ul>",
    summaryMessage: "Fath-e-Makkah ke baad Darul Islam ban jane ki wajah se Makkah se Madinah hijrat ka hukum khatam ho gaya, lekin Jihad aur Imaan baaqi hain.",
    summaryMessageEnglish: "With Mecca becoming a land of Islam, the obligation of migrating from Mecca ceased, while faith, piety, and striving remain everlasting."
  },
  // 339
  {
    id: 339,
    narrator: "Hazrat Mujashi bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Mujashi bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Mujashi bin Mas'ud (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Mujashi (رضي الله عنه) ne bayaan kiya:</strong> \"Main Abu Ma'bad ko Nabi Kareem (ﷺ) ke paas laya taake woh hijrat par bay'at karein. Nabi Kareem (ﷺ) ne farmaya: 'Hijrat ka daur apne ahal ke saath beet chuka, albata main isse Islam aur Jihad par bay'at leta hoon.'\"</li></ul>",
    englishText: "<p>Narrated Mujashi bin Mas'ud (رضI الله عنه):</p><ul><li><strong>Mujashi (رضي الله عنه) narrated:</strong> \"I brought Abu Ma'bad to the Prophet (ﷺ) so he could pledge allegiance for migration. The Prophet (ﷺ) said: 'The era of migration has passed with its pioneers, but I take his pledge upon Islam and Jihad.'\"</li></ul>",
    summaryMessage: "Aamalaat aur shar'i ahkaam zamane aur halaat ke badalne se tabdeel hote hain; daimi farz Islam par qayam rehna hai.",
    summaryMessageEnglish: "Rulings adjust according to historical contexts; steadfast adherence to Islam and moral struggle endure eternally."
  },
  // 340
  {
    id: 340,
    narrator: "Hazrat Mujahid bin Jabr (رحمة الله عليه)",
    narratorEnglish: "Narrated Mujahid bin Jabr (رحمة الله عليه)",
    text: "<p>Hazrat Mujahid riwayat karte hain ke maine Hazrat Abdullah bin Umar (رضي الله عنهما) se arz kiya:</p><ul><li><strong>Hazrat Mujahid ne kaha:</strong> \"Main Shaam ki taraf hijrat karna chahta hoon.\"</li><li><strong>Hazrat Ibn Umar (رضي الله عنهما) ne farmaya:</strong> \"Ab koi hijrat baaqi nahi rahi, albata Allah ki raah mein Jihad baaqi hai. Jao aur apne aap ko jihad ke liye pesh karo; agar wahan jihad ka mauqa miley toh theek warna wapas laut aao.\"</li></ul>",
    englishText: "<p>Narrated Mujahid bin Jabr: I said to Abdullah bin Umar (رضي الله عنهما):</p><ul><li><strong>Mujahid said:</strong> \"I intend to migrate to the Levant (Ash-Sham).\"</li><li><strong>Ibn Umar (رضي الله عنهما) replied:</strong> \"There is no migration today, but striving in Allah's cause (Jihad). Go and offer your service for Jihad; if you find the opportunity, remain there, otherwise return.\"</li></ul>",
    summaryMessage: "Fath-e-Makkah ke baad aam hijrat khatam ho chuki, lekin deen ki sarbulandi ke liye koshish aur jihad hamesha qayam hai.",
    summaryMessageEnglish: "The historic obligation of emigration ended after the Conquest, yet striving to uphold faith and righteousness remains perpetual."
  },
  // 341
  {
    id: 341,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Ibn Umar (رضي الله عنهما) ne farmaya:</strong> \"Rasoolullah (ﷺ) ke baad ab koi (farzi) hijrat nahi hai, albata naik niyat aur jihad hamesha qayam hain.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما) through another chain:</p><ul><li><strong>Ibn Umar (رضي الله عنهما) affirmed:</strong> \"There is no migration today after Allah's Messenger (ﷺ), but rather sincere intentions and striving in Allah's cause.\"</li></ul>",
    summaryMessage: "Niyat ki sachhai aur Allah ki raah mein koshish karna har dor ke musalman par laazim hai.",
    summaryMessageEnglish: "Purity of intention and sincere dedication to the divine path remain incumbent upon believers across all generations."
  },
  // 342
  {
    id: 342,
    narrator: "Hazrat Mujahid bin Jabr (رحمة الله عليه)",
    narratorEnglish: "Narrated Mujahid bin Jabr (رحمة الله عليه)",
    text: "<p>Hazrat Mujahid riwayat karte hain:</p><ul><li><strong>Hazrat Mujahid ne bataya:</strong> \"Hazrat Abdullah bin Umar (رضي الله عنهما) aksar farmaya karte the ke Fath-e-Makkah ke baad ab Makkah se koi hijrat nahi hai.\"</li></ul>",
    englishText: "<p>Narrated Mujahid bin Jabr:</p><ul><li><strong>Mujahid related:</strong> \"Abdullah bin Umar (رضي الله عنهما) frequently reiterated: 'There is no migration after the Conquest of Mecca.'\"</li></ul>",
    summaryMessage: "Fath-e-Makkah ne shirk ke gadh ko Islam ka markaz bana diya, isliye wahan se hijrat ki haajat na rahi.",
    summaryMessageEnglish: "The Conquest transformed Mecca into the sanctuary of Islam, permanently removing the necessity of emigration from it."
  },
  // 343
  {
    id: 343,
    narrator: "Hazrat Ata bin Abi Rabah (رحمة الله عليه)",
    narratorEnglish: "Narrated Ata bin Abi Rabah (رحمة الله عليه)",
    text: "<p>Hazrat Ata bin Abi Rabah riwayat karte hain ke main aur Ubaid bin Umayr Ummul Momineen Hazrat Aisha (رضي الله عنها) ki khidmat mein haazir hue aur hijrat ke mutalliq pucha:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Aaj koi (pehli jaisi) hijrat nahi rahi. Pehle momin apne deen ko bachane ke liye Allah aur Uske Rasool ki taraf bhaagta tha is khauf se ke kahin usey aazmaish aur fitne mein mubtala na kar diya jaye. Lekin aaj Allah ne Islam ko ghalib kar diya hai, ab momin jahan chahe apne Rab ki ibadat kare; albata Jihad aur nek niyat hamesha baaqi hain.\"</li></ul>",
    englishText: "<p>Narrated Ata bin Abi Rabah: Ubaid bin Umayr and I visited Aisha (رضي الله عنها) and questioned her concerning migration:</p><ul><li><strong>Aisha (رضي الله عنها) answered:</strong> \"There is no migration today like that of the early days. A believer used to flee with his religion to Allah and His Messenger fearing religious persecution. Today, Allah has made Islam victorious, so a believer may worship his Lord anywhere; however, Jihad and sincere intentions remain.\"</li></ul>",
    summaryMessage: "Islam ke galba ke baad deeni azaadi mayassar aa gayi, ab asal cheez niyat ki pakeezgi aur deen par istiqamat hai.",
    summaryMessageEnglish: "With the supremacy of Islam, religious freedom was secured; steadfastness of faith and pure devotion remain the true standard."
  },
  // 344
  {
    id: 344,
    narrator: "Hazrat Mujahid (رحمة الله عليه)",
    narratorEnglish: "Narrated Mujahid (رحمة الله عليه)",
    text: "<p>Hazrat Mujahid riwayat karte hain ke Fath-e-Makkah ke din Rasoolullah (ﷺ) ne khutba dete hue farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Beshak Allah ne Makkah ko usi din se hurmat wala banaya hai jis din zameen aur aasmaan ko paida kiya, pas yeh Allah ki ata karda hurmat ki wajah se qiyamat tak hurmat wala hai. Mujhse pehle kisi ke liye yahan ladna halal nahi hua aur mere liye bhi din ki sirf ek ghadi ke liye halal kiya gaya tha. Pas ab Fath ke baad koi hijrat nahi, albata Jihad aur nek niyat baaqi hain; aur jab tumhein jihad ke liye bulaya jaye toh nikal pado!\"</li></ul>",
    englishText: "<p>Narrated Mujahid: On the Day of the Conquest of Mecca, Allah's Messenger (ﷺ) stood and declared:</p><ul><li><strong>Allah's Messenger (ﷺ) announced:</strong> \"Allah made Mecca a sacred sanctuary since the day He created the heavens and the earth, so it remains sacred by the sanctity Allah bestowed upon it until the Day of Resurrection. Fighting therein was never made lawful for anyone before me, nor was it permissible for me except for a single hour of a day. Therefore, there is no migration after the Conquest, but Jihad and good intentions remain; and whenever you are summoned to march forth, march forth!\"</li></ul>",
    summaryMessage: "Baitullah aur Haram ki azmat qiyamat tak barqaraar hai; jab deen aur watan ke difa ke liye pukaara jaye toh labbaik kehna farz hai.",
    summaryMessageEnglish: "The sanctity of Mecca endures perpetually; responding when summoned for noble duty remains an obligatory honor."
  },
  // 345
  {
    id: 345,
    narrator: "Hazrat Ismail bin Abi Khalid (رحمة الله عليه)",
    narratorEnglish: "Narrated Ismail bin Abi Khalid (رحمة الله عليه)",
    text: "<p>Hazrat Ismail riwayat karte hain ke unhone Hazrat Abdullah bin Abi Awfa (رضي الله عنه) ke haath par talwar ke zakham ka nishaan dekha:</p><ul><li><strong>Hazrat Ibn Abi Awfa (رضي الله عنه) ne farmaya:</strong> \"Yeh zakham mujhe Rasoolullah (ﷺ) ke humrah Ghazwa-e-Hunayn ke din laga tha.\"</li><li><strong>Ismail ne pucha:</strong> \"Kya aap Hunayn mein shareek the?\" Unhone farmaya: \"Haan, aur usse pehle ke ghazwaat mein bhi.\"</li></ul>",
    englishText: "<p>Narrated Ismail bin Abi Khalid: He noticed a healed sword wound upon the hand of Abdullah bin Abi Awfa (رضي الله عنه):</p><ul><li><strong>Ibn Abi Awfa (رضي الله عنه) said:</strong> \"I sustained this strike while fighting alongside Allah's Messenger (ﷺ) in the Battle of Hunayn.\"</li><li><strong>Ismail inquired:</strong> \"Did you participate in the Battle of Hunayn?\" He replied: \"Yes, and in battles prior to it as well.\"</li></ul>",
    summaryMessage: "Allah ki raah mein lage hue zakham roze-mehshar noor aur mushk ki khushboo ke saath chamkenge.",
    summaryMessageEnglish: "Wounds sustained in the noble cause of truth will radiate like light and musk on the Day of Judgment."
  },
  // 346
  {
    id: 346,
    narrator: "Hazrat Abu Ishaq As-Sabi'i (رحمة الله عليه)",
    narratorEnglish: "Narrated Abu Ishaq (رحمة الله عليه)",
    text: "<p>Hazrat Abu Ishaq riwayat karte hain ke ek shakhs ne Hazrat Al-Bara bin Azib (رضي الله عنه) se aakar pucha:</p><ul><li><strong>Shakhs ne pucha:</strong> \"Aye Abu Umarah! Kya aap log Hunayn ke din peeth pher kar bhaag khade hue the?\"</li><li><strong>Hazrat Al-Bara (رضي الله عنه) ne farmaya:</strong> \"Main gawahi deta hoon ke Rasoolullah (ﷺ) ne hargiz peeth nahi pheri! Albata kuch jald-baaz log teeron ki baarish ke aage peechhe hat gaye kyunki Hawazin ke teer-andaz nihayat maahir the. Lekin Rasoolullah (ﷺ) apne safaid khachhar par sawaar the, Abu Sufyan bin Harith ne uski lagaam pakdi hui thi, aur Nabi (ﷺ) naara lagate hue aage badh rahe the: 'Main Nabi hoon koi jhoota nahi, main Abdul Muttalib ka beta hoon!'\"</li></ul>",
    englishText: "<p>Narrated Abu Ishaq: A man approached Al-Bara bin Azib (رضي الله عنه) and asked:</p><ul><li><strong>The man asked:</strong> \"O Abu Umara! Did you turn your backs and flee on the day of the Battle of Hunayn?\"</li><li><strong>Al-Bara (رضي الله عنه) responded:</strong> \"I testify that Allah's Messenger (ﷺ) never fled! Rather, hasty people fell back when ambushed by rainfalls of arrows, for the Hawazin were expert archers. Yet Allah's Messenger (ﷺ) stood steadfast upon his white mule with Abu Sufyan bin Al-Harith holding its reins, while he proclaimed: 'I am the Prophet, without falsehood! I am the son of Abdul Muttalib!'\"</li></ul>",
    summaryMessage: "Ghazwa-e-Hunayn ke sakht tareen lamhaat mein bhi Rasoolullah (ﷺ) ki shujaat aur sabaat-e-qadam be-misaal thi.",
    summaryMessageEnglish: "The Prophet's unwavering bravery and steadfastness during the direst moments of Hunayn demonstrated peerless prophetic conviction."
  },
  // 347
  {
    id: 347,
    narrator: "Hazrat Abu Ishaq As-Sabi'i (رحمة الله عليه)",
    narratorEnglish: "Narrated Abu Ishaq (رحمة الله عليه)",
    text: "<p>Hazrat Abu Ishaq riwayat karte hain ke Hazrat Al-Bara (رضي الله عنه) se pucha gaya:</p><ul><li><strong>Poochhne wale ne pucha:</strong> \"Kya tum log Hunayn ke din bhaag gaye the?\"</li><li><strong>Hazrat Al-Bara (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) hargiz nahi bhaage. Dushman teer-andaz tha, jab unhone hamla kiya toh aam log bikhar gaye, magar Rasoolullah (ﷺ) apne khachhar par aage badhte ja rahe the aur farmate the: 'Ana an-Nabiyyu la kadhib, ana ibnu Abdil Muttalib' (Main saccha nabi hoon jhoota nahi, main Abdul Muttalib ka beta hoon). Maine us din Aap (ﷺ) se zyada bahadur kisi ko nahi dekha!\"</li></ul>",
    englishText: "<p>Narrated Abu Ishaq: Al-Bara (رضي الله عنه) was asked:</p><ul><li><strong>The questioner asked:</strong> \"Did you flee on the day of Hunayn?\"</li><li><strong>Al-Bara (رضي الله عنه) replied:</strong> \"Allah's Messenger (ﷺ) did not flee. The enemy were proficient archers whose volleys scattered some warriors, but Allah's Messenger (ﷺ) rode steadily forward upon his mule declaring: 'I am the Prophet, without falsehood; I am the son of Abdul Muttalib.' I never saw anyone braver than him on that perilous day!\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) dunya ke sabse bahadur aur ba-himmat paighambar the, jinhone dushmanon ke darmian akele sabat-e-qadmi dikhayi.",
    summaryMessageEnglish: "Allah's Messenger (ﷺ) was the bravest of all mankind, standing unflinching in the face of overwhelming odds."
  },
  // 348
  {
    id: 348,
    narrator: "Hazrat Abu Ishaq As-Sabi'i (رحمة الله عليه)",
    narratorEnglish: "Narrated Abu Ishaq (رحمة الله عليه)",
    text: "<p>Hazrat Abu Ishaq riwayat karte hain ke Qais qabile ke ek shakhs ne Hazrat Al-Bara bin Azib (رضي الله عنه) se sawaal kiya:</p><ul><li><strong>Shakhs ne pucha:</strong> \"Kya tum log Rasoolullah (ﷺ) ko chhod kar peeche hat gaye the?\"</li><li><strong>Hazrat Al-Bara (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) apni jagah par qaim rahe aur zara barabar peeche nahi hate. Hawazin ke teer-andazon ne teeron ki barish ki toh kuch log muntashir hue, lekin Rasoolullah (ﷺ) khachhar se utre aur Allah se madad maangi, aur wahi alfaz dohrate rahe: 'Ana an-Nabiyyu la kadhib, ana ibnu Abdil Muttalib.'\"</li></ul>",
    englishText: "<p>Narrated Abu Ishaq: A man from the tribe of Qais inquired of Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>The man asked:</strong> \"Did you flee leaving Allah's Messenger (ﷺ) on the day of Hunayn?\"</li><li><strong>Al-Bara (رضي الله عنه) clarified:</strong> \"Allah's Messenger (ﷺ) never retreated an inch. When the Hawazin archers unleashed volleys of arrows, some people dispersed, but Allah's Messenger (ﷺ) dismounted, implored Allah for divine assistance, and repeated: 'I am the Prophet, no falsehood; I am the son of Abdul Muttalib.'\"</li></ul>",
    summaryMessage: "Mushkil tareen waqt mein sirf Allah par tawakkul aur maidaan-e-jung mein dat jana mard-e-momin ka shiaar hai.",
    summaryMessageEnglish: "Relying wholeheartedly upon Allah and remaining unflinching amid danger defines the essence of true faith."
  },
  // 349
  {
    id: 349,
    narrator: "Hazrat Marwan bin Al-Hakam aur Hazrat Miswar bin Makhrama (رضي الله عنهما)",
    narratorEnglish: "Narrated Marwan and Al-Miswar bin Makhrama (رضي الله عنهما)",
    text: "<p>Hazrat Marwan aur Hazrat Miswar bin Makhrama (رضي الله عنهما) riwayat karte hain ke jab Qabilah Hawazin ka wafd musalman hokar Rasoolullah (ﷺ) ke paas aaya aur apne amwaal aur qaidi wapas maange:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Mere saath woh log hain jinhein tum dekh rahe ho (tamaam musalman), aur sabse sacchi baat woh hai jo sach ho. Tumhein apne amwaal zyada azeez hain ya ahl-o-ayaal (auratein aur bachhe)?\"</li><li><strong>Unhone arz kiya:</strong> \"Hum ahl-o-ayaal ke barabar kisi cheez ko tarjeeh nahi dete.\"</li><li><strong>Rasoolullah (ﷺ) ne Sahaba ke saamne khutba diya:</strong> \"Tumhare yeh bhai tauba karke musalman hokar aaye hain, aur meri khwahish hai ke unke qaidi unhein lauta diye jayein. Pas tum mein se jo shakhs khushi se lauta de woh behtar hai, aur jo apna hissa chahta ho toh hum aainda pehli ghaneemat mein se usey uska badla de denge.\" Sahaba ne arz kiya: 'Hum khushi se Rasoolullah (ﷺ) ki khatir sab lautaate hain!'</li></ul>",
    englishText: "<p>Narrated Marwan and Al-Miswar bin Makhrama (رضي الله عنهما): When the delegation of Hawazin arrived, embracing Islam and requesting the restoration of their properties and captives:</p><ul><li><strong>Allah's Messenger (ﷺ) addressed them:</strong> \"With me are the believers whom you see, and the truest speech is the most truthful. Which is dearer to you: your wealth or your women and children?\"</li><li><strong>They replied:</strong> \"We cherish nothing above our families.\"</li><li><strong>Allah's Messenger (ﷺ) addressed the Muslim congregation:</strong> \"These brethren of yours have come repentant as Muslims, and I desire to return their captives. Whoever among you is pleased to release them willingly, let him do so; and whoever wishes to retain his share, we shall compensate him from the very first booty Allah grants us.\" The Companions joyfully exclaimed: 'We surrender them all willingly to Allah's Messenger (ﷺ)!'</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ne musalmanon ko eesaar, sakhavat aur tauba karne walon ke sath raham-o-karam ka aala sabaq diya.",
    summaryMessageEnglish: "The Prophet (ﷺ) exemplified noble altruism, magnanimity, and mercy toward penitent believers, encouraging generous reconciliation."
  },
  // 350
  {
    id: 350,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضI الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain ke jab hum Ghazwa-e-Hunayn se wapas laute toh Hazrat Umar (رضي الله عنه) ne Rasoolullah (ﷺ) se ek mannat ke baare mein pucha:</p><ul><li><strong>Hazrat Umar (رضي الله عنه) ne arz kiya:</strong> \"Ya Rasoolullah! Maine zamana-e-jahiliyyat mein yeh mannat maani thi ke main Masjid-e-Haram mein ek raat aitikaaf karunga (ab mera kya hukm hai)?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Apni mannat poori karo!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): When we returned from the Battle of Hunayn, Umar (رضي الله عنه) inquired of the Prophet (ﷺ) concerning a pre-Islamic vow:</p><ul><li><strong>Umar (رضي الله عنه) asked:</strong> \"O Allah's Messenger! During the Pre-Islamic Days of Ignorance (Jahiliyyah), I vowed to observe I'tikaf for one night in the Sacred Mosque; what should I do?\"</li><li><strong>Allah's Messenger (ﷺ) instructed:</strong> \"Fulfill your vow!\"</li></ul>",
    summaryMessage: "Neki aur ibaadat ki mannat poori karna wajib hai, chahe woh zamana-e-jahiliyyat mein hi kyun na maani gayi ho.",
    summaryMessageEnglish: "Fulfilling vows of virtuous devotion to Allah is obligatory, even if originally vowed prior to embracing Islam."
  }
];

const fileContent = `// Part 7: Hadiths 301-350 for Book 64: Military Expeditions (Kitab al-Maghazi)
export const b64DataPart7 = ${JSON.stringify(part7Data, null, 2)};
`;

fs.writeFileSync('scripts/b64-data-part7.mjs', fileContent);
console.log(`Successfully generated scripts/b64-data-part7.mjs with ${part7Data.length} hadiths.`);

