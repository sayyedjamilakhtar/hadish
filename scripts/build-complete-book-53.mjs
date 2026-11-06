import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-53.json', 'utf8'));

const chapterTitlesHinglish = {
  1: "Logon Ke Darmiyan Sulah Karane Ka Bayan Aur Uski Fazilat",
  2: "Logon Me Sulah Karane Wala Jhoota Nahi Hota",
  3: "Imam Ka Kehna: 'Chalo Hamare Sath Taake Hum Sulah Karwayein'",
  4: "Allah Ta'ala Ka Farman: 'Agar Dono Aapas Me Sulah Kar Lein To Sulah Behtar Hai'",
  5: "Agar Ghair-Shar'i Bunyaad Par Sulah Ki Jaye To Wo Radd Hogi",
  6: "Sulah-nama (Muahida) Kaise Likha Jaye?",
  7: "Mushrikeen Se Sulah Aur Muahida Karna",
  8: "Diyat (Khoon-Baha) Aur Qisas Me Sulah Ka Bayan",
  9: "Nabi ﷺ Ka Hazrat Hasan (رضي الله عنه) Ke Mutalliq Farman: 'Mera Ye Beta Sayyid Hai'",
  10: "Kya Hakim/Qazi Sulah Ka Mashwara De Sakta Hai?",
  11: "Logon Me Sulah Karane Aur Insaaf Karne Ki Azeem Fazilat",
  12: "Jab Hakim Sulah Ka Mashwara De Aur Koi Fariq Na Maane To Qata'i Faisla Karna",
  13: "Qarz-khwahan Aur Warisaan Ke Darmiyan Sulah Karana",
  14: "Qarz Ke Jhagde Me Aadhi Raqam Maaf Karwa Kar Sulah Karana"
};

const chapterIntrosHinglish = {
  1: "Allah Jal-la Jalaaluhu ka farman: 'Unki aksar khufiya mashwaron me koi khair nahi, siwaye us shakhs ke jo sadqe ka, ya kisi nek kaam ka, ya logon ke darmiyan sulah o aashti karane ka hukm de; aur jo shakhs Allah ki raza ke liye aisa karega, Hum use azeem ajar ataa farmayenge.' (Surah An-Nisa: 114). Aur hakim ka apne saathiyon ke sath ja kar jhagde ki jagah logon me sulah karwana.",
  7: "Is baab me Abu Sufyan ki riwayat shaamil hai. Aur Hazrat Auf bin Malik (رضي الله عنه) se riwayat hai ke Nabi Kareem ﷺ ne farmaya: 'Tumhare aur Bani Al-Asfar (Roomi/Isayi) ke darmiyan sulah ka muahida hoga.'",
  9: "Aur Allah Ta'ala ka farman: '...To un dono musalman girohon ke darmiyan sulah karwa do...' (Surah Al-Hujurat: 9)",
  13: "Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya: 'Isme koi haraj nahi ke do shareek is baat par sulah kar lein ke ek shakhs wasool hone wale qarz le le aur doosra maujood maal le le; agar kisi ek ka maal zaya ho jaye to use doosre shareek se mutaliba karne ka haq nahi hoga.'"
};

const updatedChapters = rawBook.chapters.map(ch => ({
  ...ch,
  titleHinglish: chapterTitlesHinglish[ch.num] || ch.title,
  introHinglish: chapterIntrosHinglish[ch.num] !== undefined ? chapterIntrosHinglish[ch.num] : ch.introHinglish
}));

const hadithsData = [
  {
    id: 1,
    chapterNum: 1,
    narrator: "Riwayat hai: Hazrat Sahl bin Sa'd (رضي الله عنه) se:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    hinglishText: `<p>Quba ke qabeele Bani Amr bin Awf ke darmiyan aapas me larayi jhagda ho gaya. Nabi Kareem ﷺ apne ashaab ke sath unke darmiyan sulah karane ke liye tashreef le gaye. Wahan sulah me waqt lag gaya aur namaz ka waqt aa gaya. Hazrat Bilal (رضي الله عنه) Hazrat Abu Bakr (رضي الله عنه) ke paas aaye aur arz kiya:</p>
<ul>
  <li><strong>Hazrat Bilal ne arz kiya:</strong> "Nabi Kareem ﷺ mashghool hain aur namaz ka waqt ho gaya hai, to kya aap namaz padhayenge?"</li>
  <li><strong>Hazrat Abu Bakr ne farmaya:</strong> "Haan, agar tum chaho."</li>
</ul>
<p>Hazrat Bilal ne takbeer kahi aur Hazrat Abu Bakr aage badhe aur takbeer-e-tehrima kahi. Namaz ke dauran Rasoolullah ﷺ tashreef le aaye aur safo ko cheerte hue pehli saff me khade ho gaye. Logon ne dastak (taali) bajana shuru kiya. Hazrat Abu Bakr namaz me kisi taraf iltifat nahi karte the, magar jab taaliyan badh gayin to unhone dekha to Rasoolullah ﷺ ko paaya. Rasoolullah ﷺ ne ishara farmaya ke apni jagah raho, magar Hazrat Abu Bakr ne apne dono hath utha kar Allah ka shukr ada kiya aur peeche hat gaye yahan tak ke saff me aa gaye. Phir Rasoolullah ﷺ ne aage badh kar namaz padhayi. Namaz ke baad Aap ﷺ ne farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Aye Abu Bakr! Jab maine tumhe ishara kiya tha to tumhe apni jagah khade rehne se kis cheez ne roka?"</li>
  <li><strong>Hazrat Abu Bakr ne arz kiya:</strong> "Abu Quhafah ke bete ke shayan-e-shaan nahi ke wo Rasoolullah ﷺ ke aage khada ho kar namaz padhaye!"</li>
  <li><strong>Phir Rasoolullah ﷺ ne logon se farmaya:</strong> "Tumhe kya hua ke tumne itni taaliyan bajayin? Namaz me kisi cheez par mutanabbih karne ke liye mardon ke liye Tasbeeh (Subhanallah kehna) hai aur taaliyan bajana aurton ke liye hai!"</li>
</ul>`,
    englishText: `<p>A dispute erupted among the people of Banu 'Amr bin 'Awf at Quba. The Prophet (ﷺ) set out with some of his Companions to reconcile between them. The conciliation took time and the prayer time arrived. Bilal approached Abu Bakr (رضي الله عنه) saying:</p>
<ul>
  <li><strong>Bilal asked:</strong> "The Prophet (ﷺ) is detained and the prayer is due; will you lead the people in prayer?"</li>
  <li><strong>Abu Bakr replied:</strong> "Yes, if you wish."</li>
</ul>
<p>Bilal called the Iqama and Abu Bakr stepped forward and began the prayer. During the prayer, Allah's Messenger (ﷺ) arrived, passing through the rows until he stood in the first row. The people began clapping their hands. Abu Bakr never glanced around in prayer, but when the clapping intensified, he turned and saw the Prophet (ﷺ). The Prophet (ﷺ) gestured for him to remain in his place, but Abu Bakr raised his hands praising Allah, and stepped back into the row. The Prophet (ﷺ) stepped forward and led the remainder of the prayer. Upon finishing, the Prophet (ﷺ) turned and asked:</p>
<ul>
  <li><strong>The Prophet (ﷺ) asked:</strong> "O Abu Bakr! What prevented you from staying in place when I signaled to you?"</li>
  <li><strong>Abu Bakr replied:</strong> "It is not fitting for the son of Abu Quhafa to lead the prayer in the presence of Allah's Messenger!"</li>
  <li><strong>The Prophet (ﷺ) then addressed the people:</strong> "Why did you clap so much? Whoever notices something during the prayer should say: 'Subhan Allah!' for Tasbih is for men, whereas clapping is for women!"</li>
</ul>`,
    summaryMessage: "Musalmano ke aapsi tanaza'at me sulah karana itna azeem amal hai jiske liye Nabi ﷺ khud tashreef le gaye aur namaz ki takheer ko bhi bardasht farmaya.",
    summaryMessageEnglish: "Peacemaking among disputing believers is so paramount that the Prophet ﷺ personally traveled to mediate, prioritizing community reconciliation."
  },
  {
    id: 2,
    chapterNum: 1,
    narrator: "Riwayat hai: Hazrat Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem ﷺ se arz kiya gaya ke kaash aap Abdullah bin Ubayy (munafiq ke sardar) ke paas tashreef le chalein. Nabi Kareem ﷺ ek gadhe par sawar ho kar tashreef le gaye aur musalman bhi paidal sath chale. Wo shorbaari wali zameen thi. Jab Nabi ﷺ uske qareeb pohnche to wo bad-bakht kehne laga: 'Mujh se door rahiye, Khuda ki qasam aapke gadhe ki badboo ne mujhe pareshan kar diya hai!' Is par ek Ansari sahabi ne farmaya:</p>
<ul>
  <li><strong>Ansari sahabi ne farmaya:</strong> "Khuda ki qasam! Rasoolullah ﷺ ka gadha tum se kahin zyada khushbudaar aur behtar hai!"</li>
</ul>
<p>Is par Abdullah bin Ubayy ki qaum ke log gusse me aa gaye aur dono fariq aapas me khajoor ki tehniyon, hatho aur jooton se ladne lage. Tab Allah Ta'ala ne ye aayat nazil farmayi: 'Aur agar momino ke do giroh aapas me lad padein to unke darmiyan sulah karwa do...' (Surah Al-Hujurat: 9). Chunanche Nabi ﷺ ne unke darmiyan sulah karwa di.</p>`,
    englishText: `<p>It was suggested to the Prophet (ﷺ) that he visit Abdullah bin Ubayy. The Prophet (ﷺ) rode upon a donkey, accompanied by Muslims walking on foot through salty marshland. As the Prophet (ﷺ) approached, Abdullah insolently said: "Stay back from me! By Allah, the stench of your donkey has offended me!" An Ansari companion retorted:</p>
<ul>
  <li><strong>The Ansari companion said:</strong> "By Allah, the donkey of Allah's Messenger (ﷺ) is sweeter in fragrance than you!"</li>
</ul>
<p>Thereupon, Ubayy's supporters became enraged, and a brawl ensued between the factions using hands, shoes, and palm stalks. Allah then revealed: "And if two parties of believers fight, make peace between them..." (Surah Al-Hujurat: 9). The Prophet (ﷺ) then mediated and made peace between them.</p>`,
    summaryMessage: "Fitna o fasaad ko dabana aur dilon ko jodh kar sulah karwana shariat-e-Islamiya ka bunyadi maqsad hai.",
    summaryMessageEnglish: "Extinguishing communal strife through proactive reconciliation is a fundamental objective of Islamic law."
  },
  {
    id: 3,
    chapterNum: 2,
    narrator: "Riwayat hai: Umm Kulthoom bint Uqbah (رضي الله عنها) se:",
    narratorEnglish: "Narrated Um Kulthum bint `Uqba (may Allah be pleased with her):",
    hinglishText: `<p>Unhone Rasoolullah ﷺ ko farmate hue suna:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Wo shakhs jhoota nahi hai jo logon ke darmiyan sulah karwaye aur achhi baat kahe ya bhalayi ki baat pohnchaye."</li>
</ul>`,
    englishText: `<p>She heard Allah's Messenger (ﷺ) state:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "He who brings peace between people is not a liar; he invents good or conveys good."</li>
</ul>`,
    summaryMessage: "Dilon ko jodne aur naraz musalmano me sulah karane ke liye bhalayi ki baat kehna jhoot ke daayre me nahi aata balke ba-sawab amal hai.",
    summaryMessageEnglish: "Speaking harmonizing words to reconcile severed relationships is not classified as sinful deceit but as a commendable virtue."
  },
  {
    id: 4,
    chapterNum: 3,
    narrator: "Riwayat hai: Hazrat Sahl bin Sa'd (رضي الله عنه) se:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    hinglishText: `<p>Ahl-e-Quba me aapas me jhagda hua yahan tak ke unhone ek doosre par pathar phenke. Jab Rasoolullah ﷺ ko iski khabar di gayi to Aap ﷺ ne farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Chalo hamare sath, taake hum chal kar unke darmiyan sulah karwayein!"</li>
</ul>`,
    englishText: `<p>A fight broke out among the people of Quba until they threw stones at one another. When Allah's Messenger (ﷺ) was informed, he said:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Come with us, let us go and make peace between them!"</li>
</ul>`,
    summaryMessage: "Jab aapas me dushmani aur fasad phoot pade to foran aage badh kar sulah karwana sunnat-e-mubaraka hai.",
    summaryMessageEnglish: "Taking immediate personal initiative to reconcile conflicting brothers is a paramount Prophetic Sunnah."
  },
  {
    id: 5,
    chapterNum: 4,
    narrator: "Riwayat hai: Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Allah Ta'ala ke farman: 'Aur agar koi aurat apne shohar ki taraf se bad-sulooki ya be-rukhi ka khauf mehsoos kare (to aapas me sulah kar lene me koi gunah nahi, aur sulah behtar hai)' (Surah An-Nisa: 128) ke mutalliq Hazrat Aisha ne farmaya:</p>
<ul>
  <li><strong>Hazrat Aisha ne farmaya:</strong> "Ye aayat us aurat ke baare me nazil hui jo shohar ke nikah me ho aur shohar uske sath rehne me raghbat na rakhta ho aur use talaaq dena chahta ho, to aurat sulah ki khatir keh de: 'Tum mujhe talaaq na do, balke apne nikah me rakho aur chahe meri baari ya kharch me se jo chaho kam kar lo.' To aisi sulah karna bilkul jaiz hai."</li>
</ul>`,
    englishText: `<p>Regarding the Divine Verse: "And if a woman fears cruelty or desertion on her husband's part (there is no sin upon them if they make terms of peace between themselves, and making peace is better)" (Surah An-Nisa: 128), 'Aisha stated:</p>
<ul>
  <li><strong>'Aisha said:</strong> "This verse was revealed concerning a woman whose husband desires to part from her due to lack of inclination, so she says to him: 'Do not divorce me; keep me in marriage and adjust my turn or maintenance as you deem fit.' Making such mutual peace is entirely lawful."</li>
</ul>`,
    summaryMessage: "Nikah ko bachane ke liye aurat ka ba-khushi apne baaz huqooq se dast-bardar ho kar sulah karna jaiz aur mustahsan hai.",
    summaryMessageEnglish: "Voluntarily relinquishing certain marital rights to preserve the marital bond through conciliation is lawful and praiseworthy."
  },
  {
    id: 6,
    chapterNum: 5,
    narrator: "Riwayat hai: Hazrat Abu Hurairah aur Zaid bin Khalid Al-Juhani (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abu Huraira and Zaid bin Khalid Al-Juhani (may Allah be pleased with them both):",
    hinglishText: `<p>Ek dehati Rasoolullah ﷺ ki khidmat me hazir hua aur arz kiya: 'Ya Rasoolullah! Allah ki qasam, aap hamare darmiyan sirf Allah ki Kitaab ke mutabiq faisla farmayein.' Doosre fariq ne jo zyada samajhdaar tha, arz kiya: 'Jee haan, aap hamare darmiyan Allah ki Kitaab se faisla farmayein aur mujhe baat kehne ki ijazat dein.' Aap ﷺ ne farmaya: 'Kaho.'</p>
<ul>
  <li><strong>Usne arz kiya:</strong> "Mera beta is shakhs ke paas mazdoor tha, to usne iski biwi ke sath zina kar liya. Logon ne mujhe bataya ke mere bete par sangsari (rajm) hai, to maine uske badle me sau bakriyan aur ek baandi fidiya de kar sulah kar li. Phir maine ahl-e-ilm se poocha to unhone bataya ke mere bete par sirf sau kode aur ek saal ki jila-watni hai, aur sangsari to iski biwi par hai."</li>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Us zaat ki qasam jis ke haath me meri jaan hai! Main tumhare darmiyan Allah ki Kitaab ke mutabiq hi faisla karoon ga: laundi aur bakriyan tumhe wapas lautayi jayengi (kyunki ghair-shar'i sulah baatil hai), aur tumhare bete par sau kode aur ek saal ki jila-watni hai. Aur aye Unais! Tum is aurat ke paas jao, agar wo iqrar kare to use sangsar kar do." Chunanche usne iqrar kiya aur use sangsar kiya gaya.</li>
</ul>`,
    englishText: `<p>A Bedouin came to Allah's Messenger (ﷺ) saying: "O Messenger of Allah! By Allah, judge between us according to the Book of Allah." His opponent, who was more knowledgeable, said: "Yes, judge between us according to Allah's Book, and permit me to speak." The Prophet (ﷺ) said: "Speak."</p>
<ul>
  <li><strong>He said:</strong> "My son was a hired laborer for this man and committed adultery with his wife. People told me that my son was subject to stoning, so I ransomed him with one hundred sheep and a slave-girl. Then I consulted the people of knowledge, who informed me that my son is subject only to one hundred lashes and one year of exile, while stoning is for this man's wife."</li>
  <li><strong>Allah's Messenger (ﷺ) declared:</strong> "By Him in Whose Hand is my soul, I shall certainly judge between you according to Allah's Book: the slave-girl and sheep are returned to you (for an unlawful settlement is null and void); your son shall receive one hundred lashes and one year of exile; and go, O Unais, to this woman: if she confesses, stone her." She confessed and was stoned.</li>
</ul>`,
    summaryMessage: "Har aisi sulah jo shariat ke qanoon aur hudood ke khilaf ho wo baatil aur radd hoti hai, aur shar'i hadd qayam karna lazim hai.",
    summaryMessageEnglish: "Any settlement that compromises divine criminal law is null and void; divine justice must prevail over unauthorized compromises."
  },
  {
    id: 7,
    chapterNum: 5,
    narrator: "Riwayat hai: Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Rasoolullah ﷺ ne deen me naye tariqe ejaad karne ke mutalliq farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Jis shakhs ne hamare is deen me koi aisi nayi baat ejaad ki jo isme se nahi hai, to wo mardood (radd) hai!"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) laid down the ultimate criterion regarding religious innovation:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Whoever innovates into this affair of ours (Islam) that which does not belong to it, it is rejected!"</li>
</ul>`,
    summaryMessage: "Deen me har bid'at aur har ghair-shar'i sulah o qanoon Allah ke haan baatil aur na-qabil-e-qubool hai.",
    summaryMessageEnglish: "Any religious innovation or contract contradicting the core principles of Islam is invalid and rejected."
  },
  {
    id: 8,
    chapterNum: 6,
    narrator: "Riwayat hai: Hazrat Bara bin Aazib (رضي الله عنه) se:",
    narratorEnglish: "Narrated Al-Bara bin `Azib (may Allah be pleased with him):",
    hinglishText: `<p>Jab Rasoolullah ﷺ ne Hudaybiyyah ke maqaam par ahl-e-Makka se sulah farmayi, to Hazrat Ali bin Abi Talib (رضي الله عنه) ne sulah-nama likha. Unhone likha: 'Muhammad Rasoolullah'. Mushrikeen ne aetraz kiya aur kaha: 'Rasoolullah na likho; agar hum ye maante ke aap Rasoolullah hain to hum aap se jung na karte!' Nabi Kareem ﷺ ne Hazrat Ali se farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Ise mita do."</li>
  <li><strong>Hazrat Ali ne arz kiya:</strong> "Main to ise hargiz nahi mita sakta!"</li>
</ul>
<p>Chunanche Rasoolullah ﷺ ne khud apne dast-e-mubarak se use mitaya aur uski jagah 'Muhammad bin Abdullah' likhwaya, aur is shart par sulah hui ke agle saal musalman teen din ke liye Makka aayenge aur unke hathiyar nayam me band honge.</p>`,
    englishText: `<p>When Allah's Messenger (ﷺ) concluded the peace treaty with the people of Mecca at Hudaibiya, 'Ali bin Abi Talib wrote the treaty document. He wrote: 'Muhammad, the Messenger of Allah'. The polytheists objected: "Do not write 'Messenger of Allah'; had we acknowledged you as such, we would not have fought you!" The Prophet (ﷺ) said to 'Ali:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Erase it."</li>
  <li><strong>'Ali replied:</strong> "I will never be the one to erase it!"</li>
</ul>
<p>So Allah's Messenger (ﷺ) erased it with his own noble hand and had 'Muhammad bin 'Abdullah' inscribed instead, concluding the truce on condition that the Muslims enter Mecca the following year for three days with sheathed weapons.</p>`,
    summaryMessage: "Ummat ki azeem bhalayi aur sulah ke nifaz ke liye lafzi aetrazat se sarfe-nazar karna aala hikmat-e-amli hai.",
    summaryMessageEnglish: "Overlooking verbal technicalities for the greater interest of peace and diplomatic stability reflects divine wisdom."
  },
  {
    id: 9,
    chapterNum: 6,
    narrator: "Riwayat hai: Hazrat Bara bin Aazib (رضي الله عنه) se:",
    narratorEnglish: "Narrated Al-Bara (may Allah be pleased with him):",
    hinglishText: `<p>Zil-Qadah ke mahine me Nabi Kareem ﷺ ne Umrah ka irada farmaya to Makka walon ne dakhil hone se roka. Aakhir sulah is baat par hui ke musalman agle saal teen din ke liye aayenge. Jab agle saal Umrah ada karke wapas aane lage to Hazrat Hamzah (رضي الله عنه) ki yateem beti 'Chacha! Chacha!' kehti hui peeche aayi. Hazrat Ali ne unka hath pakad liya aur Hazrat Fatimah ke paas le gaye. Phir Hazrat Ali, Zaid aur Ja'far (رضي الله عنهم) me unki parwarish par tanaza hua:</p>
<ul>
  <li><strong>Hazrat Ali ne farmaya:</strong> "Ye mere chacha ki beti hai."</li>
  <li><strong>Hazrat Ja'far ne farmaya:</strong> "Ye mere chacha ki beti hai aur iski khala mere nikah me hai."</li>
  <li><strong>Hazrat Zaid ne farmaya:</strong> "Ye mere deeni bhai ki beti hai."</li>
  <li><strong>Nabi Kareem ﷺ ne faisla farmaya:</strong> "Wo uski khala ko di jaye, kyunki khala maa ki jagah hoti hai!" Phir Aap ﷺ ne Ali se farmaya: "Tum mujh se ho aur main tum se hoon." Ja'far se farmaya: "Tum surat aur seerat dono me mere mushabeh ho." Aur Zaid se farmaya: "Tum hamare bhai aur maula (azaad-karda saathi) ho!"</li>
</ul>`,
    englishText: `<p>When the Prophet (ﷺ) intended to perform Umra in Dhul-Qa'da, the Meccans prevented him, concluding a treaty for entry the following year. When he departed Mecca the next year, the orphan daughter of Hamza came calling: "O uncle, O uncle!" 'Ali took her by the hand to Fatima. Then 'Ali, Ja'far, and Zaid disputed concerning her guardianship:</p>
<ul>
  <li><strong>'Ali said:</strong> "She is my uncle's daughter."</li>
  <li><strong>Ja'far said:</strong> "She is my uncle's daughter, and her maternal aunt is my wife."</li>
  <li><strong>Zaid said:</strong> "She is my brother's daughter (by brotherhood pact)."</li>
  <li><strong>The Prophet (ﷺ) adjudicated:</strong> "She belongs to her maternal aunt, for the maternal aunt holds the status of a mother!" He then said to 'Ali: "You are of me and I am of you." To Ja'far: "You resemble me in physical form and moral character." And to Zaid: "You are our brother and our patron!"</li>
</ul>`,
    summaryMessage: "Khala maa ki hesiyat rakhti hai, aur Rasoolullah ﷺ ne aapas ke tanaza'at me har sahabi ki diljoyi karte hue adl o shafqat ka behtareen faisla farmaya.",
    summaryMessageEnglish: "The maternal aunt stands in the maternal place of care, and the Prophet's dispute resolution comforted all parties with profound honor."
  },
  {
    id: 10,
    chapterNum: 7,
    narrator: "Riwayat hai: Hazrat Bara bin Aazib (رضي الله عنه) se:",
    narratorEnglish: "Narrated Al-Bara' bin 'Azib (ra) (may Allah be pleased with him):",
    hinglishText: `<p>Sulah-e-Hudaybiyyah ke din Nabi Kareem ﷺ ne mushrikeen se sulah farmayi:</p>
<ul>
  <li><strong>Hazrat Bara bin Aazib farmate hain:</strong> "Nabi Kareem ﷺ ne mushrikeen se teen sharait par sulah farmayi: (1) Agar mushrikeen me se koi musalman ho kar Aapke paas aaye to Aap use wapas lauta dein ge, (2) Agar musalmano me se koi unke paas chala jaye to wo use wapas nahi karein ge, aur (3) Agle saal musalman sirf teen din ke liye Makka aayenge aur talwarein nayam me band hongi."</li>
</ul>`,
    englishText: `<p>On the day of Hudaibiya, the Prophet (ﷺ) concluded peace with the polytheists:</p>
<ul>
  <li><strong>Al-Bara' bin 'Azib reported:</strong> "The Prophet (ﷺ) made peace upon three conditions: (1) Whoever joined the Muslims from Mecca would be returned to them, (2) whoever departed the Muslims to join Quraysh would not be returned, and (3) Muslims would enter the following year for three days only, with sheathed weapons."</li>
</ul>`,
    summaryMessage: "Sulah-e-Hudaybiyyah zaahiri taur par sakht thi magar dar-haqeeqat azeem fatah-e-mubeen thi jisne Islam ke phailne ke raste khol diye.",
    summaryMessageEnglish: "The Treaty of Hudaibiya appeared concessionary outwardly, yet served as the decisive divine gateway for Islam's expansion."
  },
  {
    id: 11,
    chapterNum: 7,
    narrator: "Riwayat hai: Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ Umrah ke irade se rawana hue magar Quraish ke kuffar ne Ka'ba tak pohnchne se rok diya.</p>
<ul>
  <li><strong>Hazrat Abdullah bin Umar farmate hain:</strong> "Rasoolullah ﷺ ne Hudaybiyyah hi me apni qurbani zabh ki, sar mundwaya aur unse sulah ka muahida farmaya ke agle saal Umrah karenge aur teen din se zyada qiyam nahi karenge."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) set out for 'Umra but the pagan Quraysh barred his access to the Ka'ba.</p>
<ul>
  <li><strong>Ibn 'Umar stated:</strong> "Allah's Messenger (ﷺ) slaughtered his sacrificial animals at Hudaibiya, shaved his head, and concluded a peace treaty to return for 'Umra the next year without staying beyond three days."</li>
</ul>`,
    summaryMessage: "Halaat ke taqaze ke mutabiq hikmat-e-amli apnana aur sulah karke qurbani de dena sunnat-e-nabawi ka hissa hai.",
    summaryMessageEnglish: "Patience, strategic composure, and pragmatic diplomacy during religious obstruction are central tenets of the Sunnah."
  },
  {
    id: 12,
    chapterNum: 7,
    narrator: "Riwayat hai: Sahl bin Abi Hathmah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Sahl bin Abu Hathma (may Allah be pleased with him):",
    hinglishText: `<p>Abdullah bin Sahl aur Muhayyisah bin Mas'ood (رضي الله عنهما) Khaybar gaye jabke us waqt yahood ke sath aman aur sulah ka muahida tha. Abdullah bin Sahl wahan shaheed paaye gaye.</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Kya tum me se pachas aadmi qasam khate hain taake tum apne saathi ke khoon ke haqdaar ho jao?" Sahaba ne aetmad na kiya to Nabi ﷺ ne khud baitul-maal se sau oont diyat ada farmayi.</li>
</ul>`,
    englishText: `<p>'Abdullah bin Sahl and Muhaiyisa bin Mas'ud went to Khaybar during the peace treaty with the Jews, and 'Abdullah bin Sahl was murdered there.</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Will fifty of you swear oaths so as to be entitled to the blood-money of your companion?" When the Companions declined, the Prophet (ﷺ) paid the full blood-money of one hundred camels from the treasury.</li>
</ul>`,
    summaryMessage: "Sulah ke zamane me bhi hifazat ka khayal rakhna aur tanaza'at me shar'i diyat ada karke aman qaaim rakhna zaroori hai.",
    summaryMessageEnglish: "Preserving peace during treaties involves scrupulous legal procedures and state compensation to maintain communal harmony."
  },
  {
    id: 13,
    chapterNum: 8,
    narrator: "Riwayat hai: Hazrat Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Anas ki phupi Rubayyi' bint An-Nadr ne ek ladki ka samne ka daant todh diya. Rubayyi' ke ghar walon ne muafi aur badle ki darkhwast ki magar ladki ke warisaan ne inkar kiya aur qisas ka mutaliba kiya. Muamla Rasoolullah ﷺ ke paas aaya to Aap ﷺ ne qisas (daant ke badle daant todhne) ka hukm diya. Is par Hazrat Anas bin An-Nadr (رضي الله عنه) ne arz kiya:</p>
<ul>
  <li><strong>Hazrat Anas bin An-Nadr ne arz kiya:</strong> "Ya Rasoolullah! Kya Rubayyi' ka daant toda jayega? Nahi, us zaat ki qasam jisne aapko haq ke sath bheja hai, uska daant nahi toda jayega!"</li>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Aye Anas! Allah ki Kitaab ka hukm to qisas hi hai."</li>
</ul>
<p>Lekin Allah ne un logon ke dil me narm-dili daal di aur unhone badla lene ke bajaye muaf kar diya aur sulah kar li. Tab Rasoolullah ﷺ ne farmaya: 'Beshak Allah ke baaz bande aise hain ke agar wo Allah par qasam kha baithein to Allah unki qasam ko zaroor poora farmata hai!'</p>`,
    englishText: `<p>Ar-Rabi' bint An-Nadr broke the front tooth of a girl. Her family pleaded for pardon and compensation, but the injured girl's family insisted on legal retaliation (Qisas). The case was brought before Allah's Messenger (ﷺ), who ordered Qisas. Anas bin An-Nadr exclaimed:</p>
<ul>
  <li><strong>Anas bin An-Nadr pleaded:</strong> "O Messenger of Allah! Shall the tooth of Ar-Rabi' be broken? No, by Him Who sent you with the truth, her tooth will not be broken!"</li>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "O Anas! The decree of Allah's Book is Qisas."</li>
</ul>
<p>Thereupon, Allah softened the hearts of the plaintiff's family and they voluntarily pardoned her, accepting conciliation. Allah's Messenger (ﷺ) observed: "Verily, among Allah's devoted servants are those who, if they swear an oath by Allah, Allah fulfills their oath!"</p>`,
    summaryMessage: "Qisas shariat ka barhaq qanoon hai, lekin muaf kar dena aur sulah karna azeem ajar ka baa'is hai, aur baaz auliya-e-khuda ki dua o qasam Allah ke haan mustajab hoti hai.",
    summaryMessageEnglish: "While retribution is the law of equity, voluntary pardon and conciliation earn supreme grace, honoring the pious servants of Allah."
  },
  {
    id: 14,
    chapterNum: 9,
    narrator: "Riwayat hai: Imam Hasan Basri Hazrat Abu Bakrah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Al-Hasan Al-Basri from Abu Bakra (may Allah be pleased with them both):",
    hinglishText: `<p>Hazrat Hasan bin Ali (رضي الله عنهما) pahadon jaise azeem lashkar le kar Muawiyah ke muqable par aaye. Hazrat Amr bin Al-Aas ne kaha: 'Main aisa lashkar dekh raha hoon jo apne muqabil ko qatl kiye baghair peeche nahi hatega.' Muawiyah ne kaha ke agar ye aapas me lad kar mar gaye to musalmano ki aurton aur bachon ki dekhbhal kaun karega? Chunanche Muawiyah ne do quraishi afraad (Abdur-Rahman bin Samurah aur Abdullah bin Aamir) ko Hazrat Hasan ke paas sulah ke liye bheja. Hazrat Hasan ne ummat ki khun-rezi rokne ke liye khilafat se dast-bardar ho kar azeem tareen tareekhi sulah farma li.</p>
<ul>
  <li><strong>Hazrat Abu Bakrah ne farmaya:</strong> "Maine Rasoolullah ﷺ ko mimbar par dekha tha jabke Hazrat Hasan Aapke pehlu me the, Aap ﷺ kabhi logon ki taraf dekhte the aur kabhi Hasan ki taraf, aur farmate the: 'Mera ye beta Sayyid (sardar) hai, aur ummeed hai ke Allah Ta'ala iske zariye musalmano ke do azeem girohon ke darmiyan sulah karwayega!'"</li>
</ul>`,
    englishText: `<p>Al-Hasan bin 'Ali advanced with vast battalions resembling mountains. 'Amr bin Al-'As observed that these armies would not retreat without bloodshed. Mu'awiya wisely considered the future of Muslim widows and orphans, sending two Qurayshi delegates to propose reconciliation to Al-Hasan. Prioritizing the preservation of Muslim blood, Al-Hasan relinquished the Caliphate, uniting the Ummah in an unprecedented historic reconciliation.</p>
<ul>
  <li><strong>Abu Bakra stated:</strong> "I saw Allah's Messenger (ﷺ) upon the pulpit with young Hasan at his side, looking alternately at the people and at Hasan, declaring: 'This son of mine is a Sayyid (noble chief), and perhaps Allah will use him to reconcile between two immense factions of Muslims!'"</li>
</ul>`,
    summaryMessage: "Hazrat Imam Hasan (رضي الله عنه) ki sulah-pasandi aur khun-rezi rokne ke liye iqtedar chodh dena unki siyyadat aur azeem barkat ka saboot tha jiski khabar Nabi ﷺ ne pehle hi de di thi.",
    summaryMessageEnglish: "Imam Al-Hasan's self-sacrificing reconciliation to avert civil war validated the miraculous Prophetic prophecy of his noble leadership."
  },
  {
    id: 15,
    chapterNum: 10,
    narrator: "Riwayat hai: Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Rasoolullah ﷺ ne darwaze par do jhagadne walon ki cheekh o pukaar suni. Ek shakhs doosre se qarz me kami aur narmi ka mutaliba kar raha tha jabke doosra qasam kha kar keh raha tha: 'Khuda ki qasam! Main aisa hargiz nahi karoon ga!' Rasoolullah ﷺ bahar tashreef laye aur farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Wo shakhs kahan hai jo bhalayi na karne par Allah ki qasam kha raha tha?"</li>
  <li><strong>Us shakhs ne foran arz kiya:</strong> "Main hazir hoon ya Rasoolullah! Wo jo chahe faisla kare, mujhe manzoor hai!"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) heard loud voices of two disputants quarreling outside his door. One was appealing for debt reduction and leniency while the other swore: "By Allah, I will not do it!" Allah's Messenger (ﷺ) emerged and demanded:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Where is the one who swore by Allah not to perform a righteous deed?"</li>
  <li><strong>The man immediately replied:</strong> "It was I, O Messenger of Allah! He may have whichever option he prefers!"</li>
</ul>`,
    summaryMessage: "Qarz me narmi karna bhalayi ka kaam hai, aur bhalayi na karne par qasam khana intehayi na-pasandeeda harkat hai.",
    summaryMessageEnglish: "Extending forbearance to indebted debtors is deeply virtuous, whereas swearing never to forgive is sternly rebuked."
  },
  {
    id: 16,
    chapterNum: 10,
    narrator: "Riwayat hai: Abdullah bin Ka'b apne walid Ka'b bin Malik (رضي الله عنهما) se:",
    narratorEnglish: "Narrated `Abdullah bin Ka`b bin Malik from Ka`b bin Malik (may Allah be pleased with both of them):",
    hinglishText: `<p>Ka'b bin Malik ne Rasoolullah ﷺ ke mubarak zamane me masjid ke andar Ibn Abi Hadrad se apne qarz ka mutaliba kiya. Dono ki aawazein buland huin yahan tak ke Rasoolullah ﷺ ne apne hujray ke andar se unki aawaz suni. Aap ﷺ ne parda uthaya aur Ka'b ko pukaara:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Aye Ka'b!"</li>
  <li><strong>Unhone arz kiya:</strong> "Labbaik, ya Rasoolullah!"</li>
  <li><strong>Aap ﷺ ne haath se ishara farmaya:</strong> "Apne qarz me se aadha chodh do."</li>
  <li><strong>Ka'b ne arz kiya:</strong> "Maine chodh diya, ya Rasoolullah!"</li>
  <li><strong>Phir Aap ﷺ ne Ibn Abi Hadrad se farmaya:</strong> "Utho aur baaqi qarz ada kar do."</li>
</ul>`,
    englishText: `<p>Ka'b bin Malik demanded repayment of a debt from Ibn Abi Hadrad in the mosque during the era of Allah's Messenger (ﷺ). Their voices rose until the Prophet (ﷺ) heard them from inside his apartment. He drew aside the curtain and called:</p>
<ul>
  <li><strong>The Prophet (ﷺ) called:</strong> "O Ka'b!"</li>
  <li><strong>Ka'b replied:</strong> "Here I am at your service, O Messenger of Allah!"</li>
  <li><strong>The Prophet (ﷺ) gestured with his hand:</strong> "Deduct half of your debt."</li>
  <li><strong>Ka'b said:</strong> "I have done so, O Messenger of Allah!"</li>
  <li><strong>The Prophet (ﷺ) said to the debtor:</strong> "Arise and pay him the remainder."</li>
</ul>`,
    summaryMessage: "Hakim aur musleh ka mashwara de kar qarz me se aadha maaf karwana aur aapas me sulah karwana sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Mediating debt settlements by encouraging mutual compromise and debt reduction reflects practical Prophetic justice."
  },
  {
    id: 17,
    chapterNum: 11,
    narrator: "Riwayat hai: Hazrat Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne aam bhalayi aur sulah karane ki fazilat bayan karte hue farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Har us din jisme sooraj tulo' hota hai, insan ke har jod (haddi ke jod) par ek sadqa wajib hota hai: do logon ke darmiyan adl o insaf se sulah karwana sadqa hai, kisi shakhs ko uski sawari par bithana ya uska saamaan utha kar sawari par rakhna sadqa hai, achhi aur meethi baat kehna sadqa hai, har wo qadam jo namaz ke liye uthta hai sadqa hai, aur raste se takleef-deh cheez (patthar, kaanta) hata dena sadqa hai!"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) extolled daily avenues of charity and justice:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "On every day the sun rises, charity is due for every joint of the human body: bringing just reconciliation between two disputing persons is charity, assisting a man with his mount by helping him mount or hoisting his luggage upon it is charity, a good and kind word is charity, every step taken towards prayer is charity, and removing a harmful object from the road is charity!"</li>
</ul>`,
    summaryMessage: "Logon ke darmiyan adl se faisla aur sulah karana rozana ke azeem tareen sadqat me se hai.",
    summaryMessageEnglish: "Reconciling people with justice is counted among the highest daily forms of obligatory charity."
  },
  {
    id: 18,
    chapterNum: 12,
    narrator: "Riwayat hai: Urwah bin Az-Zubair Hazrat Zubair bin Al-Awwam (رضي الله عنه) se:",
    narratorEnglish: "Narrated `Urwa bin Az-Zubair from Az-Zubair (may Allah be pleased with them both):",
    hinglishText: `<p>Hazrat Zubair (رضي الله عنه) ka Madinah ke pathrele nala (Harrah) ke paani par ek Ansari sahabi ke sath jhagda hua jo jung-e-Badr me shareek the. Dono Nabi Kareem ﷺ ki khidmat me hazir hue. Nabi Kareem ﷺ ne pehle narmi aur sulah ke taur par farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Aye Zubair! Apne bagh ko paani pila lo, phir apne padosi ke liye paani chodh do."</li>
  <li><strong>Ansari sahabi ne gusse me keh diya:</strong> "Ya Rasoolullah! Kya isliye ke wo aapki phupi ke bete hain?!"</li>
</ul>
<p>Is par Nabi Kareem ﷺ ke chehra-e-aqdas ka rang badal gaya aur Aap ﷺ ne farmaya: 'Aye Zubair! Apne bagh ko paani pilao aur paani ko roko yahan tak ke wo munderon tak chadh jaye, phir use chodh do!' Chunanche Nabi ﷺ ne Zubair ko unka poora qanuni haq dila diya jab Ansari ne narmi ki sulah ko thukra diya.</p>`,
    englishText: `<p>Az-Zubair (رضي الله عنه) had a dispute with an Ansari man who had fought at Badr concerning the irrigation streams of the Harrah. They sought the judgment of the Prophet (ﷺ), who initially advised an amicable compromise:</p>
<ul>
  <li><strong>The Prophet (ﷺ) suggested:</strong> "Irrigate your orchard, O Zubair, then release the water to your neighbor."</li>
  <li><strong>The Ansari angrily retorted:</strong> "Is it because he is the son of your paternal aunt?!"</li>
</ul>
<p>The color of the Prophet's face transformed with displeasure at the unwarranted accusation, and he declared: "Irrigate your orchard, O Zubair, and retain the water until it reaches the boundary walls, then release it to him!" Thus the Prophet (ﷺ) enforced Zubair's strict legal right when the neighbor rejected the lenient compromise.</p>`,
    summaryMessage: "Pehle narmi aur ri'ayat se sulah ki koshish karni chahiye, lekin agar koi na-shukri kare to shariat ka qata'i aur poora haq dilana chahiye.",
    summaryMessageEnglish: "Judges should first encourage amicable compromise; if rejected with insolence, the full letter of legal entitlement must be strictly enforced."
  },
  {
    id: 19,
    chapterNum: 13,
    narrator: "Riwayat hai: Hazrat Jabir bin Abdullah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with him):",
    hinglishText: `<p>Mere walid shaheed hue aur unpar qarz tha. Maine qarz-khwahan se darkhwast ki ke wo bagh ke phal le lein aur mere walid ka qarz maaf kar dein, magar unhone inkar kiya. Main Nabi Kareem ﷺ ke paas hazir hua aur poora ma'amla arz kiya. Nabi Kareem ﷺ ne bagh me aakar khajoor ke dhero me barkat ki dua farmayi aur farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Khajoor naap kar har qarz-khwah ko uska haq ada kar do." Sabhi ka poora qarz ada ho gaya aur utni hi khajoorein bachi reh gayin!</li>
</ul>`,
    englishText: `<p>My father died in debt, and I suggested that the creditors accept the orchard's dates in settlement, but they refused. I approached the Prophet (ﷺ), who visited the orchard, invoked divine blessings over the date-heaps, and commanded:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Measure out the dates and pay all their dues." Every creditor was paid in full, and an equivalent amount of dates remained untouched!</li>
</ul>`,
    summaryMessage: "Meyyat ke qarz ki adaigi aur warisaan ki pareshani door karne ke liye sifarish aur dua-e-nabawi ki azeem barkat.",
    summaryMessageEnglish: "Settling a deceased parent's obligations through intercession and divine blessing preserves honor and eases familial burdens."
  },
  {
    id: 20,
    chapterNum: 14,
    narrator: "Riwayat hai: Abdullah bin Ka'b apne walid Ka'b bin Malik (رضي الله عنهما) se:",
    narratorEnglish: "Narrated `Abdullah bin Ka`b from Ka`b bin Malik (may Allah be pleased with both of them):",
    hinglishText: `<p>Hazrat Ka'b bin Malik (رضي الله عنه) ne Rasoolullah ﷺ ke zamane me Ibn Abi Hadrad se qarz ka mutaliba kiya. Dono me behes hui to Rasoolullah ﷺ ne parda hata kar farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Aye Ka'b! Aadha qarz maaf kar do."</li>
  <li><strong>Ka'b ne arz kiya:</strong> "Maine maaf kar diya, ya Rasoolullah!"</li>
  <li><strong>Aap ﷺ ne Ibn Abi Hadrad se farmaya:</strong> "Utho aur baaqi ada karo."</li>
</ul>`,
    englishText: `<p>Ka'b bin Malik demanded repayment from Ibn Abi Hadrad during the Prophet's lifetime. As voices escalated, the Prophet (ﷺ) lifted the curtain and instructed:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "O Ka'b, waive half of the debt."</li>
  <li><strong>Ka'b said:</strong> "I have waived it, O Messenger of Allah!"</li>
  <li><strong>He (ﷺ) told the debtor:</strong> "Rise and discharge the rest."</li>
</ul>`,
    summaryMessage: "Aapas ke tanaaza'at me aadha haq chodh kar sulah kar lena deen me intehayi pasandeeda aur ba-barkat tareeqa hai.",
    summaryMessageEnglish: "Splitting claims and waiving half to achieve peaceful settlement is a highly recommended Islamic practice."
  }
];

const updatedHadiths = hadithsData.map((d, idx) => {
  const orig = rawBook.hadiths[idx] || {};
  return {
    ...orig,
    id: d.id,
    globalNum: orig.globalNum || orig.id,
    chapterNum: d.chapterNum,
    narrator: d.narrator,
    narratorEnglish: d.narratorEnglish,
    arabicText: orig.arabicText,
    hinglishText: d.hinglishText,
    englishText: d.englishText,
    summaryMessage: d.summaryMessage,
    summaryMessageEnglish: d.summaryMessageEnglish,
    reference: orig.reference || { book: 53, hadith: d.id },
    inBookRef: orig.inBookRef || { book: 53, hadith: d.id }
  };
});

const updatedBook = {
  ...rawBook,
  title: "Peacemaking (As-Sulh)",
  arabicTitle: "كتاب الصلح",
  nameHinglish: "Sulah (Aapas Me Samjhota Karane Ka Bayan)",
  chapters: updatedChapters,
  hadiths: updatedHadiths
};

fs.writeFileSync('data/bukhari/book-53.json', JSON.stringify(updatedBook, null, 2), 'utf8');

// Also update index.json for Book 53
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const b53Idx = indexData.findIndex(b => b.num === 53);
if (b53Idx !== -1) {
  indexData[b53Idx] = {
    ...indexData[b53Idx],
    title: "Peacemaking (As-Sulh)",
    arabicTitle: "كتاب الصلح",
    nameHinglish: "Sulah (Aapas Me Samjhota Karane Ka Bayan)"
  };
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
}

console.log(`Book 53 built successfully! Chapters: ${updatedChapters.length}, Hadiths: ${updatedHadiths.length}`);
