// Generate scripts/b65-data-part1.mjs (Hadiths 1-50) for Book 65: Kitab at-Tafseer
import fs from 'fs';

const part1Data = [
  // 1
  {
    id: 1,
    narrator: "Hazrat Abu Sa'id bin Al-Mu'alla (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Sa`id bin Al-Mu'alla (رضي الله عنه)",
    text: "<p>Hazrat Abu Sa'id bin Al-Mu'alla (رضي الله عنه) riwayat karte hain ke main Masjid-e-Nabawi mein namaz padh raha tha ke Rasoolullah (ﷺ) ne mujhe aawaz di, lekin maine namaz ki wajah se fauran jawab na diya:</p><ul><li><strong>Namaz ke baad maine arz kiya:</strong> \"Ya Rasoolullah! Main namaz padh raha tha.\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kya Allah Ta'ala ne yeh nahi farmaya: 'Aye imaan walo! Allah aur Uske Rasool ki pukaar par labbaik kaho jab woh tumhein bulayein' (Surah Anfal: 24)?\"</li><li><strong>Phir Aap (ﷺ) ne farmaya:</strong> \"Masjid se nikalne se pehle main tumhein Quran Majeed ki sabse azeem soorat sikhaunga!\"</li><li><strong>Jab Aap (ﷺ) bahar tashreef le jane lage toh maine yaad dilaya:</strong> Aap (ﷺ) ne farmaya: \"Woh 'Al-Hamdu Lillahi Rabbil Aalameen' (Surah Al-Fatiha) hai; yahi 'As-Sab'ul Mathani' (baar-baar dohrayi jane wali 7 aayatein) aur 'Quran-e-Azeem' hai jo mujhe ata kiya gaya hai!\"</li></ul>",
    englishText: "<p>Narrated Abu Sa`id bin Al-Mu'alla (رضي الله عنه): While I was praying in the Prophet's Mosque, Allah's Messenger (ﷺ) called me but I did not respond immediately due to being in prayer:</p><ul><li><strong>After completing my prayer, I explained:</strong> \"O Messenger of Allah! I was engaged in prayer.\"</li><li><strong>Allah's Messenger (ﷺ) asked:</strong> \"Did not Allah declare: 'O you who believe! Answer the call of Allah and His Messenger when he calls you' (Quran 8:24)?\"</li><li><strong>He then said:</strong> \"Before you leave the mosque, I shall teach you the greatest Surah in the entire Quran!\"</li><li><strong>As he prepared to depart, I reminded him:</strong> He declared: \"It is 'Al-Hamdu Lillahi Rabbil Aalameen' (Surah Al-Fatiha); it is the Seven Oft-Repeated Verses (As-Sab'ul Mathani) and the Magnificent Quran granted to me!\"</li></ul>",
    summaryMessage: "Surah Al-Fatiha poore Quran-e-Kareem ki sabse azeem soorat hai jismein deen ke saare bunyadi aqaid aur ma'ani samoye hue hain.",
    summaryMessageEnglish: "Surah Al-Fatiha is the greatest chapter of the Holy Quran, containing the foundational essences of faith, praise, and prayer."
  },
  // 2
  {
    id: 2,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jab Imam 'Ghayril maghdoobi alayhim walad-daalleen' kahe, toh tum sab 'Ameen' kaho! Kyunki jis shakhs ka Ameen kehna aasmaan ke farishton ke Ameen kehne ke muwafiq (ham-aahang) ho jaye, uske pichle tamaam gunaah maaf kar diye jaate hain!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) instructed:</strong> \"When the Imam recites: 'Ghayril maghdoobi alayhim walad-daalleen' (Not the way of those who earned Your anger, nor of those who went astray), then say: 'Ameen'! For whoever's utterance of Ameen coincides with that of the angels, all his past sins will be forgiven!\"</li></ul>",
    summaryMessage: "Namaz mein Imam ke saath ikhlaas se 'Ameen' kehna farishton ki dua se milkar maghfirat ka sabab banta hai.",
    summaryMessageEnglish: "Sincerity in uttering 'Ameen' alongside the congregation and angels secures total divine forgiveness for prior sins."
  },
  // 3
  {
    id: 3,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Nabi Kareem (ﷺ) ne Shafa'at-e-Kubra ka bayaan farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Qiyamat ke din ahl-e-imaan jama hokar aapas mein mashwara karenge ke chalo apne Rab ke huzoor shafa'at ke liye kisi ko dhoondein. Woh Hazrat Adam (عليه السلام) ke paas aakar kahenge: 'Aap tamaam insano ke baap hain, Allah ne aapko apne dast-e-qudrat se banaya, aapko tamaam asmaa (naam) sikhaye aur farishton se aapko sajda karwaya, apne Rab ke huzoor hamari sifarish kijiye!'\"</li><li><strong>Hazrat Adam (عليه السلام) apni lagzish yaad karke farmayenge:</strong> \"Main is maqam ka ahl nahi hoon, tum Nooh (عليه السلام) ke paas jao... Phir aakhir mein log mere paas aayenge, main sajde mein gir kar aisi tareefein karunga jo Allah mujhe sikhaayega, aur mujhe sifarish ki ijazat di jayegi!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): The Prophet (ﷺ) described the Great Intercession on Judgment Day:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"On the Day of Resurrection, believers will gather and say: 'Let us seek someone to intercede for us with our Lord.' They will go to Adam (peace be upon him) saying: 'You are the father of humanity; Allah created you with His Hand, taught you all the names, and bade the angels bow before you; intercede for us before your Lord!'\"</li><li><strong>Adam will recall his past lapse and reply:</strong> \"I am not fit for this; go to Noah... Eventually they will come to me. I will fall in prostration praising Allah with words He inspires me, and intercession will be granted to me!\"</li></ul>",
    summaryMessage: "Maqaam-e-Mahmood aur Shafa'at-e-Kubra sirf aur sirf Sayyidina Muhammad Rasoolullah (ﷺ) ka makhsoos mo'jiza aur sharaf hai.",
    summaryMessageEnglish: "The Station of Praise (Maqam Mahmud) and the Supreme Intercession are exclusively granted to the Prophet Muhammad (ﷺ)."
  },
  // 4
  {
    id: 4,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain ke maine Nabi Kareem (ﷺ) se sawaal kiya:</p><ul><li><strong>Maine pucha:</strong> \"Ya Rasoolullah! Allah ke nazdeek sabse bada gunaah koun sa hai?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Yeh ke tu kisi ko Allah ka shareek aur madd-e-muqabil (Nidd) thehraye halanke Usi ne tujhe paida kiya hai!\"</li><li><strong>Maine pucha:</strong> \"Iske baad koun sa?\" Aap (ﷺ) ne farmaya: \"Yeh ke tu apni aulaad ko is darr se qatal kar de ke woh tere saath khana khayegi!\"</li><li><strong>Maine pucha:</strong> \"Iske baad koun sa?\" Aap (ﷺ) ne farmaya: \"Yeh ke tu apne padosi ki biwi ke saath badkaari (zina) kare!\" Is par Allah ne Surah Al-Furqan ki aayat (68) naazil farmayi.</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه): I questioned the Prophet (ﷺ) regarding the gravest sins:</p><ul><li><strong>I asked:</strong> \"O Messenger of Allah! What is the greatest sin in the sight of Allah?\"</li><li><strong>Allah's Messenger (ﷺ) replied:</strong> \"To set up a rival (Nidd) unto Allah though He alone created you!\"</li><li><strong>I asked:</strong> \"What next?\" He said: \"To kill your child fearing they will share sustenance with you!\"</li><li><strong>I asked:</strong> \"What next?\" He answered: \"To commit adultery with the wife of your neighbor!\" Thereupon Allah revealed Surah Al-Furqan (Quran 25:68).</li></ul>",
    summaryMessage: "Shirk sabse bada zulm aur azeem tareen gunaah hai; insani jaan ki hurmat aur padosi ke huqooq ki hifazat farz hai.",
    summaryMessageEnglish: "Polytheism (Shirk) is the gravest injustice; preserving human life and safeguarding the sanctity of neighbors are absolute duties."
  },
  // 5
  {
    id: 5,
    narrator: "Hazrat Sa'id bin Zaid (رضي الله عنه)",
    narratorEnglish: "Narrated Sa'id bin Zaid (رضي الله عنه)",
    text: "<p>Hazrat Sa'id bin Zaid (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kam'ah (zameen se khud-bakhud nikalne wali khumbi/truffle) us Manna ki qism se hai jo Allah ne Bani Israel par utaara tha, aur uska paani aankhon ki bimaariyon ke liye shifa hai!\"</li></ul>",
    englishText: "<p>Narrated Sa'id bin Zaid (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"The Kam'ah (truffle) is of the nature of Al-Manna (effortlessly provided by Allah), and its juice is a cure for eye ailments!\"</li></ul>",
    summaryMessage: "Qudrat ke atayaat mein insani sehat aur shifa ke azeem asraar pinhan hain.",
    summaryMessageEnglish: "Natural bounties bestowed by Allah contain profound medicinal healing and divine mercy for human ailments."
  },
  // 6
  {
    id: 6,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضI الله عنه) riwayat karte hain ke Nabi Kareem (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Bani Israel se kaha gaya tha: 'Is basti ke darwaze mein sajda-raiz (jhukte hue) dakhil ho aur kaho: Hittah (Aye Allah hamare gunaah maaf kar de).' Magar unhone badal dala aur woh sarinon ke bal ghasitte hue dakhil hue aur kehne lage: 'Habbah fi sha'rah' (gehoon ka daana jo baal mein ho)!\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): The Prophet (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) narrated:</strong> \"The Children of Israel were commanded: 'Enter the gateway prostrating in humility and say: Hittah (O Allah forgive our sins).' But they altered the divine command, entering dragging on their rears, chanting mockingly: 'Habbah fi sha'rah' (A grain of wheat within a hair)!\"</li></ul>",
    summaryMessage: "Hukum-e-Ilahi ka mazaq udana aur ita'at ke bajaye sarkaashi ikhtiyar karna zillat aur tabahi ka sabab banta hai.",
    summaryMessageEnglish: "Mocking divine injunctions and choosing insolence over humble submission leads to humiliation and spiritual ruin."
  },
  // 7
  {
    id: 7,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke jab Hazrat Abdullah bin Salam (رضي الله عنه) ko Nabi Kareem (ﷺ) ki aamad ki khabar mili:</p><ul><li><strong>Unhone aakar teen ahem sawaalat kiye:</strong> \"Qiyamat ki pehli nishani kya hai? Ahle-Jannat ka pehla khana kya hoga? Aur bacha apne baap ya maan ke mushabeh kyun hota hai?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Mujhe abhi Jibreel (عليه السلام) ne inki khabar di hai. Qiyamat ki pehli nishani woh aag hai jo logon ko mashriq se maghrib ki taraf haankegi. Jannatiyon ka pehla khana machhli ke jigar ka zayed hissa hoga. Aur bacha us waqt baap ke mushabeh hota hai jab mard ka mani aurat par sabqat le jaye, aur jab aurat ka mani aage nikal jaye toh uske mushabeh hota hai!\"</li><li><strong>Yeh sunte hi Abdullah bin Salam ne kalimah padha:</strong> \"Main gawahi deta hoon ke aap Allah ke sachhe Rasool hain!\" Phir unhone bataya ke Yahoodi Jibreel (عليه السلام) se dushmani rakhte hain, jis par Surah Baqarah ki aayat (97) naazil hui.</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): When Abdullah bin Salam learned of the Prophet's arrival in Medina:</p><ul><li><strong>He approached asking three pivotal questions:</strong> \"What is the first harbinger of the Last Hour? What is the inaugural food of the inhabitants of Paradise? And why does a child resemble its father or mother?\"</li><li><strong>Allah's Messenger (ﷺ) answered:</strong> \"Gabriel informed me of them just now. The first sign of the Hour is a fire assembling people from east to west. The first meal of the dwellers of Paradise will be the caudate lobe of whale liver. And resemblance follows whoever's fluid dominates during conception!\"</li><li><strong>Abdullah bin Salam instantly declared faith:</strong> \"I bear witness that you are indeed the Messenger of Allah!\" He added that the Jews hold hostility against Gabriel, prompting the revelation of Surah Al-Baqarah (Quran 2:97).</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ko Allah Ta'ala ne wahi ke zariye ghaib aur kainaati haqaiq ka Ilm ata farmaya tha.",
    summaryMessageEnglish: "Allah blessed His Messenger (ﷺ) through divine revelation with profound knowledge of unseen celestial and biological realities."
  },
  // 8
  {
    id: 8,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Umar bin Khattab (رضي الله عنه) ne farmaya:</strong> \"Hum mein sabse behtareen qari Hazrat Ubai bin Ka'b hain aur sabse behtareen faisla karne wale Hazrat Ali hain. Iske bawajood hum Ubai ke baaz qiraat ko chhodte hain kyunki Ubai farmate hain: 'Maine jo kuch Rasoolullah (ﷺ) se suna usey nahi chhodunga', halanke Allah Ta'ala farmata hai: 'Hum jo aayat mansookh karte hain ya bhula dete hain toh usse behtar ya us jaisi le aate hain' (Surah Baqarah: 106).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Umar bin Al-Khattab (رضي الله عنه) stated:</strong> \"The finest Quran reciter among us is Ubai bin Ka'b, and the most discerning judge is Ali. Yet we leave certain recitations of Ubai because he states: 'I do not abandon anything I heard from the Prophet (ﷺ)', whereas Allah declares: 'Whatever a verse We abrogate or cause to be forgotten, We bring one better than it or similar to it' (Quran 2:106).\"</li></ul>",
    summaryMessage: "Quran Majeed mein Naskh (abrogation) Allah ki hikmat aur shariat ki tadreeji takmeel ka azeem nizaam hai.",
    summaryMessageEnglish: "The principle of abrogation (Naskh) reflects divine wisdom in the gradual perfection and facilitation of Islamic law."
  },
  // 9
  {
    id: 9,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Nabi Kareem (ﷺ) ne Hadees-e-Qudsi bayan farmayi:</p><ul><li><strong>Allah Ta'ala ne farmaya:</strong> \"Ibn-e-Adam ne Mujhe jhutlaya halanke usey aisa na karna chahiye tha, aur usne Mujhe gaali di halanke usey yeh hargiz zaiba na tha! Uska Mujhe jhutlana yeh kehna hai ke 'Allah mujhe marne ke baad dobara paida nahi karega' halanke pehli baar paida karna doosri baar se aasan na tha. Aur uska Mujhe gaali dena yeh kehna hai ke 'Allah ne beta bana rakha hai' halanke Main Akela aur Be-niyaz (Samad) hoon, na Meri koi aulaad hai aur na Main kisi se paida hua hoon, aur na koi Mera ham-sar hai!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): The Prophet (ﷺ) related in a Hadith Qudsi:</p><ul><li><strong>Allah the Exalted declared:</strong> \"The son of Adam has belied Me though he had no right to do so, and he has slandered Me though he had no right to do so! His belying Me is his claim: 'Allah will not resurrect me after death', though originating him the first time was no easier than resurrecting him. And his slandering Me is his claim: 'Allah has taken a son', whereas I am the One, the Eternal Refuge (As-Samad), Who neither begets nor was begotten, and there is none comparable unto Me!\"</li></ul>",
    summaryMessage: "Tauheed-e-Khaalis ka iqraar aur shirk-o-aulaad ki nisbat se Allah ki paaki bayaan karna Imaan ki asal buniyaad hai.",
    summaryMessageEnglish: "Pure monotheism and exalting Allah above having offspring or partners form the immutable bedrock of divine faith."
  },
  // 10
  {
    id: 10,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Maine teen baaton mein apne Rab ki muwafiqaat ki: Maine arz kiya: Ya Rasoolullah! Agar hum Maqam-e-Ibrahim ko namaz ki jagah bana lein toh kaisa ho? Is par aayat naazil hui: 'Wattakhidhoo mim maqaami Ibraheema musalla'. Maine arz kiya: Ya Rasoolullah! Aapki azwaaj ke paas nek aur bad sabhi aate hain, kaash aap unhein parde ka hukum dein! Is par aayat-e-hijab naazil hui. Aur jab azwaaj ne aapas mein rashk kiya toh maine unse kaha: 'Qareeb hai ke agar Nabi tumhein talaq de dein toh unka Rab unhein tumse behtar biwiyan ata farmaye', toh bilkul yahi aayat naazil hui!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>Umar bin Al-Khattab (رضي الله عنه) recounted:</strong> \"My Lord concurred with my sentiment in three matters: I said: 'O Messenger of Allah! Would that we adopted the Station of Abraham as a place of prayer!' Thereupon was revealed: 'And take the Station of Abraham as a place of prayer' (Quran 2:125). I said: 'O Messenger of Allah! Both the righteous and unrighteous enter upon your wives, would that you commanded them to observe Hijab!' Thereupon the verse of Hijab was revealed. And when his wives gathered in jealousy, I said to them: 'Perhaps his Lord, if he divorces you, will grant him wives better than you', and the exact verse was revealed!\"</li></ul>",
    summaryMessage: "Hazrat Umar Farooq (رضي الله عنه) ka roohani baseerat aur feham-o-firasat itna aala tha ke unki aaraa ke muwafiq Quran naazil hua.",
    summaryMessageEnglish: "Umar's profound spiritual intuition and discernment aligned directly with glorious divine revelation on multiple occasions."
  },
  // 11
  {
    id: 11,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Aisha! Kya tumne nahi dekha ke jab tumhari qoum (Quraish) ne Kaaba ki taameer ki toh unhone usey Hazrat Ibrahim (عليه السلام) ki asal buniyaadon par poora nahi banaya (kharch ki kami ki wajah se Hijr Ismail ko bahar chhod diya)?\"</li><li><strong>Hazrat Aisha ne arz kiya:</strong> \"Ya Rasoolullah! Kya aap usey Ibrahim (عليه السلام) ki buniyaadon par dubara taameer nahi farmate?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Agar tumhari qoum nayi nayi jahiliyyat (kufr) se na nikli hoti, toh main Kaaba ko dhaa kar Ibrahim ki buniyaadon par banata aur iske do darwaze rakhta: ek dakhil hone ke liye aur ek nikalne ke liye!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Allah's Messenger (ﷺ) said to her:</p><ul><li><strong>Allah's Messenger (ﷺ) explained:</strong> \"O Aisha! Did you not realize that when your people reconstructed the Kaaba, they fell short of the full foundations laid by Abraham (leaving the Hijr outside due to lack of pure funds)?\"</li><li><strong>Aisha asked:</strong> \"O Messenger of Allah! Why do you not rebuild it upon the true foundations of Abraham?\"</li><li><strong>Allah's Messenger (ﷺ) replied:</strong> \"Were it not that your people have only recently abandoned disbelief, I would dismantle the Kaaba, rebuild it upon Abraham's original foundations, and construct two doors: one for entrance and one for exit!\"</li></ul>",
    summaryMessage: "Masaaleh-e-aama aur logon ke dilon ki riayat karte hue baaz mustahab kaamon ko chhodna hikmat-e-deen ka hissa hai.",
    summaryMessageEnglish: "Exercising patience and prioritizing public harmony over non-essential changes reflects supreme prophetic wisdom."
  },
  // 12
  {
    id: 12,
    narrator: "Hazrat Abu Huraira (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Huraira (رضي الله عنه)",
    text: "<p>Hazrat Abu Huraira (رضي الله عنه) riwayat karte hain ke Ahle-Kitaab Ibrani zaban mein Taurat padhte the aur musalmanon ke saamne arbi mein uski tafseer bayaan karte the:</p><ul><li><strong>Rasoolullah (ﷺ) ne musalmanon ko rehnumai di:</strong> \"Tum Ahle-Kitaab ki baaton ki na fauran tasdeeq karo aur na takzeeb (inkaar) karo; balke kaho: 'Hum Allah par imaan laaye aur us par jo hum par naazil kiya gaya aur jo Ibrahim, Ismail, Ishaq, Yaqub aur unki aulad par naazil hua...' (Surah Baqarah: 136).\"</li></ul>",
    englishText: "<p>Narrated Abu Huraira (رضي الله عنه): The People of the Scripture used to recite the Torah in Hebrew and explain it in Arabic to the Muslims:</p><ul><li><strong>Allah's Messenger (ﷺ) guided:</strong> \"Neither believe the People of the Scripture blindly nor reject them outright; but declare: 'We believe in Allah and what has been revealed to us and what was revealed to Abraham, Ishmael, Isaac, Jacob, and the Tribes...' (Quran 2:136).\"</li></ul>",
    summaryMessage: "Isra'eeliyyaat aur sabqa kitabon ki riwayaat mein ehtiyaat baratna chahiye: na bila-tahqeeq tasdeeq ki jaye aur na bila-wajah radd.",
    summaryMessageEnglish: "Exercising balanced caution regarding unverified scriptural narrations of prior nations upholds pure prophetic guidance."
  },
  // 13
  {
    id: 13,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Madinah aane ke baad 16 ya 17 mahine tak Baitul Maqdis ki taraf rukh karke namaz padhi, lekin Aap (ﷺ) chahte the ke Kaaba unka Qiblah bane. Phir Allah ne yeh aayat naazil farmayi: 'Hum aapke chehre ka aasmaan ki taraf baar-baar uthna dekh rahe hain, pas hum aapko us Qiblah ki taraf pher denge jo aapko pasand hai' (Surah Baqarah: 144).\"</li><li><strong>Aap (ﷺ) ne Kaaba ki taraf Asr ki namaz padhi:</strong> Ek sahabi namaz padh kar nikle aur doosri masjid ke paas se guzre jahan log ruku mein the. Unhone pukaar kar kaha: \"Main Allah ko gawah bana kar kehta hoon ke maine Rasoolullah (ﷺ) ke saath Makkah ki taraf rukh karke namaz padhi hai!\" Toh woh log ruku ki halat mein hi Kaaba ki taraf ghoom gaye!</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>Al-Bara related:</strong> \"The Prophet (ﷺ) prayed facing Jerusalem for sixteen or seventeen months upon arriving in Medina, yet yearned that his Qiblah be the Kaaba. Thereupon Allah revealed: 'Verily We see the turning of your face towards the heaven; surely We shall turn you to a Qiblah that shall please you' (Quran 2:144).\"</li><li><strong>He offered the Asr prayer facing the Kaaba:</strong> A man who prayed with him departed and passed by another congregation in the state of bowing (Ruku). He called out: \"I testify before Allah that I have just prayed with Allah's Messenger facing Mecca!\" Thereupon the entire congregation turned toward the Kaaba while still in bowing!</li></ul>",
    summaryMessage: "Tahweel-e-Qiblah Rasoolullah (ﷺ) ki dili tamanna ki qubooliyat aur Sahaba-e-Kiram ki fauri ita'at ka azeem waqia tha.",
    summaryMessageEnglish: "The redirection of the Qiblah fulfilled the Prophet's cherished longing and demonstrated the Companions' instant obedience."
  },
  // 14
  {
    id: 14,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه)",
    narratorEnglish: "Narrated Abu Sa`id Al-Khudri (رضي الله عنه)",
    text: "<p>Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Qiyamat ke din Hazrat Nooh (عليه السلام) ko pukara jayega toh woh arz karenge: 'Labbaik wa Sa'daik ya Rabb!' Allah farmayega: 'Kya tune paighaam pahuoncha diya tha?' Woh arz karenge haan. Phir unki qoum se pucha jayega: 'Kya Nooh ne paighaam pahuonchaya tha?' Woh kahenge: 'Hamare paas koi darane wala nahi aaya!'\"</li><li><strong>Allah Ta'ala Nooh (عليه السلام) se farmayega:</strong> \"Tera gawah koun hai?\" Woh arz karenge: \"Muhammad (ﷺ) aur unki Ummat!\"</li><li><strong>Chunanche tum gawahi doge ke Nooh ne paighaam pahuoncha diya tha:</strong> Aur Rasoolullah (ﷺ) tumhari sachhai par gawah honge. Yahi matlab hai Allah ke is farman ka: 'Aur isi tarah Humne tumhein Ummat-e-Wast (insaaf-pasand ummat) banaya taake tum logon par gawah bano aur Rasool tum par gawah banein' (Surah Baqarah: 143).</li></ul>",
    englishText: "<p>Narrated Abu Sa`id Al-Khudri (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) described:</strong> \"Noah will be summoned on the Day of Resurrection, saying: 'Labbaik and Sa'daik, my Lord!' Allah will ask: 'Did you convey the message?' He will answer: 'Yes.' His nation will be asked: 'Did he convey the message to you?' They will claim: 'No warner ever came to us!'\"</li><li><strong>Allah will ask Noah:</strong> \"Who bears witness for you?\" He will reply: \"Muhammad (ﷺ) and his Ummah!\"</li><li><strong>Thus, you will testify that Noah conveyed the message:</strong> And Allah's Messenger (ﷺ) will testify to your truthfulness. This is the meaning of Allah's declaration: 'Thus We made you a just, balanced nation that you may be witnesses over mankind and the Messenger may be a witness over you' (Quran 2:143).</li></ul>",
    summaryMessage: "Ummat-e-Muhammadiyya ko 'Ummat-e-Wast' banaya gaya hai jo roze-mehshar ambiya-e-kiram ke haq mein gawah banegi.",
    summaryMessageEnglish: "The Ummah of Muhammad is divinely honored as the balanced, just nation bearing witness for the Prophets on Judgment Day."
  },
  // 15
  {
    id: 15,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"Log Masjid-e-Quba mein Fajr ki namaz padh rahe the ke ek aane wale ne aakar khabar di: 'Nabi Kareem (ﷺ) par aaj raat Quran naazil hua hai aur unhein Kaaba ki taraf rukh karne ka hukum diya gaya hai, pas tum bhi usi taraf rukh kar lo!' Us waqt logon ke rukh Shaam (Baitul Maqdis) ki taraf the, chunanche woh namaz ke andar hi Kaaba ki taraf ghoom gaye.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما):</p><ul><li><strong>Ibn Umar related:</strong> \"While worshippers were offering the dawn prayer in Masjid Quba, an announcer arrived calling out: 'Divine revelation descended upon the Prophet (ﷺ) tonight instructing him to face the Kaaba, so turn your faces toward it!' Their faces were toward the Levant (Jerusalem), and they turned completely around toward the Kaaba during the prayer itself.\"</li></ul>",
    summaryMessage: "Haq baat ki khabar milte hi bila-takhseer fauran amal karna Sahaba-e-Kiram ka sunehri tareeqa tha.",
    summaryMessageEnglish: "Instant obedience upon receiving verified divine guidance distinguished the sincere faith of the Companions."
  },
  // 16
  {
    id: 16,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Dono Qiblon (Baitul Maqdis aur Baitullah Kaaba) ki taraf rukh karke namaz padhne walon mein se aaj mere siwa dunya mein koi zinda baaqi nahi bacha hai.\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>Anas (رضي الله عنه) remarked:</strong> \"None remains alive today who offered prayer facing both Qiblahs (Jerusalem and the Kaaba) except myself.\"</li></ul>",
    summaryMessage: "Dono Qiblon ki taraf namaz padhne ka sharaf paane wale sahaba-e-kiram azeem tareekhi shaksiyat the.",
    summaryMessageEnglish: "Those blessed companions who prayed facing both sacred directions hold a distinct, historic rank in Islam."
  },
  // 17
  {
    id: 17,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضI الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"Masjid-e-Quba mein subah ki namaz ke dauran elaan hua ke Rasoolullah (ﷺ) ko Kaaba ka rukh karne ka hukum hua hai, toh namaziyon ne foran apna rukh Kaaba ki taraf pher liya.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما) via another chain:</p><ul><li><strong>Ibn Umar recounted:</strong> \"During the dawn prayer at Quba, announcement was made that the Prophet had been commanded to face the Kaaba, and the congregation pivoted immediately toward it.\"</li></ul>",
    summaryMessage: "Namaz ki halat mein khabar-e-wahid par aetemaad karke simt badal lena jaa'iz sabit hua.",
    summaryMessageEnglish: "Pivoting direction during prayer based on a reliable truthful report is legally validated by prophetic consensus."
  },
  // 18
  {
    id: 18,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Umar ne bayaan kiya:</strong> \"Jab Quba ke namaziyon ko raat ke nuzool-e-wahi ki khabar mili, toh unka chehra Baitul Maqdis ki taraf tha aur woh bila-jhijhak foran Kaaba ki taraf mud gaye.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما):</p><ul><li><strong>Ibn Umar affirmed:</strong> \"When worshippers at Quba were informed of the overnight revelation, they were facing Jerusalem and turned directly toward the Kaaba without hesitation.\"</li></ul>",
    summaryMessage: "Ita'at-e-Rasool mein shubaat aur takheer ke bajaye fauri tasleem-o-raza zaroori hai.",
    summaryMessageEnglish: "True devotion requires unhesitating submission and immediate compliance with prophetic instructions."
  },
  // 19
  {
    id: 19,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain ke humne Nabi Kareem (ﷺ) ke saath 16 ya 17 mahine tak Baitul Maqdis ki taraf namaz padhi, phir Allah ne Kaaba ki taraf pher diya:</p><ul><li><strong>Kuch log Qiblah badalne se pehle faut ho chuke the:</strong> Aur baaz log jung mein shaheed ho gaye the. Logon ne kaha: 'Unki un namazon ka kya banega jo unhone Baitul Maqdis ki taraf padhi theen?'</li><li><strong>Is par Allah Ta'ala ne yeh aayat naazil farmayi:</strong> 'Wa ma kaanallahu liyudee'a eemaanakum, innallaha bin-naasi la-ra'oofur raheem' (Aur Allah aisa nahi ke tumhare imaan aur namazon ko zaya kar de, beshak Allah logon par nihayat shafqat karne wala aur raham farmane wala hai - Surah Baqarah: 143).</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه): We prayed alongside the Prophet (ﷺ) toward Jerusalem for sixteen or seventeen months until Allah turned us toward the Kaaba:</p><ul><li><strong>Several companions had passed away prior to the redirection of the Qiblah:</strong> While others fell as martyrs. People inquired: 'What of their prayers offered toward Jerusalem?'</li><li><strong>Thereupon Allah revealed:</strong> 'And Allah would never cause your faith (i.e. prayers) to be lost; verily Allah is to mankind Full of Pity, Most Merciful' (Quran 2:143).</li></ul>",
    summaryMessage: "Allah Ta'ala apne mukhlis bandon ki kisi bhi purani nek ibadat ko zaya nahi farmata; shariat ka naya hukum pichli namazon ko batil nahi karta.",
    summaryMessageEnglish: "Allah never invalidates the past sincere devotions of His faithful servants; subsequent legislation preserves earlier rewards."
  },
  // 20
  {
    id: 20,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Nabi Kareem (ﷺ) Baitul Maqdis ki taraf namaz padhte the aur aasmaan ki taraf nigah utha kar Kaaba ke qiblah banne ke muntazir the. Jab aayat naazil hui toh Asr ke waqt log ruku ki halat mein hi Kaaba ki taraf ghoom gaye.\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه) via another chain:</p><ul><li><strong>Al-Bara related:</strong> \"The Prophet (ﷺ) prayed toward Jerusalem while gazing heavenward longing for the Kaaba. When revelation descended, worshippers pivoted toward the Kaaba while in the midst of Ruku.\"</li></ul>",
    summaryMessage: "Baitullah Kaaba Hazrat Ibrahim (عليه السلام) ka qiblah tha jiski taraf palatna shariat-e-Islamiya ka azeem nishan bana.",
    summaryMessageEnglish: "The Kaaba was the primordial sanctuary of Abraham, and turning toward it completed the hallmark identity of Islam."
  },
  // 21
  {
    id: 21,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Al-Bara ne bataya:</strong> \"Jo log Tahweel-e-Qiblah se pehle faut ho gaye the, unke mutalliq Sahaba ke sawal par Allah ne aayat naazil farmayi: 'Allah tumhare imaan ko hargiz zaya karne wala nahi hai' (Surah Baqarah: 143), yani unki pichli namazein ba-dastoor maqbool hain.\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>Al-Bara recounted:</strong> \"Concerning those who died before the change of Qiblah, Allah revealed: 'Allah would never let your faith be lost' (Quran 2:143), confirming that their prayers were fully accepted and rewarded.\"</li></ul>",
    summaryMessage: "Imaan aur namaz aapas mein laazim-o-malzoom hain; Allah Ta'ala ne namaz ko aayat mein 'Imaan' ke lafz se taabeer farmaya.",
    summaryMessageEnglish: "Prayer is so fundamentally woven into faith that the Quran explicitly designates past prayers as 'Iman'."
  },
  // 22
  {
    id: 22,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa riwayat karte hain ke maine Ummul Momineen Hazrat Aisha (رضي الله عنها) se daryaft kiya:</p><ul><li><strong>Maine arz kiya:</strong> \"Allah Ta'ala farmata hai: 'Beshak Safa aur Marwa Allah ki nishaniyon mein se hain, pas jo Baitullah ka Hajj ya Umrah kare us par in dono ke darmiyan tawaf (sa'ee) karne mein koi gunaah nahi' (Surah Baqarah: 158). Is aayat se lagta hai ke agar koi sa'ee na kare toh koi haraj nahi?\"</li><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Hargiz nahi mere bhatije! Agar iska yeh matlab hota toh aayat aise hoti ke 'un par tawaf na karne mein koi gunaah nahi'. Asal mein yeh aayat Ansar ke baare mein naazil hui jo zamana-e-jahiliyyat mein 'Manat' buth ke naam par ahram baandhte the aur Safa-o-Marwa ke darmiyan sa'ee ko bura samajhte the. Jab woh musalman hue toh unhone Nabi (ﷺ) se pucha, jis par Allah ne yeh aayat utaari ke in dono ke darmiyan sa'ee karne mein koi gunaah nahi! Aur Allah us shakhs ka Hajj ya Umrah poora nahi karta jo Safa aur Marwa ke darmiyan sa'ee na kare!\"</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair: I questioned Aisha (رضي الله عنها):</p><ul><li><strong>I asked:</strong> \"Allah states: 'Verily Safa and Marwa are among the Symbols of Allah, so whoever performs Hajj or Umrah, there is no sin upon him to walk between them' (Quran 2:158). Does this imply that skipping Sa'ee carries no sin?\"</li><li><strong>Aisha (رضي الله عنها) corrected me:</strong> \"By no means, my nephew! If it meant that, it would read 'no sin upon him not to walk between them'. In reality, this verse was revealed concerning the Ansar who in pre-Islamic times used to assume Ihram for the idol Manat and felt hesitant to walk between Safa and Marwa after embracing Islam. When they inquired of the Prophet (ﷺ), Allah revealed this verse removing their scruple. And Allah does not accept the Hajj or Umrah of anyone who neglects Sa'ee between Safa and Marwa!\"</li></ul>",
    summaryMessage: "Safa aur Marwa ke darmiyan Sa'ee karna Hajj aur Umrah ka laazmi rukn hai jiske baghair Hajj mukammal nahi hota.",
    summaryMessageEnglish: "Performing Sa'ee between Safa and Marwah is an indispensable pillar without which Hajj and Umrah remain incomplete."
  },
  // 23
  {
    id: 23,
    narrator: "Hazrat Asim bin Sulaiman (رحمة الله عليه)",
    narratorEnglish: "Narrated Asim bin Sulaiman (رحمة الله عليه)",
    text: "<p>Hazrat Asim riwayat karte hain ke maine Hazrat Anas bin Malik (رضي الله عنه) se Safa aur Marwa ke mutalliq pucha:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Hum zamana-e-jahiliyyat mein Safa aur Marwa ke darmiyan sa'ee ko jahiliyyat ki rasam samajhte the, isliye jab Islam aaya toh humne usey chhod diya. Tab Allah Ta'ala ne yeh aayat naazil farmayi: 'Beshak Safa aur Marwa Allah ki nishaniyon mein se hain...' (Surah Baqarah: 158), pas humne dobara sa'ee shuru kar di.\"</li></ul>",
    englishText: "<p>Narrated Asim bin Sulaiman: I questioned Anas bin Malik (رضي الله عنه) regarding Safa and Marwa:</p><ul><li><strong>Anas (رضي الله عنه) replied:</strong> \"We used to consider traversing them a custom of the Pre-Islamic Days of Ignorance, so when Islam arrived, we abandoned it. Thereupon Allah revealed: 'Verily Safa and Marwa are among the Symbols of Allah...' (Quran 2:158), so we resumed performing Sa'ee between them.\"</li></ul>",
    summaryMessage: "Safa aur Marwa Hazrat Hajra (عليها السلام) ki qurbani aur Tauheed ki yaadgaar nishaniyan hain.",
    summaryMessageEnglish: "Safa and Marwah represent sanctified monuments commemorating Hagar's sacrifice and reliance upon Allah."
  },
  // 24
  {
    id: 24,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jo shakhs is halat mein mar jaye ke woh Allah ke siwa kisi aur ko madd-e-muqabil (shareek/nidd) pukaarta ho, woh aag (Jahannam) mein dakhil hoga!\"</li><li><strong>Aur maine (Abdullah bin Mas'ud ne) kaha:</strong> \"Aur jo shakhs is halat mein mare ke woh Allah ke sath kisi ko shareek na thehrata ho, woh Jannat mein dakhil hoga!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه):</p><ul><li><strong>Allah's Messenger (ﷺ) pronounced:</strong> \"Whoever dies while invoking anyone other than Allah as a rival (Nidd) to Him, will enter the Fire of Hell!\"</li><li><strong>And I (Abdullah bin Mas'ud) stated:</strong> \"And whoever dies without associating any partner with Allah, will enter Paradise!\"</li></ul>",
    summaryMessage: "Tauheed par khatma Jannat ki zamaanat hai, jabke shirk par maut hamesha ke liye Jahannam ka sabab hai.",
    summaryMessageEnglish: "Departing this world upon pure monotheism guarantees Paradise, whereas dying upon polytheism seals entry into Hell."
  },
  // 25
  {
    id: 25,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Bani Israel par qisas (badla) farz tha magar unke liye khoon-baha (Diyyah) ki rukhsat na thi. Allah Ta'ala ne is Ummat par reham farmate hue farmaya: 'Aye imaan walo! Tum par maqtoolon ka qisas farz kiya gaya hai... pas jise uske bhai ki taraf se kuch maafi mil jaye toh bhalai ke sath peecha kare aur ehsaan ke sath ada kare; yeh tumhare Rab ki taraf se aasaani aur rehamat hai' (Surah Baqarah: 178).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas stated:</strong> \"The Law of Equality (Qisas) was prescribed upon the Children of Israel, but blood money (Diyyah) was not permitted to them. Allah bestowed mercy upon this Ummah, revealing: 'O you who believe! The law of equality in punishment is prescribed for you... but if any remission is made by the brother of the slain, let it be pursued with fairness and compensated with goodness; that is an alleviation and a mercy from your Lord' (Quran 2:178).\"</li></ul>",
    summaryMessage: "Islam ne qisas ke saath sath khoon-baha (Diyyah) aur afw-o-darguzar ka darwaza khol kar insaniyat par azeem rehmat farmayi.",
    summaryMessageEnglish: "Islam enriched justice with mercy by permitting financial compensation and voluntary pardon alongside capital retribution."
  },
  // 26
  {
    id: 26,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Allah ki muqarrar karda kitaab ka hukum Qisas (barabari ka badla) hai!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) affirmed:</strong> \"The definitive decree of the Book of Allah is Qisas (equal retribution in punishment)!\"</li></ul>",
    summaryMessage: "Qanoon-e-Qisas insaaf aur aman ka zamin hai, jismein har fard ke aaza aur jaan ka barabar hisaab hai.",
    summaryMessageEnglish: "The law of equal retribution safeguards social justice, ensuring equal sanctity for bodily integrity and human life."
  },
  // 27
  {
    id: 27,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضI الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke unki phuphi Rubayyi' bint Nadr ne ek ladki ka saamne ka daant tod diya:</p><ul><li><strong>Rubayyi' ke khandan ne maafi aur diyyat pesh ki:</strong> Magar doosre khandan ne inkar kiya aur Nabi Kareem (ﷺ) ke paas muqadma le gaye. Nabi Kareem (ﷺ) ne Qisas (daant ke badle daant todne) ka hukum diya.</li><li><strong>Hazrat Anas bin Nadr (رضي الله عنه) ne arz kiya:</strong> \"Ya Rasoolullah! Kya Rubayyi' ka daant toda jayega? Us Zaat ki qasam jisne aapko haq ke saath bheja! Rubayyi' ka daant nahi toda jayega!\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Anas! Allah ki Kitaab ka hukum qisas hai!\" Phir achanak mutasira khandan ne khushi se maafi qabool kar li aur qisas chhod diya.</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Beshak Allah ke kuch bande aise hain ke agar woh kisi baat par Allah par qasam kha lein, toh Allah unki qasam ko zaroor poora farmata hai!\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): His paternal aunt Ar-Rubayyi' broke the front incisor tooth of a young woman:</p><ul><li><strong>Her family offered compensation and sought pardon:</strong> But the victim's kin refused and brought the dispute to the Prophet (ﷺ). The Prophet (ﷺ) decreed Qisas (breaking an incisor in return).</li><li><strong>Anas bin An-Nadr (رضي الله عنه) pleaded:</strong> \"O Messenger of Allah! Shall the tooth of Ar-Rubayyi' be broken? By Him Who sent you with the truth, her tooth will not be broken!\"</li><li><strong>Allah's Messenger (ﷺ) said:</strong> \"O Anas! The decree of the Book of Allah is Qisas!\" Shortly thereafter, the victim's family relented and granted total pardon.</li><li><strong>Allah's Messenger (ﷺ) remarked:</strong> \"Verily, among the servants of Allah are those who, if they adjure an oath upon Allah, Allah surely fulfills it!\"</li></ul>",
    summaryMessage: "Allah Ta'ala apne mukhlis bandon ki laaj rakhta hai aur unki qasamon ko poora farma deta hai.",
    summaryMessageEnglish: "Allah honors His beloved devotees, bringing circumstances to pass so as to fulfill their righteous oaths."
  },
  // 28
  {
    id: 28,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"Zamana-e-jahiliyyat mein log Ashura (10 Muharram) ka roza rakha karte the. Lekin jab mah-e-Ramzan ke roze farz kiye gaye toh Rasoolullah (ﷺ) ne farmaya: 'Ashura Allah ke dinon mein se ek din hai, pas jo chahe is din roza rakhe aur jo chahe chhod de.'\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما):</p><ul><li><strong>Ibn Umar said:</strong> \"The people of Pre-Islamic Ignorance used to fast on the day of Ashura. But when the obligatory fasting of Ramadan was revealed, Allah's Messenger (ﷺ) said: 'Ashura is one of the days of Allah; whoever wishes may fast, and whoever wishes may leave it.'\"</li></ul>",
    summaryMessage: "Ramzan ke farz roze naazil hone ke baad Ashura ka roza mustahab aur ikhtiyari ho gaya.",
    summaryMessageEnglish: "With the obligation of Ramadan fasting established, fasting on the day of Ashura became a recommended option."
  },
  // 29
  {
    id: 29,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Ramzan ke roze farz hone se pehle log Ashura ka roza rakhte the aur Kaaba par ghilaf chadhate the. Jab Ramzan ke roze farz hue toh Rasoolullah (ﷺ) ne farmaya: 'Jo chahe Ashura ka roza rakhe aur jo chahe chhod de.'\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha stated:</strong> \"Before the fasting of Ramadan was made obligatory, people used to fast on Ashura and drape the Kaaba with its cover. When Ramadan was made compulsory, Allah's Messenger (ﷺ) said: 'Whoever wishes to fast on Ashura may do so, and whoever wishes may abstain.'\"</li></ul>",
    summaryMessage: "Mah-e-Ramzan ko tamam ibadaat-e-siyam par azeem fazilat aur farziyat ka sharaf haasil hai.",
    summaryMessageEnglish: "The month of Ramadan possesses supreme status as the exclusive period of mandatory fasting in Islam."
  },
  // 30
  {
    id: 30,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه)",
    narratorEnglish: "Narrated Abdullah bin Mas'ud (رضي الله عنه)",
    text: "<p>Hazrat Abdullah bin Mas'ud (رضي الله عنه) riwayat karte hain ke Ash'ath bin Qais unke paas aaye jabke woh khana kha rahe the:</p><ul><li><strong>Ash'ath ne kaha:</strong> \"Aaj toh Ashura ka din hai (aur aap khana kha rahe hain)?\"</li><li><strong>Hazrat Abdullah bin Mas'ud ne farmaya:</strong> \"Ramzan ke roze naazil hone se pehle is din roza rakha jata tha, magar jab Ramzan naazil hua toh yeh chhod diya gaya; aao tum bhi khana khao!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Mas'ud (رضي الله عنه): Al-Ash'ath bin Qais entered upon him while he was taking a meal:</p><ul><li><strong>Al-Ash'ath remarked:</strong> \"Today is the day of Ashura (yet you are eating)?\"</li><li><strong>Abdullah bin Mas'ud replied:</strong> \"Fasting was observed on this day prior to the revelation of Ramadan, but once Ramadan was revealed, it was left optional; come and eat!\"</li></ul>",
    summaryMessage: "Nafl roze ko farz ka darja nahi dena chahiye; shariat ke ahkaam ke daire mein rehna hi deendari hai.",
    summaryMessageEnglish: "Voluntary observances should not be conflated with binding obligations; adhering strictly to divine rulings preserves religion."
  },
  // 31
  {
    id: 31,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Zamana-e-jahiliyyat mein Quraish Ashura ka roza rakhte the aur Rasoolullah (ﷺ) bhi rakhte the. Jab Aap (ﷺ) Madinah tashreef laaye toh Aapne khud bhi roza rakha aur sahaba ko bhi hukum diya. Phir jab Ramzan farz hua toh farz sirf Ramzan raha aur Ashura ka roza chhod diya gaya; jo chahta rakhta aur jo chahta chhod deta.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha related:</strong> \"In pre-Islamic times, the Quraish used to fast on Ashura, and Allah's Messenger (ﷺ) fasted on it too. Upon migrating to Medina, he fasted on it and commanded the companions to fast. When Ramadan was made obligatory, Ramadan became the duty and Ashura was made voluntary; whoever wished fasted and whoever wished abstained.\"</li></ul>",
    summaryMessage: "Deen-e-Islam mein tadreej aur sahulat hai; nafl roze ka sawab apni jagah azeem hai.",
    summaryMessageEnglish: "Islamic legislation introduced spiritual duties progressively, leaving voluntary acts open to personal devotion."
  },
  // 32
  {
    id: 32,
    narrator: "Hazrat Ata bin Abi Rabah (رحمة الله عليه)",
    narratorEnglish: "Narrated Ata bin Abi Rabah (رحمة الله عليه)",
    text: "<p>Hazrat Ata riwayat karte hain ke unhone Hazrat Abdullah bin Abbas (رضي الله عنهما) ko yeh aayat padhte suna:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Wa alalladheena yuteeqoona-hoo fidyatun ta'amu miskeen' (Surah Baqarah: 184). Yeh aayat mansookh nahi hai, balke yeh un zaeef boodhe mard aur zaeef aurat ke liye hai jo roza rakhne ki taqat nahi rakhte, woh har roze ke badle ek miskeen ko khana khilayein.\"</li></ul>",
    englishText: "<p>Narrated Ata bin Abi Rabah: He heard Abdullah bin Abbas (رضي الله عنهما) recite:</p><ul><li><strong>Ibn Abbas explained:</strong> \"'And for those who can fast only with extreme hardship, a ransom of feeding a poor person' (Quran 2:184). This verse is not abrogated; it applies to the elderly man and elderly woman who lack the physical strength to fast—they feed a poor person for every missed day.\"</li></ul>",
    summaryMessage: "Boodhe aur daaimi bimaar afrad jo roza rakhne se qasir hon unke liye roze ka badla Fidyah ada karna hai.",
    summaryMessageEnglish: "Elderly or chronically ill individuals unable to fast are granted the concession of expiating each day through feeding the destitute."
  },
  // 33
  {
    id: 33,
    narrator: "Hazrat Nafi' Maula Ibn Umar (رحمة الله عليه)",
    narratorEnglish: "Narrated Nafi' (رحمة الله عليه)",
    text: "<p>Hazrat Nafi' riwayat karte hain ke Hazrat Abdullah bin Umar (رضي الله عنهما) ne yeh aayat padhi:</p><ul><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"'Fidyatun ta'amu miskeen' wali aayat aam sehatmand logon ke haq mein agli aayat 'Faman shahida minkumush-shahra fal-yasumh' ke zariye mansookh ho chuki hai.\"</li></ul>",
    englishText: "<p>Narrated Nafi': Abdullah bin Umar (رضي الله عنهما) recited the verse and noted:</p><ul><li><strong>Ibn Umar said:</strong> \"The verse regarding the ransom of feeding the poor was abrogated for able-bodied persons by the subsequent verse: 'So whoever among you witnesses the month, must fast it' (Quran 2:185).\"</li></ul>",
    summaryMessage: "Sehatmand aur qabil shakhs ke liye fidyah de kar roza chhodna jaa'iz nahi; roza rakhna laazmi farz hai.",
    summaryMessageEnglish: "Able-bodied individuals cannot opt for ransom instead of fasting; observing the fast is strictly mandatory."
  },
  // 34
  {
    id: 34,
    narrator: "Hazrat Salama bin Al-Akwa' (رضي الله عنه)",
    narratorEnglish: "Narrated Salama bin Al-Akwa' (رضي الله عنه)",
    text: "<p>Hazrat Salama bin Al-Akwa' (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Salama ne farmaya:</strong> \"Jab aayat 'Wa alalladheena yuteeqoona-hoo fidyatun ta'amu miskeen' naazil hui, toh jo shakhs roza na rakhna chahta woh fidyah de deta, yahan tak ke baad wali aayat 'Shahru Ramadaanal-ladhee unzila feehil Quran... faman shahida minkumush-shahra fal-yasumh' naazil hui aur usne is ikhtiyar ko mansookh kar diya.\"</li></ul>",
    englishText: "<p>Narrated Salama bin Al-Akwa' (رضي الله عنه):</p><ul><li><strong>Salama said:</strong> \"When the verse 'And for those who can fast only with difficulty, a ransom of feeding a poor person' was revealed, whoever wished to forgo fasting would give a ransom, until the succeeding verse: 'The month of Ramadan in which was revealed the Quran... so whoever witnesses the month must fast' was revealed, abrogating that optional concession.\"</li></ul>",
    summaryMessage: "Islam mein ibteeda mein aasaani di gayi phir pukhta hukum naafiz farmaya gaya.",
    summaryMessageEnglish: "Divine law initially accommodated early converts with leniency before establishing the permanent obligation of fasting."
  },
  // 35
  {
    id: 35,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain ke ibteda mein musalman jab roza rakhte toh iftar ke baad so jane par khana, peena aur biwi ke paas jana haram ho jata tha:</p><ul><li><strong>Hazrat Qais bin Sirmah Ansari rozana kheti baadi karte the:</strong> Iftar ke waqt ghar aaye aur biwi se khana maanga. Biwi khana lene gayi toh thakawat se unki aankh lag gayi. Jab biwi aayi toh afsos kiya. Agle din dopahar ko Qais ghash kha kar behosh ho gaye. Yeh waqia Nabi Kareem (ﷺ) ke saamne bayaan hua.</li><li><strong>Aur baaz sahaba ne biwiyon ke paas jane mein kotahi ki:</strong> Is par Allah Ta'ala ne rehamat farmate hue aayat naazil ki: 'Uhillal lakum laylatas-siyaami ar-rafathu ila nisaa'ikum... wa kooloo wash-raboo hatta yatabayyana lakumul khaytul abyadu minal khaytil aswad minal fajr' (Rozon ki raaton mein biwiyon se milna halal kar diya gaya, aur khao aur piyo yahan tak ke subah ki safaid dori siyaah dori se numayan ho jaye - Surah Baqarah: 187). Musalman is aasaani par be-hadd khush hue!</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه): In early Islam, once a fasting person slept after sunset, eating, drinking, and intimacy became prohibited until the following night:</p><ul><li><strong>Qais bin Sirmah Al-Ansari worked hard in date-groves:</strong> Returning home at sunset, he asked his wife for food. While she went to prepare it, he fell asleep from exhaustion. Waking up, he could no longer eat, and by midday the next day he collapsed unconscious. The matter was reported to the Prophet (ﷺ).</li><li><strong>Some believers also succumbed to intimacy during the night:</strong> Thereupon Allah mercifully revealed: 'It is made lawful for you on the night of the fasts to have relations with your wives... and eat and drink until the white thread of dawn becomes distinct to you from the black thread of night' (Quran 2:187). The Muslims rejoiced exceedingly at this divine relief!</li></ul>",
    summaryMessage: "Allah Ta'ala ne musalmanon par aasaani farma kar roze ki raaton mein Sehri tak khane, peene aur ahl-o-ayal ke huqooq ko halal farma diya.",
    summaryMessageEnglish: "Allah mercifully eased fasting restrictions, permitting nourishment and marital intimacy throughout the entire night until true dawn."
  },
  // 36
  {
    id: 36,
    narrator: "Hazrat Amir Ash-Sha'bi (رحمة الله عليه)",
    narratorEnglish: "Narrated Ash-Sha'bi (رحمة الله عليه)",
    text: "<p>Hazrat Ash-Sha'bi riwayat karte hain ke Hazrat Adi bin Hatim (رضي الله عنه) ne safaid aur siyaah dora liya:</p><ul><li><strong>Hazrat Adi ne bayaan kiya:</strong> \"Maine do dhage (ek safaid aur ek kala) apne takiye ke neeche rakhe. Raat ko uth kar unhein dekhta raha magar fark wazeh na hua. Subah maine Rasoolullah (ﷺ) se arz kiya ke maine do dhage rakhe the.\"</li><li><strong>Rasoolullah (ﷺ) ne muskurate hue farmaya:</strong> \"Tumhara takiya toh bohat chauda nikla agar subah ki safaidi aur raat ki siyahi tere takiye ke neeche sama gayi! Asal mein isse murad raat ki tareeki aur subah ki roshni (Fajr) hai!\"</li></ul>",
    englishText: "<p>Narrated Ash-Sha'bi: Adi bin Hatim (رضي الله عنه) took two cords, one white and one black:</p><ul><li><strong>Adi recounted:</strong> \"I placed two threads beneath my pillow, looking at them through the night, but could not distinguish between them. In the morning I said: 'O Messenger of Allah! I placed two threads under my pillow.'\"</li><li><strong>Allah's Messenger (ﷺ) smiled and remarked:</strong> \"Your pillow must be exceedingly wide if the whiteness of dawn and darkness of night fit under it! It refers simply to the darkness of night and the light of dawn!\"</li></ul>",
    summaryMessage: "Quran Majeed ki aayat mein 'safaid dora' subah-e-sadiq aur 'kala dora' raat ki tareeki ka kinaya (ishaara) hai.",
    summaryMessageEnglish: "The 'white thread' metaphorically signifies the light of true dawn breaking forth from the 'black thread' of night."
  },
  // 37
  {
    id: 37,
    narrator: "Hazrat Adi bin Hatim (رضي الله عنه)",
    narratorEnglish: "Narrated Adi bin Hatim (رضي الله عنه)",
    text: "<p>Hazrat Adi bin Hatim (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Adi ne arz kiya:</strong> \"Ya Rasoolullah! Safaid aur siyaah dhage se kya murad hai? Kya yeh waqayi do sooti dhage hain?\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Nahi! Balke isse murad raat ki tareeki aur din (Fajr) ki safaid roshni hai!\"</li></ul>",
    englishText: "<p>Narrated Adi bin Hatim (رضي الله عنه):</p><ul><li><strong>Adi asked:</strong> \"O Messenger of Allah! What is meant by the white thread distinct from the black thread? Are they literal threads?\"</li><li><strong>Allah's Messenger (ﷺ) replied:</strong> \"No! Rather, it is the darkness of night and the brightness of the day (dawn)!\"</li></ul>",
    summaryMessage: "Sehri ka aakhri waqt Subah-e-Sadiq ke tuloo hone tak hai, jab mashriq mein roshni ki safaid lakeer numayan ho jaye.",
    summaryMessageEnglish: "The pre-dawn meal (Suhoor) concludes precisely with the appearance of the true horizontal light of dawn."
  },
  // 38
  {
    id: 38,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه)",
    narratorEnglish: "Narrated Sahl bin Sa`d (رضي الله عنه)",
    text: "<p>Hazrat Sahl bin Sa'd (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Sahl ne farmaya:</strong> \"Pehle aayat naazil hui: 'Khao aur piyo yahan tak ke safaid dora siyaah dore se numayan ho jaye', magar lafz 'Minal Fajr' (fajr ka) shamil na tha. Log roze ke liye apne paon par safaid aur kala dhaga baandh kar khate rehte the jab tak dono mein tameez na ho jaye. Phir Allah Ta'ala ne 'Minal Fajr' ka lafz naazil farmaya, tab sab par wazeh ho gaya ke isse murad raat aur din hain.\"</li></ul>",
    englishText: "<p>Narrated Sahl bin Sa`d (رضي الله عنه):</p><ul><li><strong>Sahl said:</strong> \"The verse was initially revealed: 'Eat and drink until the white thread appears distinct from the black thread,' without the words 'of dawn'. Some men tied a white thread to one leg and a black thread to the other, eating until they could tell them apart in daylight. Thereupon Allah revealed the clarifying words: 'of dawn' (Minal Fajr), and people realized it signified night and day.\"</li></ul>",
    summaryMessage: "Quran Majeed ki aayatein baaz auqaat mazeed wazahat ke saath utrein taake aam logon par ma'ani bilkul saaf ho sakein.",
    summaryMessageEnglish: "Subsequent Quranic clarifications removed literal misunderstandings, highlighting the precise spiritual essence."
  },
  // 39
  {
    id: 39,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Zamana-e-jahiliyyat mein jab Ansar Hajj ka ahram baandhte toh apne gharon ke darwaze se dakhil nahi hote the balke deewar phalang kar peeche se aate the. Ek shakhs darwaze se dakhil ho gaya toh logon ne usey ta'ana diya. Is par Allah Ta'ala ne aayat naazil farmayi: 'Yeh koi neki nahi ke tum gharon mein peeche se dakhil ho, balke neki toh uski hai jo parhezgar bane; aur gharon mein unke darwazon se aao aur Allah se daro taake tum falah pao' (Surah Baqarah: 189).\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>Al-Bara related:</strong> \"In pre-Islamic times, when the Ansar assumed Ihram, they would not enter their houses through the front doors, but jumped over the rear walls. When a man entered through his front door, people censured him. Thereupon Allah revealed: 'It is not righteousness that you enter houses from the back, but righteousness is to fear Allah; so enter houses through their doors and fear Allah that you may prosper' (Quran 2:189).\"</li></ul>",
    summaryMessage: "Deen-e-Islam ne man-ghadat rasm-o-riwaaj aur be-bunyad wahmon ko khatam karke aql-o-shariat ki seedhi raah dikhayi.",
    summaryMessageEnglish: "Islam abolished superstitious pagan taboos, restoring natural dignified norms anchored in piety and common sense."
  },
  // 40
  {
    id: 40,
    narrator: "Hazrat Nafi' Maula Ibn Umar (رحمة الله عليه)",
    narratorEnglish: "Narrated Nafi' (رحمة الله عليه)",
    text: "<p>Hazrat Nafi' riwayat karte hain ke Fitnah-e-Ibn Zubair ke dauran do aadmi Hazrat Abdullah bin Umar (رضي الله عنهما) ke paas aaye aur kaha:</p><ul><li><strong>Unhone kaha:</strong> \"Log aapas mein lad rahe hain aur aap Umar ke bete aur Rasoolullah (ﷺ) ke sahabi hain, aap jung mein shareek kyun nahi hote?\"</li><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"Mujhe is baat ne roka hai ke Allah ne musalman ka khoon bahana haram qaraar diya hai!\"</li><li><strong>Unhone kaha:</strong> \"Kya Allah ne yeh nahi farmaya: 'Aur unse lado yahan tak ke fitnah baaqi na rahe' (Surah Baqarah: 193)?\"</li><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"Humne Rasoolullah (ﷺ) ke zamane mein ladayi ki thi yahan tak ke shirk ka fitnah khatam ho gaya aur deen Allah ke liye ho gaya! Magar tum log isliye ladna chahte ho taake fitnah paida ho aur deen ghair-Allah ke liye ho jaye!\"</li></ul>",
    englishText: "<p>Narrated Nafi': During the political conflict of Ibn Az-Zubair, two men visited Abdullah bin Umar (رضي الله عنهما) urging:</p><ul><li><strong>They urged:</strong> \"People are embroiled in conflict, and you are the son of Umar and a noble Companion of the Prophet; what prevents you from marching out to fight?\"</li><li><strong>Ibn Umar answered:</strong> \"What restrains me is that Allah has made unlawful the shedding of a Muslim's blood!\"</li><li><strong>They contested:</strong> \"Did not Allah declare: 'And fight them until there is no more fitnah' (Quran 2:193)?\"</li><li><strong>Ibn Umar retorted:</strong> \"We fought during the era of Allah's Messenger (ﷺ) until the fitnah of polytheism was eradicated and religion was wholly for Allah! But you wish to fight to ignite fitnah and make religion for worldly dominance!\"</li></ul>",
    summaryMessage: "Aapas ke musalmanon ki ladayi fitnah hai jisse door rehna chahiye; Quran ki aayaton ka galat istemal nahi karna chahiye.",
    summaryMessageEnglish: "Internal bloodshed between Muslims constitutes destructive fitnah; Quranic verses on combating polytheism cannot be misapplied to civil strife."
  },
  // 41
  {
    id: 41,
    narrator: "Hazrat Abu Wail (رحمة الله عليه)",
    narratorEnglish: "Narrated Abu Wail (رحمة الله عليه)",
    text: "<p>Hazrat Abu Wail riwayat karte hain ke Hazrat Hudhaifa (رضي الله عنه) ne farmaya:</p><ul><li><strong>Hazrat Hudhaifa (رضي الله عنه) ne farmaya:</strong> \"Yeh aayat: 'Aur Allah ki raah mein kharch karo aur apne haathon halakat mein na pado' (Surah Baqarah: 195), Allah ki raah (Jihad aur sadqaat) mein kharch karne ke baare mein naazil hui thi (yani kharch band karke bukhl karna apne aap ko halakat mein daalna hai).\"</li></ul>",
    englishText: "<p>Narrated Abu Wail: Hudhaifa bin Al-Yaman (رضي الله عنه) stated:</p><ul><li><strong>Hudhaifa (رضي الله عنه) affirmed:</strong> \"The verse: 'And spend in the Cause of Allah and do not throw yourselves into destruction with your own hands' (Quran 2:195) was revealed concerning spending in the Cause of Allah (stinting and abandoning spending is what constitutes self-destruction).\"</li></ul>",
    summaryMessage: "Allah ki raah mein maali qurbani se haath kheench lena qoum aur fard ke liye roohani halakat ka sabab hai.",
    summaryMessageEnglish: "Withholding financial spending in righteous causes brings spiritual decline and societal vulnerability."
  },
  // 42
  {
    id: 42,
    narrator: "Hazrat Abdullah bin Ma'qil (رحمة الله عليه)",
    narratorEnglish: "Narrated Abdullah bin Ma'qil (رحمة الله عليه)",
    text: "<p>Hazrat Abdullah bin Ma'qil riwayat karte hain ke main Kufa ki masjid mein Hazrat Ka'b bin Ujrah (رضي الله عنه) ke paas baitha aur Fidyah ki aayat ke mutalliq pucha:</p><ul><li><strong>Hazrat Ka'b bin Ujrah ne farmaya:</strong> \"Yeh aayat khas mere baare mein naazil hui thi. Hudaybiyyah ke roz mujhe Nabi (ﷺ) ke paas laya gaya jabke mere sar ki joonkhein mere chehre par tapak rahi theen. Nabi Kareem (ﷺ) ne farmaya: 'Mujhe andazah na tha ke tumhari takleef is hadd tak pahuonch chuki hai!'\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kya tumhare paas bakri hai?\" Maine arz kiya nahi. Aap (ﷺ) ne farmaya: \"Toh apna sar mundwa lo aur teen din ke roze rakh lo, ya cheh (6) miskeenon ko aadha aadha Saa' khana khila do, ya ek bakri ki qurbani kar do!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Ma'qil: I sat with Ka'b bin Ujra (رضي الله عنه) in the Kufa mosque and questioned him regarding the verse of ransom (Fidya):</p><ul><li><strong>Ka'b bin Ujra stated:</strong> \"This verse was revealed specifically concerning me. At Al-Hudaybiyyah, I was brought before the Prophet (ﷺ) while lice were dropping profusely over my face. Allah's Messenger (ﷺ) said: 'I did not imagine your distress had reached such severity!'\"</li><li><strong>The Prophet (ﷺ) asked:</strong> \"Can you afford a sheep for sacrifice?\" I replied no. He instructed: \"Then shave your head and observe fast for three days, or feed six poor people half a Sa' each, or sacrifice a sheep as ransom!\"</li></ul>",
    summaryMessage: "Ahram ki halat mein majboori ya takleef ki wajah se sar mundwane par Fidyah (roza, sadqa ya qurbani) ka asaan badla shariat ne ata farmaya.",
    summaryMessageEnglish: "Shaving the head in Ihram due to painful infestation is excused by offering an expiatory ransom of fasting, feeding, or slaughter."
  },
  // 43
  {
    id: 43,
    narrator: "Hazrat Imran bin Husain (رضي الله عنهما)",
    narratorEnglish: "Narrated Imran bin Husain (رضي الله عنهما)",
    text: "<p>Hazrat Imran bin Husain (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Imran ne farmaya:</strong> \"Hajj-e-Tamattu ki aayat Allah ki Kitaab mein naazil hui aur humne Rasoolullah (ﷺ) ke sath usey ada kiya. Quran mein koi aisi aayat naazil nahi hui jisne ise haram kiya ho, aur na Nabi (ﷺ) ne wisaal tak isse mana farmaya. Phir ek shakhs ne apni raye se jo chaha kaha (yani mahe-hajj mein umrah ko napasand kiya).\"</li></ul>",
    englishText: "<p>Narrated Imran bin Husain (رضي الله عنهما):</p><ul><li><strong>Imran stated:</strong> \"The verse permitting Hajj-at-Tamattu was revealed in the Book of Allah, and we performed it in the company of Allah's Messenger (ﷺ). No verse was ever revealed prohibiting it, nor did the Prophet (ﷺ) forbid it until he died. Afterward, a man spoke according to his personal opinion.\"</li></ul>",
    summaryMessage: "Hajj-e-Tamattu Quran aur Sunnat se saabit shuda mashroo ibadat hai jo qiyamat tak jaa'iz hai.",
    summaryMessageEnglish: "Hajj-at-Tamattu is established by the Quran and Sunnah, remaining valid and sanctioned until the Day of Resurrection."
  },
  // 44
  {
    id: 44,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Ukaaz, Mijannah aur Zul-Majaz zamana-e-jahiliyyat ke bazaron ke naam the. Musalmanon ne socha ke Hajj ke ayyam mein wahan tijarat karna gunaah hoga. Is par Allah Ta'ala ne aayat naazil farmayi: 'Ismein tum par koi gunaah nahi ke tum (Hajj ke safar mein) apne Rab ka fazl (halal tijarat) talaash karo' (Surah Baqarah: 198).\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas said:</strong> \"Ukaz, Mijanna, and Dhul-Majaz were commercial markets in pre-Islamic times. When Islam arrived, Muslims felt scrupulous about trading during the pilgrimage season. Thereupon Allah revealed: 'There is no sin upon you if you seek the Bounty of your Lord (by lawful trade during Hajj)' (Quran 2:198).\"</li></ul>",
    summaryMessage: "Hajj ke safar mein halal tijarat aur rozi kamana jaa'iz hai; Islam deen aur dunya dono mein tawazun sikhata hai.",
    summaryMessageEnglish: "Engaging in lawful commerce during pilgrimage journeys is permissible, balancing spiritual duties with honorable worldly needs."
  },
  // 45
  {
    id: 45,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Quraish aur unke deen par chalne wale (Al-Hums) Muzdalifah mein thehrate the aur kehte the ke hum haram ke rehne wale hain isliye haram ki hadood se bahar nahi jayenge, jabke baaqi Arab Arafat (hudood-e-haram se bahar) mein thehrate the. Jab Islam aaya toh Allah ne apne Nabi (ﷺ) ko hukum diya ke Arafat jayein aur wahin thehrein aur wahin se sab ke saath lautein; yahi matlab hai is aayat ka: 'Phir wahin se lauto jahan se sab log laut kar aate hain' (Surah Baqarah: 199).\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha explained:</strong> \"The Quraish and their allies (Al-Hums) used to halt at Muzdalifah, claiming they were residents of the Sanctuary and would not step outside it, while other Arabs halted at Arafat. When Islam arrived, Allah commanded His Prophet (ﷺ) to proceed to Arafat and stand with all the people; this is the meaning of: 'Then depart from the place whence all the people depart' (Quran 2:199).\"</li></ul>",
    summaryMessage: "Islam ne nasabi ghuroor aur Quraish ke imtiyazat ko khatam karke Arafat ke maidan mein sab insano ko barabar khada kar diya.",
    summaryMessageEnglish: "Islam dismantled tribal elitism, uniting all humanity equally upon the blessed plains of Arafat."
  },
  // 46
  {
    id: 46,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke jo shakhs Hajj ka irada rakhta ho:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Woh Makkah mein aam kapdon mein Baitullah ka tawaf kar sakta hai jab tak Hajj ka ahram na baandhe. Phir jab 8 Zil-Hijjah ko Hajj ka ahram baandh kar Mina aur Arafat rawana ho toh us par qurbani ka janwar (Hadi) laazim hota hai agar usne Tamattu kiya ho.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Regarding one performing pilgrimage from Mecca:</p><ul><li><strong>Ibn Abbas stated:</strong> \"A person intending Hajj may circumambulate the Kaaba in normal attire prior to assuming Ihram for Hajj. Once he assumes Ihram on the 8th of Dhul-Hijjah and proceeds to Arafat, a sacrificial animal (Hadi) is due if performing Tamattu.\"</li></ul>",
    summaryMessage: "Manasik-e-Hajj ki tarteeb aur ahkaam ki pabandi haji ke liye roohani kamiyabi ka zariya hai.",
    summaryMessageEnglish: "Adhering meticulously to the sequential rites of pilgrimage fulfills the divine prerequisites of Hajj."
  },
  // 47
  {
    id: 47,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Anas ne farmaya:</strong> \"Rasoolullah (ﷺ) kasrat se yeh dua manga karte the: 'Rabbana aatina fid-dunya hasanatan wa fil-aakhirati hasanatan wa qina azaaban-naar' (Aye hamare Rab! Hamein dunya mein bhi bhalai ata farma aur aakhirat mein bhi bhalai ata farma aur hamein Aag ke azaab se bacha le - Surah Baqarah: 201).\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>Anas said:</strong> \"The supplication most frequently invoked by Allah's Messenger (ﷺ) was: 'Rabbana aatina fid-dunya hasanatan wa fil-aakhirati hasanatan wa qina azaaban-naar' (Our Lord! Grant us in this world that which is good and in the Hereafter that which is good, and save us from the punishment of the Fire - Quran 2:201).\"</li></ul>",
    summaryMessage: "Yeh dua dunya-o-aakhirat ki tamaam bhalaiyon, aafiyat, nematon aur Jahannam se najaat ka mukammal majmooa hai.",
    summaryMessageEnglish: "This Quranic supplication encompasses the entirety of worldly well-being, celestial bliss in the hereafter, and salvation from Hell."
  },
  // 48
  {
    id: 48,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke Rasoolullah (ﷺ) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Allah Ta'ala ke nazdeek sabse zyada na-pasandeeda shakhs woh hai jo sakht jhagdaloo aur be-ja behas karne wala (Al-Aladdul Khasim) ho!\" (Surah Baqarah: 204).</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Allah's Messenger (ﷺ) said:</p><ul><li><strong>Allah's Messenger (ﷺ) declared:</strong> \"The most hated of persons in the sight of Allah is the most quarrelsome and litigious disputant (Al-Aladdul Khasim)!\" (Quran 2:204).</li></ul>",
    summaryMessage: "Be-ja jhagde, zid aur dushmani par ade rehne wale se Allah Ta'ala sakht naraz hota hai; narmi aur sulah ikhtiyar karni chahiye.",
    summaryMessageEnglish: "Insolent litigiousness, malice, and stubborn argumentation are intensely detested by Allah; reconciliation and gentleness are mandated."
  },
  // 49
  {
    id: 49,
    narrator: "Hazrat Abdullah bin Abi Mulaika (رحمة الله عليه)",
    narratorEnglish: "Narrated Abdullah bin Abi Mulaika (رحمة الله عليه)",
    text: "<p>Hazrat Ibn Abi Mulaika riwayat karte hain ke Hazrat Abdullah bin Abbas (رضي الله عنهما) ne yeh aayat padhi:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"'Hatta idha istay'asar-rusulu wa zannoo annahum qad koodhiboo' (Surah Yusuf: 110), unhone 'kudhiboo' ko takhfeef ke saath padha aur farmaya ke ambiya bashar the aur aazmaish ki shiddat mein unhein yeh andeshah hua ke unse kiya gaya madad ka wada takheer ka shikaar ho raha hai, phir fauran Allah ki fatah pahuonch gayi!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abi Mulaika: Abdullah bin Abbas (رضي الله عنهما) recited:</p><ul><li><strong>Ibn Abbas commented:</strong> \"'Until when the Messengers despaired and thought they were denied, Our help came unto them' (Quran 12:110), explaining that in the depth of human testing, prophets endured extreme trials until divine rescue arrived swiftly.\"</li></ul>",
    summaryMessage: "Ambiya-e-Kiram par bhi azeem aazmaishein aati hain magar Allah ki madad bil-aakhir unhi ke liye aati hai.",
    summaryMessageEnglish: "Even God's chosen messengers endured immense human distress, yet divine victory unfailingly crowned their perseverance."
  },
  // 50
  {
    id: 50,
    narrator: "Hazrat Nafi' Maula Ibn Umar (رحمة الله عليه)",
    narratorEnglish: "Narrated Nafi' (رحمة الله عليه)",
    text: "<p>Hazrat Nafi' riwayat karte hain ke Hazrat Abdullah bin Umar (رضي الله عنهما) jab Quran padhte toh jab tak khatam na kar lete kisi se guftagu na farmate:</p><ul><li><strong>Ek din unhone Surah Al-Baqarah ki tilawat farmayi:</strong> Aur ek aayat par thehar kar mujhse pucha: \"Kya tum jaante ho yeh aayat kis silsile mein naazil hui thi?\" Maine kaha nahi.</li><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"'Nisaa'ukum harthul lakum fa'too harthakum anna shi'tum' (Tumhari auratein tumhari kheti hain, pas apni kheti mein aao jaise chaho - Surah Baqarah: 223), yeh biwiyon ke fitri maqam mein aane ke silsile mein naazil hui thi (aur qoum-e-Loot ke fe'l se sakhti se mana kiya gaya).\"</li></ul>",
    englishText: "<p>Narrated Nafi': Whenever Abdullah bin Umar (رضي الله عنهما) recited the Quran, he would never speak to anyone until he concluded his recitation:</p><ul><li><strong>One day he was reciting Surah Al-Baqarah:</strong> Pausing at a verse, he asked: \"Do you know the context of revelation for this verse?\" I replied no.</li><li><strong>Ibn Umar explained:</strong> \"'Your wives are a tilth for you, so approach your tilth when or how you will' (Quran 2:223) was revealed regarding lawful intimacy within the natural place of procreation, while unnatural acts are strictly forbidden.\"</li></ul>",
    summaryMessage: "Tilawat-e-Quran ke aadaab ka lihaz rakhna aur aayat ke shaane-nuzool ko samajhna sahaba ka tareeqa tha.",
    summaryMessageEnglish: "Maintaining silent reverence during Quranic recitation and understanding the precise contexts of revelation was the Companions' practice."
  }
];

const fileContent = `// Part 1: Hadiths 1-50 for Book 65: Prophetic Commentary on the Quran (Kitab at-Tafseer)
export const b65DataPart1 = ${JSON.stringify(part1Data, null, 2)};
`;

fs.writeFileSync('scripts/b65-data-part1.mjs', fileContent);
console.log(`Successfully generated scripts/b65-data-part1.mjs with ${part1Data.length} hadiths.`);

