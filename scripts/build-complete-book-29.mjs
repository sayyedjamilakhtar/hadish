// scripts/build-complete-book-29.mjs
// Book 29: Virtues of Madinah (Fada'il al-Madinah / كتاب فضائل المدينة)

import fs from 'fs';

export const book29Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Madina-tul-Munawwarah ko Haram aur aman ka gehwara qaraar dete hue irshad farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Madina fulaan maqam se fulaan maqam tak Haram hai; iske darakht na kaate jayein, aur na isme koi nayi bid'at ijaad ki jaye aur na kisi bid'ati (fasadi) ko panaah di jaye. Jis shakhs ne Madina mein koi bid'at ijaad ki ya kisi bid'ati ko panaah di, us par Allah ki, Farishton ki aur tamaam insaanon ki phitkaar (la'nat) hai; Allah uski na koi farz ibadat qubool farmayega aur na koi nafl!"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported that the Messenger of Allah (ﷺ) consecrated Medina as a sacred sanctuary:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Medina is a sanctuary from such-and-such boundary to such-and-such. Its trees shall not be cut down, and no religious innovation (Bid'ah) shall be introduced therein nor any innovator harbored. Whoever innovates an evil heresy or shelters an innovator within it, upon him is the curse of Allah, the angels, and all mankind; Allah will accept from him neither obligatory worship nor voluntary devotions!"</li>
</ul>`,
    summaryMessage: 'Madina Munawwarah ki hurmat azeem tareen hai; wahan deen mein bid’at ijaad karna ya dushmano ko panaah dena la\'nat ka sabab hai.',
    summaryMessageEnglish: 'Medina holds inviolable sanctity; introducing religious innovations or sheltering transgressors within its borders incurs severe divine condemnation.'
  },
  {
    id: 2,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Masjid-e-Nabawi ki tameer ke waqt Banu Najjar ki zameen ka waqiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Ae Banu Najjar! Apne is baagh ki qeemat mujhse tay kar lo."</li>
  <li><strong>Banu Najjar ne arz kiya:</strong> "Nahi, Wallah! Hum iski qeemat sirf aur sirf Allah Ta'ala hi se talab karte hain (hum yeh zameen Allah ke raste mein waqf karte hain)!"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) recounted the acquisition of land for the Prophet's Mosque:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "O Banu Najjar! Name to me the price of your orchard."</li>
  <li><strong>The Banu Najjar replied:</strong> "No, by Allah! We demand its compensation from none other than Allah Almighty (we dedicate this land purely for Allah's sake)!"</li>
</ul>`,
    summaryMessage: 'Banu Najjar ka Masjid-e-Nabawi ke liye zameen bila-muawza waqf karna unke azeem khuloos aur eesaar ka misali namoona hai.',
    summaryMessageEnglish: 'Banu Najjar donating their land for the Prophet’s Mosque without worldly payment exemplifies peerless sincerity and selflessness.'
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضI الله عنه) ne Rasoolullah (ﷺ) ka farmaan naqal kiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Maine Madina ke dono siyah patthreeli pahadiyon (Lābatain / Harratain) ke darmiyani hissay ko Haram aur muhtaram thehraya hai."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reported the Prophet's demarcation of Medina's sanctuary:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "I have consecrated as a sanctuary the entire expanse situated between Medina's two black volcanic tracts (Harratain)."</li>
</ul>`,
    summaryMessage: 'Jaise Hazrat Ibrahim ne Makkah ko Haram banaya, waise hi Nabi Kareem (ﷺ) ne Madina ko Haram thehraya.',
    summaryMessageEnglish: 'Just as Abraham sanctified Makkah, the Messenger of Allah divinely consecrated the boundaries of Medina.'
  },
  {
    id: 4,
    narrator: "Riwayat hai: Hazrat Ali bin Abi Talib (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Ali bin Abi Talib (رضي الله عنه):",
    hinglishText: `<p>Hazrat Ali (رضI الله عنه) ne apni talwar ki miyan se Rasoolullah (ﷺ) ka tehreeri sahifa nikal kar bayaan kiya:</p>
<ul>
  <li><strong>Hazrat Ali (رضي الله عنه) ne farmaya:</strong> "Hamare paas Allah ki Kitaab aur is sahifay ke siwa koi alag cheez nahi hai jismein likha hai: Madina 'Ayr' pahaad se lekar 'Thawr' pahaad tak Haram hai; jisne isme koi bid'at nikali ya kisi bid'ati ko panaah di to us par Allah, farishton aur tamam logon ki la'nat hai, uski na farz ibadat qubool hogi na nafl!"</li>
  <li><strong>Aur farmaya:</strong> "Tamam musalmanon ka zimmha (aman) ek barabar hai, unka ek aam shakhs bhi kisi ko panaah de to sab par uska ehtiram laazim hai; aur jo shakhs apne aaba-o-ajdad ya azaad karne wale aaqaaon ko chhod kar doosron ki taraf apni nisbat kare us par bhi Allah ki la'nat hai!"</li>
</ul>`,
    englishText: `<p>Ali bin Abi Talib (رضي الله عنه) drew forth the parchment kept in the scabbard of his sword:</p>
<ul>
  <li><strong>Ali proclaimed:</strong> "We possess nothing beyond the Book of Allah and this document from the Prophet (ﷺ), wherein is recorded: 'Medina is a sanctuary from Mount Ayr to Mount Thawr; whoever introduces an evil heresy or shelters an innovator within it, upon him is the curse of Allah, the angels, and all mankind, and neither obligatory nor voluntary worship will be accepted from him!'."</li>
  <li><strong>He added:</strong> "The covenant of protection granted by any Muslim is unified, extended even by the humblest among them; and whoever falsely attributes his lineage or allegiance to other than his true guardians incurs the curse of Allah!"</li>
</ul>`,
    summaryMessage: 'Madina ki hurmat, musalmanon ke mu\'ahidon ka ehtiram aur nasabi sharafat ki hifazat Islam ke azeem usool hain.',
    summaryMessageEnglish: 'Sanctity of Medina, honoring Muslim covenants of protection, and preserving honest lineage constitute bedrock values.'
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Madina-tul-Munawwarah ki shaan bayaan karte hue farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Mujhe aisi basti ki taraf hijrat karne ka hukm diya gaya jo tamam bastiyon ko fatah karegi (nigal legi); log usey Yathrib kehte hain jabki uska asal naam 'Madinah' hai. Yeh basti bure logon ko is tarah nikaal bahar karti hai jaise bhatti lohay ke mayl-kuchail ko nikaal phenkti hai!"</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reported the Prophet's description of the City of Light:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "I was commanded to migrate to a city that will swallow (conquer and overshadow) all other towns; people call it Yathrib, whereas its true name is Medina. It purges evil people just as a furnace expels the dross of iron!"</li>
</ul>`,
    summaryMessage: 'Madina Munawwarah na-paak aur munafiq logon ko apne andar theharne nahi deta balki bhatti ki tarah paak-saaf karta hai.',
    summaryMessageEnglish: 'Medina continuously purges hypocrisy and malice, refining the community of believers like a fiery furnace.'
  },
  {
    id: 6,
    narrator: "Riwayat hai: Abu Humaid As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Humaid As-Sa'idi (رضي الله عنه):",
    hinglishText: `<p>Ghazwa-e-Tabuk se wapsi par jab Madina-tul-Munawwarah qareeb aaya to Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Yeh 'Tābah' (paakeeza shehar) hai!" Aur jab Uhud pahaad par nazar padi to farmaya: "Yeh Uhud pahaad hai, yeh humse muhabbat karta hai aur hum isse muhabbat karte hain!"</li>
</ul>`,
    englishText: `<p>Abu Humaid As-Sa'idi (رضي الله عنه) reported returning with the Prophet (ﷺ) from Tabuk:</p>
<ul>
  <li><strong>The Prophet (ﷺ) exclaimed as Medina came in view:</strong> "This is Tabah (the wholesome and pure city)!" Sighting Mount Uhud, he declared: "This is Uhud: a mountain that loves us and which we love!"</li>
</ul>`,
    summaryMessage: 'Madina ka mubarak naam \'Tabah\' aur \'Taybah\' hai jiska matlab paakeeza aur khushboodar basti hai; aur Uhud pahaad ahl-e-imaan ka mehboob hai.',
    summaryMessageEnglish: 'The Prophet designated Medina as \'Tabah\', meaning pure and wholesome, expressing mutual love for Mount Uhud.'
  },
  {
    id: 7,
    narrator: "Riwayat hai: Abu Huraira (رضI الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Hazrat Abu Huraira (رضI الله عنه) ne Madina ki hurmat ka azeem ahtiram bayaan kiya:</p>
<ul>
  <li><strong>Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Agar main hiranon ko Madina ke andar ghaas chartay hue dekh leta to bhi unhein kabhi na bhagata, kyunki Rasoolullah (ﷺ) ne irshad farmaya: 'Madina apne dono patthreeli pahadiyon ke darmiyan Haram aur aman ka muqaam hai'."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) exemplified reverence for the sanctuary of Medina:</p>
<ul>
  <li><strong>Abu Huraira stated:</strong> "Even if I saw gazelles grazing inside Medina, I would never startle or chase them, for the Messenger of Allah (ﷺ) decreed: 'Medina is a sanctuary between its two rocky lava tracts'."</li>
</ul>`,
    summaryMessage: 'Madina-tul-Munawwarah ke andar janwaron aur shikar ko chedhna ya bhagana bhi mana hai.',
    summaryMessageEnglish: 'Disturbing wild game or hunting animals within the sacred perimeter of Medina is strictly prohibited.'
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضI الله عنه) ne aakhri zamaane ke baare mein Rasoolullah (ﷺ) ka farmaan suna:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Log Madina ko uski behtareen aur khush-haal tareen haalat ke bawajood chhod kar chale jayenge, aur wahan sirf parinday aur jungli janwar baaqi reh jayenge; aur sabse aakhir mein jin do charwahon par Qayamat aayegi woh Muzainah ke honge jo apni bakriyon ko aawaz dete hue aayenge aur Madina ko weeraan payenge, yahan tak ke Thaniyyat-ul-Wada par pohanchte hi dono chehre ke bal gir padenge!"</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) heard the Prophet (ﷺ) prophesy regarding end-times Medina:</p>
<ul>
  <li><strong>The Prophet (ﷺ) foretold:</strong> "People will abandon Medina despite it being in its most flourishing and prosperous state, leaving it to birds and wild beasts; and the last two people upon whom the Hour will strike will be two shepherds from Muzaynah calling their sheep, finding Medina desolate, until they collapse upon their faces at Thaniyyat-al-Wada!"</li>
</ul>`,
    summaryMessage: 'Qayamat ke qareeb dunya ki weeraani se pehle Madina aabaad tareen hoga, phir dunya ka ikhtitaam hoga.',
    summaryMessageEnglish: 'Before the final apocalyptic collapse, Medina will witness peak prosperity prior to universal desolation.'
  },
  {
    id: 9,
    narrator: "Riwayat hai: Sufyan bin Abi Zuhair (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sufyan bin Abi Zuhair (رضي الله عنه):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne futoohaat ke baad Madina se hijrat karne walon ke baare mein farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Yemen fatah hoga to log apni sawariyon ko tezi se haankte hue apne ahl-o-ayaal ko lekar wahan jayenge, haalaanke Madina unke liye behtar tha agar woh ilm rakhte! Phir Shaam fatah hoga to log khush-haali ke shauq mein wahan bhagenge, haalaanke Madina unke liye behtar tha agar woh jaante! Phir Iraq fatah hoga to log wahan kooch karenge, haalaanke Madina unke liye behtar tha agar woh samajhte!"</li>
</ul>`,
    englishText: `<p>Sufyan bin Abi Zuhair (رضي الله عنه) heard the Prophet (ﷺ) declare:</p>
<ul>
  <li><strong>The Prophet (ﷺ) announced:</strong> "Yemen will be conquered and people will hasten their mounts, urging their families to migrate thither, yet Medina would be far better for them if they only knew! Then Sham will be conquered and people will rush thither seeking ease, yet Medina would be better for them if they only knew! Then Iraq will be conquered and people will flock thither, yet Medina would be better for them if they only understood!"</li>
</ul>`,
    summaryMessage: 'Madina Munawwarah mein qayam rakhna dunya ki tamaam khush-haaliyon aur aasuda bastiyon se be-shumaar guna behtar hai.',
    summaryMessageEnglish: 'Residing steadfastly in Medina surpasses all temporary material comforts found in affluent worldly regions.'
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Imaan ke Madina ki taraf lautne ki azeem peshan-goi:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Beshak imaan simat kar Madina ki taraf is tarah wapas aayega jaise saanp (khatre ke waqt) simat kar apne bil mein wapas daakhil ho jata hai!"</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reported the Prophet's prophecy concerning the refuge of faith:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Verily Faith will recede and retreat back to Medina just as a snake recoils back into its hole when threatened!"</li>
</ul>`,
    summaryMessage: 'Fitnon ke aakhri daur mein Madina Munawwarah hi imaan ka aakhri qila aur markaz hoga.',
    summaryMessageEnglish: 'In times of widespread apocalyptic tribulations, Medina serves as the ultimate stronghold of uncorrupted faith.'
  },
  {
    id: 11,
    narrator: "Riwayat hai: Sa'd bin Abi Waqqas (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Sa'd bin Abi Waqqas (رضي الله عنه):",
    hinglishText: `<p>Madina walon ke khilaf bura irada karne wale ke anjaam par Rasoolullah (ﷺ) ka farmaan:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Jo shakhs bhi ahl-e-Madina ke sath kisi shar ya fareb ka irada karega, Allah usey aag mein (ya paani mein) is tarah pighla dega jaise namak paani mein ghul kar khatam ho jata hai!"</li>
</ul>`,
    englishText: `<p>Sa'd bin Abi Waqqas (رضي الله عنه) heard the Prophet issue a stern warning against plotting harm:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Whoever plots harm or deceit against the people of Medina, Allah will dissolve him in the Fire just as salt dissolves into water!"</li>
</ul>`,
    summaryMessage: 'Madina aur uske bashindon ke khilaf dushmani rakhne wale ko Allah dunya-o-aakhirat mein barbad farma deta hai.',
    summaryMessageEnglish: 'Anyone conspiring against the sacred inhabitants of Medina faces swift divine retribution and destruction.'
  },
  {
    id: 12,
    narrator: "Riwayat hai: Usama bin Zaid (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Usama bin Zaid (رضي الله عنهما):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Madina ke ek unche mehal (Tīm) par chadh kar shafaqat se dekha:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne sahaba se farmaya:</strong> "Kya tum woh dekh rahe ho jo main dekh raha hoon? Beshak main tumhare gharon ke darmiyan fitnon ko is tarah girte dekh raha hoon jaise baarish ke qatray baraste hain!"</li>
</ul>`,
    englishText: `<p>Usama bin Zaid (رضي الله عنهما) documented the Prophet looking down from an elevated structure in Medina:</p>
<ul>
  <li><strong>The Prophet (ﷺ) remarked to his companions:</strong> "Do you see what I see? Verily, I see trials and tribulations raining down amidst your homes as profusely as torrents of rain!"</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) ne ummat ko aane wale daur ke fitnon se aagah farma kar taqwa aur aman ki takeed farmayi.',
    summaryMessageEnglish: 'The Prophet foresaw future political upheavals, urging vigilance, righteousness, and preservation of communal unity.'
  },
  {
    id: 13,
    narrator: "Riwayat hai: Abu Bakrah Nufai' bin Al-Harith (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Bakrah Nufai' bin Al-Harith (رضي الله عنه):",
    hinglishText: `<p>Dajjal ke khauf se Madina ki hifazat par Rasoolullah (ﷺ) ka irshad:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Maseeh Dajjal ka khauf Madina mein dakhil nahi ho sakega; us din Madina ke saat darwaze honge aur har darwaze par do farishte talwarein sonte hifazat kar rahe honge!"</li>
</ul>`,
    englishText: `<p>Abu Bakrah (رضي الله عنه) reported the miraculous protection guarding Medina against the Antichrist:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "The terror of the False Messiah (Ad-Dajjal) shall never penetrate Medina; on that day it will possess seven gates, and upon every gate two angels will stand guard!"</li>
</ul>`,
    summaryMessage: 'Farishtey Madina ke darwazon par pehra dete hain, Dajjal is muqaddas shehar mein hargiz dakhil nahi ho sakega.',
    summaryMessageEnglish: 'Angelic sentinels garrison every mountain pass of Medina, barring the Antichrist from ever entering.'
  },
  {
    id: 14,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Abu Huraira (رضI الله عنه) ne Rasoolullah (ﷺ) ka farmaan naqal kiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Madina ke naakon (raaston) par farishtey mutayyan hain; na isme Ta'oon (waba) dakhil ho sakti hai aur na hi Dajjal isme dakhil ho sakta hai!"</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) documented the divine immunity shielding Medina:</p>
<ul>
  <li><strong>The Messenger of Allah (ﷺ) said:</strong> "There are guardian angels stationed at the entry corridors of Medina; neither plague (Ta'un) nor the Antichrist (Ad-Dajjal) will be able to enter it!"</li>
</ul>`,
    summaryMessage: 'Allah Ta’ala ne Madina ko Ta\'oon aur Dajjal dono ke azeem shar se mehfooz farma diya hai.',
    summaryMessageEnglish: 'Allah has granted Medina perpetual divine immunity against both pestilential plague and the terror of the Antichrist.'
  },
  {
    id: 15,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Dajjal ke aane par Madina ke teen zalzalon ka waqiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Koi shehar aisa nahi jise Dajjal pamaal na kare siwaye Makkah aur Madina ke; in dono ke har raste par farishtey saf-basta hifazat kar rahe honge. Phir Dajjal shoor-posh zameen (Sabkha) par thehrega aur Madina mein teen shadeed zalzalay aayenge, jisse har kafir aur munafiq mard-o-aurat dar kar nikal kar Dajjal se ja milega, aur Madina na-paakon se bilkul saaf ho jayega!"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) described the ultimate cleansing of Medina upon the arrival of Dajjal:</p>
<ul>
  <li><strong>The Prophet (ﷺ) revealed:</strong> "There is no city that the Antichrist will not traverse except Makkah and Medina; upon every mountain pass angels will stand ranked in defense. Dajjal will encamp upon the salt flats outside, and Medina will be shaken with three tremors, causing every disbeliever and hypocrite—man and woman—to flee out toward him, purifying Medina of all corruption!"</li>
</ul>`,
    summaryMessage: 'Madina ke zalzalay munafiqeen ko chhaan kar bahar phenk denge aur shehar mein sirf mukhlis momineen baaqi rahenge.',
    summaryMessageEnglish: 'The tremors of Medina will sift out all hypocrites, leaving the sanctuary populated solely by steadfast believers.'
  },
  {
    id: 16,
    narrator: "Riwayat hai: Abu Sa'eed Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Sa'eed Al-Khudri (رضي الله عنه):",
    hinglishText: `<p>Dajjal ke samnay aane wale Madina ke azeem tareen momin ka waqiya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Dajjal Madina ke qareeb aayega magar usey dakhlay ki ijazat nahi hogi. Us din Madina se behtareen momin nikal kar aayega aur Dajjal ke munh par kahega: 'Main gawahi deta hoon ke tu wahi Dajjal hai jiske baare mein Rasoolullah (ﷺ) ne humein khabar di thi!' Dajjal kahega: 'Agar main isey qatal karke zinda kar doon to kya tum shak karoge?' Log kahenge: 'Nahi'. Chunanche woh usey aaray se do tukday kar dega aur phir zinda karega. Woh momin zinda hokar pukarega: 'Wallah! Ab to mujhe tere Dajjal hone par pehle se bhi zyada yaqeen ho gaya hai!' Dajjal usey dobara qatal karna chahega magar us par koi ikhtiyar nahi pa sakega!"</li>
</ul>`,
    englishText: `<p>Abu Sa'eed Al-Khudri (رضي الله عنه) recorded the heroic encounter between Dajjal and the righteous youth of Medina:</p>
<ul>
  <li><strong>The Prophet (ﷺ) related:</strong> "Dajjal will encamp outside Medina, barred from entry. The best of men will emerge from Medina confronting him: 'I testify that you are the very Dajjal whom the Messenger of Allah (ﷺ) warned us about!' Dajjal will proclaim: 'If I kill him and resurrect him, will you doubt?' The crowds reply: 'No.' He will saw the believer into two halves, then summon him back to life. Standing upright, the believer will shout: 'By Allah! My certainty regarding your falsehood is greater now than ever before!' Dajjal will attempt to strike him again, but Allah will render him powerless over him!"</li>
</ul>`,
    summaryMessage: 'Haqq par qayam rehne wala momin Dajjal ke azeem tareen fitnay ke samnay bhi be-khauf hokar deen ki gawahi dega.',
    summaryMessageEnglish: 'Uncompromising faith empowers the believer to fearlessly confront the supreme deception of the Antichrist.'
  },
  {
    id: 17,
    narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنهما) se:",
    narratorEnglish: "Narrated: Jabir bin Abdullah (رضي الله عنهما):",
    hinglishText: `<p>Ek dehati ne Islam ki ba\'iat ki aur agle din bukhar mein mubtala hokar ba\'iat wapas mangi:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne teen martaba inkaar farmaya aur farmaya:</strong> "Madina lohay ki bhatti ki tarah hai; yeh apne khabees aur bure logon ko jhaad kar nikaal bahar karta hai aur apne paakeeza logon ko chamka kar nikhaar deta hai!"</li>
</ul>`,
    englishText: `<p>Jabir bin Abdullah (رضي الله عنهما) related an incident involving a Bedouin who contracted fever:</p>
<ul>
  <li><strong>The Prophet (ﷺ) refused thrice to revoke his allegiance, declaring:</strong> "Medina is like the blacksmith's furnace; it expels its impure slag and dross, and polishes and refines its purest metal!"</li>
</ul>`,
    summaryMessage: 'Madina Munawwarah ahl-e-sidq-o-safa ka ghar hai, be-sabray aur kamzor azeemat wale wahan qayam nahi kar pate.',
    summaryMessageEnglish: 'Medina nurtures steadfast sincerity, naturally shedding those devoid of patience and devotion.'
  },
  {
    id: 18,
    narrator: "Riwayat hai: Zaid bin Thabit (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Zaid bin Thabit (رضي الله عنه):",
    hinglishText: `<p>Ghazwa-e-Uhud ke mauqay par munafiqeen ke wapas lautne par Rasoolullah (ﷺ) ka farmaan:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Beshak yeh shehar 'Taybah' (paakeeza) hai; yeh gunaahon aur khabeeson ko is tarah jhaad deta hai jaise aag chandi ke mayl ko jhaad kar alag kar deti hai!"</li>
</ul>`,
    englishText: `<p>Zaid bin Thabit (رضي الله عنه) reported the Prophet's verdict when hypocrites defected during Uhud:</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Verily this city is 'Taybah'; it strips away impurities and sins just as fire burns away the tarnish of silver!"</li>
</ul>`,
    summaryMessage: 'Aazmaishon ke waqt sadiq aur munafiq ka farq Madina ki sar-zameen par khul kar samnay aa jata hai.',
    summaryMessageEnglish: 'Crucibles of hardship expose hypocrites, preserving the untarnished spiritual purity of Medina.'
  },
  {
    id: 19,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne Madina-tul-Munawwarah ke liye dohri barkat ki dua farmayi:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne dua farmayi:</strong> "Allahumma-j'al bil-Madinati di'fai ma ja'alta bi-Makkata minal barakah (Ae Allah! Jitni barkatein Tune Makkah ko ata farmayin, usse do guna (double) barkatein Madina ko ata farma!)."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) recorded the Prophet's profound supplication for Medina:</p>
<ul>
  <li><strong>The Prophet (ﷺ) invoked:</strong> "O Allah! Bestow upon Medina twofold the blessings You have bestowed upon Makkah!"</li>
</ul>`,
    summaryMessage: 'Madina Munawwarah ke rizq, naimat aur aasaish mein Makkah se dohri barkat nabi ki dua se shaamil hai.',
    summaryMessageEnglish: 'Through prophetic supplication, Medina is graced with twofold divine abundance in its provisions and blessings.'
  },
  {
    id: 20,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Safar se wapsi par Madina ki chahaton ka azeem manzar:</p>
<ul>
  <li><strong>Anas (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) jab safar se aate aur Madina ki deewaron aur dharon par nigaah padti, to Madina ki shadeed muhabbat aur be-qarari ki wajah se apni sawari ko tezi se bhagane lagte the!"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) described the Prophet's tender longing for his beloved city:</p>
<ul>
  <li><strong>Anas stated:</strong> "Whenever the Prophet (ﷺ) returned from travel and sighted the elevated dwellings of Medina, he would hasten his mount swiftly out of passionate love for Medina!"</li>
</ul>`,
    summaryMessage: 'Madina-tul-Munawwarah se be-panaah muhabbat karna Rasoolullah (ﷺ) ki sunnat aur aashiqaan-e-mustafa ka meyaar hai.',
    summaryMessageEnglish: 'Yearning deeply for Medina mirrors the personal Sunnah and heartfelt devotion of the Messenger of Allah.'
  },
  {
    id: 21,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Anas bin Malik (رضي الله عنه):",
    hinglishText: `<p>Banu Salama ne Masjid-e-Nabawi ke qareeb aakar basne ka irada kiya to Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Ae Banu Salama! Apne gharon mein hi qayam raho, tumhare masjid aane ke qadam qadam likhe ja rahe hain! Apne gharon mein hi raho, tumhare qadmon ke aasaar ba-taur-e-ajar darj ho rahe hain!"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضI الله عنه) related that Banu Salama intended to move closer to the Prophet's Mosque:</p>
<ul>
  <li><strong>The Prophet (ﷺ) discouraged leaving the outer quarters vacant, saying:</strong> "O Banu Salama! Remain in your distant homes, for every single step you take toward the mosque is recorded as reward! Remain in your homes, your footprints are being preserved as divine merit!"</li>
</ul>`,
    summaryMessage: 'Masjid jitni door hogi, chal kar aane wale ke har qadam par utna hi azeem ajar aur darjaat buland honge.',
    summaryMessageEnglish: 'Greater distance traversed on foot to the mosque multiplies recorded rewards and elevates spiritual stations.'
  },
  {
    id: 22,
    narrator: "Riwayat hai: Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated: Abu Huraira (رضي الله عنه):",
    hinglishText: `<p>Riaz-ul-Jannah ki azeem fazeelat par Rasoolullah (ﷺ) ka irshad:</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Ma baina baiti wa mimbari rawdatun min riyad-il-Jannah, wa mimbarī 'ala hawdī (Mere ghar aur mere mimbar ke darmiyani hissa Jannat ke baaghon mein se ek baagh hai, aur mera mimbar mere Hauz-e-Kausar par qayam hai!)."</li>
</ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) reported the exalted virtue of the Sacred Garden (Riyad-al-Jannah):</p>
<ul>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Between my house and my pulpit lies a garden from the gardens of Paradise (Rawdah), and my pulpit stands upon my Lake-Fount (Al-Kawthar)!"</li>
</ul>`,
    summaryMessage: 'Masjid-e-Nabawi mein Rawdah-tul-Jannah dunya mein Jannat ka hissa hai jahan namaz aur dua azeem sa\'adat hai.',
    summaryMessageEnglish: 'The Rawdah within the Prophet’s Mosque is a tangible portion of Paradise, where worship carries extraordinary grace.'
  },
  {
    id: 23,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated: Mother of the Believers Aisha (رضي الله عنها):",
    hinglishText: `<p>Madina aane par Hazrat Abu Bakr aur Hazrat Bilal (رضي الله عنهما) ke shadeed bukhar ka waqiya:</p>
<ul>
  <li><strong>Aisha (رضي الله عنها) ne arz kiya:</strong> "Ya Rasoolullah! Dono shadeed bukhar mein mubtala hain aur Makkah ko yaad karke ashaar padh rahe hain."</li>
  <li><strong>Nabi Kareem (ﷺ) ne dono haath utha kar dua farmayi:</strong> "Allahumma habbib ilainal Madinata ka-hubbina Makkata aw ashadd! Wa sahhih-ha, wa baarik lana fi sa'iha wa muddina, wan-qul humma-ha faj'al-ha bil-Juhfah (Ae Allah! Madina ko hamare dilon mein aisa mehboob bana de jaise Makkah mehboob tha balki usse bhi zyada! Aur iski aab-o-hawa ko sehet-bakhsh bana de, aur hamare Sa' aur Mudd (paimanon/anaaj) mein barkat ata farma, aur iske bukhar ko Juhfah ki taraf muntaqil farma de!)."</li>
</ul>`,
    englishText: `<p>Mother of the Believers Aisha (رضي الله عنها) reported the illness of Abu Bakr and Bilal upon arriving in Medina:</p>
<ul>
  <li><strong>Aisha informed the Prophet:</strong> "O Messenger of Allah! Both are stricken with burning fever, reciting longing verses for Makkah."</li>
  <li><strong>The Prophet (ﷺ) raised his hands in supplication:</strong> "O Allah! Endear Medina to our hearts just as You endeared Makkah or even more! Render its climate wholesome, bless our Sa' and our Mudd measures of food, and transfer its fever to Al-Juhfa!"</li>
</ul>`,
    summaryMessage: 'Nabi Kareem (ﷺ) ki mubarak dua se Madina sehet, aman, barkat aur dilon ka mehboob tareen watan ban gaya.',
    summaryMessageEnglish: 'Through the Prophet’s heartfelt prayer, Medina became blessed with vibrant health, love, and boundless divine grace.'
  },
  {
    id: 24,
    narrator: "Riwayat hai: Zaid bin Aslam apne walid Aslam se (Hazrat Umar رضي الله عنه ke hawale se):",
    narratorEnglish: "Narrated: Zaid bin Aslam from his father Aslam (from Umar bin Al-Khattab رضي الله عنه):",
    hinglishText: `<p>Hazrat Ameer-ul-Momineen Umar bin Al-Khattab (رضي الله عنه) ki azeem tareen dua:</p>
<ul>
  <li><strong>Hazrat Umar (رضي الله عنه) dua maanga karte the:</strong> "Allahumma-rzuqni shahadatan fi sabeelik, waj'al mawti fi baladi rasulik (Ae Allah! Mujhe Apne raste mein shahadat ki maut naseeb farma, aur meri maut ko Apne Rasool (ﷺ) ke shehar Madina-tul-Munawwarah mein muqaddar farma!)."</li>
</ul>`,
    englishText: `<p>Aslam heard the Commander of the Faithful Umar bin Al-Khattab (رضي الله عنه) make his famous supplication:</p>
<ul>
  <li><strong>Umar (رضي الله عنه) prayed:</strong> "O Allah! Grant me martyrdom in Your Cause, and decree that my death take place within the blessed city of Your Messenger (ﷺ)!"</li>
</ul>`,
    summaryMessage: 'Allah Ta’ala ne Hazrat Umar ki dua aisi qubool farmayi ke unhein Masjid-e-Nabawi mein namaz padhate hue shahadat mili aur Roza-e-Aqdas mein pehlu-e-Nabi mein dafan hone ka azeem sharaf haasil hua.',
    summaryMessageEnglish: 'Allah answered Umar’s prayer with sublime perfection: martyred while leading dawn prayer in the Prophet\'s Mosque, laid to rest beside the Prophet.'
  }
];

const book29 = JSON.parse(fs.readFileSync('data/bukhari/book-29.json', 'utf8'));

// Update hadiths
const hadithMap = new Map();
book29Hadiths.forEach(h => hadithMap.set(h.id, h));

let updatedCount = 0;
book29.hadiths = book29.hadiths.map(h => {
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
book29.chapters = book29.chapters.map(c => {
  if (!c.titleHinglish) {
    c.titleHinglish = c.title
      .replace(/Virtues of Madinah/gi, 'Madina Munawwarah Ke Fazail')
      .replace(/Madinah/gi, 'Madina Munawwarah')
      .replace(/Medina/gi, 'Madina Munawwarah')
      .replace(/Sanctuary/gi, 'Haram')
      .replace(/Prophet/gi, 'Nabi (ﷺ)');
  }
  return c;
});

fs.writeFileSync('data/bukhari/book-29.json', JSON.stringify(book29, null, 2), 'utf8');

console.log(`Successfully updated Book 29:`);
console.log(`- Updated ${updatedCount} of ${book29.hadiths.length} hadiths.`);
console.log(`- Updated ${book29.chapters.length} chapters.`);

