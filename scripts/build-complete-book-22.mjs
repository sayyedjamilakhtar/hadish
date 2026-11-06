// scripts/build-complete-book-22.mjs
import fs from 'fs';

const b22Path = 'data/bukhari/book-22.json';
const book22 = JSON.parse(fs.readFileSync(b22Path, 'utf8'));

// 1. Update book-level metadata
book22.hinglishTitle = 'Namaz Mein Bhool Chook (Sajda-e-Sahw) Ka Bayan';

// 2. Chapters data with Hinglish titles and intros
const chapterMap = {
  1: {
    titleHinglish: "Farz Namaz Ki Dusri Rakat Se Teesri Ke Liye Baghair Baithe Khade Ho Jaane Par Sajda-e-Sahw",
  },
  2: {
    titleHinglish: "Agar Koi Shakhs Bhool Kar Chaar Ki Jagah Paanch Rakat Padh Le",
  },
  3: {
    titleHinglish: "Agar Koi Shakhs Do Ya Teen Rakat Padh Kar Bhool Se Salaam Pher De To Sajda-e-Sahw Karna",
  },
  4: {
    titleHinglish: "Jisne Sajda-e-Sahw Ke Baad Tashahhud (Attahiyyat) Nahi Padha",
    introHinglish: `Aur Anas (رضي الله عنه) aur Hasan Basri (rahimahullah) ne sajda-e-sahw ke baad tashahhud nahi padha. Aur Qatada ne farmaya ke (sajda-e-sahw ke baad) tashahhud nahi padha jayega.`
  },
  5: {
    titleHinglish: "Sajda-e-Sahw Mein Jaate Aur Uthte Hue Takbeer Kehna",
  },
  6: {
    titleHinglish: "Jab Kisi Ko Shak Ho Ke Teen Rakat Padhi Hain Ya Chaar To Baithe Baithe Do Sajde Kare",
  },
  7: {
    titleHinglish: "Farz Aur Nafl Namazon Mein Bhool Jaane (Sahw) Ka Hukm",
    introHinglish: `Abdullah bin Abbas (رضي الله عنهما) ne Witr ki namaz mein bhool jaane par namaz ke baad do sajde (sajda-e-sahw) kiye.`
  },
  8: {
    titleHinglish: "Jab Namazi Se Baat Ki Jaye Aur Woh Haath Ke Ishaare Se Jawab De Aur Baat Sune",
  },
  9: {
    titleHinglish: "Namaz Ke Dauran Zaroorat Ke Waqt Sar Ya Haath Se Ishaara Karna",
    introHinglish: `Kuraib ne riwayat kiya ke Ummul Momineen Umme Salama (رضي الله عنها) ne Nabi Kareem (ﷺ) se isi tarah bayaan farmaya.`
  }
};

book22.chapters = book22.chapters.map(c => {
  const upd = chapterMap[c.num];
  if (upd) {
    if (upd.titleHinglish) c.titleHinglish = upd.titleHinglish;
    if (upd.introHinglish) c.introHinglish = upd.introHinglish;
  }
  return c;
});

// 3. Hadiths data
const updatedHadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abdullah bin Buhaina (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Buhaina (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne humein namaz padhayi aur do rakat ke baad (qaadah-e-oola mein) baithne ke bajaye seedhe khade ho gaye. Sahaba bhi Aapke sath khade ho gaye:</p>
<ul>
  <li><strong>Abdullah bin Buhaina (رضي الله عنه) ne farmaya:</strong> "Jab namaz khatam hone ka waqt aaya aur hum intezar kar rahe the ke Aap salaam pherenge, to Aap (ﷺ) ne salaam pherne se pehle baithe baithe takbeer kahi aur do sajde (Sajda-e-Sahw) kiye, phir uske baad salaam phera."</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) led us in prayer and stood upright after the second unit without sitting for the first Tashahhud. The congregation stood up along with him:</p>
<ul>
  <li><strong>Abdullah bin Buhaina (رضي الله عنه) recounted:</strong> "When he was about to complete the prayer and we were awaiting his final Taslim, he pronounced the Takbir while sitting, performed two prostrations of forgetfulness (Sajdah as-Sahw) before Taslim, and subsequently concluded with the Taslim."</li>
</ul>`,
    summaryMessage: 'Pehla qaadah bhool jaane par aakhir mein salaam se qabl do sajda-e-sahw karne se namaz ki kami poori ho jaati hai.',
    summaryMessageEnglish: 'Omitting the middle sitting inadvertently is rectified by performing two prostrations of forgetfulness prior to the final Taslim.'
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abdullah bin Buhaina (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Buhaina (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) Zuhr ki namaz mein do rakat ke baad darmiyan mein baithe baghair teesri rakat ke liye khade ho gaye:</p>
<ul>
  <li><strong>Ibn Buhaina (رضي الله عنه) ne farmaya:</strong> "Jab Aapne namaz poori farmayi to (salaam se pehle) do sajde kiye, phir namaz ka salaam phera."</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) stood up for the third unit in the Zuhr prayer without sitting in between for the Tashahhud:</p>
<ul>
  <li><strong>Ibn Buhaina (رضي الله عنه) reported:</strong> "Upon concluding the units of prayer, he offered two prostrations of forgetfulness, and then pronounced the final Taslim."</li>
</ul>`,
    summaryMessage: 'Bhool chook insani fitrat hai; Sajda-e-Sahw Allah ki taraf se namaz ko nuqs se paak karne ki azeem sahoolat hai.',
    summaryMessageEnglish: 'Forgetfulness is human nature; Sajdah as-Sahw is a divine concession that perfects deficient prayers without repeating them.'
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abdullah bin Mas'ood (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Mas'ud (رضي الله عنه):",
    hinglishText: `<p>Ek martaba Rasoolullah (ﷺ) ne Zuhr ki namaz mein (bhool kar) paanch (5) rakatein padha deen:</p>
<ul>
  <li><strong>Sahaba ne arz kiya:</strong> "Ya Rasoolullah! Kya namaz mein koi izafa ho gaya hai?"</li>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Kaisi baat hai?"</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Aapne paanch rakatein padhi hain."</li>
  <li><strong>Ibn Mas'ood (رضي الله عنه) ne farmaya:</strong> "Yeh sun kar Aap (ﷺ) ne apne dono paanv mode, qibla-rukh hue aur do sajde (Sajda-e-Sahw) kiye, phir salaam phera."</li>
</ul>`,
    englishText: `<p>Once the Messenger of Allah (ﷺ) inadvertently led five units in the Zuhr prayer:</p>
<ul>
  <li><strong>The companions inquired:</strong> "O Messenger of Allah! Has there been an addition to the prayer?"</li>
  <li><strong>The Messenger of Allah (ﷺ) asked:</strong> "What is that?"</li>
  <li><strong>They replied:</strong> "You have offered five rak'at."</li>
  <li><strong>Ibn Mas'ud (رضي الله عنه) stated:</strong> "Upon hearing this, he adjusted his feet, faced the Qibla, performed two prostrations of forgetfulness, and then pronounced the Taslim."</li>
</ul>`,
    summaryMessage: 'Agar namaz mein ghalti se rakat badh jaye to salaam ke baad khabar milne par qibla rukh hokar do sajde karne chahiye.',
    summaryMessageEnglish: 'Inadvertently adding an extra rak’ah to prayer is resolved by performing two prostrations facing the Qibla and concluding with Taslim.'
  },
  {
    id: 4,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne Asr ya Zuhr ki namaz mein do rakat padha kar salaam pher diya. Ek Sahabi Zul-Yadayn (رضي الله عنه) ne arz kiya:</p>
<ul>
  <li><strong>Zul-Yadayn ne poocha:</strong> "Ya Rasoolullah! Kya namaz kam kar di gayi hai ya Aap bhool gaye hain?"</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Na to namaz kam hui hai aur na main bhoola hoon."</li>
  <li><strong>Zul-Yadayn ne arz kiya:</strong> "Nahi Ya Rasoolullah! Aap zaroor bhool gaye hain."</li>
  <li><strong>Nabi Kareem (ﷺ) ne Sahaba se daryaft farmaya:</strong> "Kya Zul-Yadayn sach keh rahe hain?"</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Jee haan!"</li>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Chunanche Rasoolullah (ﷺ) ne baaqi do rakatein ada farmayi, phir salaam phera, phir do sajde (Sajda-e-Sahw) kiye."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) led the Zuhr or Asr prayer and concluded it after only two units. A companion named Dhul-Yadayn approached him:</p>
<ul>
  <li><strong>Dhul-Yadayn asked:</strong> "O Messenger of Allah! Has the prayer been shortened, or did you forget?"</li>
  <li><strong>The Prophet (ﷺ) replied:</strong> "Neither has it been shortened nor did I forget."</li>
  <li><strong>Dhul-Yadayn stated:</strong> "Nay, you certainly forgot, O Messenger of Allah!"</li>
  <li><strong>The Prophet (ﷺ) turned to the congregation:</strong> "Is Dhul-Yadayn speaking the truth?"</li>
  <li><strong>They replied:</strong> "Yes, O Messenger of Allah!"</li>
  <li><strong>Abu Huraira (رضي الله عنه) said:</strong> "Thereupon the Prophet (ﷺ) completed the remaining two units, made the Taslim, and then performed two prostrations of forgetfulness."</li>
</ul>`,
    summaryMessage: 'Agar imam do rakat par bhool se salaam pher de to guftagu ke bawajood wahi se namaz poori karke sajda-e-sahw karega.',
    summaryMessageEnglish: 'Ending a four-unit prayer prematurely after two units can be completed upon realization without restarting, sealed with Sajdah as-Sahw.'
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Zul-Yadayn ke waqiye ki doosri riwayat mein Abu Huraira (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) ne baaqi do rakatein padhayi, phir salaam phera. Phir Aapne baithe baithe takbeer kahi aur aam sajdon ki tarah ya usse taweel sajda kiya, phir sar uthaya aur takbeer kahi, phir takbeer keh kar doosra sajda kiya, phir sar uthaya aur takbeer kahi aur salaam phera."</li>
</ul>`,
    englishText: `<p>In another narration detailing the incident of Dhul-Yadayn, Abu Huraira (رضي الله عنه) described:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) said:</strong> "The Prophet (ﷺ) offered the remaining two units and said Taslim. Then he uttered Takbir and prostrated like his ordinary prostrations or longer, raised his head saying Takbir, prostrated again with Takbir, and then raised his head with Takbir and said Taslim."</li>
</ul>`,
    summaryMessage: 'Sajda-e-sahw mein har sajde mein jaate aur uthte waqt takbeer kehna sunnat hai.',
    summaryMessageEnglish: 'Uttering the Takbir when entering and rising from each of the two prostrations of forgetfulness is confirmed Sunnah.'
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضي الله عنه) ne farmaya ke Rasoolullah (ﷺ) ne Zuhr ya Asr ki do rakat padha kar salaam phera, phir masjid ke samne ek lakdi par sahara lekar narazi ke aalam mein khade ho gaye:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Abu Bakr aur Umar (رضي الله عنهما) bhi jamat mein the magar unki heebat se koi bol na saka. Zul-Yadayn aage badhe aur poocha, to Nabi (ﷺ) ne tasdeeq ke baad baaqi namaz poori karwayi aur do sajde kiye."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) recounted the tense atmosphere when the Prophet (ﷺ) reclined against a wooden post in the Mosque after two units:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) stated:</strong> "Abu Bakr and Umar were present but held back out of reverence. Dhul-Yadayn stepped forward and inquired; upon confirming with the Sahabah, the Prophet (ﷺ) resumed, completed the prayer, and performed two prostrations."</li>
</ul>`,
    summaryMessage: 'Namaz ke maamlaat mein adab ke dayere mein rehte hue haq baat poochna aur wazahat maangna jaayez hai.',
    summaryMessageEnglish: 'Respectfully questioning an apparent anomaly in religious rites to seek clarity is virtuous and commended in Islam.'
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضي الله عنه) ne Zul-Yadayn ke waqiye ke aakhri hisse ki wazahat ki:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) ne chhooti hui do rakatein ada farmayi, salaam phera, phir do sajde kiye aur phir salaam phera."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) clarified the concluding procedure of the corrective prayer:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) affirmed:</strong> "The Messenger of Allah (ﷺ) completed the missing two units, said the Taslim, then offered the two prostrations of forgetfulness, and concluded with Taslim."</li>
</ul>`,
    summaryMessage: 'Sajda-e-sahw ke zariye chhooti hui rakaton ki takmeel ka yeh tareeqa sharai sanad ban gaya.',
    summaryMessageEnglish: 'This historic event codified the eternal Islamic jurisprudence regarding premature conclusion of congregational prayer.'
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin Buhaina Al-Asdi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Buhaina Al-Asdi (رضي الله عنه):",
    hinglishText: `<p>Ibn Buhaina (رضي الله عنه) ne Zuhr ki namaz mein pehle tashahhud ke chhootne ka waqiya bayaan kiya:</p>
<ul>
  <li><strong>Ibn Buhaina (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) Zuhr ki namaz mein do rakat ke baad jahan baithna tha wahan baithne ke bajaye khade ho gaye. Jab namaz mukammal hui to salaam se pehle baithe baithe takbeer ke sath do sajde kiye, phir salaam phera."</li>
</ul>`,
    englishText: `<p>Abdullah bin Buhaina (رضي الله عنه) recounted the inadvertent omission of the initial Tashahhud:</p>
<ul>
  <li><strong>Ibn Buhaina (رضي الله عنه) said:</strong> "The Messenger of Allah (ﷺ) stood up in Zuhr when he was expected to sit after the second unit. When the prayer was completed, he uttered Takbir while sitting, performed two prostrations before Taslim, and then made the final Taslim."</li>
</ul>`,
    summaryMessage: 'Wajib chhoot jaane par namaz ko todne ki zaroorat nahi hoti balki aakhir mein sajda-e-sahw kafi hota hai.',
    summaryMessageEnglish: 'Omitting an obligatory duty (such as the first Tashahhud) does not necessitate repeating the prayer; Sajdah as-Sahw suffices.'
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abu Huraira (رضI الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne shaitan ki chaalon aur namaz mein bhool chook ke ilaj ke baare mein farmaya:</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Azaan aur iqamat ke waqt shaitan bhaagta hai, phir wapas aakar namazi ke dil mein waswase daalta hai yahan tak ke usey yeh yaad nahi rehta ke usne kitni rakatein padhi hain. Isliye jab tum mein se kisi ko yeh maamla pesh aaye to usey chahiye ke (namaz ke aakhir mein) baithe baithe do sajde (Sajda-e-Sahw) kare."</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) prescribed the spiritual remedy when Satan confuses the count of prayer units:</p>
<ul>
  <li><strong>The Messenger of Allah (ﷺ) said:</strong> "Satan flees at the Adhan and Iqama, but returns to cast doubts until a person forgets how many units he has prayed. If this happens to anyone among you, let him perform two prostrations of forgetfulness while sitting."</li>
</ul>`,
    summaryMessage: 'Rakat ki taadad mein shak hone par ya bhool jaane par aakhir mein do sajde karna shaitan ki zillat ka sabab hai.',
    summaryMessageEnglish: 'Performing two prostrations when uncertain of unit counts rectifies the deficiency and humiliates Satan.'
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne namaz mein shak padne par asaan hal bataya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Jab tum mein se koi shakhs namaz ke liye khada hota hai to shaitan aakar usey shak mein daal deta hai yahan tak ke usey yaad nahi rehta ke usne kitni rakatein padhi hain. Agar tum mein se kisi ke sath aisa ho to usey chahiye ke baithe baithe do sajde (Sajda-e-Sahw) kare."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) instructed believers on resolving doubt regarding unit numbers:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "When one of you stands for prayer, Satan sows doubt until he does not recall how many rak'at he has prayed. When any of you experiences this, let him perform two prostrations while sitting."</li>
</ul>`,
    summaryMessage: 'Shak ko yaqeen par mabni karke (kam adad par aitbaar karke) baaqi namaz poori karein aur aakhir mein sajda-e-sahw karein.',
    summaryMessageEnglish: 'Building upon certainty (the lesser number) and completing the prayer followed by two prostrations removes doubt.'
  },
  {
    id: 11,
    narrator: "Riwayat hai: Kuraib (rahimahullah) se:",
    narratorEnglish: "Narrated: Kuraib (rahimahullah):",
    hinglishText: `<p>Kuraib ne bayaan kiya ke mujhe Ibn Abbas, Miswar bin Makhrama aur Abdur Rahman bin Azhar (رضي الله عنهم) ne Ummul Momineen Aisha (رضي الله عنها) ke paas bheja taake Asr ke baad do rakat ke baare mein daryaft karoon:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ne farmaya:</strong> "Yeh baat Umme Salama (رضي الله عنها) se daryaft karo."</li>
  <li><strong>Maine Umme Salama (رضي الله عنها) se poocha to unhone farmaya:</strong> "Maine Rasoolullah (ﷺ) ko Asr ke baad do rakat padhne se mana farmate suna tha, phir maine dekha ke Aapne mere ghar mein Asr ke baad do rakat padhi. Maine apni laundi ko bheja ke Aapke pehlu mein khadi hokar kahe ke Umme Salama poochti hain ke aap to isse mana farmate the, phir khud kyun padh rahe hain? Aur agar Aap haath se ishaara karein to peeche hat jana. Rasoolullah (ﷺ) ne haath se ishaara farmaya to woh ruk gayi. Namaz ke baad Aap (ﷺ) ne farmaya: 'Ae Abu Umayya ki beti! Tumne Asr ke baad do rakat ke baare mein poocha hai; asal mein Banu Abdul Qais ke wafd ne mujhe Zuhr ke baad ki do rakat sunnat se mashghool kar diya tha, isliye yeh wohi do rakatein hain jo maine ab qaza ki hain.'"</li>
</ul>`,
    englishText: `<p>Kuraib reported being dispatched by Ibn Abbas, Al-Miswar bin Makhrama, and Abdur Rahman bin Azhar to question Aisha (رضي الله عنها) regarding two voluntary units after Asr:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) redirected:</strong> "Ask Umm Salama concerning this matter."</li>
  <li><strong>Umm Salama (رضي الله عنها) explained:</strong> "I heard the Prophet (ﷺ) forbidding prayer after Asr, yet I witnessed him pray two units after Asr in my apartment. I sent my maid to stand by him and inquire: 'Umm Salama asks why you are praying these, having previously forbidden them? If he signals with his hand, step back.' The Prophet (ﷺ) signaled with his hand, so she waited. Upon concluding, he said: 'O daughter of Abu Umayya, you asked about the two units after Asr: the delegation of Banu Abdul Qays distracted me from the two Sunnah units following Zuhr, so these are those two units which I have just made up.'"</li>
</ul>`,
    summaryMessage: 'Chhoot jaane wali sunnaton ki qaza karna jaayez hai, aur namaz ke dauran haath se ishaara karna durust hai.',
    summaryMessageEnglish: 'Making up missed regular Sunnah prayers is validated, and gesturing by hand during prayer is fully permissible.'
  },
  {
    id: 12,
    narrator: "Riwayat hai: Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sahl bin Sa'd As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Sahl bin Sa'd (رضي الله عنه) ne namaz mein ishaara karne ke mutalliq farmaya:</p>
<ul>
  <li><strong>Sahl ne farmaya:</strong> "Quba ke waqiye mein jab logon ne taaliyan bajayi to Abu Bakr (رضي الله عنه) ne mud kar Rasoolullah (ﷺ) ko dekha. Nabi Kareem (ﷺ) ne haath se ishaara farmaya ke apni jagah qayam raho."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) cited the Prophet's physical hand gesture during prayer:</p>
<ul>
  <li><strong>Sahl reported:</strong> "In the incident at Quba, when clapping escalated, Abu Bakr turned and saw the Prophet (ﷺ). The Prophet (ﷺ) signaled with his hand commanding him: 'Stay in your position.'"</li>
</ul>`,
    summaryMessage: 'Namaz ke dauran zaroorat ke tehat haath se ishaara karna bila karahat jaayez hai.',
    summaryMessageEnglish: 'Signaling with the hand for an urgent need during prayer is permissible and does not disrupt prayer validity.'
  },
  {
    id: 13,
    narrator: "Riwayat hai: Asma bint Abi Bakr (رضي الله عنها) se:",
    narratorEnglish: "Narrated: Asma bint Abi Bakr (رضي الله عنها):",
    hinglishText: `<p>Sooraj grahan (kusoof) ke din Asma (رضي الله عنها) ne riwayat kiya:</p>
<ul>
  <li><strong>Asma (رضي الله عنها) ne farmaya:</strong> "Main Aisha (رضي الله عنها) ke paas aayi to dekha ke woh namaz mein khadi hain aur doosre log bhi namaz padh rahe hain. Maine poocha: 'Logon ko kya hua hai?' Unhone apne sar ke ishaare se aasmaan ki taraf ishara kiya. Maine poocha: 'Kya koi nishaani (grahan) hai?' Unhone sar hila kar ishaara kiya: 'Haan!'"</li>
</ul>`,
    englishText: `<p>On the day of the solar eclipse, Asma bint Abi Bakr (رضي الله عنها) reported:</p>
<ul>
  <li><strong>Asma (رضي الله عنها) said:</strong> "I came to Aisha and found her standing in prayer while other people were also praying. I asked: 'What has happened to the people?' She gestured with her head toward the sky. I asked: 'Is it a celestial sign (eclipse)?' She nodded her head indicating: 'Yes.'"</li>
</ul>`,
    summaryMessage: 'Namaz ke dauran sar ke ishaare se haan ya na ka jawab dena sunnat se saabit hai.',
    summaryMessageEnglish: 'Nodding the head to convey an affirmative or negative response during prayer is authenticated in the Sunnah.'
  },
  {
    id: 14,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated: Mother of the Believers Aisha (رضي الله عنها):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne maraz-ul-wafaat mein apne ghar mein baith kar namaz padhai:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ne farmaya:</strong> "Rasoolullah (ﷺ) ne apni beemari mein baith kar namaz padhai jabke kuch log khade hokar Aapki iqtada kar rahe the. Nabi Kareem (ﷺ) ne unhein haath ke ishaare se baithne ka hukm diya. Namaz se faarigh hokar farmaya: 'Innama ju'ilal-imamu liyu'tamma bihi (Imam isliye banaya gaya hai taake uski pairwi ki jaye; jab woh ruku kare to ruku karo, aur jab woh sar uthaye to sar uthao).'"</li>
</ul>`,
    englishText: `<p>During his mortal illness, the Messenger of Allah (ﷺ) led prayer in his home sitting down:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) narrated:</strong> "The Messenger of Allah (ﷺ) led prayer while sitting, and some people behind him were standing. He gestured to them with his hand to sit down. Upon concluding the prayer, he said: 'The Imam is appointed only to be followed; so bow when he bows, and raise your head when he raises his head.'"</li>
</ul>`,
    summaryMessage: 'Imam ki itteba laazmi hai aur zaroorat ke waqt imam namaz ke dauran ishaare se muqtadiyon ko hidayat de sakta hai.',
    summaryMessageEnglish: 'Obedience to the Imam is essential, and an Imam may issue necessary guidance through gestures during prayer.'
  }
];

const hadithMap = new Map();
updatedHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book22.hadiths = book22.hadiths.map(h => {
  const upd = hadithMap.get(h.id);
  if (upd) {
    updatedCount++;
    return {
      ...h,
      narrator: upd.narrator,
      narratorEnglish: upd.narratorEnglish,
      hinglishText: upd.hinglishText,
      englishText: upd.englishText,
      summaryMessage: upd.summaryMessage,
      summaryMessageEnglish: upd.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(b22Path, JSON.stringify(book22, null, 2), 'utf8');

console.log(`Successfully updated Book 22:`);
console.log(`- Updated ${updatedCount} of ${book22.hadiths.length} hadiths.`);
console.log(`- Updated ${book22.chapters.length} chapters.`);

