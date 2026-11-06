import fs from 'fs';
import { b13Part1 } from './b13-data-part1.mjs';
import { b13Part2 } from './b13-data-part2.mjs';

const rawData = JSON.parse(fs.readFileSync('data/bukhari/book-13.json', 'utf8'));

rawData.title = "The Two Festivals (Eids)";
rawData.arabicTitle = "كتاب العيدين";
rawData.hinglishTitle = "Eidain (Dono Eidein: Eid-ul-Fitr aur Eid-ul-Adha)";

const chaptersConfig = {
  1: {
    title: "The two Eid festivals and sprucing oneself up on them",
    arabicTitle: "باب فِي الْعِيدَيْنِ وَالتَّجَمُّلِ فِيهِ"
  },
  2: {
    title: "A display of spears and shields on 'Eid festival day",
    arabicTitle: "باب الْحِرَابِ وَالدَّرَقِ يَوْمَ الْعِيدِ"
  },
  3: {
    title: "The legal way of celebration on the two 'Eid festivals for Muslims",
    arabicTitle: "باب سُنَّةِ الْعِيدَيْنِ لأَهْلِ الإِسْلاَمِ"
  },
  4: {
    title: "Eating dates on the day of Eid-ul-Fitr before proceeding to prayer",
    arabicTitle: "باب الأَكْلِ يَوْمَ الْفِطْرِ قَبْلَ الْخُرُوجِ"
  },
  5: {
    title: "Eating on the day of Nahr (10th of Dhul-Hijjah) after the prayer",
    arabicTitle: "باب الأَكْلِ يَوْمَ النَّحْرِ"
  },
  6: {
    title: "To proceed to the open prayer place (Musalla) without a pulpit",
    arabicTitle: "باب الْخُرُوجِ إِلَى الْمُصَلَّى بِغَيْرِ مِنْبَرٍ"
  },
  7: {
    title: "Proceeding to Eid prayer without Adhan and without Iqama",
    arabicTitle: "باب الْمَشْىِ وَالرُّكُوبِ إِلَى الْعِيدِ بِغَيْرِ أَذَانٍ وَلاَ إِقَامَةٍ"
  },
  8: {
    title: "The Khutbah (sermon) after the Eid prayer",
    arabicTitle: "باب الْخُطْبَةِ بَعْدَ الْعِيدِ"
  },
  9: {
    title: "It is disliked and prohibited to carry arms on 'Eid and within the Haram",
    arabicTitle: "باب مَا يُكْرَهُ مِنْ حَمْلِ السِّلاَحِ فِي الْعِيدِ وَالْحَرَمِ",
    introArabic: "وَقَالَ ابْنُ عُمَرَ فِي مَنْ طُعِنَ بِحَرْبَةٍ فِي الْحَرَمِ: حَمَلَ السِّلاَحَ فِي مَكَانٍ لاَ يَحِلُّ حَمْلُهُ.",
    introEnglish: 'And Ibn \'Umar said about the person who was wounded with a spear in the Sanctuary: "He carried arms in a place where carrying arms is completely prohibited."',
    introHinglish: 'Hazrat Abdullah bin Umar (رضي الله عنهما) ne us shakhs ke baare mein jise Haram-e-Makkah mein naiza maara gaya tha farmaya: "Unhone aisi jagah hathiyar uthaya jahan hathiyar uthana shariat mein hargiz halal nahi tha."'
  },
  10: {
    title: "To offer the Eid prayer early in the morning",
    arabicTitle: "باب التَّبْكِيرِ إِلَى الْعِيدِ",
    introArabic: "وَقَالَ الزُّهْرِيُّ: كُنَّا نُبَكِّرُ إِلَى الْعِيدِ.",
    introEnglish: 'Az-Zuhri said: "We used to set out early in the morning for the Eid prayer."',
    introHinglish: 'Imam Az-Zuhri ne farmaya: "Hum Eid ki namaz ke liye subah sawere (early morning) Eidgah nikla karte the."'
  },
  11: {
    title: "Superiority of righteous deeds on the first ten days of Dhul-Hijjah and days of Tashriq",
    arabicTitle: "باب فَضْلِ الْعَمَلِ فِي أَيَّامِ التَّشْرِيقِ",
    introArabic: "لِقَوْلِ اللَّهِ تَعَالَى: {وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَعْدُودَاتٍ} [البقرة: 203] وَكَانَ ابْنُ عُمَرَ وَأَبُو هُرَيْرَةَ يَخْرُجَانِ إِلَى السُّوقِ فِي أَيَّامِ الْعَشْرِ يُكَبِّرَانِ وَيُكَبِّرُ النَّاسُ بِتَكْبِيرِهِمَا.",
    introEnglish: 'And the Statement of Allah تعالى: "And remember Allah during [specific] numbered days." (2:203) And Ibn \'Umar and Abu Hurairah used to go out to the marketplace during the ten days of Dhul-Hijjah reciting Takbir, and the people would recite Takbir along with their Takbir.',
    introHinglish: 'Aur Allah Ta\'ala ka farman: "Aur ginay hue dino mein Allah ka zikr karo." (Surah Al-Baqarah: 203). Aur Hazrat Ibn Umar aur Hazrat Abu Hurairah (رضي الله عنهما) Zil-Hijjah ke pehle das dino mein bazaar nikalte the aur Takbeerat kehte the, aur log unki aawaz par Takbeerat kehte the.'
  },
  12: {
    title: "To say Takbir on the days of Mina and while proceeding to Arafat",
    arabicTitle: "باب التَّكْبِيرِ أَيَّامَ مِنًى وَإِذَا غَدَا إِلَى عَرَفَةَ",
    introArabic: "وَكَانَ عُمَرُ رضى الله عنه يُكَبِّرُ فِي قُبَّتِهِ بِمِنًى فَيَسْمَعُهُ أَهْلُ الْمَسْجِدِ فَيُكَبِّرُونَ وَيُكَبِّرُ أَهْلُ الأَسْوَاقِ حَتَّى تَرْتَجَّ مِنًى تَكْبِيرًا. وَكَانَ ابْنُ عُمَرَ يُكَبِّرُ بِمِنًى تِلْكَ الأَيَّامَ وَخَلْفَ الصَّلَوَاتِ، وَعَلَى فِرَاشِهِ، وَفِي فُسْطَاطِهِ، وَمَجْلِسِهِ، وَمَمْشَاهُ تِلْكَ الأَيَّامَ جَمِيعًا. وَكَانَتْ مَيْمُونَةُ تُكَبِّرُ يَوْمَ النَّحْرِ. وَكُنَّ النِّسَاءُ يُكَبِّرْنَ خَلْفَ أَبَانَ بْنِ عُثْمَانَ وَعُمَرَ بْنِ عَبْدِ الْعَزِيزِ لَيَالِيَ التَّشْرِيقِ مَعَ الرِّجَالِ فِي الْمَسْجِدِ.",
    introEnglish: 'Umar (may Allah be pleased with him) used to recite Takbir in his dome-tent at Mina so that the people of the mosque heard him and proclaimed Takbir, and the people in the marketplaces proclaimed Takbir until all Mina resounded with Takbir. Ibn Umar recited Takbir in Mina on all those days, following prayers, upon his bed, in his tent, sitting and walking. Maymunah said Takbir on the day of Nahr, and women recited Takbir along with men in the mosque on the nights of Tashriq.',
    introHinglish: 'Hazrat Umar (رضي الله عنه) Mina mein apne qaimay ke andar ba-aawaz-e-buland Takbeerat kehte the, masjid wale unki aawaz sun kar Takbeer kehte aur bazaar wale bhi Takbeer kehte yahan tak ke poora Mina Takbeerat se goonj uthta tha. Aur Ibn Umar un tamaam dino mein namazon ke baad, apne bistar par, qaimay mein, uthte-baithte aur chalte-phirte Takbeer kehte the.'
  },
  13: {
    title: "As-Salat using a small spear (Harba) as a Sutra on Eid day",
    arabicTitle: "باب الصَّلاَةِ إِلَى الْحَرْبَةِ يَوْمَ الْعِيدِ"
  },
  14: {
    title: "Carrying the 'Anaza (spear-headed stick) before the Imam on Eid day",
    arabicTitle: "باب حَمْلِ الْعَنَزَةِ أَوِ الْحَرْبَةِ بَيْنَ يَدَىِ الإِمَامِ يَوْمَ الْعِيدِ"
  },
  15: {
    title: "The coming out of ladies and menstruating women to the Eid gathering",
    arabicTitle: "باب خُرُوجِ النِّسَاءِ وَالْحُيَّضِ إِلَى الْمُصَلَّى"
  },
  16: {
    title: "The attendance of boys and children at the Musalla",
    arabicTitle: "باب خُرُوجِ الصِّبْيَانِ إِلَى الْمُصَلَّى"
  },
  17: {
    title: "The Imam faces the people while delivering the Khutbah of Eid",
    arabicTitle: "باب اسْتِقْبَالِ الإِمَامِ النَّاسَ فِي خُطْبَةِ الْعِيدِ",
    introArabic: "وَقَالَ أَبُو سَعِيدٍ: قَامَ النَّبِيُّ صلى الله عليه وسلم مُقَابِلَ النَّاسِ وَهُمْ جُلُوسٌ عَلَى صُفُوفِهِمْ.",
    introEnglish: 'Abu Sa\'id al-Khudri said: "The Prophet ﷺ stood directly facing the people while they were seated in their rows."',
    introHinglish: 'Hazrat Abu Sa\'id al-Khudri (رضي الله عنه) ne farmaya: "Nabi Kareem ﷺ logon ke aamne-saamne khade hote the jabke log apni safo\'n mein baithe rehte the."'
  },
  18: {
    title: "The landmark or flag at the Musalla",
    arabicTitle: "باب الْعَلَمِ الَّذِي بِالْمُصَلَّى"
  },
  19: {
    title: "The Imam preaching and giving spiritual reminder to the women on Eid day",
    arabicTitle: "باب مَوْعِظَةِ الإِمَامِ النِّسَاءَ يَوْمَ الْعِيدِ"
  },
  20: {
    title: "If a woman has no outer cloak (Jilbab) for Eid",
    arabicTitle: "باب إِذَا لَمْ يَكُنْ لَهَا جِلْبَابٌ فِي الْعِيدِ"
  },
  21: {
    title: "Menstruating women keeping away from the formal prayer area",
    arabicTitle: "باب اعْتِزَالِ الْحُيَّضِ الْمُصَلَّى"
  },
  22: {
    title: "Slaughtering and sacrificing animals at the Musalla on the Day of Nahr",
    arabicTitle: "باب النَّحْرِ وَالذَّبْحِ يَوْمَ النَّحْرِ بِالْمُصَلَّى"
  },
  23: {
    title: "Dialogue during the Eid sermon, and when the Imam is asked something while preaching",
    arabicTitle: "باب كَلاَمِ الإِمَامِ وَالنَّاسِ فِي خُطْبَةِ الْعِيدِ، وَإِذَا سُئِلَ الإِمَامُ عَنْ شَيْءٍ وَهْوَ يَخْطُبُ"
  },
  24: {
    title: "Returning from the Eid prayer through a different route",
    arabicTitle: "باب مَنْ خَالَفَ الطَّرِيقَ إِذَا رَجَعَ يَوْمَ الْعِيدِ"
  },
  25: {
    title: "Whoever missed the Eid prayer should offer two Rak'at",
    arabicTitle: "باب إِذَا فَاتَهُ الْعِيدُ يُصَلِّي رَكْعَتَيْنِ",
    introArabic: "وَكَذَلِكَ النِّسَاءُ وَمَنْ كَانَ فِي الْبُيُوتِ وَالْقُرَى لِقَوْلِ النَّبِيِّ صلى الله عليه وسلم: «هَذَا عِيدُنَا أَهْلَ الإِسْلاَمِ». وَأَمَرَ أَنَسُ بْنُ مَالِكٍ مَوْلاَهُمُ ابْنَ أَبِي عُتْبَةَ بِالزَّاوِيَةِ فَجَمَعَ أَهْلَهُ وَبَنِيهِ، وَصَلَّى كَصَلاَةِ أَهْلِ الْمِصْرِ وَتَكْبِيرِهِمْ. وَقَالَ عِكْرِمَةُ: أَهْلُ السَّوَادِ يَجْتَمِعُونَ فِي الْعِيدِ يُصَلُّونَ رَكْعَتَيْنِ كَمَا يَصْنَعُ الإِمَامُ. وَقَالَ عَطَاءٌ: إِذَا فَاتَهُ الْعِيدُ صَلَّى رَكْعَتَيْنِ.",
    introEnglish: 'And similarly women and those in homes or remote villages should pray two rak\'at if they miss the congregation, based on the Prophet\'s ﷺ statement: "This is our festival, O people of Islam." And Anas bin Malik ordered his freed slave Ibn Abi \'Utba at his estate in Az-Zawiyah to gather his family and children, and he led them in prayer just like the people of the cities pray with Takbir. Ikrimah said: "The people of rural areas should assemble on Eid and pray two rak\'at as the Imam does." And Ata said: "Whoever misses the Eid prayer should pray two rak\'at."',
    introHinglish: 'Aur isi tarah auratein aur wo log jo gharon ya dehaton mein hon agar unki Eid ki jamat chhoot jaye to wo do rakat namaz ada karein. Hazrat Anas bin Malik ne Zawiyah mein apne ahl-o-ayaal aur beton ko jama karke shehar ke logon ki tarah do rakat namaz Takbeerat ke saath padhayi; aur Ata ne farmaya: "Jis shakhs ki Eid ki jamat chhoot jaye wo do rakat padh le."'
  },
  26: {
    title: "Prayer before and after the Eid prayer",
    arabicTitle: "باب الصَّلاَةِ قَبْلَ الْعِيدِ وَبَعْدَهَا",
    introArabic: "وَكَرِهَ ابْنُ عَبَّاسٍ الصَّلاَةَ قَبْلَهَا.",
    introEnglish: 'And Ibn Abbas disliked offering voluntary prayers before the Eid prayer.',
    introHinglish: 'Aur Hazrat Abdullah bin Abbas (رضي الله عنهما) ne Eidgah mein Eid ki namaz se pehle nafl namaz padhne ko napasand farmaya.'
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

const allHadithsUpdates = { ...b13Part1, ...b13Part2 };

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

fs.writeFileSync('data/bukhari/book-13.json', JSON.stringify(rawData, null, 2), 'utf8');
console.log('Successfully written complete Book 13 with all', rawData.hadiths.length, 'hadiths and', rawData.chapters.length, 'chapters.');

