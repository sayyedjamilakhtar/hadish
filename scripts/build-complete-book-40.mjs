// scripts/build-complete-book-40.mjs
// Book 40: Representation / Agency (كتاب الوكالة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-40.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book40Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Hazrat Ali bin Abi Talib (رضي الله عنه) se:",
    hinglishText: `<p>Hajj ke mauqe par qurbaani ke janwaron ki taqseem ke silsile me:</p>
<ul>
  <li><strong>Hukm-e-Nabawi:</strong> "Rasoolullah (ﷺ) ne mujhe hukm farmaya ke jin qurbaani ke oonton (Budn) ko maine zibah kiya hai, unke jhul (saddles) aur unki khaalein miskeeno me taqseem kar doon."</li>
</ul>`,
    englishText: `<p>Hazrat 'Ali bin Abi Talib (رضي الله عنه) reported regarding the distribution of sacrificial animals during Hajj:</p>
<ul>
  <li><strong>Prophetic instruction:</strong> "Allah's Messenger (ﷺ) ordered me to distribute among the needy the pack-saddles and hides of the sacrificial camels (Budn) that I had slaughtered on his behalf."</li>
</ul>`,
    summaryMessage: "Qurbaani ke janwar zibah karne aur unke gosht, khaal aur jhul ko taqseem karne ke liye kisi ko wakeel (deputy) banana jaiz hai.",
    summaryMessageEnglish: "It is lawful to appoint an agent (Wakeel) to slaughter sacrificial animals and distribute their meat, skins, and saddles to the poor."
  },
  {
    id: 2,
    narrator: "Riwayat hai: 'Uqbah bin 'Amir (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne unhe Sahaba ke darmiyan bakriyan taqseem karne ke liye wakeel banaya:</p>
<ul>
  <li><strong>Taqseem aur bachha hua janwar:</strong> "Nabi Kareem (ﷺ) ne unhe bakriyan deen taake wo Sahaba me taqseem kar dein. Taqseem ke baad ek saal se kam umr ka bakre ka bachha (Jadha') bach gaya. Unhone Nabi Kareem (ﷺ) ko bataya, to Aap (ﷺ) ne farmaya: 'Ise tum khud apni taraf se qurbaani kar lo.'"</li>
</ul>`,
    englishText: `<p>'Uqba bin 'Amir (رضي الله عنه) reported that the Prophet (ﷺ) appointed him as an agent to distribute sacrificial sheep among his companions:</p>
<ul>
  <li><strong>Distribution and the remaining kid:</strong> "After completing the distribution, a male kid (Jadha') remained. When he informed the Prophet (ﷺ), he instructed: 'Offer it as a sacrifice on your own behalf.'"</li>
</ul>`,
    summaryMessage: "Maalik ya murshid apne wakeel ko taqseem ke baad bache hue maal me se kuch inaam ke taur par ata kar sakta hai.",
    summaryMessageEnglish: "A principal may legally bestow surplus apportioned property upon an appointed agent as an exceptional personal grant."
  },
  {
    id: 3,
    narrator: "Riwayat hai: 'Abdur-Rahman bin 'Auf (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Abdur Rahman bin Auf (رضي الله عنه) aur Umayyah bin Khalaf ke darmiyan Makkah aur Madinah me ek doosre ki jaedad aur ahal-o-ayaal ki dekhbhaal (wakalat) ka muahida hua tha:</p>
<ul>
  <li><strong>Muahida aur Daur-e-Jahiliyat:</strong> "Maine aur Umayyah bin Khalaf ne likhit ahed kiya ke wo Makkah me meri jaedad ki dekhbhaal karega aur main Madinah me uske maal ki. Jab maine dastawaiz me 'Ar-Rahman' likha to usne kaha: 'Main Rahman ko nahi jaanta, apna purana jahiliyat wala naam (Abdu Amr) likho.' Chunanche maine wahi likha."</li>
  <li><strong>Ghazwa-e-Badr ka anjam:</strong> "Badr ke din jab Umayyah qaidi bana to maine use panah dene ki koshish ki, magar Hazrat Bilal (رضي الله عنه) ne use dekh liya aur Ansaar ko pukara. Umayyah ke purane mazalim ki bina par Ansaar ne aage badh kar use qatal kar diya, aur is koshish me meri taang par bhi talwar ka zakhm laga."</li>
</ul>`,
    englishText: `<p>'Abdur-Rahman bin 'Auf (رضي الله عنه) narrated that he established a reciprocal agency contract with Umaiyyah bin Khalaf to look after each other's property in Mecca and Medina:</p>
<ul>
  <li><strong>The pre-Islamic agreement:</strong> "I had a written covenant with Umaiyyah that he would manage my properties in Mecca while I managed his in Medina. When drafting it, he refused the name 'Ar-Rahman,' so I used my former pre-Islamic name 'Abdu 'Amr."</li>
  <li><strong>The Battle of Badr:</strong> "On the day of Badr, I sought to protect him as a captive, but Bilal spotted his former torturer and summoned the Ansar. Driven by his unrepented crimes, the Ansar executed Umaiyyah, and I sustained a sword cut to my leg while intervening."</li>
</ul>`,
    summaryMessage: "Maali amoor me ghair-muslim ko wakeel banana jaiz hai, lekin deeni aur shar'i hudood hamesha muqaddam rehti hain.",
    summaryMessageEnglish: "Secular agency contracts with non-Muslims are legally valid, while spiritual and moral allegiances retain ultimate primacy."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Abu Sa'eed Al-Khudri aur Abu Hurairah (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Khaibar par ek shakhs ko aamil (governor/wakeel) muqarrar kiya. Jab wo Madinah aaya to 'Janeeb' (umdah qisam ki khajoor) le kar hazir hua:</p>
<ul>
  <li><strong>Riba (Sood) ki roak-thaam:</strong> "Nabi Kareem (ﷺ) ne daryaft farmaya: 'Kya Khaibar ki saari khajoorein aisi hi hain?' Usne arz kiya: 'Nahi ya Rasoolullah! Hum ghatiya qisam ki do saa' khajoorein dekar aisi umdah khajoor ka ek saa' lete hain, ya teen saa' ke badle do saa' lete hain.' Is par Nabi Kareem (ﷺ) ne farmaya: 'Aisa hargiz na karo! Yeh aen Riba (sood) hai! Balke ghatiya khajoor ko pehle paison (dirham) ke badle becho, phir un paison se umdah khajoor khareedo.'"</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri and Abu Hurairah (رضي الله عنهما) reported: Allah's Messenger (ﷺ) appointed an agent to govern Khaibar. The governor returned to Medina bringing high-quality dates called 'Janib':</p>
<ul>
  <li><strong>Preventing Riba (usury):</strong> "The Prophet (ﷺ) asked: 'Are all dates of Khaibar like this?' The agent replied: 'No, we barter two Sa's of inferior dates for one Sa' of these superior dates, or three Sa's for two.' Thereupon the Prophet (ﷺ) rebuked: 'Do not do so, for this is pure Riba! Instead, sell the inferior dates for currency (dirhams), and then purchase the superior Janib dates with that cash.'"</li>
</ul>`,
    summaryMessage: "Ek hi jins ki cheezon ka barabar wazan ke baghair tabadla sood hai; halal tareeqah yeh hai ke pehle farokht kar ke qeemat se doosri cheez khareedi jaye.",
    summaryMessageEnglish: "Unequal barter of homogeneous commodities constitutes prohibited Riba; commodities must be sold for currency before purchasing alternative grades."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Ka'b bin Malik (رضي الله عنه) ke bete se, unke walid se:",
    hinglishText: `<p>Hamari bakriyan Sala' pahad par charha karti theen. Ek martaba hamari ek laundi ne dekha ke ek bakri marne ke qareeb hai, to usne fauran ek pathar tod kar (dhaar-daar bana kar) usse bakri ko zibah kar diya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) se daryaft:</strong> "Mere walid ne farmaya: 'Ise mat khana jab tak main Nabi Kareem (ﷺ) se daryaft na kar loon (ya kisi ko daryaft karne na bhej doon).' Chunanche unhone Nabi Kareem (ﷺ) se pucha to Aap (ﷺ) ne us bakri ko khane ki ijazat marhamat farmai."</li>
</ul>`,
    englishText: `<p>The son of Ka'b bin Malik reported from his father (رضي الله عنه): "Our sheep were grazing at Mount Sala'. A young maidservant saw a sheep on the verge of dying, so she broke a sharp stone and slaughtered it on the spot."</p>
<ul>
  <li><strong>Consulting the Prophet:</strong> "My father instructed: 'Do not eat of it until I consult the Prophet (ﷺ).' Upon inquiring, Allah's Messenger (ﷺ) explicitly permitted them to consume it, praising the prompt action to preserve the meat."</li>
</ul>`,
    summaryMessage: "Maal ko zaya hone se bachane ke liye wakeel ya charwahe ka fauri iqdaam karna jaiz hai; dhaar-daar pathar se zibah kiya gaya janwar halal hai.",
    summaryMessageEnglish: "An agent or shepherd is justified in taking immediate prudent action to prevent waste; livestock slaughtered with a sharp stone is fully halal."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ke zimme kisi shakhs ka ek khaas umr ka oont baaqi tha. Jab wo shakhs qarz talab karne aaya, to Aap (ﷺ) ne Sahaba se farmaya:</p>
<ul>
  <li><strong>Behtar adaigi:</strong> "Aap (ﷺ) ne farmaya: 'Ise iska oont ada kar do.' Sahaba ne dhoonda magar us umr ka oont na mila, balki usse badi umr aur behtar oont mila. Aap (ﷺ) ne farmaya: 'Yehi behtar oont use de do; kyunki tum me sabse behtareen shakhs wo hai jo qarz ki adaigi sabse achhe tareeqe se kare!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported: The Prophet (ﷺ) owed an individual a camel of a specific age. When the creditor arrived demanding repayment, the Prophet instructed his companions:</p>
<ul>
  <li><strong>Generous repayment:</strong> "'Deliver to him his due camel.' The companions searched but found only a camel older and superior in quality. The Prophet (ﷺ) instructed: 'Give it to him; for verily the best among you is the one who repays debts most handsomely!'"</li>
</ul>`,
    summaryMessage: "Qarz ada karte waqt bila mashroot tay kiye apni khushi se behtar cheez wapas karna aala akhlaq aur sunnat hai.",
    summaryMessageEnglish: "Repaying a loan with superior quality goods voluntarily and without prior stipulation reflects exemplary moral excellence and Sunnah."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Ek shakhs Nabi Kareem (ﷺ) ke paas apna qarz mangne aaya aur sakht lehje me baat karne laga. Sahaba-e-Karam ne use danta ya pakadna chaha, to Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Haqdaar ki aawaz:</strong> "Aap (ﷺ) ne farmaya: 'Ise chhod do! Kyunki jiska haq hota hai uski zuban me thodi sakhti hoti hai.' Phir farmaya: 'Ise iska oont de do.' Sahaba ne arz kiya: 'Ya Rasoolullah! Hamare paas isse behtar aur badi umr ka hi oont maujood hai.' Farmaya: 'Ise wahi de do, kyunki tum me behtareen wo hai jo qarz behtar tareeqe se ada kare.'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported: A man approached the Prophet (ﷺ) demanding settlement of a debt using rough language. The companions were inclined to discipline him, but Allah's Messenger (ﷺ) intervened:</p>
<ul>
  <li><strong>Respecting the creditor:</strong> "'Leave him alone, for the one who possesses an unpaid claim is entitled to speak with urgency.' He then instructed: 'Deliver to him a camel matching his claim.' When informed that only an older, superior camel existed, he stated: 'Give it to him, for indeed the best among you is the one who discharges debts most magnanimously.'"</li>
</ul>`,
    summaryMessage: "Qarz-khwah ki sakht zuban par bardasht karna aur muawza behtar andaz me ada karna sharafat aur burdbari ki alamat hai.",
    summaryMessageEnglish: "Exercising forbearance toward an abrasive creditor and settling debts generously demonstrates noble spiritual maturity."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Marwan bin Al-Hakam aur Miswar bin Makhramah (رضي الله عنهما) se:",
    hinglishText: `<p>Ghazwa-e-Hunain ke baad jab Hawazin qabeele ka wafad musalman ho kar Rasoolullah (ﷺ) ki khidmat me hazir hua aur unhone apne qaidiyon aur maal ki wapsi ki darkhwast ki:</p>
<ul>
  <li><strong>Ikhtiyar aur khushi ka ahed:</strong> "Aap (ﷺ) ne farmaya: 'Mujhe sabse zyada sachhi baat pasand hai. Tum apne maal ya qaidiyon me se kisi ek ko chun lo.' Unhone qaidiyon ko chuna. Chunanche Aap (ﷺ) ne aam musalmanon me khutba diya aur farmaya ke jo apni khushi se apne hisse ke qaidi wapas karna chahe wo kar de, aur jo chahe ke aainda ghanimat me se uska badla diya jaye use diya jayega."</li>
  <li><strong>Wakeel aur sardaaron ki gawahi:</strong> "Sahaba ne ba-yak zaban arz kiya: 'Hum khushi se Rasoolullah (ﷺ) ke liye chhodte hain.' Magar Aap (ﷺ) ne farmaya: 'Hamein nahi maloom ke kisne dil se haan ki aur kisne nahi. Tum wapas jao aur tumhare sardaar (nuqaba/wakeel) aakar hamein tumhari raye batayein.' Chunanche sardaaron ne aakar sabki riza-mandi ki tasdeeq farmai."</li>
</ul>`,
    englishText: `<p>Marwan bin Al-Hakam and Al-Miswar bin Makhramah (رضي الله عنهما) reported: When the delegates of Hawazin embraced Islam and appealed to Allah's Messenger (ﷺ) to return their captured women, children, and properties:</p>
<ul>
  <li><strong>Offering the choice:</strong> "The Prophet (ﷺ) offered them the choice between retrieving their property or their captives, and they chose their captives. He then addressed the assembled Muslim army, urging them to surrender their captive shares charitably or await compensation from future spoils."</li>
  <li><strong>Confirmation through delegated leaders:</strong> "The troops cheered their assent, but the Prophet (ﷺ) remarked: 'We cannot distinguish individual voluntary consent from collective shouting. Return to your camps, and let your appointed chiefs (representatives) ascertain your individual consent.' The tribal deputies consulted each soldier and officially confirmed universal voluntary agreement."</li>
</ul>`,
    summaryMessage: "Bade muamlaat me aam logon ki raye aur riza-mandi unke motabar numaindon (wukala) ke zariye tehqeeq karna zaroori hai.",
    summaryMessageEnglish: "Validating communal consent in large-scale transactions through authorized tribal or regional representatives ensures ethical integrity."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Main Rasoolullah (ﷺ) ke sath ek safar me tha aur ek kamzor oont par sawar tha jo peeche chhoot raha tha. Nabi Kareem (ﷺ) mere paas se guzre aur daryaft farmaya:</p>
<ul>
  <li><strong>Oont ki khareedari aur shart:</strong> "Aap (ﷺ) ne mere oont ko halki si chabuk maari jisse wo taiz daudne laga! Phir Aap (ﷺ) ne farmaya: 'Yeh oont mujhe bech do.' Maine chaar dinaar me bech diya aur Madinah pohnchne tak uspar sawari ki shart rakhi."</li>
  <li><strong>Shadi ka tazkira:</strong> "Aap (ﷺ) ne daryaft farmaya: 'Kya tumne shadi kar li?' Maine arz kiya: 'Ji haan, ek baywah (widow) aurat se.' Aap (ﷺ) ne pucha: 'Kisi kunwari se kyun na ki ke tum usse khelte aur wo tumse khelti?' Maine arz kiya: 'Ya Rasoolullah! Mere walid (Abdullah) Badr/Uhud me shaheed ho gaye aur peeche saat behnein chhod gaye, isliye maine ek aisi samajhdar aurat se nikah kiya jo unki dekhbhaal aur tarbiyat kar sake.' Aap (ﷺ) ne farmaya: 'Tune bilkul theek kiya!'"</li>
  <li><strong>Bilal (رضي الله عنه) ko wakalat:</strong> "Madinah pohnch kar Aap (ﷺ) ne Hazrat Bilal se farmaya: 'Jabir ko iske oont ki poori qeemat ada karo aur kuch mazeed inaam bhi do, aur iska oont bhi isi ko wapas tohfe me de do!'"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) narrated: "While traveling with the Prophet (ﷺ) on an exhausted camel that lagged behind, the Prophet approached me and inquired about my delay."</p>
<ul>
  <li><strong>Blessing the mount and purchasing it:</strong> "The Prophet (ﷺ) struck the camel lightly with his staff, causing it to run swiftly ahead. He then proposed: 'Sell this camel to me.' I sold it for four gold dinars on the condition that I retained riding rights until reaching Medina."</li>
  <li><strong>Inquiring about marriage:</strong> "He asked: 'Have you married, O Jabir?' I replied: 'Yes, a non-virgin widow.' He remarked: 'Why not a virgin with whom you could play and laugh?' I explained: 'My father was martyred leaving behind seven young daughters; I preferred marrying an experienced woman to care for and nurture my young sisters.' He praised: 'You have done admirably well!'"</li>
  <li><strong>Agency in settlement:</strong> "Upon arriving in Medina, the Prophet (ﷺ) instructed Bilal: 'Pay Jabir the full price of the camel, add an extra bonus, and restore the camel to him as a gift!'"</li>
</ul>`,
    summaryMessage: "Tijarat me shart-e-manfa'at jaiz hai; aur wakeel (Bilal) ke zariye maali adaigi me husn-e-sulook aur izafi inaam dena sunnat hai.",
    summaryMessageEnglish: "Retaining temporary usufruct in sales is valid; instructing an agent to dispense full payment with generous gratuities reflects Prophetic mercy."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Sahl bin Sa'd (رضي الله عنه) se:",
    hinglishText: `<p>Ek khatoon Rasoolullah (ﷺ) ki khidmat me hazir huin aur arz kiya: 'Ya Rasoolullah! Main apna nafs aapko hibah (pesh) karne aayi hoon.' Nabi Kareem (ﷺ) ne unhe dekha aur khamosh rahe:</p>
<ul>
  <li><strong>Nikah ki wakalat:</strong> "Ek Sahabi ne arz kiya: 'Ya Rasoolullah! Agar aapko haajat nahi to iska nikah mujhse kar dijiye.' Aap (ﷺ) ne daryaft farmaya: 'Mahr dene ke liye tumhare paas kya hai?' Sahabi ne talaash kiya magar lohe ki angoothi tak na mili. Aap (ﷺ) ne pucha: 'Kya tumhe Quran ki kuch suratein yaad hain?' Unhone arz kiya: 'Falaan falaan suratein yaad hain.' Rasoolullah (ﷺ) ne farmaya: 'Maine is aurat ka nikah tumse kar diya is Quran ke badle jo tumhe yaad hai (ke tum ise Quran sikhaoge).'"</li>
</ul>`,
    englishText: `<p>Sahl bin Sa'd (رضي الله عنه) reported: A woman came offering herself in marriage to the Prophet (ﷺ), but he declined. A companion intervened saying: 'O Messenger of Allah, if you have no need for her, marry her to me.'</p>
<ul>
  <li><strong>Delegation in marriage (Wakalah in Nikah):</strong> "The Prophet (ﷺ) inquired if he possessed any dowry (Mahr), but even an iron ring could not be produced. The Prophet asked: 'How much of the Quran have you memorized?' The man listed specific surahs. The Prophet (ﷺ) decreed: 'I have given her to you in marriage based on your teaching her what you memorize of the Quran.'"</li>
</ul>`,
    summaryMessage: "Hukumat ya sarbarah (wali/wakeel) ke zariye aapas ki riza-mandi se nikah karwana jaiz hai; aur Quran sikhana bhi mahr ban sakta hai.",
    summaryMessageEnglish: "The ruler or authorized representative may act as guardian/agent to contract valid marriages; teaching the Quran constitutes lawful dowry."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne mujhe Ramazan ke Sadqah-e-Fitr ki hifazat par wakeel (nigran) muqarrar farmaya. Raat ko ek chor aaya aur ghalla churaane laga. Maine use pakad liya aur kaha: 'Tujhe Rasoolullah (ﷺ) ki khidmat me pesh karunga!'</p>
<ul>
  <li><strong>Chor ki darkhwast:</strong> "Usne aaho-zari ki: 'Main mohtaaj hoon, mere ahal-o-ayaal hain.' Maine reham kha kar use chhod diya. Subah Nabi Kareem (ﷺ) ne daryaft farmaya: 'Aye Abu Hurairah! Kal raat tumhare qaidi ne kya kiya?' Maine waqia sunaya to Aap (ﷺ) ne farmaya: 'Usne tumse jhooth bola hai aur wo dobara aayega.' Agli raat wo phir aaya aur maine use pakda, usne phir majboori batai to maine chhod diya."</li>
  <li><strong>Ayat-ul-Kursi ki fazilat:</strong> "Teesri raat jab maine use pakda to usne kaha: 'Mujhe chhod do, main tumhe aisi aayat sikhata hoon jisse Allah tumhe nafa dega: Jab bistar par sone lago to Ayat-ul-Kursi padh liya karo, subah tak Allah ki taraf se ek nigehban farishta tumhari hifazat karega aur shaitan tumhare qareeb nahi aayega.' Maine use chhod diya."</li>
  <li><strong>Nabi (ﷺ) ki tasdeeq:</strong> "Subah jab maine Rasoolullah (ﷺ) ko bataya to Aap (ﷺ) ne farmaya: 'Dekho! Usne tumse sach bola halanki wo bada pakka jhoota hai! Aye Abu Hurairah! Kya tum jaante ho pichli teen raaton se tum kisse guftagu kar rahe the?' Maine arz kiya: 'Nahi.' Aap (ﷺ) ne farmaya: 'Wo Shaitan tha!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) narrated: "Allah's Messenger (ﷺ) appointed me as an agent to guard the Zakat-ul-Fitr of Ramadan. An intruder arrived and began scooping handfuls of foodstuffs stealthily. I seized him and declared: 'By Allah, I will escort you to Allah's Messenger!'"</p>
<ul>
  <li><strong>The thief's plea:</strong> "He pleaded: 'I am destitute and burdened with a needy family.' Moved to pity, I released him. In the morning the Prophet (ﷺ) asked: 'O Abu Hurairah, what did your captive do last night?' When I reported the encounter, the Prophet warned: 'He lied to you and will surely return.' The second night he reappeared, begged again, and was released."</li>
  <li><strong>Teaching Ayat-ul-Kursi:</strong> "On the third night I captured him firmly. He pleaded: 'Release me and I will teach you words beneficial to you: Whenever you retire to bed, recite Ayat-ul-Kursi; a guardian from Allah will continuously protect you, and Satan will not approach you until dawn.' I released him."</li>
  <li><strong>Prophetic affirmation:</strong> "In the morning, the Prophet (ﷺ) listened and concluded: 'He indeed spoke the truth to you, although he is an inveterate liar! Do you know who your companion was during these three nights, O Abu Hurairah?' I replied: 'No.' He declared: 'That was Satan!'"</li>
</ul>`,
    summaryMessage: "Sadaqah aur bait-ul-maal ki hifazat ke liye wakeel banana jaiz hai; aur Ayat-ul-Kursi shaitani asraat se hifazat ka behtareen hisaar hai.",
    summaryMessageEnglish: "Deputizing trustworthy stewards to protect communal charity is authenticated; reciting Ayat-ul-Kursi provides guaranteed divine protection against demonic interference."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Abu Sa'eed Al-Khudri (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Bilal (رضي الله عنه) Nabi Kareem (ﷺ) ki khidmat me 'Barni' (umdah qisam ki khajoor) lekar aaye. Aap (ﷺ) ne pucha: 'Yeh kahan se laye?'</p>
<ul>
  <li><strong>Khajoor ka tabadla aur Riba:</strong> "Hazrat Bilal ne arz kiya: 'Hamare paas raddi khajoor thi, maine uske do saa' dekar iska ek saa' khareed liya taake Nabi Kareem (ﷺ) ko khilane ke kaam aaye.' Is par Rasoolullah (ﷺ) ne farmaya: 'Tauba tauba! Yeh to aen sood hai, aen sood hai! Aisa hargiz na karo; balke jab achhi khajoor khareedna chaho to pehle apni khajoor ko dirham ke badle becho, phir us qeemat se achhi khajoor khareed lo!'"</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri (رضي الله عنه) reported: Bilal (رضي الله عنه) brought fine 'Barni' dates to the Prophet (ﷺ), who inquired where he had acquired them:</p>
<ul>
  <li><strong>Direct barter and usury:</strong> "Bilal explained: 'We possessed inferior dates, so I bartered two Sa's of them for one Sa' of these fine dates to present to the Prophet.' Thereupon the Prophet (ﷺ) exclaimed: 'Oh! Ah! This is pure Riba, pure Riba! Never do so! Instead, sell your inferior dates for currency, and with those proceeds purchase the fine dates!'"</li>
</ul>`,
    summaryMessage: "Sood (Riba) se bachne ke liye zaroori hai ke ek hi jins ka gair-barabar tabadla na kiya jaye, balke naqad raqam ke zariye khareed-o-farokht ki jaye.",
    summaryMessageEnglish: "To eliminate subtle Riba, homogeneous food commodities must never be bartered in unequal quantities; transactions must occur via currency."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Amr bin Dinar (رحمه الله) se, Hazrat Ibn Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Hazrat Umar bin Al-Khattab (رضي الله عنه) ke Waqf ke mutalliq riwayat:</p>
<ul>
  <li><strong>Waqf ke mutawalli ka haq:</strong> "Hazrat Umar ke waqf ki sharton me yeh darj tha ke jo shakhs iska mutawalli (wakeel/trustee) hoga agar wo isme se dastoor ke mutabiq munasib khaye ya apne doston ko khilaye to isme koi gunah nahi, bashart-e-ke wo isme se maal jama karne (zati daulat banane) ki niyat na rakhe. Hazrat Ibn Umar is waqf ke mutawalli the aur wo Makkah me un logon ko isme se hadaya dete the jin ke paas wo thehrte the."</li>
</ul>`,
    englishText: `<p>'Amr bin Dinar related regarding the pious Waqf bequest of 'Umar bin Al-Khattab (رضي الله عنه):</p>
<ul>
  <li><strong>The trustee's permissible sustenance:</strong> "The deed of 'Umar's endowment specified that there was no sin upon the appointed manager (trustee/agent) to consume from it reasonably or feed his friends in customary moderation, provided he was not accumulating personal capital. Ibn 'Umar acted as its trustee and gifted from its proceeds to his hosts in Mecca."</li>
</ul>`,
    summaryMessage: "Waqf ke nizam me wakeel ya mutawalli ka munasib hadd tak zaroorat ke mutabiq khana ya khilana jaiz hai, bashart-e-ke zati faide ke liye jama na kiya jaye.",
    summaryMessageEnglish: "The appointed trustee of a charitable Waqf may consume moderate sustenance from its proceeds without incurring sin, provided wealth accumulation is absent."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Zaid bin Khalid aur Abu Hurairah (رضي الله عنهما) se:",
    hinglishText: `<p>Hadd (shar'i saza) qaayam karne ke silsile me Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Tahqeeq aur Nifaz-e-Hadd ki wakalat:</strong> "Aap (ﷺ) ne farmaya: 'Aye Unais! Is aurat ke paas jao, agar wo badkaari ka aitraaf kare to use rajam (stone to death) kar do.' Chunanche Unais us aurat ke paas gaye, usne aitraaf kiya to unhone uspar hukm-e-shariat nafiz kiya."</li>
</ul>`,
    englishText: `<p>Zaid bin Khalid and Abu Hurairah (رضي الله عنهما) reported concerning the judicial enforcement of legal penalties:</p>
<ul>
  <li><strong>Deputizing judicial enforcement:</strong> "The Prophet (ﷺ) instructed: 'O Unais, proceed to the wife of this man; if she confesses to adultery, enforce the decreed punishment upon her.' Unais interrogated her, and upon her explicit confession, carried out the sentence."</li>
</ul>`,
    summaryMessage: "Qanooni tahqeeqat aur shar'i hudood ke nifaz ke liye hakim kisi ahl aur qabil-e-aitimad shakhs ko apna naib ya wakeel muqarrar kar sakta hai.",
    summaryMessageEnglish: "The judicial authority may legitimately authorize qualified deputies to investigate criminal admissions and execute statutory punishments."
  },
  {
    id: 15,
    narrator: "Riwayat hai: 'Uqbah bin Al-Harith (رضي الله عنه) se:",
    hinglishText: `<p>Sharab noshi ki saza ke silsile me riwayat:</p>
<ul>
  <li><strong>Saza ki tameel:</strong> "Jab Nu'man ya unke bete ko nashe ki halat me laya gaya, to Rasoolullah (ﷺ) ne ghar me maujood logon ko unhe marne ka hukm farmaya. Main bhi un logon me shamil tha jinhone unhe jooton aur khajoor ki shaakhon se mara."</li>
</ul>`,
    englishText: `<p>'Uqbah bin Al-Harith (رضي الله عنه) reported regarding the execution of penalties for intoxication:</p>
<ul>
  <li><strong>Executing the penalty:</strong> "When An-Nu'man or his son was brought in a state of drunkenness, Allah's Messenger (ﷺ) ordered everyone present in the house to beat him. I was among those who struck him with sandals and palm branches."</li>
</ul>`,
    summaryMessage: "Ta'zeer aur saza ki tameel ke liye hazireen ko ba-hukm-e-Rasool wakeel banana jaiz hai taake gunah ki muzammat zaahir ho.",
    summaryMessageEnglish: "Deputizing reliable community members to execute disciplinary strikes upon judicial command is recognized in Islamic governance."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Haram bheje jane wale qurbaani ke janwaron ke qalaade (pattay) ke silsile me:</p>
<ul>
  <li><strong>Hady ke janwar aur ihram:</strong> "Maine apne haathon se Rasoolullah (ﷺ) ke Hady (qurbaani ke oonton) ke qalaade (haar) baante the. Phir Aap (ﷺ) ne unhe apne dast-e-mubarak se unke galon me daala aur mere walid (Abu Bakr) ke zariye Makkah rawana farmaya. Jab tak janwar zibah nahi hue, Rasoolullah (ﷺ) par koi halaal cheez haraam nahi hui thi (kyunki Aap khud ihram me nahi the)."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported regarding sending sacrificial animals to Mecca:</p>
<ul>
  <li><strong>Wreathing sacrificial livestock:</strong> "I twisted the collars (garlands) for the sacrificial animals (Hady) of Allah's Messenger (ﷺ) with my own hands. The Prophet then placed them around their necks and dispatched them with my father (Abu Bakr) to Mecca. Nothing lawful became forbidden for the Prophet until the animals were slaughtered, as he remained outside Ihram in Medina."</li>
</ul>`,
    summaryMessage: "Hady ke janwar Makkah bhejne ke liye kisi ko wakeel banana jaiz hai, aur janwar bhejne se bhejne wala khud muhrim nahi banta.",
    summaryMessageEnglish: "Delegating an agent to drive sacrificial animals to Mecca is permissible; merely dispatching livestock does not impose Ihram restrictions upon the owner."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Abu Talha (رضي الله عنه) Madinah ke Ansaar me sabse zyada khajoor ke baaghaat wale maaldaar shakhs the, aur unka sabse pasandeeda baagh 'Bairuha' tha jo Masjid-e-Nabawi ke samne tha:</p>
<ul>
  <li><strong>Sadqah aur Rasoolullah ki sifarish:</strong> "Jab aayat nazil hui: 'Tum neki ko hargiz nahi pa sakte jab tak apni pasandeeda cheez me se kharch na karo' (Surah Aal-e-Imran 3:92), to Abu Talha ne arz kiya: 'Ya Rasoolullah! Mera sabse mehboob baagh Bairuha hai, main ise Allah ki raah me sadqah karta hoon. Aap jahan munasib samjhein ise kharch farmaiye.' Nabi Kareem (ﷺ) ne farmaya: 'Shabash! Yeh to bada nafa-bakhsh maal hai! Maine tumhari baat sun li, meri raye yeh hai ke tum ise apne qareebi rishtedaron me taqseem kar do.' Abu Talha ne farmaya: 'Main aisa hi karunga ya Rasoolullah!' Chunanche unhone ise apne rishtedaron aur chacha-zaad bhaiyon me baant diya."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported: Abu Talha was the wealthiest among the Ansar in Medina in terms of date-palm groves, and his most cherished estate was the garden of 'Bairuha', located facing the Prophet's Mosque:</p>
<ul>
  <li><strong>Sacrifice and Prophetic counsel:</strong> "When the verse was revealed: 'Never will you attain righteousness until you spend from that which you love' (3:92), Abu Talha rose and declared: 'O Messenger of Allah, Bairuha is the dearest of my wealth, and I dedicate it as charity for Allah. Dispose of it as Allah guides you.' The Prophet (ﷺ) remarked: 'Splendid! That is indeed profitable wealth! I have heard your intention, and I advise you to apportion it among your needy relatives.' Abu Talha consented: 'I will do so, O Messenger of Allah,' and distributed it among his kin."</li>
</ul>`,
    summaryMessage: "Sadqe me apni pasandeeda tareen cheez kharch karna azeem martaba hai; aur qareebi rishtedaron ko dena sadqah bhi hai aur sila-rehmi bhi.",
    summaryMessageEnglish: "Endowing one's most beloved wealth in charity achieves supreme spiritual heights; directing it to kin combines charity with familial loyalty."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    hinglishText: `<p>Amaanatdaar khazanchi ke silsile me Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Amaanatdaari aur sadqah:</strong> "Wo musalman amaanatdaar khazanchi (wakeel) jo pura pura maal jaisa usko hukm diya gaya ho khushi-dili ke sath us shakhs ko ada kare jise dene ka usko hukm mila hai, to wo bhi do sadqah karne walon me se ek hai (yani usko bhi maalik ki tarah poora ajar milta hai)."</li>
</ul>`,
    englishText: `<p>Abu Musa Al-Ash'ari (رضي الله عنه) reported that the Prophet (ﷺ) said concerning trustworthy treasurers:</p>
<ul>
  <li><strong>The faithful agent's reward:</strong> "The honest Muslim treasurer who faithfully, completely, and cheerfully executes the instructions of his principal by delivering funds to designated recipients is counted as one of the two charitable persons (sharing equally in divine rewards)."</li>
</ul>`,
    summaryMessage: "Doosron ke maal ko amaanat ke sath bila kami unke mustahiqeen tak pohchana sadqe ka sawab deta hai.",
    summaryMessageEnglish: "Faithfully managing and disbursing delegated assets without corruption earns divine rewards equal to personal philanthropic sacrifice."
  }
];

const hadithMap = new Map(book40Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Ek shareek ka doosre ko wakeel banana",
    introHinglish: "Nabi Kareem (ﷺ) ne qurbaani ke janwaron (Hady) me Hazrat Ali (رضي الله عنه) ko shareek farmaya aur phir unhe taqseem karne ka wakeel banaya."
  },
  2: {
    titleHinglish: "Musalman ka kisi ghair-muslim ko jaedad ya amoor me wakeel banana"
  },
  3: {
    titleHinglish: "Sarafah (currency exchange) aur wazan karne me wakeel banana",
    introHinglish: "Hazrat Umar aur Hazrat Ibn Umar (رضي الله عنهما) currency ke tabadle aur naap-tol me wakeel banaya karte the."
  },
  4: {
    titleHinglish: "Kharab hone wali cheez ko bachane ke liye wakeel ka fauri iqdaam karna"
  },
  5: {
    titleHinglish: "Hazir ya ghaib shakhs ko kisi kaam ka wakeel banana"
  },
  6: {
    titleHinglish: "Qarz ki adaigi ke liye kisi ko wakeel banana"
  },
  7: {
    titleHinglish: "Wakeel ya sifarishi ko tohfa dena",
    introHinglish: "Iski tasdeeq Nabi Kareem (ﷺ) ke us farman se hoti hai jab Hawazin ke wafad ne maal-e-ghanimat wapas mangi to Aap (ﷺ) ne farmaya: 'Mera aur Bani Abdul Muttalib ka jo hissa hai wo main tumhe deta hoon.'"
  },
  8: {
    titleHinglish: "Jab koi shakhs kisi ko koi cheez dene ka wakeel banaye"
  },
  9: {
    titleHinglish: "Aurat ka hakim ya ameer ko nikah ka wakeel banana"
  },
  10: {
    titleHinglish: "Jab wakeel ko koi cheez saupi jaye aur wo usme se kuch chhod de"
  },
  11: {
    titleHinglish: "Agar wakeel ghalat tareeqe par sauda kare to uska radd hona (jaise khajoor me Riba)"
  },
  12: {
    titleHinglish: "Waqf ki dekhbhaal ke liye mutawalli (wakeel) muqarrar karna aur uske akhrajat ka bayan"
  },
  13: {
    titleHinglish: "Shar'i saza (hadd) qayam karne ke liye naib ya wakeel muqarrar karna"
  },
  14: {
    titleHinglish: "Qurbaani ke oonton (Budn) ko zibah karne aur dekhbhaal ke liye wakeel banana"
  },
  15: {
    titleHinglish: "Jab koi apne wakeel se kahe: 'Ise wahan kharch karo jahan Allah ki raye ho'"
  },
  16: {
    titleHinglish: "Amaanatdaar khazanchi ko wakeel banana aur uski fazilat"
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
console.log('Book 40 updated successfully!');
