// scripts/generate-b66-part1.mjs
// Book 66: Virtues of the Quran (Kitab Fada'il al-Quran)
// Part 1: Hadiths 1-45

import fs from 'fs';

const part1Hadiths = [
  // 1
  {
    id: 1,
    chapterId: 1,
    narrator: "Ummul Momineen Hazrat Aisha aur Hazrat Abdullah bin Abbas (رضي الله عنهم) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha and Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Nabi Kareem (ﷺ) par nuzool-e-wahi aur qiyam ke ayyam ka zikr karte hue farmate hain:</p><ul><li><strong>Dono Sahaba (رضي الله عنهم) ne farmaya:</strong> \"Rasoolullah (ﷺ) Makkah Mukarrama mein das (10) saal qayam-pazeer rahe, jin ke dauran Aap (ﷺ) par Quran Majeed nazil hota raha; aur phir Hijrat ke baad Aap (ﷺ) Madinah Munawwarah mein das (10) saal muqeem rahe.\"</li></ul>",
    englishText: "<p>Describing the periods of divine revelation and the Prophet's residence:</p><ul><li><strong>Both Companions (may Allah be pleased with them) stated:</strong> \"The Prophet (ﷺ) remained in Mecca for ten years while the Qur'an was being revealed to him, and after the migration, he remained in Medina for ten years.\"</li></ul>",
    summaryMessage: "Quran Majeed ka tadreeji (step-by-step) nuzool Nabawi dawat ke Makki aur Madani daur ki hikmaton ka azeem aaina-dar hai.",
    summaryMessageEnglish: "The gradual revelation of the Holy Quran reflects divine wisdom across the historic Meccan and Medinan eras."
  },
  // 2
  {
    id: 2,
    chapterId: 1,
    narrator: "Hazrat Abu Uthman (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Abu `Uthman (may Allah be pleased with him):",
    urduText: "<p>Hazrat Jibril (عليه السلام) ke nuzool aur soorat-e-insani mein aane ka waqia bayaan karte hain:</p><ul><li><strong>Hazrat Abu Uthman ne farmaya:</strong> \"Mujhe khabar di gayi ke Hazrat Jibril (عليه السلام) Nabi Kareem (ﷺ) ke paas aaye jabke Ummul Momineen Hazrat Umme Salama (رضي الله عنها) Aap ke paas baithi hui theen. Jibril (عليه السلام) ne Nabi (ﷺ) se guftagu shuru ki. Phir Nabi (ﷺ) ne Umme Salama se pucha: 'Yeh koun hain?' Unhone arz kiya: 'Yeh Dihya Kalbi hain.' Phir jab Jibril chale gaye toh Umme Salama ne farmaya: 'Khuda ki qasam! Main unhein Dihya hi samajhti rahi, yahan tak ke maine Nabi (ﷺ) ko khutba dete suna jismein Aap ne farmaya ke woh Jibril the!'\"</li></ul>",
    englishText: "<p>Relating the descent of Angel Gabriel in human form:</p><ul><li><strong>Abu `Uthman reported:</strong> \"I was informed that Gabriel came to the Prophet (ﷺ) while Umm Salama was with him and conversed with him. The Prophet (ﷺ) asked Umm Salama: 'Who is this?' She replied: 'He is Dihya al-Kalbi.' After he left, Umm Salama said: 'By Allah, I thought he was none other than Dihya until I heard the Prophet (ﷺ) deliver a sermon disclosing that it was Angel Gabriel!'\"</li></ul>",
    summaryMessage: "Farishtey baaz auqaat Sahabi ki soorat mein aakar wahi aur deen ki taleem pohanchate the.",
    summaryMessageEnglish: "Angels occasionally assumed human form, such as that of noble companions, to deliver divine revelation."
  },
  // 3
  {
    id: 3,
    chapterId: 1,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Nabi-e-Akram (ﷺ) ne ambiya-e-kiram ke mo'jizaat aur Quran Majeed ke daaimi ejaaz ka bayaan farmaya:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Har nabi ko aise mo'jizaat (chamatkar) ata kiye gaye jinhein dekh kar unke zamane ke log imaan laaye, lekin jo mo'jiza mujhe ata kiya gaya hai woh 'Wahi' (Quran Majeed) hai jo Allah ne mujh par nazil farmayi hai. Is liye mujhe umeed hai ke Qiyamat ke din mere pairokaar (ummat) tamaam ambiya ke muqable mein sab se zyada taadad mein honge!\"</li></ul>",
    englishText: "<p>The Prophet (ﷺ) compared the miracles of previous prophets to the perpetual miracle of the Quran:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Every prophet was granted miracles by virtue of which people believed, but what I have been granted is Divine Revelation (the Quran) which Allah inspired to me. Therefore, I hope that my followers will outnumber the followers of all other prophets on the Day of Resurrection!\"</li></ul>",
    summaryMessage: "Quran Majeed qiyamat tak rehne wala zinda aur daaimi aqli wa roohani mo'jiza hai.",
    summaryMessageEnglish: "The Holy Quran is the everlasting, living intellectual and spiritual miracle granted to humanity."
  },
  // 4
  {
    id: 4,
    chapterId: 1,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Nabi Kareem (ﷺ) ke aakhri ayyam mein wahi ke kasrat se nuzool ka zikr karte hain:</p><ul><li><strong>Hazrat Anas bin Malik (رضي الله عنه) ne farmaya:</strong> \"Allah Ta'ala ne Rasoolullah (ﷺ) ki wafaat se pehle Aap par wahi ka silsila nihayat musalsal aur kasrat se jaari farmaya, yahan tak ke Aap (ﷺ) ki wafaat hui. Wafaat ke qareeb ka daur wahi ke nuzool ka sab se azeem aur kaseer daur tha!\"</li></ul>",
    englishText: "<p>Describing the abundance of divine revelation towards the Prophet's final days:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) narrated:</strong> \"Allah sent down His divine inspiration to His Messenger (ﷺ) continuously and abundantly during the period preceding his death, until He took his soul. That concluding period witnessed the greatest volume of revelation, after which Allah's Messenger (ﷺ) passed away.\"</li></ul>",
    summaryMessage: "Deen-e-Islam ki takmeel ke aakhri lamhaat mein wahi ka noor pooray urooj par tha.",
    summaryMessageEnglish: "The culmination of Islamic guidance was blessed with an abundant surge of divine revelation."
  },
  // 5
  {
    id: 5,
    chapterId: 1,
    narrator: "Hazrat Jundub bin Abdullah (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Jundub bin `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Surah Ad-Duha ke nuzool ka pazeer-e-shaan sabab bayaan karte hain:</p><ul><li><strong>Hazrat Jundub (رضي الله عنه) ne farmaya:</strong> \"Ek martaba Nabi Kareem (ﷺ) beemar pad gaye jiski wajah se ek ya do raatein Tahajjud ki namaz ke liye na uth sake. Tab ek mushrik aurat (Umm Jameel, Abu Lahab ki biwi) ne aakar (tazheek ke andaaz mein) kaha: 'Aye Muhammad! Mera khayal hai ke tumhare shaitan ne tumhein chhod diya hai!' Tab Allah Ta'ala ne Surah Ad-Duha nazil farmayi: <em>'Wad-duha wal-layli idha saja, ma wadda'aka rabbuka wa ma qala' (Qasam hai chashm-e-roshan din ki aur raat ki jab chha jaye, aapke Rab ne na aapko chhoda hai aur na naraz hua hai)</em>!\"</li></ul>",
    englishText: "<p>Relating the background cause for the revelation of Surat Ad-Duha:</p><ul><li><strong>Jundub (may Allah be pleased with him) narrated:</strong> \"The Prophet (ﷺ) fell ill and could not offer the voluntary night prayer for a night or two. A polytheist woman came and taunted: 'O Muhammad! I reckon your companion (devil) has abandoned you!' Thereupon Allah revealed Surat Ad-Duha: <em>'By the morning brightness, and by the night when it grows still; Your Lord has neither forsaken you nor hated you'</em> (Quran 93:1-3)!\"</li></ul>",
    summaryMessage: "Allah Ta'ala ne apne Mehboob (ﷺ) par tohmatein lagane walo ka radd karke Surah Ad-Duha mein daaimi tasalli ata farmayi.",
    summaryMessageEnglish: "Surat Ad-Duha brought immense divine reassurance, refuting the malicious taunts of the disbelievers."
  },
  // 6
  {
    id: 6,
    chapterId: 2,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Ameerul Momineen Hazrat Uthman Ghani (رضي الله عنه) ke daur mein Sahaba ki committee banakar Quran Majeed ko Quraish ki lughat par tahrir karne ka hukm:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Hazrat Uthman ne Zaid bin Thabit, Sa'eed bin Al-Aas, Abdullah bin Az-Zubair aur Abdur-Rahman bin Al-Harith bin Hisham ko Masahif (Quran ke nuskhe) tahrir karne ka hukm diya aur farmaya: 'Agar kisi arabi lafz ya talaffuz mein tumhara aur Zaid bin Thabit ka ikhtilaf ho, toh usey Quraish ki zuban mein likhna, kyunki Quran Majeed unhi ki zuban (lughat) mein nazil hua hai.' Chunanche unhone isi tarah tahrir kiya.\"</li></ul>",
    englishText: "<p>Caliph `Uthman's directive to transcribe the standardized Mushaf in the dialect of the Quraish:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"`Uthman ordered Zaid bin Thabit, Sa`id bin Al-`As, `Abdullah bin Az-Zubair, and `Abdur-Rahman bin Al-Harith bin Hisham to transcribe the Qur'an into books (Mushafs), instructing them: 'Whenever you disagree with Zaid bin Thabit regarding any phrasing or dialect, record it in the dialect of Quraish, for the Qur'an was revealed in their tongue.' And they complied accordingly.\"</li></ul>",
    summaryMessage: "Quran Majeed ki qira'at aur rasm-ul-khat ko lughat-e-Quraish par muttahid karna ummat ko firqa-bandi se bachane ka azeem tareen kaar-e-khair tha.",
    summaryMessageEnglish: "Standardizing the Quran's orthography in the primary Quraishi dialect unified the Ummah and eliminated divergent disputes."
  },
  // 7
  {
    id: 7,
    chapterId: 2,
    narrator: "Hazrat Safwan bin Ya'la bin Umayyah (رضي الله عنه) apne walid se riwayat karte hain:",
    narratorEnglish: "Narrated Safwan bin Ya`la bin Umaiya from his father (may Allah be pleased with them):",
    urduText: "<p>Nabi Kareem (ﷺ) par nuzool-e-wahi ki haalat ka chashm-deed mushahida bayaan karte hain:</p><ul><li><strong>Hazrat Ya'la (رضي الله عنه) farmaya karte the:</strong> \"Meri khwahish thi ke main Rasoolullah (ﷺ) ko us waqt dekhun jab Aap par wahi nazil ho rahi ho! Jab Nabi Kareem (ﷺ) Ji'rana ke maqaam par the aur ek kapde ke saye mein tashreef farma the, ek shakhs khushboo se lath-path jubba pehne aaya aur pucha: 'Ya Rasoolullah! Us shakhs ke baare mein kya hukm hai jisne khushboo laga kar jubba pehne hue Umrah ka ehram baandha ho?' Kuch dair baad Aap (ﷺ) par wahi nazil hone lagi. Hazrat Umar ne Ya'la ko ishara kiya ke aao dekho. Ya'la ne apna sar kapde ke andar kiya toh dekha ke Nabi (ﷺ) ka chehra-e-mubarak surkh ho raha tha aur Aap zor-zor se saans le rahe the. Jab wahi ki kaifiyat khatam hui toh Aap (ﷺ) ne farmaya: 'Umrah ke baare mein sawaal karne wala kahan hai?' Phir farmaya: 'Khushboo ko teen baar dho dalo, jubba utaar do, aur Umrah mein wahi karo jo Hajj mein karte ho!'\"</li></ul>",
    englishText: "<p>Witnessing the physical intensity of divine inspiration descending upon the Prophet (ﷺ):</p><ul><li><strong>Ya`la used to say:</strong> \"I wished to witness the Prophet (ﷺ) while divine inspiration was descending upon him. While the Prophet (ﷺ) was at Al-Ji'rana under the shade of a garment, a man perfumed with scent and wearing a cloak asked: 'O Messenger of Allah! What is the ruling for a man who assumes Ihram for `Umrah perfumed and wearing a cloak?' Silence fell as revelation descended. `Umar gestured for Ya`la to come near. Ya`la put his head beneath the cloth cover and observed that the Prophet's face was flushed and he was breathing heavily. Once the state eased, the Prophet (ﷺ) asked: 'Where is the questioner about `Umrah?' He then commanded: 'Wash off the scent three times, remove your cloak, and perform in your `Umrah what you do in your Hajj!'\"</li></ul>",
    summaryMessage: "Wahi ka nuzool nihayat saqeel (bhari) aur noorani lamha hota tha jismein ahkaam-e-shariat barah-e-raast nazil hote the.",
    summaryMessageEnglish: "Divine inspiration was an immensely profound physical experience through which decisive legal decrees were handed down."
  },
  // 8
  {
    id: 8,
    chapterId: 3,
    narrator: "Hazrat Zaid bin Thabit (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Zaid bin Thabit (may Allah be pleased with him):",
    urduText: "<p>Jang-e-Yamama ke baad Hazrat Abu Bakr Siddiq aur Hazrat Umar Farooq (رضي الله عنهما) ki taraf se Quran Majeed ko yakja jama karne ka tareekhi waqia:</p><ul><li><strong>Hazrat Zaid bin Thabit (رضي الله عنه) ne farmaya:</strong> \"Jang-e-Yamama mein huffaz ki shahadat ke baad Abu Bakr Siddiq ne mujhe bulwaya, wahan Umar Farooq bhi baithe the. Abu Bakr ne bataya ke Umar ne mujh se aakar kaha: 'Yamama mein bohot se huffaz shaheed ho gaye hain, mujhe andesha hai ke doosri jango mein mazeed huffaz shaheed na ho jayein aur Quran ka bada hissa zaya na ho jaye, is liye meri raye hai ke aap Quran Majeed ko ek jagah jama karne ka hukm dein.' Maine Umar se kaha: 'Hum woh kaam kaise karein jo Rasoolullah (ﷺ) ne nahi kiya?' Umar ne farmaya: 'Khuda ki qasam! Yeh be-had behtar aur ba-barkat kaam hai.' Umar musalsal israar karte rahe yahan tak ke Allah ne is kaam ke liye mera seena khol diya.\"</li><li><strong>Hazrat Abu Bakr ne mujh se farmaya:</strong> \"Tum ek aqalmand nojawan ho, humein tum par koi shubha nahi, aur tum Rasoolullah (ﷺ) ke katib-e-wahi the; is liye Quran ki aayatein talaash karke unhein yakja jama karo!\"</li><li><strong>Hazrat Zaid farmate hain:</strong> \"Khuda ki qasam! Agar woh dono mujhe pahad utha kar doosri jagah rakhne ka hukm dete toh woh mere liye Quran jama karne se zyada bhari na hota! Maine khajoor ki shaakhon, safeed pattharon aur logon ke seeno se aayatein talaash keen, yahan tak ke Surah Tauba ki aakhri aayatein (<em>'Laqad ja'akum rasoolum min anfusikum...'</em>) Abu Khuzaima Ansari ke paas mili jo kisi aur ke paas tahriri soorat mein na theen. Phir yeh mukammal nuskha Hazrat Abu Bakr ke paas raha, phir Hazrat Umar ke paas, aur phir Hazrat Hafsa (رضي الله عنها) ke paas mehfooz raha!\"</li></ul>",
    englishText: "<p>The historic compilation of the Quran initiated by Abu Bakr and `Umar after the Battle of Yamama:</p><ul><li><strong>Zaid bin Thabit (may Allah be pleased with him) narrated:</strong> \"Following the Battle of Yamama where many memorizers fell, Abu Bakr summoned me while `Umar was with him. Abu Bakr said: '`Umar came to me noting that casualties were heavy among the Quran reciters at Yamama, and he feared further casualties on other battlefields might cause parts of the Quran to be lost, urging me to compile the Quran into a single volume. I hesitated, asking how we could do something the Prophet (ﷺ) had not done, but `Umar insisted it was immensely good until Allah opened my heart to it.'\"</li><li><strong>Abu Bakr then instructed me:</strong> \"'You are an intelligent young man free of suspicion, and you used to record the divine inspiration for Allah's Messenger (ﷺ); therefore, seek out the Quranic fragments and compile them.'\"</li><li><strong>Zaid reflected:</strong> \"By Allah, had they ordered me to relocate a mountain, it would not have been heavier upon me than compiling the Quran! I began collecting it from date-palm stalks, flat stones, and the memories of men until I found the conclusion of Surat at-Tawbah (<em>'There has certainly come unto you a Messenger...'</em>) with Abu Khuzaima al-Ansari, which had not been found written with anyone else. The unified manuscript remained with Abu Bakr until his passing, then with `Umar, and thereafter with Hafsa.\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram ne azeem amanat-dari aur sakht tareen tehqeeq ke zariye Quran Majeed ko yakja karke aalmi hifazat ka silsila qayam farmaya.",
    summaryMessageEnglish: "The Companions compiled the Holy Quran with unparalleled scholarly precision and monumental trustworthiness."
  },
  // 9
  {
    id: 9,
    chapterId: 3,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Hazrat Uthman Ghani (رضي الله عنه) ke zariye aalmi satah par Masahif-e-Uthmani ki tayyari aur ikhtilaf-e-qira'at ka sadd-e-baab:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Hazrat Hudhaifa bin Al-Yaman Armenia aur Azerbaijan ke jihad ke moqe par Hazrat Uthman ke paas aaye. Woh Shaam aur Iraq ke logon mein qira'at ke ikhtilaf se sakht khaufzada the. Unhone arz kiya: 'Aye Ameerul Momineen! Is ummat ko sanbhaaliye qabal iske ke woh Kitabullah ke baare mein Yahood-o-Nasara ki tarah aapas mein ikhtilaf karne lagein!' Chunanche Hazrat Uthman ne Ummul Momineen Hazrat Hafsa (رضي الله عنها) ko paighaam bheja ke 'Aap apne paas maujood Quran ke nuskhe bhej dijiye taake hum unhein Masahif mein naqal kar lein aur phir aapko waapas lauta dein.'\"</li><li><strong>Hazrat Uthman ne chaar ahem Sahaba ko muqarrar kiya:</strong> \"Zaid bin Thabit, Abdullah bin Az-Zubair, Sa'eed bin Al-Aas aur Abdur-Rahman bin Harith bin Hisham ko naqal karne ka hukm diya aur farmaya: 'Agar kisi aayat mein ikhtilaf ho toh Quraish ki lughat mein likhna.' Jab unhone mukammal nuskhe tahrir kar liye toh asal nuskha Hazrat Hafsa ko lauta diya, aur har markazi shehar mein ek ek nuskha rawana farmaya aur hukm diya ke iske alawa jo mutafarriq tahrirat hain unhein jala diya jaye taake ummat mein ikhtilaf na rahe!\"</li></ul>",
    englishText: "<p>The monumental unification of the Quran under Caliph `Uthman to eliminate dialectical divergence:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"Hudhaifa bin Al-Yaman came to Caliph `Uthman during the expeditions of Armenia and Azerbaijan, alarmed by differences among soldiers of Syria and Iraq regarding recitation. He urged: 'O Commander of the Believers! Save this nation before they divide concerning the Book of Allah like the Jews and Christians!' `Uthman sent a message to Hafsa: 'Send us the manuscripts so that we may compile them into definitive copies and return them to you.'\"</li><li><strong>Caliph `Uthman formed the elite transcription committee:</strong> \"He appointed Zaid bin Thabit, `Abdullah bin Az-Zubair, Sa`id bin Al-`As, and `Abdur-Rahman bin Al-Harith bin Hisham, commanding: 'If you differ with Zaid on any phrasing, record it in the dialect of Quraish.' When copies were completed, the original sheets were returned to Hafsa, a standardized copy was dispatched to every province, and divergent private fragments were ordered to be erased and burned to preserve communal unity.\"</li></ul>",
    summaryMessage: "Hazrat Uthman Ghani (رضي الله عنه) ne ummat ko ek hi qira'at aur rasm-ul-khat par muttahid karke qiyamat tak ke liye ikhtilaf ka darwaza band kar diya.",
    summaryMessageEnglish: "Caliph `Uthman united the Muslim nation upon a standardized orthography, safeguarding scripture from sectarian schism."
  },
  // 10
  {
    id: 10,
    chapterId: 3,
    narrator: "Hazrat Zaid bin Thabit (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Zaid bin Thabit (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Ahzab ki aayat ki talaash aur tasdeeq ka waqia:</p><ul><li><strong>Hazrat Zaid bin Thabit (رضي الله عنه) ne farmaya:</strong> \"Jab humne Masahif ki naqal ki, toh Surah Al-Ahzab ki ek aayat mujhe likhte waqt (tahriri soorat mein) nahi mil rahi thi jise main Rasoolullah (ﷺ) ko tilawat farmate hue suna karta tha. Humne usey khoja toh woh Hazrat Khuzaima bin Thabit Ansari (رضي الله عنه) ke paas mili jin ki gawahi ko Rasoolullah (ﷺ) ne do mardon ki gawahi ke barabar qaraar diya tha. Woh aayat yeh thi: <em>'Minal momineena rijalun sadaqoo ma aahadullaha alayh' (Momeeneen mein se aise mard hain jinhone Allah se kiye hue waade ko sach kar dikhaya)</em> (Surah Al-Ahzab: 23). Chunanche humne usey Mushaf mein uski makhsoos soorat mein shamil kiya.\"</li></ul>",
    englishText: "<p>Verifying and recording a specific verse of Surat Al-Ahzab during transcription:</p><ul><li><strong>Zaid bin Thabit (may Allah be pleased with him) narrated:</strong> \"When we transcribed the Quranic manuscripts, I missed a written copy of a verse from Surat Al-Ahzab that I distinctly remembered hearing Allah's Messenger (ﷺ) recite. We sought it out and located it with Khuzaima bin Thabit al-Ansari, whose singular testimony the Prophet (ﷺ) had equated to two men: <em>'Among the believers are men who have been true to what they pledged to Allah'</em> (Quran 33:23). Thus we inserted it into its proper place within the Surah.\"</li></ul>",
    summaryMessage: "Quran Majeed ka har lafz aur aayat nihayat mutawathir aur mazboot tareen shahadaton ke saath tahrir ki gayi.",
    summaryMessageEnglish: "Every single verse of the Holy Quran was authenticated with meticulous verification and documented evidence."
  },
  // 11
  {
    id: 11,
    chapterId: 4,
    narrator: "Hazrat Zaid bin Thabit (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Zaid bin Thabit (may Allah be pleased with him):",
    urduText: "<p>Katib-e-Wahi hone ki haisiyat se Hazrat Zaid ki khidmaat ka dohrana:</p><ul><li><strong>Hazrat Zaid bin Thabit (رضي الله عنه) ne farmaya:</strong> \"Hazrat Abu Bakr Siddiq ne mujhe bulaya aur farmaya: 'Tum Rasoolullah (ﷺ) ke liye wahi likha karte the, is liye tum Quran Majeed ki aayatein talaash karke unhein ek jagah jama karo.' Chunanche maine us azeem zimmedari ko poori sanjeedagi ke saath anjam diya.\"</li></ul>",
    englishText: "<p>Reaffirming Zaid's credential as the chief scribe of revelation:</p><ul><li><strong>Zaid bin Thabit (may Allah be pleased with him) related:</strong> \"Abu Bakr sent for me and said: 'You used to record the Divine Revelations for Allah's Messenger (ﷺ); therefore, seek out the fragments of the Quran and collect them.' I fulfilled that sacred assignment with absolute devotion.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ke khusoosi katibeen-e-wahi ne nuzool-e-quran ki kitabat aur hifazat mein tareekhi kirdar ada kiya.",
    summaryMessageEnglish: "The designated prophetic scribes performed an unparalleled historic role in transcribing and preserving the revelation."
  },
  // 12
  {
    id: 12,
    chapterId: 4,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Bara' (may Allah be pleased with him):",
    urduText: "<p>Surah An-Nisa ki aayat ke nuzool aur Hazrat Zaid bin Thabit ko kitabat ke liye talab karne ka waqia:</p><ul><li><strong>Hazrat Bara (رضي الله عنه) ne farmaya:</strong> \"Surah An-Nisa ki aayat nazil hui: <em>'La yastaweel qa'idoona minal momineen...' (Momeeno mein se bila uzr ghar baithne wale aur Allah ki raah mein jihad karne wale barabar nahi)</em> (Surah An-Nisa: 95). Nabi Kareem (ﷺ) ne farmaya: 'Zaid ko mere paas bulao aur usey kaho ke takhti, dawat aur haddi (likhne ke aalaat) saath le aaye!' Phir Aap (ﷺ) ne farmaya: 'Likho: La yastaweel qa'idoon...' Is par Hazrat Ibn Umme Maktoom (jo nabina the) ne arz kiya: 'Ya Rasoolullah! Main toh nabina (ma'zoor) hoon, mere baare mein kya hukm hai?' Is par fauran usi waqt yeh aayat nazil hui: <em>'Ghayru ulid-darar' (Siwaye un logon ke jo kisi majboori ya uzr wale hain)</em>!\"</li></ul>",
    englishText: "<p>The revelation of Surat An-Nisa's verse on jihad and the immediate summoning of the scribe:</p><ul><li><strong>Al-Bara' (may Allah be pleased with him) reported:</strong> \"The verse was revealed: <em>'Not equal are those believers who sit at home and those who strive in the cause of Allah'</em> (Quran 4:95). The Prophet (ﷺ) ordered: 'Call Zaid to me, and tell him to bring the board, inkpot, and shoulder blade (writing materials)!' He then commanded: 'Write: Not equal are those believers...' At that point, Ibn Umm Maktum (who was blind) asked: 'O Messenger of Allah, I am visually impaired, so what is my standing?' Immediately, Allah revealed the exception: <em>'Except those who have a disabling handicap'</em>!\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) wahi aate hi fauran kitabat karwate the aur uzr walo par Allah ki khusoosi rehmat nazil hui.",
    summaryMessageEnglish: "The Prophet (ﷺ) promptly ordered scribes to document revelation, wherein divine mercy accommodated those with genuine disabilities."
  },
  // 13
  {
    id: 13,
    chapterId: 5,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Abbas (may Allah be pleased with them):",
    urduText: "<p>Quran Majeed ke saat lehjon (Ahruf) par nazil hone ki hadith-e-mubarak:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Hazrat Jibril (عليه السلام) ne mujhe pehle ek harf (lehje) par Quran padhaya. Maine baar-baar un se mazeed lehjon ki darkhwast ki aur aasan karne ki guzarish ki, yahan tak ke woh saat (7) harfon (lehjon) par muntahi hua!\"</li></ul>",
    englishText: "<p>The revelation of the Quran upon seven distinct dialectical modes (Ahruf):</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Gabriel recited the Qur'an to me according to one mode. I kept asking him to recite it in other ways and pleading for ease for my Ummah, until he completed reciting it in seven distinct Ahruf (modes)!\"</li></ul>",
    summaryMessage: "Quran Majeed ka saat ahruf par nazil hona mukhtalif qabaail aur arab lehjon ke liye azeem sahulat aur rahmat tha.",
    summaryMessageEnglish: "Revealing the Quran upon seven dialectical variations provided immense ease and accommodation for varied Arab tribes."
  },
  // 14
  {
    id: 14,
    chapterId: 5,
    narrator: "Hazrat Umar bin Al-Khattab (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Umar bin Al-Khattab (may Allah be pleased with him):",
    urduText: "<p>Hazrat Hisham bin Hakeem ki qira'at par Hazrat Umar ki girift aur Nabi Kareem (ﷺ) ka faisla:</p><ul><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ki hayaat-e-tayyaba mein Hisham bin Hakeem ko Surah Al-Furqan tilawat karte suna. Maine unki qira'at par ghor kiya toh dekha ke woh aise mukhtalif tareeqon par padh rahe the jo Rasoolullah (ﷺ) ne mujhe nahi sikhaye the. Qareeb tha ke main namaz hi mein un par toot padta, lekin maine sabr kiya yahan tak ke unhone salam pher diya. Phir maine unki chadar pakad kar unhein khencha aur pucha: 'Tumhein yeh soorat is tarah kisne padhayi?' Unhone kaha: 'Mujhe Rasoolullah (ﷺ) ne padhayi hai!' Maine kaha: 'Tum jhoot kehte ho, kyunki Nabi (ﷺ) ne mujhe iske mukhalif tareeqe se padhayi hai!'\"</li><li><strong>Hazrat Umar farmate hain:</strong> \"Main unhein kheench kar Rasoolullah (ﷺ) ke paas le gaya aur saara maajra arz kiya. Aap (ﷺ) ne farmaya: 'Umar! Isko chhod do, aur aye Hisham tum padh kar sunao.' Hisham ne usi tarah padha. Rasoolullah (ﷺ) ne farmaya: 'Yeh isi tarah nazil hui hai.' Phir Aap (ﷺ) ne mujhe farmaya: 'Umar! Tum padho.' Maine padha toh Aap (ﷺ) ne farmaya: 'Yeh isi tarah nazil hui hai; beshak yeh Quran saat lehjon (Ahruf) par nazil kiya gaya hai, pas jo tumhare liye aasan ho usi tarah tilawat kar liya karo!'\"</li></ul>",
    englishText: "<p>Umar's dispute with Hisham bin Hakim regarding recitation and the Prophet's decisive verdict:</p><ul><li><strong>`Umar bin Al-Khattab (may Allah be pleased with him) narrated:</strong> \"I heard Hisham bin Hakim reciting Surat Al-Furqan during the lifetime of Allah's Messenger (ﷺ) in a manner differing from how the Prophet had taught me. I was about to jump on him during his prayer, but I waited patiently until he finished. I then grabbed him by his cloak and demanded: 'Who taught you this Surah?' He answered: 'Allah's Messenger (ﷺ) taught it to me!' I said: 'You lie, for he taught it to me differently!'\"</li><li><strong>`Umar continued:</strong> \"I brought him to Allah's Messenger (ﷺ) and explained what transpired. The Prophet (ﷺ) said: 'Release him, `Umar, and recite, Hisham.' Hisham recited, whereupon the Prophet (ﷺ) affirmed: 'It was revealed in this way.' Then he told me: 'Recite, `Umar.' I recited, and he said: 'It was revealed in this way. Indeed, this Qur'an has been revealed in seven different modes (Ahruf), so recite whichever is easiest for you!'\"</li></ul>",
    summaryMessage: "Quran-e-Kareem ke saat ahruf mein tilawat ki gunjaish deen ki aasaani aur was'at ki wazeh daleel hai.",
    summaryMessageEnglish: "The seven authentic modes of recitation reflect the accommodating flexibility and breadth of divine law."
  },
  // 15
  {
    id: 15,
    chapterId: 6,
    narrator: "Hazrat Yusuf bin Mahak (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Yusuf bin Mahk (may Allah be pleased with him):",
    urduText: "<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) ke paas ek Iraqi ka aana aur Quran Majeed ki tarteeb-e-nuzool ki hikmat bayaan karna:</p><ul><li><strong>Hazrat Yusuf bin Mahak ne farmaya:</strong> \"Main Ummul Momineen Hazrat Aisha (رضي الله عنها) ke paas maujood tha ke ek Iraqi shakhs ne aakar pucha: 'Kafan kaisa hona chahiye?' Hazrat Aisha ne farmaya: 'Afsos tum par! Kafan jaisa bhi ho kya farq padta hai!' Phir usne arz kiya: 'Aye Ummul Momineen! Mujhe apna Mushaf dikhaiye taake main uski tarteeb par apna Mushaf murattab karun, kyunki log bina tarteeb ke Quran padhte hain!'\"</li><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Tujhe is se kya nuqsan pohanchega ke tu pehle koun sa hissa padhta hai? Yaad rakho, sab se pehle jo sooratein nazil huin woh Mufassal ki theen jin mein Jannat aur Jahannam ka zikr tha. Phir jab log Islam par mustahkam ho gaye, tab halal aur haram ke ahkaam nazil hue. Agar shuru hi mein yeh hukm nazil hota ke 'Sharab mat piyo' toh log kehte: 'Hum hargiz sharab nahi chhodenge!' Aur agar shuru mein aayat aati ke 'Zina mat karo' toh log kehte: 'Hum hargiz zina nahi chhodenge!' Phir Hazrat Aisha ne apna Mushaf nikala aur us shakhs ko sooraton ki aayatein likhwayin.\"</li></ul>",
    englishText: "<p>Aisha's explanation of gradual revelation and pedagogical wisdom to an Iraqi inquirer:</p><ul><li><strong>Yusuf bin Mahk related:</strong> \"I was in the company of `Aisha when an Iraqi came and asked about shrouds. She said: 'Woe to you! Whatever shroud is used makes no difference!' He then asked: 'O Mother of the Believers, show me your Mushaf so that I may arrange mine according to its order, for people read without chronological order!'\"</li><li><strong>`Aisha (may Allah be pleased with her) responded:</strong> \"What harm is there in whichever portion you read first? The first parts to be revealed were the shorter chapters (Al-Mufassal) detailing Paradise and Hellfire. Once hearts became firmly settled in faith, the commands regarding halal and haram were revealed. Had the first decree been: 'Do not drink wine,' people would have retorted: 'We will never give up wine!' Had the first decree been: 'Do not commit adultery,' they would have said: 'We will never abandon adultery!' She then retrieved her Mushaf and dictated the verses to him.\"</li></ul>",
    summaryMessage: "Tadreej (gradualism) aur aqeedah ki pukhtagi ke baad ahkaam-e-shariat ka nuzool dawat-e-deen ka azeem usool hai.",
    summaryMessageEnglish: "Nurturing faith and moral consciousness before introducing legal injunctions is a primary divine pedagogy."
  },
  // 16
  {
    id: 16,
    chapterId: 6,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Mas`ud (may Allah be pleased with him):",
    urduText: "<p>Qadeem Makki sooraton ki fazeelat aur qadr-o-manzilat bayaan karte hue farmate hain:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Surah Bani Israel (Al-Isra), Surah Al-Kahf, Surah Maryam, Surah Taha aur Surah Al-Anbiya — yeh woh sooratein hain jo meri ibtidaai daulat (pehli kamayi) aur qadeem sarmaya hain jinhein maine sab se pehle hifz kiya tha!\"</li></ul>",
    englishText: "<p>Describing the treasured early Meccan revelations:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) said:</strong> \"Surat Bani Isra'il (Al-Isra), Al-Kahf, Maryam, Ta-Ha, and Al-Anbiya are among my earliest acquired treasures and ancient assets that I memorized in the first days of Islam!\"</li></ul>",
    summaryMessage: "Ibtidaai Makki sooratein imaan ki jhadon ko mazboot karne wali azeem roohani daulat hain.",
    summaryMessageEnglish: "The early Meccan chapters constitute profound spiritual anchors that solidified the foundation of faith."
  },
  // 17
  {
    id: 17,
    chapterId: 6,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Bara' (may Allah be pleased with him):",
    urduText: "<p>Madinah Munawwarah mein Nabi Kareem (ﷺ) ki tashreef-awari se pehle Quran seekhne ka zikr karte hain:</p><ul><li><strong>Hazrat Bara (رضي الله عنه) ne farmaya:</strong> \"Maine Surah Al-A'la (<em>'Sabbihisma Rabbikal A'la'</em>) Nabi Kareem (ﷺ) ke Madinah Munawwarah tashreef laane se pehle hi hifz kar li thi!\"</li></ul>",
    englishText: "<p>Recalling the memorization of the Quran prior to the Hijrah:</p><ul><li><strong>Al-Bara' (may Allah be pleased with him) reported:</strong> \"I memorized: <em>'Glorify the Name of your Lord, the Most High'</em> (Surat Al-A`la, Chapter 87) even before the Prophet (ﷺ) arrived in Medina!\"</li></ul>",
    summaryMessage: "Ansar-e-Madinah Hijrat se qabal hi Makkah se aane wale Sahaba se Quran Majeed ba-shauq seekhte the.",
    summaryMessageEnglish: "The Ansar of Medina eagerly learned and memorized the Quran from early emigrants even before the Prophet's arrival."
  },
  // 18
  {
    id: 18,
    chapterId: 6,
    narrator: "Hazrat Shaqeeq bin Salama (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Shaqiq (may Allah be pleased with him):",
    urduText: "<p>Hazrat Abdullah bin Mas'ud ka An-Naza'ir (ham-shakl sooraton) ki tilawat farmane ka waqia:</p><ul><li><strong>Hazrat Shaqeeq ne farmaya:</strong> \"Hazrat Abdullah bin Mas'ud ne farmaya: 'Maine woh An-Naza'ir (ham-maani sooratein) yaad keen jinhein Rasoolullah (ﷺ) har rakat mein jod-jod kar padha karte the.' Phir Abdullah uthe aur Alqama unke saath unke ghar gaye. Jab Alqama bahar aaye toh humne pucha ke woh koun si sooratein theen? Alqama ne bataya: 'Woh Mufassal ki bees (20) sooratein hain jinhein Ibn Mas'ud ki tarteeb ke mutabiq do-do karke har rakat mein padha jata tha.'\"</li></ul>",
    englishText: "<p>Relating Ibn Mas'ud's practice of reciting paired Surahs (An-Naza'ir):</p><ul><li><strong>Shaqiq related:</strong> \"`Abdullah said: 'I memorized the paired Surahs (An-Naza'ir) which the Prophet (ﷺ) recited in pairs in every unit of prayer.' `Abdullah then stood and `Alqama accompanied him indoors. When `Alqama emerged, we questioned him regarding those Surahs; he replied: 'They are twenty Surahs from the Mufassal section recited two by two in each Rak`ah.'\"</li></ul>",
    summaryMessage: "Namaz mein qira'at-e-Quran ko munasib jodon ki soorat mein tilawat karna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Reciting thematic pairs of chapters within voluntary prayers conforms to noble prophetic practice."
  },
  // 19
  {
    id: 19,
    chapterId: 7,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Ramadan-ul-Mubarak mein Hazrat Jibril ke saath daur-e-Quran aur Nabi (ﷺ) ki jood-o-sakha ka bayaan:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Rasoolullah (ﷺ) tamaam logon mein sab se zyada sakhi aur karem the, aur Aap ki sakhavat Ramadan ke maheene mein us waqt inteha ko pohanch jaati thi jab Hazrat Jibril (عليه السلام) Aap se mulaqat karte the. Jibril har raat Ramadan ke aakhir tak Aap se milte aur Nabi (ﷺ) unhein Quran Majeed ka daur karwate the. Jab Jibril Aap se milte toh Rasoolullah (ﷺ) bhalai aur khairaat pohanchane mein tez chalne wali hawa se bhi zyada sakhi ho jate the!\"</li></ul>",
    englishText: "<p>Describing the Prophet's supreme generosity and Quranic review with Gabriel in Ramadan:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) narrated:</strong> \"The Prophet (ﷺ) was the most generous of all people, and his generosity reached its zenith during Ramadan when Gabriel met with him every night until the month ended. Allah's Messenger (ﷺ) would review the recitation of the Quran with him. Whenever Gabriel met him, he was faster in distributing charity and good deeds than the swift blowing wind!\"</li></ul>",
    summaryMessage: "Ramadan mein Quran-e-Kareem ki tilawat aur daur karna insaan ke dil mein azeem sakhavat aur roohaniat paida karta hai.",
    summaryMessageEnglish: "Engaging deeply with the Quran in Ramadan inspires profound spiritual generosity and boundless altruism."
  },
  // 20
  {
    id: 20,
    chapterId: 7,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Hazrat Jibril ke daur-e-Quran aur saal-e-wafaat ke do martaba daur ka zikr:</p><ul><li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> \"Hazrat Jibril (عليه السلام) har saal Nabi Kareem (ﷺ) ke saath ek martaba Quran Majeed ka daur karte the, lekin jis saal Aap (ﷺ) ki wafaat hui us saal unhone do martaba daur kiya. Isi tarah Nabi Kareem (ﷺ) har saal Ramadan mein das (10) din ka Aitekaf farmate the, lekin jis saal Aap ki wafaat hui us saal Aap ne bees (20) din ka Aitekaf farmaya!\"</li></ul>",
    englishText: "<p>The annual Quranic review with Gabriel and the final year's double completion:</p><ul><li><strong>Abu Huraira (may Allah be pleased with him) reported:</strong> \"Gabriel used to review the recitation of the Quran with the Prophet (ﷺ) once every year, but in the year the Prophet passed away, he reviewed it twice with him. Likewise, the Prophet (ﷺ) observed I`tikaf for ten days every year, but in his final year, he observed it for twenty days!\"</li></ul>",
    summaryMessage: "Wafaat se pehle do martaba daur-e-Quran is baat ki daleel thi ke Quran Majeed mukammal taur par mehfooz aur pukhta kar diya gaya.",
    summaryMessageEnglish: "The final dual review of the entire Quran ensured the immaculate preservation and final arrangement of the revelation."
  },
  // 21
  {
    id: 21,
    chapterId: 8,
    narrator: "Hazrat Masrooq (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Masruq (may Allah be pleased with him):",
    urduText: "<p>Chaar jaleel-ul-qadr Sahaba se Quran seekhne ka nabawi farmaan:</p><ul><li><strong>Hazrat Masrooq ne farmaya:</strong> \"Hazrat Abdullah bin Amr ne Hazrat Abdullah bin Mas'ud ka zikr karte hue farmaya: 'Main is shakhs se hamesha mohabbat karta rahunga, kyunki maine Nabi Kareem (ﷺ) ko farmate hue suna hai: Quran Majeed ko chaar afrad se seekho: Abdullah bin Mas'ud, Salim (maula Abi Huzaifa), Mu'adh bin Jabal, aur Ubayy bin Ka'b!'\"</li></ul>",
    englishText: "<p>The Prophet's recommendation of four distinguished Companions for Quranic learning:</p><ul><li><strong>Masruq reported:</strong> \"`Abdullah bin `Amr mentioned `Abdullah bin Mas`ud and said: 'I shall cherish that man forever, for I heard the Prophet (ﷺ) state: Learn the Quran from four individuals: `Abdullah bin Mas`ud, Salim (the freed slave of Abu Hudhaifa), Mu`adh bin Jabal, and Ubai bin Ka`b!'\"</li></ul>",
    summaryMessage: "Quran Majeed ko un asaatiza aur huffaz se seekhna chahiye jinki qira'at aur faham ko sanad-e-nabawi hasil ho.",
    summaryMessageEnglish: "The recitation of scripture should be learned directly from authoritative masters endowed with authenticated lineage."
  },
  // 22
  {
    id: 22,
    chapterId: 8,
    narrator: "Hazrat Shaqeeq bin Salama (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Shaqiq bin Salama (may Allah be pleased with him):",
    urduText: "<p>Hazrat Abdullah bin Mas'ud ka dahan-e-nabawi se Quran hifz karne ka fakhr-e-mubarak:</p><ul><li><strong>Hazrat Shaqeeq ne farmaya:</strong> \"Ek martaba Hazrat Abdullah bin Mas'ud ne hamare samne khutba diya aur farmaya: 'Khuda ki qasam! Maine sattar (70) se zyada sooratein barah-e-raast Rasoolullah (ﷺ) ke dahan-e-aqdas se sun kar seekhi hain. Aur Allah ki qasam! Sahaba-e-Kiram bakhoobi jaante hain ke main un mein Kitabullah ka sab se bada aalim hoon, agarche main un mein sab se behtar shakhs nahi hoon!'\"</li></ul>",
    englishText: "<p>Ibn Mas'ud's direct reception of over seventy Surahs from the Prophet (ﷺ):</p><ul><li><strong>Shaqiq bin Salama reported:</strong> \"`Abdullah bin Mas`ud delivered a sermon declaring: 'By Allah, I learned more than seventy Surahs directly from the blessed mouth of Allah's Messenger (ﷺ). And by Allah, the companions of the Prophet knew well that I am among the most knowledgeable of Allah's Book, though I do not claim to be the best of them!'\"</li></ul>",
    summaryMessage: "Barah-e-raast dahan-e-nabawi se tilawat sunna aur hifz karna Sahaba-e-Kiram ka azeem tareen sharaf tha.",
    summaryMessageEnglish: "Receiving oral recitation directly from the Messenger of Allah was the pinnacle of honor for the Companions."
  },
  // 23
  {
    id: 23,
    chapterId: 8,
    narrator: "Hazrat Alqama (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated 'Alqama (may Allah be pleased with him):",
    urduText: "<p>Shehar-e-Hims mein Hazrat Ibn Mas'ud ki tilawat aur Nabi (ﷺ) ki taraf se tasdeeq ka waqia:</p><ul><li><strong>Hazrat Alqama ne farmaya:</strong> \"Jab hum Shaam ke shehar Hims mein the, toh Hazrat Ibn Mas'ud ne Surah Yusuf tilawat farmayi. Ek shakhs ne un se kaha: 'Yeh soorat is tarah nazil nahi hui.' Ibn Mas'ud ne farmaya: 'Khuda ki qasam! Maine yeh soorat isi tarah Rasoolullah (ﷺ) ke samne padhi thi aur Aap ne farmaya tha: Tumne bilkul theek padha hai!' Phir Ibn Mas'ud ne us shakhs ke munh se sharab ki boo mehsoos ki toh farmaya: 'Kya tu sharab peeta hai aur Kitabullah ko jhutlata hai?' Chunanche unhone usey sharab peene ki hadd lagwayi!\"</li></ul>",
    englishText: "<p>Ibn Mas'ud's verified recitation of Surat Yusuf in Hims and sanctioning a transgressor:</p><ul><li><strong>'Alqama reported:</strong> \"While we were in the Syrian city of Hims, Ibn Mas`ud recited Surat Yusuf. A man protested: 'It was not revealed in this manner.' Ibn Mas`ud replied: 'By Allah, I recited it in this exact manner before Allah's Messenger (ﷺ), and he confirmed: You recited correctly!' Then Ibn Mas`ud smelled the odor of wine from the man's breath and exclaimed: 'Do you drink intoxicants and belie the Book of Allah?' He subsequently administered the prescribed legal penalty upon him.\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ki sunnat aur qira'at ki hifazat ke saath hudood-e-ilahi ka qayam laazmi amr hai.",
    summaryMessageEnglish: "Defending authentic Quranic transmission goes hand-in-hand with upholding moral discipline and divine ordinances."
  },
  // 24
  {
    id: 24,
    chapterId: 8,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (bin Mas`ud) (may Allah be pleased with him):",
    urduText: "<p>Kitabullah ke shaan-e-nuzool aur maqaam-e-nuzool se ba-khabar hone ka azeem daawa:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Qasam hai us Zaat ki jis ke siwa koi sachha mabood nahi! Allah ki kitab mein aisi koi soorat nazil nahi hui magar main jaanta hoon ke woh kahan nazil hui; aur aisi koi aayat nazil nahi hui magar main jaanta hoon ke woh kis ke baare mein nazil hui. Agar mujhe maloom ho ke koi shakhs Kitabullah ka mujh se zyada aalim hai aur wahan tak oont safar karke pohanch sakte hain, toh main us ke paas zaroor safar karke jaunga!\"</li></ul>",
    englishText: "<p>Ibn Mas'ud's profound mastery of revelation contexts and eagerness to pursue knowledge:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) declared:</strong> \"By the One besides Whom there is no deity worthy of worship! There is no Surah revealed in Allah's Book but I know where it descended, and no verse but I know regarding whom it was revealed. Were I to know of anyone more knowledgeable in the Book of Allah reachable by camel journey, I would surely ride out to meet him!\"</li></ul>",
    summaryMessage: "Quran ke ilm, shaan-e-nuzool aur tafseer ko hasil karne ke liye door-daraaz safar karna aslaf ka shiaar raha hai.",
    summaryMessageEnglish: "Undertaking arduous journeys in quest of deeper Quranic exegesis is the exemplary tradition of the pious forebears."
  },
  // 25
  {
    id: 25,
    chapterId: 8,
    narrator: "Hazrat Qatada (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Qatada (may Allah be pleased with him):",
    urduText: "<p>Ahd-e-Risalat mein Ansar ke chaar Huffaz-e-Quran ka zikr:</p><ul><li><strong>Hazrat Qatada ne farmaya:</strong> \"Maine Hazrat Anas bin Malik (رضي الله عنه) se pucha: 'Nabi Kareem (ﷺ) ke zamane mein Quran kisne mukammal jama (hifz) kiya tha?' Unhone farmaya: 'Chaar afrad ne, aur woh sab Ansar mein se the: Ubayy bin Ka'b, Mu'adh bin Jabal, Zaid bin Thabit, aur Abu Zaid!'\"</li></ul>",
    englishText: "<p>Four eminent Ansaris who fully mastered the Quran during the Prophet's lifetime:</p><ul><li><strong>Qatada narrated:</strong> \"I asked Anas bin Malik (may Allah be pleased with him): 'Who collected (memorized) the entire Quran during the lifetime of the Prophet (ﷺ)?' He answered: 'Four individuals, all of whom were from the Ansar: Ubai bin Ka`b, Mu`adh bin Jabal, Zaid bin Thabit, and Abu Zaid!'\"</li></ul>",
    summaryMessage: "Ansar-e-Madinah ne Quran Majeed ke hifz aur jam'a mein be-misaal sabaqat aur sharaf hasil kiya.",
    summaryMessageEnglish: "The Ansar achieved outstanding distinction in committing the entire Holy Quran to memory during the prophetic era."
  },
  // 26
  {
    id: 26,
    chapterId: 8,
    narrator: "Hazrat Anas bin Malik (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    urduText: "<p>Wafaat-e-Nabawi ke waqt chaar makhsoos huffaz ka doosri sanad se bayaan:</p><ul><li><strong>Hazrat Anas (رضي الله عنه) ne farmaya:</strong> \"Jab Nabi Kareem (ﷺ) ka wisaal hua, toh chaar afrad ke siwa kisi ne poora Quran jama nahi kiya tha: Abu Ad-Darda, Mu'adh bin Jabal, Zaid bin Thabit, aur Abu Zaid (رضي الله عنهم). Aur hum Abu Zaid ke waaris bane kyunki unki koi aulad na thi.\"</li></ul>",
    englishText: "<p>An alternative narration of the four master memorizers at the Prophet's passing:</p><ul><li><strong>Anas bin Malik (may Allah be pleased with him) reported:</strong> \"When the Prophet (ﷺ) passed away, none had collected the complete Quran except four: Abu Ad-Darda', Mu`adh bin Jabal, Zaid bin Thabit, and Abu Zaid. We inherited from Abu Zaid as he left no offspring.\"</li></ul>",
    summaryMessage: "Sahaba-e-Kiram ka Quran ke sath wabastagi unki sab se azeem meeras aur iftikhar thi.",
    summaryMessageEnglish: "Mastery over the Quran represented the most elevated legacy cherished among the noble Companions."
  },
  // 27
  {
    id: 27,
    chapterId: 8,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Hazrat Umar Farooq ka Hazrat Ubayy bin Ka'b ki qira'at par tabsera aur nasikh-o-mansookh ki wazahat:</p><ul><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Ubayy bin Ka'b hum mein sab se behtar qari hain, lekin iske bawajood hum unke baaz tilawat kiye hue hisson ko chhod dete hain; kyunki Ubayy kehte hain: 'Maine ise Rasoolullah (ﷺ) ke dahan-e-mubarak se liya hai aur main ise kisi ke kehne par nahi chhodunga!' Jabke Allah Ta'ala farmata hai: <em>'Maa nansakh min aayatin aw nunsiha na'ti bi-khayrim minha aw mithliha' (Hum jab koi aayat mansookh karte hain ya usey bhula dete hain toh us se behtar ya us jaisi doosri le aate hain)</em> (Surah Al-Baqarah: 106)!\"</li></ul>",
    englishText: "<p>`Umar's appraisal of Ubai's recitation alongside the principle of abrogation:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) related:</strong> \"`Umar declared: 'Ubai is the foremost reciter among us, yet we leave aside certain recitations of his; for Ubai states: I received it directly from the lips of Allah's Messenger (ﷺ) and will not relinquish it for anything! Yet Allah proclaimed: <em>Whatever verse We abrogate or cause to be forgotten, We bring forth one better than it or similar to it</em> (Quran 2:106)!'\"</li></ul>",
    summaryMessage: "Quran Majeed mein mansookh-ut-tilawat aayat ko pehchanna aur aakhri daur-e-nabawi par amal karna fiqh ki aala baseerat hai.",
    summaryMessageEnglish: "Recognizing abrogated recitations in light of the Prophet's final review reflects profound juridical insight."
  },
  // 28
  {
    id: 28,
    chapterId: 9,
    narrator: "Hazrat Abu Sa'id bin Al-Mu'alla (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Sa`id bin Al-Mu'alla (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Fatiha ki be-misaal azmat aur Rasoolullah (ﷺ) ka farmaan-e-azeem:</p><ul><li><strong>Hazrat Abu Sa'id ne farmaya:</strong> \"Main namaz padh raha tha ke Rasoolullah (ﷺ) ne mujhe pukara, lekin maine namaz ki wajah se fauran jawab na diya. Baad mein maine arz kiya: 'Ya Rasoolullah! Main namaz padh raha tha.' Aap (ﷺ) ne farmaya: 'Kya Allah ne yeh nahi farmaya: Aye imaan walo! Allah aur Uske Rasool ke pukarne par labbaik kaho?' Phir farmaya: 'Masjid se nikalne se pehle main tumhein Quran ki sab se azeem soorat sikhaunga!' Phir jab Aap bahar tashreef le jaane lage toh maine yaad dilaya. Aap (ﷺ) ne farmaya: 'Woh <em>Al-Hamdu Lillahi Rabbil Aalameen</em> (Surah Al-Fatiha) hai, yahi As-Sab'ul Mathani (baar-baar dohrayi jaane wali 7 aayatein) aur Quran-e-Azeem hai jo mujhe ata kiya gaya hai!'\"</li></ul>",
    englishText: "<p>The supreme status of Surat Al-Fatiha revealed to Abu Sa'id bin Al-Mu'alla:</p><ul><li><strong>Abu Sa`id bin Al-Mu'alla (may Allah be pleased with him) reported:</strong> \"While I was in prayer, Allah's Messenger (ﷺ) called me, but I did not answer immediately. Later I said: 'O Messenger of Allah, I was praying.' He remarked: 'Did not Allah say: O believers, respond to Allah and His Messenger when he calls you?' He then promised: 'Before you leave the mosque, I shall teach you the greatest Surah in the Quran!' As he prepared to depart, I reminded him; he replied: 'It is <em>Al-Hamdu Lillahi Rabbil `Alamin</em> (Surat Al-Fatiha)—the Seven Oft-Repeated Verses and the Grand Quran granted to me!'\"</li></ul>",
    summaryMessage: "Surah Al-Fatiha poore Quran Majeed ka khulasa aur As-Sab'ul Mathani hai jis ke baghair namaz mukammal nahi hoti.",
    summaryMessageEnglish: "Surat Al-Fatiha is the core essence of the entire Quran and the foundation of Islamic prayer."
  },
  // 29
  {
    id: 29,
    chapterId: 9,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Sa`id Al-Khudri (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Fatiha ke zariye bichhoo ke zeher ka dam (Ruqyah) karna aur bhed-bakriyan lena:</p><ul><li><strong>Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) ne farmaya:</strong> \"Hum ek safar mein the ke ek qabeelay ke paas ruke. Ek londi aayi aur boli: 'Hamare sardar ko bichhoo ne kaat liya hai aur hamare mard maujood nahi hain, kya tum mein koi dam karne wala hai?' Ek Sahabi uthe (jinhein hum dam karne wala nahi samajhte the) aur unhone Surah Al-Fatiha padh kar dum kiya toh sardar foran theek ho gaya jaise rassi se khol diya gaya ho! Unhone unhein tees (30) bakriyan aur doodh diya. Humne kaha: 'Rasoolullah (ﷺ) se puche baghair inhein hath na lagao.' Madinah aakar jab Nabi (ﷺ) se zikr kiya toh Aap muskuraye aur farmaya: 'Tumhein kaise pata chala ke Surah Al-Fatiha Ruqyah (shifa ka dam) hai? In bakriyon ko aapas mein taqseem karo aur apne saath mera bhi ek hissa rakho!'\"</li></ul>",
    englishText: "<p>Healing a venomous scorpion sting through Surat Al-Fatiha (Ruqyah) and prophetic validation:</p><ul><li><strong>Abu Sa`id Al-Khudri (may Allah be pleased with him) narrated:</strong> \"On a journey, we halted near an Arab encampment where a maidservant arrived pleading: 'The chieftain has been stung by a scorpion and our men are absent; is there anyone among you who can perform incantation (Ruqyah)?' A companion went forward and recited Surat Al-Fatiha, and the chief was healed instantly as if unfastened from ropes! They rewarded him with thirty sheep and milk. We decided not to touch them until asking the Prophet (ﷺ). When we presented the case, the Prophet smiled and remarked: 'How did you know that Surat Al-Fatiha is a healing Ruqyah? Divide the sheep among yourselves, and assign a share for me as well!'\"</li></ul>",
    summaryMessage: "Surah Al-Fatiha jism aur rooh dono ke liye shifa-e-kaamila hai aur jashn-e-shifa par jaiz mu'awaza lena halal hai.",
    summaryMessageEnglish: "Surat Al-Fatiha possesses potent therapeutic power, serving as divine cure for both physical ailments and spiritual afflictions."
  },
  // 30
  {
    id: 30,
    chapterId: 10,
    narrator: "Hazrat Abu Mas'ud Al-Badri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Mas'ud (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Baqarah ki aakhri do aayaton ki azeem hifazat ka mukhtasar zikr:</p><ul><li><strong>Hazrat Abu Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Jo shakhs raat ke waqt Surah Al-Baqarah ki aakhri do aayatein padh le, woh uske liye tamaam aafaton aur balaon se kifayat karengi (jaisa ke agli hadith mein wazahat aayi hai).\"</li></ul>",
    englishText: "<p>Brief reference to the protective sufficiency of the last two verses of Surat Al-Baqarah:</p><ul><li><strong>Abu Mas'ud (may Allah be pleased with him) reported:</strong> \"Whoever recites the final two verses of Surat Al-Baqarah at night, they will suffice him against all tribulations (as detailed in the subsequent hadith).\"</li></ul>",
    summaryMessage: "Surah Al-Baqarah ki aakhri aayatein raat ke waqt har shar aur aafat se bachao ka mustahkam qila hain.",
    summaryMessageEnglish: "The concluding verses of Surat Al-Baqarah provide comprehensive nighttime protection against every harm."
  },
  // 31
  {
    id: 31,
    chapterId: 10,
    narrator: "Hazrat Abu Mas'ud Al-Badri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Mas'ud (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Baqarah ki aakhri do aayaton ki fazeelat par farmaan-e-nabawi:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jis shakhs ne raat ko Surah Al-Baqarah ki aakhri do aayatein (<em>'Aamanar-Rasoolu bima unzila ilayhi mir-Rabbihee...'</em>) padhein, woh dono aayatein uske liye (har aafat aur shar se bachane ke liye) kaafi ho jayengi!\"</li></ul>",
    englishText: "<p>The Prophet's explicit declaration on the virtues of the concluding verses of Al-Baqarah:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"If anyone recites the last two verses of Surat Al-Baqarah at night, they will be sufficient for him (safeguarding him from every evil)!\"</li></ul>",
    summaryMessage: "Raat ko sone se pehle Surah Baqarah ki aakhri do aayaton ki tilawat bila-shubha har tarah ki aafat se kifayat karti hai.",
    summaryMessageEnglish: "Nightly recitation of the last two verses of Surat Al-Baqarah provides absolute spiritual sufficiency and peace."
  },
  // 32
  {
    id: 32,
    chapterId: 10,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Ramadan ke Sadqah ki hifazat aur Shaitan ka Ayat-ul-Kursi ki fazeelat batana:</p><ul><li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne mujhe Ramadan ke Sadqa-e-Fitr ke anaj ki hifazat par muqarrar kiya. Ek shakhs aaya aur anaj churane laga. Maine usey pakad liya aur kaha: 'Tujhe Rasoolullah (ﷺ) ke paas le jaunga!' Usne mohtaji aur ayaal-daari ka rona roya toh maine reham kha kar chhod diya. Subah Rasoolullah (ﷺ) ne pucha: 'Aye Abu Huraira! Tere qaidi ka kya hua?' Maine arz kiya: 'Usne sakht hajat ka zikr kiya toh maine chhod diya.' Aap (ﷺ) ne farmaya: 'Usne tum se jhoot bola, woh dobara aayega.'\"</li><li><strong>Hazrat Abu Huraira farmate hain:</strong> \"Doosri aur teesri raat bhi woh aaya aur maine pakda. Teesri baar usne kaha: 'Mujhe chhod do, main tumhein aise kalimaat sikhata hoon jin se Allah tumhein faida dega: Jab bistar par sone lago toh <em>Ayat-ul-Kursi</em> (Allahu la ilaha illa huwal hayyul qayyoom) padh liya karo, Allah ki taraf se hamesha ek muhafiz farishta tumhari hifazat karega aur subah tak koi shaitan tumhare qareeb nahi bhatak sakega!' Subah Nabi Kareem (ﷺ) ne farmaya: 'Suno! Usne sach kaha halanke woh bada jhoota hai; aye Abu Huraira! Jaante ho teen raaton se koun tha? Woh Shaitan tha!'\"</li></ul>",
    englishText: "<p>Guarding the Ramadan charity foodstuffs and Satan's revelation of Ayat al-Kursi's virtue:</p><ul><li><strong>Abu Huraira (may Allah be pleased with him) related:</strong> \"Allah's Messenger (ﷺ) assigned me to guard the Ramadan Zakat foodstuffs. An intruder began scooping up handfuls of grain. I seized him and warned: 'I will take you to Allah's Messenger!' He pleaded extreme poverty and family burdens, so I released him out of pity. In the morning, the Prophet (ﷺ) asked: 'O Abu Huraira, what did your captive do last night?' I told him he pleaded destitution. The Prophet remarked: 'He lied to you and he will return.'\"</li><li><strong>Abu Huraira continued:</strong> \"He returned the second and third nights. On the third capture, he pleaded: 'Release me and I will teach you words whereby Allah will benefit you: When you retire to bed, recite <em>Ayat al-Kursi</em> (Quran 2:255); a guardian angel from Allah will remain with you and no devil will approach you until dawn!' In the morning, the Prophet (ﷺ) listened and stated: 'He spoke truth to you though he is an inveterate liar. Do you know who your companion was these past three nights? That was Satan!'\"</li></ul>",
    summaryMessage: "Ayat-ul-Kursi raat ke waqt shaitan aur shar ke khilaf azeem tareen ilahi dhal aur hifazat hai.",
    summaryMessageEnglish: "Ayat al-Kursi serves as an impregnable divine fortress protecting the believer from demonic harm throughout the night."
  },
  // 33
  {
    id: 33,
    chapterId: 11,
    narrator: "Hazrat Al-Bara bin Azib (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Bara' (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Kahf ki tilawat par Sakeena (itminaan-o-sukoon) aur farishton ke nuzool ka waqia:</p><ul><li><strong>Hazrat Bara (رضي الله عنه) ne farmaya:</strong> \"Ek Sahabi (Hazrat Usaid bin Hudair) raat ko Surah Al-Kahf tilawat kar rahe the aur unka ghoda do rassiyon se bandha hua tha. Achanak ek baadal jaisi shai ne unhein dhaanp liya aur woh qareeb se qareeb-tar aane lagi, jiski wajah se ghoda bidakne aur koodne laga. Jab subah hui toh unhone Nabi Kareem (ﷺ) ki khidmat mein yeh waqia arz kiya. Rasoolullah (ﷺ) ne farmaya: 'Yeh Sakeena (farishton ki noorani jama'at) thi jo Quran Majeed ki tilawat ki barkat se nazil ho rahi thi!'\"</li></ul>",
    englishText: "<p>The descent of divine serenity (As-Sakinah) during the recitation of Surat Al-Kahf:</p><ul><li><strong>Al-Bara' (may Allah be pleased with him) reported:</strong> \"A man was reciting Surat Al-Kahf at night with his horse tethered beside him by two ropes. A cloud-like canopy descended and hovered over him, drawing nearer and nearer until his horse began to leap nervously. At daybreak, he informed the Prophet (ﷺ) of the event. Allah's Messenger (ﷺ) stated: 'That was As-Sakinah (divine tranquillity accompanied by angels) that descended on account of the recitation of the Quran!'\"</li></ul>",
    summaryMessage: "Surah Al-Kahf ki tilawat par aasmaan se noor aur farishton ka nuzool hota hai jo rooh ko sukoon bakhshta hai.",
    summaryMessageEnglish: "Recitation of Surat Al-Kahf attracts celestial tranquillity and heavenly angels into the believer's presence."
  },
  // 34
  {
    id: 34,
    chapterId: 12,
    narrator: "Hazrat Aslam (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Aslam (may Allah be pleased with him):",
    urduText: "<p>Safar ke dauran Surah Al-Fath ke nuzool par Nabi Kareem (ﷺ) ki be-inteha khushi ka bayaan:</p><ul><li><strong>Hazrat Aslam ne farmaya:</strong> \"Rasoolullah (ﷺ) ek safar mein raat ke waqt chal rahe the aur Hazrat Umar bin Al-Khattab Aap ke saath the. Hazrat Umar ne kisi cheez ke baare mein sawaal kiya lekin Nabi (ﷺ) ne koi jawab na diya. Unhone phir pucha, Aap ne jawab na diya. Teesri baar pucha, phir bhi jawab na mila. Hazrat Umar ne apne dil mein kaha: 'Aye Umar! Tujh par afsos, tune Rasoolullah (ﷺ) se teen baar asrar kiya aur Aap ne har baar e'raaz farmaya.' Umar kehte hain: 'Maine apna oont aage badha liya aur dara ke mere baare mein koi Quran ki aayat na nazil ho jaye.'\"</li><li><strong>Hazrat Umar farmate hain:</strong> \"Thodi dair baad ek pukaarne wale ne mujhe aawaz di. Main ghabraya hua Nabi (ﷺ) ki khidmat mein haazir hua. Aap (ﷺ) ne nihayat khush hokar farmaya: 'Aaj raat mujh par aisi soorat nazil hui hai jo mere nazdeek dunya aur uski tamaam na'ematon se zyada mehboob hai!' Phir Aap (ﷺ) ne tilawat farmayi: <em>'Inna fatahna laka fathan mubeena' (Beshak humne aapko khuli fatah ata farmayi)</em> (Surah Al-Fath: 1)!\"</li></ul>",
    englishText: "<p>The joyous revelation of Surat Al-Fath to the Prophet (ﷺ) during a nocturnal journey:</p><ul><li><strong>Aslam reported:</strong> \"Allah's Messenger (ﷺ) was traveling by night on an expedition accompanied by `Umar bin Al-Khattab. `Umar asked him a question, but the Prophet did not reply. He repeated it, receiving no answer, and asked a third time in vain. `Umar chided himself: 'May your mother be bereft of you, `Umar! You persisted thrice yet received no answer.' `Umar spurred his camel ahead, fearing a verse had been revealed rebuking him.\"</li><li><strong>`Umar related:</strong> \"Presently, a crier called out for me. Trembling with apprehension, I returned to the Prophet (ﷺ). He beamed with delight and proclaimed: 'Tonight a Surah was revealed to me that is dearer to me than the entire world and all it contains!' He then recited: <em>'Indeed, We have granted you a clear triumph'</em> (Surat Al-Fath, Quran 48:1)!\"</li></ul>",
    summaryMessage: "Surah Al-Fath Nabi Kareem (ﷺ) ke liye dunya aur ma-feeha se behtar aur fatah-e-mubeen ki azeem basharat thi.",
    summaryMessageEnglish: "Surat Al-Fath was dearly treasured by the Prophet (ﷺ), proclaiming divine forgiveness and definitive triumph."
  },
  // 35
  {
    id: 35,
    chapterId: 13,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Said Al-Khudri (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Ikhlas (Qul Huwallahu Ahad) ka suls-ul-Quran (ek tihayi Quran) ke barabar hona:</p><ul><li><strong>Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) ne farmaya:</strong> \"Ek shakhs ne doosre shakhs ko raat ko baar-baar <em>'Qul Huwallahu Ahad'</em> padhte suna aur subah Rasoolullah (ﷺ) ke paas aakar iska zikr kiya, jaise woh usey kam samajh raha ho. Rasoolullah (ﷺ) ne farmaya: 'Qasam hai us Zaat ki jis ke qabza-e-qudrat mein meri jaan hai! Beshak yeh soorat (ajr aur tauheed ke aetibar se) ek tihayi (1/3) Quran ke barabar hai!'\"</li></ul>",
    englishText: "<p>Surat Al-Ikhlas equating to one-third of the Holy Quran in spiritual value:</p><ul><li><strong>Abu Sa'id Al-Khudri (may Allah be pleased with him) narrated:</strong> \"A man heard another reciting <em>'Say: He is Allah, the One'</em> (Surat Al-Ikhlas) repeatedly throughout the night. The next morning, he approached Allah's Messenger (ﷺ) mentioning it as though he deemed it a modest amount. Allah's Messenger (ﷺ) asserted: 'By Him in Whose Hand is my soul! It is indeed equal to one-third of the entire Quran!'\"</li></ul>",
    summaryMessage: "Surah Al-Ikhlas mein tauheed-e-khaalis bayaan hui hai, is liye iska martaba ek tihayi Quran ke barabar hai.",
    summaryMessageEnglish: "Surat Al-Ikhlas encapsulates pure monotheism, elevating its reward to one-third of the entire Quran."
  },
  // 36
  {
    id: 36,
    chapterId: 13,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Said Al-Khudri (may Allah be pleased with him):",
    urduText: "<p>Hazrat Qatada bin Nu'man ka raat bhar Surah Al-Ikhlas padhne par Nabi (ﷺ) ka farmaan:</p><ul><li><strong>Hazrat Abu Sa'id ne farmaya:</strong> \"Mere (akhyafi) bhai Qatada bin An-Nu'man ne raat ko sehar ke waqt sirf <em>'Qul Huwallahu Ahad'</em> padhi aur koi doosri soorat na milayi. Subah jab Nabi Kareem (ﷺ) se iska zikr kiya gaya toh Aap (ﷺ) ne farmaya: 'Qasam hai us Zaat ki jis ke qabze mein meri jaan hai, yeh soorat ek tihayi Quran ke barabar hai!'\"</li></ul>",
    englishText: "<p>Qatada bin Nu'man's nocturnal devotion to Surat Al-Ikhlas ratified by the Prophet (ﷺ):</p><ul><li><strong>Abu Sa'id Al-Khudri reported:</strong> \"My brother Qatada bin An-Nu'man performed voluntary night prayers before dawn reciting solely: <em>'Say: He is Allah, the One'</em> without adding another Surah. When this was mentioned to the Prophet (ﷺ), he reaffirmed: 'By Him in Whose Hand is my soul, it equals one-third of the Qur'an!'\"</li></ul>",
    summaryMessage: "Namaz-e-shab mein Surah Al-Ikhlas ki baar-baar tilawat azeem tauheed aur azeem sawaab ka bais hai.",
    summaryMessageEnglish: "Repeating Surat Al-Ikhlas in nocturnal prayers reflects intense devotion to divine oneness and secures immense reward."
  },
  // 37
  {
    id: 37,
    chapterId: 13,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Sa`id Al-Khudri (may Allah be pleased with him):",
    urduText: "<p>Sahaba ko ek tihayi Quran padhne ki targheeb aur Surah Ikhlas ki fazeelat:</p><ul><li><strong>Hazrat Abu Sa'id ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Sahaba se farmaya: 'Kya tum mein se koi is baat se aajiz hai ke ek raat mein ek tihayi (1/3) Quran padh le?' Sahaba par yeh baat mushkil maloom hui aur unhone arz kiya: 'Ya Rasoolullah! Hum mein se kis mein iski taaqat hai?' Aap (ﷺ) ne farmaya: '<em>Allahu Wahidul Samad</em> (Surah Al-Ikhlas) ek tihayi Quran ke barabar hai!'\"</li></ul>",
    englishText: "<p>Encouraging the companions to attain the reward of one-third of the Quran nightly:</p><ul><li><strong>Abu Sa`id Al-Khudri (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) asked his companions: 'Is any of you incapable of reciting one-third of the Qur'an in a single night?' They found that daunting and asked: 'Who among us possesses the capacity for that, O Messenger of Allah?' He answered: '<em>Allahu Al-Wahid Al-Samad</em> (Surat Al-Ikhlas) is equivalent to one-third of the Quran!'\"</li></ul>",
    summaryMessage: "Har musalman rozana Surah Al-Ikhlas padh kar ba-aasaani ek tihayi Quran ka sawaab kama sakta hai.",
    summaryMessageEnglish: "Every believer can easily acquire the spiritual virtue of a third of the Quran through reciting Surat Al-Ikhlas."
  },
  // 38
  {
    id: 38,
    chapterId: 14,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Beemari ke waqt Mu'awwidhat (Surah Falaq aur Surah Nas) padh kar dam karne ki nabawi sunnat:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rasoolullah (ﷺ) jab bhi beemar hote toh Mu'awwidhat (Surah Al-Falaq aur Surah An-Nas) padh kar apne jism-e-aqdas par phoonkte the. Phir jab Aap ki beemari sakht ho gayi (marad-ul-wafaat mein), toh main khud yeh sooratein padh kar Aap ke haathon par phoonkti aur Aap hi ke dast-e-mubarak ko Aap ke jism par phenti theen kyunki Aap ke haathon mein meri nisbat kahin zyada barkat thi!\"</li></ul>",
    englishText: "<p>The prophetic sunnah of blowing over the body with the Mu'awwidhat during illness:</p><ul><li><strong>`Aisha (may Allah be pleased with her) narrated:</strong> \"Whenever Allah's Messenger (ﷺ) felt unwell, he would recite the Mu'awwidhat (Surat Al-Falaq and Surat An-Nas) and blow over his body. When his illness intensified in his final sickness, I used to recite them and blow upon his hands, wiping them over his body to seek the blessings of his own hands!\"</li></ul>",
    summaryMessage: "Mu'awwidhat padh kar jism par dam karna har marz aur taqleef ke liye be-misaal shifa hai.",
    summaryMessageEnglish: "Reciting the protective chapters and blowing upon oneself serves as a divine remedy against sickness and affliction."
  },
  // 39
  {
    id: 39,
    chapterId: 14,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated 'Aisha (may Allah be pleased with her):",
    urduText: "<p>Bistar par sone se qabal teen qul padh kar pooray jism par haath pherne ka mamool:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) har raat jab bistar par tashreef le jaate, toh apni dono hatheliyon ko milate, phir un par phoonk maarte aur <em>Qul Huwallahu Ahad, Qul A'oodhu bi-Rabbil Falaq, aur Qul A'oodhu bi-Rabbin Naas</em> padhte. Phir jahan tak mumkin hota apne dono haathon ko apne jism par pherte; sar, chehre aur jism ke samne wale hisse se shuru karte. Aap (ﷺ) yeh amal teen (3) martaba dohraya karte the!\"</li></ul>",
    englishText: "<p>The nightly bedtime practice of cupping hands and reciting the three Quls:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Every night when retiring to bed, the Prophet (ﷺ) would cup his hands together, blow into them, and recite Surat Al-Ikhlas, Surat Al-Falaq, and Surat An-Nas. He would then wipe his hands over as much of his body as he could reach, starting with his head, face, and front torso, repeating this three times!\"</li></ul>",
    summaryMessage: "Raat ko teen qul padh kar jism par pherna shaitan aur har burai se hifazat ka masnoon nuskha hai.",
    summaryMessageEnglish: "Reciting the three final chapters of the Quran before sleeping establishes an impregnable nightly barrier against harm."
  },
  // 40
  {
    id: 40,
    chapterId: 15,
    narrator: "Hazrat Usaid bin Hudair (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Usaid bin Hudair (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Baqarah ki tilawat par aasmaan se roshniyon aur farishton ke saayeban ka nuzool:</p><ul><li><strong>Hazrat Usaid bin Hudair (رضي الله عنه) ne farmaya:</strong> \"Maine raat ko Surah Al-Baqarah padhni shuru ki aur mera ghoda paas hi bandha hua tha. Achanak ghoda bidakne laga. Maine qira'at roki toh ghoda shaant ho gaya. Phir maine padha toh ghoda dobara bidka. Phir teesri baar padha toh ghoda phir koodne laga. Mera beta Yahya qareeb hi so raha tha, mujhe darr laga ke ghoda usey kuchal na de. Maine aasmaan ki taraf sar uthaya toh dekha ke ek saayeban jaisi roshni hai jismein chiraag jal rahe hain! Subah maine Nabi (ﷺ) se zikr kiya. Aap (ﷺ) ne farmaya: 'Aye Ibn Hudair! Tumhein padhte rehna chahiye tha!' Phir Aap (ﷺ) ne farmaya: 'Jaante ho woh kya tha? Woh farishte the jo tumhari qira'at sunne qareeb aa gaye the; agar tum subah tak padhte rehte toh log apni aankhon se unhein dekh lete aur woh un se posheeda na hote!'\"</li></ul>",
    englishText: "<p>The descent of angels like illuminated lanterns during the recitation of Surat Al-Baqarah:</p><ul><li><strong>Usaid bin Hudair (may Allah be pleased with him) related:</strong> \"While reciting Surat Al-Baqarah at night with my horse tethered nearby, the horse suddenly began jumping wildly. I paused, and the horse calmed down. I resumed reciting, and the horse startled again. My young son Yahya was sleeping nearby and I feared he might be trampled. I looked up to heaven and saw a cloud-like canopy aglow with lamp-like lights rising until it vanished! At dawn, I informed the Prophet (ﷺ). He said: 'You should have kept reciting, O Ibn Hudair! Do you know what that was? Those were angels drawn near by your recitation; had you continued till dawn, people would have gazed upon them openly without concealment!'\"</li></ul>",
    summaryMessage: "Surah Al-Baqarah ki khushoo ke saath tilawat aasmaan ke farishton ko zameen par kheenchnay ka bais banti hai.",
    summaryMessageEnglish: "Heartfelt recitation of Surat Al-Baqarah attracts celestial angels descending in radiant illumination."
  },
  // 41
  {
    id: 41,
    chapterId: 16,
    narrator: "Hazrat Abdul Aziz bin Rufai' (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdul `Aziz bin Rufai' (may Allah be pleased with him):",
    urduText: "<p>Nabi Kareem (ﷺ) ka Quran Majeed ke siwa koi makhfi tahrir na chhodne ki wazahat:</p><ul><li><strong>Hazrat Abdul Aziz ne farmaya:</strong> \"Main aur Shaddad bin Ma'qil Hazrat Abdullah bin Abbas (رضي الله عنهما) ke paas gaye. Shaddad ne pucha: 'Kya Nabi Kareem (ﷺ) ne (Quran ke alawa) koi makhfi tehreer ya wasiyat chhodi?' Ibn Abbas ne farmaya: 'Aap (ﷺ) ne Mushaf ke do gilaafon ke darmiyan jo Quran hai uske siwa kuch nahi chhoda!' Phir hum Hazrat Muhammad bin Al-Hanafiyyah (Hazrat Ali ke bete) ke paas gaye aur un se yahi sawaal pucha, unhone bhi farmaya: 'Aap (ﷺ) ne Kitabullah (Quran) ke siwa kuch nahi chhoda!'\"</li></ul>",
    englishText: "<p>Clarifying that the Prophet (ﷺ) left no esoteric scripture other than the Quran:</p><ul><li><strong>`Abdul `Aziz bin Rufai' reported:</strong> \"Shaddad bin Ma'qil and I entered upon Ibn `Abbas. Shaddad asked: 'Did the Prophet (ﷺ) leave behind anything (esoteric or secretive besides the Quran)?' Ibn `Abbas answered: 'He left nothing except what is contained between the two covers of the Mushaf!' We subsequently visited Muhammad bin Al-Hanafiyyah (son of `Ali) and asked the same; he likewise affirmed: 'He left nothing except what is between the two covers of the Quran!'\"</li></ul>",
    summaryMessage: "Islam ka deen aur quran bilkul khula, wazeh aur aashkara hai; ismein koi chhipa hua ya makhfi falsafa nahi hai.",
    summaryMessageEnglish: "Islam and the Quran are completely open and transparent, without concealed esoteric secrets."
  },
  // 42
  {
    id: 42,
    chapterId: 17,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Musa Al-Ash`ari (may Allah be pleased with him):",
    urduText: "<p>Quran padhne wale aur na padhne wale momin wa munafiq ki chaar misalein:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Us momin ki misal jo Quran padhta hai 'Utrujjah' (turanj/chakotra) jaisi hai jiski khushboo bhi lazeez hai aur zaiqa bhi meetha hai. Aur us momin ki misal jo Quran nahi padhta 'Khajoor' jaisi hai jismein khushboo toh nahi hoti lekin zaiqa meetha hota hai. Aur us munafiq ki misal jo Quran padhta hai 'Rayhana' (khushboodar phool) jaisi hai jiski khushboo toh umdah hai lekin zaiqa kadwa hai. Aur us munafiq ki misal jo Quran nahi padhta 'Hanzal' (indrayan/tumma) jaisi hai jismein koi khushboo nahi hoti aur zaiqa bhi nihayat kadwa hota hai!\"</li></ul>",
    englishText: "<p>The four parables of the believer and hypocrite regarding Quranic recitation:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"The parable of the believer who recites the Quran is that of a citron (Utrujjah)—its fragrance is sweet and its taste is delicious. The parable of the believer who does not recite the Quran is that of a date—it has no fragrance, yet its taste is sweet. The parable of the hypocrite who recites the Quran is that of basil—its scent is pleasant, but its taste is bitter. And the parable of the hypocrite who does not recite the Quran is like the colocynth—it has no fragrance, and its taste is foul and bitter!\"</li></ul>",
    summaryMessage: "Quran Majeed ki tilawat momin ke zahir aur batin dono ko noor aur khushboo se ma'moor kar deti hai.",
    summaryMessageEnglish: "Recitation of the Quran adorns the believer's inward faith and outward conduct with fragrance and spiritual grace."
  },
  // 43
  {
    id: 43,
    chapterId: 17,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Pichli ummaton ke muqable mein Ummat-e-Muhammadiyya ki azeem fazeelat aur dohra ajar:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Tumhari umr guzishta ummaton ke muqable mein aisi hai jaise Asr se maghrib tak ka waqt! Tumhari aur Yahood-o-Nasara ki misal aisi hai jaise kisi shakhs ne mazdooron ko kaam par lagaya aur kaha: 'Subah se dopahar tak koun ek Qeerat par kaam karega?' Toh Yahood ne kiya. Phir kaha: 'Dopahar se Asr tak koun ek Qeerat par kaam karega?' Toh Isaiyon ne kiya. Phir tumhein Asr se maghrib tak lagaya gaya aur tumhein do-do (2) Qeerat diye gaye! Unhone aetiraz kiya: 'Humne zyada mehnat ki aur ujrat kam paayi!' Allah Ta'ala ne farmaya: 'Kya maine tumhare haq mein koi kami ki?' Unhone kaha: 'Nahi.' Allah ne farmaya: 'Yeh mera fazl hai, main jise chahun ata farmaun!'\"</li></ul>",
    englishText: "<p>The parable of Muslim remuneration compared to previous nations:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Your lifespan relative to past nations is like the span between the `Asr prayer and sunset. Your example and that of the Jews and Christians is like a master who hired laborers: 'Who will work from morning until midday for one Qirat?' The Jews worked. He asked: 'Who will work from noon until `Asr for one Qirat?' The Christians worked. Then you worked from `Asr until sunset and received two Qirats each! They objected: 'We labored more yet received less wage!' Allah responded: 'Have I wronged you in your due?' They replied: 'No.' Allah proclaimed: 'That is My bounty; I bestow it upon whomever I will!'\"</li></ul>",
    summaryMessage: "Quran Majeed par amal karne ki barkat se Ummat-e-Muhammadiyya ko mukhtasar waqt mein dohra ajr naseeb hota hai.",
    summaryMessageEnglish: "Through adherence to the Quran, the Muslim Ummah earns double reward despite shorter temporal lifespan."
  },
  // 44
  {
    id: 44,
    chapterId: 18,
    narrator: "Hazrat Talha bin Musarrif (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Talha (may Allah be pleased with him):",
    urduText: "<p>Nabi Kareem (ﷺ) ka Kitabullah ki wasiyat farmane ka bayaan:</p><ul><li><strong>Hazrat Talha ne farmaya:</strong> \"Maine Hazrat Abdullah bin Abi Awfa (رضي الله عنه) se pucha: 'Kya Nabi Kareem (ﷺ) ne koi wasiyat farmayi thi?' Unhone farmaya: 'Nahi.' Maine pucha: 'Toh logon par wasiyat karna kaise farz kiya gaya?' Unhone farmaya: 'Aap (ﷺ) ne Kitabullah (Quran Majeed) ko mazbooti se thaamne ki wasiyat farmayi thi!'\"</li></ul>",
    englishText: "<p>The Prophet's primary testament urging adherence to the Book of Allah:</p><ul><li><strong>Talha reported:</strong> \"I asked `Abdullah bin Abi `Awfa (may Allah be pleased with him): 'Did the Prophet (ﷺ) make a specific will (bequeathing wealth or designating a successor)?' He replied: 'No.' I asked: 'How then was making a will enjoined upon people?' He replied: 'He bequeathed the testament urging adherence to the Book of Allah (the Holy Quran)!'\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ki sab se azeem aur daaimi wasiyat Quran Majeed ko thaamna aur us par amal paira rehna hai.",
    summaryMessageEnglish: "The ultimate prophetic testament bequeathed to the entire Ummah is unyielding commitment to the Holy Quran."
  },
  // 45
  {
    id: 45,
    chapterId: 19,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Khush-ilhaani aur khoobsurat aawaz se Quran padhne wale par Allah ki khusoosi tawajjoh:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Allah Ta'ala kisi cheez ko itni tawajjoh aur rehmat se nahi sunta jitni tawajjoh se woh kisi nabi ko us waqt sunta hai jab woh achhi aur khush-aawaz ke saath Quran Majeed ko taran-num se padhta hai!\"</li></ul>",
    englishText: "<p>Allah's sublime attention to a prophet reciting the Quran melodiously:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"Allah does not listen to anything as attentively as He listens to a prophet reciting the Qur'an melodiously in a pleasant, resonant tone!\"</li></ul>",
    summaryMessage: "Quran-e-Kareem ko khoobsurat aawaz aur taran-num se padhna bargah-e-ilahi mein be-inteha pasandeeda hai.",
    summaryMessageEnglish: "Reciting the Holy Quran in a graceful, melodious voice attracts divine pleasure and merciful attention."
  }
];

// Write out to scripts/b66-data-part1.mjs
const fileContent = `// Book 66 Part 1 Data (Hadiths 1-45)
export const b66Part1Hadiths = ${JSON.stringify(part1Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b66-data-part1.mjs', fileContent, 'utf8');
console.log('Successfully written b66-data-part1.mjs with', part1Hadiths.length, 'hadiths');

