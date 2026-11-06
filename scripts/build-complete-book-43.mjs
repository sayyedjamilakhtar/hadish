// scripts/build-complete-book-43.mjs
// Book 43: Loans, Payment of Loans, Freezing of Property, Bankruptcy (كتاب الاستقراض)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-43.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book43Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Ek ghazwa ke safar me main Rasoolullah (ﷺ) ke sath tha. Mera oont thak kar piche reh gaya tha, to Aap (ﷺ) ne daryaft farmaya:</p>
<ul>
  <li><strong>Oont ki farokht:</strong> "Aap (ﷺ) ne pucha: 'Tumhare oont ko kya hua? Kya tum ise bechoge?' Maine arz kiya: 'Haan.' Chunanche maine Madinah pohnchne tak uspar sawari ki shart ke sath use farokht kar diya. Jab hum Madinah pohnche to subah main oont lekar hazir hua, Aap (ﷺ) ne mujhe uski poori qeemat ada farmai aur oont bhi wapas tohfe me de diya."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) narrated: "While accompanying the Prophet (ﷺ) in an expedition, my camel lagged behind due to exhaustion. The Prophet approached and inquired:"</p>
<ul>
  <li><strong>Selling on credit:</strong> "'What ails your mount? Will you sell it?' I replied affirmatively and sold it to him on credit, stipulating riding rights until reaching Medina. When morning arrived in Medina, I delivered the camel; the Prophet paid its full price and restored the camel to me as a gift."</li>
</ul>`,
    summaryMessage: "Udhari par cheez khareedna aur waqt par adaigi ke sath izafi husn-e-sulook karna sunnat-e-Nabawi hai.",
    summaryMessageEnglish: "Purchasing on credit and discharging the balance punctually with added graciousness exemplifies Prophetic commercial nobility."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Sulaiman bin Mihran Al-A'mash (رحمه الله) se, Ibrahim An-Nakha'i (رحمه الله) se, Aswad bin Yazid (رحمه الله) se, Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ke zati gharelu halaat aur udhari ke silsile me:</p>
<ul>
  <li><strong>Rahn (Girvi) rakhna:</strong> "Rasoolullah (ﷺ) ne ek Yahoodi se ek tay shuda muddat tak ke liye udhaar galla (anaaj) khareeda aur apni lohe ki zirah (dhal/armor) uske paas bator-e-girvi (mortgage/rahn) rakhwa di."</li>
</ul>`,
    englishText: `<p>Al-A'mash related through Ibrahim from Al-Aswad that Ummul Momineen 'Aisha (رضي الله عنها) reported:</p>
<ul>
  <li><strong>Collateral for credit (Rahn):</strong> "The Prophet (ﷺ) purchased grain on credit from a Jewish merchant for a specified term, pledging his personal iron armor as mortgage collateral."</li>
</ul>`,
    summaryMessage: "Ghair-muslim se zaroorat ke waqt udhaar khareedna aur bator-e-zamanat koi cheez girvi rakhna shariat me jaiz hai.",
    summaryMessageEnglish: "Borrowing or purchasing necessities on credit from non-Muslim merchants and providing collateral security is legally sanctioned."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne qarz lene wale ki niyat ke anjam par irshad farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo shakhs logon ka maal (qarz ke taur par) ada karne ki niyat se leta hai, to Allah Ta'ala uski taraf se use ada farma deta hai (asbaab paida farma deta hai); aur jo shakhs use zaya karne (haddapne aur na dene) ki niyat se leta hai, to Allah Ta'ala use barbad kar deta hai!"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) stated regarding intention in borrowing:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Whoever takes people's wealth (as a loan) with the sincere intention of repaying it, Allah will facilitate repayment on his behalf; but whoever takes it intending to destroy it (by defaulting), Allah will destroy him!"</li>
</ul>`,
    summaryMessage: "Qarz lete waqt dil me wapsi ki sachhi niyat ho to Allah madad farmata hai; dhoke aur bad-niyati se zillat aur tabahi aati hai.",
    summaryMessageEnglish: "Sincere intention to discharge debts attracts miraculous divine enablement, whereas malicious intent to default yields ruin."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Abu Dhar Al-Ghifari (رضي الله عنه) se:",
    hinglishText: `<p>Main Nabi Kareem (ﷺ) ke sath tha. Aap (ﷺ) ne Uhud pahad ki taraf dekha aur farmaya:</p>
<ul>
  <li><strong>Uhud pahad barabar sona:</strong> "Mujhe yeh pasand nahi ke mere paas yeh Uhud pahad sonay ka ban jaye aur mere paas teen din se zyada usme se ek dinaar bhi bacha rahe; siwaye us dinaar ke jise main qarz chukane ke liye mehfooz rakhun! Baaqi main sab Allah ke bandon me yahan wahan taqseem kar doon."</li>
  <li><strong>Dunya aur Aakhirat:</strong> "Aap (ﷺ) ne mazeed farmaya: Dunya me zyada maal wale qayamat ke din ajar me kam honge, siwaye unke jo dono haathon se khair me kharch karein aur aise log thode hain."</li>
</ul>`,
    englishText: `<p>Abu Dhar (رضي الله عنه) reported: While walking with the Prophet (ﷺ), he looked upon Mount Uhud and declared:</p>
<ul>
  <li><strong>Mount Uhud transformed to gold:</strong> "It would not please me to possess gold equivalent to Mount Uhud if a single dinar of it remained with me beyond three nights, except whatever dinar I would reserve for paying off debts; the remainder I would disperse broadly in Allah's cause."</li>
  <li><strong>True spiritual wealth:</strong> "He added: Those possessing extensive wealth in this world will be sparse in eternal reward on Judgment Day, except for those who spend lavishly in righteousness, and they are few indeed."</li>
</ul>`,
    summaryMessage: "Qarz ki adaigi aisi ahem cheez hai ke Nabi (ﷺ) ne sadqe ke muqable me bhi sabse pehle qarz ki raqam bachane ko tarjeeh di.",
    summaryMessageEnglish: "Clearing liabilities takes absolute precedence; the Prophet prioritized debt reserves even over broad charitable disbursements."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne farman farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Agar mere paas Uhud pahad ke barabar bhi sona ho, to mujhe yeh baat hargiz khush nahi karegi ke teen din guzar jayein aur mere paas usme se kuch bacha rahe, siwaye us qadar raqam ke jo main qarz ki adaigi ke liye alag rakhun."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Were I to possess gold equivalent to the mountain of Uhud, it would not gladden me that any part of it remained in my possession beyond three days, save an amount I would set aside for discharging debts."</li>
</ul>`,
    summaryMessage: "Qarz ko fauran chukana aur dunya ke maal ko jama karne se bachna deen-e-Islam ki aala tareen taleem hai.",
    summaryMessageEnglish: "Settling debts promptly and abstaining from hoarding wealth represents supreme Islamic economic piety."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ek shakhs ne Rasoolullah (ﷺ) se bade sakht aur gustakhana andaz me apna qarz talab kiya, yahan tak ke Sahaba-e-Karam ne use pakadna chaha:</p>
<ul>
  <li><strong>Haqdaar ka haq:</strong> "Nabi Kareem (ﷺ) ne farmaya: 'Ise chhod do! Kyunki jiska haq hota hai use bolne ka haq hai. Ek oont khareed kar ise de do.' Sahaba ne arz kiya: 'Hamein us umr ka oont nahi mila, balke usse behtar aur qeemti oont mila hai.' Aap (ﷺ) ne farmaya: 'Wahi behtar oont khareed kar ise de do; kyunki tum me sabse behtareen shakhs wo hai jo qarz ki adaigi sabse achhe tareeqe se kare!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported: A man demanded repayment of debt from Allah's Messenger (ﷺ) so abrasively that the companions intended to reprimand him:</p>
<ul>
  <li><strong>Honoring the creditor's claim:</strong> "The Prophet (ﷺ) instructed: 'Leave him alone, for the one who has a rightful claim possesses the right to speak. Purchase a camel and deliver it to him.' When told that only an older, more valuable camel could be found, he ruled: 'Purchase it and give it to him, for verily the best among you are those who settle their debts most handsomely!'"</li>
</ul>`,
    summaryMessage: "Qarz-khwah ke sakht bol par bardasht karna aur qarz me behtar cheez wapas karna azeem akhlaq aur sunnat hai.",
    summaryMessageEnglish: "Patience toward an demanding creditor and repaying debts with superior value reflects sublime Prophetic character."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Hudhaifah bin Al-Yaman (رضي الله عنه) se:",
    hinglishText: `<p>Maine Nabi Kareem (ﷺ) ko farmate hue suna ke pichli ummaton ke ek maaldaar tajir ki wafat ke baad usse pucha gaya ke tune dunya me kya amal kiya?</p>
<ul>
  <li><strong>Maaf karne wale tajir ki bakhshish:</strong> "Usne arz kiya: 'Main dunya me tijarat karta tha, maaldaar maqrooz ko mohlat deta tha aur ghareeb-o-tangsast maqrooz ka qarz maaf kar diya karta tha.' Is par Allah Ta'ala ne farmaya: 'Main tujhse zyada jood-o-karam ka haqdaar hoon; Main tere gunahon ko maaf karta hoon!' Chunanche uski maghfirat farma di gayi."</li>
</ul>`,
    englishText: `<p>Hudhaifah bin Al-Yaman (رضي الله عنه) narrated that he heard the Prophet (ﷺ) relate the accounting of a deceased merchant before Allah:</p>
<ul>
  <li><strong>Divine mercy for a forgiving creditor:</strong> "The man was asked: 'What deed did you perform?' He replied: 'I engaged in commerce; I granted generous extensions to affluent debtors and wrote off debts for destitute debtors.' Whereupon Almighty Allah proclaimed: 'I am more entitled to magnanimity than you; I have pardoned you!' And he was forgiven."</li>
</ul>`,
    summaryMessage: "Tangsast maqrooz ko mohlat dena ya uska qarz maaf kar dena qayamat ke din Allah ki rehmat aur bakhshish ka zamin banta hai.",
    summaryMessageEnglish: "Granting leniency to insolvent debtors or waiving their dues guarantees immense divine forgiveness on the Day of Judgment."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ek shakhs ne Nabi Kareem (ﷺ) se apne oont ka mutalba kiya jo Aapke zimme tha:</p>
<ul>
  <li><strong>Husn-e-Qaza:</strong> "Aap (ﷺ) ne Sahaba ko oont dene ka hukm diya. Sahaba ne arz kiya ke hamare paas usse badi umr ka hi behtar oont hai. Maqrooz ne jab wo oont liya to khush ho kar bola: 'Aapne mera haq poora poora aur behtar ada kiya, Allah aapko iska poora ajar de!' Rasoolullah (ﷺ) ne farmaya: 'Ise de do, kyunki logon me sabse behtar wo hai jo qarz ki adaigi sabse umdah andaz me kare.'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) narrated: A man approached the Prophet (ﷺ) demanding a camel owed to him:</p>
<ul>
  <li><strong>Noble repayment:</strong> "The Prophet instructed his companions to provide a camel. They reported that only a superior, older camel was available. The creditor received it joyfully, praying: 'You have rewarded me fully and generously; may Allah reward you abundantly!' The Prophet (ﷺ) remarked: 'Give it to him, for indeed the best of men is the one who repays debts most beautifully.'"</li>
</ul>`,
    summaryMessage: "Qarz ki adaigi me kushaada-dili ikhtiyar karna aur maaldaar ki taraf se dua lena muashrati khushgawari ka sabab hai.",
    summaryMessageEnglish: "Magnanimity in discharging liabilities and evoking prayers from creditors reinforces mutual trust and social goodwill."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) par kisi shakhs ka ek khaas umr ka oont baaqi tha:</p>
<ul>
  <li><strong>Behtar adaigi:</strong> "Jab usne talab kiya to Aap (ﷺ) ne Sahaba se farmaya ke ise oont de do. Unhe ek saal bada oont mila to farmaya: 'Wahi ise de do; kyunki tum me behtareen wo hai jo qarz ki adaigi me sabse behtar aur meharban ho.'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported:</p>
<ul>
  <li><strong>The finest among people:</strong> "The Prophet (ﷺ) owed a camel of a specific maturity. When the owner demanded it, the companions found only a camel one year older. The Prophet ordered: 'Give it to him; for the finest among you are those who repay debts in the most generous manner.'"</li>
</ul>`,
    summaryMessage: "Bila kisi tay shuda shart ke qarz se behtar cheez wapas karna ehsan aur aala kirdar hai.",
    summaryMessageEnglish: "Voluntarily returning better than what was borrowed without prior stipulation reflects exceptional righteousness."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Main Masjid-e-Nabawi me Rasoolullah (ﷺ) ki khidmat me hazir hua:</p>
<ul>
  <li><strong>Namaz aur izafi adaigi:</strong> "Nabi Kareem (ﷺ) ne farmaya: 'Pehle do rakat tahiyyat-ul-masjid padho.' Phir Aap (ﷺ) ne mera qarz (oont ki qeemat) chukaya aur mujhe tay shuda raqam se kuch zyada (inaam) ata farmaya."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Settlement with an added gift:</strong> "I approached the Prophet (ﷺ) while he was in the Mosque. After instructing me to pray two units of prayer, he discharged the debt he owed me and added a surplus gift above the agreed amount."</li>
</ul>`,
    summaryMessage: "Qarz ada karte waqt apni taraf se kuch izafa kar ke dena sunnat hai, bashart-e-ke yeh shart ke tehat sood na ho.",
    summaryMessageEnglish: "Bestowing an unsolicited bonus upon settling a debt is Sunnah, provided it was never contracted as usurious increase."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Ghazwa-e-Uhud me mere walid (Hazrat Abdullah) shaheed hue aur unpar qarz tha. Qarz-khwah sakhti se mutalba kar rahe the:</p>
<ul>
  <li><strong>Nabi (ﷺ) ki sifarish aur barkat:</strong> "Maine Rasoolullah (ﷺ) se arz kiya to Aap (ﷺ) ne qarz-khwahon se sifarish ki ke mere baagh ke phal le lein aur baaqi qarz maaf karein, magar unhone inkar kiya. Chunanche Aap (ﷺ) ne farmaya: 'Subah main tumhare baagh aaunga.' Agli subah Aap (ﷺ) tashreef laye, khajoor ke darakhton ke darmiyan phire aur barkat ki dua farmai. Phir maine khajoorein todi to saare qarze poore ada ho gaye aur bohot si khajoorein hamare liye bach gayeen!"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) narrated: "My father was martyred at Uhud leaving substantial debts. The creditors pressed their claims relentlessly:"</p>
<ul>
  <li><strong>Prophetic intercession and miracle:</strong> "I appealed to Allah's Messenger (ﷺ), who requested the creditors to accept my orchard's seasonal yield and waive the rest, but they refused. The Prophet then promised to visit the following morning. He arrived at dawn, walked amidst the date palms invoking divine blessings, and instructed me to harvest. I picked the crop and satisfied every single debt, leaving a vast surplus intact!"</li>
</ul>`,
    summaryMessage: "Rasoolullah (ﷺ) ke qadamon ki barkat aur dua se thode maal me be-panah barkat paida ho jati hai.",
    summaryMessageEnglish: "Prophetic blessing multiplied limited produce exponentially, satisfying crippling debts while preserving family livelihood."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Mere walid ke zimme ek Yahoodi ke tees (30) wasaq khajoor ka qarz tha. Maine use mohlat dene ko kaha to usne inkar kiya:</p>
<ul>
  <li><strong>Barkat ka mojaza:</strong> "Rasoolullah (ﷺ) ne us Yahoodi se sifarish ki magar usne inkar kiya. Tab Aap (ﷺ) baagh me dakhil hue aur drakhton ke gird chakkal lagaya aur mujhse farmaya: 'Khajoorein todo aur iska haq ada karo.' Maine uske jane ke baad us Yahoodi ko pure 30 wasaq khajoor ada kar di, aur satrah (17) wasaq khajoor hamare paas bachi reh gayi! Jab maine Hazrat Umar ko bataya to unhone farmaya: 'Jab Rasoolullah (ﷺ) ne baagh me qadam rakha tha to mujhe yaqeen tha ke Allah isme barkat daal dega!'"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported: My father owed a Jewish creditor thirty Wasqs of dates, and he refused extension:</p>
<ul>
  <li><strong>Miraculous abundance:</strong> "The Prophet (ﷺ) interceded with the creditor, who remained obstinate. The Prophet then strolled through the date grove invoking barakah, commanding me to harvest. I weighed out thirty Wasqs to the creditor, and seventeen full Wasqs remained surplus for my family! When I informed 'Umar, he exclaimed: 'The moment Allah's Messenger walked through your garden, I knew with certainty that Allah would bless it!'"</li>
</ul>`,
    summaryMessage: "Nabi Kareem (ﷺ) ki barkat se ghareeb Sahabi ka qarz bhi utar gaya aur ahal-o-ayaal ke liye kifayat bhi ho gayi.",
    summaryMessageEnglish: "The Prophet's miraculous intervention dissolved heavy debts and secured enduring abundance for the martyr's orphaned family."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) aksar namaz ke aakhir me dua farmaya karte the:</p>
<ul>
  <li><strong>Qarz se panah ki dua:</strong> "Aap (ﷺ) dua karte: 'Allahumma inni a'oodhu bika minal-ma'thami wal-maghram' (Aye Allah! Main gunah aur qarz ke bojh se Teri panah chahta hoon). Kisi ne arz kiya: 'Ya Rasoolullah! Aap qarz se itni zyada panah kyun mangte hain?' Aap (ﷺ) ne farmaya: 'Insaan jab maqrooz hota hai to baat karta hai to jhooth bolta hai, aur wada karta hai to khilaf-warzi karta hai!'"</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) narrated that Allah's Messenger (ﷺ) frequently supplicated during prayer:</p>
<ul>
  <li><strong>Seeking refuge from debt:</strong> "He prayed: 'O Allah, I seek refuge with You from all sin and from the burden of debt.' A companion asked: 'O Messenger of Allah, how frequently you seek refuge from debt!' He replied: 'When a man is burdened with debt, he speaks and lies, and makes promises and breaks them!'"</li>
</ul>`,
    summaryMessage: "Qarz insaan ke ikhlaq aur sachhai ko tabah kar deta hai; isliye bila-shadeed majboori ke qarz se bachna chahiye.",
    summaryMessageEnglish: "Debt imperils personal integrity, driving debtors into falsehood and broken pledges; avoiding debt safeguards morality."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne mayyat ke warasat aur qarzon ke silsile me farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo shakhs maal chhod kar faut ho wo uske warison ka haq hai, aur jo shakhs be-sahara aulaad ya qarz chhod kar jaye to uski dekhbhaal aur kafalat hamare (riyasat ke) zimme hai!"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) declared:</p>
<ul>
  <li><strong>State welfare and inheritance:</strong> "Whoever leaves wealth upon death, it belongs rightfully to his inheritors; but whoever leaves dependent offspring or unpaid debts, their custody and clearance are upon our responsibility (the state treasury)!"</li>
</ul>`,
    summaryMessage: "Islami riyasat har maqrooz aur kamzor ahal-o-ayaal ki kafeel hoti hai jabki maaldaari me warison ka haq qayam rehta hai.",
    summaryMessageEnglish: "An Islamic state guarantees welfare for impoverished orphans and settles citizens' unpaid debts while securing private inheritance rights."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne momineen ke sath apne azeem ta'alluq aur kafalat ka ailaan farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Main dunya aur aakhirat me tamam momineen ki jaano se bhi zyada unka haqdaar hoon. Pas jo koi musalman mar jaye aur qarz chhod jaye to uski adaigi mere zimme hai, aur jo maal chhod jaye wo uske rishtedar warison ka hai."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) proclaimed:</p>
<ul>
  <li><strong>The Prophet's guardianship:</strong> "I am closer to the believers than their own selves in this life and the Hereafter. Whosoever among the Muslims dies leaving behind debts, their clearance rests upon me; and whosoever leaves wealth, it belongs to his lawful inheritors."</li>
</ul>`,
    summaryMessage: "Nabi Kareem (ﷺ) ki shafqat-o-rehmat tamam momineen par unki apni jaano se bhi badh kar hai.",
    summaryMessageEnglish: "Prophetic guardianship embraces every believer with mercy superior to self-regard, relieving burdens and securing rights."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne maaldaar shakhs ke taal-matol karne par farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Maaldaar (taaqat rakhne wale) shakhs ka qarz ki adaigi me taal-matol karna sakht zulm hai."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that Allah's Messenger (ﷺ) stated:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Procrastination in repaying debts by a solvent (wealthy) person is an act of injustice."</li>
</ul>`,
    summaryMessage: "Gunjaish hone ke bawajood qarz dabaye rakhna aur bahane banana shariat me zulm aur gunah hai.",
    summaryMessageEnglish: "Delaying debt settlement while having the financial capacity constitutes unlawful oppression under divine law."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ek shakhs ne aakar Rasoolullah (ﷺ) se qarz mangte hue sakht zuban istemaal ki to Sahaba ne use rokna chaha:</p>
<ul>
  <li><strong>Adal ka pehlu:</strong> "Rasoolullah (ﷺ) ne farmaya: 'Ise chhod do, kyunki jiska haq baaqi ho use bolne ka haq hasil hai.'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported:</p>
<ul>
  <li><strong>The creditor's voice:</strong> "When a creditor demanded his loan from the Prophet (ﷺ) using rough terms, the companions were incensed, but the Prophet (ﷺ) checked them: 'Leave him, for indeed the owner of a rightful claim is entitled to speak.'"</li>
</ul>`,
    summaryMessage: "Haqdaar ki sakht guftagu par gussa nahi hona chahiye balke sharafat se uska haq ada karna chahiye.",
    summaryMessageEnglish: "Patience toward the bluntness of claimants is essential in judicial and financial interactions."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Diwala nikalne (bankruptcy) ke silsile me Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo shakhs diwaliya (kangal) ho jane wale aadmi ke paas apna aen wahi maal (asasa/goods) pa le jo usne becha tha aur qeemat nahi mili thi, to wo doosre tamam qarz-khwahon ke muqable me us maal ko wapas lene ka zyada haqdaar hai."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that Allah's Messenger (ﷺ) said regarding insolvency (Taflees):</p>
<ul>
  <li><strong>The original seller's precedence:</strong> "If a seller identifies his exact goods intact with an insolvent debtor whose payments have failed, he has superior right to reclaim those specific goods above all other general creditors."</li>
</ul>`,
    summaryMessage: "Agar diwaliya shakhs ke paas bechi gayi cheez jaisi ki taisi maujood ho to bechne wala use wapas le sakta hai.",
    summaryMessageEnglish: "In bankruptcy proceedings, a vendor who discovers his identical sold assets intact holds priority of repossession over general unsecured claimants."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Mudabbar ghulam (jise mout ke baad azaad karne ka wada kiya gaya tha) aur qarz ka masla:</p>
<ul>
  <li><strong>Diwale me ghulam ki farokht:</strong> "Ek Ansari shakhs ne apne ghulam ko mudabbar banaya, halanki uske paas is ghulam ke siwaye koi maal na tha aur uspar qarz tha. Nabi Kareem (ﷺ) ne farmaya: 'Ise mujhse kaun khareedega?' Nuaim bin Abdullah (رضي الله عنه) ne use aath sau (800) dirham me khareed liya, aur Nabi (ﷺ) ne wo raqam us maalik ko dekar farmaya ke pehle apna qarz chukao!"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) narrated regarding a slave pledged for posthumous emancipation (Mudabbar):</p>
<ul>
  <li><strong>Liquidation to settle debts:</strong> "An Ansari designated his only slave to be freed upon his death, while carrying unpaid debts and owning no other assets. The Prophet (ﷺ) intervened asking: 'Who will purchase this slave from me?' Nu'aim bin 'Abdullah bought him for eight hundred dirhams; the Prophet gave the cash to the debtor, instructing him to satisfy his obligations first."</li>
</ul>`,
    summaryMessage: "Qarz ki adaigi azaadi aur wasiyat par muqaddam hai; hakim zaroorat padne par asasa farokht kar ke qarz chukwa sakta hai.",
    summaryMessageEnglish: "Discharging outstanding debts precedes gratuitous bequests; judicial authorities may liquidate assets to satisfy creditors."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne Bani Israel ke do shakhson ka waqia bayan farmaya jinhone ek hazaar dinaar ka len-den kiya tha:</p>
<ul>
  <li><strong>Amanat aur lakdi ka mojaza:</strong> "Qarz lene wale ne Allah ko gawah aur zamin banaya, phir waqt aane par kashti na milne par 1,000 dinaar lakdi me daal kar samandar me baha diye aur Allah par tawakul kiya. Allah Ta'ala ne wo raqam saahil par qarz-khwah tak pohncha di aur dono ki amaanat aur sachhai qabool farmai."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) related the account of the two men from the Children of Israel who transacted a loan of a thousand gold dinars:</p>
<ul>
  <li><strong>Divine guarantee and the timber:</strong> "Accepting Allah as both Witness and Guarantor, the debtor was stranded by ocean tides, sealed the thousand dinars inside a log and entrusted it to the sea. Allah navigated the timber to the creditor waiting at the opposite shore, honoring absolute integrity and trust in Allah."</li>
</ul>`,
    summaryMessage: "Sachi niyat aur Allah par tawakul qarz ki aisi adaigi karwata hai jo insani aql se baala-tar hoti hai.",
    summaryMessageEnglish: "Profound faith in Allah and absolute honesty in settling debts overcome impossible geographic obstacles."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Ghazwa-e-Uhud ke baad Hazrat Abdullah ke qarze ki adaigi aur oont ka waqia:</p>
<ul>
  <li><strong>Khajoor ki aqsaam aur adaigi:</strong> "Nabi Kareem (ﷺ) ne mujhse farmaya: 'Apni khajooron ko alag alag kismo me baant lo: 'Adhq bin Zaid, Lean aur 'Ajwah. Phir qarz-khwahon ko bulao.' Mainne aisa hi kiya. Nabi Kareem (ﷺ) tashreef laye aur khajoor ke dher ke paas baith kar sabko nap nap kar poora qarz chukwaya aur khajoor ka dher waise ka waisa hi baaqi raha jaise kisi ne haath hi na lagaya ho!"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Categorizing crops and prophetic blessing:</strong> "The Prophet (ﷺ) instructed me: 'Segregate your dates into distinct varieties: 'Adhq bin Zaid, Lean, and 'Ajwah, and summon the creditors.' The Prophet seated himself beside the mounds and measured out every man's due in full, and the date piles remained undisturbed as though completely untouched!"</li>
</ul>`,
    summaryMessage: "Tijarat me hisaab-kitab saaf rakhna aur aqsaam alag karna sunnat hai; aur Nabi (ﷺ) ki dua se barkat ka zahoor hota hai.",
    summaryMessageEnglish: "Systematically classifying trade commodities promotes clarity; prophetic blessings transform scarcity into enduring abundance."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Ek Sahabi ne Rasoolullah (ﷺ) se arz kiya ke bazaar me log sauda karte waqt mujhe dhoka de dete hain:</p>
<ul>
  <li><strong>Khilaba (Dhoka) se bachaav:</strong> "Nabi Kareem (ﷺ) ne unhe hidayat farmai: 'Jab tum koi cheez khareedo to keh diya karo: La Khilabata (Deen me koi dhoka-dahi nahi hai, aur mujhe teen din ka ikhtiyar hai).' Uske baad wo Sahabi hamesha yehi kaha karte the."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported: A companion complained to the Prophet (ﷺ) that he was frequently outwitted and deceived in trade negotiations:</p>
<ul>
  <li><strong>Prohibiting fraud (La Khilabah):</strong> "The Prophet (ﷺ) instructed him: 'Whenever you purchase, stipulate clearly: La Khilabah (No deception is permitted, retaining right of inspection and cancellation).' The companion adhered strictly to this formula ever after."</li>
</ul>`,
    summaryMessage: "Tijarat me kisi ko dhoka dena haraam hai; aur kamzor feham wale shakhs ke liye 'Khiyar-e-Shart' (ikhtiyar) ka haq mehfooz rehta hai.",
    summaryMessageEnglish: "Fraudulent misrepresentation in sales is strictly forbidden; stipulations protecting against deception grant legitimate cancellation rights."
  },
  {
    id: 23,
    narrator: "Riwayat hai: Al-Mughirah bin Shu'bah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne gunahon aur maal zaya karne ki sakht mumanat farmai:</p>
<ul>
  <li><strong>Haram aur Makrooh kamo ki fehrist:</strong> "Allah Ta'ala ne tumpar haraam farmaya hai: Maon ki na-farmani karna, zinda betiyon ko dafan karna, wajibat na dena aur bila-zaroorat maangte phirna. Aur Allah Ta'ala ne tumhare liye na-pasand farmaya hai: Fazool qeel-o-qaal (idhar udhar ki baatein) karna, kasrat se (be-fayeda) sawalat karna, aur maal ko zaya (fuzool-kharchi me barbad) karna!"</li>
</ul>`,
    englishText: `<p>Al-Mughirah bin Shu'bah (رضي الله عنه) reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>Prohibitions and detested behaviors:</strong> "Verily Allah has forbidden upon you: undutifulness to mothers, burying infant daughters alive, withholding rightful dues, and demanding handouts. And Allah detests for you: idle hearsay (gossip), excessive irrelevant questioning, and the squandering of wealth through wastefulness!"</li>
</ul>`,
    summaryMessage: "Maal ko fuzool-kharchi me udana aur be-maqsad zaya karna shariat me na-pasandeeda aur mamnoo hai.",
    summaryMessageEnglish: "Squandering financial resources through reckless expenditure and vanity is firmly condemned in Islamic economics."
  },
  {
    id: 24,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne maashre ke har fard ki zimmedari aur nigrani ke baare me farmaya:</p>
<ul>
  <li><strong>Kullukum Ra'in (Tum me har shakhs nigran hai):</strong> "Tum me se har ek nigran (zimmedar) hai aur usse uski ri'aya (matahton) ke baare me pucha jayega: Hakim apni re'aya ka nigran hai aur usse sawal hoga; mard apne ghar walon ka nigran hai aur usse sawal hoga; aurat apne shohar ke ghar aur bachon ki nigran hai aur usse sawal hoga; aur ghulam apne maalik ke maal ka nigran hai aur usse sawal hoga. Pas sun lo! Tum me se har shakhs nigran hai aur har ek se uski zimmedari ke baare me hisaab liya jayega!"</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that Allah's Messenger (ﷺ) stated:</p>
<ul>
  <li><strong>Universal accountability:</strong> "Every one of you is a shepherd (guardian) and every one of you is accountable for his flock: the ruler is a guardian over his subjects; the husband is a guardian over his household; the woman is a guardian over her husband's home and children; and the servant is a guardian over the wealth of his master. Indeed, every one of you is a guardian and every one of you is responsible for his charge!"</li>
</ul>`,
    summaryMessage: "Amaanatdaari aur zimmedari ka ehsaas Islami maashre ki rooh hai; har shakhs apne ma-tehaton aur maal ke mutalliq Allah ke samne jawab-deh hai.",
    summaryMessageEnglish: "Conscientious custodianship forms the spiritual foundation of society; every individual bears sacred accountability before Allah for their stewardship."
  }
];

const hadithMap = new Map(book43Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Udhari par cheez khareedna aur waqt par qeemat ada karna"
  },
  2: {
    titleHinglish: "Logon se qarz lena aur use girvi (rahn) rakhna"
  },
  3: {
    titleHinglish: "Qarzon ki adaigi aur amaanat ki wapsi ka farz hona",
    introHinglish: "Allah Ta'ala ka farman: 'Beshak Allah tumhe hukm deta hai ke amaanatein unke haqdaaron tak pohnchao; aur jab logon ke darmiyan faisla karo to adal ke sath karo. Beshak Allah tumhe kitni umdah naseehat farmata hai! Beshak Allah khoob sunne wala, khoob dekhne wala hai.' (Surah An-Nisa 4:58)."
  },
  4: {
    titleHinglish: "Udhari par oont ya sawari khareedna"
  },
  5: {
    titleHinglish: "Qarz ka mutalba achhe aur sharafat wale andaz me karna"
  },
  6: {
    titleHinglish: "Kya qarz me li gayi umr se bada aur behtar janwar wapas diya ja sakta hai?"
  },
  7: {
    titleHinglish: "Qarz ki adaigi husn-o-khuloos ke sath behtar andaz me karna"
  },
  8: {
    titleHinglish: "Agar qarz-khwah apni khushi se qarz me kami kar de ya chhod de"
  },
  9: {
    titleHinglish: "Qarz chukane ke sath izafi inaam pesh kar ke hisaab bebaaq karna"
  },
  10: {
    titleHinglish: "Qarz ke bojh aur gunah se Allah ki panah mangna"
  },
  11: {
    titleHinglish: "Maqrooz mayyat ki namaz-e-janazah aur riyasat ki kafalat"
  },
  12: {
    titleHinglish: "Maaldaar shakhs ka qarz chukane me taal-matol karna zulm hai"
  },
  13: {
    titleHinglish: "Haqdaar ko apna haq mangne ka poora ikhtiyar hasil hai",
    introHinglish: "Nabi Kareem (ﷺ) ne farmaya: 'Taaqat rakhne wale shakhs ka qarz chukane me taal-matol karna uski be-izzatee aur adaalati saza (qaid) ko halal kar deta hai.' Be-izzatee ka matlab hai ke qarz-khwah logon ke samne uske taal-matol ka bayaan kare, aur saza ka matlab shar'i qaid hai."
  },
  14: {
    titleHinglish: "Agar koi kisi ko maal udhaar de aur khareedaar diwaliya ho jaye",
    introHinglish: "Hasan Basri ne farmaya: 'Jab kisi ko adaalat diwaliya qarar de de to use apna ghulam azaad karne ya khareed-o-farokht karne ki ijazat nahi hoti.' Saeed bin Al-Musayyab ne farmaya ke Hazrat Usman ne faisla diya ke agar qarz-khwah apna wahi asasa pa le to wo use wapas lene ka zyada haqdaar hai."
  },
  15: {
    titleHinglish: "Qarz ki adaigi me ek do din ki mohlat aur barkat ki dua",
    introHinglish: "Hazrat Jabir ne farmaya: 'Jab mere walid ke qarz-khwahon ne sakhti se taqaza kiya to Nabi (ﷺ) ne unse darkhwast ki ke mere baagh ka phal le lein magar unhone inkar kiya. Chunanche Nabi (ﷺ) ne farmaya: Main kal subah aaunga. Subah tashreef laye aur barkat ki dua farmai jisse saare qarze ada ho gaye.'"
  },
  16: {
    titleHinglish: "Diwaliya shakhs ka asasa bech kar qarz ki adaigi karna"
  },
  17: {
    titleHinglish: "Muqarrara muddat ke liye qarz dena ya udhaar farokht karna",
    introHinglish: "Hazrat Ibn Umar ne tay shuda muddat ke qarz ke baare me farmaya: 'Isme koi haraj nahi agar maqrooz bila-shart apni khushi se zyada wapas kare.' Ata aur Amr bin Dinar ne farmaya ke muddat poori hone se pehle qarz-khwah ko mutalbe ka haq nahi."
  },
  18: {
    titleHinglish: "Qarz me kami karwane ke liye sifarish karna"
  },
  19: {
    titleHinglish: "Maal ko fuzool-kharchi me zaya karne ki mumanat",
    introHinglish: "Allah Ta'ala ka farman: '...Aur Allah fasaad ko pasand nahi karta...' (Surah Al-Baqarah 2:205). Aur farman: '...Beshak Allah fasaad karne walon ke kaam ko nahi sudhaarta...' (Surah Yunus 10:81). Aur farman: '...Aur kam-samajh logon ko apna maal na sonpo...' (Surah An-Nisa 4:5). Aur dhoka-dahi se bachna."
  },
  20: {
    titleHinglish: "Ghulam apne maalik ke maal ka nigran aur zimmedar hai"
  }
};

bookData.chapters = bookData.chapters.map(ch => {
  const trans = chapterUpdates[ch.num];
  if (trans) {
    return {
      ...ch,
      titleHinglish: trans.titleHinglish || ch.titleHinglish || ch.title,
      introHinglish: trans.introHinglish || ch.introHinglish || undefined
    };
  }
  return ch;
});

fs.writeFileSync(jsonPath, JSON.stringify(bookData, null, 2), 'utf8');
console.log('Book 43 updated successfully!');
