import fs from 'fs';
import { b15Part1 } from './b15-data-part1.mjs';
import { b15Part2 } from './b15-data-part2.mjs';

const rawData = JSON.parse(fs.readFileSync('data/bukhari/book-15.json', 'utf8'));

rawData.title = "Invoking Allah for Rain (Istisqaa)";
rawData.arabicTitle = "كتاب الاستسقاء";
rawData.hinglishTitle = "Barish Ki Du'a Aur Namaz (Kitab-ul-Istisqa)";

const chaptersConfig = {
  1: {
    title: "Going out of the Prophet ﷺ to offer the Istisqa' prayer",
    arabicTitle: "باب الاِسْتِسْقَاءِ وَخُرُوجِ النَّبِيِّ صلى الله عليه وسلم فِي الاِسْتِسْقَاءِ"
  },
  2: {
    title: "The supplication of the Prophet ﷺ: 'Make it upon them years like the years of Yusuf'",
    arabicTitle: "باب دُعَاءِ النَّبِيِّ صلى الله عليه وسلم ‏\"‏ اجْعَلْهَا عَلَيْهِمْ سِنِينَ كَسِنِي يُوسُفَ ‏\"‏"
  },
  3: {
    title: "The request of the people to the Imam to invoke Allah for rain during drought",
    arabicTitle: "باب سُؤَالِ النَّاسِ الإِمَامَ الاِسْتِسْقَاءَ إِذَا قَحَطُوا"
  },
  4: {
    title: "Turning the cloak inside out while offering the Istisqa' prayer",
    arabicTitle: "باب تَحْوِيلِ الرِّدَاءِ فِي الاِسْتِسْقَاءِ"
  },
  5: {
    title: "The retribution of Allah upon transgressors through famine when divine limits are violated",
    arabicTitle: "بَابُ انْتِقَامِ الرَّبِّ جَلَّ وَعَزَّ مِنْ خَلْقِهِ بِالْقَحْطِ إِذَا انْتُهِكَ مَحَارِمُ اللَّهِ"
  },
  6: {
    title: "Istisqa' in the central Friday mosque",
    arabicTitle: "باب الاِسْتِسْقَاءِ فِي الْمَسْجِدِ الْجَامِعِ"
  },
  7: {
    title: "Invoking Allah for rain during the Friday sermon facing away from the Qiblah",
    arabicTitle: "باب الاِسْتِسْقَاءِ فِي خُطْبَةِ الْجُمُعَةِ غَيْرَ مُسْتَقْبِلِ الْقِبْلَةِ"
  },
  8: {
    title: "Invoking Allah for rain while standing upon the pulpit",
    arabicTitle: "باب الاِسْتِسْقَاءِ عَلَى الْمِنْبَرِ"
  },
  9: {
    title: "Whoever is content with invoking for rain within the Friday prayer without separate prayers",
    arabicTitle: "باب مَنِ اكْتَفَى بِصَلاَةِ الْجُمُعَةِ فِي الاِسْتِسْقَاءِ"
  },
  10: {
    title: "Supplication when travel routes are blocked due to excessive rain",
    arabicTitle: "باب الدُّعَاءِ إِذَا تَقَطَّعَتِ السُّبُلُ مِنْ كَثْرَةِ الْمَطَرِ"
  },
  11: {
    title: "The report that the Prophet ﷺ did not invert his cloak during the invocation on Friday",
    arabicTitle: "بَابُ مَا قِيلَ إِنَّ النَّبِيَّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ لَمْ يُحَوِّلْ رِدَاءَهُ فِي الاِسْتِسْقَاءِ يَوْمَ الْجُمُعَةِ"
  },
  12: {
    title: "If the people request the Imam to invoke Allah for rain, he should not refuse them",
    arabicTitle: "باب إِذَا اسْتَشْفَعُوا إِلَى الإِمَامِ لِيَسْتَسْقِيَ لَهُمْ لَمْ يَرُدُّهُمْ"
  },
  13: {
    title: "When pagans request Muslims to invoke Allah for rain during severe famine",
    arabicTitle: "باب إِذَا اسْتَشْفَعَ الْمُشْرِكُونَ بِالْمُسْلِمِينَ عِنْدَ الْقَحْطِ"
  },
  14: {
    title: "Supplicating: 'Around us and not upon us' when rain becomes destructive",
    arabicTitle: "باب الدُّعَاءِ إِذَا كَثُرَ الْمَطَرُ حَوَالَيْنَا وَلاَ عَلَيْنَا"
  },
  15: {
    title: "Supplicating for rain while standing",
    arabicTitle: "باب الدُّعَاءِ فِي الاِسْتِسْقَاءِ قَائِمًا"
  },
  16: {
    title: "Reciting aloud while offering the Istisqa' prayer",
    arabicTitle: "باب الْجَهْرِ بِالْقِرَاءَةِ فِي الاِسْتِسْقَاءِ"
  },
  17: {
    title: "How the Prophet ﷺ turned his back to the people while supplicating for rain",
    arabicTitle: "باب كَيْفَ حَوَّلَ النَّبِيُّ صلى الله عليه وسلم ظَهْرَهُ إِلَى النَّاسِ"
  },
  18: {
    title: "The Istisqa' prayer consists of two Rak'at",
    arabicTitle: "باب صَلاَةِ الاِسْتِسْقَاءِ رَكْعَتَيْنِ"
  },
  19: {
    title: "Offering the Istisqa' prayer at the open Musalla",
    arabicTitle: "باب الاِسْتِسْقَاءِ فِي الْمُصَلَّى"
  },
  20: {
    title: "Facing the Qiblah while offering the Istisqa' prayer",
    arabicTitle: "باب اسْتِقْبَالِ الْقِبْلَةِ فِي الاِسْتِسْقَاءِ"
  },
  21: {
    title: "The people raising their hands together with the Imam during Istisqa'",
    arabicTitle: "باب رَفْعِ النَّاسِ أَيْدِيَهُمْ مَعَ الإِمَامِ فِي الاِسْتِسْقَاءِ"
  },
  22: {
    title: "The Imam raising both hands high during Istisqa' while beseeching Allah",
    arabicTitle: "باب رَفْعِ الإِمَامِ يَدَهُ فِي الاِسْتِسْقَاءِ"
  },
  23: {
    title: "What should be said when rain begins to fall",
    arabicTitle: "باب مَا يُقَالُ إِذَا أَمْطَرَتْ",
    introArabic: "وَقَالَ ابْنُ عَبَّاسٍ: كَصَيِّبٍ: الْمَطَرُ.",
    introEnglish: 'And Ibn Abbas said regarding the verse: "Ka-sayyibin" (2:19): "It means rainfall."',
    introHinglish: 'Aur Hazrat Abdullah bin Abbas (رضي الله عنهما) ne Surah Al-Baqarah ki aayat \'Ka-sayyibin\' ke baare mein farmaya: "Sayyib se muraad barish hai."'
  },
  24: {
    title: "Standing in the rain until water trickles down one's beard",
    arabicTitle: "باب مَنْ تَمَطَّرَ فِي الْمَطَرِ حَتَّى يَتَحَادَرَ عَلَى لِحْيَتِهِ"
  },
  25: {
    title: "What should be done or felt when a fierce wind blows",
    arabicTitle: "باب إِذَا هَبَّتِ الرِّيحُ"
  },
  26: {
    title: "The Prophet's ﷺ statement: 'I was granted victory with As-Saba'",
    arabicTitle: "باب قَوْلِ النَّبِيِّ صلى الله عليه وسلم ‏\"‏ نُصِرْتُ بِالصَّبَا ‏\"‏"
  },
  27: {
    title: "What is said regarding earthquakes and signs of the Last Hour",
    arabicTitle: "باب مَا قِيلَ فِي الزَّلاَزِلِ وَالآيَاتِ"
  },
  28: {
    title: "The statement of Allah تعالى: 'And you make your provision that you deny'",
    arabicTitle: "بَابُ قَوْلِ اللَّهِ تَعَالَى: {وَتَجْعَلُونَ رِزْقَكُمْ أَنَّكُمْ تُكَذِّبُونَ}",
    introArabic: "قَالَ ابْنُ عَبَّاسٍ: رِزْقَكُمْ: أَيْ شُكْرَكُمْ، أَنَّكُمْ تُكَذِّبُونَ: أَيْ تَقُولُونَ مُطِرْنَا بِنَوْءِ كَذَا وَكَذَا، وَقَالَ غَيْرُهُ: أَيْ تَجْعَلُونَ شُكْرَكُمْ أَنَّكُمْ تُكَذِّبُونَ.",
    introEnglish: 'Ibn Abbas said regarding "And make your provision that you deny" (56:82): "It means: you make your gratitude into denial by attributing rain to constellations."',
    introHinglish: 'Hazrat Abdullah bin Abbas (رضي الله عنهما) ne Surah Al-Waqi\'ah ki aayat ke muta\'alliq farmaya: "Iska mafhoom ye hai ke tum Allah ki di hui rozi par shukr karne ke bajaye ye keh kar jhutlaate ho ke hum par fulaan sitare ke asar se barish hui."'
  },
  29: {
    title: "None knows when it will rain except Allah alone",
    arabicTitle: "باب لاَ يَدْرِي مَتَى يَجِيءُ الْمَطَرُ إِلاَّ اللَّهُ",
    introArabic: "لِقَوْلِ اللَّهِ تَعَالَى: {إِنَّ اللَّهَ عِنْدَهُ عِلْمُ السَّاعَةِ وَيُنَزِّلُ الْغَيْثَ} [لقمان: 34].",
    introEnglish: 'Due to the Statement of Allah تعالى: "Indeed, Allah [alone] has knowledge of the Hour and sends down the rain..." (31:34)',
    introHinglish: 'Aur Allah Ta\'ala ka farman: "Beshak Allah hi ke paas Qayamat ka ilm hai, aur wahi barish barsata hai..." (Surah Luqman: 34)'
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

const allHadithsUpdates = { ...b15Part1, ...b15Part2 };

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

fs.writeFileSync('data/bukhari/book-15.json', JSON.stringify(rawData, null, 2), 'utf8');
console.log('Successfully written complete Book 15 with all', rawData.hadiths.length, 'hadiths and', rawData.chapters.length, 'chapters.');

