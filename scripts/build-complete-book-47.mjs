// scripts/build-complete-book-47.mjs
// Book 47: Partnership (كتاب الشركة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-47.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book47Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Jaysh-ul-Khabat (Samandar ke saahil par bheje gaye lashkar) ka waqia jisme teen sau (300) Sahaba shamil the aur ameer Hazrat Abu Ubaidah bin Al-Jarrah (رضي الله عنه) the:</p>
<ul>
  <li><strong>Toshey ki shirakat (Nahd):</strong> "Hum safar me the ke hamara rashan khatam hone laga. Abu Ubaidah ne hukm diya ke lashkar ka sara bacha-khucha tosha ek jagah jama kiya jaye. Sabne apni khajoorein jama keen aur Abu Ubaidah rozana thodi thodi taqseem karte the yahan tak ke aakhir me rozana sirf ek ek khajoor milne lagi. Maine pucha: 'Ek khajoor se kya banta tha?' Hazrat Jabir ne farmaya: 'Jab wo bhi khatam ho gayi tab hamein uski qadar maloom hui!'"</li>
  <li><strong>'Anbar' machhli ka milna:</strong> "Phir jab hum saahil-e-samandar pohnche to wahan pahad jaisi azeem-ush-shaan machhli (Anbar) mili. Pure lashkar ne atharah (18) din tak usme se khaya aur tel nikala. Phir Abu Ubaidah ne uski do pasliyan zameen me gaadheen aur oont par sawaar shakhs uske neeche se bila chhue guzar gaya!"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported regarding the Expedition of the Coast (Jaysh-ul-Khabat) comprising three hundred men led by Abu 'Ubaidah bin Al-Jarrah:</p>
<ul>
  <li><strong>Pooling provisions (Nahd):</strong> "As provisions depleted, Abu 'Ubaidah ordered all remaining rations to be pooled collectively. He rationed it out in small quantities until each warrior received only one date daily. A listener asked: 'What benefit could a single date provide?' Jabir answered: 'We realized its immense worth when even that single date was exhausted!'"</li>
  <li><strong>The giant whale ('Anbar):</strong> "Upon reaching the seashore, we discovered a massive sea creature resembling a small mountain ('Anbar). The entire army consumed its meat and oil for eighteen days. Abu 'Ubaidah mounted two of its ribs upright into the sand, and a rider atop a saddled camel rode beneath the archway without touching them!"</li>
</ul>`,
    summaryMessage: "Tangi aur safar ke waqt apna tosha aur khana aapas me mila kar hisse-daari (Nahd) karna azeem Islami bhai-chara aur sunnat hai.",
    summaryMessageEnglish: "Pooling collective provisions equitably during hardship and journeys (Nahd) represents a supreme manifestation of mutual solidarity."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Salamah bin Al-Akwa' (رضي الله عنه) se:",
    hinglishText: `<p>Safar ke dauran rashan khatam hone par Sahaba ne Rasoolullah (ﷺ) se oont zibah karne ki ijazat maangi:</p>
<ul>
  <li><strong>Hazrat Umar ki maslehat aur barkat:</strong> "Nabi Kareem (ﷺ) ne ijazat de di thi, magar Hazrat Umar (رضي الله عنه) ne arz kiya: 'Ya Rasoolullah! Agar sawariyan zibah kar lein to safar kaise tay hoga? Aap sabka bacha hua tosha ek chadar par jama karwayein aur usme barkat ki dua farmayein!' Chunanche sabne thoda thoda rashan jama kiya, Nabi (ﷺ) ne barkat ki dua farmai aur pure lashkar ne apne saare bartan bhar liye aur khub sair ho kar khaya!"</li>
</ul>`,
    englishText: `<p>Salamah bin Al-Akwa' (رضي الله عنه) reported: During an arduous expedition, provisions ran out, and troops sought permission from the Prophet (ﷺ) to slaughter their transport camels:</p>
<ul>
  <li><strong>'Umar's counsel and miraculous barakah:</strong> "'Umar intervened: 'O Messenger of Allah, how shall we traverse the desert if mounts are slaughtered? Rather, command them to pool their remnants and invoke Allah's blessings over them.' The Prophet gathered the scarce morsels upon a leather sheet and supplicated; the food multiplied miraculously until every soldier filled his saddlebag to capacity!"</li>
</ul>`,
    summaryMessage: "Zati asason ko zaya karne ke bajaye mushtarak barkat aur dua ke zariye masail hal karna aala hikmat hai.",
    summaryMessageEnglish: "Preserving core productive assets by pooling meager provisions and seeking divine blessing resolves crises with enduring wisdom."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Rafi' bin Khadij (رضي الله عنه) se:",
    hinglishText: `<p>Sahaba-e-Karam ka Asr ke baad mushtarak oont zibah karne ka mamool:</p>
<ul>
  <li><strong>Das hisson me taqseem:</strong> "Hum Nabi Kareem (ﷺ) ke sath Asr ki namaz ada karte aur oont zibah karte, jiska gosht barabar das hisson me taqseem kiya jata tha, aur hum suraj ghurub hone se pehle paka hua gosht tanawul farma lete the."</li>
</ul>`,
    englishText: `<p>Rafi' bin Khadij (رضي الله عنه) reported:</p>
<ul>
  <li><strong>Equal ten-part division:</strong> "We would perform the 'Asr prayer with the Prophet (ﷺ) and slaughter a camel whose meat was apportioned equally into ten portions, and we would partake of the cooked meat before sunset."</li>
</ul>`,
    summaryMessage: "Bade janwar (oont) me barabar hissa-daari kar ke aapas me taqseem karna aur mil kar khana jaiz aur pasandeeda hai.",
    summaryMessageEnglish: "Apportioning joint livestock into equal shares among partners and consuming it collectively is legally recognized."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne Ash'ari qabeele ke aapas ke eesaar aur shirakat ki azeem tareef farmai:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jab Ash'ariyon ke paas ghazwat me rashan kam pad jata hai, ya Madinah me unke ahal-o-ayaal ka khana tang ho jata hai, to wo apna sara bacha-khucha khana ek chadar me jama kar lete hain, phir ek hi paimane se naap kar aapas me barabar baant lete hain. Pas wo log mujhse hain aur main unse hoon!"</li>
</ul>`,
    englishText: `<p>Abu Musa Al-Ash'ari (رضI الله عنه) reported that the Prophet (ﷺ) extolled the fraternal cooperation of the Ash'arites:</p>
<ul>
  <li><strong>The Ash'arite solidarity:</strong> "When the provisions of the Ash'arite tribe run low in battles, or their families face scarcity in Medina, they gather all remaining foodstuffs upon a single cloth and distribute it among themselves equally using a single measuring vessel. Therefore, these people are from me, and I am from them!"</li>
</ul>`,
    summaryMessage: "Mushkil waqt me mushtarak tosha jama kar ke barabar taqseem karna itna pasandeeda amal hai ke Nabi (ﷺ) ne ise apna kirdar qarar diya.",
    summaryMessageEnglish: "Pooling food reserves during scarcity and dividing them equally is so beloved to the Prophet that he identified himself with those who practice it."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Abu Bakr Siddiq (رضي الله عنه) ne Zakat ke jo farameen likh kar bheje the:</p>
<ul>
  <li><strong>Mushtarak maal ki zakat:</strong> "Do shareek jinka maal (bakriyan ya maweshi) aapas me mila hua ho, wo zakat ki adaigi ke baad apne darmiyan barabari ke sath hisaab barabar kar lein (yani dono shareek apne hisse ke mutabiq zakat ka bojh aapas me baantein)."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported that Abu Bakr As-Siddiq issued the official rulings on Zakat ordained by the Prophet:</p>
<ul>
  <li><strong>Zakat on co-owned flocks:</strong> "'Two partners holding livestock in joint partnership must reconcile their Zakat liability equally between them according to their individual shares after the levy has been paid.'"</li>
</ul>`,
    summaryMessage: "Shirakat me zakat dono shareekon par unki milkiyat ke mutabiq aaid hoti hai aur hisaab me barabari rakhi jati hai.",
    summaryMessageEnglish: "Co-owners of combined livestock must equitably adjust and apportion mandatory Zakat assessments based on their respective stakes."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abayah bin Rifa'ah apne dada Rafi' bin Khadij (رضي الله عنه) se:",
    hinglishText: `<p>Zul-Hulaifah me ghanimat ke janwaron ki taqseem ke silsile me:</p>
<ul>
  <li><strong>Das bakriyan ek oont ke barabar:</strong> "Nabi Kareem (ﷺ) ne ghanimat ke janwaron ki taqseem farmate hue das bakriyon ko ek oont ke barabar qayam farmaya. Ek oont bhaag gaya to ek shakhs ne teer maar kar use roak diya. Nabi (ﷺ) ne farmaya: 'Inme baaz janwar wehshi janwaron ki tarah be-qaboo ho jaate hain, to jo be-qaboo ho jaye uske sath aisa hi karo.' Aur dhaar-daar cheez se zibah karne ki ijazat di siwaye daant aur naakhun ke."</li>
</ul>`,
    englishText: `<p>'Abayah bin Rifa'ah related from his grandfather Rafi' bin Khadij (رضي الله عنه):</p>
<ul>
  <li><strong>Ten sheep equal to one camel:</strong> "The Prophet (ﷺ) distributed war spoils at Dhul-Hulaifah, assessing ten sheep as equivalent in value to one camel. When a rogue camel bolted, an archer shot an arrow bringing it down. The Prophet instructed: 'Some of these beasts bolt like wild game; treat them accordingly.' He permitted slaughtering with sharp objects causing blood to flow, barring teeth and fingernails."</li>
</ul>`,
    summaryMessage: "Ghanimat aur shirakat me ek oont ko das bakriyon ke barabar hissa qarar diya ja sakta hai; aur zibah me dhaar-daar hathiyar zaroori hai.",
    summaryMessageEnglish: "In distributive partnerships, one camel corresponds equitably to ten sheep; lawful slaughter requires blood-letting instruments."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Mushtarak khane me aadaab aur dhyan rakhne ke mutalliq:</p>
<ul>
  <li><strong>Ijazat ke baghair do do khajoor na khana:</strong> "Nabi Kareem (ﷺ) ne is baat se mana farmaya ke koi shakhs jamaat ke sath khate waqt ek sath do do khajoorein utha kar khaye, jab tak ke wo apne shareek bhaiyon se ijazat na le le."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Table manners in shared meals:</strong> "The Prophet (ﷺ) decreed that no one sharing a common plate should eat two dates at a time without obtaining prior permission from his dining companions."</li>
</ul>`,
    summaryMessage: "Mushtarak dastarkhwan par lalach aur auro ke hisse par daka daalne se bachna Islami aadaab ka lazmi hissa hai.",
    summaryMessageEnglish: "Exercising courteous self-restraint and avoiding greedy double portions during shared meals preserves equity and respect."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Jabalah bin Suhaim (رحمه الله) se, Hazrat Ibn Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Madinah me qahet ke ayyam me Hazrat Ibn Umar (رضي الله عنهما) ne farmaya:</p>
<ul>
  <li><strong>Hukm-e-Nabawi:</strong> "Ek sath do do khajoorein mila kar na khao; kyunki Nabi Kareem (ﷺ) ne mushtarak dawat me sathiyon ki ijazat ke baghair do do khajoor khane se mana farmaya hai."</li>
</ul>`,
    englishText: `<p>Jabalah bin Suhaim related from Ibn 'Umar (رضي الله عنهما):</p>
<ul>
  <li><strong>The prohibition:</strong> "'Do not consume two dates simultaneously, for Allah's Messenger (ﷺ) strictly forbade taking double dates in shared dining unless one secures permission from his fellow brothers.'"</li>
</ul>`,
    summaryMessage: "Shareekon ke darmiyan khane peene me insaaf aur khushgawari barqarar rakhna deeni zimmedari hai.",
    summaryMessageEnglish: "Upholding decorum and mutual consent in shared sustenance prevents subtle resentment among partners."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Nafi' (رحمه الله) se, Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Mushtarak ghulam me apna hissa azaad karne ke silsile me Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Mukammal azaadi ka qanoon:</strong> "Jis shakhs ne kisi mushtarak ghulam me se apna hissa azaad kiya, agar uske paas itna maal ho jo ghulam ki adilana qeemat ke barabar ho, to doosre shareekon ko unka hissa ada kar ke ghulam ko mukammal azaad karwaya jayega; warna wo utna hi azaad hoga jitna hissa azaad kiya gaya."</li>
</ul>`,
    englishText: `<p>Nafi' reported from Abdullah bin 'Umar (رضي الله عنهما) that Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Emancipating shared slaves:</strong> "Whoever manumits his partial share in a jointly-owned slave, if he possesses sufficient wealth to cover the equitable fair-market value of the remaining shares, the co-owners must be bought out and the slave freed completely; otherwise, he is freed only according to his fraction."</li>
</ul>`,
    summaryMessage: "Islam ghulami ko khatam karne aur azaadi ko mukammal karne ki poori targheeb deta hai, bashart-e-ke doosre shareek ka maali haq na maara jaye.",
    summaryMessageEnglish: "Islamic law encourages complete emancipation in shared ownership by buying out partners at fair market value."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Mushtarak ghulam ki azaadi aur 'Istis'a' (kama kar azaadi hasil karna):</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jis shakhs ne mushtarak ghulam me apna hissa azaad kiya, agar uske paas maal ho to use poora azaad karwaye; aur agar uske paas maal na ho to ghulam ki munsifana qeemat lagai jaye aur use munasib mehnat-mazdoori karne ka mauqa diya jaye taake wo apni baaqi azaadi ki qeemat kama kar ada kar sake, bila kisi zyadati ke!"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضI الله عنه) reported that the Prophet (ﷺ) stated:</p>
<ul>
  <li><strong>Facilitating self-emancipation (Istis'a):</strong> "Whoever emancipates his share in a co-owned slave is bound to free him entirely if affluent; if he lacks funds, the slave's value must be justly assessed, and he should be granted the opportunity to work and earn his remaining ransom without excessive burden!"</li>
</ul>`,
    summaryMessage: "Shareek ki tangdasti ki soorat me ghulam ko khud kama kar azaad hone ki sahoolat dena adal aur rehmat hai.",
    summaryMessageEnglish: "Empowering a partially-freed individual to earn his own liberty through reasonable labor balances property rights with freedom."
  },
  {
    id: 11,
    narrator: "Riwayat hai: An-Nu'man bin Bashir (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne muashrati zimmedari aur shirakat ki be-misaal tamseel bayan farmai:</p>
<ul>
  <li><strong>Kashti walon ki misaal:</strong> "Allah ki hudood par qayam rehne wale aur unhe todne wale logon ki misaal un logon jaisi hai jinhone ek do-manzila kashti me qura-andaazi (qurah) daali. Baaz ko upar ki manzil mili aur baaz ko neeche ki. Neeche wale jab paani lene jaate to upar walon ke paas se guzarna padta. Unhone socha: 'Kyun na hum apne hisse ke penday me ek suraakh kar lein taake upar walon ko takleef na ho!' Ab agar upar wale unhe unki marzi par chhod dein to kashti doob jayegi aur sab halak ho jayenge; aur agar unka haath pakad lein to wo bhi bach jayenge aur sabke sab nijaat pa jayenge!"</li>
</ul>`,
    englishText: `<p>An-Nu'man bin Bashir (رضي الله عنهما) reported that the Prophet (ﷺ) delivered an extraordinary parable on collective responsibility:</p>
<ul>
  <li><strong>The parable of the ship:</strong> "The likeness of the one who upholds Allah's limits and the one who transgresses them is like people who drew lots for berths on a two-deck ship. Some settled upon the upper deck and others below. When those on the lower deck needed water, they had to traverse the upper deck. They reasoned: 'Let us bore a hole through our bottom floor so as not to bother those above us.' If the upper passengers leave them to execute their scheme, all will drown together; but if they seize their hands and restrain them, they will save them and all will survive!"</li>
</ul>`,
    summaryMessage: "Maashra ek kashti ki tarah hai; kisi ko gunah aur zulm ki ijazat dena sabki tabahi ka sabab banta hai, isliye amr bil-maroof farz hai.",
    summaryMessageEnglish: "Society is a shared vessel; allowing individuals to breach moral and legal boundaries brings collective ruin; mutual accountability ensures survival."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Urwah bin Az-Zubair (رحمه الله) se, Hazrat Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Yateem ladkiyon ke sath shirakat aur nikah ke mutalliq Surah An-Nisa ki aayat ki wazahat:</p>
<ul>
  <li><strong>Yateem ka maal aur adal:</strong> "Hazrat Aisha (رضي الله عنها) ne farmaya: Yeh aayat us sarparast ke baare me hai jiske paas koi yateem ladki ho aur wo uske maal aur baagh me shareek ho. Sarparast uske husn ya maal ki lalach me usse kam mahr par nikah karna chahe. To Allah Ta'ala ne mana farmaya ke jab tak poora munsifana mahr na do tab tak nikah na karo, ya kisi doosri aurat se nikah kar lo."</li>
</ul>`,
    englishText: `<p>'Urwa bin Az-Zubair related that 'Aisha (رضي الله عنها) explained the verse on orphan wards (Surah An-Nisa 4:3):</p>
<ul>
  <li><strong>Protecting vulnerable wards in joint estates:</strong> "'Aisha clarified: This verse pertains to a guardian possessing an orphan maiden who co-owns an orchard or estate with him. Attracted by her wealth, he seeks to marry her while undervaluing her dowry. Allah forbade this, decreeing that unless he grants her the full customary dowry of her peers, he must marry other women instead."</li>
</ul>`,
    summaryMessage: "Yateemon ke sath shirakat me unke maal aur mahr me kisi qisam ki kami karna sakht haraam aur zulm hai.",
    summaryMessageEnglish: "Exploiting vulnerable orphan wards by shortchanging their dowries or co-owned assets is severely prohibited in the Quran."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne mushtarak jaedad me Shuf'ah (haq-e-shuf'ah) ka faisla farmaya:</p>
<ul>
  <li><strong>Shuf'ah ka qanoon:</strong> "Nabi Kareem (ﷺ) ne har aisi jaedad me Shuf'ah ka haq muqarrar farmaya jo taqseem na hui ho; lekin jab hadd-bandi ho jaye aur raaste alag alag muqarrar ho jayein, to phir Shuf'ah ka haq baaqi nahi rehta."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Preemption in undivided joint property:</strong> "The Prophet (ﷺ) decreed the right of preemption (Shuf'ah) in every undivided joint property; but once boundaries are demarcated and pathways differentiated, no preemption remains."</li>
</ul>`,
    summaryMessage: "Mushtarak aur ghair-taqseem shuda jaedad me shareek ko pehle khareedne ka haq hasil hai taake naye ajnabi se takleef na pohnche.",
    summaryMessageEnglish: "Preemption safeguards co-owners in undivided real estate from undesirable outside buyers; once demarcated, preemption dissolves."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Shuf'ah ka haq har aisi cheez me jaiz hai jo aapas me mushtarak ho (jaise zameen ya makaan); lekin jab zameen taqseem ho jaye aur raaste judaa ho jayein to koi Shuf'ah nahi."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported that the Prophet (ﷺ) stated:</p>
<ul>
  <li><strong>Demarcation terminates preemption:</strong> "The right of preemption applies to every joint undivided property; but once the land is partitioned and pathways are set, the right of preemption ceases."</li>
</ul>`,
    summaryMessage: "Taqseem-e-jaedad ke baad har maalik mukammal azaad ho jata hai aur Shuf'ah khatam ho jata hai.",
    summaryMessageEnglish: "Official physical partitioning and separate road access conclude preemption rights, granting absolute disposal freedom."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Sulaiman bin Abu Muslim (رحمه الله) se, Abu Al-Minhal (رحمه الله) se:",
    hinglishText: `<p>Sarafah (currency exchange) aur sonay-chandi ki shirakat ke silsile me:</p>
<ul>
  <li><strong>Naqad-ba-naqad ka shar'i usool:</strong> "Maine aur mere shareek ne kuch cheezein naqad aur udhaar khareedeen. Jab humne Hazrat Bara bin Azib aur Zaid bin Arqam se pucha to unhone farmaya: 'Humne bhi Nabi (ﷺ) ke daur me aisa kiya tha to Aap (ﷺ) ne farmaya: Jo len-den dast-ba-dast (naqad) hua ho use le lo, aur jo udhaar par hua ho use chhod do (kyunki sonay-chandi me udhaar sood hai)!'"</li>
</ul>`,
    englishText: `<p>Sulaiman bin Abu Muslim related that Abu Al-Minhal said:</p>
<ul>
  <li><strong>Hand-to-hand currency rules:</strong> "My partner and I bought goods partly in cash and partly on credit. When we consulted Al-Bara' bin 'Azib and Zaid bin Al-Arqam, they replied: 'We did the same during the Prophet's lifetime and he instructed: Retain what was exchanged hand-to-hand immediately, and annul whatever was transacted on credit (as currency credit constitutes Riba)!'"</li>
</ul>`,
    summaryMessage: "Sarafah aur currency ke tabadle me fauri qabza shart hai; isme udhaar karna Riba (sood) ban jata hai.",
    summaryMessageEnglish: "Currency and precious metal exchange require instantaneous mutual possession; deferred settlement constitutes prohibited usury."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Khaibar ki zameen par kheti aur phal ki shirakat:</p>
<ul>
  <li><strong>Nisf paidaawar par muzara'at:</strong> "Rasoolullah (ﷺ) ne Khaibar ki zameen wahan ke Yahood ko is shart par batai par di ke wo isme mehnat aur kheti karenge aur uski paidaawar aur phal ka aadha hissa unka hoga."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>The Khaibar agrarian treaty:</strong> "Allah's Messenger (ﷺ) leased the farmland of Khaibar to its Jewish cultivators on the terms that they labor upon it and retain half of all harvested produce and dates."</li>
</ul>`,
    summaryMessage: "Fasal aur phal me nisf hisse-daari ki bunyad par shirakat karna bil-ittefaq jaiz hai.",
    summaryMessageEnglish: "Profit-and-produce sharing partnerships in agricultural estates (Muzara'ah) are fully valid under Islamic jurisprudence."
  },
  {
    id: 17,
    narrator: "Riwayat hai: 'Uqbah bin 'Amir (رضي الله عنه) se:",
    hinglishText: `<p>Sahaba me qurbaani ke janwar taqseem karne ki wakalat aur shirakat:</p>
<ul>
  <li><strong>Taqseem ke baad bacha hua bachha:</strong> "Rasoolullah (ﷺ) ne unhe bakriyan deen taake Sahaba me taqseem karein. Taqseem ke baad ek saal se kam umr ka bakre ka bachha (Jadha') bach gaya. Nabi (ﷺ) ne farmaya: 'Ise tum khud apni taraf se qurbaani kar lo.'"</li>
</ul>`,
    englishText: `<p>'Uqba bin 'Amir (رضي الله عنه) reported:</p>
<ul>
  <li><strong>The remaining kid:</strong> "Allah's Messenger (ﷺ) entrusted him with sheep to distribute among his companions for sacrifice, and a young male kid remained. The Prophet instructed: 'Offer it as a sacrifice on your own behalf.'"</li>
</ul>`,
    summaryMessage: "Mushtarak taqseem ke baad maalik ki ijazat se bacha hua hissa wakeel ko ata kiya ja sakta hai.",
    summaryMessageEnglish: "Surplus property remaining after authorized collective distribution may be lawfully gifted to the distributing agent."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Zuhrah bin Ma'bad apne dada Abdullah bin Hisham (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Abdullah bin Hisham (رضي الله عنه) ko unki walida Zainab bint Humaid bachpan me Rasoolullah (ﷺ) ke paas le gayeen aur arz kiya: 'Ya Rasoolullah! Isse bai'at le lijiye.' Aap (ﷺ) ne farmaya: 'Yeh abhi chota hai.' Phir Aap (ﷺ) ne unke sar par haath phera aur barkat ki dua farmai:</p>
<ul>
  <li><strong>Tijarat me barkat ki shirakat:</strong> "Baad me jab Abdullah bin Hisham bazaar ja kar galla khareedte to Hazrat Ibn Umar aur Hazrat Ibn Az-Zubair (رضي الله عنهم) unse kehte: 'Hamein bhi apne sath tijarat me shareek kar lo; kyunki Rasoolullah (ﷺ) ne tumhare liye barkat ki dua farmai hai!' Chunanche wo unhe shareek karte aur itna munafa hota ke pura lada hua oont nafa me mil jata aur wo use ghar bhej dete!"</li>
</ul>`,
    englishText: `<p>Zuhrah bin Ma'bad related from his grandfather Abdullah bin Hisham (رضي الله عنه): "His mother Zainab bint Humaid presented him to the Prophet (ﷺ) in infancy asking for his pledge of allegiance. The Prophet stated: 'He is yet young,' stroked his head, and prayed for divine blessing upon him."</p>
<ul>
  <li><strong>Seeking partnership with the blessed trader:</strong> "In later years, when Abdullah bin Hisham traded grain in the bazaar, Ibn 'Umar and Ibn Az-Zubair would approach him insisting: 'Make us partners in your transaction, for Allah's Messenger prayed for barakah for you!' He partnered with them, and their trade yielded entire camel-loads of pure profit to dispatch home!"</li>
</ul>`,
    summaryMessage: "Nek aur mubarrak logon ke sath tijarat me shirakat karna barkat aur azeem khair ka sabab banta hai.",
    summaryMessageEnglish: "Partnering in business with pious, blessed individuals attracts divine barakah and commercial prosperity."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne mushtarak ghulam ke baare me farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jisne mushtarak ghulam me apna hissa azaad kiya, agar uske paas baaqi qeemat ada karne ke liye kafi maal ho to munsifana qeemat laga kar shareekon ko unka hissa de aur ghulam ko poora azaad kare!"</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that the Prophet (ﷺ) stated:</p>
<ul>
  <li><strong>Universal emancipation rule:</strong> "Whoever manumits his portion in a jointly held slave, it is mandatory upon him to emancipate the slave completely if he possesses funds to pay his partners their justly assessed shares."</li>
</ul>`,
    summaryMessage: "Mushtarak milkiyat me kisi ke hisse ko azaad karne par baaqi hissa khareed kar poori azaadi dilwana aala deeni maqsad hai.",
    summaryMessageEnglish: "Complete personal liberty takes legal priority; solvent partners must compensate co-owners to consummate freedom."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jisne mushtarak ghulam me apna hissa azaad kiya, agar uske paas maal ho to use poora azaad karwaye; warna ghulam ke liye munasib kaam talash kiya jaye taake wo apni azaadi ke paise kama sake, bina uspar bojh daale."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضI الله عنه) reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>Facilitating buyout through labor:</strong> "Whoever manumits his fraction of a shared slave must free him fully if wealthy; otherwise, reasonable labor must be arranged for the slave to earn the remaining ransom without excessive strain."</li>
</ul>`,
    summaryMessage: "Insaani azaadi ke liye munasib sahoolat aur kamaai ka mauqa dena Islami adal ka hissa hai.",
    summaryMessageEnglish: "Providing humane working opportunities to allow bonded individuals to earn their liberty exemplifies Islamic justice."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Hajjat-ul-Wida me qurbaani ke janwaron (Hady) ki shirakat ka bayaan:</p>
<ul>
  <li><strong>Ali (رضي الله عنه) ka shareek hona:</strong> "Hazrat Ali (رضي الله عنه) Yemen se tashreef laye aur unhone wahi niyat ki jo Nabi (ﷺ) ki thi. Rasoolullah (ﷺ) ne Hazrat Ali ko apne Hady (qurbaani ke janwaron) me barabar ka shareek banaya aur dono ne mil kar qurbaani pesh farmai."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported regarding the Farewell Pilgrimage:</p>
<ul>
  <li><strong>Sharing the sacrificial camels (Hady):</strong> "Hazrat 'Ali arrived from Yemen having assumed Ihram with an open intention matching the Prophet's. Allah's Messenger (ﷺ) invited 'Ali to become a full co-partner in his sacrificial camels (Hady), offering the sacrifice together."</li>
</ul>`,
    summaryMessage: "Ibadat aur qurbaani ke bade janwaron (oont/gaaye) me aapas me shareek hona bil-ittefaq jaiz aur sunnat hai.",
    summaryMessageEnglish: "Co-partnering in large sacrificial livestock during pilgrimage represents authenticated Prophetic practice."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Abayah bin Rifa'ah apne dada Rafi' bin Khadij (رضي الله عنه) se:",
    hinglishText: `<p>Ghanimat ke janwaron ki taqseem aur zibah ke tareeqe ke silsile me:</p>
<ul>
  <li><strong>Ek oont das bakriyon ke barabar:</strong> "Nabi Kareem (ﷺ) ne das bakriyon ko ek oont ke barabar taqseem farmaya. Jab pucha gaya ke kya dhaar-daar sarkannday (reeds) se zibah kar sakte hain, to farmaya: 'Haan! Har wo cheez jo khoon baha de aur uspar Allah ka naam liya gaya ho usse zibah kiya hua janwar khao; siwaye daant aur naakhun ke!'"</li>
</ul>`,
    englishText: `<p>'Abayah bin Rifa'ah related from his grandfather Rafi' bin Khadij (رضي الله عنه):</p>
<ul>
  <li><strong>Valuation and valid instruments:</strong> "The Prophet (ﷺ) distributed war spoils equating one camel to ten sheep. When asked if reeds could be used for slaughtering, he approved: 'Whatever causes blood to flow while Allah's Name is invoked is lawful to consume, except teeth and fingernails!'"</li>
</ul>`,
    summaryMessage: "Janwaron ki munsifana qeemat tay karna aur shariat ke mutabiq khoon bahane wale aalaat se zibah karna lazim hai.",
    summaryMessageEnglish: "Equitable appraisal in shared distribution and ensuring proper blood-letting instruments during slaughter are essential requirements."
  }
];

const hadithMap = new Map(book47Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Khane aur toshey me shirakat (Nahd) aur ajnaas ki taqseem ka bayan",
    introHinglish: "Aur naap-tol wali cheezon ko baghair naap-tol ke ya naap-tol ke sath taqseem karna. Musalman 'Nahd' (safar me khana jama kar ke mil baant kar khana) me koi haraj nahi samajhte jisme baaz kam khayein aur baaz zyada. Aur sonay-chandi ki taqseem aur ek sath do khajoorein khane ka masla."
  },
  2: {
    titleHinglish: "Mushtarak maal ke shareekon par barabari ke sath Zakat aaid hona"
  },
  3: {
    titleHinglish: "Bakriyon aur maweshiyon ki barabar taqseem"
  },
  4: {
    titleHinglish: "Mushtarak dastarkhwan par sathiyon ki ijazat ke baghair do do khajoor na khana"
  },
  5: {
    titleHinglish: "Mushtarak jaedad ki munsifana qeemat tay kar ke azaad karwana"
  },
  6: {
    titleHinglish: "Taqseem aur hisson ke ta'ayyun ke liye qur'ah-andazi (draw lots) karna"
  },
  7: {
    titleHinglish: "Yateemon aur warison ke sath jaedad me shirakat aur unke huqooq"
  },
  8: {
    titleHinglish: "Zameen aur aqaar me hisse-daari aur Shuf'ah ka bayan"
  },
  9: {
    titleHinglish: "Jab shareek makaan ya zameen ko taqseem kar lein to Shuf'ah khatam ho jana"
  },
  10: {
    titleHinglish: "Sonay, chandi aur currency me shirakat aur naqad-ba-naqad ka usool"
  },
  11: {
    titleHinglish: "Khaibar me zameen aur phal ki nisf paidaawar par batai (Muzara'at)"
  },
  12: {
    titleHinglish: "Bakriyon ki munsifana taqseem aur qurbaani me hissa-daari"
  },
  13: {
    titleHinglish: "Khane aur aam tijarat me shirakat ka bayan",
    introHinglish: "Riwayat hai ke ek shakhs ne kisi cheez ki boli lagai aur doosre shakhs ne use khareedne ka isharah kiya, to Hazrat Umar (رضي الله عنه) ne us doosre shakhs ko pehle ka shareek qarar diya."
  },
  14: {
    titleHinglish: "Mushtarak ghulam ki azaadi me Istis'a (kama kar chhutkara pana)"
  },
  15: {
    titleHinglish: "Qurbaani ke janwaron (Hady aur Budn) me aapas me shareek hona"
  },
  16: {
    titleHinglish: "Taqseem-e-Ghanimat me das bakriyon ko ek oont ke barabar qarar dena"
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
console.log('Book 47 updated successfully!');
