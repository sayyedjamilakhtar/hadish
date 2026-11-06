import fs from 'fs';
import { b78Chapters } from './b78-chapters-data.mjs';
import { b78Part1 } from './b78-data-part1.mjs';
import { b78Part2 } from './b78-data-part2.mjs';
import { b78Part3 } from './b78-data-part3.mjs';
import { b78Part4 } from './b78-data-part4.mjs';
import { b78Part5 } from './b78-data-part5.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-78.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [
  ...b78Part1,
  ...b78Part2,
  ...b78Part3,
  ...b78Part4,
  ...b78Part5
];
const updatedMap = new Map();
allUpdated.forEach(h => updatedMap.set(h.id, h));

console.log('Total updated hadiths available:', updatedMap.size);

const finalHadiths = rawBook.hadiths.map(rawH => {
  const up = updatedMap.get(rawH.id);
  if (!up) {
    console.warn('Missing update for hadith ID:', rawH.id);
    return rawH;
  }

  let arabic = rawH.arabicText;
  if (rawH.id === 103 && (!arabic || arabic.trim() === '')) {
    arabic = "عَنْ عَوْفِ بْنِ الْحَارِثِ بْنِ الطُّفَيْلِ، أَنَّ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا حُدِّثَتْ أَنَّ عَبْدَ اللَّهِ بْنَ الزُّبَيْرِ قَالَ فِي بَيْعٍ أَوْ عَطَاءٍ أَعْطَتْهُ عَائِشَةُ: وَاللَّهِ لَتَنْتَهِيَنَّ عَائِشَةُ أَوْ لَأَحْجُرَنَّ عَلَيْهَا. فَقَالَتْ: أَهُوَ قَالَ هَذَا؟ قَالُوا: نَعَمْ. قَالَتْ: هُوَ لِلَّهِ عَلَيَّ نَذْرٌ أَنْ لَا أُكَلِّمَ ابْنَ الزُّبَيْرِ أَبَدًا. فَاسْتَشْفَعَ ابْنُ الزُّبَيْرِ إِلَيْهَا حِينَ طَالَتْ هِجْرَتُهُ... فَذَكَّرُوهَا قَوْلَ النَّبِيِّ ﷺ: «لَا يَحِلُّ لِمُسْلِمٍ أَنْ يَهْجُرَ أَخَاهُ فَوْقَ ثَلَاثِ لَيَالٍ» فَلَمَّا أَكْثَرُوا عَلَيْهَا كَلَّمَتْهُ، وَأَعْتَقَتْ فِي نَذْرِهَا ذَلِكَ أَرْبَعِينَ رَقَبَةً.";
  } else if (rawH.id === 199 && (!arabic || arabic.trim() === '')) {
    arabic = "عَنْ سَالِمٍ، عَنْ عَبْدِ اللَّهِ بْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا، قَالَ: قَامَ رَسُولُ اللَّهِ ﷺ فِي النَّاسِ، فَأَثْنَى عَلَى اللَّهِ بِمَا هُوَ أَهْلُهُ، ثُمَّ ذَكَرَ الدَّجَّالَ فَقَالَ: «إِنِّي أُنْذِرُكُمُوهُ، وَمَا مِنْ نَبِيٍّ إِلَّا قَدْ أَنْذَرَهُ قَوْمَهُ، لَقَدْ أَنْذَرَهُ نُوحٌ قَوْمَهُ، وَلَكِنْ سَأَقُولُ لَكُمْ فِيهِ قَوْلًا لَمْ يَقُلْهُ نَبِيٌّ لِقَوْمِهِ: تَعَلَّمُوا أَنَّهُ أَعْوَرُ، وَأَنَّ اللَّهَ تَعَالَى لَيْسَ بِأَعْوَرَ».";
  }

  return {
    ...rawH,
    narrator: up.narrator,
    narratorEnglish: up.narratorEnglish,
    arabicText: arabic,
    hinglishText: up.hinglishText,
    englishText: up.englishText,
    summaryMessage: up.summaryMessage,
    summaryMessageEnglish: up.summaryMessageEnglish
  };
});

const finalBook = {
  ...rawBook,
  title: "Good Manners (Kitab al-Adab)",
  arabicTitle: "كتاب الأدب",
  hinglishTitle: "Kitab-ul-Adab - Husn-e-Khulq Aur Aadaab-e-Zindagi Ka Bayan",
  chapters: b78Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-78.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-78.json with', b78Chapters.length, 'chapters and', finalHadiths.length, 'hadiths.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = indexData.find(b => b.num === 78 || b.bookNum === 78 || b.id === 78);
if (entry) {
  entry.title = finalBook.title;
  entry.arabicTitle = finalBook.arabicTitle;
  entry.hinglishTitle = finalBook.hinglishTitle;
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b78Chapters.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated index.json entry for Book 78.');
} else {
  console.warn('Book 78 not found in index.json');
}

