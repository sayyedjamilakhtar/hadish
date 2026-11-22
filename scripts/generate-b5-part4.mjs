import fs from 'fs';

const p4Definitions = [
  {
    id: 181,
    narrator: "Riwayat hai: Warrad (Mughirah ibn Shu'ba ke katib) se:",
    narratorEnglish: "Narrated by Warrad (the scribe of Al-Mughirah ibn Shu'ba):",
    hinglishBullets: [
      { label: "Khat Ki Ravangi", text: "Sayyidina Mu'awiyah ne Al-Mughirah ko tehreer kiya ke mujhe Nabi (ﷺ) se suni hui koi dua likh bhejo; Mughirah ne yeh mashhoor dua likhwayi: 'La ilaha illallah... Allahumma la mani'a lima a'tayta wala mu'tiya lima mana'ta'." }
    ],
    englishBullets: [
      { label: "Dispatching the Written Counsel", text: "Caliph Mu'awiyah requested Al-Mughirah to write him an authentic supplication heard directly from the Prophet (ﷺ); Mughirah transcribed the celebrated declaration: 'None has the right to be worshipped except Allah... O Allah, none can withhold what You give, and none can grant what You withhold'." }
    ],
    summaryHinglish: "Namaz ke foran baad Allah ki tauheed aur uski qudrat-e-kamilah ka iqrar karna dil ko shirk se paak karta hai.",
    summaryEnglish: "Declaring Allah's absolute power and sovereignty after prayer purges the heart of polytheistic dependencies."
  },
  {
    id: 182,
    narrator: "Riwayat hai: Warrad ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Warrad:",
    hinglishBullets: [
      { label: "Dholat Aur Rutbe Ki Be-Haqeeqati", text: "Dua mein yeh azeem jumla shamil hai: 'Wala yanfa'u dhal-jaddi minkal-jadd' (kisi daulatmand ya ba-asar shakhs ko uski daulat aur rutba Tere azaab ke muqable faida nahi de sakte)." }
    ],
    englishBullets: [
      { label: "Futility of Wordly Wealth", text: "The supplication emphasizes: 'No fortune or worldly prestige can benefit the affluent against Your supreme judgment'." }
    ],
    summaryHinglish: "Allah ke darbar mein sirf taqwa aur a'amal-e-saliha kaam aate hain, dunya ki daulat o shohrat wahan be-kaar hai.",
    summaryEnglish: "In the Divine presence, only piety and righteous deeds avail; worldly status confers no advantage."
  },
  {
    id: 183,
    narrator: "Riwayat hai: Abu Az-Zubair se, unhone Sayyidina Abdullah ibn az-Zubair (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Az-Zubair, via Sayyidina Abdullah ibn az-Zubair (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Salam Ke Baad Ka Tahlil", text: "Sayyidina Abdullah ibn az-Zubair har namaz ke aakhir mein salam pherne ke baad buland aawaz se kehte the: 'La ilaha illallahu wahdahu la shareeka lahu, lahul-mulku wa lahul-hamdu wa Huwa ala kulli shay'in Qadeer. La hawla wala quwwata illa billah, la ilaha illallahu wala na'budu illa iyyah, lahun-ni'matu wa lahul-fadlu wa lahuth-thana'ul-hasan, la ilaha illallahu mukhliseena lahud-deena walaw karihal-kafiroon.'" },
      { label: "Nabi (ﷺ) Ka Mamool", text: "Ibn az-Zubair farmate the: 'Rasoolullah (ﷺ) har farz namaz ke baad isi tarah tahlil (La ilaha illallah) padha karte the.'" }
    ],
    englishBullets: [
      { label: "Tahlil Following Taslim", text: "Abdullah ibn az-Zubair proclaimed audibly after concluding every prayer: 'None has the right to be worshipped except Allah alone, without partner; to Him belongs sovereignty and praise, and He has power over all things. There is no power or might except with Allah; we worship none but Him. From Him emanates all blessing, grace, and exquisite praise. None has the right to be worshipped except Allah, sincere in devotion to Him alone even though the disbelievers despise it'." },
      { label: "Prophetic Precedent", text: "Ibn az-Zubair testified: 'The Messenger of Allah (ﷺ) consistently uttered this vibrant tahlil after every obligatory prayer'." }
    ],
    summaryHinglish: "Yeh azeem tahlil imaan ki rooh ko taaza karti hai aur har qisam ke kufr o nifaq ke muqable ikhlas ka elaan hai.",
    summaryEnglish: "This magnificent tahlil revitalizes faith, declaring pure monotheistic devotion against all worldly skepticism."
  },
  {
    id: 184,
    narrator: "Riwayat hai: Abu Az-Zubair se, Abdullah ibn az-Zubair (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Abu Az-Zubair, via Abdullah ibn az-Zubair (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Masnoon Kalimat Ki Tasdeeq", text: "Is sanad mein bhi namaz ke foran baad in azeem tauheedi kalimat ki tilawat ka zikr marwi hai." }
    ],
    englishBullets: [
      { label: "Corroboration of the Tahlil", text: "Reaffirms the post-prayer recitation of these momentous monotheistic declarations through authentic transmitters." }
    ],
    summaryHinglish: "Namaz ke baad ba-aawaz-e-buland zikr karna sahaba ke darmiyan ma'roof aur mashhoor tareeqa tha.",
    summaryEnglish: "Reciting these words with clarity following the conclusion of prayer was an established practice among the Companions."
  },
  {
    id: 185,
    narrator: "Riwayat hai: Abu Az-Zubair ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Abu Az-Zubair:",
    hinglishBullets: [
      { label: "Lahun-Ni'matu Ka Mafhoom", text: "Aapne farmaya ke saari nematein aur tamaam fazilat sirf Allah hi ke dast-e-qudrat mein hain." }
    ],
    englishBullets: [
      { label: "Acknowledging Divine Grace", text: "Emphasizes that every blessing, bounty, and gracious gift originates solely from Allah's boundless mercy." }
    ],
    summaryHinglish: "Nematon ka ahtraaf aur shukr-guzari Allah ki mazeed rehmaton ko kheenchti hai.",
    summaryEnglish: "Acknowledging divine benevolence with heartfelt gratitude invites renewed blessings from the Almighty."
  },
  {
    id: 186,
    narrator: "Riwayat hai: Abu Az-Zubair al-Makki ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Abu Az-Zubair al-Makki:",
    hinglishBullets: [
      { label: "Ikhlas Ka Saboot", text: "'Mukhliseena lahud-deen' keh kar banda apne qalb ko shirk aur riya se azaad karta hai." }
    ],
    englishBullets: [
      { label: "Proclaiming Sincerity", text: "Uttering 'sincere in devotion to Him' purifies the worshipper's intention from all forms of ostentation." }
    ],
    summaryHinglish: "Ikhlas-e-niyyat ibadat ki qabooliyat ka sab se ahem sotoon hai.",
    summaryEnglish: "Purity of intention (Ikhlas) constitutes the indispensable foundation for the divine acceptance of deeds."
  },
  {
    id: 187,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghareeb Muhajireen Ka Shikwa", text: "Ghareeb muhajir sahaba Rasoolullah (ﷺ) ke paas hazir hue aur arz kiya: 'Ameer aur daulatmand log buland darjaat aur daimi nematein le gaye; woh hamari tarah namaz padhte hain aur hamari tarah roze rakhte hain, magar unke paas zayed maal hai jis se woh hajj, umrah, jihad karte hain aur sadqa dete hain!'" },
      { label: "Nabi (ﷺ) Ka Rohani Nuskha", text: "Aapne farmaya: 'Kya main tumhein aisi cheez na sikhaoon jise apnane se tum un logon ke barabar pahunch jao jo tum se aage nikal gaye, aur koi tum se aage na badh sake siwaye uske jo waisa hi kare jaisa tumne kiya?'" },
      { label: "Tasbih-e-Fatimi Ka Hukm", text: "'Har farz namaz ke baad 33 martaba SubhanAllah, 33 martaba Alhamdulillah, aur 33 martaba Allahu Akbar padha karo.' Phir ghareebon ne wapas aakar kaha: Ameeron ne bhi yeh sun liya aur woh bhi padhne lage! Aapne farmaya: 'Dhalika fadlullahi yu'teehi man yasha' (Yeh Allah ka fazl hai, jise chahta hai ata farmata hai).'" }
    ],
    englishBullets: [
      { label: "Plea of the Destitute Emigrants", text: "The impoverished emigrants appealed to the Prophet (ﷺ): 'The wealthy have outpaced us to elevated ranks and everlasting bliss; they pray as we pray and fast as we fast, but they possess surplus wealth to perform Hajj, Umrah, Jihad, and give charity!'" },
      { label: "The Divine Spiritual Formula", text: "He asked: 'Shall I not teach you an action by which you may catch up to those who surpassed you, and none shall outstrip you save one who performs the like?'" },
      { label: "Tasbih After Every Prayer", text: "'Glorify Allah 33 times (SubhanAllah), praise Him 33 times (Alhamdulillah), and declare His greatness 33 times (Allahu Akbar) following every obligatory prayer'. When they returned noting that the rich had adopted the dhikr too, he remarked: 'That is the favor of Allah which He bestows upon whomsoever He wills'." }
    ],
    summaryHinglish: "Zikr-e-Ilahi ki azeem daulat ghanion ke sadqaat ke ajar ke barabar hai; maal na hone par zikr insaan ko aala darjaat ata karta hai.",
    summaryEnglish: "Devout remembrance elevates the poor to match the charitable spending of the wealthy, proving that spiritual devotion transcends material wealth."
  },
  {
    id: 188,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tasbih Ki Tadad Ka Bayan", text: "Is riwayat mein 33 martaba SubhanAllah, 33 martaba Alhamdulillah aur 34 martaba Allahu Akbar ya 100 ka adad pura karne ka zikr hai." }
    ],
    englishBullets: [
      { label: "Count of the Remembrance", text: "Details reciting SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 33 times, concluding with the supreme tahlil to complete one hundred." }
    ],
    summaryHinglish: "Har namaz ke baad ungliyon par tasbih ginna sunnat-e-nabawi ka azeem baais-e-barkat amal hai.",
    summaryEnglish: "Counting praises upon one's fingers following obligatory prayer carries immense prophetic virtue and blessing."
  },
  {
    id: 189,
    narrator: "Riwayat hai: Sayyidina Ka'b ibn Ujrah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ka'b ibn Ujrah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mu'aqqibaat (Namaz Ke Baad Ke Azkaar)", text: "Rasoolullah (ﷺ) ne farmaya: 'Kuch kalmaat aise hain jinhein har farz namaz ke baad padhne wala kabhi na-kaam ya mayoos nahi hota:'" },
      { label: "Tees Aur Chaar Ki Tadad", text: "33 martaba SubhanAllah, 33 martaba Alhamdulillah, aur 34 martaba Allahu Akbar (kull 100 kalmaat)." }
    ],
    englishBullets: [
      { label: "The Invincible Concluding Phrases (Mu'aqqibat)", text: "The Messenger of Allah (ﷺ) declared: 'There are concluding words whose reciter shall never be disappointed or deprived of reward:'" },
      { label: "Count Reaching One Hundred", text: "Thirty-three glorifications (SubhanAllah), thirty-three praises (Alhamdulillah), and thirty-four takbirs (Allahu Akbar) following each obligatory prayer." }
    ],
    summaryHinglish: "Yeh kalmaat insaan ko dunya o aakhirat ki mayoosi aur nuqsan se bachate hain aur a'amaal ke tarazu ko bhaari karte hain.",
    summaryEnglish: "These blessed invocations protect the believer against deprivation, tipping the scales of righteousness heavily on the Last Day."
  },
  {
    id: 190,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Takbir Aur Qira'at Ke Darmiyan Ka Sannata", text: "Maine arz kiya: Ya Rasoolullah! Mere maa baap aap par fida hon, Takbir-e-Tehrima aur Qira'at (Surah Fatiha) ke darmiyan jo aap khamosh rehte hain, us waqt aap kya padhte hain?" },
      { label: "Dua-e-Istiftah Ke Masnoon Alfaaz", text: "Aapne farmaya: 'Main kehta hoon: Allahumma ba'id bayni wa bayna khatayaya kama ba'adta baynal-mashriqi wal-maghrib. Allahumma naqqini min khatayaya kama yunaqqa ath-thawbul-abyadu minad-danas. Allahumma-ghsilni min khatayaya bith-thalji wal-ma'i wal-barad.'" },
      { label: "Dua Ka Mafhoom", text: "'Aye Allah! Mere aur mere gunahon ke darmiyan itna faasla kar de jitna mashriq aur maghrib ke darmiyan hai. Aye Allah! Mujhe gunahon se aise paak saaf kar de jaise safed kapda mail se paak kiya jata hai. Aye Allah! Mere gunahon ko barf, paani aur oley se dho daal.'" }
    ],
    englishBullets: [
      { label: "Inquiring on the Opening Silence", text: "I pleaded: 'O Messenger of Allah, may my parents be ransomed for you! In the pause between the opening Takbir and your recitation, what do you whisper?'" },
      { label: "The Opening Supplication (Dua Istiftah)", text: "He answered: 'I recite: O Allah, distance me from my sins as You have distanced the East from the West. O Allah, cleanse me of my sins as a white garment is cleansed of filth. O Allah, wash away my sins with snow, water, and hail'." }
    ],
    summaryHinglish: "Namaz ki shuruat mein yeh dua padhna qalb ko gunahon ke mail se paak karta hai aur namaz mein roohani roshni peda karta hai.",
    summaryEnglish: "Reciting this profound opening prayer purges the conscience of transgression, ushering the worshipper into pristine communion."
  },
  {
    id: 191,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Doosri Rakat Mein Khamoshi Nahi", text: "Aap jab doosri rakat ke liye khade hote to khamosh baithe bina seedhe 'Alhamdu lillahi Rabbil Aalameen' se qira'at shuru farmate the (yaani Dua-e-Istiftah sirf pehli rakat mein hoti hai)." }
    ],
    englishBullets: [
      { label: "No Opening Pause in the Second Unit", text: "When the Prophet (ﷺ) arose for the second rak'ah, he commenced recitation directly with 'Alhamdu lillahi Rabbil Aalameen' without any initial silence, establishing that Dua Istiftah belongs solely to the first rak'ah." }
    ],
    summaryHinglish: "Dua-e-Istiftah sirf namaz ki pehli rakat ke shuru mein padhi jaati hai; doosri rakat seedhe qira'at se shuru hoti hai.",
    summaryEnglish: "The opening supplication is designated exclusively for the initial unit; subsequent units commence directly with Surah Al-Fatiha."
  },
  {
    id: 192,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "100 Par Maghfirat Ka Ailaan", text: "Rasoolullah (ﷺ) ne farmaya: 'Jis shakhs ne har namaz ke baad 33 baar SubhanAllah, 33 baar Alhamdulillah, aur 33 baar Allahu Akbar kaha—yeh 99 hue—aur sauvaan adad pura karne ke liye kaha: La ilaha illallahu wahdahu la shareeka lah... uske tamaam gunah maaf kar diye jaate hain khwah samandar ke jhag ke barabar hi kyun na hon.'" }
    ],
    englishBullets: [
      { label: "Pardon Sins Even Like the Foam of the Sea", text: "The Messenger of Allah (ﷺ) proclaimed: 'Whoever glorifies Allah 33 times, praises Allah 33 times, and magnifies Allah 33 times after every prayer—making 99—and completes the hundred with: None has the right to be worshipped except Allah alone... his sins shall be forgiven even if they were as vast as the foam of the ocean'." }
    ],
    summaryHinglish: "Har farz namaz ke baad yeh tasbeehat padhna sagheera gunahon ki mukammal bakhshish ka azeem zariya hai.",
    summaryEnglish: "Fulfilling this hundredfold remembrance after every obligatory prayer expiates minor sins even if they match the oceanic foam."
  },
  {
    id: 193,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fazilat Ki Tasdeeq", text: "Is riwayat mein bhi samandar ke jhag ke barabar gunah maaf hone ki azeem basharat ka zikr marwi hai." }
    ],
    englishBullets: [
      { label: "Confirmation of Expansive Grace", text: "Reaffirms the boundless divine pardon granted to those who steadfastly recite the hundredfold post-prayer tasbih." }
    ],
    summaryHinglish: "Allah ki rehmat behisaab hai, thodi si masnoon mashaqqat se banda azeem darjaat haasil kar sakta hai.",
    summaryEnglish: "Allah's mercy is boundless; a brief investment in authentic remembrance yields monumental spiritual dividends."
  },
  {
    id: 194,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Iqamat Par Daudne Ki Mumani'at", text: "Maine Rasoolullah (ﷺ) ko farmate suna: 'Jab namaz ki iqamat keh di jaye to namaz ki taraf daudte hue mat aao, balki poore sukoon aur waqar ke sath chalkar aao.'" },
      { label: "Suno Aur Poora Karo", text: "'Namaz ka jo hissa tumhe (imam ke sath) mil jaye use padh lo, aur jo hissa tumhara chhoot jaye use (imam ke salam ke baad) poora karo.'" }
    ],
    englishBullets: [
      { label: "Prohibition of Running for Prayer", text: "I heard the Messenger of Allah (ﷺ) say: 'When the iqamah is called, do not approach the prayer running; rather, come walking with calmness and dignity'." },
      { label: "Catch What You Can and Complete the Rest", text: "'Whatever portion of the prayer you catch with the Imam, pray it, and whatever you missed, complete it peacefully after he concludes'." }
    ],
    summaryHinglish: "Namaz ke liye daud kar aana makrooh hai kyunki is se saans phoolti hai aur khushoo mutaasir hota hai; waqar se aana sunnat hai.",
    summaryEnglish: "Rushing or running for prayer compromises breath control and sacred composure; approaching with serene dignity is the sunnah."
  },
  {
    id: 195,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Waqar Aur Sakeenah", text: "Nabi (ﷺ) ne farmaya: 'Tum par sakeenah (itminan) laazim hai; jab tum namaz ki taraf chalte ho to tum goya namaz hi mein hote ho.'" }
    ],
    englishBullets: [
      { label: "Tranquillity Enjoined", text: "The Prophet (ﷺ) emphasized: 'Upon you is calmness; for indeed when any of you walks toward prayer, he is already considered to be in prayer'." }
    ],
    summaryHinglish: "Masjid ki taraf chalkar jane wala har qadam namaz ka hissa shumar hota hai, is liye chalne mein bhi ibadat ka adab hona chahiye.",
    summaryEnglish: "Every step taken toward the mosque shares in the reward of prayer itself, demanding sacred composure in walking."
  },
  {
    id: 196,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Chhooti Hui Rakat Ka Hukm", text: "Aapne farmaya: 'Fa atimmoo' (use mukammal karo); baaz riwayat mein 'Faqdoo' ka lafz bhi 'poora karne' ke ma'ani mein aaya hai." }
    ],
    englishBullets: [
      { label: "Completing the Missed Portions", text: "Instructs worshippers to serenely stand and complete the missing units without panic or disturbance." }
    ],
    summaryHinglish: "Masbooq (jiske peechay ki rakatein chhoot gayeen hon) imam ke salam ke baad khada ho kar apni namaz mukammal kare.",
    summaryEnglish: "A latecomer peacefully arises upon the Imam's final salutation to complete his missing units in orderly fashion."
  },
  {
    id: 197,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hafte Hue Shakhs Ka Zikr", text: "Ek shakhs haanpta hua daud kar aaya aur saff mein daakhil ho kar kehne laga: 'Alhamdu lillahi hamdan katheeran tayyiban mubarakan feeh' (Tamaam ta'reef Allah ke liye hai, bohat zyada, paakiza aur ba-barkat ta'reef)." },
      { label: "30 Se Zyada Farishton Ki Sabqat", text: "Namaz ke baad Nabi (ﷺ) ne poocha: 'Yeh kalmaat kisne kahe the?' Us shakhs ne arz kiya: Maine kahe the ya Rasoolullah! Aapne farmaya: 'Maine 30 se zyada farishton ko dekha jo jald-baazi kar rahe the ke un mein se kaun pehle is kalmay ko likhe!'" }
    ],
    englishBullets: [
      { label: "The Panting Worshipper's Praise", text: "A man arrived panting and entered the row gasping: 'All praise is for Allah, abundant, pure, and blessed praise'." },
      { label: "Over Thirty Angels Competing", text: "Upon completing the prayer, the Prophet (ﷺ) asked who uttered those words. The man confessed, and the Prophet remarked: 'I beheld over thirty angels competing with one another as to which of them would record it first!'" }
    ],
    summaryHinglish: "Yeh azeem kalmat-e-hamd farishton ke nazdeek itne mehboob hain ke woh unhe arsh tak le jane ke liye aapas mein sabqat karte hain.",
    summaryEnglish: "These words of sublime praise are so beloved to angels that thirty celestial beings rushed to carry them aloft to Allah."
  },
  {
    id: 198,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aasman Ke Darwaze Khulna", text: "Hum Rasoolullah (ﷺ) ke sath namaz padh rahe the ke ek shakhs ne kaha: 'Allahu Akbaru kabeera, wal-hamdu lillahi katheera, wa subhanallahi bukratan wa aseela.' Nabi (ﷺ) ne farmaya: 'Mujhe ta'ajjub hua ke is kalmay ke liye aasman ke darwaze khol diye gaye!'" },
      { label: "Ibn Umar Ka Mamool", text: "Ibn Umar ne farmaya: 'Jab se maine Rasoolullah (ﷺ) se yeh suna, maine kabhi is dua ko nahi chhoda.'" }
    ],
    englishBullets: [
      { label: "Opening the Portals of Heaven", text: "While praying with the Prophet (ﷺ), a man uttered: 'Allah is Most Great in His grandeur, abundant praise is to Allah, and sanctified is Allah at dawn and dusk'. The Prophet remarked: 'I was astonished to see the gates of heaven flung open for these words!'." },
      { label: "Ibn Umar's Lifelong Practice", text: "Ibn Umar stated: 'Ever since I heard the Messenger of Allah say that, I never abandoned reciting these words'." }
    ],
    summaryHinglish: "Yeh mukhtasar kalmaat aasman ke darwaze kholne ki taseer rakhte hain aur ibadat mein azeem qabooliyat ka baais bante hain.",
    summaryEnglish: "These concise expressions of grandeur possess the spiritual potency to fling open the gates of heaven for acceptance."
  },
  {
    id: 199,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aahistagi Ka Farman", text: "Rasoolullah (ﷺ) ne farmaya: 'Namaz ke liye itminan se chal kar aao, daudna khushoo ko cheen leta hai.'" }
    ],
    englishBullets: [
      { label: "Walking Unhurriedly", text: "The Messenger of Allah (ﷺ) reiterated: 'Approach the prayer walking peacefully; physical haste robs the heart of its tranquil devotion'." }
    ],
    summaryHinglish: "Sakeenah aur sukoon namazi ka zevar hai, ibadat mein hadbadi shaitan ki taraf se hoti hai.",
    summaryEnglish: "Inner composure is the ornament of the worshipper; unseemly haste mid-worship originates from demonic promptings."
  },
  {
    id: 200,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Ko Dekh Kar Khade Hona", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab namaz ki iqamat keh di jaye to khade mat ho jab tak ke tum mujhe (hujre se nikalte hue) na dekh lo.'" }
    ],
    englishBullets: [
      { label: "Standing Upon Sighting the Imam", text: "The Messenger of Allah (ﷺ) instructed: 'When the words of the iqamah are pronounced, do not stand up until you visually see me emerging from my chamber'." }
    ],
    summaryHinglish: "Iqamat ke waqt be-wajah lambi der khade rehne ke bajaye imam ki aamad par khada hona sunnat ka adab hai.",
    summaryEnglish: "Rather than standing rigidly for prolonged periods, congregants should arise gracefully upon sighting the Imam's arrival."
  },
  {
    id: 201,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another transmission from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Hammam Ki Riwayat", text: "Hammam ibn Munabbih ne Abu Hurairah se Nabi (ﷺ) ka yahi farman naqal kiya ke imam ke aane se pehle khade hone mein jaldi na ki jaye." }
    ],
    englishBullets: [
      { label: "Hammam's Corroboration", text: "Hammam ibn Munabbih transmitted through Abu Hurairah the prophetic injunction forbidding premature standing prior to the Imam's emergence." }
    ],
    summaryHinglish: "Jamat ki nizam-bandi mein imam ki qayadat ka aehteram bunyadi usool hai.",
    summaryEnglish: "Honoring the physical leadership of the Imam anchors the discipline and cohesion of congregational worship."
  },
  {
    id: 202,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Saffon Ki Tarteeb", text: "Sahaba-e-Kiram baithe rehte the aur jaise hi Nabi (ﷺ) tashreef laate sab saffon mein barabar khade ho jaate the." }
    ],
    englishBullets: [
      { label: "Forming Ranks", text: "The Companions remained seated until the Prophet stepped forth, whereupon they stood and aligned their ranks in perfect unison." }
    ],
    summaryHinglish: "Bila-zaroorat khade rehne se thakan hoti hai, is liye iqamat ke aakhir ya imam ke aane par khada hona behtar hai.",
    summaryEnglish: "Standing unnecessarily induces fatigue; arising synchronized with the Imam preserves physical freshness for worship."
  },
  {
    id: 203,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abi Qatadah se, apne walid Sayyidina Abu Qatadah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abdullah ibn Abi Qatadah, from his father Sayyidina Abu Qatadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Abu Qatadah Ki Riwayat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab namaz ki iqamat ho to mat khade ho jab tak ke tum mujhe na dekh lo, aur tum par sakeenah o waqar laazim hai.'" }
    ],
    englishBullets: [
      { label: "Abu Qatadah's Affirmation", text: "The Messenger of Allah (ﷺ) warned: 'When the iqamah is called, do not arise until you see me, and upon you is dignified calmness'." }
    ],
    summaryHinglish: "Abu Qatadah ki yeh riwayat Abu Hurairah ki hadees ki mazboot taeed karti hai.",
    summaryEnglish: "Abu Qatadah's testimony powerfully corroborates Abu Hurairah's hadith regarding synchronized rising behind the Imam."
  },
  {
    id: 204,
    narrator: "Riwayat hai: Shayban ke tareeq se, Yahya aur Sayyidina Abu Qatadah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Shayban, via Yahya, from Sayyidina Abu Qatadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Jam'iyat", text: "Is sanad mein bhi imam ke hujre se bahar aane par khade hone ke adab par ittefaq marwi hai." }
    ],
    englishBullets: [
      { label: "Consensus of Transmission", text: "Affirms through immaculate classical chains the etiquette of waiting for the Imam's physical presence before forming ranks." }
    ],
    summaryHinglish: "Namaz ka har adab Sahaba ne Rasoolullah (ﷺ) ke amali tareeqe se dekh kar apnaya.",
    summaryEnglish: "Every refined protocol of Islamic prayer was directly witnessed and replicated from the living example of the Prophet."
  },
  {
    id: 205,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ek Rakat Paane Ki Fazilat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jisne namaz ki ek rakat pa li, usne poori namaz pa li (yaani jamat ka sawab aur namaz ka waqt pa liya).'" }
    ],
    englishBullets: [
      { label: "Catching a Single Rak'ah", text: "The Messenger of Allah (ﷺ) declared: 'Whoever catches a single rak'ah of the prayer has caught the prayer (its full reward and valid time)'." }
    ],
    summaryHinglish: "Agar koi shakhs aakhri rakat ke ruku mein bhi imam ke sath shaamil ho jaye to uski woh rakat aur jamat shumar ho jaati hai.",
    summaryEnglish: "Joining the Imam in bowing during the final rak'ah validates that unit and secures the blessing of congregational attendance."
  },
  {
    id: 206,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Ke Sath Ek Rakat", text: "Nabi (ﷺ) ne farmaya: 'Jisne imam ke sath namaz ki ek rakat bhi pa li to usne namaz ki fazilat ko daryaft kar liya.'" }
    ],
    englishBullets: [
      { label: "One Unit with the Imam", text: "The Prophet (ﷺ) affirmed: 'Whoever secures even one rak'ah in fellowship with the Imam has attained the excellence of the congregation'." }
    ],
    summaryHinglish: "Jamat ki thodi si shirkat bhi akele namaz padhne se 27 guna darjaat mein behtar hoti hai.",
    summaryEnglish: "Participating in even a single unit with the congregation surpasses solitary prayer by twenty-seven ranks."
  },
  {
    id: 207,
    narrator: "Riwayat hai: Abu Salama ibn Abdur Rahman se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abu Salama ibn Abdur Rahman, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Janabat Ka Ehsaas Aur Ghusl", text: "Nabi (ﷺ) namaz ke liye khade hue aur takbir kehne hi wale the ke aapko yaad aaya ke aap par ghusl ki haajat thi. Aapne hath ke ishare se logon se farmaya: 'Apni jagah thehre raho!' Phir aap tashreef le gaye, ghusl farmaya aur sar se paani ke qatray tapakte hue wapas tashreef laaye aur namaz padhai." }
    ],
    englishBullets: [
      { label: "Recalling Major Impurity Before Takbir", text: "The Prophet (ﷺ) stood in front to lead and was about to pronounce the opening Takbir when he recalled being in a state of major impurity. He gestured to the people: 'Stay in your places!' He departed, performed ghusl, and returned with droplets glistening upon his head, then led the prayer." }
    ],
    summaryHinglish: "Imam ko agar achanak be-wuzu ya ba-ghusl hone ka ehsaas ho to woh muqtadiyon ko thehra kar wuzu kar ke wapas aa sakta hai.",
    summaryEnglish: "If an Imam suddenly recalls needing purification, he may gesture the congregation to wait while he performs ghusl and returns."
  },
  {
    id: 208,
    narrator: "Riwayat hai: Abu Salama ke doosre tareeq se, Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through another chain from Abu Salama, via Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Muqtadiyon Ka Intezar", text: "Sahaba saffon mein waisi hi tayyari ki halat mein khade rahe yahan tak ke Rasoolullah (ﷺ) ghusl farma kar wapas tashreef laaye." }
    ],
    englishBullets: [
      { label: "Congregation Remaining in Ranks", text: "The Companions waited calmly in their ranks until the Prophet (ﷺ) re-emerged fully purified to commence worship." }
    ],
    summaryHinglish: "Imam ke wuzu ke intezar mein saffon ko todna nahi chahiye balki ba-adab thehre rehna chahiye.",
    summaryEnglish: "The congregation should maintain their alignment without dispersing while the leader attends to ritual purification."
  },
  {
    id: 209,
    narrator: "Riwayat hai: Abu Salama ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Abu Salama:",
    hinglishBullets: [
      { label: "Sar Se Paani Tapakna", text: "Abu Hurairah ne farmaya: Maine Rasoolullah (ﷺ) ke sar-e-aqdas se paani ke qatray girte dekhe jab aapne aakar 'Allahu Akbar' kaha." }
    ],
    englishBullets: [
      { label: "Water Dripping from the Head", text: "Abu Hurairah noted: 'I clearly observed water droplets trickling from the Prophet's hair as he returned and pronounced the Takbir'." }
    ],
    summaryHinglish: "Ghusl ke foran baad baal sukhaye bina namaz ada karna bilkul jaiz aur durust hai.",
    summaryEnglish: "Offering prayer immediately after a bath with wet hair poses no legal or spiritual defect whatsoever."
  },
  {
    id: 210,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bilal (رضي الله عنه) Ka Intikhab", text: "Sayyidina Bilal (رضي الله عنه) azaan dete the aur phir theharte the; jab tak Nabi (ﷺ) ko nikalte na dekhte iqamat nahi kehte the." }
    ],
    englishBullets: [
      { label: "Bilal's Vigilance", text: "Sayyidina Bilal called the adhan and paused, never commencing the iqamah until he sighted the Prophet (ﷺ) emerging." }
    ],
    summaryHinglish: "Mu'azzin ko imam ke nikalne aur tayyari ka lihaaz rakh kar hi iqamat kehni chahiye.",
    summaryEnglish: "The caller should coordinate the iqamah in harmony with the Imam's readiness and physical entry."
  },
  {
    id: 211,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Fajr Aur Asr Ki Aakhri Rakat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jisne sooraj nikalne se pehle Fajr ki ek rakat pa li usne Fajr pa li; aur jisne sooraj doobne se pehle Asr ki ek rakat pa li usne Asr pa li.'" }
    ],
    englishBullets: [
      { label: "Catching the Dawn and Afternoon Prayers", text: "The Messenger of Allah (ﷺ) stated: 'Whoever catches one unit of Fajr before the sun rises has caught Fajr; and whoever catches one unit of Asr before the sun sets has caught Asr'." }
    ],
    summaryHinglish: "Agar waqt khatam hone se pehle ek mukammal rakat ada ho jaye to poori namaz ada (qaza nahi) shumar hoti hai.",
    summaryEnglish: "Completing at least one full rak'ah before the time expires ensures the entire prayer is counted as timely (ada) rather than missed (qada)."
  },
  {
    id: 212,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Waqt Ki Hifazat Ki Hidayat", text: "Nabi (ﷺ) ne bataya ke namaz ko aakhri waqt tak taale rakhna bura hai, magar majboori mein agar ek rakat mil jaye to namaz sahih ho jaati hai." }
    ],
    englishBullets: [
      { label: "Emergency Concession", text: "The Prophet (ﷺ) explained that while delaying prayer to its final margin is blameworthy, securing one unit under necessity preserves the prayer's validity." }
    ],
    summaryHinglish: "Bila-uzr namaz ko aakhri waqt tak taalkar peeli dhoop ya sooraj nikalne ke qareeb padhna munafiqon ka tareeqa hai.",
    summaryEnglish: "Delaying prayer without an excuse until the sun yellows or rises reflects the heedless practice of hypocrites."
  },
  {
    id: 213,
    narrator: "Riwayat hai: Imam Malik ke tareeq se, Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Imam Malik, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Muwatta Ki Riwayat", text: "Is riwayat mein bhi sooraj nikalne aur doobne se pehle ek ek rakat paane par poori namaz ada shumar hone ka hukm darj hai." }
    ],
    englishBullets: [
      { label: "Transmission of Muwatta", text: "Transmits through Imam Malik's authoritative line the legal validity of securing prayer by completing a single unit before sunrise or sunset." }
    ],
    summaryHinglish: "Imam Malik ne is hadees ko fiqh-e-Medina ka bunyadi sotoon qarar diya hai.",
    summaryEnglish: "Imam Malik designated this hadith as a cardinal pillar of Medinan jurisprudence regarding prayer boundaries."
  },
  {
    id: 214,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ek Sajda (Rakat) Ka Zikr", text: "Baaz riwayat mein 'Sajda' ka lafz aaya hai jis se murad mukammal rakat hai (kyunki har rakat mein sajda ahem rukn hai)." }
    ],
    englishBullets: [
      { label: "Sajdah Denoting a Full Rak'ah", text: "Certain textual variants employ the word 'sajdah' to represent a complete rak'ah, highlighting the prostration as the central pillar of the unit." }
    ],
    summaryHinglish: "Hadees ke alfaaz 'Sajda' se murad ruku aur sujud samet poori ek rakat hoti hai.",
    summaryEnglish: "In prophetic vocabulary, the term 'sajdah' frequently signifies an entire unit encompassing bowing and prostrating."
  },
  {
    id: 215,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke panchwe tareeq se:",
    narratorEnglish: "Narrated through a fifth chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Asr Ke Waqt Ki Ahmiyat", text: "Nabi (ﷺ) ne Asr ki namaz ki khas takeed farmai taake ghurub-e-aftab se pehle use mehfooz kiya jaye." }
    ],
    englishBullets: [
      { label: "Sanctity of the Asr Deadline", text: "The Prophet (ﷺ) placed urgent emphasis upon safeguarding Asr prior to the descent of sunset." }
    ],
    summaryHinglish: "Asr ki namaz ka chhoot jana ahl o ayal aur maal o daulat ke loot jane se zyada nuqsan-deh hai.",
    summaryEnglish: "Missing the Asr prayer inflicts greater spiritual ruin than losing one's entire family and worldly fortune."
  },
  {
    id: 216,
    narrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Mother of the Believers Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Ghurub Aur Tulu Se Pehle Sajda", text: "Rasoolullah (ﷺ) ne farmaya: 'Jisne sooraj doobne se pehle Asr ka ek sajda (rakat) pa liya ya sooraj nikalne se pehle Subah ka ek sajda pa liya, to woh apni namaz poori kar le.'" }
    ],
    englishBullets: [
      { label: "Aisha's Narration on Sunrise and Sunset", text: "The Messenger of Allah (ﷺ) stated: 'Whoever secures a single prostration (rak'ah) of Asr before the sun sets, or of Subh before the sun rises, let him complete his prayer'." }
    ],
    summaryHinglish: "Sayyidatuna Aisha ki yeh riwayat Abu Hurairah ki hadees ki mukammal taeed o tasdeeq karti hai.",
    summaryEnglish: "Sayyidatuna Aisha's independent testimony provides powerful confirmation to Abu Hurairah's transmission."
  },
  {
    id: 217,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Namaz Mukammal Karne Ka Hukm", text: "Aapne farmaya: 'Fa layutimma salatahu' (pas woh apni baaqi namaz poori kar le, uski namaz sahih hai)." }
    ],
    englishBullets: [
      { label: "Injunction to Complete the Prayer", text: "He instructed: 'Let him complete his prayer, for it remains fully valid in the sight of Allah'." }
    ],
    summaryHinglish: "Shariat mein aasaani hai; waqt ke aakhri lamhe mein bhi shamil hone wale ki mehnat zaya nahi hoti.",
    summaryEnglish: "Divine law embodies boundless leniency; even a late worshipper's final effort is cherished and rewarded."
  },
  {
    id: 218,
    narrator: "Riwayat hai: Ma'mar ke tareeq se, Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ma'mar, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad-e-Basra Ki Riwayat", text: "Basra aur Yemen ke asaneed mein bhi is hukm ki tasdeeq marwi hai." }
    ],
    englishBullets: [
      { label: "Yemeni and Basran Chains", text: "Corroborates the legal mandate through the prominent Southern transmission lines of Ma'mar and Az-Zuhri." }
    ],
    summaryHinglish: "Yeh mutafaqqa qanoon hai ke namaz ki ek rakat paane wala jamat aur waqt dono ka sawab pa leta hai.",
    summaryEnglish: "It is universal consensus that securing one unit within time captures both the congregational and timely virtue."
  },
  {
    id: 219,
    narrator: "Riwayat hai: Imam Ibn Shihab Az-Zuhri se, Umar ibn Abdul Aziz ke hawale se:",
    narratorEnglish: "Narrated by Imam Ibn Shihab Az-Zuhri, regarding Umar ibn Abdul Aziz:",
    hinglishBullets: [
      { label: "Umar ibn Abdul Aziz Ka Asr Ko Der Karna", text: "Umar ibn Abdul Aziz ne ek din Asr ki namaz mein thodi takheer ki, to Urwah ibn Az-Zubair ne unse kaha: 'Kya aapko maloom nahi ke Jibreel (alaihissalam) utray aur unhone namaz padhi to Rasoolullah (ﷺ) ne bhi namaz padhi?'" },
      { label: "Jibreel Ki Imamat Ka Waqia", text: "Jibreel ne paanchon namazein Rasoolullah (ﷺ) ko padha kar farmaya: 'Haza waqtu man kaana qablaka wa waqtuka' (Yeh aapka aur aapse pehle anbiya ka muqarrar waqt hai)." }
    ],
    englishBullets: [
      { label: "Urwah Admonishing Umar ibn Abdul Aziz", text: "Caliph Umar ibn Abdul Aziz delayed Asr slightly one day. Urwah ibn az-Zubair cautioned him: 'Are you not aware that Gabriel descended and prayed, and the Prophet (ﷺ) prayed behind him?'" },
      { label: "Gabriel Leading the Five Prayers", text: "Gabriel led the Prophet through all five prayers at their appointed times, proclaiming: 'This is the prescribed timing ordained for you and the prophets before you'." }
    ],
    summaryHinglish: "Paanchon namazon ke auqaat Jibreel-e-Ameen ne amali taur par imam ban kar Rasoolullah (ﷺ) ko sikhaye.",
    summaryEnglish: "The five daily prayer boundaries were physically demonstrated to the Prophet by the Archangel Gabriel acting as Imam."
  },
  {
    id: 220,
    narrator: "Riwayat hai: Ibn Shihab Az-Zuhri ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Ibn Shihab Az-Zuhri:",
    hinglishBullets: [
      { label: "Urwah Ka Daleel Dena", text: "Urwah ne Bashir ibn Abi Mas'ud al-Ansari ke hawale se Abu Mas'ud (رضي الله عنه) ki yeh marfoo' hadees bayan farmai." }
    ],
    englishBullets: [
      { label: "Urwah's Evidential Chain", text: "Urwah cited Bashir ibn Abi Mas'ud al-Ansari from his father Abu Mas'ud, confirming the prophetic origin of the narrative." }
    ],
    summaryHinglish: "Ulama ka farz hai ke woh hukmaranon ko bhi sunnat-e-nabawi aur waqt ki pabandi ki yaad dehani karwayein.",
    summaryEnglish: "Scholars carry the sacred responsibility to remind rulers gently yet firmly regarding fidelity to the prophetic sunnah."
  },
  {
    id: 221,
    narrator: "Riwayat hai: Urwah ibn Az-Zubair se, Sayyidatuna Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Urwah ibn Az-Zubair, via Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Asr Ki Dhoop Hujre Ke Andar", text: "Rasoolullah (ﷺ) Asr ki namaz us waqt padhte the jab sooraj ki dhoop mere kamre (hujre) ke andar chamak rahi hoti thi aur deewar par saya abhi chadhne nahi paya tha." }
    ],
    englishBullets: [
      { label: "Sunlight Inside Aisha's Chamber During Asr", text: "The Messenger of Allah (ﷺ) offered the Asr prayer while the sunlight was still shining bright within my chamber, before shadow climbed up the wall." }
    ],
    summaryHinglish: "Nabi-e-Akram (ﷺ) Asr ki namaz ko bilkul awwal waqt par ada farmate the jab dhoop safed aur chamakdar hoti thi.",
    summaryEnglish: "The Prophet consistently prayed Asr at its earliest juncture while the sunlight remained pure, white, and intense."
  },
  {
    id: 222,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Saya Deewar Par Na Chadha Tha", text: "Aapne farmaya ke sooraj ki dhoop sahan aur kamre mein hoti thi aur saya deewar ke ooper nahi utha tha." }
    ],
    englishBullets: [
      { label: "Shadow Not Yet Ascending", text: "She clarified that the sunlight bathed the courtyard and floor of the room, with shadows yet to ascend the western wall." }
    ],
    summaryHinglish: "Asr ki namaz mein be-ja takheer karna makrooh hai; dhoop zard padne se pehle namaz ada kar lena zaroori hai.",
    summaryEnglish: "Undue delay of Asr until the sunlight yellows is disliked; offering it while radiant is the prophetic ideal."
  },
  {
    id: 223,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Awwal Waqt Ki Pabandi", text: "Nabi-e-Kareem (ﷺ) ka hamesha ka mamool Asr ko uske ibtidayi auqaat mein ada karna tha." }
    ],
    englishBullets: [
      { label: "Regularity in Early Asr", text: "Reaffirms the Prophet's regular lifelong practice of praying Asr at the earliest onset of its prescribed window." }
    ],
    summaryHinglish: "Namaz-e-Asr ko 'Salat-ul-Wusta' qarar diya gaya hai jiski hifazat ka Quran ne khas hukm diya hai.",
    summaryEnglish: "The Asr prayer is designated as the 'Middle Prayer' (Salat al-Wusta), which the Quran specifically commands to safeguard."
  },
  {
    id: 224,
    narrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidatuna Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Hujre Ki Dhoop Ka Bayan", text: "Sayyidatuna Aisha ne farmaya ke Asr ke waqt kamre mein dhoop ka mojood hona is baat ka khula saboot hai ke namaz bilkul shuruati waqt par hoti thi." }
    ],
    englishBullets: [
      { label: "Visual Metric of Early Time", text: "Aisha explained that visible direct sunlight on the floor provided an infallible visual metric of early performance." }
    ],
    summaryHinglish: "Sahaba aur Azwaaj-e-Mutahharat ne auqaat-e-namaz ko qudrati nishaniyon ke sath mehfooz farmaya.",
    summaryEnglish: "The Companions and Mothers of the Believers preserved prayer times tied to clear, observable natural celestial signs."
  },
  {
    id: 225,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Amr ibn al-As (رضي الله عنهما) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Amr ibn al-As (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Paanchon Namazon Ke Auqaat Ki Tafseel", text: "Rasoolullah (ﷺ) ne farmaya: 'Zohar ka waqt us waqt shuru hota hai jab sooraj dhal jaye aur aadmi ka saya uske qad ke barabar ho jaye jab tak Asr ka waqt na aaye.'" },
      { label: "Asr, Maghrib Aur Isha Ka Waqt", text: "'Asr ka waqt us waqt tak hai jab tak sooraj zard na ho jaye. Maghrib ka waqt us waqt tak hai jab tak shafaq (surkhi) ghaib na ho jaye. Isha ka waqt aadhi raat (middle of the night) tak hai.'" },
      { label: "Fajr Ka Waqt", text: "'Aur Fajr ka waqt subah-e-sadiq se shuru hota hai jab tak sooraj tulu na ho jaye; pas jab sooraj nikalne lage to namaz se ruk jao kyunki woh shaitan ke do seenghon ke darmiyan nikalta hai.'" }
    ],
    englishBullets: [
      { label: "Comprehensive Timings of the Five Prayers", text: "The Messenger of Allah (ﷺ) detailed: 'The time for Dhuhr begins when the sun declines from zenith until a man's shadow equals his height, as long as Asr has not arrived'." },
      { label: "Limits of Asr, Maghrib, and Isha", text: "'The time for Asr extends until the sun turns yellow. The time for Maghrib continues until the twilight red glow disappears. The time for Isha lasts until the middle of the night'." },
      { label: "Limits of Fajr and Sunrise Prohibition", text: "'The time for Fajr begins at true dawn and extends until sunrise; when the sun begins to rise, refrain from prayer, for it rises between the two horns of Satan'." }
    ],
    summaryHinglish: "Yeh azeem hadees paanchon farz namazon ke aaghaz aur anjam ka jaam'e tareen qanoon aur dastoor hai.",
    summaryEnglish: "This monumental hadith establishes the definitive legal boundaries for the start and end of all five obligatory prayers."
  },
  {
    id: 226,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Amr (رضي الله عنهما) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abdullah ibn Amr (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Shafaq Aur Nisf-e-Lail Ka Zikr", text: "Maghrib ke aakhir mein shafaq ke doobne aur Isha ke liye nisf-e-lail (aadhi raat) ke mayaar ki tasdeeq marwi hai." }
    ],
    englishBullets: [
      { label: "Disappearance of Twilight and Midnight Limit", text: "Corroborates the vanishing of twilight as the Maghrib limit and the midnight threshold as the boundary for Isha." }
    ],
    summaryHinglish: "Isha ki namaz ko aadhi raat se aage taalna bila-uzr makrooh aur na-pasandeeda hai.",
    summaryEnglish: "Delaying the night prayer beyond midnight without valid necessity is disliked and contradicts the sunnah."
  },
  {
    id: 227,
    narrator: "Riwayat hai: Abu Bakr ibn Abi Shaybah aur Yahya ibn Abi Bukayr se, Abdullah ibn Amr ke hawale se:",
    narratorEnglish: "Narrated by Abu Bakr ibn Abi Shaybah and Yahya ibn Abi Bukayr, via Abdullah ibn Amr:",
    hinglishBullets: [
      { label: "Sanad Ki Wazahath", text: "Muhadditheen ne auqaat-e-namaz ki is azeem hadees ko mukhtalif asaneed se pukhta farmaya." }
    ],
    englishBullets: [
      { label: "Impeccable Pedigree", text: "Masters of hadith corroborated these prayer boundaries through multiple independent regional transmission routes." }
    ],
    summaryHinglish: "Waqt par namaz ada karna Allah ke nazdeek tamaam a'amaal mein sab se zyada mehboob hai.",
    summaryEnglish: "Offering prayer punctually within its designated window constitutes the most beloved deed in the sight of Allah."
  },
  {
    id: 228,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Amr (رضي الله عنهما) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abdullah ibn Amr (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Shaitan Ke Seenghon Ka Mafhoom", text: "Sooraj nikalte aur doobte waqt aaftab-parast log sajda karte the, is liye un auqaat mein namaz padhne se mana farmaya gaya." }
    ],
    englishBullets: [
      { label: "Significance of Satan's Horns", text: "Sun worshippers prostrated to the celestial orb at sunrise and sunset; Muslims were barred from praying then to avoid pagan imitation." }
    ],
    summaryHinglish: "Islam shirk aur buth-parasti ki kisi bhi mushabihat ko bardasht nahi karta, is liye tulu aur ghurub ke waqt namaz haraam/makrooh hai.",
    summaryEnglish: "Islam tolerates no resemblance to polytheistic rituals, barring prayer during the exact moments of sunrise and sunset."
  },
  {
    id: 229,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Amr (رضي الله عنهما) ke panchwe tareeq se:",
    narratorEnglish: "Narrated through a fifth chain from Sayyidina Abdullah ibn Amr (may Allah be pleased with them):",
    hinglishBullets: [
      { label: "Auqaat Ki Pabandi Ka Dars", text: "Nabi (ﷺ) ne har namaz ke liye ibtidayi aur aakhri waqt wazeh farma kar ummat ko aasaani aur tanzim ata farmai." }
    ],
    englishBullets: [
      { label: "Instruction in Punctuality", text: "The Prophet delineated unambiguous opening and closing limits for each prayer, gifting the Ummah temporal order and flexibility." }
    ],
    summaryHinglish: "Namazon ke auqaat ka nizam insaan ki zindagi ko muntazam aur ba-maqsad banata hai.",
    summaryEnglish: "The rhythm of the five prayer times infuses human existence with perpetual discipline, focus, and divine connection."
  },
  {
    id: 230,
    narrator: "Riwayat hai: Abdullah ibn Yahya se, apne walid Yahya ibn Abi Katheer ke hawale se:",
    narratorEnglish: "Narrated by Abdullah ibn Yahya, from his father Yahya ibn Abi Katheer:",
    hinglishBullets: [
      { label: "Ilm Aur Jismaani Rahat", text: "Yahya ibn Abi Katheer ne farmaya: 'La yustata'ul-ilmu bi-rahitil-jism' (Ilm jism ko aaram aur rahat dene se haasil nahi ho sakta; iske liye mehnat aur mashaqqat laazmi hai)." }
    ],
    englishBullets: [
      { label: "Knowledge Demands Physical Exertion", text: "Yahya ibn Abi Katheer pronounced his famous aphorism: 'Sacred knowledge cannot be acquired through physical comfort and luxury'." }
    ],
    summaryHinglish: "Imam Muslim ne auqaat-e-namaz ke darmiyan yeh azeem qaul darj kiya taake talib-e-ilm ko mehnat aur shab-bedari ka sabaq mile.",
    summaryEnglish: "Imam Muslim placed this historic maxim here to remind seekers that mastering religious science demands tireless toil and sacrifice."
  },
  {
    id: 231,
    narrator: "Riwayat hai: Sulaiman ibn Buraydah se, apne walid Sayyidina Buraydah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Sulaiman ibn Buraydah, from his father Sayyidina Buraydah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Auqaat Ka Sawal Aur Do Din Ka Imtehan", text: "Ek shakhs ne Nabi (ﷺ) se namazon ke auqaat ke baare mein poocha. Aapne farmaya: 'Hamare sath do din namaz padho.' Pehle din aapne Bilal ko hukm diya to unhone bilkul awwal waqt par azaan o iqamat kahi (Zohar dhalte hi, Asr dhoop safed rehte hue, Maghrib sooraj doobte hi, Isha shafaq ghaib hote hi, aur Fajr subah phoot-te hi)." },
      { label: "Doosre Din Aakhri Waqt Par Namaz", text: "Doosre din aapne Zohar ko dhoop thandi hone tak mo'khar kiya, Asr ko dhoop zard hone tak, Maghrib ko shafaq doobne ke qareeb, Isha ko aadhi raat tak, aur Fajr ko khoob roshni (isfar) hone tak mo'khar kiya. Phir poocha: 'Sawal karne wala kahan hai?' Usne kaha: Main yahan hoon. Farmaya: 'Tumhari namazon ka waqt in do auqaat ke darmiyan hai.'" }
    ],
    englishBullets: [
      { label: "Two-Day Practical Demonstration", text: "A seeker inquired regarding the prayer timings. The Prophet (ﷺ) told him: 'Pray with us for these two days'. On the first day, he had Bilal call the prayer at the earliest moment of every window." },
      { label: "The Limits Defined", text: "On the second day, he delayed Dhuhr until it cooled, Asr until the sunlight was late, Maghrib just before the twilight set, Isha until midnight, and Fajr until broad daylight appeared. Then he asked: 'Where is the inquirer?' The man stepped forward, and the Prophet declared: 'The time for your prayers lies between these two practical limits'." }
    ],
    summaryHinglish: "Nabi (ﷺ) ka zubani batane ke bajaye do din amali taur par aage khade ho kar namazein padhana behtareen tareeq-e-taleem tha.",
    summaryEnglish: "The Prophet's practical two-day demonstration provided the most effective, unforgettable pedagogical method of instruction."
  },
  {
    id: 232,
    narrator: "Riwayat hai: Sayyidina Buraydah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Buraydah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Waqt-e-Namaz Ki Wus'at", text: "Nabi (ﷺ) ne saabit farmaya ke namaz ka waqt tang nahi balki wus'at wala hai jisme shuru se aakhir tak kisi bhi lamhe ada ki ja sakti hai." }
    ],
    englishBullets: [
      { label: "Breadth of Prayer Windows", text: "The Prophet demonstrated that prayer intervals are spacious, allowing lawful performance anywhere between the two designated parameters." }
    ],
    summaryHinglish: "Awwal waqt afzal hai, magar aakhri waqt tak namaz ada karne ki gunjaish Allah ki taraf se aasaani hai.",
    summaryEnglish: "While the initial window is superior, the permissible span till the final limit is a merciful divine concession."
  },
  {
    id: 233,
    narrator: "Riwayat hai: Abu Musa al-Ash'ari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Abu Musa al-Ash'ari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Abu Musa Ka Bayan", text: "Ek sawal karne wale ne Rasoolullah (ﷺ) se auqaat daryaft kiye to aapne use zubani jawab nahi diya balki do din tak amali taur par Bilal ke zariye namazein ada karwa kar dikhayeen." }
    ],
    englishBullets: [
      { label: "Abu Musa's Account of the Inquirer", text: "An inquirer questioned the Prophet regarding prayer times; rather than giving a theoretical verbal answer, he engaged him in a two-day live demonstration." }
    ],
    summaryHinglish: "Abu Musa al-Ash'ari ki yeh riwayat Buraydah ki hadees ki mukammal taeed karti hai.",
    summaryEnglish: "Abu Musa's narration independently corroborates Buraydah's account of the practical two-day instructional demonstration."
  },
  {
    id: 234,
    narrator: "Riwayat hai: Abu Musa al-Ash'ari (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Abu Musa al-Ash'ari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Do Hadon Ke Darmiyan", text: "Aapne farmaya: 'Al-Waqtu bayna haazayni' (Namaz ka waqt in do auqaat ke darmiyan hai)." }
    ],
    englishBullets: [
      { label: "Between the Two Benchmarks", text: "The Prophet concluded: 'The valid time for your prayers extends between these two observable boundaries'." }
    ],
    summaryHinglish: "Shariat ke paimanay aam insaan ki samajh aur qudrati nishaniyon ke mutabiq asan banaye gaye hain.",
    summaryEnglish: "Islamic legal standards are intuitively aligned with natural celestial observations accessible to all humanity."
  },
  {
    id: 235,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Shadeed Garmi Mein Ibrad (Thanda Karna)", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab garmi shadeed ho to Zohar ki namaz ko thanda kar ke (yaani dhoop ki tezi dhalne par) padho, kyunki garmi ki shiddat Jahannam ki aag ke josh (fayh) ki wajah se hoti hai.'" }
    ],
    englishBullets: [
      { label: "Cooling the Dhuhr Prayer in Intense Heat", text: "The Messenger of Allah (ﷺ) instructed: 'When the heat is intense, delay the Dhuhr prayer until it cools down, for indeed the severity of heat is from the raging fury of Hellfire'." }
    ],
    summaryHinglish: "Shadeed garmi ke mausam mein Zohar ko thoda mo'khar karna taake dhoop naram ho jaye sunnat-e-nabawi ka azeem rehm-dili wala faisla hai.",
    summaryEnglish: "Delaying Dhuhr during extreme heat (Ibrad) until the blistering sun subsides reflects the compassionate wisdom of the sunnah."
  },
  {
    id: 236,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke doosre tareeq se:",
    narratorEnglish: "Narrated through another chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jahannam Ki Faryad Aur Do Saans", text: "Nabi (ﷺ) ne farmaya: 'Jahannam ne apne Rab ke samne faryad ki: Aye mere Rab! Mere ek hisse ne doosre hisse ko kha liya hai! To Allah ne use do saanson ki ijazat di: ek saans sardi mein aur ek saans garmi mein. Pas jo tum sakht garmi aur sakht sardi (zamaheer) paate ho yeh usi ka asar hai.'" }
    ],
    englishBullets: [
      { label: "Hell's Complaint and Two Breaths", text: "The Prophet (ﷺ) revealed: 'Hellfire complained to its Lord saying: O Lord, my parts have consumed one another! So He permitted it two breaths: a breath in winter and a breath in summer. The severest heat and bitterest freezing cold (zamhareer) you experience stem from it'." }
    ],
    summaryHinglish: "Mausam ki shiddat aakhirat ke azaab ki yaad dilati hai; dunya ki garmi se aakhirat ki aag ki fikar peda honi chahiye.",
    summaryEnglish: "Climatic extremes serve as visceral reminders of the Hereafter, urging souls to seek salvation from infernal torment."
  },
  {
    id: 237,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke teesre tareeq se:",
    narratorEnglish: "Narrated through a third chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dhoop Naram Hone Ka Intezar", text: "Aapne farmaya: 'Abriroo bis-Salah' (namaz ko thanda kar ke ada karo taake jamat mein namaziyon ko takleef na ho)." }
    ],
    englishBullets: [
      { label: "Pacing Worship with Weather", text: "Commands: 'Cool the prayer with delay', ensuring that worshippers can walk to the mosque without suffering heat exhaustion." }
    ],
    summaryHinglish: "Imam ko mausam aur mahol ki shiddat ka lihaaz rakh kar jamat ka waqt motadil rakhna chahiye.",
    summaryEnglish: "The prayer leader must exercise sound judgment regarding severe weather to avoid imposing hardship on the congregation."
  },
  {
    id: 238,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) ke chouthe tareeq se:",
    narratorEnglish: "Narrated through a fourth chain from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jahannam Ka Josh", text: "Rasoolullah (ﷺ) ne bataya ke dunya ki garmi Jahannam ke josh ka ek zarrah hai jis se panah maangni chahiye." }
    ],
    englishBullets: [
      { label: "Echoes of the Abyss", text: "The Prophet reminded that earthly heat waves are but faint echoes of the infernal abyss, calling for repentance." }
    ],
    summaryHinglish: "Har garmi aur dhoop momin ke dil mein khauf-e-khuda aur aakhirat ki tayyari ka jazba bedaar karti hai.",
    summaryEnglish: "Sensory encounters with blistering heat awaken in the believer's heart a yearning for the cool shades of Paradise."
  },
  {
    id: 239,
    narrator: "Riwayat hai: Hammam ibn Munabbih se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Hammam ibn Munabbih, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahifa Hammam Ki Riwayat", text: "Sahifa Hammam ibn Munabbih mein bhi is hadees ki lafzi tasdeeq aayi hai ke garmi mein Zohar ko thanda kar ke padhna masnoon hai." }
    ],
    englishBullets: [
      { label: "Record in Sahifah Hammam", text: "Recorded verbatim within the ancient Sahifah of Hammam ibn Munabbih, affirming the sunnah of cooling the midday prayer." }
    ],
    summaryHinglish: "Sahifa Hammam qadeem tareen islami dastawez hai jo ahadees ki hifazat aur sehat ka la-jawab saboot hai.",
    summaryEnglish: "The Sahifah of Hammam provides one of the earliest preserved written manuscripts testifying to hadith authenticity."
  },
  {
    id: 240,
    narrator: "Riwayat hai: Sayyidina Abu Dharr al-Ghifari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Dharr al-Ghifari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Safar Mein Zohar Ki Azaan Ka Waqia", text: "Hum Rasoolullah (ﷺ) ke sath ek safar mein the. Mu'azzin ne Zohar ki azaan deni chahi to aapne farmaya: 'Abriď' (thanda hone do). Usne phir azaan deni chahi to farmaya: 'Abriď' (thanda hone do)." },
      { label: "Teele Ka Saya Barabar Hona", text: "Yahan tak ke humne teelon (hillocks) ke saaye unke barabar dhalte dekhe, phir aapne azaan ki ijazat di aur namaz padhai." }
    ],
    englishBullets: [
      { label: "The Journey with Abu Dharr", text: "We accompanied the Prophet (ﷺ) on a journey. The caller intended to proclaim the adhan for Dhuhr, but the Prophet instructed: 'Wait until it cools'. The caller attempted again, and the Prophet repeated: 'Wait until it cools'." },
      { label: "Shadow of Hillocks Lengthening", text: "We waited until the shadows of the mounds and hillocks lengthened noticeably across the desert floor; only then did he permit the call and lead prayer." }
    ],
    summaryHinglish: "Safar mein dhoop ki jalan se bachne ke liye Zohar ko saya phailne tak taalna nabi ka amali tareeqa tha.",
    summaryEnglish: "Delaying Dhuhr during desert travel until sand dunes cast cooling shadows demonstrates practical prophetic mercy."
  }
];

let out = `// Sahih Muslim Book 5: Part 4 (Hadiths 181 to 240)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b5Part4Curated = {\n`;

for (const d of p4Definitions) {
  const hBulletsHtml = `<ul>\n${d.hinglishBullets.map(b => `  <li><strong>${b.label}:</strong> "${b.text}"</li>`).join('\n')}\n</ul>`;
  const eBulletsHtml = `<ul>\n${d.englishBullets.map(b => `  <li><strong>${b.label}:</strong> "${b.text}"</li>`).join('\n')}\n</ul>`;
  
  const hinglishText = `<p>${d.narrator.replace('Riwayat hai: ', '').replace(' se:', '')} bayan karte hain:</p>\n${hBulletsHtml}`;
  const englishText = `<p>${d.narratorEnglish.replace('Narrated by ', '').replace(':', '')} reported:</p>\n${eBulletsHtml}`;

  out += `  ${d.id}: {\n`;
  out += `    narrator: ${JSON.stringify(d.narrator)},\n`;
  out += `    narratorEnglish: ${JSON.stringify(d.narratorEnglish)},\n`;
  out += `    hinglishText: ${JSON.stringify(hinglishText)},\n`;
  out += `    englishText: ${JSON.stringify(englishText)},\n`;
  out += `    summaryMessage: ${JSON.stringify(d.summaryHinglish)},\n`;
  out += `    summaryMessageEnglish: ${JSON.stringify(d.summaryEnglish)}\n`;
  out += `  },\n`;
}

out += `};\n`;

fs.writeFileSync('scripts/curated-b5-part4.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b5-part4.mjs for 60 hadiths!');
