// scripts/build-complete-book-42.mjs
// Book 42: Watering / Distribution of Water (كتاب المساقاة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-42.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book42Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Sahl bin Sa'd (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ki khidmat me doodh ya paani ka ek pyala laya gaya jisme se Aap (ﷺ) ne nosh farmaya. Aapki dayeen taraf (right side) ek nau-umr ladka (Ibn Abbas) baitha tha jo sabse chota tha, aur bayeen taraf (left side) buzurg ashaab baithe the:</p>
<ul>
  <li><strong>Dayeen taraf wale ka haq:</strong> "Nabi Kareem (ﷺ) ne us ladke se pucha: 'Kya tum mujhe ijazat dete ho ke main yeh bacha hua mashroob pehle in buzurgon ko de doon?' Us ladke ne arz kiya: 'Ya Rasoolullah! Khuda ki qasam, aapke jhoote (mubarak tabarruk) me se apne hisse par main kisi ko tarjeeh nahi de sakta!' Chunanche Rasoolullah (ﷺ) ne wo pyala usi ladke ke haath me de diya."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) reported: A drinking bowl (containing milk or water) was brought to the Prophet (ﷺ) from which he drank. To his right sat a young youth (Ibn 'Abbas) who was the youngest among the gathering, while senior elders sat on his left:</p>
<ul>
  <li><strong>The priority of the right side:</strong> "The Prophet (ﷺ) courteously asked the boy: 'Do you permit me to pass this remaining drink first to the elders?' The young lad replied: 'By Allah, O Messenger of Allah, I will never forfeit my share of your blessed leftover drink to anyone!' So the Prophet (ﷺ) placed the vessel into the youth's hands."</li>
</ul>`,
    summaryMessage: "Pilaane me dayeen taraf (right side) se shuru karna sunnat hai; aur kisi ke shar'i haq ko uski khushi aur ijazat ke baghair chheena nahi ja sakta.",
    summaryMessageEnglish: "Serving drinks must begin from the right side according to the Sunnah; an individual's rightful priority cannot be overridden without consent."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) mere ghar tashreef farma the to ek paaltu bakri ka doodh doha gaya aur usme hamare ghar ke kuyein ka meetha paani milaya gaya. Nabi Kareem (ﷺ) ne usme se nosh farmaya. Aapki bayeen taraf Hazrat Abu Bakr Siddiq (رضي الله عنه) the aur dayeen taraf ek dehati (badwi) baitha tha:</p>
<ul>
  <li><strong>Sunnat-e-Nabawi:</strong> "Jab Aap (ﷺ) ne pyala hont se hataya to Hazrat Umar (رضي الله عنه) ko andesha hua ke kahin Aap dehati ko na de dein, to arz kiya: 'Ya Rasoolullah! Yeh pyala apne barabar me baithe Abu Bakr ko dijiye.' Magar Rasoolullah (ﷺ) ne wo pyala dayeen taraf baithe dehati ko diya aur farmaya: 'Dayeen taraf wale ko do, phir uske baad jo uski dayeen taraf ho!'"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported: A domestic sheep was milked for Allah's Messenger (ﷺ) while he visited our home, and the milk was mixed with fresh well-water. The Prophet (ﷺ) drank from the vessel. Abu Bakr was seated on his left while a bedouin sat on his right:</p>
<ul>
  <li><strong>Adhering to the rightward order:</strong> "When the Prophet lowered the vessel, 'Umar grew anxious lest it bypass Abu Bakr, urging: 'O Messenger of Allah, hand it to Abu Bakr at your side.' Yet the Prophet (ﷺ) handed the cup directly to the bedouin on his right, stating: 'Serve the one on the right, and then the one on his right!'"</li>
</ul>`,
    summaryMessage: "Majlis me khana peena pesh karte waqt dayeen taraf ka ahtaram karna aala sunnat hai, chahe samne aam aadmi hi kyun na ho.",
    summaryMessageEnglish: "Distributing food and beverages starting strictly from the right side is an inviolable Prophetic protocol regardless of social status."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne zaroorat se zayed paani rokne ki mumanat farmate hue irshad farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Zaroorat se zayed (surplus) paani ko na roko, kyunki paani rokne se tum logon ko unke janwar charane aur charagah se faida uthane se rok doge."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) declared regarding the prohibition of hoarding surplus water:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Do not withhold surplus water, for doing so prevents grazing animals from accessing pasturage and vegetation."</li>
</ul>`,
    summaryMessage: "Faltu paani ko doosron par band karna haram hai, kyunki paani ki bandish se kheti aur be-zaban maweshi dono mutassir hote hain.",
    summaryMessageEnglish: "Hoarding surplus natural water is strictly forbidden, as withholding it deprives innocent livestock of vital hydration and forage."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne ghaas aur charagah ki hifazat ke silsile me farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Faltu paani ko is niyat se na roko taake uske zariye faltu ghaas (charagah) par qabza jamaye rakho."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) stated:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Do not withhold surplus water in order to monopolize or prevent others from utilizing surplus pasture grass."</li>
</ul>`,
    summaryMessage: "Charagah aur qudrati wasail aam logon ke mushtarak haq hain; paani rok kar ghaas par qabza jamana sakht mamnoo hai.",
    summaryMessageEnglish: "Monopolizing communal pasturelands through artificial restrictions on surplus water is an unlawful commercial tactic."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abu Hurairah (رضI الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne hadsaat aur dafeene ke ehkamat bayan farmaye:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Madan (mine) me gir kar marne wale ka koi khoon-baha (diyat) nahi, kuyein me hadsatan gir kar marne wale ka koi khoon-baha nahi, aur be-qaboo janwar ke nuqsan ka koi badla nahi (ba-shart-e-ke kotahi na ho); aur 'Rikaz' (zameen me dafan qadeem khazana) me se paanchwan hissa (Khums yani 20%) ada karna farz hai."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) explained rulings regarding accidental damages and discovered treasure:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "No blood-money or liability attaches if someone accidentally dies inside an excavated mine, or in a well, or by an unleashed beast; and upon discovered buried ancient treasure (Rikaz), one-fifth (20%) is due as mandatory dues to the state."</li>
</ul>`,
    summaryMessage: "Qudrati hadsaat me jahan zaati ta'addi na ho wahan taawan nahi hota; aur dafeene me 20% hissa bait-ul-maal ka haq hota hai.",
    summaryMessageEnglish: "Accidental fatalities occurring in lawful excavations without negligence incur no blood indemnity; discovered buried treasures require a 20% public levy."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abdullah bin Mas'ud (رضي الله عنه) se:",
    hinglishText: `<p>Jhooti qasam ke zariye kisi ka haq maarna sakht tareen gunah hai:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo shakhs kisi musalman ka maal chheen-ne ke liye jhooti qasam khayega, wo Allah se is haal me milega ke Allah uspar sakht ghadhab-naak hoga!" Iski tasdeeq me Allah Ta'ala ne Surah Aal-e-Imran ki aayat nazil farmai.</li>
</ul>`,
    englishText: `<p>Abdullah bin Mas'ud (رضي الله عنه) reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>Warning against perjury:</strong> "Whoever takes a deliberate false oath to usurp the property of a Muslim will encounter Allah on Judgment Day while He is severely angry with him!" In affirmation of this, Allah revealed the verse in Surah Aal-e-Imran.</li>
</ul>`,
    summaryMessage: "Jhooti qasam kha kar zameen, paani ya kisi ka maal dabana insaan ko Allah ke sakht ghadhab ka shikar bana deta hai.",
    summaryMessageEnglish: "Perjury executed to expropriate another's property or water resources incurs intense divine wrath on Judgment Day."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne teen qisam ke sakht gunehgaron ka bayan farmaya:</p>
<ul>
  <li><strong>Teen bad-naseeb log:</strong> "Qayamat ke din Allah Ta'ala teen shakhson ki taraf na nigah-e-rehmat se dekhega, na unhe paak karega, aur unke liye dardnaak azaab hoga: Ek wo shakhs jiske paas raste me zaroorat se zayed paani ho aur wo musafir ko pine se rok de; doosra wo shakhs jo kisi hakim se sirf dunya ke lalach me bai'at kare, agar use maal mile to razi rahe aur na mile to naraz ho jaye; aur teesra wo shakhs jo Asr ke baad apne saude par jhooti qasam khaye ke mujhe iski itni qeemat mil rahi thi taake khareedaar dhoka kha kar khareed le."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Three deprived of divine mercy:</strong> "There are three categories of persons at whom Allah will neither gaze with mercy on the Day of Resurrection, nor will He purify them, and theirs will be a painful torment: a man who possesses surplus water along a route and withholds it from passing travelers; a man who pledges allegiance to a ruler purely for materialistic gains, content when gifted and resentful when denied; and a man who falsely swears by Allah after 'Asr regarding his merchandise claiming he was offered an exaggerated sum, deceiving the customer into buying it."</li>
</ul>`,
    summaryMessage: "Musafir ko paani dene se inkar karna, deen ko dunya ke badle bechna aur tijarat me jhooti qasmein khana azaab-e-ilaahi ko dawat dena hai.",
    summaryMessageEnglish: "Denying water to travelers, opportunistic political allegiances, and commercial perjury after 'Asr are catastrophic sins barring divine grace."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin Az-Zubair (رضي الله عنهما) se:",
    hinglishText: `<p>Hazrat Zubair (رضي الله عنه) aur ek Ansari Sahabi ke darmiyan Harrat ki nahr ke paani par jhagda hua jo kheti ko serab karta tha. Rasoolullah (ﷺ) ne Zubair se sifarishan farmaya:</p>
<ul>
  <li><strong>Nabi (ﷺ) ki maslehat:</strong> "Aap (ﷺ) ne farmaya: 'Aye Zubair! Apni zameen ko pehle serab kar lo phir paani apne padosi ke liye chhod do.' Is par Ansari gusse me bol utha: 'Ya Rasoolullah! Kya isliye ke wo aapki phuphi (Safiyyah) ke bete hain?'"</li>
  <li><strong>Insaaf ka qatai faisla:</strong> "Yeh sun kar Rasoolullah (ﷺ) ke chehra-e-aqdas ka rang gusse se badal gaya aur Aap (ﷺ) ne farmaya: 'Aye Zubair! Apni kheti ko paani do aur paani ko us waqt tak roke rakho jab tak wo drakhton ki kiyariyon (deewaron) tak na pohnch jaye (yani apna poora haq wasool karo), phir padosi ke liye chhod do!'"</li>
</ul>`,
    englishText: `<p>Abdullah bin Az-Zubair (رضي الله عنهما) reported: An Ansari disputant contested with Az-Zubair before the Prophet (ﷺ) concerning irrigation streams at the Harrah rock fields:</p>
<ul>
  <li><strong>The initial amicable counsel:</strong> "The Prophet (ﷺ) advised Az-Zubair leniently: 'O Zubair, irrigate your land and then release the water to flow onward to your neighbor.' The Ansari retorted insolently: 'Is this judgment because he is your aunt's son?'"</li>
  <li><strong>The definitive judicial verdict:</strong> "The Prophet's complexion flushed with displeasure at this questioning of divine justice, and he ruled with strict legality: 'O Zubair, irrigate your fields thoroughly until the water fills the embankments to your tree pits (exercising your full legal entitlement), and then release the stream to your neighbor!'"</li>
</ul>`,
    summaryMessage: "Adal-o-insaaf me sifarish tab tak thi jab tak aapas ki rawadari thi; bad-tehzebi par shariat ne poora haq dila kar faisla farmaya.",
    summaryMessageEnglish: "Upstream landowners possess natural legal priority to irrigate to capacity; insolence forfeited the upstream owner's voluntary compromise."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Urwah bin Az-Zubair (رحمه الله) se:",
    hinglishText: `<p>Hazrat Zubair (رضي الله عنه) aur Ansari ke nahr ke jhagde ke silsile me:</p>
<ul>
  <li><strong>Paani ka hissa aur naseehat:</strong> "Pehle Nabi (ﷺ) ne farmaya: 'Aye Zubair! Apni kheti serab karo phir aage jaane do.' Jab Ansari ne tanz kiya to Aap (ﷺ) ne farmaya: 'Aye Zubair! Paani ko roke rakho yahan tak ke wo munderon tak bhar jaye, phir chhod do.'"</li>
</ul>`,
    englishText: `<p>'Urwa bin Az-Zubair reported concerning the water dispute:</p>
<ul>
  <li><strong>Exercising the irrigation prerogative:</strong> "Initially the Prophet (ﷺ) counseled Zubair to irrigate lightly and let the flow pass. When the Ansari made an offensive remark, the Prophet strictly awarded Zubair his complete legal right to hold the water until it reached the retaining walls before releasing it."</li>
</ul>`,
    summaryMessage: "Upstream (oonchi zameen) wale ko pehle paani lene ka haq hasil hai, phir neeche wale ko diya jata hai.",
    summaryMessageEnglish: "The upstream land parcel holds natural legal priority for irrigation up to standard depths before passing downstream."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Urwah bin Az-Zubair (رحمه الله) se:",
    hinglishText: `<p>Harrat ki nahr ke faisle ke mutalliq riwayat:</p>
<ul>
  <li><strong>Faisla-e-Shar'i:</strong> "Rasoolullah (ﷺ) ne pehle aapas me aasaani paida karne ka mashwara diya tha, lekin jab Ansari ne aitraz kiya to Nabi Kareem (ﷺ) ne Zubair ko unka mukammal shar'i haq dila diya ke munderon tak paani bharne ke baad hi aage chhodhein."</li>
</ul>`,
    englishText: `<p>'Urwa bin Az-Zubair reported:</p>
<ul>
  <li><strong>Prophetic justice:</strong> "Allah's Messenger (ﷺ) initially sought a generous compromise for the neighbor, but when his integrity was impugned, he strictly enforced the letter of the law, granting Az-Zubair his full entitlement to saturate his soil completely before opening the dikes."</li>
</ul>`,
    summaryMessage: "Rasoolullah (ﷺ) ka har faisla barhaq aur adal par mabni hota hai; uspar aitraz karna imaan ke khilaf hai.",
    summaryMessageEnglish: "Every prophetic judgment embodies absolute divine justice; disputing prophetic equity jeopardizes one's spiritual standing."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne ek pyase kutte ko paani pilane wale shakhs ka waqia farmaya:</p>
<ul>
  <li><strong>Pyase jaanwar par reham:</strong> "Ek shakhs safar me tha, use shadeed pyas lagi. Wo ek kuyein me utra aur paani piya. Jab baher aaya to dekha ke ek kutta pyas ki shiddat se geeli mitti chaat raha tha. Us shakhs ne socha: 'Yeh janwar bhi pyas se usi halat me hai jisme main tha.' Chunanche wo dobara kuyein me utra, apne chamde ke moze (khuff) me paani bhara aur use munh se pakad kar upar chadh aaya aur kutte ko pilaya. Allah Ta'ala ne uske is amal ki qadr farmai aur uski maghfirat farma di!"</li>
  <li><strong>Sahaba ka sawal:</strong> "Sahaba ne arz kiya: 'Ya Rasoolullah! Kya hamare liye in bezaban janwaron ki khidmat me bhi ajar hai?' Aap (ﷺ) ne farmaya: 'Har tar-jigar (zinda jaan) ki khidmat me azeem ajar-o-sawab hai!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) narrated that Allah's Messenger (ﷺ) told of a traveler who watered a suffering dog:</p>
<ul>
  <li><strong>Compassion toward thirsty animals:</strong> "A traveler became intensely thirsty, found a well, climbed down and drank. Upon emerging, he saw a dog panting heavily, licking moist mud from overwhelming thirst. The man thought: 'This dog suffers from thirst just as I did.' He descended the well once more, filled his leather boot with water, held it between his teeth to scale the wall, and provided water to the dog. Allah appreciated his deed and forgave his sins!"</li>
  <li><strong>The companions' inquiry:</strong> "The companions asked: 'O Messenger of Allah, is there divine reward for us in serving animals?' He (ﷺ) replied: 'In every living creature (every moist liver) there is divine reward!'"</li>
</ul>`,
    summaryMessage: "Kisi bhi zinda janwar ya makhlooq par reham karna aur use paani pilana azeem gunahon ki bakhshish ka sabab banta hai.",
    summaryMessageEnglish: "Extending mercy and hydration to suffering animals is an extraordinary virtue capable of wiping away mortal sins."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Asma bint Abi Bakr (رضي الله عنها) se:",
    hinglishText: `<p>Suraj grehan ki namaz ke baad Nabi Kareem (ﷺ) ne Jannat aur Dozakh ke manazir dekhe:</p>
<ul>
  <li><strong>Billi par zulm karne wali aurat:</strong> "Aap (ﷺ) ne farmaya: 'Jahannam mere itne qareeb laayi gayi ke maine wahan ek aisi aurat ko dekha jise ek billi noch rahi thi. Maine daryaft kiya: 'Ise kya hua hai?' Kaha gaya: 'Isne ek billi ko baandh kar rakha tha, na khud use khane-peene ko diya aur na use azaad kiya ke zameen ke keede-makode kha kar jaan bacha sake, yahan tak ke wo bhook-pyas se mar gayi!'"</li>
</ul>`,
    englishText: `<p>Asma' bint Abi Bakr (رضي الله عنها) narrated that following the solar eclipse prayer, the Prophet (ﷺ) described the visions of Paradise and Hell shown to him:</p>
<ul>
  <li><strong>The torment of cruelty to animals:</strong> "He (ﷺ) said: 'Hell was brought so near that I witnessed a woman being mauled by a cat. I inquired: What is her sin? It was said: She locked a cat up, neither feeding nor watering it, nor letting it loose to forage for the insects of the earth, until it starved to death!'"</li>
</ul>`,
    summaryMessage: "Janwaron par zulm karna, unhe bhooka-pyasa baandh kar rakhna jahannam ke dardnaak azaab ka sabab banta hai.",
    summaryMessageEnglish: "Abusing animals by starving them or denying them water invites severe damnation in Hellfire."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne janwar par reham na karne ka anjam bayan farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Ek aurat ko ek billi ki wajah se azaab diya gaya jise usne qaid kar rakha tha yahan tak ke wo mar gayi; pas wo us billi ki wajah se aag me daal di gayi, kyunki usne na use khilaya-pilaya aur na azaad chhoda ke wo zameen ke keede-makode kha leti."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>The locked cat:</strong> "A woman was punished on account of a cat which she imprisoned until it died of hunger and thirst; she was cast into Hellfire because she neither fed it, watered it, nor released it to eat of the earth's insects."</li>
</ul>`,
    summaryMessage: "Islam har jandaar ke huqooq ki hifazat karta hai; bezaban makhlooq ko takleef dena tabahi ka raasta hai.",
    summaryMessageEnglish: "Islam strictly guarantees the welfare of all living creatures; merciless mistreatment of animals leads to destruction."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Sahl bin Sa'd (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ki majlis me mashroob pesh karne ka tareeqah:</p>
<ul>
  <li><strong>Tabarruk aur adab:</strong> "Aap (ﷺ) ne doodh ka pyala nosh farmaya, dayeen taraf nau-umr ladke (Ibn Abbas) se ijazat maangi to usne apna haq lene par israr kiya. Rasoolullah (ﷺ) ne uski khushi ka lihaaz rakha aur pyala usi ko ata farmaya."</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) reiterated regarding serving beverages in gatherings:</p>
<ul>
  <li><strong>Honoring the youth's entitlement:</strong> "The Prophet (ﷺ) drank milk from a vessel, and respecting the youth on his right, petitioned for permission to pass it leftward. When the young boy insisted upon enjoying the Prophet's direct leftover, the Prophet honored his legitimate turn and handed him the cup."</li>
</ul>`,
    summaryMessage: "Buzurgon ke ahtaram ke bawajood shar'i usool aur dayeen taraf wale ke haq ka pas-o-lihaaz rakhna zaroori hai.",
    summaryMessageEnglish: "Even while respecting elders, the established rule of serving the right side remains paramount and must be respected."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Hauz-e-Kausar par Nabi Kareem (ﷺ) ki ummat ke aane aur baaz logon ko hataye jaane ke silsile me:</p>
<ul>
  <li><strong>Hauz-e-Kausar:</strong> "Aap (ﷺ) ne farmaya: 'Us Zaat ki qasam jiske haath me meri jaan hai! Main qayamat ke din apne Hauz se baaz logon ko is tarah hataunga jaise ajanabi oont ko hauz se hataya jata hai (kyunki unhone mere baad deen me bid'aat aur tabdeeliyan kee theen).'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) stated regarding his sacred Fount (Al-Hawd):</p>
<ul>
  <li><strong>The Sacred Fount on Judgment Day:</strong> "By Him in Whose Hand is my soul, I will drive away certain people from my Fount just as stray strange camels are driven away from a drinking trough (because they innovated and altered the religion after me)."</li>
</ul>`,
    summaryMessage: "Deen-e-Islam par sunnat ke mutabiq saabit-qadam rehne wale hi qayamat ke din Hauz-e-Kausar se sairaab honge.",
    summaryMessageEnglish: "Only those who remain steadfast upon authentic Sunnah will drink from the Prophet's sacred Fount on Judgment Day."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Zamzam ke kuyein aur Hazrat Hajirah (عليها السلام) ke silsile me Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Zamzam ki barkat:</strong> "Allah Ta'ala Ismael ki walida (Hazrat Hajirah) par reham farmaye! Agar wo Zamzam ke gird meendh na banateen (balke use bahta chhod deteen), to Zamzam ek behta hua azeem dariya ban jata!"</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) reported that the Prophet (ﷺ) said concerning the spring of Zamzam:</p>
<ul>
  <li><strong>The miraculous spring of Zamzam:</strong> "May Allah bestow His mercy upon the mother of Ishmael! Had she not contained the flowing spring of Zamzam (with an embankment), Zamzam would have flowed as a mighty, gushing river across the earth!"</li>
</ul>`,
    summaryMessage: "Aab-e-Zamzam Allah Ta'ala ka wo muqaddas aur barkat wala paani hai jo qayamat tak pyason ko sairaab karta rahega.",
    summaryMessageEnglish: "The well of Zamzam is a blessed divine miracle granted through the steadfast faith of Mother Hajar, sustaining generations eternally."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne teen qisam ke sakht gunehgaron ke baare me farmaya:</p>
<ul>
  <li><strong>Azaab-e-Ilaahi ke mustahiq:</strong> "Allah Ta'ala teen logon se qayamat ke din na guftagu farmayega na unhe paak karega: Ek wo shakhs jo jhooti qasam kha kar kisi musalman ka maal chheen le; doosra wo shakhs jo kisi imam se sirf dunya ke liye bai'at kare; aur teesra wo shakhs jiske paas zayed paani ho aur wo kisi musafir ya zaroorat-mand ko use dene se inkar kar de. Allah Ta'ala farmayega: 'Aaj Main tujhse Apna fazl usi tarah rok loonga jaise tune us cheez ke zayed hisse ko roka jise tune paida nahi kiya tha!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>Deprivation of divine grace:</strong> "Allah will not speak to three persons on Resurrection Day, nor purify them: one who takes a false oath to rob a Muslim of wealth; one who pledges political allegiance purely for worldly crumbs; and one who possesses surplus water and denies it to travelers. Allah will decree: 'Today I deny you My Grace just as you withheld the surplus of what your own hands never created!'"</li>
</ul>`,
    summaryMessage: "Paani Allah ki aam nemat hai; zayed paani rokne wale ko qayamat ke din Allah Apni rehmat se mehroom farma dega.",
    summaryMessageEnglish: "Water is a universal divine gift; whoever hoards surplus water will be barred from Allah's grace on the Day of Reckoning."
  },
  {
    id: 18,
    narrator: "Riwayat hai: As-Sa'b bin Jath-thamah (رضي الله عنه) se:",
    hinglishText: `<p>Charagah (Hima) mehfooz karne ke mutalliq Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Hima ka qanoon:</strong> "Allah aur Uske Rasool ke siwaye kisi ke liye koi makhsoos charagah (Hima) nahi hai (yani bait-ul-maal aur jihaad ke ghodon/oonton ke alawa koi shakhs zati fayedey ke liye aam charagah par qabza nahi kar sakta). Rasoolullah (ﷺ) ne Naqee' ke maqam ko jihaad ke maweshiyon ke liye Hima muqarrar farmaya tha."</li>
</ul>`,
    englishText: `<p>As-Sa'b bin Jath-thamah (رضي الله عنه) reported that Allah's Messenger (ﷺ) decreed:</p>
<ul>
  <li><strong>State-protected pastures (Hima):</strong> "There is no private reserved pasture (Hima) except for Allah and His Messenger (solely for state horses and charity livestock). Allah's Messenger reserved the pastureland of An-Naqi' for the cavalry mounts of Jihaad."</li>
</ul>`,
    summaryMessage: "Charagahon aur qudrati wasail ko zaati faide ke liye gherna mana hai; sirf aam musalmanon aur difa ke liye riyasat unhe mehfooz kar sakti hai.",
    summaryMessageEnglish: "Private monopolization of communal grazing lands is illegal; only the state may reserve tracts strictly for defense and public livestock."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ghodon ke paalne ke maashee aur deeni pehluon ke mutalliq Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Ghodon ki teen qismein:</strong> "Ghoda teen qisam ke logon ke paas hota hai: Ek wo jo use Allah ki raah (jihaad) ke liye baandhta hai, to uske ghaas khane, paani pine aur gobar-peshab tak par ajar milta hai. Doosra wo shakhs jo use apni maashi kifalat, sharafat aur logon se be-niyaz hone ke liye paalta hai aur uspar Allah ka haq ada karta hai, to yeh ghoda uske liye ghareebi se parda hai. Aur teesra wo shakhs jo use takabbur, dikhawe aur musalmanon ke khilaf dushmani ke liye paalta hai, to wo ghoda uske liye gunah aur azaab ka baais hai."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضI الله عنه) reported that Allah's Messenger (ﷺ) stated regarding keeping horses:</p>
<ul>
  <li><strong>Three purposes of keeping horses:</strong> "Horses are kept for three purposes: for one who keeps them prepared for Allah's cause (Jihaad), every mouthful of grass and sip of water they consume and their dung yield rewards. For another who keeps them for honorable sustenance to remain self-sufficient without oppressing them, they serve as a shield against destitution. But for one who keeps them out of boastful pride, ostentation, and hostility toward Muslims, they are an unbearable burden of sin."</li>
</ul>`,
    summaryMessage: "Nematon ka istemaal niyat par munhasir hai; Allah ki raah aur halal kifalat me istemaal sawab hai jabki riyakari gunah hai.",
    summaryMessageEnglish: "The spiritual value of wealth and mounts depends entirely on intent: supporting sacred causes and honest livelihood earns reward, while boastful pride yields sin."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Zaid bin Khalid Al-Juhani (رضي الله عنه) se:",
    hinglishText: `<p>Ek shakhs ne Rasoolullah (ﷺ) se giri-padi cheez (Luqatah) aur gumshuda janwar ke baare me daryaft kiya:</p>
<ul>
  <li><strong>Giri hui cheez:</strong> "Aap (ﷺ) ne farmaya: 'Uski theli aur uski rassi ko achhi tarah pehchan lo, phir ek saal tak uska ailaan karo; agar malik aa jaye to use de do warna tum use istemaal kar sakte ho.'"</li>
  <li><strong>Gumshuda Bakri:</strong> "Usne pucha: 'Gumshuda bakri ke baare me kya hukm hai?' Farmaya: 'Wo ya to tumhari hai, ya tumhare bhai ki, ya bhediye ki (yani use zaya hone se bacha kar le lo).'"</li>
  <li><strong>Gumshuda Oont:</strong> "Usne pucha: 'Gumshuda oont ka kya hukm hai?' Nabi Kareem (ﷺ) ka chehra ghusse se surkh ho gaya aur farmaya: 'Tujhe oont se kya lena dena?! Uske sath uske khur hain aur uska mashkeeza (pet me paani) hai, wo khud paani ke ghaat par pohnch sakta hai aur drakhton se char sakta hai yahan tak ke uska malik use dhoondh le!'"</li>
</ul>`,
    englishText: `<p>Zaid bin Khalid Al-Juhani (رضي الله عنه) reported: A man questioned Allah's Messenger (ﷺ) about found lost property (Luqatah) and stray animals:</p>
<ul>
  <li><strong>Lost money or goods:</strong> "The Prophet (ﷺ) instructed: 'Note its container and binding cord, announce it publicly for one full year; if the owner claims it, return it, otherwise you may utilize it.'"</li>
  <li><strong>Stray sheep:</strong> "He asked: 'What of a stray sheep?' The Prophet replied: 'It belongs to you, your brother, or the wolf (take it to preserve it).'"</li>
  <li><strong>Stray camel:</strong> "He asked: 'What about a stray camel?' The Prophet's countenance flushed in anger, and he retorted: 'What business have you with it?! It carries its own water reservoir and tough hooves; it navigates to watering stations and feeds upon vegetation until its rightful owner finds it!'"</li>
</ul>`,
    summaryMessage: "Kamzor janwar (bakri) ko hifazat ke liye pakda jaye taake halak na ho, magar taaqatwar oont ko chhod diya jaye kyunki wo apni hifazat khud kar sakta hai.",
    summaryMessageEnglish: "Vulnerable stray livestock must be sheltered from predators, whereas robust camels carrying their own water reserves should be left unmolested."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Az-Zubair bin Al-Awwam (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne mehnat-o-mushaqqat ki tareef karte hue farmaya:</p>
<ul>
  <li><strong>Mehnat se kamaai:</strong> "Tum me se koi shakhs rassi le aur lakdiyan kaat kar unka gathhar apni peeth par laad kar laaye aur bazaar me bech kar apni aabroo bachaaye, to yeh usse lakh guna behtar hai ke wo logon ke aage haath phailaye; log chahein use kuch dein ya inkar kar dein!"</li>
</ul>`,
    englishText: `<p>Az-Zubair bin Al-'Awwam (رضي الله عنه) reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The dignity of manual labor:</strong> "It is far better for one of you to take a rope, cut a bundle of firewood, carry it upon his back and sell it to safeguard his dignity, than to beg from people who may give or deny him!"</li>
</ul>`,
    summaryMessage: "Lakdiyan bech kar mehnat se kamana izzat ki rozi hai; bhik mangna aur logon ke samne haath phailana zillat hai.",
    summaryMessageEnglish: "Honest manual labor, even gathering firewood, preserves honor and dignity far above relying on begging or charity."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Beshak tum me se kisi ka lakdiyon ka bojh apni peeth par uthana is baat se behtar hai ke wo kisi se maangta phire, chahe wo use de ya thukra de."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that Allah's Messenger (ﷺ) stated:</p>
<ul>
  <li><strong>Dignity of hard work:</strong> "Indeed, that one of you should collect a bundle of firewood and hoist it upon his back to earn his keep is far superior to begging from someone who might grant him or turn him away."</li>
</ul>`,
    summaryMessage: "Mehnatkash insaan Allah ka dost hai; mehnat ki kamai me izzat aur barkat dono hain.",
    summaryMessageEnglish: "Earnest labor protects a believer's self-respect; relying on handouts subjects one to uncertainty and humiliation."
  },
  {
    id: 23,
    narrator: "Riwayat hai: Husain bin Ali (رضي الله عنه) se, Hazrat Ali bin Abi Talib (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Ali (رضي الله عنه) ne farmaya ke Badr ke ghanimat me se mujhe ek oontni mili thi aur Rasoolullah (ﷺ) ne khums me se ek aur oontni di thi. Maine dono ko ek Ansari ke ghar ke bahar bithaya taake unpar 'Izkhar' (khushboodaar ghaas) laad kar sunaron ke haath bechoon aur uski qeemat se Hazrat Fatima (رضي الله عنها) ki shadi ka walima karoon:</p>
<ul>
  <li><strong>Hamzah ka qissa (sharab ki hurmat se pehle):</strong> "Ghar ke andar Hazrat Hamzah (sharab haraam hone se qabl) nasha me the. Ek gaane wali ne gaana gaya to Hamzah ne talwar utha kar meri dono oontniyon ke kohaan kaat dale aur unki kokh phad di. Maine Rasoolullah (ﷺ) se shikayat ki to Aap (ﷺ) Hazrat Hamzah ke paas tashreef laye aur narazgi ka izhar farmaya. Baad me sharab qatai taur par haraam kar di gayi."</li>
</ul>`,
    englishText: `<p>Husain bin 'Ali related from 'Ali bin Abi Talib (رضي الله عنه): "I received a she-camel from the spoils of Badr, and Allah's Messenger (ﷺ) gifted me another from the Khums. I had knelt both at the entrance of an Ansari house, intending to transport Idhkhir grass to sell to goldsmiths for financing my wedding banquet with Fatima."</p>
<ul>
  <li><strong>The incident before the prohibition of wine:</strong> "Inside that house, Hamzah bin 'Abdul-Muttalib was drinking wine (prior to its prohibition). Incited by a singing maidservant, Hamzah emerged with his sword and sliced the humps and flanks of my two camels. I appealed to the Prophet (ﷺ), who reprimanded Hamzah. Subsequently, alcohol was decisively and perpetually outlawed in Islam."</li>
</ul>`,
    summaryMessage: "Halal mehnat aur tijarat se shadi aur walime ke akhrajat poore karna sunnat hai; aur sharab har fasad ki jadh hai jise Islam ne haraam qarar diya.",
    summaryMessageEnglish: "Earning wedding banquet expenses through honest trade reflects noble character; the incident underscored the destructive harm of intoxicants prior to their ultimate prohibition."
  },
  {
    id: 24,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne Bahrain ki zameen Ansaar ko ata karne ka irada farmaya:</p>
<ul>
  <li><strong>Ansaar ka azeem eesaar:</strong> "Ansaar ne arz kiya: 'Ya Rasoolullah! Hum us waqt tak yeh zameen qabool nahi karenge jab tak aap hamare Muhajir bhaiyon ko bhi is jaisi zameen ata na farma dein.' Nabi Kareem (ﷺ) ne unke is eesaar ki tareef farmai aur farmaya: 'Mere baad tum dekhoge ke doosron ko tumpar tarjeeh di jayegi, pas tum sabr karna yahan tak ke tum (Hauz-e-Kausar par) mujhse aakar milo!'"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported: The Prophet (ﷺ) intended to apportion tracts of Bahrain's land to the Ansar:</p>
<ul>
  <li><strong>The sublime sacrifice of the Ansar:</strong> "The Ansar selflessly pleaded: 'We will not accept it until you grant our Emigrant brethren an equivalent share.' The Prophet (ﷺ) praised their altruism and prophesied: 'After me, you will witness personal preferences granted to others over you; therefore, remain steadfast and patient until you meet me at the Fount!'"</li>
</ul>`,
    summaryMessage: "Ansaar-e-Madinah ka eesaar tareekh-e-insaniyat me be-misaal hai; aur dunyawe tangi par sabr aakhirat ke azeem inamat ka zamin hai.",
    summaryMessageEnglish: "The legendary altruism of the Ansar toward their brethren remains unparalleled; enduring worldly disparities with patience guarantees reunion at the Prophet's Fount."
  },
  {
    id: 25,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Bahrain ki zameen aur Ansaar ko sabr ki talqeen ke silsile me:</p>
<ul>
  <li><strong>Hukm-e-Nabawi:</strong> "Nabi Kareem (ﷺ) ne Ansaar ko bulaya taake Bahrain ki zameen unke naam likhein. Ansaar ne arz kiya: 'Agar aap hamein dete hain to hamare Quraishi bhaiyon ke liye bhi aisi hi dastawaiz likh dijiye.' Rasoolullah (ﷺ) ke paas us waqt itni zameen na thi, to Aap (ﷺ) ne farmaya: 'Mere baad tum dunya me be-insaafi aur tarjeeh dekhoge, pas sabr karna yahan tak ke mujhse aa milo!'"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) narrated:</p>
<ul>
  <li><strong>Counsel to endure patiently:</strong> "The Prophet (ﷺ) summoned the Ansar to grant them Bahrain's land. They appealed: 'If you grant this to us, write an identical deed for our Quraishi brothers.' Lacking sufficient allotments then, the Prophet comforted them: 'You will indeed encounter favoritism after me; be patient until you meet me!'"</li>
</ul>`,
    summaryMessage: "Haqooq ke maamle me sabr aur akhirat ki umeed rakhna momin ka asool hona chahiye.",
    summaryMessageEnglish: "Patience in the face of perceived worldly inequity secures eternal triumph upon meeting the Prophet at the Fount."
  },
  {
    id: 26,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne oontni ke huqooq ke baare me farmaya:</p>
<ul>
  <li><strong>Ghaat par doodh dohna:</strong> "Oontni ka ek haq yeh bhi hai ke use paani ke ghaat par doha jaye (taake wahan aane wale miskeen aur ghareeb log bhi uska taaza doodh pee sakein aur faida utha sakein)."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>Milking at the watering station:</strong> "One of the recognized rights of the she-camel is that she should be milked at the watering place (so that traveling paupers and thirsty wayfarers present may partake freely of the fresh milk)."</li>
</ul>`,
    summaryMessage: "Maweshiyon ka doodh ghaat par dohna sadqah aur ghareebon ki dastar-khwani ka sabab banta hai.",
    summaryMessageEnglish: "Milking livestock at public watering spots allows poor wayfarers to share in the fresh milk as a spontaneous act of hospitality."
  },
  {
    id: 27,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Khajoor ke darakhton ki farokht ke silsile me Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Baar-aawar drakhton ka hukm:</strong> "Jis shakhs ne aise khajoor ke darakht beche jinme gabha (gard/pollination) lag chuka ho, to unka phal bechne wale ka hoga; illa yeh ke khareedaar phal lene ki shart laga le. Aur jo shakhs koi ghulam beche jiske paas maal ho, to wo maal bechne wale ka hoga siwaye iske ke khareedaar shart laga le."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Ownership of pollinated fruit:</strong> "Whoever sells date-palm trees after they have been pollinated, their fruit belongs to the seller unless the buyer explicitly stipulates otherwise. And whoever sells a slave who possesses personal wealth, that wealth belongs to the seller unless the buyer stipulates its inclusion."</li>
</ul>`,
    summaryMessage: "Gabh lagaye hue darakhton ka phal bechne wale ki mehnat ka nateeja hota hai isliye wahi uska maalik rehta hai jab tak shart na ho.",
    summaryMessageEnglish: "Pollinated date crops belong legally to the seller whose labor cultivated them, unless contractually stipulated otherwise by the buyer."
  },
  {
    id: 28,
    narrator: "Riwayat hai: Zaid bin Thabit (رضي الله عنه) se:",
    hinglishText: `<p>Bay' Al-Araya (kacchi khajooron ki farokht) ke mutalliq riwayat:</p>
<ul>
  <li><strong>Araya ki rukhsaat:</strong> "Nabi Kareem (ﷺ) ne 'Araya' me is baat ki rukhsaat (ijazat) ataa farmai ke darakht par lagi kacchi khajooron ka andaza laga kar unhe sookhi khajooron ke ewaz becha ja sakta hai (taake ghareeb log taaza khajoor kha sakein)."</li>
</ul>`,
    englishText: `<p>Zaid bin Thabit (رضي الله عنه) reported:</p>
<ul>
  <li><strong>The concession of 'Araya:</strong> "The Prophet (ﷺ) granted an exceptional concession in 'Araya transactions, permitting the barter of fresh dates on the tree for dry dates by estimation, easing seasonal fruit consumption for families."</li>
</ul>`,
    summaryMessage: "Aam halaat me khajoor ke badle khajoor andaze se bechna mana hai, magar Araya me zaroorat-mand logon ke liye shar'i riaayat di gayi hai.",
    summaryMessageEnglish: "While speculative date-for-date barter is generally barred, the contract of 'Araya offers a compassionate legal concession for families."
  },
  {
    id: 29,
    narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne muzir aur shubha wali tijaraton se mana farmaya:</p>
<ul>
  <li><strong>Mamnua tijaratein:</strong> "Nabi Kareem (ﷺ) ne Mukhabarah (batai ki ghalat shartein), Muhaqalah (kheti ko andaze se bechna) aur Muzabanah (darakht ke phal ko sookhe phal se bechna) se mana farmaya; aur phal ko us waqt tak bechne se mana farmaya jab tak wo aafat se mehfooz na ho jayein. Aur phal ko sirf naqad paison (dirham-o-dinaar) ke badle bechne ka hukm diya, siwaye Araya ke."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Prohibiting uncertain agricultural sales:</strong> "The Prophet (ﷺ) forbade the contracts of Mukhabarah, Muhaqalah, and Muzabanah, and barred selling fruits until they were securely free from blights. He prohibited exchanging unripe fruit except for hard currency, granting exception only to 'Araya."</li>
</ul>`,
    summaryMessage: "Phalon aur faslon ki khareed-o-farokht me jab tak paidaawar pak kar tayyar na ho jaye tab tak sauda karna qatai mamnoo hai.",
    summaryMessageEnglish: "Agricultural produce must mature safely beyond blight vulnerability before contracts are concluded to protect buyers from loss."
  },
  {
    id: 30,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Bay' Al-Araya ki paimayesh aur hadd ke mutalliq:</p>
<ul>
  <li><strong>Paanch Wasaq ki hadd:</strong> "Nabi Kareem (ﷺ) ne 'Araya' me kacchi khajoor ko sookhi khajoor ke badle andaze se bechne ki ijazat paanch wasaq (ya paanch wasaq se kam) ki hadd tak marhamat farmai."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضI الله عنه) reported:</p>
<ul>
  <li><strong>The ceiling for 'Araya:</strong> "The Prophet (ﷺ) permitted the sale of 'Araya fresh dates for ready dry dates by appraisal up to a strict limit of five Awsuq (or less than five Awsuq)."</li>
</ul>`,
    summaryMessage: "Shar'i rukhsaaton me bhi mehdood hadd (5 wasaq) ka ta'ayyun hota hai taake Riba aur kash-makash se bacha ja sake.",
    summaryMessageEnglish: "Even exceptional commercial dispensations operate within strict quantitative ceilings (five Wasqs) to forestall speculation."
  },
  {
    id: 31,
    narrator: "Riwayat hai: Rafi' bin Khadij aur Sahl bin Abi Hathmah (رضي الله عنهما) se:",
    hinglishText: `<p>Muzabanah aur Araya ke ehkamat ke silsile me:</p>
<ul>
  <li><strong>Muzabanah ki mumanat aur Araya ka istisna:</strong> "Rasoolullah (ﷺ) ne Muzabanah (phal ke badle phal ka tabadla) se mana farmaya; siwaye 'Araya' ke ke uske maalik ko ijazat di ke wo andaze se khajoor ka tabadla kar ke taaza phal kha sake."</li>
</ul>`,
    englishText: `<p>Rafi' bin Khadij and Sahl bin Abi Hathmah (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Muzabanah forbidden except 'Araya:</strong> "Allah's Messenger (ﷺ) strictly forbade Muzabanah (bartering fresh unharvested fruit for harvested dry fruit), exempting solely the contract of 'Araya to allow owners to exchange limited measures for fresh consumption."</li>
</ul>`,
    summaryMessage: "Muzabanah me andaze ki bina par sood aur jhagdhe ka khatra hota hai isliye mana hai, siwaye zaroorat-mand ke Araya ke.",
    summaryMessageEnglish: "General fruit barter is prohibited to avert usurious disparities and uncertainty, preserving 'Araya solely for domestic necessity."
  }
];

const hadithMap = new Map(book42Hadiths.map(h => [h.id, h]));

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

const chapterUpdates = [
  {
    matchTitle: "The Statement of Allāh تعالى: “… And We have made from water every living thing",
    num: 1,
    titleHinglish: "Allah Ta'ala ka farman: '...Aur Hamne paani se har jandaar cheez ko banaya, kya phir bhi wo imaan nahi layenge?' (Surah Al-Anbiya 21:30)",
    introHinglish: "Aur Allah Ta'ala ka farman: 'Bhala dekho to sahi jo paani tum peete ho, kya tumne use badal se barsaya hai ya Ham barsane wale hain? Agar Ham chahein to use khari (namkeen) bana dein, phir tum shukr kyun nahi ada karte?' (Surah Al-Waqi'ah 56:68-70)."
  },
  {
    matchTitle: "Giving water in charity, or as a gift",
    num: 2,
    titleHinglish: "Paani ka sadqah ya hiba karna aur kuyein ka waqf karna",
    introHinglish: "Hazrat Usman (رضي الله عنه) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: 'Kaun hai jo Beer-e-Romah (kuyan) khareed kar musalmanon ke aam faide ke liye waqf karega taake uska dol bhi doosre musalmanon ke dol jaisa ho?' Chunanche Hazrat Usman (رضي الله عنه) ne use khareed kar waqf kar diya."
  },
  {
    matchTitle: "Whoever said, “The owner of the water has the right",
    num: 3,
    titleHinglish: "Paani ka maalik khud sairaab hone ka pehla haqdaar hai aur faltu paani rokne ki mumanat"
  },
  {
    matchTitle: "If one digs a well and somebody falls in it",
    num: 4,
    titleHinglish: "Kuyein ya khaan me gir kar halak hone wale ka koi khoon-baha nahi"
  },
  {
    matchTitle: "Disputes and controversies about wells",
    num: 5,
    titleHinglish: "Kuyon aur zameen ke jhaghdon me jhooti qasam khane ki sakht waeed"
  },
  {
    matchTitle: "The sin of him who witholds water from travellers",
    num: 6,
    titleHinglish: "Raste ke musafiron se zayed paani rokne wale ka sakht gunah"
  },
  {
    matchTitle: "The dams of rivers",
    num: 7,
    titleHinglish: "Nehron ke bandh aur paani ki taqseem ke qawaneen"
  },
  {
    matchTitle: "The land near the source of water to be irrigated first",
    num: 8,
    titleHinglish: "Paani ke chashme ya dhaar ke qareeb wali oonchi zameen ko pehle serab karne ka haq"
  },
  {
    matchTitle: "The land to be covered with water up to the ankles",
    num: 9,
    titleHinglish: "Kheti me munderon aur takhnon tak paani bharne ke baad aage chhodna"
  },
  {
    matchTitle: "The superiority of providing water",
    num: 10,
    titleHinglish: "Paani pilane ki azeem fazilat chahe kutte ya bezaban janwar ko hi kyun na ho"
  },
  {
    matchTitle: "The owner of a tank or a leather water-container",
    num: 11,
    titleHinglish: "Hauz ya mashkeeze ke maalik ka bayan aur Hauz-e-Kausar ka tazkira"
  },
  {
    matchTitle: "Hima (private pasture)",
    num: 12,
    titleHinglish: "Charagah (Hima) sirf Allah aur Uske Rasool ke liye hai"
  },
  {
    matchTitle: "Drinking water by people and animals from rivers",
    num: 13,
    titleHinglish: "Daryaaon aur nehron se logon aur maweshiyon ka paani peena"
  },
  {
    matchTitle: "The selling of wood and grass",
    num: 14,
    titleHinglish: "Lakdiyan aur ghaas kaat kar bechna aur maangne se bachna"
  },
  {
    matchTitle: "The uncultivated pieces of land",
    num: 15,
    titleHinglish: "Ghair-aabaad zameeno ko ata karna aur Ansaar ka eesaar"
  },
  {
    matchTitle: "Documentation of the land grants",
    num: 16,
    titleHinglish: "Zameenon ki dastawaizat likhna aur aainda ke liye sabr ki wasiyat"
  },
  {
    matchTitle: "Milking she-camels at water places",
    num: 17,
    titleHinglish: "Oontniyon ko paani ke ghaat par dohna taake zaroorat-mand pee sakein"
  },
  {
    matchTitle: "To pass through a garden or to have a share in datepalms",
    num: 18,
    titleHinglish: "Gabh lagaye hue darakhton ka phal bechne wale ka haq hona aur Bay' Al-Araya",
    introHinglish: "Nabi Kareem (ﷺ) ne farmaya: 'Jo shakhs gabh lagane ke baad khajoor ke darakht beche to unka phal bechne wale ka hoga, aur use baagh me aane aur drakhton ko paani dene ka haq hasil hoga jab tak wo phal na tod le. Aur Araya ke maalik ko bhi aisa hi haq hasil hai.'"
  }
];

bookData.chapters = bookData.chapters.map((ch, idx) => {
  const match = chapterUpdates[idx];
  if (match) {
    return {
      ...ch,
      num: match.num,
      titleHinglish: match.titleHinglish || ch.titleHinglish || ch.title,
      introHinglish: match.introHinglish || ch.introHinglish || undefined
    };
  }
  return ch;
});

fs.writeFileSync(jsonPath, JSON.stringify(bookData, null, 2), 'utf8');
console.log('Book 42 updated successfully!');
