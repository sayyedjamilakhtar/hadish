import fs from 'fs';

const allHadiths = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));
const h = (id) => allHadiths.find(x => x.id === id);

const p2Definitions = [
  {
    id: 51,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khulafa-e-Rashideen Ka Tareeqa", text: "Maine Rasoolullah (ﷺ), Sayyidina Abu Bakr, Sayyidina Umar aur Sayyidina Uthman ke peeche namaz padhi; woh sab namaz ki qira'at 'Alhamdu lillahi Rabbil Aalameen' se shuru farmate the." },
      { label: "Bismillah Aahista Padhna", text: "Woh qira'at ke aaghaz mein 'Bismillah ar-Rahman ar-Rahim' buland aawaz se nahi padhte the." }
    ],
    englishBullets: [
      { label: "Practice of the Rightly Guided Caliphs", text: "I prayed behind the Prophet (ﷺ), Abu Bakr, Umar, and Uthman; all of them commenced recitation with 'Alhamdu lillahi Rabbil Aalameen'." },
      { label: "Silent Bismillah", text: "They did not pronounce 'Bismillah ar-Rahman ar-Rahim' audibly at the beginning of recitation." }
    ],
    summaryHinglish: "Surah Al-Fatiha se pehle Bismillah aahista padhna Rasoolullah (ﷺ) aur Khulafa-e-Rashideen ka mustanad tareeqa tha.",
    summaryEnglish: "Reciting Bismillah quietly before Surah Al-Fatiha reflects the consistent practice of the Prophet and the Rightly Guided Caliphs."
  },
  {
    id: 52,
    narrator: "Riwayat hai: Shu'ba se, Qatadah aur Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Shu'ba, from Qatadah, via Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Wazahath", text: "Is riwayat mein bhi qira'at ka aaghaz Al-Hamd se hone aur Bismillah buland na kehne ki tasdeeq marwi hai." }
    ],
    englishBullets: [
      { label: "Corroborated Silent Opening", text: "Reaffirms that the audible portion of the prayer began directly with the verses of Surah Al-Fatiha." }
    ],
    summaryHinglish: "Qira'at-e-Jahri mein Fatiha ke shuruati lafz ka elaan tawheed o hamd se hota hai.",
    summaryEnglish: "Audible congregational recitation opens explicitly with the majestic praise of Allah, Lord of all the worlds."
  },
  {
    id: 53,
    narrator: "Riwayat hai: Abdah ibn Abi Lubabah se:",
    narratorEnglish: "Narrated by Abdah ibn Abi Lubabah:",
    hinglishBullets: [
      { label: "Sayyidina Umar (رضي الله عنه) Ka Sana Padhna", text: "Sayyidina Umar namaz ke aaghaz mein buland aawaz se yeh dua padhte the taake log seekhein: 'Subhanakallahumma wa bihamdika wa tabarakasmuka wa ta'ala jadduka wala ilaha ghayruk'." }
    ],
    englishBullets: [
      { label: "Umar Teaching Opening Supplication", text: "Umar used to recite aloud to instruct the people: 'Subhanakallahumma wa bihamdika wa tabarakasmuka wa ta'ala jadduka wala ilaha ghayruk' (Glory and praise be to You O Allah...)." }
    ],
    summaryHinglish: "Namaz ki shuruat mein Sana (dua-e-isteftah) padhna sunnat hai, aur ta'leem ki garaz se imam ka kabhi aawaz se kehna jaiz hai.",
    summaryEnglish: "Reciting the opening glorification is a beloved Sunnah, occasionally taught audibly by leaders for public instruction."
  },
  {
    id: 54,
    narrator: "Riwayat hai: Abu Talha se, Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Abu Talha, from Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Alhamdu Lillahi Rabbil Aalameen", text: "Sahaba-e-Kiram ne gawaahi di ke Nabi (ﷺ) ke peeche jahri namazon mein sabse pehli buland aawaz 'Alhamdu lillahi Rabbil Aalameen' ki aati thi." }
    ],
    englishBullets: [
      { label: "Audible Opening", text: "Companions testified that the first audible words heard from the Prophet in loud prayers were 'Alhamdu lillahi Rabbil Aalameen'." }
    ],
    summaryHinglish: "Sunnat-e-Nabawi mein ibadat ke aadaab ko sahaba ne mukammal ehtiyat se mehfooz rakha.",
    summaryEnglish: "The Companions exercised meticulous care in noting the exact auditory nuances of Prophetic worship."
  },
  {
    id: 55,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Tabassum", text: "Rasoolullah (ﷺ) hamare darmiyan tashreef farma the ke Aap par halki si oongh taari hui, phir Aapne muskuraate hue apna sar mubarak uthaya. Humne poocha: 'Ya Rasoolullah! Kis cheez ne Aapko hansaya?'" },
      { label: "Surah Al-Kawthar Ka Nazool", text: "Aap (ﷺ) ne farmaya: 'Abhi mujh par ek Surah nazil hui hai: Bismillah ar-Rahman ar-Rahim: Inna a'tainakal-kawthar, fa-salli li-Rabbika wanhar, inna shani'aka huwal-abtar.' Phir farmaya: 'Kya jaante ho Kausar kya hai? Yeh Jannat ki ek azeem nehar hai jo mere Rab ne mujhe ata farmai hai!'" }
    ],
    englishBullets: [
      { label: "The Blessed Smile", text: "While resting among us, the Prophet (ﷺ) lightly dozed, then raised his head smiling. We asked: 'What made you smile, O Messenger of Allah?'" },
      { label: "Revelation of Surah Al-Kawthar", text: "He announced: 'A Surah was just revealed to me: In the Name of Allah, the Most Gracious, the Most Merciful: Indeed, We have granted you Al-Kawthar; so pray to your Lord and sacrifice; indeed your enemy is cut off.' He added: 'Do you know what Kawthar is? It is a celestial river granted to me by my Lord!'" }
    ],
    summaryHinglish: "Surah Al-Kawthar Nabi Kareem (ﷺ) ke azeem maqam, Hauz-e-Kausar aur Aapke mukhalifeen ki zillat o barbadi ka elahi faisla hai.",
    summaryEnglish: "Surah Al-Kawthar is a Divine tribute promising the Prophet (ﷺ) celestial abundance while sealing the eternal ruin of his detractors."
  },
  {
    id: 56,
    narrator: "Riwayat hai: Mukhtar ibn Fulful se, Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Mukhtar ibn Fulful, from Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hauz-e-Kausar Ke Paimane", text: "Nabi (ﷺ) ne farmaya: 'Kausar par mere jaam (bartan) aasmaan ke sitaron ki tadaad ke barabar hain; meri ummat wahan aayegi aur baaz logon ko door hata diya jayega kyunki unhone deen mein nayi bid'atein nikaali theen.'" }
    ],
    englishBullets: [
      { label: "Goblets of Al-Kawthar", text: "The Prophet (ﷺ) described Al-Kawthar: 'Its drinking vessels outnumber the stars of heaven; members of my Ummah shall approach it, but some will be repelled for innovating after me.'" }
    ],
    summaryHinglish: "Hauz-e-Kausar ka jaam sirf unhein naseeb hoga jo Sunnat-e-Nabawi par qayam rahe aur deen mein radd-o-badal se bache.",
    summaryEnglish: "Drinking from the Basin of Kawthar is reserved for those who remained steadfast upon the Sunnah without introducing religious deviations."
  },
  {
    id: 57,
    narrator: "Riwayat hai: Sayyidina Wa'il ibn Hujr (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Wa'il ibn Hujr (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Haath Baandhne Ka Tareeqa", text: "Maine Rasoolullah (ﷺ) ko dekha ke jab Aap namaz shuru karte toh Takbeer ke sath haath uthate, phir libaas lapet kar apna daayaan (right) haath baayein (left) haath par rakhte the." },
      { label: "Ruku Ke Waqt", text: "Jab ruku ka irada farmate toh kapde se haath bahar nikaalte, Rafa' Yadain karte aur ruku mein chale jaate the." }
    ],
    englishBullets: [
      { label: "Folding Hands in Qiyam", text: "I observed the Messenger of Allah (ﷺ) raise his hands upon entering prayer, wrap himself in his garment, and place his right hand over his left hand." },
      { label: "Bowing Motion", text: "When intending to bow, he brought out his hands, performed Rafa' al-Yadayn, and lowered himself into ruku." }
    ],
    summaryHinglish: "Qiyam mein daayein haath ko baayein haath par rakhna aajzi, adab aur sunnat-e-mutawatira ka ahem rukan hai.",
    summaryEnglish: "Placing the right hand over the left during standing posture embodies humility, reverence, and undisputed Sunnah."
  },
  {
    id: 58,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Allah Par Salam Kehne Se Mumanat", text: "Pehle hum namaz mein kehte the: 'As-Salamu alallahi qabla ibadih' (Allah par salam ho). Nabi (ﷺ) ne farmaya: 'Allah par salam na kaho, kyunki Allah khud 'As-Salam' hai!'" },
      { label: "Tashahhud Ke Masnoon Kalimaat", text: "Aap (ﷺ) ne farmaya: 'Jab baitho toh kaho: At-Tahiyyatu lillahi was-salawatu wat-tayyibat; As-Salamu alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh; As-Salamu alayna wa ala ibadillahis-saliheen; Ash-hadu alla ilaha illallah, wa ash-hadu anna Muhammadan abduhu wa rasooluh.'" }
    ],
    englishBullets: [
      { label: "Prohibition of Salam to Allah", text: "We used to say in prayer: 'Peace be upon Allah before His servants.' The Prophet (ﷺ) corrected us: 'Do not say peace be upon Allah, for Allah Himself is Peace (As-Salam)!'" },
      { label: "Prescribed Words of Tashahhud", text: "He taught: 'When you sit, say: At-Tahiyyatu lillahi was-salawatu wat-tayyibat; As-Salamu alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh; As-Salamu alayna wa ala ibadillahis-saliheen; Ash-hadu alla ilaha illallah, wa ash-hadu anna Muhammadan abduhu wa rasooluh.'" }
    ],
    summaryHinglish: "Tashahhud mein Allah ki tazeem, Nabi (ﷺ) par salam, tamam naik bandon par salamti aur Tawheed o Risalat ki gawahi ka jam'e nizam hai.",
    summaryEnglish: "The Tashahhud unites Divine glorification, salutations upon the Prophet, blessings for all righteous souls, and the definitive testimony of faith."
  },
  {
    id: 59,
    narrator: "Riwayat hai: Mansoor se, Shaqeeq aur Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Mansoor, from Shaqiq, via Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zameen o Aasman Ke Naik Bando Ko Salam", text: "Nabi (ﷺ) ne farmaya: 'Jab tum 'As-Salamu alayna wa ala ibadillahis-saliheen' kehte ho, toh yeh salamti aasmaan aur zameen ke har naik bande tak pohnch jaati hai!'" }
    ],
    englishBullets: [
      { label: "Reaching Every Righteous Servant", text: "The Prophet (ﷺ) explained: 'When you proclaim Peace be upon us and upon Allah's righteous servants, your greeting reaches every pious soul in the heavens and the earth!'" }
    ],
    summaryHinglish: "Namaz ka yeh kalima qayamat tak aane wale tamam musalmano aur aasmaani farishton ke sath roohani rabt qayam karta hai.",
    summaryEnglish: "This sacred phrase creates a timeless spiritual fellowship with all righteous believers and angelic hosts throughout creation."
  },
  {
    id: 60,
    narrator: "Riwayat hai: A'mash se, Shaqeeq aur Ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through A'mash, from Shaqiq, via Ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Mazbooti", text: "Is riwayat mein bhi wahi mukammal Tashahhud ke kalimaat marwi hain jo Ibn Mas'ud ko Nabi (ﷺ) ne haath pakad kar sikhaye the." }
    ],
    englishBullets: [
      { label: "Preservation of Text", text: "Corroborates the exact wording of Tashahhud imparted personally by the Prophet (ﷺ) holding Ibn Mas'ud's hand." }
    ],
    summaryHinglish: "Nabi (ﷺ) ne Tashahhud ke kalimaat sahaba ko aise sikhaye jaise Quran ki surah sikhate the.",
    summaryEnglish: "The Prophet (ﷺ) taught the Tashahhud to his Companions with the same meticulous care as teaching a Surah of the Qur'an."
  },
  {
    id: 61,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dua Ka Ikhtiyar", text: "Tashahhud aur Durood ke baad Nabi (ﷺ) ne farmaya: 'Phir jo dua use sabse zyada pasand ho woh chunn kar Allah se maange.'" }
    ],
    englishBullets: [
      { label: "Freedom of Supplication", text: "Following Tashahhud and salutations, the Prophet (ﷺ) advised: 'Then let him choose whatever supplication pleases him most and call upon Allah.'" }
    ],
    summaryHinglish: "Namaz ke aakhir mein salam se pehle apni dili muraad aur aakhirat ki duaein maangna mustahab aur qubooliyat ka waqt hai.",
    summaryEnglish: "The concluding sitting before Salam is a blessed hour of divine receptivity where personal prayers are granted."
  },
  {
    id: 62,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jame' Tashahhud", text: "Ibn Mas'ud ne farmaya ke Rasoolullah (ﷺ) ne humein namaz ke darmiyan aur aakhir mein baith kar padhne ke liye yeh behtareen kalimaat inayat farmaye." }
    ],
    englishBullets: [
      { label: "Comprehensive Sitting Words", text: "Ibn Mas'ud recounted that the Prophet provided this supreme formula for both the intermediate and final sittings." }
    ],
    summaryHinglish: "Attahiyyat namazi ki Me'raj ka ahem juzz hai.",
    summaryEnglish: "Attahiyyat encapsulates the celestial intimacy of the believer's ascension in prayer."
  },
  {
    id: 63,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ibn Abbas Ka Tashahhud", text: "Rasoolullah (ﷺ) humein Tashahhud is tarah sikhate the jaise Quran ki surah sikhate the: 'At-Tahiyyatul mubarakaatus-salawatut-tayyibatu lillah; As-Salamu alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh; As-Salamu alayna wa ala ibadillahis-saliheen; Ash-hadu alla ilaha illallah, wa ash-hadu anna Muhammadar-Rasoolullah.'" }
    ],
    englishBullets: [
      { label: "Ibn Abbas's Formulation", text: "The Prophet taught us Tashahhud like a Qur'anic chapter: 'At-Tahiyyatul mubarakaatus-salawatut-tayyibatu lillah; As-Salamu alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh; As-Salamu alayna wa ala ibadillahis-saliheen; Ash-hadu alla ilaha illallah, wa ash-hadu anna Muhammadar-Rasoolullah.'" }
    ],
    summaryHinglish: "Ibn Abbas ka Tashahhud lafz 'Al-Mubarakatu' ke izafe ke sath azeem barkat aur sunnat ka hissa hai.",
    summaryEnglish: "Ibn Abbas's version incorporates the term 'Al-Mubarakatu' (blessed greetings), universally accepted across jurisprudence."
  },
  {
    id: 64,
    narrator: "Riwayat hai: Tawus ibn Kaysan se, Sayyidina Abdullah ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Tawus ibn Kaysan, from Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tashahhud Ki Sanad", text: "Tawus ne bayan kiya ke Ibn Abbas isi lafz ke sath Tashahhud ki taleem diya karte the." }
    ],
    englishBullets: [
      { label: "Tawus's Transmission", text: "Tawus confirmed that Ibn Abbas consistently taught this blessed phrasing to his disciples." }
    ],
    summaryHinglish: "Tashahhud ke dono seeghay (Ibn Mas'ud aur Ibn Abbas) Sahih Muslim se sabit aur baais-e-rahmat hain.",
    summaryEnglish: "Both formulations of Tashahhud transmitted in Sahih Muslim are fully authentic and spiritually enriching."
  },
  {
    id: 65,
    narrator: "Riwayat hai: Hattan ibn Abdullah Ar-Raqashi se, Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Hattan ibn Abdullah Ar-Raqashi, from Sayyidina Abu Musa Al-Ash'ari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Abu Musa Ki Namaz Aur Farman-e-Nabawi", text: "Abu Musa ne humein namaz padhai aur sunnat sikhayi: 'Jab namaz padho toh apni saffein seedhi karo, phir tum mein se ek imam bane. Jab woh Takbeer kahe toh tum Takbeer kaho, jab 'Ghayril maghdubi alayhim walad-daallin' kahe toh tum 'Ameen' kaho, Allah tumhari dua qubool karega!'" },
      { label: "Tashahhud Mein Pehla Lafz", text: "Aap (ﷺ) ne farmaya: 'Jab baitho toh har ek ki zaban par sabse pehla kalma yeh hona chahiye: At-Tahiyyatu at-tayyibatus-salawatu lillah...'" }
    ],
    englishBullets: [
      { label: "Abu Musa's Master Lesson", text: "Abu Musa taught us: 'Straighten your rows, appoint one as Imam. When he proclaims Takbir, say Takbir; when he says Nor of those who go astray, say Amin, and Allah will answer you!'" },
      { label: "First Words in Sitting", text: "He instructed: 'When seated, let the very first phrase on each tongue be: At-Tahiyyatu at-tayyibatus-salawatu lillah...'" }
    ],
    summaryHinglish: "Abu Musa ki yeh azeem hadith namaz ke poore nizam (saf-bandi, itteba-e-imam, Ameen aur Tashahhud) ki jame' tareen dastavez hai.",
    summaryEnglish: "Abu Musa's comprehensive narration forms an all-inclusive charter of prayer ethics, congregational unity, and Tashahhud."
  },
  {
    id: 66,
    narrator: "Riwayat hai: Qatadah se, Yunus aur Hattan ibn Abdullah ke hawale se:",
    narratorEnglish: "Narrated through Qatadah, via Yunus and Hattan ibn Abdullah:",
    hinglishBullets: [
      { label: "Qira'at Ke Waqt Khamoshi", text: "Is riwayat mein Nabi Kareem (ﷺ) ka ahem irshad hai: 'Wa idha qara'a fa-ansitoo' — aur jab Imam qira'at kare toh mukammal khamoshi ikhtiyar karo!" }
    ],
    englishBullets: [
      { label: "Silence During Imam's Recitation", text: "This narration incorporates the vital Prophetic injunction: 'When the Imam recites, observe complete silence!'" }
    ],
    summaryHinglish: "Imam ki qira'at ke waqt khamosh rehna Quran aur Hadith dono ka mutaffiqa hukm hai.",
    summaryEnglish: "Maintaining quiet attentiveness during the Imam's recitation fulfills the explicit command of both Qur'an and Sunnah."
  },
  {
    id: 67,
    narrator: "Riwayat hai: Qatadah se, Hattan ibn Abdullah ke hawale se:",
    narratorEnglish: "Narrated through Qatadah, from Hattan ibn Abdullah:",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is sanad mein bhi Hattan ibn Abdullah ki riwayat se namaz ke aadaab aur itteba-e-imam ki ta'eed hai." }
    ],
    englishBullets: [
      { label: "Corroborated Charter", text: "Reaffirms through multiple transmitters the unified principles of congregational prayer articulated by Abu Musa." }
    ],
    summaryHinglish: "Sahaba ne namaz ki tarteeb ko har qism ke khalal se paak rakha.",
    summaryEnglish: "The Companions safeguarded congregational prayer against disruption and ambiguity."
  },
  {
    id: 68,
    narrator: "Riwayat hai: Abdullah ibn Zaid (jinhone khwab mein azaan dekhi thi) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Zaid (who witnessed the Adhan in a dream):",
    hinglishBullets: [
      { label: "Durood Padhne Ka Sawaal", text: "Sahaba ne Rasoolullah (ﷺ) se poocha: 'Humein salam kehna toh maloom ho gaya, lekin hum Aap par Durood kaise bhejein?'" }
    ],
    englishBullets: [
      { label: "How to Invoke Blessings", text: "The Companions asked the Messenger of Allah (ﷺ): 'We know how to greet you with peace, but how should we send blessings upon you?'" }
    ],
    summaryHinglish: "Durood-e-Ibrahimi ki talash sahaba ke dil mein Nabi (ﷺ) ke liye be-panah mohabbat ka saboot thi.",
    summaryEnglish: "The Companions' inquiry reveals their ardent yearning to venerate the Prophet with divinely sanctioned words."
  },
  {
    id: 69,
    narrator: "Riwayat hai: Abdur-Rahman ibn Abi Layla se, Sayyidina Ka'b ibn Ujrah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abdur-Rahman ibn Abi Layla, from Sayyidina Ka'b ibn Ujrah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ka'b Ka Tohfa", text: "Ka'b ibn Ujrah mujhse mile aur farmaya: 'Kya main tumhe ek azeem tohfa na doon jo maine Nabi (ﷺ) se paya?' Maine arz kiya: 'Kyun nahi, zaroor marhamat kijiye!'" },
      { label: "Durood-e-Ibrahimi Ke Kalimaat", text: "Unhone farmaya: Humne poocha ya Rasoolullah! Hum Aap par kaise durood bhejein? Aap (ﷺ) ne farmaya: 'Kaho: Allahumma salli ala Muhammadin wa ala aali Muhammad, kama sallayta ala Ibrahima wa ala aali Ibrahim, innaka Hamidum-Majeed; Allahumma barik ala Muhammadin wa ala aali Muhammad, kama barakta ala Ibrahima wa ala aali Ibrahim, innaka Hamidum-Majeed.'" }
    ],
    englishBullets: [
      { label: "Ka'b's Precious Gift", text: "Ka'b met me and asked: 'Shall I not bestow upon you a magnificent gift I received from the Prophet?' I said: 'Yes indeed!'" },
      { label: "Words of Durood-e-Ibrahimi", text: "He said: We asked how to send blessings, and the Prophet (ﷺ) instructed: 'Say: O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim, indeed You are Praiseworthy, Majestic; O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim, indeed You are Praiseworthy, Majestic.'" }
    ],
    summaryHinglish: "Durood-e-Ibrahimi tamam duroodon ka sardar aur namaz ke andar padha jaane wala sabse muqaddas kalma hai.",
    summaryEnglish: "Durood-e-Ibrahimi is the crown of all salutations, uniquely designated for ritual recitation in obligatory prayers."
  },
  {
    id: 70,
    narrator: "Riwayat hai: Mis'ar se, Al-Hakam, Ibn Abi Layla aur Ka'b ibn Ujrah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Mis'ar, from Al-Hakam, Ibn Abi Layla, and Ka'b ibn Ujrah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Ka'b ibn Ujrah ke tohfe aur Durood-e-Ibrahimi ki mukammal zikr hai." }
    ],
    englishBullets: [
      { label: "Transmission of the Gift", text: "Affirms through another chain the beloved formula of sending peace and blessings upon the Prophet." }
    ],
    summaryHinglish: "Hadith ko tohfa kehna is baat ka aiteerof hai ke deeni ilm dunya ki har daulat se qeemti hai.",
    summaryEnglish: "Referring to a Hadith as a 'gift' underscores that sacred knowledge surpasses all worldly treasures."
  },
  {
    id: 71,
    narrator: "Riwayat hai: Al-Hakam se, Ibn Abi Layla aur Ka'b (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Al-Hakam, from Ibn Abi Layla and Ka'b (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Durood Ke Alfaaz", text: "Is sanad mein 'Kama sallayta ala aali Ibrahim' ke alfaaz marwi hain jo Aal-e-Ibrahim ki azeem fazeelat ko bayan karte hain." }
    ],
    englishBullets: [
      { label: "Family of Ibrahim Mentioned", text: "Recorded with the phrasing highlighting the noble household of Prophet Ibrahim alongside Muhammad." }
    ],
    summaryHinglish: "Nabi (ﷺ) aur Ibrahim (علیہ السلام) ke darmian deen-e-hanif ka abadi rishta Durood-e-Ibrahimi mein zahir hota hai.",
    summaryEnglish: "The eternal monotheistic lineage linking Muhammad and Ibrahim is perpetually commemorated in this prayer."
  },
  {
    id: 72,
    narrator: "Riwayat hai: Sayyidina Abu Humaid As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Humaid As-Sa'idi (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azwaaj Aur Zurriyyat Par Durood", text: "Sahaba ne poocha: Hum Aap par kaise durood bhejein? Nabi (ﷺ) ne farmaya: 'Kaho: Allahumma salli ala Muhammadin wa azwajihi wa zurriyyatihi, kama sallayta ala aali Ibrahima; wa barik ala Muhammadin wa azwajihi wa zurriyyatihi, kama barakta ala aali Ibrahima, innaka Hamidum-Majeed.'" }
    ],
    englishBullets: [
      { label: "Blessings Upon Wives and Offspring", text: "They asked how to bless him. The Prophet (ﷺ) instructed: 'Say: O Allah, send blessings upon Muhammad, his wives, and his offspring, as You sent blessings upon the family of Ibrahim; and bless Muhammad, his wives, and his offspring, as You blessed the family of Ibrahim; indeed You are Praiseworthy, Majestic.'" }
    ],
    summaryHinglish: "Azwaaj-e-Mutahharat (Ummahat-ul-Momineen) aur zurriyyat (Ahl-e-Bait) par durood bhejna sunnat-e-nabawi ka hissa hai.",
    summaryEnglish: "Explicitly invoking blessings upon the Prophet's pure wives and progeny is an authentic established tradition."
  },
  {
    id: 73,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ek Par Das Rahmatein", text: "Rasoolullah (ﷺ) ne irshad farmaya: 'Jo shakhs mujh par ek martaba Durood bhejta hai, Allah Ta'ala us par das (10) rahmatein nazil farmata hai!'" }
    ],
    englishBullets: [
      { label: "Ten Blessings for One", text: "The Messenger of Allah (ﷺ) announced: 'Whoever invokes one blessing upon me, Allah will shower ten blessings upon him!'" }
    ],
    summaryHinglish: "Durood Shareef ghamon ko door karne, darajaat buland karne aur Allah ki be-shumaar rahmatein paane ka aasaan tareen amal hai.",
    summaryEnglish: "Sending salutations upon the Prophet is a transformative devotional act bringing multiplied Divine mercies and elevation."
  },
  {
    id: 74,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Farishton Ki Ameen Ke Sath Milna", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab Imam 'Ameen' kahe toh tum bhi 'Ameen' kaho; kyunki jis shakhs ki Ameen aasmaani farishton ki Ameen ke sath mil jaati hai, uske pichle tamam gunah bakhsh diye jaate hain!'" }
    ],
    englishBullets: [
      { label: "Coinciding with the Angels' Amin", text: "The Prophet (ﷺ) instructed: 'When the Imam says Amin, say Amin; for whoever's Amin coincides with that of the angels, his past sins will be completely forgiven!'" }
    ],
    summaryHinglish: "Surah Fatiha ke aakhir mein 'Ameen' kehna farishton ki aawaz se mil kar maghfirat-e-kamilah ka sabab banta hai.",
    summaryEnglish: "Uttering 'Amin' in unison with the Imam and heavenly angels secures comprehensive absolution of prior misdeeds."
  },
  {
    id: 75,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Ka Ameen Kehna", text: "Is riwayat mein bhi Imam ke Ameen kehne par muqtadiyon ko Ameen kehne ka taakeedi hukm marwi hai." }
    ],
    englishBullets: [
      { label: "Congregational Harmony in Amin", text: "Emphasizes the harmony of the congregation joining the Imam in the solemn proclamation of Amin." }
    ],
    summaryHinglish: "Jama'at mein ittehad aur ek aawaz hona Allah ki rahmat ko kheenchta hai.",
    summaryEnglish: "Auditory harmony in congregational supplication invites Divine mercy upon the worshippers."
  },
  {
    id: 76,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Walad-Daallin Par Ameen", text: "Nabi (ﷺ) ne farmaya: 'Jab qari 'Ghayril maghdubi alayhim walad-daallin' kahe toh kaho 'Ameen', kyunki farishte bhi Ameen kehte hain.'" }
    ],
    englishBullets: [
      { label: "Amin Upon Conclusion of Fatiha", text: "The Prophet (ﷺ) said: 'When the reciter says Nor of those who go astray, say Amin, for the angels say Amin.'" }
    ],
    summaryHinglish: "Ameen ka matlab hai: 'Aye Allah! Hamari yeh dua qubool farma.'",
    summaryEnglish: "'Amin' signifies the profound plea: 'O Allah, answer our supplication.'"
  },
  {
    id: 77,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Gunaho Ka Dhul Jaana", text: "Nabi Kareem (ﷺ) se maine suna ke aasmaani farishte Ameen kehte hain aur jiski aawaz unse mil jaye uske gunah bakhsh diye jaate hain." }
    ],
    englishBullets: [
      { label: "Cleansing of Sins", text: "I heard the Prophet state that the angels of heaven echo Amin, granting total pardon to the synchronized servant." }
    ],
    summaryHinglish: "Khushoo aur sachai ke sath Ameen kehna gunahon ki maafi ka asaan zariya hai.",
    summaryEnglish: "Uttering Amin with genuine devotion cleanses the slate of past transgressions."
  },
  {
    id: 78,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sami' Allahu Liman Hamidah Ka Jawab", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab Imam 'Sami' Allahu Liman Hamidah' kahe, toh tum kaho: 'Allahumma Rabbana Lakal Hamd'; kyunki jiski yeh taareef farishton ki taareef ke sath mutabiq ho jaye uske pichle gunah maaf ho jaate hain!'" }
    ],
    englishBullets: [
      { label: "Responding to Sami' Allah", text: "The Prophet (ﷺ) instructed: 'When the Imam says Allah listens to the one who praises Him, say: O Allah, our Lord, to You belongs all praise; for whoever's praise matches that of the angels will have his sins forgiven!'" }
    ],
    summaryHinglish: "Ruku se uthte hi Allah ki hamd bayan karna aasmaan par maqbool tareen kalimaat mein se hai.",
    summaryEnglish: "Praising Allah upon rising from ruku is one of the most beloved utterances received in the heavens."
  },
  {
    id: 79,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Rabbana Lakal Hamd Ki Fazeelat", text: "Is riwayat mein bhi Imam ke 'Sami' Allahu Liman Hamidah' ke baad muqtadiyon ka 'Rabbana Lakal Hamd' kehna bayan hua hai." }
    ],
    englishBullets: [
      { label: "Auditory Harmony in Praise", text: "Affirms the dual verbal progression: the leader proclaiming Tasmi' and the congregation responding with Tahmid." }
    ],
    summaryHinglish: "Imam aur muqtadi ke darmiyan kalimaat ka yeh tabaadla namaz ki kamil tarteeb hai.",
    summaryEnglish: "The call and response between leader and congregation establishes supreme order in Islamic worship."
  },
  {
    id: 80,
    narrator: "Riwayat hai: Ma'mar se, Hammam ibn Munabbih aur Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ma'mar, from Hammam ibn Munabbih, via Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahifa-e-Hammam Ki Hadith", text: "Sahifa Hammam ibn Munabbih mein yeh hadith ba-ainhi marwi hai jisme farishton ke sath kalimaat milne par maghfirat ki khushkhabri hai." }
    ],
    englishBullets: [
      { label: "Sahifah of Hammam Confirmation", text: "Preserved in the ancient Sahifah of Hammam ibn Munabbih, confirming the angelic concurrence in Tahmid." }
    ],
    summaryHinglish: "Hammam ibn Munabbih ka nuskha Hadith-e-Nabawi ki qadeem tareen aur mustanad tareen tehreeri dastawez hai.",
    summaryEnglish: "The scroll of Hammam ibn Munabbih stands as one of the earliest preserved written monuments of Prophetic Hadith."
  },
  {
    id: 81,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aasmaan Mein Farishte", text: "Nabi Kareem (ﷺ) ne farmaya: 'Jab aasmaan mein farishte 'Allahumma Rabbana Lakal Hamd' kehte hain aur zameen par tum wahi kehte ho aur dono mil jaate hain, toh maghfirat wajib ho jaati hai.'" }
    ],
    englishBullets: [
      { label: "Angels in the Sky", text: "The Prophet (ﷺ) revealed: 'When the angels in heaven proclaim praise and you proclaim it simultaneously on earth, Divine pardon is secured.'" }
    ],
    summaryHinglish: "Zameen o aasmaan ke darmiyan ibadat ka yeh aalamgeer ittehad namaz ki azeem roohaniyet hai.",
    summaryEnglish: "The simultaneous harmony of earthly believers and celestial angels illustrates the cosmic unity of Islamic worship."
  },
  {
    id: 82,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghode Se Girna Aur Zakhmi Hona", text: "Rasoolullah (ﷺ) ghode se gir pade aur Aapka daayaan pehlu chhil gaya. Hum Aapki ayadat ke liye hazir hue, namaz ka waqt aaya toh Aapne baith kar namaz padhai aur humne khade ho kar padhna shuru kiya." },
      { label: "Baith Kar Namaz Ka Hukm", text: "Aap (ﷺ) ne ishara farmaya ke baith jao! Namaz ke baad farmaya: 'Imam isliye banaya gaya hai ke uski pairwi ki jaye: Jab woh Takbeer kahe toh Takbeer kaho, jab ruku kare toh ruku karo, jab sar uthaye toh uthao, aur jab woh baith kar padhe toh tum sab bhi baith kar padho!'" }
    ],
    englishBullets: [
      { label: "Injury from Horse", text: "The Messenger of Allah (ﷺ) fell from a horse, injuring his right flank. When we visited him, prayer time arrived; he prayed seated, while we stood behind him." },
      { label: "Following the Seated Imam", text: "He signaled us to sit down. After prayer he explained: 'The Imam is appointed to be followed: when he says Takbir say Takbir, when he bows bow, when he rises rise, and when he prays sitting, pray sitting all together!'" }
    ],
    summaryHinglish: "Imam ki pairwi namaz ka shiraaza hai; agar shar'ee uzr ki wajah se imam baith kar padhaye toh muqtadiyon ko uski pairwi karni chahiye.",
    summaryEnglish: "The Imam is the focal anchor of the congregation; following his lead upholds structural unity in prayer."
  },
  {
    id: 83,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Is riwayat mein bhi ghode se girne aur ghutne ya pehlu par chot lagne ke baad baith kar namaz padhane ka bayan hai." }
    ],
    englishBullets: [
      { label: "Details of Fall", text: "Transmitted with the detail of the Prophet's knee or flank injury and leading the congregation from a seated position." }
    ],
    summaryHinglish: "Bimari ya chot ke waqt baith kar namaz padhna shariat ki sehoolat hai.",
    summaryEnglish: "Offering prayer while seated due to illness or injury exemplifies divine compassion and concession."
  },
  {
    id: 84,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mashroba (Chhat Ka Kamra) Ka Waqia", text: "Rasoolullah (ﷺ) ne apni azwaaj se ek maah ka eela (alag rehne ka waqt) farmaya tha aur mashroba mein thehre hue the, wahan seedhi se gir kar zakhmi hue the." }
    ],
    englishBullets: [
      { label: "Retreat in the Upper Room", text: "During his monthly retreat in his upper room (Mashrubah), the Prophet suffered a fall and sustained a physical strain." }
    ],
    summaryHinglish: "Nabi (ﷺ) ki zaat-e-aqdas par aane wali takleefein ummat ke liye ahkaam ki asaanian ban kar samne aayin.",
    summaryEnglish: "Physical trials experienced by the Prophet were transformed by Divine wisdom into legal permissions of relief for his nation."
  },
  {
    id: 85,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Pairwi Ke Qawaneen", text: "Nabi (ﷺ) ne taakeed farmai: 'Us se pehle ruku na karo aur na us se pehle sar uthao; jab woh 'Sami' Allahu Liman Hamidah' kahe toh kaho 'Rabbana Walakal Hamd'.'" }
    ],
    englishBullets: [
      { label: "Never Precede the Imam", text: "The Prophet cautioned: 'Do not bow before he bows, nor raise your head before he raises it; when he says Sami' Allah, say Rabbana Walakal Hamd.'" }
    ],
    summaryHinglish: "Imam se sabqat le jaana namaz ko barbaad karta hai; sabr aur saath chalna namaz ki hifazat hai.",
    summaryEnglish: "Preceding the Imam compromises the integrity of prayer; waiting calmly preserves congregational validity."
  },
  {
    id: 86,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Pehlu Ka Zakhmi Hona", text: "Is riwayat mein wazahat hai ke Aapka daayaan kandha ya pehlu chhil gaya tha aur Aapne baith kar namaz padhai." }
    ],
    englishBullets: [
      { label: "Flank Abrasion", text: "Details that the right shoulder or flank was grazed, requiring seated prayer until recovered." }
    ],
    summaryHinglish: "Jism ki takleef ke bawajood namaz-e-ba-jama'at ko tark na karna Nabi (ﷺ) ka azeem uswah hai.",
    summaryEnglish: "Refusing to abandon congregational prayer despite painful injury demonstrates supreme Prophetic devotion."
  },
  {
    id: 87,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghar Mein Baith Kar Namaz", text: "Rasoolullah (ﷺ) bimaar hue toh apne hujre mein baith kar namaz padhi, log peechay khade ho kar padhne lage toh Aapne ishara farmaya ke baith jao." },
      { label: "Imam Ki Itteba Ka Qanoon", text: "Namaz ke baad farmaya: 'Imam isliye banaya gaya hai ke uski pairwi ki jaye, isliye jab woh ruku kare toh ruku karo aur jab baith kar padhe toh baith kar padho.'" }
    ],
    englishBullets: [
      { label: "Leading from Home When Sick", text: "The Messenger of Allah (ﷺ) prayed seated in his apartment due to illness, and signaled the standing Companions to sit." },
      { label: "Imperative of Following Leader", text: "He reaffirmed: 'The Imam is appointed to be followed; when he bows bow, and when he prays seated, pray seated.'" }
    ],
    summaryHinglish: "Sayyidatuna Aisha ki riwayat se bhi bimari ke dauran imam ki iqtida mein baithne ki daleel milti hai.",
    summaryEnglish: "Aisha's narration corroborates the early allowance for followers to sit when their ailing leader sits."
  },
  {
    id: 88,
    narrator: "Riwayat hai: Hisham ibn Urwah se, unke walid aur Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Hisham ibn Urwah, via his father, from Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi hujre mein baith kar namaz padhane aur sahaba ko baithne ke ishare ka zikr hai." }
    ],
    englishBullets: [
      { label: "Corroborated Gesture", text: "Affirms through Hisham the Prophet's explicit hand gesture instructing the standing followers to sit." }
    ],
    summaryHinglish: "Namaz ke dauran zaroorat ke waqt mamooli ishara karna jaiz hai.",
    summaryEnglish: "Making a subtle, necessary gesture to instruct worshippers during prayer is legally permissible."
  },
  {
    id: 89,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Farsiyon Aur Romiyo Ki Mushabihat Se Mana", text: "Hum Nabi (ﷺ) ke peeche khade the jab Aap baith kar namaz padha rahe the. Aapne hamari taraf tawajjoh farmai aur baithne ka ishara kiya." },
      { label: "Nabi (ﷺ) Ka Irshad", text: "Namaz ke baad farmaya: 'Abhi tum woh kaam karne lage the jo Fars aur Room ke log karte the: Unke badshah baithe hote hain aur log unke aage dast-basta khade rehte hain! Aisa mat karo, apne imamon ki pairwi karo!'" }
    ],
    englishBullets: [
      { label: "Warning Against Imperial Habits", text: "As we stood behind the seated Prophet, he turned and gestured us to sit down." },
      { label: "Prophetic Reproof of Persian Custom", text: "He said: 'You were about to act like the Persians and Romans who stand subserviently before their seated monarchs! Do not do so; follow your Imams!'" }
    ],
    summaryHinglish: "Islam shahi aadaab aur ghulamaana ta'zeem ko ibadat mein laane se mana karta hai; ibadat mein sab barabar aur muttahid hain.",
    summaryEnglish: "Islam forcefully dismantles autocratic ceremonial customs, insisting that egalitarian humility govern congregational worship."
  },
  {
    id: 90,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Abu Bakr (رضي الله عنه) Ka Takbeerat Pahunchana", text: "Rasoolullah (ﷺ) ne baith kar namaz padhai aur Sayyidina Abu Bakr ne Aapke pehlu mein khade ho kar logon tak Takbeerein buland aawaz se pahunchayin (Mukabbir bane)." }
    ],
    englishBullets: [
      { label: "Abu Bakr Relaying Takbir", text: "The Messenger of Allah (ﷺ) led the prayer while seated, and Abu Bakr stood beside him relaying the Takbirs audibly to the congregation." }
    ],
    summaryHinglish: "Agar imam ki aawaz kamzor ho toh mukabbir ka aage khade ho kar takbeerein dohrana jaiz aur masnoon hai.",
    summaryEnglish: "A designated deputy may audibly relay the Imam's Takbirs when the leader's voice cannot reach the rows."
  },
  {
    id: 91,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Ki Pairwi Ka Zabita", text: "Rasoolullah (ﷺ) ne farmaya: 'Imam isliye muqarrar kiya gaya hai ke uski pairwi ki jaye, isliye uski mukhalifat na karo: Jab woh Takbeer kahe toh Takbeer kaho, jab ruku kare toh ruku karo...'" }
    ],
    englishBullets: [
      { label: "Maxims of Leadership in Prayer", text: "The Messenger of Allah (ﷺ) stated: 'The Imam is appointed only to be followed, so do not differ from him: when he says Takbir say Takbir, when he bows bow...'" }
    ],
    summaryHinglish: "Namaz mein imam ki mukhalifat jama'at ke ittehad ko todti hai.",
    summaryEnglish: "Defying the Imam fractures the sacred unity and discipline of the congregational body."
  },
  {
    id: 92,
    narrator: "Riwayat hai: Hammam ibn Munabbih se, Sayyidina Abu Hurairah (رضI الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Hammam ibn Munabbih, from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Sahifa Hammam mein bhi Imam ki pairwi ka wahi zabita darj hai ke uske baad harkat ki jaye." }
    ],
    englishBullets: [
      { label: "Sahifah Transmission", text: "Affirmed in the Sahifah of Hammam that followers must synchronize their movements strictly after the leader." }
    ],
    summaryHinglish: "Namaz mein sabr aur itteba deeni tarbiyat ka aala namoona hai.",
    summaryEnglish: "Patience and obedience in prayer cultivate the highest standards of spiritual character."
  },
  {
    id: 93,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahaba Ko Taleem", text: "Nabi Kareem (ﷺ) ne sahaba ko sikhate hue farmaya: 'Imam se pehle koi kaam na karo balki uske baad karo.'" }
    ],
    englishBullets: [
      { label: "Direct Educational Injunction", text: "The Prophet (ﷺ) explicitly trained the Companions: 'Never act ahead of the Imam; execute your actions only after his.'" }
    ],
    summaryHinglish: "Namaz shakhsi man-maani ko chhod kar ittehad-e-millat seekhti hai.",
    summaryEnglish: "Prayer disciplines personal inclination into communal harmony and disciplined fellowship."
  },
  {
    id: 94,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zameen Par Sajdah", text: "Jab Imam sajdah kare toh tum sajdah karo, aur jab sar uthaye toh sar uthao." }
    ],
    englishBullets: [
      { label: "Prostration After the Leader", text: "When the Imam touches the ground in sujud, prostrate, and when he rises, rise after him." }
    ],
    summaryHinglish: "Sajday mein imam se aage nikalna sakht gunaah hai.",
    summaryEnglish: "Preempting the Imam into prostration is an egregious violation of prayer discipline."
  },
  {
    id: 95,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Innama Ju'ilal Imamu Li-Yu'tamma Bih", text: "Beshak Imam banaya hi isliye gaya hai ke uski pairwi ki jaye, yeh farman sunnat ka azeem usool hai." }
    ],
    englishBullets: [
      { label: "Cardinal Maxim of Imamate", text: "'Verily the Imam is appointed only that he should be followed' remains an enduring foundational maxim." }
    ],
    summaryHinglish: "Yeh hadith fiqh-e-islami ke azeem tareen usoolon mein shumar hoti hai.",
    summaryEnglish: "This hadith forms one of the paramount bedrock principles across all Islamic schools of law."
  },
  {
    id: 96,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Ka Nizam", text: "Imam ke sath mil kar namaz ada karna dunya o aakhirat ki bhalayi hai." }
    ],
    englishBullets: [
      { label: "Order of Worship", text: "Praying in harmonious synchronization with the Imam secures profound blessings in both realms." }
    ],
    summaryHinglish: "Jama'at ki namaz mominon ke aapas ke rabt aur nizam ki buniyad hai.",
    summaryEnglish: "The orderly congregation is the living foundation of Muslim brotherhood and solidarity."
  },
  {
    id: 97,
    narrator: "Riwayat hai: Ubaidullah ibn Abdullah se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Ubaidullah ibn Abdullah, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Marad-ul-Wafat Ka Ahem Manzar", text: "Jab Rasoolullah (ﷺ) ki bimari shadeed ho gayi, toh Aapne daryaft farmaya: 'Kya logon ne namaz padh li?' Humne arz kiya: 'Nahi, ya Rasoolullah! Woh Aapka intezar kar rahe hain.' Farmaya: 'Mere liye lagan mein paani rakho.'" },
      { label: "Ghashi Aur Ghusl", text: "Aap (ﷺ) ne ghusl kiya aur uthne lage toh behosh ho gaye. Teen martaba behosh hue aur har baar ghusl kiya. Aakhir mein farmaya: 'Abu Bakr ko hukm do ke woh logon ko namaz padhayein!'" }
    ],
    englishBullets: [
      { label: "Terminal Illness and Inquiring of the People", text: "During the Prophet's terminal illness he asked: 'Have the people prayed?' We said: 'No, they await you, O Messenger of Allah.' He asked for water in a tub." },
      { label: "Fainting and Sincere Determination", text: "He washed and attempted to rise, but fainted. This repeated three times. Finally he commanded: 'Order Abu Bakr to lead the people in prayer!'" }
    ],
    summaryHinglish: "Shadeed takleef aur behoshi ke bawajood namaz ki fikar aur Sayyidina Abu Bakr ko imamat ka hukm dena unki khilafat aur fazeelat ka wazeh ailaan tha.",
    summaryEnglish: "Prioritizing prayer amidst severe illness and commanding Abu Bakr to lead stands as an indisputable testimony to Abu Bakr's supreme leadership."
  },
  {
    id: 98,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Maimuna (رضي الله عنها) Ke Ghar Se Rukhsat", text: "Nabi Kareem (ﷺ) bimaar the Sayyidatuna Maimuna ke ghar mein. Aapne tamam azwaaj se ijazat li ke bimari ke ayyam Aisha ke ghar mein guzarein, aur sab ne khushi se ijazat di." },
      { label: "Do Sahaba Ke Sahare Nikalna", text: "Aap (ﷺ) do azeem hastiyon (Sayyidina Abbas aur Sayyidina Ali) ke darmiyan sahara le kar nikle jabke Aapke qadam-e-mubarak zameen par ghasit rahe the." }
    ],
    englishBullets: [
      { label: "Permission of Wives", text: "The Prophet was ailing in Maimuna's chamber; he sought permission from all his wives to spend his sickness in Aisha's room, which they granted gracefully." },
      { label: "Walking Supported by Two Men", text: "He emerged supported between Al-Abbas and Ali, his blessed feet dragging on the earth due to severe weakness." }
    ],
    summaryHinglish: "Azwaaj-e-mutahharat ke sath insaf aur kamzori ke aalam mein bhi masjid ki taraf aana Nabi (ﷺ) ki be-misaal shafqat o azmat hai.",
    summaryEnglish: "Fairness among his wives and dragging himself to the mosque despite physical collapse epitomizes the Prophet's sublime grandeur."
  },
  {
    id: 99,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Aisha (رضي الله عنها) Ka Mashwara", text: "Maine Rasoolullah (ﷺ) se arz kiya: 'Abu Bakr ek narm-dil insaan hain, jab Aapki jagah khade honge toh ro padenge aur qira'at na suna sakenge; kaash Aap Umar ko hukm farmate!'" },
      { label: "Nabi (ﷺ) Ka Do-Tuk Jawab", text: "Nabi (ﷺ) ne farmaya: 'Abu Bakr ko hukm do ke woh namaz padhayein! Tum toh Yusuf (علیہ السلام) ke zamane ki auraton ki tarah ho (baat ko ghumati ho)!' Chunanche Abu Bakr ne hi imamat farmai." }
    ],
    englishBullets: [
      { label: "Aisha's Protective Hesitation", text: "I pleaded: 'Abu Bakr is a tender-hearted man; when he stands in your place he will weep and cannot be heard; please order Umar instead!'" },
      { label: "Prophetic Firmness", text: "The Prophet insisted: 'Order Abu Bakr to lead the prayer! Truly you women are like the female companions of Yusuf!' Thus Abu Bakr led the prayer." }
    ],
    summaryHinglish: "Rasoolullah (ﷺ) ne Sayyidina Abu Bakr ke ilawa kisi doosre ko imamat ke liye pasand na farmaya, jo unki shari'at mein sabse aala taqdeem ki daleel hai.",
    summaryEnglish: "The Prophet's unwavering insistence upon Abu Bakr underscores the First Caliph's unassailable preeminence in Islam."
  },
  {
    id: 100,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Hafsa (رضي الله عنها) Ke Zariye Sifarish", text: "Maine Sayyidatuna Hafsa se kaha ke tum Nabi (ﷺ) se kaho ke Umar ko aage karein. Lekin Nabi (ﷺ) ne gusse mein farmaya: 'Abu Bakr ko hukm do!'" }
    ],
    englishBullets: [
      { label: "Intercession via Hafsa", text: "I urged Hafsa to suggest Umar to the Prophet, but the Prophet firmly reiterated: 'Order Abu Bakr to lead!'" }
    ],
    summaryHinglish: "Deen ke ahem faislay zaati jazbaat se nahi balki wahi aur hikmat-e-elahi se teh paate hain.",
    summaryEnglish: "Supreme religious decisions are governed by Divine mandate rather than personal family sentiment."
  },
  {
    id: 101,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Masjid Mein Tashreef Aawari", text: "Nabi Kareem (ﷺ) ne apni tabiyat mein kuch takhfeef mehsoos ki toh do aadmino ke sahare masjid tashreef laaye jabke Abu Bakr namaz padha rahe the." },
      { label: "Pehlu Mein Baith Kar Imamat", text: "Abu Bakr peeche hatne lage toh Nabi (ﷺ) ne ishara farmaya ke apni jagah raho! Phir Aap (ﷺ) Abu Bakr ke baayein janib baith gaye. Nabi (ﷺ) baith kar namaz padha rahe the, Abu Bakr Aapki pairwi kar rahe the aur log Abu Bakr ki pairwi kar rahe the!" }
    ],
    englishBullets: [
      { label: "Entering Mosque During Prayer", text: "Feeling lighter, the Prophet emerged supported by two men while Abu Bakr was already leading the congregation." },
      { label: "Sitting Beside Abu Bakr", text: "As Abu Bakr began to step back, the Prophet signaled him to stay in place. The Prophet sat to Abu Bakr's left, leading seated; Abu Bakr followed the Prophet and the people followed Abu Bakr." }
    ],
    summaryHinglish: "Yeh manzar Islam ki tarikh ka sabse azeem manzar tha jahan Rasoolullah (ﷺ) aur Abu Bakr (رضي الله عنه) ne mil kar ummat ko namaz padhai.",
    summaryEnglish: "This historic moment witnessed the Prophet and Abu Bakr co-leading the Muslim congregation in seamless spiritual unity."
  },
  {
    id: 102,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Aakhri Ayyam Ki Namaz", text: "Is riwayat mein bhi Abu Bakr ka peechay hatna aur Nabi (ﷺ) ka baith kar namaz mukammal karwana bayan hua hai." }
    ],
    englishBullets: [
      { label: "Final Days of Prayer", text: "Records the Prophet completing the prayer seated beside Abu Bakr in his concluding days upon earth." }
    ],
    summaryHinglish: "Nabi (ﷺ) ne aakhri waqt tak namaz ko ummat ke samne amali taur par qayam rakha.",
    summaryEnglish: "Until his final breaths, the Prophet exemplified steadfast commitment to the public establishment of prayer."
  },
  {
    id: 103,
    narrator: "Riwayat hai: A'mash se, Ibrahim, Aswad aur Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through A'mash, from Ibrahim, Al-Aswad, and Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Mazbooti", text: "Is sanad se marwi hai ke Nabi (ﷺ) ne baith kar takbeerein kaheen aur Abu Bakr ne aage aawaz buland ki." }
    ],
    englishBullets: [
      { label: "Audible Succession", text: "Details how Abu Bakr amplified the seated Prophet's Takbirs so the entire congregation could respond." }
    ],
    summaryHinglish: "Bimari mein doosre se aawaz buland karwana jaiz aur sunnat hai.",
    summaryEnglish: "Having a deputy amplify the Imam's voice during frailty is an authentic Sunnah."
  },
  {
    id: 104,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Abu Bakr Ka Rona", text: "Aisha ne farmaya: 'Maine baar baar isliye kaha kyunki mujhe darr tha ke log Nabi (ﷺ) ke baad us shakhs se bad-shagooni na lein jo Aapki jagah khada ho, isliye main chahti thi ke yeh zimmedari Abu Bakr ke bajaye kisi aur par aaye!'" }
    ],
    englishBullets: [
      { label: "Aisha's True Motive", text: "Aisha confessed: 'I repeatedly urged the Prophet because I feared people would bear ill omens against whoever first occupied his place after him, wishing to spare Abu Bakr that burden!'" }
    ],
    summaryHinglish: "Sayyidatuna Aisha ka taraddud apne walid ki hifazat aur muhabbat par mabni tha, magar Allah ki taqdeer Abu Bakr ke liye hi muqarrar thi.",
    summaryEnglish: "Aisha's hesitation stemmed from filial protective love, yet Divine destiny had preordained Abu Bakr for paramount leadership."
  },
  {
    id: 105,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do-Shamba (Peer) Ka Aakhri Deedar", text: "Musalman Peer ke din Fajr ki namaz mein the aur Abu Bakr namaz padha rahe the. Achanak Nabi Kareem (ﷺ) ne Sayyidatuna Aisha ke hujre ka parda uthaya aur hamari taraf dekha." },
      { label: "Chehra Mubarak Ka Noor", text: "Aap (ﷺ) ka chehra mubarak aisa chamak raha tha jaise Quran-e-Pak ka warq (safah) ho! Aapne muskuraate hue tabassum farmaya. Hum itne khush hue ke laga namaz mein aazmaish (khushi se be-qaboo) ho jayenge!" },
      { label: "Abu Bakr Ka Peeche Hatna", text: "Abu Bakr samjhe ke Nabi (ﷺ) namaz ke liye tashreef la rahe hain toh saf mein aane ke liye peeche hatne lage, magar Aap (ﷺ) ne ishara farmaya ke namaz poori karo! Aur phir parda gira diya, aur usi roz Aapka wisal hua." }
    ],
    englishBullets: [
      { label: "The Final Glance on Monday Dawn", text: "On Monday at dawn while Abu Bakr was leading, the Prophet (ﷺ) lifted the curtain of Aisha's chamber and gazed upon us." },
      { label: "Radiant Luminous Face", text: "His face was glowing like a leaf of the Qur'an! He smiled joyfully. Overcome with joy, we were nearly tested in our prayer!" },
      { label: "Completing Prayer Behind Abu Bakr", text: "Abu Bakr backed away thinking the Prophet would step forward, but the Prophet gestured to continue, let down the curtain, and passed away later that day." }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) ka dunya se aakhri deedar apni ummat ko jama'at ke sath namaz padhte hue dekh kar muskuraana tha — yeh namaz ki azeem tareen qadr-o-manzilat hai.",
    summaryEnglish: "The final terrestrial sight of the Prophet (ﷺ) was witnessing his united Ummah engaged in congregational prayer, departing with a radiant smile."
  },
  {
    id: 106,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aakhri Manzar Ki Sanad", text: "Anas ne farmaya: 'Rasoolullah (ﷺ) par meri aakhri nazar us waqt padi jab Aapne Peer ke din parda utha kar tabassum farmaya tha.'" }
    ],
    englishBullets: [
      { label: "The Last Vision", text: "Anas stated: 'The very last vision I beheld of the Messenger of Allah was when he drew back the curtain and smiled upon us on Monday.'" }
    ],
    summaryHinglish: "Yeh riwayat har momin ke dil ko rula dene wali aur namaz ki pabandi ka dars dene wali azeem riwayat hai.",
    summaryEnglish: "This touching historic scene moves every believer's heart, leaving an eternal testament to the sanctity of prayer."
  },
  {
    id: 107,
    narrator: "Riwayat hai: Salih ibn Kaisan se, Az-Zuhri aur Sayyidina Anas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Salih ibn Kaisan, from Az-Zuhri, via Sayyidina Anas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi chehra-e-aqdas ke warq-e-mushaf ki tarah chamakne aur tabassum farmane ka zikr hai." }
    ],
    englishBullets: [
      { label: "Luminosity of Scripture", text: "Recorded with the vivid simile describing the Prophet's countenance shining like illuminated scripture." }
    ],
    summaryHinglish: "Nabi (ﷺ) ke chehre ka noor sahaba ke imaan ko taazgi bakhshne wala tha.",
    summaryEnglish: "The celestial radiance of the Prophet's face invigorated the faith of the weeping Companions."
  },
  {
    id: 108,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Teen Din Ka Intezar", text: "Nabi Kareem (ﷺ) shadeed bimari ki wajah se teen din tak masjid mein tashreef na laa sake, aur Abu Bakr musalsal imamat farmate rahe." }
    ],
    englishBullets: [
      { label: "Three Days Confinement", text: "Due to critical weakness, the Prophet could not enter the mosque for three days, during which Abu Bakr continuously led every prayer." }
    ],
    summaryHinglish: "Abu Bakr (رضي الله عنه) ki musalsal imamat unke khalifa-e-rasool hone par sahaba ke ijma ka pesh-khema thi.",
    summaryEnglish: "Abu Bakr's uninterrupted leadership of prayer established universal consensus for his subsequent Caliphate."
  },
  {
    id: 109,
    narrator: "Riwayat hai: Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Musa Al-Ash'ari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Abu Musa Ki Gawaahi", text: "Nabi (ﷺ) ki bimari shadeed hui toh farmaya: 'Abu Bakr ko hukm do ke woh namaz padhayein.' Aisha ne arz kiya: Woh narm-dil hain. Aapne farmaya: 'Unhein hukm do, tum toh Yusuf ki auraton jaisi ho!'" }
    ],
    englishBullets: [
      { label: "Abu Musa's Testimony", text: "Abu Musa recounted the Prophet's commanding verdict: 'Order Abu Bakr to lead the prayer; you women resemble the companions of Yusuf!'" }
    ],
    summaryHinglish: "Muta'addid sahaba ki gawaahi sabit karti hai ke Abu Bakr ki imamat Nabi (ﷺ) ka qata'ee faisla tha.",
    summaryEnglish: "Independent corroboration by multiple Companions proves Abu Bakr's appointment was an irrevocable Prophetic decree."
  },
  {
    id: 110,
    narrator: "Riwayat hai: Sayyidina Sahl ibn Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Sahl ibn Sa'd As-Sa'idi (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Banu Amr ibn Awf Mein Sulah", text: "Qabeela Banu Amr ibn Awf (Quba) mein aapas mein jhagda ho gaya. Rasoolullah (ﷺ) kuch sahaba ke sath unke darmiyan sulah karwane tashreef le gaye." },
      { label: "Namaz Ka Waqt Aur Bilal (رضي الله عنه) Ka Abu Bakr Ko Aage Karna", text: "Namaz ka waqt ho gaya aur Nabi (ﷺ) wapas na pohanche. Bilal ne Abu Bakr se arz kiya: 'Namaz ka waqt ho gaya hai, kya aap logon ko namaz padhayenge?' Unhone farmaya: 'Haan, agar tum chaho.' Bilal ne Iqamat kahi aur Abu Bakr ne namaz shuru kar di." }
    ],
    englishBullets: [
      { label: "Reconciliation at Quba", text: "A dispute broke out among Banu Amr b. Awf at Quba. The Messenger of Allah (ﷺ) departed with companions to reconcile them." },
      { label: "Bilal Inviting Abu Bakr to Lead", text: "Prayer time arrived while the Prophet was delayed. Bilal asked Abu Bakr: 'Prayer is due, will you lead the people?' He replied: 'Yes, if you wish.' Bilal called Iqamah and Abu Bakr began the prayer." }
    ],
    summaryHinglish: "Musalmano ke darmian aapas ki sulah karwana azeem neki hai, aur imam ki ghaib-baashi mein mustanad aalim ka aage badhna jaiz hai.",
    summaryEnglish: "Reconciling disputes among Muslims is a supreme virtue, and an authorized scholar may step forward when the regular Imam is delayed."
  }
];

let out = `// Sahih Muslim Book 4: Part 2 (Hadiths 51 to 110)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b4Part2Curated = {\n`;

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

fs.writeFileSync('scripts/curated-b4-part2.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b4-part2.mjs for 60 hadiths!');
