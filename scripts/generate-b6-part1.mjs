import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b6_all_src`);
  return found;
}

const part1Data = {
  1: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Namaz Ki Asal Farziyat", text: "Unhone farmaya: 'Namaz ibteda mein do do rakat farz ki gayi thi, khwah aadmi muqeem (ghar par) ho ya musafir (safar mein).'" },
      { label: "Safar Aur Hazar Ka Farq", text: "'Phir safar ki namaz to apni asal halat (do rakat) par barqarar rakhi gayi, jabke hazar (iqamat/ghar par) ki namaz mein mazeed do rak'atein badha di gayeen (char rakat kar di gayi).'" }
    ],
    summaryMessage: "Safar mein char rakat wali farz namaz ko do rakat padhna dar-asal namaz ki ibtedai asal soorat hai jise Allah Ta'ala ne musafiron ke liye barkaraar rakha.",
    summaryMessageEnglish: "Shortening four-unit prayers to two units while travelling preserves the original divine prescription, maintained as an enduring mercy for journeys."
  },
  2: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Namaz Ki Takmeel", text: "Unhone farmaya ke Allah Ta'ala ne namaz do rakat farz farmai thi, phir hazar (iqamat) ki namaz ko mukammal (char rakat) kar diya gaya aur safar ki namaz ko pehli farziyat par hi qayam rakha gaya." }
    ],
    summaryMessage: "Allah Ta'ala ne safar ki mushaqqaton ka lihaaz farmate hue ibtedai do rakat ko qayam rakha taake bando par bojh na bane.",
    summaryMessageEnglish: "Divine compassion accommodates the natural strain of travel by maintaining the original two-rak'ah allowance without imposing fatigue."
  },
  3: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Maghrib Aur Fajr Ki Halat", text: "Namaz do do rakat muqarrar hui thi, safar ki namaz waise hi rahi aur hazar ki namaz poori kar di gayi (siwaye Maghrib ke jo din ka witr hai aur Fajr jisme lambi qira'at mashroo' hai)." }
    ],
    summaryMessage: "Maghrib ke teen aur Fajr ke do rakat hone mein azeem hikmat hai; Zohar, Asr aur Isha mein safar ke dauran qasr kiya jata hai.",
    summaryMessageEnglish: "The divine structure of prayers balances distinct wisdoms: Maghrib serves as the day's odd witr, Fajr features extended recitation, while four-unit prayers are shortened."
  },
  4: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ya'la bin Umayyah (رضي الله عنه) se:",
    bullets: [
      { label: "Umar (رضي الله عنه) Se Sawal", text: "Maine Sayyidina Umar bin al-Khattab (رضي الله عنه) se arz kiya: 'Quran Majeed mein farmaya gaya hai: {فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَقْصُرُوا مِنَ الصَّلَاةِ إِنْ خِفْتُمْ أَنْ يَفْتِنَكُمُ الَّذِينَ كَفَرُوا} (Agar tumhe darr ho ke kuffar tumhe aazmaish mein daalenge to namaz qasr karne mein koi gunah nahi). Halanke ab to log bilkul aman aur salamati mein hain, to hum qasr kyun karte hain?'" },
      { label: "Nabi (ﷺ) Ka Farman", text: "Sayyidina Umar ne farmaya: 'Mujhe bhi isi baat par ta'ajjub hua tha jis par tumhe ta'ajjub hua, to maine Rasoolullah (ﷺ) se is bare mein daryaft kiya. Huzoor (ﷺ) ne farmaya: {صَدَقَةٌ تَصَدَّقَ اللَّهُ بِهَا عَلَيْكُمْ فَاقْبَلُوا صَدَقَتَهُ} (Yeh Allah Ta'ala ka ek sadqa aur atiya hai jo Usne tum par farmaya hai, pas Allah ke sadqe ko qabool karo!)'" }
    ],
    summaryMessage: "Qasr namaz Allah Ta'ala ki taraf se mominon ke liye ek azeem tohfa aur sadqa hai; amniyat ke daur mein bhi safar ke dauran ise qabool karna mustahab hai.",
    summaryMessageEnglish: "Shortening prayers on a journey is a divine gift and charity bestowed by Allah upon His servants; accepting His benevolence with gratitude is an act of worship."
  },
  5: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ya'la bin Umayyah (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Unhone Sayyidina Umar (رضي الله عنه) ke hawale se Nabi (ﷺ) ka yahi irshad-e-girami naqal kiya ke Allah ke is sadqe ko khushi se qabool karo." }
    ],
    summaryMessage: "Allah ke diye hue aasaishon aur rukhsaaton ko radd karna takabbur hai; shariat ki rukhsaat par amal karna Allah ko pasand hai.",
    summaryMessageEnglish: "Embracing divine concessions reflects humble obedience, whereas obstinately refusing legal easements contradicts the prophetic ethos."
  },
  6: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Teen Halaat Ki Namaz", text: "Unhone farmaya: 'Allah Ta'ala ne tumhare Nabi (ﷺ) ki zaban-e-mubarak par namaz ko muqeem ke liye char (4) rakat, musafir ke liye do (2) rakat, aur khauf (jung) ki halat mein ek (1) rakat farz farmaya hai.'" }
    ],
    summaryMessage: "Shariat-e-Islamiya ne haalat ke mutabiq namaz ki tadad muqarrar farmai hai taake har haal mein ibadat ka silsila qayam rahe.",
    summaryMessageEnglish: "Islamic jurisprudence calibrates devotional units to human circumstance: four in residence, two in journey, and one under active military peril."
  },
  7: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Misl Bayan", text: "Is sanad mein bhi wahi bayan hai ke Allah ne Nabi (ﷺ) ke zariye hazar mein 4, safar mein 2 aur khauf mein 1 rakat farz farmai." }
    ],
    summaryMessage: "Farz ibadat ki tadad mein yeh takhfeef deen-e-Islam ke yusr (aasani) aur rehmat hone ka wazeh saboot hai.",
    summaryMessageEnglish: "The reduction in mandatory units vividly demonstrates that Islam is fundamentally designed to facilitate ease and alleviate undue burden."
  },
  8: {
    hinglishNarrator: "Riwayat hai: Sayyidina Musa bin Salamah al-Hudhali (رحمة الله عليه) se:",
    bullets: [
      { label: "Makkah Mein Namaz Ka Sawal", text: "Maine Sayyidina Abdullah bin Abbas (رضي الله عنهما) se poocha: 'Jab main Makkah mein rahoon aur imam ke piche namaz na padhoon (akele padhoon) to kitni padhoon?'" },
      { label: "Ibn Abbas (رضي الله عنهما) Ka Jawab", text: "Unhone farmaya: 'Do (2) rakat padho, kyunke yahi Abu al-Qasim (ﷺ) ki sunnat hai.'" }
    ],
    summaryMessage: "Musafir jab tak kisi shehar mein musafirana haisiyat se ho, to akele namaz padhne par use qasr (do rakat) hi padhna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "A traveler praying individually in a destination city continues to shorten the four-unit prayers to two units following the Sunnah of the Prophet (ﷺ)."
  },
  9: {
    hinglishNarrator: "Riwayat hai: Sayyidina Musa bin Salamah se Abu Qatadah ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi yahi bayan hua ke musafir ke liye akele do rakat padhna Abu al-Qasim (ﷺ) ki sunnat hai." }
    ],
    summaryMessage: "Sahaba-e-kiram har mas'ale mein Nabi (ﷺ) ki sunnat ko hi asal daleel aur marja qarar dete the.",
    summaryMessageEnglish: "The Companions consistently anchored their juridical answers in the authoritative lifestyle and precedents of the Prophet (ﷺ)."
  },
  10: {
    hinglishNarrator: "Riwayat hai: Sayyidina Hafs bin Asim (رحمة الله عليه) se:",
    bullets: [
      { label: "Ibn Umar (رضي الله عنهما) Ka Safar", text: "Main Makkah ke raste mein Sayyidina Abdullah bin Umar (رضي الله عنهما) ke sath tha. Unhone hamein Zohar ki do rakat padhai, phir apne kheme ki taraf laut gaye." },
      { label: "Nawafil Par Tanbih", text: "Unhone dekha ke kuch log khade namaz (sunnatein/nawafil) padh rahe hain, to poocha: 'Yeh log kya kar rahe hain?' Maine kaha: 'Nawafil padh rahe hain.' Unhone farmaya: 'Agar main nafl padhne wala hota to apni farz namaz hi poori (char rakat) na kar leta?!'" },
      { label: "Khulafa-e-Rashideen Ka Ma'mool", text: "'Maine Rasoolullah (ﷺ) ke sath safar kiya, Aapne safar mein do rakat se zyada nahi padhi yahan tak ke Allah ne Aapki rooh qabz farmai; aur Abu Bakr, Umar aur Uthman ke sath bhi safar kiya, sabhi ne safar mein hamesha do rakat hi ada keen!'" }
    ],
    summaryMessage: "Safar ke dauran farz namazon ke sath sunan-e-ratibah chhod dena sunnat hai, kyunke rukhsaat par amal karna nafl padhne se zyada mehboob hai.",
    summaryMessageEnglish: "Foregoing routine regular Sunnahs during travel honors the divine concession; the Prophet and the Rightly Guided Caliphs consistently confined themselves to two units."
  },
  11: {
    hinglishNarrator: "Riwayat hai: Sayyidina Hafs bin Asim (رحمة الله عليه) se:",
    bullets: [
      { label: "Beemari Ki Ayadat", text: "Main beemar hua to Sayyidina Ibn Umar meri ayadat ke liye tashreef laye. Maine unse safar mein sunnaton ke bare mein poocha." },
      { label: "Uswah-e-Hasana", text: "Unhone farmaya: 'Rasoolullah (ﷺ) safar mein do hi rakat padhte the aur Quran farmata hai: {لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ} (Bila-shuba tumhare liye Rasoolullah ki zaat mein behtareen namoona hai).'" }
    ],
    summaryMessage: "Rasoolullah (ﷺ) ki pairwi har cheez par muqaddam hai; safar mein qasr karna deen ki kamil itteba ka hissa hai.",
    summaryMessageEnglish: "Emulating the Messenger of Allah (ﷺ) represents the paramount ideal; adhering to prayer reduction in travel demonstrates complete devotion to his guidance."
  },
  12: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Madinah Mein Char, Zul-Hulaifah Mein Do", text: "Rasoolullah (ﷺ) ne Madinah Munawwarah mein Zohar ki namaz char (4) rakat padhi, aur Zul-Hulaifah (jo Madinah se takreeban 6 meel door hai) mein Asr ki namaz do (2) rakat padhai." }
    ],
    summaryMessage: "Apne shehar ki aabaadi se bahar nikalte hi safar shuru ho jata hai aur namaz qasr padhna sunnat ban jati hai.",
    summaryMessageEnglish: "The journey officially commences once the outer limits of one's home city are cleared, validating the shortening of prayer even at adjacent waypoints."
  },
  13: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Hajjat-ul-Wida ke safar par rawana hote waqt Huzoor (ﷺ) ne Madinah mein Zohar 4 aur Zul-Hulaifah pahunch kar Asr 2 rakat ada farmai." }
    ],
    summaryMessage: "Safar ke aaghaz par hi rukhsaat par amal shuru ho jata hai jo musafir ke liye shar'i suhoolat hai.",
    summaryMessageEnglish: "Legal concessions take effect immediately at the journey's threshold, relieving travelers as they embark toward their destination."
  },
  14: {
    hinglishNarrator: "Riwayat hai: Sayyidina Yahya bin Yazid al-Huna'i (رحمة الله عليه) se:",
    bullets: [
      { label: "Qasr Ki Masafat Ka Sawal", text: "Maine Sayyidina Anas bin Malik (رضي الله عنه) se poocha: 'Kitne faasle par namaz qasr ki jaye?'" },
      { label: "Teen Meel Ya Teen Farsakh", text: "Unhone farmaya: 'Rasoolullah (ﷺ) jab teen (3) meel ya teen (3) farsakh (ek farsakh takreeban 3 meel hota hai) ki musafat par nikalte to do rakat padhte the.'" }
    ],
    summaryMessage: "Safar ke qaleel ya kaseer hone mein Sahaba ka ma'mool yeh tha ke shehar se bahar nikal kar qasr farmate the.",
    summaryMessageEnglish: "Setting forth beyond metropolitan borders for a legitimate journey activates the shortening privilege according to prophetic custom."
  },
  15: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jubair bin Nufair (رحمة الله عليه) se:",
    bullets: [
      { label: "Shatrah Ka Safar", text: "Main Shurahbil bin al-Simt ke sath Domah ke qareeb ek gaon gaya jo 17 ya 18 meel door tha, to unhone do rakat namaz padhai." },
      { label: "Umar (رضي الله عنه) Ka Amal", text: "Maine unse poocha to unhone farmaya: 'Maine Sayyidina Umar (رضي الله عنه) ko Zul-Hulaifah mein do rakat padhte dekha aur unhone farmaya ke Nabi (ﷺ) ne bhi aisa hi kiya tha.'" }
    ],
    summaryMessage: "Ek manzil (takreeban 18 meel) ke safar par bhi qasr karna Sahaba aur Khulafa-e-Rashideen se saabit hai.",
    summaryMessageEnglish: "Shortening prayers over a distance of seventeen to eighteen miles is well-established through the actions of the Caliphs and Companions."
  },
  16: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jubair bin Nufair se Shu'bah ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Shu'bah ne Yahya bin Yazid ke raste se 17 ya 18 meel ke faasle par do rakat padhne ka yahi asar naqal farmaya." }
    ],
    summaryMessage: "Hadith ki asnaad ka ba-ham mutabiqat rakhna is mas'ale ki sihhat par mohar lagata hai.",
    summaryMessageEnglish: "Concurring chains of transmission corroborate the historical validity of this geographic precedent for shortening prayers."
  },
  17: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Madinah Se Makkah Ka Safar", text: "Hum Rasoolullah (ﷺ) ke sath Madinah se Makkah ke liye nikle, to Aap (ﷺ) musalsal do do rakat padhte rahe yahan tak ke hum wapis Madinah aa gaye." },
      { label: "Makkah Mein Qayam", text: "Poocha gaya: 'Aapne Makkah mein kitne din qayam kiya tha?' Anas ne farmaya: 'Humne wahan das (10) din qayam kiya tha (aur qasr hi padha).'" }
    ],
    summaryMessage: "Safar ke dauran jab tak mustaqil iqamat ki niyat na ho, das din ya us se zyada bhi qasr padhna jaiz hai.",
    summaryMessageEnglish: "Throughout a ten-day stay in Makkah without intent of permanent residence, the Prophet (ﷺ) continually shortened his prayers to two units."
  },
  18: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi yahi bayan hua ke Nabi (ﷺ) ne poore safar-e-Hajj mein do do rakat hi ada farmai." }
    ],
    summaryMessage: "Hajjat-ul-Wida mein Rasoolullah (ﷺ) ka musalsal qasr padhna ummat ke liye aasan tareen rehnumai hai.",
    summaryMessageEnglish: "The Prophet's consistent practice of shortening throughout the Farewell Pilgrimage offers an enduring paradigm of ease for pilgrims."
  },
  19: {
    hinglishNarrator: "Riwayat hai: Sayyidina Yahya bin Abi Ishaq se, unhone Anas (رضي الله عنه) se:",
    bullets: [
      { label: "Hajj Ka Safar", text: "Unhone farmaya: 'Hum Madinah se Hajj ke liye nikle aur wapsi tak barabar do do rakat padhte rahe.'" }
    ],
    summaryMessage: "Ibadat-e-Hajj ke safar mein roohani tawajjuh ko barqarar rakhne ke liye farz namazon mein qasr mashroo' kiya gaya hai.",
    summaryMessageEnglish: "Shortening prayers during pilgrimage allows the believer to focus inward devotion upon sacred rites without physical exhaustion."
  },
  20: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas (رضي الله عنه) se mukhtasar sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is riwayat mein Hajj ka lafz zikr kiye baghair safar mein musalsal do do rakat padhne ka bayan hai." }
    ],
    summaryMessage: "Har shar'i safar mein qasr ka hukum yaksan taur par nafiz hota hai.",
    summaryMessageEnglish: "The ruling of shortening applies uniformly across all legitimate travels regardless of specific destination or purpose."
  },
  21: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim bin Abdullah se, unhone apne walid (Ibn Umar) se:",
    bullets: [
      { label: "Mina Mein Do Rakat", text: "Rasoolullah (ﷺ) ne Mina mein musafir ki namaz (do rakat) padhai, aur Aapke baad Sayyidina Abu Bakr aur Sayyidina Umar ne bhi do rakat padhai." },
      { label: "Uthman (رضي الله عنه) Ka Ibteda-e-Khilafat", text: "Aur Sayyidina Uthman (رضي الله عنه) ne bhi apni khilafat ke ibtedai aath (8) saal tak do rakat padhai, phir baad mein unhone char rakat padhana shuru farmaya." }
    ],
    summaryMessage: "Mina ke maqam par Hajj ke dauran do rakat padhna sunnat-e-nabawi aur sunnat-e-Khulafa-e-Rashideen hai.",
    summaryMessageEnglish: "Shortening the prayer to two units at Mina during Hajj reflects the explicit Sunnah of the Prophet (ﷺ) and the early Caliphs."
  },
  22: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim bin Abdullah se Zuhri ke raste se:",
    bullets: [
      { label: "Char Rakat Ka Sabab", text: "Zuhri ne bayan kiya ke Sayyidina Uthman (رضي الله عنه) ne aakhir mein char rakat isliye padhai kyunke badwi aur aam dehati log کثرت se jama the, to unhe darr hua ke log do rakat ko hi asal farz na samajh lein." }
    ],
    summaryMessage: "Sayyidina Uthman (رضي الله عنه) ka char rakat padhna ummat ki taleem aur aam logon ki maslehat ke tehat tha.",
    summaryMessageEnglish: "Caliph Uthman's later decision to complete four units at Mina was an administrative precaution to prevent bedouins from assuming the base prayer was only two."
  },
  23: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Mina Ka Ma'mool", text: "Rasoolullah (ﷺ) ne Mina mein do rakat padhi, phir Abu Bakr ne do padhi, phir Umar ne do padhi, aur Uthman ne apni khilafat ke aaghaz mein do padhi phir char padhi." }
    ],
    summaryMessage: "Nabi (ﷺ) aur Shaikhain (Abu Bakr o Umar) ka mustaqil tareeqa do rakat hi raha.",
    summaryMessageEnglish: "The Prophet (ﷺ) and the foremost Caliphs Abu Bakr and Umar consistently maintained two units at Mina."
  },
  24: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Misl Hadees", text: "Is sanad mein bhi Uthman (رضي الله عنه) ke ibtedai daur mein do rakat aur baad mein char rakat padhne ka zikr hai." }
    ],
    summaryMessage: "Sahaba ikhtelaf-e-raye ke bawajood aapas mein ittehad aur jamat ka ehtiram barqarar rakhte the.",
    summaryMessageEnglish: "Despite differing legal interpretations on completion, the Companions upheld mutual respect and communal cohesion."
  },
  25: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Musafir Ki Namaz", text: "Rasoolullah (ﷺ) ne Mina mein musafir ki namaz ada farmai, Abu Bakr aur Umar ne bhi aisa hi kiya, aur Uthman ne aath baras tak aisa kiya phir char padhi." }
    ],
    summaryMessage: "Mina mein namaz ko qasr karna sunnat-e-muakkadah hai jise tark nahi karna chahiye.",
    summaryMessageEnglish: "Observing shortened prayers in Mina remains a confirmed prophetic practice strongly encouraged for pilgrims."
  },
  26: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se Shu'bah ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Shu'bah ne isi sanad se riwayat naqal ki magar isme aath saal ka zikr nahi kiya." }
    ],
    summaryMessage: "Riwayat ke mukhtalif alfaaz hadith ki hifazat aur daryaft ki bareeki ko wazeh karte hain.",
    summaryMessageEnglish: "Textual variations recorded by transmitters demonstrate the meticulous scrutiny characterizing canonical hadith preservation."
  },
  27: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibrahim an-Nakha'i se, Abd al-Rahman ke hawale se:",
    bullets: [
      { label: "Uthman (رضي الله عنه) Ki Char Rakat", text: "Sayyidina Uthman ne Mina mein hamein char rakat padhai. Jab iska zikr Sayyidina Abdullah bin Mas'ud (رضي الله عنه) se hua to unhone {إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ} padha." },
      { label: "Ibn Mas'ud (رضي الله عنه) Ka Amal", text: "Phir unhone farmaya: 'Kash mere hisse mein char ki bajaye do aisi rakat aati jo Allah ke haan maqbool hoti!' Phir bhi unhone jamat ke sath char rakat hi padhi aur farmaya: 'Ikhtelaf sharr (bura) hai.'" }
    ],
    summaryMessage: "Ibn Mas'ud (رضي الله عنه) ka farmuda: 'Al-Khilafu Sharrun' (ikhtelaf sharr hai)—apni zaati raye ke bawajood ijtemaiyat aur ameer ki iqtida mein namaz padhna lazim hai.",
    summaryMessageEnglish: "Ibn Mas'ud's immortal maxim 'Discord is evil' teaches that communal unity behind the recognized leader supersedes individual juristic preference."
  },
  28: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Mas'ud (رضي الله عنه) se A'mash ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "A'mash ne Ibrahim ke raste se Sayyidina Ibn Mas'ud ka yahi waqia naqal kiya ke unhone sunnat ko yaad karte hue bhi jamat ka sath diya." }
    ],
    summaryMessage: "Sahaba ka yeh tarz-e-amal musalmano ke liye ittehad aur aapas ke aman ka behtareen dars hai.",
    summaryMessageEnglish: "The Companions' pragmatic submission to communal harmony offers a timeless lesson against sectarian friction."
  },
  29: {
    hinglishNarrator: "Riwayat hai: Sayyidina Haritha bin Wahb al-Khuza'i (رضي الله عنه) se:",
    bullets: [
      { label: "Hujjat-ul-Wida Ki Bheed Mein Do Rakat", text: "Unhone farmaya: 'Maine Hajjat-ul-Wida mein Rasoolullah (ﷺ) ke piche Mina mein do rakat namaz padhi, halanke hum tadad mein pehle se kahin zyada the aur intehai pur-aman halat mein the.'" }
    ],
    summaryMessage: "Logon ki kaseer tadad aur mukammal aman hone ke bawajood safar ki wajah se qasr hi sunnat raha.",
    summaryMessageEnglish: "Despite peak crowds and absolute tranquility during the Farewell Pilgrimage, travel conditions governed the continuous observance of qasr."
  },
  30: {
    hinglishNarrator: "Riwayat hai: Sayyidina Haritha bin Wahb (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Sufyan ne Abu Ishaq ke zariye riwayat kiya ke Haritha ne farmaya: Hum tadad mein sab se zyada aur aman mein the, tab bhi Nabi (ﷺ) ne Mina mein do hi rakat padhai." }
    ],
    summaryMessage: "Namaz-e-qasr ka talluq khauf se nahi balki safar se hai; amniyat mein bhi do rakat padhna mukammal deen hai.",
    summaryMessageEnglish: "The dispensation of shortening is tied to travel rather than danger; observing two units in peace represents complete compliance."
  },
  31: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Shadeed Thand Aur Hawa Ki Raat", text: "Sayyidina Ibn Umar ne ek intehai sardi aur tez hawa wali raat mein namaz ki azaan di, phir pukara: 'Ala sallu fi rihalikum—Khabardar! Apne thikanon (deron/gharont) par hi namaz padh lo!'" },
      { label: "Nabi (ﷺ) Ka Hukm", text: "Phir farmaya: 'Rasoolullah (ﷺ) muezzin ko hukm dete the ke jab sardi aur barish wali raat ho to azaan ke baad kahe: Khabardar! Apne thikanon par hi namaz padh lo.'" }
    ],
    summaryMessage: "Shadeed sardi, tez aandhi ya barish ke waqt masjid aane ki bajaye ghar par namaz padhne ki shar'i ijazat hai.",
    summaryMessageEnglish: "Torrential downpours, icy winds, and extreme cold justify praying at home; announcing 'Pray in your dwellings' during the call is authentic sunnah."
  },
  32: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Barish Ka Izafa", text: "Is sanad mein 'thandi aur tez hawa' ke sath 'barish wali raat' ka bhi zikr aaya hai ke muezzin ne dervaaze par namaz padhne ki aawaz lagayi." }
    ],
    summaryMessage: "Islam deen-e-fitrat hai jo insani takleef aur mashaqqat ko door karne ke liye rukhsaat ata karta hai.",
    summaryMessageEnglish: "Islam harmonizes with natural human realities by providing merciful exemptions during inclement weather."
  },
  33: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se Dajnan ke maqam par:",
    bullets: [
      { label: "Dajnan Ka Waqia", text: "Unhone Makkah ke raste mein Dajnan ke maqam par azaan di, phir 'Ala sallu fi rihalikum' pukara aur farmaya ke Nabi (ﷺ) safar mein barish ya sardi ke waqt aisa hukm farmate the." }
    ],
    summaryMessage: "Safar ke padao par barish ya keechad ho to qafila wahi apne khemon mein namaz ada kar sakta hai.",
    summaryMessageEnglish: "Travel encampments encountering mud or storms are fully permitted to conduct their prayers within individual tents."
  },
  34: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se:",
    bullets: [
      { label: "Safar Mein Barish", text: "Hum Rasoolullah (ﷺ) ke sath ek safar mein nikle to barish shuru ho gayi. Aap (ﷺ) ne farmaya: 'Tum mein se jo shakhs chahe wo apne thikane par hi namaz padh le.'" }
    ],
    summaryMessage: "Barish ke dauran ijtemai jamat mein aane ki dushwari ho to akele ya dere par padhna bila-karahat jaiz hai.",
    summaryMessageEnglish: "The Prophet (ﷺ) explicitly granted permission to pray at one's personal shelter whenever rainfall impedes travel or assembly."
  },
  35: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Muezzin Ko Hukm", text: "Sayyidina Ibn Abbas ne barish ke din apne muezzin se farmaya: 'Jab tum {أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ} keh chuko to {حَيَّ عَلَى الصَّلَاةِ} na kehna, balki kehna: {صَلُّوا فِي بُيُوتِكُمْ} (Apne gharon mein namaz padh lo).'" },
      { label: "Logon Ka Ta'ajjub Aur Jawab", text: "Logon ne is par ta'ajjub kiya to Ibn Abbas ne farmaya: 'Kya tum ta'ajjub karte ho? Halanke yeh us zaat (ﷺ) ne kiya hai jo mujh se behtar the! Jumu'ah wajib hai magar main napasand karta hoon ke tumhe masjid lakar keechad aur phisaln mein mubtala karoon.'" }
    ],
    summaryMessage: "Keechad, phislan aur shadeed barish ke din Jumu'ah ke liye bhi ghar par Zohar padhne ki rukhsaat hai, aur azaan mein 'Sallu fi buyutikum' kehna sunnat hai.",
    summaryMessageEnglish: "Hazardous mud and blinding rain permit offering Dhuhr at home in lieu of Friday Jumu'ah; substituting the call with 'Pray in your homes' is prophetic."
  },
  36: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin al-Harith se, Ibn Abbas (رضي الله عنهما) ke hawale se:",
    bullets: [
      { label: "Basra Ka Khutbah", text: "Ibn Abbas ne keechad wale din hamein khitab farmaya aur jab muezzin ne azaan di to use gharon mein namaz padhne ki nida lagane ka hukm diya." }
    ],
    summaryMessage: "Aima aur hukmaranon ko chahiye ke mosami halaat ki shiddat mein awam ke liye sahulat aur rukhsaat ka ailaan karein.",
    summaryMessageEnglish: "Religious leaders are responsible for proactively facilitating ease for the public during debilitating climatic conditions."
  },
  37: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas (رضي الله عنهما) se Ayyub aur Asim ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Ayyub aur Asim al-Ahwal ne isi sanad se Ibn Abbas ka yahi amali dars naqal kiya." }
    ],
    summaryMessage: "Ibadat mein logon ko be-ja mashaqqat mein daalna shariat ke maqasid ke khilaf hai.",
    summaryMessageEnglish: "Imposing unwarranted hardship upon congregants directly contradicts the foundational objectives of the Islamic Shariah."
  },
  38: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin al-Harith se doosri sanad se:",
    bullets: [
      { label: "Misl Bayan", text: "Is riwayat mein bhi keechad aur phislan se logon ko bachane ke liye azaan mein aasan lafz sikhaye gaye." }
    ],
    summaryMessage: "Deen-e-Islam insaan ki jaan, sehat aur aasaish ki poori hifazat karta hai.",
    summaryMessageEnglish: "The comprehensive mercy of Islam safeguards physical well-being alongside spiritual devotion."
  },
  39: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin al-Harith se:",
    bullets: [
      { label: "Jumu'ah Ke Din Ka Waqia", text: "Ibn Abbas ke muezzin ne Jumu'ah ke din barish mein azaan di aur farmaya: 'Sallu fi buyutikum' (apne gharon mein namaz padho)." }
    ],
    summaryMessage: "Jumu'ah jaisi azeem farz namaz mein bhi qudrati rukawat ke waqt shariat ne takhfeef ata farmai hai.",
    summaryMessageEnglish: "Even for the momentous Friday prayer, genuine environmental barriers trigger legitimate legal exemptions."
  },
  40: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Abbas (رضي الله عنهما) se mukhtasar sanad se:",
    bullets: [
      { label: "Misl Hadees", text: "Is sanad mein bhi wahi bayan hai ke Rasoolullah (ﷺ) ne barish ke din muezzin ko gharon mein namaz ki nida ka hukm farmaya tha." }
    ],
    summaryMessage: "Sunnat-e-Rasool har zamane ke musalmano ke liye aasan aur mutaharrik raasta hai.",
    summaryMessageEnglish: "The pristine prophetic precedent provides dynamic, practical solutions across changing eras."
  },
  41: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Oont Par Nafl Namaz", text: "Rasoolullah (ﷺ) safar mein apni oontni par nafl namaz padh liya karte the, chahe uska rukh kisi bhi taraf ho jata, Aap sar ke ishare se ruku aur sajdah farmate the." }
    ],
    summaryMessage: "Safar ke dauran sawari (oont, gadi, train waghera) par ishare se nafl namaz padhna jaiz hai, khwah rukh Qiblah se phir jaye.",
    summaryMessageEnglish: "Offering voluntary prayers atop a conveyance using gestures for bowing and prostration is permitted, regardless of directional turns."
  },
  42: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Khaiber Ka Rasta", text: "Unhone farmaya: 'Nabi (ﷺ) jab Makkah se Madinah laut-te to sawari par rukh kiye baghair namaz padhte, aur isi bare mein aayat utri: {فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ} (Tum jidhar bhi rukh karo wahi Allah ki zaat hai).'" }
    ],
    summaryMessage: "Safar mein nafl namaz ke liye Qiblah rukh hona shart nahi hai; sawari jis taraf ja rahi ho usi taraf ishare se namaz padh li jaye.",
    summaryMessageEnglish: "Facing the Qiblah is not an absolute prerequisite for voluntary prayers while journeying; moving in the travel direction suffices."
  },
  43: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Farz Aur Nafl Ka Farq", text: "Rasoolullah (ﷺ) sawari par nafl padhte the, lekin farz namaz ke liye sawari se neeche utar kar zameen par Qibla rukh khade hote the." }
    ],
    summaryMessage: "Farz namaz ke liye zameen par utar kar Qibla rukh khada hona lazim hai jab tak ke koi shadeed khauf ya beemari na ho.",
    summaryMessageEnglish: "Unlike voluntary prayers, obligatory prayers necessitate dismounting onto the earth to face the Qiblah under normal conditions."
  },
  44: {
    hinglishNarrator: "Riwayat hai: Sayyidina Ibn Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi wahi bayan hai ke farz namaz ke liye Huzoor (ﷺ) sawari se neeche utar jate the." }
    ],
    summaryMessage: "Farz namaz ki hurmat aur adaab nawafil se aala aur sakht hain.",
    summaryMessageEnglish: "Obligatory prayers possess distinct sanctities requiring physical dismounting and exact spatial orientation."
  },
  45: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Gadhay Par Namaz", text: "Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko gadhay ki pusht par (nafl) namaz padhte dekha jabke Aap Khaiber ki taraf rukh kiye hue the.'" }
    ],
    summaryMessage: "Safar mein kisi bhi paak sawari par nafl namaz ada ki ja sakti hai.",
    summaryMessageEnglish: "Voluntary prayers may legitimately be offered upon any clean conveyance during travel."
  },
  46: {
    hinglishNarrator: "Riwayat hai: Sayyidina Sa'id bin Yasar (رحمة الله عليه) se:",
    bullets: [
      { label: "Ibn Umar Ke Sath Safar", text: "Main Sayyidina Ibn Umar ke sath Makkah ke raste mein tha. Subah ka andesha hua to main sawari se utar gaya aur zameen par Witr padha, phir unke paas pahuncha." },
      { label: "Ibn Umar Ka Dars", text: "Unhone poocha: 'Kahan the?' Maine kaha: 'Subah hone ke darr se utar kar Witr padha.' Unhone farmaya: 'Kya tumhare liye Rasoolullah (ﷺ) ki zaat mein behtareen namoona nahi? Rasoolullah (ﷺ) to oont par hi Witr padh liya karte the!'" }
    ],
    summaryMessage: "Witr ki namaz bhi safar mein sawari par ada ki ja sakti hai, aur sunnat-e-nabawi par chalna har be-ja takalluf se behtar hai.",
    summaryMessageEnglish: "Offering Witr atop one's mount is authentically verified; simplicity following the prophetic pattern is superior to self-imposed rigor."
  },
  47: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Dinar se, unhone Ibn Umar se:",
    bullets: [
      { label: "Sawari Par Witr", text: "Rasoolullah (ﷺ) safar mein apni sawari par hi Witr ki namaz ada farma liya karte the." }
    ],
    summaryMessage: "Safar ki mushaqqat mein Witr ka sawari par ada ho jana ummat ke liye azeem sahulat hai.",
    summaryMessageEnglish: "The allowance to perform Witr upon one's conveyance shields the traveler from forfeiting this emphasized night prayer."
  },
  48: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Sar Ke Ishare Se Witr", text: "Rasoolullah (ﷺ) raat ko apni sawari par sar ke ishare se namaz padhte the jidhar bhi uska moonh hota, aur usi par Witr padh lete the, albatta farz namaz uspe nahi padhte the." }
    ],
    summaryMessage: "Raat ki nafl ibadat aur Witr ko safar mein bhi jari rakhna chahiye aur sawari par baith kar hi ada kiya ja sakta hai.",
    summaryMessageEnglish: "Night vigils and Witr should be sustained during journeys, facilitated effortlessly through gestures atop mounts."
  },
  49: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim bin Abdullah se, unhone apne walid se:",
    bullets: [
      { label: "Misl Riwayat", text: "Salim ne apne walid se naqal kiya ke Nabi (ﷺ) oont par sar ke ishare se Witr padhte the." }
    ],
    summaryMessage: "Aima-e-hadees ne mutaddid asnaad se is sunnat ki tasdeeq farmai hai.",
    summaryMessageEnglish: "Multiple scholarly lineages corroborate the prophetic practice of gesturing Witr upon moving mounts."
  },
  50: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Amir bin Rabi'ah se, unhone apne walid se:",
    bullets: [
      { label: "Amir bin Rabi'ah Ka Mushahida", text: "Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko raat ke waqt safar mein dekha ke Aap apni sawari par sar ke ishare se namaz padh rahe the, jidhar bhi sawari ka rukh mudta tha, lekin farz namaz mein Aapne aisa hargiz nahi kiya.'" }
    ],
    summaryMessage: "Sahaba-e-kiram ne Nabi (ﷺ) ke shab-o-roz ke a'maal ko intehai aetihaat aur wazahat ke sath mehfooz kiya.",
    summaryMessageEnglish: "The Companions observed and documented the nocturnal devotional habits of the Prophet (ﷺ) with pristine clarity."
  },
  51: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Sirin se:",
    bullets: [
      { label: "Anas bin Malik Ka Istiqbal", text: "Hum Sham se aate waqt Ain at-Tamr ke maqam par Sayyidina Anas bin Malik se mile. Maine unhe dekha ke wo gadhay par sawari kiye namaz padh rahe the aur unka chehra qiblah ke bayein taraf tha." },
      { label: "Anas (رضي الله عنه) Ka Jawab", text: "Maine poocha: 'Aapne qiblah ke alawah rukh karke namaz padhi?' Unhone farmaya: 'Agar maine Rasoolullah (ﷺ) ko aisa karte na dekha hota to main kabhi aisa na karta!'" }
    ],
    summaryMessage: "Sahaba-e-kiram ka har chhota bada amal sirf aur sirf Rasoolullah (ﷺ) ke deedar aur itteba par mabni hota tha.",
    summaryMessageEnglish: "Every Companion practice derived its legitimacy exclusively from witnessed prophetic precedent and unwavering obedience."
  },
  52: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Jaldi Rawangi Par Do Namazein Jama", text: "Rasoolullah (ﷺ) ko jab safar mein jaldi rawana hona hota (shadeed ta'jeel hoti), to Aap Maghrib aur Isha ki namaz ko mila kar (jama karke) ada farmate the." }
    ],
    summaryMessage: "Safar ki jaldi ya dushwari ke waqt Maghrib aur Isha ko ek sath jama karke padhna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Combining Maghrib and Isha together while pressing forward rapidly on a journey represents established prophetic practice."
  },
  53: {
    hinglishNarrator: "Riwayat hai: Sayyidina Nafi' (رحمة الله عليه) se:",
    bullets: [
      { label: "Ibn Umar Ka Amal", text: "Jab Sayyidina Ibn Umar ko safar mein jaldi hoti to wo Maghrib ko mo'khar karte yahan tak ke shafaq ghayab hone ke qareeb ho jati, phir utar kar Maghrib aur Isha ek sath padhte the." }
    ],
    summaryMessage: "Jam' al-Ta'kheer (pehli namaz ko doosri ke waqt mein le ja kar jama karna) safar mein ba'is-e-sahulat hai.",
    summaryMessageEnglish: "Jam' al-Ta'khir (deferring the earlier prayer to combine it at the onset of the later prayer) offers practical ease for travelers."
  },
  54: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim bin Abdullah se, unhone apne walid se:",
    bullets: [
      { label: "Maghrib Aur Isha Ka Jam'", text: "Maine Rasoolullah (ﷺ) ko dekha ke jab Aapko safar mein jaldi kooch karna hota to Aap Maghrib ko roke rakhte aur use Isha ke sath jama karke padhte the." }
    ],
    summaryMessage: "Safar ke qafilo ke liye rawangi ke waqt namazon ko jama karna behtareen nazm aur aasaish peda karta hai.",
    summaryMessageEnglish: "Combining prayers accommodates departure schedules, preventing continuous disjointed stops along transit routes."
  },
  55: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim bin Abdullah se doosri sanad se:",
    bullets: [
      { label: "Shafaq Ke Baad", text: "Is riwayat mein hai ke Huzoor (ﷺ) Maghrib ko mo'khar farmate aur shafaq doobne ke baad dono namazein ek sath padhte the." }
    ],
    summaryMessage: "Safar mein waqt ki wus'at aur rukhsaat dono Allah ki taraf se bando par in'aam hain.",
    summaryMessageEnglish: "The flexible window granted to combine prayers exemplifies divine mercy toward traveling believers."
  },
  56: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Zawal Se Pehle Kooch", text: "Rasoolullah (ﷺ) jab zawaal se pehle safar shuru farmate to Zohar ko Asr ke waqt tak mo'khar karte, phir padao daal kar dono ko jama karke padhte the." },
      { label: "Zawal Ke Baad Kooch", text: "Aur agar safar shuru karne se pehle sooraj dhal jata (zawaal ho jata), to pehle Zohar padhte phir sawar hote the." }
    ],
    summaryMessage: "Agar zawaal se pehle rawana hon to Zohar ko Asr ke sath jama karein (Jam' Ta'kheer), aur agar zawaal ke baad rawana hon to pehle Zohar padh kar niklein.",
    summaryMessageEnglish: "If departing before solar noon, defer Dhuhr to combine with Asr; if departing after noon, observe Dhuhr first before mounting."
  },
  57: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se:",
    bullets: [
      { label: "Namazo Ka Jam'", text: "Nabi (ﷺ) jab do namazon ko jama karne ka irada farmate to Zohar ko Asr ke shuru waqt tak mo'khar karke dono ko ek sath ada farmate the." }
    ],
    summaryMessage: "Zohar aur Asr ko safar mein ek sath padhna sunnat-e-nabawi ka mustanad hissa hai.",
    summaryMessageEnglish: "Joining Dhuhr and Asr together on journeys is firmly anchored in authentic apostolic practice."
  },
  58: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Malik (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Asr Ke Waqt Jam'", text: "Is riwayat mein bhi wahi bayan hai ke jab jaldi chalna hota to Zohar ko Asr ke waqt tak rok kar dono ko jama karte the." }
    ],
    summaryMessage: "Safar ki tezi aur zaroorat ke tehat namazon ko aage peeche jama karna shar'i taur par mashroo' hai.",
    summaryMessageEnglish: "Combining prayers to accommodate urgent travel requirements aligns seamlessly with the objectives of Islamic law."
  },
  59: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Ghazwah-e-Tabuk Ka Safar", text: "Rasoolullah (ﷺ) ne Ghazwah-e-Tabuk ke safar mein Zohar aur Asr ko ek sath padha, aur Maghrib aur Isha ko bhi ek sath jama karke ada farmaya." }
    ],
    summaryMessage: "Ghazwah-e-Tabuk ke taweel aur mushaqqat-bhare safar mein Huzoor (ﷺ) ne musalsal do do namazein jama farmaeen.",
    summaryMessageEnglish: "During the grueling expedition to Tabuk, the Prophet (ﷺ) repeatedly combined Dhuhr with Asr and Maghrib with Isha."
  },
  60: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Safar Ki Jamat", text: "Unhone bayan kiya ke Nabi Kareem (ﷺ) safar mein do namazon ko aapas mein jama farmate the." }
    ],
    summaryMessage: "Jam' bainas-salatain musafir ke liye azeem roohani sahulat hai.",
    summaryMessageEnglish: "Combining two prayers constitutes an invaluable spiritual concession designed to ease travel burdens."
  },
  61: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Rawangi Ka Tareeqa", text: "Rasoolullah (ﷺ) jab safar par nikalte to Zohar aur Asr ko aur Maghrib aur Isha ko jama farmaya karte the." }
    ],
    summaryMessage: "Safar ke dauran chaar namazein do awqaat mein jama ki ja sakti hain: Zohar o Asr, aur Maghrib o Isha.",
    summaryMessageEnglish: "Travel allows consolidating four obligatory prayers into two timeframes: Dhuhr with Asr, and Maghrib with Isha."
  },
  62: {
    hinglishNarrator: "Riwayat hai: Sayyidina Mu'adh bin Jabal (رضي الله عنه) se:",
    bullets: [
      { label: "Tabuk Ka Tafseeli Bayan", text: "Hum Rasoolullah (ﷺ) ke sath Ghazwah-e-Tabuk mein nikle. Aap (ﷺ) Zohar aur Asr ko jama farmate the aur Maghrib aur Isha ko jama farmate the." },
      { label: "Jam' Taqdeem Aur Ta'kheer", text: "Ek din Aapne namaz mo'khar ki, phir bahar nikle aur Zohar o Asr jama padhai; phir kheme mein gaye aur baad mein nikal kar Maghrib o Isha jama padhai." }
    ],
    summaryMessage: "Safar ke dauran padao ki halat mein bhi Jam' Taqdeem (pehli namaz ke waqt mein) aur Jam' Ta'kheer (doosri namaz ke waqt mein) dono jaiz hain.",
    summaryMessageEnglish: "Both early combining (Jam' Taqdim) and delayed combining (Jam' Ta'khir) are permissible while traveling and encamped."
  },
  63: {
    hinglishNarrator: "Riwayat hai: Sayyidina Mu'adh bin Jabal (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Zawal Ka Lihaaz", text: "Agar sooraj dhalne se pehle kooch karte to Zohar ko Asr ke sath jama karte, aur agar dhalne ke baad kooch karte to Zohar o Asr padh kar rawana hote the." }
    ],
    summaryMessage: "Safar ke aaghaz ke waqt ke mutabiq namaz ka faisla karna sunnat-e-Rasool hai.",
    summaryMessageEnglish: "Coordinating travel departures with prayer windows reflects the prudent wisdom of the Prophet (ﷺ)."
  },
  64: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Tabuk Mein Musalsal Jam'", text: "Rasoolullah (ﷺ) ne Ghazwah-e-Tabuk ke safar mein Zohar aur Asr ko jama kiya aur Maghrib aur Isha ko jama kiya." }
    ],
    summaryMessage: "Ghazwah-e-Tabuk mein musalsal namazein jama karna is baat ki daleel hai ke zaroorat ke tehat yeh daemi rukhsaat hai.",
    summaryMessageEnglish: "Repeated combinations throughout the Tabuk expedition establish combining prayers as an enduring legal license."
  },
  65: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:",
    bullets: [
      { label: "Madinah Mein Baghair Khauf O Safar Ke Jam'", text: "Rasoolullah (ﷺ) ne Madinah Munawwarah mein (bila safar) Zohar aur Asr ko ek sath aath (8) rakat, aur Maghrib aur Isha ko ek sath saat (7) rakat padhai." },
      { label: "Jabir bin Zaid Ka Sawal", text: "Maine poocha: 'Aye Abu al-Sha'tha! Mera khayal hai ke Aapne Zohar ko aakhri waqt aur Asr ko awwal waqt padhaya hoga, aur Maghrib ko aakhri waqt aur Isha ko awwal waqt padhaya hoga?' Unhone farmaya: 'Mera bhi yahi gumaan hai.'" }
    ],
    summaryMessage: "Bila-safar hazar mein shadeed zaroorat ya mashaqqat ke waqt Jam' Soori (ek namaz ko aakhri waqt aur doosri ko foran shuru waqt mein padhna) jaiz hai taake ummat par haraj na ho.",
    summaryMessageEnglish: "In resident conditions, combining prayers constructively (Jam' Suri: delaying the first to its close and praying the second at its start) is permitted to prevent severe hardship."
  }
};

let output = `// Authentic Book 6 Hadiths (Part 1: Hadiths 1 to 65)
// Total hadiths: 65
// Fully curated in pure Roman Urdu (Hinglish) with structured bullets and unique takeaway summaries

export const curatedB6Part1 = [
`;

for (let id = 1; id <= 65; id++) {
  const h = getH(id);
  const data = part1Data[id];
  if (!data) throw new Error(`Missing curation data for hadith ${id}`);

  let hinglishText = `<p>${data.hinglishNarrator}</p><ul>`;
  for (const b of data.bullets) {
    hinglishText += `<li><strong>${b.label}:</strong> "${b.text}"</li>`;
  }
  hinglishText += `</ul>`;

  const record = {
    id: h.id,
    globalNum: h.globalNum,
    chapterNum: h.chapterNum,
    arabicText: h.ara,
    englishText: h.eng,
    hinglishText: hinglishText,
    summaryMessage: data.summaryMessage,
    summaryMessageEnglish: data.summaryMessageEnglish
  };

  output += `  ${JSON.stringify(record, null, 2)},\n`;
}

output += `];\n`;

fs.writeFileSync('scripts/curated-b6-part1.mjs', output, 'utf8');
console.log('Successfully wrote scripts/curated-b6-part1.mjs for 65 hadiths!');
