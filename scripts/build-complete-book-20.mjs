// scripts/build-complete-book-20.mjs
import fs from 'fs';

const b20Path = 'data/bukhari/book-20.json';
const book20 = JSON.parse(fs.readFileSync(b20Path, 'utf8'));

// 1. Update book-level metadata
book20.hinglishTitle = 'Masjid-e-Haram Aur Masjid-e-Nabawi Mein Namaz Ki Fazeelat';

// 2. Chapters data with Hinglish titles
const chapterMap = {
  1: {
    titleHinglish: "Masjid-e-Haram (Makkah) Aur Masjid-e-Nabawi (Madina) Mein Namaz Ki Fazeelat",
  },
  2: {
    titleHinglish: "Masjid-e-Quba Ki Fazeelat",
  },
  3: {
    titleHinglish: "Har Sanichar (Hafte Ke Din) Masjid-e-Quba Jaane Ka Bayan",
  },
  4: {
    titleHinglish: "Masjid-e-Quba Paidal Ya Sawari Par Jaana",
  },
  5: {
    titleHinglish: "Nabi Kareem (ﷺ) Ke Hujre Aur Mimbar Ke Darmiyani Hisse (Riyad-ul-Jannah) Ki Fazeelat",
  },
  6: {
    titleHinglish: "Masjid-e-Bait-ul-Maqdis (Al-Aqsa) Ki Fazeelat Aur Safar",
  }
};

book20.chapters = book20.chapters.map(c => {
  const upd = chapterMap[c.num];
  if (upd) {
    if (upd.titleHinglish) c.titleHinglish = upd.titleHinglish;
  }
  return c;
});

// 3. Hadiths data
const updatedHadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Qaza'a (rahimahullah) se:",
    narratorEnglish: "Narrated: Qaza'a (rahimahullah):",
    hinglishText: `<p>Maine Abu Sa'eed Al-Khudri (رضي الله عنه) ko chaar ahem baatein bayaan karte hue suna:</p>
<ul>
  <li><strong>Abu Sa'eed Al-Khudri (رضي الله عنه) ne farmaya:</strong> "Maine Nabi Kareem (ﷺ) se yeh chaar baatein suni hain jo mujhe be-hadd pasand aayi aur unhone mere dil par gehra asar kiya (jinmein se ek yeh hai ke ibadat ki niyat se safar sirf teen masajid ki taraf kiya jaye)."</li>
</ul>`,
    englishText: `<p>I heard Abu Sa'id Al-Khudri (رضي الله عنه) recounting four important matters from the Prophet (ﷺ):</p>
<ul>
  <li><strong>Abu Sa'id Al-Khudri (رضي الله عنه) said:</strong> "I heard the Prophet (ﷺ) narrate four teachings that pleased me immensely and deeply impressed my heart (among which is undertaking sacred journeys only toward the three inviolable mosques)."</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) ke irshadaat deen ki bunyad hain aur Sahaba unhein poori sanjeedgi aur muhabbat ke sath yaad rakhte the.',
    summaryMessageEnglish: 'The teachings of the Prophet (ﷺ) form the bedrock of Islamic guidance and were treasured meticulously by the companions.'
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne makhsoos ibadat aur ajar ke liye safar karne ke baare mein farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Teen masajid ke siwa kisi doosri jagah (ibadat aur sawab ki niyat se) safar ikhtiyar na kiya jaye: Masjid-e-Haram (Makkah Mukarrama), Meri yeh Masjid (Masjid-e-Nabawi, Madina Munawwara), aur Masjid-e-Aqsa (Bait-ul-Maqdis, Palestine)."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) highlighted the unique spiritual sanctity of the three sacred sanctuaries:</p>
<ul>
  <li><strong>The Prophet (ﷺ) commanded:</strong> "Do not set out on a journey (with religious devotion and the intention of spiritual reward) except to three Mosques: Al-Masjid Al-Haram (in Mecca), this Mosque of mine (the Prophet's Mosque in Medina), and the Mosque of Al-Aqsa (in Jerusalem)."</li>
</ul>`,
    summaryMessage: 'Sawab aur barkat ki niyat se safar sirf teen muqaddas masajid (Haram, Nabawi aur Aqsa) ke liye hi jaayez hai.',
    summaryMessageEnglish: 'Undertaking dedicated spiritual journeys for seeking divine reward is uniquely restricted to the three sacred mosques of Islam.'
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Masjid-e-Nabawi shareef mein namaz ada karne ki be-misaal fazeelat bayaan farmayi:</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Meri is masjid (Masjid-e-Nabawi) mein ek namaz ada karna, Masjid-e-Haram ke siwa baaqi tamaam masajid mein ek hazaar (1,000) namazein padhne se behtar aur afzal hai."</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) revealed the immense multiplier of reward for prayers in his sacred Mosque in Medina:</p>
<ul>
  <li><strong>The Messenger of Allah (ﷺ) said:</strong> "One prayer in this Mosque of mine (Masjid An-Nabawi) is better than a thousand prayers offered in any other mosque, except for Al-Masjid Al-Haram (in Mecca)."</li>
</ul>`,
    summaryMessage: 'Masjid-e-Nabawi mein ek namaz ka sawab aam masajid ki 1,000 namazon se zyada hai, jabke Masjid-e-Haram ka ajar sabse aala (100,000) hai.',
    summaryMessageEnglish: 'A single prayer in the Prophet’s Mosque yields over a thousandfold reward compared to ordinary mosques, with the Sacred Mosque of Mecca being supreme.'
  },
  {
    id: 4,
    narrator: "Riwayat hai: Nafi' (rahimahullah) se:",
    narratorEnglish: "Narrated: Nafi' (rahimahullah):",
    hinglishText: `<p>Nafi' ne riwayat kiya ke Abdullah bin Umar (رضي الله عنهما) Chasht (Duha) ki namaz sirf do mauqon par ada farmaya karte the:</p>
<ul>
  <li><strong>Nafi' ne farmaya:</strong> "(1) Jab woh Makkah Mukarrama aate—aur woh hamesha chasht ke waqt Makkah pahunchte the—to Baitullah ka Tawaf karte aur Maqam-e-Ibrahim ke peeche do rakat ada farmate the. (2) Aur jab woh Masjid-e-Quba tashreef le jaate; aur unka mamool tha ke har Sanichar (hafte ke din) wahan zaroor jaya karte the. Jab masjid mein dakhil hote to wahan namaz padhe baghair bahar aana pasand na karte the."</li>
  <li><strong>Nafi' ne mazeed bataya:</strong> "Ibn Umar (رضي الله عنهما) ne bayaan kiya ke Rasoolullah (ﷺ) paidal aur sawar hokar Masjid-e-Quba tashreef le jaya karte the."</li>
</ul>`,
    englishText: `<p>Nafi' reported that Abdullah bin Umar (رضي الله عنهما) never offered the Duha (forenoon) prayer except on two specific occasions:</p>
<ul>
  <li><strong>Nafi' stated:</strong> "(1) Whenever he reached Mecca—and he always arrived during the forenoon hours—he would circumambulate the Ka'ba (Tawaf) and pray two rak'at behind Maqam Ibrahim. (2) Whenever he visited the Mosque of Quba, which he consistently visited every Saturday; upon entering, he would never leave without offering prayer therein."</li>
  <li><strong>Nafi' added:</strong> "Ibn Umar (رضي الله عنهما) narrated that the Messenger of Allah (ﷺ) used to visit the Mosque of Quba both walking and riding."</li>
</ul>`,
    summaryMessage: 'Masjid-e-Quba ki ziarat karna aur wahan do rakat namaz ada karna sunnat-e-Rasool hai jiska ajar ek Umrah ke barabar hai.',
    summaryMessageEnglish: 'Visiting the Mosque of Quba and praying two rak’at therein aligns with the Prophet’s weekly habit and equals the reward of an Umrah.'
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abdullah bin Dinar (rahimahullah) se:",
    narratorEnglish: "Narrated: Abdullah bin Dinar (rahimahullah):",
    hinglishText: `<p>Abdullah bin Umar (رضي الله عنهما) ne Rasoolullah (ﷺ) ke mubarak mamool ke baare mein bataya:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Nabi Kareem (ﷺ) har Sanichar (hafte ke din) kabhi paidal aur kabhi sawari par Masjid-e-Quba tashreef le jaya karte the."</li>
  <li><strong>Abdullah bin Dinar ne farmaya:</strong> "Aur Abdullah bin Umar (رضي الله عنهما) bhi isi sunnat par hamesha amal farmate the."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (رضي الله عنهما) documented the consistent weekly practice of the Messenger of Allah (ﷺ):</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) said:</strong> "The Prophet (ﷺ) used to visit the Mosque of Quba every Saturday, sometimes walking on foot and sometimes riding on a mount."</li>
  <li><strong>Abdullah bin Dinar added:</strong> "And Abdullah bin Umar consistently followed the exact same Sunnah."</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) ki adna tareen sunnat aur aadat par bhi Sahaba-e-Kiram poori shiddat aur muhabbat se paband rehte the.',
    summaryMessageEnglish: 'The Sahabah passionately emulated every detail of the Prophet’s habits, including his Saturday visits to Masjid Quba.'
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Abdullah bin Umar (رضي الله عنهما):",
    hinglishText: `<p>Ibn Umar (رضي الله عنهما) ne Masjid-e-Quba mein Rasoolullah (ﷺ) ke amal ki tafseel bayaan ki:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Nabi Kareem (ﷺ) kabhi paidal aur kabhi sawari par Masjid-e-Quba tashreef le jaate the."</li>
  <li><strong>Nafi' ne doosri riwayat mein mazeed bayaan kiya:</strong> "Aur Aap (ﷺ) Masjid-e-Quba mein dakhil hokar do rakat namaz ada farmaya karte the."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (رضي الله عنهما) detailed the actions of the Prophet (ﷺ) at Masjid Quba:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) reported:</strong> "The Prophet (ﷺ) used to visit the Mosque of Quba, sometimes walking and sometimes riding."</li>
  <li><strong>Nafi' added in another narration:</strong> "And he would offer two rak'at of prayer inside the Mosque of Quba."</li>
</ul>`,
    summaryMessage: 'Ghar se ba-wuzu hokar Masjid-e-Quba aana aur do rakat ada karna roohani pakeezgi aur maqbool Umrah ka sawab deta hai.',
    summaryMessageEnglish: 'Purifying oneself at home and journeying to Masjid Quba to offer two rak’at of prayer grants the reward of an accepted Umrah.'
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abdullah bin Zaid Al-Mazini (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abdullah bin Zaid Al-Mazini (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Masjid-e-Nabawi ke ek mubarak hisse ki roohani azeem shaan bayaan farmayi:</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Maa bayna bayti wa minbari rawdatun min riyadil-jannah (Mere ghar aur mere mimbar ke darmiyan ka hissa Jannat ke baaghon mein se ek baagh hai)."</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) announced the sublime sanctity of the sacred space within his Mosque:</p>
<ul>
  <li><strong>The Messenger of Allah (ﷺ) proclaimed:</strong> "What is between my home and my pulpit is a garden from the gardens of Paradise (Riyad-ul-Jannah)."</li>
</ul>`,
    summaryMessage: 'Riyad-ul-Jannah mein namaz aur zikr-o-dua karna goya Jannat ke baagh mein ibadat karne jaisa hai.',
    summaryMessageEnglish: 'Worshipping and supplicating in Riyad-ul-Jannah represents a blessed foretaste of eternal Paradise on earth.'
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne Riyad-ul-Jannah aur apne mubarak mimbar ki azeem fazeelat bayaan farmayi:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Mere ghar aur mere mimbar ke darmiyan ka hissa Jannat ke baaghon mein se ek baagh hai, aur mera mimbar mere Hawz (Hawz-e-Kausar) par qayam hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) revealed the profound cosmic connection between his sacred pulpit and the Eternal Lake:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Between my house and my pulpit lies a garden from the gardens of Paradise, and my pulpit is established directly upon my Fountain-Basin (Hawd Al-Kawthar)."</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) ka mimbar mubarak Qayamat ke din Hawz-e-Kausar par hoga jahan se momin Aapke dast-e-mubarak se aab-e-kausar piyenge.',
    summaryMessageEnglish: 'The Prophet’s sacred pulpit directly aligns with his Fountain-Basin (Al-Kawthar), from which believers will drink on the Day of Reckoning.'
  },
  {
    id: 9,
    narrator: "Riwayat hai: Qaza'a (rahimahullah) se:",
    narratorEnglish: "Narrated: Qaza'a (rahimahullah):",
    hinglishText: `<p>Qaza'a (Ziyad ke azaad-kardah ghulam) ne bayaan kiya ke maine Abu Sa'eed Al-Khudri (رضي الله عنه) ko Nabi Kareem (ﷺ) ki chaar baatein bayaan karte suna jo mujhe be-hadd pasand aayi:</p>
<ul>
  <li><strong>Abu Sa'eed Al-Khudri (رضي الله عنه) ne farmaya ke Nabi Kareem (ﷺ) ne irshad farmaya:</strong></li>
  <li><strong>1. Aurat ka safar:</strong> "Koi aurat do din ki musafat ka safar apne shohar ya mahram rishtedaar ke baghair ikhtiyar na kare."</li>
  <li><strong>2. Do dinon ka roza:</strong> "Do dinon mein roza rakhna jaayez nahi: Eid-ul-Fitr ke din aur Eid-ul-Adha (Qurbani) ke din."</li>
  <li><strong>3. Namaz ke mamnoo auqaat:</strong> "Do namazon ke baad koi namaz nahi: Fajr ki namaz ke baad yahan tak ke sooraj nikal aaye, aur Asr ki namaz ke baad yahan tak ke sooraj poori tarah ghuroob ho jaye."</li>
  <li><strong>4. Muqaddas safar:</strong> "Aur (sawabe-e-ibadat ki garaz se) safar na kiya jaye magar sirf teen masajid ki taraf: Masjid-e-Haram, Meri yeh Masjid (Masjid-e-Nabawi), aur Masjid-e-Aqsa."</li>
</ul>`,
    englishText: `<p>Qaza'a (freed slave of Ziyad) reported: I heard Abu Sa'id Al-Khudri (رضي الله عنه) narrating four pivotal rulings from the Prophet (ﷺ), which deeply impressed me:</p>
<ul>
  <li><strong>Abu Sa'id Al-Khudri (رضي الله عنه) quoted the Prophet (ﷺ) stating:</strong></li>
  <li><strong>1. Women's Travel:</strong> "A woman should not embark upon a journey of two days' distance without her husband or a Dhu-Mahram (unmarriageable male relative)."</li>
  <li><strong>2. Forbidden Fasting Days:</strong> "No fasting is permissible on two days: the Day of Eid al-Fitr and the Day of Eid al-Adha."</li>
  <li><strong>3. Prohibited Prayer Times:</strong> "No voluntary prayer is to be offered after two prayers: after the dawn prayer (Fajr) until the sun rises, and after the afternoon prayer (Asr) until the sun sets."</li>
  <li><strong>4. Sacred Pilgrimage Journeys:</strong> "And no journey should be undertaken (for seeking divine reward) except to three Mosques: Al-Masjid Al-Haram, this Mosque of mine (Masjid An-Nabawi), and the Mosque of Al-Aqsa."</li>
</ul>`,
    summaryMessage: 'Yeh chaar ahem sharai ahkam aurat ki hifazat, eid ki khushiyon, namaz ke paak auqaat aur teenon muqaddas masajid ki hurmat ko wazeh karte hain.',
    summaryMessageEnglish: 'These four critical commandments protect female dignity, preserve festive joy, observe prohibited prayer times, and elevate the three sacred sanctuaries.'
  }
];

const hadithMap = new Map();
updatedHadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book20.hadiths = book20.hadiths.map(h => {
  const upd = hadithMap.get(h.id);
  if (upd) {
    updatedCount++;
    return {
      ...h,
      narrator: upd.narrator,
      narratorEnglish: upd.narratorEnglish,
      hinglishText: upd.hinglishText,
      englishText: upd.englishText,
      summaryMessage: upd.summaryMessage,
      summaryMessageEnglish: upd.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(b20Path, JSON.stringify(book20, null, 2), 'utf8');

console.log(`Successfully updated Book 20:`);
console.log(`- Updated ${updatedCount} of ${book20.hadiths.length} hadiths.`);
console.log(`- Updated ${book20.chapters.length} chapters.`);

