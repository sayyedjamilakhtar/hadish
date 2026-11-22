import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b6_all_src`);
  return found;
}

const part2Data = {
  66: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Madinah Mein Jam' (Milana)", text: "Unhone bayan kiya ke Rasoolullah (ﷺ) ne Madinah Munawwarah mein (bila safar aur bila khauf) saat (7) aur aath (8) rakat ada farmai; yaani Zohar aur Asr ko mila kar aath rakat, aur Maghrib aur Isha ko mila kar saat rakat padheen." }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ne ummat ko aam halat mein bhi dushwari se bachane ke liye baaz auqaat soori ya haqeeqi jam' ki sahulat ata farmai.",
    summaryMessageEnglish: "The Prophet (ﷺ) occasionally combined prayers in residence to establish legitimate relief, ensuring his followers never suffer undue hardship."
  },
  67: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq (رحمة الله عليه) se:",
    bullets: [
      { label: "Ibn Abbas Ka Khutbah", text: "Sayyidina Abdullah bin Abbas (رضي الله عنهما) ne ek din Asr ke baad hamein khutbah diya yahan tak ke suraj ghuroob ho gaya aur sitare nikal aaye, to log pukarne lage: 'Namaz! Namaz!' Banu Tamim ka ek shakhs musalsal kehne laga: 'Namaz! Namaz!'" },
      { label: "Sunnat Ki Taleem", text: "Sayyidina Ibn Abbas ne farmaya: 'Kya tu mujhe sunnat sikhata hai, be-baap ke?! Maine Rasoolullah (ﷺ) ko Zohar o Asr aur Maghrib o Isha ko mila kar padhte dekha hai.' Ravi kehte hain maine Abu Huraira (رضي الله عنه) se poocha to unhone Ibn Abbas ke bayan ki tasdeeq farmai." }
    ],
    summaryMessage: "Deen ke azeem faqihi masail mein jaldbazi aur be-ja aiteraz ke bajaye raseekh ahl-e-ilm ki rehnumai par aitemad karna chahiye.",
    summaryMessageEnglish: "Sound religious scholarship grounds rare practical allowances in authentic prophetic precedent, cautioning against hasty censure by the uninformed."
  },
  68: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq al-Uqaili (رحمة الله عليه) se doosri sanad se:",
    bullets: [
      { label: "Ummat Par Aasani Ki Hikmat", text: "Jab logon ne namaz mein takheer par toka to Sayyidina Ibn Abbas (رضي الله عنهما) ne farmaya: 'Maine Rasoolullah (ﷺ) ko Zohar o Asr aur Maghrib o Isha jama karte dekha hai.' Unse poocha gaya: 'Aapne aisa kyun kiya tha?' Farmaya: 'Aap (ﷺ) ne chaha ke apni ummat ko kisi qism ki tangi aur mushaqqat mein na daalein.'" }
    ],
    summaryMessage: "Shariat-e-Islamiya ka bunyadi maqsad bando par se tangi aur haraj ko door karna hai.",
    summaryMessageEnglish: "A foundational canon of Islamic law is the lifting of hardship and the merciful avoidance of distress for the faithful."
  },
  69: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se:",
    bullets: [
      { label: "Shaitan Ka Hissa Na Banao", text: "Unhone farmaya: 'Tum mein se koi shakhs apne dil mein shaitan ko hissa na de ke woh yeh laazim samajh baithe ke namaz ke baad sirf dayein (right) taraf hi mudna zaroori hai. Kyunke maine Rasoolullah (ﷺ) ko aksar bayein (left) janib mudte dekha hai.'" }
    ],
    summaryMessage: "Mubah aur mustahab amoor ko farz ka darja de dena aur doosre jaiz tareeqe ko ghalat samajhna waswasah-e-shaitani hai.",
    summaryMessageEnglish: "Elevating permissible preferences into rigid obligations distorts religious practice and grants demonic whisperings unnecessary foothold."
  },
  70: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi wahi irshad naqal hua ke namaz ke ikhtitam par dayein ya bayein kisi bhi taraf mudna bilkul jaiz hai." }
    ],
    summaryMessage: "Sunnat-e-Rasool (ﷺ) mein dono pehluon par amal milta hai, isliye deen mein ghulu aur shiddat pasandida nahi.",
    summaryMessageEnglish: "Prophetic practice validated turning either right or left after salutation, modeling balance and preventing rigid dogmatism."
  },
  71: {
    hinglishNarrator: "Riwayat hai: Sayyidina Suddi (رحمة الله عليه) se:",
    bullets: [
      { label: "Anas (رضي الله عنه) Se Daryaft", text: "Maine Sayyidina Anas bin Malik (رضي الله عنه) se poocha: 'Namaz ke baad main dayein mudoon ya bayein?' Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko aksar dayein (right) janib mudte hue dekha hai.'" }
    ],
    summaryMessage: "Namaz mukammal karke dayein taraf mudna afzal o mustahab hai, taham bayein taraf mudna bhi bila karahat durust hai.",
    summaryMessageEnglish: "Turning toward the right side upon finishing prayer is an esteemed virtue, while departing to the left remains equally permissible."
  },
  72: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Dayein Mudna", text: "Unhone farmaya: 'Rasoolullah (ﷺ) namaz ke salam ke baad aam taur par dayein taraf mudte the.'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) mubarak kaamon aur rukhsat ke waqt dayein pehlu ko tarjeeh dete the.",
    summaryMessageEnglish: "The Prophet (ﷺ) favored the right side in devotional completions and honorable interactions as a regular custom."
  },
  73: {
    hinglishNarrator: "Riwayat hai: Sayyidina Bara' bin Azib (رضي الله عنه) se:",
    bullets: [
      { label: "Imam Ka Dayein Janib", text: "Unhone farmaya: 'Jab hum Rasoolullah (ﷺ) ke piche namaz padhte to hamari khwahish hoti thi ke hum Aapke dayein taraf khade hon taake salam pherte waqt Aapka chehra-e-anwar hamari taraf ho.'" },
      { label: "Nabi (ﷺ) Ki Dua", text: "'Maine Aap (ﷺ) ko yeh dua mangte hue suna: {رَبِّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ أَوْ تَجْمَعُ عِبَادَكَ} (Ae mere Rab! Mujhe apne azaab se bacha jis din Tu apne bando ko dobara uthayega ya jama karega).'" }
    ],
    summaryMessage: "Saf mein imam ke dayein janib khada hona fazilat ka ba'is hai, aur namaz ke baad azaab-e-aakhirat se panah mangna masnoon amal hai.",
    summaryMessageEnglish: "Positioning oneself on the right flank of the Imam is highly commendable, as is seeking divine protection from the Day of Reckoning."
  },
  74: {
    hinglishNarrator: "Riwayat hai: Sayyidina Bara' bin Azib (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Dua", text: "Is sanad se bhi Nabi Kareem (ﷺ) ka yahi irshad aur dua riwayat ki gayi hai." }
    ],
    summaryMessage: "Dunya ki mehfilon aur ibadaat ke ikhtitam par hamesha aakhirat ke hisab o kitab ki fikr dil mein taaza rakhni chahiye.",
    summaryMessageEnglish: "Concluding devotional gatherings with supplications for safety on the Day of Judgment keeps the heart focused on eternal accountability."
  },
  75: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Iqamat Ke Baad Nafl Ki Mumani'at", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab namaz (farz) ki iqamat keh di jaye, to farz namaz ke siwa koi doosri namaz nahi hoti.'" }
    ],
    summaryMessage: "Farz namaz ki iqamat shuru hone ke baad koi nafl ya sunnat shuru karna jaiz nahi; sirf jamat mein shamil hona wajib hai.",
    summaryMessageEnglish: "Once the Iqamah is called, initiating supererogatory units ceases to be lawful as all devotion immediately yields to the congregational obligation."
  },
  76: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Wazeh Irshad", text: "Huzoor (ﷺ) ne farmaya: 'Jab namaz qayam kar di jaye to siwaye farz namaz ke koi namaz qabool o mashroo' nahi.'" }
    ],
    summaryMessage: "Jamat ki awwaliyat aur ittehad sabse ahem hai; us waqt alag nafl padhna jamat ke ehtiram ke khilaf hai.",
    summaryMessageEnglish: "Congregational unity takes absolute precedence; engaging in solitary units during the collective prayer disrupts communal harmony."
  },
  77: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se teesri sanad se:",
    bullets: [
      { label: "Misl Hadith", text: "Is sanad mein bhi Huzoor (ﷺ) ka yahi farman marwi hai ke iqamat ke baad sirf farz namaz hogi." }
    ],
    summaryMessage: "Ibadat ke adaab mein yeh shamil hai ke waqt ki sabse badi farziyat ko bina kisi takheer ke ada kiya jaye.",
    summaryMessageEnglish: "Devotional discipline requires addressing the paramount obligation immediately without delaying communal communion."
  },
  78: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se chauthi sanad se:",
    bullets: [
      { label: "Sanad Ki Ta'eed", text: "Unhone Nabi (ﷺ) se isi mafhoom ki riwayat naqal farmai ke iqamat ke baad koi nafl nahi." }
    ],
    summaryMessage: "Momin ko hamesha farz ki nida par labbaik kehte hue safon mein aage badhna chahiye.",
    summaryMessageEnglish: "The believer ought to respond immediately to the call for obligatory prayer by stepping directly into the communal ranks."
  },
  79: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Malik bin Buhaina (رضي الله عنه) se:",
    bullets: [
      { label: "Fajr Ki Iqamat Ke Waqt Nafl Par Tanbih", text: "Rasoolullah (ﷺ) ek aise shakhs ke pas se guzre jo us waqt do rakat (sunnat) padh raha tha jab Subah (Fajr) ki iqamat ho chuki thi. Aapne use kuch farmaya jo hum sun na sake. Phir jab namaz mukammal hui to log Aapke ird-gird jama ho gaye. Aap (ﷺ) ne farmaya: 'Kya Subah ki namaz char rakat hai?! Kya Subah ki namaz char rakat hai?!'" }
    ],
    summaryMessage: "Fajr ki farz namaz khadi ho jane ke baad sunnatein shuru karna sakhti se mana hai taake farz namaz mein shubha peda na ho.",
    summaryMessageEnglish: "Commencing supererogatory sunnahs while the obligatory dawn prayer is in progress is firmly censured to prevent ritual confusion."
  },
  80: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Buhaina (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Inkar", text: "Fajr ki namaz ki iqamat hui aur Rasoolullah (ﷺ) ne ek aadmi ko do rakat padhte dekha. Salam pherne ke baad Aapne tanbih farmate hue farmaya: 'Kya tum Fajr char rakat padh rahe ho?!'" }
    ],
    summaryMessage: "Jamat mein imam ke sath pehli takbeer pana aisi azeem fazilat hai jise kisi nafl ke liye chhodna nahi chahiye.",
    summaryMessageEnglish: "Securing the opening takbir behind the Imam is a monumental virtue that must never be sacrificed for optional devotions."
  },
  81: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Sarjis (رضي الله عنه) se:",
    bullets: [
      { label: "Masjid Ke Kone Mein Sunnat Padhna", text: "Ek shakhs masjid mein dakhil hua jabke Rasoolullah (ﷺ) Fajr ki farz namaz padha rahe the. Us shakhs ne masjid ke ek kone mein do rakat sunnat padhi, phir aakar Rasoolullah (ﷺ) ke sath jamat mein shamil ho gaya." },
      { label: "Salam Ke Baad Tanbih", text: "Jab Nabi Kareem (ﷺ) ne salam phera to us shakhs se farmaya: 'Ae falaan! Tumne in do namazon mein se kis namaz ko apni asal namaz shumar kiya hai? Woh jo tumne akele padhi ya jo hamare sath jamat mein padhi?!'" }
    ],
    summaryMessage: "Imam ke farz shuru kar dene ke baad alag thalag hokar sunnat padhna makrooh aur sunnat ke qawaneen ke khilaf hai.",
    summaryMessageEnglish: "Praying solitary voluntary units in the corner of a mosque while the Imam leads obligatory prayer violates prophetic etiquette."
  },
  82: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Usaid (رضي الله عنه) se:",
    bullets: [
      { label: "Masjid Mein Dakhil Hone Ki Dua", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi masjid mein dakhil ho to kahe: {اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ} (Ae Allah! Mere liye apni rahmat ke darwaze khol de).'" },
      { label: "Masjid Se Nikalne Ki Dua", text: "'Aur jab masjid se bahar nikle to kahe: {اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ} (Ae Allah! Main Tujh se Tere fazl ka talabgar hoon).'" }
    ],
    summaryMessage: "Masjid dakhil hote waqt Allah ki rahmat aur ibadat ki taufeeq mangna, aur nikalte waqt rizq-e-halal aur barkat ki dua karna masnoon hai.",
    summaryMessageEnglish: "Entering the mosque calls for seeking divine mercy and devotion, while departing invites petitioning for worldly grace and righteous provision."
  },
  83: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Humaid ya Sayyidina Abu Usaid (رضي الله عنهما) se:",
    bullets: [
      { label: "Misl Dua", text: "Nabi Kareem (ﷺ) se wahi mubarak kalimaat dakhil hone aur nikalne ke hawale se marwi hain." }
    ],
    summaryMessage: "Zuban ko har maqam aur har haal mein masnoon azkar se tar rakhna roohani tahaffuz ka zariya hai.",
    summaryMessageEnglish: "Moistening the tongue with authentic prophetic remembrances upon entering and exiting spaces anchors divine mindfulness."
  },
  84: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Qatada (رضي الله عنه) se:",
    bullets: [
      { label: "Tahiyyat al-Masjid Ka Hukm", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab tum mein se koi masjid mein dakhil ho to baithne se pehle do rakat (tahiyyat al-masjid) zaroor ada kare.'" }
    ],
    summaryMessage: "Masjid mein baithne se pehle do rakat tahiyyat al-masjid padhna Allah ke ghar ki ta'zeem aur behtareen sunnat hai.",
    summaryMessageEnglish: "Greeting the mosque with two rak'ahs prior to sitting down is a distinguished sunnah that honors the sanctity of Allah's house."
  },
  85: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Qatada (رضي الله عنه) se:",
    bullets: [
      { label: "Waqia", text: "Main masjid mein dakhil hua aur Rasoolullah (ﷺ) logon ke darmiyan tashreef farma the, to main bhi baith gaya." },
      { label: "Nabi (ﷺ) Ki Hidayat", text: "Rasoolullah (ﷺ) ne farmaya: 'Tumhe baithne se pehle do rakat padhne se kis cheez ne roka?' Maine arz kiya: 'Ya Rasoolallah! Maine dekha ke Aap aur log baithe hain (isliye baith gaya).' Huzoor (ﷺ) ne farmaya: 'Jab tum mein se koi masjid aaye to baithne se pehle do rakat zaroor padhe.'" }
    ],
    summaryMessage: "Sahaba-e-kiram ko Nabi Kareem (ﷺ) adab-e-masjid ki amli taleem dete the taake koi khair se mehroom na rahe.",
    summaryMessageEnglish: "The Prophet (ﷺ) actively instructed his companions in mosque etiquette, ensuring that reverence and devotional habits remained vibrant."
  },
  86: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Qarz Ki Wapsi Aur Masjid Mein Namaz", text: "Rasoolullah (ﷺ) par mera ek qarz tha, to Aapne safar se aakar mujhe mera qarz poora ada farmaya aur us par mazeed inaam bhi ata kiya; aur Aapne masjid mein jakar pehle do rakat namaz ada farmai." }
    ],
    summaryMessage: "Safar se wapsi par apne ghar jane se pehle masjid jakar do rakat shukrane ki namaz padhna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Visiting the mosque to offer two rak'ahs of gratitude upon returning from travel is an enduring prophetic tradition."
  },
  87: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Oont Ki Khareedari Aur Wapsi", text: "Rasoolullah (ﷺ) ne mujh se safar mein oont khareeda tha. Jab Aap Madinah wapas pahuche to masjid tashreef le gaye aur do rakat namaz padhi, phir mujhe oont ki poori qeemat ada farmai aur oont bhi tohfe ke taur par mujhe hi de diya!" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ki sakhawat aur husn-e-muamla be-misaal tha; safar se wapsi par masjid se aaghaz karna Aapka daaimi ma'mool tha.",
    summaryMessageEnglish: "The Prophet's exquisite transactions and boundless generosity shone brightly, consistently coupled with entering the mosque first upon return."
  },
  88: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se tafseeli waqia:",
    bullets: [
      { label: "Thaka Hua Oont Aur Barkat", text: "Main Rasoolullah (ﷺ) ke sath ek ghazwa mein tha. Mera oont thak kar piche reh gaya. Nabi (ﷺ) ne use chabuk se thapthapaya aur dua farmai, to woh itni tezi se daudne laga ke koi oont uske aage na nikal sakta tha." },
      { label: "Madinah Mein Wapsi", text: "Nabi (ﷺ) ne mujh se farmaya: 'Jab Madinah pahucho to masjid mein dakhil hokar do rakat namaz padhna.' Maine aisa hi kiya, aur Aapne mujhe oont aur uski qeemat dono inaam farma diye." }
    ],
    summaryMessage: "Nabi (ﷺ) ke mojazaat aur Aapki rehmat-e-mujassama ka bayan, aur safar se aakar masjid mein shukrane ke nawafil ki ta'leem.",
    summaryMessageEnglish: "A miraculous testimony to prophetic mercy and abundance, underscoring the directive to inaugurate one's return home with prayer in the mosque."
  },
  89: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ka'b bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Din Ke Waqt Chasht Mein Wapsi", text: "Unhone bayan kiya ke Rasoolullah (ﷺ) safar se aam taur par din ke waqt chasht (Duha) ke waqt Madinah tashreef late the; aur aate hi sabse pehle masjid tashreef le jakar do rakat namaz padhte, phir logon se mulaqat ke liye baithte the." }
    ],
    summaryMessage: "Safar se wapsi par shahr mein din ke waqt dakhil hona aur masjid ko pehla maqam banana sunnat-e-huda hai.",
    summaryMessageEnglish: "Entering one's town during daytime and making the house of Allah the very first stop honors prophetic wisdom and civic order."
  },
  90: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq (رحمة الله عليه) se:",
    bullets: [
      { label: "Chasht Ki Namaz Ka Sawal", text: "Maine Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se daryaft kiya: 'Kya Rasoolullah (ﷺ) chasht (Salat-ud-Duha) ki namaz hamesha padhte the?' Unhone farmaya: 'Nahi, siwaye iske ke jab Aap safar se tashreef late to zaroor padhte the.'" }
    ],
    summaryMessage: "Nabi (ﷺ) baaz nawafil par hamesha mudawamat nahi farmate the taake ummat par unhe farz na samajh liya jaye.",
    summaryMessageEnglish: "The Prophet (ﷺ) occasionally refrained from habitual voluntary devotions out of mercy, preventing them from becoming perceived as mandatory."
  },
  91: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq se doosri sanad se:",
    bullets: [
      { label: "Misl Bayan", text: "Unhone Sayyidatuna Aisha (رضي الله عنها) se chasht ke bare mein poocha to unhone farmaya ke safar se wapsi par Aap (ﷺ) use khas taur par ada farmate the." }
    ],
    summaryMessage: "Safar se aane ke baad nemat-e-salamati par chasht ke waqt Allah ka shukr ada karna masnoon hai.",
    summaryMessageEnglish: "Giving thanks at mid-morning through voluntary units upon returning safely from a journey is a distinct prophetic practice."
  },
  92: {
    hinglishNarrator: "Riwayat hai: Sayyidina Urwa bin Zubair (رحمة الله عليه) se:",
    bullets: [
      { label: "Aisha (رضي الله عنها) Ka Qawl", text: "Sayyidatuna Aisha ne farmaya: 'Maine Rasoolullah (ﷺ) ko chasht ki namaz padhte kabhi (musalsal) nahi dekha, halanke main khud ise pasand karti hoon aur padhti hoon. Huzoor (ﷺ) kisi mustahab amal ko pasand karne ke bawajood is khauf se chhod dete the ke kahin log us par amal na karne lagen aur woh un par farz na ho jaye!'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ki ummat par shafqat aisi thi ke Aap unki aasaani ke liye baaz mustahab amaal tark farma dete the.",
    summaryMessageEnglish: "Prophetic empathy prioritized communal ease, voluntarily relinquishing favored devotions to avert obligatory impositions on the Ummah."
  },
  93: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Mu'adha al-Adawiyya (رحمة الله عليها) se:",
    bullets: [
      { label: "Chasht Ki Raka'at Ki Tadad", text: "Maine Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se poocha: 'Rasoolullah (ﷺ) chasht ki kitni rakat ada farmate the?' Unhone farmaya: 'Aap char (4) rakat padhte the aur jitna Allah Ta'ala chahta us par mazeed izafa farma lete the.'" }
    ],
    summaryMessage: "Salat-ud-Duha (chasht) ki kam az kam do aur aam taur par char rakat hain, aur aadmi jitna chahe us mein izafa kar sakta hai.",
    summaryMessageEnglish: "The Forenoon Prayer (Duha) typically comprises four rak'ahs, with unbounded latitude to perform additional units as one desires."
  },
  94: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Mu'adha al-Adawiyya se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi wahi bayan hai ke Aap (ﷺ) char rakat chasht padhte aur hasb-e-taufeeq izafa farmate the." }
    ],
    summaryMessage: "Nawafil mein gunjaish aur wus'at shariat ka husn hai; har shakhs apni fursat o raghbat ke mutabiq ajar kama sakta hai.",
    summaryMessageEnglish: "The flexible breadth of voluntary prayers allows each believer to earn divine rewards according to capacity and enthusiasm."
  },
  95: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Mu'adha se teesri sanad se:",
    bullets: [
      { label: "Chasht Ka Ma'mool", text: "Sayyidatuna Aisha (رضي الله عنها) ne wazeh farmaya ke Huzoor (ﷺ) chasht ke waqt 4 rakat aur uske baad mazeed nafl padhte the." }
    ],
    summaryMessage: "Chasht ki namaz roohani taazgi aur gunahon ki maghfirat ka azeem zariya hai.",
    summaryMessageEnglish: "Offering the forenoon prayer revitalizes spiritual alertness and serves as a profound avenue for seeking divine forgiveness."
  },
  96: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Mu'adha se Qatada ke zariye:",
    bullets: [
      { label: "Misl Sanad", text: "Is sanad se bhi Sayyidatuna Aisha ka wahi jawab naqal hua hai." }
    ],
    summaryMessage: "Salat-ud-Duha awwabeen (rujoo karne walon) ki namaz hai jise nabi-e-paak ne hidayat ke sath marwi farmaya.",
    summaryMessageEnglish: "Duha is renowned as the prayer of the penitent, sustained through authentic chains of the Prophet's household."
  },
  97: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdur Rahman bin Abi Laila (رحمة الله عليه) se:",
    bullets: [
      { label: "Umm Hani (رضي الله عنها) Ki Riwayat", text: "Unhone farmaya: 'Mujhe kisi shakhs ne yeh nahi bataya ke usne Nabi (ﷺ) ko chasht padhte dekha siwaye Umm Hani ke. Unhone bataya ke Fatah-e-Makkah ke din Rasoolullah (ﷺ) unke ghar tashreef laye, ghusl farmaya aur aath (8) rakat namaz padhi; maine Aapko is se halki namaz padhte kabhi nahi dekha, taham Aap ruku aur sujood mukammal ada farma rahe the.'" }
    ],
    summaryMessage: "Fatah o kamyabi ke waqt takabbur ke bajaye sar jhukana aur shukrane ke nawafil ada karna anbiya ki sunnat hai.",
    summaryMessageEnglish: "Triumph and victory should be received with profound humility, bowing before Allah in gratitude rather than worldly arrogance."
  },
  98: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Harith bin Nawfal (رحمة الله عليه) se:",
    bullets: [
      { label: "Sahaba Se Daryaft", text: "Main logon se chasht ki namaz ke bare mein poocha karta tha taake koi chashm-deed gawah mile, yahan tak ke Umm Hani ne mujhe bataya ke Nabi (ﷺ) ne Fatah ke din unke ghar aath rakat ada farmai theen." }
    ],
    summaryMessage: "Ilm ki tehqeeq aur sunnat ki talash mein Sahaba aur Tabieen ki be-misaal justuju ek roshan tareekh hai.",
    summaryMessageEnglish: "The relentless pursuit of authentic prophetic practice by early scholars underscores their devotion to truth."
  },
  99: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Umm Hani bint Abi Talib (رضي الله عنها) se:",
    bullets: [
      { label: "Fatah-e-Makkah Ka Din", text: "Main Fatah-e-Makkah ke din Rasoolullah (ﷺ) ke pas gayi jabke Aap ghusl farma rahe the aur Sayyidatuna Fatimah (رضي الله عنها) ne parda kiya hua tha. Maine salam kiya to Aapne farmaya: 'Yeh kaun hain?' Maine kaha: 'Umm Hani.' Farmaya: 'Khush-aamdeed, Umm Hani!'" },
      { label: "Aath Rakat Aur Aman Ki Manzoori", text: "Ghusl ke baad Aapne ek kapde mein lipat kar aath rakat namaz padhi. Maine arz kiya: 'Ya Rasoolallah! Mere bhai Ali ne mere ek pannah-geer (susral wale) ko qatal karne ki thaan li hai jise maine aman diya tha.' Rasoolullah (ﷺ) ne farmaya: 'Jise tumne aman diya, use humne bhi aman diya, ae Umm Hani!'" }
    ],
    summaryMessage: "Islam mein aurat ki di hui aman (asylum/protection) ka poora ehtiram kiya jata hai, aur fatah ke waqt shukrane ke 8 rakat ada karna masnoon hai.",
    summaryMessageEnglish: "Islam fully validates protection granted by women, while consecrating moments of triumph with humble prayers of gratitude."
  },
  100: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Umm Hani (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Fatah Ki Namaz", text: "Nabi Kareem (ﷺ) ne Fatah ke din unke ghar aath rakat chasht ki namaz ada farmai aur har do rakat par salam phera." }
    ],
    summaryMessage: "Aath rakat chasht ya namaz-e-fatah do do rakat karke padhna mustahab hai.",
    summaryMessageEnglish: "Offering eight rak'ahs in pairs during the forenoon or on occasions of divine triumph is an established prophetic virtue."
  },
  101: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Dharr (رضي الله عنه) se:",
    bullets: [
      { label: "Jodon Ka Sadqa", text: "Rasoolullah (ﷺ) ne farmaya: 'Subah ke waqt tumhare har jod (joint/haddi) par sadqa lazim hota hai. Har SubhanAllah kehna sadqa hai, har Alhamdulillah kehna sadqa hai, har La ilaha illallah kehna sadqa hai, har Allahu Akbar kehna sadqa hai, bhalai ka hukm dena sadqa hai, aur burai se rokna sadqa hai.'" },
      { label: "Chasht Ki Do Rakat Ka Kifayat Karna", text: "'Aur in tamam a'maal ki taraf se chasht (Duha) ki do (2) rakat kafi ho jati hain!'" }
    ],
    summaryMessage: "Insani jism ke 360 jodon ki salamati ka shukrana chasht ki do mukhtasar rakat padhne se ada ho jata hai.",
    summaryMessageEnglish: "The daily debt of gratitude owed for all human bodily joints is magnanimously discharged by merely two rak'ahs of the Duha prayer."
  },
  102: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Khaleel (ﷺ) Ki Teen Wasiyyatein", text: "Unhone farmaya: 'Mere jani dost Rasoolullah (ﷺ) ne mujhe teen baaton ki wasiyyat farmai jinhe main maut tak nahi chhodunga: Har mahine teen din ke roze rakhna (Ayyam-e-Beez), chasht ki do rakat padhna, aur sone se pehle witr ada kar lena.'" }
    ],
    summaryMessage: "Har mahine teen roze, chasht ki pabandi aur raat ko witr padhna azeem roohani sarmaya hai jiski nabi ne khas wasiyyat farmai.",
    summaryMessageEnglish: "Fasting three days monthly, sustaining Duha prayer, and praying Witr before sleep constitute a treasured prophetic counsel."
  },
  103: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Wasiyyat", text: "Is sanad mein bhi Abu Huraira (رضي الله عنه) ne Nabi (ﷺ) ki inhi teen mubarak hidayaton ka zikr farmaya." }
    ],
    summaryMessage: "Sahaba-e-kiram Nabi (ﷺ) ki naseehaton ko zindagi bhar jaan se azeez rakhte aur un par mudawamat karte the.",
    summaryMessageEnglish: "The Companions treasured prophetic directives, clinging to them unwaveringly throughout the entirety of their earthly lives."
  },
  104: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se teesri sanad se:",
    bullets: [
      { label: "Abu al-Qasim (ﷺ) Ki Wasiyyat", text: "Unhone farmaya: 'Mujhe mere khaleel Abu al-Qasim (ﷺ) ne teen baaton ka hukm diya: Har mahine 3 roze, chasht ki do rakat, aur witr padh kar sona.'" }
    ],
    summaryMessage: "Witr ko sone se pehle padh lena un logon ke liye behtareen hai jinhe aakhri raat uthne ka yaqeen na ho.",
    summaryMessageEnglish: "Praying Witr prior to sleeping offers spiritual security for anyone apprehensive of failing to awaken in the late night."
  },
  105: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Darda' (رضي الله عنه) se:",
    bullets: [
      { label: "Teen Khas Hidayatein", text: "Unhone farmaya: 'Mujhe mere habib (ﷺ) ne teen baaton ki wasiyyat farmai jinhe main jab tak zinda hoon kabhi tark nahi karunga: Har mahine teen roze rakhna, chasht ki namaz padhna, aur witr padhe baghair na sona.'" }
    ],
    summaryMessage: "Mukhtalif sahaba ko ek jaisi wasiyyat karna is baat ki daleel hai ke yeh teen amaal har musalman ke liye be-panah ba'is-e-barkat hain.",
    summaryMessageEnglish: "Repeated individual counsels given to prominent companions confirm that these three devotions hold universal merit for all Muslims."
  },
  106: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Hafsa (رضي الله عنها) Ki Khabar", text: "Ummul Momineen Sayyidatuna Hafsa (رضي الله عنها) ne unhe bataya ke jab mu'adhdhin Fajr ki azaan keh kar khamosh hota aur subah wazeh ho jati, to Rasoolullah (ﷺ) farz namaz khadi hone se pehle do halki (mukhtasar) rakat ada farmate the." }
    ],
    summaryMessage: "Fajr ki do sunnatein subah sadiq ke baad aur farz se pehle padhna masnoon hai, aur unhe halka padhna chahiye.",
    summaryMessageEnglish: "The two Sunnah units of dawn are prescribed precisely between the call to prayer and the congregation, marked by concise recitation."
  },
  107: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar se Nafi' ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi Sayyidatuna Hafsa (رضي الله عنها) ke hawale se Nabi (ﷺ) ki Fajr ki do halki rakaton ka zikr marwi hai." }
    ],
    summaryMessage: "Subah ke aaghaz mein sunnat-e-fajr ki adaigi din bhar ke a'maal mein barkat ka sabab banti hai.",
    summaryMessageEnglish: "Inaugurating the morning with the two dawn Sunnahs infuses divine blessings across all daily endeavors."
  },
  108: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Hafsa (رضي الله عنها) se:",
    bullets: [
      { label: "Subah Sadiq Ke Baad Sirf Do Rakat", text: "Jab fajar tulu hoti to Rasoolullah (ﷺ) siwaye do mukhtasar rakaton ke koi aur namaz nahi padhte the." }
    ],
    summaryMessage: "Subah sadiq ke baad Fajr ke farz se pehle sirf do sunnatein mashroo' hain, koi doosra nafl padhna mana hai.",
    summaryMessageEnglish: "Following true dawn, only the two regular Sunnah units are lawful before the obligatory congregational prayer."
  },
  109: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Hafsa (رضي الله عنها) se Shu'bah ke zariye:",
    bullets: [
      { label: "Misl Sanad", text: "Shu'bah ne wahi riwayat naqal ki ke Nabi (ﷺ) subah ke waqt sirf do halki rakat padhte the." }
    ],
    summaryMessage: "Auqaat-e-namaz ki pabandi aur shar'i hudood ka lihaaz rakhna ibadat ki qabooliyat ke liye laazim hai.",
    summaryMessageEnglish: "Observing exact temporal boundaries and liturgical restrictions preserves the sanctity of accepted worship."
  },
  110: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Hafsa (رضي الله عنها) se teesri sanad se:",
    bullets: [
      { label: "Fajr Ki Do Rakat Ka Bayan", text: "Subah namudar hote hi Rasoolullah (ﷺ) do rakat sunnat ada farmate the." }
    ],
    summaryMessage: "Nabi (ﷺ) ka daaimi ma'mool tha ke subah ke waqt bina takheer sunnat-e-fajr ada farmate.",
    summaryMessageEnglish: "The Prophet's habitual practice was to offer the two dawn Sunnah units promptly upon the break of dawn."
  },
  111: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Azaan Ke Baad Do Rakat", text: "Rasoolullah (ﷺ) azaan sunne ke baad subah ki do rakat ada farmate aur unhe mukhtasar padhte the." }
    ],
    summaryMessage: "Fajr ki sunnaton mein qira'at ko lamba na karna mustahab hai taake farz namaz ke liye qowwat aur waqt baqi rahe.",
    summaryMessageEnglish: "Reciting moderately in the Fajr Sunnah is recommended so that devotional energy remains preserved for the lengthy communal recitation."
  },
  112: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Halka Padhna", text: "Nabi Kareem (ﷺ) Fajr ki do sunnaton ko itna halka padhte the ke unki adaigi mein zara takheer na hoti thi." }
    ],
    summaryMessage: "Sunnat-e-nabawi par amal karna hi asal kamal hai, chahe wahan ikhtisar ho ya tul (lambai).",
    summaryMessageEnglish: "True spiritual perfection resides in adhering strictly to prophetic models, whether they call for brevity or elongation."
  },
  113: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se teesri sanad se:",
    bullets: [
      { label: "Azaan Aur Iqamat Ka Darmiyan", text: "Rasoolullah (ﷺ) azaan aur iqamat ke darmiyani waqt mein do halki rakat ada farmaya karte the." }
    ],
    summaryMessage: "Azaan o iqamat ke darmiyan ka waqt qabooliyat-e-dua aur sunnaton ki adaigi ka behtareen lamha hai.",
    summaryMessageEnglish: "The span between the call and the Iqamah is a sacred interval for answered supplications and foundational Sunnah prayers."
  },
  114: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Surah Fatihah Par Ta'ajjub", text: "Rasoolullah (ﷺ) Fajr se pehle do rakat itni mukhtasar aur tezi se ada farmate the ke main (dil mein) kehti thi: 'Kya Aapne isme Umm-ul-Quran (Surah Fatihah) padhi bhi hai ya nahi?!'" }
    ],
    summaryMessage: "Fajr ki sunnaton mein Surah Fatihah ke sath mukhtasar surah padhna sunnat hai, taham arkaan ki tameel khushoo se karni chahiye.",
    summaryMessageEnglish: "The rapid, concise performance of the dawn Sunnah was so pronounced that Lady Aisha wondered if Surah Al-Fatihah had barely concluded."
  },
  115: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Misl Qawl", text: "Unhone farmaya ke subah hote hi Aap do halki rakat padhte the aur main socha karti ke kya Aapne Surah Fatihah padhi hai." }
    ],
    summaryMessage: "Ahadees mein ikhtisar se murad tilawat aur qiyam ka halka hona hai, jabke arkaan mukammal ada kiye jate the.",
    summaryMessageEnglish: "Conciseness in this prayer refers to lightened recitation, while essential postures of bowing and prostrating were fully perfected."
  },
  116: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Fajr Ki Do Rakat Ki Khas Pabandi", text: "Unhone farmaya: 'Rasoolullah (ﷺ) nafl namazon mein se kisi bhi namaz par Fajr ki do sunnaton se zyada pabandi aur hiras nahi farmate the.'" }
    ],
    summaryMessage: "Tamam sunan-e-ratibah mein se sabse zyada ta'keedi aur ahem sunnat Fajr ki do rakat hain jinhe safar o hazar mein chhodna munasib nahi.",
    summaryMessageEnglish: "Among all voluntary and regular units, none received greater vigilance and enduring prophetic adherence than the two Sunnahs of Fajr."
  },
  117: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Bhalai Ki taraf Sabqat", text: "Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko bhalai ke kisi nafl amal mein Fajr ki do rakaton se zyada jaldi karte nahi dekha.'" }
    ],
    summaryMessage: "Khair aur neki ke a'maal mein sabqat le jana momin ka imtiyaz hai, khas kar subah ki sunnaton mein.",
    summaryMessageEnglish: "Eagerness to hasten toward virtuous deeds is a hallmark of faith, exemplified by the prompt observance of the dawn Sunnah."
  },
  118: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Dunya O Ma-Feeha Se Behtar", text: "Rasoolullah (ﷺ) ne farmaya: 'Fajr ki do rakat (sunnatein) dunya aur jo kuch dunya mein hai un sab se behtar hain!'" }
    ],
    summaryMessage: "Fajr ki do rakat sunnat ka ajar o sawab dunya ki tamam daulat, saltanat aur aasaishon se kahin zyada qeemti hai.",
    summaryMessageEnglish: "The two regular units of dawn surpass in celestial value the entire world and all wealth and pleasures contained within it."
  },
  119: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Saari Dunya Se Mehboob", text: "Nabi Kareem (ﷺ) ne Fajr ki do rakat ke bare mein farmaya: 'Yeh do rakat mujhe saari dunya se zyada mehboob aur azeez hain!'" }
    ],
    summaryMessage: "Roohani daulat dunya ki fani daulat par bhari hai; subah ki sunnatein aakhiroon ke liye sabse qeemti sarmaya hain.",
    summaryMessageEnglish: "Spiritual treasures transcend transient earthly treasures; the dawn Sunnah represents the believer's most beloved daily endowment."
  },
  120: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Huraira (رضي الله عنه) se:",
    bullets: [
      { label: "Fajr Ki Sunnaton Ki Masnoon Qira'at", text: "Rasoolullah (ﷺ) ne Fajr ki do sunnaton mein pehli rakat mein Surah Al-Kafirun {قُلْ يَا أَيُّهَا الْكَافِرُونَ} aur doosri rakat mein Surah Al-Ikhlas {قُلْ هُوَ اللَّهُ أَحَدٌ} ki tilawat farmai." }
    ],
    summaryMessage: "Fajr ki sunnaton mein Surah Kafirun aur Surah Ikhlas padhna sunnat hai, jo shirk se bezaari aur tauheed-e-khalis ka azeem iqrar hain.",
    summaryMessageEnglish: "Reciting Surah Al-Kafirun and Surah Al-Ikhlas in the Fajr Sunnah is a cherished practice, affirming absolute monotheism and disavowing polytheism."
  },
  121: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Baqarah Aur Al-Imran Ki Aayaat Ki Tilawat", text: "Rasoolullah (ﷺ) Fajr ki pehli rakat mein: {قُولُوا آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ إِلَيْنَا...} (Surah Al-Baqarah, Ayat 136) aur doosri rakat mein: {آمَنَّا بِاللَّهِ وَاشْهَدْ بِأَنَّا مُسْلِمُونَ} (Surah Al-Imran, Ayat 52) padhte the." }
    ],
    summaryMessage: "Fajr ki sunnaton mein in quraani aayaat ki tilawat bhi masnoon hai jinme imaan, ittehad-e-anbiya aur itaat ka ahed-o-paiman hai.",
    summaryMessageEnglish: "Alternating with specific verses from Surah Al-Baqarah and Al-Imran affirms universal prophetic faith and submission to the Divine."
  },
  122: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Doosri Rakat Ka Ikhtiyar", text: "Unhone farmaya ke pehli rakat mein Surah Baqarah ki aayat padhte aur doosri rakat mein: {تَعَالَوْا إِلَىٰ كَلِمَةٍ سَوَاءٍ بَيْنَنَا وَبَيْنَكُمْ...} (Surah Al-Imran, Ayat 64) padhte the." }
    ],
    summaryMessage: "Qira'at mein tanawwu (variation) sunnat hai; tauheed ki dawat par mushtamil aayat ka intikhab subah ke aaghaz ke liye pur-asar hai.",
    summaryMessageEnglish: "Prophetic variation in recitation enriches prayer, selecting verses that summon all humanity toward the common bond of unadulterated monotheism."
  },
  123: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas se teesri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi unhi mubarak aayaat ki tilawat ka zikr marwi hua hai." }
    ],
    summaryMessage: "Quran ki ahem aayaat ko namaz mein samajh kar padhna imaan mein pakeezgi aur noor peda karta hai.",
    summaryMessageEnglish: "Consciously reciting profound Quranic passages in prayer illuminates the heart and solidifies steadfast belief."
  },
  124: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Umm Habiba (رضي الله عنها) se:",
    bullets: [
      { label: "12 Rakat Par Jannat Mein Ghar Ki Basharat", text: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs din raat mein baara (12) rakat (sunan-e-ratibah) padhega, uske liye Jannat mein ek ghar (mahal) tameer kiya jayega.'" },
      { label: "Umm Habiba (رضي الله عنها) Ka Ahed", text: "Unhone farmaya: 'Maine jab se Rasoolullah (ﷺ) se yeh farman suna hai, maine kabhi in 12 rakaton ko nahi chhoda!'" }
    ],
    summaryMessage: "Rozana 12 rakat sunan-e-ratibah (4 Zohar se pehle, 2 baad; 2 Maghrib baad; 2 Isha baad; 2 Fajr se pehle) padhne wale ke liye Jannat mein mahal banta hai.",
    summaryMessageEnglish: "Performing the twelve regular Sunnah units daily secures an eternal palace in Paradise, cherished by the devout through unwavering adherence."
  },
  125: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Umm Habiba (رضي الله عنها) se silsila-e-rawiyan ke sath:",
    bullets: [
      { label: "Mudawamat Ka Silsila", text: "Anbasah ne kaha: 'Maine jab se Umm Habiba se suna kabhi nahi chhoda.' Amr bin Aus ne kaha: 'Maine jab se Anbasah se suna kabhi nahi chhoda.' Nu'man ne kaha: 'Maine jab se Amr se suna kabhi nahi chhoda.'" }
    ],
    summaryMessage: "Ahl-e-ilm aur salaf-e-saliheen sunnat ki basharat sunte hi use apni poori zindagi ka lazmi ma'mool bana lete the.",
    summaryMessageEnglish: "Early righteous generations instantly institutionalized prophetic promises into lifelong personal disciplines across uninterrupted generational chains."
  },
  126: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Umm Habiba (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Farz Ke Alawah Nafl Rakat", text: "Huzoor (ﷺ) ne farmaya: 'Jo musalman banda har roz Allah ke liye farz ke alawah 12 rakat nafl (sunnat) ada karega, Allah Ta'ala zaroor uske liye Jannat mein ek mahal banayega.'" }
    ],
    summaryMessage: "Farz namazon ki kami ko poora karne aur darjaat ki bulandi ke liye sunan-e-ratibah azeem tohfa hain.",
    summaryMessageEnglish: "Regular Sunnah prayers compensate for deficiencies in obligatory duties while earning lofty celestial elevations."
  },
  127: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Umm Habiba (رضي الله عنها) se:",
    bullets: [
      { label: "Kamil Wudu Aur Sunan", text: "Unhone Nabi (ﷺ) se riwayat kiya ke jo musalman acchi tarah kamil wudu kare aur phir har roz 12 rakat ada kare, use Jannat mein azeem mahal milega." }
    ],
    summaryMessage: "Kamil wudu aur khushoo wali namaz Jannat ke aali-shaan mahallaat ka behtareen zariya hain.",
    summaryMessageEnglish: "Perfecting ritual ablution followed by the regular Sunnah units guarantees majestic dwellings in the gardens of eternity."
  },
  128: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Ibn Umar Ka Mushahida", text: "Unhone farmaya: 'Maine Rasoolullah (ﷺ) ke sath Zohar se pehle do rakat aur Zohar ke baad do rakat, Maghrib ke baad do rakat, Isha ke baad do rakat, aur Juma ke baad do rakat padhi hain.'" },
      { label: "Ghar Mein Sunnatein", text: "'Maghrib aur Isha ki sunnatein Aap (ﷺ) apne ghar mein ada farmate the.'" }
    ],
    summaryMessage: "Sunan-e-ratibah ko masjid ke bajaye apne ghar mein ada karna afzal hai taake gharon mein roohaniyat aur barkat qayam rahe.",
    summaryMessageEnglish: "Offering regular Sunnah units at home rather than the mosque infuses households with spiritual light and divine tranquility."
  },
  129: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq (رحمة الله عليه) se:",
    bullets: [
      { label: "Aisha (رضي الله عنها) Se Sunnaton Ka Sawal", text: "Maine Ummul Momineen Sayyidatuna Aisha se Rasoolullah (ﷺ) ke nafl o sunnat ke ma'mool ke bare mein poocha. Unhone farmaya: 'Aap mere ghar mein Zohar se pehle 4 rakat padhte, phir masjid jakar logon ko farz padhate, phir aakar 2 rakat padhte.'" },
      { label: "Maghrib, Isha Aur Fajr", text: "'Maghrib padha kar mere ghar aakar 2 rakat padhte, aur Isha padha kar mere ghar aakar 2 rakat padhte; aur raat ko 9 rakat padhte jinme witr hota; aur jab fajar tulu hoti to 2 halki rakat padhte the.'" }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ka roz-marrah ka mukammal ibadat ka nizam: Zohar se pehle 4 aur baad mein 2, Maghrib baad 2, Isha baad 2, raat ka qiyam o witr, aur Fajr ki 2 sunnatein.",
    summaryMessageEnglish: "Lady Aisha comprehensively outlines the Prophet's daily devotional cycle, balancing domestic supererogatory prayers with public congregational duties."
  },
  130: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Khade Aur Baith Kar Padhna", text: "Unhone farmaya: 'Rasoolullah (ﷺ) raat ko lambi namaz padhte the; jab khade hokar tilawat farmate to ruku aur sujood bhi khade hokar karte, aur jab baith kar tilawat farmate to ruku aur sujood bhi baith kar hi farmate the.'" }
    ],
    summaryMessage: "Nafl namaz khade hokar ya baith kar padhna bilkul jaiz hai, aur ruku o sujood ko qiyam ki haalat ke mutabiq ada karna sunnat hai.",
    summaryMessageEnglish: "Voluntary prayers may legitimately be offered standing or sitting, maintaining consistency in posture between recitation and bowing."
  }
};

const curatedPart2 = [];

for (let id = 66; id <= 130; id++) {
  const h = getH(id);
  const c = part2Data[id];
  if (!c) throw new Error(`Missing curation for Hadith ${id}`);

  let hinglishHtml = `<p><strong>${c.hinglishNarrator}</strong></p><ul>`;
  for (const b of c.bullets) {
    hinglishHtml += `<li><strong>${b.label}:</strong> "${b.text}"</li>`;
  }
  hinglishHtml += `</ul>`;

  curatedPart2.push({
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

const fileContent = `// Curated Hadiths 66 to 130 for Sahih Muslim Book 6
export const curatedPart2 = ${JSON.stringify(curatedPart2, null, 2)};
`;

fs.writeFileSync('scripts/curated-b6-part2.mjs', fileContent, 'utf8');
console.log('Successfully generated scripts/curated-b6-part2.mjs with', curatedPart2.length, 'hadiths!');
