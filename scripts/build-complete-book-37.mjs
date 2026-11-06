// scripts/build-complete-book-37.mjs
// Book 37: Hiring (كتاب الإجارة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-37.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book37Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne amaanatdaar khazanchi ki fazilat bayan farmai:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Wo musalman khazanchi jo sachha aur imandaar ho, jo pura pura maal jaisa usko hukm diya gaya ho khushi-dili ke sath us shakhs ko de jise dene ka usko hukm mila hai, to wo bhi sadqah karne walon me se ek hai (yani usko bhi sawab me se hissa milta hai)."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) described the virtues of a trustworthy treasurer:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "The honest Muslim treasurer who willingly and completely pays out what he has been instructed to give to the designated recipient is counted among the two charitable persons (sharing in the divine reward)."</li>
</ul>`,
    summaryMessage: "Amaanatdaari se doosron ka maal unke haqdaaron tak pohchana bhi sadqe ki tarah ajar-o-sawab ka baais banta hai.",
    summaryMessageEnglish: "Faithfully and honestly dispensing entrusted wealth to its rightful recipients earns divine reward equivalent to personal charity."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    hinglishText: `<p>Main Ash'ari qabeele ke do aadmiyon ke sath Nabi Kareem (ﷺ) ki khidmat me hazir hua. Maine arz kiya: 'Mujhe nahi pata tha ke ye dono kisi ohde ya mulazmat ki talab lekar aaye hain.'</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> "Hargiz nahi! Hum apne is kaam (hukumat ya zimmedari) par kisi aise shakhs ko muqarrar nahi karte jo khud uski darkhwast kare ya uske liye lalach rakhta ho."</li>
</ul>`,
    englishText: `<p>Abu Musa reported: "I went to the Prophet (ﷺ) accompanied by two men from the Ash'ari tribe. I remarked, 'I was unaware that they came seeking governmental office or employment.'"</p>
<ul>
  <li><strong>Allah's Messenger (ﷺ) stated:</strong> "By Allah, we do not appoint to this governance anyone who asks for it or aggressively pursues it."</li>
</ul>`,
    summaryMessage: "Mansab aur ohde ki khud talab karna pasandeeda nahi; zimmedari unhi ko saupi jaye jo ahal aur be-tamah hon.",
    summaryMessageEnglish: "Public office and leadership should never be awarded to those who lobby for them, but rather to qualified, humble individuals."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne ambiya karam ki mehnat aur tawazu ka zikr farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Allah ne koi aisa nabi nahi bheja jisne bakriyan na charayi hon."</li>
  <li><strong>Sahaba ne arz kiya:</strong> "Aur kya aapne bhi ya Rasoolullah?"</li>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Haan! Main bhi ehle Makkah ke liye chand qeeraat (choti ujrat) ke ewaz bakriyan charaya karta tha."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) mentioned the humble manual labor of the prophets:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Allah never sent a prophet except that he shepherded sheep."</li>
  <li><strong>His companions asked:</strong> "Did you do so as well, O Messenger of Allah?"</li>
  <li><strong>He (ﷺ) replied:</strong> "Yes, I used to shepherd them for the people of Mecca in exchange for a few Qirats."</li>
</ul>`,
    summaryMessage: "Halal mehnat aur mashaqqat me koi aib nahi; tamam ambiya ne tawaazu aur mehnat ka amli namoona pesh farmaya.",
    summaryMessageEnglish: "Lawful manual labor carries absolute dignity; all prophets practically exemplified humility through honest work."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) aur Hazrat Abu Bakr (رضي الله عنه) ne hijrat ke safar ke liye Bani Ad-Dail qabeele ke ek mahir raastadikhane wale (guide) ko ujrat par rakha, jo us waqt Quraish ke mushrik deen par tha.</p>
<ul>
  <li><strong>Amaanat aur ahed:</strong> Un dono ne uspar bharosa kiya aur apni oontniyan uske hawaale kar dein, aur yeh tai hua ke teen raatein guzarne ke baad wo oontniyon ko Gaar-e-Saur (Cave of Thaur) lekar aaye.</li>
  <li><strong>Safar ka aaghaz:</strong> Teesre din subah wo shakhs unki oontniyan le aaya, aur wo dono 'Aamir bin Fuhairah aur us raastadikhane wale ke sath saahil-e-samandar ke raaste se Madinah Munawwarah rawana ho gaye.</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) narrated: "The Prophet (ﷺ) and Abu Bakr hired an expert guide from the tribe of Banu Ad-Dil to navigate their migration journey, even though he was adhering to the religion of the pagan Quraish."</p>
<ul>
  <li><strong>Trust and agreement:</strong> "Both trusted him and entrusted their riding camels to him, agreeing that he should bring the mounts to the Cave of Thaur after three nights had passed."</li>
  <li><strong>Commencing the voyage:</strong> "On the morning of the third day, he delivered their camels, and both set forth accompanied by 'Amir bin Fuhairah and the Dili guide along the coastal route."</li>
</ul>`,
    summaryMessage: "Kisi fani maharat ya dunyawe kamo me qabil-e-aitimad ghair-muslim ki khidmat ujrat par lena jaiz hai.",
    summaryMessageEnglish: "It is legally permissible to hire qualified non-Muslim specialists for technical guidance and worldly services based on proven trustworthiness."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) aur Hazrat Abu Bakr (رضي الله عنه) ne hijrat ke safar ke doraan ek mushrik mahir guide ko ujrat par rakha:</p>
<ul>
  <li><strong>Muahida:</strong> "Unhone Bani Ad-Dil ke ek mahir raahbar ko ujrat par liya jo kufaar-e-Quraish ke deen par tha. Un dono ne apni sawariyan uske hawaale keen aur ahed liya ke teesre din subah wo Gaar-e-Saur par oontniyan pohnchaye."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported regarding the Hijrah journey:</p>
<ul>
  <li><strong>The covenant:</strong> "Allah's Messenger (ﷺ) and Abu Bakr hired an expert guide from the tribe of Banu Ad-Dil who followed the pagan religion of Quraish. They entrusted their mounts to him upon the covenant that he would arrive with them at the Cave of Thaur on the morning of the third day."</li>
</ul>`,
    summaryMessage: "Muahide ke waqt aainda ki tareekh aur maqam tay karna uqood-e-ijarah (hiring contracts) ka zaroori hissa hai.",
    summaryMessageEnglish: "Clearly stipulating delivery schedules, future dates, and locations constitutes an essential requirement in service contracts."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Ya'la bin Umayyah (رضي الله عنه) se:",
    hinglishText: `<p>Maine Rasoolullah (ﷺ) ke sath Ghazwa-e-Tabuk (Jaish-ul-Usrah) me shirkat ki, aur mere nazdeek yeh mera behtareen amal tha. Mera ek mazdoor (mulazim) tha jiska kisi shakhs se jhagda ho gaya. Unme se ek ne doosre ki ungli daanton se kaat li, to doosre ne apni ungli kheenchi jisse pehle wale ke aage ke daant toot gaye.</p>
<ul>
  <li><strong>Rasoolullah (ﷺ) ka faisla:</strong> "Wo shakhs Nabi Kareem (ﷺ) ki khidmat me muawze ka mutalba lekar aaya, to Aap (ﷺ) ne uska daawa baatil qarar diya aur farmaya: 'Kya tu chahta tha ke wo apni ungli tere munh me chhod deta taake tu use oont ki tarah chaba dale?' (Yani jurm karne wale ka nuqsan hudood-e-difa me hone par koi qisas ya diyat nahi)."</li>
</ul>`,
    englishText: `<p>Ya'la bin Umayyah (رضي الله عنه) reported: "I participated in the expedition of Tabuk (Jaish-ul-'Usrah) alongside the Prophet (ﷺ), which I consider my most cherished deed. I had an employee who fought with a man; one bit the other's finger, whereupon the victim pulled his hand away, causing the biter's front tooth to dislodge."</p>
<ul>
  <li><strong>The Prophet's verdict:</strong> "The injured biter appealed to the Prophet (ﷺ) for compensation, but he dismissed the suit, saying: 'Did you expect him to leave his finger in your mouth for you to chew like a stallion camel?' (No indemnity is owed when an aggressor is harmed in self-defense)."</li>
</ul>`,
    summaryMessage: "Zati difa (self-defense) ke dauran agar zalim ya hamlawar ko chot lag jaye to uska koi muawza ya qisas nahi hota.",
    summaryMessageEnglish: "Legitimate self-defense does not incur civil liability or retaliation when an aggressor is injured while executing an assault."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Ubayy bin Ka'b (رضي الله عنه) se:",
    hinglishText: `<p>Hazrat Musa aur Khidr (عليهما السلام) ke waqiye ke silsile me Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Diwar ki tameer:</strong> "Dono chalte rahe yahan tak ke wo ek deewar ke paas pohnche jo girne ke qareeb thi, to Hazrat Khidr ne apne haathon se use theek kar ke seedha khada kar diya."</li>
</ul>`,
    englishText: `<p>Relating the narrative of Moses and Al-Khadir (peace be upon them), Allah's Messenger (ﷺ) said:</p>
<ul>
  <li><strong>Repairing the wall:</strong> "Both proceeded until they approached a crumbling wall about to collapse, whereupon Al-Khadir set it upright with his own hands."</li>
</ul>`,
    summaryMessage: "Bila maawza bhalai karna ya kisi girte hue maqam ko theek karna nek tabiyat aur ahsan ka aala darja hai.",
    summaryMessageEnglish: "Performing altruistic labor to prevent harm without demanding remuneration represents exceptional righteousness and benevolence."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne ummat-e-Muslimah ki misaal mazdooron ke zariye bayan farmai:</p>
<ul>
  <li><strong>Misaal ka bayaan:</strong> "Tumhari aur do kitabon (Yahood-o-Nasara) ke logon ki misaal aisi hai jaise kisi shakhs ne mazdoor rakhe aur kaha: 'Subah se dopahar tak ek ek qeeraat par kaun kaam karega?' To Yahood ne kaam kiya. Phir usne pucha: 'Dopahar se Asr tak ek ek qeeraat par kaun kaam karega?' To Nasara ne kaam kiya. Phir usne kaha: 'Asr se sooraj doobne tak do do qeeraat par kaun kaam karega?' To tum (Musalmanon) ne wo kaam anjaam diya."</li>
  <li><strong>Aitraz aur jawab:</strong> "Is par Yahood aur Isaai naraz hue aur kehne lage: 'Humne zyada mehnat ki lekin ujrat kam mili!' Allah Ta'ala ne farmaya: 'Kya Maine tumhare haq me se kuch kami ki?' Unhone kaha: 'Nahi.' Allah Ta'ala ne farmaya: 'Yeh Mera fazl hai, Main jise chahta hoon ataa farmata hoon.'"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) illustrated the status of the Muslim Ummah through the parable of hired laborers:</p>
<ul>
  <li><strong>The parable:</strong> "Your example in comparison to the people of the two previous Scriptures (Jews and Christians) is like a man who employed workers, asking: 'Who will work for me from dawn till midday for one Qirat each?' The Jews worked. He then asked: 'Who will work from midday until the 'Asr prayer for one Qirat each?' The Christians fulfilled it. He then announced: 'Who will work from 'Asr until sunset for two Qirats each?' You, Muslims, completed that task."</li>
  <li><strong>The objection and divine reply:</strong> "The Jews and Christians protested: 'We worked more hours yet received lesser wages!' Allah asked: 'Did I withhold anything of your agreed due?' They conceded: 'No.' Allah proclaimed: 'This is My favor; I bestow it upon whomsoever I will.'"</li>
</ul>`,
    summaryMessage: "Ummat-e-Muhammadiyyah ka ajar kam waqt me bhi zyada hai; fazl aur ajar Allah ke dasta-e-qudrat me hai.",
    summaryMessageEnglish: "The Muslim Ummah receives multiplied blessings for sincere deeds despite shorter eras, reflecting Allah's sovereign grace."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abdullah bin Umar bin Al-Khattab (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Ujrat aur fazilat:</strong> "Tumhari misaal aur Yahood-o-Nasara ki misaal aisi hai jaise ek shakhs ne mazdooron ko ujrat par rakha aur kaha: 'Kaun dopahar tak ek ek qeeraat par mere liye kaam karega?' Yahood ne dopahar tak ek ek qeeraat par kaam kiya. Phir Isaaiyon ne Asr tak ek ek qeeraat par kaam kiya. Aur ab tum Musalman Asr se maghrib tak do do qeeraat par kaam kar rahe ho."</li>
  <li><strong>Allah ka Insaaf:</strong> "Yahood aur Nasara naraz ho kar bole: 'Humne mehnat zyada ki aur ujrat kam mili!' Malik (Allah) ne pucha: 'Kya Maine tumhare haq me koi kami ki?' Unhone kaha: 'Hargiz nahi!' Farmaya: 'Yeh Mera fazl hai, Main jise chahun ata farmaon.'"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) stated:</p>
<ul>
  <li><strong>Wages and divine favor:</strong> "The example of you and the Jews and Christians is like a man who hired laborers, asking: 'Who will work up to midday for one Qirat each?' The Jews worked until midday for one Qirat each; then the Christians worked until 'Asr for one Qirat each; and you Muslims work from 'Asr until sunset for two Qirats each."</li>
  <li><strong>Divine justice:</strong> "The Jews and Christians complained: 'We toiled longer but received lesser reward.' The Master (Allah) asked: 'Have I usurped any part of your earned entitlement?' They replied: 'Not at all.' He declared: 'That is My grace, which I grant to whomever I wish.'"</li>
</ul>`,
    summaryMessage: "Muahide ke mutabiq poora ajar milne ke baad kisi doosre ko zyada inaam milne par hasad nahi karna chahiye.",
    summaryMessageEnglish: "When agreed contractual wages are fulfilled without deficit, one must rejoice rather than envy additional divine gifts given to others."
  },
  {
    id: 10,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farmaya ke Allah Ta'ala ka farman-e-aalishan hai:</p>
<ul>
  <li><strong>Teen shakhs jinse Allah dushmani karega:</strong> "Qayamat ke din Main teen qisam ke logon ka dushman (mudda'i) banunga: Ek wo shakhs jisne Mere Naam par ahed kiya phir dhoka diya; doosra wo jisne kisi azaad insaan ko bech kar uski qeemat khai; aur teesra wo shakhs jisne kisi mazdoor ko ujrat par rakha, usse pura kaam liya lekin uski mehnat ki ujrat ada na ki!"</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) stated that Allah the Exalted said:</p>
<ul>
  <li><strong>Three adversaries of Allah on Judgment Day:</strong> "I will be the adversary of three persons on the Day of Resurrection: one who makes a covenant in My Name and then acts treacherously; one who sells a free person into slavery and consumes the proceeds; and one who employs a laborer, takes full work from him, and withholds his earned wages!"</li>
</ul>`,
    summaryMessage: "Mazdoor ka paseena khushk hone se pehle uski poori ujrat ada karna farz hai; ujrat maarna sakht tareen gunah-e-kabeera hai.",
    summaryMessageEnglish: "Withholding a laborer's earned compensation is a grave mortal sin against which Almighty Allah personally retaliates on Judgment Day."
  },
  {
    id: 11,
    narrator: "Riwayat hai: Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Musalmanon, Yahood aur Nasara ki misaal:</strong> "Musalmanon, Yahood aur Isaaiyon ki misaal us shakhs ki tarah hai jisne subah se raat tak ek tay shuda ujrat par mazdoor rakhe. Unhone aadhi dopahar tak kaam kiya aur kehne lage: 'Hamein tumhari ujrat ki zaroorat nahi, aur jo humne kaam kiya wo bekar gaya.' Maalik ne kaha: 'Aisa na karo, baaqi kaam poora karo aur apni poori ujrat le lo.' Magar unhone inkar kiya aur chale gaye."</li>
  <li><strong>Doosra aur teesra giroh:</strong> "Phir usne doosre mazdoor bulaye aur kaha: 'Din ka baaqi hissa pura karo, tumhe wahi ujrat milegi jo pehlo ke liye muqarrar thi.' Unhone Asr ki namaz tak kaam kiya aur unhone bhi kaam chhod diya. Aakhir me maalik ne ek aur giroh ko suraj ghurub hone tak ke liye rakha; unhone kaam mukammal kiya aur dono pehle girohon ki barabar mukammal ujrat pa li. Yehi misaal hai Musalmanon ki jinhone is Noor (Islam) ko qabool kiya."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) said:</p>
<ul>
  <li><strong>The parable of the three communities:</strong> "The example of Muslims, Jews, and Christians is like a man who employed workers from morning till night for fixed wages. They laboured until midday, then announced: 'We have no need for your wages, and our work is void.' The master urged: 'Do not abandon it; finish the remaining work and collect full pay.' Yet they refused and left."</li>
  <li><strong>Subsequent workers:</strong> "He then hired two subsequent workers offering the original full wage for completing the remainder of the day. They laboured until 'Asr and also quit prematurely. Finally, he hired a third group who persevered until sunset; they earned the complete wages intended for both preceding groups. That is the similitude of Muslims who embraced this Divine Light."</li>
</ul>`,
    summaryMessage: "Amal me istiqamat aur khatima bil-khair asal cheez hai; shuru me josh dikha kar chhodne wale ajar se mehroom reh jaate hain.",
    summaryMessageEnglish: "Steadfast persistence to the very conclusion of righteous deeds guarantees the full fruition of divine compensation."
  },
  {
    id: 12,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Maine Rasoolullah (ﷺ) ko farmate hue suna: "Pichli ummaton ke teen aadmi safar par nikle yahan tak ke raat hone par unhone ek ghaar (cave) me panaah li. Pahad se ek badi chattaan giri aur ghaar ka munh band ho gaya. Unhone aapas me kaha ke apne nek aur khalis aamal ka waseela dekar Allah se dua karo."</p>
<ul>
  <li><strong>Pehle shakhs ka waseela:</strong> "Pehle ne apne boodhe walidain ki khidmat aur bacchon se pehle unhe doodh pilane ka waseela diya, to chattaan thodi si khisaki."</li>
  <li><strong>Doosre shakhs ka waseela:</strong> "Doosre ne apni chachazad behan se shadeed mohabbat aur gunah par poori qudrat ke bawajood Allah ke khauf se pak-daaman rehne ka waseela diya, to chattaan thodi aur khisaki."</li>
  <li><strong>Teesre shakhs (amanatdaar malik) ka waseela:</strong> "Teesre ne arz kiya: 'Aye Allah! Maine mazdoor rakhe the aur sabko unki ujrat di, siwaye ek shakhs ke jo apni ujrat chhod kar chala gaya. Maine uski ujrat ko tijarat me lagaya jisse bahut maal jama ho gaya. Barson baad jab wo lout kar aaya aur usne apni ujrat maangi, to maine kaha: Yeh saare oont, gaaye, bakriyan aur ghulam jo tum dekh rahe ho sab tumhara hai! Usne kaha: Mazaq na karo. Maine kaha: Main mazaq nahi kar raha. Chunanche wo sab le gaya aur kuch na chhoda. Aye Allah! Agar maine yeh Teri raza ke liye kiya to hamein is museebat se nijaat de!' Chunanche chattaan poori hat gayi aur wo teeno baher nikal aaye."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) narrated that Allah's Messenger (ﷺ) said: "Three men from earlier generations entered a cave for shelter when a boulder rolled down from the mountain, sealing the cave's opening. They realized that nothing could deliver them except supplication through their sincere righteous deeds."</p>
<ul>
  <li><strong>The first righteous deed:</strong> "The first invoked his filial piety, prioritizing feeding his aged parents before his own children, causing the stone to dislodge slightly."</li>
  <li><strong>The second righteous deed:</strong> "The second invoked his ultimate chastity in abstaining from fornication despite passionate infatuation out of fear of Allah, shifting the boulder further."</li>
  <li><strong>The third righteous deed (the honest employer):</strong> "The third prayed: 'O Allah, I hired laborers and compensated all except one who abandoned his wage. I invested his wages until vast flocks accumulated. Years later he returned demanding his pay; I granted him the entire multitude of camels, cattle, sheep, and herdsmen. He drove everything away without dispute. If I acted solely seeking Your Pleasure, deliver us!' The boulder cleared completely, and they walked out unhindered."</li>
</ul>`,
    summaryMessage: "Amaanatdaari, walidain ki khidmat aur gunah se parhez aisi nekiyan hain jo dunya aur aakhirat ki har museebat se nijaat dilati hain.",
    summaryMessageEnglish: "Investing an employee's abandoned wages with pristine fidelity yields miraculous divine relief from insurmountable crises."
  },
  {
    id: 13,
    narrator: "Riwayat hai: Abu Mas'ud Al-Ansari (رضي الله عنه) se:",
    hinglishText: `<p>Jab Rasoolullah (ﷺ) hamein sadqah karne ka hukm farmate to hum bazaar jate aur bojh uthane (palle-daari) ki mazdoori karte taake ek mudd (galla) kama kar sadqah kar sakein.</p>
<ul>
  <li><strong>Mehnat ka jazba:</strong> "Aur aaj unhi me se baz log aise hain jinke paas ek ek laakh dirham ya dinaar maujood hain."</li>
</ul>`,
    englishText: `<p>Abu Mas'ud Al-Ansari (رضي الله عنه) reported: "Whenever Allah's Messenger (ﷺ) commanded us to contribute in charity, we would proceed to the marketplace and labor as porters carrying burdens to earn even a Mudd of foodstuffs to give away."</p>
<ul>
  <li><strong>Generosity and labor:</strong> "Yet today, some of those very individuals possess wealth amounting to a hundred thousand dirhams or dinars."</li>
</ul>`,
    summaryMessage: "Sadqe ke liye mehnat-o-mazdoori karna Sahaba-e-Karam ka azeem tareeqah tha; thodi halal kamaai ka sadqah bhi azeem sawab rakhta hai.",
    summaryMessageEnglish: "Physical manual labor undertaken specifically to earn charitable offerings reflects the lofty spiritual zeal of the Prophet's companions."
  },
  {
    id: 14,
    narrator: "Riwayat hai: Tawus (رحمه الله) se:",
    hinglishText: `<p>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya: 'Nabi Kareem (ﷺ) ne qaaflon ko aage badh kar raste me lene se mana farmaya, aur yeh hukm diya ke koi shehri kisi dehati ka maal na beche.'</p>
<ul>
  <li><strong>Dallali ki wazahat:</strong> "Maine Ibn Abbas se pucha: 'Iska kya matlab hai ke shehri dehati ka maal na beche?' Unhone farmaya: 'Wo dehati ke liye dallaal (broker/middleman) na bane (balke bazaar me aam logon ko sasti cheez khareedne de).'"</li>
</ul>`,
    englishText: `<p>Tawus (رحمه الله) narrated: "Ibn 'Abbas (رضي الله عنهما) stated: 'The Prophet (ﷺ) forbade intercepting merchant caravans prior to market arrival, and ordained that no townsman should sell goods on behalf of a bedouin.'"</p>
<ul>
  <li><strong>Brokerage clarified:</strong> "I inquired from Ibn 'Abbas: 'What is the implication of a townsman selling on behalf of a bedouin?' He clarified: 'He should not act as a commissioned broker for him (preventing artificial price inflation).'"</li>
</ul>`,
    summaryMessage: "Bazaar ke fitri nizam ko chalne diya jaye; ghair-zaroori dallali se cheezon ko mehanga karna mana hai.",
    summaryMessageEnglish: "Markets should operate organically without artificial price hikes orchestrated by speculative intermediaries."
  },
  {
    id: 15,
    narrator: "Riwayat hai: Khabbab bin Al-Aratt (رضي الله عنه) se:",
    hinglishText: `<p>Main lohar (blacksmith) ka kaam karta tha aur maine Aas bin Wail ke liye lohe ka kaam kiya. Jab mera kuch qarz (ujrat) uspar baaqi reh gaya to main usse talab karne gaya.</p>
<ul>
  <li><strong>Munkir ka takabbur:</strong> "Usne kaha: 'Main tumhe us waqt tak ujrat nahi dunga jab tak tum Muhammad (ﷺ) ka inkar na kar do!' Maine kaha: 'Khuda ki qasam! Main Muhammad (ﷺ) ka inkar hargiz nahi karunga yahan tak ke tu mar jaye aur phir doobaara zinda kiya jaye.'"</li>
  <li><strong>Aas ka mazaq:</strong> "Usne mazaq udate hue kaha: 'Kya main marne ke baad dobara zinda honga? To phir wahan mere paas maal aur aulaad hogi, tab main aakar tumhara qarz chukaunga!' Is par Allah Ta'ala ne Surah Maryam ki aayat nazil farmai: 'Kya tumne us shakhs ko dekha jisne Hamari aayaton ka inkar kiya aur kaha ke mujhe maal aur aulad zaroor milenge...'"</li>
</ul>`,
    englishText: `<p>Khabbab bin Al-Aratt (رضي الله عنه) narrated: "I was a blacksmith and manufactured items for Al-'As bin Wa'il. When an outstanding debt for my labor accrued, I approached him demanding payment."</p>
<ul>
  <li><strong>The pagan's blackmail:</strong> "He retorted: 'I will never pay you until you renounce Muhammad!' I replied: 'By Allah, I shall never disbelieve in Muhammad until you die and are resurrected!'"</li>
  <li><strong>Arrogant mockery:</strong> "He mocked: 'Will I indeed be resurrected after death? In that world I will possess abundant wealth and children, and I will pay your wages then!' Whereupon Allah revealed in Surah Maryam: 'Have you seen the one who disbelieved in Our verses and said, \"I will surely be given wealth and children\"?'"</li>
</ul>`,
    summaryMessage: "Imaan aur aqeedah dunya ke kisi bhi maal aur ujrat se lakh guna azeem hai; aakhirat me zalimon ka takabbur khaak me mil jayega.",
    summaryMessageEnglish: "Faith in the Prophet (ﷺ) transcends all worldly dues; persecutors who scoff at resurrection will face eternal accountability."
  },
  {
    id: 16,
    narrator: "Riwayat hai: Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    hinglishText: `<p>Sahaba-e-Karam ki ek jamat safar par gayi aur ek Arab qabeele ke paas pohnchi aur mehmani ki darkhwast ki, magar unhone mehman-nawazi se inkar kar diya. Ittefaq se us qabeele ke sardaar ko saanp ya bichhoo ne kaat liya aur unka koi ilaaj kaargar na hua. Wo Sahaba ke paas aaye aur madad maangi.</p>
<ul>
  <li><strong>Dam par ujrat ki shart:</strong> "Ek Sahabi ne farmaya: 'Haan, Allah ki qasam main dam kar sakta hoon, lekin tumne hamari mehmani se inkar kiya tha, isliye jab tak tum koi ujrat muqarrar na karo main dam nahi karunga.' Chunanche unhone bakriyon ke ek galle par maahida kar liya."</li>
  <li><strong>Surah Al-Fatiha se shifa:</strong> "Sahabi ne Surah Al-Fatiha padh kar us sardaar par dam kiya, to wo fauran aise theek ho gaya jaise rassi se azaad ho gaya ho aur chalne laga. Qabeele walon ne unki muqarrara ujrat ada kar di."</li>
  <li><strong>Nabi Kareem (ﷺ) ki tasdeeq:</strong> "Jab Madinah aakar Rasoolullah (ﷺ) ko yeh waqia sunaya gaya to Aap (ﷺ) ne daryaft farmaya: 'Tumhe kaise maloom hua ke Surah Fatiha ruqyah (dam) hai?' Phir Aap (ﷺ) ne tabassum farmate hue farmaya: 'Tumne bilkul durust kiya, in bakriyon ko aapas me baant lo aur ek hissa mere liye bhi rakho!'"</li>
</ul>`,
    englishText: `<p>Abu Sa'id Al-Khudri (رضي الله عنه) reported: "A party of the Prophet's companions traveled until they stayed near an Arab tribe and requested hospitality, but were refused. Subsequently, the chieftain of the tribe was bitten by a venomous snake or stung by a scorpion, and no antidote proved effective. Desperate, they approached the companions seeking a cure."</p>
<ul>
  <li><strong>Conditioning Ruqya upon remuneration:</strong> "One companion declared: 'By Allah, I can perform spiritual healing (Ruqya), yet because you denied us hospitality, I will not recite until you assign us a fixed wage.' They agreed upon a flock of sheep."</li>
  <li><strong>Healing via Surah Al-Fatihah:</strong> "He recited Surah Al-Fatihah and blew over the chief, who immediately recovered as if untied from bonds, walking vigorously without pain. They delivered the promised flock."</li>
  <li><strong>Prophetic affirmation:</strong> "Upon narrating the incident to Allah's Messenger (ﷺ), he smiled and remarked: 'How did you know that Surah Al-Fatihah is an effective Ruqya? You acted correctly. Apportion the flock among yourselves and assign a share for me as well.'"</li>
</ul>`,
    summaryMessage: "Shari' dam (Ruqyah) ke zariye shifa talab karna aur uspar jaiz ujrat lena deen me mutlaqan jaiz aur durust hai.",
    summaryMessageEnglish: "Reciting legitimate Quranic spiritual incantations (Ruqya) and receiving lawful compensation for such healing is wholly permissible."
  },
  {
    id: 17,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Abu Taibah (رضي الله عنه) ne Nabi Kareem (ﷺ) ko pachhna (hijamah/cupping) lagaya:</p>
<ul>
  <li><strong>Ujrat aur sifarish:</strong> "Nabi Kareem (ﷺ) ne unhe ek ya do saa' anaaj ujrat ke taur par ata farmaya, aur unke malikon se sifarish farmai ke unpar muqarrar karda khiraaj (tax) me kami kar dein."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported regarding cupping (Hijamah):</p>
<ul>
  <li><strong>Wages and relief:</strong> "Abu Taibah cupped the Prophet (ﷺ), whereupon the Prophet ordered that he be compensated with one or two Sa's of foodstuff, and he interceded with his masters to reduce the tax levy imposed upon him."</li>
</ul>`,
    summaryMessage: "Hijamah (cupping) lagwane par tabeeb ko munasib ujrat dena aur mehnatkashon ke bojhon ko kam karwana sunnat hai.",
    summaryMessageEnglish: "Compensating medical practitioners for cupping therapies and advocating compassion for burdened workers reflects authentic Prophetic etiquette."
  },
  {
    id: 18,
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne jab pachhna (hijamah) lagwaya to uski ujrat ke mutalliq riwayat:</p>
<ul>
  <li><strong>Ujrat ki adaigi:</strong> "Nabi Kareem (ﷺ) ne hijamah lagwaya aur pachhna lagane wale shakhs ko uski ujrat ada farmai."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Payment of wages:</strong> "The Prophet (ﷺ) underwent cupping, and he paid the cupper his earned wages."</li>
</ul>`,
    summaryMessage: "Tibb aur ilaaj karne wale ki mehnat ka pura haq ada karna sunnat-e-Nabawi hai.",
    summaryMessageEnglish: "Duly paying medical service providers their earned remuneration is an established Sunnah of the Prophet (ﷺ)."
  },
  {
    id: 19,
    narrator: "Riwayat hai: Abdullah bin Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Pachhna lagane wale ki ujrat ke jaiz hone ke mutalliq Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</p>
<ul>
  <li><strong>Halaal ujrat:</strong> "Nabi Kareem (ﷺ) ne pachhna lagwaya aur hajjam (cupper) ko uski ujrat ada farmai. Agar yeh kamai makrooh ya haram hoti to Aap (ﷺ) hargiz usko ujrat na dete."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Abbas (رضي الله عنهما) remarked concerning medical wages:</p>
<ul>
  <li><strong>Lawful earnings:</strong> "The Prophet (ﷺ) had cupping performed and paid the cupper his wage. Had such compensation been forbidden or disliked, he would never have given it to him."</li>
</ul>`,
    summaryMessage: "Ilaj-o-mualja aur hijamah ki kamai paak aur halal hai kyunki Rasoolullah (ﷺ) ne khud ise ada farmaya.",
    summaryMessageEnglish: "Earnings from cupping and therapeutic care are halal and permissible, as evidenced by the Prophet's direct payment."
  },
  {
    id: 20,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ke aala akhlaq aur mazdooron ke huqooq ke baare me:</p>
<ul>
  <li><strong>Haq-talfi se paak seerat:</strong> "Nabi Kareem (ﷺ) pachhna (hijamah) lagwate the aur Aap (ﷺ) ne kabhi kisi shakhs ki ujrat nahi roki (balke hamesha pura ajar ada farmaya)."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) narrated concerning the Prophet's character:</p>
<ul>
  <li><strong>Unyielding fairness:</strong> "The Prophet (ﷺ) used to receive cupping therapy and would never withhold the wage of any individual."</li>
</ul>`,
    summaryMessage: "Kisi shakhs ki mehnat ki ujrat me der karna ya kami karna Nabi Kareem (ﷺ) ke uswah ke khilaf hai.",
    summaryMessageEnglish: "Promptly and fully remunerating any hired service is an inviolable Islamic ethical standard modeled by the Prophet."
  },
  {
    id: 21,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Pachhna lagane wale ghulam ki ujrat aur uske khiraaj me riaayat:</p>
<ul>
  <li><strong>Khidmat aur dua:</strong> "Nabi Kareem (ﷺ) ne ek ghulam ko bulwaya jo pachhna lagane ka pesha karta tha, usne Aap (ﷺ) ko hijamah lagaya. Aap (ﷺ) ne use ek ya do saa' ya ek do mudd anaaj ujrat dene ka hukm farmaya, aur uske malikon se uske rozana khiraaj me kami karne ki sifarish farmai."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) narrated:</p>
<ul>
  <li><strong>Service and leniency:</strong> "The Prophet (ﷺ) summoned a slave who was a cupper by profession, who then cupped him. The Prophet (ﷺ) ordered that he be given one or two Sa's (or Mudds) of grain as wages, and interceded with his masters to lessen his mandatory daily levy."</li>
</ul>`,
    summaryMessage: "Khadimeen aur kamzor tabqaat ke bojh ko kam karne ke liye unke zimmedaron se husn-e-sulook ki sifarish karna azeem neki hai.",
    summaryMessageEnglish: "Advocating relief and tax concessions for subjugated workers reflects genuine Prophetic compassion and social justice."
  },
  {
    id: 22,
    narrator: "Riwayat hai: Abu Mas'ud Al-Ansari (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne teen qisam ki haram kamaiyon se mana farmaya:</p>
<ul>
  <li><strong>Mamnua kamaiyan:</strong> "Rasoolullah (ﷺ) ne kutte ki qeemat lene, badkaar aurat ki kamai (zina ki ujrat), aur kahanat (najoomi/soothsayer ki ujrat) se mana farmaya."</li>
</ul>`,
    englishText: `<p>Abu Mas'ud Al-Ansari (رضي الله عنه) reported:</p>
<ul>
  <li><strong>Forbidden revenues:</strong> "Allah's Messenger (ﷺ) strictly prohibited taking the price of a dog, the earnings of prostitution, and the fees paid to a soothsayer or fortune-teller."</li>
</ul>`,
    summaryMessage: "Zina, kahanat (future batana) aur najazat par mabni kamai qatai tor par haram aur napaak hai.",
    summaryMessageEnglish: "Earnings derived from sexual exploitation, fortune-telling, and impermissible sales are strictly unlawful in Islamic jurisprudence."
  },
  {
    id: 23,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Laundiyon ki ghalat kamai ke mutalliq Hadees-e-Mubarak:</p>
<ul>
  <li><strong>Fahash ki kamai par pabandi:</strong> "Nabi Kareem (ﷺ) ne laundiyon ki badkaari aur fahash ke zariye kamai lene se qatai tor par mana farmaya."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported:</p>
<ul>
  <li><strong>Prohibition of exploitative earnings:</strong> "The Prophet (ﷺ) absolutely prohibited the immoral earnings of female-slaves (acquired through prostitution or indecent means)."</li>
</ul>`,
    summaryMessage: "Kisi aurat ya mat-ohat ko fahash aur na-jaiz kamon par majboor kar ke uski kamai khana sakht haraam hai.",
    summaryMessageEnglish: "Exploiting vulnerable individuals through immoral vocations to confiscate their revenue is thoroughly condemned."
  },
  {
    id: 24,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne janwaron ki jodi lagane (pairing) ki ujrat ke mutalliq farmaya:</p>
<ul>
  <li><strong>Qurfa-e-Fahl ki mumanat:</strong> "Nabi Kareem (ﷺ) ne nar janwar (nar oont ya ghode) ko mada par chadhane (pairing/breeding) ki ujrat lene se mana farmaya."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Breeding fees prohibited:</strong> "The Prophet (ﷺ) forbade charging a fee for animal copulation (breeding stallion services)."</li>
</ul>`,
    summaryMessage: "Janwaron ki nasl-kashi ke liye bila-muawza madad karna aam bhalai ka hissa hai; iski ujrat lena mana hai.",
    summaryMessageEnglish: "Providing livestock for natural breeding should be offered as mutual community assistance without charging commercial fees."
  },
  {
    id: 25,
    narrator: "Riwayat hai: Abdullah bin Umar (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Khaibar ki zameen ka maahida farmaya:</p>
<ul>
  <li><strong>Muzara'at ka ahed:</strong> "Rasoolullah (ﷺ) ne Khaibar ki zameen wahan ke Yahood ko is shart par saupi ke wo isme mehnat aur kheti-baari karenge aur pedawaar (phal aur fasal) ka aadha hissa unka hoga."</li>
  <li><strong>Ahed ki baqadastgi:</strong> "Hazrat Ibn Umar (رضي الله عنهما) ne wazahat farmai ke yeh maamla Rasoolullah (ﷺ) ke daur me, Hazrat Abu Bakr ke daur me, aur Hazrat Umar ke daur ke shuru me barqarar raha yahan tak ke Hazrat Umar ne unhe jala-watan farmaya."</li>
</ul>`,
    englishText: `<p>Abdullah bin 'Umar (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>Agricultural partnership (Muzara'ah):</strong> "Allah's Messenger (ﷺ) leased the arable land of Khaibar to its Jewish inhabitants to cultivate, granting them half of whatever crops or fruits were yielded."</li>
  <li><strong>Historical continuation:</strong> "Ibn 'Umar added that this shared-crop tenancy persisted during the lifetime of the Prophet (ﷺ), throughout the caliphate of Abu Bakr, and into the early caliphate of 'Umar until the evacuation."</li>
</ul>`,
    summaryMessage: "Zameen ko hisse-daari (aadhi ya mutayyina fasal) par kheti ke liye dena jaiz maeeshat ka ahem hissa hai.",
    summaryMessageEnglish: "Leasing agricultural acreage under profit-and-crop-sharing arrangements (Muzara'ah) is a valid, productive economic contract."
  }
];

const hadithMap = new Map(book37Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Nek aur amaanatdaar shakhs ko ujrat par rakhna",
    introHinglish: "Allah Ta'ala ka farman: '...Beshak behtareen shakhs jise aap ujrat par rakhein wo hai jo taaqatwar aur amaanatdaar ho.' (Surah Al-Qasas 28:26). Aur sachhe khazanchi ka bayan, aur kisi aise shakhs ko mulazim na rakhna jo khud ohde aur nokri ke peeche pada ho."
  },
  2: {
    titleHinglish: "Qeeraat (ujrat) ke ewaz bakriyan charana"
  },
  3: {
    titleHinglish: "Musalmanon ka mushrikeen ko ujrat par rakhna",
    introHinglish: "Aur Nabi Kareem (ﷺ) ne Khaibar ke Yahood ko zameen ki seenchai aur kheti ke liye ujrat par rakha tha."
  },
  4: {
    titleHinglish: "Kisi ko teen din, ek maah ya ek saal baad kaam shuru karne ke liye ujrat par rakhna jaiz hai"
  },
  5: {
    titleHinglish: "Jihaad me khidmat ke liye mazdoor rakhna"
  },
  6: {
    titleHinglish: "Jab koi kisi shakhs ko ujrat par rakhe",
    introHinglish: "(Yeh jaiz hai jab wo Allah ke is farman ka lihaaz rakhe): Hazrat Shoaib ne farmaya: 'Main chahta hoon ke apni in do betiyon me se ek ka nikah tumse kar doon... Allah hamari is baat par gawah hai.' (Surah Al-Qasas 28:27-28)."
  },
  7: {
    titleHinglish: "Girne wali deewar ki marammat ke liye kisi ko ujrat par lagana"
  },
  8: {
    titleHinglish: "Dopahar tak ke liye mazdoori karwana"
  },
  9: {
    titleHinglish: "Asr tak ke liye mazdoori karwana"
  },
  10: {
    titleHinglish: "Mazdoor ki ujrat rokne wale ka sakht gunah"
  },
  11: {
    titleHinglish: "Asr se raat tak ke liye mazdoori karwana"
  },
  12: {
    titleHinglish: "Mazdoor agar apni ujrat chhode to malik ka us raqam ko tijarat me laga kar badhana"
  },
  13: {
    titleHinglish: "Apni peeth par bojh utha kar mazdoori karna aur uski kamai se sadqah karna"
  },
  14: {
    titleHinglish: "Dallaal (broker) ki ujrat ka bayan",
    introHinglish: "Ibn Sirin, 'Ata, Ibrahim aur Hasan Basri ne dallali ki ujrat me koi haraj nahi samjha. Ibn Abbas ne farmaya: 'Agar koi kahe ke yeh kapda itni qeemat par becho aur jo zyada mile wo tumhara hai, to isme koi haraj nahi.' Ibn Sirin ne farmaya: 'Musalman apni tay shuda sharton ke paband hain.'"
  },
  15: {
    titleHinglish: "Mushrikeen ke paas ujrat par kaam karna"
  },
  16: {
    titleHinglish: "Ruqyah (dam) par ujrat lena"
  },
  17: {
    titleHinglish: "Ghulam par malik ki taraf se muqarrar karda rozana khiraaj (tax)"
  },
  18: {
    titleHinglish: "Pachhna (hijamah/cupping) lagane wale ki ujrat ka bayan"
  },
  19: {
    titleHinglish: "Khadim ke khiraaj me kami karne ke liye uske malik se sifarish karna"
  },
  20: {
    titleHinglish: "Zina aur fahaash kamai ki mumanat",
    introHinglish: "Ibrahim Nakha'i ne nohah karne waliyon aur ganey wali auraton ki kamai ko makrooh jaana. Allah Ta'ala ka farman: '...Aur apni laundiyon ko dunyawe daulat ke lalach me badkaari par majboor na karo agar wo paak-daaman rehna chahein...' (Surah An-Nur 24:33)."
  },
  21: {
    titleHinglish: "Nar janwar ke zariye jodi lagane (pairing) ki ujrat lene ki mumanat"
  },
  22: {
    titleHinglish: "Kheti ke liye zameen kiraye par lene ke baad malik ya kirayedaar ki wafat ka hukm",
    introHinglish: "Ibn Sirin ke mutabiq warison ko yeh haq nahi ke muddad poori hone se pehle kirayedaar ko nikaalein. Al-Hakam, Al-Hasan aur Iyas bin Mu'awiyah ne farmaya ke maahida muddad poori hone tak barqarar rahega. Ibn Umar ne farmaya ke Nabi Kareem (ﷺ) ne Khaibar ki zameen aadhi paidaawar par di thi aur yeh maahida Aap (ﷺ), Hazrat Abu Bakr aur Hazrat Umar ke daur tak jari raha."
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
console.log('Book 37 updated successfully!');
