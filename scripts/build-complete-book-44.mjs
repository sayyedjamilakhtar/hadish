// scripts/build-complete-book-44.mjs
// Book 44: Litigation / Disputes (كتاب الخصومات)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-44.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book44Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abdullah bin Mas'ud (رضي الله عنه) se:",
    hinglishText: `<p>Maine ek shakhs ko Quran Majeed ki ek aayat padhte suna, halanki maine Nabi Kareem (ﷺ) ko use mukhtalif tareeqe se padhte hue suna tha. Main uska haath pakad kar Rasoolullah (ﷺ) ki khidmat me le gaya:</p>
<ul>
  <li><strong>Ikhtilaf se bachaav:</strong> "Nabi Kareem (ﷺ) ne dono ki tilawat sun kar farmaya: 'Tum dono theek padh rahe ho (kyunki Quran muta'addid qiraaton par nazil hua hai).' Phir Aap (ﷺ) ne farmaya: 'Aapas me jhagda aur ikhtilaf na karo; kyunki tumse pehli qaumein aapas me ikhtilaf kar ke hi tabah-o-barbad ho gayeen!'"</li>
</ul>`,
    englishText: `<p>Abdullah bin Mas'ud (رضي الله عنه) reported: "I heard a man reciting a Quranic verse in a way different from what I had heard from the Prophet (ﷺ). I took him by the hand to Allah's Messenger (ﷺ):"</p>
<ul>
  <li><strong>Warning against sectarian division:</strong> "The Prophet (ﷺ) listened and stated: 'Both of you are reciting correctly (as the Quran was revealed with valid dialectical variations).' He then exhorted: 'Do not fall into dispute; for nations before you disputed and consequently perished!'"</li>
</ul>`,
    summaryMessage: "Deen ke furu'i ikhtilafaat me jhagadne se bachna chahiye; tafarruqa-bazi aur be-ja behas qaumon ki tabahi ka sabab banti hai.",
    summaryMessageEnglish: "Avoiding acrimonious disputes over legitimate dialectical variations prevents sectarian ruin and preserves communal unity."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ek musalman aur ek Yahoodi ke darmiyan jhagda hua. Musalman ne kaha: 'Us Zaat ki qasam jisne Muhammad (ﷺ) ko tamam jahanon par fazilat di!' Yahoodi ne kaha: 'Us Zaat ki qasam jisne Musa ko tamam jahanon par fazilat di!' Is par musalman ne gusse me aakar Yahoodi ke munh par thappad mar diya. Yahoodi ne Nabi Kareem (ﷺ) se faryad ki:</p>
<ul>
  <li><strong>Tafzeel-e-Ambiya ki maselehat:</strong> "Nabi Kareem (ﷺ) ne farmaya: 'Mujhe Musa par aisi fazilat na do jo takabbur ya doosre ki tanqees ka baais bane! Kyunki qayamat ke din jab sab log behosh ho jayenge to main sabse pehle hosh me aaunga, aur dekhunga ke Musa (عليه السلام) Arsh-e-Ilaahi ka paaya thame khade hain; mujhe nahi maloom ke wo behosh hone ke baad mujhse pehle hosh me aaye ya Tur ke waqiye ki wajah se unhe is behoshi se mustasna rakha gaya!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) narrated that a dispute erupted between a Muslim and a Jewish citizen in the bazaar. The Muslim swore: 'By Him Who favored Muhammad over all creation!' The Jew swore: 'By Him Who favored Moses over all creation!' Outraged, the Muslim slapped the Jew's face. The Jew appealed to the Prophet (ﷺ) for redress:</p>
<ul>
  <li><strong>Prophetic humility and interfaith decorum:</strong> "The Prophet (ﷺ) summoned the Muslim and rebuked partisan boasting: 'Do not claim superiority for me over Moses in a contentious manner! For on Judgment Day all humanity will swoon, and I will be the first to regain consciousness, only to find Moses already standing, holding a pillar of the Throne. I do not know whether he regained consciousness prior to me or was excused due to his prior swoon upon Mount Sinai!'"</li>
</ul>`,
    summaryMessage: "Bila-wajah ta'assub aur fasaad paida karne wali behas me Ambiya-e-Karam ke darmiyan moazna karna sakht mana hai; sabhi Ambiya ka ahtaram lazim hai.",
    summaryMessageEnglish: "Sectarian arguments comparing the ranks of prophets that incite discord and insults are strictly prohibited; all prophets command revered honor."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Sa'eed Al-Khudri (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) tashreef farma the ke ek Yahoodi ne aakar faryad ki ke aapke ek Ansari saathi ne mere munh par thappad mara hai. Nabi Kareem (ﷺ) ne us Ansari ko bulwaya to usne bataya ke isne bazaar me Hazrat Musa ki fazilat par qasam khayi thi to mujhe gussa aa gaya:</p>
<ul>
  <li><strong>Hukm-e-Nabawi:</strong> "Rasoolullah (ﷺ) ne farmaya: 'Ek nabi ko doosre nabi par (fasaad aur jhagde ke andaz me) fazilat na do; beshak qayamat ke din sab log behosh honge aur main zameen se sabse pehle uthunga, to Hazrat Musa ko Arsh ke payon me se ek paaya pakde khada paunga.'"</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri (رضي الله عنه) reported: While Allah's Messenger (ﷺ) was seated, a Jewish man arrived reporting that an Ansari had struck his face. When summoned, the Ansari explained that the Jew swore an oath prioritizing Moses:</p>
<ul>
  <li><strong>The decree against partisan ranking:</strong> "Allah's Messenger (ﷺ) cautioned: 'Do not assert superiority among the prophets to spark factional strife; on the Day of Resurrection all beings will swoon and I will be the first resurrected from the earth, yet I will witness Moses clinging to the Throne!'"</li>
</ul>`,
    summaryMessage: "Ghair-muslim rehaishiyon ke sath zulm ya unpar haath uthana mana hai; adaalat har mazhab ke fard ko insaaf deti hai.",
    summaryMessageEnglish: "Assaulting non-Muslim citizens is unlawful; Islamic courts enforce equal civil protection and justice for all citizens."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Ek Yahoodi ne zewar ke lalach me ek choti ladki ka sar do patharon ke darmiyan kuchal diya tha. Ladki aakhri saansein le rahi thi to usse pucha gaya ke tujhe kisne mara, aur mukhtalif naam liye gaye:</p>
<ul>
  <li><strong>Insaaf aur Qisas:</strong> "Jab us Yahoodi ka naam liya gaya to ladki ne sar ke isharay se tasdeeq ki. Us Yahoodi ko pakda gaya aur usne jurm ka aitraaf kar liya. Chunanche Rasoolullah (ﷺ) ne barabari ke adal (Qisas) ke tehat hukm farmaya ke us qatil ka sar bhi do patharon ke darmiyan kuchal diya jaye!"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported: A Jewish criminal crushed the head of a young girl between two stones for her silver jewelry. As she lay dying, suspect names were recited before her:</p>
<ul>
  <li><strong>Equal retribution (Qisas):</strong> "When the Jew's name was spoken, she nodded affirmation. The culprit was apprehended and fully confessed. Thereupon Allah's Messenger (ﷺ) decreed reciprocal Qisas, ordering that his head be crushed between two stones as he had inflicted upon the innocent girl."</li>
</ul>`,
    summaryMessage: "Qisas me shariat ka adal be-laag hai; qatil chahe kitna hi zaalim ho use usi ke jurm ke mutabiq be-khauf insaaf diya jata hai.",
    summaryMessageEnglish: "The law of Qisas ensures strict, equitable retribution; murder is adjudicated impartially regardless of the perpetrator's background."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Ek shakhs ko bazaar me sauda karte waqt log dhoka de dete the:</p>
<ul>
  <li><strong>Dhoke ke khilaf adaalati shart:</strong> "Nabi Kareem (ﷺ) ne use hidayat farmai: 'Jab tum koi sauda karo to saaf keh diya karo: La Khilabata (Deen me koi dhoka-dahi nahi hai).' Uske baad wo hamesha sauda karte waqt yeh kehta tha taake use sauda radd karne ka haq hasil rahe."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) narrated that a companion who was simple-minded in commerce complained of being repeatedly defrauded:</p>
<ul>
  <li><strong>Legal condition against fraud:</strong> "The Prophet (ﷺ) counseled him: 'Whenever you contract a sale, state plainly: La Khilabah (No deception is permitted).' This established his perpetual contractual option (Khiyar) to revoke fraudulent transactions."</li>
</ul>`,
    summaryMessage: "Tijarat me kamzor zehan wale fard ki hifazat ke liye shariat ne 'Khiyar' aur dhoka-dahi se bachaav ka rasta banaya hai.",
    summaryMessageEnglish: "Islamic jurisprudence protects vulnerable commercial participants by securing consumer options to rescind deceptive sales."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Ek shakhs ne apne ghulam ko mudabbar banaya (apni mout ke baad azaad karne ka ahed kiya), halanki uske paas koi doosra maal na tha aur uspar qarz tha:</p>
<ul>
  <li><strong>Qarz ki adaigi ka faisla:</strong> "Nabi Kareem (ﷺ) ne uski azaadi ko mansookh farmaya aur us ghulam ko baich kar qeemat maalik ko di taake wo apna qarz ada kare; Nu'aim bin Al-Nahham ne use khareed liya."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Nullifying gratuitous acts during debt:</strong> "A man pledged to emancipate his only slave posthumously while carrying liabilities and possessing zero other wealth. The Prophet (ﷺ) voided the emancipation and sold the slave for eight hundred dirhams to Nu'aim bin Al-Nahham, ordering the debtor to clear his creditors' rights first."</li>
</ul>`,
    summaryMessage: "Qarzon aur wajibaat ki adaigi nafli nekiyon aur azaadi par muqaddam hoti hai.",
    summaryMessageEnglish: "Settling legal debts takes judicial precedence over voluntary bequests and non-obligatory charities."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abdullah bin Mas'ud (رضي الله عنه) se:",
    hinglishText: `<p>Adaalati jhagdon me jhooti qasmon ke nuqsaan par Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo shakhs kisi musalman ka maal chheen-ne ke liye jhooti qasam khayega, to wo Allah Ta'ala se is haal me milega ke Allah uspar sakht ghadhab-naak hoga!"</li>
</ul>`,
    englishText: `<p>Abdullah bin Mas'ud (رضي الله عنه) reported that Allah's Messenger (ﷺ) stated:</p>
<ul>
  <li><strong>Perjury in litigation:</strong> "Whoever takes a deliberate false oath in litigation to unlawfully seize the property of a Muslim will encounter Allah on Judgment Day while He is severely angry with him!"</li>
</ul>`,
    summaryMessage: "Muqaddama jeetne ke liye jhooti qasam khana dunya me zillat aur aakhirat me jahannam ka sabab banta hai.",
    summaryMessageEnglish: "Perjuring oneself in legal disputes to misappropriate another's property incurs divine wrath and eternal ruin."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin Ka'b apne walid Ka'b bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Ka'b bin Malik (رضي الله عنه) ne Masjid-e-Nabawi me Ibn Abi Hadrad se apne qarz ka mutalba kiya aur dono ki aawazein buland ho gayeen:</p>
<ul>
  <li><strong>Sulha ka tareeqah:</strong> "Rasoolullah (ﷺ) ne apne hujre ka parda uthaya aur pukara: 'Aye Ka'b!' Ka'b ne arz kiya: 'Labbaik ya Rasoolullah!' Aap (ﷺ) ne haath ke isharay se farmaya: 'Apne qarz me se aadha chhod do.' Ka'b ne arz kiya: 'Maine chhod diya.' Phir Aap (ﷺ) ne maqrooz se farmaya: 'Utho aur iska baaqi qarz ada karo!'"</li>
</ul>`,
    englishText: `<p>'Abdullah bin Ka'b related from his father Ka'b bin Malik (رضي الله عنه): "Ka'b demanded debt repayment from Ibn Abi Hadrad inside the Prophet's Mosque until their heated dispute drew loud voices:"</p>
<ul>
  <li><strong>Prophetic mediation:</strong> "Allah's Messenger (ﷺ) raised his curtain and called: 'O Ka'b!' Ka'b answered: 'Here at your service, O Messenger of Allah!' The Prophet gestured with his hand: 'Waive half of your claim.' Ka'b said: 'I have done so, O Messenger of Allah!' Thereupon the Prophet told the debtor: 'Arise and pay him the remainder immediately!'"</li>
</ul>`,
    summaryMessage: "Jhagdon ko khatam karne ke liye nisf hissa maaf kar dena aur nisf fauran ada karwa dena behtareen sulha aur maslehat hai.",
    summaryMessageEnglish: "Mediation involving a voluntary 50% discount coupled with immediate settlement resolves disputes and restores peace."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Hazrat Umar bin Al-Khattab (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Umar (رضي الله عنه) ne farmaya ke maine Hisham bin Hakeem ko Surah Al-Furqan aise lafzon me padhte suna jo mere tareeqe se mukhtalif the. Namaz ke baad maine unki chadar gale me daal kar unhe pakad liya aur Nabi (ﷺ) ke paas le gaya:</p>
<ul>
  <li><strong>Saat qiraaton par nuzool:</strong> "Rasoolullah (ﷺ) ne farmaya: 'Aye Umar! Inhe chhod do. Aye Hisham! Tum padho.' Jab unhone padha to farmaya: 'Yeh isi tarah nazil hui hai.' Phir mujhse farmaya: 'Umar! Tum padho.' Maine padha to farmaya: 'Yeh isi tarah nazil hui hai. Beshak yeh Quran saat qiraaton (lahjon) par nazil hua hai, pas jisme aasaani ho usi tarah padh liya karo!'"</li>
</ul>`,
    englishText: `<p>'Umar bin Al-Khattab (رضي الله عنه) reported: "I overheard Hisham bin Hakim reciting Surat-al-Furqan with recitations differing from how the Prophet had taught me. I seized him by his cloak after prayer and escorted him before Allah's Messenger (ﷺ):"</p>
<ul>
  <li><strong>The seven recitations (Ahruf):</strong> "The Prophet instructed me to release him, then bade Hisham recite. Upon hearing him, the Prophet affirmed: 'Thus was it revealed.' He then instructed me to recite, affirming: 'Thus was it revealed. Verily, this Quran has been revealed upon seven dialectical variations; therefore recite whichever is easiest for you!'"</li>
</ul>`,
    summaryMessage: "Shar'i ikhtilafaat me jald-bazi aur gusse ke bajaye ahl-e-ilm aur shar'i rehnumai se tasdeeq karni chahiye.",
    summaryMessageEnglish: "Patience and judicial verification must govern disputes over legitimate legal and scriptural nuances."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ba-jamat namaz se pehlu-tihi karne walon ke mutalliq Nabi Kareem (ﷺ) ne sakht irshad farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Mera irada hua ke main namaz ki iqamat ka hukm doon aur kisi ko namaz padhane par muqarrar karoon, phir un logon ke paas ja kar jinhone jamat chhod rakhi hai unke gharon ko unpar aag laga kar jala doon!"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضI الله عنه) reported that the Prophet (ﷺ) sternly stated regarding those who neglect the congregational prayer:</p>
<ul>
  <li><strong>The severity of deserting congregation:</strong> "Indeed, I intended to order the Iqamah to be called and appoint someone to lead the prayer, and then proceed to the homes of those who desert the congregation without excuse and burn their homes over them!"</li>
</ul>`,
    summaryMessage: "Bila-uzr jamat chhodna azeem jurm aur nifaq ki alamat hai; musalman ko jamat ki pabandi lazim karni chahiye.",
    summaryMessageEnglish: "Willful desertion of communal prayers without valid excuse is a grave offense threatening the spiritual fabric of the community."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Nasab (wala) ke mutalliq ek ahem adaalati faisla:</p>
<ul>
  <li><strong>Al-Waladu lil-Firash:</strong> "Sa'd bin Abi Waqqas aur Abd bin Zam'ah ne Zam'ah ki laundi ke bete ke nasab ka jhagda Rasoolullah (ﷺ) ke samne pesh kiya. Nabi Kareem (ﷺ) ne dekha ke bachhe ki shabahat Sa'd ke bhai Utbah se milti thi, magar shar'i qanoon ke mutabiq faisla farmaya: 'Aye Abd bin Zam'ah! Yeh bacha tumhara bhai hai; kyunki bacha usi ka hota hai jiske bistar par paida ho (Al-Waladu lil-Firash), aur badkaar ke hisse me pathar hain! Aur aye Sauda (Ummul Momineen)! Tum is ladke se parda kiya karo.'"</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported a landmark judicial ruling on paternity and lineage:</p>
<ul>
  <li><strong>Paternity belongs to lawful bed (Al-Waladu lil-Firash):</strong> "Sa'd bin Abi Waqqas and 'Abd bin Zam'ah contested paternity over a boy born to Zam'ah's maidservant before the Prophet (ﷺ). Despite physical resemblance to 'Utbah, the Prophet upheld fundamental legal principle: 'The child belongs to the lawful bed (Al-Waladu lil-Firash), and for the adulterer is the stone! Yet screen yourself from him, O Sauda!'"</li>
</ul>`,
    summaryMessage: "Shariat me nasab ka faisla zaati shabahat ke bajaye 'bistar ki shar'i milkiyat' (nikah ya shar'i milkiyat) par hota hai.",
    summaryMessageEnglish: "Paternity is established through legitimate contractual union rather than mere physical resemblance."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Yamamah ke sardaar Sumamah bin Usaal ko qaid karne ke silsile me:</p>
<ul>
  <li><strong>Masjid ke sutoon se baandhna:</strong> "Rasoolullah (ﷺ) ke ghudsawar daston ne Najd se Yamamah ke sardaar Sumamah bin Usaal ko pakad kar laya aur Masjid-e-Nabawi ke ek sutoon se baandh diya. Jab Rasoolullah (ﷺ) unke paas tashreef laye to pucha: 'Aye Sumamah! Tumhara kya khayal hai?' Unhone kaha: 'Aye Muhammad! Mere paas khair ki umeed hai!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported regarding the captivity of Thumamah bin Uthal, chief of Al-Yamamah:</p>
<ul>
  <li><strong>Confinement inside the Mosque:</strong> "The Prophet's cavalry captured Thumamah bin Uthal and fastened him to a pillar inside the Prophet's Mosque. The Prophet (ﷺ) approached him inquiring: 'What have you to say, O Thumamah?' He answered: 'I have good expectation, O Muhammad!'"</li>
</ul>`,
    summaryMessage: "Mufsid ya dushman ko naseehat aur hidayat ke liye masjid me qaid karna jaiz hai taake wo musalmanon ki ibadat aur ikhlaq dekhe.",
    summaryMessageEnglish: "Securing hostile captives inside communal spaces to expose them to Islamic worship and ethics is legally authenticated."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Bani Haneefah ke sardaar Sumamah bin Usaal ki qaid:</p>
<ul>
  <li><strong>Ameer ka aizaaz aur hifazat:</strong> "Nabi Kareem (ﷺ) ne ghudsawaron ko Najd bheja to unhone Bani Haneefah ke sardaar Sumamah bin Usaal ko giraftar kiya aur Masjid ke ek sutoon se baandh diya (jahan unhone Islam ki barkaat dekh kar baad me khud ba-khushi Islam qabool kar liya)."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضI الله عنه) reiterated:</p>
<ul>
  <li><strong>The confinement of Thumamah:</strong> "Prophetic cavalry captured Thumamah bin Uthal of the Banu Hanifah and bound him to a pillar of the Mosque, where observing Islamic piety moved his heart to embrace Islam freely."</li>
</ul>`,
    summaryMessage: "Husun-e-sulook aur aala ikhlaq dushmanon ke dilon ko jeet kar unhe musalman bana deta hai.",
    summaryMessageEnglish: "Magnanimous moral conduct transforms former adversaries into devoted advocates of truth."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Abdullah bin Ka'b apne walid Ka'b bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Ka'b bin Malik ka Abdullah bin Abi Hadrad ke sath qarz ka jhagda:</p>
<ul>
  <li><strong>Aadha maaf karne ki targheeb:</strong> "Ka'b ne unhe pakda aur dono me behas tez ho gayi. Rasoolullah (ﷺ) paas se guzre aur Ka'b ko isharah farmaya ke aadha qarz maaf kar do. Ka'b ne aadha maaf kar diya aur aadha wasool kar liya."</li>
</ul>`,
    englishText: `<p>'Abdullah bin Ka'b related from Ka'b bin Malik (رضي الله عنه):</p>
<ul>
  <li><strong>The gesture of compromise:</strong> "Ka'b confronted his debtor vigorously until their voices rose. The Prophet passed by and motioned to Ka'b to forgo half the claim. Ka'b accepted, collecting half and pardoning the remainder."</li>
</ul>`,
    summaryMessage: "Bahas-mubahise ko khatam karne ke liye thoda nuqsan bardasht kar ke sulha kar lena aala hikmat hai.",
    summaryMessageEnglish: "Graciously compromising on financial claims extinguishes prolonged friction and yields peace."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Khabbab bin Al-Aratt (رضي الله عنه) se:",
    hinglishText: `<p>Jahiliyat ke daur me main lohar tha aur Aas bin Wail par mera qarz tha. Jab maine mutalba kiya to usne kaha ke jab tak Muhammad (ﷺ) ka inkar na karoge main qarz nahi dunga:</p>
<ul>
  <li><strong>Imaan par istiqamat:</strong> "Maine kaha: 'Khuda ki qasam! Main Muhammad (ﷺ) ka inkar hargiz nahi karunga yahan tak ke tu mar jaye aur phir uthaya jaye!' Usne tanz kiya: 'To phir wahan jab mujhe maal aur aulaad milegi tab main tera qarz chukaunga!' Is par Allah Ta'ala ne aayat nazil farmai: 'Kya tumne use dekha jisne Hamari aayaton ka inkar kiya aur kaha ke mujhe maal aur aulaad zaroor milenge...'"</li>
</ul>`,
    englishText: `<p>Khabbab bin Al-Aratt (رضي الله عنه) narrated: "I worked as a blacksmith, and Al-'As bin Wa'il owed me money. When I demanded payment, he conditioned it upon renouncing Muhammad:"</p>
<ul>
  <li><strong>Steadfast fidelity:</strong> "I declared: 'By Allah, I will never deny Muhammad until you die and are resurrected!' He scoffed: 'Wait until I die and am resurrected, for I will be granted wealth and children and pay you then!' Thereupon Allah revealed: 'Have you seen him who disbelieved in Our signs and said: I shall certainly be given wealth and children?'"</li>
</ul>`,
    summaryMessage: "Dunyawe qarz ya daulat ke liye aqeede ka sauda nahi kiya ja sakta; zalimon ka aakhirat me sakht hisaab hoga.",
    summaryMessageEnglish: "Faith must never be compromised for worldly dues; arrogant mockers will face terrifying retribution on the Day of Resurrection."
  }
];

const hadithMap = new Map(book44Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Logon ke darmiyan jhaghdon aur ikhtilafaat se bachaav ka bayan"
  },
  2: {
    titleHinglish: "Kam-faham ya fuzool-kharch shakhs ke maali saude aur qanooni pabandi",
    introHinglish: "Hazrat Jabir ne riwayat kiya ke Nabi (ﷺ) ne ek ghareeb shakhs ka sadqah wapas radd farma diya tha jab usne bina soche samjhe sab de diya tha. Imam Malik ne farmaya: 'Agar koi maqrooz ho aur uske paas siwaye ek ghulam ke kuch na ho, to use ghulam azaad karne ki ijazat nahi.'"
  },
  3: {
    titleHinglish: "Kam-aqal shakhs ka asasa bech kar qarz chukana aur tijarat me dhoke se bachne ki shart"
  },
  4: {
    titleHinglish: "Muqadme me do fareeqon ka aapas me behas karna aur Ambiya ke darmiyan fasaad wali tafzeel ki mumanat"
  },
  5: {
    titleHinglish: "Gunehgaron aur fasaadi logon ko gharon ya basti se nikaalna",
    introHinglish: "Hazrat Umar (رضي الله عنه) ne Hazrat Abu Bakr ki behan ko mayyat par nohah (wailing) karne ki bina par ghar se nikaal diya tha."
  },
  6: {
    titleHinglish: "Mayyat ki wasiyat aur nasab (Al-Waladu lil-Firash) ke faisle ke liye adaalat me muqaddama lana"
  },
  7: {
    titleHinglish: "Fasaad karne wale ko masjid ke sutoon ya rassi se baandhna",
    introHinglish: "Hazrat Ibn Abbas (رضي الله عنهما) ne Ikrimah ko Quran, Sunnat aur Fara'iz (wirasat) ka ilm sikhane ke liye pa-ba-zanjeer kiya tha."
  },
  8: {
    titleHinglish: "Haram (Makkah) me mujrimon ko qaid karna",
    introHinglish: "Nafi' bin Al-Harith ne Safwan bin Umayyah se ek makaan qaid-khane ke liye is shart par khareeda tha ke agar Hazrat Umar razi hon to sauda mukammal ho, warna Safwan 400 dinaar lein. Hazrat Ibn Az-Zubair ne Makkah me mujrimon ko qaid kiya tha."
  },
  9: {
    titleHinglish: "Qarz-khwah ka apne maqrooz ke peeche ja kar mutalba karna"
  },
  10: {
    titleHinglish: "Masjid me qarz ka mutalba karna aur aapas me sulha ki targheeb"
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
console.log('Book 44 updated successfully!');
