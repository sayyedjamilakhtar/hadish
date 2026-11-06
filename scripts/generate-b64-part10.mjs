// Generate scripts/b64-data-part10.mjs (Hadiths 451-488)
import fs from 'fs';

const part10Data = [
  // 451
  {
    id: 451,
    narrator: "Hazrat Ummul Fadl bint Al-Harith (رضي الله عنها)",
    narratorEnglish: "Narrated Umm Al-Fadl bint Al-Harith (رضي الله عنها)",
    text: "<p>Hazrat Ummul Fadl bint Al-Harith (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Ummul Fadl ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ko Maghrib ki namaz mein Surah Al-Mursalat padhte hue suna, aur is namaz ke baad Aap (ﷺ) ne wisaal tak ba-jamat hamari imamat nahi farmayi.\"</li></ul>",
    englishText: "<p>Narrated Umm Al-Fadl bint Al-Harith (رضي الله عنها):</p><ul><li><strong>Umm Al-Fadl related:</strong> \"I heard Allah's Messenger (ﷺ) reciting Surah Al-Mursalat in the Maghrib prayer, and after that prayer he did not lead us in congregational prayer until he passed away.\"</li></ul>",
    summaryMessage: "Yeh aakhri ba-jamat namaz thi jo Rasoolullah (ﷺ) ne maraz-e-wisaal se qabl sahaba ki imamat farma kar ada ki.",
    summaryMessageEnglish: "This marked the final congregational prayer directly led by Allah's Messenger (ﷺ) prior to his mortal illness."
  },
  // 452
  {
    id: 452,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Hazrat Umar (رضي الله عنه) mujhe badri shuyookh ke saath bithate the:</p><ul><li><strong>Hazrat Abdur Rahman bin Awf ne aitraz kiya:</strong> \"Hamare ladke bhi iski umr ke hain, aap is bache ko hamare saath kyun bithate hain?\"</li><li><strong>Hazrat Umar (رضي الله عنه) ne sabke saamne Surah An-Nasr ki aayat padhi:</strong> \"Idha ja'a nasrullahi wal-fath... Is aayat ki kya taweel hai?\" Baaz ne kaha Allah ki madad aur fatah par shukr ka hukum hai, aur baaz khamosh rahe.</li><li><strong>Hazrat Umar ne pucha:</strong> \"Aye Ibn Abbas! Tum kya kehte ho?\" Maine arz kiya: \"Yeh Rasoolullah (ﷺ) ke wisaal ki khabar thi jo Allah ne unhein bata di thi ke jab fatah aa jaye toh samajh lijiye ke wisaal ka waqt qareeb aa gaya hai!\" Hazrat Umar ne farmaya: \"Main bhi is aayat se wahi jaanta hoon jo tumne bayaan kiya!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Umar (رضي الله عنه) used to seat me alongside the senior veterans of Badr:</p><ul><li><strong>Abdur Rahman bin Awf questioned:</strong> \"We have sons of his age, why do you admit this youth among us?\"</li><li><strong>Umar (رضي الله عنه) recited before them from Surah An-Nasr:</strong> \"'When the help of Allah and the victory come...' What is the meaning of this verse?\" Some replied it orders praise and repentance upon victory, while others remained silent.</li><li><strong>Umar turned to me:</strong> \"What do you say, O Ibn Abbas?\" I answered: \"It was the sign of the impending passing away of Allah's Messenger (ﷺ), informing him that once victory and triumph arrived, his appointed time was at hand!\" Umar affirmed: \"I know nothing from it except what you have just explained!\"</li></ul>",
    summaryMessage: "Hazrat Abdullah bin Abbas (رضي الله عنهما) ka Quran-fahmi mein maqam azeem tha aur Surah Nasr wisaal-e-Nabawi ka ishara thi.",
    summaryMessageEnglish: "Ibn Abbas possessed profound Quranic discernment; Surah An-Nasr foreshadowed the nearing departure of Allah's Messenger (ﷺ)."
  },
  // 453
  {
    id: 453,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke Jumerat ka din kaisa azeem gham ka din tha:</p><ul><li><strong>Hazrat Ibn Abbas ne rote hue farmaya:</strong> \"Jumerat ke din Rasoolullah (ﷺ) ki bimaari shadeed ho gayi aur Aap (ﷺ) ne farmaya: 'Mujhe likhne ka saamaan lao taake main tumhare liye ek aisi tehreer likh doon jiske baad tum kabhi gumraah na ho.' Logon mein ikhtilaf hua toh Nabi (ﷺ) ne farmaya: 'Mere paas se uth jao, mere paas jhagadna munasib nahi!'\"</li><li><strong>Aap (ﷺ) ne teen baaton ki wasiyyat farmayi:</strong> \"Mushrikeen ko Jazeerat-ul-Arab se nikaal do, aane wale wafdon ki usi tarah izzat-o-khil'at se mehman-nawazi karo jaise main karta raha hoon; aur teesri baat (rawi ne farmaya) ya toh Ibn Abbas bhool gaye ya unhone khamoshi ikhtiyar ki.\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): Thursday was an excruciating day of sorrow:</p><ul><li><strong>Ibn Abbas wept and recounted:</strong> \"On Thursday, the illness of Allah's Messenger (ﷺ) worsened, and he said: 'Bring me writing material so I may write for you a statement after which you shall never stray.' When disagreement arose in the room, the Prophet (ﷺ) ordered: 'Leave me! It is not befitting to dispute before me!'\"</li><li><strong>He enjoined three last counsels:</strong> \"Expel polytheists from the Arabian Peninsula; honor visiting delegations with generous gifts just as I honored them; and the third (the narrator said) was either forgotten or left unsaid.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ne aakhri lamhaat mein bhi ummat ko hidayat, ittehad aur Jazeerat-ul-Arab ki hifazat ki ahem wasiyyatein farmaiyeen.",
    summaryMessageEnglish: "In his final days, the Prophet (ﷺ) imparted vital parting advice to preserve unity, protect Arabia's sanctuary, and honor diplomacy."
  },
  // 454
  {
    id: 454,
    narrator: "Hazrat Ubaidullah bin Abdullah bin Utba (رحمة الله عليه)",
    narratorEnglish: "Narrated Ubaidullah bin Abdullah (رحمة الله عليه)",
    text: "<p>Hazrat Ubaidullah bin Abdullah riwayat karte hain ke Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</p><ul><li><strong>Jab Rasoolullah (ﷺ) ki bimaari sakht hui:</strong> Ghar mein sahaba maujood the. Aap (ﷺ) ne farmaya: \"Aao main aisi tehreer likh doon jiske baad tum gumraah na ho.\" Sahaba ne Aap (ﷺ) par takleef ki shiddat dekh kar aapas mein kaha ke Nabi (ﷺ) shadeed takleef mein hain aur hamare paas Allah ki Kitaab (Quran) maujood hai jo hamare liye kafi hai.</li><li><strong>Ghar mein aawazein buland hone lagin:</strong> Rasoolullah (ﷺ) ne farmaya: \"Mere paas se uth jao!\" Hazrat Ibn Abbas farmate the ke musibat toh yeh hui ke unke ikhtilaf ki wajah se woh tehreer na likhi ja saki.</li></ul>",
    englishText: "<p>Narrated Ubaidullah bin Abdullah: Abdullah bin Abbas (رضي الله عنهما) stated:</p><ul><li><strong>When the illness of Allah's Messenger (ﷺ) intensified:</strong> Companions were gathered in the chamber. He said: \"Come, let me write a testament after which you will not stray.\" Seeing his extreme pain, some companions felt sympathy, noting the Prophet's suffering and that the Book of Allah suffices.</li><li><strong>Voices began to rise in dispute:</strong> Thereupon Allah's Messenger (ﷺ) instructed: \"Rise and leave me!\" Ibn Abbas lamented that the resulting disputation prevented the recording of that testament.</li></ul>",
    summaryMessage: "Adab-e-Rasool (ﷺ) har haal mein laazim hai; Allah ki Kitaab aur Sunnat-e-Nabawi ummat ke liye noor aur hidayat ka mustahkam sarmaya hain.",
    summaryMessageEnglish: "Reverence before the Prophet (ﷺ) is paramount; the Holy Quran and prophetic Sunnah remain the complete foundation of guidance."
  },
  // 455
  {
    id: 455,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke maraz-e-wisaal ke dauran Nabi Kareem (ﷺ) ne Sayyida Fatimat-uz-Zahra (رضي الله عنها) ko bulaya:</p><ul><li><strong>Aap (ﷺ) ne unke kaan mein pehli sargoshi ki:</strong> Toh Sayyida Fatima phoot phoot kar rone lagin. Phir Aap (ﷺ) ne dobara sargoshi ki toh woh muskurane lagin.</li><li><strong>Hazrat Aisha ne pucha toh Sayyida Fatima ne baad mein bataya:</strong> \"Pehli baar Nabi Kareem (ﷺ) ne mujhe khabar di ke woh is bimaari mein dunya se parda farma jayenge, toh main ro padi. Phir doosri baar unhone mujhe khushkhabri di ke unke ahl-e-bait mein se sabse pehle main unse ja milungi aur main Jannat ki tamaam auraton ki sardaar hoon, toh main muskurayi!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): During his mortal illness, the Prophet (ﷺ) summoned Fatima (رضي الله عنها):</p><ul><li><strong>He whispered secretly into her ear:</strong> And Fatima wept bitterly. Then he whispered to her a second time, and she smiled.</li><li><strong>When questioned later by Aisha, Fatima revealed:</strong> \"The first time, the Prophet (ﷺ) confided that he would pass away in this illness, so I wept. Then the second time, he gave me glad tidings that I would be the first of his household to follow him, and that I am the leader of all women in Paradise, so I smiled!\"</li></ul>",
    summaryMessage: "Sayyida Fatimat-uz-Zahra (رضي الله عنها) Jannat ki auraton ki sardar hain aur Rasoolullah (ﷺ) ke ahl-e-bait mein unka maqam be-misaal hai.",
    summaryMessageEnglish: "Fatima Az-Zahra (رضي الله عنها) is the sovereign lady of women in Paradise, holding an incomparable station in the Prophet's household."
  },
  // 456
  {
    id: 456,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Main Rasoolullah (ﷺ) se suna karti thi ke koi nabi us waqt tak dunya se rukhsat nahi hota jab tak usey dunya aur aakhirat ke darmiyan ikhtiyar na diya jaye. Maraz-e-wisaal mein maine unhein aawaz bhari hone ke bawajood yeh farmate suna: 'Un logon ke saath jin par Allah ne inam farmaya—ambiya, siddiqeen, shuhada aur saliheen ke saath (Surah Nisa: 69)!' Maine jaan liya ke Aap (ﷺ) ne aakhirat ko ikhtiyar farma liya hai.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha related:</strong> \"I used to hear the Prophet (ﷺ) say that no prophet's soul is taken until he is granted the choice between the worldly life and the Hereafter. During his mortal illness, I heard him utter in a hoarse whisper: 'In the company of those You have blessed—among the prophets, the truthful, the martyrs, and the righteous!' (Quran 4:69). I knew then that he had chosen the Hereafter.\"</li></ul>",
    summaryMessage: "Ambiya-e-Kiram ko wisaal se qabl ikhtiyar diya jata hai aur Rasoolullah (ﷺ) ne Allah ki bargah aur aala tareen rafiqon ko tarjeeh di.",
    summaryMessageEnglish: "Prophets are divinely granted the choice before departure, and Allah's Messenger (ﷺ) chose the sublime company of the Highest Assembly."
  },
  // 457
  {
    id: 457,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Jab Rasoolullah (ﷺ) maraz-e-wisaal mein mubtala hue toh unki zaban-e-mubarak par yeh kalimaat the: 'Balke sabse buland aur aala Saathi ke saath (Ma'a ar-Rafeeq Al-A'la)!'\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha said:</strong> \"When the Prophet (ﷺ) entered his mortal illness, he reiterated: 'Rather, with the Highest Companion (Ma'a ar-Rafeeq Al-A'la)!'\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ke aakhri kalimaat Allah Ta'ala ki mohabbat aur aala tareen rif'at ke husool ka aelan the.",
    summaryMessageEnglish: "The final words of the Prophet (ﷺ) reflected fervent longing for the divine presence and the supreme celestial companion."
  },
  // 458
  {
    id: 458,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne bayaan kiya:</strong> \"Rasoolullah (ﷺ) sehat ke zamane mein farmaya karte the ke kisi nabi ki rooh qabz nahi hoti jab tak usey Jannat mein uska maqam na dikha diya jaye aur usey ikhtiyar na de diya jaye. Jab Aap (ﷺ) ka aakhri waqt aaya aur sar mere seene aur zanu par tha, Aap (ﷺ) par behoshi taari hui, phir hosh aane par aasmaan ki chhat ki taraf nigah utha kar farmaya: 'Aye Allah! Sabse aala aur buland Rafiq ke saath!'\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha recounted:</strong> \"When healthy, Allah's Messenger (ﷺ) used to say that no prophet passes away until shown his dwelling in Paradise and granted the choice. When death drew near while his head rested against my chest and lap, he fell unconscious momentarily, then gazed toward the ceiling declaring: 'O Allah! Rather with the Highest Companion!'\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ka roohani safar Jannat ke aala tareen maqamaat ki taraf fatah-mandana sukoon ke saath hua.",
    summaryMessageEnglish: "The Prophet's transition to eternity was marked by serene celestial triumph and profound longing for his Lord."
  },
  // 459
  {
    id: 459,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke maraz-e-wisaal ke aakhri lamhaat mein mere bhai Abdur Rahman bin Abi Bakr dakhil hue:</p><ul><li><strong>Hazrat Abdur Rahman ke haath mein taaza Miswak thi:</strong> Rasoolullah (ﷺ) mere seene se tek lagaye hue the aur unki nigah miswak par jam gayi. Maine pucha: 'Kya main yeh miswak aapke liye le loon?' Aap (ﷺ) ne sar ke ishare se haan farmayi.</li><li><strong>Maine miswak lekar usey apne daanton se chabaya aur narm kiya:</strong> Phir maine Nabi Kareem (ﷺ) ko pesh ki. Aap (ﷺ) ne nihayat shauq aur mazbooti se miswak farmayi jaisi pehle kabhi nahi dekhi thi.</li><li><strong>Phir Aap (ﷺ) ne apna haath uthaya aur farmaya:</strong> 'Bal Ar-Rafeeq Al-A'la (Balke aala tareen Rafiq ke saath)!' Aur unka dast-e-mubarak dhalak gaya aur rooh-e-aqdas parwaaz kar gayi. Hazrat Aisha farmati hain ke Allah ne dunya ke aakhri lamhe mein mera aur unka thook aapas mein mila diya!</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): During the final moments, my brother Abdur Rahman bin Abi Bakr entered the chamber:</p><ul><li><strong>Abdur Rahman held a fresh Miswak (tooth-stick) in his hand:</strong> Allah's Messenger (ﷺ) was resting against my chest, and gazed intently at the Miswak. I asked: 'Shall I take it for you?' He nodded affirmatively.</li><li><strong>I took the Miswak, softened it by chewing it with my teeth:</strong> And handed it to him. The Prophet (ﷺ) brushed his teeth with extraordinary vigor, more thoroughly than I had ever seen.</li><li><strong>Then he raised his hand whispering:</strong> 'Rather, the Highest Companion!' His hand softened and his blessed soul departed. Aisha remarked: 'Allah combined my saliva with his saliva in his final moment on earth!'</li></ul>",
    summaryMessage: "Miswak karna aakhri lamhaat tak Sunnat-e-Nabawi rahi; Hazrat Aisha (رضي الله عنها) ki azeem fazilat zaahir hui.",
    summaryMessageEnglish: "Using the Miswak remained an enduring Sunnah up to the final breath, reflecting Aisha's sublime honor and intimacy."
  },
  // 460
  {
    id: 460,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Rasoolullah (ﷺ) jab bimaar hote the toh Mu'awwidhat (Surah Al-Falaq aur Surah An-Nas) padh kar apne upar phoonkte the aur apne jism par haath pherte the. Maraz-e-wisaal mein jab takleef badh gayi toh main yeh suratein padh kar un par phoonkti thi aur unhi ke dast-e-mubarak ko barkat ki khatir unke jism par phera karti thi!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha stated:</strong> \"Whenever Allah's Messenger (ﷺ) fell ill, he would recite the Mu'awwidhat (Surahs Al-Falaq and An-Nas), blow upon his hands, and rub them over his body. When his fatal illness intensified, I would recite them, blow upon him, and rub his own blessed hands over his body seeking their supreme blessing!\"</li></ul>",
    summaryMessage: "Bimaari mein Quran Majeed ki aakhri sooraton se dam karna aur dast-e-mubarak ka tabarruk haasil karna azeem shifa hai.",
    summaryMessageEnglish: "Reciting the protective chapters of the Quran for healing and seeking the blessings of the Prophet's touch represents noble sunnah."
  },
  // 461
  {
    id: 461,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Maine wisaal se pehle Rasoolullah (ﷺ) ko suna jabke unki pusht mere seene par tek lagaye hue thi, Aap (ﷺ) dua farma rahe the: 'Aye Allah! Mujhe bakhsh de, mujh par raham farma, aur mujhe aala tareen rafiqon se mila de!'\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha said:</strong> \"I listened to the Prophet (ﷺ) before his death while he rested his back against me, praying: 'O Allah! Forgive me, bestow Your mercy upon me, and unite me with the Highest Companions!'\"</li></ul>",
    summaryMessage: "Aakhri waqt mein istighfar, talab-e-rehmat aur aakhirat ke aala darjaat ki dua karna sunnat-e-Nabawi hai.",
    summaryMessageEnglish: "Seeking divine forgiveness, mercy, and union with the highest celestial companions marks the ideal prophetic conclusion to earthly life."
  },
  // 462
  {
    id: 462,
    narrator: "Hazrat Urwa bin Az-Zubair (رحمة الله عليه)",
    narratorEnglish: "Narrated Urwa bin Az-Zubair (رحمة الله عليه)",
    text: "<p>Hazrat Urwa riwayat karte hain ke Ummul Momineen Hazrat Aisha (رضي الله عنها) ne farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne apne maraz-e-wisaal mein farmaya:</strong> \"Allah Ta'ala Yahood-o-Nasara par laanat kare jinhone apne ambiya ki qabron ko ibadatgah (sajdagah) bana liya!\" Hazrat Aisha ne farmaya ke agar yeh darr na hota toh Nabi (ﷺ) ki qabr-e-anwar khule maidan mein banayi jaati, magar is khauf se Aap (ﷺ) ko hujre ke andar dafan kiya gaya ke kahin usey masjid na bana liya jaye.</li></ul>",
    englishText: "<p>Narrated Urwa bin Az-Zubair: Aisha (رضي الله عنها) recounted:</p><ul><li><strong>During his mortal illness, the Prophet (ﷺ) declared:</strong> \"May Allah curse the Jews and Christians, for they took the graves of their prophets as places of worship!\" Aisha added: Were it not for that explicit warning, his grave would have been made open, but it was feared his tomb might be turned into a place of worship.</li></ul>",
    summaryMessage: "Qabron par masajid banana aur unki ibadat karna shariat mein sakht haram hai; Tauheed ki hifazat bunyadi fareeza hai.",
    summaryMessageEnglish: "Turning graves into places of worship is strictly prohibited in Islam to safeguard pure uncompromised monotheism."
  },
  // 463
  {
    id: 463,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke jab Nabi Kareem (ﷺ) ki takleef badh gayi:</p><ul><li><strong>Rasoolullah (ﷺ) ne apni tamaam azwaaj se ijazat talab farmayi:</strong> Ke unki teemardari mere hujre mein ki jaye. Tamaam azwaaj-e-mutahharat ne khushi se ijazat de di. Chunanche Nabi (ﷺ) do afrad (Hazrat Abbas aur Hazrat Ali) ke darmiyan sahara le kar nikle aur kamzori ki wajah se Aap (ﷺ) ke paon zameen par ghasit rahe the.</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): When the illness of Allah's Messenger (ﷺ) became acute:</p><ul><li><strong>He requested permission from all his wives:</strong> To be nursed in my chamber, which they graciously granted. He emerged walking between two men (Al-Abbas and Ali) with his blessed feet trailing on the ground due to intense physical weakness.</li></ul>",
    summaryMessage: "Bimaari mein azwaaj ke huqooq aur unki marzi ka lihaz rakhna Nabi Kareem (ﷺ) ke kamal-e-husn-e-akhlaq ki daleel hai.",
    summaryMessageEnglish: "Consulting and seeking consensus among his wives during illness exemplified the Prophet's peerless marital justice and ethics."
  },
  // 464
  {
    id: 464,
    narrator: "Hazrat Aisha aur Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Aisha and Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Aisha aur Hazrat Ibn Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Jab Rasoolullah (ﷺ) par bimaari ka galba hota toh Aap (ﷺ) apni chaadar chehre par daal lete, aur jab saans phoolne lagti toh chaadar hata kar farmate: 'Khabardar! Allah ki laanat ho Yahood-o-Nasara par jinhone apne ambiya ki qabron ko sajdagah bana liya!' Aap (ﷺ) ummat ko unke bure tareeqon se aagah farma rahe the.\"</li></ul>",
    englishText: "<p>Narrated Aisha and Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Aisha recounted:</strong> \"When the affliction weighed heavily, Allah's Messenger (ﷺ) would draw his cloak over his face, and when feeling constricted, he would uncover it, warning: 'Beware! Allah's curse is upon the Jews and Christians who took the graves of their prophets as places of worship!' He was warning his followers against their destructive path.\"</li></ul>",
    summaryMessage: "Aakhri saanson tak shirk aur biddat ke asbaab se ummat ko khabardar karna Nabi (ﷺ) ki azeem dildari thi.",
    summaryMessageEnglish: "Even in his final breaths, the Prophet (ﷺ) diligently warned against idolatrous innovations to preserve pure faith."
  },
  // 465
  {
    id: 465,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke jab Nabi Kareem (ﷺ) ne farmaya ke Abu Bakr ko hukum do ke logon ko namaz padhayein:</p><ul><li><strong>Maine Rasoolullah (ﷺ) se baar-baar arz kiya:</strong> \"Ya Rasoolullah! Abu Bakr nihayat narm-dil hain, jab woh aapki jagah khade honge toh un par rona taari ho jayega aur log unki aawaz na sun sakenge, aap Hazrat Umar ko hukum farmaiye.\" Maine yeh is khauf se kaha ke log Nabi (ﷺ) ke maqam par khade hone wale ko manhoos na samjhein.</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tum toh Yusuf (عليه السلام) ke zamane ki auraton jaisi ho! Abu Bakr ko kaho ke woh logon ko namaz padhayein!\" Chunanche Abu Bakr ne ba-hukum-e-Nabawi imamat farmayi.</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): When the Prophet (ﷺ) ordered that Abu Bakr should lead the prayer:</p><ul><li><strong>I repeatedly pleaded with Allah's Messenger (ﷺ):</strong> \"O Messenger of Allah! Abu Bakr is a tenderhearted man who weeps excessively, and when he stands in your place, people will be unable to hear his recitation; appoint Umar instead.\" I suggested this fearing that people might harbor superstition against whoever first stood in the Prophet's place.</li><li><strong>Allah's Messenger (ﷺ) firmly insisted:</strong> \"You are acting like the companions of Joseph! Direct Abu Bakr to lead the congregation in prayer!\" Thus, Abu Bakr led the prayers by divine prophetic command.</li></ul>",
    summaryMessage: "Hazrat Abu Bakr Siddiq (رضي الله عنه) ki imamat-e-namaz unki khilafat-e-rashida ki roshan aur taaza daleel thi.",
    summaryMessageEnglish: "Designating Abu Bakr As-Siddiq to lead the congregational prayers was a clear testament to his rightful succession as Caliph."
  },
  // 466
  {
    id: 466,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Rasoolullah (ﷺ) ka wisaal mere seene aur gale ke darmiyan hua; iske baad main kisi bhi shakhs ke liye maut ki sakhti ko bura nahi samajhti kyunki Rasoolullah (ﷺ) jaise mehboob-e-Khuda ko bhi maut ki takleef se guzarna pada!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha related:</strong> \"Allah's Messenger (ﷺ) passed away while resting between my chest and throat; ever after, I never view the throes of death unfavorably for anyone, for even Allah's beloved Messenger endured the agonizing pangs of death!\"</li></ul>",
    summaryMessage: "Maut ki sakhti momin ke gunaahon ka kaffara aur uske darjaat ki bulandi ka zariya banti hai.",
    summaryMessageEnglish: "The pangs of death serve as an expiation of sins and a means of elevating spiritual ranks in the sight of Allah."
  },
  // 467
  {
    id: 467,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Abbas (رضي الله عنهما) riwayat karte hain ke maraz-e-wisaal ke aakhri din Hazrat Ali (رضي الله عنه) Nabi Kareem (ﷺ) ke hujre se bahar aaye:</p><ul><li><strong>Logon ne pucha:</strong> \"Aye Abul Hasan! Rasoolullah (ﷺ) ne subah kaisi ki?\" Hazrat Ali ne farmaya: \"Allah ke fazl se Aap (ﷺ) sehat-mand hain.\"</li><li><strong>Hazrat Abbas ne Ali (رضي الله عنه) ka haath pakad kar farmaya:</strong> \"Khuda ki qasam! Main Abdul Muttalib ki aulad ke chehron par maut ke aasaar ko khoob pehchanta hoon, aur Nabi (ﷺ) ke chehre par wahi aasaar dekh raha hoon. Chalo Nabi (ﷺ) se puchte hain ke khilafat hamare liye hai ya kisi aur ke liye?\"</li><li><strong>Hazrat Ali (رضي الله عنه) ne jawab diya:</strong> \"Khuda ki qasam! Agar humne Rasoolullah (ﷺ) se pucha aur unhone inkar farma diya toh log yeh amr hamein kabhi na denge, isliye main Rasoolullah (ﷺ) se yeh hargiz nahi puchunga!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Abbas (رضي الله عنهما): On the final morning of the Prophet's illness, Ali bin Abi Talib (رضي الله عنه) emerged from his chamber:</p><ul><li><strong>People inquired:</strong> \"O Abul Hasan! How is Allah's Messenger (ﷺ) this morning?\" Ali replied: \"By Allah's grace, he has recovered.\"</li><li><strong>Al-Abbas took Ali by the hand, cautioning:</strong> \"By Allah, I recognize the signs of death on the faces of Banu Abdul Muttalib, and I perceive them on the face of the Prophet! Let us inquire of him regarding leadership, whether it belongs to us or to others.\"</li><li><strong>Ali (رضي الله عنه) resolutely refused:</strong> \"By Allah, if we ask Allah's Messenger (ﷺ) and he denies us, the people will never grant it to us thereafter; therefore, by Allah, I shall never ask him for it!\"</li></ul>",
    summaryMessage: "Hazrat Ali (رضي الله عنه) ki basirat aur tawakkul be-misaal tha; dunya-daari ke aage shariat aur sabr ko tarjeeh di.",
    summaryMessageEnglish: "Ali's extraordinary spiritual foresight and dignified reliance upon Allah prioritized patient virtue over political maneuvering."
  },
  // 468
  {
    id: 468,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke Peer ke din jab musalman Abu Bakr Siddiq (رضي الله عنه) ke peeche Fajr ki namaz padh rahe the:</p><ul><li><strong>Achanak Rasoolullah (ﷺ) ne Hazrat Aisha ke hujre ka parda uthaya:</strong> Aur khade hokar namaziyon ki taraf dekha. Aap (ﷺ) ka chehra-e-mubarak aise chamak raha tha jaise Quran ka waraq ho! Aap (ﷺ) ne muskurate hue hansi farmaayi.</li><li><strong>Sahaba ko itni be-panah khushi hui ke qareeb tha namaz tod dete:</strong> Hazrat Abu Bakr ne socha ke Nabi (ﷺ) namaz ke liye tashreef la rahe hain toh woh pichhli saf mein aane lage. Magar Nabi Kareem (ﷺ) ne dast-e-mubarak se ishara farmaya ke apni namaz poori karo! Phir parda gira diya, aur usi din Aap (ﷺ) ka wisaal ho gaya.</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): On Monday while Muslims were offering the dawn prayer behind Abu Bakr (رضي الله عنه):</p><ul><li><strong>Suddenly Allah's Messenger (ﷺ) lifted the curtain of Aisha's chamber:</strong> And looked upon the congregation standing in rows. His radiant face beamed luminous like a page of the Holy Quran, smiling with joy!</li><li><strong>The Companions were overwhelmed with joy, nearly disrupting prayer:</strong> Abu Bakr stepped back thinking the Prophet was coming out to lead. But Allah's Messenger (ﷺ) gestured with his hand to complete their prayer, lowered the curtain, and passed away later that day.</li></ul>",
    summaryMessage: "Namaz ki safon ko muttahid dekh kar Rasoolullah (ﷺ) ka muskurana is baat ki daleel thi ke deen mukammal aur ummat muttahid ho chuki hai.",
    summaryMessageEnglish: "The Prophet's radiant smile upon seeing the united rows of prayer reflected his profound joy that the faith was complete and the community unified."
  },
  // 469
  {
    id: 469,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضI الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Anas ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Peer ke din Fajr ke waqt parda utha kar aakhri nazar sahaba par dali; unka chehra-e-aqdas mushaf (Quran) ke waraq ki tarah chamak raha tha aur log unke deedar ki khushi mein jhoom uthe, phir Aap (ﷺ) ne parda gira diya aur usi din wisaal farmaya.\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه) via another chain:</p><ul><li><strong>Anas said:</strong> \"Allah's Messenger (ﷺ) cast his final gaze upon the Companions at dawn on Monday; his face was shining brilliantly like a leaf of the Quran. The people were overjoyed at seeing him, then he drew the curtain and passed away later that very day.\"</li></ul>",
    summaryMessage: "Deedar-e-Mustafa (ﷺ) sahaba ke liye dunya-o-aakhirat ki sabse azeem naimat aur aankhon ki thandak thi.",
    summaryMessageEnglish: "Beholding the radiant countenance of the Prophet (ﷺ) was the most cherished blessing and comfort for the Companions."
  },
  // 470
  {
    id: 470,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Anas ne bayaan kiya:</strong> \"Nabi Kareem (ﷺ) teen din tak masjid mein tashreef na laa sake. Peer ke din jab Abu Bakr namaz padha rahe the toh Aap (ﷺ) ne parda utha kar dekha; maine unke chehre se zyada khoobsurat manzar kabhi nahi dekha tha! Aap (ﷺ) ne namaz poori karne ka ishara farmaya aur parda gira diya.\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه):</p><ul><li><strong>Anas recounted:</strong> \"The Prophet (ﷺ) did not enter the mosque for three days. On Monday, while Abu Bakr was leading prayer, he lifted the curtain; never did I witness a sight more breathtakingly beautiful than his illuminated face! He gestured to finish the prayer, and dropped the curtain.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ka chehra-e-anwar husn-o-jamaal ka aala tareen shahkar tha jise dekh kar dilon ko sukoon milta tha.",
    summaryMessageEnglish: "The blessed countenance of Allah's Messenger (ﷺ) was the pinnacle of divine grace and spiritual tranquility."
  },
  // 471
  {
    id: 471,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Nabi Kareem (ﷺ) jab bhi bimaar hote toh shifa aur hifazat ki dua padh kar dam kiya karte the. Jab maraz-e-wisaal mein unki halat ghair hui toh maine wahi dua padh kar un par dam karna chaha, magar Aap (ﷺ) ne aasmaan ki taraf sar utha kar farmaya: 'Sabse aala Rafiq ke saath!'\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha said:</strong> \"Whenever the Prophet (ﷺ) became ill, he would recite supplications for healing and protection. During his mortal illness when his pain intensified, I sought to recite those supplications over him, but he raised his head toward heaven, declaring: 'With the Highest Companion!'\"</li></ul>",
    summaryMessage: "Dunya se daaimi najaat aur Allah ke qurb ki chahat momin ke aakhri safar ka roohani sarmaya hai.",
    summaryMessageEnglish: "Longing for divine proximity and eternal union with Allah characterizes the faithful departure of holy souls."
  },
  // 472
  {
    id: 472,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Hazrat Aisha (رضي الله عنها) riwayat karti hain ke wisaal ki khabar par Hazrat Abu Bakr Siddiq (رضي الله عنه) Sunh (Madinah ke balaai hisse) se ghode par sawar hokar tashreef laaye:</p><ul><li><strong>Hazrat Abu Bakr ne kisi se baat na ki:</strong> Seedhe Hazrat Aisha ke hujre mein dakhil hue jahan Rasoolullah (ﷺ) yemeni chaadar mein lapte hue the. Unhone chehra-e-aqdas se parda hataya, Aap (ﷺ) par jhuke, peshani par bosa diya aur ro pade!</li><li><strong>Hazrat Abu Bakr ne farmaya:</strong> \"Mere maa baap aap par qurban hon ya Nabiyyallah! Allah aap par do mauton ko kabhi jama nahi karega; jo maut aapki qismat mein likhi thi woh aap par aa chuki!\"</li><li><strong>Phir bahar aakar Hazrat Umar ko khamosh karwaya:</strong> Aur khutba dete hue farmaya: \"Amma ba'ad! Sun lo! Tum mein se jo shakhs Muhammad (ﷺ) ki ibadat karta tha toh jaan le ke Muhammad (ﷺ) wisaal farma chuke hain! Aur jo shakhs Allah ki ibadat karta hai toh jaan le ke beshak Allah zinda hai usey kabhi maut nahi aayegi!\" Phir Surah Aal-e-Imran ki aayat (144) padhi.</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): Upon news of the Prophet's passing, Abu Bakr As-Siddiq (رضي الله عنه) galloped in from his dwelling at As-Sunh:</p><ul><li><strong>Abu Bakr spoke to no one:</strong> He strode straight into Aisha's chamber where the Prophet (ﷺ) lay enveloped in a striped Yemeni cloak. He unveiled his face, bent over him, kissed him between the eyes, and wept!</li><li><strong>Abu Bakr cried:</strong> \"May my father and mother be sacrificed for you, O Prophet of Allah! Allah will never combine two deaths upon you; the death decreed for you has been fulfilled!\"</li><li><strong>He then addressed the stunned crowd:</strong> Saying: \"To proceed: Whoever among you worshipped Muhammad, let him know that Muhammad has passed away! But whoever worships Allah, let him know that Allah is Ever-Living and never dies!\" Then he recited: 'Muhammad is not but a messenger; other messengers have passed away before him...' (Quran 3:144).</li></ul>",
    summaryMessage: "Hazrat Abu Bakr Siddiq (رضي الله عنه) ki sabaat-e-qadmi ne ummat-e-Islamiya ko bikharnay se bachaya aur Tauheed ka alam buland kiya.",
    summaryMessageEnglish: "Abu Bakr's towering fortitude and unshakeable monotheism anchored the Muslim Ummah at its most vulnerable moment of grief."
  },
  // 473
  {
    id: 473,
    narrator: "Hazrat Aisha aur Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Aisha and Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Aisha aur Hazrat Ibn Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Hazrat Abu Bakr Siddiq (رضي الله عنه) ne Rasoolullah (ﷺ) ke wisaal ke baad unke chehra-e-anwar ka bosa liya tha.\"</li></ul>",
    englishText: "<p>Narrated Aisha and Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Ibn Abbas said:</strong> \"Abu Bakr As-Siddiq (رضي الله عنه) kissed the blessed face of the Prophet (ﷺ) after his passing.\"</li></ul>",
    summaryMessage: "Mayyit ka ehtiram ke saath chehra dekhna aur peshani par bosa dena sunnat aur jaa'iz hai.",
    summaryMessageEnglish: "Viewing the deceased with reverence and kissing the forehead is a permissible and established sunnah."
  },
  // 474
  {
    id: 474,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain ke bimaari ke dauran humne Nabi (ﷺ) ke kashkol-e-dahan mein dawa dali (ladood kiya):</p><ul><li><strong>Aap (ﷺ) ne hath ke ishare se mana farmaya:</strong> Ke mere munh mein dawa na daalo, magar humne socha ke mareez dawa ko napasand karta hai isliye humne dawa pila di.</li><li><strong>Jab Aap (ﷺ) ko afaaqa hua toh farmaya:</strong> \"Kya maine tumhein dawa daalne se mana nahi kiya tha? Ab ghar mein maujood har shakhs ke munh mein dawa dali jaye siwaye mere chacha Abbas ke, kyunki woh tumhare is amal mein shareek na the!\" Chunanche sabke munh mein dawa dali gayi.</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها): During the Prophet's illness, we poured medicine into the side of his mouth (Ladud):</p><ul><li><strong>He gestured with his hand:</strong> Signaling us not to administer medicine, but we thought patients simply dislike medication, so we administered it anyway.</li><li><strong>When he revived, he admonished:</strong> \"Did I not forbid you from pouring medicine into my mouth? Every person present in this house shall have medicine poured into their mouth while I watch, except my uncle Abbas, for he took no part in your action!\" So everyone was made to take a dose.</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ke hukum ki itaat har haal mein farz hai; adl aur insaaf ka azeem dars ata farmaya.",
    summaryMessageEnglish: "Obeying prophetic instructions is imperative in all circumstances; the incident conveyed a profound lesson in equitable discipline."
  },
  // 475
  {
    id: 475,
    narrator: "Hazrat Al-Aswad bin Yazid (رحمة الله عليه)",
    narratorEnglish: "Narrated Al-Aswad bin Yazid (رحمة الله عليه)",
    text: "<p>Hazrat Al-Aswad riwayat karte hain ke Hazrat Aisha (رضي الله عنها) ke saamne zikr hua ke baaz log kehte hain ke Nabi Kareem (ﷺ) ne Hazrat Ali (رضي الله عنه) ke haq mein khilafat ki wasiyyat ki thi:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Yeh kisne kaha? Nabi Kareem (ﷺ) mere seene se tek lagaye hue the, unhone thasht mangwaya aur achanak unka sar ek taraf jhuk gaya aur unki rooh parwaaz kar gayi; mujhe khabar bhi na hui ke kab wisaal ho gaya, toh phir unhone Ali (رضي الله عنه) ke haq mein kab wasiyyat farma di?\"</li></ul>",
    englishText: "<p>Narrated Al-Aswad: It was mentioned before Aisha (رضي الله عنها) that some people alleged the Prophet (ﷺ) had designated Ali as successor by will:</p><ul><li><strong>Aisha retorted:</strong> \"Who said that? The Prophet (ﷺ) was reclining against my chest, he called for a basin, then suddenly leaned to one side and his soul departed before I could even realize it; when then could he possibly have made a testamentary succession to Ali?\"</li></ul>",
    summaryMessage: "Khilafat-e-Islamiyya sahaba ke mashware aur ijma par mabni thi; koi khufia wasiyyat nahi thi.",
    summaryMessageEnglish: "The Islamic Caliphate was grounded upon mutual consultation and consensus among the Companions, free from secret bequests."
  },
  // 476
  {
    id: 476,
    narrator: "Hazrat Talha bin Musarrif (رحمة الله عليه)",
    narratorEnglish: "Narrated Talha bin Musarrif (رحمة الله عليه)",
    text: "<p>Hazrat Talha riwayat karte hain ke maine Hazrat Abdullah bin Abi Awfa (رضي الله عنه) se daryaft kiya:</p><ul><li><strong>Maine pucha:</strong> \"Kya Nabi Kareem (ﷺ) ne koi maal ki wasiyyat farmayi thi?\" Unhone farmaya: \"Nahi.\" Maine pucha: \"Phir logon par wasiyyat kaise farz hui aur unhein wasiyyat ka hukum kyun diya gaya?\"</li><li><strong>Hazrat Ibn Abi Awfa ne farmaya:</strong> \"Rasoolullah (ﷺ) ne Allah ki Kitaab (Quran-e-Majeed) ko thame rakhne ki wasiyyat farmayi thi!\"</li></ul>",
    englishText: "<p>Narrated Talha bin Musarrif: I asked Abdullah bin Abi Awfa (رضي الله عنه):</p><ul><li><strong>I asked:</strong> \"Did the Prophet (ﷺ) leave a financial will?\" He replied: \"No.\" I inquired: \"Why then are Muslims enjoined to make wills?\"</li><li><strong>Ibn Abi Awfa answered:</strong> \"The Prophet (ﷺ) bequeathed the will concerning adherence to the Book of Allah!\"</li></ul>",
    summaryMessage: "Quran-e-Kareem par amal karna aur usey thame rakhna Rasoolullah (ﷺ) ki sabse azeem daaimi wasiyyat hai.",
    summaryMessageEnglish: "Adhering steadfastly to the Holy Quran is the supreme perpetual bequest left by the Prophet (ﷺ) to humanity."
  },
  // 477
  {
    id: 477,
    narrator: "Hazrat Amr bin Al-Harith (رضي الله عنه)",
    narratorEnglish: "Narrated Amr bin Al-Harith (رضي الله عنه)",
    text: "<p>Hazrat Amr bin Al-Harith (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Amr bin Al-Harith ne farmaya:</strong> \"Rasoolullah (ﷺ) ne wisaal ke waqt na koi Dinar chhora, na Dirham, na koi ghulam, na laundi aur na koi maal; siwaye apne safaid khachhar ke jis par Aap (ﷺ) sawaar hote the, apne hathiyar ke, aur ek zameen ke jise Aap (ﷺ) ne musafiron ke liye sadqa-e-jariya bana diya tha!\"</li></ul>",
    englishText: "<p>Narrated Amr bin Al-Harith (رضي الله عنه):</p><ul><li><strong>Amr bin Al-Harith stated:</strong> \"Upon his passing, Allah's Messenger (ﷺ) left neither a Dinar, nor a Dirham, nor a male or female slave, nor any estate; except his white mule that he rode, his weapons, and a parcel of land which he had endowed as ongoing charity for travelers in need!\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ki be-misaal zuhd aur sadagi: dunya ki koi daulat peeche na chhori balke sab Allah ki raah mein waqf kar diya.",
    summaryMessageEnglish: "The Prophet's profound detachment from worldly riches: he left no inheritance of wealth, dedicating everything as ongoing charity."
  },
  // 478
  {
    id: 478,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه)",
    narratorEnglish: "Narrated Anas bin Malik (رضي الله عنه)",
    text: "<p>Hazrat Anas bin Malik (رضي الله عنه) riwayat karte hain ke jab Nabi Kareem (ﷺ) par bimaari ki shiddat hui toh behoshi taari hone lagi:</p><ul><li><strong>Sayyida Fatima (رضي الله عنها) ne gham se kaha:</strong> \"Haaye mere abba jaan ki takleef!\"</li><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aaj ke baad tere baap par koi takleef aur be-chaini nahi hogi!\"</li><li><strong>Wisaal ke baad Sayyida Fatima ne nauha farmaya:</strong> \"Aye mere abba jaan! Jinhone apne Rab ki pukaar par labbaik kaha! Aye mere abba jaan! Jinka thikana Jannat-ul-Firdaws hai! Aye mere abba jaan! Jin ke wisaal ki khabar hum Jibreel (عليه السلام) ko dete hain!\" Phir tadfeen ke baad farmaya: \"Aye Anas! Tumhare dilon ne yeh kaise gawaara kiya ke Rasoolullah (ﷺ) par mitti daalo?\"</li></ul>",
    englishText: "<p>Narrated Anas bin Malik (رضي الله عنه): When the illness of the Prophet (ﷺ) worsened, he experienced severe distress:</p><ul><li><strong>Fatima (رضي الله عنها) lamented:</strong> \"O the agony of my father!\"</li><li><strong>The Prophet (ﷺ) comforted her:</strong> \"There will be no more agony for your father after this day!\"</li><li><strong>Following his demise, Fatima mourned:</strong> \"O my father! Who answered the call of his Lord! O my father! Whose abode is the Paradise of Firdaws! O my father! To Gabriel we announce his death!\" After the burial she wept: \"O Anas! How did your souls find it bearable to pour dust over the Messenger of Allah?\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ka wisaal kainaat ka sabse azeem saaniha tha; Sayyida Fatima (رضي الله عنها) ka gham be-misaal tha.",
    summaryMessageEnglish: "The passing of Allah's Messenger (ﷺ) was the greatest tragedy in creation; Fatima's grief was deeply profound and tender."
  },
  // 479
  {
    id: 479,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Nabi Kareem (ﷺ) farmaya karte the ke kisi nabi ki rooh us waqt tak qabz nahi hoti jab tak usey Jannat mein uska maqam na dikha diya jaye aur usey ikhtiyar na diya jaye. Maut ke waqt unka sar meri raan par tha, unhone nigah aasmaan ki taraf uthayi aur farmaya: 'Aye Allah! Aala tareen Rafiq ke saath!' Aur wisaal farma gaye.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha recounted:</strong> \"The Prophet (ﷺ) used to say that no prophet's soul is taken until he is shown his abode in Paradise and given the choice. At death while his head rested on my thigh, he raised his gaze to the heavens, declaring: 'O Allah! With the Highest Companion!' and passed away.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ne hamesha aakhirat aur Ar-Rafeeq Al-A'la ko dunya-e-faani par tarjeeh di.",
    summaryMessageEnglish: "Allah's Messenger (ﷺ) eternally preferred the everlasting presence of the Highest Companion over transient worldly existence."
  },
  // 480
  {
    id: 480,
    narrator: "Hazrat Aisha aur Hazrat Abdullah bin Abbas (رضي الله عنهما)",
    narratorEnglish: "Narrated Aisha and Abdullah bin Abbas (رضي الله عنهما)",
    text: "<p>Hazrat Aisha aur Hazrat Ibn Abbas (رضي الله عنهما) riwayat karte hain:</p><ul><li><strong>Dono ne farmaya:</strong> \"Nabi Kareem (ﷺ) Makkah Mukarramah mein das (10) saal qayaam farmate rahe jabke Quran naazil hota raha, aur hijrat ke baad Madinah Munawwarah mein das (10) saal qayaam farmaya.\"</li></ul>",
    englishText: "<p>Narrated Aisha and Abdullah bin Abbas (رضي الله عنهما):</p><ul><li><strong>Both related:</strong> \"The Prophet (ﷺ) remained in Mecca for ten years receiving Quranic revelation, and resided in Medina for ten years following the migration.\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ne deen ki tableegh aur riyasat-e-Madinah ke qayam ke liye 23 saal be-misaal jidd-o-jehad farmayi.",
    summaryMessageEnglish: "The Prophet (ﷺ) strove tirelessly across twenty-three years to illuminate mankind and establish the Islamic society."
  },
  // 481
  {
    id: 481,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Rasoolullah (ﷺ) ka wisaal mubarak tirseth (63) saal ki umr-e-mubarak mein hua.\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضي الله عنها):</p><ul><li><strong>Aisha stated:</strong> \"Allah's Messenger (ﷺ) passed away at the age of sixty-three years.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ne 63 saal ki ba-barkat zindagi mein poori insaniyat ki taqdeer badal di.",
    summaryMessageEnglish: "Within sixty-three blessed years, Allah's Messenger (ﷺ) fundamentally transformed human history forever."
  },
  // 482
  {
    id: 482,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها)",
    narratorEnglish: "Narrated Aisha (رضي الله عنها)",
    text: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) riwayat karti hain:</p><ul><li><strong>Hazrat Aisha ne farmaya:</strong> \"Rasoolullah (ﷺ) ka wisaal is halat mein hua ke unki lohe ki zirah ek Yahoodi ke paas 30 Saa' (qareeb 75 kilo) jau ke badle girwi (rehan) rakhi hui thi jo unhone apne ahl-o-ayal ke khane ke liye liya tha!\"</li></ul>",
    englishText: "<p>Narrated Aisha (رضI الله عنها):</p><ul><li><strong>Aisha stated:</strong> \"The Prophet (ﷺ) passed away while his iron armor was mortgaged to a Jewish merchant in exchange for thirty Sa' of barley to feed his family!\"</li></ul>",
    summaryMessage: "Kainaat ke sarwar aur Arab-o-Ajam ke badshah ka zirah girwi rakh kar guzar-basar karna faqr aur dunya se be-raghbati ka azeem namoona hai.",
    summaryMessageEnglish: "The Master of Creation departed with his armor mortgaged for household grain, demonstrating supreme austerity and humility."
  },
  // 483
  {
    id: 483,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) riwayat karte hain ke Nabi Kareem (ﷺ) ne Hazrat Usama bin Zaid (رضي الله عنه) ko Room ke khilaaf lashkar ka ameer banaya toh logon ne unki kam-sini par baatein keen:</p><ul><li><strong>Rasoolullah (ﷺ) ne khutba dete hue farmaya:</strong> \"Mujhe khabar mili hai ke tum Usama ki imarat par ungli utha rahe ho! Agar tum uski imarat par aitraz karte ho toh isse pehle tum uske walid (Zaid bin Haritha) ki imarat par bhi aitraz kar chuke ho! Khuda ki qasam! Woh imarat ka poora ahl tha, aur woh logon mein mujhe sabse zyada mehboob tha, aur uske baad yeh (Usama) mujhe sabse zyada mehboob logon mein se hai!\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما): When the Prophet (ﷺ) appointed Usama bin Zaid (رضي الله عنه) as commander over the army against the Romans, some people criticized his youth:</p><ul><li><strong>Allah's Messenger (ﷺ) addressed them from the pulpit:</strong> \"I have been informed of your talk concerning Usama's leadership! If you criticize his command, you certainly criticized his father's command before him! By Allah, he was fully worthy of leadership, and he was among the dearest of all people to me, and this son of his is among the dearest of all people to me after him!\"</li></ul>",
    summaryMessage: "Qiyadat ka me'yaar ahleeyat aur salahiyat hai, umr nahi; Hazrat Usama bin Zaid (رضي الله عنه) se Rasoolullah (ﷺ) ki be-panah mohabbat thi.",
    summaryMessageEnglish: "True leadership capability is measured by merit and virtue rather than age; Usama was deeply beloved by the Prophet (ﷺ)."
  },
  // 484
  {
    id: 484,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما)",
    narratorEnglish: "Narrated Abdullah bin Umar (رضي الله عنهما)",
    text: "<p>Hazrat Abdullah bin Umar (رضي الله عنهما) se doosri sanad se riwayat hai:</p><ul><li><strong>Hazrat Ibn Umar ne farmaya:</strong> \"Rasoolullah (ﷺ) ne khade hokar farmaya: 'Usama ko ameer banana bilkul haq hai, jaise uske walid ko banaya tha. Pas tum Usama ke baare mein bhalai ki wasiyyat qubool karo kyunki woh tumhare behtareen logon mein se hai!'\"</li></ul>",
    englishText: "<p>Narrated Abdullah bin Umar (رضي الله عنهما) via another chain:</p><ul><li><strong>Ibn Umar said:</strong> \"Allah's Messenger (ﷺ) stood and declared: 'Appointing Usama as commander is rightful, just as it was for his father. So accept my counsel to treat Usama well, for he is among the finest of you!'\"</li></ul>",
    summaryMessage: "Hazrat Usama bin Zaid (رضي الله عنه) ki rif'at aur imarat Rasoolullah (ﷺ) ke aakhri ahkaam mein se thi.",
    summaryMessageEnglish: "Honoring the leadership and excellence of Usama bin Zaid was among the definitive final commands of the Prophet (ﷺ)."
  },
  // 485
  {
    id: 485,
    narrator: "Hazrat Abu Al-Khair (رحمة الله عليه)",
    narratorEnglish: "Narrated Abu Al-Khair (رحمة الله عليه)",
    text: "<p>Hazrat Abu Al-Khair riwayat karte hain ke Hazrat As-Sunabihi ne mujhse daryaft kiya ke tumne kab hijrat ki thi:</p><ul><li><strong>Maine kaha:</strong> \"Hum Yemen se hijrat karke nikle aur jab Al-Juhfa pahuonche toh ek sawar mila. Humne Madinah ka haal pucha toh us sawar ne aah bhar kar kaha: 'Humne paanch (5) raat pehle Rasoolullah (ﷺ) ko dafan kiya hai!' Hum par gham ka pahaad toot pada.\"</li><li><strong>Maine pucha:</strong> \"Kya tumne Shab-e-Qadr ke baare mein kuch suna hai?\" Unhone bataya ke Bilal ne Nabi Kareem (ﷺ) se riwayat kiya ke Shab-e-Qadr aakhri ashray ki saatween (27ween) raat hai.</li></ul>",
    englishText: "<p>Narrated Abu Al-Khair: As-Sunabihi inquired of me when I had migrated:</p><ul><li><strong>I replied:</strong> \"We set out migrating from Yemen, and when we reached Al-Juhfa, a rider met us. We inquired about Medina, and he sorrowfully informed us: 'We buried Allah's Messenger (ﷺ) five nights ago!' Grief shattered our hearts.\"</li><li><strong>I asked:</strong> \"Did you hear anything regarding the Night of Decree (Laylat al-Qadr)?\" He recounted that Bilal related from the Prophet (ﷺ) that it is the twenty-seventh night.</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ke wisaal ki khabar sun kar aane wale muhajireen par gham ka alam taari ho gaya.",
    summaryMessageEnglish: "The heartbreaking news of the Prophet's passing shook newly arriving emigrants to the very core of their beings."
  },
  // 486
  {
    id: 486,
    narrator: "Hazrat Zaid bin Arqam (رضي الله عنه)",
    narratorEnglish: "Narrated Zaid bin Arqam (رضي الله عنه)",
    text: "<p>Hazrat Abu Ishaq riwayat karte hain ke maine Hazrat Zaid bin Arqam (رضي الله عنه) se pucha:</p><ul><li><strong>Maine pucha:</strong> \"Aapne Rasoolullah (ﷺ) ke humrah kitne ghazwaat mein hissa liya?\" Unhone farmaya: \"Satrah (17) ghazwaat mein.\" Maine pucha: \"Nabi Kareem (ﷺ) ne kul kitne ghazwaat lade the?\" Unhone farmaya: \"Unnis (19) ghazwaat lade the.\"</li></ul>",
    englishText: "<p>Narrated Abu Ishaq: I asked Zaid bin Arqam (رضي الله عنه):</p><ul><li><strong>I asked:</strong> \"In how many military expeditions did you participate alongside Allah's Messenger (ﷺ)?\" He replied: \"Seventeen expeditions.\" I asked: \"How many did the Prophet (ﷺ) conduct in total?\" He answered: \"Nineteen expeditions.\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram ne Rasoolullah (ﷺ) ke saath musalsal jihad kiya aur deen ki sarbulandi ke liye qurbaniyan dein.",
    summaryMessageEnglish: "The Companions participated steadfastly in multiple military campaigns alongside the Prophet (ﷺ) to establish truth."
  },
  // 487
  {
    id: 487,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه)",
    narratorEnglish: "Narrated Al-Bara bin Azib (رضي الله عنه)",
    text: "<p>Hazrat Al-Bara bin Azib (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Al-Bara ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ke humrah pandrah (15) ghazwaat mein shirkat ki aur dushman ke khilaf jihad lada.\"</li></ul>",
    englishText: "<p>Narrated Al-Bara bin Azib (رضي الله عنه):</p><ul><li><strong>Al-Bara said:</strong> \"I fought in fifteen military expeditions in the direct company of the Prophet (ﷺ).\"</li></ul>",
    summaryMessage: "Hazrat Al-Bara bin Azib (رضي الله عنه) ki shujaat aur Nabi Kareem (ﷺ) ke saath 15 ghazwaat mein shirkat azeem sharaf hai.",
    summaryMessageEnglish: "Al-Bara bin Azib's valor and active service across fifteen campaigns alongside the Prophet represents immense honor."
  },
  // 488
  {
    id: 488,
    narrator: "Hazrat Buraida (رضي الله عنه)",
    narratorEnglish: "Narrated Buraida (رضي الله عنه)",
    text: "<p>Hazrat Buraida (رضي الله عنه) riwayat karte hain:</p><ul><li><strong>Hazrat Buraida ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ke humrah solah (16) ghazwaat mein shirkat farmayi aur deen-e-Islam ki hifazat ke liye maidaan-e-jung mein hazir raha.\"</li></ul>",
    englishText: "<p>Narrated Buraida (رضي الله عنه):</p><ul><li><strong>Buraida stated:</strong> \"I participated in sixteen military expeditions alongside Allah's Messenger (ﷺ), standing firm in the field of battle for the defense of Islam.\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram ki jaan-fashani aur ghazwaat mein musalsal shirkat se hi Islam poori dunya mein roshan hua.",
    summaryMessageEnglish: "Through the relentless sacrifices and steadfast battlefield devotion of the Companions, the light of Islam illuminated the world."
  }
];

const fileContent = `// Part 10: Hadiths 451-488 for Book 64: Military Expeditions (Kitab al-Maghazi)
export const b64DataPart10 = ${JSON.stringify(part10Data, null, 2)};
`;

fs.writeFileSync('scripts/b64-data-part10.mjs', fileContent);
console.log(`Successfully generated scripts/b64-data-part10.mjs with ${part10Data.length} hadiths.`);

