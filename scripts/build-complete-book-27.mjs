// scripts/build-complete-book-27.mjs
// Book 27: Pilgrims Prevented from Completing the Pilgrimage (Al-Muhsar / كتاب المحصر)

import fs from 'fs';

export const book27Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se (Nafi' ke zariye):",
    narratorEnglish: "Narrated: Abdullah bin Umar (رضي الله عنهما) (via Nafi'):",
    hinglishText: `<p>Fitnay ke daur mein jab Abdullah bin Umar (رضI الله عنهما) Umrah ke iraday se Makkah ke liye nikle to unhone farmaya:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Agar mujhe Baitullah tak pahunchne se rokk diya gaya to hum wahi karenge jo humne Rasoolullah (ﷺ) ke sath kiya tha (yani qurbani karke halaal ho jayenge)." Chunanche unhone Umrah ka Ehram baandha kyunki Rasoolullah (ﷺ) ne Hudaibiya ke saal Umrah hi ka Ehram baandha tha.</li>
</ul>`,
    englishText: `<p>During civil strife, Abdullah bin Umar (رضي الله عنهما) set out for Makkah intending Umrah and declared:</p>
<ul>
  <li><strong>Ibn Umar stated:</strong> "If we are prevented from reaching the House, we shall do precisely what we did alongside the Messenger of Allah (ﷺ) (slaughter sacrifice and exit Ihram)." He thus assumed Ihram for Umrah following the Prophet's precedent at Hudaybiyyah.</li>
</ul>`,
    summaryMessage: 'Dushman ya kisi rukaawat (Ihsaar) ki soorat mein Haji wahin qurbani dekar halaal ho sakta hai.',
    summaryMessageEnglish: 'In cases of hostile siege or obstruction (Ihsaar), a pilgrim slaughters the sacrifice on the spot and deconsecrates.'
  },
  {
    id: 2,
    narrator: "Riwayat hai: Salim aur Ubaidullah bin Abdullah se (Ibn Umar رضي الله عنهما ke hawale se):",
    narratorEnglish: "Narrated: Salim and Ubaidullah bin Abdullah (from Abdullah bin Umar رضي الله عنهما):",
    hinglishText: `<p>Jab Hajjaj bin Yusuf ke lashkar ne Abdullah bin Zubair (رضI الله عنه) par chadhai ki to Ibn Umar ke beto ne unse arz kiya:</p>
<ul>
  <li><strong>Unhone arz kiya:</strong> "Is saal Hajj ke liye na jayein, hamein darr hai ke log aapas mein lad padenge aur aapko Ka'bah se rokk diya jayega."</li>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Beshak tumhare liye Rasoolullah ki zaat mein behtareen namoona hai; agar mujhe roka gaya to main wahi karunga jo Nabi (ﷺ) ne kiya tha; main tumhein gawah banata hoon ke maine Umrah ka Ehram baandh liya hai!"</li>
</ul>`,
    englishText: `<p>When the armies advanced against Ibn Az-Zubair, the sons of Abdullah bin Umar counseled him:</p>
<ul>
  <li><strong>They urged:</strong> "Do not travel for Hajj this year, for we fear armed conflict will break out and you will be blocked from the House."</li>
  <li><strong>Ibn Umar replied:</strong> "Verily in the Messenger of Allah you have an excellent role model; if obstructed, I shall do what the Prophet (ﷺ) did; I call you to witness that I have entered Ihram for Umrah!"</li>
</ul>`,
    summaryMessage: 'Khatraat ke bawajood Allah ke ghar ka irada karna aur Sunnat-e-Nabawi par aitmaad rakhna momin ka shi\'aar hai.',
    summaryMessageEnglish: 'Persisting in pilgrimage intentions despite potential hazards reflects profound trust in the prophetic Sunnah.'
  },
  {
    id: 3,
    narrator: "Riwayat hai: Nafi' se (Abdullah bin Umar رضي الله عنهما ke hawale se):",
    narratorEnglish: "Narrated: Nafi' (from Abdullah bin Umar رضي الله عنهما):",
    hinglishText: `<p>Ibn Umar (رضI الله عنهما) ke ghar walon ne unhein safar se baaz rakhna chaha to unhone farmaya:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Kya tumhein maloom nahi ke Rasoolullah (ﷺ) ko mushrikeen ne rokk diya tha to aapne wahin qurbani zibah farmayi aur halaq karwa kar halaal ho gaye the? Hum bhi wahi karenge agar aisi nobat aayi."</li>
</ul>`,
    englishText: `<p>Nafi' recounted Ibn Umar answering his kin who sought to dissuade him:</p>
<ul>
  <li><strong>Ibn Umar stated:</strong> "Do you not know that when the polytheists blocked the Messenger of Allah (ﷺ), he slaughtered his sacrifice on the spot, shaved his head, and deconsecrated? We shall follow his exact footprint if obstructed."</li>
</ul>`,
    summaryMessage: 'Hudaibiya ka waqiya ummat ke liye rukaawat ke waqt azeem rehnuma misaal hai.',
    summaryMessageEnglish: 'The event of Hudaybiyyah provides timeless guidance for navigating obstruction during pilgrimage.'
  },
  {
    id: 4,
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Abdullah bin Abbas (رضي الله عنهما):",
    hinglishText: `<p>Sulah-e-Hudaibiya ke din Rasoolullah (ﷺ) ke amal ka bayaan:</p>
<ul>
  <li><strong>Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> "Rasoolullah (ﷺ) ko mushrikeen ne Umrah se rokk diya, to aapne Hudaibiya hi ke muqaam par apna sar mundwaya, apni azwaaj ke paas tashreef le gaye aur apni qurbani ke janwar wahin zibah farmaye; phir agle saal Umrah-tul-Qaza ada farmaya."</li>
</ul>`,
    englishText: `<p>Abdullah bin Abbas (رضي الله عنهما) detailed the actions of the Prophet (ﷺ) at Hudaybiyyah:</p>
<ul>
  <li><strong>Ibn Abbas reported:</strong> "The Prophet (ﷺ) was prevented from performing Umrah; consequently, he shaved his head, approached his wives, and slaughtered his sacrificial animals right at Al-Hudaybiyyah, subsequently performing the Compensatory Umrah the following year."</li>
</ul>`,
    summaryMessage: 'Muhsar (ruk jane wala) shakhs qurbani aur halq ke baad mukammal halaal ho jata hai.',
    summaryMessageEnglish: 'An obstructed pilgrim achieves complete deconsecration upon slaughtering the sacrifice and shaving or trimming.'
  },
  {
    id: 5,
    narrator: "Riwayat hai: Salim bin Abdullah apne walid (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Salim bin Abdullah from his father (رضي الله عنهما):",
    hinglishText: `<p>Ibn Umar (رضI الله عنهما) logon ko samjhate hue farmaya karte the:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Kya tumhare liye Rasoolullah (ﷺ) ki sunnat kaafi nahi hai? Agar tum mein se kisi ko Hajj se rokk diya jaye to woh Ka'bah ka Tawaf aur Safa-Marwa ki Sa'i kare, phir har cheez se halaal ho jaye, aur agle saal Hajj kare aur Hadi (qurbani) pesh kare; agar qurbani na paaye to teen roze Hajj mein aur saat roze wapsi par rakhe."</li>
</ul>`,
    englishText: `<p>Salim bin Abdullah heard his father Abdullah bin Umar (رضي الله عنهما) advise:</p>
<ul>
  <li><strong>Ibn Umar stated:</strong> "Is not the Sunnah of Allah's Messenger (ﷺ) sufficient for you? If anyone among you is prevented from Hajj, let him complete Tawaf and Sa'i if he reaches Makkah, deconsecrate, perform Hajj the following year and offer sacrifice; if unable to find sacrifice, let him fast three days during pilgrimage and seven upon returning."</li>
</ul>`,
    summaryMessage: 'Sunnat-e-Rasool har musalman ke liye deen ka sabse kamil aur mukammal zariya-e-hidayat hai.',
    summaryMessageEnglish: 'The Sunnah of the Prophet represents the comprehensive and supreme source of guidance for all believers.'
  },
  {
    id: 6,
    narrator: "Riwayat hai: Miswar bin Makhrama (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Al-Miswar bin Makhrama (رضي الله عنه):",
    hinglishText: `<p>Hudaibiya ke muqaam par qurbani aur halq ki tarteeb ka bayaan:</p>
<ul>
  <li><strong>Miswar (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) ne sar mundwane se pehle apni qurbani ke janwaron ko zibah farmaya, phir apne sar ka halq karwaya, aur phir apne sahaba ko bhi aisa hi karne ka hukm diya."</li>
</ul>`,
    englishText: `<p>Al-Miswar bin Makhrama (رضي الله عنه) observed the sequence of deconsecration at Hudaybiyyah:</p>
<ul>
  <li><strong>Al-Miswar stated:</strong> "The Messenger of Allah (ﷺ) slaughtered his sacrificial livestock before shaving his head, and then commanded his companions to do likewise."</li>
</ul>`,
    summaryMessage: 'Ihsaar ki soorat mein pehle qurbani zibah karna aur phir sar mundwana sunnat tareeqa hai.',
    summaryMessageEnglish: 'In the case of obstruction, slaughtering the sacrifice prior to shaving conforms strictly to the prophetic order.'
  },
  {
    id: 7,
    narrator: "Riwayat hai: Nafi' se (Abdullah bin Umar رضي الله عنهما ke hawale se):",
    narratorEnglish: "Narrated: Nafi' (from Abdullah bin Umar رضي الله عنهما):",
    hinglishText: `<p>Ibn Umar (رضI الله عنهما) ko unke beton ne jung ke khauf se rokkna chaha to unhone farmaya:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Hum Rasoolullah (ﷺ) ke sath nikle the to Quraish ke kuffar ne hamein Baitullah se rokk diya tha; to Nabi (ﷺ) ne apni qurbani wahin zibah farmayi aur sar mundwa liya. Agar ab bhi kisi ne mujhe roka to main bilkul waisa hi karunga!"</li>
</ul>`,
    englishText: `<p>Nafi' recounted Abdullah bin Umar (رضي الله عنهما) responding to his sons' concerns:</p>
<ul>
  <li><strong>Ibn Umar declared:</strong> "We departed with the Prophet (ﷺ) and the Quraysh pagans barred us from the House; the Prophet slaughtered his sacrifice right there and shaved his head. If anyone hinders me now, I shall execute the identical sunnah!"</li>
</ul>`,
    summaryMessage: 'Sahaba-e-Kiram har mushkil moong par Nabi Kareem (ﷺ) ke uswah-e-hasana ko hi dhaal banate the.',
    summaryMessageEnglish: 'The companions consistently anchored themselves upon the noble prophetic example across every adversity.'
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se (Nafi' ke zariye):",
    narratorEnglish: "Narrated: Abdullah bin Umar (رضي الله عنهما) (via Nafi'):",
    hinglishText: `<p>Ibn Umar (رضI الله عنهما) ne fitnay ke daur mein Umrah ka pukhta irada karte hue farmaya:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Agar mere aur Baitullah ke darmiyan rukaawat daali gayi to main wahi karunga jo humne Rasoolullah (ﷺ) ke sath kiya tha jab kuffar-e-Quraish ne hamein rokk diya tha."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (رضي الله عنهما) reaffirmed his resolve during civil conflict:</p>
<ul>
  <li><strong>Ibn Umar declared:</strong> "If a barrier is placed between me and the House, I shall do what we did alongside the Messenger of Allah (ﷺ) when the Quraysh pagans hindered us."</li>
</ul>`,
    summaryMessage: 'Ibadat mein aazmaish aane par ghabrane ke bajaye sunnat ke halaat par amal karna chahiye.',
    summaryMessageEnglish: 'Encountering impediments during worship calls for tranquil adherence to prophetic dispensations.'
  },
  {
    id: 9,
    narrator: "Riwayat hai: Ka'b bin Ujrah (رضي الله عنه) se (Abdur Rahman bin Abi Layla ke zariye):",
    narratorEnglish: "Narrated: Ka'b bin Ujrah (رضي الله عنه) (via Abdur Rahman bin Abi Layla):",
    hinglishText: `<p>Hazrat Ka'b bin Ujrah (رضI الله عنه) ke sar mein joonon ki shadeed takleef ka waqiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne unhein dekh kar farmaya:</strong> "Kya tumhare sar ki joonon ne tumhein shadeed takleef mein mubtala kar rakha hai?" Ka'b ne arz kiya: "Jee haan, ya Rasoolullah!"</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Apna sar mundwa lo, aur fidyah ada karo: teen din ke roze rakh lo, ya chheh (6) miskeenon ko khana khila do, ya ek bakri zibah kar do (Surah Al-Baqarah: 196)."</li>
</ul>`,
    englishText: `<p>Ka'b bin Ujrah (رضي الله عنه) reported experiencing acute distress from lice during Ihram:</p>
<ul>
  <li><strong>The Prophet (ﷺ) noticed him and asked:</strong> "Have the lice on your head caused you severe torment?" Ka'b replied: "Yes, O Messenger of Allah!"</li>
  <li><strong>The Prophet (ﷺ) instructed:</strong> "Shave your head, and pay a ransom (Fidya): either fast three days, feed six poor persons, or slaughter a sheep (Surah Al-Baqarah: 196)."</li>
</ul>`,
    summaryMessage: 'Ehram mein agar sar mein shadeed beemari ya joonon ki takleef ho to sar mundwana jaayez hai aur badle mein fidyah dena wajib hai.',
    summaryMessageEnglish: 'Shaving the head during Ihram due to lice or scalp ailment is permitted, requiring a compensatory ransom (Fidya).'
  },
  {
    id: 10,
    narrator: "Riwayat hai: Ka'b bin Ujrah (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Ka'b bin Ujrah (رضي الله عنه):",
    hinglishText: `<p>Hazrat Ka'b bin Ujrah (رضI الله عنه) ne Hudaibiya ke muqaam par apne waqiye ki tafseel bayaan farmayi:</p>
<ul>
  <li><strong>Ka'b (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) Hudaibiya mein mere paas khaday hue aur mere sar se joonein mere chehre par tapak rahi theen. Aapne farmaya: 'Maine nahi socha tha ke tumhari takleef is hadd tak pahunch chuki hogi! Kya tumhare paas bakri hai?' Maine kaha: 'Nahi'. Aapne farmaya: 'Teen din ke roze rakh lo ya chheh miskeenon ko khana khila do'."</li>
</ul>`,
    englishText: `<p>Ka'b bin Ujrah (رضي الله عنه) described the compassion of the Prophet (ﷺ) at Hudaybiyyah:</p>
<ul>
  <li><strong>Ka'b related:</strong> "The Prophet (ﷺ) stood beside me at Hudaybiyyah while lice were falling abundantly onto my face. He remarked: 'I had not imagined your suffering reached such severity! Can you find a sheep?' I said: 'No.' He replied: 'Then fast three days or feed six poor persons'."</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) sahaba ki takleef par be-chain ho jaate the aur foran aasaani ka rasta farmate the.',
    summaryMessageEnglish: 'The Prophet was deeply moved by the physical hardships of his companions, granting merciful relief.'
  },
  {
    id: 11,
    narrator: "Riwayat hai: Abdullah bin Ma'qil se (Ka'b bin Ujrah رضي الله عنه ke hawale se):",
    narratorEnglish: "Narrated: Abdullah bin Ma'qil (from Ka'b bin Ujrah رضي الله عنه):",
    hinglishText: `<p>Abdullah bin Ma'qil ne Hazrat Ka'b bin Ujrah (رضI الله عنه) ke paas baith kar fidyah ke baare mein poocha:</p>
<ul>
  <li><strong>Ka'b (رضي الله عنه) ne farmaya:</strong> "Yeh aayat khaas taur par mere waqiye mein naazil hui thi, magar iska hukm tum sab ke liye aam hai (qiyamat tak ke liye): agar kisi ko sar mein takleef ho to woh sar mundwa kar fidyah ada kare."</li>
</ul>`,
    englishText: `<p>Abdullah bin Ma'qil sat with Ka'b bin Ujrah (رضي الله عنه) inquiring about the Fidya:</p>
<ul>
  <li><strong>Ka'b affirmed:</strong> "This Quranic verse was revealed specifically regarding my case, but its legal ruling applies universally to all of you until the End of Time."</li>
</ul>`,
    summaryMessage: 'Quran ki aayaton ka sabab-e-nuzool khaas ho sakta hai magar unka shar\'i hukm qiyamat tak aam rehta hai.',
    summaryMessageEnglish: 'While verses may have specific historical occasions of revelation, their legal rulings endure universally.'
  },
  {
    id: 12,
    narrator: "Riwayat hai: Abdur Rahman bin Abi Layla se (Ka'b bin Ujrah رضي الله عنه ke hawale se):",
    narratorEnglish: "Narrated: Abdur Rahman bin Abi Layla (from Ka'b bin Ujrah رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Ka'b ke chehre par joonein girti dekhein to farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Sar mundwa lo aur chheh miskeenon ko ek Faraq (teen saa' yani taqreeban 9 kg) anaaj khilao, har miskeen ko aadha saa', ya teen din roze rakho ya ek bakri zibah karo."</li>
</ul>`,
    englishText: `<p>Abdur Rahman bin Abi Layla reported from Ka'b bin Ujrah (رضي الله عنه):</p>
<ul>
  <li><strong>The Prophet (ﷺ) instructed:</strong> "Shave your head and feed six poor persons one Faraq (three Sa's of grain), allocating half a Sa' to each poor person, or fast three days, or slaughter a sheep."</li>
</ul>`,
    summaryMessage: 'Chheh miskeenon ko khana khilane mein har miskeen ko aadha saa’ (taqreeban 1.5 kilo) anaaj diya jata hai.',
    summaryMessageEnglish: 'Feeding six poor persons entails distributing half a Sa\' (approx. 1.5 kg) of staple grain to each recipient.'
  },
  {
    id: 13,
    narrator: "Riwayat hai: Ka'b bin Ujrah (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Ka'b bin Ujrah (رضي الله عنه):",
    hinglishText: `<p>Ka'b bin Ujrah (رضI الله عنه) ne Rasoolullah (ﷺ) ki meharbani ka bayaan kiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne Ka'b se farmaya:</strong> "Apna sar mundwa lo aur teen din roze rakho, ya chheh miskeenon ko khana khilao, ya ek bakri ki qurbani do."</li>
</ul>`,
    englishText: `<p>Ka'b bin Ujrah (رضي الله عنه) documented the threefold option of Fidya:</p>
<ul>
  <li><strong>The Prophet (ﷺ) instructed Ka'b:</strong> "Shave your head and either fast three days, feed six destitute persons, or slaughter a sheep."</li>
</ul>`,
    summaryMessage: 'Fidyah-e-Aza mein Haji ko roza, sadqa ya qurbani mein se kisi ek ko chunne ka mukammal ikhtiyar hai.',
    summaryMessageEnglish: 'In Fidya for medical necessity, the pilgrim possesses full discretion to select fasting, charity, or sacrifice.'
  },
  {
    id: 14,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضI الله عنه) ne farmaya ke Rasoolullah (ﷺ) ne irshad farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Jisne is Ghar (Ka'bah) ka Hajj kiya aur na behooda baat (Rafath) ki aur na gunah (Fisq) kiya, woh apne gunaahon se is tarah paak hokar lautta hai jaise uski maa ne usey aaj hi janam diya ho."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reported that the Messenger of Allah (ﷺ) declared:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Whoever performs Hajj to this House without uttering obscenities (Rafath) or committing sins (Fisq) will return as cleansed of sins as the day his mother gave birth to him."</li>
</ul>`,
    summaryMessage: 'Hajj-e-Mabrur insaan ko gunaahon ke tamam bojh se azaad karke nayi zindagi ata karta hai.',
    summaryMessageEnglish: 'An accepted pilgrimage frees the soul from past sins, granting a spiritual rebirth of spotless purity.'
  },
  {
    id: 15,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضI الله عنه) ne isi azeem bakhshish ki basharat ko dohrate hue farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne irshad farmaya:</strong> "Jo shakhs Ka'bah ka Hajj kare aur fahash baaton aur na-farmani se bachta rahe, woh aise wapas aayega jaise aaj hi paida hua ho."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reiterated the divine promise of total redemption:</p>
<ul>
  <li><strong>The Prophet (ﷺ) proclaimed:</strong> "Whoever performs Hajj to this Ka'bah, guarding himself against indecent speech and transgression, shall return as free of guilt as the day he was born."</li>
</ul>`,
    summaryMessage: 'Zaban aur aaza ki hifazat Hajj ki qubooliyat ki sabse ahem bunyad hai.',
    summaryMessageEnglish: 'Guarding speech and conduct against indecency forms the cornerstone of an accepted pilgrimage.'
  }
];

export const introMap = {
  4: `Ibn Abbas (رضي الله عنهما) ne farmaya: Qaza Hajj sirf us shakhs par wajib hota hai jisne jima' (biwi se milap) karke apna Hajj faasid kar diya ho; lekin jo shakhs kisi shar'i uzr (maslan beemari ya dushman ki rukaawat) ki wajah se rukk jaye woh wahin qurbani karke halaal ho jaye. Imam Malik aur digar fuqaha ne farmaya: Nabi Kareem (ﷺ) aur Sahaba ne Hudaibiya mein jo ke hudood-e-haram se bahar hai qurbani zibah ki, sar mundwaye aur halaal ho gaye, aur Nabi (ﷺ) ne kisi ko qaza ka hukm nahi diya tha.`,
  5: `Allah Ta'ala ka farmaan: "...Aur jo shakhs tum mein se beemar ho ya uske sar mein koi takleef ho (jiski wajah se usey sar mundwana pade) to woh fidyah de: teen din ke roze, ya sadqa (chheh miskeenon ko khana), ya qurbani (ek bakri)..." (Surah Al-Baqarah: 196). Usey in teeno mein se kisi ek ko ikhtiyar karne ka haqq hai.`,
  6: `Allah Ta'ala ke farmaan "...Ya Sadqa de..." se muraad chheh (6) miskeenon ko aadha aadha saa' (taqreeban 1.5 kg) ghiza khilana hai.`
};

const book27 = JSON.parse(fs.readFileSync('data/bukhari/book-27.json', 'utf8'));

// Update hadiths
const hadithMap = new Map();
book27Hadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book27.hadiths = book27.hadiths.map(h => {
  const updated = hadithMap.get(h.id);
  if (updated) {
    updatedCount++;
    return {
      ...h,
      narrator: updated.narrator || h.narrator,
      narratorEnglish: updated.narratorEnglish || h.narratorEnglish,
      hinglishText: updated.hinglishText,
      englishText: updated.englishText,
      summaryMessage: updated.summaryMessage,
      summaryMessageEnglish: updated.summaryMessageEnglish
    };
  }
  return h;
});

// Update chapters
book27.chapters = book27.chapters.map(c => {
  if (introMap[c.num]) {
    c.introHinglish = introMap[c.num];
  }
  if (!c.titleHinglish) {
    c.titleHinglish = c.title
      .replace(/Pilgrims Prevented/gi, 'Ruk Jane Wale Haji (Muhsar)')
      .replace(/Muhsar/gi, 'Muhsar')
      .replace(/Hajj/gi, 'Hajj')
      .replace(/Umra/gi, 'Umrah')
      .replace(/Ihram/gi, 'Ehram')
      .replace(/Ka'bah/gi, "Ka'bah")
      .replace(/Prophet/gi, 'Nabi (ﷺ)');
  }
  return c;
});

fs.writeFileSync('data/bukhari/book-27.json', JSON.stringify(book27, null, 2), 'utf8');

console.log(`Successfully updated Book 27:`);
console.log(`- Updated ${updatedCount} of ${book27.hadiths.length} hadiths.`);
console.log(`- Updated ${book27.chapters.length} chapters.`);

