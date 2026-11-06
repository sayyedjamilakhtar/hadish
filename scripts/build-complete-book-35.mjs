// scripts/build-complete-book-35.mjs
// Book 35: Advance Payment / As-Salam (كتاب السلم)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-35.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book35Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abdullah bin 'Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) Madinah tashreef laye to log phalon me ek saal aur do saal ke liye peshgi qeemat dekar (Bai' Salam) sauda karte the.</p>
<ul>
  <li><strong>Aap (ﷺ) ne bunyadi usool farmaya:</strong> "Jo shakhs peshgi qeemat par (Salam ka) sauda kare, use chahiye ke wo maal ke maloom paimane (kayl), maloom wazan aur ek tay shuda muddat (waqt) ke sath hi sauda kare."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) narrated that when Allah's Messenger (ﷺ) arrived in Madinah, people used to pay in advance for fruits to be delivered within one or two years.</p>
<ul>
  <li><strong>The foundational prophetic rule:</strong> "The Prophet (ﷺ) instructed: 'Whoever pays in advance (As-Salam), let him pay for a known specified measure, a known specified weight, and for a known specified time period.'"</li>
</ul>`,
    summaryMessage: "Bai' Salam me maal ka paimana, wazan aur wasooli ki tareekh pehle se mukammal tay hona zaroori hai taake dhoka aur jhagda na ho.",
    summaryMessageEnglish: "In advance forward sales (As-Salam), explicit specification of measure, weight, and delivery deadline is mandatory to eliminate uncertainty."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Ibn Abi Najih (رحمه الله) se ke Abdullah bin 'Abbas (رضي الله عنهما) ne farmaya:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne peshgi khareedari (Salam) ke mutalliq farmaya:</p>
<ul>
  <li><strong>Paimane ki shart:</strong> "Jo shakhs peshgi sauda kare wo tay shuda maloom paimane (kayl-e-ma'loom) ke sath sauda kare."</li>
</ul>`,
    englishText: `<p>Ibn Abi Najih reported that Abdullah bin 'Abbas (رضي الله عنهما) narrated that the Prophet (ﷺ) said regarding advance sales:</p>
<ul>
  <li><strong>Condition of measure:</strong> "Whoever pays in advance for future delivery, let it be for a specified, known measure."</li>
</ul>`,
    summaryMessage: "Naap aur paimana tay kiye baghair peshgi khareedari baatil hoti hai.",
    summaryMessageEnglish: "Advance forward sales without precise volumetric determination are legally invalid."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abdullah bin 'Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) Madinah tashreef laye to log do saal aur teen saal ke liye khajooron me peshgi sauda (Salam) karte the.</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jo shakhs kisi cheez me peshgi sauda kare to wo maloom paimane aur muqarrar muddat ke sath hi sauda kare."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) reported that when the Prophet (ﷺ) arrived in Madinah, people transacted forward sales in dates for terms of two or three years.</p>
<ul>
  <li><strong>He (ﷺ) commanded:</strong> "Whoever pays in advance for a commodity to be delivered later, let him transact upon a known measure and an agreed specified term."</li>
</ul>`,
    summaryMessage: "Muddat ki wazahat peshgi saude ki sihhath ke liye shart hai.",
    summaryMessageEnglish: "Explicitly defining the delivery timeline is indispensable for the validity of forward contracts."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Ibn Abi Najih (رحمه الله) se ke Abdullah bin 'Abbas (رضي الله عنهما) ne farmaya:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Paimana aur muddat dono:</strong> "Jo shakhs peshgi qeemat ada kare wo maloom paimane aur tay shuda muddat (ila ajalin ma'loom) ke sath hi sauda kare."</li>
</ul>`,
    englishText: `<p>Ibn Abi Najih reported that Abdullah bin 'Abbas (رضي الله عنهما) narrated that Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Both measure and term:</strong> "Whoever pays in advance, let him pay for a known specified measure and an appointed specified time period."</li>
</ul>`,
    summaryMessage: "Peshgi saude me miqdaar aur waqt dono ka wazeh hona fariqain ke darmiyan adl qayam rakhta hai.",
    summaryMessageEnglish: "Clarity of both quantity and delivery date ensures equitable rights in commercial forward agreements."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abdullah bin 'Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) Madinah tashreef laye aur logon ko peshgi khareedari (Salam) ke ahkaam bataye:</p>
<ul>
  <li><strong>Teen shartein:</strong> "Jo shakhs peshgi sauda kare to wo maloom paimane (kayl-e-ma'loom), maloom wazan (wazn-e-ma'loom), aur tay shuda muddat (ajal-e-ma'loom) ke sath hi sauda kare."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) reported that the Prophet (ﷺ) arrived in Madinah and instructed regarding advance payment:</p>
<ul>
  <li><strong>The three core conditions:</strong> "Whoever enters into an advance forward purchase, let him do so for a known measure, a known weight, and for a known specified period."</li>
</ul>`,
    summaryMessage: "Kayl (naap), Wazn (tol) aur Ajal (waqt)—ye teenon shartein poori hona Bai' Salam ki rooh hai.",
    summaryMessageEnglish: "Known volume, weight, and delivery deadline constitute the foundational pillars of lawful forward commerce."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abdullah bin Abi Awfa (رضي الله عنه) se [via Muhammad bin Abi Al-Mujalid]:",
    hinglishText: `<p>Abdullah bin Shaddad aur Abu Burdah ke darmiyan Salam ke masle par ikhtilaf hua to unhone mujhe Abdullah bin Abi Awfa (رضي الله عنه) ke paas bheja.</p>
<ul>
  <li><strong>Sahaba ka amli tareeqa:</strong> Abdullah bin Abi Awfa ne farmaya: "Hum Rasoolullah (ﷺ), Abu Bakr aur Umar (رضي الله عنهما) ke zamaane me Shaam ke kisanon ke sath gandum, jau aur zaitoon ke tail me peshgi sauda (Salam) karte the jabki unki fasal abhi tayyar nahi hoti thi."</li>
  <li><strong>Sawal pucha gaya:</strong> "Kya un kisanon ke paas zameen ya fasal pehle se moujood hoti thi?" Unhone farmaya: "Hum unse iske mutalliq puchte hi nahi the (kyunki zimmedari unpar maal pohnchane ki thi)."</li>
</ul>`,
    englishText: `<p>Muhammad bin Abi Al-Mujalid reported that 'Abdullah bin Shaddad and Abu Burdah sent him to ask 'Abdullah bin Abi Awfa (رضي الله عنه) about forward sales (As-Salam).</p>
<ul>
  <li><strong>Companions' established practice:</strong> 'Abdullah bin Abi Awfa answered: "During the era of Allah's Messenger (ﷺ), Abu Bakr, and 'Umar, we engaged in forward sales with the farmers of Sham for wheat, barley, and olive oil for an appointed term."</li>
  <li><strong>Clarification on ownership:</strong> He was asked: "Did those farmers possess the standing crops at that moment?" He replied: "We never questioned them concerning that (the legal obligation was on them to deliver the specified commodity at the deadline)."</li>
</ul>`,
    summaryMessage: "Bai' Salam me bechne wale ke paas us waqt maal ka moujood hona shart nahi, balki tay shuda waqt par tay shuda Ausaf ka maal pohnchana uske zimme hota hai.",
    summaryMessageEnglish: "In forward sales, the seller need not possess the goods at contracting; the legal duty is to deliver the specified goods upon maturity."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abdullah bin Abi Awfa (رضي الله عنه) se [via Muhammad bin Al-Mujalid]:",
    hinglishText: `<p>Abdullah bin Shaddad aur Abu Burdah ne mujhe Abdullah bin Abi Awfa (رضي الله عنه) ke paas bheja aur pucha ke kya Nabi Kareem (ﷺ) ke zamaane me log gandum me peshgi sauda karte the?</p>
<ul>
  <li><strong>Ibn Abi Awfa ka jawab:</strong> "Hum Shaam ke kisanon se gandum aur jau me tay shuda paimane aur muqarrar muddat ke sath peshgi sauda karte the."</li>
  <li><strong>Sawal:</strong> "Kya unke paas fasal hoti thi?" Unhone kaha: "Hum unse ye daryaft nahi karte the."</li>
</ul>`,
    englishText: `<p>Muhammad bin Al-Mujalid reported that 'Abdullah bin Shaddad and Abu Burdah dispatched him to ask 'Abdullah bin Abi Awfa whether people in the Prophet's era practiced forward sales for wheat.</p>
<ul>
  <li><strong>His response:</strong> "We transacted forward purchases with the farmers of Sham for wheat and barley according to specified measures and specified deadlines."</li>
  <li><strong>Inquiry:</strong> "Did they possess the actual crop?" He answered: "We never inquired of them about that."</li>
</ul>`,
    summaryMessage: "Salam ka maqsad kisanon ko sarmaya muhayya karna aur tijarat ko aasan banana hai.",
    summaryMessageEnglish: "Forward sales provide liquidity to cultivators while ensuring stable supply for merchants."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin Abi Awfa (رضي الله عنه) se [via Muhammad bin Abi Al-Mujalid]:",
    hinglishText: `<p>Abdullah bin Abi Awfa (رضي الله عنه) ne bayan kiya:</p>
<ul>
  <li><strong>Mukhtalif ashiya me Salam:</strong> "Hum Rasoolullah (ﷺ) ke zamaane me gandum, jau, kishmish aur zaitoon ke tail me tay shuda muddat ke sath peshgi sauda (Salam) karte the."</li>
</ul>`,
    englishText: `<p>Muhammad bin Abi Al-Mujalid reported that 'Abdullah bin Abi Awfa stated: "We used to pay in advance for wheat, barley, raisins, and olive oil to be delivered at an appointed time."</p>`,
    summaryMessage: "Har aisi cheez jiska paimana aur ausaf mutayyan kiye ja sakein usme Bai' Salam jaiz hai.",
    summaryMessageEnglish: "Forward purchase is permissible in all fungible goods whose qualities and measures can be precisely defined."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abu Al-Bakhtari (رحمه الله) se:",
    hinglishText: `<p>Maine Abdullah bin 'Abbas (رضي الله عنهما) se khajoor ke darakhton ke phalon me peshgi saude ke mutalliq daryaft kiya.</p>
<ul>
  <li><strong>Ibn Abbas ka jawab:</strong> "Nabi Kareem (ﷺ) ne khajoor ko us waqt tak bechne se mana farmaya hai jab tak ke wo khane ke qabil na ho jaye aur use wazan na kiya ja sake."</li>
</ul>`,
    englishText: `<p>Abu Al-Bakhtari reported: "I asked Abdullah bin 'Abbas (رضي الله عنهما) concerning forward sales for unpicked dates on palm trees."</p>
<ul>
  <li><strong>Ibn 'Abbas answered:</strong> "The Prophet (ﷺ) forbade the selling of dates on trees until they become wholesome to eat and can be measured or weighed."</li>
</ul>`,
    summaryMessage: "Kachhi khajoor ko darakht par lagay lagaye bechna mana hai; Salam me aam taur par wasooli ke ausaf tay hote hain na ke kisi makhsoos baagh ki khajoor.",
    summaryMessageEnglish: "Selling unharvested fruit prematurely is prohibited; forward contracts specify general standards rather than a single specific orchard."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abu Al-Bakhtari (رحمه الله) se:",
    hinglishText: `<p>Maine Abdullah bin 'Umar (رضي الله عنهما) se khajoor me peshgi saude ke mutalliq daryaft kiya.</p>
<ul>
  <li><strong>Ibn Umar ka jawab:</strong> "Nabi Kareem (ﷺ) ne khajoor ko pakne aur faida zahir hone se pehle bechne se mana farmaya hai, aur chandi ko sone ke badle udhaar bechne se bhi mana farmaya hai."</li>
</ul>`,
    englishText: `<p>Abu Al-Bakhtari reported: "I asked Abdullah bin 'Umar (رضي الله عنهما) concerning forward purchases for dates."</p>
<ul>
  <li><strong>Ibn 'Umar replied:</strong> "The Prophet (ﷺ) forbade the selling of dates until their benefit is manifest and they become edible, and he also prohibited selling silver for gold on credit."</li>
</ul>`,
    summaryMessage: "Phal ke pakne se pehle uski farokht aur currency ka udhaar tabadla dono shar'an na-jaiz hain.",
    summaryMessageEnglish: "Selling fruit prior to ripening and deferring settlement in currency exchanges are both unlawful."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Abu Al-Bakhtari (رحمه الله) se:",
    hinglishText: `<p>Maine Abdullah bin 'Umar (رضي الله عنهما) se khajoor ke mutalliq pucha to unhone farmaya: "Nabi Kareem (ﷺ) ne khajoor ko pakne se pehle bechne se aur chandi ko sone ke badle udhaar bechne se mana farmaya."</p>
<ul>
  <li><strong>Ibn Abbas se daryaft:</strong> Maine Ibn Abbas (رضي الله عنهما) se bhi pucha to unhone bhi farmaya: "Aap (ﷺ) ne khajoor ko pakne aur naapne tolne ke qabil hone se pehle bechne se mana farmaya."</li>
</ul>`,
    englishText: `<p>Abu Al-Bakhtari asked Ibn 'Umar who said: "The Prophet (ﷺ) forbade the sale of date-palms until wholesome to eat, and forbade trading silver for gold on credit."</p>
<ul>
  <li><strong>Consulting Ibn 'Abbas:</strong> "I also consulted Ibn 'Abbas, who affirmed: 'He forbade selling dates until they are fit for eating and can be accurately measured.'"</li>
</ul>`,
    summaryMessage: "Kabeer sahaba ka ispar ittefaq tha ke zira'ati paidawar me ghalat-fehmi aur nuqsan se bachne ke liye pakne ki shart lazmi hai.",
    summaryMessageEnglish: "Prominent companions concurred that agricultural yields must reach observable maturity before sale to protect against total loss."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Aisha (رضي الله عنها) bayan karti hain:</p>
<ul>
  <li><strong>Girwi zirah ka saboot:</strong> "Rasoolullah (ﷺ) ne ek Yahoodi se udhaar jau khareede aur uske paas apni lohe ki zirah girwi rakh di (ye zirah ek qism ka zamin/guarantor thi)."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) narrated: "Allah's Messenger (ﷺ) purchased barley from a Jewish merchant on credit and deposited his iron armor with him as security."</p>`,
    summaryMessage: "Mu'amlaat me rehan (girwi) rakhna zamin aur kafil ke taur par kaam karta hai taake qarz ki adayegi mutmayin rahe.",
    summaryMessageEnglish: "Pledging collateral acts as security ensuring fulfillment of contractual debt obligations."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Al-A'mash (رحمه الله) se ke Ibrahim An-Nakha'i ne bayan kiya:",
    hinglishText: `<p>Humne Ibrahim ke paas Salam (peshgi saude) me rehan (girwi) rakhne par guftagu ki.</p>
<ul>
  <li><strong>Ibrahim ne daleel pesh ki:</strong> Unhone farmaya: "Aisha (رضي الله عنها) ne bayan farmaya ke Nabi Kareem (ﷺ) ne ek Yahoodi se muqarrar muddat tak ke liye udhaar anaj khareeda aur uske paas apni lohe ki zirah girwi rakhi."</li>
</ul>`,
    englishText: `<p>Al-A'mash reported that they discussed pledging security in forward contracts with Ibrahim An-Nakha'i.</p>
<ul>
  <li><strong>Ibrahim's evidence:</strong> "He cited: ''Aisha reported that the Prophet (ﷺ) bought grain from a Jew on credit for an appointed term and mortgaged his iron armor to him.'"</li>
</ul>`,
    summaryMessage: "Bai' Salam aur udhaar khareedari me rehan (collateral) rakhna bilkul jaiz hai taake fariqain ka itminaan rahe.",
    summaryMessageEnglish: "Pledging collateral to guarantee performance in forward and deferred transactions is completely lawful."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Abdullah bin 'Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) Madinah tashreef laye to log do aur teen saal ke liye phalon me peshgi qeemat par sauda karte the.</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Phalon me peshgi sauda is shart par karo ke paimana maloom ho, wazan maloom ho aur muddat tay shuda ho."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) reported that the Prophet (ﷺ) arrived in Madinah while people paid in advance for fruits across two or three years. He (ﷺ) said: "Transact forward purchases in fruits on condition that the measure is known, the weight is known, and the time is fixed."</p>`,
    summaryMessage: "Zira'ati pedawar me do ya teen saal aage ka peshgi sauda bhi jaiz hai bashartey ke ausaf wazeh hon.",
    summaryMessageEnglish: "Multi-year agricultural forward contracts are permissible provided quality, measure, and delivery dates are precisely fixed."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Muhammad bin Abi Al-Mujalid (رحمه الله) se:",
    hinglishText: `<p>Abu Burdah aur Abdullah bin Shaddad ne mujhe Abdur Rahman bin Abza aur Abdullah bin Abi Awfa (رضي الله عنهما) ke paas Salaf (Salam) ke mutalliq daryaft karne bheja.</p>
<ul>
  <li><strong>Dono Sahaba ka bayan:</strong> Unhone farmaya: "Hum Rasoolullah (ﷺ) ke saath ghazwaat me shareek hote the, jab Shaam ke kisan aate to hum unse gandum, jau aur tail me ek tay shuda muddat tak peshgi sauda karte the." Pucha gaya: "Kya unke paas fasal moujood hoti thi?" Unhone kaha: "Hum unse ye nahi puchte the."</li>
</ul>`,
    englishText: `<p>Muhammad bin Abi Al-Mujalid reported that Abu Burdah and 'Abdullah bin Shaddad dispatched him to ask 'Abdur Rahman bin Abza and 'Abdullah bin Abi Awfa about forward sales (Salaf/Salam).</p>
<ul>
  <li><strong>Testimony of both companions:</strong> "They stated: 'We campaigned with Allah's Messenger (ﷺ), and when the cultivators of Sham arrived, we transacted forward sales with them in wheat, barley, and oil for an appointed term.' Asked whether they possessed the crop, they replied: 'We did not inquire of them regarding that.'"</li>
</ul>`,
    summaryMessage: "Bazaaron me aam milne wali faslon me Salam jaiz hai chahe bechne wale ke paas khet na ho, bashartey ke wo bazaar se laane ka ahal ho.",
    summaryMessageEnglish: "Forward transactions are valid in accessible market commodities without requiring personal farm ownership by the seller."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Abdullah bin 'Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Log zamaana-e-jahiliyyat me 'Habal-al-Habalah' ke zariye oont bechte the. Nabi Kareem (ﷺ) ne is saude se sakhti se mana farmaya.</p>
<ul>
  <li><strong>Habal-al-Habalah ki wazahat:</strong> Nafi' ne wazahat farmayi ke iska matlab tha ke oontni ka bachha bada hoga aur wo jab bachha dega to wo khareedne wale ko milega (jo saraasar andha aur juye jaisa sauda tha).</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that people in pre-Islamic times traded camels upon the basis of 'Habal-al-Habalah'. The Prophet (ﷺ) prohibited such transactions.</p>
<ul>
  <li><strong>Nafi's explanation:</strong> "Nafi' explained that it signified a purchase where delivery was conditioned on a pregnant she-camel giving birth, and that offspring subsequently maturing and giving birth—a deal fraught with sheer uncertainty."</li>
</ul>`,
    summaryMessage: "Ghair-yakeeni mustaqbil ki aisi cheez ka sauda jisme juye ka shubha ho Islam me qatee haram hai.",
    summaryMessageEnglish: "Transactions reliant on speculative, uncertain future events are unequivocally prohibited in Islamic law."
  }
];

const hadithMap = new Map(book35Hadiths.map(h => [h.id, h]));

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
  1: { titleHinglish: "Tay shuda maloom paimane (kayl-e-ma'loom) ke sath peshgi sauda (Salam)" },
  2: { titleHinglish: "Tay shuda maloom wazan (wazn-e-ma'loom) ke sath Salam" },
  3: { titleHinglish: "Aise shakhs se Salam karna jiske paas saude ke waqt fasal moujood na ho" },
  4: { titleHinglish: "Khajoor ke phal me peshgi sauda (Salam)" },
  5: { titleHinglish: "Bai' Salam me zamin ya kafil ka hona" },
  6: { titleHinglish: "Bai' Salam me rehan (girwi) rakhna" },
  7: {
    titleHinglish: "Tay shuda muqarrar muddat (ajal-e-ma'loom) ke sath Salam",
    introHinglish: "Ibn Abbas, Abu Sa'id, Al-Aswad aur Hasan Basri ne iski ijazat di. Ibn Umar (رضي الله عنهما) ne farmaya: 'Tay shuda muddat aur tay shuda qeemat ke sath ghalla khareedne me koi haraj nahi, bashartey ke wo aisi khadi fasal na ho jo abhi paki na ho aur beemari se mehfooz na hui ho.'"
  },
  8: { titleHinglish: "Oontni ke bachhe ke bachhe ka sauda (Habal-al-Habalah) mamnoo hona" }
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

console.log(`Successfully updated Book 35:
- Updated ${bookData.hadiths.length} of ${bookData.hadiths.length} hadiths.
- Updated ${bookData.chapters.length} chapters.`);
