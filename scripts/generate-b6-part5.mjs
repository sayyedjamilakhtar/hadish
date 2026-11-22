import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b6_all_src`);
  return found;
}

const part5Data = {
  256: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Sabse Mehboob Amal", text: "Rasoolullah (ﷺ) se poocha gaya: 'Allah Ta'ala ke nazdeek kaun sa nek amal sabse zyada mehboob hai?' Aapne farmaya: '{أَدْوَمُهُ وَإِنْ قَلَّ} (Woh amal jo hamesha mudawamat ke sath kiya jaye, khwah miqdar mein thoda hi kyun na ho).'" }
    ],
    summaryMessage: "Allah ke huzoor a'maal ki kasrat se zyada un par isteqamat aur musalsal pabandi mehboob hai.",
    summaryMessageEnglish: "Perpetual consistency in righteous deeds, even when small in quantity, holds far greater divine favor than fleeting bursts of worship."
  },
  257: {
    hinglishNarrator: "Riwayat hai: Sayyidina Alqama (رحمة الله عليه) se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Daaimi Ma'mool", text: "Maine Ummul Momineen Sayyidatuna Aisha se poocha: 'Rasoolullah (ﷺ) ka amal kaisa tha? Kya Aap kisi khas din ko ibadat ke liye makhsoos farmate the?' Unhone farmaya: 'Nahi! Aapka har amal hamesha daaimi (musalsal barqarar rehne wala) hota tha; aur tum mein se kaun hai jo us mashaqqat ko bardasht kar sake jise Rasoolullah (ﷺ) bardasht farmate the?!'" }
    ],
    summaryMessage: "Nabi (ﷺ) ka har roz ibadat aur zikr mein guzar jata tha; Aap kisi khas din ke mohtaaj na the balke zindagi bhar ka ma'mool yaksaal tha.",
    summaryMessageEnglish: "The Prophet's devotional lifestyle was an unbroken continuum of worship, transcending specific days through steadfast daily dedication."
  },
  258: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Taqat Ke Mutabiq Amal", text: "Rasoolullah (ﷺ) ne farmaya: 'Utna hi amal apne oopar laazim karo jitni tum mein taqat hai; kyunke Khuda ki qasam, Allah Ta'ala sawab dene se nahi uktaata yahan tak ke tum khud thak kar ukta na jao! Aur Allah ko sabse mehboob woh deen o amal hai jis par aadmi hamesha qayam rahe.'" },
      { label: "Aisha (رضي الله عنها) Ka Amal", text: "Sayyidatuna Aisha jab koi amal shuru farmateen to use hamesha ke liye apna mamool bana leti theen." }
    ],
    summaryMessage: "Ibadat mein miyana-ravi (moderation) ikhtiyar karni chahiye taake thakawat ki wajah se silsila toot na jaye.",
    summaryMessageEnglish: "Spiritual moderation ensures longevity in devotion; taking on unsustainable ascetic burdens eventually leads to spiritual burnout."
  },
  259: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Masjid Mein Bandhi Hui Rassi", text: "Rasoolullah (ﷺ) masjid mein dakhil hue to dekha ke do sutoonon (pillars) ke darmiyan ek rassi bandhi hui hai. Aapne farmaya: 'Yeh rassi kaisi hai?' Sahaba ne arz kiya: 'Yeh Sayyidatuna Zainab ki rassi hai; jab woh namaz mein khadi khadi thak jati hain to iska sahara leti hain.'" },
      { label: "Nabi (ﷺ) Ka Hukm", text: "Rasoolullah (ﷺ) ne farmaya: 'Ise foran kholo! Tum mein se har shakhs us waqt tak namaz padhe jab tak usme chusti aur taazgi ho; aur jab thak jaye to use chahiye ke baith jaye!'" }
    ],
    summaryMessage: "Ibadat mein zabardasti aur be-ja takalluf mana hai; thakawat ke waqt baith jana ya aaram karna masnoon tareeqa hai.",
    summaryMessageEnglish: "Artificial contrivances to force exhausted bodies to remain standing contradict the spirit of prayer; rest should be taken when fatigue sets in."
  },
  260: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi nabi-e-akram ka rassi kholne aur chusti ke waqt namaz padhne ka hukm riwayat hua hai." }
    ],
    summaryMessage: "Khushoo aur dil ki haziri usi waqt naseeb hoti hai jab jism thaka hua aur uktaaya hua na ho.",
    summaryMessageEnglish: "Reverence and true presence of heart flourish only when the physical body remains rested and spiritually unburdened."
  },
  261: {
    hinglishNarrator: "Riwayat hai: Sayyidina Urwa bin Zubair se Sayyidatuna Aisha ke hawale se:",
    bullets: [
      { label: "Hawla' Bint Tuwayt Ka Waqia", text: "Sayyidatuna Hawla' bint Tuwayt mere pas se guzreen to maine unka zikr nabi se kiya ke log kehte hain yeh raat bhar soti nahi hain balke namaz padhti rehti hain! Rasoolullah (ﷺ) ne farmaya: 'Tehro! (Aisa na karo). Apne oopar utna hi amal laazim karo jitni tum mein taqat hai; Allah ajar dene se nahi thakta yahan tak ke tum khud na thak jao!'" }
    ],
    summaryMessage: "Raat bhar na sona aur jism ko bilkul aaram na dena na-pasandida hai; deen-e-Islam aasaani aur tawazun ka deen hai.",
    summaryMessageEnglish: "Total deprivation of sleep under the guise of piety is censured; Islam sanctifies wholesome physical balance and reasonable rest."
  },
  262: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Ibadat-Guzar Aurat Par Tanbih", text: "Nabi (ﷺ) mere pas tashreef laye jabke ek aurat mere pas baithi thi. Maine kaha yeh raat bhar nahi soti. Aapne tanbih farmate hue farmaya ke wahi amal mehboob hai jis par aadmi mudawamat kar sake." }
    ],
    summaryMessage: "Riya-kari aur ghulu se bach kar khamoshi se mustaqil amal karna qurb-e-ilahi ka rasta hai.",
    summaryMessageEnglish: "Steadfast, unostentatious devotion conducted within realistic capabilities draws the soul nearest to divine acceptance."
  },
  263: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Namaz Mein Oongh Aane Par Hukm", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se kisi ko namaz ki halat mein oongh (slumber) aane lage to use chahiye ke so jaye yahan tak ke uski neend door ho jaye; kyunke agar woh oonghte hue namaz padhega to ho sakta hai ke woh maghfirat mangna chahta ho magar neend ke ghalbe mein khud apne hi ko bura-bhala keh baithe!'" }
    ],
    summaryMessage: "Shadeed neend aur oongh ki halat mein namaz chhod kar so jana chahiye taake ghalat alfaz zaban se na nikal jayein.",
    summaryMessageEnglish: "Retiring to sleep when overcome by heavy drowsiness protects the worshipper from inadvertently uttering self-imprecations instead of prayers."
  },
  264: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Zaban Ka Ladkharana", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi raat ko namaz ke liye uthe aur neend ki wajah se Quran padhte hue uski zaban ladkharane lage aur use pata na chale ke woh kya keh raha hai, to use chahiye ke let kar so jaye!'" }
    ],
    summaryMessage: "Kalam-e-Ilahi ki ta'zeem ka taqaza hai ke use poore hosh-o-hawaas aur shaoor ke sath tilawat kiya jaye.",
    summaryMessageEnglish: "Reverence for the Quran mandates reciting with full mental lucidity; if sleep slurs the tongue, one must repose until clear-headed."
  },
  265: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Masjid Mein Tilawat Sunna", text: "Rasoolullah (ﷺ) ne raat ke waqt ek shakhs ko masjid mein Quran padhte suna to farmaya: '{يَرْحَمُهُ اللَّهُ لَقَدْ أَذْكَرَنِي آيَةً كَذَا وَكَذَا كُنْتُ أُسْقِطْتُهَا مِنْ سُورَةِ كَذَا وَكَذَا} (Allah Ta'ala us par raham farmaye! Usne mujhe falaan falaan aayat yaad dila di jo falaan surah mein se mere zehn se utar gayi thi).'" }
    ],
    summaryMessage: "Bashari taqaze ke tehat kisi aayat ka bhool jana nabi ke mansab-e-nubuwwat ke manafi nahi balke ummat ke liye shariat ka sabaq hai.",
    summaryMessageEnglish: "Temporary lapse of human memory in non-legislative moments reaffirms the Prophet's mortal nature while teaching the Ummah empathy."
  },
  266: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Misl Hadith", text: "Nabi Kareem (ﷺ) ne tilawat sun kar us sahabi ke liye rehmat ki dua farmai jisne aayat yaad dila di thi." }
    ],
    summaryMessage: "Quran sun kar neki aur bhalai yaad aane par tilawat karne wale ke liye dua-e-khair karna azeem sunnat hai.",
    summaryMessageEnglish: "Praying for divine mercy upon hearing another's Quranic recitation reflects sublime mutual affection among believers."
  },
  267: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Bandhe Hue Oont Ki Misaal", text: "Rasoolullah (ﷺ) ne farmaya: '{إِنَّمَا مَثَلُ صَاحِبِ الْقُرْآنِ كَمَثَلِ صَاحِبِ الإِبِلِ الْمُعَقَّلَةِ إِنْ عَاهَدَ عَلَيْهَا أَمْسَكَهَا وَإِنْ أَطْلَقَهَا ذَهَبَتْ} (Sahib-e-Quran yaani hafiz-e-quran ki misaal us shakhs jaisi hai jiske pas rassi se bandhe hue oont hon; agar woh unki nigrani aur dekhbhal karta rahe to unhe roke rakhta hai, aur agar rassi khol kar chhod de to woh bhaag jate hain!).'" }
    ],
    summaryMessage: "Quran Majeed ka daur aur dohrana hamesha laazmi hai; agar rozeana tilawat na ki jaye to hifz zehan se nikal jata hai.",
    summaryMessageEnglish: "The memorizer of the Quran is likened to the owner of hobbled camels: vigilant daily review retains them, while neglect leads to rapid escape."
  },
  268: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar se Musa bin Uqba ke zariye:",
    bullets: [
      { label: "Din Raat Tilawat Ka Nateeja", text: "Nabi Kareem (ﷺ) ne farmaya: 'Jab sahib-e-quran raat aur din ke auqaat mein Quran ki tilawat karta rehta hai to use yaad rehta hai; aur agar woh aisa na kare to use bhool jata hai.'" }
    ],
    summaryMessage: "Quran ki hifazat ka wahid raaz shab-o-roz ki namazon aur tilawat mein uska musalsal daur karna hai.",
    summaryMessageEnglish: "Sustaining Quranic memorization requires active weaving of verses into day and night prayers; abandonment guarantees loss."
  },
  269: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "'Main Bhool Gaya' Kehne Ki Karahat", text: "Rasoolullah (ﷺ) ne farmaya: 'Kitna bura hai un mein se kisi shakhs ka yeh kehna ke: 'Main falaan falaan aayat bhool gaya!' Balke haqeeqat yeh hai ke use bhula diya gaya hai (ghaflat ki saza ke taur par). Pas Quran ko dohraate raha karo; kyunke Khuda ki qasam, yeh logon ke seenon se bandhe hue oonton ke rassi todne se bhi zyada tezi se nikalta hai!'" }
    ],
    summaryMessage: "Quran bhoolne ko apni taraf nisbat karke aam baat samajhna bura hai; ghaflat se bachne ke liye musalsal daur karna laazim hai.",
    summaryMessageEnglish: "Cavalierly claiming 'I forgot a verse' is rebuked; verses depart through heedless neglect faster than unfastened camels flee."
  },
  270: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Kalaam-e-Ilahi Ka Daur", text: "Unhone farmaya: 'In muqaddas kitabon ka hamesha daur karte raho aur unhe taaza rakho; kyunke yeh oonton se bhi zyada tezi se bhaagti hain.'" }
    ],
    summaryMessage: "Hifz-e-Quran ki barkat ko baqi rakhne ke liye daur-e-quran ko zindagi ka lazmi hissa banana chahiye.",
    summaryMessageEnglish: "Constant systematic review of scripture preserves divine words firmly planted within the believer's chest."
  },
  271: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Mas'ud se teesri sanad se:",
    bullets: [
      { label: "Bura Hai Kehna", text: "Nabi (ﷺ) ne farmaya ke kitna bura hai kisi ka yeh kehna ke main falaan surah ya falaan aayat bhool gaya, balke use bhula diya gaya hai." }
    ],
    summaryMessage: "Quran ki aayat ka zehan se utar jana ghaflat aur be-ehtiyati ka nateeja hota hai jise door karna laazim hai.",
    summaryMessageEnglish: "The erasure of verses from memory stems from heedlessness; active renewal is an ongoing spiritual duty."
  },
  272: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Musa al-Ash'ari (رضي الله عنه) se:",
    bullets: [
      { label: "Qasam Ke Sath Hidayat", text: "Rasoolullah (ﷺ) ne farmaya: 'Is Quran ka hamesha dohraao karte raho! Us Zaat ki qasam jiske qabza-e-qudrat mein Muhammad (ﷺ) ki jaan hai, yeh seene se nikalne mein rassi se bandhe hue oont se bhi zyada tezi se bhaagne wala hai!'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ka qasam kha kar aagah farmana is baat ki azeem daleel hai ke hifz-e-quran ka tahaffuz intehai koshish mangta hai.",
    summaryMessageEnglish: "The Prophet's solemn oath highlights the immense discipline and unrelenting effort required to preserve memorized scripture."
  },
  273: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Khush-Ilhani Par Tawajjuh-e-Ilahi", text: "Rasoolullah (ﷺ) ne farmaya: '{مَا أَذِنَ اللَّهُ لِشَيْءٍ مَا أَذِنَ لِنَبِيٍّ حَسَنِ الصَّوْتِ يَتَغَنَّى بِالْقُرْآنِ يَجْهَرُ بِهِ} (Allah Ta'ala kisi cheez ko aisi tawajjuh aur pasandidagi se nahi sunta jaisa ke kisi khush-ilhan Nabi ko sunta hai jo buland aawaz se surili aawaz mein Quran ki tilawat karta hai!).'" }
    ],
    summaryMessage: "Khoobsoorat aur pur-soz aawaz mein Quran Majeed ki tilawat karna Allah Ta'ala ko intehai mehboob aur pasand hai.",
    summaryMessageEnglish: "Allah listens with profound divine favor to a prophet reciting the Quran melodiously with a resonant, beautiful voice."
  },
  274: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira se Ibn Shihab ke zariye:",
    bullets: [
      { label: "Surili Aawaz Se Tilawat", text: "Is sanad mein bhi wahi irshad naqal hua ke Allah Ta'ala khush-aawaz Nabi ki buland-khwani ko nihayat pasandidagi se sama'at farmata hai." }
    ],
    summaryMessage: "Quran Majeed ko acchi aur khoobsoorat aawaz se zeenat dena sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Beautifying the recitation of the Quran with an expressive, melodious cadence reflects noble prophetic heritage."
  },
  275: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se teesri sanad se:",
    bullets: [
      { label: "Misl Hadith", text: "Unhone Rasoolullah (ﷺ) ko yahi farmate suna ke Khuda kisi cheez ko itna pasand karke nahi sunta jitna nabi ki tilawat-e-quran ko sunta hai." }
    ],
    summaryMessage: "Tilawat mein khush-ilhani dil par asar karti hai aur sunne walon mein khauf-e-khuda bedar karti hai.",
    summaryMessageEnglish: "Melodious recitation touches human hearts, stirring profound reverence and spiritual awe in listeners."
  },
  276: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira se Ibn al-Had ke zariye:",
    bullets: [
      { label: "Sanad Ki Ta'eed", text: "Is sanad se bhi Nabi Kareem (ﷺ) ka wahi farman riwayat kiya gaya hai." }
    ],
    summaryMessage: "Ahadees ka mutaddid sanadon se aana is azeem fazilat ko roshan aur musallam banata hai.",
    summaryMessageEnglish: "Multiple authentic transmission lines illuminate the enduring virtue of beautifying Quranic recitation."
  },
  277: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se chauthi sanad se:",
    bullets: [
      { label: "Lafz 'Yataghanna'", text: "Huzoor (ﷺ) ne farmaya ke Allah Ta'ala us nabi ki qira'at ko sabse zyada sunta hai jo Quran ko khoob tarannum aur dard-bhari aawaz se padhta hai." }
    ],
    summaryMessage: "Dard-bhari aur saaf tilawat roohani sukoon aur anwaar ka darwaza kholti hai.",
    summaryMessageEnglish: "Poignant and heartfelt Quranic chanting unlocks spiritual serenity and divine illumination."
  },
  278: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira se paanchween sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi wahi mubarak alfaaz naqal kiye gaye hain." }
    ],
    summaryMessage: "Kalaam-e-Rabbani ka adab yeh hai ke use behtareen tareeqe aur pur-asar andaaz mein ada kiya jaye.",
    summaryMessageEnglish: "Revering divine revelation involves delivering its words with the utmost vocal care and dignified cadence."
  },
  279: {
    hinglishNarrator: "Riwayat hai: Sayyidina Buraida apne walid (رضي الله عنه) se:",
    bullets: [
      { label: "Abu Musa Ki Khoobsoorat Aawaz", text: "Rasoolullah (ﷺ) ne farmaya: '{لَقَدْ أُعْطِيَ عَبْدُ اللَّهِ بْنُ قَيْسٍ مِزْمَارًا مِنْ مَزَامِيرِ آلِ دَاوُدَ} (Beshak Abdullah bin Qais yaani Abu Musa al-Ash'ari ko Aal-e-Dawood ki surili bansurion mein se ek azeem sur aur khush-ilhani ata ki gayi hai!).'" }
    ],
    summaryMessage: "Sayyidina Dawood (عليه السلام) ki tarah khoobsoorat aur dard-bhari aawaz se Quran padhna azeem atiya-e-ilahi hai.",
    summaryMessageEnglish: "Possessing a melodious voice reminiscent of David's prophetic flutes represents an esteemed celestial endowment."
  },
  280: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Burda se Sayyidina Abu Musa al-Ash'ari (رضي الله عنه) ke hawale se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Qira'at Sunna", text: "Rasoolullah (ﷺ) ne farmaya: 'Kaash tum mujhe dekhte jab main kal raat tumhari qira'at sun raha tha! Tumhe to Aal-e-Dawood ke lahn mein se azeem husn bakhsha gaya hai.' Sayyidina Abu Musa ne arz kiya: 'Ya Rasoolallah! Agar mujhe khabar hoti ke Aap sun rahe hain, to main Aapke liye ise aur bhi zyada sanwaar kar aur khoobsoorat bana kar padhta!'" }
    ],
    summaryMessage: "Sahaba-e-kiram ka nabi-e-paak ke samne quran ko sanwaar kar pesh karne ka jazba unki azeem muhabbat aur adab ki daleel hai.",
    summaryMessageEnglish: "Abu Musa's longing to adorn his recitation further had he known the Prophet listened reveals profound love and devotion."
  },
  281: {
    hinglishNarrator: "Riwayat hai: Sayyidina Mu'awiya bin Qurra se Sayyidina Abdullah bin Mughaffal (رضي الله عنه) ke hawale se:",
    bullets: [
      { label: "Fatah-e-Makkah Ke Din Surah Al-Fath", text: "Unhone farmaya: 'Maine Fatah-e-Makkah ke din Rasoolullah (ﷺ) ko dekha jabke Aap apni oontni par sawaar the aur Surah Al-Fath ki tilawat farma rahe the; aur Aap usme tarjee' kar rahe the (yaani aawaz ko khoobsoorat andaaz mein ghumate hue 'aa-aa-aa' ki lay bana rahe the).'" }
    ],
    summaryMessage: "Fatah aur shandar kamyabi ke din Surah Al-Fath padhna aur tarjee' (surila thehrao) ke sath padhna masnoon amal hai.",
    summaryMessageEnglish: "Reciting Surah Al-Fath with melodic vibrato (Tarjee') upon his camel during the conquest of Makkah consecrated victory with sacred humility."
  },
  282: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mughaffal (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Tarjee' Ki Kaifiyat", text: "Ravi kehte hain agar log mere gird jama na ho jate to main tumhe Rasoolullah (ﷺ) ki wahi tarjee' nikaal kar sunata jo Aapne Surah Fath mein farmai thi." }
    ],
    summaryMessage: "Sahaba-e-kiram nabi-e-akram ki qira'at ke har lehje aur aawaz ke utaar-chadhaao ko hifz rakhte the.",
    summaryMessageEnglish: "The Companions retained exact vocal modulations and tonal nuances of prophetic recitation, eager to emulate every detail."
  },
  283: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mughaffal se Khalid al-Harith ke zariye:",
    bullets: [
      { label: "Safar Mein Tilawat", text: "Nabi Kareem (ﷺ) Fatah ke saal safar ki halat mein oontni par chalte hue Surah Fath thehar thehar kar padh rahe the." }
    ],
    summaryMessage: "Sawari par safar karte waqt Quran Majeed ki tilawat karna aur aawaz ko sanwaarna sunnat-e-huda hai.",
    summaryMessageEnglish: "Chanting sacred scripture while riding atop a mount en route sanctifies travel with rhythmic mindfulness."
  },
  284: {
    hinglishNarrator: "Riwayat hai: Sayyidina Bara' bin Azib (رضي الله عنه) se:",
    bullets: [
      { label: "Surah Kahf Aur Ghoda Ka Bhadakna", text: "Ek shakhs raat ko apne ghar mein Surah Al-Kahf padh raha tha aur uske pas do rassiyon se bandha hua ek ghoda tha. Achanak ek baadal (chaadar ki tarah) aaya aur us par saaya-fagan hone laga, aur qareeb se qareeb tar hota gaya jis se ghoda bidakne laga." },
      { label: "Sakeenah Ka Nuzool", text: "Subah us shakhs ne Rasoolullah (ﷺ) se yeh waqia arz kiya. Huzoor (ﷺ) ne farmaya: '{تِلْكَ السَّكِينَةُ تَنَزَّلَتْ بِالْقُرْآنِ} (Yeh wahi Sakeenah yaani itminan-o-rehmat thi jo Quran ki tilawat ki barkat se nazil hui thi!).'" }
    ],
    summaryMessage: "Quran Majeed ki tilawat par aalam-e-baala se sakeenah aur noorani badal nazil hote hain jinhe janwar bhi mehsus karte hain.",
    summaryMessageEnglish: "Reciting Surah Al-Kahf invites visible descent of tranquility (Sakinah) from the celestial realm, perceived even by animals."
  },
  285: {
    hinglishNarrator: "Riwayat hai: Sayyidina Bara' bin Azib (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Waqia", text: "Unhone zikr kiya ke jab ghoda bhadakne laga to us shakhs ne salam phera aur dekha ke ek saaye-daar noor us par chhaya hua hai jo aasmaan ki taraf chala gaya." }
    ],
    summaryMessage: "Quran-e-Kareem ki aazmat aisi hai ke uske sath farishte aur sakeenah zameen par utarte hain.",
    summaryMessageEnglish: "Celestial tranquility descends in canopy-like formations around righteous reciters, illuminating the earth with divine presence."
  },
  286: {
    hinglishNarrator: "Riwayat hai: Sayyidina Bara' bin Azib se teesri sanad se:",
    bullets: [
      { label: "Sanad Ki Riwayat", text: "Is sanad se bhi wahi waqia mukhtasar alfaz ke sath naqal kiya gaya hai." }
    ],
    summaryMessage: "Kalaam-e-Pak ke sath aalam-e-ghaib ki nematon ka nuzool barhaqq aur yaqeeni hai.",
    summaryMessageEnglish: "Unseen celestial mercies demonstrably descend upon sacred recitations, confirming the transcendent truth of scripture."
  },
  287: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri se Sayyidina Usaid bin Hudair (رضي الله عنه) ke hawale se:",
    bullets: [
      { label: "Khajoor Ke Baagh Mein Farishton Ka Nuzool", text: "Sayyidina Usaid bin Hudair raat ko apne khalehan (baagh) mein Surah Al-Baqarah padh rahe the ke unka ghoda uchhalne laga. Unhone padhna band kiya to ghoda shant ho gaya, phir padha to ghoda phir koodne laga. Unka chhota beta Yahya qareeb soya tha to unhe darr hua ke kahin kuchal na jaye." },
      { label: "Chiraghon Jaisi Sham'ein", text: "Unhone aasmaan ki taraf dekha to ek saibaan jaisa noor nazar aaya jisme chiraghon jaisi chamak thi jo aasmaan mein chali gayi. Subah Nabi (ﷺ) ne farmaya: 'Usaid! Tum padhte rehte! Woh farishte the jo tumhari aawaz sun kar qareeb aaye the; agar tum subah tak padhte rehte to log apni aankhon se unhe dekh lete aur woh unse posheedah na hote!'" }
    ],
    summaryMessage: "Quran-e-Majeed ki tilawat farishton ko zameen par kheench laati hai; kashf aur anwaar ki yeh azeem tajalli Sahaba-e-kiram ke liye chashm-deed thi.",
    summaryMessageEnglish: "Angels descended in canopy formations like glowing lamps to listen to Usaid's recitation; had he continued, daylight spectators would have gazed upon them."
  },
  288: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Musa al-Ash'ari (رضي الله عنه) se:",
    bullets: [
      { label: "Char Qism Ke Logon Ki Misaal", text: "Rasoolullah (ﷺ) ne farmaya: '1. Quran padhne wale momin ki misaal Utrujjah (turanj/lemu) jaisi hai jiska maza bhi lazeez hai aur khushboo bhi pyari hai. 2. Quran na padhne wale momin ki misaal Khajoor jaisi hai jisme khushboo nahi magar maza meetha hai. 3. Quran padhne wale munafiq ki misaal Raihana (chambeli/phool) jaisi hai jiski khushboo to acchi hai magar maza kadwa hai. 4. Aur Quran na padhne wale munafiq ki misaal Hanzalah (indrayan/kod-tumba) jaisi hai jisme na koi khushboo hai aur maza bhi intehai kadwa hai!'" }
    ],
    summaryMessage: "Quran ki tilawat aur kamil imaan insaan ke zahir aur batin dono ko khoobsoorat aur pakeezah bana dete hain jaise utrujjah ka phal.",
    summaryMessageEnglish: "The believer reciting the Quran combines delightful fragrance with sweet taste like a citron, harmonizing inner purity with outer virtue."
  },
  289: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Musa al-Ash'ari se Qatada ke zariye:",
    bullets: [
      { label: "Fajir Aur Munafiq Ka Bayan", text: "Is sanad mein lafz 'Fajir' (bad-kar) ke sath wahi azeem misaal bayan hui hai ke nek a'maal se aari shakhs kadwa aur be-asar hota hai." }
    ],
    summaryMessage: "Baghair amal ke sirf zubani tilawat ya nifaq insaan ko zahir mein chamka sakta hai magar batin mein halakat hai.",
    summaryMessageEnglish: "Superficial recitation devoid of genuine faith produces empty external aroma masking bitter spiritual toxicity."
  },
  290: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Mahir Qari Ka Aali Martaba", text: "Rasoolullah (ﷺ) ne farmaya: '{الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ} (Quran ka mahir qari mohtaram aur nek farishton ke sath hoga).'" },
      { label: "Atak Kar Padhne Wale Ka Dohra Ajar", text: "'{وَالَّذِي يَقْرَأُ الْقُرْآنَ وَيَتَتَعْتَعُ فِيهِ وَهُوَ عَلَيْهِ شَاقٌّ لَهُ أَجْرَانِ} (Aur jo shakhs atakte hue quran padhta hai aur uske liye yeh padhna mushkil hota hai, to uske liye dohra (2) ajar hai: ek tilawat ka aur ek uski mushaqqat ka!).'" }
    ],
    summaryMessage: "Tajweed ke mahir ko farishton ki rafaqat naseeb hogi, aur jo kamzori ke bawajood koshish karke atakta hua padhta hai use dohra ajar ata hota hai.",
    summaryMessageEnglish: "The proficient reciter keeps company with noble angels, while the struggling reciter who stammers through difficulty receives double reward."
  },
  291: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Mushaqqat Par Dohra Sawab", text: "Nabi Kareem (ﷺ) ne farmaya ke jise Quran padhne mein dushwari aur takleef hoti hai magar woh himmat nahi haarta uske liye do gunah ajar hai." }
    ],
    summaryMessage: "Kisi ko apni kamzor qira'at ki wajah se mayoos hokar Quran chhodna nahi chahiye balke musalsal koshish se dohra sawab kamana chahiye.",
    summaryMessageEnglish: "Difficulty in pronunciation should never induce discouragement; every halting struggle is celebrated with dual celestial recompense."
  },
  292: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Ubayy Bin Ka'b Ko Quran Sunane Ka Hukm", text: "Rasoolullah (ﷺ) ne Sayyidina Ubayy bin Ka'b (رضي الله عنه) se farmaya: 'Beshak Allah Ta'ala ne mujhe hukm diya hai ke main tumhe Quran padh kar sunaoon!' Sayyidina Ubayy ne hairat se arz kiya: 'Kya Allah Ta'ala ne Aapke samne mera naam liya hai?!' Aapne farmaya: 'Haan! Allah ne tera naam lekar zikr farmaya hai!' Yeh sun kar Sayyidina Ubayy ki aankhon se aanso jaari ho gaye!" }
    ],
    summaryMessage: "Sayyidina Ubayy bin Ka'b ki azeem fazilat ke Rab-ul-Aalameen ne aasmaan par unka naam lekar nabi ko unhe Quran sunane ka hukm diya.",
    summaryMessageEnglish: "Ubayy bin Ka'b attained legendary honor when the Lord of the Heavens explicitly mentioned his personal name to the Prophet (ﷺ)."
  },
  293: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Surah Al-Bayyinah Ki Tilawat", text: "Nabi (ﷺ) ne Sayyidina Ubayy ko Surah Al-Bayyinah: {لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ...} padh kar sunai." }
    ],
    summaryMessage: "Bade ahl-e-ilm ka doosron ko quran padh kar sunana tawazo aur deen ki azeem amli taleem hai.",
    summaryMessageEnglish: "A master reciting scripture to a student establishes the supreme model of prophetic humility and pedagogic care."
  },
  294: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas se Qatada ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Qatada ne bayan kiya ke maine Anas se wahi mubarak waqia suna ke Allah ne Ubayy ka naam le kar Quran sunane ka hukm diya tha." }
    ],
    summaryMessage: "Khuloos-e-niyat aur Quran se sachhi muhabbat insan ko aasmaanon par mashhoor aur maqbool bana deti hai.",
    summaryMessageEnglish: "Sincere devotion to the Book of Allah elevates a person's name to be proclaimed among the supreme celestial hosts."
  },
  295: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Tilawat Sunne Ki Farmaish", text: "Rasoolullah (ﷺ) ne mujh se farmaya: 'Mujhe Quran padh kar sunao!' Maine arz kiya: 'Ya Rasoolallah! Main Aapko padh kar sunaoon halanke yeh Aap hi par nazil hua hai?!' Aapne farmaya: '{إِنِّي أُحِبُّ أَنْ أَسْمَعَهُ مِنْ غَيْرِي} (Beshak main ise apne alawah kisi doosre se sunna pasand karta hoon).'" },
      { label: "Nabi (ﷺ) Ke Mubarik Aanso", text: "Maine Surah An-Nisa padhna shuru ki; yahan tak ke jab main is aayat par pohcha: {فَكَيْفَ إِذَا جِئْنَا مِنْ كُلِّ أُمَّةٍ بِشَهِيدٍ وَجِئْنَا بِكَ عَلَىٰ هَٰؤُلَاءِ شَهِيدًا} (Pas kya haal hoga jab hum har ummat mein se ek gawah layenge aur Aapko in sab par gawah bana kar layenge?), to Aapne farmaya: 'Ab bas karo!' Maine dekha to Aapki mubarak aankhon se aanso beh rahe the!" }
    ],
    summaryMessage: "Doosron se Quran sunna sunnat-e-nabawi hai; aur aayat-e-shafa'at o hisab sun kar khauf-e-khuda aur ummat ke darr se rona anbiya ki sifat hai.",
    summaryMessageEnglish: "Listening to another's recitation is a beloved Sunnah; weeping at verses of universal witness reflects the Prophet's profound empathy for humanity."
  },
  296: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud se A'mash ke zariye:",
    bullets: [
      { label: "Mimbar Par Tashreef-Farmi", text: "Unhone zikr kiya ke Rasoolullah (ﷺ) mimbar par tashreef farma the jab Aapne Ibn Mas'ud se tilawat ki farmaish farmai." }
    ],
    summaryMessage: "Majalis aur khutbaat mein Quran ki tilawat sunna quloob ko narm karta hai.",
    summaryMessageEnglish: "Publicly listening to Quranic recitation from prominent readers softens listeners' hearts and purifies gatherings."
  },
  297: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibrahim se Sayyidina Ibn Mas'ud ke hawale se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi Surah An-Nisa ki tilawat aur nabi-e-akram ke aabdeeda hone ka wahi pur-dard manzar bayan hua hai." }
    ],
    summaryMessage: "Kalaam-e-Rabbani par tadabbur aur ansuon ka nazrana imaan ki sachhi alamat hai.",
    summaryMessageEnglish: "Contemplating the depths of divine speech until tears flow represents the authentic hallmark of living faith."
  },
  298: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Hims Mein Surah Yusuf Ki Tilawat", text: "Main shaam ke shahr Hims mein tha ke logon ne mujh se Quran sunane ki darkhwast ki. Maine unke samne Surah Yusuf tilawat farmai. Ek shakhs ne aiteraz kiya ke yeh aise nahi hai! Maine farmaya: 'Khuda ki qasam, maine isi tarah Rasoolullah (ﷺ) ke chehra-e-mubarak ke samne padhi thi aur Aapne farmaya tha: Tumne khoob padha!'" }
    ],
    summaryMessage: "Sahaba ne quran nabi ke labon se barah-e-raast seekha tha; unki qira'at par kisi ka aiteraz be-bunyaad tha.",
    summaryMessageEnglish: "The Companions received their recitation directly from the lips of the Prophet (ﷺ), anchoring their reading in infallible authority."
  },
  299: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Mas'ud se doosri sanad se:",
    bullets: [
      { label: "Sanad Ki Riwayat", text: "Is riwayat mein bhi Hims ka waqia aur qira'at ki sehat ka bayan naqal kiya gaya hai." }
    ],
    summaryMessage: "Quran ke alfaaz aur qira'at ki hifazat ahl-e-ilm ki azeem amanat rahi hai.",
    summaryMessageEnglish: "Preserving the precise phonetic transmission of scripture across regions reflects early scholarly vigilance."
  },
  300: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Teen Ghaban (Haamila) Oontniyon Ki Misaal", text: "Rasoolullah (ﷺ) ne farmaya: 'Kya tum mein se koi shakhs yeh pasand karega ke jab woh apne ghar wapas jaye to wahan teen badi, moti taaza, haamila (pregnant) oontniyan maujood paye?' Sahaba ne arz kiya: 'Haan, ya Rasoolallah!' Aapne farmaya: '{فَثَلاَثُ آيَاتٍ يَقْرَؤُهُنَّ أَحَدُكُمْ فِي صَلاَتِهِ خَيْرٌ لَهُ مِنْ ثَلاَثِ خَلِفَاتٍ عِظَامٍ سِمَانٍ} (Pas teen aayatein jinhe tum mein se koi apni namaz mein padhta hai, woh uske liye teen azeem-ush-shan moti oontniyon se kahin zyada behtar hain!).'" }
    ],
    summaryMessage: "Namaz mein quran ki sirf teen aayaton ki tilawat dunya ki sabse qeemti daulat aur maal-o-mataa se zyada ajar o fazilat rakhti hai.",
    summaryMessageEnglish: "Reciting just three verses in prayer surpasses in enduring value acquiring three massive, prize-laden pregnant she-camels."
  },
  301: {
    hinglishNarrator: "Riwayat hai: Sayyidina Uqba bin Aamir (رضي الله عنه) se:",
    bullets: [
      { label: "Suffah Ke As-haab Se Khitab", text: "Hum Suffah (masjid ke chabootre) par the ke Rasoolullah (ﷺ) tashreef laye aur farmaya: 'Tum mein se kaun yeh pasand karta hai ke woh har subah Buthan ya Aqiq (ke bazaar) jaye aur wahan se bina kisi gunah ya qata-rehmi ke do unche kohan wali behtareen oontniyan le aaye?' Humne arz kiya: 'Hum sab ise pasand karte hain!' Aapne farmaya: 'Kya tum mein se koi subah masjid ja kar Allah ki kitaab ki do aayatein nahi seekh sakta ya padh sakta? Yeh uske liye do oontniyon se behtar hain, teen aayatein teen se behtar hain, char aayatein char se behtar hain, aur unki tadaad ke barabar tamam oonton se behtar hain!'" }
    ],
    summaryMessage: "Masjid ja kar Quran seekhna aur sikhana dunya ke tamam karobar aur tijarat se lakhon guna aala aur ba-barkat sauda hai.",
    summaryMessageEnglish: "Entering the mosque to learn or recite verses of the Quran vastly exceeds in eternal worth acquiring caravans of prime she-camels."
  },
  302: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Umama al-Bahili (رضي الله عنه) se:",
    bullets: [
      { label: "Quran Shafa'at Ban Kar Aayega", text: "Maine Rasoolullah (ﷺ) ko farmate suna: 'Quran padha karo; kyunke yeh Qayamat ke din apne padhne walon ke liye shafa'at karne wala ban kar aayega!'" },
      { label: "Zahrawayn (Surah Baqarah Aur Al-Imran)", text: "'Do roshan suraton: Surah Al-Baqarah aur Surah Al-Imran ko padha karo; yeh Qayamat ke din do baadalon ya do saibaano ya parindon ki do qataron ki tarah aayengi aur apne padhne walon ki taraf se jhagad kar unki bakhshish karwayengi! Surah Al-Baqarah padha karo; kyunke ise lena barkat hai, ise chhodna hasrat (afsos) hai, aur jaadugar (batala) iska muqabla karne ki taqat nahi rakhte!'" }
    ],
    summaryMessage: "Surah Baqarah aur Al-Imran Qayamat ke din roshan badal ban kar dhoop se bachayengi aur shafa'at karengi; aur Baqarah jaadu aur shaitani asraat ko jadh se ukhaad deti hai.",
    summaryMessageEnglish: "Surah Al-Baqarah and Al-Imran will intercede on Judgment Day like protective clouds; their daily recitation brings blessings while defying all sorcery."
  },
  303: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Umama se Mu'awiya ke zariye:",
    bullets: [
      { label: "Batala Ka Matlab Jaadugar", text: "Ravi ne wazahat ki ke lafz 'Al-Batala' se murad jaadugar aur aasebi asraat hain jinhe Surah Baqarah nest-o-nabood kar deti hai." }
    ],
    summaryMessage: "Jaadu, nazr-e-bad aur aaseb ke qat'i khatme ke liye Surah Baqarah se badh kar koi roohani hisar nahi.",
    summaryMessageEnglish: "Surah Al-Baqarah acts as an invincible spiritual citadel against witchcraft, evil eye, and demonic molestations."
  },
  304: {
    hinglishNarrator: "Riwayat hai: Sayyidina An-Nawwas bin Sam'an (رضي الله عنه) se:",
    bullets: [
      { label: "Quran Aur Us Par Amal Karne Wale", text: "Rasoolullah (ﷺ) ne farmaya: 'Qayamat ke din Quran aur un logon ko laya jayega jo dunya mein us par amal karte the; unke aage aage Surah Al-Baqarah aur Al-Imran hongi jo apne saathi ke haq mein daleel pesh karengi aur uski bakhshish karwayengi!'" }
    ],
    summaryMessage: "Sirf zubani tilawat kafi nahi balke Quran par amli zindagi mein pabandi karne wale hi is azeem shafa'at ke mustahiq honge.",
    summaryMessageEnglish: "The intercession of the Quran and its premier chapters is reserved for those who actively lived and applied its mandates in daily life."
  },
  305: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Aasman Ka Naya Darwaza", text: "Hazrat Jibreel (عليه السلام) Nabi Kareem (ﷺ) ke pas baithe the ke unhone upar se ek khadkhadahut (darwaza khulne ki aawaz) suni. Unhone sar uthaya aur farmaya: 'Yeh aasman ka ek aisa darwaza khula hai jo aaj ke din se pehle kabhi nahi khula!'" },
      { label: "Khas Farishta Aur Do Noorani Tohfe", text: "'Aur us darwaze se ek aisa farishta zameen par utra hai jo aaj se pehle kabhi nahi utra tha. Us farishte ne salam arz kiya aur kaha: 'Aapko do aise noorani tohfon (anwaar) ki khushkhabri ho jo Aap se pehle kisi nabi ko ata nahi kiye gaye: 1. Surah Al-Fatihah, aur 2. Surah Al-Baqarah ki aakhri aayatein! Aap inme se jo harf bhi padhenge, Aapko woh ataa kar diya jayega!''" }
    ],
    summaryMessage: "Surah Fatihah aur Surah Baqarah ki aakhri aayatein ummat-e-Muhammadiya ka azeem tareen noorani tohfa hain jinme mangi gayi har dua fauran qabool hoti hai.",
    summaryMessageEnglish: "Surah Al-Fatihah and the concluding verses of Al-Baqarah were brought by a unique angel through a previously unopened heavenly gate, guaranteeing the granting of every petition contained in them."
  },
  306: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdur Rahman bin Yazid (رحمة الله عليه) se:",
    bullets: [
      { label: "Abu Mas'ud (رضي الله عنه) Se Daryaft", text: "Maine Baitullah ke pas Sayyidina Abu Mas'ud al-Badri se Surah Baqarah ki aakhri do aayaton ke bare mein poocha to unhone farmaya ke Nabi (ﷺ) ne unki azeem fazilat bayan farmai hai." }
    ],
    summaryMessage: "Baitullah ke mubarak mahool mein sunnat-e-nabawi ki tehqeeq karna salaf ka shandar tareeqa tha.",
    summaryMessageEnglish: "Confirming prophetic traditions in the sacred precinct of the Ka'bah illustrates early scholarly reverence for sacred knowledge."
  },
  307: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdur Rahman bin Yazid se Mansur ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi Abu Mas'ud ke hawale se Surah Baqarah ki aakhri do aayaton ka zikr marwi hua hai." }
    ],
    summaryMessage: "Sanad ki puktigi hadith ke motabar aur mustanad hone ki zamanat hai.",
    summaryMessageEnglish: "Robust chains of transmission reinforce the unassailable authenticity of this foundational tradition."
  },
  308: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Mas'ud al-Badri (رضي الله عنه) se:",
    bullets: [
      { label: "Raat Ko Padhne Par Kifayat Karna", text: "Rasoolullah (ﷺ) ne farmaya: '{مَنْ قَرَأَ بِالآيَتَيْنِ مِنْ آخِرِ سُورَةِ الْبَقَرَةِ فِي لَيْلَةٍ كَفَتَاهُ} (Jo shakhs raat ke waqt Surah Al-Baqarah ki aakhri do aayatein padh le, to woh dono aayatein uske liye har sharr aur aafat se bachane ke liye kafi ho jati hain!).'" }
    ],
    summaryMessage: "Raat ko sone se pehle Surah Baqarah ki aakhri do aayatein (Aamanar-Rasoolu...) padhna shaitan, aafaat aur har burai se kamil hifazat ke liye kafi hai.",
    summaryMessageEnglish: "Reciting the final two verses of Surah Al-Baqarah at night provides total spiritual sufficiency, shielding from all nocturnal evils."
  },
  309: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Mas'ud (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Har Buraee Se Bachao", text: "Unhone Nabi (ﷺ) se riwayat kiya ke yeh do aayatein raat ke tamam andeshon aur sharoor ke muqable mein kafi ho jati hain." }
    ],
    summaryMessage: "Rozeana raat ko in aayaton ki pabandi har momin ke ma'moolat ka lazmi hissa honi chahiye.",
    summaryMessageEnglish: "Making these two verses a permanent nightly habit wraps the believer in divine peace and impenetrable guardianship."
  },
  310: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Mas'ud (رضي الله عنه) se teesri sanad se:",
    bullets: [
      { label: "Sanad Ki Riwayat", text: "Is sanad mein bhi Surah Baqarah ki aakhri do aayaton ki azeem fazilat aur kifayat ka bayan marwi hua hai." }
    ],
    summaryMessage: "Mukhtalif sanadon se is hadith ka aana ummat ke ijma aur daaimi amal ko saabit karta hai.",
    summaryMessageEnglish: "Unanimous scholarly acceptance and recurring transmission confirm the enduring communal practice of this nightly recitation."
  },
  311: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Darda' (رضي الله عنه) se:",
    bullets: [
      { label: "Surah Kahf Ki Das Aayatein Aur Dajjal Se Hifazat", text: "Rasoolullah (ﷺ) ne farmaya: '{مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الْكَهْف عُصِمَ مِنَ الدَّجَّالِ} (Jo shakhs Surah Al-Kahf ki shuru ki das (10) aayatein yaad kar lega, woh Dajjal ke fitne se hamesha mehfooz kar diya jayega!).'" }
    ],
    summaryMessage: "Daur-e-hazir ke tamam fitnon aur aakhri zamane ke Fitna-e-Dajjal-e-Akbar se roohani hifazat ke liye Surah Kahf ki ibtedai 10 aayatein yaad karna laazmi zariya hai.",
    summaryMessageEnglish: "Memorizing the first ten verses of Surah Al-Kahf provides an impenetrable spiritual fortress against the deceptive tribulations of the Anti-Christ (Dajjal)."
  },
  312: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Darda' se Qatada ke zariye:",
    bullets: [
      { label: "Surah Kahf Ka Aakhir Ya Shuru", text: "Shu'bah ne kaha 'Surah Kahf ke aakhir se', jabke Hammam ne kaha 'Surah Kahf ke shuru se'. Dono sooraton mein Surah Kahf ki tilawat Dajjal ke fitne se najaat ka zariya hai." }
    ],
    summaryMessage: "Surah Kahf ki shuru aur aakhir dono hisson mein azeem tauheedi darsaaye hain jo insani aql ko fitnon se bachaate hain.",
    summaryMessageEnglish: "Both the opening and closing verses of Surah Al-Kahf reinforce core theological anchors that shatter modern deceptive illusions."
  },
  313: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ubayy bin Ka'b (رضي الله عنه) se:",
    bullets: [
      { label: "Kitabullah Ki Sabse Azeem Aayat", text: "Rasoolullah (ﷺ) ne farmaya: 'Ae Abu al-Mundhir! Kya tum jante ho ke tumhare pas Allah ki kitaab mein sabse azeem aayat kaun si hai?' Maine arz kiya: '{اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَىُّ الْقَيُّومُ} (Ayat-ul-Kursi hai!).'" },
      { label: "Nabi (ﷺ) Ki Mubarak Thapki Aur Dua", text: "Nabi Kareem (ﷺ) ne mere seene par hath mara aur farmaya: '{وَاللَّهِ لِيَهْنِكَ الْعِلْمُ أَبَا الْمُنْذِرِ} (Khuda ki qasam, tumhe yeh ilm mubarak ho, ae Abu al-Mundhir!).'" }
    ],
    summaryMessage: "Ayat-ul-Kursi Quran Majeed ki sabse azeem-ush-shan aayat hai jisme Allah ki tauheed, qudrat aur azmat ka kamil bayan hai.",
    summaryMessageEnglish: "Ayat al-Kursi stands as the supreme verse in the Book of Allah, celebrated by the Prophet (ﷺ) for its flawless articulation of divine sovereignty."
  },
  314: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Darda' (رضي الله عنه) se:",
    bullets: [
      { label: "Ek Raat Mein Ek Tehai (1/3) Quran Padhna", text: "Rasoolullah (ﷺ) ne farmaya: 'Kya tum mein se koi shakhs is baat se aajiz hai ke woh ek raat mein ek tehai (1/3) Quran padh le?' Sahaba ne arz kiya: 'Koi shakhs ek tehai quran (ek raat mein) kaise padh sakta hai?!'" },
      { label: "Surah Ikhlas Ka Martaba", text: "Huzoor (ﷺ) ne farmaya: '{قُلْ هُوَ اللَّهُ أَحَدٌ تَعْدِلُ ثُلُثَ الْقُرْآنِ} (Surah Ikhlas {قُلْ هُوَ اللَّهُ أَحَدٌ} poore ek tehai Quran ke barabar ajar o sawab rakhti hai!).'" }
    ],
    summaryMessage: "Surah Ikhlas pure tauheed par mushtamil hai; ise teen martaba padhne se poore Quran-e-Kareem ki tilawat ka ajar hasil hota hai.",
    summaryMessageEnglish: "Surah Al-Ikhlas equals one-third of the Quran in virtue and content; reciting it three times awards the reward of a complete Quranic recitation."
  },
  315: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Darda' se Qatada ke zariye:",
    bullets: [
      { label: "Quran Ke Teen Ajza", text: "Nabi Kareem (ﷺ) ne farmaya: 'Allah Ta'ala ne Quran ko teen hisson mein taqseem farmaya hai, aur {قُلْ هُوَ اللَّهُ أَحَدٌ} ko uska ek hissa banaya hai.'" }
    ],
    summaryMessage: "Quran ke teen hissay aqaid (tauheed), ahkaam aur qissay hain; aur Surah Ikhlas khalis tauheed ka bayan hone ke sabab ek tehai hisse par ghalib hai.",
    summaryMessageEnglish: "The Quran encapsulates doctrine, legislation, and historical accounts; Surah Al-Ikhlas exclusively crystallizes the overarching doctrinal third."
  }
};

const curatedPart5 = [];

for (let id = 256; id <= 315; id++) {
  const h = getH(id);
  const c = part5Data[id];
  if (!c) throw new Error(`Missing curation for Hadith ${id}`);

  let hinglishHtml = `<p><strong>${c.hinglishNarrator}</strong></p><ul>`;
  for (const b of c.bullets) {
    hinglishHtml += `<li><strong>${b.label}:</strong> "${b.text}"</li>`;
  }
  hinglishHtml += `</ul>`;

  curatedPart5.push({
    id: h.id,
    chapterNum: h.chapterNum,
    globalNum: h.globalNum,
    arabicText: h.ara,
    englishText: h.eng,
    hinglishText: hinglishHtml,
    summaryMessage: c.summaryMessage,
    summaryMessageEnglish: c.summaryMessageEnglish,
    reference: { book: 6, hadith: h.id },
    inBookRef: { book: 6, hadith: h.id }
  });
}

const fileContent = `// Curated Hadiths 256 to 315 for Sahih Muslim Book 6
export const curatedPart5 = ${JSON.stringify(curatedPart5, null, 2)};
`;

fs.writeFileSync('scripts/curated-b6-part5.mjs', fileContent, 'utf8');
console.log('Successfully generated scripts/curated-b6-part5.mjs with', curatedPart5.length, 'hadiths!');
