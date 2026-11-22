import fs from 'fs';

const allHadiths = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));
const h = (id) => allHadiths.find(x => x.id === id);

const p3Definitions = [
  {
    id: 111,
    narrator: "Riwayat hai: Sayyidina Sahl ibn Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Sahl ibn Sa'd As-Sa'idi (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Tashreef Aawari", text: "Abu Bakr namaz padha rahe the ke Rasoolullah (ﷺ) safoon ko cheerte hue aage tashreef laaye aur pehli saf mein khade ho gaye." },
      { label: "Taaliyan Bajana (Dastek)", text: "Logon ne dastek (taali) bajana shuru kiya taake Abu Bakr ko khabar ho. Abu Bakr namaz mein kisi taraf tawajjoh nahi karte the, magar jab dastek badh gayi toh dekha ke Nabi (ﷺ) tashreef laa chuke hain." }
    ],
    englishBullets: [
      { label: "Arrival of the Prophet", text: "While Abu Bakr was leading, the Prophet (ﷺ) walked through the rows until he reached the front row." },
      { label: "Clapping to Signal", text: "Worshippers clapped to alert Abu Bakr. He never glanced about in prayer, but when the clapping intensified, he turned and saw the Prophet (ﷺ)." }
    ],
    summaryHinglish: "Namaz mein namazi ka dhyan poori tarah Allah ki taraf hona chahiye jaisa Sayyidina Abu Bakr ka ma'mool tha.",
    summaryEnglish: "Total absorption in prayer was exemplified by Abu Bakr, who remained oblivious to surroundings until persistent signaling occurred."
  },
  {
    id: 112,
    narrator: "Riwayat hai: Sayyidina Sahl ibn Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Sahl ibn Sa'd As-Sa'idi (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ibn Abi Quhafa Ka Adab", text: "Nabi (ﷺ) ne Abu Bakr ko ishara farmaya ke imamat jari rakho, magar Abu Bakr ne dono haath utha kar Allah ki hamd bayan ki aur ultay paon peeche hat gaye. Nabi (ﷺ) ne aage badh kar namaz padhai." },
      { label: "Abu Bakr Ka Jawab", text: "Namaz ke baad Nabi (ﷺ) ne farmaya: 'Abu Bakr! Mere hukm ke baad tumhe kis cheez ne roka?' Unhone arz kiya: 'Abu Quhafa ke bete ke shayan-e-shaan nahi ke woh Rasoolullah (ﷺ) ke aage khada ho kar namaz padhaye!'" }
    ],
    englishBullets: [
      { label: "Humility of Abu Bakr", text: "The Prophet (ﷺ) gestured Abu Bakr to remain, but Abu Bakr raised his hands in praise of Allah, then stepped backward. The Prophet stepped forward and led." },
      { label: "Reverence for the Messenger", text: "The Prophet asked why he stepped back despite the command. Abu Bakr replied: 'It does not befit the son of Abu Quhafa to lead prayer in the presence of the Messenger of Allah!'" }
    ],
    summaryHinglish: "Sayyidina Abu Bakr ka yeh adab aur ahtiram qayamat tak ke mominon ke liye Rasoolullah (ﷺ) ki ta'zeem ka be-misaal namoona hai.",
    summaryEnglish: "Abu Bakr's deep reverence demonstrates that veneration of the Prophet (ﷺ) takes supreme precedence in Islamic etiquette."
  },
  {
    id: 113,
    narrator: "Riwayat hai: Sayyidina Mughirah ibn Shu'bah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Mughirah ibn Shu'bah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghazwa-e-Tabuk Ka Safar", text: "Ghazwa-e-Tabuk mein main Nabi (ﷺ) ke sath wudu ke liye gaya. Wapas aaye toh namaz khadi ho chuki thi aur Sayyidina Abdur-Rahman ibn Awf logon ko Fajr ki namaz padha rahe the." },
      { label: "Sahabi Ke Peeche Namaz", text: "Rasoolullah (ﷺ) ne Abdur-Rahman ibn Awf ke peeche dusri rakat mein iqtida farmai aur unke salam ke baad uth kar apni chhooti hui rakat mukammal farmai." }
    ],
    englishBullets: [
      { label: "Expedition of Tabuk", text: "During the Tabuk expedition, I accompanied the Prophet for wudu. Upon returning, Abdur-Rahman ibn Awf was already leading the Dawn prayer." },
      { label: "Prophet Praying Behind a Companion", text: "The Messenger of Allah (ﷺ) joined the second rak'ah behind Abdur-Rahman, and after Abdur-Rahman completed the Salam, the Prophet stood to complete his missed rak'ah." }
    ],
    summaryHinglish: "Rasoolullah (ﷺ) ka apne sahabi ke peeche namaz padhna Sayyidina Abdur-Rahman ibn Awf ki azeem fazeelat aur ummat ke liye aasaani ka saboot hai.",
    summaryEnglish: "The Prophet (ﷺ) praying behind his own companion honors Abdur-Rahman ibn Awf and confirms that latecomers complete missed rak'ahs after the Salam."
  },
  {
    id: 114,
    narrator: "Riwayat hai: Hamzah ibn Al-Mughirah se, unke walid Mughirah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Hamzah ibn Al-Mughirah, from his father Mughirah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sahaba Ka Darr Aur Nabi (ﷺ) Ka Tasalli Dena", text: "Sahaba ghabra gaye the ke Nabi (ﷺ) peeche namaz padh rahe hain, magar Nabi (ﷺ) ne farmaya: 'Tumne accha kiya aur theek waqt par namaz ada ki.'" }
    ],
    englishBullets: [
      { label: "Companions' Concern", text: "The Companions felt anxious upon noticing the Prophet praying as a follower, but he comforted them: 'You did well to establish prayer on time.'" }
    ],
    summaryHinglish: "Waqt par namaz ada karna itna ahem hai ke kisi ke aane ka be-ja intezar karne ke bajaye waqt par jama'at khadi karni chahiye.",
    summaryEnglish: "Performing prayer punctually at its prescribed hour outweighs waiting unnecessarily for late arrivals."
  },
  {
    id: 115,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mardon Ka Tasbih Aur Auraton Ka Dastek", text: "Rasoolullah (ﷺ) ne farmaya: 'Namaz mein agar koi baat pesh aaye (maslan imam bhool jaye), toh mardon ke liye 'SubhanAllah' kehna hai aur auraton ke liye haath par haath maarna (dastek/clapping) hai.'" }
    ],
    englishBullets: [
      { label: "Tasbih for Men, Clapping for Women", text: "The Messenger of Allah (ﷺ) said: 'Glorification (saying SubhanAllah) is for men, and clapping is for women when anything occurs during prayer.'" }
    ],
    summaryHinglish: "Imam ki ghalti par mard zaban se 'SubhanAllah' keh kar mutanabbah karein, jabke auratein haya ke pesh-e-nazar dastek se aagah karein.",
    summaryEnglish: "Men correct the Imam audibly by saying 'SubhanAllah', while women gently clap to preserve modesty in congregational prayer."
  },
  {
    id: 116,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Mukhtalif asanid se marwi hai ke namaz mein aagahi ke liye mardon ke liye tasbih aur auraton ke liye tasfeeq (clapping) muqarrar hai." }
    ],
    englishBullets: [
      { label: "Corroborated Alert Method", text: "Transmitted through parallel chains affirming the dual gender-specific methods of alerting the Imam." }
    ],
    summaryHinglish: "Deen-e-Islam ne ibadat mein har baat ke aadaab muqarrar farmaye hain.",
    summaryEnglish: "Islam establishes refined, distinct decorum for every eventuality that may arise in divine service."
  },
  {
    id: 117,
    narrator: "Riwayat hai: Muhammad ibn Rafi se, Abdur-Razzaq, Ma'mar aur Hammam ibn Munabbih ke hawale se:",
    narratorEnglish: "Narrated through Muhammad ibn Rafi, from Abdur-Razzaq, Ma'mar, via Hammam ibn Munabbih:",
    hinglishBullets: [
      { label: "Sahifa Hammam Ki Riwayat", text: "Sahifa Hammam mein Abu Hurairah (رضي الله عنه) se yahi hukm naqal hua hai ke mardon ke liye tasbih aur khawateen ke liye dastek hai." }
    ],
    englishBullets: [
      { label: "Sahifah of Hammam Corroboration", text: "Documented in the ancient manuscript of Hammam ibn Munabbih, affirming the distinction in congregational signals." }
    ],
    summaryHinglish: "Pakeezah tehreeri riwayaat sunnat ke har pehlu ki hifazat ka zameen hain.",
    summaryEnglish: "Early written scrolls confirm the unwavering preservation of Prophetic ritual norms."
  },
  {
    id: 118,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Peeth Ke Peeche Se Dekhna", text: "Rasoolullah (ﷺ) ne namaz padhayi, phir farmaya: 'Aye falan! Tum apni namaz acchi tarah kyun nahi padhte? Kya namazi yeh nahi dekhta ke woh kaise namaz padh raha hai? Woh toh apne liye padh raha hai!'" },
      { label: "Mojaza-e-Nabawi", text: "Aap (ﷺ) ne farmaya: 'Allah ki qasam! Main jis tarah samne dekhta hoon usi tarah apni peeth ke peeche se bhi tumhein dekhta hoon!'" }
    ],
    englishBullets: [
      { label: "Admonition for Proper Prayer", text: "The Prophet (ﷺ) led prayer and remarked: 'O so-and-so, why do you not perform your prayer properly? Does the worshipper not reflect how he prays, seeing he prays for his own soul?'" },
      { label: "Seeing from Behind", text: "He declared: 'By Allah, I see what is behind my back just as distinctly as I see what is before me!'" }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) ka peeth ke peeche se namaziyon ke ruku aur sujood ko dekhna Aapka azeem roohani o jismaani mo'jaza tha.",
    summaryEnglish: "The Prophet's miraculous ability to perceive the worshippers behind his back affirms his unique prophetic vision and spiritual vigilance."
  },
  {
    id: 119,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qibla Rukh Hone Ka Gumaan", text: "Aap (ﷺ) ne farmaya: 'Kya tum yeh samjhte ho ke mera rukh sirf Qibla ki taraf hai? Allah ki qasam! Mujh par na tumhara ruku posheeda hai na khushoo, main peeth peeche se bhi dekh raha hoon!'" }
    ],
    englishBullets: [
      { label: "Perceiving Khushu'", text: "He said: 'Do you assume my face is only toward the Qibla? By Allah, neither your bowing nor your inner humility is concealed from me; I see you from behind!'" }
    ],
    summaryHinglish: "Namaz mein zahiri arkaan ke sath sath dil ka khushoo aur huzoor-e-qalb laazmi hai.",
    summaryEnglish: "True prayer requires inner reverence (Khushu') alongside meticulous physical execution."
  },
  {
    id: 120,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ruku Aur Sujood Mukammal Karna", text: "Nabi Kareem (ﷺ) ne farmaya: 'Apne ruku aur sajdon ko poora karo; Allah ki qasam main peeth ke peeche se tumhare ruku aur sujood ko dekh raha hoon.'" }
    ],
    englishBullets: [
      { label: "Completing Bowing and Prostration", text: "The Messenger of Allah (ﷺ) commanded: 'Complete your bowing and prostration thoroughly; by Allah, I see you behind my back!'" }
    ],
    summaryHinglish: "Ruku aur sajday mein thoda sa waqt theherna aur kamar seedhi karna farz rukan ki takmeel hai.",
    summaryEnglish: "Pausing adequately in ruku and sujud to let the spine rest straight is essential to valid worship."
  },
  {
    id: 121,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Anas (رضي الله عنه) se ruku aur sujood ki takmeel ka hukm marwi hai." }
    ],
    englishBullets: [
      { label: "Reiteration of Excellence", text: "Reaffirms the prophetic imperative demanding full physical completion of each prayer posture." }
    ],
    summaryHinglish: "Jald-bazi chor kar itminan se namaz ada karna imaan ki alamat hai.",
    summaryEnglish: "Discarding haste in favor of calm devotion is the hallmark of genuine faith."
  },
  {
    id: 122,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Se Sabqat Ki Mumanat", text: "Rasoolullah (ﷺ) ne humein namaz padhai, phir hamari taraf rukh karke farmaya: 'Aye logo! Main tumhara Imam hoon, isliye ruku mein, sajday mein, qiyam mein aur namaz se phirte waqt mujh se pehle koi harkat mat karo!'" },
      { label: "Maut Aur Aakhirat Ka Dars", text: "Aap (ﷺ) ne farmaya: 'Main samne aur peeche dono taraf dekhta hoon. Us Zaat ki qasam Jiske qabze mein meri jaan hai! Agar tum woh dekh lete jo maine dekha hai toh tum bohot kam hanste aur bohot zyada rote!' Sahaba ne arz kiya: 'Aapne kya dekha?' Farmaya: 'Maine Jannat aur Jahannam ko dekha!'" }
    ],
    englishBullets: [
      { label: "Never Preempt the Imam", text: "The Prophet turned to us after prayer and said: 'O people, I am your Imam; do not precede me in bowing, prostrating, standing, or departing!'" },
      { label: "Beholding Paradise and Hell", text: "He declared: 'By Him in Whose Hand is my soul, if you beheld what I have seen, you would laugh little and weep much!' They asked: 'What did you see?' He answered: 'I saw Paradise and the Fire!'" }
    ],
    summaryHinglish: "Imam se aage badhna sakht mana hai; aur aakhirat, Jannat o Dozakh ki haqeeqat ko yaad rakhna dil ko narm aur ba-amal banata hai.",
    summaryEnglish: "Preceding the Imam is strictly prohibited; contemplating the sobering reality of Paradise and Hell softens hearts to genuine piety."
  },
  {
    id: 123,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is sanad se bhi Anas (رضي الله عنه) ki yahi hadith marwi hai jisme imam se pehle harkat na karne ki sakht hidayat hai." }
    ],
    englishBullets: [
      { label: "Parallel Transmission", text: "Reaffirms through an alternate chain the strict prohibition against preempting the Imam in any prayer motion." }
    ],
    summaryHinglish: "Itteba-e-imam namaz ka noor hai.",
    summaryEnglish: "Faithful obedience to the Imam is the radiant core of congregational prayer."
  },
  {
    id: 124,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Gadhay Ka Sar Banane Ki Waeed", text: "Rasoolullah (ﷺ) ne farmaya: 'Kya tum mein se woh shakhs jo imam se pehle apna sar utha leta hai is baat se nahi darta ke Allah Ta'ala uske sar ko gadhay (donkey) ka sar bana de, ya uski soorat ko gadhay jaisi soorat mein badal de?!'" }
    ],
    englishBullets: [
      { label: "Transformation into a Donkey's Head", text: "The Messenger of Allah (ﷺ) warned: 'Does not the one who raises his head before the Imam fear that Allah may transform his head into the head of a donkey, or his appearance into the appearance of a donkey?!'" }
    ],
    summaryHinglish: "Imam se pehle sar uthana itna bada jurm hai ke shariat ne is par chehra aur sar gadhay jaisa bigad jaane ki khaufnaak waeed bayan farmai hai.",
    summaryEnglish: "Raising one's head before the Imam is a severe transgression, warned with the terrifying threat of physical deformity into a donkey."
  },
  {
    id: 125,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Imam Se Sabqat Ka Anjam", text: "Is riwayat mein bhi Imam se pehle ruku ya sajday se sar uthane par soorat bigad jaane ka khauf dilaya gaya hai." }
    ],
    englishBullets: [
      { label: "Grave Consequence", text: "Corroborated with identical wording cautioning against the dreadful spiritual and physical retribution for preceding the leader." }
    ],
    summaryHinglish: "Namaz mein be-sabri shaitani harkat hai jo ajar ko zaya kar deti hai.",
    summaryEnglish: "Impatience in prayer is a satanic snare that nullifies the worshipper's reward."
  },
  {
    id: 126,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Mazbooti", text: "Mukhtalif asanid se is hadith ka marwi hona iske qata'ee aur ahem tareen waeed hone ka thos saboot hai." }
    ],
    englishBullets: [
      { label: "Rigorous Transmission", text: "Preserved across multiple independent paths, underlining the severe gravity of the admonition." }
    ],
    summaryHinglish: "Namaz mein adab aur intezar hi momin ka zevar hai.",
    summaryEnglish: "Reverence and patient composure remain the true adornments of the worshipper."
  },
  {
    id: 127,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aasmaan Ki Taraf Nazrein Uthana", text: "Rasoolullah (ﷺ) ne farmaya: 'Log namaz ke dauran aasmaan ki taraf apni nazrein uthane se baaz aa jayein, warna unki beenai (aankhon ki roshni) chheen li jayegi aur wapas nahi aayegi!'" }
    ],
    englishBullets: [
      { label: "Lifting Gaze to the Heavens", text: "The Messenger of Allah (ﷺ) warned: 'People must cease lifting their eyes toward the sky during prayer, or their eyesight will be snatched away and never returned!'" }
    ],
    summaryHinglish: "Namaz mein sajday ki jagah dekhna sunnat hai; aasmaan ki taraf dekhna adab ke khilaf hai aur andha hone ka khatra hai.",
    summaryEnglish: "Fixing one's gaze upon the place of prostration is Sunnah; looking upward violates reverence and risks blinding retribution."
  },
  {
    id: 128,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dua Mein Nazrein Uthana", text: "Rasoolullah (ﷺ) ne farmaya: 'Log namaz mein dua maangte waqt aasmaan ki taraf dekhne se baaz aa jayein, kahin aisa na ho ke unki aankhein chheen li jayein!'" }
    ],
    englishBullets: [
      { label: "Looking Up During Supplication", text: "The Messenger of Allah (ﷺ) cautioned: 'Let people avoid raising their eyes to the sky while supplicating in prayer, lest their sight be snatched away!'" }
    ],
    summaryHinglish: "Dua maangte waqt bhi aajzi aur nazrein jhuka kar khada hona maqbooliyat ka rasta hai.",
    summaryEnglish: "Supplicating with downward modesty and humility reflects the true posture of accepted prayer."
  },
  {
    id: 129,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sarkash Ghadon Ki Dumein", text: "Rasoolullah (ﷺ) hamare paas tashreef laaye aur farmaya: 'Kya baat hai ke main tumhein sarkash ghadon ki dumon ki tarah apne haath hilate hue dekhta hoon? Namaz mein sukoon aur waqar ikhtiyar karo!'" }
    ],
    englishBullets: [
      { label: "Tails of Restive Horses", text: "The Messenger of Allah (ﷺ) entered upon us and said: 'Why do I see you waving your hands like the tails of headstrong wild horses? Maintain serenity in prayer!'" }
    ],
    summaryHinglish: "Namaz ke dauran be-ja haath hilana aur harkat karna sakht mana hai; jism aur aaza ko bilkul saakin rakhna chahiye.",
    summaryEnglish: "Fidgeting or waving the hands during prayer is strictly censured; bodily stillness and dignity are obligatory."
  },
  {
    id: 130,
    narrator: "Riwayat hai: A'mash se, Musayyib aur Jabir ibn Samurah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through A'mash, from Musayyib, via Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is sanad mein bhi namaz mein haath hilane se mana karne aur sukoon ikhtiyar karne ka farman hai." }
    ],
    englishBullets: [
      { label: "Confirmation of Composure", text: "Affirms through another chain the explicit command to observe physical tranquility in worship." }
    ],
    summaryHinglish: "Sukoon-e-qalb ke sath sukoon-e-jism bhi namaz ka hissa hai.",
    summaryEnglish: "Peace of heart must be mirrored by physical stillness of the limbs in prayer."
  },
  {
    id: 131,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Salam Ke Waqt Haath Ka Ishara", text: "Jab hum Nabi (ﷺ) ke sath namaz padhte the, toh salam pherte waqt dono taraf haath se ishara karte the: 'As-Salamu Alaykum, As-Salamu Alaykum'." },
      { label: "Nabi (ﷺ) Ka Mana Farmana", text: "Rasoolullah (ﷺ) ne farmaya: 'Tum apne haathon se is tarah kyun ishara karte ho jaise sarkash ghadon ki dumein hon? Tumhare liye bas itna kaafi hai ke apni raan par haath rakhe raho aur daayein baayein apne bhai ko salam pher do!'" }
    ],
    englishBullets: [
      { label: "Gesturing with Hands at Salam", text: "When we prayed with the Prophet, we used to gesture with our hands to either side saying: 'As-Salamu Alaykum, As-Salamu Alaykum'." },
      { label: "Correction by the Prophet", text: "The Prophet (ﷺ) rebuked: 'Why do you gesture like tails of restive horses? It suffices to keep your hands on your thighs and turn your head right and left to greet your brother!'" }
    ],
    summaryHinglish: "Salam pherte waqt sirf gardan modna kafi hai; haath utha kar ya fiza mein hila kar salam karna mana hai.",
    summaryEnglish: "Turning the head to either side suffices for the concluding Salam; waving or lifting hands off the thighs is prohibited."
  },
  {
    id: 132,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضI الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Salam Pherne Ka Sunnat Tareeqa", text: "Nabi Kareem (ﷺ) ne farmaya: 'Tum mein se koi bas itna kare ke apne chehre ko daayein taraf phere aur phir baayein taraf phere, haath se koi harkat na kare.'" }
    ],
    englishBullets: [
      { label: "Turning the Face Peacefully", text: "The Prophet guided: 'Let each of you merely turn his face to the right and to the left, keeping his hands undisturbed.'" }
    ],
    summaryHinglish: "Namaz ki intahaa par chehre ka salam hi masnoon khathma hai.",
    summaryEnglish: "The peaceful turning of the countenance to right and left marks the authentic conclusion of prayer."
  },
  {
    id: 133,
    narrator: "Riwayat hai: Sayyidina Abu Mas'ud Al-Ansari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Mas'ud Al-Ansari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Kandhon Ko Chhoo Kar Saf Seedhi Karna", text: "Rasoolullah (ﷺ) namaz se pehle hamare kandhon ko chhoo kar saffein barabar farmate the aur farmate: 'Seedhe ho jao, aage peechay mat ho warna tumhare dilon mein ikhtilaf pad jayega!'" },
      { label: "Ilm Aur Samajh Walon Ka Aage Khada Hona", text: "Aap (ﷺ) ne farmaya: 'Tum mein se jo samajhdaar aur ba-ilm hain woh mere qareeb pehli saf mein khade hon, phir jo unke baad hain, phir jo unke baad hain.'" }
    ],
    englishBullets: [
      { label: "Touching Shoulders to Align Rows", text: "The Messenger of Allah (ﷺ) used to touch our shoulders before prayer, commanding: 'Align yourselves straight, do not be irregular lest your hearts become divided!'" },
      { label: "Men of Wisdom and Knowledge Nearest", text: "He instructed: 'Let those of wisdom, understanding, and knowledge among you stand closest to me in the front row, then those who follow them, then those who follow them.'" }
    ],
    summaryHinglish: "Saffon ki seedhayi dilon ke ittehad ka zameen hai; aur ahl-e-ilm ko imam ke peeche rehna chahiye taake zarurat par luqma ya imamat sambhal sakein.",
    summaryEnglish: "Physical row alignment preserves spiritual unity among hearts, while placing scholars close behind the Imam safeguards congregational integrity."
  },
  {
    id: 134,
    narrator: "Riwayat hai: Ibn Uyaina se, A'mash aur Abu Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ibn Uyaina, from A'mash, via Abu Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bazaaron Ka Shor", text: "Is riwayat mein Nabi (ﷺ) ne farmaya: 'Khabardar! Masajid mein bazaaron jaisa shor o ghul karne se bacho!'" }
    ],
    englishBullets: [
      { label: "Avoid Market Clamor in Mosques", text: "This narration adds the severe admonition: 'Beware of noisy tumult in the mosques resembling the clamor of the marketplaces!'" }
    ],
    summaryHinglish: "Masjid Allah ka ghar hai, yahan bazaaron jaisi baatein aur shor sharaba karna be-adbi hai.",
    summaryEnglish: "The mosque is a sanctuary of serenity where profane noise and marketplace commotion are strictly banned."
  },
  {
    id: 135,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Uloo-Al-Ahlam Wan-Nuha", text: "Rasoolullah (ﷺ) ne farmaya: 'Mere qareeb woh log khade hon jo aql, samajh aur deeni balke shaoor wale hon, phir unke baad aane wale, phir unke baad aane wale.'" }
    ],
    englishBullets: [
      { label: "Men of Intellect and Prudence", text: "The Messenger of Allah (ﷺ) reiterated: 'Let those who possess mature intellect and spiritual insight stand closest to me.'" }
    ],
    summaryHinglish: "Pehli saf mein ahl-e-ilm ka hona jama'at ke waqar aur zaroorat ke waqt qayam-muqami ke liye zaroori hai.",
    summaryEnglish: "Having learned elders in the front row ensures dignified leadership and immediate readiness to correct or succeed the Imam."
  },
  {
    id: 136,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Saffon Ka Seedha Karna", text: "Rasoolullah (ﷺ) ne farmaya: 'Apni saffein seedhi karo, kyunki saffon ka seedha karna namaz ke mukammal hone ka ahem hissa hai!'" }
    ],
    englishBullets: [
      { label: "Straightening Rows Completes Prayer", text: "The Messenger of Allah (ﷺ) said: 'Straighten your rows, for the straightening of rows is an integral part of the perfection of prayer!'" }
    ],
    summaryHinglish: "Saffon mein tedha-pan namaz ke nuqs ka baes banta hai; kandhe se kandha aur qadam se qadam milana sunnat hai.",
    summaryEnglish: "Crooked rows diminish the perfection of prayer; shoulder-to-shoulder alignment is essential to Islamic discipline."
  },
  {
    id: 137,
    narrator: "Riwayat hai: Sayyidina Anas ibn Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Anas ibn Malik (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qiyam-e-Salah Ka Hissa", text: "Is riwayat mein 'Min iqamatis-salah' (namaz ke qayam ka hissa) ke alfaaz marwi hain." }
    ],
    englishBullets: [
      { label: "Integral to Establishing Prayer", text: "Recorded with the phrasing: 'For straightening the rows is part of properly establishing the prayer.'" }
    ],
    summaryHinglish: "Saf seedhi kiye baghair namaz ka haq ada nahi hota.",
    summaryEnglish: "Proper row alignment is vital to the authentic establishment of congregational worship."
  },
  {
    id: 138,
    narrator: "Riwayat hai: Sayyidina Nu'man ibn Bashir (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Nu'man ibn Bashir (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Teeron Ki Tarah Seedha Karna", text: "Rasoolullah (ﷺ) hamari saffein is tarah seedhi farmate the jaise teeron ko seedha kiya jata hai, yahan tak ke Aapne mehsoos kiya ke humne yeh baat samajh li hai." },
      { label: "Ek Sahabi Ka Seena Aage Hona", text: "Ek din Aap khade hue aur takbeer kehne hi wale the ke ek shakhs ka seena saf se aage nikla hua dekha. Aap (ﷺ) ne farmaya: 'Allah ke bando! Apni saffein zaroor seedhi karo, warna Allah tumhare dilon (aur chehron) mein ikhtilaf daal dega!'" }
    ],
    englishBullets: [
      { label: "Straightening Rows Like Arrows", text: "The Messenger of Allah (ﷺ) straightened our rows meticulously as arrows are planed straight until he saw we fully grasped it." },
      { label: "A Man's Chest Protruding", text: "One day he was about to pronounce Takbir when he noticed a man's chest protruding out of alignment. He exclaimed: 'Servants of Allah, straighten your rows or Allah will cause dissension among your faces (hearts)!'" }
    ],
    summaryHinglish: "Zahiri saf mein zara sa aage peechay hona musalmano ke darmiyan dilon ke ikhtilaf aur na-ittefaqi ka sabab banta hai.",
    summaryEnglish: "Physical misalignment in the rows breeds emotional discord and internal hostility among believers."
  },
  {
    id: 139,
    narrator: "Riwayat hai: Sayyidina Nu'man ibn Bashir (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Nu'man ibn Bashir (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Dilon Ka Ikhtilaf", text: "Maine Rasoolullah (ﷺ) ko farmate suna: 'Apni saffein barabar karo warna Allah tumhare dilon ko mutafarriq (alag) kar dega!'" }
    ],
    englishBullets: [
      { label: "Discord of Hearts", text: "I heard the Prophet declare: 'Align your rows or Allah will certainly divide your hearts against one another!'" }
    ],
    summaryHinglish: "Musalmano ka jama'ati ittehad unki safoon ki yak-rangi se shuru hota hai.",
    summaryEnglish: "Communal unity and strength begin with uniform, unyielding discipline in the prayer lines."
  },
  {
    id: 140,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Farishton Ki Tarah Saf-Bandi", text: "Rasoolullah (ﷺ) ne farmaya: 'Kya tum is tarah saffein nahi baandhte jaise farishte apne Rab ke samne saffein baandhte hain?' Humne poocha: 'Farishte kaise saffein baandhte hain?'" },
      { label: "Pehli Saf Poori Karna", text: "Aap (ﷺ) ne farmaya: 'Woh pehli saffein pehle mukammal karte hain, aur saf ke andar mil-mil kar (baghair khala ke) khade hote hain!'" }
    ],
    englishBullets: [
      { label: "Rows Like the Angels", text: "The Prophet asked: 'Will you not align yourselves in rows as the angels align themselves before their Lord?' We asked: 'How do the angels align?'" },
      { label: "Completing the First Row", text: "He explained: 'They complete the initial rows first, and pack tightly shoulder-to-shoulder leaving no gaps!'" }
    ],
    summaryHinglish: "Namaz mein farishton ki misaal pesh farma kar shariat ne pehli saf ko pehle bharna aur darmiyan mein khali jagah na chhodna sikhaya.",
    summaryEnglish: "Modeling our rows upon the angelic hosts requires completing the front rows first and closing all gaps tightly."
  },
  {
    id: 141,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi farishton ki saf-bandi ki pairwi karne ka azeem dars marwi hai." }
    ],
    englishBullets: [
      { label: "Angelic Discipline", text: "Reaffirms the pristine celestial standard for structuring human congregational prayer lines." }
    ],
    summaryHinglish: "Namaz momin ko aasmaani shaoor aur nazm-o-zabt ata karti hai.",
    summaryEnglish: "The prayer endows believers with celestial discipline and profound collective harmony."
  },
  {
    id: 142,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Qur'ah (Qura-andazi) Daalna", text: "Rasoolullah (ﷺ) ne farmaya: 'Agar logon ko maloom ho jaye ke Azaan kehne aur pehli saf mein khade hone ka kitna azeem ajar hai, aur qur'ah daalne ke siwa koi rasta na mile, toh woh zaroor qur'ah daalein!'" },
      { label: "Pehle Aane Aur Isha o Fajr Ki Fazeelat", text: "Aap (ﷺ) ne farmaya: 'Agar woh jaante ke namaz ke liye awwal waqt aane mein kya ajar hai toh woh sabqat karte; aur agar Isha aur Fajr ki fazeelat jaan lete toh ghutno ke bal ghasit kar aate!'" }
    ],
    englishBullets: [
      { label: "Drawing Lots for First Row and Adhan", text: "The Prophet (ﷺ) declared: 'If people knew the immense reward in the Adhan and the first row, and found no way to obtain it except by drawing lots, they would draw lots!'" },
      { label: "Crawling for Isha and Fajr", text: "He added: 'If they knew the virtue of early arrival they would race for it; and if they knew what lies in Isha and Fajr, they would come even if crawling on hands and knees!'" }
    ],
    summaryHinglish: "Pehli saf aur azaan ki fazeelat itni be-baha hai ke agar lottery nikaalni pade toh insaan ko peeche nahi hatna chahiye.",
    summaryEnglish: "The spiritual reward of the Adhan and the first row is so magnificent that believers would vie for it through drawing lots."
  },
  {
    id: 143,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Azaan Aur Pehli Saf Ka Maqam", text: "Is sanad se bhi Abu Hurairah ki wahi riwayat marwi hai jisme qura-andazi aur ghutno ke bal aane ki fazeelat bayan hui hai." }
    ],
    englishBullets: [
      { label: "Eagerness for Divine Favor", text: "Transmitted via another sound chain highlighting the earnest competition for front-row proximity." }
    ],
    summaryHinglish: "Neki ke kaamo mein ek doosre par sabqat le jaana momin ka wasf hai.",
    summaryEnglish: "Competing eagerly in righteous deeds is an essential character trait of the true believer."
  },
  {
    id: 144,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Mukhtalif asanid se naqal hua hai ke pehli saf ka ajar Allah ke khazane mein nihayat be-misaal hai." }
    ],
    englishBullets: [
      { label: "Peerless Merit", text: "Corroborated across reliable authorities affirming the unmatched status of the first row." }
    ],
    summaryHinglish: "Pehli saf farishton ki nazron mein sabse zyada mehboob hai.",
    summaryEnglish: "The first row is most beloved in the sight of the descending angels."
  },
  {
    id: 145,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mardon Aur Auraton Ki Behtareen Saffein", text: "Rasoolullah (ﷺ) ne farmaya: 'Mardon ke liye sabse behtareen saf pehli hai aur sabse kam darje ki aakhri hai; aur auraton ke liye (jama'at mein mardon ke peeche) sabse behtareen saf aakhri hai aur sabse kam darje ki pehli hai!'" }
    ],
    englishBullets: [
      { label: "Best Rows for Men and Women", text: "The Messenger of Allah (ﷺ) stated: 'The best rows for men are the front ones and the least are the rear ones; while the best rows for women (behind men) are the rear ones and the least are the front ones!'" }
    ],
    summaryHinglish: "Shariat ne mard aur aurat ke darmiyan parde aur haya ko qayam rakhne ke liye auraton ki aakhri saf ko afzal qaraar diya taake be-hijabi se door rahein.",
    summaryEnglish: "To protect modesty and prevent physical intermingling, the rear rows were designated as most virtuous for women praying behind men."
  },
  {
    id: 146,
    narrator: "Riwayat hai: Suhail se, unke walid aur Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Suhail, from his father, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Haya Aur Parde Ka Nizam", text: "Is riwayat mein bhi mardon ki pehli aur auraton ki aakhri saf ke afzal hone ki qata'ee daleel hai." }
    ],
    englishBullets: [
      { label: "Modesty in Spatial Arrangement", text: "Affirms that gender separation in prayer spaces preserves purity of gaze and focus." }
    ],
    summaryHinglish: "Islam ibadat ke maqaam par bhi haya aur iffat ki poori hifazat karta hai.",
    summaryEnglish: "Islam meticulously safeguards chastity and spiritual concentration even inside sacred sanctuaries."
  },
  {
    id: 147,
    narrator: "Riwayat hai: Jarir se, Suhail aur Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Jarir, from Suhail, via Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Jarir ki sanad se bhi saffon ke darajaat aur ajar ki taqseem marwi hai." }
    ],
    englishBullets: [
      { label: "Harmonious Spatial Demarcation", text: "Reiterates the divine wisdom behind the spatial ordering of men's and women's prayer ranks." }
    ],
    summaryHinglish: "Shariat ke nizam-e-saf mein har ek ki sharafat aur ajar mehfooz hai.",
    summaryEnglish: "The sacred arrangement of prayer lines protects the honor and spiritual elevation of all worshippers."
  },
  {
    id: 148,
    narrator: "Riwayat hai: Sayyidina Sahl ibn Sa'd As-Sa'idi (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Sahl ibn Sa'd As-Sa'idi (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Tang Chadaron Ka Waqia", text: "Maine sahaba ko dekha ke woh tang tehband hone ki wajah se apne kapdon ko gardan par baandh kar bachon ki tarah namaz padhte the." },
      { label: "Auraton Ko Hukm", text: "Auraton se keh diya gaya tha ke jab tak mard sajday se uth kar seedhe na baith jayein, tum apna sar sajday se mat uthana taake be-pardagi na ho!" }
    ],
    englishBullets: [
      { label: "Tight Cloaks Tied Around Necks", text: "I saw men tying their lower garments around their necks like children due to tight fabrics while praying behind the Prophet." },
      { label: "Instruction to Women", text: "Women were instructed not to raise their heads from prostration until men had fully sat up, preventing any exposure of nakedness." }
    ],
    summaryHinglish: "Ibtidayi musalmano ki ghurbat ke bawajood shariat ne parde aur haya ke aala tareen aadaab qayam farmaye.",
    summaryEnglish: "Despite severe early poverty, the Prophetic community upheld extraordinary standards of modesty and visual privacy."
  },
  {
    id: 149,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Auraton Ko Masajid Se Na Rokna", text: "Rasoolullah (ﷺ) ne irshad farmaya: 'Allah ki bandiyon (auraton) ko Allah ki masajid mein aane se mat roko!'" }
    ],
    englishBullets: [
      { label: "Do Not Prevent Women from Mosques", text: "The Messenger of Allah (ﷺ) commanded: 'Do not prevent the female servants of Allah from entering the mosques of Allah!'" }
    ],
    summaryHinglish: "Auraton ko shar'ee aadaab aur parde ke sath masjid aane ki ijazat hai, unhein be-ja sakhti se rokna mana hai.",
    summaryEnglish: "Women are divinely entitled to attend mosques observing modesty; imposing arbitrary bans upon them violates Prophetic guidance."
  },
  {
    id: 150,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Raat Ke Waqt Masjid Ki Ijazat", text: "Nabi Kareem (ﷺ) ne farmaya: 'Jab tumhari auratein raat ke waqt masjid jaane ki ijazat maangein, toh unhein ijazat de diya karo.'" }
    ],
    englishBullets: [
      { label: "Permission for Night Prayers", text: "The Prophet (ﷺ) instructed: 'When your women ask permission to go to the mosque at night, grant them permission.'" }
    ],
    summaryHinglish: "Raat ki namazon (Isha aur Fajr) ke liye bhi aurat agar ijazat maange toh shohar ko ijazat deni chahiye.",
    summaryEnglish: "Husbands are exhorted to grant gracious permission when their wives seek to attend night and dawn congregational prayers."
  },
  {
    id: 151,
    narrator: "Riwayat hai: Mujahid se, Sayyidina Abdullah ibn Umar (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Mujahid, from Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Raat Ki Namaz Ki Ijazat", text: "Nabi (ﷺ) ne farmaya: 'Auraton ko raat ke waqt masjid jaane ki ijazat do.'" },
      { label: "Bilal (Ibn Umar Ke Bete) Ka Aitraz Aur Baap Ka Ghussa", text: "Ibn Umar ke bete Bilal ne kaha: 'Allah ki qasam! Hum toh unhein zaroor rokeinge taake woh ise fitna na banayein.' Ibn Umar itne shadeed ghusse mein aaye ke unhein aisi sakht jhidki di jo pehle kabhi na di thi aur farmaya: 'Main tumhe Rasoolullah (ﷺ) ka farman suna raha hoon aur tum kehte ho ke hum zaroor rokeinge?!'" }
    ],
    englishBullets: [
      { label: "Permission for Night Congregations", text: "The Prophet stated: 'Allow women to go to the mosques by night.'" },
      { label: "Ibn Umar Rebuking His Son", text: "His son Bilal exclaimed: 'By Allah, we will prevent them lest they make it a pretext!' Ibn Umar rebuked him with an unprecedented fury, shouting: 'I relate to you the word of the Messenger of Allah and you say by Allah we will prevent them?!'" }
    ],
    summaryHinglish: "Hadees-e-Rasool ke aage kisi zaati raaye ya darr ko lana jurm hai; Sahaba sunnat ke samne apni aulad ki gustaakhi bhi bardasht nahi karte the.",
    summaryEnglish: "Placing personal opinion against explicit Prophetic commands is intolerable; Companions fiercely defended Sunnah even against their own children."
  },
  {
    id: 152,
    narrator: "Riwayat hai: Salim se, unke walid Sayyidina Abdullah ibn Umar (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Salim, from his father Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Hadees Par Ghussa", text: "Salim ne bayan kiya ke mere walid ne Bilal se aisi naraazgi ka izhar kiya aur aakhri dam tak us se baat na ki kyunki usne Nabi (ﷺ) ke farman ke muqable mein qasam khayi thi." }
    ],
    englishBullets: [
      { label: "Steadfast Defense of Sunnah", text: "Salim recounted that his father refused to speak with his son for a prolonged time because he opposed the Prophetic decree." }
    ],
    summaryHinglish: "Sunnat-e-Nabawi ke sath sachchi wafaadari har rishtay par ghalib hoti hai.",
    summaryEnglish: "Loyalty to the Sunnah supersedes worldly kinship and familial affection."
  },
  {
    id: 153,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Auraton Ka Hissa", text: "Nabi Kareem (ﷺ) ne farmaya: 'Auraton ko masajid se unka hissa lene do jab woh ijazat maangein.'" }
    ],
    englishBullets: [
      { label: "Women's Share in the Mosques", text: "The Messenger of Allah (ﷺ) said: 'Allow women their rightful share of attendance in the mosques when they ask permission.'" }
    ],
    summaryHinglish: "Masajid mein ba-jama'at namaz aur ta'leem hasil karna auraton ka shar'ee haq hai.",
    summaryEnglish: "Access to congregational prayer and sacred learning within mosques is a recognized Islamic right for women."
  },
  {
    id: 154,
    narrator: "Riwayat hai: A'mash se, Mujahid aur Ibn Umar (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through A'mash, from Mujahid, via Ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi auraton ko masajid se na rokne ki taakeed bayan hui hai." }
    ],
    englishBullets: [
      { label: "Corroborated Injunction", text: "Affirms through another chain the explicit prohibition against barring women from places of worship." }
    ],
    summaryHinglish: "Deen-e-Islam aurat ko roohani taraqqi ke mawaqe faraham karta hai.",
    summaryEnglish: "Islam nurtures women's spiritual development through equitable access to congregational blessings."
  },
  {
    id: 155,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Umar (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Umar (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nafli Ijazat", text: "Shohar ko chahiye ke bila shar'ee wajh biwi ko masjid jaane se na roke." }
    ],
    englishBullets: [
      { label: "Spousal Cooperation", text: "Husbands are directed not to hinder their wives from communal worship without a valid legal cause." }
    ],
    summaryHinglish: "Neki ke kaamo mein biwi ki himmat-afzayi karna shohar ka kirdar hona chahiye.",
    summaryEnglish: "Supporting a spouse in righteous pursuits is an honorable duty in Muslim marital life."
  },
  {
    id: 156,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Khushbu Laga Kar Aane Ki Mumanat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jo aurat bakhur (loban/dhuni/itar) ki khushbu lagaye, woh hamare sath Isha ki aakhri namaz mein hargiz shareek na ho!'" }
    ],
    englishBullets: [
      { label: "No Perfume When Attending Mosques", text: "The Messenger of Allah (ﷺ) stated: 'Any woman who has scented herself with incense must not join us for the night prayer!'" }
    ],
    summaryHinglish: "Masjid aane wali aurat ke liye khushbu laga kar aana haram hai taake mardon ki tawajjoh mein fitna na ho; sadgi ke sath aana lazim hai.",
    summaryEnglish: "Wearing attractive perfumes when attending mosques is strictly forbidden for women to prevent distraction and maintain spiritual sanctity."
  },
  {
    id: 157,
    narrator: "Riwayat hai: Sayyidatuna Zainab As-Saqafiyyah (Sayyidina Ibn Mas'ud ki zauja) se:",
    narratorEnglish: "Narrated by Sayyidatuna Zainab As-Saqafiyyah (wife of Sayyidina Abdullah ibn Mas'ud):",
    hinglishBullets: [
      { label: "Isha Mein Khushbu Se Parhez", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi aurat Isha ki namaz ke liye masjid aaye toh woh khushbu ko haath tak na lagaye!'" }
    ],
    englishBullets: [
      { label: "Refraining from Scent", text: "The Prophet (ﷺ) instructed: 'When any one of you women comes to the mosque for Isha prayer, let her not touch any fragrance whatsoever!'" }
    ],
    summaryHinglish: "Ibadat mein aane ke liye khushbu se parhez aurat ki haya aur niyat ki pakeezgi ka imtehan hai.",
    summaryEnglish: "Abstaining from fragrance when attending public prayers tests the sincerity and modesty of female worshippers."
  },
  {
    id: 158,
    narrator: "Riwayat hai: Sayyidatuna Zainab (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Sayyidatuna Zainab (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Aam Masajid Ka Hukm", text: "Nabi (ﷺ) ne farmaya ke jab aurat kisi bhi namaz ke liye masjid jaaye toh khushbu laga kar na nikle." }
    ],
    englishBullets: [
      { label: "General Rule for All Prayers", text: "The Prophet generalized that whenever a woman departs for the mosque, she must refrain from wearing perfumes." }
    ],
    summaryHinglish: "Masjid Allah ki ibadat ki jagah hai, numayesh ya zeenat ka maqaam nahi.",
    summaryEnglish: "The mosque is a sanctuary for worship, not a venue for physical adornment or sensory display."
  },
  {
    id: 159,
    narrator: "Riwayat hai: Busr ibn Sa'id se, Sayyidatuna Zainab (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Busr ibn Sa'id, from Sayyidatuna Zainab (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Busr ibn Sa'id ne Zainab se yahi riwayat suni aur aage bayan farmai." }
    ],
    englishBullets: [
      { label: "Chain Confirmation", text: "Busr ibn Sa'id corroborated this vital injunction directly from the noble wife of Ibn Mas'ud." }
    ],
    summaryHinglish: "Sahabiyat ne deeni ahkaam ko bina jhujhak bayan kiya.",
    summaryEnglish: "Female Companions fearlessly transmitted intimate behavioral ethics to preserve pristine traditions."
  },
  {
    id: 160,
    narrator: "Riwayat hai: Amrah bint Abdur-Rahman se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Amrah bint Abdur-Rahman, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Zamaane Ka Badalna", text: "Sayyidatuna Aisha ne farmaya: 'Agar Rasoolullah (ﷺ) dekh lete jo nayi baatein auratein nikaal chuki hain, toh zaroor unhein masajid se rok dete jaise Bani Israel ki auraton ko rok diya gaya tha!'" },
      { label: "Bani Israel Ki Auratein", text: "Poocha gaya: 'Kya Bani Israel ki auraton ko masajid se roka gaya tha?' Farmaya: 'Haan, bila-shuba unhein rok diya gaya tha!'" }
    ],
    englishBullets: [
      { label: "Changed Times and Societal Shifts", text: "Aisha remarked: 'Had the Messenger of Allah (ﷺ) witnessed what women have newly introduced, he would certainly have prevented them from the mosques just as the women of the Children of Israel were prevented!'" },
      { label: "Banning Israelite Women", text: "She was asked: 'Were Israelite women barred?' She answered: 'Yes, indeed they were!'" }
    ],
    summaryHinglish: "Sayyidatuna Aisha ka yeh farman tabadduh (be-pardagi aur fitne) se bachne ke liye tha taake auratein apni haya ki hifazat karein.",
    summaryEnglish: "Aisha's observation served as a protective warning against vanity, insisting that women preserve the original purity of intention."
  },
  {
    id: 161,
    narrator: "Riwayat hai: Amrah bint Abdur-Rahman se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Amrah, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Fitne Se Bachao", text: "Is riwayat mein bhi Sayyidatuna Aisha ka zamaane ke badalne par fitne se hifazat ka dars darj hai." }
    ],
    englishBullets: [
      { label: "Safeguarding Against Corruption", text: "Reaffirms Aisha's profound sociological awareness in safeguarding feminine dignity from societal degeneration." }
    ],
    summaryHinglish: "Shariat ke maqasid mein fitne ka sadd-e-baab sabse ahem usool hai.",
    summaryEnglish: "Preventing moral degradation remains a paramount objective in Islamic legal philosophy."
  },
  {
    id: 162,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Al-Isra Ki Aayat Ka Nazool", text: "Allah Ta'ala ka farman: 'Wala tajhar bi-salatika wala tukhafit biha' (Na apni namaz ko zyaada zor se padho aur na bilkul aahista). Ibn Abbas ne farmaya: 'Yeh aayat us waqt nazil hui jab Rasoolullah (ﷺ) Makkah mein chhup kar namaz padhte the.'" },
      { label: "Mushrikeen Ki Gaaliyan", text: "Jab Aap zor se Quran padhte toh kuffar sun kar Quran ko, Allah ko aur Uske Rasool ko gaaliyan dete the! Isliye Allah ne farmaya: Itna zor se na padho ke kuffar gaaliyan dein, aur itna aahista bhi na padho ke tumhare sahaba na sun sakein; darmiyana rasta ikhtiyar karo!" }
    ],
    englishBullets: [
      { label: "Revelation of Surah Al-Isra", text: "Regarding the verse: 'Neither speak thy prayer aloud, nor speak it in a low tone, but seek a middle course between' (17:110). Ibn Abbas stated: 'This was revealed while the Prophet was secretly worshiping in Mecca.'" },
      { label: "Abuse by the Pagans", text: "When he recited aloud, the polytheists mocked and blasphemed the Qur'an and Allah. Allah commanded him not to recite so loudly as to incite insults, nor so softly that his companions could not hear, but to adopt a balanced middle path." }
    ],
    summaryHinglish: "Deen-e-Islam dawat aur ibadat mein hikmat aur aetedaal ka hukm deta hai taake Quran ki be-adbi na ho aur momin mutasir na hon.",
    summaryEnglish: "Islam commands wisdom and strategic moderation, avoiding provoking blasphemy while ensuring the faithful are spiritually nourished."
  },
  {
    id: 163,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Dua Mein Aetedaal", text: "Sayyidatuna Aisha ne farmaya ke yeh aayat 'Wala tajhar bi-salatika...' dua ke bare mein nazil hui: Yani dua mein na chillao aur na dil mein aisi posheeda rakho ke khud na sun sako, balki darmiyani aawaz rakho." }
    ],
    englishBullets: [
      { label: "Moderation in Supplication", text: "Aisha explained that the verse applies to supplication: neither shout your prayers nor conceal them inaudibly to yourself, but maintain a serene, audible middle tone." }
    ],
    summaryHinglish: "Dua mein na cheekhna chahiye aur na bilkul be-aawaz hona chahiye balki aajzi ke sath darmiyana andaz pasandeedah hai.",
    summaryEnglish: "Supplication is most pleasing when delivered in a humble, measured voice free from theatrical shouting or total muteness."
  },
  {
    id: 164,
    narrator: "Riwayat hai: Hisham ibn Urwah se, unke walid aur Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated through Hisham ibn Urwah, via his father, from Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi dua ke andar aetedaal aur darmiyani aawaz ikhtiyar karne ki wazahat hai." }
    ],
    englishBullets: [
      { label: "Balanced Invocation", text: "Reaffirms through Hisham the ethic of balanced volume in personal and collective prayer." }
    ],
    summaryHinglish: "Allah Ta'ala qareeb hai aur aahista maangi gayi dua ko bhi khoob sunta hai.",
    summaryEnglish: "Allah is ever Near, fully responsive to the softest, most tender whispers of the supplicant."
  },
  {
    id: 165,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Surah Al-Qiyamah Ka Nazool", text: "Rasoolullah (ﷺ) wahi ke nuzool ke waqt bohot mashaqqat mehsoos farmate the aur yaadasht mein mehfooz karne ke liye jaldi jaldi apne hont hilate the." },
      { label: "La Tuharrik Bihi Lisanaka", text: "Allah Ta'ala ne Surah Al-Qiyamah nazil farmai: 'La tuharrik bihi lisanaka lita'jala bih; inna alayna jam'ahu wa qur'anah' (Ise jaldi yaad karne ke liye apni zaban na hilao; iska jama karna aur padhwana Hamare zimme hai!). Uske baad jab Jibreel aate toh Nabi (ﷺ) khamoshi se sunte, aur unke jaane ke baad theek waise hi padh lete the!" }
    ],
    englishBullets: [
      { label: "Revelation of Surah Al-Qiyamah", text: "The Prophet (ﷺ) experienced great intensity during revelation, moving his lips rapidly to memorize the words." },
      { label: "Do Not Move Your Tongue in Haste", text: "Allah revealed: 'Move not your tongue concerning it to make haste therewith; upon Us is its collection and its recitation' (75:16-17). Thereafter, he listened silently to Gabriel, reciting it perfectly after Gabriel departed." }
    ],
    summaryHinglish: "Quran-e-Majeed ki mukammal hifazat aur Nabi (ﷺ) ke seene mein mehfooz rakhne ki zimmedari khud Khaliq-e-Kainat ne apne zimme li hai.",
    summaryEnglish: "The miraculous preservation and immaculate memorization of the Qur'an was directly guaranteed by Allah Himself."
  },
  {
    id: 166,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Wahi Ke Dauran Adab", text: "Ibn Abbas ne apne hont hila kar dikhaye jaise Saeed ibn Jubair ne hila kar dikhaye the, taake sunnat ka amali manzar mehfooz rahe." }
    ],
    englishBullets: [
      { label: "Physical Demonstration of Narration", text: "Ibn Abbas moved his lips demonstrating how Saeed ibn Jubair and the Prophet moved their lips during revelation." }
    ],
    summaryHinglish: "Sahaba aur tabiyeen ne Nabi (ﷺ) ke chehre aur honton ki harkaat tak ko azeem amanatdari se naqal kiya.",
    summaryEnglish: "Companions and successors replicated even subtle facial nuances to safeguard the living reality of revelation."
  },
  {
    id: 167,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Jinno Ka Aasmaan Se Roka Jaana", text: "Nabi (ﷺ) ki be'sat ke baad shayateen o jinno ko aasmaani khabrein churaane se rok diya gaya aur un par shohob-e-saqib (angare) phenke gaye." },
      { label: "Wadi-e-Nakhlah Mein Tilawat", text: "Jinno ne zameen ka chakkar lagaya taake maloom karein kya waqia hua hai. Nisibin ke jinn Wadi-e-Nakhlah pohanche jahan Rasoolullah (ﷺ) sahaba ko Fajr ki namaz padha rahe the. Unhone Quran suna toh pukaar uthe: 'Inna sami'na Qur'anan ajaba' (Beshak humne ek ajeeb o ghareeb Quran suna hai jo hidayat ka rasta dikhata hai, lihaza hum is par imaan laye!)." }
    ],
    englishBullets: [
      { label: "Jinn Blocked from Heaven", text: "Following the advent of prophethood, shooting meteors blocked the Jinn from eavesdropping on heavenly reports." },
      { label: "Encounter at Wadi Nakhlah", text: "Investigating across the earth, Jinn reached Wadi Nakhlah where the Prophet was leading Fajr prayer. Hearing the Qur'an, they cried: 'Indeed, we have heard an astounding Qur'an guiding to truth, so we believe in it!'" }
    ],
    summaryHinglish: "Quran-e-Majeed ka aijaz itna be-panah tha ke jinno ki makhlooq ne Fajr ki ek qira'at sun kar baghair kisi sawal ke imaan qabool kar liya.",
    summaryEnglish: "The matchless majesty of the Qur'an was so compelling that the Jinn embraced faith upon hearing a single Fajr recitation."
  },
  {
    id: 168,
    narrator: "Riwayat hai: Dawood ibn Abi Hind se, Aamir Ash-Sha'bi aur Alqamah ke hawale se:",
    narratorEnglish: "Narrated through Dawood ibn Abi Hind, from Amir Ash-Sha'bi, via Alqamah:",
    hinglishBullets: [
      { label: "Ibn Mas'ud (رضي الله عنه) Ka Bayan", text: "Maine Abdullah ibn Mas'ud se pucha: 'Kya Lailat-ul-Jinn (jinno ki raat) mein tum mein se koi Nabi (ﷺ) ke sath tha?' Unhone farmaya: 'Hum mein se koi Aapke sath nahi tha.'" },
      { label: "Ghaib Hone Aur Talash Ka Waqia", text: "Nabi (ﷺ) ek raat Madina se achanak ghayab ho gaye. Humne wadiyon aur pahadon mein talash kiya aur socha ke Aapko shaheed kar diya gaya ya azeem hadsa ho gaya! Humne intehayi dardnaak raat guzari." },
      { label: "Subah Tashreef Aawari", text: "Subah Hira ki janib se Aap (ﷺ) tashreef laaye. Humne arz kiya: 'Ya Rasoolullah! Humne kitni be-chaini mein raat kaati.' Aap (ﷺ) ne farmaya: 'Mujhe jinno ka dawat-nama aaya tha, main unke paas gaya aur un par Quran ki tilawat farmai!'" }
    ],
    englishBullets: [
      { label: "The Night of the Jinn", text: "I asked Ibn Mas'ud if any Companion was present on the Night of the Jinn. He replied: 'None of us accompanied him.'" },
      { label: "Searching in Panic", text: "The Prophet vanished overnight; we scoured ravines and valleys fearing he had been assassinated or abducted, spending the most dreadful night." },
      { label: "Dawn Return from Hira", text: "At dawn he emerged from the direction of Hira. When we shared our agony, he explained: 'A caller from the Jinn came to me; I visited them and recited the Qur'an before them!'" }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) insaan aur jinnat tamam makhlooaat ke liye Rehmat-ul-lil-Aalameen ban kar tashreef laaye the.",
    summaryEnglish: "Prophet Muhammad (ﷺ) was sent as a universal Mercy to all conscious creations, encompassing both humankind and the Jinn."
  },
  {
    id: 169,
    narrator: "Riwayat hai: Dawood se, Sha'bi aur Alqamah ke hawale se:",
    narratorEnglish: "Narrated through Dawood, from Sha'bi, via Alqamah:",
    hinglishBullets: [
      { label: "Haddi Aur Leed (Gobar) Ki Ghiza", text: "Jinno ne Nabi (ﷺ) se khane ka poocha toh Aapne farmaya: 'Har woh haddi jis par Allah ka naam liya gaya ho tumhare haathon mein gosht se bhar jayegi, aur janwaron ki leed tumhare janwaron ki ghiza banegi.' Isliye Aapne farmaya: 'Haddi aur gobar se istinja na karo kyunki yeh tumhare jinn bhaiyon ki ghiza hai!'" }
    ],
    englishBullets: [
      { label: "Provisions for the Jinn", text: "The Jinn requested sustenance. The Prophet declared: 'Every bone upon which Allah's name was mentioned will yield flesh in your hands, and dung will serve as feed for your beasts. So do not cleanse after toilet relief with bones or dung, for they are food for your brethren!'" }
    ],
    summaryHinglish: "Islam ghaibi makhlooq ke huqooq aur unki ghiza ka bhi ahtiram sikhata hai; haddi ya gandagi se istinja karna mana hai.",
    summaryEnglish: "Islam respects the sustenance of unseen creations, strictly forbidding using bones or dung for post-toilet cleansing."
  },
  {
    id: 170,
    narrator: "Riwayat hai: Ismail ibn Abi Khalid se, Ash-Sha'bi aur Abdullah ibn Mas'ud (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ismail ibn Abi Khalid, from Ash-Sha'bi, via Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi jinno ki dawat aur Nabi (ﷺ) ke unhein deen sikhane ka zikr hai." }
    ],
    englishBullets: [
      { label: "Mission to the Jinn", text: "Corroborates the Prophet's solitary nocturnal mission preaching monotheism directly to the Jinn community." }
    ],
    summaryHinglish: "Nabi (ﷺ) ka deen tamam aalamon aur makhlooqon par haawi hai.",
    summaryEnglish: "The Prophetic message encompasses all realms of reality without boundary."
  },
  {
    id: 171,
    narrator: "Riwayat hai: Abdullah ibn Mas'ud (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Mas'ud (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ki Hifazat Ka Daira", text: "Ibn Mas'ud ne bataya ke Nabi (ﷺ) ne unke gird zameen par ek lakeer (kheench kar) daira banaya tha aur farmaya tha: 'Jab tak main na aaoon is lakeer se bahar mat nikalna!'" }
    ],
    englishBullets: [
      { label: "Protective Boundary", text: "Ibn Mas'ud recounted that the Prophet drew a line in the sand around him, warning: 'Do not step beyond this circle until I return!'" }
    ],
    summaryHinglish: "Ghaibi quwwaton ke darmian Nabi (ﷺ) ne sahaba ki hifazat ke liye roohani hisaar qayam farmaya.",
    summaryEnglish: "The Prophet established a spiritual barrier protecting his companion amidst potent supernatural forces."
  },
  {
    id: 172,
    narrator: "Riwayat hai: Ma'n ibn Abdur-Rahman se, unke walid ke hawale se:",
    narratorEnglish: "Narrated by Ma'n ibn Abdur-Rahman, from his father:",
    hinglishBullets: [
      { label: "Darakht Ka Khabar Dena", text: "Maine Masruq se poocha ke Nabi (ﷺ) ko jinno ke aane ki khabar kisne di thi? Unhone farmaya ke Ibn Mas'ud ne bataya ke ek darakht ne Nabi (ﷺ) ko jinno ki aamad ki khabar di thi!" }
    ],
    englishBullets: [
      { label: "Tree Announcing the Jinn", text: "I asked Masruq who informed the Prophet of the Jinn's arrival. He cited Ibn Mas'ud: 'A tree informed the Messenger of Allah of their presence!'" }
    ],
    summaryHinglish: "Darakht ka bol kar Nabi (ﷺ) ko khabar dena Aapki nubuwwat ka azeem mo'jaza hai.",
    summaryEnglish: "The tree vocalizing and alerting the Prophet stands as a wondrous miracle attesting to his cosmic authority."
  },
  {
    id: 173,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zohar Ki Qira'at Ka Andaza", text: "Hum Rasoolullah (ﷺ) ke Zohar aur Asr ke qiyam ka andaza lagate the: Aap Zohar ki pehli do rakaton mein itna lamba qiyam farmate the jitni Surah As-Sajdah (30 aayatein) hoti hain." },
      { label: "Aakhri Do Rakat Aur Asr", text: "Aakhri do rakaton mein uska aadha (15 aayatein), aur Asr ki pehli do rakaton mein takhmeenan 15 aayatein aur aakhri do rakaton mein uska aadha qiyam farmate the." }
    ],
    englishBullets: [
      { label: "Estimating Length of Dhuhr", text: "We estimated the Prophet's standing in Dhuhr and Asr: In the first two rak'ahs of Dhuhr he stood for the duration of reciting Surah As-Sajdah (roughly thirty verses)." },
      { label: "Subsequent Rak'ahs and Asr", text: "In the final two rak'ahs he stood for half that (fifteen verses), and in the first two rak'ahs of Asr roughly fifteen verses, and half that in the last two." }
    ],
    summaryHinglish: "Zohar ki pehli rakaton ko lamba karna taake door se aane wale namaz mein shareek ho sakein sunnat-e-nabawi hai.",
    summaryEnglish: "Lengthening the initial rak'ahs of Dhuhr allows distant congregants time to join the congregation."
  },
  {
    id: 174,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Baqee' Ja Kar Wapas Aana", text: "Nabi (ﷺ) Zohar ki pehli rakat itni lambi farmate the ke koi shakhs Baqee' (qabristan) jaata, apni hajat poori karta, ghar aakar wudu karta aur masjid aata tab bhi Nabi (ﷺ) pehli hi rakat mein hote the!" }
    ],
    englishBullets: [
      { label: "Going to Baqi' and Returning", text: "The Prophet lengthened the first rak'ah of Dhuhr so substantially that a man could walk to Al-Baqi', attend to bodily needs, return home, perform wudu, and enter the mosque while the Prophet remained in the first rak'ah!" }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) ummat ke logon ki sehoolat aur namaz mein shamil hone ka kitna azeem lehaaz farmate the.",
    summaryEnglish: "The Prophet demonstrated profound pastoral consideration, prolonging the first rak'ah so worshippers could catch the full prayer."
  },
  {
    id: 175,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi 30 aayaton ke barabar Zohar ke qiyam aur takhmeene ka zikr hai." }
    ],
    englishBullets: [
      { label: "Thirty Verses Estimate", text: "Corroborates the thirty-verse benchmark for the first half of Dhuhr prayer." }
    ],
    summaryHinglish: "Zohar ki namaz mein sakoon aur itminan se tilawat karna afzal hai.",
    summaryEnglish: "Reciting with tranquility and unhurried deliberation in Dhuhr prayer is highly recommended."
  },
  {
    id: 176,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Zohar Aur Asr Ki Suratein", text: "Rasoolullah (ﷺ) Zohar mein 'Wallayli idha yaghsha' (Surah Al-Layl) jaisi suratein padhte the, aur Asr mein bhi isi tarah padhte the, jabke Fajr mein is se lambi tilawat farmate the." }
    ],
    englishBullets: [
      { label: "Surahs in Dhuhr and Asr", text: "The Messenger of Allah (ﷺ) recited chapters comparable to 'By the night when it covers' (Surah Al-Layl) in Dhuhr and Asr, while reciting longer portions in Fajr." }
    ],
    summaryHinglish: "Zohar aur Asr mein Awsat-e-Mufassal (darmiyani suratein) padhna sunnat-e-nabawi hai.",
    summaryEnglish: "Reciting medium-length chapters (Awsat al-Mufassal) in Dhuhr and Asr is the authentic Sunnah."
  },
  {
    id: 177,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Samurah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sabbihisma Rabbikal A'la", text: "Nabi Kareem (ﷺ) Zohar mein 'Sabbihisma Rabbikal A'la' aur Asr mein bhi aisi hi suratein tilawat farmate the." }
    ],
    englishBullets: [
      { label: "Surah Al-A'la in Dhuhr", text: "The Prophet (ﷺ) recited 'Glorify the name of your Lord the Most High' (Surah Al-A'la) in Dhuhr and similar lengths in Asr." }
    ],
    summaryHinglish: "Qira'at mein tanawwu (varieties of surahs) ikhtiyar karna namaz mein dilchaspi aur roohaniyet barqarar rakhta hai.",
    summaryEnglish: "Varying Qur'anic selections in prayers enriches spiritual freshness and reflection."
  },
  {
    id: 178,
    narrator: "Riwayat hai: Simak ibn Harb se, Sayyidina Jabir ibn Samurah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Simak ibn Harb, from Sayyidina Jabir ibn Samurah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Asr Mein Takhfeef", text: "Asr ki namaz mein Zohar ke muqable mein qira'at ko kuch halka rakha jata tha." }
    ],
    englishBullets: [
      { label: "Brevity in Asr", text: "Asr prayer recitation was measured somewhat shorter than Dhuhr to suit afternoon responsibilities." }
    ],
    summaryHinglish: "Asr ke waqt logon ke kaarobaar aur thakawat ka lehaaz shariat ki aasaaniyon mein se hai.",
    summaryEnglish: "Tailoring Asr prayer lengths accommodates afternoon fatigue and economic occupations."
  },
  {
    id: 179,
    narrator: "Riwayat hai: Sayyidina Abu Qatadah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Qatadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Pehli Do Rakat Aur Aakhri Do Rakat Ka Farq", text: "Rasoolullah (ﷺ) Zohar ki pehli do rakaton mein Surah Fatiha aur do suratein padhte the aur baaz auqat aayat ki aawaz humein suna dete the. Aur aakhri do rakaton mein sirf Surah Fatiha par iktifa farmate the." }
    ],
    englishBullets: [
      { label: "Recitation Sequence Across Rak'ahs", text: "The Prophet (ﷺ) recited Al-Fatiha and two surahs in the first two rak'ahs of Dhuhr, occasionally letting us hear a verse audibly; in the final two rak'ahs he recited only Surah Al-Fatiha." }
    ],
    summaryHinglish: "Farz namazon ki pehli do rakaton mein Fatiha ke sath surah milana aur aakhri do rakaton mein sirf Fatiha padhna sunnat-e-nabawi ka mustanad qanoon hai.",
    summaryEnglish: "Combining a surah with Al-Fatiha in the first two rak'ahs and reciting Al-Fatiha alone in the final two is the definitive Sunnah."
  },
  {
    id: 180,
    narrator: "Riwayat hai: Sayyidina Abu Qatadah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Qatadah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Asr Aur Subah Ki Qira'at", text: "Is riwayat mein wazahat hai ke Asr mein bhi pehli do rakaton mein Fatiha aur surah hoti thi, aur Subah (Fajr) ki pehli rakat ko dusri se lamba farmate the." }
    ],
    englishBullets: [
      { label: "Prolonging First Rak'ah of Dawn", text: "Confirmed that in Asr he recited Al-Fatiha and a surah in the first two rak'ahs, while consistently making the first rak'ah of Fajr longer than the second." }
    ],
    summaryHinglish: "Har namaz ki pehli rakat ko dusri se kuch lamba karna masnoon tareeqa hai.",
    summaryEnglish: "Making the first rak'ah slightly longer than the second is an established universal Sunnah across all prayers."
  }
];

let out = `// Sahih Muslim Book 4: Part 3 (Hadiths 111 to 180)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b4Part3Curated = {\n`;

for (const d of p3Definitions) {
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

fs.writeFileSync('scripts/curated-b4-part3.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b4-part3.mjs for 70 hadiths!');
