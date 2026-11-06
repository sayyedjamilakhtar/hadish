// scripts/build-complete-book-32.mjs
// Book 32: Virtues of the Night of Qadr (كتاب فضل ليلة القدر)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-32.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book32Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Jisne Ramadan ke roze imaan aur sawaab ki ummeed ke saath rakhe, uske guzishta tamaam gunaah maaf kar diye jaate hain; aur jisne Shab-e-Qadr me imaan aur sawaab ki niyyat ke saath qiyam kiya, uske pichle tamaam gunaah maaf kar diye jaate hain."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Whoever observes the fasts of Ramadan out of sincere faith and seeking Allah's reward, all his past sins will be forgiven; and whoever stands in prayer on the Night of Qadr out of sincere faith and seeking Allah's reward, all his past sins will be forgiven."</li>
</ul>`,
    summaryMessage: "Shab-e-Qadr me sachche imaan aur ikhlaas se ki gayi ibadat insaan ki rooh ko pichle tamam gunaahon se paak kar deti hai.",
    summaryMessageEnglish: "Vigil on Laylat al-Qadr observed with unwavering faith and earnest hope for divine reward cleanses the soul of all past transgressions."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abdullah bin 'Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ke kuch sahaba ko khwab me dikhaya gaya ke Shab-e-Qadr Ramadan ki aakhri saat raaton me hai.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Main dekh raha hoon ke tum sab ke khwab aakhri saat raaton par muttafiq ho gaye hain; pas jo shakhs Shab-e-Qadr ki talaash kare wo use aakhri saat raaton me talaash kare."</li>
</ul>`,
    englishText: `<p>Some companions of the Prophet (ﷺ) were shown in dreams that the Night of Qadr was within the last seven nights of Ramadan.</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "I see that your dreams concur regarding the last seven nights; so whoever seeks it, let him seek it within the last seven nights."</li>
</ul>`,
    summaryMessage: "Ramadan ke aakhri ashray ki taaq raatein aur khaas kar aakhri saat raatein Shab-e-Qadr ki talaash ka makhsoos waqt hain.",
    summaryMessageEnglish: "The odd nights of the final ten days, particularly the concluding seven nights, represent the prime period for seeking Laylat al-Qadr."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Salama (رحمه الله) se ke Abu Sa'id Al-Khudri (رضي الله عنه) ne bayan farmaya:",
    hinglishText: `<p>Maine Abu Sa'id Al-Khudri (رضي الله عنه) se daryaft kiya to unhone bayan kiya: "Humne Rasoolullah (ﷺ) ke saath Ramadan ke darmiyani ashray (11 se 20 Ramadan) me aitekaaf kiya."</p>
<ul>
  <li><strong>20 Ramadan ki subah:</strong> Rasoolullah (ﷺ) 20 tareekh ki subah bahar tashreef laye aur khutba diya: "Mujhe Shab-e-Qadr dikhayi gayi thi phir use bhulwa diya gaya (ya main bhool gaya); pas tum use aakhri ashray ki taaq (odd) raaton me talaash karo."</li>
  <li><strong>Aap (ﷺ) ne nishani bayan farmayi:</strong> "Maine khwab me dekha ke main keechad aur paani me sajda kar raha hoon; pas jisne mere saath aitekaaf kiya ho wo wapas lout aaye."</li>
  <li><strong>Baarish aur sajda:</strong> Chunanche 21ween raat aasmaan par baadal chha gaye aur aisi baarish hui ke masjid ki chhat (jo khajoor ki shaakhon se bani thi) tapakne lagi. Phir 21 tareekh ki subah maine apni aankhon se dekha ke Rasoolullah (ﷺ) ki peshani-e-mubarak aur naak par geeli mitti aur paani ke aasaar the.</li>
</ul>`,
    englishText: `<p>Abu Salama reported that Abu Sa'id Al-Khudri (رضي الله عنه) related: "We observed I'tikaf with Allah's Messenger (ﷺ) during the middle ten days of Ramadan."</p>
<ul>
  <li><strong>Morning of the 20th:</strong> Allah's Messenger (ﷺ) emerged on the morning of the 20th and addressed us: "I was shown the Night of Qadr, then caused to forget it; so seek it in the odd nights of the final ten days."</li>
  <li><strong>The prophetic sign:</strong> "I saw myself in a dream prostrating in mud and water; so whoever commenced I'tikaf with me should return."</li>
  <li><strong>The rain and prostration:</strong> That 21st night the sky gathered clouds and it rained until the roof (made of date branches) leaked onto the prayer area. On the morning of the 21st, I saw with my own eyes wet mud and water upon the Prophet's forehead and nose.</li>
</ul>`,
    summaryMessage: "Rasoolullah (ﷺ) ki paishgoi bilkul sach saabit hui; Shab-e-Qadr ki talaash me aitekaaf aur ibadat me lage rehna azeem sa'adat hai.",
    summaryMessageEnglish: "The Prophet's vision was miraculously fulfilled; dedicating oneself to I'tikaf and nightly worship secures this blessed night."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Shab-e-Qadr ko Ramadan ke aakhri ashray ki taaq raaton (21, 23, 25, 27 aur 29) me talaash karo."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Search for the Night of Qadr in the odd nights of the last ten days of Ramadan."</li>
</ul>`,
    summaryMessage: "Aakhri ashray ki taaq raatein azeem qadr o manzilat rakhti hain; inme be-dariyari se ibadat karna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "The odd nights of the final ten days possess supreme spiritual value; actively pursuing worship during them honors the Sunnah."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) Ramadan ke darmiyani ashray me aitekaaf farmaya karte the. 20 raatein guzarne ke baad 21ween subah aap apne ghar lout-te aur sath aitekaaf karne wale bhi lout jaate the.</p>
<ul>
  <li><strong>Aakhri ashray me aitekaaf ka aaghaz:</strong> Ek martaba aapne khutba diya aur farmaya: "Main darmiyani ashray me aitekaaf karta tha, phir mujhe bayan kiya gaya ke Shab-e-Qadr aakhri ashray me hai; pas jisne mere saath aitekaaf kiya hai wo apne aitekaaf ki jagah thehra rahe."</li>
  <li><strong>Nishan-e-mubarak:</strong> "Mujhe ye raat dikhayi gayi phir bhulwa di gayi; maine dekha ke main subah geeli mitti aur paani me sajda kar raha hoon. Pas use aakhri ashray ki har taaq raat me talaash karo." Chunanche usi raat baarish hui aur Fajr ke waqt aapki peshani par mitti aur paani numayan tha.</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) used to practice I'tikaf during the middle ten days of Ramadan. After passing twenty nights, he would return home on the 21st morning along with those in seclusion with him.</p>
<ul>
  <li><strong>Shift to the final ten days:</strong> Once he addressed the people saying: "I used to observe I'tikaf during the middle ten days, but it was conveyed to me that the Night of Qadr is in the final ten; so whoever has observed I'tikaf with me should remain in his place of retreat."</li>
  <li><strong>The revealed sign:</strong> "I was shown this night and then caused to forget it; I saw myself prostrating in wet clay and water. So seek it in every odd night of the last ten days." It rained that very night, and at dawn prayer wet mud and water were clearly visible on his forehead.</li>
</ul>`,
    summaryMessage: "Shab-e-Qadr ki azeem fazilat ki wajah se aitekaaf ko maheene ke aakhri ashray me muntaqil farmaya gaya.",
    summaryMessageEnglish: "Because of the unparalleled sanctity of Laylat al-Qadr, I'tikaf was permanently established in the final ten days."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Shab-e-Qadr ko Ramadan ke aakhri ashray ki taaq raaton me talaash karo."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Seek the Night of Qadr in the odd nights of the last ten days of Ramadan."</li>
</ul>`,
    summaryMessage: "Aakhri ashray ki taaq raaton me qiyam aur zikr ki pabandi aakhirat me azeem kamyabi ka sabab hai.",
    summaryMessageEnglish: "Steadfast worship and remembrance on the odd nights of the final ten days secure tremendous spiritual triumph."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) Ramadan ke aakhri das dino me masjid me aitekaaf farmaya karte the aur farmate the:</p>
<ul>
  <li><strong>Aap (ﷺ) ka irshad:</strong> "Ramadan ke aakhri ashray me Shab-e-Qadr ko talaash karo."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) used to practice I'tikaf in the mosque during the last ten days of Ramadan and would say:</p>
<ul>
  <li><strong>His instruction:</strong> "Search for the Night of Qadr in the last ten nights of the month of Ramadan."</li>
</ul>`,
    summaryMessage: "Aitekaaf dunya ke jhanjhaton se kat kar apne Rab se lau lagane aur Shab-e-Qadr paane ka sab se mu'assar rasta hai.",
    summaryMessageEnglish: "I'tikaf offers a dedicated sanctuary from worldly distractions to draw near to Allah and attain the Night of Qadr."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin 'Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Shab-e-Qadr ko Ramadan ke aakhri ashray me talaash karo: jab 9 raatein baaqi hon (21ween raat), ya jab 7 raatein baaqi hon (23ween ya 27ween raat), ya jab 5 raatein baaqi hon (25ween raat)."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Seek the Night of Qadr in the last ten nights of Ramadan: when nine nights remain, when seven remain, or when five remain (the odd nights)."</li>
</ul>`,
    summaryMessage: "Aakhri ashray ki har taaq raat me ba-dastoor shab-bedari karni chahiye taake ye mubarak raat hath se na nikal jaye.",
    summaryMessageEnglish: "Vigilance across every odd night ensures that one does not miss the incomparable blessings of Laylat al-Qadr."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abdullah bin 'Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Shab-e-Qadr aakhri ashray me hai; chahe pehli nau raaton me ho ya aakhri baaqi reh jane wali saat raaton me."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "The Night of Qadr is within the last ten nights, whether among the first nine or within the remaining seven nights."</li>
</ul>`,
    summaryMessage: "Shab-e-Qadr ki taaeen makhfi rakhne me hikmat ye hai ke banda har raat ibadat me sar-garm rahe.",
    summaryMessageEnglish: "The exact date of Laylat al-Qadr remains concealed so that believers remain devoted throughout the entire final third."
  },
  {
    id: 10,
    narrator: "Riwayat hai: 'Ubadah bin As-Samit (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) bahar tashreef laye taake hume Shab-e-Qadr ki qatee tareekh batayein, lekin do musalman aapas me lad jhagad rahe the.</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Main to isliye bahar aaya tha ke tumhe Shab-e-Qadr ki mutayyan khabar doon, lekin falaan aur falaan aapas me jhagad pade to iska ilm utha liya gaya; aur ho sakta hai ke yehi tumhare haq me behtar ho!"</li>
  <li><strong>Aap (ﷺ) ne hidayat farmayi:</strong> "Pas ab tum ise aakhri ashray ki nauween, saatween aur paanchween (yani 29, 27 aur 25ween) raat me talaash karo."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) came out to inform us of the precise night of Qadr, but two Muslim men were disputing and quarreling with one another.</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "I came out intending to inform you of the exact night of Qadr, but so-and-so were quarreling, so its specific knowledge was lifted; and perhaps that is better for you!"</li>
  <li><strong>He (ﷺ) directed:</strong> "So seek it in the ninth, the seventh, and the fifth remaining nights of the final ten."</li>
</ul>`,
    summaryMessage: "Aapas ki ladai aur jhagde barkat aur ilm ko chheen lete hain; aapas me sulah aur ittehad deeni rehmaton ka sabab hai.",
    summaryMessageEnglish: "Interpersonal conflict and discord strip away divine blessings; communal peace fosters spiritual elevation and grace."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Jab Ramadan ka aakhri ashra (aakhri das din) shuru hota to Nabi Kareem (ﷺ) ka azeem mamool ye tha:</p>
<ul>
  <li><strong>Aap (ﷺ) ka ahtamam:</strong> "Aap apni kamar kass lete the (yani ibadat ke liye poori himmat baandhte the), saari raat shab-bedari farmate the, aur apne ahl-o-ayaal ko bhi ibadat ke liye jagate the."</li>
</ul>`,
    englishText: `<p>When the final ten days of Ramadan commenced, the Prophet's practice was extraordinarily dedicated:</p>
<ul>
  <li><strong>His intense devotion:</strong> "He tightened his waist belt (exerting maximum devotion), kept vigil all night, and awakened his household for worship."</li>
</ul>`,
    summaryMessage: "Aakhri ashray me susti chhod kar poore gharane ko ibadat me shamil karna sunnat-e-nabawi ka aala namoona hai.",
    summaryMessageEnglish: "Forsaking sluggishness to awaken one's entire household for nightly devotion exemplifies the consummate prophetic way."
  }
];

const hadithMap = new Map(book32Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Lailat-ul-Qadr (Shab-e-Qadr) ki azeem fazilat",
    introHinglish: "Allah Ta'ala ka farman hai: 'Beshak Humne is (Quran) ko Shab-e-Qadr me naazil farmaya. Aur aap kya jaanein ke Shab-e-Qadr kya hai? Shab-e-Qadr hazaar maheenon se behtar hai...' poori Surah Al-Qadr tak."
  },
  2: {
    titleHinglish: "Ramadan ki aakhri saat raaton me Shab-e-Qadr ki talaash"
  },
  3: {
    titleHinglish: "Aakhri ashray ki taaq (odd) raaton me Shab-e-Qadr ko dhoondna",
    introHinglish: "Ye riwayat Ubadah bin As-Samit ne Nabi Kareem (ﷺ) se bayan farmayi hai."
  },
  4: {
    titleHinglish: "Aapas ke ladai jhagde ki wajah se Shab-e-Qadr ki mutayyan tareekh ka utha liya jana"
  },
  5: {
    titleHinglish: "Ramadan ke aakhri das dino me ibadat o shab-bedari ka ahtamam"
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

console.log(`Successfully updated Book 32:
- Updated ${bookData.hadiths.length} of ${bookData.hadiths.length} hadiths.
- Updated ${bookData.chapters.length} chapters.`);

