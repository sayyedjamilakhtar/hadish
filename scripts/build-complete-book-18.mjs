import fs from 'fs';
import { b18Part1 } from './b18-data-part1.mjs';
import { b18Part2 } from './b18-data-part2.mjs';

const rawData = JSON.parse(fs.readFileSync('data/bukhari/book-18.json', 'utf8'));

rawData.title = "Shortening the Prayers (At-Taqseer)";
rawData.arabicTitle = "كتاب تقصير الصلاة";
rawData.hinglishTitle = "Safar Mein Namaz Ka Qasr (Kitab Taqseer-as-Salat)";

const chaptersConfig = {
  1: {
    title: "For what period of stay one should offer shortened prayers (Qasr)",
    arabicTitle: "باب مَا جَاءَ فِي التَّقْصِيرِ وَكَمْ يُقِيمُ حَتَّى يَقْصُرَ"
  },
  2: {
    title: "Offering prayer at Mina during Hajj",
    arabicTitle: "باب الصَّلاَةِ بِمِنًى"
  },
  3: {
    title: "How long the Prophet ﷺ stayed during the Hajj",
    arabicTitle: "باب كَمْ أَقَامَ النَّبِيُّ صلى الله عليه وسلم فِي حَجَّتِهِ"
  },
  4: {
    title: "The length of journey that makes it permissible to shorten the prayer",
    arabicTitle: "باب فِي كَمْ يَقْصُرُ الصَّلاَةَ",
    introArabic: "وَسَمَّى النَّبِيُّ صلى الله عليه وسلم يَوْمًا وَلَيْلَةً سَفَرًا. وَكَانَ ابْنُ عُمَرَ وَابْنُ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمْ يَقْصُرَانِ وَيُفْطِرَانِ فِي أَرْبَعَةِ بُرُدٍ وَهِيَ سِتَّةَ عَشَرَ فَرْسَخًا.",
    introEnglish: 'And the Prophet ﷺ named a day and a night a journey. And Ibn Umar and Ibn Abbas used to shorten prayers and break fasts in a distance of four burud, which equals sixteen farsakhs (around 48 miles / 77 km).',
    introHinglish: 'Aur Nabi Kareem ﷺ ne ek din aur ek raat ki musafat ko safar qarar diya; aur Hazrat Ibn Umar aur Hazrat Ibn Abbas (رضي الله عنهم) chaar barid (jo 16 farsakh ya taqreeban 77-80 kilometer bante hain) ke safar par namaz qasr karte the aur roza chhodte the.'
  },
  5: {
    title: "When a traveler leaves his home city limits, he can shorten his prayer",
    arabicTitle: "باب يَقْصُرُ إِذَا خَرَجَ مِنْ مَوْضِعِهِ",
    introArabic: "وَخَرَجَ عَلِيٌّ عَلَيْهِ السَّلاَمُ فَقَصَرَ وَهْوَ يَرَى الْبُيُوتَ، فَلَمَّا رَجَعَ قِيلَ لَهُ هَذِهِ الْكُوفَةُ. قَالَ لاَ حَتَّى نَدْخُلَهَا.",
    introEnglish: 'And Ali (peace be upon him) set out and shortened the prayer while he could still see the houses; and when he returned it was said to him: "This is Kufa." He said: "No (we shall not pray full) until we enter it."',
    introHinglish: 'Aur Hazrat Ali (رضي الله عنه) safar ke liye nikle to shehar ke makaanat dikhte hue hi qasr shuru kar diya; aur jab wapas laute to kaha gaya ye Kufa aa gaya hai, to unhone farmaya: "Nahi (hum qasr hi padhenge) jab tak ke hum iske andar dakhil na ho jayen."'
  },
  6: {
    title: "Three Rak'at of Maghrib prayer are never shortened during a journey",
    arabicTitle: "باب يُصَلِّي الْمَغْرِبَ ثَلاَثًا فِي السَّفَرِ"
  },
  7: {
    title: "Offering voluntary prayers (Nawafil) atop animals and mounts facing any direction",
    arabicTitle: "باب صَلاَةِ التَّطَوُّعِ عَلَى الدَّوَابِّ وَحَيْثُمَا تَوَجَّهَتْ بِهِ"
  },
  8: {
    title: "Offering voluntary prayer by head gestures while riding on an animal",
    arabicTitle: "باب الإِيمَاءِ عَلَى الدَّابَّةِ"
  },
  9: {
    title: "Dismounting from the animal to offer the compulsory (Farz) prayer",
    arabicTitle: "باب يَنْزِلُ لِلْمَكْتُوبَةِ"
  },
  10: {
    title: "Offering voluntary prayer while riding a donkey",
    arabicTitle: "باب صَلاَةِ التَّطَوُّعِ عَلَى الْحِمَارِ"
  },
  11: {
    title: "Whoever did not offer regular Sunan before and after the compulsory prayers during a journey",
    arabicTitle: "باب مَنْ لَمْ يَتَطَوَّعْ فِي السَّفَرِ دُبُرَ الصَّلاَةِ وَقَبْلَهَا"
  },
  12: {
    title: "Whoever offered Nawafil not directly tied to the compulsory prayers during a journey",
    arabicTitle: "باب مَنْ تَطَوَّعَ فِي السَّفَرِ فِي غَيْرِ دُبُرِ الصَّلَوَاتِ وَقَبْلَهَا",
    introArabic: "وَفَعَلَهُ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.",
    introEnglish: 'And the Prophet ﷺ did so.',
    introHinglish: 'Aur Nabi Kareem ﷺ ne safar mein isi tarah kiya (yani aam sunnat-e-rateba ke alawa Witr aur Duha ada farmate the).'
  },
  13: {
    title: "Combining Maghrib and 'Isha prayers together on a journey",
    arabicTitle: "باب الْجَمْعِ فِي السَّفَرِ بَيْنَ الْمَغْرِبِ وَالْعِشَاءِ"
  },
  14: {
    title: "Whether Adhan and Iqama should be called when prayers are combined",
    arabicTitle: "باب هَلْ يُؤَذِّنُ أَوْ يُقِيمُ إِذَا جَمَعَ بَيْنَ الْمَغْرِبِ وَالْعِشَاءِ"
  },
  15: {
    title: "To delay the Zuhr prayer until the time of Asr if departing before midday",
    arabicTitle: "باب يُؤَخِّرُ الظُّهْرَ إِلَى الْعَصْرِ إِذَا ارْتَحَلَ قَبْلَ أَنْ تَزِيغَ الشَّمْسُ",
    introArabic: "يُرْوَى عَنِ ابْنِ عُمَرَ، وَأَنَسٍ، وَعَبْدِ اللَّهِ بْنِ جَعْفَرٍ عَنِ النَّبِيِّ صلى الله عليه وسلم.",
    introEnglish: 'Narrated from Ibn Umar, Anas, and Abdullah bin Ja\'far from the Prophet ﷺ.',
    introHinglish: 'Ise Hazrat Ibn Umar, Anas aur Abdullah bin Ja\'far (رضي الله عنهم) ne Nabi Kareem ﷺ se riwayat kiya.'
  },
  16: {
    title: "Departing after midday: offering Zuhr first and then riding",
    arabicTitle: "باب إِذَا ارْتَحَلَ بَعْدَ مَا زَاغَتِ الشَّمْسُ صَلَّى الظُّهْرَ ثُمَّ رَكِبَ"
  },
  17: {
    title: "Offering prayer while seated due to illness",
    arabicTitle: "باب صَلاَةِ الْقَاعِدِ"
  },
  18: {
    title: "Offering prayer by gestures while seated",
    arabicTitle: "باب صَلاَةِ الْقَاعِدِ بِالإِيمَاءِ"
  },
  19: {
    title: "Whoever cannot pray seated may pray lying on his side",
    arabicTitle: "باب إِذَا لَمْ يُطِقْ قَاعِدًا صَلَّى عَلَى جَنْبٍ",
    introArabic: "وَقَالَ عَطَاءٌ: إِنْ لَمْ يَقْدِرْ أَنْ يَتَحَوَّلَ إِلَى الْقِبْلَةِ صَلَّى حَيْثُ كَانَ وَجْهُهُ.",
    introEnglish: 'And Ata said: "If a sick person cannot turn toward the Qiblah, he should pray in whatever direction his face is turned."',
    introHinglish: 'Aur Imam Ata ne farmaya: "Agar mareez Qibla ki taraf rukh karne ki taqat na rakhta ho to uska chehra jis samt ho usi samt namaz padh le."'
  },
  20: {
    title: "Whoever starts prayer sitting and then feels better can finish the rest standing",
    arabicTitle: "باب إِذَا صَلَّى قَاعِدًا ثُمَّ صَحَّ أَوْ وَجَدَ خِفَّةً تَمَّمَ مَا بَقِيَ",
    introArabic: "وَقَالَ الْحَسَنُ: إِنْ شَاءَ الْمَرِيضُ صَلَّى رَكْعَةً قَائِمًا وَرَكْعَةً قَاعِدًا.",
    introEnglish: 'And Al-Hasan said: "If a sick person wishes, he may pray one rak\'a standing and one rak\'a sitting."',
    introHinglish: 'Aur Imam Hasan Basri ne farmaya: "Agar mareez chahe to ek rakat khade hokar aur ek rakat baith kar ada kar sakta hai."'
  }
};

rawData.chapters = rawData.chapters.map(c => {
  const conf = chaptersConfig[c.num];
  if (!conf) return c;
  return {
    ...c,
    title: conf.title,
    arabicTitle: conf.arabicTitle,
    ...(conf.introArabic ? { introArabic: conf.introArabic } : {}),
    ...(conf.introEnglish ? { introEnglish: conf.introEnglish } : {}),
    ...(conf.introHinglish ? { introHinglish: conf.introHinglish } : {})
  };
});

const allHadithsUpdates = { ...b18Part1, ...b18Part2 };

rawData.hadiths = rawData.hadiths.map(h => {
  const upd = allHadithsUpdates[h.globalNum];
  if (!upd) return h;
  return {
    ...h,
    narrator: upd.narrator,
    narratorEnglish: upd.narratorEnglish,
    hinglishText: upd.hinglishText,
    englishText: upd.englishText,
    summaryMessage: upd.summaryMessage,
    summaryMessageEnglish: upd.summaryMessageEnglish,
    reference: upd.reference,
    inBookRef: upd.inBookRef,
    uscMsaRef: upd.uscMsaRef
  };
});

fs.writeFileSync('data/bukhari/book-18.json', JSON.stringify(rawData, null, 2), 'utf8');
console.log('Successfully written complete Book 18 with all', rawData.hadiths.length, 'hadiths and', rawData.chapters.length, 'chapters.');

