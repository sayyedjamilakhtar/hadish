import fs from "fs";

// Load datasets for Book 2
const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const ara = JSON.parse(fs.readFileSync("data/raw/ara-bukhari.json", "utf8"));
const b2Eng = eng.hadiths.filter((h) => h.reference.book === 2);
const b2Ara = ara.hadiths.filter((h) => h.reference.book === 2);

// Load current book-2 chapters
const currentB2 = JSON.parse(fs.readFileSync("data/bukhari/book-2.json", "utf8"));
const chapters = currentB2.chapters;

// Comprehensive handcrafted Hinglish and English dictionary for Book 2 (Hadiths 18 to 58)
const b2HadithsCurated = {
  18: {
    narrator: "Riwayat hai: 'Ubada bin As-Samit (رضي الله عنه) se:",
    narratorEnglish: "Narrated 'Ubada bin As-Samit (may Allah be pleased with him):",
    hinglishText: `<p>'Ubada bin As-Samit (رضي الله عنه) — jo Badr ki ladai mein shareek the aur Bai'at-e-Aqaba ke 12 naqeebon (representatives) mein se the — bayaan karte hain ke Rasoolullah (ﷺ) ne farmaya jab aapke gird Sahaba ki ek jamaat baithi hui thi:</p>
<ul>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Aao, mujh se is baat par bai'at (pledge / pakka wada) karo:"</li>
  <li><strong>1. Shirk na karna:</strong> "Allah ke saath kisi ko bhi shareek (partner) nahi thehraoge."</li>
  <li><strong>2. Chori na karna:</strong> "Chori nahi karoge."</li>
  <li><strong>3. Zina na karna:</strong> "Zina (badkaari) nahi karoge."</li>
  <li><strong>4. Qatl na karna:</strong> "Apni aulaad ko qatl nahi karoge."</li>
  <li><strong>5. Bohtan na lagana:</strong> "Kisi par jaan-boojh kar koi jhoota bohtan (false accusation) nahi baandhoge."</li>
  <li><strong>6. Na-farmani na karna:</strong> "Kisi bhi nek aur bhalai ke kaam mein na-farmani nahi karoge."</li>
  <li><strong>Nabi (ﷺ) ne aage farmaya:</strong> "Tum mein se jo koi is ahad (pledge) ko poora karega, uska ajar (reward) Allah ke zimme hai. Aur jisne in buri baaton mein se kisi ka irtikaab kiya aur dunya mein use saza mil gayi, toh yeh saza uske gunaahon ka kaffara (expiation) ban jayegi. Aur agar kisi ne inme se koi gunaah kiya aur Allah ne us par parda daal diya, toh uska maamla Allah ke hawaale hai — agar Chahe toh use maaf farma de aur agar Chahe toh saza de."</li>
  <li><strong>'Ubada (رضي الله عنه) ne farmaya:</strong> "Chunanche hum sab ne inhin sharton par Aap (ﷺ) se bai'at ki."</li>
</ul>`,
    englishText: `<p>'Ubada bin As-Samit (who took part in Badr and was a representative at the pledge of 'Aqaba) reported that Allah's Messenger (ﷺ) said while a group of his companions were around him:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Come and take a pledge with me for the following:"</li>
  <li><strong>1:</strong> "Not to associate anything in worship with Allah."</li>
  <li><strong>2:</strong> "Not to steal."</li>
  <li><strong>3:</strong> "Not to commit unlawful sexual intercourse."</li>
  <li><strong>4:</strong> "Not to kill your children."</li>
  <li><strong>5:</strong> "Not to utter slander fabricated between your hands and feet."</li>
  <li><strong>6:</strong> "Not to disobey in what is good."</li>
  <li><strong>He added:</strong> "Whoever among you fulfills this pledge will be rewarded by Allah; and whoever commits any of these sins and is punished in this world, that punishment will be an expiation for him. But if anyone commits a sin and Allah conceals it, it is up to Allah — if He wills He will forgive him, and if He wills He will punish him."</li>
  <li><strong>'Ubada said:</strong> "So we pledged our allegiance to him upon these conditions."</li>
</ul>`,
    summaryMessage: "Saccha imaan insaan ko azeem kirdar (moral excellence) sikhata hai — jisme shirk, chori, zina, zulm aur bohtan se bachna sabse ahem shartein hain.",
    summaryMessageEnglish: "True faith demands uncompromising moral integrity: abstaining from idolatry, theft, indecency, and false accusations while adhering to righteousness."
  },

  19: {
    narrator: "Riwayat hai: Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishText: `<p>Allah ke Rasool (ﷺ) ne aane wale fitnon ke baare mein hidayat dete hue farmaya:</p>
<ul>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Qareeb hai ke ek musalman ka sabse behtareen maal uski bakriyan (sheep / goats) ban jayein, jinhein lekar woh pahadon ki chotiyon aur baarish ke maqaamat par chala jaye."</li>
  <li><strong>Aapne farmaya:</strong> "Woh apne deen aur imaan ko bachaane ke liye dunya ke fitnon (trials / corruption) se bhaag khada hoga."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) said regarding future trials and tribulations:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "A time will soon come when the best property of a Muslim will be sheep which he will take to the tops of mountains and the places of rainfalls."</li>
  <li><strong>He added:</strong> "He will flee with his religion to safeguard it from tribulations (fitnah)."</li>
</ul>`,
    summaryMessage: "Imaan aur deen ki hifazat dunya ki har daulat se badhkar hai. Jab mahaul mein burai aur fitna hadd se badh jaye, toh apne imaan ko mehfooz rakhna momin ki pehli tarjeeh hoti hai.",
    summaryMessageEnglish: "Preserving spiritual purity is far superior to accumulating worldly wealth. When corruption overwhelms society, withdrawing to safeguard one's faith is commendable."
  },

  20: {
    narrator: "Riwayat hai: 'Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated 'Aisha (may Allah be pleased with her):",
    hinglishText: `<p>(Momino ki Maa / Mother of believers) Hazrat 'Aisha (رضي الله عنها) riwayat karti hain:</p>
<ul>
  <li><strong>Hazrat 'Aisha (رضي الله عنها) ne bataya:</strong> "Jab bhi Allah ke Rasool (ﷺ) Sahaba ko kisi nek kaam ka hukum dete, toh sirf aise aamaal ka hukum dete jinki unme taaqat aur bardasht hoti thi (aasan aur munasib aamaal)."</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Aye Allah ke Rasool (ﷺ)! Hum aapki tarah nahi hain; Allah Ta'ala ne toh aapke agle pichle tamam gunaah maaf farma diye hain (isliye hum chahte hain ke bohot zyada sakht ibadat karein)."</li>
  <li><strong>Hazrat 'Aisha farmati hain:</strong> "Is par Nabi (ﷺ) naraaz hue yahan tak ke aapke chehre par gusse ke asraat zaahir hone lage. Phir aapne farmaya:"</li>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Allah ki qasam! Tum sab mein se sabse zyada Allah se darne wala (taqwa wala) aur sabse zyada Allah ko jaanne wala (ilm wala) main hoon!"</li>
</ul>`,
    englishText: `<p>Narrated 'Aisha (Mother of the Believers):</p>
<ul>
  <li><strong>'Aisha narrated:</strong> "Whenever Allah's Messenger (ﷺ) ordered the Muslims to do something, he used to order them deeds which were easy for them to carry out regularly."</li>
  <li><strong>The companions said:</strong> "O Allah's Messenger! We are not like you; Allah has forgiven your past and future sins (so we desire to perform rigorous worship)."</li>
  <li><strong>'Aisha said:</strong> "On hearing that, the Prophet (ﷺ) showed anger until it was visible on his face, and then he said:"</li>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "By Allah! Truly the most God-fearing among you and the one who knows Allah best is myself!"</li>
</ul>`,
    summaryMessage: "Deen-e-Islam aasaani aur aitedal (moderation) ka deen hai. Hamesha chalne wala thoda amal, us sakht amal se behtar hai jo insaan kuch din karke thak jaye aur chhod de.",
    summaryMessageEnglish: "Islam promotes moderation and sustainability in worship. Consistent, manageable righteous acts are far more beloved to Allah than extreme, short-lived zeal."
  },

  21: {
    narrator: "Riwayat hai: Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne Qayamat ke din shafa'at aur jaza-o-saza ka ahem manzar bayaan karte hue farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Jannat wale Jannat mein dakhil ho jayenge aur Jahannam wale Jahannam mein dakhil ho jayenge."</li>
  <li><strong>Phir Allah Ta'ala farmayega:</strong> "Har us shakhs ko Jahannam ki aag se nikaal lo jiske dil mein raai ke daane ke barabar (mustard seed weight) bhi imaan ho!"</li>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Chunanche woh log aag se is haal mein nikale jayenge ke woh jal kar bilkul kaale koyle ki tarah ho chuke honge. Phir unhe 'Nahr-ul-Hayat' (Life-giving River / Zindagi ki Nehar) mein daala jayega, toh woh is tarah taaza aur haseen roop mein nikal aayenge jaise sailaab ke kooday-karkat ke kinare sabza (fresh plant seed) tezi se ugaata hai."</li>
  <li><strong>Aapne farmaya:</strong> "Kya tumne nahi dekha ke woh sabza kaisa zard (golden-yellow) aur khush-numa nikalta hai?"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) described the Day of Judgment:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "When the people of Paradise have entered Paradise, and the people of the Fire have entered the Fire, Allah will say:"</li>
  <li><strong>Allah will command:</strong> "'Take out of the Fire whoever had in his heart even a mustard seed's weight of faith!'"</li>
  <li><strong>The Prophet (ﷺ) continued:</strong> "So they will be brought out of it burnt and blackened like charcoal, and they will be cast into the River of Life (Nahr-ul-Hayat). They will sprout afresh just as a seedling sprouts by the bank of a flowing stream."</li>
  <li><strong>He added:</strong> "Have you not noticed how it comes out yellow and pleasantly flourishing?"</li>
</ul>`,
    summaryMessage: "Allah ki rehmat bohot azeem hai. Jiske dil mein zarra barabar bhi sachcha Imaan aur Tawheed hogi, Allah use aakhir-kaar Jahannam ke azaab se nikaal kar Jannat ki roohani zindagi ata farmayega.",
    summaryMessageEnglish: "Allah's mercy is boundless: even the slightest grain of genuine monotheistic faith will ultimately rescue a soul from eternal punishment."
  },

  22: {
    narrator: "Riwayat hai: Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishText: `<p>Allah ke Rasool (ﷺ) ne apna ek roohani khwab bayaan karte hue farmaya:</p>
<ul>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Maine neend mein dekha ke log mere saamne pesh kiye ja rahe hain aur unhone kurte (shirts) pehan rakhe hain. Kisi ka kurta seene tak hai aur kisi ka usse bhi chhota hai."</li>
  <li><strong>Aapne aage farmaya:</strong> "Phir mere saamne 'Umar bin Al-Khattab (رضي الله عنه) ko pesh kiya gaya, aur unka kurta itna lamba tha ke woh zameen par use kheench rahe the (dragging behind him)."</li>
  <li><strong>Sahaba ne pucha:</strong> "Aye Allah ke Rasool (ﷺ)! Aapne is khwab ki kya taabeer (interpretation) nikali?"</li>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Is kurta ka matlab 'Deen' (Imaan aur Taqwa) hai!"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) recounted a vision:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "While I was asleep, I saw people presented before me wearing shirts. Some of them had shirts reaching only up to their chests, and some shorter than that."</li>
  <li><strong>He continued:</strong> "'Umar bin Al-Khattab was presented before me wearing a shirt dragging on the ground behind him."</li>
  <li><strong>The companions asked:</strong> "How did you interpret it, O Allah's Messenger?"</li>
  <li><strong>He replied:</strong> "It symbolizes religious commitment (the Deen)!"</li>
</ul>`,
    summaryMessage: "Insaan ka deen aur imaan ek libaas ki tarah hai jo uski rooh ko dhanpta hai. Hazrat Umar (رضي الله عنه) ka lamba kurta unke azeem taqwa aur be-misaal deendari ki alamat tha.",
    summaryMessageEnglish: "Religious knowledge and devotion serve as a spiritual garment; Hazrat 'Umar's dragging garment signified his peerless righteousness and justice."
  },

  23: {
    narrator: "Riwayat hai: 'Abdullah bin 'Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated 'Abdullah bin 'Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Ibn 'Umar (رضي الله عنهما) riwayat karte hain:</p>
<ul>
  <li><strong>Waqia:</strong> "Allah ke Rasool (ﷺ) ek Ansaari sahabi ke paas se guzre jo apne bhai ko zyada haya (modesty / sharm) karne par samjha rahe the (ke zyada sharm mat karo)."</li>
  <li><strong>Allah ke Rasool (ﷺ) ne unse farmaya:</strong> "Use uske haal par chhod do! Kyunki Haya (sharm-o-haya / modesty) Imaan hi ka ek hissa hai."</li>
</ul>`,
    englishText: `<p>Narrated 'Abdullah bin 'Umar:</p>
<ul>
  <li><strong>Incident:</strong> "Allah's Messenger (ﷺ) passed by a man of the Ansar who was admonishing his brother regarding modesty (urging him not to be so shy)."</li>
  <li><strong>Allah's Messenger (ﷺ) said to him:</strong> "Leave him alone, for verily modesty (Haya) is a part of faith!"</li>
</ul>`,
    summaryMessage: "Haya aur sharm insaan ki kamzori nahi balki Imaan ki taaqat hai. Yahi woh khoobi hai jo insaan ko bad-tehzeebi, gaali-galoch aur be-hayaai se rokti hai.",
    summaryMessageEnglish: "Modesty and moral sensitivity are signs of spiritual strength, not weakness, safeguarding the soul from shamelessness and degradation."
  },

  24: {
    narrator: "Riwayat hai: Al-Ahnaf bin Qais (رضي الله عنه) se:",
    narratorEnglish: "Narrated Al-Ahnaf bin Qais (may Allah be pleased with him):",
    hinglishText: `<p>Al-Ahnaf bin Qais bayaan karte hain:</p>
<ul>
  <li><strong>Al-Ahnaf ne kaha:</strong> "Main (Jang-e-Jamal ke dauran) Hazrat 'Ali ki madad ke liye ja raha tha, toh raaste mein mujhe Abu Bakrah (رضي الله عنه) mile. Unhone pucha: 'Kahan ja rahe ho?' Maine kaha: 'Main is shakhs (Hazrat 'Ali) ki madad ke liye ja raha hoon.' Unhone farmaya: 'Wapas laut jao, kyunki maine Allah ke Rasool (ﷺ) ko farmaate hue suna hai:'"</li>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Jab do musalman apni talwarein lekar ek doosre ke aamne-saamne aate hain (ladne ke liye), toh qaatil (killer) aur maqtool (the killed) dono Jahannam mein hain!"</li>
  <li><strong>Maine (Abu Bakrah ne) pucha:</strong> "Aye Allah ke Rasool (ﷺ)! Qaatil ka Jahannami hona toh samajh aata hai, lekin maqtool (jo maara gaya) uska kya qusoor hai ke woh bhi Jahannam mein jaye?"</li>
  <li><strong>Nabi (ﷺ) ne jawaab diya:</strong> "Kyunki woh bhi apne saathi ko qatl karne ka poora iraada rakhta tha (his intention was equally murderous)!"</li>
</ul>`,
    englishText: `<p>Al-Ahnaf bin Qais narrated:</p>
<ul>
  <li><strong>Al-Ahnaf said:</strong> "I went out to support this man ('Ali), but Abu Bakrah met me and asked: 'Where are you heading?' I replied: 'To help this man.' He told me: 'Go back, for I heard Allah's Messenger (ﷺ) say:'"</li>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "'When two Muslims confront each other with their swords, both the killer and the killed are in the Fire!'"</li>
  <li><strong>I said:</strong> "'O Messenger of Allah! It is clear for the killer, but why the killed?'"</li>
  <li><strong>He replied:</strong> "'Because he too was eagerly intent on killing his companion!'"</li>
</ul>`,
    summaryMessage: "Allah ke yahan aamaal ka daromadar insaan ki niyat aur iraade par hota hai. Aapas mein khoon-rezi aur jhagde se hamesha parhez karna chahiye.",
    summaryMessageEnglish: "Accountability with Allah centers on inner resolve: intending violence against another believer carries severe moral culpability."
  },

  25: {
    narrator: "Riwayat hai: 'Abdullah bin 'Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated 'Abdullah bin 'Umar (may Allah be pleased with both of them):",
    hinglishText: `<p>Allah ke Rasool (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Mujhe hukum diya gaya hai ke main logon se us waqt tak muqabla karun jab tak woh is baat ki gawahi na dein ke Allah ke siwa koi mabood nahi aur Muhammad (ﷺ) Allah ke Rasool hain, aur woh Namaz qaayam karein aur Zakat ada karein."</li>
  <li><strong>Aapne farmaya:</strong> "Jab woh yeh farz ada kar lein, toh unhone mujhse apni jaano aur apne maalon ko mehfooz kar liya — siwaye Islam ke haq (legal punishment) ke, aur unka aakhri hisaab Allah ke hawaale hai."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "I have been commanded to strive against the people until they testify that there is no true god but Allah and that Muhammad is Allah's Messenger, establish the prayer, and pay the Zakat."</li>
  <li><strong>He added:</strong> "If they perform that, then their lives and property are inviolable and safeguarded from me, except for the rights of Islam; and their ultimate reckoning rests with Allah."</li>
</ul>`,
    summaryMessage: "Tawheed ki gawahi, Namaz aur Zakat Islam ke ahem sutoon hain jo ek musalman ki jaan, maal aur aabroo ko hamesha ke liye mehfooz bana dete hain.",
    summaryMessageEnglish: "Professing faith, performing regular prayer, and fulfilling charity grant absolute sanctity to a person's life, property, and honor in society."
  },

  26: {
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Allah ke Rasool (ﷺ) se sawaal kiya gaya:</p>
<ul>
  <li><strong>Sahaba ne pucha:</strong> "Kaunsa amal sabse zyada afzal aur behtareen hai?"</li>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Allah aur Uske Rasool par saccha imaan rakhna."</li>
  <li><strong>Pucha gaya:</strong> "Uske baad kaunsa amal afzal hai?"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Allah ke raaste mein Jihad (struggle for justice) karna."</li>
  <li><strong>Phir pucha gaya:</strong> "Uske baad kaunsa?"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Hajj Mabrur (maqbool aur paak Hajj jisme koi gunaah na ho)."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) was asked:</p>
<ul>
  <li><strong>The companions inquired:</strong> "Which deed is the best?"</li>
  <li><strong>Allah's Messenger (ﷺ) replied:</strong> "Faith in Allah and His Messenger."</li>
  <li><strong>He was asked:</strong> "What is next?"</li>
  <li><strong>He replied:</strong> "To participate in Jihad in the Cause of Allah."</li>
  <li><strong>He was asked again:</strong> "What is next?"</li>
  <li><strong>He replied:</strong> "Hajj Mabrur (an accepted pilgrimage free from sin)."</li>
</ul>`,
    summaryMessage: "Imaan tamaam nek kaamon ki rooh hai. Imaan ke baad Allah ki raah mein jaani-maali koshish aur be-riya Hajj sabse azeem darja rakhte hain.",
    summaryMessageEnglish: "Faith is the bedrock of all accepted deeds, succeeded in excellence by striving selflessly for truth and performing a sincere, uncorrupted pilgrimage."
  },

  27: {
    narrator: "Riwayat hai: Sa'd bin Abi Waqqas (رضي الله عنه) se:",
    narratorEnglish: "Narrated Sa'd bin Abi Waqqas (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) riwayat karte hain:</p>
<ul>
  <li><strong>Waqia:</strong> "Allah ke Rasool (ﷺ) ne Sahaba ki ek jamaat ko kuch maal ata farmaya, jabke main wahan baitha hua tha. Aapne unme se ek shakhs ko chhod diya jo mere nazdeek un sab mein sabse zyada pasandeeda aur nek tha."</li>
  <li><strong>Maine arz kiya:</strong> "Aye Allah ke Rasool (ﷺ)! Aapne fulaan shakhs ko kyun chhod diya? Khuda ki qasam, main use saccha momin samajhta hoon."</li>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Ya sirf Musalman? (Imaan dil ka maamla hai, zaahiri tor par woh musalman hai)."</li>
  <li><strong>Sa'd ne aage bataya:</strong> "Maine thodi der sabr kiya, phir jo ilm mujhe uski bhalai ke baare mein tha uski wajah se maine dobara wahi sawaal dohraya. Nabi (ﷺ) ne dobara wahi farmaya: 'Ya musalman?'"</li>
  <li><strong>Phir Nabi (ﷺ) ne uski asal wajah bayaan karte hue farmaya:</strong> "Aye Sa'd! Main baaz logon ko maal deta hoon, halaanke doosra shakhs mujhe usse zyada azeez hota hai — sirf is darr se ke kahin unka imaan kamzor na ho aur woh aag mein ulte munh na gir jayein (isliye unki dil-joi ke liye deta hoon)!"</li>
</ul>`,
    englishText: `<p>Narrated Sa'd bin Abi Waqqas:</p>
<ul>
  <li><strong>Incident:</strong> "Allah's Messenger (ﷺ) distributed gifts among a group while I was sitting there. He omitted one man whom I considered the best among them."</li>
  <li><strong>I said:</strong> "O Messenger of Allah! Why did you leave out so-and-so? By Allah, I consider him a true believer."</li>
  <li><strong>The Prophet (ﷺ) corrected:</strong> "Or merely a Muslim?"</li>
  <li><strong>Sa'd said:</strong> "I remained quiet for a while, but knowing his piety, I repeated my remark. The Prophet again replied: 'Or merely a Muslim?'"</li>
  <li><strong>Then the Prophet (ﷺ) explained:</strong> "O Sa'd! I give to a person while another is dearer to me, solely out of fear that Allah might cast him into the Fire if his weak faith falters!"</li>
</ul>`,
    summaryMessage: "Hukumat aur qiyadat ka farz hai ke kamzor dil logon ki dil-joi kare taake woh raah-e-haq par qaayam rahein, jabke pukhta imaan wale ajar ke liye dunya ke maal ke mohtaaj nahi hote.",
    summaryMessageEnglish: "Wise leadership often comforts the spiritually vulnerable through material support to protect them from apostasy, whereas firm believers seek only divine reward."
  },

  28: {
    narrator: "Riwayat hai: 'Abdullah bin 'Amr (رضي الله عنهما) se:",
    narratorEnglish: "Narrated 'Abdullah bin 'Amr (may Allah be pleased with both of them):",
    hinglishText: `<p>Ek aadmi ne Allah ke Rasool (ﷺ) se pucha:</p>
<ul>
  <li><strong>Sawaal:</strong> "Islam ka kaunsa amal sabse zyada behtar hai?"</li>
  <li><strong>Allah ke Rasool (ﷺ) ne farmaya:</strong> "Yeh ke tum ghareebon aur zaroorat-mandon ko khana khilao, aur har shakhs ko salaam karo — chahe tum use jaante ho ya na jaante ho."</li>
</ul>`,
    englishText: `<p>A man asked the Prophet (ﷺ):</p>
<ul>
  <li><strong>Question:</strong> "Which practice in Islam is the best?"</li>
  <li><strong>Allah's Messenger (ﷺ) replied:</strong> "To feed the hungry, and to extend greetings of peace (Salam) to those you know and those you do not know."</li>
</ul>`,
    summaryMessage: "Aam logon ko khana khilana aur har ek ko salaam kehna dilon se ghamand aur nafrat ko door karta hai aur aapas mein bhaichara qaayam karta hai.",
    summaryMessageEnglish: "Feeding the needy and extending peaceful greetings to all people fosters profound societal empathy and removes arrogance."
  },

  29: {
    narrator: "Riwayat hai: Ibn 'Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Ibn 'Abbas (may Allah be pleased with both of them):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne suraj grahan (solar eclipse) ke mauqe par khutba dete hue farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Mujhe Jahannam ki aag dikhayi gayi, aur maine wahan auraton ki aksariyat dekhi jo kufr karti hain."</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Kya woh Allah ke saath kufr (disbelief in Allah) karti hain?"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Nahi, balki woh apne shohar ki na-shukri (kufran-e-aasheer / ungratefulness to husband) karti hain aur ehsaan ko bhool jaati hain!"</li>
  <li><strong>Aapne farmaya:</strong> "Agar tum unme se kisi ke saath saari zindagi bhalai aur ehsaan karte raho, phir agar woh tumhari taraf se koi aisi baat dekh le jo use pasand na ho, toh fauran keh uthti hai: 'Maine tumse kabhi koi bhalai dekhi hi nahi!'"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said during an eclipse sermon:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "I was shown the Hellfire, and I saw that the majority of its inhabitants were women who were ungrateful."</li>
  <li><strong>The companions asked:</strong> "Did they disbelieve in Allah?"</li>
  <li><strong>He replied:</strong> "They were ungrateful to their husbands and ungrateful for favors done to them!"</li>
  <li><strong>He added:</strong> "If you treat one of them with kindness throughout a lifetime, and then she sees something from you displeasing to her, she exclaims: 'I have never seen any good from you!'"</li>
</ul>`,
    summaryMessage: "Aapas ke rishton mein na-shukri aur ehsaan-faraamoshi bohot bada gunaah hai. Insaan ko hamesha doosron ki bhalai aur ehsaan ka aiteeraf karna chahiye.",
    summaryMessageEnglish: "Ingratitude and denying benevolence destroy relationships and spiritual standing; cultivating constant thankfulness is vital to faith."
  },

  30: {
    narrator: "Riwayat hai: Al-Ma'rur bin Suwaid (رضي الله عنه) se:",
    narratorEnglish: "Narrated Al-Ma'rur bin Suwaid (may Allah be pleased with him):",
    hinglishText: `<p>Al-Ma'rur bayaan karte hain:</p>
<ul>
  <li><strong>Waqia:</strong> "Maine Rabadha ke maqaam par Hazrat Abu Dharr Al-Ghifari (رضي الله عنه) ko dekha. Unhone ek joda (chadar-kurta) pehan rakha tha aur unke ghulaam ne bhi bilkul waisa hi joda pehan rakha tha. Humne iski wajah puchi toh Abu Dharr ne farmaya:"</li>
  <li><strong>Abu Dharr (رضي الله عنه) ne bataya:</strong> "Zamana-e-Nabi (ﷺ) mein maine ek shakhs (Hazrat Bilal) ko bura bhala kaha aur unki maa ki wajah se unhe taana diya (gori/kaali nasal ka taana). Is par Nabi (ﷺ) ne mujhse farmaya:"</li>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Aye Abu Dharr! Kya tumne uski maa ka taana diya? Tum ek aise shakhs ho jisme abhi bhi jahiliyat ki aadat baaqi hai!"</li>
  <li><strong>Nabi (ﷺ) ne aage farmaya:</strong> "Yeh ghulaam aur khadim tumhare bhai hain jinhein Allah ne tumhare ma-tehat (under your authority) kiya hai. Toh jiska koi bhai uske ma-tehat ho, use chahiye ke jo khud khaye wahi use khilaye, aur jo khud pehne wahi use pehnaye. Aur un par itna bojh na daalo jo unki taaqat se bahar ho, aur agar koi bhaari kaam do toh khud unki madad karo!"</li>
</ul>`,
    englishText: `<p>Narrated Al-Ma'rur:</p>
<ul>
  <li><strong>Incident:</strong> "I saw Abu Dharr at Ar-Rabadha wearing a garment while his slave was dressed in an identical garment. We asked him the reason, and he said:"</li>
  <li><strong>Abu Dharr recounted:</strong> "In the time of the Prophet (ﷺ), I verbally abused a man and reproached him concerning his mother's ethnicity. The Prophet (ﷺ) said to me:"</li>
  <li><strong>The Prophet (ﷺ) said:</strong> "'O Abu Dharr! Did you insult him regarding his mother? You are a man with remnants of pre-Islamic ignorance (Jahiliyyah) in you!'"</li>
  <li><strong>He continued:</strong> "'Your subordinates and workers are your brothers whom Allah has placed under your care. Whoever has a brother under his care should feed him from what he eats and clothe him with what he wears, and never overburden him beyond his capacity; and if you assign him a hard task, help him with it!'"</li>
</ul>`,
    summaryMessage: "Islam mein kisi bhi nasal, rang ya jaat-paat ki buniyaad par doosron ko neecha dikhana jahiliyat hai. Apne ma-tehat mulazimon aur ghareebon ke saath insaani barabari aur izzat ka sulook karna Imaan ki ahem shart hai.",
    summaryMessageEnglish: "Islam eradicates racial and social elitism. Treating employees, workers, and subordinates with dignity, equal sustenance, and kindness is an imperative of faith."
  }
};

console.log("Ready to generate comprehensive curated hadiths for Book 2...");

