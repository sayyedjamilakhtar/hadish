import fs from 'fs';

const p3Definitions = [
  {
    id: 121,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Mein Bhool Ka Faisla", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab main kisi cheez mein kami ya zyadati karoon to mujhe mutanabbih kiya karo; aur tum mein se jise shak ho to woh ghaur kar ke sahih rakat par qayam rahe, phir salam ke baad do sajde kare.'" }
    ],
    englishBullets: [
      { label: "Rectifying Inadvertent Errors", text: "The Messenger of Allah (ﷺ) instructed: 'Whenever I inadvertently add or omit in prayer, alert me; and when any of you doubts, let him discern the correct count, complete the prayer upon it, and offer two prostrations following the taslim'." }
    ],
    summaryHinglish: "Imam ko ghalti par tokna aur imam ka haqe eqrar kar ke sajda-e-sahw karna namaz ka mustanad tareeqa hai.",
    summaryEnglish: "Followers must respectfully alert the Imam of mistakes, and the Imam must humbly rectify them via Sajdah Sahw."
  },
  {
    id: 122,
    narrator: "Riwayat hai: Alqamah se, Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Alqamah, via Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Paanch Rakaton Ka Waqia", text: "Nabi-e-Akram (ﷺ) ne paanch rakatein padha deen to Sahaba ne daryaft kiya ke kya namaz badha di gayi hai? Aapne foran do sajde farmaye." }
    ],
    englishBullets: [
      { label: "Incident of Five Units", text: "The Prophet (ﷺ) led five rak'ahs, prompting the Companions to inquire whether the prayer had been extended. He immediately offered two compensatory prostrations." }
    ],
    summaryHinglish: "Namaz mukammal hone ke baad bhi agar ghalti ka pata chale to bila-takheer do sajde kar ke salam pherna kaafi hai.",
    summaryEnglish: "Even after concluding prayer, realizing an addition requires only performing two prostrations and repeating the taslim."
  },
  {
    id: 123,
    narrator: "Riwayat hai: Ibrahim An-Nakha'i se, Alqamah aur Sayyidina Ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ibrahim An-Nakha'i, from Alqamah, via Sayyidina Ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ijtihad Aur Teharri", text: "Nabi (ﷺ) ne shakk door karne ke liye zehen par zor daalne aur ghalib guman ke mutabiq namaz poori karne ki hidayat di." }
    ],
    englishBullets: [
      { label: "Diligence in Ascertaining Truth", text: "The Prophet (ﷺ) enjoined exercising focused contemplation to determine the most probable count and resolve ambiguity." }
    ],
    summaryHinglish: "Deen-e-Islam shak o shubhat par nahi balki tehqeeq aur yaqeen par faislon ki bunyad rakhta hai.",
    summaryEnglish: "Islamic law bases verdicts upon certainty and diligent investigation, rejecting baseless anxieties."
  },
  {
    id: 124,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Insaaniyat Ka Wasaf", text: "Aapne farmaya: 'Main bhi ek bashar hoon, jaise tum bhoolte ho main bhi bhoolta hoon', yeh keh kar aapne ummat ko sahulat ka rasta dikhaya." }
    ],
    englishBullets: [
      { label: "Embracing Human Mortality", text: "By stating 'I am but a human who forgets as you forget', the Prophet (ﷺ) modeled gentle realism and compassion for his community." }
    ],
    summaryHinglish: "Rasoolullah (ﷺ) ka bashari wasaf hamare liye aasaani aur deen ke amali nizam ko samajhne ka zariya hai.",
    summaryEnglish: "The Prophet's human attributes provided the vital bridge for establishing practical legal mechanisms for humanity."
  },
  {
    id: 125,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke panchwe tareeq se:",
    narratorEnglish: "Narrated through a fifth chain from Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Salam Pher Kar Sajda", text: "Nabi (ﷺ) ne guftagu ke baad dobara Qibla rukh ho kar do sajde kiye aur salam phera." }
    ],
    englishBullets: [
      { label: "Prostrating Post-Dialogue", text: "Following the conversation, the Prophet (ﷺ) turned back to face the Qiblah, completed two prostrations, and saluted." }
    ],
    summaryHinglish: "Namaz ki islaah ke liye darmiyan mein zaroori guftagu se namaz batil nahi hoti agar woh namaz hi ki behtari ke liye ho.",
    summaryEnglish: "Necessary conversation aimed strictly at verifying prayer accuracy does not nullify the ritual state."
  },
  {
    id: 126,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Buhaynah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Buhaynah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Pehla Qaydah (Tashahhud) Chhoot Jana", text: "Rasoolullah (ﷺ) ne humein Zohar ki namaz padhai, to do rakaton ke baad baithne ke bajaye seedhe khade ho gaye aur log bhi aapke sath khade ho gaye." },
      { label: "Salam Se Pehle Do Sajde", text: "Jab namaz mukammal hone ke qareeb aayi aur log salam ka intezar karne lage, to aapne baithe baithe takbir kahi aur salam se pehle do sajde kiye, phir salam phera." }
    ],
    englishBullets: [
      { label: "Omission of the First Tashahhud", text: "The Messenger of Allah (ﷺ) led us in Dhuhr, but arose directly for the third rak'ah instead of sitting for the intermediate Tashahhud, and the people arose with him." },
      { label: "Two Prostrations Before Taslim", text: "When the prayer reached its end and worshippers awaited the salutation, he uttered Takbir while remaining seated, made two prostrations prior to taslim, and then saluted." }
    ],
    summaryHinglish: "Agar pehla qaydah bhool kar khada ho jaye to wapas nahi lautna chahiye, balki aakhir mein salam se pehle do sajda-e-sahw kar lena kaafi hai.",
    summaryEnglish: "If the initial sitting is forgotten, one should not descend back; offering two prostrations before taslim fully rectifies the omission."
  },
  {
    id: 127,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Buhaynah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Buhaynah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kami Ka Kaffara", text: "Nabi (ﷺ) ne pehle qaydah ke chhootne ka badla salam se pehle do sajde ada kar ke farmaya." }
    ],
    englishBullets: [
      { label: "Atoning for Omission", text: "The Prophet compensated for the omitted intermediate sitting by performing two prostrations prior to concluding with taslim." }
    ],
    summaryHinglish: "Namaz ke sunan aur wajibaat mein se koi hissa chhoot jaye to sajda-e-sahw use kamil bana deta hai.",
    summaryEnglish: "Whenever a secondary pillar or duty is inadvertently missed, Sajdah Sahw restores the prayer's perfection."
  },
  {
    id: 128,
    narrator: "Riwayat hai: Ibn Sireen se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ibn Sirin, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dhu al-Yadayn Ka Mashhoor Waqia", text: "Rasoolullah (ﷺ) ne humein dopahar ki do namazon (Zohar ya Asr) mein se ek mein sirf do rakatein padha kar salam pher diya." },
      { label: "Chob-e-Masjid Ke Paas Tashreef Farmai", text: "Aap uth kar masjid ke samne ek lakdi ke kunday ke paas khade hue aur us par apna hath tek kar aise khade hue jaise shadeed gusse mein hon." },
      { label: "Dhu al-Yadayn Ka Sawal Aur Tasdeeq", text: "Sayyidina Dhu al-Yadayn ne aage badh kar poocha: 'Ya Rasoolullah! Kya namaz kam kar di gayi hai ya aap bhool gaye hain?' Aapne farmaya: 'Na namaz kam hui hai aur na main bhoola hoon.' Phir sahaba se poocha: 'Kya yeh sach keh raha hai?' Unhone kaha: 'Jee haan!' Chunanche aapne baaqi do rakatein padhein, salam phera, phir do sajde kiye aur dobara salam phera." }
    ],
    englishBullets: [
      { label: "The Famous Narrative of Dhu al-Yadayn", text: "The Prophet (ﷺ) led us in one of the daytime prayers (Dhuhr or Asr) and concluded with taslim after offering only two units." },
      { label: "Standing by the Pillar", text: "He stood up and rested against a wooden post in the mosque, visibly contemplative and solemn as if perturbed." },
      { label: "The Inquiry and Resolution", text: "Dhu al-Yadayn approached inquiring: 'Has the prayer been shortened, O Messenger of Allah, or did you forget?' He replied: 'Neither has it shortened nor did I forget'. He asked the congregation: 'Is Dhu al-Yadayn truthful?' They answered: 'Yes'. He stepped forward, completed the remaining two units, made taslim, performed two prostrations, and saluted once more." }
    ],
    summaryHinglish: "Dhu al-Yadayn ki himmat aur Nabi (ﷺ) ke azeem insaaf ne ummat ko yeh sikhaya ke baaqi rakatein padh kar namaz mukammal ki ja sakti hai.",
    summaryEnglish: "Dhu al-Yadayn's candid inquiry and the Prophet's humility demonstrated how to resume and complete an interrupted prayer without restarting."
  },
  {
    id: 129,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Asr Ki Namaz Ka Ta'ayyun", text: "Is sanad mein wazahath hai ke yeh namaz Asr ki namaz thi jisme do rakatein chhoot gayi theen." }
    ],
    englishBullets: [
      { label: "Identification as Asr Prayer", text: "This transmission explicitly identifies the prayer as Asr wherein two units had been prematurely concluded." }
    ],
    summaryHinglish: "Imam agar do rakat par bhool kar salam pher de to baat karne ke bawajood wahi se namaz jod kar aage badh sakta hai.",
    summaryEnglish: "If an Imam concludes at two units by mistake, brief verifying speech does not prevent him from resuming where he left off."
  },
  {
    id: 130,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Abu Bakr Aur Umar (رضي الله عنهما) Ka Lihaaz", text: "Logon mein Abu Bakr aur Umar bhi mojood the magar heebat ki wajah se guftagu se jhijhakte the, yahan tak ke Dhu al-Yadayn ne jur'at kar ke poocha." }
    ],
    englishBullets: [
      { label: "Reverence of Senior Companions", text: "Abu Bakr and Umar were present but hesitated out of profound awe, until Dhu al-Yadayn courageously initiated the respectful inquiry." }
    ],
    summaryHinglish: "Deeni ahkaam ki tehqeeq mein adab ke sath sawal poochna ilm aur sunnat ki hifazat ka baais banta hai.",
    summaryEnglish: "Asking respectful questions regarding religious observations preserves the sunnah and illuminates divine law."
  },
  {
    id: 131,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Baaqi Rakaton Ki Ada'igi", text: "Rasoolullah (ﷺ) ne aage badh kar do rakatein padhein, phir aakhir mein do sajde kiye aur taslim phera." }
    ],
    englishBullets: [
      { label: "Fulfilling the Deficit", text: "The Prophet (ﷺ) stepped forward, led the missing two units, and sealed the correction with two prostrations and taslim." }
    ],
    summaryHinglish: "Agar thodi der pehle salam phera ho to poori namaz az-sar-e-now (shuru se) padhne ki zaroorat nahi hoti.",
    summaryEnglish: "If only a brief interval has elapsed after taslim, one simply completes the missing rak'ahs without restarting from scratch."
  },
  {
    id: 132,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke panchwe tareeq se:",
    narratorEnglish: "Narrated through a fifth chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tasdeeq-e-Waqia", text: "Is riwayat mein bhi Dhu al-Yadayn ke sawal aur Nabi (ﷺ) ke sajda sahw karne ki mukammal tasdeeq aayi hai." }
    ],
    englishBullets: [
      { label: "Comprehensive Corroboration", text: "Fully corroborates through multiple authentic lines the historic dialogue and the conclusive prostrations of forgetfulness." }
    ],
    summaryHinglish: "Dhu al-Yadayn ki hadees fiqh-e-islami mein 'Namaz ki tarmeem' ka azeem tareen mustanad sutoor hai.",
    summaryEnglish: "The hadith of Dhu al-Yadayn serves as the cornerstone of Islamic jurisprudence regarding rectifying interrupted prayers."
  },
  {
    id: 133,
    narrator: "Riwayat hai: Sayyidina Imran ibn Husayn (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Imran ibn Husayn (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Teen Rakat Par Salam", text: "Rasoolullah (ﷺ) ne Asr ki namaz padhai aur teen rakaton ke baad salam pher kar apne hujre mein tashreef le gaye." },
      { label: "Khirbaq (Dhu al-Yadayn) Ki Faryad", text: "Ek lambe hathon wale shakhs Khirbaq (Dhu al-Yadayn) ne aakar arz kiya: Ya Rasoolullah! Aapne teen rakatein padhi hain. Aap gusse ki halat mein chadar khainchte hue bahar nikle aur poocha to logon ne tasdeeq ki; aapne ek rakat padhai aur phir do sajde kiye." }
    ],
    englishBullets: [
      { label: "Salutation After Three Units", text: "The Prophet (ﷺ) led Asr and pronounced taslim after three units, subsequently retiring to his apartment." },
      { label: "Intervention by Khirbaq", text: "A long-armed man named Khirbaq entered calling out: 'O Messenger of Allah, you prayed only three units'. The Prophet emerged trailing his cloak, verified the count with the people, led the final single rak'ah, and performed two prostrations." }
    ],
    summaryHinglish: "Teen rakat par salam pherne ki soorat mein sirf ek chhooti hui rakat ada kar ke sajda sahw karna sunnat hai.",
    summaryEnglish: "When saluting after three units of a four-unit prayer, one simply offers the single missing rak'ah followed by Sajdah Sahw."
  },
  {
    id: 134,
    narrator: "Riwayat hai: Sayyidina Imran ibn Husayn (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Imran ibn Husayn (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Sajdon Ki Kaifiyat", text: "Aapne ek rakat padhane ke baad salam phera, phir do sajda-e-sahw kiye aur aakhir mein salam phera." }
    ],
    englishBullets: [
      { label: "Sequencing of the Final Postures", text: "He completed the single unit, pronounced taslim, offered two prostrations of forgetfulness, and concluded with a second taslim." }
    ],
    summaryHinglish: "Salam ke baad kiye jane wale sajde namaz ke husn ko bahal kar dete hain.",
    summaryEnglish: "Post-taslim prostrations fully restore the beauty, completeness, and spiritual tranquility of the prayer."
  },
  {
    id: 135,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sajda-e-Tilawat Ka Bheed Mein Waqia", text: "Rasoolullah (ﷺ) hamare samne aisi Surah padhte jisme sajda hota, to aap sajda karte aur hum bhi aapke sath sajda karte, yahan tak ke bheed ki wajah se hum mein se kisi ko apni peshani rakhne ki jagah na milti." }
    ],
    englishBullets: [
      { label: "Prostration of Recitation Amidst the Crowd", text: "The Messenger of Allah (ﷺ) would recite a surah containing a verse of prostration; he would prostrate and we would prostrate with him, until some of us found no bare floor upon which to place their foreheads due to crowding." }
    ],
    summaryHinglish: "Aayat-e-Sajda sun kar foran sajda-rez hona Rasoolullah (ﷺ) aur Sahaba-e-Kiram ka mushtarka shewa tha.",
    summaryEnglish: "Immediately descending into prostration upon hearing a Sajdah verse was the vibrant shared practice of the Prophet and his Companions."
  },
  {
    id: 136,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bheed Mein Sathiyon Par Sajda", text: "Log ek doosre ki peeth par peshani rakh kar sajda mukammal kar lete the taake sajda-e-tilawat chhootne na paaye." }
    ],
    englishBullets: [
      { label: "Prostrating on Companions' Backs", text: "Under extreme congestion, worshippers placed their foreheads upon the backs of their brothers to ensure they did not miss the prostration." }
    ],
    summaryHinglish: "Sajda-e-Tilawat ki azeem fazilat ki bina par sahaba har mumkin koshish kar ke sajda ada karte the.",
    summaryEnglish: "Recognizing the supreme merit of Sajdah Tilawat, the Companions went to extraordinary lengths never to omit it."
  },
  {
    id: 137,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah An-Najm Ka Sajda", text: "Nabi (ﷺ) ne Makkah mein Surah An-Najm tilawat farmai aur aakhir mein sajda kiya, to tamaam musalmano aur mushrikeen ne sajda kiya siwaye Umayyah ibn Khalaf ke jisne ek mutthi mitti utha kar peshani par laga li aur kaha: Mere liye yehi kaafi hai." }
    ],
    englishBullets: [
      { label: "Prostration in Surah An-Najm", text: "The Prophet (ﷺ) recited Surah An-Najm in Mecca and prostrated at its conclusion; every believer and idolater present fell into prostration except Umayyah ibn Khalaf, who arrogantly lifted a handful of dirt to his forehead boasting that it sufficed him." }
    ],
    summaryHinglish: "Surah An-Najm ka aijaz aisa tha ke kuffar bhi be-ikhtiyar sajde mein gir pade; takabbur karne wala kuffar par halak hua.",
    summaryEnglish: "The awe-inspiring majesty of Surah An-Najm compelled even pagans to prostrate; the solitary arrogant denier perished in infidelity."
  },
  {
    id: 138,
    narrator: "Riwayat hai: Ata' ibn Yasar se, Sayyidina Zayd ibn Thabit (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ata' ibn Yasar, via Sayyidina Zayd ibn Thabit (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zayd (رضي الله عنه) Ka Qira'at Padhna", text: "Maine Rasoolullah (ﷺ) ke samne Surah An-Najm padhi to aapne sajda nahi kiya (kyunki Sajda-e-Tilawat wajib nahi balki sunnat-e-muakkadah hai)." }
    ],
    englishBullets: [
      { label: "Recitation Without Immediate Prostration", text: "I recited Surah An-Najm before the Messenger of Allah (ﷺ) and he did not prostrate, demonstrating that the prostration of recitation is an emphatic sunnah rather than an inescapable obligation." }
    ],
    summaryHinglish: "Zayd ibn Thabit ki yeh hadees saabit karti hai ke Sajda-e-Tilawat farz nahi hai, agar koi kisi waqt na kare to gunahgar nahi hota.",
    summaryEnglish: "Zayd's narration proves that Sajdah Tilawat is non-obligatory; omitting it occasionally incurs no sin upon the listener or reciter."
  },
  {
    id: 139,
    narrator: "Riwayat hai: Abu Salama ibn Abdur Rahman se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Salama ibn Abdur Rahman, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Al-Inshiqaq Mein Sajda", text: "Abu Hurairah ne 'Idhas-samaa'un-shaqqat' (Surah Al-Inshiqaq) padhi aur usme sajda kiya; poochne par farmaya: 'Maine Rasoolullah (ﷺ) ko isme sajda karte dekha hai.'" }
    ],
    englishBullets: [
      { label: "Prostration in Surah Al-Inshiqaq", text: "Abu Hurairah recited Surah Al-Inshiqaq and prostrated within it; when questioned, he testified: 'I directly witnessed the Messenger of Allah (ﷺ) prostrate upon reciting it'." }
    ],
    summaryHinglish: "Mufassal suraton (Surah An-Najm aur Surah Al-Inshiqaq) mein Sajda-e-Tilawat karna sunnat-e-nabawi se saabit hai.",
    summaryEnglish: "Performing prostrations of recitation within the Mufassal surahs like An-Najm and Al-Inshiqaq is confirmed by authentic prophetic precedent."
  },
  {
    id: 140,
    narrator: "Riwayat hai: Abu Salama ke doosre tareeq se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through another chain from Abu Salama, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hamesha Ka Amal", text: "Sayyidina Abu Hurairah ne farmaya: 'Main is surah mein sajda karna kabhi nahi chhodunga kyunki maine Nabi (ﷺ) ko isme sajda karte dekha hai.'" }
    ],
    englishBullets: [
      { label: "Unwavering Adherence to the Sunnah", text: "Abu Hurairah vowed: 'I shall never cease prostrating upon this verse after having observed the Prophet (ﷺ) execute it'." }
    ],
    summaryHinglish: "Sahaba-e-Kiram sunnat par aisi pabandi karte the ke aakhri saans tak use zinda rakhte the.",
    summaryEnglish: "The Companions cherished every detail of the prophetic sunnah, practicing it tenaciously throughout their lifetimes."
  },
  {
    id: 141,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Suraton Mein Sajda", text: "Humne Rasoolullah (ﷺ) ke sath 'Idhas-samaa'un-shaqqat' (Surah Al-Inshiqaq) aur 'Iqra Bismi Rabbika' (Surah Al-Alaq) mein sajda kiya." }
    ],
    englishBullets: [
      { label: "Prostrating in Al-Inshiqaq and Al-Alaq", text: "We prostrated alongside the Messenger of Allah (ﷺ) during the recitation of Surah Al-Inshiqaq and Surah Al-Alaq." }
    ],
    summaryHinglish: "Quran-e-Majeed ki aakhri aayaton mein sajda Allah ke samne shukr aur sar-nigoori ka azeem izhaar hai.",
    summaryEnglish: "Prostrating at the conclusions of Al-Inshiqaq and Al-Alaq demonstrates total surrender before Allah's majesty."
  },
  {
    id: 142,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Iqra Aur Inshiqaq Ki Tasdeeq", text: "Is riwayat mein bhi in dono suraton mein ba-jamat sajda karne ka suboot marwi hai." }
    ],
    englishBullets: [
      { label: "Corroboration of the Two Recitations", text: "Reaffirms through an authentic chain the practice of prostrating during both Al-Inshiqaq and Al-Alaq." }
    ],
    summaryHinglish: "Namaz ke andar tilawat mein aayat-e-sajda aaye to foran sajde mein jana aur phir qayam par aana masnoon hai.",
    summaryEnglish: "Encountering a sajdah verse during congregational recitation requires descending immediately into prostration and standing back up."
  },
  {
    id: 143,
    narrator: "Riwayat hai: Abdur Rahman Al-A'raj se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abdur Rahman Al-A'raj, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Medina Mein Amal", text: "Medina-tul-Munawwarah ke ahl-e-ilm ne Abu Hurairah ki is riwayat par musalsal amal jari rakha." }
    ],
    englishBullets: [
      { label: "Medinan Continuity", text: "The scholarly jurists of Medina maintained continuous observance based upon Abu Hurairah's authentic testimony." }
    ],
    summaryHinglish: "Sunnat-e-nabawi ka tasalsul hi fiqh-e-islami ki sab se mazboot bunyad hai.",
    summaryEnglish: "The uninterrupted continuity of prophetic practice constitutes the most robust foundation of Islamic law."
  },
  {
    id: 144,
    narrator: "Riwayat hai: Abu Rafi' se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Rafi', via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Isha Mein Sajda-e-Tilawat", text: "Maine Abu Hurairah ke peeche Isha ki namaz padhi, unhone 'Idhas-samaa'un-shaqqat' padhi aur sajda kiya. Maine poocha to farmaya: 'Maine Abul Qasim (ﷺ) ke peeche isme sajda kiya hai, aur main wafaat tak isme sajda karta rahunga.'" }
    ],
    englishBullets: [
      { label: "Sajdah in the Night Prayer", text: "I prayed Isha behind Abu Hurairah; he recited Surah Al-Inshiqaq and prostrated mid-prayer. When I inquired, he affirmed: 'I prostrated behind Abul Qasim (ﷺ) upon this surah, and I shall never abandon it till I meet him'." }
    ],
    summaryHinglish: "Isha aur jahri namazon mein bhi aayat-e-sajda aane par ruku se pehle sajda-e-tilawat karna sunnat hai.",
    summaryEnglish: "Prostrating upon reciting an ayah of sajdah during audible night prayers prior to ruku adheres to the sunnah."
  },
  {
    id: 145,
    narrator: "Riwayat hai: Abu Rafi' ke doosre tareeq se, Tamimi ke hawale se:",
    narratorEnglish: "Narrated through another chain from Abu Rafi' via Tamimi:",
    hinglishBullets: [
      { label: "Abul Qasim (ﷺ) Ka Zikr", text: "Is riwayat mein khusoosi lafz 'Abul Qasim' (Nabi-e-Akram ki kunniyat) ke sath muhabbat o itaat ka izhaar hai." }
    ],
    englishBullets: [
      { label: "Affectionate Reference to Abul Qasim", text: "Explicitly uses the Prophet's cherished honorific kunyah 'Abul Qasim' in expressing unyielding devotion to his path." }
    ],
    summaryHinglish: "Sahaba-e-Kiram Nabi (ﷺ) ke aasaar aur adaon ko nihayat walhana muhabbat se yaad rakhte the.",
    summaryEnglish: "The Companions treasured the prophetic traditions with boundless romantic devotion and uncompromising fidelity."
  },
  {
    id: 146,
    narrator: "Riwayat hai: Abu Rafi' ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Abu Rafi':",
    hinglishBullets: [
      { label: "Sanad Ki Tasdeeq", text: "Shu'ba aur A'mash ke tareeq se is waqie ki mukammal sehadat marwi hai." }
    ],
    englishBullets: [
      { label: "Authentic Transmission Lines", text: "Affirms the impeccable pedigree of this hadith through prominent classical masters including Shu'ba and Al-A'mash." }
    ],
    summaryHinglish: "Sajda-e-Tilawat qalb ko shaitan ke takabbur se paak kar ke bandagi ki azeem rahat bakhshta hai.",
    summaryEnglish: "Sajdah Tilawat purges the soul of satanic arrogance, infusing the heart with blissful servant hood."
  },
  {
    id: 147,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn az-Zubair (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn az-Zubair (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tashahhud Mein Baithne Aur Ungli Ka Tareeqa", text: "Rasoolullah (ﷺ) jab namaz mein (Tashahhud ke liye) baithte to apna baayan paon apni raan aur pindli ke darmiyan bichha lete, aur apna daayan paon khada rakhte (Tawarruk)." },
      { label: "Dast-e-Mubarak Ki Hay'at", text: "Aap apna baayan hath apne baayen ghutne par rakhte, aur apna daayan hath apni daayen raan par rakhte, aur apni ungli (shahadat ki ungli) se ishara farmate the." }
    ],
    englishBullets: [
      { label: "Postural Arrangement in Tashahhud", text: "When the Messenger of Allah (ﷺ) sat in prayer for Tashahhud, he placed his left foot tucked beneath his thigh and shin, keeping his right foot upright (Tawarruk)." },
      { label: "Placement of Hands and Pointing", text: "He rested his left hand flat upon his left knee, laid his right hand upon his right thigh, and pointed attentively with his index finger." }
    ],
    summaryHinglish: "Tashahhud mein shahadat ki ungli se ishara karna tawheed ka amali elaan hai aur Tawarruk aakhri qaydah ki masnoon hay'at hai.",
    summaryEnglish: "Pointing with the index finger during Tashahhud proclaims divine oneness, while Tawarruk represents the sunnah of the final sitting."
  },
  {
    id: 148,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn az-Zubair (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn az-Zubair (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ungli Par Nazar Rakhna", text: "Nabi-e-Akram (ﷺ) jab ungli se ishara farmate to aapki nazar apni ungli ke ishare se aage nahi jaati thi (yaani poori tawajjo ungli par rehti thi)." }
    ],
    englishBullets: [
      { label: "Focusing Gaze Upon the Pointing Finger", text: "When pointing with his index finger, the Prophet's gaze did not stray beyond his pointing finger, anchoring his vision upon the gesture." }
    ],
    summaryHinglish: "Tashahhud ke dauran nazar ko shahadat ki ungli par markooz rakhna khushoo ko bhatakne se bachata hai.",
    summaryEnglish: "Resting one's gaze upon the pointing index finger during Tashahhud anchors visual attention and guards against wandering thoughts."
  },
  {
    id: 149,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chhapan (53) Ka Halqah Banana", text: "Rasoolullah (ﷺ) jab Tashahhud mein baithte to apna daayan hath daayen ghutne par rakhte aur pachaas aur teen (53) ka aqad banate (angoothe ko darmiyani ungli par rakh kar gol daera banate) aur shahadat ki ungli se ishara farmate." }
    ],
    englishBullets: [
      { label: "The Form of Fifty-Three", text: "When sitting for Tashahhud, the Messenger of Allah (ﷺ) placed his right hand upon his right knee, shaped his fingers into the numeric knot of fifty-three (circling thumb with middle finger), and pointed with his index finger." }
    ],
    summaryHinglish: "Angoothe aur darmiyani ungli ka halqah bana kar shahadat ki ungli se ishara karna sunnat-e-nabawi ka azeem husn hai.",
    summaryEnglish: "Forming a ring with the thumb and middle finger while extending the index finger embodies the refined prophetic posture."
  },
  {
    id: 150,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tamaam Ungliyon Ko Band Karna", text: "Aapne apni tamaam ungliyon ko band farmaya aur sirf kalma ki ungli (index finger) se Qibla rukh ishara farmaya." }
    ],
    englishBullets: [
      { label: "Clenching the Fingers and Pointing", text: "He clenched all his fingers into a gentle fist and pointed his index finger in the direction of the Qiblah." }
    ],
    summaryHinglish: "Ishara-e-Shahadat kalma-e-tawheed par qalb o lisan aur aaza ki yaksu'ee ka azeem izhaar hai.",
    summaryEnglish: "The gesture of the index finger harmonizes heart, tongue, and limbs in unified declaration of divine singularity."
  },
  {
    id: 151,
    narrator: "Riwayat hai: Ali ibn Abdur Rahman al-Mu'awi se:",
    narratorEnglish: "Narrated by Ali ibn Abdur Rahman al-Mu'awi:",
    hinglishBullets: [
      { label: "Kankariyon Se Khelne Par Tokna", text: "Sayyidina Abdullah ibn Umar ne mujhe namaz mein kankariyon se khelte dekha. Jab main namaz se farigh hua to unhone mana farmaya aur bataya: 'Aise karo jaise Rasoolullah (ﷺ) karte the.'" },
      { label: "Sunnat Tareeqa Sikhana", text: "Unhone apna daayan hath daayen raan par rakha, tamaam ungliyan band kar ke angoothe ko darmiyani ungli par chhuaaya aur shahadat ki ungli se ishara kiya, aur baayan hath baayen ghutne par bichha kar rakha." }
    ],
    englishBullets: [
      { label: "Correcting Fidgeting with Pebbles", text: "Abdullah ibn Umar observed me playing with pebbles during prayer; when I concluded, he corrected me saying: 'Act as the Messenger of Allah (ﷺ) acted'." },
      { label: "Demonstrating the Sunnah", text: "He placed his right hand upon his right thigh, curled his fingers making a circle with thumb and middle finger, pointed his index finger, and laid his left hand spread across his left knee." }
    ],
    summaryHinglish: "Sahaba-e-Kiram namaz mein fazool harkat karne walo ko foran tok kar sahih sunnat sikhaya karte the.",
    summaryEnglish: "The Companions actively corrected fidgeting in prayer, patiently imparting the authentic sunnah to younger generations."
  },
  {
    id: 152,
    narrator: "Riwayat hai: Sayyidina Sa'd ibn Abi Waqqas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Sa'd ibn Abi Waqqas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Martaba Salam Pherna", text: "Maine Rasoolullah (ﷺ) ko namaz ke aakhir mein daayen aur baayen taraf salam pherte dekha, yahan tak ke peeche se aapke rukhsaar (cheek) ki safedi nazar aane lagti thi." }
    ],
    englishBullets: [
      { label: "Two Salutations Concluding Prayer", text: "I watched the Messenger of Allah (ﷺ) pronounce taslim to his right and to his left, turning his head so completely that the whiteness of his cheek became visible from behind." }
    ],
    summaryHinglish: "Namaz ka ikhtetaam daayen aur baayen do martaba 'As-Salamu Alaykum wa Rahmatullah' keh kar karna aala tareen masnoon amal hai.",
    summaryEnglish: "Concluding prayer with two distinct salutations to the right and left until the cheek's profile is visible represents the ideal sunnah."
  },
  {
    id: 153,
    narrator: "Riwayat hai: Abu Ma'mar se, Abdullah ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Ma'mar, via Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Makkah Ke Ameer Ka Do Salam Pherna", text: "Makkah ke ek ameer ne namaz mein do salam phere to Abdullah ibn Mas'ud ne farmaya: 'Yeh shakhs kahan se yeh sunnat laya hai? Rasoolullah (ﷺ) bhi isi tarah do salam phera karte the.'" }
    ],
    englishBullets: [
      { label: "Affirming the Double Taslim in Mecca", text: "An amir in Mecca concluded prayer with two salutations, whereupon Abdullah ibn Mas'ud remarked approvingly: 'Whence did he learn this sunnah? Indeed the Messenger of Allah (ﷺ) consistently pronounced two salutations'." }
    ],
    summaryHinglish: "Do salam pherna sunnat-e-nabawi ka mustaqil dastoor tha jise sahaba-e-kiram ne poori hifazat ke sath aage muntaqil kiya.",
    summaryEnglish: "The dual taslim was the enduring prophetic practice, meticulously preserved and transmitted by the Companions."
  },
  {
    id: 154,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Salam Ki Fazilat", text: "Nabi (ﷺ) daayen janib salam pherte to 'As-Salamu Alaykum wa Rahmatullah' kehte aur baayen janib bhi isi tarah salam farmate the." }
    ],
    englishBullets: [
      { label: "Formula of the Dual Salutation", text: "The Prophet uttered 'Peace be upon you and the mercy of Allah' turning right, and identically upon turning to his left." }
    ],
    summaryHinglish: "Salam ke alfaaz mein 'wa Rahmatullah' ka izafa karna masnoon aur mustahab tareeqa hai.",
    summaryEnglish: "Including 'wa Rahmatullah' in both right and left salutations represents the established sunnah wording."
  },
  {
    id: 155,
    narrator: "Riwayat hai: Aamir ibn Sa'd se, apne walid Sayyidina Sa'd ibn Abi Waqqas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Aamir ibn Sa'd, from his father Sayyidina Sa'd ibn Abi Waqqas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Rukhsaar Ki Deed", text: "Sa'd ne bayan kiya ke Rasoolullah (ﷺ) ke gardan modne par unke mubarak rukhsaar ki chamak saaf dikhayi deti thi." }
    ],
    englishBullets: [
      { label: "Luminous Profile", text: "Sa'd testified that the radiant brightness of the Prophet's cheek shone clearly as he completed his turning salutation." }
    ],
    summaryHinglish: "Salam pherte waqt gardan ko poori tarah daayen aur baayen modna taake pichli saffon ko chehra dikhe sunnat ka husn hai.",
    summaryEnglish: "Turning the head fully to the right and left so that the cheek profile is visible to rear ranks embodies the beauty of taslim."
  },
  {
    id: 156,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Takbir Se Namaz Ke Ikhtetaam Ki Pehchan", text: "Hum Rasoolullah (ﷺ) ki namaz ke khatam hone ko Takbir (buland aawaz se zikr) ke zariye pehchaante the." }
    ],
    englishBullets: [
      { label: "Recognizing Conclusion by Takbir", text: "We used to recognize the conclusion of the Prophet's prayer by the collective Takbir (audible remembrance) rising from the congregation." }
    ],
    summaryHinglish: "Farz namaz ke foran baad ba-aawaz-e-buland zikr o takbir karna shuru-e-islam ka mashhoor sha'aar tha taake logon ko namaz ke khatmay ka ilm ho.",
    summaryEnglish: "Audible collective remembrance immediately following obligatory prayer was an established early practice signaling the prayer's conclusion."
  },
  {
    id: 157,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Buland Aawaz Se Zikr", text: "Ibn Abbas ne farmaya: Rasoolullah (ﷺ) ke zamaane mein farz namaz se farigh hone ke baad buland aawaz se zikr kiya jata tha; main jab use sunta to samajh jata ke log namaz se farigh ho chuke hain." }
    ],
    englishBullets: [
      { label: "Audible Post-Prayer Remembrance", text: "Ibn Abbas stated: 'Audible dhikr following the obligatory prayer was the norm during the era of the Prophet (ﷺ); whenever I heard it, I knew the congregation had concluded'." }
    ],
    summaryHinglish: "Namaz ke foran baad zikr-e-ilahi mein mashghool hona dil ko noor aur ajar bakhshta hai.",
    summaryEnglish: "Engaging in immediate divine remembrance upon concluding prayer infuses the soul with tranquility and immense reward."
  },
  {
    id: 158,
    narrator: "Riwayat hai: Amr ibn Dinar se, Abu Ma'bad aur Sayyidina Ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Amr ibn Dinar, from Abu Ma'bad, via Sayyidina Ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Ke Baad Ka Shughal", text: "Sahaba-e-Kiram farz namaz ke baad fuzool baatein karne ke bajaye tasbih, tahmid aur takbir mein mashghool ho jaate the." }
    ],
    englishBullets: [
      { label: "Devotional Engagement After Prayer", text: "The Companions immediately immersed themselves in glorification, praise, and takbir rather than indulging in idle chatter." }
    ],
    summaryHinglish: "Masjid se nikalne se pehle masnoon azkaar ka vird karna ibadat ki takmeel ka zariya hai.",
    summaryEnglish: "Reciting authentic supplications before departing the sanctuary seals the perfection of one's devotional act."
  },
  {
    id: 159,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Yahoodi Aurat Aur Azaab-e-Qabr Ka Zikr", text: "Mere paas ek yahoodi aurat aayi aur usne kaha: 'Kya tumhein maloom hai ke tum log apni qabron mein aazmaye jaoge?' Rasoolullah (ﷺ) tashreef laaye to maine daryaft kiya. Aapne farmaya: 'Yeh yahoodi jhooth kehte hain.'" },
      { label: "Wahi Ke Baad Tasdeeq Aur Dua", text: "Phir kuch din baad wahi nazil hui to Nabi (ﷺ) ne farmaya: 'Sun lo! Tumhein beshak qabron mein aazmaya jayega.' Uske baad maine hamesha Rasoolullah (ﷺ) ko namaz mein azaab-e-qabr se panah mangte suna." }
    ],
    englishBullets: [
      { label: "The Jewish Woman and the Grave", text: "A Jewish woman entered upon me saying: 'Do you know you will be tested in your graves?' When the Prophet (ﷺ) entered, I asked him and he initially dismissed their theological exaggerations." },
      { label: "Divine Revelation and Seeking Refuge", text: "Soon thereafter revelation descended, and the Prophet announced: 'Behold, you shall indeed be tested in your graves!' Thereafter, I consistently heard him seeking refuge from the punishment of the grave in every prayer." }
    ],
    summaryHinglish: "Azaab-e-Qabr bar-haq hai, aur namaz ke aakhir mein azaab-e-qabr se panah maangna mustanad sunnat-e-nabawi hai.",
    summaryEnglish: "The punishment and trial of the grave are absolute reality; seeking refuge from them prior to taslim is an emphatic sunnah."
  },
  {
    id: 160,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaab-e-Qabr Ki Haqeeqat", text: "Nabi (ﷺ) ne farmaya ke qabr ka azaab sach hai, aur momin ko har namaz ke aakhir mein is se panah talab karni chahiye." }
    ],
    englishBullets: [
      { label: "Reality of Grave Punishment", text: "The Prophet (ﷺ) declared that the trial of the grave is authentic truth, urging believers to seek divine protection from it in every prayer." }
    ],
    summaryHinglish: "Qabr aakhirat ki pehli manzil hai; agar yahan nijaat mil gayi to aage ke marahil aasan ho jaate hain.",
    summaryEnglish: "The grave is the first stage of the Hereafter; if one finds salvation therein, all subsequent stages are made easy."
  },
  {
    id: 161,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Do Yahoodi Budhiyon Ki Aamad", text: "Medina ki do boodhi yahoodi auratein aayeen aur unhone azaab-e-qabr ka zikr kiya. Rasoolullah (ﷺ) ne wahi aane ke baad farmaya: 'Unhone sach kaha, beshak murdon ko qabron mein azaab hota hai jise janwar sunte hain.'" }
    ],
    englishBullets: [
      { label: "Two Elderly Jewish Women", text: "Two elderly Jewish women of Medina visited mentioning grave punishment. Following divine revelation, the Prophet affirmed: 'They spoke truth; indeed the deceased are tormented in graves such that animals hear their distress'." }
    ],
    summaryHinglish: "Qabr ke azaab ki cheekh pukaar janwar sunte hain magar insaanon aur jinnon se parday ki wajah se posheeda rakhi gayi hai.",
    summaryEnglish: "The cries of grave punishment are audible to beasts, but veiled from humans and jinn as a trial of unseen faith."
  },
  {
    id: 162,
    narrator: "Riwayat hai: Masrooq se, Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Masrooq, via Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Har Namaz Mein Panah Mangna", text: "Sayyidatuna Aisha ne farmaya: 'Maine uske baad kisi namaz mein aisa nahi dekha jisme Rasoolullah (ﷺ) ne azaab-e-qabr se panah na maangi ho.'" }
    ],
    englishBullets: [
      { label: "Constant Prophetic Practice", text: "Aisha affirmed: 'Never did I witness the Messenger of Allah (ﷺ) offer any prayer thereafter without seeking refuge from the punishment of the grave'." }
    ],
    summaryHinglish: "Nabi-e-Kareem (ﷺ) ka har namaz mein yeh dua maangna ummat ko qabr ki aazmaish ki sangeeni se aagah karta hai.",
    summaryEnglish: "The Prophet's unwavering prayer against grave torment signals to the Ummah the terrifying gravity of the first post-mortal station."
  },
  {
    id: 163,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Dajjal Ke Fitne Se Panah", text: "Aapne namaz mein azaab-e-qabr ke sath Fitna-e-Masih ad-Dajjal se bhi panah maangne ka zikr farmaya." }
    ],
    englishBullets: [
      { label: "Refuge from the Trial of Dajjal", text: "Recorded that the Prophet coupled refuge from the grave with protection from the tribulation of the False Messiah (Al-Masih ad-Dajjal)." }
    ],
    summaryHinglish: "Dajjal ka fitna insani tareekh ka sab se bada fitna hai jis se har nabi ne apni qaum ko daraya.",
    summaryEnglish: "The tribulation of the Antichrist is the most perilous trial in human history, against which every prophet warned his followers."
  },
  {
    id: 164,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chaar Cheezon Se Panah Ka Farman", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi aakhri Tashahhud se farigh ho to chaar cheezon se Allah ki panah maange:'" },
      { label: "Chaar Fitne", text: "1. Azaab-e-Jahannam se. 2. Azaab-e-Qabr se. 3. Zindagi aur maut ke fitnon se. 4. Aur Masih ad-Dajjal ke shar se." }
    ],
    englishBullets: [
      { label: "Command to Seek Refuge from Four Evils", text: "The Messenger of Allah (ﷺ) commanded: 'When any of you finishes the final Tashahhud, let him seek refuge with Allah from four perils:'" },
      { label: "The Four Perils", text: "1. From the punishment of Hellfire. 2. From the punishment of the grave. 3. From the trials of life and death. 4. And from the evil tribulation of the False Messiah'." }
    ],
    summaryHinglish: "Tashahhud ke baad aur salam se pehle yeh chaar panah maangna itna ahem hai ke baaz ulama ne ise wajib qarar diya hai.",
    summaryEnglish: "Seeking protection from these four calamities prior to taslim is so vital that eminent scholars deemed it mandatory."
  },
  {
    id: 165,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Gunah Aur Qarz Se Panah", text: "Nabi (ﷺ) namaz mein yeh bhi padhte the: 'Allahumma inni a'udhu bika minal-ma'thami wal-maghram' (Aye Allah! Main gunah aur qarz ke bojh se Teri panah mangta hoon). Kisi ne poocha: Aap qarz se itni panah kyun mangte hain? Farmaya: 'Jab aadmi qarzdaar hota hai to baat karta hai to jhooth bolta hai aur wada karta hai to khilaf-warzi karta hai.'" }
    ],
    englishBullets: [
      { label: "Refuge from Sin and Debt", text: "The Prophet (ﷺ) also supplicated in prayer: 'O Allah, I seek refuge in You from sin and heavy debt'. Someone asked: 'Why do you seek refuge so frequently from debt?' He replied: 'When a man is in debt, he speaks and lies, and makes promises and breaks them'." }
    ],
    summaryHinglish: "Qarz insaan ke akhlaaq aur sachai ko tabah kar deta hai, is liye qarz ke bojh se namaz mein panah maangna masnoon hai.",
    summaryEnglish: "Debt severely erodes moral integrity, making regular supplication against financial enslavement an indispensable sunnah."
  },
  {
    id: 166,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masnoon Dua Ke Alfaaz", text: "Rasoolullah (ﷺ) ne farmaya: 'Kaho: Allahumma inni a'udhu bika min adhabi jahannama, wa min adhabil-qabri, wa min fitnatil-mahya wal-mamati, wa min sharri fitnatil-masihid-dajjal.'" }
    ],
    englishBullets: [
      { label: "Prescribed Wording of Supplication", text: "The Prophet (ﷺ) instructed: 'Say: O Allah, I seek refuge in You from the torment of Hell, from the torment of the grave, from the trials of life and death, and from the evil of the False Messiah'." }
    ],
    summaryHinglish: "Yeh dua har musalman ko zabaani yaad honi chahiye aur har farz o nafl namaz ke aakhir mein padhni chahiye.",
    summaryEnglish: "Every Muslim should memorize this comprehensive supplication and utter it in every obligatory and voluntary prayer."
  },
  {
    id: 167,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dua-e-Isti'adhah Ki Takeed", text: "Nabi-e-Akram (ﷺ) ne is dua ko namaz ke laazmi hisse ke taur par Sahaba ko ta'leem farmaya." }
    ],
    englishBullets: [
      { label: "Emphasis on Seeking Refuge", text: "The Prophet (ﷺ) instilled this prayer into his Companions as an indispensable protective seal upon their worship." }
    ],
    summaryHinglish: "Zindagi aur maut ke fitnon mein gunahon ka imtehan aur naz'a ke waqt shaitan ka hamla shaamil hai.",
    summaryEnglish: "The trials of life and death encompass temptations toward sin during life and satanic assaults at the moment of dying."
  },
  {
    id: 168,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jahannam Ke Azaab Se Panah", text: "Aapne Jahannam ki aag aur uske holnaak azaab se Allah ki azeem panah talab karne ka hukm diya." }
    ],
    englishBullets: [
      { label: "Refuge from Infernal Torment", text: "Commands earnest imploring of divine salvation from the terrors and eternal damnation of Hellfire." }
    ],
    summaryHinglish: "Dozakh ki aag se nijaat hi momin ki kamyabi ka asal me'yar hai.",
    summaryEnglish: "Salvation from the infernal fire is the supreme benchmark of ultimate success in the sight of Allah."
  },
  {
    id: 169,
    narrator: "Riwayat hai: Ibn Tawus se, apne walid aur Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Ibn Tawus, from his father, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tawus Ka Apne Bete Ko Hukm", text: "Tawus ne apne bete se poocha: Kya tumne namaz mein yeh dua padhi hai? Bete ne kaha: Nahi. To Tawus ne farmaya: 'Utho aur apni namaz dobara padho!' (is dua ki azeem ahmiyat ki wajah se)." }
    ],
    englishBullets: [
      { label: "Tawus Ordering His Son to Repeat Prayer", text: "Tawus asked his son: 'Did you recite this supplication in your prayer?' The son answered: 'No'. Tawus commanded: 'Stand and repeat your prayer!' due to its profound obligatory status in his view." }
    ],
    summaryHinglish: "Salaf-e-Saliheen is dua ko itna ahem samajhte the ke ise chhodne par namaz dohrane ka hukm dete the.",
    summaryEnglish: "The early righteous forebears held this supplication in such esteem that some ordered repeating prayer if omitted."
  },
  {
    id: 170,
    narrator: "Riwayat hai: Al-A'raj se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Al-A'raj, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Jam'iyat", text: "Is riwayat mein bhi chaar azeem aafaat se panah mangne ka tasalsul aala asaneed se bayan hua hai." }
    ],
    englishBullets: [
      { label: "Consensus of Authorities", text: "Corroborates through the distinguished chain of Al-A'raj the enduring necessity of seeking refuge from the four tribulations." }
    ],
    summaryHinglish: "Namaz momin ki dhaal hai jo use dunya aur aakhirat ke tamaam fitnon se mehfooz rakhti hai.",
    summaryEnglish: "Prayer serves as the believer's supreme armor, shielding body and soul against both temporal and eschatological perils."
  },
  {
    id: 171,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dua Ki Pabandi", text: "Rasoolullah (ﷺ) hamesha namaz ke aakhir mein azaab-e-qabr aur Dajjal se panah maangte the." }
    ],
    englishBullets: [
      { label: "Perpetual Seeking of Protection", text: "The Messenger of Allah (ﷺ) perpetually sought refuge from grave torment and the Antichrist before completing his prayers." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke masoom hone ke bawajood panah maangna ummat ko dua ki talab sikhane ke liye tha.",
    summaryEnglish: "Though sinless, the Prophet's persistent supplications served to instruct his followers in total reliance upon Allah."
  },
  {
    id: 172,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Salam Ke Baad Baithne Ka Waqt", text: "Rasoolullah (ﷺ) jab salam pherte to sirf itni der baithte jitni der mein yeh dua padhi jaye: 'Allahumma Antas-Salam wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram' (Aye Allah! Tu hi Salamati wala hai aur Teri hi taraf se salamati hai, Tu ba-barkat hai aye Jalal aur Ikram wale)." }
    ],
    englishBullets: [
      { label: "Duration of Sitting After Taslim", text: "When the Messenger of Allah (ﷺ) pronounced taslim, he remained seated facing the congregation only long enough to say: 'O Allah, You are Peace and from You comes peace; blessed are You, O Possessor of Majesty and Honor'." }
    ],
    summaryHinglish: "Farz namaz ke foran baad 'Allahumma Antas-Salam' padhna aur phir rukh badalna masnoon tareeqa hai.",
    summaryEnglish: "Reciting 'Allahumma Antas-Salam' immediately upon finishing obligatory prayer before repositioning oneself is the established sunnah."
  },
  {
    id: 173,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dua-e-Isti'adhah Quran Ki Tarah Sikhana", text: "Rasoolullah (ﷺ) humein yeh dua (azaab-e-jahannam, azaab-e-qabr, fitna-e-dajjal aur zindagi o maut ke fitnon se panah) is tarah sikhate the jaise Quran ki surah sikhaya karte the." }
    ],
    englishBullets: [
      { label: "Taught Like a Surah of the Quran", text: "The Messenger of Allah (ﷺ) used to teach us this supplication (seeking refuge from the four tribulations) just as he would teach us a surah from the Holy Quran." }
    ],
    summaryHinglish: "Kisi dua ko Quran ki surah ki tarah sikhana uski azeem tareen shaan aur farziyat jaise muqam ki daleel hai.",
    summaryEnglish: "Teaching a supplication with the pedagogical rigor applied to Quranic surahs highlights its paramount spiritual weight."
  },
  {
    id: 174,
    narrator: "Riwayat hai: Sayyidina Thawban (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Thawban (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Teen Martaba Astaghfirullah", text: "Rasoolullah (ﷺ) jab apni namaz se farigh hote to teen martaba 'Astaghfirullah' (Main Allah se bakhshish chahta hoon) kehte, phir farmate: 'Allahumma Antas-Salam wa minkas-salam tabarakta ya Dhal-Jalali wal-Ikram.'" },
      { label: "Auza'i Ka Bayan", text: "Imam Auza'i se poocha gaya ke istighfar kaise kiya jaye? Unhone kaha: 'Tum kaho: Astaghfirullah, Astaghfirullah.'" }
    ],
    englishBullets: [
      { label: "Threefold Istighfar Following Taslim", text: "When the Messenger of Allah (ﷺ) concluded his prayer, he sought forgiveness thrice saying: 'Astaghfirullah', and then pronounced: 'O Allah, You are Peace and from You comes peace; blessed are You, O Possessor of Majesty and Honor'." },
      { label: "Auza'i on How to Utter Istighfar", text: "Imam Al-Awza'i was asked how the istighfar should be phrased; he replied: 'You simply say: Astaghfirullah, Astaghfirullah'." }
    ],
    summaryHinglish: "Ibadat ke foran baad istighfar karna is baat ka ahtraaf hai ke hum se namaz ka poora haq ada nahi ho saka.",
    summaryEnglish: "Seeking divine pardon immediately after worship acknowledges our shortcomings in rendering perfect devotion to Allah."
  },
  {
    id: 175,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Dhal-Jalali Wal-Ikram Ka Zikr", text: "Aapne farmaya ke Nabi (ﷺ) salam ke foran baad Rabbul Jalal ki ba-barkat zaat ka shukr ada karte the." }
    ],
    englishBullets: [
      { label: "Extolling Majesty and Honor", text: "Narrated that immediately following taslim, the Prophet praised the sublime generosity of the Lord of Majesty and Honor." }
    ],
    summaryHinglish: "Allah ke naam 'As-Salam' mein dunya o aakhirat ki har museebat se salamati ka raaz posheeda hai.",
    summaryEnglish: "Calling upon Allah's divine name 'As-Salam' unlocks divine protection against all temporal and eternal calamities."
  },
  {
    id: 176,
    narrator: "Riwayat hai: Ibn Numair ke tareeq se, Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Ibn Numair, from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Lafzi Wazahath", text: "Is riwayat mein 'Dhal-Jalali wal-Ikram' ke azeem alfaaz ki pukhta tasdeeq aayi hai." }
    ],
    englishBullets: [
      { label: "Textual Specificity", text: "Explicitly verifies the majestic attribution 'Possessor of Glory and Generosity' in the concluding supplication." }
    ],
    summaryHinglish: "Har farz namaz ke baad is masnoon dua ko padhne se dil ko itminan aur sukoon naseeb hota hai.",
    summaryEnglish: "Uttering this authentic supplication after every obligatory prayer bestows tranquility and peace upon the heart."
  },
  {
    id: 177,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sunnat-e-Dhikr", text: "Nabi-e-Kareem (ﷺ) ne namaz ke baad azkaar ko hamesha apni aadat-e-mubarka banaye rakha." }
    ],
    englishBullets: [
      { label: "The Sunnah of Remembrance", text: "The Prophet (ﷺ) established post-prayer remembrance as a constant, uninterrupted devotion in his daily routine." }
    ],
    summaryHinglish: "Namaz ke baad ka waqt duaon ki qabooliyat ka azeem tareen waqt hota hai.",
    summaryEnglish: "The sacred moments immediately following obligatory prayers offer exceptional receptivity for accepted supplications."
  },
  {
    id: 178,
    narrator: "Riwayat hai: Sayyidina Al-Mughirah ibn Shu'ba (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Al-Mughirah ibn Shu'ba (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mu'awiyah (رضي الله عنه) Ke Khat Ka Jawab", text: "Sayyidina Mu'awiyah ne Mughirah ko khat likha ke mujhe woh dua likh bhejo jo tumne Rasoolullah (ﷺ) se suni ho. Mughirah ne apne katib Warrad ke zariye likhwa kar bheja:" },
      { label: "Azeem Masnoon Dua", text: "'Rasoolullah (ﷺ) har farz namaz ke baad salam pher kar yeh dua padhte the: La ilaha illallahu wahdahu la shareeka lahu, lahul-mulku wa lahul-hamdu wa Huwa ala kulli shay'in Qadeer. Allahumma la mani'a lima a'tayta, wala mu'tiya lima mana'ta, wala yanfa'u dhal-jaddi minkal-jadd.'" },
      { label: "Dua Ka Mafhoom", text: "'Allah ke siwa koi ma'bood nahi, Woh akela hai, Uska koi shareek nahi, Usi ki baadshahat hai aur Usi ke liye tamaam ta'reef hai aur Woh har cheez par Qadir hai. Aye Allah! Jise Tu de use koi rokne wala nahi, aur jise Tu rok le use koi dene wala nahi, aur kisi daulatmand ko uski daulat Tere azaab se nahi bacha sakti.'" }
    ],
    englishBullets: [
      { label: "Response to Caliph Mu'awiyah's Letter", text: "Sayyidina Mu'awiyah wrote to Al-Mughirah requesting the precise supplication he heard the Prophet utter. Al-Mughirah dictated to his scribe Warrad:" },
      { label: "Supreme Post-Prayer Invocation", text: "'Following each obligatory prayer, the Prophet (ﷺ) proclaimed: None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He has power over all things. O Allah, none can withhold what You give, none can grant what You withhold, and no fortune can benefit the fortunate against Your will'." }
    ],
    summaryHinglish: "Yeh dua tawheed aur taqdeer par kamil imaan ka ailaan hai; isme iqrar hai ke har nafa aur nuqsan sirf Allah ke qabzay mein hai.",
    summaryEnglish: "This majestic prayer affirms uncompromised monotheism, declaring that all destiny, provision, and honor reside solely in Allah's hands."
  },
  {
    id: 179,
    narrator: "Riwayat hai: Sayyidina Al-Mughirah ibn Shu'ba (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Al-Mughirah ibn Shu'ba (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahaba Ka Ilmi Rabita", text: "Khulafa aur umara sahaba-e-kiram se Nabi (ﷺ) ki sunnat aur duaon ke nuskhe daryaft kar ke un par amal karte the." }
    ],
    englishBullets: [
      { label: "Epistolary Exchange of Prophetic Sunnah", text: "Early rulers and governors correspondence diligently with senior Companions to record and practice authentic prophetic supplications." }
    ],
    summaryHinglish: "Sunnat-e-nabawi ko tehreeri taur par mehfooz karna aur aage phailana sahaba ki azeem amanat-daari thi.",
    summaryEnglish: "Documenting and propagating prophetic supplications in writing reflects the meticulous fidelity of the Companions."
  },
  {
    id: 180,
    narrator: "Riwayat hai: Warrad (Mughirah ibn Shu'ba ke azaad karda ghulam) se:",
    narratorEnglish: "Narrated by Warrad (freed slave and scribe of Al-Mughirah ibn Shu'ba):",
    hinglishBullets: [
      { label: "Khat Ki Kitabat", text: "Warrad ne bayan kiya: Maine khud apne hathon se Al-Mughirah ke kehne par Mu'awiyah (رضي الله عنه) ko yeh mubarak dua tehreer ki thi." }
    ],
    englishBullets: [
      { label: "Eyewitness Scribe", text: "Warrad recounted: 'I personally transcribed this blessed prophetic supplication with my own hands at Al-Mughirah's dictation for Mu'awiyah'." }
    ],
    summaryHinglish: "Hadees ke asoolon mein katib aur raawi ki gawahi sanad ko aala tareen darje par pahuncha deti hai.",
    summaryEnglish: "The direct testimony of the original scribe elevates the historical authentication of this hadith to the highest canonical rank."
  }
];

let out = `// Sahih Muslim Book 5: Part 3 (Hadiths 121 to 180)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b5Part3Curated = {\n`;

for (const d of p3Definitions) {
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

fs.writeFileSync('scripts/curated-b5-part3.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b5-part3.mjs for 60 hadiths!');
