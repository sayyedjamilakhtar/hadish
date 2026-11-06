// scripts/build-complete-book-26.mjs
// Book 26: Umrah (Minor Pilgrimage) (كتاب العمرة) - Complete 30 Hadiths & 20 Chapters

import fs from 'fs';

export const book26Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضI الله عنه) ne farmaya ke Rasoolullah (ﷺ) ne irshad farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Ek Umrah doosre Umrah tak ke darmiyani gunaahon ka kaffarah ban jata hai, aur Hajj-e-Mabrur (maqbool Hajj) ka badla sirf aur sirf Jannat hi hai."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reported that the Messenger of Allah (ﷺ) declared:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "One Umrah to the next serves as an expiation for the sins committed between them, and the reward of an accepted pilgrimage (Hajj Mabrur) is nothing less than Paradise."</li>
</ul>`,
    summaryMessage: 'Umrah gunaahon ko mita deta hai aur maqbool Hajj ka azeem ajar Jannat-ul-Firdaus hai.',
    summaryMessageEnglish: 'Performing Umrah expiates intervening sins, while an accepted Hajj guarantees admission into Paradise.'
  },
  {
    id: 2,
    narrator: "Riwayat hai: Ikrima bin Khalid se (Abdullah bin Umar رضي الله عنهما ke hawale se):",
    narratorEnglish: "Narrated: Ikrima bin Khalid (from Abdullah bin Umar رضي الله عنهما):",
    hinglishText: `<p>Ikrima bin Khalid ne Hazrat Abdullah bin Umar (رضI الله عنهما) se Hajj se pehle Umrah karne ke baare mein daryaft kiya:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Isme koi haraj nahi hai; Nabi Kareem (ﷺ) ne khud Hajj ada farmane se pehle Umrah ada farmaya tha."</li>
</ul>`,
    englishText: `<p>Ikrima bin Khalid asked Abdullah bin Umar (رضي الله عنهما) concerning performing Umrah prior to Hajj:</p>
<ul>
  <li><strong>Ibn Umar answered:</strong> "There is no harm in it; the Prophet (ﷺ) himself performed Umrah before he undertook his Farewell Hajj."</li>
</ul>`,
    summaryMessage: 'Hajj ke farz hone ke bawajood Hajj se pehle Umrah karna bilkul jaayez aur sunnat se saabit hai.',
    summaryMessageEnglish: 'Performing Umrah prior to fulfilling the obligation of Hajj is fully lawful and grounded in prophetic practice.'
  },
  {
    id: 3,
    narrator: "Riwayat hai: Mujahid se (Urwah aur Abdullah bin Umar رضي الله عنهما ke hawale se):",
    narratorEnglish: "Narrated: Mujahid (from Urwah and Abdullah bin Umar رضي الله عنهما):",
    hinglishText: `<p>Mujahid aur Urwah Masjid-e-Nabawi mein dakhil hue to Hazrat Abdullah bin Umar (رضI الله عنهما) Hazrat Aisha ke hujray ke bahar baithe the:</p>
<ul>
  <li><strong>Urwah ne poocha:</strong> "Ae Abu Abdur Rahman! Nabi Kareem (ﷺ) ne kul kitne Umrah ada farmaye?"</li>
  <li><strong>Ibn Umar ne farmaya:</strong> "Chaar Umrah ada farmaye, jin mein se ek mah-e-Rajab mein tha." Hazrat Aisha ne hujray ke andar se suna to farmaya: "Allah Abu Abdur Rahman par raham kare! Rasoolullah (ﷺ) ne jab bhi Umrah kiya woh khud unke sath the, aur Nabi (ﷺ) ne Rajab mein kabhi koi Umrah nahi kiya!" Aur Ibn Umar khamosh rahe aur koi inkaar nahi kiya.</li>
</ul>`,
    englishText: `<p>Mujahid and Urwah entered the Prophet's Mosque and found Abdullah bin Umar (رضي الله عنهما) seated near Aisha's chamber:</p>
<ul>
  <li><strong>Urwah asked:</strong> "O Abu Abdur-Rahman! How many times did the Prophet (ﷺ) perform Umrah?"</li>
  <li><strong>Ibn Umar answered:</strong> "He performed four Umrahs, one of which was in Rajab." Overhearing from her chamber, Mother of the Believers Aisha corrected: "May Allah have mercy upon Abu Abdur-Rahman! The Prophet never performed an Umrah but that Ibn Umar accompanied him, yet the Prophet never performed any Umrah in Rajab!" Hearing this, Ibn Umar remained respectfully silent.</li>
</ul>`,
    summaryMessage: 'Sahaba-e-Kiram ke darmiyan ilmi tahqeeq aur narm ikhtilaaf haqq ki wazahat ka sabab banta tha.',
    summaryMessageEnglish: 'Scholarly discussions among companions cordially refined factual details of prophetic history.'
  },
  {
    id: 4,
    narrator: "Riwayat hai: Urwah bin Zubair se (Ummul Momineen Aisha رضي الله عنها ke hawale se):",
    narratorEnglish: "Narrated: Urwah bin Zubair (from Mother of the Believers Aisha رضي الله عنها):",
    hinglishText: `<p>Urwah ne Hazrat Aisha (رضI الله عنها) se daryaft kiya ke kya Rasoolullah (ﷺ) ne Rajab mein Umrah kiya tha:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ne farmaya:</strong> "Rasoolullah (ﷺ) ne Rajab ke mahine mein kabhi koi Umrah ada nahi farmaya."</li>
</ul>`,
    englishText: `<p>Urwah bin Zubair questioned Mother of the Believers Aisha (رضي الله عنها) regarding an Umrah in Rajab:</p>
<ul>
  <li><strong>Aisha confirmed:</strong> "The Messenger of Allah (ﷺ) never performed any Umrah in the month of Rajab."</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) ke tamam Umrah Zul-Qa\'dah ke mubarak mahine mein ada hue.',
    summaryMessageEnglish: 'The authentic Umrah journeys of the Prophet (ﷺ) took place during the sacred month of Dhul-Qa\'dah.'
  },
  {
    id: 5,
    narrator: "Riwayat hai: Qatadah se (Anas bin Malik رضي الله عنه ke hawale se):",
    narratorEnglish: "Narrated: Qatadah (from Anas bin Malik رضي الله عنه):",
    hinglishText: `<p>Qatadah ne Hazrat Anas (رضI الله عنه) se Rasoolullah (ﷺ) ke kul Umrah ki taadad daryaft ki:</p>
<ul>
  <li><strong>Anas (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) ne chaar Umrah ada farmaye aur sab Zul-Qa'dah mein the siwaye us Umrah ke jo Hajj ke sath tha: (1) Umrah Hudaibiya Zul-Qa'dah mein, (2) Agle saal Umrah-tul-Qaza Zul-Qa'dah mein, (3) Ji'rana se Umrah jab Hunain ki ghaneemat taqseem farmayi Zul-Qa'dah mein, aur (4) Hajjat-ul-Wida ke sath Umrah."</li>
</ul>`,
    englishText: `<p>Qatadah inquired of Anas bin Malik (رضي الله عنه) concerning the total number of the Prophet's pilgrimages:</p>
<ul>
  <li><strong>Anas related:</strong> "The Prophet (ﷺ) performed four Umrahs, all of them during Dhul-Qa'dah except the one conjoined with his Hajj: (1) The Umrah of Hudaybiyyah in Dhul-Qa'dah, (2) The Compensatory Umrah (Umrat-ul-Qada) in Dhul-Qa'dah, (3) The Umrah from Ji'rana after distributing the spoils of Hunayn in Dhul-Qa'dah, and (4) The Umrah performed alongside his Farewell Hajj."</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) ne apni zindagi mein chaar martaba Umrah ada farmaya.',
    summaryMessageEnglish: 'The Messenger of Allah (ﷺ) performed four distinct Umrah journeys during his lifetime.'
  },
  {
    id: 6,
    narrator: "Riwayat hai: Qatadah se (Anas bin Malik رضي الله عنه ke hawale se):",
    narratorEnglish: "Narrated: Qatadah (from Anas bin Malik رضي الله عنه):",
    hinglishText: `<p>Anas (رضI الله عنه) ne Rasoolullah (ﷺ) ke chaaron Umrah ki mazeed tasdeeq farmayi:</p>
<ul>
  <li><strong>Anas (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) ne chaar Umrah kiye: Hudaibiya ka Umrah, agle saal ka Umrah, Ji'rana ka Umrah aur Hajj ke sath Umrah."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reaffirmed the four historic pilgrimages:</p>
<ul>
  <li><strong>Anas reported:</strong> "The Prophet (ﷺ) performed four Umrahs: the Umrah of Hudaybiyyah, the subsequent compensatory Umrah, the Umrah from Ji'rana, and the Umrah alongside his Hajj."</li>
</ul>`,
    summaryMessage: 'Zul-Qa’dah ke mahine mein Umrah ada karna sunnat-e-nabawi ka ahem tareen juz raha hai.',
    summaryMessageEnglish: 'Performing Umrah in Dhul-Qa\'dah constitutes a celebrated sunnah reflecting the historical pilgrimages of the Prophet.'
  },
  {
    id: 7,
    narrator: "Riwayat hai: Hammam se (Qatadah aur Anas رضي الله عنه ke hawale se):",
    narratorEnglish: "Narrated: Hammam (from Qatadah and Anas رضي الله عنه):",
    hinglishText: `<p>Anas bin Malik (رضI الله عنه) ne bayaan kiya:</p>
<ul>
  <li><strong>Anas (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) ne chaaron Umrah Zul-Qa'dah ke mahine mein ada farmaye siwaye us Umrah ke jo aapne apne Hajj ke sath ada farmaya tha."</li>
</ul>`,
    englishText: `<p>Hammam reported Qatadah from Anas bin Malik (رضي الله عنه):</p>
<ul>
  <li><strong>Anas stated:</strong> "The Prophet (ﷺ) performed four Umrahs, all executed in Dhul-Qa'dah except the one accompanied by his Hajj."</li>
</ul>`,
    summaryMessage: 'Sunnat-e-Nabawi ke aamaal ki taadad aur auqaat ko yaad rakhna sahaba ki muhabbat ka saboot hai.',
    summaryMessageEnglish: 'Preserving the exact timelines and counts of prophetic devotions demonstrates the profound devotion of his companions.'
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abu Ishaq se (Masrooq, Ata aur Mujahid ke hawale se):",
    narratorEnglish: "Narrated: Abu Ishaq (from Masrooq, Ata, and Mujahid):",
    hinglishText: `<p>Abu Ishaq ne Masrooq, Ata aur Mujahid se Rasoolullah (ﷺ) ke Umrah ke baare mein poocha:</p>
<ul>
  <li><strong>Unhone farmaya:</strong> "Rasoolullah (ﷺ) ne Hajj ada farmane se pehle Zul-Qa'dah ke mahine mein Umrah ada farmaye the."</li>
</ul>`,
    englishText: `<p>Abu Ishaq consulted the elder scholars Masrooq, Ata, and Mujahid:</p>
<ul>
  <li><strong>They unanimously testified:</strong> "The Messenger of Allah (ﷺ) performed his Umrahs during Dhul-Qa'dah prior to undertaking his final Hajj."</li>
</ul>`,
    summaryMessage: 'Tabi\'een ke azeem ulama ka ijma hai ke Nabi (ﷺ) ne Hajj se pehle Zul-Qa\'dah mein Umrah farmaye.',
    summaryMessageEnglish: 'Senior successors agreed that the Prophet (ﷺ) performed his historical Umrahs in Dhul-Qa\'dah before his final Hajj.'
  },
  {
    id: 9,
    narrator: "Riwayat hai: Ata se (Abdullah bin Abbas رضي الله عنهما ke hawale se):",
    narratorEnglish: "Narrated: Ata (from Abdullah bin Abbas رضي الله عنهما):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne ek Ansari aurat (Umm-e-Sinan) se daryaft farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne poocha:</strong> "Tum hamare sath Hajj karne kyun nahi aayin?"</li>
  <li><strong>Usne arz kiya:</strong> "Hamare paas paani kheenchne wale sirf do oont the, ek par mere shohar aur beta Hajj ke liye chale gaye aur doosra oont zameen seerab karne ke liye chhod gaye."</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Jab Ramadan ka mahina aaye to Umrah ada kar lena, kyunki Ramadan mein Umrah karna mere sath Hajj karne ke barabar ajar rakhta hai!"</li>
</ul>`,
    englishText: `<p>Abdullah bin Abbas (رضي الله عنهما) reported that the Prophet (ﷺ) questioned an Ansari woman (Umm Sinan):</p>
<ul>
  <li><strong>The Prophet (ﷺ) asked:</strong> "What prevented you from performing Hajj alongside us?"</li>
  <li><strong>She replied:</strong> "We owned only two watering camels; my husband and son departed on one for Hajj, leaving the other for us to irrigate our land."</li>
  <li><strong>The Prophet (ﷺ) consoled her:</strong> "When the month of Ramadan arrives, perform Umrah, for verily an Umrah in Ramadan equals the reward of performing Hajj with me!"</li>
</ul>`,
    summaryMessage: 'Ramadan-ul-Mubarak mein Umrah ada karne ka ajar Rasoolullah (ﷺ) ke hum-rakaab Hajj ke barabar hai.',
    summaryMessageEnglish: 'Undertaking Umrah during the blessed month of Ramadan yields spiritual rewards equivalent to performing Hajj alongside the Prophet.'
  },
  {
    id: 10,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated: Mother of the Believers Aisha (رضي الله عنها):",
    hinglishText: `<p>Aisha (رضI الله عنها) ne Hajjat-ul-Wida ke safar ka aaghaz bayaan kiya:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ne farmaya:</strong> "Hum Zul-Hijjah ke chaand se chand roz pehle nikle to Nabi Kareem (ﷺ) ne farmaya: 'Jo shakhs Umrah ka Ehram baandhna chahe woh Umrah ka baandhe, aur agar main qurbani sath na laya hota to main bhi Umrah hi ka baandhta'."</li>
</ul>`,
    englishText: `<p>Mother of the Believers Aisha (رضي الله عنها) recounted the departure before Dhul-Hijjah:</p>
<ul>
  <li><strong>Aisha stated:</strong> "We set out shortly before the crescent of Dhul-Hijjah, and the Prophet (ﷺ) told the assembly: 'Whoever wishes to assume Ihram for Umrah may do so; were it not that I have brought my sacrificial livestock, I would have intended Umrah myself'."</li>
</ul>`,
    summaryMessage: 'Rasoolullah (ﷺ) ne ummat ko aasaani dene ke liye Hajj-e-Tamattu ki raghbat dilayi.',
    summaryMessageEnglish: 'The Prophet continually encouraged Hajj-at-Tamattu to ensure accessible ease for his community.'
  },
  {
    id: 11,
    narrator: "Riwayat hai: Amr bin Aus se (Abdur Rahman bin Abi Bakr رضي الله عنهما ke hawale se):",
    narratorEnglish: "Narrated: Amr bin Aus (from Abdur Rahman bin Abi Bakr رضي الله عنهما):",
    hinglishText: `<p>Hazrat Aisha (رضI الله عنها) ko Tan'im se Umrah karwane ka waqiya:</p>
<ul>
  <li><strong>Abdur Rahman bin Abi Bakr (رضي الله عنهما) ne farmaya:</strong> "Nabi Kareem (ﷺ) ne mujhe hukm diya ke main Hazrat Aisha ko apne oont par peeche baithaoon aur Tan'im le ja kar Umrah ka Ehram baandhwa kar Umrah karwaoon."</li>
</ul>`,
    englishText: `<p>Abdur Rahman bin Abi Bakr (رضي الله عنهما) recounted escorting his sister to Tan'im:</p>
<ul>
  <li><strong>Abdur Rahman stated:</strong> "The Prophet (ﷺ) commanded me to mount Aisha behind me on my camel, escort her to Tan'im, and assist her in entering Ihram for Umrah."</li>
</ul>`,
    summaryMessage: 'Tan’im (Masjid Aisha) Makkah mein thehre hue afraad ke liye Umrah ka Miqat hai.',
    summaryMessageEnglish: 'Masjid Aisha at Tan\'im is the designated perimeter Miqat for residents and visitors inside Makkah.'
  },
  {
    id: 12,
    narrator: "Riwayat hai: Al-Qasim bin Muhammad se (Ummul Momineen Aisha رضي الله عنها ke hawale se):",
    narratorEnglish: "Narrated: Al-Qasim bin Muhammad (from Mother of the Believers Aisha رضي الله عنها):",
    hinglishText: `<p>Hazrat Aisha (رضI الله عنها) ne arz kiya ke log do ibadatein karke ja rahe hain aur main sirf ek:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne Abdur Rahman se farmaya:</strong> "Apni behen ko Tan'im le jao aur jab woh farigh ho jayein to fulaan jagah aakar humse milo."</li>
</ul>`,
    englishText: `<p>Al-Qasim related from Mother of the Believers Aisha (رضي الله عنها):</p>
<ul>
  <li><strong>The Prophet (ﷺ) told Abdur-Rahman:</strong> "Take your sister to Tan'im, and once she concludes her Umrah, rendezvous with us at the appointed place."</li>
</ul>`,
    summaryMessage: 'Nabi-e-Rehmat (ﷺ) ne auraton ke nek jazbaat ki hamesha poori riaayat farmayi.',
    summaryMessageEnglish: 'The Prophet was uniquely attentive and accommodating to the spiritual sensitivities of women.'
  },
  {
    id: 13,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se (Urwah ke zariye):",
    narratorEnglish: "Narrated: Mother of the Believers Aisha (رضي الله عنها) (via Urwah):",
    hinglishText: `<p>Aisha (رضI الله عنها) ne apne Umrah-e-Tan'im ki tafseel bayaan farmayi:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ne farmaya:</strong> "Maine Hajjat-ul-Wida ke baad Tan'im se naya Umrah ada kiya aur Nabi Kareem (ﷺ) ne Abtah (Muhassab) mein mera intezar farmaya."</li>
</ul>`,
    englishText: `<p>Urwah related on the authority of Mother of the Believers Aisha (رضي الله عنها):</p>
<ul>
  <li><strong>Aisha said:</strong> "I performed a compensatory Umrah from Tan'im following Hajj, while the Prophet (ﷺ) waited for my return at Al-Abtah (Al-Muhassab)."</li>
</ul>`,
    summaryMessage: 'Hajj ke baad naya Umrah karna jaayez aur mustahab hai.',
    summaryMessageEnglish: 'Performing an additional voluntary Umrah after Hajj is fully sanctioned.'
  },
  {
    id: 14,
    narrator: "Riwayat hai: Urwah bin Zubair se (Ummul Momineen Aisha رضي الله عنها ke hawale se):",
    narratorEnglish: "Narrated: Urwah bin Zubair (from Mother of the Believers Aisha رضي الله عنها):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Hazrat Aisha (رضي الله عنها) ko Umrah ke ajar ki khush-khabri dete hue farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Beshak tumhara ajar tumhari mehnat aur tumhare kharch ke mutabiq hoga."</li>
</ul>`,
    englishText: `<p>Urwah bin Zubair recorded the comforting words of the Prophet (ﷺ) to Aisha:</p>
<ul>
  <li><strong>The Prophet (ﷺ) affirmed:</strong> "Verily your divine reward is proportionate to your exertion and your expenditure."</li>
</ul>`,
    summaryMessage: 'Ibadat mein jitni zyada mehnat aur halaal kharch hoga, Allah ke yahan utna hi aala ajar milega.',
    summaryMessageEnglish: 'Spiritual reward corresponds directly to the sincerity of exertion and lawful resources dedicated in Allah’s way.'
  },
  {
    id: 15,
    narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Jabir bin Abdullah (رضي الله عنهما):",
    hinglishText: `<p>Jabir (رضI الله عنه) ne farmaya ke Nabi Kareem (ﷺ) ne Hazrat Aisha ko Tan'im se Umrah karwaya:</p>
<ul>
  <li><strong>Jabir (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) ne Abdur Rahman ko hukm diya ke woh Aisha (رضي الله عنها) ko Tan'im se Umrah karwayein taake unka dil khush ho jaye."</li>
</ul>`,
    englishText: `<p>Jabir bin Abdullah (رضي الله عنهما) documented the consideration shown to Aisha:</p>
<ul>
  <li><strong>Jabir stated:</strong> "The Prophet (ﷺ) commanded Abdur-Rahman to take Aisha to Tan'im for Umrah to solace her heart and fulfill her desire."</li>
</ul>`,
    summaryMessage: 'Ahl-o-ayaal ke dilon ki tasalli aur unki khushi ka khayal rakhna sunnat-e-nabawi hai.',
    summaryMessageEnglish: 'Bringing comfort and joyful reassurance to one\'s family reflects the gentle Sunnah of the Prophet.'
  },
  {
    id: 16,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Najran ke qasid ke aane par Rasoolullah (ﷺ) ke farmaan ka zikr:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) ne farmaya: 'Ek Umrah doosre Umrah tak ke gunaahon ka kaffarah hai'."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reaffirmed the cleansing virtues of Umrah:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "An Umrah to the next wipes clean the sins accumulated between them."</li>
</ul>`,
    summaryMessage: 'Baar baar Umrah karna gunaahon ki bakhshish aur rizq ki barkat ka sabab banta hai.',
    summaryMessageEnglish: 'Frequently performing Umrah purges sins and invites expansive spiritual and material blessings.'
  },
  {
    id: 17,
    narrator: "Riwayat hai: Safwan bin Ya'la bin Umayyah apne walid (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Safwan bin Ya'la from his father (رضي الله عنه):",
    hinglishText: `<p>Ji'rana mein ek shakhs ne jubbah pehne aur zard khushboo lagaye hue Umrah ka sawaal kiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Apne jism se khushboo ko teen baar dho dalo, is jubbay ko utaar do, aur jo kuch Hajj mein karte ho wahi sab Umrah mein bhi ada karo."</li>
</ul>`,
    englishText: `<p>Ya'la bin Umayyah witnessed the inquiry at Ji'rana regarding scented robes:</p>
<ul>
  <li><strong>The Prophet (ﷺ) decreed:</strong> "Wash off the fragrance three times, remove your cloak, and perform in your Umrah everything you execute in your Hajj."</li>
</ul>`,
    summaryMessage: 'Umrah mein bhi Ehram ke wahi ahkaam hain jo Hajj ke Ehram mein hain: khushboo aur silay kapde mamnoo hain.',
    summaryMessageEnglish: 'The prohibitions of Ihram for Umrah strictly mirror those of Hajj regarding sewn garments and applied perfumes.'
  },
  {
    id: 18,
    narrator: "Riwayat hai: Safwan bin Ya'la bin Umayyah apne walid (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Safwan bin Ya'la from his father (رضي الله عنه):",
    hinglishText: `<p>Ya'la bin Umayyah (رضI الله عنه) ne Rasoolullah (ﷺ) par wahi ka nuzool dekha:</p>
<ul>
  <li><strong>Ya'la ne bayaan kiya:</strong> "Nabi Kareem (ﷺ) par wahi naazil hui to aapka chehra surkh ho gaya aur saans tez ho gayi, phir wahi khatam hui to aapne farmaya: 'Woh Umrah ke baare mein poochne wala kahan hai?' Phir aapne usey khushboo dhone aur jubbah utaarne ka hukm diya."</li>
</ul>`,
    englishText: `<p>Ya'la bin Umayyah observed divine revelation descending upon the Prophet (ﷺ):</p>
<ul>
  <li><strong>Ya'la recounted:</strong> "The Prophet’s face turned flushed and he breathed heavily as inspiration descended; when it lifted, he called: 'Where is the inquirer regarding Umrah?' and ordered him to wash the perfume and discard the cloak."</li>
</ul>`,
    summaryMessage: 'Wahi-e-Ilahi ki azeem haibat aur shariat ke ahkaam ka bar-waqt nuzool nubuwwat ka azeem mo’jiza hai.',
    summaryMessageEnglish: 'The awesome majesty of divine revelation provided immediate divine clarity to resolve juristic questions.'
  },
  {
    id: 19,
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Abdullah bin Abbas (رضي الله عنهما):",
    hinglishText: `<p>Ibn Abbas (رضI الله عنهma) ne bayaan kiya ke Rasoolullah (ﷺ) ne Umrah ke arkaan muqarrar farmaye:</p>
<ul>
  <li><strong>Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> "Nabi Kareem (ﷺ) aur Sahaba ne Makkah aakar Ka'bah ka Tawaf kiya, Safa-Marwa ki Sa'i ki aur baal katarwa kar halaal ho gaye."</li>
</ul>`,
    englishText: `<p>Abdullah bin Abbas (رضي الله عنهma) documented the essential milestones of Umrah:</p>
<ul>
  <li><strong>Ibn Abbas reported:</strong> "The Prophet (ﷺ) and his companions arrived in Makkah, circumambulated the Ka'bah, traversed between Safa and Marwa, trimmed their hair, and exited Ihram."</li>
</ul>`,
    summaryMessage: 'Umrah ke chaar bunyadi arkaan hain: Ehram, Tawaf, Sa’i aur Halq/Qasr.',
    summaryMessageEnglish: 'Umrah comprises four foundational pillars: Ihram, Tawaf, Sa\'i, and shaving or trimming the hair.'
  },
  {
    id: 20,
    narrator: "Riwayat hai: Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Musa Al-Ash'ari (رضي الله عنه):",
    hinglishText: `<p>Abu Musa (رضI الله عنه) ne Yemen se aane ke baad Rasoolullah (ﷺ) ke irshad ka zikr kiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Baitullah ka Tawaf karo aur Safa-Marwa ki Sa'i karo aur halaal ho jao."</li>
</ul>`,
    englishText: `<p>Abu Musa Al-Ash'ari (رضي الله عنه) recalled the Prophet's instruction upon returning from Yemen:</p>
<ul>
  <li><strong>The Prophet (ﷺ) ordered:</strong> "Circumambulate the House, perform Sa'i between Safa and Marwa, and deconsecrate."</li>
</ul>`,
    summaryMessage: 'Hadi na lane wale ke liye Umrah mukammal karke halaal ho jana sunnat hai.',
    summaryMessageEnglish: 'Concluding Umrah and deconsecrating without sacrificial livestock is fully established in the Sunnah.'
  },
  {
    id: 21,
    narrator: "Riwayat hai: Al-Aswad se (Abdullah, ghulam-e-Asma ke hawale se):",
    narratorEnglish: "Narrated: Al-Aswad (from Abdullah, servant of Asma):",
    hinglishText: `<p>Hazrat Asma bint Abi Bakr (رضI الله عنها) jab Hajoon ke paas se guzartin to farmati theen:</p>
<ul>
  <li><strong>Asma (رضي الله عنها) ne farmaya:</strong> "Sallallahu ala Rasoolihi (Allah Apne Rasool par rehmat naazil farmaye)! Hum Nabi (ﷺ) ke sath isi maqam par utray the jab hamare paas kam saaman, thodi sawariyan aur thoda zaad-e-rah tha; maine, meri behen Aisha, Zubair aur fulaan ne Umrah ada kiya tha."</li>
</ul>`,
    englishText: `<p>Abdullah, servant of Asma bint Abi Bakr (رضي الله عنها), heard her exclaim at Al-Hajun:</p>
<ul>
  <li><strong>Asma prayed:</strong> "May Allah bestow blessings upon His Messenger! We encamped at this very spot with him when our baggage was meager and mounts scarce; yet Aisha, Zubair, myself, and others fulfilled our Umrah."</li>
</ul>`,
    summaryMessage: 'Guzre hue mubarak dino aur Nabi (ﷺ) ke hum-rakaab safaron ki yaadein taaza karna dil ko jila bakhshta hai.',
    summaryMessageEnglish: 'Recalling sacred journeys shared alongside the Prophet enlivens faith and deepens gratitude.'
  },
  {
    id: 22,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Abdullah bin Umar (رضي الله عنهما):",
    hinglishText: `<p>Rasoolullah (ﷺ) jab kisi Ghazwa, Hajj ya Umrah ke safar se wapas lautte to har unchi jagah (pahadi) par teen martaba 'Allahu Akbar' kehte, phir yeh mubarak dua padhte:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) farmate the:</strong> "La ilaha illallahu wahdahu la sharika lah, lahul mulku wa lahul hamdu wa huwa 'ala kulli shai'in qadeer. Ayiboona ta'iboona 'abidoona li-rabbina hamidoon. Sadaqallahu wa'dah, wa nasara 'abdah, wa hazamal ahzaba wahdah (Allah ke siwa koi mabood nahi, Woh akela hai, Uska koi shareek nahi, Usi ki baadshahat hai aur Usi ke liye tamaam tareefein hain aur Woh har cheez par qaadir hai. Hum wapas aane wale hain, tauba karne wale hain, apne Rab ki ibadat karne wale aur Usi ki tareef karne wale hain. Allah ne apna wada sach kar dikhaya, Apne bande ki madad farmayi aur akele hi tamaam lashkaron ko shikast di!)."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (رضي الله عنهما) recorded the supplication of the Prophet (ﷺ) upon returning from expeditions, Hajj, or Umrah:</p>
<ul>
  <li><strong>The Prophet (ﷺ) proclaimed at every elevation:</strong> "Allahu Akbar (thrice), then supplicated: 'None has the right to be worshipped but Allah alone without partner; His is the kingdom, all praise is due to Him, and He has power over all things. Returning, repenting, worshipping, and praising our Lord. Allah fulfilled His promise, granted victory to His servant, and defeated the allied confederates all alone!'."</li>
</ul>`,
    summaryMessage: 'Safar se wapsi par bulandi par Takbeer kehna aur shukr-o-tauheed ki yeh dua padhna sunnat-e-muakkadah hai.',
    summaryMessageEnglish: 'Proclaiming Takbir upon high ground and reciting the return supplication embodies an emphasized prophetic Sunnah.'
  },
  {
    id: 23,
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Abdullah bin Abbas (رضي الله عنهما):",
    hinglishText: `<p>Nabi Kareem (ﷺ) jab Makkah tashreef laye to Bani Abdul Muttalib ke bache aapke istiqbaal ke liye daudey:</p>
<ul>
  <li><strong>Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> "Nabi Kareem (ﷺ) ne ek bache ko sawari ke aage bithaya aur doosre ko apne peeche bithaya (aur unse shadeed muhabbat ka izhar farmaya)."</li>
</ul>`,
    englishText: `<p>Abdullah bin Abbas (رضي الله عنهma) described the joyful reception upon reaching Makkah:</p>
<ul>
  <li><strong>Ibn Abbas reported:</strong> "When the Prophet (ﷺ) arrived in Makkah, young boys of the clan of Abdul-Muttalib ran out to welcome him; he affectionately mounted one child before him and another behind him on his mount."</li>
</ul>`,
    summaryMessage: 'Safar se wapsi par bachon ka istiqbaal karna aur unse shafaqat-o-pyaar jatana aala sunnat hai.',
    summaryMessageEnglish: 'Welcoming children warmly upon return from travel reflects the tender mercy of the Prophet.'
  },
  {
    id: 24,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Abdullah bin Umar (رضي الله عنهما):",
    hinglishText: `<p>Ibn Umar (رضI الله عنهما) ne Madina mein aane aur jaane ki namazon ke maqamaat ka zikr kiya:</p>
<ul>
  <li><strong>Ibn Umar (رضي الله عنهما) ne farmaya:</strong> "Rasoolullah (ﷺ) Makkah jate waqt Masjid-e-Shajarah mein namaz ada farmate the aur wapsi par Waadi-e-Aqeeq ke muqaam Zul-Hulaifa mein namaz ada farmate the."</li>
</ul>`,
    englishText: `<p>Abdullah bin Umar (رضي الله عنهما) detailed the prayer stops of the Prophet (ﷺ):</p>
<ul>
  <li><strong>Ibn Umar related:</strong> "Whenever the Messenger of Allah (ﷺ) departed for Makkah, he prayed in the Mosque of Ash-Shajarah; and upon returning to Medina, he prayed at Dhul-Hulaifa."</li>
</ul>`,
    summaryMessage: 'Safar ke aaghaz aur ikhtitaam par do rakat shukranah ki namaz ada karna masnoon hai.',
    summaryMessageEnglish: 'Offering two Rak\'at of prayer at designated travel milestones serves as a sunnah of gratitude.'
  },
  {
    id: 25,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Safar se wapsi ke waqt ke baare mein Rasoolullah (ﷺ) ka mamool:</p>
<ul>
  <li><strong>Anas (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) safar se raat ke waqt achaanak apne ghar walon ke paas nahi lautte the; aap ya to subah ke waqt aate the ya dopahar ke baad tashreef laate the."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported the etiquette of returning home from journeys:</p>
<ul>
  <li><strong>Anas stated:</strong> "The Prophet (ﷺ) never knocked upon his family's door unannounced by night; he arrived either in the early morning or during the afternoon."</li>
</ul>`,
    summaryMessage: 'Safar se raat ke andhere mein achaanak ghar dakhil hone se mana farmaya gaya hai taake ahl-e-khaana tayyari kar sakein.',
    summaryMessageEnglish: 'Arriving home late at night unannounced is discouraged so that families may prepare to welcome travelers comfortably.'
  },
  {
    id: 26,
    narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Jabir bin Abdullah (رضي الله عنهما):",
    hinglishText: `<p>Jabir (رضI الله عنه) ne farmaya ke Rasoolullah (ﷺ) ne irshad farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Koi shakhs safar se wapas aakar raat ke waqt achaanak apne ghar walon ke paas na ghusey."</li>
</ul>`,
    englishText: `<p>Jabir bin Abdullah (رضي الله عنهما) documented the Prophet's explicit prohibition:</p>
<ul>
  <li><strong>The Prophet (ﷺ) forbade:</strong> "No man returning from travel should enter upon his family unexpectedly by night."</li>
</ul>`,
    summaryMessage: 'Ghar walon ki aasaani aur unke ahtraam ka khayal rakhna islami tehzeeb ka roshan hissa hai.',
    summaryMessageEnglish: 'Respecting family dignity and allowing them time to prepare reflects refined Islamic manners.'
  },
  {
    id: 27,
    narrator: "Riwayat hai: Humaid se (Anas bin Malik رضي الله عنه ke hawale se):",
    narratorEnglish: "Narrated: Humaid (from Anas bin Malik رضي الله عنه):",
    hinglishText: `<p>Madina Munawwarah se Rasoolullah (ﷺ) ki be-panaah muhabbat ka manzar:</p>
<ul>
  <li><strong>Anas (رضي الله عنه) ne farmaya:</strong> "Rasoolullah (ﷺ) jab safar se wapas lautte aur door se Madina ki unchi imaaratein aur deewaron ko dekhte, to Madina ki muhabbat ki wajah se apni sawari ko tezi se bhagane lagte the!"</li>
</ul>`,
    englishText: `<p>Humaid reported Anas bin Malik (رضي الله عنه) describing the Prophet's deep love for Medina:</p>
<ul>
  <li><strong>Anas narrated:</strong> "Whenever the Messenger of Allah (ﷺ) returned from a journey and sighted the high quarters of Medina, he would accelerate his mount swiftly out of sheer love for the blessed city!"</li>
</ul>`,
    summaryMessage: 'Watan aur khas-taur par Madina-tul-Munawwarah se muhabbat karna imaan aur sunnat ka hissa hai.',
    summaryMessageEnglish: 'Cherishing one\'s homeland and harboring intense love for Medina reflects authentic prophetic faith.'
  },
  {
    id: 28,
    narrator: "Riwayat hai: Al-Bara bin Azib (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Al-Bara bin Azib (رضي الله عنه):",
    hinglishText: `<p>Surah Al-Baqarah ki aayat ke nuzool ka tareekhi pas-manzar:</p>
<ul>
  <li><strong>Al-Bara (رضي الله عنه) ne farmaya:</strong> "Jahiliyyat mein Ansaar jab Hajj se lautte to apne gharon ke samnay ke darwaze se dakhil nahi hote the balki deewar phalang kar peechhe se aate the. Ek shakhs samnay darwaze se dakhil ho gaya to logon ne usey bura bhala kaha. Is par Allah Ta'ala ne yeh aayat naazil farmayi: 'Neki yeh nahi ke tum gharon mein unki peeth (peechhe) ki taraf se aao, balki neki taqwa ikhtiyar karne mein hai, aur gharon mein unke darwazon se dakhil hua karo' (Surah Al-Baqarah: 189)."</li>
</ul>`,
    englishText: `<p>Al-Bara bin Azib (رضي الله عنه) recounted the revelation concerning returning home after Hajj:</p>
<ul>
  <li><strong>Al-Bara explained:</strong> "In pre-Islamic times, the Ansar returning from pilgrimage refused to enter their homes through the front gates, climbing over back walls instead. When an Ansari entered through his front gate, people censured him. Thereupon Allah revealed: 'It is not righteousness that you enter houses from the back, but righteousness is the quality of one who fears Allah; so enter houses through their proper doors' (Surah Al-Baqarah: 189)."</li>
</ul>`,
    summaryMessage: 'Islam ne jahalat ke man-ghadat rawajon ko mita kar aasaani aur fitrat ke mutabiq seedhe darwaze se aane ka hukm diya.',
    summaryMessageEnglish: 'Islam dismantled superstitious pagan customs, directing believers to enter residences through standard doors.'
  },
  {
    id: 29,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Safar ki mashaqqat aur wapsi ki jaldi par Rasoolullah (ﷺ) ka irshad:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Safar azaab ka ek tukda hai jo insaan ko uske khane, peene aur chain ki neend se rokk deta hai; pas jab tum mein se koi shakhs apna maqsad poora kar chuke to usey chahiye ke fauran apne ghar walon ki taraf laut aaye!"</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reported the Prophet's profound insight on the hardship of travel:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Travel is a portion of torment, depriving a person of his regular food, drink, and restful sleep; therefore, as soon as any of you accomplishes his purpose, he should hasten back to his family!"</li>
</ul>`,
    summaryMessage: 'Zaroorat poori hote hi safar se fauran apne ahl-o-ayaal ke paas wapas aana mustahab hai.',
    summaryMessageEnglish: 'Upon concluding one\'s travel objectives, hastening back to the comfort and care of one\'s family is recommended.'
  },
  {
    id: 30,
    narrator: "Riwayat hai: Zaid bin Aslam apne walid Aslam (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Zaid bin Aslam from his father Aslam (رضي الله عنه):",
    hinglishText: `<p>Hazrat Abdullah bin Umar (رضI الله عنهما) Makkah ke raaste par the ke unhein unki biwi Hazrat Safiyyah bint Abi Ubaid ki shadeed beemari ki khabar mili:</p>
<ul>
  <li><strong>Aslam ne bayaan kiya:</strong> "Ibn Umar ne apni sawari ki raftaar tezi se badha di. Jab Maghrib ka waqt hua to maine namaz ke liye arz kiya, magar woh barabar chalte rahe yahan tak ke shafaq doob gayi, phir utray aur Maghrib aur Isha dono ko mila kar ada farmaya; aur farmaya: 'Maine Rasoolullah (ﷺ) ko dekha ke jab aapko safar mein jaldi hoti to Maghrib ko mo'akhkhar karke Isha ke sath jama farmate the'."</li>
</ul>`,
    englishText: `<p>Aslam accompanied Abdullah bin Umar (رضي الله عنهما) when news arrived of his wife Safiyyah's critical illness:</p>
<ul>
  <li><strong>Aslam recounted:</strong> "Ibn Umar accelerated his pace urgently. When dusk arrived, I called his attention to Maghrib, but he pressed onward until twilight faded, then dismounted and combined Maghrib and Isha together, stating: 'I saw the Messenger of Allah (ﷺ) postpone Maghrib to combine it with Isha whenever travel pressed him urgently'."</li>
</ul>`,
    summaryMessage: 'Safar mein shadeed zaroorat ya jaldi ke waqt Maghrib aur Isha ko jama-e-ta\'kheer (mila kar) padhna sunnat-e-nabawi hai.',
    summaryMessageEnglish: 'Combining Maghrib and Isha through delayed combination (Jam\' Ta\'khir) when travel is urgent is an authentic Sunnah.'
  }
];

// 2 Chapter introductions
export const introMap = {
  1: `Ibn Umar (رضي الله عنهما) ne farmaya: "Hajj aur Umrah har shakhs par farz hain." Aur Ibn Abbas (رضي الله عنهما) ne farmaya: "Allah Ta'ala ki Kitaab mein Umrah ka zikr Hajj ke sath mila kar farmaya gaya hai: 'Aur Allah ke liye Hajj aur Umrah ko poora karo' (Surah Al-Baqarah: 196)."`,
  11: `Hazrat Jabir (رضي الله عنه) ne farmaya: "Nabi Kareem (ﷺ) ne apne Sahaba ko hukm farmaya ke woh (apne Hajj ke Ehram ko) Umrah bana lein, aur Ka'bah ka Tawaf aur Safa-Marwa ki Sa'i karein, phir baal katarwa kar Ehram khol dein (halaal ho jayein)."`
};

const book26 = JSON.parse(fs.readFileSync('data/bukhari/book-26.json', 'utf8'));

// Update hadiths
const hadithMap = new Map();
book26Hadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book26.hadiths = book26.hadiths.map(h => {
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
book26.chapters = book26.chapters.map(c => {
  if (introMap[c.num]) {
    c.introHinglish = introMap[c.num];
  }
  if (!c.titleHinglish) {
    c.titleHinglish = c.title
      .replace(/'Umra/gi, 'Umrah')
      .replace(/Umra/gi, 'Umrah')
      .replace(/Hajj/gi, 'Hajj')
      .replace(/Ka'bah/gi, "Ka'bah")
      .replace(/Ihram/gi, 'Ehram')
      .replace(/Tawaf/gi, 'Tawaf')
      .replace(/Sa'i/gi, "Sa'i")
      .replace(/Makkah/gi, 'Makkah')
      .replace(/Medina/gi, 'Madinah')
      .replace(/prayer/gi, 'Namaz')
      .replace(/Prophet/gi, 'Nabi (ﷺ)');
  }
  return c;
});

fs.writeFileSync('data/bukhari/book-26.json', JSON.stringify(book26, null, 2), 'utf8');

console.log(`Successfully updated Book 26:`);
console.log(`- Updated ${updatedCount} of ${book26.hadiths.length} hadiths.`);
console.log(`- Updated ${book26.chapters.length} chapters.`);

