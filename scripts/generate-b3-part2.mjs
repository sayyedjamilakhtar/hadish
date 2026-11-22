import fs from 'fs';

const allHadiths = JSON.parse(fs.readFileSync('scratch/b3_all_src.json', 'utf8'));
const h = (id) => allHadiths.find(x => x.id === id);

const p2Definitions = [
  {
    id: 41,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghusl-e-Janabat Ki Tarteeb", text: "Sayyidatuna Aisha (رضي الله عنها) ne wazahat farmai ke Rasoolullah (ﷺ) ghusl-e-janabat mein pehle apne haath dhote, sharmgah ki safai karte, phir namaz jaisa wudu farmate aur sar par teen martaba paani bahaate the." }
    ],
    englishBullets: [
      { label: "Sequence of Bathing", text: "Aisha confirmed that the Prophet (ﷺ) meticulously followed this sequence: washing hands, cleansing private parts, performing prayer wudu, and pouring three handfuls over the head." }
    ],
    summaryHinglish: "Ghusl-e-janabat mein sunnat tarteeb ka lehaaz rakhna ibadat mein khushoo aur jismaani safai ka behtareen tareeqa hai.",
    summaryEnglish: "Adhering to the Prophetic sequence during ghusl unites ritual devotion with thorough physical cleanliness."
  },
  {
    id: 42,
    narrator: "Riwayat hai: Hisham ibn Urwah se, unke walid aur Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Hisham ibn Urwah, via his father, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Masnoon Ghusl Ki Sanad", text: "Is riwayat mein bhi Sayyidatuna Aisha se Rasoolullah (ﷺ) ke ghusl-e-janabat ka mukammal tareeqa marwi hai jisme sar ke baalon ki jadhon tak paani pahunchane ka zikr hai." }
    ],
    englishBullets: [
      { label: "Transmission of Ghusl", text: "Transmitted via another authentic chain emphasizing the Prophet's care in penetrating water to the roots of his hair during ghusl." }
    ],
    summaryHinglish: "Sar ke baalon ki jadhon tak paani ka pahunchna ghusl ke durust hone ke liye intehayi ahem hai.",
    summaryEnglish: "Ensuring water thoroughly wets the scalp and hair roots is essential for the validity of the ritual bath."
  },
  {
    id: 43,
    narrator: "Riwayat hai: Urwah ibn Az-Zubair se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Urwah ibn Az-Zubair, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Doodh Ke Bartan Jaisa Paani", text: "Rasoolullah (ﷺ) jab ghusl farmate toh doodh dohne ke pyale (Hilab) jitna paani mangwate the." },
      { label: "Sar Ke Daayein Aur Baayein Hissa Dhona", text: "Aap (ﷺ) apne haath mein paani le kar pehle sar ke daayein hisse par daalte, phir baayein hisse par, aur phir dono haathon se sar ke darmiyan par paani bahaate the." }
    ],
    englishBullets: [
      { label: "Vessel Like a Milking Bowl", text: "When taking a bath from janabah, the Messenger of Allah (ﷺ) would call for a vessel holding water comparable to a milking bowl." },
      { label: "Right Side then Left", text: "He poured water first over the right side of his head, then the left side, and then poured over the center of his head with both hands." }
    ],
    summaryHinglish: "Ghusl mein sar ke daayein janib se shuru karna aur kam paani ke sath ba-kifayat ghusl karna sunnat hai.",
    summaryEnglish: "Starting with the right side of the head and bathing water-consciously with moderation is an authentic Sunnah."
  },
  {
    id: 44,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se, unki khala Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him), from his maternal aunt Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghusl Ka Paani Rakhna", text: "Maine Rasoolullah (ﷺ) ke liye ghusl ka paani rakha. Aap (ﷺ) ne daayein haath se baayein haath par do ya teen martaba paani ulat kar haath dhoye." },
      { label: "Zameen Par Haath Ragadna", text: "Phir sharmgah dhoi, phir apna haath zameen ya deewar par do ya teen baar ragada taake bo ya gandagi door ho jaye." },
      { label: "Wudu Aur Ghusl", text: "Phir kulli ki, naak mein paani daala, chehra aur haath dhoye, sar par paani bahaaya aur aakhir mein poore jism ko dho kar alag hat kar paon dhoye." },
      { label: "Kapda (Tauliya) Na Lena", text: "Maine Aap (ﷺ) ko khushk karne ke liye kapda (towel) pesh kiya, toh Aap (ﷺ) ne use qabool na kiya aur haath se paani jhadte hue tashreef le gaye." }
    ],
    englishBullets: [
      { label: "Preparing Ghusl Water", text: "Maimuna narrated: I placed water for the Messenger of Allah (ﷺ). He poured water with his right hand onto his left two or three times and washed them." },
      { label: "Cleansing Hand on Earth", text: "He washed his private parts, then rubbed his hand against the ground or wall twice or thrice for thorough purification." },
      { label: "Performing Ablution and Bath", text: "He rinsed his mouth, washed his nose, face, and forearms, poured water over his head and body, and stepped aside to wash his feet." },
      { label: "Declining the Towel", text: "I brought him a cloth (towel) to dry himself, but he declined it and shook off the excess water with his hands." }
    ],
    summaryHinglish: "Maimuna (رضي الله عنها) ki yeh riwayat ghusl-e-janabat ki tafseel ka khazana hai; istinja ke baad haath ko mitti ya saabun se ragadna aur tauliye ka istemal na karna jaiz o masnoon hai.",
    summaryEnglish: "Maimuna's narration provides a comprehensive blueprint of Prophetic ghusl, illustrating thorough cleansing, hygienic hand-rubbing, and the choice to air-dry without a towel."
  },
  {
    id: 45,
    narrator: "Riwayat hai: A'mash se, Salim, Kuraib, Ibn Abbas aur Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through A'mash, via Salim, Kuraib, Ibn Abbas, and Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Parda Aur Hifazat", text: "Maimuna (رضي الله عنها) ne bayan farmaya ke unhone Rasoolullah (ﷺ) ke liye ghusl ka parda kiya jab Aap (ﷺ) ghusl farma rahe the." }
    ],
    englishBullets: [
      { label: "Providing a Curtain", text: "Maimuna stated that she drew a protective curtain for the Messenger of Allah (ﷺ) while he was performing the ritual bath." }
    ],
    summaryHinglish: "Ghusl karte waqt parde ka mukammal ahtimam karna haya aur shariat ka ahem taqaza hai.",
    summaryEnglish: "Ensuring complete privacy and screening while bathing is an indispensable virtue of Islamic decorum."
  },
  {
    id: 46,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se, Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him), from Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghusl Ki Wazahat", text: "Is riwayat mein bhi Maimuna (رضي الله عنها) ne Rasoolullah (ﷺ) ke ghusl, wudu aur kapda laane par haath se ishara karke inkar karne ka zikr farmaya hai." }
    ],
    englishBullets: [
      { label: "Detail of Refusing Towel", text: "Corroborated by another narration from Maimuna describing the Prophet's bath and his gentle gesture declining the drying cloth." }
    ],
    summaryHinglish: "Ghusl ke baad badan se paani tauliye se saaf karna ya haath se jhadna dono amr bilkul jaiz hain.",
    summaryEnglish: "Drying oneself with a towel or letting the water air-dry naturally are both permissible choices in Islam."
  },
  {
    id: 47,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Bartan Mein Haath Daalne Se Pehle", text: "Rasoolullah (ﷺ) ghusl-e-janabat ke waqt bartan mein haath daalne se pehle apne dono haath teen martaba dhote the." }
    ],
    englishBullets: [
      { label: "Washing Hands Before Dipping", text: "The Messenger of Allah (ﷺ) washed his hands three times before dipping them into the water vessel for ghusl." }
    ],
    summaryHinglish: "Paani ke bartan mein haath daalne se qabl haathon ko teen baar dhona paani ki pakeezgi bachane ke liye zaroori hai.",
    summaryEnglish: "Washing the hands thrice before immersing them into water vessels preserves water purity."
  },
  {
    id: 48,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Faraq Bartan Se Ghusl", text: "Rasoolullah (ﷺ) ek makhsoos bartan se ghusl farmate the jise 'Faraq' kaha jata tha (jisme taqreeban 3 Sa' paani aata tha)." }
    ],
    englishBullets: [
      { label: "Bathing from a Faraq", text: "The Messenger of Allah (ﷺ) washed himself with water from a vessel known as a 'Faraq' (holding approximately three Sa' of water)." }
    ],
    summaryHinglish: "Ghusl ke liye paani ka mehdood paimana istemal karna is baat ki daleel hai ke shariat israaf (water wastage) ko napasand karti hai.",
    summaryEnglish: "Using a measured basin for bathing demonstrates the Sunnah of water conservation and the prohibition of waste."
  },
  {
    id: 49,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ek Hi Faraq Se Dono Ka Ghusl", text: "Sayyidatuna Aisha ne farmaya: Main aur Rasoolullah (ﷺ) dono ek hi bartan (Faraq) se ghusl farmate the." }
    ],
    englishBullets: [
      { label: "Both Spouses Sharing a Single Vessel", text: "Aisha narrated: 'I and the Messenger of Allah (ﷺ) took a bath together from a single vessel called Faraq.'" }
    ],
    summaryHinglish: "Shohar aur biwi ka ek hi bartan se ek sath ghusl karna bilkul jaiz aur baais-e-barkat o muhabbat hai.",
    summaryEnglish: "Husband and wife bathing together from a single vessel is fully permissible and strengthens marital love."
  },
  {
    id: 50,
    narrator: "Riwayat hai: Abu Salama ibn Abdur-Rahman se:",
    narratorEnglish: "Narrated by Abu Salama ibn Abdur-Rahman:",
    hinglishBullets: [
      { label: "Aisha (رضي الله عنها) Se Masla Puchna", text: "Main aur Sayyidatuna Aisha ke razai bhai unki khidmat mein hazir hue. Unke bhai ne Rasoolullah (ﷺ) ke ghusl ke bare mein daryaft kiya." },
      { label: "Parde Ke Peechay Amal Kar Ke Dikhana", text: "Aisha (رضي الله عنها) ne takhmeenan ek Sa' paani ka bartan mangwaya, parde ke peeche ja kar ghusl kiya aur apne sar par paani daala (taake seekhne wale ko paani ki miqdar ka ilm ho sake)." }
    ],
    englishBullets: [
      { label: "Inquiring About Ghusl", text: "Abu Salama and Aisha's foster brother visited Aisha. Her brother asked about the Prophet's bath." },
      { label: "Demonstration Behind a Curtain", text: "Aisha called for a vessel holding approximately one Sa' of water and took a bath behind a curtain to demonstrate the modest volume of water needed." }
    ],
    summaryHinglish: "Deeni ahkaam ki taleem parde aur shariat ke aadaab ke daire mein rehte hue amali taur par dena sahaba aur ummahat-ul-momineen ka tareeqa tha.",
    summaryEnglish: "Educating students through practical demonstration while strictly preserving modesty and privacy reflects Prophetic wisdom."
  },
  {
    id: 51,
    narrator: "Riwayat hai: Salama ibn Abdur-Rahman se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Salama ibn Abdur-Rahman, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ek Sa' Paani Ka Paimana", text: "Nabi Kareem (ﷺ) ka ghusl ek Sa' paani se mukammal ho jata tha." }
    ],
    englishBullets: [
      { label: "One Sa' Volume", text: "The Messenger of Allah (ﷺ) performed his complete ritual bath with just one Sa' of water." }
    ],
    summaryHinglish: "Kam paani mein behtareen safai hasil karna sunnat-e-nabawi ka ahem hissa hai.",
    summaryEnglish: "Achieving thorough purity with minimal water is an essential aspect of the Prophetic tradition."
  },
  {
    id: 52,
    narrator: "Riwayat hai: Hafsa bint Abdur-Rahman ibn Abi Bakr se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Hafsa bint Abdur-Rahman, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Teen Mudd Paani", text: "Sayyidatuna Aisha ne bataya ke main aur Nabi Kareem (ﷺ) ek aise bartan se ghusl karte the jisme teen mudd ya uske qareeb paani aata tha." }
    ],
    englishBullets: [
      { label: "Three Mudd Vessel", text: "Aisha stated that she and the Prophet (ﷺ) bathed together from a single vessel containing roughly three Mudd of water." }
    ],
    summaryHinglish: "Thode se paani mein dono ka ghusl kar lena Nabi (ﷺ) ke gharane ki sadgi aur kifayat-sha'ari ka saboot hai.",
    summaryEnglish: "Both spouses completing their bath with a small quantity of water testifies to the simplicity and moderation of the Prophetic household."
  },
  {
    id: 53,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Haathon Ka Takraao", text: "Main aur Rasoolullah (ﷺ) ek hi bartan se ghusl karte the aur hamare haath us bartan mein baari baari padte the." }
    ],
    englishBullets: [
      { label: "Alternating Hands in Vessel", text: "I and the Messenger of Allah (ﷺ) bathed from the same vessel, our hands alternating as we dipped into the water." }
    ],
    summaryHinglish: "Junubi ka haath agar saaf ho aur paani mein pade toh paani napak nahi hota balki musta'mal aur pak rehta hai.",
    summaryEnglish: "Immersing clean hands into water during janabah does not pollute the water; it remains purely cleansing."
  },
  {
    id: 54,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Shauq Aur Mohabbat Ka Manzar", text: "Main aur Rasoolullah (ﷺ) ek hi bartan se ghusl karte the aur ek doosre par sabqat le jaate the. Aap (ﷺ) farmate: 'Mere liye paani chhod do', aur main kehti: 'Mere liye paani chhod dijiye!'" }
    ],
    englishBullets: [
      { label: "Playful Affection While Bathing", text: "The Prophet (ﷺ) and I bathed together from one vessel, competing affectionately. He would say: 'Leave some for me!' and I would say: 'Leave some for me!'" }
    ],
    summaryHinglish: "Shohar aur biwi ke darmian ghusl ke waqt yeh shigufta aur pakeezah dildari unke aala husn-e-muasharat ki nishani hai.",
    summaryEnglish: "Playful, loving banter between spouses while sharing water exemplifies the profound warmth of the Islamic marriage."
  },
  {
    id: 55,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se, Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him), from Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Maimuna (رضي الله عنها) Ka Bayan", text: "Sayyidatuna Maimuna ne khabar di ke unhone aur Nabi Kareem (ﷺ) ne ek hi bartan se ghusl-e-janabat kiya." }
    ],
    englishBullets: [
      { label: "Maimuna's Bath with Prophet", text: "Maimuna reported that she and the Prophet (ﷺ) took a bath from a single water basin." }
    ],
    summaryHinglish: "Muta'addid azwaaj-e-mutahharat ki riwayat se sabit hai ke ek bartan se ghusl karna musalsal sunnat tha.",
    summaryEnglish: "Narrations from multiple wives establish that sharing bathwater from one basin was an enduring Prophetic practice."
  },
  {
    id: 56,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bacha Hua Paani", text: "Rasoolullah (ﷺ) ne Sayyidatuna Maimuna (رضي الله عنها) ke ghusl se bache hue paani ke sath ghusl farmaya." }
    ],
    englishBullets: [
      { label: "Bathing with Surplus Water", text: "The Messenger of Allah (ﷺ) performed ghusl using the water left over by Maimuna." }
    ],
    summaryHinglish: "Biwi ke ghusl ke baad bacha hua paani shohar ke liye aur shohar ka bacha hua biwi ke liye istemal karna bila-karahat jaiz hai.",
    summaryEnglish: "Surplus water left over by one spouse remains pure and entirely permissible for the other to use."
  },
  {
    id: 57,
    narrator: "Riwayat hai: Zainab bint Abi Salama se, Umm-ul-Momineen Umm Salama (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Zainab bint Abi Salama, from Umm-ul-Momineen Umm Salama (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Umm Salama (رضي الله عنها) Ka Ghusl", text: "Umm Salama ne farmaya: Main aur Rasoolullah (ﷺ) dono ek hi bartan se ghusl-e-janabat karte the." }
    ],
    englishBullets: [
      { label: "Umm Salama's Joint Bath", text: "Umm Salama reported: 'I and the Messenger of Allah (ﷺ) bathed together from a single vessel due to sexual impurity.'" }
    ],
    summaryHinglish: "Umm Salama (رضي الله عنها) ki yeh riwayat bhi is amr ki mazboot ta'eed karti hai.",
    summaryEnglish: "Umm Salama's testimony further reinforces the legal consensus regarding joint spousal bathing."
  },
  {
    id: 58,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Paanch Makkook Paani", text: "Rasoolullah (ﷺ) paanch makkook (mudd) paani se ghusl farmate aur ek makkook se wudu farmate the." }
    ],
    englishBullets: [
      { label: "Five Makkuk for Bath", text: "The Messenger of Allah (ﷺ) took a bath with five makkuk (mudd) and performed wudu with one makkuk." }
    ],
    summaryHinglish: "Makkook ek paimana tha jo mudd ke barabar hota tha; Nabi (ﷺ) ne hamesha mehdood paani se pakeezgi hasil farmai.",
    summaryEnglish: "The Prophet (ﷺ) consistently observed strict moderation, using approximately one mudd for wudu and five for ghusl."
  },
  {
    id: 59,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ek Mudd Se Wudu Aur Ek Sa' Se Ghusl", text: "Nabi Kareem (ﷺ) ek mudd (taqreeban aadha kilo) paani se wudu karte the aur ek Sa' se le kar paanch mudd tak paani se ghusl farmate the." }
    ],
    englishBullets: [
      { label: "One Mudd for Wudu, One Sa' for Ghusl", text: "The Prophet (ﷺ) performed ablution with one mudd of water and took a bath with one sa' up to five mudd." }
    ],
    summaryHinglish: "Yeh hadith israaf-e-aab (water wastage) ke khilaf deen-e-Islam ka azeem tareen sabaq hai.",
    summaryEnglish: "This hadith provides an enduring Islamic environmental and spiritual lesson against the wastage of water."
  },
  {
    id: 60,
    narrator: "Riwayat hai: Sayyidina Safeenah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Safina (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghusl Aur Wudu Ki Miqdar", text: "Rasoolullah (ﷺ) ek Sa' paani se ghusl karte the aur ek mudd se wudu farmate the." }
    ],
    englishBullets: [
      { label: "Measured Water Volume", text: "The Messenger of Allah (ﷺ) bathed with one Sa' of water and performed ablution with one Mudd." }
    ],
    summaryHinglish: "Safeenah (رضي الله عنه) ki riwayat se bhi wahi mustanad miqdar sabit hoti hai.",
    summaryEnglish: "Safina's narration establishes the definitive Prophetic measurement of water for daily rituals."
  },
  {
    id: 61,
    narrator: "Riwayat hai: Sayyidina Safeenah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Safeenah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sawaal Aur Safeenah Ka Jawab", text: "Ek shakhs ne Safeenah (رضي الله عنه) se pucha ke ghusl ke liye kitna paani kaafi hai? Unhone farmaya: 'Ek Sa'.' Us shakhs ne kaha: 'Yeh mere liye kaafi nahi hota.' Safeenah ne farmaya: 'Yeh un zaat (Rasoolullah ﷺ) ke liye kaafi ho jata tha jinke baal tum se zyada the aur jo tum se behtar the!'" }
    ],
    englishBullets: [
      { label: "Objection and Wise Rebuttal", text: "A man remarked that one Sa' was insufficient for him. Safina retorted: 'It was sufficient for the one who had more hair than you and was far superior to you (the Prophet ﷺ)!'" }
    ],
    summaryHinglish: "Waswasay aur fizool-kharchi ko chhod kar sunnat-e-nabawi par iktifa karna hi asal deendaari aur kamyabi hai.",
    summaryEnglish: "Rejecting obsessive doubts and excessive water consumption in favor of the Sunnah is the essence of true piety."
  },
  {
    id: 62,
    narrator: "Riwayat hai: Sayyidina Jubair ibn Mut'im (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jubair ibn Mut'im (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahaba Ka Mubahisa", text: "Sahaba-e-Kiram Rasoolullah (ﷺ) ke paas ghusl ke bare mein guftagu kar rahe the." },
      { label: "Nabi (ﷺ) Ka Amal", text: "Rasoolullah (ﷺ) ne farmaya: 'Raha main, toh main apne sar par teen martaba paani ulat leta hoon' aur Aapne apne dono haathon se ishara farmaya." }
    ],
    englishBullets: [
      { label: "Companions Discussing Ghusl", text: "The Companions were discussing the method of ghusl in the presence of the Messenger of Allah (ﷺ)." },
      { label: "Three Handfuls on Head", text: "He said: 'As for me, I pour three handfuls of water over my head,' gesturing with both of his hands." }
    ],
    summaryHinglish: "Sar par teen chullu paani daalna ghusl mein sar ke baalon aur jild ko tar karne ke liye kaafi hai.",
    summaryEnglish: "Pouring three handfuls over the head thoroughly saturates the scalp and fulfills the obligation."
  },
  {
    id: 63,
    narrator: "Riwayat hai: Sayyidina Jubair ibn Mut'im (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jubair ibn Mut'im (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghusl-e-Janabat Ka Zikr", text: "Nabi Kareem (ﷺ) ke samne janabat ke ghusl ka zikr hua toh Aap (ﷺ) ne wahi farmaya ke main apne sar par teen martaba paani bahaata hoon." }
    ],
    englishBullets: [
      { label: "Reiteration of Three Handfuls", text: "When ghusl from janabah was mentioned before the Prophet (ﷺ), he affirmed: 'I pour three handfuls of water upon my head.'" }
    ],
    summaryHinglish: "Teen martaba sar par paani daalna sunnat-e-mutawatira hai.",
    summaryEnglish: "Pouring water thrice upon the head is an undisputed Prophetic sunnah."
  },
  {
    id: 64,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Wafd-e-Thaqif Ka Sawaal", text: "Qabeela Banu Thaqif ke ek wafd ne Rasoolullah (ﷺ) se pucha: 'Hamara mulk thanda hai, hum ghusl kaise karein?' Aap (ﷺ) ne farmaya: 'Main apne sar par teen martaba paani bahaata hoon.'" }
    ],
    englishBullets: [
      { label: "Thaqif Delegation's Question", text: "A delegation from Thaqif said: 'Our land is cold, how should we perform ghusl?' He replied: 'As for me, I pour three handfuls over my head.'" }
    ],
    summaryHinglish: "Sard ilaqon mein bhi teen martaba paani daalna ghusl ke ahem arkaan ko poora karne ke liye kaafi hai.",
    summaryEnglish: "Even in cold climates, pouring water thrice upon the head suffices for the head portion of ritual bathing."
  },
  {
    id: 65,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hasan ibn Muhammad Ka Aitraz", text: "Jabir ne bataya ke Nabi (ﷺ) sar par teen chullu paani daalte the. Hasan ibn Muhammad ne kaha: 'Mere baal toh bohot ghane hain!'" },
      { label: "Jabir (رضي الله عنه) Ka Jawab", text: "Sayyidina Jabir ne farmaya: 'Aye mere bhateejay! Rasoolullah (ﷺ) ke baal tumhare baalon se kahin zyada ghane aur tum se zyada khoobsurat the (phir bhi unke liye teen chullu kaafi the)!'" }
    ],
    englishBullets: [
      { label: "Dense Hair Objection", text: "Jabir recounted the three handfuls, whereupon Hasan b. Muhammad objected: 'My hair is very thick!'" },
      { label: "Jabir's Rebuttal", text: "Jabir replied: 'O son of my brother! The hair of the Messenger of Allah (ﷺ) was thicker and more abundant than yours, yet it was sufficient for him!'" }
    ],
    summaryHinglish: "Sunnat ko apne zaati qayas par tarjeeh dena momin ka kirdar hona chahiye.",
    summaryEnglish: "A believer should always defer personal presumption to the perfection and sufficiency of the Sunnah."
  },
  {
    id: 66,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Umm Salama (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Umm Salama (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Baalon Ki Chotiyan Kholna", text: "Maine arz kiya: Ya Rasoolullah! Main aisi aurat hoon jo sar par baalon ki mazboot choti (mendhiyan) baandhti hoon, kya ghusl-e-janabat ke liye unhein kholoon?" },
      { label: "Aasaani Ka Farman", text: "Aap (ﷺ) ne farmaya: 'Nahi! Tumhare liye bas itna kaafi hai ke apne sar par teen chullu paani daal lo, phir apne saare badan par paani baha do, tum pak ho jaogi.'" }
    ],
    englishBullets: [
      { label: "Tightly Braided Hair", text: "Umm Salama asked: 'O Messenger of Allah, I braid my hair tightly; must I unbraid it for the bath of janabah?'" },
      { label: "Prophetic Relief", text: "He answered: 'No, it is sufficient for you to pour three handfuls of water over your head, then pour water over your body, and you will be purified.'" }
    ],
    summaryHinglish: "Aurat ke liye ghusl-e-janabat mein baalon ki mendhiyan (chotiyan) kholna zaroori nahi, sirf jadhon tak paani pahunchana kaafi hai.",
    summaryEnglish: "A woman is not obligated to undo her braids for janabah ghusl; ensuring water reaches the scalp suffices."
  },
  {
    id: 67,
    narrator: "Riwayat hai: Amr An-Naqid se, Yazid ibn Harun, Abdur-Razzaq, Sufyan Thauri aur Umm Salama (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Amr An-Naqid, Yazid ibn Harun, Abdur-Razzaq, Sufyan Thauri, and Umm Salama (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Haiz Aur Janabat Dono Ka Zikr", text: "Abdur-Razzaq ki riwayat mein yeh alfaz hain ke Umm Salama ne pucha: 'Kya main haiz aur janabat dono ke ghusl ke liye choti kholoon?' Nabi (ﷺ) ne farmaya: 'Nahi.'" }
    ],
    englishBullets: [
      { label: "Braids in Haiz and Janabah", text: "In Abdur-Razzaq's narration, Umm Salama specifically asked about untying braids for both menses and janabah, and the Prophet (ﷺ) responded: 'No.'" }
    ],
    summaryHinglish: "Shariat-e-Islamia ne khawateen ke liye mashaqqat door farmate hue ghusl mein aasaani ataa farmai hai.",
    summaryEnglish: "Islamic law lifts undue hardship from women by not requiring the unraveling of plaited hair in ritual baths."
  },
  {
    id: 68,
    narrator: "Riwayat hai: Ahmad Ad-Darimi se, Rouh ibn Al-Qasim aur Umm Salama (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Ahmad Ad-Darimi, from Rouh ibn Al-Qasim, via Umm Salama (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Janabat Ke Lafz Ki Riwayat", text: "Is sanad mein khas taur par ghusl-e-janabat ke liye choti na kholne ka hukm bayan hua hai." }
    ],
    englishBullets: [
      { label: "Specific to Janabah", text: "This narration specifically records the inquiry regarding ghusl from janabah without mention of menses." }
    ],
    summaryHinglish: "Janabat ke ghusl mein baalon ki chotiyan na kholne par tamam ahl-e-ilm ka mukammal ittefaq hai.",
    summaryEnglish: "There is universal scholarly consensus that undoing braids is not mandatory for janabah ghusl."
  },
  {
    id: 69,
    narrator: "Riwayat hai: Ubaid ibn Umair se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Ubaid ibn Umair, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ibn Amr Ka Fatwa Aur Aisha Ka Radd", text: "Sayyidatuna Aisha ko khabar mili ke Abdullah ibn Amr auraton ko ghusl mein baal kholne ka hukm dete hain. Unhone farmaya: 'Ibn Amr par ta'ajjub hai! Woh auraton ko sar mundwane ka hukm kyun nahi de deta?!'" },
      { label: "Apna Aur Nabi (ﷺ) Ka Amal", text: "Aap (رضي الله عنها) ne farmaya: 'Main aur Rasoolullah (ﷺ) ek hi bartan se ghusl karte the aur main apne sar par sirf teen baar paani daalti thi aur baal nahi kholti thi.'" }
    ],
    englishBullets: [
      { label: "Ibn Amr's Strictness Rebutted", text: "When Aisha learned that Abdullah b. Amr ordered women to undo their braids for bathing, she exclaimed: 'How astonishing of Ibn Amr! Why does he not order them to shave their heads altogether?!'" },
      { label: "Prophetic Practice", text: "She added: 'I and the Prophet (ﷺ) bathed together from one vessel, and I did nothing more than pour three handfuls of water over my head without unbraiding.'" }
    ],
    summaryHinglish: "Deen mein be-ja sakhti paida karna deendaari nahi; sunnat ke mutabiq aasaani ikhtiyar karna asal fiqh hai.",
    summaryEnglish: "Religious piety is found in adhering to Prophetic ease rather than inventing unnecessary burdens."
  },
  {
    id: 70,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghusl-e-Haiz Ke Baad Kasturi Ka Istemal", text: "Ek aurat ne Nabi (ﷺ) se pucha ke haiz ke baad ghusl kaise kare? Aap (ﷺ) ne ghusl ka tareeqa sikhaya aur farmaya: 'Kasturi (khushbu) laga hua rui ya kapde ka tukda lo aur us se pakeezgi hasil karo.'" },
      { label: "Haya Aur Aisha (رضي الله عنها) Ki Wazahat", text: "Aurat ne pucha: 'Us se kaise pakeezgi hasil karoon?' Nabi (ﷺ) ne haya ke maare chehra chhuppate hue farmaya: 'SubhanAllah! Us se paaki hasil karo.' Sayyidatuna Aisha ne us aurat ko apni taraf kheench kar samjhaya: 'Is kapde ko khoon ke nishanat par laga kar saaf karo.'" }
    ],
    englishBullets: [
      { label: "Using Musk-Scented Cloth", text: "A woman inquired how to purify herself after menses. The Prophet (ﷺ) taught her ghusl and added: 'Take a piece of cloth scented with musk and cleanse yourself with it.'" },
      { label: "Prophetic Modesty and Aisha's Clarification", text: "When the woman asked how, the Prophet (ﷺ) turned his face aside in modesty and said: 'SubhanAllah! Cleanse yourself with it.' Aisha pulled her aside and explained: 'Apply it to the traces of blood to eliminate any odor.'" }
    ],
    summaryHinglish: "Haiz ke baad khoon ki boo door karne ke liye khushbu ya makhsoos safai ka istemal mustahab hai; aur Nabi (ﷺ) ki haya be-misaal thi.",
    summaryEnglish: "Applying fragrance to cleanse traces and odors after menstruation is recommended, reflecting unmatched Prophetic modesty."
  },
  {
    id: 71,
    narrator: "Riwayat hai: Wuhaib se, Mansoor, Safiyyah bint Shaiba aur Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Wuhaib, via Mansoor, Safiyyah, and Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Kasturi Ka Kapda", text: "Is riwayat mein bhi Nabi (ﷺ) ka kasturi wala kapda istemal karne ka irshad aur Sayyidatuna Aisha ka us aurat ko chupke se tafseel samjhana marwi hai." }
    ],
    englishBullets: [
      { label: "Musk Cloth Detail", text: "Affirms through another chain the instruction to use perfumed cloth and Aisha's discrete guidance to the inquirer." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke adab o haya ke pesh-e-nazar Ummahat-ul-Momineen ne auraton ke makhsoos masail ki tashreeh mein ahem tareen kirdar ada kiya.",
    summaryEnglish: "The Mothers of the Believers played an indispensable role in explaining intimate feminine rulings with supreme grace and modesty."
  },
  {
    id: 72,
    narrator: "Riwayat hai: Asma bint Shakal (رضي الله عنها) se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Asma bint Shakal, via Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Haiz Ka Ghusl Banam Janabat Ka Ghusl", text: "Asma ne pucha: Haiz ka ghusl kaise karein? Nabi (ﷺ) ne farmaya: 'Paani aur beri ke patte (sidr) le kar acchi tarah safai kare, sar par paani daal kar khoob male taake jadhon tak pahuche, phir kasturi wala kapda lagaye.'" },
      { label: "Ghusl-e-Janabat Ka Farq", text: "Phir Asma ne ghusl-e-janabat ka pucha toh Aap (ﷺ) ne farmaya: 'Paani sar par daal kar male aur poore jism par baha le (is mein beri ke patte ya kasturi ki aisi shart nahi).'" },
      { label: "Ansar Ki Auraton Ki Tareef", text: "Sayyidatuna Aisha ne farmaya: 'Ansar ki auratein kitni behtareen hain! Unhein sharam o haya ne deen ki samajh hasil karne se nahi roka!'" }
    ],
    englishBullets: [
      { label: "Bathing After Haiz vs Janabah", text: "Asma asked about menses ghusl: The Prophet (ﷺ) instructed using water and berry leaves (sidr), scrubbing the scalp thoroughly to the roots, and finishing with perfumed cloth." },
      { label: "Distinction for Janabah", text: "For janabah, he instructed pouring water and rubbing the head and body without requiring berry leaves or musk." },
      { label: "Praise of Ansar Women", text: "Aisha remarked: 'How wonderful were the women of the Ansar! Shyness never prevented them from acquiring a profound understanding of their faith!'" }
    ],
    summaryHinglish: "Ilm-e-deen ki talash mein jhijhak ko door karna auraton ki tareef ka baes hai; ghusl-e-haiz mein safai ka zyada ahtimam masnoon hai.",
    summaryEnglish: "Praising the intellectual zeal of women who seek sacred knowledge without letting false shyness compromise understanding."
  },
  {
    id: 73,
    narrator: "Riwayat hai: Ubaidullah ibn Mu'adh se, Shu'ba aur Asma bint Shakal ke hawale se:",
    narratorEnglish: "Narrated through Ubaidullah ibn Mu'adh, from Shu'ba, via Asma bint Shakal:",
    hinglishBullets: [
      { label: "Khoon Ka Asar Saaf Karna", text: "Is riwayat mein Nabi Kareem (ﷺ) ka wazeh hukm hai ke kasturi ke kapde se khoon ke nishanaat aur boo ko saaf kiya jaye." }
    ],
    englishBullets: [
      { label: "Eliminating Blood Traces", text: "Recorded with the precise wording of cleansing the traces and scent of blood with perfumed cotton." }
    ],
    summaryHinglish: "Haiz ke baad badboo door karna aur pakeezah mehfooz halat ikhtiyar karna sunnat-e-nabawi hai.",
    summaryEnglish: "Eliminating post-menstrual odors with natural perfume preserves personal hygiene and marital well-being."
  },
  {
    id: 74,
    narrator: "Riwayat hai: Abu Al-Ahwas se, Ibrahim ibn Muhajir, Safiyyah bint Shaiba aur Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Abu Al-Ahwas, from Ibrahim ibn Muhajir, via Safiyyah and Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ansar Ki Khawateen Ka Jazba", text: "Is sanad mein bhi Asma bint Shakal ke sawaal aur Sayyidatuna Aisha ki taraf se Ansar ki auraton ke deeni jazbe ki tehseen bayan hui hai." }
    ],
    englishBullets: [
      { label: "Zeal of Female Companions", text: "Reaffirms the scholarly courage of the Ansar women who sought definitive guidance on intimate ritual practices." }
    ],
    summaryHinglish: "Deen ki samajh hasil karna har musalman mard aur aurat par farz hai.",
    summaryEnglish: "Seeking deep comprehension of religious law is an honorable religious duty for both men and women."
  },
  {
    id: 75,
    narrator: "Riwayat hai: Fatimah bint Abi Hubaish (رضي الله عنها) se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated from Fatimah bint Abi Hubaish, via Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Musalsal Khoon Aane Ka Masla", text: "Fatimah bint Abi Hubaish ne arz kiya: Ya Rasoolullah! Mujhe musalsal khoon aata rehta hai aur main pak nahi hoti, kya main namaz chhod doon?" },
      { label: "Rag Ka Khoon (Istihadah)", text: "Nabi (ﷺ) ne farmaya: 'Nahi! Yeh ek rag (blood vessel) ka khoon hai, haiz nahi hai.'" },
      { label: "Namaz Ka Hukm", text: "Aap (ﷺ) ne farmaya: 'Jab tumhare aadi haiz ke din aayein toh namaz chhod do, aur jab woh muddat guzar jaye toh khoon dho kar ghusl karo aur namaz padho.'" }
    ],
    englishBullets: [
      { label: "Continuous Bleeding Inquiry", text: "Fatimah bint Abi Hubaish asked: 'O Messenger of Allah, my blood flows perpetually and I never become clean; should I abandon prayer?'" },
      { label: "Vascular Bleeding (Istihadah)", text: "The Prophet (ﷺ) explained: 'No! That is only from a ruptured vein, not true menses.'" },
      { label: "Resuming Prayer", text: "He instructed: 'When your regular period comes, refrain from prayer. When its normal duration ends, wash off the blood, perform ghusl, and pray.'" }
    ],
    summaryHinglish: "Haiz aur Istihadah (rag ke khoon) mein farq hai; aadi ayyam guzarne ke baad aurat ko namaz padhni hogi aur woh mazoor shumar hogi.",
    summaryEnglish: "Clear distinction between natural menstruation and non-menstrual vascular hemorrhage (Istihadah), which does not exempt a woman from prayer."
  },
  {
    id: 76,
    narrator: "Riwayat hai: Hisham ibn Urwah se, unke walid aur Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Hisham ibn Urwah, from his father, via Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Har Namaz Ke Liye Wudu", text: "Is riwayat mein Nabi Kareem (ﷺ) ne mustahaza (istihadah wali) aurat ko hukum farmaya: 'Phir har namaz ke waqt naya wudu karo.'" }
    ],
    englishBullets: [
      { label: "Ablution for Every Prayer", text: "This narration includes the vital Prophetic injunction: 'Then perform wudu afresh for every prescribed prayer.'" }
    ],
    summaryHinglish: "Istihadah wali aurat har farz namaz ke waqt wudu karegi aur khoon aane ke bawajood uski namaz mukammal sahi hogi.",
    summaryEnglish: "A woman experiencing Istihadah performs fresh ablution for each prayer time, and bleeding does not invalidate her worship."
  },
  {
    id: 77,
    narrator: "Riwayat hai: Umm Habiba bint Jahsh (رضي الله عنها) se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated from Umm Habiba bint Jahsh, via Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Saat Saal Tak Istihadah", text: "Umm Habiba bint Jahsh ne Rasoolullah (ﷺ) se daryaft kiya kyunki unhein musalsal saat saal tak istihadah ka khoon aata raha." },
      { label: "Nabi (ﷺ) Ka Irshad", text: "Aap (ﷺ) ne farmaya: 'Yeh rag ka khoon hai, haiz nahi; apne aadi dino ke barabar thehro phir ghusl kar ke namaz padho.'" }
    ],
    englishBullets: [
      { label: "Seven Years of Istihadah", text: "Umm Habiba bint Jahsh consulted the Prophet (ﷺ) after enduring continuous bleeding for seven long years." },
      { label: "Ruling of the Prophet", text: "He affirmed: 'This is merely a vein; suspend prayer only for your customary monthly duration, then take a bath and pray.'" }
    ],
    summaryHinglish: "Bimari ya rag ke khoon ki wajah se ibadat ko saalon tak chhodna jaiz nahi, balki shar'ee renumai ke mutabiq hal nikalna chahiye.",
    summaryEnglish: "Prolonged illness does not permanently absolve a believer from worship; following Prophetic guidelines preserves prayer throughout chronic conditions."
  },
  {
    id: 78,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Har Namaz Ke Liye Ghusl Ka Jazba", text: "Umm Habiba (Sayyidina Abdur-Rahman ibn Awf ki zauja) itni mutaqqi theen ke woh khud har namaz ke liye lagan ke sath ghusl farmati theen." }
    ],
    englishBullets: [
      { label: "Devout Volition to Bathe", text: "Umm Habiba (wife of Abdur-Rahman b. Awf) voluntarily bathed before each prayer out of personal piety and utmost dedication." }
    ],
    summaryHinglish: "Har namaz ke liye ghusl karna farz nahi tha balki Umm Habiba ka apna taqwa aur nafli amal tha.",
    summaryEnglish: "Taking a bath for every single prayer was a personal act of exceptional supererogatory piety by Umm Habiba, not a universal obligation."
  },
  {
    id: 79,
    narrator: "Riwayat hai: Ibrahim ibn Sa'd se, Ibn Shihab Az-Zuhri, Amra aur Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Ibrahim ibn Sa'd, from Ibn Shihab, Amra, and Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Tasht Mein Khoon Ka Asar", text: "Umm Habiba Sayyidatuna Aisha ke paas baith kar tasht mein ghusl karti theen aur tasht mein khoon ki surkhi nazar aati thi, phir bhi woh namaz ada karti theen." }
    ],
    englishBullets: [
      { label: "Visible Traces in Basin", text: "Umm Habiba washed in a basin in Aisha's chamber where red traces appeared, yet she proceeded to perform her prayer faithfully." }
    ],
    summaryHinglish: "Istihadah ka khoon namaz ki adaigi mein mani nahi banta basharteke shariat ke qawaneen poore kiye jayein.",
    summaryEnglish: "Persistent non-menstrual bleeding does not prevent a woman from fulfilling her obligatory prayers once purified."
  },
  {
    id: 80,
    narrator: "Riwayat hai: Sufyan ibn Uyaina se, Az-Zuhri, Amra aur Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sufyan ibn Uyaina, from Az-Zuhri, via Amra and Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Bint Jahsh (Umm Habiba) ke saat saal tak istihadah mein rehne aur Nabi (ﷺ) ke fatway ki mukammal ta'eed hai." }
    ],
    englishBullets: [
      { label: "Chain Corroboration", text: "Reaffirms the authentic historic details of Umm Habiba's condition and the Prophet's legal ruling." }
    ],
    summaryHinglish: "Sahaba-e-Kiram ne mushkilat ke bawajood ibadat ka daman kabhi haath se nahi chhoda.",
    summaryEnglish: "The early Muslim community demonstrated extraordinary fortitude, maintaining unyielding devotion despite severe physical ailments."
  }
];

let out = `// Sahih Muslim Book 3: Part 2 (Hadiths 41 to 80)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b3Part2Curated = {\n`;

for (const d of p2Definitions) {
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

fs.writeFileSync('scripts/curated-b3-part2.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b3-part2.mjs for 40 hadiths!');
