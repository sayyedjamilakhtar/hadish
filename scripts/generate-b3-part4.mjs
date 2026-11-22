import fs from 'fs';

const allHadiths = JSON.parse(fs.readFileSync('scratch/b3_all_src.json', 'utf8'));
const h = (id) => allHadiths.find(x => x.id === id);

const p4Definitions = [
  {
    id: 121,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bila Wudu Namaz", text: "Rasoolullah (ﷺ) ne libaas pehna, phir namaz ke liye tashreef le gaye jabke Aapko khana pesh kiya gaya tha jisme se Aapne tanawul farmaya, lekin naya wudu nahi kiya balki usi wudu se namaz ada farmai." }
    ],
    englishBullets: [
      { label: "Praying After Eating", text: "The Messenger of Allah (ﷺ) dressed, ate from served food, and then proceeded directly to pray without performing fresh ablution." }
    ],
    summaryHinglish: "Aam khana khane ke baad wudu tootta nahi hai, pehle se maujood wudu namaz ke liye kaafi hota hai.",
    summaryEnglish: "Eating routine food does not invalidate ritual ablution, permitting prayer with one's existing wudu."
  },
  {
    id: 122,
    narrator: "Riwayat hai: Muhammad ibn Amr ibn Ata se, Sayyidina Abdullah ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Muhammad ibn Amr ibn Ata, from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Majlis-e-Khaas Ka Manzar", text: "Main Ibn Abbas ke paas baitha tha jab yeh hadith bayan hui ke Nabi (ﷺ) ne paka hua gosht nosh farmaya aur wudu kiye baghair namaz ada farmai." }
    ],
    englishBullets: [
      { label: "Affirming the Gathering", text: "Attesting to the gathering where Ibn Abbas confirmed the Prophet's practice of praying after meals without renewing wudu." }
    ],
    summaryHinglish: "Deen-e-Islam mein ilm ki majalis sahaba ke ahem dars ka hissa theen.",
    summaryEnglish: "Scholarly gatherings among the Companions served to preserve and disseminate practical Sunnah norms."
  },
  {
    id: 123,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bakri Ka Gosht Aur Wudu Ka Ikhtiyar", text: "Ek shakhs ne Rasoolullah (ﷺ) se pucha: 'Kya hum bakri ka gosht khane ke baad wudu karein?' Aap (ﷺ) ne farmaya: 'Agar chaho toh wudu karo, aur agar chaho toh na karo.'" },
      { label: "Oont Ka Gosht Aur Wudu Ka Hukm", text: "Usne pucha: 'Kya hum oont ka gosht khane ke baad wudu karein?' Aap (ﷺ) ne farmaya: 'Haan! Oont ka gosht khane ke baad wudu zaroor karo.'" },
      { label: "Bhed-Bakriyon Aur Oonton Ke Baade Mein Namaz", text: "Usne poocha: 'Kya hum bhed-bakriyon ke baade (baithne ki jagah) mein namaz padh sakte hain?' Aap (ﷺ) ne farmaya: 'Haan.' Poocha: 'Kya oonton ke baade mein namaz padhein?' Farmaya: 'Nahi!'" }
    ],
    englishBullets: [
      { label: "Goat Meat Optional", text: "A man asked the Prophet (ﷺ): 'Should I perform wudu after eating mutton/goat meat?' He answered: 'If you wish perform wudu, and if you wish do not.'" },
      { label: "Camel Meat Obligatory", text: "The man asked: 'Should I perform wudu after eating camel meat?' The Prophet (ﷺ) replied: 'Yes, perform wudu after eating camel meat!'" },
      { label: "Praying in Pens", text: "He asked: 'May I pray in sheep pens?' The Prophet said: 'Yes.' He asked: 'May I pray in camel enclosures?' The Prophet said: 'No.'" }
    ],
    summaryHinglish: "Oont ka gosht khane se wudu toot jata hai aur naya wudu lazim hai; aur oonton ke baade mein namaz padhna mana hai kyunki unme sarkashi hoti hai.",
    summaryEnglish: "Eating camel meat invalidates ablution requiring fresh wudu, and praying in camel pastures is forbidden due to their unruly temperament."
  },
  {
    id: 124,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Oont Ke Gosht Ka Qata'ee Hukm", text: "Doosri sanad se bhi yahi mazmoon marwi hai ke Rasoolullah (ﷺ) ne oont ka gosht khane par wudu karne ka qata'ee hukm diya." }
    ],
    englishBullets: [
      { label: "Corroboration on Camel Meat", text: "Corroborated through an alternate chain cementing the imperative requirement of ablution following camel meat consumption." }
    ],
    summaryHinglish: "Oont ke gosht ka masla ek makhsoos shar'ee ta'abbudi hukm hai jisme hikmat ke sath itteba-e-rasool laazmi hai.",
    summaryEnglish: "Performing wudu after camel meat is an explicit ritual command embraced in humble submission to Prophetic guidance."
  },
  {
    id: 125,
    narrator: "Riwayat hai: Abbad ibn Tamim se, unke chacha (Sayyidina Abdullah ibn Zaid) ke hawale se:",
    narratorEnglish: "Narrated by Abbad ibn Tamim, from his uncle (Sayyidina Abdullah ibn Zaid):",
    hinglishBullets: [
      { label: "Namaz Mein Hadas Ka Shak", text: "Nabi Kareem (ﷺ) ki khidmat mein ek aise shakhs ki shikayat ki gayi jise namaz ke dauran yeh weham hota tha ke shayad uski hawa kharij ho gayi hai." },
      { label: "Sune Ya Boo Paaye", text: "Rasoolullah (ﷺ) ne farmaya: 'Woh apni namaz se us waqt tak hargiz na phire (namaz na tode) jab tak ke woh aawaz na sun le ya badboo mehsoos na kar le.'" }
    ],
    englishBullets: [
      { label: "Doubt During Prayer", text: "A complaint was brought before the Prophet (ﷺ) about a person who imagined experiencing flatulence during his prayer." },
      { label: "Hear Sound or Smell Odor", text: "The Messenger of Allah (ﷺ) commanded: 'He should not turn away or break prayer until he distinctly hears a sound or detects an odor.'" }
    ],
    summaryHinglish: "Shariat ka azeem tareen usool: 'Yaqeen shak se zail nahi hota' — jab tak hadas ka pukhta yaqeen na ho jaye, mehaz weham se wudu nahi tootta.",
    summaryEnglish: "A foundational legal maxim of Islam: certainty is not overridden by doubt; speculative misgivings do not void ritual purity."
  },
  {
    id: 126,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Pait Mein Gadbad Ka Weham", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi apne pait mein koi harkat paye, phir use shak ho ke hawa kharij hui ya nahi, toh woh masjid se us waqt tak na nikle jab tak aawaz na sun le ya boo na mehsoos kar le.'" }
    ],
    englishBullets: [
      { label: "Intestinal Fluttering", text: "The Messenger of Allah (ﷺ) said: 'When one of you feels disturbance in his stomach and is unsure whether wind escaped or not, he must not leave the mosque until he hears a sound or smells an odor.'" }
    ],
    summaryHinglish: "Shaitan ke waswaso se bachne ke liye deen ne aasaani aur qata'ee saboot par buniyad rakhi hai.",
    summaryEnglish: "Islam combats satanic whispers and anxiety by establishing objective sensory evidence as the benchmark for breaking wudu."
  },
  {
    id: 127,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Murdar Bakri Ka Waqia", text: "Sayyidatuna Maimuna (رضي الله عنها) ki azaad kardah laundi ko ek bakri sadqa mein di gayi thi jo mar gayi. Rasoolullah (ﷺ) uske paas se guzre toh farmaya: 'Tumne iski khaal kyun na utari taake use dabaghat (tan) de kar kaam mein laate?'" },
      { label: "Murdar Ki Hurmat Ka Daayrah", text: "Sahaba ne arz kiya: 'Ya Rasoolullah! Yeh toh murdar (maytah) hai.' Aap (ﷺ) ne farmaya: 'Sirf iska gosht khana haram hai (iski khaal dabaghat ke baad paak hai).'" }
    ],
    englishBullets: [
      { label: "Discarded Dead Goat", text: "A dead goat belonging to Maimuna's freed maidservant was discarded. The Messenger of Allah (ﷺ) remarked: 'Why did you not take its hide, tan it, and make use of it?'" },
      { label: "Scope of Prohibition", text: "They said: 'It is carrion!' He explained: 'Only consuming its flesh is prohibited (tanning purifies the hide).'" }
    ],
    summaryHinglish: "Murdar janwar ki khaal ko dabaghat (dhoop, namak waghera se paka) dene se woh pak ho jaati hai aur use jaiz faide mein laya ja sakta hai; maal zaya karna mana hai.",
    summaryEnglish: "Tanning purifies the skin of dead animals, rendering it halal for utilitarian use; Islam forbids wasting usable economic resources."
  },
  {
    id: 128,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khaal Se Faida Uthana", text: "Nabi (ﷺ) ne murdar bakri ko phenka hua dekh kar farmaya: 'Tumne iski khaal se faida kyun na uthaya?' Unhone kaha: 'Yeh murdar hai.' Farmaya: 'Sirf iska khana haram kiya gaya hai.'" }
    ],
    englishBullets: [
      { label: "Benefiting from the Hide", text: "Seeing the dead goat tossed aside, the Prophet (ﷺ) asked: 'Why did you not derive benefit from its skin?' They replied: 'It is carrion.' He answered: 'Only eating it has been forbidden.'" }
    ],
    summaryHinglish: "Islam qadr-daani aur cheezon ko zaya hone se bachane ki dawat deta hai.",
    summaryEnglish: "Islamic teachings promote resourcefulness and sustainability, encouraging believers to derive lawful value from discarded items."
  },
  {
    id: 129,
    narrator: "Riwayat hai: Ibn Shihab Az-Zuhri se, Ubaidullah ibn Abdullah aur Ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ibn Shihab, from Ubaidullah ibn Abdullah, via Ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Is riwayat mein bhi Maimuna (رضي الله عنها) ki bakri ka zikr aur khaal ko dabaghat se pak karne ka hukm hai." }
    ],
    englishBullets: [
      { label: "Corroborated Tannery Mandate", text: "Reaffirms the landmark incident of Maimuna's sheep and the general principle of purification through tanning." }
    ],
    summaryHinglish: "Dabaghat murdar janwar ki khaal ko usi tarah pak kar deti hai jaise zibah gosht ko pak karta hai.",
    summaryEnglish: "Tanning processes purify the hide of dead animals just as ritual slaughtering purifies edible meat."
  },
  {
    id: 130,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bakri Ka Paas Se Guzarna", text: "Rasoolullah (ﷺ) ek bakri ke paas se guzre jise logon ne phenk diya tha, Aap (ﷺ) ne farmaya: 'Iski khaal le kar dabaghat kyun na di?'" }
    ],
    englishBullets: [
      { label: "Passing the Carcass", text: "The Prophet (ﷺ) encountered the discarded carcass and reminded the community to salvage the skin through tanning." }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) maashrati o muashi bahaali aur hifazat-e-maal par gehri nazar rakhte the.",
    summaryEnglish: "The Prophet's keen awareness of communal welfare encompassed preventing wastefulness in everyday rural living."
  },
  {
    id: 131,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se, Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him), from Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Khaal Ki Pakeezgi", text: "Rasoolullah (ﷺ) ne farmaya: 'Paani aur qaraz (beri ya babool ke patte) iski khaal ko pak kar dete hain.'" }
    ],
    englishBullets: [
      { label: "Water and Acacia Leaves", text: "The Messenger of Allah (ﷺ) declared: 'Water and tanning leaves (qaraz/acacia) purify its skin.'" }
    ],
    summaryHinglish: "Qaraz aur paani ke zariye khaal ki dabaghat shar'ee tareeqa hai jo najasat ko door kar ke use pak bana deta hai.",
    summaryEnglish: "Using natural tanning agents like acacia leaves alongside water establishes ritual and hygienic purity for hides."
  },
  {
    id: 132,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khaal Ka Rangna (Dabaghat)", text: "Nabi (ﷺ) ne farmaya: 'Tumne iski khaal rang kar kaam mein kyun na li?' Unhone kaha yeh murdar hai, Aap (ﷺ) ne farmaya: 'Iski dabaghat hi iski taharat hai.'" }
    ],
    englishBullets: [
      { label: "Tanning as Purification", text: "The Prophet (ﷺ) asked why they did not tan and utilize the skin. When they protested it was carrion, he declared: 'Its tanning is its purification!'" }
    ],
    summaryHinglish: "Dabaghat khaal ke liye zibah ka qaim-muqam ban kar use istemal ke qabil bana deti hai.",
    summaryEnglish: "Tanning acts as the legal equivalent of ritual slaughter for the utilitarian use of leather."
  },
  {
    id: 133,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Har Chamde Ka Zabita", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab chamde ko dabaghat (tan) de di jaye toh woh pak ho jata hai.'" }
    ],
    englishBullets: [
      { label: "Universal Leather Rule", text: "The Messenger of Allah (ﷺ) announced: 'Whenever a skin is tanned, it is purified.'" }
    ],
    summaryHinglish: "Yeh aam qaida har halaal janwar ki khaal ko dabaghat ke baad paak qaraar deta hai.",
    summaryEnglish: "A universal jurisprudence maxim ruling that tanning purifies animal skins for everyday use."
  },
  {
    id: 134,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Mukhtalif asanid se naqal hua hai ke Nabi (ﷺ) ne khaal ko dabaghat ke baad pak farmaya." }
    ],
    englishBullets: [
      { label: "Multiple Transmissions", text: "Corroborated across multiple chains affirming the absolute validity of tanned leather." }
    ],
    summaryHinglish: "Hadith ki muta'addid sanadein is hukm ke qata'ee hone ki daleel hain.",
    summaryEnglish: "Abundant independent transmission lines substantiate this ruling as undisputed Sunnah."
  },
  {
    id: 135,
    narrator: "Riwayat hai: Abu Al-Khair se, Ibn Wa'lah As-Sabai ke hawale se:",
    narratorEnglish: "Narrated by Abu Al-Khair, from Ibn Wa'lah As-Sabai:",
    hinglishBullets: [
      { label: "Chamde Ka Chogha (Farwa)", text: "Maine Ibn Wa'lah ko chamde ka chogha (fur coat) pehne dekha aur use chhua. Ibn Wa'lah ne farmaya: 'Maine Ibn Abbas se pucha tha ke hum Maghrib (North Africa) ke ilaqe mein rehte hain jahan ke log murdar khaal istemal karte hain, toh Ibn Abbas ne farmaya ke Nabi (ﷺ) ne khaal ki dabaghat ko taharat qaraar diya hai.'" }
    ],
    englishBullets: [
      { label: "Wearing Fur Garments", text: "Abu Al-Khair touched a fur coat worn by Ibn Wa'lah, who explained: 'I consulted Ibn Abbas about our North African travels where people use hides; Ibn Abbas replied that the Prophet (ﷺ) declared tanning purifies leather.'" }
    ],
    summaryHinglish: "Chamde ke bane libaas aur choghe dabaghat ke baad bilkul pak hain aur unhein pehanna jaiz hai.",
    summaryEnglish: "Garments and furs fashioned from tanned skins are ritually pure and fully permissible for wear."
  },
  {
    id: 136,
    narrator: "Riwayat hai: Ibn Wa'lah As-Sabai se, Sayyidina Abdullah ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ibn Wa'lah As-Sabai, from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mashkeeza Aur Paani Ka Istemal", text: "Ibn Wa'lah ne pucha: Humare paas bhed-bakriyon ke chamde ke mashkeeze hote hain jisme hum charbi ya paani rakhte hain. Ibn Abbas ne farmaya: 'Rasoolullah (ﷺ) ne farmaya: Jo bhi chamda dabaghat diya jaye woh pak ho gaya.'" }
    ],
    englishBullets: [
      { label: "Water-Skins from Leather", text: "Ibn Wa'lah inquired regarding using tanned skins for carrying fat or water. Ibn Abbas cited: 'The Messenger of Allah (ﷺ) ruled: Any skin that is tanned has been purified.'" }
    ],
    summaryHinglish: "Dabaghat shuda chamde ke mashkeezo mein paani peena aur khana rakhna jaiz hai.",
    summaryEnglish: "Using tanned leather water-skins for drinking water or storage is fully lawful and pure."
  },
  {
    id: 137,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Haar Ka Gum Hona Aur Qafle Ka Thehrna", text: "Hum Rasoolullah (ﷺ) ke sath ek safar mein nikle. Baida ya Dhat-ul-Jaish ke muqaam par mera haar toot kar gir gaya. Nabi (ﷺ) aur log use dhoondne thehar gaye jabke wahan paani nahi tha." },
      { label: "Abu Bakr (رضي الله عنه) Ka Ghussa", text: "Log Sayyidina Abu Bakr ke paas shikayat le kar aaye. Abu Bakr mere paas aaye jabke Rasoolullah (ﷺ) meri raan par sar rakh kar so rahe the. Unhone meri kokh mein kohni maari aur daanta: 'Tumne logon ko be-aab maqaam par rok diya!' Main hil bhi na saki taake Nabi (ﷺ) bedar na hon." },
      { label: "Aayat-e-Tayammum Ka Nazool", text: "Subah be-paani bedar hue toh Allah Ta'ala ne Tayammum ki aayat nazil farmai! Usaid ibn Hudhair ne pukaar kar kaha: 'Aye aal-e-Abu Bakr! Yeh tumhari pehli barkat nahi hai (tumhara gharana ummat ke liye hamesha barkat ka baes raha hai)!' Phir jab humne oont uthaya toh mera haar uske neeche se mil gaya." }
    ],
    englishBullets: [
      { label: "Lost Necklace and Delayed Caravan", text: "During a journey, Aisha's necklace snapped at Al-Baida. The Prophet (ﷺ) halted the army to search for it in a waterless location." },
      { label: "Abu Bakr's Stern Admonition", text: "Companions complained to Abu Bakr, who reproached Aisha and poked her flank while the Prophet rested asleep with his head on her lap. She remained motionless out of respect for the Prophet." },
      { label: "Revelation of Tayammum", text: "At dawn without water, Allah revealed the Verse of Tayammum! Usayd ibn Hudayr exclaimed: 'This is not the first blessing from your family, O household of Abu Bakr!' When they raised the camel, the necklace was found underneath." }
    ],
    summaryHinglish: "Tayammum ki shariat ka nazool Sayyidatuna Aisha aur Khandan-e-Siddiq ki azeem barkat se hua jisse qayamat tak ke musalmano ke liye paani na milne par mitti se taharat ka aasan darwaza khul gaya.",
    summaryEnglish: "The Divine legislation of Tayammum was revealed through Aisha's lost necklace, permanently bestowing ease and purification with pure soil upon the entire Muslim nation."
  },
  {
    id: 138,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Asma (رضي الله عنها) Ka Maanga Hua Haar", text: "Aisha ne apni behen Asma se haar maang kar pehna tha jo safar mein gum hua. Nabi (ﷺ) ne sahaba ko talash ke liye bheja, namaz ka waqt aaya toh baghair wudu namaz padhi, phir Tayammum ki aayat nazil hui." }
    ],
    englishBullets: [
      { label: "Borrowed Necklace from Asma", text: "Aisha had borrowed the necklace from her sister Asma. Companions searched for it, prayed without wudu due to lack of water, after which the Tayammum verse descended." }
    ],
    summaryHinglish: "Umar aur Sahaba ki pareshani ko Allah ne azeem rahmat aur aasaani mein badal diya.",
    summaryEnglish: "Allah transformed the temporary distress of the Companions into an everlasting Divine mercy and legal concession."
  },
  {
    id: 139,
    narrator: "Riwayat hai: Shaqeeq se, Sayyidina Abdullah ibn Mas'ud aur Abu Musa Al-Ash'ari (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Shaqiq, from Abdullah ibn Mas'ud and Abu Musa Al-Ash'ari (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Junubi Ke Tayammum Par Mubahisa", text: "Abu Musa ne Ibn Mas'ud se poocha: 'Agar kisi shakhs ko janabat laahiq ho aur ek maheena paani na mile toh kya woh Tayammum kar ke namaz padhe?' Ibn Mas'ud ne ahtiyatan farmaya: 'Nahi, agar hum aisi ijazat dein toh log sardi lagte hi wudu chhod kar Tayammum karne lagenge!'" },
      { label: "Ammar (رضي الله عنه) Ki Hadith Ki Daleel", text: "Abu Musa ne farmaya: 'Aapne Ammar ki hadith nahi suni jo unhone Umar (رضي الله عنه) ke samne bayan ki thi?' Ibn Mas'ud ne farmaya: 'Kya tumne nahi dekha ke Umar us par mutma'in nahi hue the?'" }
    ],
    englishBullets: [
      { label: "Debate on Tayammum for Janabah", text: "Abu Musa asked Ibn Mas'ud whether a person in janabah who cannot find water for a month may perform Tayammum. Ibn Mas'ud cautiously feared people would abandon water at the slightest cold." },
      { label: "Citing Ammar's Hadith", text: "Abu Musa cited Ammar's experience related before Umar. Ibn Mas'ud noted that Umar had not felt fully convinced by Ammar's recollection at the time." }
    ],
    summaryHinglish: "Sahaba-e-Kiram deen ki ahtiyat aur nusoos ki tehqeeq mein nihayat sanjeedah the; baad mein tamam ummat ka ittefaq hua ke junubi ke liye bhi Tayammum bilkul jaiz hai.",
    summaryEnglish: "Scholarly debates among Companions demonstrated deep caution; consensus ultimately settled that Tayammum is valid for major impurity just as for minor impurity."
  },
  {
    id: 140,
    narrator: "Riwayat hai: Shaqeeq se, Abu Musa aur Abdullah ibn Mas'ud ke hawale se:",
    narratorEnglish: "Narrated by Shaqiq, from Abu Musa and Abdullah ibn Mas'ud:",
    hinglishBullets: [
      { label: "Surah Ma'idah Ki Aayat", text: "Abu Musa ne Ibn Mas'ud se daleel di: 'Surah Ma'idah ki aayat (5:6) mein Allah ne saaf farmaya hai ke agar tum junubi ho aur paani na pao toh paak mitti se Tayammum karo.'" }
    ],
    englishBullets: [
      { label: "Surah Al-Ma'idah Evidence", text: "Abu Musa cited the explicit Qur'anic verse (5:6) mandating Tayammum with pure soil when water is unavailable for both minor and major impurity." }
    ],
    summaryHinglish: "Quran-e-Majeed ki nass-e-qata'ee har ikhtilaf ka aakhri faisla karti hai.",
    summaryEnglish: "The definitive text of the Qur'an remains the supreme arbiter of all jurisprudential deliberations."
  },
  {
    id: 141,
    narrator: "Riwayat hai: Abdur-Rahman ibn Abza se, unke walid ke hawale se:",
    narratorEnglish: "Narrated by Abdur-Rahman ibn Abza, from his father:",
    hinglishBullets: [
      { label: "Ammar Aur Umar Ka Waqia", text: "Ek aadmi Umar (رضي الله عنه) ke paas aaya aur bola: Mujhe janabat ho gayi aur paani nahi mila. Umar ne kaha: 'Namaz na padho.' Ammar ne farmaya: 'Aye Ameer-ul-Momineen! Kya aapko yaad nahi jab main aur aap ek safar mein the aur humein janabat ho gayi?'" },
      { label: "Mitti Mein Lotna Aur Nabi (ﷺ) Ka Tareeqa", text: "Ammar ne farmaya: 'Aapne namaz nahi padhi thi aur maine mitti mein janwar ki tarah lot-pot ho kar namaz padhi thi. Phir Nabi (ﷺ) ne farmaya: Tumhare liye bas itna kaafi tha ke dono haath zameen par maarte, phoonk maar kar chehre aur hatheliyon ka masah kar lete!'" }
    ],
    englishBullets: [
      { label: "Ammar Reminding Umar", text: "A man told Umar that he became impure without finding water. Ammar reminded Umar: 'Do you not remember when you and I were on an expedition and became junubi?'" },
      { label: "Rolling in Dust vs Correct Method", text: "Ammar recalled: 'You did not pray, but I rolled in the dust like a beast and prayed. The Prophet (ﷺ) then taught me: It was enough to strike the earth with your palms, blow on them, and wipe your face and hands!'" }
    ],
    summaryHinglish: "Tayammum ka sunnat tareeqa: ek martaba paak mitti par hatheliyan maarna, mitti jhaad kar chehre aur dono hatheliyon ka masah karna hai; poore jism par mitti malna zaroori nahi.",
    summaryEnglish: "The authentic method of Tayammum: striking clean earth once, blowing off excess dust, and wiping the face and hands."
  },
  {
    id: 142,
    narrator: "Riwayat hai: Abdur-Rahman ibn Abza se, unke walid ke hawale se:",
    narratorEnglish: "Narrated by Abdur-Rahman ibn Abza, from his father:",
    hinglishBullets: [
      { label: "Umar (رضي الله عنه) Ka Zimma Ammar Par Chhodna", text: "Umar ne farmaya: 'Allah se daro aye Ammar!' Ammar ne farmaya: 'Agar aap chahein toh main yeh hadith aainda kisi se bayan na karoon.' Umar ne farmaya: 'Nahi, jis baat ka zimma tumne liya hai hum uska zimma tum par hi chhodte hain (bayan karo).'" }
    ],
    englishBullets: [
      { label: "Umar's Deference to Ammar", text: "Umar said: 'Fear Allah, O Ammar!' Ammar replied: 'If you wish, I will not narrate it again.' Umar replied: 'Nay, we leave you responsible for what you have taken upon yourself (narrate it).'" }
    ],
    summaryHinglish: "Sahaba-e-Kiram ikhtilaf ke bawajood sachai aur sahaba ki riwayat ka poora ahtiram karte the.",
    summaryEnglish: "The Companions demonstrated profound mutual respect, allowing trustworthy narrators to relate what they preserved."
  },
  {
    id: 143,
    narrator: "Riwayat hai: Umair (Ibn Abbas ke azaad kardah ghulam) se:",
    narratorEnglish: "Narrated by Umair (freed slave of Ibn Abbas):",
    hinglishBullets: [
      { label: "Bir-e-Jamal Ka Waqia", text: "Nabi Kareem (ﷺ) Bir-e-Jamal ki janib se tashreef la rahe the. Ek shakhs ne aage badh kar salam kiya, Aap (ﷺ) ne foran jawab nahi diya balki deewar ki taraf ja kar chehre aur haathon ka Tayammum kiya aur phir salam ka jawab marhamat farmaya." }
    ],
    englishBullets: [
      { label: "Encounter at Bi'r Jamal", text: "The Prophet (ﷺ) was returning from Bi'r Jamal when a man greeted him with Salam. He did not immediately answer until he approached a wall, performed Tayammum on his face and hands, and then returned the greeting." }
    ],
    summaryHinglish: "Allah ka zikr aur salam ka jawab ba-wudu ya Tayammum ke sath ada karna azeem aadaab-e-nabawi ka hissa hai.",
    summaryEnglish: "Responding to greetings and uttering Divine remembrance in a state of ritual purity is a sublime Prophetic etiquette."
  },
  {
    id: 144,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Peshab Ke Baad Salam Ka Jawab", text: "Ek shakhs ne us waqt Rasoolullah (ﷺ) ko salam kiya jab Aap peshab farma rahe the. Aap (ﷺ) ne us waqt tak jawab nahi diya jab tak farigh ho kar pak na ho gaye." }
    ],
    englishBullets: [
      { label: "Greeting While Relieving Oneself", text: "A person passed by and offered Salam while the Prophet (ﷺ) was urinating. The Prophet did not respond until he had concluded and cleansed himself." }
    ],
    summaryHinglish: "Qazaye hajat ke dauran salam karna ya jawab dena makrooh hai taake Allah ke naam ki be-adbi na ho.",
    summaryEnglish: "It is disliked to offer or return Islamic greetings while attending to bodily needs, venerating Allah's Holy Name."
  },
  {
    id: 145,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Gali Mein Chhup Kar Nikal Jaana", text: "Rasoolullah (ﷺ) se Madina ki ek gali mein meri mulaqat hui jabke main janabat ki halat mein tha. Main sharam ke maare chupke se peechay hat gaya aur ja kar ghusl kiya." },
      { label: "Al-Mu'minu La Yanjus", text: "Jab main wapas aaya toh Aap (ﷺ) ne poocha: 'Abu Hurairah kahan the?' Maine arz kiya: 'Main junubi tha, isliye maine napak halat mein Aapke sath baithna pasand na kiya.' Aap (ﷺ) ne farmaya: 'SubhanAllah! Momin kabhi napak nahi hota!'" }
    ],
    englishBullets: [
      { label: "Slipping Away in Janabah", text: "Abu Hurairah encountered the Prophet (ﷺ) in a street of Medina while in major ritual impurity. Shy, he quietly slipped away to take a bath." },
      { label: "A Believer Never Becomes Impure", text: "When he returned, the Prophet asked where he had gone. Abu Hurairah explained that he disliked sitting with the Prophet while junubi. The Prophet (ﷺ) exclaimed: 'SubhanAllah! A believer never becomes impure!'" }
    ],
    summaryHinglish: "Musalman ka jism aur wujood zaati taur par hamesha pak hai; janabat ek aariji shar'ee halat hai jo insaan ko ganda ya achhoot nahi banati.",
    summaryEnglish: "A believer is intrinsically clean in essence and body; major ritual impurity is merely an abstract legal status that never renders a human being untouchable or impure."
  },
  {
    id: 146,
    narrator: "Riwayat hai: Sayyidina Hudhaifah ibn Al-Yaman (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Hudhaifah ibn Al-Yaman (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hudhaifah (رضي الله عنه) Ka Waqia", text: "Rasoolullah (ﷺ) se meri mulaqat hui, Aapne dast-e-mubarak aage badhaya toh maine kaha: Main junubi hoon. Aap (ﷺ) ne farmaya: 'Momin napak nahi hota!' aur musafaha farmaya." }
    ],
    englishBullets: [
      { label: "Handshake in Janabah", text: "The Prophet (ﷺ) extended his hand to shake hands with Hudhaifah, who remarked: 'I am junubi.' The Prophet said: 'A believer does not become impure!' and clasped his hand." }
    ],
    summaryHinglish: "Halat-e-janabat mein musafaha karna aur milna milana bila-karahat jaiz hai.",
    summaryEnglish: "Shaking hands and social interaction while in major ritual impurity is completely lawful and free of blame."
  },
  {
    id: 147,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Har Lamha Zikr-e-Ilahi", text: "Rasoolullah (ﷺ) har ghadi, har haal aur har lamhe mein Allah Ta'ala ka zikr farmate rehte the." }
    ],
    englishBullets: [
      { label: "Continuous Divine Remembrance", text: "The Messenger of Allah (ﷺ) used to remember Allah at all times and under all circumstances." }
    ],
    summaryHinglish: "Dil o zaban se Allah ka zikr har haal mein jaiz hai, chahe insaan ba-wudu ho ya be-wudu.",
    summaryEnglish: "Remembering Allah in heart and tongue is praiseworthy in all conditions, whether in a state of ablution or otherwise."
  },
  {
    id: 148,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bait-ul-Khala Ke Baad Khana", text: "Rasoolullah (ﷺ) qazaye hajat se bahar tashreef laaye toh Aapko khana pesh kiya gaya. Sahaba ne pucha: 'Kya hum wudu ka paani layein?'" },
      { label: "Wudu Sirf Namaz Ke Liye", text: "Aap (ﷺ) ne farmaya: 'Mujhe wudu ka hukm us waqt diya gaya hai jab main namaz ke liye khada hoon.'" }
    ],
    englishBullets: [
      { label: "Eating After Privy", text: "The Messenger of Allah (ﷺ) emerged from relieving himself and food was presented to him. Companions asked: 'Shall we fetch water for ablution?'" },
      { label: "Wudu Mandated for Prayer", text: "He replied: 'I have only been commanded to perform wudu when I stand up for prayer.'" }
    ],
    summaryHinglish: "Qazaye hajat ke baad sirf haath dho kar khana khana jaiz hai; har khane se pehle shara'an mukammal wudu farz nahi hai.",
    summaryEnglish: "Eating after using the privy without performing ritual ablution is lawful, as wudu is specifically mandated for prayer."
  },
  {
    id: 149,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Majlis Ka Waqia", text: "Hum Rasoolullah (ﷺ) ke sath the jab Aap farigh ho kar tashreef laaye aur baghair wudu ke khana tanawul farmaya." }
    ],
    englishBullets: [
      { label: "Dining in Company", text: "We were with the Prophet (ﷺ) when he returned from relieving himself and partook of food without making wudu." }
    ],
    summaryHinglish: "Deen-e-Islam insanon par mushkil pabandiyan nahi lagata balki sehoolat muhayya karta hai.",
    summaryEnglish: "Islam relieves humans of artificial burdens, prioritizing practical convenience in non-devotional matters."
  },
  {
    id: 150,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sawaal Aur Nabi (ﷺ) Ka Jawab", text: "Sahaba ne poocha: 'Kya Aap wudu nahi karenge?' Aap (ﷺ) ne farmaya: 'Kya mujhe namaz padhni hai jo main wudu karoon?!'" }
    ],
    englishBullets: [
      { label: "Why Wudu When Not Praying", text: "When asked if he would perform ablution, the Prophet (ﷺ) remarked: 'Am I going to pray that I should perform ablution?!'" }
    ],
    summaryHinglish: "Khane peene ke liye wudu shart nahi hai, albatta haathon ki safai zaroori hai.",
    summaryEnglish: "Ablution is not a prerequisite for eating, though washing the hands remains good hygiene."
  },
  {
    id: 151,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Yeh riwayat bhi wahi sabaq deti hai ke qazaye hajat ke baad khane ke liye wudu ki shart nahi hai." }
    ],
    englishBullets: [
      { label: "Corroborated Dining Practice", text: "Reinforces through another chain that ritual wudu is not required before consuming meals." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke aamaal mein aasaani ka pehlu hamesha numaya raha.",
    summaryEnglish: "The Prophet's lifestyle consistently illuminated paths of simplicity and ease for his followers."
  },
  {
    id: 152,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bait-ul-Khala Mein Dakhil Hone Ki Dua", text: "Rasoolullah (ﷺ) jab bait-ul-khala (shauchalay) mein dakhil hote toh yeh dua padhte the: 'Allahumma inni a'udhu bika minal-khubuthi wal-khaba'ith' (Aye Allah! Main khabees nar aur mada jinno/shayateen se Teri panah maangta hoon)." }
    ],
    englishBullets: [
      { label: "Supplication Before Entering Privy", text: "Whenever the Messenger of Allah (ﷺ) entered the privy, he would supplicate: 'O Allah, I seek refuge with You from all wicked male and female evil spirits (devils).'" }
    ],
    summaryHinglish: "Bait-ul-khala jaisi jagahon par shayateen ka basera hota hai, isliye wahan dakhil hote waqt masnoon dua padhna hifazat ka qila hai.",
    summaryEnglish: "Uttering the Prophetic prayer before entering restrooms erects a spiritual shield against unseen harmful entities."
  },
  {
    id: 153,
    narrator: "Riwayat hai: Abdul Aziz se, Sayyidina Anas ibn Malik (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated from Abdul Aziz, via Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dua Ki Hifazat", text: "Is sanad mein bhi wahi kalmaat marwi hain ke dakhil hone se qabl Allah ki panah talab ki jaye." }
    ],
    englishBullets: [
      { label: "Preserving the Supplication", text: "Recorded with another reliable chain affirming the invocation of refuge prior to entering washrooms." }
    ],
    summaryHinglish: "Subah o shaam aur har mauqe par masnoon duayein padhna momin ki dhaal hai.",
    summaryEnglish: "Reciting prophetic invocations in daily routines serves as an impenetrable armor for the soul."
  },
  {
    id: 154,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Isha Ki Namaz Ka Intezar", text: "Namaz khadi ki gayi magar Rasoolullah (ﷺ) ek shakhs se aahista aahista sar-goshi farma rahe the. Log kafi der tak intezar karte rahe yahan tak ke kuch log neend ki jhonk mein aa gaye, phir Aapne aakar baghair wudu namaz padhai." }
    ],
    englishBullets: [
      { label: "Waiting for Isha Prayer", text: "The call for prayer was made, but the Messenger of Allah (ﷺ) was quietly conversing in private with a man. The people waited so long that some nodded off, then he led them in prayer without renewing ablution." }
    ],
    summaryHinglish: "Baithe baithe oongh ya jhapki aane se wudu nahi tootta jab tak badan zameen par jam kar betha rahe.",
    summaryEnglish: "Dozing or nodding off while firmly seated upright does not invalidate ritual ablution."
  },
  {
    id: 155,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Raat Ki Takhfeer", text: "Nabi (ﷺ) ki guftagu lambi ho gayi yahan tak ke Sahaba-e-Kiram baithe baithe so gaye, phir uth kar wudu kiye baghair namaz ada farmai." }
    ],
    englishBullets: [
      { label: "Late Night Delay", text: "The Prophet's conference prolonged until the Companions nodded off while seated; they then arose and prayed without re-performing ablution." }
    ],
    summaryHinglish: "Baithe hue halat mein neend aane par wudu qayam rehta hai kyunki maq'ad zameen se munsalik rehti hai.",
    summaryEnglish: "Remaining seated while nodding off preserves the state of purity because the body posture prevents involuntary emissions."
  },
  {
    id: 156,
    narrator: "Riwayat hai: Qatadah se, Sayyidina Anas ibn Malik (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Qatadah, from Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahaba Ke Sar Jhuk Jaana", text: "Sahaba Rasoolullah (ﷺ) ke intezar mein baithe hote yahan tak ke neend se unke sar jhuk jaate the, phir woh uthte aur bila wudu namaz padh lete the." }
    ],
    englishBullets: [
      { label: "Heads Nodding in Waiting", text: "The Companions waited for the Messenger of Allah (ﷺ) until their heads nodded with drowsiness; they would then stand and pray without ablution." }
    ],
    summaryHinglish: "Yeh riwayat is masle par thos daleel hai ke mamooli oongh se wudu nahi tootta.",
    summaryEnglish: "Conclusive textual evidence proving that light nodding or dozing does not nullify ritual purity."
  },
  {
    id: 157,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Isha Ki Takhfeer Aur Dars", text: "Aadhi raat ke qareeb Nabi (ﷺ) tashreef laaye aur Sahaba ko namaz padhai jinhone intezar mein oongh li thi, aur kisi ne naya wudu nahi kiya." }
    ],
    englishBullets: [
      { label: "Near Midnight Gathering", text: "The Prophet (ﷺ) arrived late near midnight and led the congregation who had dozed while waiting, without requiring anyone to renew ablution." }
    ],
    summaryHinglish: "Kitab-ul-Haid ki yeh aakhri hadith taharat ke wasee' aur asan usoolon par mukammal hoti hai jo ummat ke liye rahamat hain.",
    summaryEnglish: "The concluding hadith of the Book of Menstruation elegantly encapsulates the expansive mercy and clarity of Islamic purification."
  }
];

let out = `// Sahih Muslim Book 3: Part 4 (Hadiths 121 to 157)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b3Part4Curated = {\n`;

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

fs.writeFileSync('scripts/curated-b3-part4.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b3-part4.mjs for 37 hadiths!');
