import fs from 'fs';
import { b16Part1 } from './b16-data-part1.mjs';
import { b16Part2 } from './b16-data-part2.mjs';

const rawData = JSON.parse(fs.readFileSync('data/bukhari/book-16.json', 'utf8'));

rawData.title = "Eclipses";
rawData.arabicTitle = "كتاب الكسوف";
rawData.hinglishTitle = "Grahan Ki Namaz (Kitab-ul-Kusoof)";

const chaptersConfig = {
  1: {
    title: "As-Salat (the prayer) during a solar eclipse",
    arabicTitle: "باب الصَّلاَةِ فِي كُسُوفِ الشَّمْسِ"
  },
  2: {
    title: "To give Sadaqah (charity) during an eclipse",
    arabicTitle: "باب الصَّدَقَةِ فِي الْكُسُوفِ"
  },
  3: {
    title: "Making a public announcement of 'As-Salatu Jami'ah' for the eclipse prayer",
    arabicTitle: "باب النِّدَاءِ بِالصَّلاَةُ جَامِعَةٌ فِي الْكُسُوفِ"
  },
  4: {
    title: "A Khutbah (sermon) delivered by the Imam on the occasion of an eclipse",
    arabicTitle: "باب خُطْبَةِ الإِمَامِ فِي الْكُسُوفِ",
    introArabic: "وَقَالَتْ عَائِشَةُ، وَأَسْمَاءُ: خَطَبَ النَّبِيُّ صلى الله عليه وسلم.",
    introEnglish: 'And Aisha and Asma\' said: "The Prophet ﷺ delivered a sermon after the eclipse prayer."',
    introHinglish: 'Aur Sayyida Aisha aur Sayyida Asma\' (رضي الله عنهما) ne farmaya: "Nabi Kareem ﷺ ne Namaz-e-Kusoof ke baad khutbah irshad farmaya."'
  },
  5: {
    title: "Should one say: 'Kasafat-ish-shamsu' or 'Khasafat'?",
    arabicTitle: "بَابُ هَلْ يَقُولُ كَسَفَتِ الشَّمْسُ أَوْ خَسَفَتْ؟",
    introArabic: "وَقَالَ عَبْدُ اللَّهِ بْنُ مَسْعُودٍ: كَسَفَتْ، وَقَالَ أَبُو هُرَيْرَةَ: خَسَفَتْ، وَقَالَ أَبُو مُوسَى، وَعَائِشَةُ: كَسَفَتْ وَخَسَفَتْ، وَكُلُّهُ فِي الْقُرْآنِ وَالسُّنَّةِ جَائِزٌ.",
    introEnglish: 'And Ibn Mas\'ud said: "Kasafat (the sun eclipsed)", and Abu Hurairah said: "Khasafat", and both words are used in the Qur\'an and Sunnah.',
    introHinglish: 'Aur Ibn Mas\'ud ne farmaya: "Kasafat", aur Abu Hurairah ne farmaya: "Khasafat" — aur dono alfaaz Quran o Sunnat mein suraj aur chand ke grahan ke liye mustamal hain.'
  },
  6: {
    title: "The statement of the Prophet ﷺ: 'Allah frightens His servants with eclipses'",
    arabicTitle: "باب قَوْلِ النَّبِيِّ صلى الله عليه وسلم: «يُخَوِّفُ اللَّهُ عِبَادَهُ بِالْكُسُوفِ»",
    introArabic: "رَوَاهُ أَبُو مُوسَى، وَأَبُو بَكْرَةَ عَنِ النَّبِيِّ صلى الله عليه وسلم.",
    introEnglish: 'Narrated by Abu Musa and Abu Bakra from the Prophet ﷺ.',
    introHinglish: 'Ise Hazrat Abu Musa aur Hazrat Abu Bakra (رضي الله عنهما) ne Nabi Kareem ﷺ se riwayat kiya.'
  },
  7: {
    title: "To seek refuge with Allah from the torment of the grave during an eclipse",
    arabicTitle: "باب التَّعَوُّذِ مِنْ عَذَابِ الْقَبْرِ فِي الْكُسُوفِ"
  },
  8: {
    title: "To prolong the prostrations in the eclipse prayer",
    arabicTitle: "باب طُولِ السُّجُودِ فِي الْكُسُوفِ"
  },
  9: {
    title: "To offer the eclipse prayer in congregation",
    arabicTitle: "باب صَلاَةِ الْكُسُوفِ جَمَاعَةً",
    introArabic: "وَصَلَّى ابْنُ عَبَّاسٍ لَهُمْ فِي صِفَّةٍ بِصَلَاةٍ خَمْسَ رَكَعَاتٍ فِي كُلِّ رَكْعَةٍ سَجْدَتَيْنِ، وَصَلَّى عَلِيٌّ رَكْعَتَيْنِ فِي كُلِّ رَكْعَةٍ أَرْبَعَ رَكَعَاتٍ، وَصَلَّى أُبَيُّ بْنُ كَعْبٍ نَحْوَ ذَلِكَ.",
    introEnglish: 'And Ibn Abbas led the people in congregation with long bowings, and Ali prayed two rak\'at with four bowings in each rak\'a.',
    introHinglish: 'Aur Hazrat Abdullah bin Abbas (رضي الله عنهما) ne logon ko jama\'at se Namaz-e-Kusoof padhayi, aur Ali (رضي الله عنه) ne bhi jama\'at se ada farmayi.'
  },
  10: {
    title: "Offering of eclipse prayer by women along with men in the mosque",
    arabicTitle: "باب صَلاَةِ النِّسَاءِ مَعَ الرِّجَالِ فِي الْكُسُوفِ"
  },
  11: {
    title: "Emancipation of slaves (al-'Ataaqah) during a solar eclipse",
    arabicTitle: "باب مَنْ أَحَبَّ الْعَتَاقَةَ فِي كُسُوفِ الشَّمْسِ"
  },
  12: {
    title: "To offer the eclipse prayer inside the mosque",
    arabicTitle: "باب صَلاَةِ الْكُسُوفِ فِي الْمَسْجِدِ"
  },
  13: {
    title: "The solar eclipse does not occur because of someone's death or life",
    arabicTitle: "باب لاَ تَنْكَسِفُ الشَّمْسُ لِمَوْتِ أَحَدٍ وَلاَ لِحَيَاتِهِ",
    introArabic: "رَوَاهُ أَبُو بَكْرَةَ، وَالْمُغِيرَةُ، وَأَبُو مَسْعُودٍ، وَابْنُ عُمَرَ، وَابْنُ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمْ.",
    introEnglish: 'Narrated by Abu Bakra, Al-Mughira, Abu Mas\'ud, Ibn Umar, and Ibn Abbas (may Allah be pleased with them).',
    introHinglish: 'Ise Hazrat Abu Bakra, Mugheera bin Shuba, Abu Mas\'ud, Ibn Umar aur Ibn Abbas (رضي الله عنهم) ne riwayat farmaya.'
  },
  14: {
    title: "To remember Allah and hasten to His remembrance during an eclipse",
    arabicTitle: "باب الذِّكْرِ فِي الْكُسُوفِ",
    introArabic: "رَوَاهُ أَبُو مُوسَى، وَعَائِشَةُ رَضِيَ اللَّهُ عَنْهُمَا عَنِ النَّبِيِّ صلى الله عليه وسلم.",
    introEnglish: 'Narrated by Abu Musa and Aisha (may Allah be pleased with them) from the Prophet ﷺ.',
    introHinglish: 'Ise Hazrat Abu Musa aur Sayyida Aisha (رضي الله عنهما) ne Nabi Kareem ﷺ se riwayat kiya.'
  },
  15: {
    title: "Supplication during an eclipse until it clears",
    arabicTitle: "باب الدُّعَاءِ فِي الْخُسُوفِ",
    introArabic: "رَوَاهُ أَبُو مُوسَى، وَعَائِشَةُ عَنِ النَّبِيِّ صلى الله عليه وسلم.",
    introEnglish: 'Narrated by Abu Musa and Aisha from the Prophet ﷺ.',
    introHinglish: 'Ise Hazrat Abu Musa aur Sayyida Aisha (رضي الله عنهما) ne Nabi ﷺ se riwayat kiya.'
  },
  16: {
    title: "The saying of 'Amma Ba'du' during the sermon of the eclipse",
    arabicTitle: "باب قَوْلِ الإِمَامِ فِي خُطْبَةِ الْكُسُوفِ أَمَّا بَعْدُ"
  },
  17: {
    title: "The prayer for a lunar eclipse (Kusoof al-Qamar)",
    arabicTitle: "باب الصَّلاَةِ فِي كُسُوفِ الْقَمَرِ"
  },
  18: {
    title: "The first rak'a of the eclipse prayer is longer than the second",
    arabicTitle: "باب الرَّكْعَةُ الأُولَى فِي الْكُسُوفِ أَطْوَلُ"
  },
  19: {
    title: "To recite aloud in the eclipse prayer",
    arabicTitle: "باب الْجَهْرِ بِالْقِرَاءَةِ فِي الْكُسُوفِ"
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

const allHadithsUpdates = { ...b16Part1, ...b16Part2 };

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

fs.writeFileSync('data/bukhari/book-16.json', JSON.stringify(rawData, null, 2), 'utf8');
console.log('Successfully written complete Book 16 with all', rawData.hadiths.length, 'hadiths and', rawData.chapters.length, 'chapters.');

