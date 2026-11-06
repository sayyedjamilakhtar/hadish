// scripts/build-complete-book-41.mjs
// Book 41: Agriculture (كتاب المزارعة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-41.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book41Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne kheti-baari aur darakht lagane ki fazilat bayan farmai:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo musalman bhi koi poda lagata hai ya fasal bota hai, phir usme se koi parinda, insaan ya janwar kuch khata hai, to wo us shakhs ke liye azeem sadqah ban jata hai."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) stated regarding the spiritual rewards of planting and agriculture:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "There is no Muslim who plants a tree or sows seeds, and then a bird, a human being, or an animal eats from it, except that it is counted for him as a continuing act of charity (Sadaqah)."</li>
</ul>`,
    summaryMessage: "Poday lagana aur zameen aabad karna sadqah-e-jariya hai; makhlooq ka isse faida uthana ajar ka baais banta hai.",
    summaryMessageEnglish: "Cultivating flora and crops is a perpetual charity; any creature that benefits from it yields ongoing divine rewards for the planter."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abu Umamah Al-Bahili (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Abu Umamah Al-Bahili (رضي الله عنه) ne kheti-baari ke aalaat (hal waghera) dekhe to farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ka farman:</strong> "Maine Nabi Kareem (ﷺ) ko farmate hue suna hai: 'Yeh aalaat jis qaum ke ghar me dakhil ho jayein (aur wo jihaad aur aala maqasid chhod kar sirf inhi me masroof ho jayein), to Allah Ta'ala usme zillat dakhil farma deta hai.'"</li>
</ul>`,
    englishText: `<p>Abu Umamah Al-Bahili (رضي الله عنه) noticed some agricultural implements (such as ploughshares) and remarked:</p>
<ul>
  <li><strong>Prophetic warning:</strong> "I heard the Prophet (ﷺ) say: 'These tools do not enter the homes of a people (such that they become wholly engrossed in worldly farming while abandoning noble defense and Jihaad) except that Allah causes humiliation to enter therein.'"</li>
</ul>`,
    summaryMessage: "Dunyawe mashaghal me is qadar magan ho jana ke deen, aakhirat aur difa-e-ummat se ghaflat ho jaye, qaumon ke zawal ka baais banta hai.",
    summaryMessageEnglish: "Excessive worldly preoccupation that crowds out religious duties and noble communal preparedness leads to social decline."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne bila-zaroorat kutta paalne ke nuqsanat bayan farmaye:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo shakhs kutta paale, uske nek aamaal ke ajar me se rozana ek Qeeraat (pahad barabar sawab) kam kar diya jata hai; siwaye us kutte ke jo kheti ki nigehbani ya maweshiyon ki hifazat ke liye rakha gaya ho."</li>
  <li><strong>Mazeed wazahat:</strong> "Ek doosri riwayat me shikar ke kutte ki bhi ijazat aayi hai."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) stated concerning keeping dogs without necessity:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Whoever keeps a dog loses one Qirat of the reward of his righteous deeds daily, unless it is a dog kept specifically for guarding crops or herding livestock."</li>
  <li><strong>Additional exception:</strong> "In another narration, hunting dogs were also granted exemption."</li>
</ul>`,
    summaryMessage: "Bila-zaroorat shauqia kutta paalna sawab me kami ka baais hai, jabki kheti, maweshi aur shikar ke liye paalna jaiz hai.",
    summaryMessageEnglish: "Retaining dogs unnecessarily deducts daily spiritual merits, whereas keeping them for farm security, herding, or hunting is permitted."
  },
  {
    id: 4,
    narrator: "Riwayat hai: As-Sa'ib bin Yazid (رضي الله عنه) se, Abu Sufyan bin Abu Zuhair (رضي الله عنه) se:",
    hinglishText: `<p>Azd Shanu'ah qabeele ke Sahabi Abu Sufyan bin Abu Zuhair (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Hifazat ke kutton ka bayan:</strong> "Maine Rasoolullah (ﷺ) ko farmate hue suna: 'Jo shakhs aisa kutta paale jo na kheti ki hifazat ke liye ho aur na maweshiyon ke liye, to uske sawab me se har roz ek Qeeraat kam hota rehta hai.' As-Sa'ib ne daryaft kiya: 'Kya aapne yeh khud Rasoolullah se suna?' Unhone farmaya: 'Haan! Is masjid (Masjid-e-Nabawi) ke Rab ki qasam!'"</li>
</ul>`,
    englishText: `<p>Abu Sufyan bin Abu Zuhair (رضي الله عنه) of the Azd Shanu'ah tribe testified:</p>
<ul>
  <li><strong>The sanction regarding working dogs:</strong> "I heard Allah's Messenger (ﷺ) saying: 'If someone keeps a dog that is neither intended for guarding agriculture nor herding livestock, one Qirat is deducted daily from his righteous reward.' As-Sa'ib asked: 'Did you hear this directly from the Prophet?' He swore: 'Yes, by the Lord of this holy Mosque!'"</li>
</ul>`,
    summaryMessage: "Sahaba-e-Karam Hadees-e-Rasool ki riwayat me nihayat mohtat the aur qasam kha kar tasdeeq farmate the.",
    summaryMessageEnglish: "The Prophet's companions exercised extreme precision in transmitting hadiths, reverently swearing by Allah when verifying declarations."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne ek hairat-angez waqia bayan farmaya:</p>
<ul>
  <li><strong>Gaaye ki guftagu:</strong> "Ek shakhs ek gaaye par sawar ho kar use haank raha tha, to gaaye ne uski taraf rukh kar ke kaha: 'Main sawari ke liye nahi paida ki gayi, main to kheti me hal chalane ke liye paida ki gayi hoon!' Logon ne ta'ajjub se kaha: 'Subhanallah! Gaaye baat karti hai?!' Is par Nabi Kareem (ﷺ) ne farmaya: 'Main, Abu Bakr aur Umar is par imaan rakhte hain (halanki Abu Bakr aur Umar wahan majlis me maujood na the).'"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) narrated an extraordinary occurrence:</p>
<ul>
  <li><strong>The speaking bovine:</strong> "While a man was riding a cow, striking it, it turned to him and spoke: 'I was not created for this riding; I was created for ploughing the soil!' The astonished people exclaimed: 'Subhanallah! A cow speaks?!' The Prophet (ﷺ) proclaimed: 'Verily, I, Abu Bakr, and 'Umar firmly believe in this (even though Abu Bakr and 'Umar were absent from the gathering).'"</li>
</ul>`,
    summaryMessage: "Janwaron se unki fitrat ke mutabiq kaam lena chahiye; aur Hazrat Abu Bakr-o-Umar ka imaan sabse aala aur kamil tha.",
    summaryMessageEnglish: "Animals should be utilized according to their created purpose; the prophetic testimony highlighted the profound faith of Abu Bakr and 'Umar."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ansaar-e-Madinah ne Nabi Kareem (ﷺ) se azeem eesaar ki peshkash ki:</p>
<ul>
  <li><strong>Khajoor ke baaghaat ki peshkash:</strong> "Ansaar ne arz kiya: 'Ya Rasoolullah! Hamare aur hamare Muhajir bhaiyon ke darmiyan khajoor ke baaghaat aadhay aadhay taqseem farma dijiye.' Aap (ﷺ) ne farmaya: 'Nahi (aisa na karo).' Tab Ansaar ne Muhajireen se kaha: 'Aap log hamari kheti aur drakhton ki dekhbhaal aur mehnat me hamara haath batayein, aur hum phal me aapko barabar ka shareek banate hain.' Muhajireen ne kaha: 'Humne suna aur itaat ki.'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported regarding the monumental generosity of the Ansar of Medina:</p>
<ul>
  <li><strong>Sharing date groves:</strong> "The Ansar petitioned the Prophet (ﷺ): 'Divide our date-palm groves equally between us and our Emigrant brethren.' He (ﷺ) replied: 'No.' Thereupon the Ansar proposed to the Emigrants: 'Spare us the manual labor of watering and tending the groves, and we will share the fruit yields equally with you.' The Emigrants accepted gladly: 'We hear and obey.'"</li>
</ul>`,
    summaryMessage: "Batai aur hisse-daari (Muzara'ah/Musaqah) aapas ki hamdardi aur maashi ta'awun ka nihayat mufeed tareeqah hai.",
    summaryMessageEnglish: "Crop-sharing and orchard maintenance contracts foster communal solidarity and equitable economic cooperation."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Ghazwa-e-Bani Nadir ke waqt dushman ki ghaas-baans aur drakhton ke mutalliq:</p>
<ul>
  <li><strong>Buwairah ke drakht:</strong> "Nabi Kareem (ﷺ) ne Buwairah ke maqam par Bani Nadir ke khajoor ke drakhton ko jalane aur kaatne ka hukm farmaya (taake dushman ki panah-gah khatam ho). Is par Hazrat Hassan bin Thabit ne ashaar padhe the."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Cutting trees at Buwairah:</strong> "The Prophet (ﷺ) ordered the date palms of the hostile tribe of Banu An-Nadir to be burned and cut down at a location known as Al-Buwairah to break their fortified resistance."</li>
</ul>`,
    summaryMessage: "Jang ke dauran agar dushman ki kashi-kashi aur hila-baazi ko todne ke liye drakht kaatna ya jalana zaroori ho to yeh jaiz hai.",
    summaryMessageEnglish: "Tactical military necessity permitting the clearing of enemy foliage to overcome treasonous fortifications is legally recognized."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Rafi' bin Khadij (رضي الله عنه) se:",
    hinglishText: `<p>Madinah Munawwarah me kheti-baari ki purani galat rasm ke mutalliq:</p>
<ul>
  <li><strong>Makhsoos tukde par batai ki mumanat:</strong> "Hum ehle Madinah me sabse zyada kheti karne wale the. Hum zameen is shart par batai par dete the ke zameen ke falaan makhsoos hisse ki paidaawar zameen ke maalik ki hogi aur baaqi kheti-har ki. Kabhi us hisse me aafat aa jaati aur baaqi bach jaata, aur kabhi ulta hota. Chunanche Nabi Kareem (ﷺ) ne is tarah ki shart wali batai se mana farmaya."</li>
</ul>`,
    englishText: `<p>Rafi' bin Khadij (رضي الله عنه) reported regarding pre-Islamic agricultural contracts in Medina:</p>
<ul>
  <li><strong>Banning specific parcel reservations:</strong> "We farmed land extensively in Medina. We used to lease fields stipulating that the harvest of one designated parcel would belong exclusively to the landlord and the remainder to the tenant. Frequently, that designated parcel failed while the rest thrived, or vice versa, causing strife. Consequently, the Prophet (ﷺ) forbade this inequitable practice."</li>
</ul>`,
    summaryMessage: "Batai par kheti dete waqt kisi makhsoos hisse ya kyari ki shart lagana mamnoo hai; poori fasal ka fi-sadi (percentage) hissa tay hona chahiye.",
    summaryMessageEnglish: "Stipulating yield from an isolated physical section of a field is prohibited; crop-sharing must be based on a fixed proportional share of total output."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Khaibar ki zameen par batai ka ahed aur Azwaj-e-Mutahharat ka hissa:</p>
<ul>
  <li><strong>Muzara'at ka muahida:</strong> "Nabi Kareem (ﷺ) ne Khaibar ke logon se is shart par muahida farmaya ke wo zameen me mehnat karenge aur wahan ke phal aur fasal ka aadha hissa unka hoga. Nabi Kareem (ﷺ) apni azwaj-e-mutahharat ko har saal sau (100) wasaq anaaj ata farmate the (assi wasaq khajoor aur bees wasaq jau)."</li>
  <li><strong>Hazrat Umar ka ikhtiyar:</strong> "Jab Hazrat Umar khalifah bane to unhone azwaj-e-mutahharat ko ikhtiyar diya ke chahein to zameen aur paani ka hissa le lein ya wasaq lete rahein. Baaz ne zameen li aur baaz ne wasaq; Hazrat Aisha (رضي الله عنها) ne zameen ka hissa chun liya."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>The Khaibar agrarian treaty:</strong> "The Prophet (ﷺ) contracted with the inhabitants of Khaibar to cultivate the land on the basis that half of all yields of fruit and harvest would belong to them. From this revenue, the Prophet allocated one hundred Wasqs annually to his wives (eighty Wasqs of dates and twenty of barley)."</li>
  <li><strong>'Umar's allocation choice:</strong> "During his caliphate, 'Umar gave the Mothers of the Believers the choice of either owning designated plots of land and water or continuing their fixed Wasq yields. Some chose land while others chose produce; 'Aisha opted for direct land ownership."</li>
</ul>`,
    summaryMessage: "Aadhi paidaawar par zameen kheti ke liye dena bil-ittefaq jaiz hai, aur shar'i ahed ko khulafa ne bhi baqadastgi se qayam rakha.",
    summaryMessageEnglish: "Sharecropping based on a uniform percentage (such as half) is thoroughly authenticated and respected across caliphal administrations."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Khaibar ki zameen ke silsile me:</p>
<ul>
  <li><strong>Nisf paidaawar par batai:</strong> "Nabi Kareem (ﷺ) ne Khaibar walon se muamla tay farmaya ke wo zameen me kheti karenge aur uski paidaawar aur phal ka aadha hissa unhe milega."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) narrated:</p>
<ul>
  <li><strong>Fifty-percent yield sharing:</strong> "The Prophet (ﷺ) entered into a contract with the people of Khaibar that they should retain half of all vegetation and dates yielded from the land they cultivated."</li>
</ul>`,
    summaryMessage: "Muzara'at (share-cropping) me paidaawar ka feesad muqarrar karna jaiz tijarat ka hissa hai.",
    summaryMessageEnglish: "Contracting agrarian labor in exchange for a specified percentage of total harvest is fully valid under Islamic law."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Amr bin Dinar (رحمه الله) se, Tawus (رحمه الله) se, Hazrat Ibn Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Hazrat Tawus (رحمه الله) aur Mukhabarah (batai) ke mutalliq guftagu:</p>
<ul>
  <li><strong>Tawus ka bayaan:</strong> "Maine Tawus se kaha: 'Kaash aap Mukhabarah (batai par kheti karwana) chhod dete, kyunki log kehte hain ke Nabi (ﷺ) ne isse mana farmaya hai.' Tawus ne farmaya: 'Aye Amr! Main to kisanon ko zameen dekar unki imdad karta hoon. Sabse bade aalim Hazrat Ibn Abbas ne mujhe bataya ke Nabi (ﷺ) ne ise qatai haraam nahi kiya tha, balke farmaya tha: Kisi shakhs ka apne bhai ko muft zameen kheti ke liye dena usse behtar hai ke wo uspar muqarrar kiraya wasool kare.'"</li>
</ul>`,
    englishText: `<p>'Amr bin Dinar reported that he discussed Mukhabarah (crop-sharing) with Tawus:</p>
<ul>
  <li><strong>Tawus's exposition:</strong> "I suggested to Tawus: 'I wish you would abandon Mukhabarah, for some people claim the Prophet prohibited it.' Tawus replied: 'O 'Amr, I grant farmers land to empower them. The most knowledgeable scholar, Ibn 'Abbas, informed me that the Prophet did not declare it forbidden, but rather exhorted: It is more virtuous for a man to lend agricultural land gratis to his Muslim brother than to charge him a fixed fee.'"</li>
</ul>`,
    summaryMessage: "Bhai-chare aur ehsan ke tehat bila-kiraya zameen dena aala fazilat hai, jabki hisse-daari par dena bhi bila-shubha jaiz hai.",
    summaryMessageEnglish: "Lending arable acreage gratis to a fellow believer represents supreme altruism, while sharecropping remains legally permissible."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Khaibar ki zameen aur kheti ke mutalliq riwayat:</p>
<ul>
  <li><strong>Khaibar ka ahed:</strong> "Rasoolullah (ﷺ) ne Khaibar ki zameen wahan ke Yahood ko is shart par saupi ke wo isme mehnat aur kheti-baari karenge aur pedawaar ka aadha hissa unhe diya jayega."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>The Khaibar agricultural covenant:</strong> "Allah's Messenger (ﷺ) handed over the land of Khaibar to its Jewish farmers on the condition that they work and cultivate it, and receive half of whatever yield it produced."</li>
</ul>`,
    summaryMessage: "Ghair-muslim rehaishiyon ke sath maashi aur zaraati muahide karna Islami tareekh ka mashhoor hissa hai.",
    summaryMessageEnglish: "Entering into mutually advantageous agricultural partnerships with non-Muslim subjects is well established in the Sunnah."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Rafi' bin Khadij (رضي الله عنه) se:",
    hinglishText: `<p>Madinah me zameen kiraye par lene ki ghalat sharton ki mumanat:</p>
<ul>
  <li><strong>Jhagdhe ka sabab:</strong> "Hum Madinah me sabse zyada kheti karte the. Hum zameen is tarah kiraye par lete the ke maalik se kehte: 'Is hisse ki fasal hamari hogi aur us hisse ki fasal tumhari.' Hota yeh tha ke ek hisse me khoob fasal hoti aur doosra sookh jata. Is wajah se jhagde paida hote the, isliye Nabi Kareem (ﷺ) ne is tareeqe se mana farmaya."</li>
</ul>`,
    englishText: `<p>Rafi' bin Khadij (رضي الله عنه) reported:</p>
<ul>
  <li><strong>The source of dispute:</strong> "We were the biggest agriculturalists in Medina. We would lease land stating to the landowner: 'The yield of this plot belongs to us and that plot to you.' Often one plot flourished while the other perished entirely. Due to resulting disputes, the Prophet (ﷺ) strictly prohibited this unequal partitioning."</li>
</ul>`,
    summaryMessage: "Jahan nuqsan aur gharar (uncertainty) ka khatra ho wahan aisi shartein lagana mana hai jo fasad aur ranjish ka baais banein.",
    summaryMessageEnglish: "Agricultural contracts harboring ambiguous risk and speculative partition of field sections are forbidden to prevent grievance."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Teen afraad ghaar me band ho gaye to unhone apne aamaal ka waseela diya:</p>
<ul>
  <li><strong>Zira'at aur mehnatkash ki ujrat:</strong> "Teesre shakhs ne arz kiya: 'Aye Allah! Maine chawal ke ek faraq (paimane) ke badle ek mazdoor rakha tha. Jab usne kaam pura kiya to usne apni ujrat maangi. Maine pesh ki magar usne lene se inkar kar diya aur naraz ho kar chala gaya. Maine uske chawal ko kheti me boya aur usse fasal ugate ugate itna nafa hua ke maine bohot se gaaye-bail aur unke charwahe khareed liye. Barson baad wo aaya aur kehne laga: Allah se daro aur mera haq do! Maine kaha: In saari gaayon aur charwahon ko le jao. Usne kaha: Mazaq na karo! Maine kaha: Mazaq nahi kar raha, yeh sab tumhara hai. Chunanche wo sab le gaya. Aye Allah! Agar maine yeh Teri raza ke liye kiya to ghaar ka baaqi pathar hata de!' Chunanche Allah ne pathar poora hata diya aur wo sab baher nikal aaye."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) narrated the narrative of the three men trapped in a cave by a falling rock:</p>
<ul>
  <li><strong>Cultivating the laborer's wage:</strong> "The third man prayed: 'O Allah, I hired a laborer for a measure (Faraq) of rice. When his work was done he demanded his wage, but disdained it and departed. I continuously sowed and cultivated that rice until its proceeds enabled me to acquire a herd of cattle and their herdsmen. Years later he returned demanding his due. I told him: Drive away all those cattle and herdsmen, they are yours! He pleaded: Fear Allah and do not mock me! I replied: I am not mocking you; take it all! He drove them all away leaving nothing. If I did that seeking Your Countenance, relieve the remaining rock!' Thereupon Allah removed the rock entirely, and they walked out free."</li>
</ul>`,
    summaryMessage: "Doosron ke chhodhe hue maal ko amanatdari ke sath kheti aur tijarat me laga kar badhana aur unke lautne par poora sonp dena azeem neki hai.",
    summaryMessageEnglish: "Cultivating and multiplying an abandoned employee's trust with immaculate integrity brings miraculous divine deliverance from hardship."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Zaid bin Aslam (رحمه الله) apne walid se, Hazrat Umar bin Al-Khattab (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Umar bin Al-Khattab (رضي الله عنه) ne fatah shuda zameeno ke baare me farmaya:</p>
<ul>
  <li><strong>Mustaqbil ki nasal ka haq:</strong> "Agar aane wali musalman naslon ka khayal na hota, to main jo bhi basti ya ilaqah fatah karta uski saari zameen mujahideen me taqseem kar deta jaise Nabi Kareem (ﷺ) ne Khaibar ki zameen taqseem farmai thi (magar maine zameen ko aam bait-ul-maal aur aainda naslon ke faide ke liye waqf rakha)."</li>
</ul>`,
    englishText: `<p>Zaid bin Aslam related from his father that 'Umar bin Al-Khattab (رضي الله عنه) declared:</p>
<ul>
  <li><strong>Protecting future generations:</strong> "Were it not for the sake of future Muslim generations, I would have apportioned every conquered province and township directly among the fighters, just as the Prophet (ﷺ) apportioned Khaibar; yet I preserved it as a collective endowment (Kharaj/Waqf) for the enduring benefit of generations to come."</li>
</ul>`,
    summaryMessage: "Qaumi asason aur zameeno ko zaati taqseem ke bajaye mustaqbil ki naslon ke aam faide ke liye mehfooz rakhna aala hikmat-e-amli hai.",
    summaryMessageEnglish: "Preserving conquered agricultural territory as a perpetual communal public trust guarantees long-term welfare for future generations."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Banjarr aur ghair-abaad zameen ko zinda karne ke mutalliq Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Ihya-ul-Mawat:</strong> "Jis shakhs ne kisi aisi banjar zameen ko aabaad kiya jo kisi ki milkiyat na ho, to wo us zameen ka sabse zyada haqdaar (maalik) hai."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported that the Prophet (ﷺ) stated:</p>
<ul>
  <li><strong>Reviving barren soil (Ihya-ul-Mawat):</strong> "Whoever rehabilitates and cultivates unowned barren land that belongs to nobody has the superior right to its ownership."</li>
</ul>`,
    summaryMessage: "Banjarr aur laa-waris zameen ko kheti ya tameer ke zariye aabaad karne wale ko uski milkiyat mil jati hai.",
    summaryMessageEnglish: "Cultivating and bringing productivity to abandoned unowned land rightfully confers legal ownership upon the developer."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Salim apne walid Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Zul-Hulaifah me wadi-e-Aqiq ke mubarak maqam ke silsile me:</p>
<ul>
  <li><strong>Mubarak Zameen:</strong> "Nabi Kareem (ﷺ) ne Zul-Hulaifah ki wadi me raat guzari to khwab me farmaya gaya: 'Aap ek mubarak maidaan (wadi-e-mubarakah) me thehre hue hain.'"</li>
</ul>`,
    englishText: `<p>Salim reported from his father Abdullah bin 'Umar (رضي الله عنهما):</p>
<ul>
  <li><strong>The blessed valley:</strong> "While the Prophet (ﷺ) was resting overnight at Dhul-Hulaifah in the basin of the valley of Al-'Aqiq, he was informed in a dream: 'You are halting in a blessed, fertile valley.'"</li>
</ul>`,
    summaryMessage: "Mubarak zameeno aur wadiyon me qayam karna aur wahan ibadat karna barkat ka baais hai.",
    summaryMessageEnglish: "Halting and supplicating in spiritually blessed terrains confers profound divine barakah."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Hazrat Umar bin Al-Khattab (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Umar (رضي الله عنه) ne farmaya ke Nabi Kareem (ﷺ) jab Wadi-e-Aqiq me the to farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Aaj raat mere Rab ki taraf se aane wale (Jibreel) ne aakar kaha: 'Is mubarak wadi me namaz padhein aur kahein ke Umrah Hajj me shamil hai.'"</li>
</ul>`,
    englishText: `<p>'Umar bin Al-Khattab (رضي الله عنه) reported that the Prophet (ﷺ) stated while resting in Al-'Aqiq:</p>
<ul>
  <li><strong>The heavenly instruction:</strong> "Tonight a messenger (Gabriel) arrived from my Lord commanding: 'Perform prayer in this blessed valley and declare: An 'Umrah combined with Hajj.'"</li>
</ul>`,
    summaryMessage: "Wadi-e-Aqiq ki sar-zameen Allah ke nazdeek mubarak hai aur wahan namaz ki azeem fazilat hai.",
    summaryMessageEnglish: "The valley of Al-'Aqiq holds sacred dignity, sanctified as a blessed station for prayer and pilgrimage declarations."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Khaibar ke Yahood ki zameen aur unki jala-watani ke mutalliq:</p>
<ul>
  <li><strong>Khaibar ka ahed aur jala-watani:</strong> "Jab Rasoolullah (ﷺ) ne Khaibar fatah farmaya to Yahood ne darkhwast ki ke unhe zameen par rehne diya jaye taake wo kheti karein aur aadhi fasal lein. Aap (ﷺ) ne farmaya: 'Hum tumhe us waqt tak rehne denge jab tak Allah chahega.' Phir Hazrat Umar (رضي الله عنه) ne apne daur-e-khilafat me unhe Hijaz se nikal diya jab unhone fasaad kiya."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>The Khaibar lease and evacuation:</strong> "When Allah's Messenger (ﷺ) conquered Khaibar, the Jews appealed to remain working the fields for half the harvest. The Prophet permitted: 'We settle you upon these terms for as long as Allah wills.' Later, Caliph 'Umar evacuated them when they caused civil discord and breach of trust."</li>
</ul>`,
    summaryMessage: "Muahide me 'jab tak munasib samjha jaye' ki shart jaiz hai; aur bad-ahdi par muahida khatam kiya ja sakta hai.",
    summaryMessageEnglish: "Tenancy agreements may stipulate discretionary termination; treason or hostility justifies the revocation of residential treaties."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Rafi' bin Khadij (رضي الله عنه) apne chacha Zuhair (رضي الله عنه) se:",
    hinglishText: `<p>Zuhair (رضي الله عنه) ne farmaya ke Rasoolullah (ﷺ) ne hamein ek aisi cheez se mana farmaya jo hamare liye nafa-bakhsh thi. Maine kaha: 'Jo Rasoolullah (ﷺ) farmayein wahi barhaq hai.'</p>
<ul>
  <li><strong>Nehron ke kinaray ki fasal ki shart:</strong> "Unhone bataya: 'Rasoolullah (ﷺ) ne mujhe bulaya aur pucha: Tum apni zameeno ka kya karte ho? Maine arz kiya: Hum zameen is shart par dete hain ke nehron ke kinaray ki fasal ya kuch wasaq khajoor-o-jau hum lenge. Aap (ﷺ) ne farmaya: Aisa na karo; ya to khud kheti karo ya apne kisi bhai ko muft kheti karne do, warna zameen ko khali rehne do!' Maine arz kiya: Humne suna aur itaat ki.'"</li>
</ul>`,
    englishText: `<p>Rafi' bin Khadij related from his uncle Zuhair (رضي الله عنه):</p>
<ul>
  <li><strong>Prohibiting stream-bank reservations:</strong> "Zuhair stated: 'Allah's Messenger (ﷺ) summoned me and asked how we leased our fields. I replied: We lease them on condition of reserving the harvest bordering watercourses, or for specific Wasqs of dates and barley. The Prophet (ﷺ) instructed: Do not do so; either cultivate it yourselves or grant it gratis to your brethren, or leave it untilled. I replied: We hear and obey.'"</li>
</ul>`,
    summaryMessage: "Kisan par aisi shartein lagana jisse sara nafa malik ka ho aur sara nuqsan kisan ka, shariat me sakht mamnoo hai.",
    summaryMessageEnglish: "Imposing exploitative conditions wherein landlords claim secure canal banks while leaving drought-prone zones to tenants is strictly prohibited."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Jabir bin Abdullah aur Abu Hurairah (رضي الله عنهم) se:",
    hinglishText: `<p>Sahaba-e-Karam zameen ek-tihai (1/3), ek-chothai (1/4) ya aadhi paidaawar par diya karte the:</p>
<ul>
  <li><strong>Hukm-e-Nabawi:</strong> "Nabi Kareem (ﷺ) ne farmaya: 'Jiske paas fazaaye zameen ho use chahiye ke wo khud uspar kheti kare ya apne musalman bhai ko bila-muawza kheti karne ke liye de de; agar yeh na kare to apni zameen ko roke rakhe (kheti na kare).'"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah and Abu Hurairah (رضي الله عنهم) reported:</p>
<ul>
  <li><strong>Exhortation to generous sharing:</strong> "People used to lease lands for a third, a fourth, or half of their yields. The Prophet (ﷺ) declared: 'Whoever owns land should cultivate it himself or offer it gratis to his brother; otherwise, let him retain it uncultivated.'"</li>
</ul>`,
    summaryMessage: "Zameen ko bila-ujrat apne kisi ghareeb bhai ke hawale karna azeem sakhawat aur sadqah hai.",
    summaryMessageEnglish: "Loaning surplus arable acreage without cost to an impoverished believer constitutes exceptional benevolence."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Amr bin Dinar (رحمه الله) se, Tawus (رحمه الله) se, Hazrat Ibn Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Jab maine Hazrat Rafi' bin Khadij ki riwayat ka tazkira Hazrat Tawus se kiya:</p>
<ul>
  <li><strong>Ibn Abbas ki wazahat:</strong> "Tawus ne farmaya: 'Zameen batai par dena bilkul jaiz hai. Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya ke Nabi Kareem (ﷺ) ne ise qatai tor par haraam nahi farmaya tha, balke Aap (ﷺ) ne bhalai ki targheeb dete hue farmaya tha ke: Agar koi apne bhai ko muft zameen kheti ke liye de de to yeh usse behtar hai ke wo usse makhsoos ujrat ya hissa le.'"</li>
</ul>`,
    englishText: `<p>'Amr bin Dinar related that upon quoting Rafi' bin Khadij's hadith to Tawus:</p>
<ul>
  <li><strong>Clarification by Ibn 'Abbas:</strong> "Tawus commented: 'Renting land on shares is permissible. Ibn 'Abbas clarified that the Prophet did not declare it absolutely prohibited, but remarked as a moral preference: It is far better for a person to grant land gratis to his brother than to take a stipulated charge for it.'"</li>
</ul>`,
    summaryMessage: "Batai par zameen dena jaiz hai, albatta baghair kiraye ke muft dena ajar-o-sawab ke aetibar se afzal hai.",
    summaryMessageEnglish: "Crop-sharing agreements are legally valid; however, offering land gratis to a brother yields superior heavenly reward."
  },
  {
    id: 23,
    narrator: "Riwayat hai: Nafi' (رحمه الله) se, Hazrat Ibn Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Hazrat Ibn Umar (رضي الله عنهما) Hazrat Abu Bakr, Hazrat Umar, Hazrat Usman aur shuru-e-Muawiyah ke daur me zameen kiraye par diya karte the:</p>
<ul>
  <li><strong>Rafi' bin Khadij se daryaft:</strong> "Jab unhe Rafi' bin Khadij ki hadees maloom hui to wo khud Rafi' ke paas daryaft karne gaye. Rafi' ne bataya ke Nabi (ﷺ) ne nehron ke kinaray ki fasal aur anjeer ki makhsoos sharton par zameen dene se mana farmaya tha. Is par Hazrat Ibn Umar ne ahtiyatan zameen kiraye par dena chhod diya."</li>
</ul>`,
    englishText: `<p>Nafi' reported that Ibn 'Umar (رضي الله عنهما) used to lease his agricultural land during the caliphates of Abu Bakr, 'Umar, 'Uthman, and early Mu'awiyah:</p>
<ul>
  <li><strong>Inquiring from Rafi' bin Khadij:</strong> "When informed of Rafi's narration, Ibn 'Umar went directly to verify with him. Rafi' clarified that the Prophet prohibited contracts stipulating the yields of streamside crops or fixed quantities of produce. To uphold rigorous piety, Ibn 'Umar thereafter ceased renting out his land."</li>
</ul>`,
    summaryMessage: "Sahaba-e-Karam shariat ke ehkamat sunte hi ahtiyaat par amal karte hue mashkook muamlaat ko foran chhod diya karte the.",
    summaryMessageEnglish: "The Prophet's companions immediately exercised rigorous pious caution, forsaking questionable transactions upon hearing prophetic warnings."
  },
  {
    id: 24,
    narrator: "Riwayat hai: Salim apne walid Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Hazrat Abdullah bin Umar (رضي الله عنهما) ke zameen kiraye par dene ke mutalliq:</p>
<ul>
  <li><strong>Ahtiyaat ka rawayya:</strong> "Hazrat Abdullah bin Umar ne farmaya ke mujhe khoob maloom tha ke Nabi (ﷺ) ke zamane me zameen kheti ke liye di jaati thi, lekin baad me unhe andesha hua ke kahin Nabi (ﷺ) ne isme koi aisi baat mana na farmai ho jiska unhe ilm na ho, isliye unhone ahtiyatan zameen kiraye par dena band kar diya."</li>
</ul>`,
    englishText: `<p>Salim reported from his father Abdullah bin 'Umar (رضي الله عنهما):</p>
<ul>
  <li><strong>Precautionary abstention:</strong> "'Abdullah bin 'Umar acknowledged that farmland was routinely leased during the lifetime of the Prophet; yet out of profound piety and concern lest the Prophet had forbidden aspects unknown to him, he abandoned renting his land."</li>
</ul>`,
    summaryMessage: "Taqwa aur ahtiyaat ka taqaza yeh hai ke agar kisi muamle me ikhtilaf ya shubha paida ho to insaan usse parhez kare.",
    summaryMessageEnglish: "Exemplary piety encourages refraining from matters enveloped in scholarly doubt to safeguard one's spiritual integrity."
  },
  {
    id: 25,
    narrator: "Riwayat hai: Hanzalah bin Qais (رحمه الله) se, Hazrat Rafi' bin Khadij (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Rafi' bin Khadij (رضي الله عنه) ne farmaya ke mere chachaon ne bataya ke log nehron ke kinaray ki fasal ki shart par zameen kiraye par dete the jisse Nabi (ﷺ) ne mana farmaya:</p>
<ul>
  <li><strong>Dinaar aur Dirham par kiraya:</strong> "Maine Hazrat Rafi' se daryaft kiya: 'Dinaar aur Dirham (naqad sonay-chandi) ke ewaz zameen kiraye par dene ke baare me kya hukm hai?' Unhone farmaya: 'Dinaar aur Dirham naqad kiraye par zameen dene me koi haraj nahi hai (yeh bilkul jaiz hai).'"</li>
</ul>`,
    englishText: `<p>Hanzalah bin Qais reported from Rafi' bin Khadij (رضي الله عنه):</p>
<ul>
  <li><strong>Leasing land for currency:</strong> "Rafi' related that his uncles were prohibited by the Prophet from leasing land for specific stream-side yields. I inquired from Rafi': 'What is the ruling on renting land for gold dinars and silver dirhams?' He replied: 'There is no harm whatsoever in leasing land for dinars and dirhams (cash rental is wholly permissible).'"</li>
</ul>`,
    summaryMessage: "Zameen ko naqad paison (dinaar/dirham) ke badle saalana kiraye par dena bil-ittifaq jaiz aur be-shubha hai.",
    summaryMessageEnglish: "Renting agricultural land for fixed monetary currency (dinars and dirhams) is unanimously approved and completely free of ambiguity."
  },
  {
    id: 26,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ek martaba bayaan farma rahe the aur ek dehati (badwi) paas baitha tha:</p>
<ul>
  <li><strong>Jannat me kheti ka shauq:</strong> "Aap (ﷺ) ne farmaya: 'Jannatiyon me se ek shakhs apne Rab se arz karega ke use kheti-baari karne ki ijazat de di jaye. Allah Ta'ala farmayega: Kya tum apni man-pasand nematon me nahi ho? Wo kahega: Haan ya Rab, magar mujhe kheti karne ka shauq hai! Chunanche wo beej daalega to palk jhapkte hi fasal ugegi, pak kar tayyar hogi aur pahadon ke barabar uske galle ke dher lag jayenge! Allah Ta'ala farmayega: Aye Ibn Adam! Yeh le, samet le! Tujhe to koi cheez sair nahi kar sakti!'"</li>
  <li><strong>Dehati ka dilchasp tabsira:</strong> "Yeh sun kar dehati ne arz kiya: 'Khuda ki qasam! Wo shakhs zaroor ya to Quraishi hoga ya Ansari; kyunki wahi log kheti-baari karte hain, hum (badwi) to kisan nahi hain!' Is par Rasoolullah (ﷺ) muskura diye."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) narrated that while the Prophet (ﷺ) was speaking, a bedouin was sitting in his presence:</p>
<ul>
  <li><strong>Agriculture in Paradise:</strong> "The Prophet (ﷺ) said: 'One of the dwellers of Paradise will petition his Lord to permit him to farm. Allah will ask: Are you not already immersed in whatever delight you desire? He will answer: Yes, my Lord, but I love cultivating the soil! So he will sow seeds, and in the twinkling of an eye the crop will germinate, mature, and yield harvest mounds huge as mountains! Allah will proclaim: Take this, O son of Adam, for nothing satisfies your longing!'"</li>
  <li><strong>The bedouin's witty remark:</strong> "Hearing this, the bedouin exclaimed: 'By Allah, that man must be either a Quraishi or an Ansari, for they are avid farmers, whereas we bedouins are not farmers!' Whereupon the Prophet (ﷺ) smiled."</li>
</ul>`,
    summaryMessage: "Jannat aisi azeem jagah hai jahan momin ki har jaiz khwahish foran poori ki jayegi.",
    summaryMessageEnglish: "Paradise is the sublime realm where every righteous longing and wholesome passion is instantaneously fulfilled by Allah."
  },
  {
    id: 27,
    narrator: "Riwayat hai: Sahl bin Sa'd (رضي الله عنه) se:",
    hinglishText: `<p>Sahaba-e-Karam ka Juma ke din ka mamool aur khushi ka bayaan:</p>
<ul>
  <li><strong>Juma ka mubarak khana:</strong> "Hum log Juma ke din bohot khush hote the; kyunki ek zaeefa (boodhi aurat) theen jo nehron ke kinaray ugi hui 'Silq' (paalak ya chukandar ki jadh) kaat kar laati theen aur unhe handya me jau ke daano ke sath pakati theen. Usme koi charbi ya gosht nahi hota tha. Jab hum Juma ki namaz ada kar lete to unki khidmat me hazir hote aur wo hamein yeh khana pesh karteen. Hum Juma ke din namaz ke baad hi khana khate aur qayloolah (dopahar ka aaram) karte the."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) reported regarding the Friday customs of the companions:</p>
<ul>
  <li><strong>The cherished Friday meal:</strong> "We rejoiced exceedingly on Fridays because an elderly woman used to harvest Silq (beet greens/chard) growing alongside our irrigation streams and boil them in a pot with grains of barley, without fat or meat. After completing the Friday congregational prayer, we would visit her and she would serve us this dish. We never took our midday meal or nap except after the Friday prayer."</li>
</ul>`,
    summaryMessage: "Sahaba-e-Karam ki saada zindagi, aapas ki mohabbat aur Juma ke din ki barkaat me azeem sabaq hai.",
    summaryMessageEnglish: "The humble lifestyle of the Prophet's companions and their communal joy on Fridays reflect pure spiritual contentment."
  },
  {
    id: 28,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Abu Hurairah (رضي الله عنه) ne kaseer ahadees riwayat karne ki wajah bayan farmai:</p>
<ul>
  <li><strong>Hifz-e-Hadees ka raaz:</strong> "Log kehte hain ke Abu Hurairah bohot ahadees bayan karta hai. Mere Muhajir bhai bazaaron me tijarat me masroof rehte the aur mere Ansar bhai apni zameeno aur kheti-baari me mashghool the; jabki main ek ghareeb shakhs tha jo pet bharne par qana'at kar ke har waqt Rasoolullah (ﷺ) ke sath rehta tha. Main us waqt hazir rehta tha jab wo ghaib hote the, aur mujhe wo baatein yaad rehti theen jo wo bhool jaate the."</li>
  <li><strong>Nabi (ﷺ) ki dua aur chadar ka mojaza:</strong> "Ek din Nabi Kareem (ﷺ) ne farmaya: 'Jo shakhs apni chadar bichha de jab tak main apni guftagu poori karoon, phir use apne seene se laga le, wo meri koi baat kabhi nahi bhoolega!' Maine apni chadar bichha di aur jab Aap (ﷺ) ne guftagu khatam ki to maine use apne seene se laga liya; us zaat ki qasam jiske haath me meri jaan hai, uske baad main Nabi (ﷺ) ki koi baat kabhi nahi bhoola!"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) explained why he transmitted more hadiths than other companions:</p>
<ul>
  <li><strong>The devotion of Abu Hurairah:</strong> "People wonder why Abu Hurairah narrates so abundantly. My Emigrant brothers were occupied with trading in the bazaars, and my Ansari brothers were tending to their farms and groves; whereas I was a poor man of the Suffah, content with mere sustenance, constantly accompanying Allah's Messenger (ﷺ). I was present when they were absent, and I memorized what they forgot."</li>
  <li><strong>The miracle of the Prophet's mantle:</strong> "One day the Prophet (ﷺ) said: 'Whoever spreads his mantle until I conclude my discourse and then gathers it to his chest will never forget anything I say.' I spread my mantle, and when he finished, I folded it to my chest. By Him in Whose Hand is my soul, I never forgot a single word thereafter!"</li>
</ul>`,
    summaryMessage: "Deen ke ilm ke liye waqt nikalna aur Rasoolullah (ﷺ) ki suhbat ikhtiyar karna azeem daulat aur barkat ka sabab hai.",
    summaryMessageEnglish: "Total dedication to sacred prophetic learning transcends material wealth; the Prophet's miraculous blessing granted Abu Hurairah unparalleled retention."
  }
];

const hadithMap = new Map(book41Hadiths.map(h => [h.id, h]));

bookData.hadiths = bookData.hadiths.map(h => {
  const match = hadithMap.get(h.id);
  if (match) {
    return {
      ...h,
      narrator: match.narrator,
      hinglishText: match.hinglishText,
      englishText: match.englishText,
      summaryMessage: match.summaryMessage,
      summaryMessageEnglish: match.summaryMessageEnglish
    };
  }
  return h;
});

const chapterUpdates = {
  1: {
    titleHinglish: "Beej bona aur darakht lagane ki azeem fazilat",
    introHinglish: "Allah Ta'ala ka farman: 'Bhala dekho to sahi jo beej tum zameen me bote ho, kya tum use ugate ho ya Ham use ugane wale hain? Agar Ham chahein to use raiza raiza kar dalein...' (Surah Al-Waqi'ah 56:63-65)."
  },
  2: {
    titleHinglish: "Kheti-baari ke aalaat me hadd se zyada mashghool hone se bachaav"
  },
  3: {
    titleHinglish: "Kheti aur maweshiyon ki hifazat ke liye kutta paalna"
  },
  4: {
    titleHinglish: "Kheti me hal chalane ke liye bailon ka istemaal"
  },
  5: {
    titleHinglish: "Jab koi kahe ke mere khajoor ke darakhton ki dekhbhaal karo aur phal me shareek raho"
  },
  6: {
    titleHinglish: "Darakhton aur khajoor ke pedon ka katna",
    introHinglish: "Hazrat Anas (رضي الله عنه) ne farmaya ke Nabi Kareem (ﷺ) ne khajoor ke ped kaatne ka hukm farmaya to unhe kaat diya gaya."
  },
  7: {
    title: "Prohibition of stipulating specific parcel yields in share-cropping",
    titleHinglish: "Zameen ke kisi makhsoos hisse ki paidaawar par batai lagane ki mumanat"
  },
  8: {
    titleHinglish: "Aadhi, ek-tihai ya ek-chothai paidaawar par batai (Muzara'ah) ka maahida",
    introHinglish: "Abu Ja'far ne riwayat kiya ke Madinah me Muhajireen Ansaar ki zameen par ek-tihai ya ek-chothai paidaawar par kheti kiya karte the. Hazrat Ali, Sa'd bin Malik, Abdullah bin Mas'ud, Umar bin Abdul Aziz, Qasim, Urwah aur Abu Bakr-o-Umar-o-Ali ke gharane hissa lekar kheti karte the. Hazrat Umar ne shart rakhi ke agar beej wo dein to aadhi fasal unki hogi. Hasan Basri ne farmaya ke isme koi haraj nahi ke zameen ek ki ho aur kharch dono karein aur paidaawar aapas me baant lein."
  },
  9: {
    titleHinglish: "Muzara'ah me saalon ki muddat tay na karne ka hukm"
  },
  10: {
    title: "Loaning land gratis versus share-cropping",
    titleHinglish: "Bhai ko muft zameen dene ki fazilat aur batai ka hukm"
  },
  11: {
    titleHinglish: "Khaibar ke Yahood ke sath nisf paidaawar par batai ka maahida"
  },
  12: {
    titleHinglish: "Kheti aur batai me makrooh shartein"
  },
  13: {
    titleHinglish: "Doosron ke maal ko unki ijazat ke baghair bhalai ke liye kheti me lagana"
  },
  14: {
    titleHinglish: "Sahaba-e-Karam ke Awqaf, Khiraaji zameen aur unke zaraati muamlaat",
    introHinglish: "Nabi Kareem (ﷺ) ne Hazrat Umar (رضي الله عنه) se farmaya: 'In darakhton ko asil taur par waqf kar do taake na beche jayein na hiba hon, balke unka phal kharch aur sadqah kiya jaye.' Chunanche Hazrat Umar ne unhe waqf kar diya."
  },
  15: {
    titleHinglish: "Ghair-aabaad aur banjar zameen ko zinda (aabaad) karna",
    introHinglish: "Hazrat Ali (رضي الله عنه) ne Kufa ki banjar zameeno ke baare me yehi raye qayam farmai. Hazrat Umar (رضي الله عنه) ne farmaya: 'Jo kisi laa-waris banjar zameen ko aabaad kare wo usi ki ho jayegi.' Nabi Kareem (ﷺ) ne farmaya: 'Bashart-e-ke wo kisi musalman ki zameen na ho aur zulm ke sath na boya gaya ho.'"
  },
  16: {
    title: "Blessed terrains and valleys for worship and halt",
    titleHinglish: "Wadi-e-Aqiq aur mubarak sar-zameen me thehrna aur namaz padhna"
  },
  17: {
    titleHinglish: "Dono fareeqon ki riza-mandi se zameen ki muddat barqarar rehna"
  },
  18: {
    titleHinglish: "Sahaba-e-Karam ka kheti aur phal me aapas me hamdardi aur eesaar karna"
  },
  19: {
    titleHinglish: "Sonay aur chandi (naqad dirham-o-dinaar) ke badle zameen kiraye par dena",
    introHinglish: "Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya: 'Behtareen tareeqah yeh hai ke ghair-mazrooa zameen ko saalana naqad kiraye par liya jaye.'"
  },
  20: {
    title: "Agriculture in Paradise",
    titleHinglish: "Jannat me kheti-baari ki khwahish ka bayan"
  },
  21: {
    titleHinglish: "Darakht lagane ki azeem fazilat aur uske ajar ka bayan"
  }
};

bookData.chapters = bookData.chapters.map(ch => {
  const trans = chapterUpdates[ch.num];
  if (trans) {
    return {
      ...ch,
      title: trans.title || ch.title,
      titleHinglish: trans.titleHinglish || ch.titleHinglish || ch.title,
      introHinglish: trans.introHinglish || ch.introHinglish || undefined
    };
  }
  return ch;
});

fs.writeFileSync(jsonPath, JSON.stringify(bookData, null, 2), 'utf8');
console.log('Book 41 updated successfully!');
