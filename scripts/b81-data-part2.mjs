import fs from 'fs';

export const b81Part2 = [
  {
    id: 41,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) ne qasam kha kar apni shadid bhookh aur Nabi Kareem (ﷺ) ke azeem mo'jize aur fiyazana shafqat ka waqia bayan farmaya.</p>
<ul>
  <li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> "Us Zaat ki qasam jiske siwa koi mabood nahi! Bhookh ki shiddat se main apna pet zameen par daba deta tha aur pet par pathar baandh leta tha. Ek din main raaste par baith gaya jahan se log guzarte the. Hazrat Abu Bakr (رضي الله عنه) guzre toh maine unse Quran ki ek aayat poochhi taake woh mujhe khana khilane le jayein, lekin woh guzar gaye. Phir Hazrat Umar (رضي الله عنه) guzre, maine unse bhi aayat poochhi taake woh mujhe khana khilayein, par woh bhi guzar gaye."</li>
  <li><strong>Unhone aage farmaya:</strong> "Phir Rasoolullah (ﷺ) mere paas se guzre. Aap (ﷺ) ne mujhe dekhte hi muskura diya aur mere chehre aur dil ki haalat jaan li. Aap (ﷺ) ne farmaya: <em>'Aye Abu Hirr!'</em> Maine arz kiya: <em>'Labbayk ya Rasoolallah!'</em> Aap ne farmaya: <em>'Mere peeche aao.'</em>"</li>
  <li><strong>Nabi Kareem (ﷺ) ke ghar par:</strong> "Aap (ﷺ) apne ghar tashrif le gaye aur ek pyala doodh ka paya jo kisi ne hadya diya tha. Aap (ﷺ) ne mujhe farmaya: <em>'Ahl-e-Suffah ke paas jao aur unhe bula lao.'</em> Ahl-e-Suffah Islam ke mehmaan the jinka na koi ghar tha na maal. Maine dil mein socha ke is thode se doodh mein Ahl-e-Suffah ka kya banega? Mujhe umeed thi ke isme se mujhe ek ghoont mil jaye jisse taaqat aa jaye. Lekin Allah aur Uske Rasool (ﷺ) ki itaat lazim thi."</li>
  <li><strong>Azeem Barkat ka Zaheer hona:</strong> "Main Ahl-e-Suffah ko bula laya. Nabi Kareem (ﷺ) ne mujhe farmaya: <em>'Abu Hirr! Pyala pakdo aur unhe pilao.'</em> Main ek ek shakhs ko pyala deta, woh pet bhar kar peeta aur pyala mujhe wapas karta. Yahan tak ke tamaam logon ne pet bhar kar pee liya aur aakhir mein sirf Rasoolullah (ﷺ) aur main bache."</li>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Aap (ﷺ) ne pyala hath mein liya, meri taraf dekh kar muskuraye aur farmaya: <em>'Aye Abu Hirr! Ab main aur tum hi baqi hain.'</em> Maine arz kiya: <em>'Aap ne sach farmaya ya Rasoolallah.'</em> Farmaya: <em>'Baith jao aur piyo.'</em> Maine piya. Aap (ﷺ) bar-bar farmate rahe: <em>'Aur piyo!'</em> Yahan tak ke maine arz kiya: <em>'Us Zaat ki qasam jisne aap ko haqq ke saath bheja! Ab mere pet mein mazeed gunjaish nahi rahi.'</em> Phir Aap (ﷺ) ne pyala liya, Allah ki tareef (Hamd) ki, Bismillah padhi aur baqi bacha hua doodh khud nosh farmaya."</li>
</ul>`,
    englishText: `<p>Abu Huraira swore by Allah and described his intense hunger and the miraculous blessing of the Prophet (ﷺ):</p>
<ul>
  <li><strong>Abu Huraira said:</strong> "By Allah, except Whom none has the right to be worshipped, I used to press my stomach against the ground and bind a stone to it because of severe hunger. Once I sat on the path where people pass. Abu Bakr passed by and I asked him about an Ayah from Allah's Book merely hoping he would invite me for food, but he passed on. Then 'Umar passed by and I asked him similarly, but he also passed on."</li>
  <li><strong>He continued:</strong> "Then Allah's Messenger (ﷺ) passed by. When he saw me, he smiled and recognized my condition and what was in my heart. He called: <em>'O Abu Hirr!'</em> I replied: <em>'Here I am at your service, O Messenger of Allah!'</em> He said: <em>'Follow me.'</em>"</li>
  <li><strong>At the Prophet's house:</strong> "He entered his house and found a bowl of milk that had been gifted to him. He instructed me: <em>'Go to the people of Suffah and invite them.'</em> The people of Suffah were the guests of Islam, having neither families nor wealth. I thought to myself: 'How could this small bowl suffice all of them? I had hoped to get a sip to regain strength.' Yet obedience to Allah and His Messenger was paramount."</li>
  <li><strong>The miraculous blessing:</strong> "I called them and they came. The Prophet (ﷺ) told me: <em>'O Abu Hirr, take the bowl and serve them.'</em> I gave the bowl to each man in turn; each drank until fully satisfied and returned it, until all had drunk their fill, leaving only the Prophet (ﷺ) and myself."</li>
  <li><strong>The Prophet (ﷺ) smiled and said:</strong> "He held the bowl, looked at me, smiled, and said: <em>'O Abu Hirr! Only you and I remain.'</em> I said: <em>'You have spoken the truth, O Messenger of Allah.'</em> He said: <em>'Sit down and drink.'</em> I drank. He kept saying: <em>'Drink more!'</em> until I said: <em>'By the One Who sent you with the truth! I have no room left for it.'</em> Thereupon the Prophet (ﷺ) praised Allah, pronounced Bismillah, and drank the remainder."</li>
</ul>`,
    summaryMessage: "Bhookh aur sabr par Nabi (ﷺ) ki rehmat aur Allah ki azeem barkat ka mushahada.",
    summaryMessageEnglish: "Endurance through hardship rewarded with the Prophet's compassion and divine abundance."
  },
  {
    id: 42,
    narrator: "Riwayat hai: Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) se:",
    narratorEnglish: "Narrated Sa'd bin Abi Waqqas (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Sa'd bin Abi Waqqas (رضي الله عنه) ne Islam ke ibtedayi dino ki azmaishon aur qurbaniyon ka zikr farmaya.</p>
<ul>
  <li><strong>Hazrat Sa'd (رضي الله عنه) ne farmaya:</strong> "Main Arab mein sab se pehla shakhs tha jisne Allah ki raah mein teer chalaya. Hum Nabi Kareem (ﷺ) ke saath jihad karte the aur hamare paas darakht ke patton (babul aur hublah) ke siwa khane ko kuch na hota tha, yahan tak ke hamara pakhana bakriyon aur oonto ki meengniyon ki tarah khushk nikalta tha jisme koi tiri nahi hoti thi."</li>
  <li><strong>Unhone farmaya:</strong> "Aur aaj Banu Asad ke log mujhe deen ke ahkaam sikha rahe hain! Agar aisi baat ho toh main toh nakaam aur khasare mein raha aur meri mehnat zaya gayi!"</li>
</ul>`,
    englishText: `<p>Sa'd bin Abi Waqqas recalled the severe hardships and sacrifices of the earliest days of Islam:</p>
<ul>
  <li><strong>Sa'd said:</strong> "I was the first person among the Arabs to shoot an arrow in the Cause of Allah. We used to participate in military expeditions with the Prophet (ﷺ) having nothing to eat except the leaves of trees and pods of wild plants, to such an extent that our bowel movements resembled sheep droppings, having no moisture."</li>
  <li><strong>He added:</strong> "And now the tribe of Banu Asad tries to lecture and fault me regarding religious regulations! If that were true, I would have failed and my deeds would have been in vain!"</li>
</ul>`,
    summaryMessage: "Deen-e-Islam ki buniyad sahaba ke be-misaal sabr aur faaqon par qayam hui.",
    summaryMessageEnglish: "The foundation of Islam was preserved through the immense patience and sacrifices of the Sahabah."
  },
  {
    id: 43,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) ne Rasoolullah (ﷺ) ke ahl-e-khana ki sadah tareen zindagi ka zikr farmaya.</p>
<ul>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> "Jab se Nabi Kareem (ﷺ) Madina Munawwarah tashrif laye, us waqt se lekar wafaat tak Aap (ﷺ) ke ahl-e-khana ne lagataar teen din kabhi gehoon (gandum) ki roti pet bhar kar nahi khayi."</li>
</ul>`,
    englishText: `<p>Aisha narrated regarding the utmost simplicity of the household of the Prophet (ﷺ):</p>
<ul>
  <li><strong>Aisha said:</strong> "From the time the Prophet (ﷺ) migrated to Medina until he passed away, the family of Muhammad never ate their fill of wheat bread for three consecutive days."</li>
</ul>`,
    summaryMessage: "Dunya ki aasaishon se be-raghbati aur intehayi sadgi Nabi (ﷺ) ka shiaar thi.",
    summaryMessageEnglish: "Detachment from worldly luxury and supreme simplicity was the continuous practice of the Prophet (ﷺ)."
  },
  {
    id: 44,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) ne khurak ki qillat aur sadgi ka bayan farmaya.</p>
<ul>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> "Nabi Kareem (ﷺ) ke ahl-e-bait ne ek din mein do martaba khana nahi khaya magar yeh ke un do khano mein se ek sirf khajoor hota tha."</li>
</ul>`,
    englishText: `<p>Aisha described the austerity and sparse meals of the Prophet's household:</p>
<ul>
  <li><strong>Aisha said:</strong> "The family of Muhammad never ate two meals in a single day except that one of those two meals consisted solely of dates."</li>
</ul>`,
    summaryMessage: "Nabi (ﷺ) ke gharane ne qana'at aur shukr ke saath zindagi guzari.",
    summaryMessageEnglish: "The household of the Prophet (ﷺ) lived contentedly on basic provisions with gratitude."
  },
  {
    id: 45,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) ne Nabi Kareem (ﷺ) ke bistar-e-mubarak ki kaifiyat bayan farmayi.</p>
<ul>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> "Nabi Kareem (ﷺ) ka bistar chamde (leather) ka tha jisme khajoor ke darakht ki chhaal (lif/fibres) bhari hui thi."</li>
</ul>`,
    englishText: `<p>Aisha described the simple bedding of the Messenger of Allah (ﷺ):</p>
<ul>
  <li><strong>Aisha said:</strong> "The bed mattress of the Prophet (ﷺ) was made of tanned leather stuffed with palm fibers."</li>
</ul>`,
    summaryMessage: "Dunya ke aaraam ke muqable aakhirat ki aabadi ko tarjeeh dena sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Prioritizing the eternal comfort of the Hereafter over worldly luxury is the Prophetic way."
  },
  {
    id: 46,
    narrator: "Riwayat hai: Hazrat Qatada (رضي الله عنه) se:",
    narratorEnglish: "Narrated Qatada (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Qatada ne Hazrat Anas bin Malik (رضي الله عنه) ki zubaani Nabi Kareem (ﷺ) ki sadgi ka zikr farmaya.</p>
<ul>
  <li><strong>Hazrat Qatada ne bayan kiya:</strong> "Hum Hazrat Anas bin Malik (رضي الله عنه) ke paas jate the aur unka roti banane wala khada roti bana raha hota tha. Anas (رضي الله عنه) farmate: <em>'Khao! Mujhe maloom nahi ke Nabi Kareem (ﷺ) ne apni wafaat tak kabhi bareek chhani hui narm roti dekhi ho, aur na hi Aap (ﷺ) ke samne kabhi bhuna hua salim bakra pesh kiya gaya.'</em>"</li>
</ul>`,
    englishText: `<p>Qatada narrated on the authority of Anas bin Malik regarding the humble food of the Prophet (ﷺ):</p>
<ul>
  <li><strong>Qatada reported:</strong> "We used to visit Anas bin Malik while his baker was preparing bread. Anas would say: <em>'Eat! For I never knew the Prophet (ﷺ) to have ever seen finely sifted soft bread until he met Allah, nor was a whole roasted sheep ever served to him.'</em>"</li>
</ul>`,
    summaryMessage: "Nabi (ﷺ) ne kabhi shandaar aur pur-takalluf dastarkhwan ka mutaliba nahi kiya.",
    summaryMessageEnglish: "The Prophet (ﷺ) never sought lavish banquets or refined delicacies throughout his life."
  },
  {
    id: 47,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Hazrat Aisha (رضI الله عنها) ne Rasoolullah (ﷺ) ke hujre ki sadah tareen guzar-basar ka bayan farmaya.</p>
<ul>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> "Hamare yahan poora ek maheena aisa guzar jata tha ke hamare ghar mein choolha nahi jalta tha; hamari khorak sirf khajoor aur paani (al-Aswadan) hoti thi, illa yeh ke kahin se thoda gosht hadya aa jaye."</li>
</ul>`,
    englishText: `<p>Aisha narrated regarding the modest sustenance in the Prophet's house:</p>
<ul>
  <li><strong>Aisha said:</strong> "An entire month would pass by without a fire being lit in our hearths for cooking; our sustenance was nothing but dates and water, unless some meat was gifted to us."</li>
</ul>`,
    summaryMessage: "Sabar aur shukr ke saath faaqo par qana'at karna azeem fazilat hai.",
    summaryMessageEnglish: "Enduring scarcity with absolute contentment and gratitude is a supreme virtue."
  },
  {
    id: 48,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) ne apne bhanje Hazrat Urwa bin Zubair ko khandaan-e-risalat ki azmaishon se aagah farmaya.</p>
<ul>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne Hazrat Urwa se farmaya:</strong> "Aye mere bhanje! Hum do maheeno mein teen chaand (crescents) dekhte the aur Rasoolullah (ﷺ) ke kisi ghar mein choolha nahi jalta tha."</li>
  <li><strong>Hazrat Urwa ne poocha:</strong> "Aye khala jaan! Phir aap log kis cheez par guzar-basar karte the?"</li>
  <li><strong>Hazrat Aisha ne jawab diya:</strong> "Do kaali cheezon par: khajoor aur paani! Albatta Rasoolullah (ﷺ) ke kuch Ansar padosi the jinki dhoodh dene wali bakriyan ya oontniyan theen, woh Rasoolullah (ﷺ) ke liye thoda dhoodh bhej diya karte the aur Aap (ﷺ) humein pila dete the."</li>
</ul>`,
    englishText: `<p>Aisha related to her nephew 'Urwa bin Az-Zubair the profound austerity of the prophetic household:</p>
<ul>
  <li><strong>Aisha said to 'Urwa:</strong> "O my nephew! We would sight three new moons across two months without a single fire being kindled in any of the homes of Allah's Messenger (ﷺ)."</li>
  <li><strong>'Urwa asked:</strong> "O aunt, then what sustained you?"</li>
  <li><strong>She replied:</strong> "The two black things: dates and water. However, Allah's Messenger (ﷺ) had some Ansari neighbors who possessed milch animals and they would send him gifts of milk, which he shared with us to drink."</li>
</ul>`,
    summaryMessage: "Tamaam makhlooq ke sardaar (ﷺ) ne aakhirat ke badle dunya ki aasaishon ko tark farmaya.",
    summaryMessageEnglish: "The master of creation (ﷺ) chose simple living over all worldly riches."
  },
  {
    id: 49,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) ne Rasoolullah (ﷺ) ki ek mubaarak dua ka zikr farmaya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne dua farmayi:</strong> "Aye Allah! Aale Muhammad ko itna rizq ata farma jo unki zindagi ke liye kaafi ho (yaani qoot-e-la-yamoot, zaroorat ke mutabiq)."</li>
</ul>`,
    englishText: `<p>Abu Huraira reported a noble supplication taught by the Messenger of Allah (ﷺ):</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) supplicated:</strong> "O Allah! Provide the family of Muhammad with sustenance sufficient to maintain life (basic sufficiency without excess)."</li>
</ul>`,
    summaryMessage: "Kifayat-shiari aur zaroorat ke mutabiq halal rizq mangna masnoon dua hai.",
    summaryMessageEnglish: "Seeking modest, sufficient sustenance without extravagance is a blessed Prophetic prayer."
  },
  {
    id: 50,
    narrator: "Riwayat hai: Hazrat Masruq (رضي الله عنه) se:",
    narratorEnglish: "Narrated Masruq (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Masruq ne Ummul Momineen Hazrat Aisha (رضي الله عنها) se Rasoolullah (ﷺ) ke a'maal ki aadat ke bare mein daryaft kiya.</p>
<ul>
  <li><strong>Hazrat Masruq ne arz kiya:</strong> "Nabi Kareem (ﷺ) ko kaunsa amal sab se zyada mehboob tha?"</li>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne jawab diya:</strong> "Woh amal jo mudawamat (lagataar aur hameshagi) ke saath kiya jaye."</li>
  <li><strong>Masruq ne poocha:</strong> "Aap (ﷺ) kis waqt raat ko bedar hote the?"</li>
  <li><strong>Unhone farmaya:</strong> "Aap (ﷺ) murgh ki azaan (subah ki ibteda) ke waqt bedar hote the."</li>
</ul>`,
    englishText: `<p>Masruq asked Aisha regarding the deeds most beloved to the Prophet (ﷺ):</p>
<ul>
  <li><strong>Masruq asked Aisha:</strong> "Which deed was most beloved to the Prophet (ﷺ)?"</li>
  <li><strong>Aisha replied:</strong> "The deed performed regularly and consistently."</li>
  <li><strong>Masruq asked:</strong> "At what time did he wake up at night to pray?"</li>
  <li><strong>She replied:</strong> "He used to wake up upon hearing the crowing of the rooster (early dawn)."</li>
</ul>`,
    summaryMessage: "Neki ke a'maal mein lagataar aur pabandi se rehna Allah ko behad pasand hai.",
    summaryMessageEnglish: "Consistency and regularity in righteous deeds is beloved to Allah above all."
  },
  {
    id: 51,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) ne Rasoolullah (ﷺ) ke pasandeeda tareen tareeqe ka bayan farmaya.</p>
<ul>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> "Rasoolullah (ﷺ) ko sab se zyada pasand woh nek amal tha jisko karne wala hamesha mustaqil mizaji se karta rahe chahe woh thoda hi kyun na ho."</li>
</ul>`,
    englishText: `<p>Aisha narrated regarding the most cherished action according to the Prophet (ﷺ):</p>
<ul>
  <li><strong>Aisha said:</strong> "The most beloved deed to Allah's Messenger (ﷺ) was that which its doer performed continuously and regularly, even if it were small."</li>
</ul>`,
    summaryMessage: "Thoda magar mustaqil amal us zyada amal se behtar hai jo baad mein chhoot jaye.",
    summaryMessageEnglish: "A small consistent deed is far superior to a large action that is eventually abandoned."
  },
  {
    id: 52,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضI الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne wazeh farmaya ke nijaat Allah ke fazl aur rehmat par munhasir hai.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Tum mein se kisi ko bhi uska amal aag (Jahannam) se nijaat nahi dila sakta."</li>
  <li><strong>Sahaba-e-Kiram ne arz kiya:</strong> "Ya Rasoolallah! Kya aap ko bhi nahi?"</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Haan, mujhe bhi nahi, illa yeh ke Allah Ta'ala mujhe Apni rehmat aur fazl se dhaanp le! Isliye seedhi raah ikhtiyar karo, miyana-rawi apnao, subah, shaam aur raat ke aakhri hisse mein ibadat karo aur aitedaal rakho taake manzil tak pahunch jao."</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) clarified that salvation depends upon Allah's grace and mercy:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "The good deeds of none among you will save him from the Fire."</li>
  <li><strong>The Companions asked:</strong> "Not even you, O Messenger of Allah?"</li>
  <li><strong>The Prophet (ﷺ) replied:</strong> "Not even me, unless Allah encompasses me with His Mercy and Grace. Therefore, follow a right and moderate course, worship in the morning, the evening, and a portion of the night, and adopt moderation so that you reach your destination."</li>
</ul>`,
    summaryMessage: "Bande ki nijaat sirf uske amal se nahi balke Allah ke azeem fazl aur rehmat se hai.",
    summaryMessageEnglish: "Salvation is attained purely through Allah's mercy and grace, supported by sincere moderation."
  },
  {
    id: 53,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne a'maal mein aitedaal aur khush-khabri ka paigham ata farmaya.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Theek theek aur darmiyana tareeqa ikhtiyar karo (saddidu wa qaribu), aur jaan lo ke kisi shakhs ko uska amal Jannat mein dakhil nahi karega."</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Ya Rasoolallah! Kya aap ko bhi nahi?"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Aur na mujhe, siwaye iske ke Allah mujhe Apni taraf se maghfirat aur rehmat se dhaanp le."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) advised moderation and uprightness in performing good deeds:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Follow the right path, seek moderation, and realize that no one will enter Paradise solely on the merit of his deeds."</li>
  <li><strong>They asked:</strong> "Not even you, O Messenger of Allah?"</li>
  <li><strong>He replied:</strong> "Not even me, unless Allah envelops me with His forgiveness and mercy."</li>
</ul>`,
    summaryMessage: "Amal mein ikhlas aur aitedaal ke saath Allah ki rehmat par yaqeen rakhna chahiye.",
    summaryMessageEnglish: "Balance diligent good deeds with complete trust in Allah's boundless mercy."
  },
  {
    id: 54,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Hazrat Aisha (رضي الله عنها) se Allah ke nazdeek pasandeeda a'maal ke mutalliq riwayat hai.</p>
<ul>
  <li><strong>Hazrat Aisha ne bayan kiya:</strong> "Rasoolullah (ﷺ) se poocha gaya: <em>'Kaunse a'maal Allah ko sab se zyada mehboob hain?'</em>"</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Woh a'maal jo mudawamat (hameshagi) se kiye jayein chahe thode hon."</li>
  <li><strong>Aap (ﷺ) ne mazeed farmaya:</strong> "Utna hi amal apne ooper laazim karo jitni tum mein taaqat ho."</li>
</ul>`,
    englishText: `<p>Aisha narrated concerning the deeds most pleasing to Allah:</p>
<ul>
  <li><strong>Aisha reported:</strong> "The Prophet (ﷺ) was asked: <em>'Which deeds are loved most by Allah?'</em>"</li>
  <li><strong>The Prophet (ﷺ) said:</strong> "Those performed continuously and regularly, even if they are few."</li>
  <li><strong>He added:</strong> "Undertake only those deeds which you are capable of bearing."</li>
</ul>`,
    summaryMessage: "Ibadat mein ghulu ya hadd se zyada bojh lene se bachein; mustaqil mizaji azeem hikmat hai.",
    summaryMessageEnglish: "Avoid overburdening yourself in worship; sustainable consistency is true wisdom."
  },
  {
    id: 55,
    narrator: "Riwayat hai: Hazrat Alqama (رضي الله عنه) se:",
    narratorEnglish: "Narrated Alqama (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Alqama ne Ummul Momineen Hazrat Aisha (رضي الله عنها) se Nabi (ﷺ) ke rozana ke a'maal ke bare mein daryaft kiya.</p>
<ul>
  <li><strong>Hazrat Alqama ne arz kiya:</strong> "Aye Ummul Momineen! Rasoolullah (ﷺ) ke a'maal ka kya ma'mool tha? Kya Aap (ﷺ) kisi khaas din ko ibadat ke liye makhsoos farmate the?"</li>
  <li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> "Nahi, Aap (ﷺ) ka har amal musalsal (daayim) hota tha. Aur tum mein se kis mein itni taaqat hai jitni taaqat Rasoolullah (ﷺ) rakhte the?"</li>
</ul>`,
    englishText: `<p>Alqama asked Mother of the Believers Aisha regarding the daily routine of the Prophet (ﷺ):</p>
<ul>
  <li><strong>Alqama said:</strong> "I asked Aisha: 'O Mother of the Believers! How were the deeds of Allah's Messenger (ﷺ)? Did he specify any particular day for extra worship?'"</li>
  <li><strong>Aisha replied:</strong> "No, his deeds were consistent and perpetual. And who among you possesses the endurance and devotion that Allah's Messenger (ﷺ) possessed?"</li>
</ul>`,
    summaryMessage: "Nabi Kareem (ﷺ) ka har amal daayimi aur mustahkam ma'mool par mabni tha.",
    summaryMessageEnglish: "The Prophet's devotion was regular and steadfast throughout every season of life."
  },
  {
    id: 56,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne aitedaal, ikhlas aur bahesht ki basharat ka paigham diya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Seedhi raah ikhtiyar karo aur aitedaal rakho, aur khush-khabri hasil karo, kyunki kisi shakhs ko uska amal Jannat mein dakhil nahi karega."</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Kya aap ko bhi nahi, ya Rasoolallah?"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Aur na mujhe, illa yeh ke Allah mujhe Apni maghfirat aur rehmat ke saye mein le le."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) imparted the glad tidings of moderation, sincerity, and divine mercy:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Do good deeds properly, sincerely and moderately, and rejoice in glad tidings, for no one's deeds alone will admit him into Paradise."</li>
  <li><strong>The Companions asked:</strong> "Not even you, O Messenger of Allah?"</li>
  <li><strong>He replied:</strong> "Not even me, unless Allah encompasses me with His forgiveness and mercy."</li>
</ul>`,
    summaryMessage: "Ghurur aur khud-pasandi se bachein; hamesha Allah ke lutf aur karam ke talabgar rahein.",
    summaryMessageEnglish: "Shun self-righteous pride; perpetually rely upon Allah's generous favor."
  },
  {
    id: 57,
    narrator: "Riwayat hai: Hazrat Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Anas (رضي الله عنه) ne Rasoolullah (ﷺ) ke mimbar par khutbe aur aakhirat ke mushahidat ka bayan farmaya.</p>
<ul>
  <li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> "Ek martaba Rasoolullah (ﷺ) ne humein namaz padhayi, phir mimbar par tashrif farma hue aur qibla rukh ki taraf hath se ishara karke farmaya:"</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Abhi jab main namaz padha raha tha, mujhe is deewar ke samne Jannat aur Jahannam dikhayi gayi! Maine aisi khair (bhalayi) aur aisa shar (buraayi) aaj jaisa kabhi nahi dekha!"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Agar tum woh jaan lete jo main jaanta hoon, toh tum bohot kam hanste aur bohot zyada rote!"</li>
</ul>`,
    englishText: `<p>Anas bin Malik reported the momentous address of the Prophet (ﷺ) from the pulpit regarding the Unseen:</p>
<ul>
  <li><strong>Anas bin Malik said:</strong> "Once Allah's Messenger (ﷺ) led us in prayer, then ascended the pulpit and pointed towards the direction of the Qibla, saying:"</li>
  <li><strong>The Prophet (ﷺ) declared:</strong> "Just now while I was praying, Paradise and the Fire were displayed before me on the wall! I have never seen such goodness and beauty, nor such terror and evil as I saw today!"</li>
  <li><strong>He added:</strong> "If you knew what I know, you would laugh little and weep much!"</li>
</ul>`,
    summaryMessage: "Jannat ki azeem naimatein aur Jahannam ke haulaak azaab ka hosh-ruba ehsaas.",
    summaryMessageEnglish: "A profound awakening to the supreme reality of Paradise and the terrors of Hellfire."
  },
  {
    id: 58,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) ne Allah ki waseeh aur be-payaa rehmat ka zikr farmaya.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Allah Ta'ala ne jis din rehmat ko paida farmaya, Usne uske 100 hisse banaye. Unme se 99 hisse Apne paas rakh liye aur sirf 1 hissa zameen par tamaam makhlooqat ke darmiyan bheja."</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Usi ek hisse ki wajah se makhlooq ek doosre par reham karti hai, yahan tak ke ghodhi (janwar) apna taap apne bachhe se utha leti hai ke kahin use chot na lag jaye."</li>
</ul>`,
    englishText: `<p>Abu Huraira reported on the boundless expanse of Allah's divine mercy:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Verily, when Allah created Mercy, He divided it into one hundred parts. He retained ninety-nine parts with Himself and sent down only one single part to all creation on earth."</li>
  <li><strong>The Prophet (ﷺ) said:</strong> "It is through this single part that creatures show kindness to one another, so that even a mare lifts her hoof away from her foal lest she harm it."</li>
</ul>`,
    summaryMessage: "Dunya ki saari mamta aur shafqat Allah ki 100 hisson mein se sirf ek hissa rehmat hai.",
    summaryMessageEnglish: "All earthly compassion stems from just one part of Allah's hundred-fold divine mercy."
  },
  {
    id: 59,
    narrator: "Riwayat hai: Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne sawal karne se bachne, qana'at aur sabr ki be-misaal fazilat bayan farmayi.</p>
<ul>
  <li><strong>Hazrat Abu Sa'id (رضي الله عنه) ne bayan kiya:</strong> "Ansar ke kuch logon ne Rasoolullah (ﷺ) se sawal kiya (maal manga) toh Aap (ﷺ) ne unhe diya. Unhone dobara manga toh Aap ne phir diya, yahan tak ke jo maal Aap ke paas tha woh khatam ho gaya."</li>
  <li><strong>Nabi Kareem (ﷺ) ne unse farmaya:</strong> "Mere paas jo bhi bhalayi (maal) hogi, main use tumse chhipa kar hargiz nahi rakhunga. Aur jo shakhs sawal se bachega (isti'faf karega), Allah use pak-daman aur ghani bana dega."</li>
  <li><strong>Aap (ﷺ) ne mazeed farmaya:</strong> "Aur jo be-niyazi ikhtiyar karega, Allah use be-niyaz kar dega. Aur jo sabr karega, Allah use sabr ki taufeeq ata karega. Aur kisi shakhs ko sabr se behtar aur waseeh koi ata (ni'mat) nahi di gayi!"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) extolled the immense virtue of self-restraint, contentment, and perseverance:</p>
<ul>
  <li><strong>Abu Sa'id Al-Khudri reported:</strong> "Some people from the Ansar asked Allah's Messenger (ﷺ) for charity, and he gave them. They asked again and he gave them until whatever he possessed was exhausted."</li>
  <li><strong>The Prophet (ﷺ) said to them:</strong> "Whatever good wealth I possess, I will never withhold from you. Whoever seeks chastity and refrains from begging, Allah will keep him self-respecting and pure."</li>
  <li><strong>He further said:</strong> "And whoever seeks self-sufficiency, Allah will enrich him. And whoever strives for patience, Allah will grant him patience. No one has ever been bestowed a gift better and more expansive than patience!"</li>
</ul>`,
    summaryMessage: "Sabr aur qana'at insaan ke liye sab se azeem aur waseeh daulat hain.",
    summaryMessageEnglish: "Patience and self-sufficiency are the greatest and most comprehensive gifts bestowed upon a servant."
  },
  {
    id: 60,
    narrator: "Riwayat hai: Hazrat Al-Mughira bin Shu'ba (رضي الله عنه) se:",
    narratorEnglish: "Narrated Al-Mughira bin Shu'ba (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ki be-misaal shab-bedari aur shukr-guzari ka azeem waqia.</p>
<ul>
  <li><strong>Hazrat Mughira (رضي الله عنه) ne farmaya:</strong> "Nabi Kareem (ﷺ) raat ko is qadar lamba qiyam farmate ke Aap (ﷺ) ke dono qadmon (ya pindliyon) par soojan (edema/swelling) aa jati thi."</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Ya Rasoolallah! Aap itni mashaqqat kyun uthate hain jabke Allah Ta'ala ne aap ke agle aur pichhle tamaam gunah bakhsh diye hain?"</li>
  <li><strong>Nabi Kareem (ﷺ) ne jawab farmaya:</strong> "Kya phir main ek shukr-guzar banda na banoon? (Afala akunu 'abdan shakura?)"</li>
</ul>`,
    englishText: `<p>Al-Mughira bin Shu'ba reported on the exceptional night prayers and gratitude of the Prophet (ﷺ):</p>
<ul>
  <li><strong>Al-Mughira said:</strong> "The Prophet (ﷺ) used to pray at night so extensively that his feet (or legs) became swollen."</li>
  <li><strong>When asked:</strong> "O Messenger of Allah, why do you exert yourself like this when Allah has already forgiven all your past and future sins?"</li>
  <li><strong>The Prophet (ﷺ) replied:</strong> "Shall I not then be a grateful servant? (Afala akunu 'abdan shakura?)"</li>
</ul>`,
    summaryMessage: "Naimaton aur bakhshish ke badle zyada se zyada shukr aur ibadat ikhtiyar karna sunnat hai.",
    summaryMessageEnglish: "Divine forgiveness and blessings demand an even deeper commitment to grateful worship."
  },
  {
    id: 61,
    narrator: "Riwayat hai: Hazrat Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Ibn Abbas (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne bila-hisaab Jannat mein dakhil hone wale sat-tar hazaar (70,000) momineen ki sifaat bayan farmayein.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Meri ummat ke sat-tar hazaar (70,000) afraad bila-hisaab-o-kitab Jannat mein dakhil honge. Yeh woh log hain jo jhaad-phoonk (bad-aqeeda ruqya) nahi karwate, bad-shagooni (tatayyur) nahi lete, daaghne (cauterization) ka ilaaj nahi karate, aur sirf apne Rab par mukammal tawakkul (bharosa) rakhte hain."</li>
  <li><strong>Hazrat Ukkasha bin Mihsan (رضي الله عنه) khade hue:</strong> "Unhone arz kiya: <em>'Ya Rasoolallah! Dua farmaiye ke Allah mujhe unme shamil farma de!'</em> Aap (ﷺ) ne farmaya: <em>'Tum unhi mein se ho.'</em>"</li>
  <li><strong>Ek doosre shakhs ne khade hokar arz kiya:</strong> "Ya Rasoolallah! Mere liye bhi dua farmaiye."</li>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Ukkasha isme tumse baazi le gaye (Sabaqaka biha Ukkasha)."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) described the seventy thousand believers who will enter Paradise without reckoning:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Seventy thousand people from my Ummah will enter Paradise without reckoning or punishment. They are those who do not treat themselves with improper amulets/spells, do not believe in bad omens, do not cauterize, and put their complete trust (tawakkul) solely in their Lord."</li>
  <li><strong>'Ukkasha bin Mihsan stood up and said:</strong> "O Messenger of Allah! Supplicate to Allah that He makes me one of them!" The Prophet (ﷺ) said: <em>'You are one of them.'</em></li>
  <li><strong>Another man stood up and asked:</strong> "O Messenger of Allah! Supplicate that I also be among them!"</li>
  <li><strong>The Prophet (ﷺ) replied:</strong> "'Ukkasha has preceded you to it (Sabaqaka biha 'Ukkasha)."</li>
</ul>`,
    summaryMessage: "Allah par kaamil tawakkul aur khurafat se doori bila-hisaab Jannat ki chabi hai.",
    summaryMessageEnglish: "Absolute reliance on Allah and freedom from superstitions opens the gates of Paradise without reckoning."
  },
  {
    id: 62,
    narrator: "Riwayat hai: Hazrat Warrad (رضي الله عنه) se (katib-e-Mughira bin Shu'ba):",
    narratorEnglish: "Narrated Warrad (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Muawiya (رضي الله عنه) ne Hazrat Mughira bin Shu'ba (رضي الله عنه) ko khat likha ke Nabi (ﷺ) se suni hui hadith likh bhejein.</p>
<ul>
  <li><strong>Hazrat Mughira bin Shu'ba ne likhwa kar bheja:</strong> "Maine Nabi Kareem (ﷺ) ko har farz namaz ke baad yeh kalimaat ada karte hue suna:"</li>
  <li><strong>Namaz ke baad ki dua:</strong> "<em>'La ilaha illallahu wahdahu la sharika lahu, lahul mulku wa lahul hamdu, wa Huwa 'ala kulli shay'in qadeer. Allahumma la mani'a lima a'tayta, wa la mu'tiya lima mana'ta, wa la yanfa'u dhal jaddi minkal jaddu.'</em> (Allah ke siwa koi mabood nahi, Woh akela hai, Uska koi shareek nahi, Usi ke liye baadshahat aur hamd hai, aur Woh har cheez par qaadir hai. Aye Allah! Jise Tu de use koi rokne wala nahi, aur jise Tu rok le use koi dene wala nahi, aur kisi daulatmand ko uski daulat Tere azaab se nahi bacha sakti)."</li>
  <li><strong>Manahi (jin baaton se mana farmaya):</strong> "Aur Nabi Kareem (ﷺ) ne be-faayda qeel-o-qaal (fazool baatein), maal zaya karne, zyada be-ja sawalaat karne, maaon ki na-farmani karne, betiyon ko zinda dafan karne, aur logon ke haqq rokne aur be-ja mutaliba karne se mana farmaya."</li>
</ul>`,
    englishText: `<p>Muawiya wrote to Al-Mughira bin Shu'ba asking him to record what he heard from the Messenger of Allah (ﷺ):</p>
<ul>
  <li><strong>Al-Mughira dictated to Warrad:</strong> "I heard the Prophet (ﷺ) supplicating after concluding each prescribed prayer with these words:"</li>
  <li><strong>The supplication:</strong> "<em>'None has the right to be worshipped except Allah alone, without partner; to Him belongs all dominion and praise, and He has power over all things. O Allah, none can withhold what You give, and none can give what You withhold, nor can the possession of wealth protect the wealthy against Your decree.'</em>"</li>
  <li><strong>The prohibitions:</strong> "And the Prophet (ﷺ) forbade idle gossip (he-said-she-said), wasting wealth, asking unnecessary questions, disobedience to mothers, burying infant daughters alive, and withholding others' dues while demanding what is not rightful."</li>
</ul>`,
    summaryMessage: "Har farz namaz ke baad Tawheed aur dua ka ahtimam, aur gunahon se mukammal ijtinab.",
    summaryMessageEnglish: "Reciting Tawheed supplications after prayer while actively avoiding sinful societal habits."
  },
  {
    id: 63,
    narrator: "Riwayat hai: Hazrat Sahl bin Sa'd (رضي الله عنه) se:",
    narratorEnglish: "Narrated Sahl bin Sa'd (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne zaban aur sharamgah ki hifazat karne wale ke liye Jannat ki zamanat ata farmayi.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Jo shakhs mujhe us cheez ki hifazat ki zamanat de de jo uske do jabdon ke darmiyan hai (yaani zaban) aur jo uski do taango ke darmiyan hai (yaani sharamgah), toh main uske liye Jannat ki zamanat deta hoon!"</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) gave a guarantee of Paradise for safeguarding the tongue and chastity:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Whoever guarantees for me the safeguarding of what is between his two jaws (his tongue) and what is between his two legs (his chastity), I guarantee for him Paradise!"</li>
</ul>`,
    summaryMessage: "Zaban aur sharamgah ki pakizagi Jannat ki seedhi zamanat hai.",
    summaryMessageEnglish: "Guarding one's speech and modesty carries the Prophet's explicit guarantee of Paradise."
  },
  {
    id: 64,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Imaan aur aakhirat ke taqaze ke mutabiq guftagu karne ka hukum diya.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Jo shakhs Allah aur aakhirat ke din par imaan rakhta ho, use chahiye ke woh bhalayi ki baat kahe ya khamosh rahe!"</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) instructed believers on the proper use of speech:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "Whoever believes in Allah and the Last Day should speak good or remain silent!"</li>
</ul>`,
    summaryMessage: "Kalaam mein bhalayi na ho toh khamoshi ikhtiyar karna imaan ki alamat hai.",
    summaryMessageEnglish: "Belief in Allah and the Day of Judgment demands speaking good words or observing silence."
  },
  {
    id: 65,
    narrator: "Riwayat hai: Hazrat Abu Shuraih Al-Khuza'i (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Shuraih Al-Khuza'i (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Shuraih Al-Khuza'i (رضي الله عنه) ne mehmaan-nawazi aur zaban ki hifazat ke sunnat ahkaam bayan kiye.</p>
<ul>
  <li><strong>Hazrat Abu Shuraih ne farmaya:</strong> "Mere kano ne suna aur mere dil ne hifz kiya jab Nabi Kareem (ﷺ) ne farmaya:"</li>
  <li><strong>Mehmaan-nawazi ka hukum:</strong> "Mehmaan ki khaas mehmaan-nawazi (jaa'izah) ek din aur ek raat hai, aur aam mehmaan-nawazi teen din tak hai. Iske baad jo khilaya jaye woh sadqa hai. Aur mehmaan ke liye halal nahi ke woh apne mezban ke paas itna thahre ke use tangi mein daal de."</li>
  <li><strong>Imaan ki nishani:</strong> "Aur jo shakhs Allah aur aakhirat ke din par imaan rakhta ho, use chahiye ke achhi baat bole ya khamosh rahe!"</li>
</ul>`,
    englishText: `<p>Abu Shuraih Al-Khuza'i witnessed and memorized the Prophet's commands regarding hospitality and speech:</p>
<ul>
  <li><strong>Abu Shuraih said:</strong> "My ears heard and my heart retained when the Prophet (ﷺ) said:"</li>
  <li><strong>Hospitality guidelines:</strong> "The special hospitality due to a guest is for one day and night, and general hospitality is for three days; anything beyond that is charity. And it is unlawful for a guest to stay so long as to cause hardship to his host."</li>
  <li><strong>Sign of faith:</strong> "And whoever believes in Allah and the Last Day should speak what is good or keep silent!"</li>
</ul>`,
    summaryMessage: "Mehmaan ki izzat-afzayi aur guftagu mein ehtiyat dono imaan ke ahem ajza hain.",
    summaryMessageEnglish: "Honoring guests within considerate boundaries and guarding speech reflect true faith."
  },
  {
    id: 66,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) ne zaban se nikle alfaaz ke haulaak asraat se khabardar kiya.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Banda baghair soche samjhe koi aisi baat zaban se nikaal deta hai jiske nateeje mein woh Jahannam ki aag mein itni gehraayi mein gir jata hai jitna door mashriq-o-maghrib (East and West) ka fasla hai!"</li>
</ul>`,
    englishText: `<p>Abu Huraira reported on the catastrophic consequence of reckless speech:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "A servant may utter a word without pondering its consequences, and because of it he slips into the Fire deeper than the distance between East and West!"</li>
</ul>`,
    summaryMessage: "Baghair soche samjhe boli gayi baat aakhirat ko barbaad kar sakti hai.",
    summaryMessageEnglish: "A careless utterance without forethought can drag an individual into the deepest depths of Hell."
  },
  {
    id: 67,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne ek kalime ki azeem qadar aur uske khaufnaak anjaam ka farq wazeh farmaya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Banda Allah ki raza-mandi ka koi aisa kalima bol deta hai jisko woh koi ahem baat nahi samajhta, magar Allah uski wajah se uske darjaat buland farma deta hai."</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Aur doosri taraf banda Allah ki naraazi ka koi aisa kalima bol baith-ta hai jisko woh mamooli jaanta hai, magar uski wajah se woh Jahannam mein ja girta hai!"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) illustrated the immense gravity of righteous and wicked utterances:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "A servant of Allah may speak a word pleasing to Allah without giving it much weight, yet Allah raises him in status because of it."</li>
  <li><strong>He continued:</strong> "And a servant may speak a word provoking the displeasure of Allah without thinking much of it, yet by it he plunges straight into the Fire of Hell!"</li>
</ul>`,
    summaryMessage: "Zaban ke bol insaan ko buland darjaat tak le jaate hain ya tabahi ke ghaar mein gira dete hain.",
    summaryMessageEnglish: "Words uttered thoughtlessly can either elevate a soul to high ranks or cast it into ruin."
  },
  {
    id: 68,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Qiyamat ke din Arsh-e-Ilahi ke saye tale jagah paane wale saat khush-naseeb logon ka zikr farmaya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Saat qisam ke log aise hain jinhe Allah us din Apne (Arsh ke) saye mein panaah dega jis din Uske saye ke siwa koi saya na hoga:"</li>
  <li><strong>Saat afraad:</strong>
    <ol>
      <li>Adil hukmaran (insaaf karne wala imam).</li>
      <li>Woh nojawan jiski nashw-o-numa Allah ki ibadat mein hui ho.</li>
      <li>Woh shakhs jiska dil masjido se juda rehta ho.</li>
      <li>Do aisi shakhsiyat jo sirf Allah ke liye aapas mein mohabbat karein, Usi ke liye milein aur Usi ke liye juda hon.</li>
      <li>Woh shakhs jise kisi haseen-o-jameel aur ba-izzat aurat ne burayi ki taraf dawat di, toh usne keh diya: <em>'Main Allah se darta hoon!'</em></li>
      <li>Woh shakhs jisne itna chhipa kar sadqa diya ke uske baayein hath ko pata na chala ke daayein hath ne kya kharch kiya.</li>
      <li>Aur woh shakhs jisne tanhayi mein Allah ko yaad kiya aur uski aankhon se aansu jaari ho gaye.</li>
    </ol>
  </li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) detailed the seven categories sheltered under Allah's Shade on Judgment Day:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "There are seven whom Allah will shelter under His Shade on the Day when there is no shade except His Shade:"</li>
  <li><strong>The seven categories:</strong>
    <ol>
      <li>A just ruler.</li>
      <li>A youth who grew up in the worship of Allah.</li>
      <li>A person whose heart is attached to the mosques.</li>
      <li>Two persons who love each other solely for Allah's sake, meeting for His sake and parting for His sake.</li>
      <li>A man who is seduced by a woman of noble status and beauty, but he refuses saying: <em>'Indeed, I fear Allah!'</em></li>
      <li>A person who gives in charity so secretly that his left hand does not know what his right hand has spent.</li>
      <li>A person who remembers Allah in privacy until his eyes overflow with tears.</li>
    </ol>
  </li>
</ul>`,
    summaryMessage: "Ikhlas, khauf-e-khuda aur paki-daman insaan ko Qiyamat ke haulnaak azaab se mehfooz rakhte hain.",
    summaryMessageEnglish: "Sincerity, devotion in youth, secret charity, and fear of Allah secure divine shelter on Judgment Day."
  },
  {
    id: 69,
    narrator: "Riwayat hai: Hazrat Hudhaifa (رضي الله عنه) se:",
    narratorEnglish: "Narrated Hudhaifa (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne pichhli ummat ke ek shakhs ke khauf-e-khuda aur maghfirat ka ajeeb waqia bayan farmaya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Tumse pehli ummaton mein ek shakhs tha jo apne a'maal se darta tha. Jab uski maut ka waqt aaya toh usne apne beton se wasiyyat ki: <em>'Jab main mar jaoon toh mujhe aag mein jala dena, phir meri haddiyon ko pees kar tez hawa ke din samandar mein baha dena.'</em> Unhone aisa hi kiya."</li>
  <li><strong>Allah Ta'ala ne us se daryaft kiya:</strong> "Allah ne uske tamaam zarrat ko jama farmaya aur poocha: <em>'Tujhe yeh karne par kis cheez ne aamada kiya?'</em> Usne arz kiya: <em>'Aye mere Rab! Tere khauf ne (Khashyatuka)!'</em> Chunanche Allah ne uski maghfirat farma di."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) narrated an extraordinary account of fear of Allah and divine forgiveness from previous nations:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "There was a man among the former nations who feared his sins. When death approached, he made a will to his sons saying: <em>'When I die, burn my body, crush my bones into dust, and scatter the ashes into the sea on a windy day.'</em> They carried out his wishes."</li>
  <li><strong>Allah gathered his particles and asked:</strong> "Allah gathered him and asked: <em>'What motivated you to do that?'</em> He replied: <em>'Fear of You, my Lord (Khashyatuka)!'</em> Thereupon Allah granted him full forgiveness."</li>
</ul>`,
    summaryMessage: "Allah ka sachha khauf aur darr bade se bade gunahgar ki maghfirat ka sabab ban jata hai.",
    summaryMessageEnglish: "True reverence and profound awe of Allah can evoke boundless divine mercy and forgiveness."
  },
  {
    id: 70,
    narrator: "Riwayat hai: Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abu Sa'id ne pichhli ummat ke us shakhs ki wasiyyat aur Allah ki maghfirat ki tafseel bayan ki.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Tumse pehle zamane ke ek shakhs ko Allah ne maal-o-daulat ata farmayi thi. Jab uski maut aayi toh usne apne beton ko jama kiya aur poocha: <em>'Main tumhare haq mein kaisa baap tha?'</em> Unhone kaha: <em>'Bohot behtareen baap.'</em>"</li>
  <li><strong>Baap ne wasiyyat ki:</strong> "Usne kaha: <em>'Maine Allah ke liye koi bhalayi nahi jama ki. Agar Allah ne mujh par qaaboo pa liya toh aisa azaab dega jaisa kisi ko na diya ho. Pas jab main mar jaoon toh mujhe aag mein jala do, yahan tak ke koyle ban jaoon, phir pees kar aadhi raakh samandar aur aadhi khushki mein tez toofan ke din uda dena.'</em>"</li>
  <li><strong>Allah ka hukum:</strong> "Allah ne samandar aur khushki ko hukum diya ke uske saare zarrat wapas jama karein. Phir Allah ne poocha: <em>'Tujhe yeh karne par kis cheez ne aamada kiya?'</em> Usne arz kiya: <em>'Tere darr ne, aur Tu behtar jaanta hai!'</em> Toh Allah Ta'ala ne us par reham farmaya aur use bakhsh diya."</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri detailed the account of the dying man's testament and divine pardon:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "A man from preceding generations was granted wealth by Allah. When death neared, he gathered his sons and asked: <em>'What kind of a father was I to you?'</em> They replied: <em>'The best of fathers.'</em>"</li>
  <li><strong>The father's instructions:</strong> "He said: <em>'I never stored up any good for Allah's sake. If Allah takes account of me, He would punish me severely. Therefore, when I die, burn me until I turn to ashes, grind me, and scatter half in the sea and half on land on a violently windy day.'</em>"</li>
  <li><strong>The Divine command:</strong> "Allah commanded the sea and the land to assemble his remains. Then Allah asked him: <em>'What compelled you to do that?'</em> He answered: <em>'Awe and fear of You, and You know best!'</em> So Allah encompassed him with His mercy and pardoned him."</li>
</ul>`,
    summaryMessage: "Bande ki sachhi nidamat aur khauf-e-khuda Allah ki rehmat ko mutawajjeh kar leti hai.",
    summaryMessageEnglish: "Genuine contrition and awe before the Almighty draw down His all-encompassing grace."
  },
  {
    id: 71,
    narrator: "Riwayat hai: Hazrat Abu Musa Ash'ari (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Musa (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne risalat ki dawat aur logon ke ravaiye ki behtareen misaal bayan farmayi.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Meri misaal aur us paigham ki misaal jiske saath Allah ne mujhe bheja hai, us shakhs ki tarah hai jo apni qawm ke paas aaya aur pukaar kar kaha: <em>'Aye meri qawm! Maine apni aankhon se dushman ke lashkar ko dekh liya hai aur main khulla khabardar karne wala hoon, pas bacho aur nijaat pao!'</em>"</li>
  <li><strong>Qawm ke do giroh:</strong> "Uski qawm ke ek giroh ne uski baat maani aur raat hi raat aahista se nikal gaye aur aafat se bach gaye. Jabke doosre giroh ne use jhutlaya aur subah tak apne gharon mein rahe, subah lashkar ne aakar unhe tabah-o-barbaad kar diya."</li>
  <li><strong>Nabi (ﷺ) ne farmaya:</strong> "Yahi misaal us shakhs ki hai jisne meri itaat ki aur mere laaye hue deen ki pairwi ki, aur us shakhs ki jisne meri na-farmani ki aur haqq ko jhutla diya."</li>
</ul>`,
    englishText: `<p>Abu Musa reported the vivid parable of the prophetic message and the reaction of humanity:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "My example and the example of the message with which Allah has sent me is like a man who came to his people and shouted: <em>'O my people! I have seen the enemy's army with my own eyes, and I am an earnest naked warner, so escape and save yourselves!'</em>"</li>
  <li><strong>Two groups:</strong> "A faction of his people obeyed him and quietly fled during the early night and escaped safely. Another faction disbelieved him and lingered until morning; the army struck them at dawn and annihilated them completely."</li>
  <li><strong>The Prophet (ﷺ) concluded:</strong> "That is the likeness of those who obey me and follow what I have brought, and the likeness of those who disobey me and deny the truth I brought."</li>
</ul>`,
    summaryMessage: "Nabi (ﷺ) ki itaat mein aafiyat aur dunya-o-aakhirat ki nijaat hai.",
    summaryMessageEnglish: "Obeying the warnings and guidance of the Prophet (ﷺ) is the sole path to safety and triumph."
  },
  {
    id: 72,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne ummat ko aag se bachane ke liye apni be-misaal shafqat ki misaal bayan farmayi.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Meri aur logon ki misaal us shakhs ki si hai jisne aag jalayi. Jab aag ne ird-gird ko roshan kar diya, toh parwaane aur patange jo aag par girte hain usme aane lage aur shakhs unhe aag se rokne laga, magar woh us par ghalba paakar aag mein girte chale gaye."</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Main tumhari kamar (kamarbando) se pakad-pakad kar aag se bacha raha hoon aur keh raha hoon ke aag se bacho! Magar tum mere haathon se chhoot kar aag mein gir rahe ho!"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) shared a moving parable reflecting his tender care to rescue humanity from destruction:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "My likeness and the likeness of people is like a man who kindled a fire. When it illuminated its surroundings, moths and winged insects began falling into it while the man tried hard to hold them back, yet they overpowered him and plunged into the flames."</li>
  <li><strong>He added:</strong> "I am catching you by the waists to rescue you from the Fire, saying: 'Keep away from the Fire!' Yet you break away from my hands and rush headlong into it!"</li>
</ul>`,
    summaryMessage: "Nabi (ﷺ) ki shafqat momineen ko aag se bachane ke liye koshish karti hai; itaat hi hifazat hai.",
    summaryMessageEnglish: "The Prophet's intense care strives to save us from destruction; adherence to him is salvation."
  },
  {
    id: 73,
    narrator: "Riwayat hai: Hazrat Abdullah bin Amr (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Abdullah bin Amr (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne haqiqi musalman aur muhajir ki azeem tareen tareef bayan farmayi.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Haqiqi Musalman woh hai jiski zaban aur jiske hath se doosre musalman mehfooz rahein."</li>
  <li><strong>Aap (ﷺ) ne mazeed farmaya:</strong> "Aur haqiqi Muhajir woh hai jo un tamaam cheezon ko chhod de jinse Allah Ta'ala ne mana farmaya hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) defined the true reality of a Muslim and an emigrant (Muhajir):</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "A true Muslim is the one from whose tongue and hands other Muslims are safe."</li>
  <li><strong>He added:</strong> "And a true Muhajir (emigrant) is the one who abandons all that Allah has forbidden."</li>
</ul>`,
    summaryMessage: "Musalman woh hai jo kisi ko takleef na de, aur gunah ko chhodna haqiqi hijrat hai.",
    summaryMessageEnglish: "A true believer protects others from harm; genuine migration is leaving sinful deeds."
  },
  {
    id: 74,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne aakhirat ki haulaaki aur ghaflat ki hansi par naseehat farmayi.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Agar tum woh haqaiq jaan lete jo main jaanta hoon, toh tum bohot kam hanste aur bohot zyada rote!"</li>
</ul>`,
    englishText: `<p>The Messenger of Allah (ﷺ) warned against unmindful laughter in light of eternal realities:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "If you knew that which I know, you would laugh little and weep much!"</li>
</ul>`,
    summaryMessage: "Aakhirat ki haibat aur azaab-e-Ilahi ka ilm insaan ke dil se be-fikri ko door kar deta hai.",
    summaryMessageEnglish: "Realizing the solemn realities of eternity awakens deep reflection and replaces frivolity."
  },
  {
    id: 75,
    narrator: "Riwayat hai: Hazrat Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Anas (رضي الله عنه) ne aakhirat ke ilm aur khauf ke mutalliq Rasoolullah (ﷺ) ka irshad naql farmaya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Agar tum woh baatein jaan lete jo mere ilm mein hain, toh tum bohot kam hanste aur bohot zyada rote!"</li>
</ul>`,
    englishText: `<p>Anas reported the sobering declaration of the Prophet (ﷺ) concerning the gravity of what is ahead:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "If you knew that which I know, you would laugh little and weep much!"</li>
</ul>`,
    summaryMessage: "Khauf-e-khuda aur aakhirat ki fikr insaan ko sanjeedah aur mutaqi banati hai.",
    summaryMessageEnglish: "Awareness of ultimate judgment nurtures piety and restrains careless amusement."
  },
  {
    id: 76,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Jannat aur Dozakh ke ird-gird ke pardoon ki haqeeqat bayan farmayi.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Jahannam ki aag ko nafsaani khwahishaat (shahawat) se gher diya gaya hai, aur Jannat ko na-gawariyon aur mashaqqaton (makarih) se gher diya gaya hai."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) revealed the trials surrounding the paths to Paradise and Hell:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "The Hellfire is veiled and surrounded by illicit desires and passions, while Paradise is surrounded by hardships and unpleasant trials."</li>
</ul>`,
    summaryMessage: "Nafs ki khwahishaat par qaboo paana Jannat ka raasta hai aur nafsparasti Jahannam ka.",
    summaryMessageEnglish: "Overcoming base desires through patience leads to Paradise, while chasing passions leads to ruin."
  },
  {
    id: 77,
    narrator: "Riwayat hai: Hazrat Abdullah bin Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (may Allah be pleased with him):",
    hinglishText: `<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) ne Jannat aur Dozakh ke qareeb hone ka zikr farmaya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Jannat tum mein se kisi ke bhi joote ke tasmey (shirak/shoe strap) se bhi zyada qareeb hai, aur isi tarah Jahannam ki aag bhi utni hi qareeb hai!"</li>
</ul>`,
    englishText: `<p>Abdullah bin Mas'ud conveyed the Prophet's profound reminder on the proximity of eternity:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Paradise is nearer to any of you than the leather strap of his shoe, and the Fire is just as close!"</li>
</ul>`,
    summaryMessage: "Neki aur badi ka faisla har lamhe ke intikhab par munhasir hai; aakhirat behad qareeb hai.",
    summaryMessageEnglish: "Both Paradise and Hellfire are as close as one's immediate choices and intentions."
  },
  {
    id: 78,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Labid shayar ke sab se sachhe sher ki tasdeeq farmayi.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Kisi shayar ne jo sab se sachha kalima (misra) kaha hai woh Labid shayar ka yeh sher hai:"</li>
  <li><strong>Sher:</strong> "<em>'Ala kullu shay'in ma khala Allaha batilu'</em> (Khabardar! Allah ke siwa har cheez fani aur baatil hai)."</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Aur Umayya bin Abi As-Salt qareeb tha ke Islam le aata."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) affirmed the truest line of poetry ever spoken by a poet:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "The truest verse ever uttered by a poet is that said by Labid:"</li>
  <li><strong>The poetic line:</strong> "<em>'Indeed, everything except Allah is perishable and false!'</em>"</li>
  <li><strong>He added:</strong> "And Umayya bin Abi As-Salt came very close to embracing Islam."</li>
</ul>`,
    summaryMessage: "Kainaat ki har cheez fana hone wali hai, sirf Allah Ta'ala ki Zaat baqi rehne wali hai.",
    summaryMessageEnglish: "All creation is transient; the Almighty Lord alone remains eternally absolute."
  },
  {
    id: 79,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: `<p>Rasoolullah (ﷺ) ne dunya ke maamlaat mein qana'at aur shukr-guzari ka behtareen nuskha sikhaya.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Jab tum mein se koi shakhs kisi aise shakhs ko dekhe jisko maal-o-daulat aur shakal-o-surat mein us par bartari di gayi ho, toh use chahiye ke woh us shakhs ki taraf nazar daale jo dunya ke aitbaar se usse kam-tar (neeche) darje par hai!"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) taught the golden remedy for gratitude and contentment in worldly matters:</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) said:</strong> "If any one of you looks at someone who has been favored over him in wealth and physical appearance, he should immediately look at those who are less favored than him!"</li>
</ul>`,
    summaryMessage: "Apne se kam haisiyat walon ko dekhna Allah ki naimaton ki qadardani sikhata hai.",
    summaryMessageEnglish: "Looking at those possessing less worldly gifts nurtures gratitude and prevents discontentment."
  },
  {
    id: 80,
    narrator: "Riwayat hai: Hazrat Abdullah bin Abbas (رضي الله عنهما) se:",
    narratorEnglish: "Narrated Ibn Abbas (may Allah be pleased with him):",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne apne Rab Tabaraka wa Ta'ala se riwayat karte hue a'maal ke likhe jaane ka qanoon bayan farmaya.</p>
<ul>
  <li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> "Beshak Allah Ta'ala ne nekion aur buraiyon ko likh diya hai, phir unki tafseel wazeh farmayi:"</li>
  <li><strong>Nekion ka badla:</strong> "Agar kisi bande ne neki ka irada kiya magar use na kar saka, toh Allah Apne paas uske liye poori ek neki likh deta hai. Aur agar usne irada kiya aur neki ko anjaam de diya, toh Allah uske liye 10 nekion se lekar 700 guna, balke usse bhi kahin zyada guna sawab likh deta hai!"</li>
  <li><strong>Buraiyon ka maamla:</strong> "Aur agar kisi ne burayi ka irada kiya magar use na kiya (Allah ke khauf se chhod diya), toh Allah Apne paas uske liye poori ek neki likh deta hai! Aur agar usne irada karke burayi ka irtikab kiya, toh Allah sirf ek hi burayi likhta hai (ya use bhi bakhsh deta hai)!"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) narrated from his Blessed Lord the divine law governing the recording of deeds:</p>
<ul>
  <li><strong>The Prophet (ﷺ) said:</strong> "Verily Allah has decreed good deeds and bad deeds, and then explained them clearly:"</li>
  <li><strong>Reward for righteousness:</strong> "If someone intends to perform a good deed but cannot carry it out, Allah writes it down with Himself as a complete good deed. If he intends it and then performs it, Allah writes it down with Himself as ten to seven hundred good deeds, or even multiplied many times more!"</li>
  <li><strong>Accounting of misdeeds:</strong> "And if someone intends to commit a bad deed but does not do it (refraining for Allah's sake), Allah writes it down with Himself as a full good deed! And if he intends it and commits it, Allah writes it down as only one single bad deed!"</li>
</ul>`,
    summaryMessage: "Allah ka azeem fazl hai ke nekiyon ka badla be-shumaar aur burayi par sirf barabar hisaab hai.",
    summaryMessageEnglish: "Allah's boundless grace multiplies good deeds hundreds-fold while restricting sins to single measure."
  }
];

