// scripts/build-complete-book-45.mjs
// Book 45: Lost Things Picked up by Someone (Luqtah) (كتاب اللقطة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-45.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book45Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Ubayy bin Ka'b (رضي الله عنه) se:",
    hinglishText: `<p>Mujhe ek theli mili jisme sau (100) dinaar the. Main Nabi Kareem (ﷺ) ki khidmat me hazir hua aur bataya:</p>
<ul>
  <li><strong>Ek saal ailaan:</strong> "Aap (ﷺ) ne farmaya: 'Ek saal tak logon me iska ailaan karo.' Maine ek saal ailaan kiya magar koi lene na aaya. Main dobara hazir hua to farmaya: 'Ek saal mazeed ailaan karo.' Phir teesre saal bhi farmaya: 'Ek saal mazeed ailaan karo.' Aakhir me Aap (ﷺ) ne farmaya: 'Uski theli, uske baandhne ki dori aur raqam ki ginti achhi tarah yaad rakho; agar uska maalik aa jaye to use de dena, warna tum khud ise istemaal kar sakte ho.'"</li>
</ul>`,
    englishText: `<p>Ubayy bin Ka'b (رضي الله عنه) reported: "I found a purse containing one hundred gold dinars and presented it before the Prophet (ﷺ):"</p>
<ul>
  <li><strong>Announcing the lost trust:</strong> "The Prophet (ﷺ) instructed: 'Announce it publicly for one year.' I announced it for a year, yet no owner appeared. The Prophet instructed repeated announcements, finally ruling: 'Remember the description of its purse, its binding drawstring, and exact count; if the rightful owner arrives, deliver it to him, otherwise you may utilize it.'"</li>
</ul>`,
    summaryMessage: "Giri hui qeemti cheez (Luqatah) paane par fauran ailaan karna farz hai; maalik na milne par amaanat ki shart ke sath istemaal jaiz hai.",
    summaryMessageEnglish: "Found lost property of substantial value must be publicly announced for a full year; if unclaimed, it may be utilized subject to restitution."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Zaid bin Khalid Al-Juhani (رضي الله عنه) se:",
    hinglishText: `<p>Ek badwi ne Rasoolullah (ﷺ) se giri-padi cheez (Luqatah) ke baare me daryaft kiya:</p>
<ul>
  <li><strong>Hukm-e-Nabawi:</strong> "Aap (ﷺ) ne farmaya: 'Ek saal tak uska ailaan karo, uski theli aur dori ko pehchan lo; agar koi daawedaar aakar sahi nishaniyan bata de to use de do, warna tum khud kharch kar lo.' Usne pucha: 'Gumshuda bakri ka kya hukm hai?' Farmaya: 'Wo ya to tumhari hai, ya tumhare bhai ki, ya bhediye ki (yani use zaya hone se bachane ke liye le lo).'"</li>
</ul>`,
    englishText: `<p>Zaid bin Khalid Al-Juhani (رضI الله عنه) narrated that a bedouin asked the Prophet (ﷺ) concerning picked up lost items:</p>
<ul>
  <li><strong>Public announcement and stray sheep:</strong> "The Prophet (ﷺ) stated: 'Announce it for one full year. Memorize the features of its pouch and cord; if a claimant describes it accurately, surrender it to him, otherwise utilize it.' The man asked: 'What of a lost sheep?' The Prophet said: 'It belongs to you, your brother, or the wolf (take it to rescue it).'"</li>
</ul>`,
    summaryMessage: "Bhed-bakri ko halakat se bachane ke liye pakad kar sambhalna jaiz hai kyunki wo darindon ka nivala ban sakti hai.",
    summaryMessageEnglish: "Rescuing vulnerable lost livestock like sheep prevents their destruction by predators, preserving value for the community."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Yazid Maula Al-Munba'ith (رحمه الله) se, Hazrat Zaid bin Khalid Al-Juhani (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) se Luqatah aur gumshuda oont ke baare me daryaft kiya gaya:</p>
<ul>
  <li><strong>Gumshuda Oont:</strong> "Aap (ﷺ) ne theli aur dori yaad rakhne aur ek saal ailaan karne ka hukm diya. Jab gumshuda oont ke baare me pucha gaya to Aap (ﷺ) ne farmaya: 'Oont ko chhod do! Uske sath uske khur hain aur uska mashkeeza (paani) hai, wo khud paani par pohnch sakta hai aur drakht char sakta hai yahan tak ke uska maalik use dhoondh le!'"</li>
</ul>`,
    englishText: `<p>Yazid reported from Zaid bin Khalid Al-Juhani (رضي الله عنه):</p>
<ul>
  <li><strong>Stray camels:</strong> "The Prophet commanded announcing found pouches for a year and rescuing stray sheep. When asked concerning a stray camel, the Prophet (ﷺ) instructed: 'Leave it alone! It carries its hooves and its reservoir of water; it navigates to watering stations and browses the trees until its master finds it.'"</li>
</ul>`,
    summaryMessage: "Taaqatwar janwar (jaise oont) jo apni hifazat khud kar sake use pakadna mamnoo hai; use azaad chhod diya jaye.",
    summaryMessageEnglish: "Robust animals like camels that sustain themselves independently must not be captured; they should be left for their owners to recover."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Zaid bin Khalid Al-Juhani (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) se kisi ne giri hui cheez ke baare me pucha:</p>
<ul>
  <li><strong>Ailaan aur nishaniyan:</strong> "Aap (ﷺ) ne farmaya: 'Uski theli aur dori pehchan lo aur ek saal ailaan karo. Agar maalik aaye to use de do warna jaisa chaho istemaal karo.' Gumshuda bakri ke baare me farmaya: 'Wo tumhari hai ya tumhare bhai ki ya bhediye ki.' Aur gumshuda oont par farmaya: 'Tujhe usse kya garaz! Uske paas paani aur khur hain, wo char sakta hai yahan tak ke maalik mil jaye.'"</li>
</ul>`,
    englishText: `<p>Zaid bin Khalid (رضي الله عنه) reported:</p>
<ul>
  <li><strong>Three categories of found property:</strong> "The Prophet (ﷺ) instructed: 'Note its container and cord, and announce it for a year. If the owner appears, deliver it, otherwise do as you please.' Regarding stray sheep: 'It is for you, your brother, or the wolf.' Regarding stray camels: 'You have no concern with it; it possesses its water reservoir and feet until its owner recovers it.'"</li>
</ul>`,
    summaryMessage: "Luqatah ki qismo me farq: be-jaan maal ka ailaan kiya jaye, kamzor janwar ko bachaaya jaye, aur taaqatwar ko chhod diya jaye.",
    summaryMessageEnglish: "Inanimate lost goods require announcement, weak stray animals require protection, while self-sufficient animals must be left alone."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abdur-Rahman bin Hurmuz Al-A'raj (رحمه الله) se, Hazrat Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Bani Israel ke tajir ke silsile me Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Samandar me lakdi ka milna (Luqatah):</strong> "Maaldaar qarz-khwah saahil par kashti ka intizar kar raha tha ke achanak usne lakdi ka ek lathha behta dekha. Usne lakdi ko indhan (firewood) ke liye utha liya. Ghar la kar jab use aarey se cheera to uske andar se uske ek hazaar dinaar aur khat bar-aamad hue!"</li>
</ul>`,
    englishText: `<p>'Abdur-Rahman bin Hurmuz related from Abu Hurairah (رضي الله عنه):</p>
<ul>
  <li><strong>The floating timber as Luqatah:</strong> "The creditor surveyed the seashore awaiting incoming vessels. He spotted a piece of drifting wood and brought it home for firewood. Upon sawing the log, he discovered his thousand gold dinars and the borrower's letter sealed inside!"</li>
</ul>`,
    summaryMessage: "Samandar me behti hui lakdi ya be-qadr cheez ko uthana jaiz hai; aur Allah Ta'ala amaanat ko uske haqdaar tak pohcha deta hai.",
    summaryMessageEnglish: "Retrieving adrift driftwood from the sea is lawful; Allah miraculously delivers trusts to their rightful destinations."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ke taqwa aur parhezgari ke silsile me:</p>
<ul>
  <li><strong>Raste me giri hui khajoor:</strong> "Nabi Kareem (ﷺ) raste me giri hui khajoor ke paas se guzre to farmaya: 'Agar mujhe yeh khadsha na hota ke yeh kahin sadqe ki khajoor na ho, to main ise zaroor kha leta!'"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported regarding the exemplary piety of the Prophet (ﷺ):</p>
<ul>
  <li><strong>The fallen date:</strong> "The Prophet (ﷺ) passed by a date fallen on the pathway and remarked: 'Were I not concerned that it might belong to charity (Sadaqah, which is unlawful for my family), I would have eaten it!'"</li>
</ul>`,
    summaryMessage: "Mani' Sadqah (Aal-e-Muhammad) hone ke sabab shubha se bachna aur mamooli cheez me bhi aala taqwa ikhtiyar karna sunnat hai.",
    summaryMessageEnglish: "The Prophet demonstrated utmost piety by abstaining even from a fallen date due to the remote possibility of it being charity."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne irshad farmaya:</p>
<ul>
  <li><strong>Bistar par khajoor:</strong> "Kabhi main apne ghar wapas lout-ta hoon aur apne bistar par giri hui khajoor pata hoon, main use khane ke liye uthata hoon magar phir khadsha hota hai ke kahin yeh sadqah na ho, to main use daal deta hoon."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) said:</p>
<ul>
  <li><strong>Scrupulous piety:</strong> "Sometimes I return home and find a date fallen upon my bedding; I pick it up to eat it, but fearing it may be from charity, I cast it aside."</li>
</ul>`,
    summaryMessage: "Mashkook cheezon se parhez karna aur haraam-o-shubha se daaman bachaana azeem taqwa hai.",
    summaryMessageEnglish: "Refraining from items enveloped in subtle doubt safeguards spiritual purity and exemplars supreme God-consciousness."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Haram-e-Makkah ke ahem ehkamat ke silsile me Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Haram ki Luqatah ka ahem hukm:</strong> "Makkah ke kaantedaar drakhton ko na kaata jaye, uske shikar ko na bhagaya jaye, aur uski giri hui cheez (Luqatah) ko koi na uthaye siwaye us shakhs ke jo hamesha ke liye uska ailaan karta rahe! Aur uski ghaas na kaati jaye. Hazrat Abbas ne arz kiya: 'Ya Rasoolullah! Siwaye Izkhar (khushboodaar ghaas) ke kyunki wo loharon aur gharon ke kaam aati hai.' Aap (ﷺ) ne farmaya: 'Haan, siwaye Izkhar ke!'"</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) reported that Allah's Messenger (ﷺ) stated on the sanctity of Mecca:</p>
<ul>
  <li><strong>Mecca's inviolable sanctuary and Luqatah:</strong> "Its thorny foliage must not be cleared, its game must not be chased, and its lost items must never be picked up except by someone who permanently announces them publicly, and its grass must not be uprooted. Al-'Abbas petitioned: 'Except Idhkhir grass, O Messenger of Allah, for our smiths and roofing.' He affirmed: 'Except Idhkhir.'"</li>
</ul>`,
    summaryMessage: "Haram-e-Makkah ki giri hui cheez ko zaati istemaal ke liye nahi uthaya ja sakta; sirf wahi uthaye jo daayemi ailaan karne ka azm rakhta ho.",
    summaryMessageEnglish: "Lost articles within the Meccan sanctuary cannot be appropriated for personal use; they may only be handled by those dedicated to perpetual announcement."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Fatah-e-Makkah ke din Rasoolullah (ﷺ) ne ahem khutba irshad farmaya:</p>
<ul>
  <li><strong>Khutba-e-Fatah:</strong> "Allah ne Makkah se qital ko haraam farmaya hai. Uski giri hui cheez ko sirf wahi uthaye jo hamesha ailaan kare; aur jiska koi azeez qatal ho jaye use diyat lene ya qisas lene ka ikhtiyar hai. Hazrat Abbas ne Izkhar ghaas ka istisna manga to Aap (ﷺ) ne manzoor farmaya. Phir ek Yamani Sahabi (Abu Shah) ne arz kiya ke ya Rasoolullah yeh bayaan mere liye likhwa dijiye, to Aap (ﷺ) ne farmaya: 'Abu Shah ke liye yeh khutba likh do!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) narrated that upon the conquest of Mecca, Allah's Messenger (ﷺ) delivered a historic address:</p>
<ul>
  <li><strong>Decrees of the Sanctuary:</strong> "Allah has prohibited bloodshed in Mecca. Its lost articles must never be picked up except by someone making perpetual public announcements. The heirs of a murder victim retain the choice of blood-indemnity or retaliation. He granted exception to Idhkhir grass upon Al-'Abbas's request. When a Yemeni companion (Abu Shah) requested a transcript of the sermon, the Prophet commanded: 'Write it down for Abu Shah!'"</li>
</ul>`,
    summaryMessage: "Haram ki hurmat qayamat tak qayam hai; aur sunnat aur hadees ko tehreer me mehfooz karna Sahaba-e-Karam ke daur se mashroo hai.",
    summaryMessageEnglish: "The inviolable sanctity of Mecca endures eternally; transcribing prophetic discourses into written records was directly sanctioned."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne doosron ke maweshiyon ka doodh bila-ijazat dohne se sakht mana farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Kisi shakhs ke janwar ka doodh uske maalik ki ijazat ke baghair hargiz na doha jaye! Kya tum me se koi shakhs yeh pasand karega ke koi uske bhandaar (toshay-khane) me ghus kar uske bartan tode aur uska khana chura le jaye?! Janwaron ke thann unke maalik ke toshay-khane hain jisme unki rozi mehfooz hai, pas koi shakhs kisi ke janwar ka doodh bila-ijazat na dohe!"</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported that Allah's Messenger (ﷺ) stated:</p>
<ul>
  <li><strong>Prohibiting unauthorized milking:</strong> "No animal must ever be milked without the explicit permission of its owner! Would any of you appreciate someone breaking into his storehouse, smashing his containers, and plundering his provisions? The udders of animals are their owners' storehouses containing their sustenance; let no one milk another's beast without permission!"</li>
</ul>`,
    summaryMessage: "Doosron ke maal aur maweshiyon me dast-darazi karna haraam hai; baghair maalik ki ijazat ke doodh nikalna chori ke mutradif hai.",
    summaryMessageEnglish: "Milking another's livestock without explicit permission is strictly prohibited, equivalent to burglarizing a private storehouse."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Zaid bin Khalid Al-Juhani (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) se Luqatah ke mutalliq daryaft kiya gaya:</p>
<ul>
  <li><strong>Ailaan aur zimmedari:</strong> "Aap (ﷺ) ne farmaya: 'Ek saal tak uska ailaan karo, phir uski theli aur dori pehchan lo aur use istemaal me le aao; agar baad me uska maalik aa jaye to wo raqam use ada kar do.' Aur gumshuda bakri ke baare me farmaya: 'Ise le lo, kyunki yeh tumhari hai ya tumhare bhai ki ya bhediye ki.'"</li>
</ul>`,
    englishText: `<p>Zaid bin Khalid Al-Juhani (رضي الله عنه) reported:</p>
<ul>
  <li><strong>Procedures of lost property:</strong> "The Prophet (ﷺ) instructed: 'Announce it for one full year, note its pouch and cord, and utilize the funds; if its rightful owner appears subsequently, reimburse him in full.' Concerning stray sheep: 'Take it, for it belongs to you, your brother, or the wolf.'"</li>
</ul>`,
    summaryMessage: "Ek saal ke baad agar Luqatah kharch kar liya jaye aur maalik baad me aa jaye to uski qeemat wapas lautana wajib hai.",
    summaryMessageEnglish: "If unclaimed found money is utilized after a year's announcement, the finder remains bound to reimburse the owner if he appears."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Suwaid bin Ghaflah (رحمه الله) se, Hazrat Ubayy bin Ka'b (رضي الله عنه) se:",
    hinglishText: `<p>Main Ghazwa me Salman bin Rabiah ke sath tha to mujhe raste me ek koda (chabuk/whip) gira hua mila. Maine use utha liya. Jab hum Hajj ke baad Madinah pohnche to maine Hazrat Ubayy bin Ka'b (رضي الله عنه) se daryaft kiya:</p>
<ul>
  <li><strong>Sau dinaar ka waqia:</strong> "Hazrat Ubayy ne bataya: 'Nabi Kareem (ﷺ) ke zamane me mujhe ek theli mili jisme sau (100) dinaar the. Nabi Kareem (ﷺ) ne mujhe teen saal tak lagataar ailaan karne ka hukm farmaya, phir farmaya ke nishaniyan yaad rakho, agar maalik na aaye to istemaal kar lo.'"</li>
</ul>`,
    englishText: `<p>Suwaid bin Ghaflah reported from Ubayy bin Ka'b (رضي الله عنه): "During an expedition I discovered a dropped whip. Passing through Medina, I consulted Ubayy bin Ka'b:"</p>
<ul>
  <li><strong>The bag of one hundred dinars:</strong> "Ubayy stated: 'During the Prophet's lifetime I found a purse containing a hundred dinars. The Prophet instructed me to announce it across consecutive years, finally directing me to memorize its specifications and utilize it as a trust.'"</li>
</ul>`,
    summaryMessage: "Choti mamooli cheez (koda) aur badi qeemti cheez (100 dinaar) ke ehkamat me farq hai; qeemti cheez me lamba ailaan zaroori hai.",
    summaryMessageEnglish: "Minor trivial articles require brief efforts, whereas substantial lost treasures require exhaustive public announcement before use."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Salamah bin Kuhail (رحمه الله) se, Hazrat Ubayy bin Ka'b (رضي الله عنه) se:",
    hinglishText: `<p>Ubayy bin Ka'b (رضي الله عنه) ki sau dinaar wali hadees ke silsile me:</p>
<ul>
  <li><strong>Ailaan ki muddat:</strong> "Hazrat Ubayy bin Ka'b ne us theli ka ailaan farmaya tha. Rawi ko shubha tha ke unhone ek saal ailaan kiya tha ya teen saal tak ailaan jari rakha tha."</li>
</ul>`,
    englishText: `<p>Salamah bin Kuhail related from Ubayy bin Ka'b (رضي الله عنه):</p>
<ul>
  <li><strong>Duration of announcement:</strong> "Ubayy announced the found pouch diligently, with sub-narrators verifying whether the public announcement spanned one year or three successive seasons."</li>
</ul>`,
    summaryMessage: "Rawiyon ki ahtiyaat aur amaanatdaari hadees ke alfaz ki hifazat me nihayat ahem pehlu hai.",
    summaryMessageEnglish: "Meticulous narration preserves legal precision regarding the minimum duration required for lost property declarations."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Zaid bin Khalid Al-Juhani (رضي الله عنه) se:",
    hinglishText: `<p>Ek dehati ne Rasoolullah (ﷺ) se Luqatah ke baare me daryaft kiya:</p>
<ul>
  <li><strong>Mukammal wazahat:</strong> "Aap (ﷺ) ne farmaya: 'Ek saal tak ailaan karo. Agar koi aakar theli aur dori ki sahi pehchan bata de to use de do, warna kharch kar lo.' Usne gumshuda oont ka pucha to farmaya: 'Tujhe usse kya lena, uske paas paani aur khur hain, use chhod do.' Aur bakri ke baare me farmaya: 'Wo tumhari hai ya tumhare bhai ki ya bhediye ki.'"</li>
</ul>`,
    englishText: `<p>Zaid bin Khalid Al-Juhani (رضI الله عنه) reported:</p>
<ul>
  <li><strong>Comprehensive rulings:</strong> "The Prophet (ﷺ) ordered: 'Announce it for a year; if someone identifies its purse and cords, deliver it, otherwise spend it.' Regarding stray camels: 'You have no concern with it; it carries its water reserves and hooves.' Regarding stray sheep: 'Take it, for it belongs to you, your brother, or the wolf.'"</li>
</ul>`,
    summaryMessage: "Shariat ka har hukm hikmat par mabni hai; qabil-e-hifazat janwar ko bachaana aur khud-kafeel janwar ko azaad rakhna adal hai.",
    summaryMessageEnglish: "Islamic law balances compassionate intervention for vulnerable strays with non-interference toward robust self-sufficient animals."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Hazrat Abu Bakr Siddiq (رضي الله عنه) se:",
    hinglishText: `<p>Hijrat ke safar me Hazrat Abu Bakr Siddiq (رضي الله عنه) aur Rasoolullah (ﷺ) ka qissa:</p>
<ul>
  <li><strong>Doodh dohna aur khidmat:</strong> "Main raste me ja raha tha to ek charwaha apni bakriyan haankta hua mila. Maine pucha: 'Tum kiske ghulam ho?' Usne Quraish ke ek shakhs ka naam liya jise main jaanta tha. Maine pucha: 'Kya bakriyon me kuch doodh hai?' Usne kaha: 'Haan.' Maine kaha: 'Kya mere liye doodh dohoge?' Usne kaha: 'Haan.' Maine use hukm diya to usne bakri ki taangein baandheen, apne haathon aur thann se gard-o-gubaar saaf kiya aur thoda doodh doha. Maine wo doodh Rasoolullah (ﷺ) ki khidmat me pesh kiya aur thanda kiya. Aap (ﷺ) ne use nosh farmaya yahan tak ke mera dil khush ho gaya!"</li>
</ul>`,
    englishText: `<p>Hazrat Abu Bakr As-Siddiq (رضي الله عنه) recorded regarding the historic journey of Hijrah:</p>
<ul>
  <li><strong>Permissible sustenance on journeys:</strong> "While traveling, I encountered a shepherd driving sheep belonging to a known Quraishi acquaintance. I asked if the sheep had milk and if he would milk for us with customary permission. He consented, cleaned his hands and the sheep's udder thoroughly, and drew fresh milk. I cooled it and presented the vessel to Allah's Messenger (ﷺ), who drank until my heart was filled with joy!"</li>
</ul>`,
    summaryMessage: "Safar me musafir ka charwahe se zaroorat ke waqt dastoor ke mutabiq doodh talab karna aur safai ka ehtemam karna sunnat-e-Sahaba hai.",
    summaryMessageEnglish: "Acquiring milk from a shepherd under customary consent during travels while observing strict hygiene reflects noble prophetic conduct."
  }
];

const hadithMap = new Map(book45Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Giri hui cheez ke maalik ki nishaniyan aur tasdeeq"
  },
  2: {
    titleHinglish: "Gumshuda oont ko na pakadne ka hukm"
  },
  3: {
    titleHinglish: "Gumshuda bakri ko halakat se bachane ke liye pakadna"
  },
  4: {
    titleHinglish: "Agar ek saal tak giri hui cheez ka maalik na mile"
  },
  5: {
    titleHinglish: "Agar kisi ko samandar me behti hui lakdi ya cheez mile"
  },
  6: {
    titleHinglish: "Raste me giri hui khajoor paane ka hukm aur parhezgari"
  },
  7: {
    titleHinglish: "Haram-e-Makkah me giri hui cheez ka ailaan kaise kiya jaye",
    introHinglish: "Hazrat Ibn Abbas (رضي الله عنهما) ne riwayat kiya ke Nabi Kareem (ﷺ) ne farmaya: 'Makkah ki giri hui cheez ko koi na uthaye siwaye us shakhs ke jo hamesha ke liye uska ailaan karta rahe.'"
  },
  8: {
    titleHinglish: "Maalik ki ijazat ke baghair kisi janwar ka doodh na doha jaye"
  },
  9: {
    titleHinglish: "Agar ek saal ke baad giri hui cheez ka maalik wapas aa jaye"
  },
  10: {
    titleHinglish: "Kya giri hui cheez ko uthana chahiye ya chhod dena chahiye?"
  },
  11: {
    titleHinglish: "Aam logon aur bazaaron me Luqatah ka ailaan karna"
  },
  12: {
    title: "Requesting milk from a shepherd during journeys with permission",
    titleHinglish: "Safar ke dauran charwahe se ijazat ke sath doodh lena aur peena"
  }
};

bookData.chapters = bookData.chapters.map(ch => {
  const trans = chapterUpdates[ch.num];
  if (trans) {
    return {
      ...ch,
      title: trans.title || ch.title,
      titleHinglish: trans.titleHinglish || ch.titleHinglish || ch.title,
      introHinglish: trans.introHinglish || ch.introHinglish || undefined
    };
  }
  return ch;
});

fs.writeFileSync(jsonPath, JSON.stringify(bookData, null, 2), 'utf8');
console.log('Book 45 updated successfully!');
