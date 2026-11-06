// scripts/build-complete-book-33.mjs
// Book 33: Retiring to a Mosque for Remembrance of Allah (I'tikaf) (كتاب الاعتكاف)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-33.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book33Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abdullah bin 'Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ka mamool tha:</p>
<ul>
  <li><strong>Aap (ﷺ) ka aitekaaf:</strong> "Aap Ramadan ke aakhri das dino (aakhri ashray) me masjid me aitekaaf farmaya karte the."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>His prophetic retreat:</strong> "Allah's Messenger (ﷺ) used to observe I'tikaf in the mosque during the last ten days of Ramadan."</li>
</ul>`,
    summaryMessage: "Ramadan ke aakhri das dino me aitekaaf baithna sunnat-e-muakkadah hai jisse dunya se be-ta'alluq hokar roohani taazgi milti hai.",
    summaryMessageEnglish: "Observing I'tikaf in the mosque during the final ten days of Ramadan is an established Sunnah that revitalizes the spirit."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) apni wafaat tak hamesha Ramadan ke aakhri das dino me aitekaaf farmate rahe.</p>
<ul>
  <li><strong>Azwaaj-e-mutahharat ka aitekaaf:</strong> "Phir aap (ﷺ) ke parde farmane ke baad aapki azwaaj-e-mutahharat (biwiyan) bhi aitekaaf karti raheen."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported:</p>
<ul>
  <li><strong>Continuity of the practice:</strong> "The Prophet (ﷺ) consistently observed I'tikaf during the last ten days of Ramadan until he passed away, and thereafter his wives continued to observe I'tikaf."</li>
</ul>`,
    summaryMessage: "Aitekaaf mardon ke saath saath khawateen ke liye bhi shar'i parde aur hifazat ke aadaab ke sath mashroo aur ba-barkat amal hai.",
    summaryMessageEnglish: "I'tikaf is commendable for women as well within appropriate boundaries of modesty and seclusion."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) Ramadan ke darmiyani ashray me aitekaaf farmate the. Ek martaba 20ween raat tak aitekaaf kiya, jiski agli subah aap aitekaaf se bahar aate the.</p>
<ul>
  <li><strong>Aap (ﷺ) ne khutba farmaya:</strong> "Jisne mere saath aitekaaf kiya hai wo aakhri ashray me bhi aitekaaf kare, kyunki mujhe Shab-e-Qadr dikhayi gayi thi phir bhulwa di gayi. Maine dekha ke main subah geeli mitti aur paani me sajda kar raha hoon; pas use aakhri ashray ki taaq raaton me talaash karo."</li>
  <li><strong>Baarish hui:</strong> Usi raat aasmaan se paani barsa aur masjid ki khajoor ki shaakhon wali chhat tapak padi, aur 21ween subah maine aapki peshani aur naak par keechad aur paani ke nishan dekhe.</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri (رضي الله عنه) narrated that Allah's Messenger (ﷺ) used to practice I'tikaf in the middle ten days of Ramadan. Once he remained in I'tikaf until the 20th night, the dawn of which he ordinarily concluded his retreat.</p>
<ul>
  <li><strong>Prophetic address:</strong> "Whoever observed I'tikaf with me should continue through the last ten days, for I was shown the Night of Qadr, then caused to forget it. I saw myself prostrating in wet clay and water; so seek it in the odd nights of the final ten."</li>
  <li><strong>Downpour and verification:</strong> That very night rain fell from the sky, leaking through the palm-leaf roof, and on the morning of the 21st I saw wet mud and water upon his forehead and nose.</li>
</ul>`,
    summaryMessage: "Shab-e-Qadr ki azeem fazilat ke sabab aitekaaf ko darmiyani ashray se aakhri ashray me mustaqil kiya gaya.",
    summaryMessageEnglish: "Seeking Laylat al-Qadr inspired the permanent relocation of I'tikaf to the concluding ten days."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Aisha (رضي الله عنها) bayan farmati hain:</p>
<ul>
  <li><strong>Mu'takif ki khidmat:</strong> "Nabi Kareem (ﷺ) masjid me aitekaaf ki haalat me apna sar-e-mubarak meri taraf (hujre me) jhuka dete the jabki main haiz ki haalat me hoti thi, aur main aapke sar me kanghi karti aur tel lagati thi."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) narrated:</p>
<ul>
  <li><strong>Assisting the Mu'takif:</strong> "The Prophet (ﷺ) would incline his head toward me into my chamber while in I'tikaf in the mosque while I was menstruating, and I would comb and oil his hair."</li>
</ul>`,
    summaryMessage: "Aitekaaf ki haalat me masjid se jism ka koi hissa hujre ya ghar me nikalna aitekaaf ko nahi todta; biwi ka shohar ki khidmat karna jaiz hai.",
    summaryMessageEnglish: "Protruding a limb out of the mosque into an adjoining chamber does not breach I'tikaf; spousal assistance remains lawful."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) masjid me aitekaaf ki haalat me apna sar-e-mubarak hujre me daal dete aur main aapke baalon me kanghi karti thi.</p>
<ul>
  <li><strong>Ghar me dakhil hone ki hadd:</strong> "Aap aitekaaf ke dauran qudrati zaroorat (peshab pakhana) ke siwa ghar me dakhil nahi hote the."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) narrated:</p>
<ul>
  <li><strong>Strict confines of I'tikaf:</strong> "Allah's Messenger (ﷺ) would lean his head into my chamber from the mosque and I would comb his hair. While observing I'tikaf, he never entered the home except to relieve natural bodily needs."</li>
</ul>`,
    summaryMessage: "Mu'takif bila zaroorat-e-bashri masjid ki hudood se bahar qadam nahi nikal sakta; aitekaaf ka asal maqsad masjid me theharna hai.",
    summaryMessageEnglish: "One in I'tikaf must not leave the bounds of the mosque except for essential biological necessities."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Aisha (رضي الله عنها) bayan karti hain:</p>
<ul>
  <li><strong>Aap (ﷺ) ka sar dhona:</strong> "Nabi Kareem (ﷺ) aitekaaf ki haalat me apna sar masjid se bahar hujre me badha dete the aur main haiz ki haalat me hone ke bawajood aapka sar-e-aqdas dho deti thi."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) narrated:</p>
<ul>
  <li><strong>Washing the head during retreat:</strong> "The Prophet (ﷺ) would extend his head out of the mosque into my room while in I'tikaf, and I would wash it even while I was menstruating."</li>
</ul>`,
    summaryMessage: "Haiz ki halat me aurat napak nahi hoti; wo aitekaaf karne wale shohar ke baal dho sakti hai aur sar me kanghi kar sakti hai.",
    summaryMessageEnglish: "Menstruation does not render a woman untouchable; she may wash and groom her husband's hair while he is in retreat."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abdullah bin 'Umar (رضي الله عنهما) se ke Umar bin Al-Khattab (رضي الله عنه) ne arz kiya:",
    hinglishText: `<p>Umar (رضي الله عنه) ne Nabi Kareem (ﷺ) se pucha: "Maine zamaana-e-jahiliyyat me Masjid-e-Haram me ek raat ke aitekaaf ki mannat maani thi (to ab kya karun)?"</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Apni mannat poori karo."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar reported that 'Umar bin Al-Khattab (رضي الله عنه) asked the Prophet (ﷺ): "I vowed during the pre-Islamic era to observe I'tikaf for one night in Al-Masjid Al-Haram."</p>
<ul>
  <li><strong>He (ﷺ) instructed:</strong> "Fulfill your vow."</li>
</ul>`,
    summaryMessage: "Islam qubool karne ke baad bhi neki aur ibadat ki maani gayi mannat ko pura karna wajib hai.",
    summaryMessageEnglish: "Good vows made even prior to embracing Islam should be faithfully discharged upon entering the faith."
  },
  {
    id: 8,
    narrator: "Riwayat hai: 'Amrah (رحمها الله) se ke Aisha (رضي الله عنها) ne farmaya:",
    hinglishText: `<p>Nabi Kareem (ﷺ) Ramadan ke aakhri das dino me aitekaaf farmaya karte the. Main aapke liye masjid me ek khema (qabbah) laga deti thi, aur aap Fajr ki namaz ke baad us kheme me dakhil hote the.</p>
<ul>
  <li><strong>Hafsa aur Zainab ka khema:</strong> Hafsa ne Aisha se khema lagane ki ijazat mangi to unhone ijazat de di aur Hafsa ne khema laga liya. Jab Zainab bint Jahsh ne dekha to unhone bhi ek khema laga liya.</li>
  <li><strong>Subah Nabi Kareem (ﷺ) ne dekha:</strong> Jab subah Nabi Kareem (ﷺ) ne ye kheme dekhe to farmaya: "Ye kya hai?" Logon ne bataya ke ye Aisha, Hafsa aur Zainab ke kheme hain.</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Kya tum ye samajhte ho ke unhone neki ki khatir aisa kiya hai? Main ab aitekaaf nahi karunga." Chunanche aapne us maheene aitekaaf chhod diya aur uske badle Shawwal ke pehle das dino me aitekaaf farmaya.</li>
</ul>`,
    englishText: `<p>'Amrah reported that 'Aisha (رضي الله عنها) said: "The Prophet (ﷺ) used to observe I'tikaf in the last ten days of Ramadan. I would pitch a small tent for him, and after morning prayer he would enter it."</p>
<ul>
  <li><strong>Tents of Hafsa and Zainab:</strong> Hafsa sought 'Aisha's permission to pitch a tent, and she consented. When Zainab bint Jahsh saw it, she pitched a tent as well.</li>
  <li><strong>The Prophet's morning observation:</strong> When the Prophet (ﷺ) noticed the tents in the morning, he asked: "What is this?" They informed him that they belonged to 'Aisha, Hafsa, and Zainab.</li>
  <li><strong>He (ﷺ) remarked:</strong> "Do you think they were motivated by pure piety? I shall not observe I'tikaf now." So he abandoned his retreat that month and made it up during the first ten days of Shawwal.</li>
</ul>`,
    summaryMessage: "Ibadat me aapas ki rees ya muqable-bazi ikhlaas ke manafi hai; Nabi Kareem (ﷺ) ne tarbiyat ki khatir apna aitekaaf Shawwal tak multawi farma diya.",
    summaryMessageEnglish: "Devotion must be pure and free from competitive rivalry; the Prophet postponed his I'tikaf to instill sincerity."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne aitekaaf ka irada farmaya, lekin jab aitekaaf ki jagah pohnche to dekha ke Aisha, Hafsa aur Zainab ke kheme lage huye hain.</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Kya tum samajhte ho ke ye neki ki raghbat se hai?" Chunanche aap wapas tashreef le gaye aur aitekaaf nahi kiya, phir Shawwal ke das dino me aitekaaf farmaya.</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported:</p>
<ul>
  <li><strong>The Prophet's reaction:</strong> "The Prophet (ﷺ) intended to observe I'tikaf, but when he arrived at the spot, he found tents pitched for 'Aisha, Hafsa, and Zainab. He said: 'Do you consider that they were prompted by righteousness?' So he turned back and refrained from I'tikaf, then observed ten days in Shawwal."</li>
</ul>`,
    summaryMessage: "Masjid me zaroorat se zyada kheme ya parde lagane se namaziyon ko takleef nahi honi chahiye; aitekaaf Saadgi aur khilwat ka naam hai.",
    summaryMessageEnglish: "The prayer hall should not be crowded with extraneous tents; I'tikaf represents quiet humility and personal retreat."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Ali bin Al-Husain (رحمه الله) se ke Ummul Momineen Safiyyah (رضي الله عنها) ne bayan kiya:",
    hinglishText: `<p>Safiyyah (رضي الله عنها) Ramadan ke aakhri ashray me Rasoolullah (ﷺ) se mulaqat ke liye masjid aayi jabki aap aitekaaf me the.</p>
<ul>
  <li><strong>Guftagu aur rukhsat:</strong> Unhone thodi der aapke paas baith kar guftagu ki, phir wapas jane ke liye utheen to Rasoolullah (ﷺ) bhi unhe chhodne ke liye khade huye.</li>
  <li><strong>Do Ansariyon ka guzarna:</strong> Itne me do Ansari sahaba wahan se guzre aur unhone Nabi Kareem (ﷺ) ko dekha to jaldi jaldi aage badhne lage.</li>
  <li><strong>Aap (ﷺ) ne aawaz di:</strong> "Thehro! Ye (meri biwi) Safiyyah bint Huyayy hai." Dono ne arz kiya: "SubhanAllah, ya Rasoolullah! (Kya hum aap par koi shakk kar sakte the?)"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Shaitan insaan ke jism me khoon ki tarah daudta hai; mujhe khadsha hua ke kahin wo tumhare dilon me koi badgumani (waswasa) na daal de."</li>
</ul>`,
    englishText: `<p>'Ali bin Al-Husain reported that Ummul Momineen Safiyyah (رضي الله عنها) related:</p>
<ul>
  <li><strong>Visiting the Prophet in retreat:</strong> "Safiyyah visited Allah's Messenger (ﷺ) in the mosque while he was in I'tikaf during the last ten days of Ramadan. She spoke with him for a while, and when she rose to depart, he stood up to accompany her."</li>
  <li><strong>Two Ansar companions:</strong> "Two Ansar men passed by, and upon noticing the Prophet (ﷺ) with a woman, they hastened their pace."</li>
  <li><strong>The Prophet's clarification:</strong> "He called out: 'Walk slowly! She is none other than Safiyyah bint Huyayy.' They exclaimed: 'SubhanAllah, O Messenger of Allah! (Could we ever suspect you?)'"</li>
  <li><strong>Prophetic wisdom:</strong> "He (ﷺ) replied: 'Satan circulates through the human body like blood; I feared lest he whisper an evil doubt into your hearts.'"</li>
</ul>`,
    summaryMessage: "Tohmat aur badgumani ke maqamaat se bachna sunnat-e-nabawi hai; shubhaat ko foran wazahat karke door kar dena chahiye.",
    summaryMessageEnglish: "Dispelling potential misgivings promptly is a vital Sunnah; proactive clarification protects hearts from suspicion."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Abu Salama bin Abdur Rahman (رحمه الله) se:",
    hinglishText: `<p>Maine Abu Sa'id Al-Khudri (رضي الله عنه) se pucha: "Kya aapne Rasoolullah (ﷺ) se Shab-e-Qadr ke mutalliq kuch suna hai?"</p>
<ul>
  <li><strong>Unhone farmaya:</strong> "Humne darmiyani ashray me aitekaaf kiya aur 20ween subah samaan baandh liya, to aapne farmaya: 'Apne aitekaaf ki jagah thehre raho, Shab-e-Qadr aakhri ashray ki taaq raaton me hai'."</li>
</ul>`,
    englishText: `<p>Abu Salama asked Abu Sa'id Al-Khudri (رضي الله عنه): "Did you hear Allah's Messenger (ﷺ) mentioning the Night of Qadr?"</p>
<ul>
  <li><strong>He replied:</strong> "We practiced I'tikaf in the middle ten days, and on the 20th morning packed our belongings, whereupon he instructed: 'Return to your retreat, for the Night of Qadr is within the odd nights of the final ten.'"</li>
</ul>`,
    summaryMessage: "Aitekaaf ko mukammal ahtamam ke sath aakhri ashray ki aakhri ghari tak jari rakhna chahiye.",
    summaryMessageEnglish: "I'tikaf should be sustained with unwavering dedication through the concluding hours of the blessed month."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ki azwaaj me se ek mohtarma (Mustahaza) ne aapke sath aitekaaf kiya jabki unhe beemari ki wajah se khoon (Istihazah) aata tha.</p>
<ul>
  <li><strong>Namaz aur aitekaaf:</strong> "Wo surkh aur zard rang ke aasaar dekhti theen, aur baaz auqaat namaz padhte waqt hum unke neeche ek tabaq (bartan) rakh dete the taake masjid paak rahe."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported:</p>
<ul>
  <li><strong>I'tikaf with Istihadah (non-menstrual bleeding):</strong> "One of the Prophet's wives observed I'tikaf with him while experiencing non-menstrual bleeding; she observed red and yellowish traces, and at times we placed a basin beneath her while praying to preserve the cleanliness of the mosque."</li>
</ul>`,
    summaryMessage: "Istihazah (beemari ka khoon) aitekaaf aur namaz me man'e nahi hai; safai aur taharat ka ahtamam karke ibadat jaiz hai.",
    summaryMessageEnglish: "Non-menstrual bleeding (Istihadah) does not invalidate I'tikaf or prayer, provided hygiene is diligently maintained."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Ali bin Al-Husain (رحمه الله) se ke Safiyyah (رضي الله عنها) ne bayan farmaya:",
    hinglishText: `<p>Azwaaj-e-mutahharat masjid me Rasoolullah (ﷺ) ke paas theen jab aap aitekaaf me the, phir sab wapas jaane lageen.</p>
<ul>
  <li><strong>Aap (ﷺ) ne Safiyyah se farmaya:</strong> "Jaldi na karo, main tumhe ghar tak chhodne chalta hoon." (Unka ghar Usama bin Zaid ke ghar me tha).</li>
  <li><strong>Raste me wazahat:</strong> Do Ansari mard guzre to aapne unhe bula kar farmaya: "Ye Safiyyah bint Huyayy hai; shaitan rag-o-pay me daudta hai, mujhe khauf hua ke tumhare dilon me koi burayi na daal de."</li>
</ul>`,
    englishText: `<p>'Ali bin Al-Husain reported from Safiyyah (رضي الله عنها):</p>
<ul>
  <li><strong>Escorting his wife:</strong> "The wives of the Prophet (ﷺ) visited him in the mosque during I'tikaf, and when they rose to leave, he said to Safiyyah: 'Do not rush; I shall escort you home.' (Her residence was at the house of Usama)."</li>
  <li><strong>Clarification to companions:</strong> "When two Ansar passed by, he called them and said: 'This is Safiyyah bint Huyayy; Satan flows like blood, and I feared he might cast evil suspicion into your hearts.'"</li>
</ul>`,
    summaryMessage: "Mu'takif apni biwi ko raat ke waqt hifazat ke sath ghar tak chhodne ke liye masjid ke darwaze ya qareeb tak ja sakta hai.",
    summaryMessageEnglish: "A man in I'tikaf may escort his spouse safely to the entrance or near her dwelling without disrupting his retreat."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Ali bin Al-Husain (رحمه الله) Safiyyah (رضي الله عنها) se:",
    hinglishText: `<p>Safiyyah (رضي الله عنها) Nabi Kareem (ﷺ) se milne aayi jab aap aitekaaf me the. Jab wo wapas loutne lageen to Nabi Kareem (ﷺ) unke sath chalne lage.</p>
<ul>
  <li><strong>Ansari sahabi ka dekhna:</strong> Ek Ansari ne aapko dekha to aapne foran farmaya: "Idhar aao! Ye meri biwi Safiyyah hai."</li>
  <li><strong>Hikmat:</strong> Aapne farmaya: "Shaitan insaan ke rag-o-reshe me khoon ki tarah sancharta hai."</li>
</ul>`,
    englishText: `<p>'Ali bin Al-Husain reported from Safiyyah (رضي الله عنها):</p>
<ul>
  <li><strong>The night escort:</strong> "Safiyyah visited the Prophet (ﷺ) during I'tikaf. When she returned, he walked with her. An Ansari companion caught sight of them, so the Prophet (ﷺ) summoned him: 'Come here! This is my wife Safiyyah.'"</li>
  <li><strong>Profound rationale:</strong> "He stated: 'Satan courses through humanity like the circulation of blood.'"</li>
</ul>`,
    summaryMessage: "Apne kirdar aur aabroo ki hifazat karna aur logon ko badgumani se bachana ek azeem islami adab hai.",
    summaryMessageEnglish: "Safeguarding personal integrity and preventing observers from misinterpreting situations is a noble Islamic ethic."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    hinglishText: `<p>Humne Rasoolullah (ﷺ) ke sath darmiyani ashray me aitekaaf kiya. 20ween subah humne apna bistar o samaan baandh liya.</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jisne mere sath aitekaaf kiya tha wo apni jagah wapas lout jaye; kyunki mujhe Shab-e-Qadr aakhri ashray ki taaq raaton me dikhayi gayi hai."</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri (رضI الله عنه) narrated: "We observed I'tikaf with Allah's Messenger (ﷺ) in the middle ten days. On the morning of the twentieth we packed our gear."</p>
<ul>
  <li><strong>The Prophet's command:</strong> "He instructed: 'Whoever observed retreat with me should return to his place of retreat; for I have been shown Laylat al-Qadr within the odd nights of the final ten.'"</li>
</ul>`,
    summaryMessage: "Ibadat ke behtareen auqaat ki talaash me lagan aur jadojehad qabil-e-tehseen hai.",
    summaryMessageEnglish: "Eagerly striving to catch the most blessed seasons of worship merits high spiritual commendation."
  },
  {
    id: 16,
    narrator: "Riwayat hai: 'Amrah bint Abdur Rahman (رحمها الله) se ke Aisha (رضي الله عنها) ne farmaya:",
    hinglishText: `<p>Rasoolullah (ﷺ) har saal Ramadan me aitekaaf farmaya karte the. Fajr ki namaz padh kar aap apne aitekaaf ke kheme me tashreef le jaate the.</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ki ijazat:</strong> Aisha ne aitekaaf ki ijazat mangi to aapne ijazat di aur unka khema laga diya gaya. Hafsa ne dekha to unhone bhi khema lagaya, aur Zainab ne bhi khema laga diya.</li>
  <li><strong>Aitekaaf multawi farmaya:</strong> Fajr ke baad aapne char kheme dekhe to daryaft farmaya: "Ye kya hai?" Aapne farmaya: "Kya ye neki ki khatir hai?" Phir aapne apna khema ukharwa diya aur Ramadan me aitekaaf chhod kar Shawwal ke aakhri das dino me aitekaaf farmaya.</li>
</ul>`,
    englishText: `<p>'Amrah bint 'Abdur-Rahman reported that 'Aisha (رضي الله عنها) said: "Allah's Messenger (ﷺ) used to practice I'tikaf every Ramadan. After offering Fajr prayer, he entered his tent."</p>
<ul>
  <li><strong>Permission sought:</strong> "'Aisha asked permission to observe I'tikaf, which he granted, and her tent was pitched. Hafsa followed suit, and then Zainab pitched hers as well."</li>
  <li><strong>Postponement:</strong> "Upon seeing four tents after dawn, he asked: 'What is this? Is it truly done out of piety?' He ordered his tent dismantled, skipped retreat in Ramadan, and performed it in Shawwal."</li>
</ul>`,
    summaryMessage: "Agar aitekaaf me riyakari ya ghair zaroori bheer ka andesha ho to use munasib waqt tak multawi kiya ja sakta hai.",
    summaryMessageEnglish: "If spiritual retreat risks becoming encumbered by ostentation or overcrowding, it may be prudently rescheduled."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Abdullah bin 'Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Umar bin Al-Khattab (رضي الله عنه) ne arz kiya: "Ya Rasoolullah! Maine zamaana-e-jahiliyyat me Masjid-e-Haram me ek raat ke aitekaaf ki mannat maani thi."</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Apni mannat poori karo."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that 'Umar bin Al-Khattab (رضي الله عنه) said: "O Messenger of Allah! I made a vow in the pre-Islamic days to observe I'tikaf for one night in Al-Masjid Al-Haram."</p>
<ul>
  <li><strong>He (ﷺ) replied:</strong> "Fulfill your vow."</li>
</ul>`,
    summaryMessage: "Baghair roze ke sirf ek raat ka aitekaaf bhi shar'an jaiz aur durust hai.",
    summaryMessageEnglish: "Observing I'tikaf overnight even without daytime fasting is legally valid and recognized."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Abdullah bin 'Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Umar (رضي الله عنه) ne zamaana-e-jahiliyyat me Masjid-e-Haram me aitekaaf ki mannat maani thi, to Rasoolullah (ﷺ) ne Umar se farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Apni mannat poori karo."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that 'Umar vowed in the pre-Islamic era to perform I'tikaf in Al-Masjid Al-Haram. Allah's Messenger (ﷺ) said to 'Umar:</p>
<ul>
  <li><strong>He (ﷺ) instructed:</strong> "Fulfill your vow."</li>
</ul>`,
    summaryMessage: "Neki ke ahed o paiman ko poora karna imaan ki shaan hai.",
    summaryMessageEnglish: "Faithfully discharging covenants of righteousness reflects high spiritual character."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Abu Hurairah (رضي الله عنه) bayan farmate hain:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ka aitekaaf:</strong> "Nabi Kareem (ﷺ) har saal Ramadan me das (10) din ka aitekaaf farmaya karte the; lekin jis saal aapka wisaal hua, us saal aapne bees (20) din ka aitekaaf farmaya."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) narrated:</p>
<ul>
  <li><strong>Prophetic duration:</strong> "The Prophet (ﷺ) used to observe I'tikaf for ten days every year during Ramadan; but in the year of his passing, he remained in I'tikaf for twenty days."</li>
</ul>`,
    summaryMessage: "Zindagi ke aakhri daur me ibadat aur aitekaaf me mazeed izafa karna aakhirat ki tayyari ka aala tareeqa hai.",
    summaryMessageEnglish: "Intensifying worship and spiritual retreat in the later stages of life embodies preparation for the Hereafter."
  },
  {
    id: 20,
    narrator: "Riwayat hai: 'Amrah bint Abdur Rahman (رحمها الله) se ke Aisha (رضي الله عنها) ne farmaya:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Ramadan ke aakhri das dino me aitekaaf ka irada farmaya to Aisha ne ijazat mangi aur aapne ijazat di. Hafsa aur Zainab ne bhi kheme laga liye.</p>
<ul>
  <li><strong>Aap (ﷺ) ka tarz-e-amal:</strong> Jab aapne kheme dekhe to farmaya: "Kya tum ye samajhte ho ke unhone neki ki khatir aisa kiya hai?" Aapne apna aitekaaf multawi kar diya aur Shawwal ke pehle das dino me aitekaaf farmaya.</li>
</ul>`,
    englishText: `<p>'Amrah bint 'Abdur-Rahman reported that 'Aisha (رضي الله عنها) said: "Allah's Messenger (ﷺ) intended to observe I'tikaf in the last ten days of Ramadan, and granted permission to 'Aisha, Hafsa, and Zainab to pitch their tents."</p>
<ul>
  <li><strong>His response:</strong> "When he observed the row of tents, he remarked: 'Do you suppose they are driven by genuine piety?' He abandoned his retreat in Ramadan and completed ten days in Shawwal."</li>
</ul>`,
    summaryMessage: "Ibadat me khalish aur aapas ki raqabat se bach kar akele me khuloos ke saath Rab ki ibadat karni chahiye.",
    summaryMessageEnglish: "Worship must remain untainted by rivalry; pure seclusion with one's Lord demands complete sincerity."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Urwah bin Az-Zubair (رحمه الله) se ke Aisha (رضي الله عنها) ne farmaya:",
    hinglishText: `<p>Aisha (رضي الله عنها) haiz ki haalat me Nabi Kareem (ﷺ) ke sar me tel aur kanghi karti theen jabki aap masjid me aitekaaf me the.</p>
<ul>
  <li><strong>Aap (ﷺ) ka amal:</strong> "Aap apna sar-e-mubarak unke hujre ki taraf badha dete the jabki Aisha apne kamre me hoti theen."</li>
</ul>`,
    englishText: `<p>'Urwah bin Az-Zubair reported that 'Aisha (رضي الله عنها) said: "While menstruating, 'Aisha used to comb and oil the hair of the Prophet (ﷺ) while he was in I'tikaf in the mosque."</p>
<ul>
  <li><strong>His action:</strong> "He stretched out his head toward her while she remained inside her private chamber."</li>
</ul>`,
    summaryMessage: "Ghar me rehne wali biwi masjid me baithe mu'takif shohar ki zaroori khidmat bina kisi karahat ke kar sakti hai.",
    summaryMessageEnglish: "A wife inside her adjoining room may attend to her husband's grooming during his retreat without any impropriety."
  }
];

const hadithMap = new Map(book33Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Ramadan ke aakhri das dino me aitekaaf karna",
    introHinglish: "Aur aitekaaf kisi bhi masjid me durust hai jaisa ke Allah Ta'ala ka farman hai: '... Aur un (biwiyon) se mubashirat na karo jabki tum masajid me aitekaaf kiye huye ho. Ye Allah ki muqarrar karda hudood hain, pas inke qareeb na jao...' [Surah Al-Baqarah: 187]."
  },
  2: {
    titleHinglish: "Haiza aurat ka mu'takif ke baalon me kanghi karna"
  },
  3: {
    titleHinglish: "Mu'takif ka zaroorat-e-bashri ke siwa ghar me dakhil na hona"
  },
  4: {
    titleHinglish: "Mu'takif ka ghusl karna aur safai ka ahtamam"
  },
  5: {
    titleHinglish: "Raat ke waqt aitekaaf karna"
  },
  6: {
    titleHinglish: "Aurat ka aitekaaf karna"
  },
  7: {
    titleHinglish: "Masjid me aitekaaf ke liye khema lagana"
  },
  8: {
    titleHinglish: "Mu'takif ka biwi ko chhodne ke liye masjid ke darwaze tak jana"
  },
  9: {
    titleHinglish: "20ween tareekh ki subah aitekaaf se bahar nikalna"
  },
  10: {
    titleHinglish: "Mustahaza (beemari ke khoon wali) aurat ka aitekaaf karna"
  },
  11: {
    titleHinglish: "Biwi ka apne shohar se aitekaaf ki jagah milne aana"
  },
  12: {
    titleHinglish: "Mu'takif ka badgumani door karne ke liye wazahat karna"
  },
  13: {
    titleHinglish: "Subah ke waqt aitekaaf se farigh hokar nikalna"
  },
  14: {
    titleHinglish: "Shawwal ke maheene me qaza aitekaaf karna"
  },
  15: {
    titleHinglish: "Baghair roze ke aitekaaf karna"
  },
  16: {
    titleHinglish: "Zamaana-e-jahiliyyat me maani gayi aitekaaf ki mannat poori karna"
  },
  17: {
    titleHinglish: "Ramadan ke darmiyani ashray me aitekaaf karna"
  },
  18: {
    titleHinglish: "Aitekaaf ka irada karke kisi wajah se multawi karna"
  },
  19: {
    titleHinglish: "Mu'takif ka apna sar ghar me badha kar dhulwana"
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

console.log(`Successfully updated Book 33:
- Updated ${bookData.hadiths.length} of ${bookData.hadiths.length} hadiths.
- Updated ${bookData.chapters.length} chapters.`);

