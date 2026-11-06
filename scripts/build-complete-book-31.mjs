// scripts/build-complete-book-31.mjs
// Book 31: Praying at Night in Ramadan (Tarawih) (كتاب صلاة التراويح)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-31.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book31Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Maine Rasoolullah (ﷺ) ko Ramadan ke maheene ke baare me farmate huye suna:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jisne Ramadan ki raaton me imaan aur sawaab ki ummeed ke saath qiyam (Tarawih o shab-bedari) kiya, uske pichle tamaam gunaah maaf kar diye jaate hain."</li>
</ul>`,
    englishText: `<p>I heard Allah's Messenger (ﷺ) saying regarding Ramadan:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Whoever stands in prayer at night during Ramadan out of sincere faith and seeking Allah's reward, all his previous sins will be forgiven."</li>
</ul>`,
    summaryMessage: "Ramadan me Tarawih aur tahajjud ka ahtamam gunaahon ki bakhshish aur azeem roohani tarbiat ka zariya hai.",
    summaryMessageEnglish: "Performing night prayers (Tarawih) during Ramadan with sincere conviction brings comprehensive forgiveness of past sins."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abu Hurairah (رضI الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jis shakhs ne Ramadan ki raaton me imaan aur ahtisab (sawaab ki niyyat) ke saath qiyam kiya, uske guzishta tamaam gunaah bakhsh diye jaate hain."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Whoever stands in night prayers throughout Ramadan out of sincere faith and seeking Allah's reward, all his past sins will be forgiven."</li>
</ul>`,
    summaryMessage: "Ikhlaas-e-niyyat ke saath ada ki gayi Tarawih qalb ko noorani banati hai aur bakhshish ka darwaza kholti hai.",
    summaryMessageEnglish: "Night vigilance observed with purity of intention illuminates the soul and secures profound divine pardon."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abdur Rahman bin 'Abdul Qari (رحمه الله) se:",
    hinglishText: `<p>Abdur Rahman bin 'Abdul Qari bayan karte hain: "Main Ramadan ki ek raat Umar bin Al-Khattab (رضي الله عنه) ke saath masjid-e-nabawi gaya, to dekha ke log mukhtalif toliyon me bat kar namaz padh rahe the; koi shakhs tanha namaz padh raha tha aur kisi ke peeche chand log jama the."</p>
<ul>
  <li><strong>Umar (رضي الله عنه) ne farmaya:</strong> "Meri raye me agar main in sab ko ek hi Qari ke peeche jama kar doon to ye zyada behtar hoga." Pas unhone pukhta irada kiya aur sab ko Ubayy bin Ka'b (رضي الله عنه) ke peeche ek jama'at par jama kar diya.</li>
  <li><strong>Doosri raat Umar (رضي الله عنه) ka irshad:</strong> Phir agli raat main dobara unke saath nikla to dekha ke log apne Qari ke peeche ba-jama'at namaz padh rahe the. Umar (رضي الله عنه) ne dekh kar farmaya: "Ye kitni achhi biddat (yani lisanan naya aala intezam) hai! Aur raat ka wo aakhri hissa jisme log so jaate hain, is ibadat se behtar hai jo wo raat ke shuru me kar rahe hain"—aapki muraad aakhri shab ki tahajjud thi, jabki log shuru raat me Tarawih padh rahe the.</li>
</ul>`,
    englishText: `<p>Abdur Rahman bin 'Abdul Qari narrated: "I went out in the company of 'Umar bin Al-Khattab (رضي الله عنه) one night in Ramadan to the mosque and found the people praying in scattered groups; a man praying alone, and another leading a small cluster."</p>
<ul>
  <li><strong>'Umar (رضي الله عنه) remarked:</strong> "In my view, uniting these people under the leadership of a single Qari (reciter) would be superior." Thus he resolved upon it and gathered them behind Ubayy bin Ka'b (رضي الله عنه).</li>
  <li><strong>Subsequent inspection by 'Umar (رضي الله عنه):</strong> On another night I accompanied him again and observed the congregation praying behind their reciter. 'Umar remarked: "What an excellent innovation (linguistically, an orderly communal arrangement) this is! Yet the prayer in the final third of the night when people sleep is even superior to this early-night prayer"—referring to Tahajjud while people were praying early at night.</li>
</ul>`,
    summaryMessage: "Hazrat Umar Farooq (رضي الله عنه) ne musalmano ko bikhrao se nikal kar ek imam ke peeche ba-jama'at Tarawih par muttahid farmaya jo aaj tak barkat ka silsila hai.",
    summaryMessageEnglish: "'Umar (رضي الله عنه) systematically organized Muslims into unified congregational Tarawih behind a single Imam, establishing an enduring blessed practice."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) Ramadan ki raaton me masjid me namaz (qiyam) padha karte the.</p>
<ul>
  <li><strong>Sahaba ka iqtida karna:</strong> Sahaba-e-Kiram aapke peeche aakar saf baandh lete aur aapki iqtida me namaz ada karte the.</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported:</p>
<ul>
  <li><strong>Congregational following:</strong> "Allah's Messenger (ﷺ) used to pray in the mosque during Ramadan nights, and companions gathered behind him to join his prayer."</li>
</ul>`,
    summaryMessage: "Namaz-e-Tarawih ki asal Nabi Kareem (ﷺ) ki sunnat aur masjid me ba-jama'at ada karne se saabit hai.",
    summaryMessageEnglish: "The origin of congregational night prayers in Ramadan is firmly rooted in the Prophet's exemplary practice."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Urwah bin Az-Zubair (رحمه الله) se ke Aisha (رضي الله عنها) ne bayan farmaya:",
    hinglishText: `<p>Rasoolullah (ﷺ) aadhi raat ke waqt bahar tashreef laye aur masjid me namaz padhi, to kuch log aapke peeche namaz me shareek ho gaye. Subah logon ne iska charcha kiya to doosri raat usse zyada log jama ho gaye aur aapke saath namaz padhi.</p>
<ul>
  <li><strong>Teesri raat:</strong> Agli subah mazeed charcha hua aur teesri raat masjid logon se poori tarah bhar gayi. Rasoolullah (ﷺ) tashreef laye aur logon ne aapke peeche namaz ada ki.</li>
  <li><strong>Chauthi raat ka waqia:</strong> Chauthi raat masjid me logon ke liye jagah kam pad gayi, lekin Rasoolullah (ﷺ) sirf Fajr ki namaz ke waqt bahar tashreef laye. Fajr ki namaz se farigh hokar aapne tashahhud padha aur farmaya: "Amma ba'ad! Tumhari majlis aur aamad mujh par makhfi nahi thi, lekin mujhe khadsha hua ke kahin ye namaz (qiyam-e-Ramadan) tum par farz na kar di jaye aur tum ise musalsal ada karne se aajiz aa jao."</li>
  <li><strong>Nabi Kareem (ﷺ) ki wafaat tak:</strong> Rasoolullah (ﷺ) ki wafaat tak mamool isi tarah raha (ke log infiradi ya chhote girohon me Tarawih padhte the taake farz na ho).</li>
</ul>`,
    englishText: `<p>Urwah bin Az-Zubair reported that 'Aisha (رضي الله عنها) related:</p>
<ul>
  <li><strong>First and second nights:</strong> "Allah's Messenger (ﷺ) went out at midnight and prayed in the mosque, and some men joined him. In the morning people talked about it, so a larger crowd assembled and prayed behind him on the second night."</li>
  <li><strong>Third night:</strong> "The following day word spread further, and on the third night the mosque was filled to capacity. Allah's Messenger (ﷺ) emerged and led them in prayer."</li>
  <li><strong>The fourth night and prophetic mercy:</strong> "On the fourth night, the mosque could not accommodate the multitude, yet the Prophet (ﷺ) came out only for Fajr prayer. After completing dawn prayer, he faced the people and declared: 'Amma ba'd! Your presence was not hidden from me; however, I feared lest this night prayer be made obligatory upon you and you prove unable to sustain it.'"</li>
  <li><strong>Continuity until his passing:</strong> "Allah's Messenger (ﷺ) passed away with the practice continuing flexibly in that manner (to safeguard the Ummah from excessive burden)."</li>
</ul>`,
    summaryMessage: "Rasoolullah (ﷺ) ki shafqat-e-nabawi dekhiye ke ummat par mashaqqat aur farziyat ke khauf se aapne musalsal jama'at tark farma di.",
    summaryMessageEnglish: "The Prophet's profound mercy avoided establishing perpetual congregation so as not to impose an onerous legal obligation upon his followers."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abu Salama bin Abdur Rahman (رحمه الله) se:",
    hinglishText: `<p>Maine Ummul Momineen Aisha (رضي الله عنها) se daryaft kiya: "Ramadan me Rasoolullah (ﷺ) ki namaz (qiyam) kaisi thi?"</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ne farmaya:</strong> "Rasoolullah (ﷺ) Ramadan ya kisi aur maheene me gyarah (11) rakat se zyada nahi padhte the: aap char rakat padhte—unke husn aur lambaai ke baare me na pucho! Phir char rakat padhte—unke husn aur lambaai ke baare me na pucho! Phir teen rakat (witr) ada farmate the."</li>
  <li><strong>Aisha ne pucha:</strong> "Ya Rasoolullah! Kya aap witr padhne se pehle so jaate hain?"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Aye Aisha! Meri dono aankhein soti hain lekin mera dil nahi sota."</li>
</ul>`,
    englishText: `<p>Abu Salama bin Abdur Rahman reported that he inquired of 'Aisha (رضي الله عنها): "How was the night prayer of Allah's Messenger (ﷺ) during Ramadan?"</p>
<ul>
  <li><strong>'Aisha (رضي الله عنها) replied:</strong> "Allah's Messenger (ﷺ) never prayed more than eleven Rak'ahs whether in Ramadan or in any other month: he would offer four Rak'ahs—ask not of their sublime beauty and length! Then he would offer four Rak'ahs—ask not of their sublime beauty and length! And then he would offer three Rak'ahs (Witr)."</li>
  <li><strong>'Aisha asked:</strong> "O Messenger of Allah! Do you sleep before offering Witr?"</li>
  <li><strong>He (ﷺ) replied:</strong> "O 'Aisha! My eyes sleep, but my heart remains ever vigilant."</li>
</ul>`,
    summaryMessage: "Tahajjud aur qiyam-e-lail ki asal khoobsurat tilawat aur lamba ruku o sujood hai; namaz ki taadad ke sath uski roohani kefiyat ahem hai.",
    summaryMessageEnglish: "The essence of night vigil lies in prolonged, melodious recitation and deep bows and prostrations, prioritizing quality and spiritual devotion."
  }
];

const hadithMap = new Map(book31Hadiths.map(h => [h.id, h]));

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

// Update Chapter 1 title
if (bookData.chapters && bookData.chapters[0]) {
  bookData.chapters[0].titleHinglish = "Ramadan ki raaton me qiyam (Tarawih) ki fazilat";
}

fs.writeFileSync(jsonPath, JSON.stringify(bookData, null, 2), 'utf8');

console.log(`Successfully updated Book 31:
- Updated ${bookData.hadiths.length} of ${bookData.hadiths.length} hadiths.
- Updated chapter title.`);

