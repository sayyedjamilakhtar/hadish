// scripts/build-complete-book-39.mjs
// Book 39: Guarantees (كتاب الكفالة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-39.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book39Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Hamzah bin 'Amr Al-Aslami (رضي الله عنه) ke bête Muhammad se:",
    hinglishText: `<p>Hazrat Umar (رضي الله عنه) ne Hazrat Hamzah (رضي الله عنه) ko sadqah (zakat) wasool karne ke liye aamil muqarrar kiya. Is dauran ek shakhs ne apni biwi ki laundi ke sath badkaari (zina) kar li thi. Hazrat Hamzah ne us shakhs ke liye zamin (surety/kafeel) liye yahan tak ke wo use lekar Hazrat Umar ke paas Madinah pohnche.</p>
<ul>
  <li><strong>Hazrat Umar ka faisla:</strong> "Hazrat Umar (رضي الله عنه) ne us shakhs ko sau kode mare the kyunki usne la-ilmi ka daawa kiya tha aur use shubha hua tha."</li>
  <li><strong>Kafalah-e-nafs (Zamin lena):</strong> "Hazrat Jareer bin Ash'ath ne murtad hone walon ke baare me Hazrat Ibn Mas'ud se pucha tha, to unhone farmaya: 'Unse tauba karwao aur unke qabeele se unki zamanat (kafeel) le lo.' Chunanche unhone tauba ki aur unke rishtedaron ne unki zamanat li."</li>
</ul>`,
    englishText: `<p>Muhammad bin 'Amr related from his father Hamzah (رضي الله عنه) who was appointed by 'Umar as a collector of Zakat: A man had committed illicit relations with his wife's maidservant. Hamzah secured personal guarantors (sureties) for the accused until presenting him before Caliph 'Umar.</p>
<ul>
  <li><strong>'Umar's judicial decision:</strong> "'Umar had administered one hundred lashes, accepting the man's claim of legal ambiguity and ignorance regarding ownership."</li>
  <li><strong>Personal guarantee (Kafalah):</strong> "Jarir Al-Ash'ath asked Ibn Mas'ud concerning apostates who repented: 'Accept their repentance and take personal sureties from their clans.' They repented and their kin stood as guarantors for their fidelity."</li>
</ul>`,
    summaryMessage: "Muqadmaat aur qanooni karwai me kisi shakhs ki haziri ke liye zamin (Kafalah bin-nafs) lena Islami adaalat me jaiz aur mutabar hai.",
    summaryMessageEnglish: "Securing personal guarantors to ensure the physical attendance of defendants is legally sanctioned in Islamic jurisprudence."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Bani Israel ke do shakhson ka sabaq-amooz waqia bayan farmaya:</p>
<ul>
  <li><strong>Qarz aur Kafeel:</strong> "Ek shakhs ne doosre se ek hazaar (1,000) dinaar qarz maange. Qarz dene wale ne kaha: 'Gawah lao.' Usne kaha: 'Allah kaafi hai bator-e-gawah.' Usne kaha: 'Koi zamin (kafeel) lao.' Usne kaha: 'Allah kaafi hai bator-e-kafeel.' Qarz-khwah ne kaha: 'Tune sach kaha', aur ek muqarrara muddat ke liye use qarz de diya."</li>
  <li><strong>Samandar par koshish:</strong> "Maqrooz samandar paar gaya aur tijarat mukammal hone par wapas aane ke liye kashti talash ki taake waqt par qarz ada kare, magar koi kashti na mili. Usne ek lakdi li, usme suraakh kar ke 1,000 dinaar aur ek khat rakha aur suraakh ko achhi tarah band kiya. Phir samandar ke kinare ja kar dua ki: 'Aye Allah! Tu khoob jaanta hai ke maine falaan se qarz liya tha, jab usne kafeel manga to maine Tera Naam liya aur usne Teri Kafalat qabool ki! Ab main yeh maal Tere supurd karta hoon.' Yeh keh kar usne lakdi samandar me baha di."</li>
  <li><strong>Amanat ki rasid aur adaigi:</strong> "Qarz-khwah saahil par kashti dekhne aaya to wahi lakdi jalaane ke liye ghar le gaya. Jab use cheera to usme se 1,000 dinaar aur khat nikla. Kuch din baad jab maqrooz khud 1,000 dinaar lekar pohncha aur kaha ke mujhe kashti na mil saki thi, to qarz-khwah ne kaha: 'Allah Ta'ala ne teri taraf se wo raqam jo tune lakdi me bheji thi ada kar di hai! Pas apne yeh ek hazaar dinaar hifazat se wapas le jao.'"</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) narrated an inspiring story from the Children of Israel:</p>
<ul>
  <li><strong>Loan and divine guarantee:</strong> "A man asked another for a loan of one thousand gold dinars. The lender requested witnesses, to which he replied: 'Allah is sufficient as a Witness.' The lender demanded a guarantor, to which he answered: 'Allah is sufficient as a Guarantor (Kafeel).' The lender conceded: 'You have spoken truthfully,' and advanced the funds for a fixed term."</li>
  <li><strong>Attempting repayment across the sea:</strong> "The borrower traveled overseas for trade. When the deadline neared, he diligently sought a vessel to return and repay the debt, but none was available. He hollowed a piece of timber, enclosed the one thousand dinars with a letter, sealed it, and cast it into the sea praying: 'O Allah! You know that he accepted You as my Guarantor and Witness. I deliver this trust unto You!' The log drifted out into the waves."</li>
  <li><strong>Delivery and integrity:</strong> "The lender, waiting at the seashore for returning ships, retrieved the floating timber for firewood. Upon splitting it, he discovered his money and the letter. When the borrower eventually arrived with another thousand dinars explaining the boat delay, the lender exclaimed: 'Allah has fulfilled your payment through the timber you entrusted to Him! Keep your money and depart in peace.'"</li>
</ul>`,
    summaryMessage: "Allah par kamil bharosa (Tawakkul) aur qarz ki adaigi ki sachhi niyat ho to Allah Ta'ala ghayb se asbaab paida farma deta hai.",
    summaryMessageEnglish: "Unwavering reliance upon Allah combined with absolute integrity in settling debts evokes miraculous divine assistance."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Sa'eed bin Jubair (رحمه الله) se, Hazrat Ibn Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Hazrat Ibn Abbas (رضي الله عنهما) ne Surah An-Nisa ki aayat ke baare me wazahat farmai:</p>
<ul>
  <li><strong>Muakhat aur wiraasat:</strong> "Aayat 'Wa likullin ja'alna mawaliya' (Humne har ek ke waris muqarrar kiye hain) ke baare me farmaya ke shuru-e-Islam me jab Muhajireen Madinah aaye, to Rasoolullah (ﷺ) ke qaayam karda bhai-chare (Muakhat) ki bina par Muhajir Ansari ka waris banta tha aur Ansari ke rishtedaar mehroom rehte the."</li>
  <li><strong>Naskh aur Kafalat:</strong> "Phir jab aayat 'Wa likullin ja'alna mawaliya' nazil hui to yeh maali wiraasat mansookh ho gayi. Aur aayat 'Wallazeena aqadat aymanukum' ke zariye aapas ki madad, khair-khwahi aur wasiyat ka silsila baaqi rakha gaya."</li>
</ul>`,
    englishText: `<p>Sa'id bin Jubair reported from Ibn 'Abbas (رضي الله عنهما) regarding the Quranic verses on inheritance and pledges:</p>
<ul>
  <li><strong>Brotherhood and inheritance:</strong> "Regarding the verse: 'To everyone We have appointed heirs' (4:33), Ibn 'Abbas explained: When the Emigrants arrived in Medina, an Emigrant would inherit from his Ansari brother to the exclusion of blood relatives due to the bond of brotherhood established by the Prophet (ﷺ)."</li>
  <li><strong>Abrogation and mutual aid:</strong> "When the verse of designated heirs was revealed, inheritance based purely on brotherhood pledges was abrogated. However, mutual assistance, cooperation, moral alliance, and bequest (Wasiyyah) remained valid."</li>
</ul>`,
    summaryMessage: "Deen-e-Islam me wiraasat rishtedari par munhasir hai, jabki aapas me muawinat aur hamdardi ka ahed hamesha baaqi rehta hai.",
    summaryMessageEnglish: "While estate inheritance rests solely upon kinship ties, pledges of mutual protection, brotherhood, and moral assistance remain perpetual."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Muhajireen aur Ansaar ke darmiyan bhai-chare ke silsile me:</p>
<ul>
  <li><strong>Muwakhat-e-Madinah:</strong> "Hazrat Abdur Rahman bin Auf (رضي الله عنه) jab hijrat kar ke hamare paas Madinah aaye, to Rasoolullah (ﷺ) ne unke aur Sa'd bin Ar-Rabi' (رضي الله عنه) ke darmiyan bhai-chara (Muwakhat) qaayam farmaya."</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported concerning the fraternal pact of Medina:</p>
<ul>
  <li><strong>The brotherhood bond:</strong> "When 'Abdur-Rahman bin 'Auf arrived in Medina, Allah's Messenger (ﷺ) established a solemn bond of brotherhood between him and Sa'd bin Ar-Rabi'."</li>
</ul>`,
    summaryMessage: "Musalmanon ka ek doosre ka sahara banna aur aapas me madadgaar hona Islami maashre ki azeem bunyad hai.",
    summaryMessageEnglish: "Fostering institutional fraternity and mutual economic support between believers represents the bedrock of Islamic society."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Asim Al-Ahwal (رحمه الله) se:",
    hinglishText: `<p>Maine Hazrat Anas bin Malik (رضي الله عنه) se daryaft kiya: 'Kya aapne suna hai ke Nabi Kareem (ﷺ) ne farmaya ke Islam me koi hilf (jahili muahida) nahi?'</p>
<ul>
  <li><strong>Hazrat Anas ka jawab:</strong> "Unhone farmaya: 'Rasoolullah (ﷺ) ne mere hi ghar me Quraish (Muhajireen) aur Ansaar ke darmiyan aapas me madad aur ittihad ka ahed (hilf/muwakhat) karwaya tha.'"</li>
</ul>`,
    englishText: `<p>'Asim Al-Ahwal asked Anas bin Malik (رضي الله عنه): "Did you ever hear that the Prophet (ﷺ) said: 'There is no alliance (Hilf) in Islam?'"</p>
<ul>
  <li><strong>Anas clarified:</strong> "He replied: 'Allah's Messenger (ﷺ) established an alliance of mutual aid and brotherhood between the Quraish (Emigrants) and the Ansar in my very home.'"</li>
</ul>`,
    summaryMessage: "Jahiliyat ke ta'assub wale muahide khatam ho chuke hain, magar bhalai, adal aur musalmano ki madad ka muahida Islam me matloob hai.",
    summaryMessageEnglish: "While tribal pagan partisanship was dissolved, righteous covenants advancing justice and mutual defense are embraced in Islam."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Salamah bin Al-Akwa' (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ke paas ek mayyat layee gayi taake Aap uski namaz-e-janazah padhayein:</p>
<ul>
  <li><strong>Mayyat ka qarz aur Abu Qatadah ki kafalat:</strong> "Aap (ﷺ) ne pucha: 'Kya ispar koi qarz hai?' Logon ne kaha: 'Haan.' Aap (ﷺ) ne (namaz padhane se ruk kar) farmaya: 'Tum apne saathi par namaz padh lo.' Is par Hazrat Abu Qatadah (رضي الله عنه) ne arz kiya: 'Ya Rasoolullah! Iski namaz padhayein, iske qarz ki adayagi ka zamin main banta hoon (iska qarz mere zimme hai).' Chunanche Aap (ﷺ) ne uski janazah padha di."</li>
</ul>`,
    englishText: `<p>Salamah bin Al-Akwa' (رضي الله عنه) reported: A deceased person was brought to the Prophet (ﷺ) to lead the funeral prayer:</p>
<ul>
  <li><strong>The deceased's debt and Abu Qatadah's guarantee:</strong> "He (ﷺ) inquired: 'Is he indebted?' They replied: 'Yes.' Thereupon he stepped back and instructed: 'Offer the funeral prayer over your companion.' Abu Qatadah appealed: 'Lead his prayer, O Messenger of Allah, and I guarantee the repayment of his debt.' Thereupon the Prophet (ﷺ) led the prayer."</li>
</ul>`,
    summaryMessage: "Mayyat ke qarz ki zamanat (Kafalah) le lena mayyat ke azaab aur rukawat ko door kar deta hai.",
    summaryMessageEnglish: "Standing surety for a deceased Muslim's debt frees them from spiritual liability and enables communal prayer."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Jabir bin Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne مجھ se wada farmaya tha: 'Jab Bahrain ka maal aayega to main tumhe itna itna maal haath bhar kar dunga.' Magar wo maal aane se pehle hi Aap (ﷺ) ka wisaal ho gaya.</p>
<ul>
  <li><strong>Wade ki kafalat aur adaigi:</strong> "Jab Hazrat Abu Bakr (رضي الله عنه) ke daur me Bahrain ka maal aaya to unhone ailaan karwaya: 'Jisse Rasoolullah (ﷺ) ne koi wada farmaya ho ya jiska Aap (ﷺ) par koi qarz ho wo hamare paas aaye.' Main unke paas gaya aur bataya, to Hazrat Abu Bakr ne lap bhar kar mujhe maal diya; jab maine gina to wo paanch sau (500) dirham the. Phir Abu Bakr ne farmaya: 'Itna hi dugna maal mazeed le lo!'"</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) narrated: "The Prophet (ﷺ) once promised me: 'When the revenue of Bahrain arrives, I shall give you such-and-such handfuls.' However, the Prophet (ﷺ) passed away before that wealth arrived."</p>
<ul>
  <li><strong>Fulfilling Prophetic pledges:</strong> "When the tribute of Bahrain subsequently arrived during the caliphate of Abu Bakr, he announced: 'Whoever was given a promise by Allah's Messenger or has a claim of debt against him, let him step forward.' I approached him and related the promise. Abu Bakr scooped a handful which amounted to five hundred coins, and then instructed: 'Take twice that amount in addition!'"</li>
</ul>`,
    summaryMessage: "Marhoom ki taraf se kiye gaye jaiz wado aur qarzon ki adaigi uske khalifah aur janasheen par lazim hoti hai.",
    summaryMessageEnglish: "Successors and executors are duty-bound to honor and fulfill the lawful covenants and debts made by the deceased."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Hazrat Abu Bakr Siddiq (رضي الله عنه) ki hijrat aur Ibn Ad-Daghna ki zamanat (Kafalah/Panah) ka tareekhi waqia:</p>
<ul>
  <li><strong>Makkah se rawangi aur mulaqat:</strong> "Jab Makkah me musalmanon par zulm badh gaya to Abu Bakr Habshah ki taraf nikle. Bark-ul-Ghimad pohnche to Ibn Ad-Daghna (Qarah qabeele ke sardaar) se mulaqat hui. Usne pucha: 'Kahan ja rahe hain?' Abu Bakr ne farmaya: 'Meri qoum ne mujhe nikal diya hai, main zameen me nikal kar apne Rab ki ibadat karna chahta hoon.' Usne kaha: 'Aap jaisa shakhs na khud nikalta hai na nikala jata hai! Aap to ghareebon ka sahara bante hain, sila-rehmi karte hain, be-saharon ka bojh uthate hain, mehmano ki mezbani karte hain aur museebat-zadon ki madad karte hain! Main aapka zamin aur panah-dehanda hoon, wapas chaliye aur apne ghar me ibadat kijiye.'"</li>
  <li><strong>Panah ki wapsi:</strong> "Ibn Ad-Daghna ne Quraish ke samne Abu Bakr ki zamanat li. Phir Abu Bakr ne apne sehan me masjid bana li aur wahan khule aam Quran padhne lage jise dekh kar mushrikeen ki auratein aur bacche jama hone lage. Abu Bakr bohot narm-dil the aur tilawat karte hue rote the. Quraish ne aitraz kiya aur Ibn Ad-Daghna ke zariye shart rakhwai. Hazrat Abu Bakr ne farmaya: 'Main teri panah aur zamanat tujhe wapas loutata hoon, aur main sirf apne Allah ki panah par razi hoon!'"</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) recorded the historic migration attempt of Abu Bakr and the protection guarantee of Ibn Ad-Daghna:</p>
<ul>
  <li><strong>Encounter at Bark Al-Ghimad:</strong> "When persecution intensified, Abu Bakr departed aiming for Abyssinia. At Bark-al-Ghimad, he encountered Ibn Ad-Daghna, chief of the Qarah tribe, who asked where he was heading. Abu Bakr answered: 'My people have expelled me, so I journey to worship my Lord freely.' Ibn Ad-Daghna protested: 'A man like you neither departs nor should ever be driven out! You support the impoverished, maintain family bonds, relieve burdens, host travelers, and aid the afflicted. I stand as your protector; return and worship your Lord in peace.'"</li>
  <li><strong>Relinquishing worldly protection:</strong> "Ibn Ad-Daghna announced his guarantee of protection before Quraish. Later, Abu Bakr built a prayer area in his courtyard, reciting the Quran openly, moving pagan youths and women to tears. Alarmed, Quraish demanded he cease public recitations or forfeit protection. Abu Bakr calmly declared: 'I return your guarantee of protection to you, and I am wholly content with the protection of Allah Alone!'"</li>
</ul>`,
    summaryMessage: "Insani kirdar ki bulandi aisi ho ke dushman bhi tareef karein; aur aakhirat ke aage dunya ki har zamanat se behtar Allah ki panah hai.",
    summaryMessageEnglish: "Noble moral integrity commands universal respect; yet supreme ultimate reliance remains solely upon the divine shelter of Allah."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ke paas jab koi aisi mayyat laayi jaati jispar qarz hota, to Aap (ﷺ) puchte ke kya usne qarz chukane ke liye kuch maal chhoda hai? Agar maal hota to namaz padhate, warna farmate: 'Apne saathi par tum khud namaz padh lo.'</p>
<ul>
  <li><strong>Futoohaat ke baad aam kafalat:</strong> "Phir jab Allah Ta'ala ne fatah aur maaldaari ata farmai, to Aap (ﷺ) ne ailaan farmaya: 'Main tamam momineen ki jaano ka unse bhi zyada haqdaar aur sarparast hoon! Pas musalmanon me se jo koi shakhs faut ho jaye aur qarz chhod jaye, to uske qarz ki adaigi mere zimme hai (Bait-ul-Maal use chukayega). Aur jo shakhs maal chhod jaye wo uske warison ka haq hai!'"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported: Whenever an indebted deceased person was brought to Allah's Messenger (ﷺ), he would inquire if assets were left to settle the debt. If sufficient wealth remained, he led the prayer; otherwise, he bade the companions to pray over him.</p>
<ul>
  <li><strong>Universal state assumption of debts:</strong> "When Allah granted extensive conquests and treasury abundance, the Prophet (ﷺ) proclaimed: 'I am closer to the believers than their own selves! Therefore, if any Muslim dies leaving unpaid debt, its clearance is upon my responsibility (the public treasury). But whoever leaves wealth, it belongs rightfully to his designated heirs!'"</li>
</ul>`,
    summaryMessage: "Islami riyasat ki bunyadi zimmedari hai ke wo ghareeb aur maqrooz mayyaton ke qarze chukaye aur kamzoron ka sahara bane.",
    summaryMessageEnglish: "An Islamic state guarantees the clearance of debts for deceased impoverished citizens while preserving estates for lawful inheritors."
  }
];

const hadithMap = new Map(book39Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Qarz aur muamlaat me zaat ya maal ki Kafalat (zamanat) lena"
  },
  2: {
    titleHinglish: "Allah Ta'ala ka farman: '...Jinse tumne ahed-o-paiman kiya unka hissa unhe do...' (Surah An-Nisa 4:33)"
  },
  3: {
    titleHinglish: "Jo shakhs mayyat ke qarz ki adaigi apne sar le le (uski Kafalat kare)",
    introHinglish: "Hasan Basri ne bhi yehi farmaya ke mayyat ke qarz ki kafalat lena bilkul jaiz aur durust hai."
  },
  4: {
    titleHinglish: "Hazrat Abu Bakr (رضي الله عنه) ko Ibn Ad-Daghna ki taraf se di gayi panah aur aman (zamanat)"
  },
  5: {
    titleHinglish: "Qarzon ki adaigi aur riyasat ki zimmedari"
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
console.log('Book 39 updated successfully!');
