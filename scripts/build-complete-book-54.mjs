import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-54.json', 'utf8'));

const chapterTitlesHinglish = {
  1: "Islam Qubool Karne Aur Muahidaat Me Jaiz Sharaait Ka Bayan",
  2: "Gaafe Lage Hue (Pewasta) Khajoor Ke Darakhton Ki Farokht Me Shart",
  3: "Khareed o Farokht Ki Sharaait Ka Bayan",
  4: "Bikau Janwar Par Ek Khaas Manzil Tak Sawari Ki Shart Lagana Jaiz Hai",
  5: "Muzara'at (Kheti Badi) Ke Muahidon Me Sharaait",
  6: "Haq-e-Mehar Aur Nikah Ki Sharaait Ka Bayan",
  7: "Kheti Badi Me Hissa-daari Ki Sharaait",
  8: "Nikah Me Ghair-Shar'i Sharaait Lagana Jaiz Nahi",
  9: "Shar'i Hudood Me Ghair-Qanooni Sulah Ya Shart Baatil Hai",
  10: "Mukatabat (Azaadi Ke Muahide) Me Jaiz Sharaait",
  11: "Talaaq Aur Shadi Ke Silsile Me Mamnoo Sharaait",
  12: "Logon Ke Darmiyan Zabani Sharaait Ka Hukm",
  13: "Wala' (Wirasat) Ke Silsile Me Shart Lagana",
  14: "Jab Zameen Ka Maalik Ye Shart Lagaye Ke Jab Chahe Muahida Khatam Kar De",
  15: "Jihad Aur Sulah Ke Muahidon Ki Sharaait Ka Bayan",
  16: "Qarz Aur Dain Me Sharaait Ka Bayan",
  17: "Mukatab Ki Wo Shartein Jo Allah Ke Qanoon Ke Khilaf Hon Baatil Hain",
  18: "Kaunsi Sharaait Jaiz Hain Aur Inka Nifaz",
  19: "Waqf Me Sharaait Muqarrar Karne Ka Bayan"
};

const chapterIntrosHinglish = {
  6: "Hazrat Umar (رضي الله عنه) ne farmaya: 'Huqooq sharaait ke sath bandhe hue hain, aur tumhare liye wahi hoga jo tum shart tay karo.' Aur Hazrat Miswar (رضي الله عنه) ne farmaya: Maine Nabi ﷺ ko apne damad (Abu Al-Aas bin Rabi') ka zikr karte aur unki sachhi tareef karte suna: 'Unhone jab bhi mujh se baat ki sach kaha, aur jab bhi mujh se waada kiya use poora kiya.'",
  17: "Hazrat Jabir bin Abdullah (رضي الله عنهما) ne mukatab ke baare me farmaya: 'Unki shartein wahi hain jin par wo aapas me ba-himi razamandi karein.' Hazrat Umar ya Ibn Umar (رضي الله عنهما) ne farmaya: 'Har aisi shart jo Allah ke qanoon ke khilaf ho wo baatil hai, chahe koi aisi sau shartein kyu na laga le.'",
  18: "Ibn Seereen ne bayan kiya: Ek shakhs ne sawari kiraye par dene wale se kaha: 'Apne janwar tayyar rakho, agar main falaan din tumhare sath rawana na hua to main tumhe 100 dirham doon ga', magar wo us din rawana na hua. Qazi Shuraih ne faisla diya: 'Jo shakhs bila kisi dabao ke apni khushi se apne upar koi shart lazim kare to use wo poori karni hogi.' Aur Ayyub ne Ibn Seereen se riwayat ki ke ek shakhs ne ghalla becha aur khareedar ne kaha: 'Agar main budh ke din na aaya to sauda mansookh hoga', aur wo us din na aaya to Qazi Shuraih ne khareedar se farmaya: 'Tumne waada-khilafi ki hai' aur uske khilaf faisla diya."
};

const updatedChapters = rawBook.chapters.map(ch => ({
  ...ch,
  titleHinglish: chapterTitlesHinglish[ch.num] || ch.title,
  introHinglish: chapterIntrosHinglish[ch.num] !== undefined ? chapterIntrosHinglish[ch.num] : ch.introHinglish
}));

const hadithsData = [
  {
    id: 1,
    chapterNum: 1,
    narrator: "Riwayat hai: Marwan bin Al-Hakam aur Miswar bin Makhramah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Marwan and al-Miswar bin Makhrama (may Allah be pleased with him):",
    hinglishText: `<p>Jab Suhail bin Amr ne Sulah-e-Hudaybiyyah ke muahide par baat cheet ki:</p>
<ul>
  <li><strong>Suhail bin Amr ne shart lagayi:</strong> "Agar mushrikeen me se koi shakhs musalman ho kar Aapke paas aaye to Aap use hamare paas wapas lauta dein ge."</li>
</ul>
<p>Musalmano ko ye shart sakht nagawaar guzri. Magar jab momin auratein hijrat karke aayin to Allah Ta'ala ne Surah Al-Mumtahanah nazil farma kar unhe kuffar ki taraf wapas lautane se mana farma diya.</p>`,
    englishText: `<p>When Suhail bin 'Amr negotiated the Treaty of Hudaibiya:</p>
<ul>
  <li><strong>Suhail bin 'Amr stipulated:</strong> "If anyone from among our people comes to you—even if embracing your faith—you must return him to us."</li>
</ul>
<p>The Muslims felt grieved by this. However, when believing women migrated, Allah revealed Surah Al-Mumtahana prohibiting returning female believers to the disbelievers.</p>`,
    summaryMessage: "Sulah-e-Hudaybiyyah me sharaait ki pabandi ki gayi magar momin aurton ki hifazat ke liye Allah ne khaas istisna nazil farmaya.",
    summaryMessageEnglish: "The terms of Hudaibiya were meticulously honored, with Allah granting divine protection to migrating female believers."
  },
  {
    id: 2,
    chapterNum: 1,
    narrator: "Riwayat hai: Urwah bin Az-Zubair Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated `Urwa from `Aisha (may Allah be pleased with them both):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) farmati hain ke Rasoolullah ﷺ hijrat karke aane wali momin aurton ka imtihan is aayat ke mutabiq liya karte the: 'Aye Nabi! Jab momin auratein aap se is baat par bai'at karne aayein ke wo Allah ke sath kisi ko shareek na thehrayengi...' (Surah Al-Mumtahanah: 12). Jo aurat in sharaait ka iqrar kar leti to Rasoolullah ﷺ zabani farmate:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Maine tum se bai'at le li!" Aur Allah ki qasam, bai'at ke waqt Rasoolullah ﷺ ke dast-e-mubarak ne kabhi kisi ghair-mehram aurat ke haath ko nahi chhua, Aap ﷺ sirf zabani bai'at farmate the.</li>
</ul>`,
    englishText: `<p>'Aisha (رضي الله عنها) stated that Allah's Messenger (ﷺ) used to examine emigrant women in accordance with the verse: "O Prophet! When believing women come to you to pledge allegiance that they will not associate anything with Allah..." (Surah Al-Mumtahana: 12). When any woman accepted these terms, the Prophet (ﷺ) would say to her verbally:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "I have accepted your pledge!" And by Allah, the noble hand of Allah's Messenger (ﷺ) never touched the hand of any non-mahram woman; he accepted their pledge purely through verbal assent.</li>
</ul>`,
    summaryMessage: "Islam me bai'at ke sharaait deeni aqeedah aur paak-damani par mabni hote hain, aur parde ke ahkaam ka kamil ehtiram wajib hai.",
    summaryMessageEnglish: "Pledges of faith rest upon divine moral conditions, with the Prophet ﷺ strictly observing boundaries of non-contact."
  },
  {
    id: 3,
    chapterNum: 1,
    narrator: "Riwayat hai: Hazrat Jareer bin Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Jarir (may Allah be pleased with him):",
    hinglishText: `<p>Maine Rasoolullah ﷺ ke dast-e-mubarak par bai'at ki to Aap ﷺ ne mujh par ye shart aaid farmayi:</p>
<ul>
  <li><strong>Hazrat Jareer farmate hain:</strong> "Rasoolullah ﷺ ne mujh se shart li ke main har musalman ke sath khair-khwahi (bhalayi) karoonga."</li>
</ul>`,
    englishText: `<p>I pledged allegiance to Allah's Messenger (ﷺ), and he stipulated a condition upon me:</p>
<ul>
  <li><strong>Jarir stated:</strong> "Allah's Messenger (ﷺ) stipulated that I must give sincere goodwill (counsel) to every Muslim."</li>
</ul>`,
    summaryMessage: "Har musalman ke sath khair-khwahi aur bhalayi karna imaan aur bai'at ki ahem tareen shart hai.",
    summaryMessageEnglish: "Exercising sincere benevolence and goodwill towards every believer is a core condition of genuine faith."
  },
  {
    id: 4,
    chapterNum: 1,
    narrator: "Riwayat hai: Hazrat Jabir bin Abdullah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Jabir bin `Abdullah (may Allah be pleased with him):",
    hinglishText: `<p>Maine Rasoolullah ﷺ se teen buniyaadi baton par bai'at ki:</p>
<ul>
  <li><strong>Hazrat Jabir farmate hain:</strong> "Maine Rasoolullah ﷺ se namaz qayam karne, zakat ada karne aur har musalman ki khair-khwahi karne par bai'at ki."</li>
</ul>`,
    englishText: `<p>I gave the pledge of allegiance to Allah's Messenger (ﷺ) upon three primary duties:</p>
<ul>
  <li><strong>Jabir stated:</strong> "I pledged allegiance to Allah's Messenger (ﷺ) to establish prayer perfectly, to pay the Zakat, and to offer sincere goodwill to every Muslim."</li>
</ul>`,
    summaryMessage: "Ibadat ke sath sath musalmano ki khair-khwahi karna deen-e-Islam ke arkan me shamil hai.",
    summaryMessageEnglish: "Devotion to Allah and sincere communal welfare are inseparable foundations of Islamic allegiance."
  },
  {
    id: 5,
    chapterNum: 2,
    narrator: "Riwayat hai: Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne khajoor ke darakhton ki farokht ke mutalliq farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Jis shakhs ne aise khajoor ke darakht beche jinme gaafe lag chuke the (yani pewand-kari ho chuki thi), to unka phal bechne wale ka hoga, siwaye iske ke khareedar shart lagaye (ke phal bhi saude me shaamil hoga)."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) established the commercial ruling regarding pollinated date-palms:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Whoever sells date-palms after they have been pollinated, their fruit belongs to the seller, unless the buyer stipulates the condition that the fruit belongs to him."</li>
</ul>`,
    summaryMessage: "Tijarat me sharaait ki pabandi aur wazeh faisla hona chahiye taake aapas me jhagda paida na ho.",
    summaryMessageEnglish: "Commercial contracts follow established legal norms unless clear contractual stipulations modify ownership."
  },
  {
    id: 6,
    chapterNum: 3,
    narrator: "Riwayat hai: Urwah bin Az-Zubair Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated `Urwa from `Aisha (may Allah be pleased with them both):",
    hinglishText: `<p>Bareera Hazrat Aisha ke paas apni mukatabat me madad lene aayin. Hazrat Aisha ne farmaya ke agar tumhare maalik chahein to main poori raqam ada karke tumhe azaad kar doon aur tumhara wala' mera ho. Maalik ne inkar kiya aur kaha ke wala' hamara hi rahega. Rasoolullah ﷺ ne khutba dete hue farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Logon ka kya haal hai ke wo aisi shartein lagate hain jo Allah ki Kitaab me nahi hain? Jo shart Allah ki Kitaab me na ho wo baatil hai chahe sau shartein hon! Allah ka faisla hi barhaq hai aur Allah ki shart hi sab se mazboot hai, aur wala' usi ka haq hai jo azaad kare."</li>
</ul>`,
    englishText: `<p>Barira came seeking assistance from 'Aisha for her emancipation. 'Aisha offered to pay her entire price in a lump sum provided the Wala' belonged to her, but her masters insisted on retaining the Wala'. The Prophet (ﷺ) mounted the pulpit and proclaimed:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "What is the matter with people who stipulate conditions not found in the Book of Allah? Any condition not in Allah's Book is invalid, even if there are a hundred conditions! Allah's verdict is more rightful and His condition is firmer, and the Wala' belongs strictly to the liberator."</li>
</ul>`,
    summaryMessage: "Muahidaat me koi aisi shart lagana jaiz nahi jo shariat-e-ilaahiya ke khilaf ho; aisi shart qanoonan baatil hoti hai.",
    summaryMessageEnglish: "Any contractual condition violating divine law is null and void, regardless of mutual agreement."
  },
  {
    id: 7,
    chapterNum: 4,
    narrator: "Riwayat hai: Hazrat Jabir bin Abdullah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Jabir (may Allah be pleased with him):",
    hinglishText: `<p>Main ek thake hue sust oont par sawar tha. Nabi Kareem ﷺ mere paas se guzre, unhone oont ko lakdi se mara aur barkat ki dua farmayi to wo tezi se chalne laga. Phir Aap ﷺ ne farmaya: 'Ise mere haath bech do.' Maine arz kiya ke ye aap hi ka hai. Aap ﷺ ne farmaya: 'Nahi, bech do.' Maine ek ooqiya chandi ke badle use becha aur ye shart lagayi:</p>
<ul>
  <li><strong>Hazrat Jabir farmate hain:</strong> "Maine Nabi Kareem ﷺ se shart lagayi ke main Madinah pohnchne tak is par sawari karoon ga." Nabi ﷺ ne is shart ko qubool farmaya. Jab hum Madinah pohnche to Aap ﷺ ne mujhe oont ki poori qeemat di aur oont bhi tohfe me wapas de diya!</li>
</ul>`,
    englishText: `<p>I was riding an exhausted camel when the Prophet (ﷺ) passed by, tapped it with his stick, and prayed for blessings upon it, causing it to surge ahead swiftly. He then asked: "Sell it to me." I said it was his already, but he insisted on buying it. I agreed for an Uqiya of silver, stipulating a condition:</p>
<ul>
  <li><strong>Jabir stated:</strong> "I stipulated the condition to ride it until I reached Medina." The Prophet (ﷺ) accepted the condition. When we arrived in Medina, he paid me the full price and gifted the camel back to me!</li>
</ul>`,
    summaryMessage: "Sauda bechte waqt kisi manzil tak us se faida uthane ya sawari karne ki shart lagana shar'an bilkul jaiz hai.",
    summaryMessageEnglish: "It is fully lawful for a seller to stipulate temporary usage or transportation upon sold property until an agreed destination."
  },
  {
    id: 8,
    chapterNum: 5,
    narrator: "Riwayat hai: Hazrat Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Ansar ne Nabi Kareem ﷺ ki khidmat me arz kiya ke hamare khajoor ke baghaat hamare aur hamare Muhajir bhaiyon ke darmiyan aadhe aadhe taqseem farma dein. Nabi ﷺ ne farmaya: 'Nahi.' Phir Ansar ne shart pesh ki:</p>
<ul>
  <li><strong>Ansar ne arz kiya:</strong> "To aap hamari zameeno me kheti aur mehnat ka kaam karein, aur hum aapas me phalon ko barabar baant lein ge."</li>
  <li><strong>Muhajireen ne arz kiya:</strong> "Humne sun liya aur itaat ki!"</li>
</ul>`,
    englishText: `<p>The Ansar approached the Prophet (ﷺ) offering: "Divide our date-palm groves equally between us and our Emigrant brothers." The Prophet (ﷺ) replied: "No." The Ansar then proposed a partnership:</p>
<ul>
  <li><strong>The Ansar said:</strong> "Then share the labor of tending the orchards with us, and we will divide the yield equally between us."</li>
  <li><strong>The Emigrants replied:</strong> "We hear and we obey!"</li>
</ul>`,
    summaryMessage: "Muzara'at aur mehnat me hissa-daari karke paidawaar aapas me baantna jaiz aur kamil bhaichare ki misaal hai.",
    summaryMessageEnglish: "Agricultural partnerships based on shared labor and harvest division are lawful and foster communal solidarity."
  },
  {
    id: 9,
    chapterNum: 5,
    narrator: "Riwayat hai: Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne Khaybar ki zameen wahan ke yahoodiyon ko is shart par di:</p>
<ul>
  <li><strong>Hazrat Ibn Umar farmate hain:</strong> "Rasoolullah ﷺ ne Khaybar ki zameen yahood ko is shart par sonpi ke wo wahan mehnat aur kheti karein ge aur wahan ke phal aur fasal ka aadha hissa unhe milega."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) leased the land of Khaybar to its Jewish inhabitants upon an agreed condition:</p>
<ul>
  <li><strong>Ibn 'Umar stated:</strong> "Allah's Messenger (ﷺ) entrusted the lands of Khaybar to the Jews on condition that they work and cultivate it, receiving half of whatever crops or fruit it produced."</li>
</ul>`,
    summaryMessage: "Zameen ko aadhi ya muqarrar paidawaar par mehnat-kash ko kheti ke liye dena jaiz aur sunnat se sabit hai.",
    summaryMessageEnglish: "Crop-sharing agreements allocating a set proportion of produce for labor are firmly established in Sunnah."
  },
  {
    id: 10,
    chapterNum: 6,
    narrator: "Riwayat hai: Hazrat Uqbah bin Aamir (رضي الله عنه) se:",
    narratorEnglish: "Narrated `Uqba bin `Amir (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne sharaait ki pabandi ke mutalliq farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Sab se zyada haq-daar shartein jinhe poora kiya jana lazim hai wo hain jinke zariye tumne sharamgaho (nikah o azdawaji zindagi) ko halal kiya hai!"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) emphasized the sanctity of marital stipulations:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "The most deserving of conditions to be strictly fulfilled are those by which you have made marital intimacy lawful!"</li>
</ul>`,
    summaryMessage: "Nikah aur haq-mehar ke waqt tay ki gayi jaiz sharton ko poora karna sab se zyada zaroori aur wajib hai.",
    summaryMessageEnglish: "Conditions agreed upon during marriage contracts possess the highest legal priority for fulfillment."
  },
  {
    id: 11,
    chapterNum: 6,
    narrator: "Riwayat hai: Hazrat Uqbah bin Aamir (رضي الله عنه) se:",
    narratorEnglish: "Narrated `Uqba (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem ﷺ ne ailan farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Wo shartein jinke zariye tum aurton ko halal karte ho, unka poora karna sabhi sharton se zyada wajib hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) declared:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "The conditions by which you make women lawful unto yourselves are the most rightful to be fulfilled."</li>
</ul>`,
    summaryMessage: "Azdawaji muahide ki paasdari karna imaan ka taqaza aur mard par qanuni farz hai.",
    summaryMessageEnglish: "Honoring spousal agreements reflects Islamic integrity and represents an inescapable legal obligation."
  },
  {
    id: 12,
    chapterNum: 8,
    narrator: "Riwayat hai: Hazrat Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem ﷺ ne mamnoo tijarat aur ghair-shar'i sharton se mana farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Koi shehri kisi dehati ka maal na beche, aur na tum 'Najsh' (qaymat badhane ke liye jhooti boli lagana) karo, aur koi shakhs apne bhai ke saude par sauda na kare, aur koi aurat apni musalman behen ki talaaq ka mutaliba na kare taake uska pyala apne liye ulat le (yani uski rozi cheen le)!"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) prohibited deceptive commerce and unjust marital demands:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "No city-dweller should act as an agent to sell for a Bedouin. Do not practice Najsh (bidding up prices falsely), let no one outbid his brother's pending transaction, and let no woman demand the divorce of her sister to overturn her vessel (usurping her livelihood)!"</li>
</ul>`,
    summaryMessage: "Shadi ke waqt doosri biwi ko talaaq dilwane ki shart lagana ya kisi ka ghar ujadhna shariat me sakht haraam hai.",
    summaryMessageEnglish: "Demanding the divorce of a co-wife as a marriage condition is strictly forbidden in Islamic law."
  },
  {
    id: 13,
    chapterNum: 9,
    narrator: "Riwayat hai: Hazrat Abu Hurairah aur Zaid bin Khalid (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abu Huraira and Zaid bin Khalid Al-Juhani (may Allah be pleased with him):",
    hinglishText: `<p>Ek dehati ne hazir ho kar arz kiya ke mere bete ne mazdoori ke dauran zina kiya, to maine sau bakriyan aur ek baandi de kar sulah kar li. Nabi Kareem ﷺ ne farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Laundi aur bakriyan tumhe wapas lautayi jayengi (kyunki hudood me aisi sulah baatil hai), aur tumhare bete par sau kode aur ek saal ki jila-watni hai, aur aurat par sangsari hai agar wo iqrar kare."</li>
</ul>`,
    englishText: `<p>A Bedouin appealed to the Prophet (ﷺ) stating that his son committed adultery while working as a laborer, so he paid one hundred sheep and a maidservant as ransom. The Prophet (ﷺ) declared:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "The sheep and maidservant shall be returned to you (for unlawful compromise in legal limits is void); your son shall receive one hundred lashes and one year of exile, and the woman shall be stoned if she confesses."</li>
</ul>`,
    summaryMessage: "Shar'i sazaon aur hudood me kisi qisam ki maali sulah ya rishwat manzoor nahi hoti.",
    summaryMessageEnglish: "Divine penal codes cannot be commuted or compromised through monetary settlements."
  },
  {
    id: 14,
    chapterNum: 10,
    narrator: "Riwayat hai: Aiman Al-Makki Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aiman Al-Makki from `Aisha (may Allah be pleased with them both):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) ne farmaya ke Bareera unke paas aayi to unhone use khareed kar azaad karna chaha. Bareera ke maalik ne shart rakhi ke wala' unhi ka hoga. Nabi Kareem ﷺ ne farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Tum use khareed kar azaad kar do, kyunki wala' usi ka haq hai jo azaad kare."</li>
</ul>`,
    englishText: `<p>'Aisha (رضي الله عنها) stated that Barira approached her for help, so she intended to buy and free her, but her masters stipulated that the Wala' remain theirs. The Prophet (ﷺ) ruled:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Buy her and manumit her, for the Wala' belongs exclusively to the liberator."</li>
</ul>`,
    summaryMessage: "Mukatabat me ghair-shar'i shart baa'is-e-rukawat nahi banti aur azaadi ka shar'i nateeja barhaq hota hai.",
    summaryMessageEnglish: "Unlawful conditions imposed by former masters cannot obstruct genuine emancipation and its legal rights."
  },
  {
    id: 15,
    chapterNum: 11,
    narrator: "Riwayat hai: Hazrat Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne bazaar aane wale kaafilon se aage ja kar milne se aur aurat ke kisi doosri aurat ki talaaq ki shart lagane se mana farmaya:</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Koi aurat apni behen ki talaaq ki shart na lagaye taake uski jagah khud le le; kyunki uske naseeb me wahi aayega jo Allah ne uske liye muqaddar farmaya hai."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) forbade meeting trading caravans outside the market, and forbade a woman stipulating the divorce of another:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Let no woman stipulate the divorce of her sister to take her place; for she will only receive what Allah has decreed for her."</li>
</ul>`,
    summaryMessage: "Kisi ka ghar barbad karke apna ghar basane ki shart lagana shariat me sakht mana hai.",
    summaryMessageEnglish: "Stipulating the divorce of another woman to secure personal advantage is strictly forbidden."
  },
  {
    id: 16,
    chapterNum: 12,
    narrator: "Riwayat hai: Hazrat Ubayy bin Ka'b (رضي الله عنه) se:",
    narratorEnglish: "Narrated Ubai bin Ka`b (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne Hazrat Moosa aur Khidr (عليهما السلام) ka qissa bayan karte hue farmaya ke Khidr ne shart lagayi thi ke kisi cheez ke mutalliq sawal na karna jab tak wo khud na batayein. Teesri martaba jab Moosa (عليه السلام) ne deewar seedhi karne par sawal kiya to Moosa ne khud shart lagayi:</p>
<ul>
  <li><strong>Hazrat Moosa (عليه السلام) ne farmaya:</strong> "Agar main iske baad aap se kisi cheez ke baare me poochoan to aap mujhe apne sath na rakhiyega, aap meri taraf se uzr ki intiha tak pohnch chuke hain!" (Surah Al-Kahf: 76).</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) recounted the narrative of Moses and Al-Khidr, noting the initial condition not to question until explained. Upon the third occasion regarding repairing the wall, Moses himself declared:</p>
<ul>
  <li><strong>Moses (peace be upon him) said:</strong> "If I ask you concerning anything after this, then keep company with me no longer; you have received from me a conclusive excuse!" (Surah Al-Kahf: 76).</li>
</ul>`,
    summaryMessage: "Insaan jab khud apne upar koi jaiz shart lazim kar le to use poora karna farz ho jata hai.",
    summaryMessageEnglish: "When a person voluntarily commits to a rightful condition, honoring it becomes morally binding."
  },
  {
    id: 17,
    chapterNum: 13,
    narrator: "Riwayat hai: Urwah bin Az-Zubair Hazrat Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated `Urwa from `Aisha (may Allah be pleased with them both):",
    hinglishText: `<p>Bareera ne Hazrat Aisha se arz kiya ke mere maalik ne nau saal me har saal ek ooqiya par mukatabat ki hai. Hazrat Aisha ne farmaya ke agar wo chahein to main poori raqam gin kar de deti hoon aur wala' mera hoga. Maalik ne kaha ke wala' hamara hi rahega. Rasoolullah ﷺ ne mimbar par tashreef la kar farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Wala' usi ka hai jo azaad kare, chahe wo sau shartein lagayein!"</li>
</ul>`,
    englishText: `<p>Barira told 'Aisha that her masters contracted her emancipation for nine Uqiyas over nine years. 'Aisha offered full immediate payment if the Wala' belonged to her. The masters insisted on keeping the Wala'. The Prophet (ﷺ) proclaimed from the pulpit:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "The Wala' belongs exclusively to the one who frees, even if they lay down a hundred conditions!"</li>
</ul>`,
    summaryMessage: "Bhalayi karne wale ka haq kisi baatil shart se zaya nahi ho sakta.",
    summaryMessageEnglish: "The legal privileges of a benefactor cannot be undermined by contradictory stipulations."
  },
  {
    id: 18,
    chapterNum: 14,
    narrator: "Riwayat hai: Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with him):",
    hinglishText: `<p>Jab Khaybar ke yahoodiyon ne Hazrat Abdullah bin Umar ke hath aur pair todh diye (unpar hamla kiya), to Hazrat Umar (رضي الله عنه) ne khutba dete hue ailan farmaya ke Rasoolullah ﷺ ne yahood-e-Khaybar se muahida karte waqt shart lagayi thi:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya tha:</strong> "Hum tumhe is zameen par us waqt tak thehrayenge jab tak Allah tumhe yahan thehrane ki ijazat de (yani jab chahein tumhe nikaal dein)." Aur ab unhone dushmani aur fasad kiya hai, lihaza unhe jila-watan kiya jata hai.</li>
</ul>`,
    englishText: `<p>When the Jews of Khaybar assaulted 'Abdullah bin 'Umar fracturing his limbs, 'Umar stood up delivering a sermon, recalling the Prophet's original condition:</p>
<ul>
  <li><strong>The Prophet (ﷺ) had stipulated:</strong> "We allow you to remain upon this land as long as Allah permits you to remain (retaining the right of eviction whenever deemed necessary)." Since they committed treason, 'Umar expelled them to Syria.</li>
</ul>`,
    summaryMessage: "Muahidon me sharaait ki hifazat aur mulki aman ko nuqsan pohnchane par muahida mansookh karna hakim-e-waqt ka ikhtiyar hai.",
    summaryMessageEnglish: "Breaching treaty conditions and endangering public security justifies the termination of residency covenants."
  },
  {
    id: 19,
    chapterNum: 15,
    narrator: "Riwayat hai: Miswar bin Makhramah aur Marwan bin Al-Hakam (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Al-Miswar bin Makhrama and Marwan (may Allah be pleased with them both):",
    hinglishText: `<p>Sulah-e-Hudaybiyyah ke tareekhi waqie me jab Suhail bin Amr ne Quraish ki taraf se shart rakhi ke agar koi musalman ho kar aayega to Aap use wapas karenge, to Sahaba par ye baat shadeed guzri. Nabi Kareem ﷺ ne is shart ko qubool farmaya. Itne me Abu Jandal zanjeeron me jakde hue ladkhadate hue musalmano ke khemay me pohnche. Suhail ne kaha: 'Aye Muhammad! Hamare muahide ki pehli shart yehi hai ke aap ise wapas karein!'</p>
<ul>
  <li><strong>Nabi Kareem ﷺ ne farmaya:</strong> "Aye Abu Jandal! Sabr karo aur sawab ki umeed rakho, Allah zaroor tumhare liye aur tumhare kamzor sathiyon ke liye kushadgi aur nijaat ka rasta nikaalega; humne unse muahida kar liya hai aur hum ehad-shikani nahi kar sakte!"</li>
</ul>`,
    englishText: `<p>During the historic Treaty of Hudaibiya, Suhail bin 'Amr insisted on behalf of Quraysh that any man coming to the Prophet (ﷺ) must be returned. While negotiating, Abu Jandal arrived shackled in chains, having escaped Mecca. Suhail struck him and insisted on immediate extradition. The Prophet (ﷺ) consoled him:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "O Abu Jandal! Be patient and seek Allah's reward, for Allah will surely grant you and the oppressed believers relief and a way out; we have concluded a pact with these people, and we cannot commit betrayal!"</li>
</ul>`,
    summaryMessage: "Muahidon aur sharaait ki pabandi karna Islam ka azeem tareen tareeqa hai, aur sabr karne walon ko Allah azeem fatah ataa farmata hai.",
    summaryMessageEnglish: "Honoring solemn diplomatic treaties without breach embodies supreme Islamic integrity, leading to ultimate victory."
  },
  {
    id: 20,
    chapterNum: 15,
    narrator: "Riwayat hai: Imam Ibn Shihab Az-Zuhri Urwah bin Az-Zubair (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Az-Zuhri from `Urwa (may Allah be pleased with them both):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) ne bataya ke Rasoolullah ﷺ hijrat karke aane wali aurton ka imtihan aayat-e-imtihan ke zariye liya karte the.</p>
<ul>
  <li><strong>Hazrat Ibn Abbas ne farmaya:</strong> "Jab aurat hijrat karke aati to use qasam di jaati ke wo shohar ki narazgi ya dunyawe lalach ki wajah se nahi balke sirf Allah aur Uske Rasool ki muhabbat me aayi hai; jab wo ye qasam kha leti to Aap ﷺ unhe wapas nahi farmate the."</li>
</ul>`,
    englishText: `<p>'Aisha related that Allah's Messenger (ﷺ) used to examine emigrating women according to the Quranic verse.</p>
<ul>
  <li><strong>Ibn 'Abbas stated:</strong> "When an emigrant woman arrived, she was made to swear that she had migrated solely out of devotion to Allah and His Messenger, not out of spousal dispute or worldly gain; upon swearing, she was never returned."</li>
</ul>`,
    summaryMessage: "Iman ki aazmaish aur sharaait ki tehqeeq karke momin khawateen ko dushmano ke shar se bachana farz hai.",
    summaryMessageEnglish: "Verifying religious sincerity ensures that vulnerable believing women are shielded from hostile oppression."
  },
  {
    id: 21,
    chapterNum: 16,
    narrator: "Riwayat hai: Hazrat Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne Bani Israel ke ek shakhs ka waqia bayan farmaya jisne doosre shakhs se ek hazaar ashrafi (dinar) qarz maangi. Qarz dene wale ne kaha: 'Gawah lao.' Usne kaha: 'Kafalat ke liye Allah kafi hai.' Usne kaha: 'Zamin (guarantor) lao.' Usne kaha: 'Zamin ke liye Allah kafi hai.' Qarz dene wale ne kaha: 'Tumne sach kaha' aur ek muqarrar muddat ke liye qarz de diya. Jab muddat poori hui to darya paar karne ke liye koi kashti na mili. Us shakhs ne ek lakdi ka latha liya, use andar se khokhla kiya, usme ek hazaar dinar aur ek khat rakha aur darya me baha diya aur dua ki: 'Aye Allah! Tu janta hai ke maine Tujhe gawah aur zamin banaya tha, ise uske paas pohncha de!'</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Qarz dene wala sahil par lakdi talash karne aaya to wahi latha paaya. Ghar le ja kar cheerha to usme se ashrafiyan aur khat nikla! Phir qarz lene wala kashti pakad kar khud bhi hazir hua to qarz dene wale ne farmaya: 'Allah ne tumhari taraf se wo raqam mujhe pohncha di thi jo tumne lakdi me bheji thi!'"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) narrated the story of an Israelite who asked to borrow one thousand dinars. The lender asked for witnesses and a guarantor, and the borrower replied: "Allah suffices as Witness and Allah suffices as Guarantor." The lender agreed. When the due date arrived, the borrower found no boat to cross the sea. He hollowed out a log of wood, enclosed the one thousand dinars with a letter, and cast it into the sea praying: "O Allah! You know that I took You as Witness and Guarantor; deliver it to him!"</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "The lender went out to the seashore seeking firewood and picked up that very log. Upon splitting it at home, he discovered the money and letter! Later, when the borrower arrived with another thousand dinars, the lender said: 'Allah has already discharged on your behalf what you sent in the wood!'"</li>
</ul>`,
    summaryMessage: "Allah par kamil bharosa aur qarz ki sharaait ko har haal me poora karne ki azeem barakat aur qudrat-e-ilaahi ka namoona.",
    summaryMessageEnglish: "Profound reliance upon Allah and unyielding integrity in honoring loan conditions commands miraculous divine assistance."
  },
  {
    id: 22,
    chapterNum: 17,
    narrator: "Riwayat hai: Amrah bint Abdur-Rahman Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated `Amra from `Aisha (may Allah be pleased with them both):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) farmati hain ke Bareera aayin to maine kaha ke agar tumhare ahl chahein to main poori raqam unhe de kar tumhe azaad kar doongi aur tumhara wala' mera hoga. Bareera ne apne maalik se zikr kiya to unhone inkar kiya aur kaha ke wala' hamara hi rahega. Rasoolullah ﷺ ne farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Tum use khareed kar azaad kar do, kyunki wala' to azaad karne wale hi ka haq hai."</li>
</ul>`,
    englishText: `<p>'Aisha (رضي الله عنها) stated that Barira sought her help, and 'Aisha offered full emancipation payment on condition that Wala' belong to her. Barira's masters refused, claiming the Wala'. The Prophet (ﷺ) instructed:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Buy and manumit her, for the Wala' belongs strictly to the liberator."</li>
</ul>`,
    summaryMessage: "Shar'i qawaneen ke muqable me insani sharaait be-asar hoti hain.",
    summaryMessageEnglish: "Divine legal statutes override contradictory human stipulations."
  },
  {
    id: 23,
    chapterNum: 18,
    narrator: "Riwayat hai: Hazrat Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah ﷺ ne Asma-e-Husna (Allah ke mubarak naamon) ke mutalliq farmaya:</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Beshak Allah Ta'ala ke nannawaye (99) naam hain, yani ek kam sau. Jo shakhs inka ahsa karega (yani in par iman layega, inhe yaad karega aur inke taqazon ke mutabiq amal karega) wo zaroor Jannat me dakhil hoga!"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) announced regarding the Divine Names:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Indeed, Allah has ninety-nine Names—one hundred minus one—whoever enumerates and preserves them (in faith, remembrance, and practice) will surely enter Paradise!"</li>
</ul>`,
    summaryMessage: "Allah ke 99 mubarak naamon ki marifat aur unpar iman lana azeem sa'adat aur Jannat me dakhile ka zariya hai.",
    summaryMessageEnglish: "Knowing, believing, and living by the ninety-nine sublime Names of Allah leads directly to eternal Paradise."
  },
  {
    id: 24,
    chapterNum: 19,
    narrator: "Riwayat hai: Hazrat Abdullah bin Umar (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Umar bin Al-Khattab (رضي الله عنه) ko Khaybar me ek qeemti zameen (Thamgh) mili. Wo Nabi Kareem ﷺ ki khidmat me mashware ke liye hazir hue aur arz kiya: 'Ya Rasoolullah! Mujhe Khaybar me aisi umdah zameen mili hai jaisi mujhe kabhi na mili thi, to aap mujhe iske mutalliq kya hukm farmate hain?'</p>
<ul>
  <li><strong>Rasoolullah ﷺ ne farmaya:</strong> "Agar tum chaho to iski asal zameen ko rok lo (waqf kar do) aur iske phalon aur paidawaar ko sadqa kar do."</li>
</ul>
<p>Chunanche Hazrat Umar ne use is shart ke sath waqf kiya ke ye zameen na bechi jayegi, na hiba ki jayegi aur na wirasat me taqseem hogi; balke iski aamdani ghareebon, rishtedaron, gulaamo ki azaadi, Allah ki raah me aur musafiron par kharch hogi; aur iske mutawalli ke liye jaiz hoga ke wo isme se dastoor ke mutabiq khaye ya apne dost ko khilaye bila zakhira kiye.</p>`,
    englishText: `<p>'Umar bin Al-Khattab acquired a prime parcel of land in Khaybar (Thamgh) and consulted the Prophet (ﷺ) saying: "O Messenger of Allah! I have obtained land in Khaybar superior to any property I ever possessed; what do you instruct me concerning it?"</p>
<ul>
  <li><strong>The Prophet (ﷺ) advised:</strong> "If you wish, dedicate its corpus as an inalienable endowment (Waqf) and give its produce in charity."</li>
</ul>
<p>So 'Umar endowed it under the irrevocable conditions that the land shall neither be sold, nor gifted, nor inherited; its revenue dedicated to the poor, relatives, freeing slaves, the cause of Allah, and stranded travelers; with the trustee permitted to consume reasonably from it or feed a companion without accumulating wealth.</p>`,
    summaryMessage: "Islami waqf me waqif (waqf karne wale) ki shar'i sharton ka ehtiram lazim hota hai aur ye sadaqah-e-jariya ka azeem zariya hai.",
    summaryMessageEnglish: "Endowing inalienable religious trusts (Waqf) with benevolent stipulations provides perpetual charity across generations."
  }
];

const updatedHadiths = hadithsData.map((d, idx) => {
  const orig = rawBook.hadiths[idx] || {};
  return {
    ...orig,
    id: d.id,
    globalNum: orig.globalNum || orig.id,
    chapterNum: d.chapterNum,
    narrator: d.narrator,
    narratorEnglish: d.narratorEnglish,
    arabicText: orig.arabicText,
    hinglishText: d.hinglishText,
    englishText: d.englishText,
    summaryMessage: d.summaryMessage,
    summaryMessageEnglish: d.summaryMessageEnglish,
    reference: orig.reference || { book: 54, hadith: d.id },
    inBookRef: orig.inBookRef || { book: 54, hadith: d.id }
  };
});

const updatedBook = {
  ...rawBook,
  title: "Conditions (Ash-Shurut)",
  arabicTitle: "كتاب الشروط",
  nameHinglish: "Sharaait (Muahidaat Aur Lain-Dain Ki Sharton Ka Bayan)",
  chapters: updatedChapters,
  hadiths: updatedHadiths
};

fs.writeFileSync('data/bukhari/book-54.json', JSON.stringify(updatedBook, null, 2), 'utf8');

// Also update index.json for Book 54
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const b54Idx = indexData.findIndex(b => b.num === 54);
if (b54Idx !== -1) {
  indexData[b54Idx] = {
    ...indexData[b54Idx],
    title: "Conditions (Ash-Shurut)",
    arabicTitle: "كتاب الشروط",
    nameHinglish: "Sharaait (Muahidaat Aur Lain-Dain Ki Sharton Ka Bayan)"
  };
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
}

console.log(`Book 54 built successfully! Chapters: ${updatedChapters.length}, Hadiths: ${updatedHadiths.length}`);
