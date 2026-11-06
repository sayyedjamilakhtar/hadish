import fs from 'fs';
import { b76Chapters } from './b76-chapters-data.mjs';
import { b76Part1 } from './b76-data-part1.mjs';
import { b76Part2 } from './b76-data-part2.mjs';
import { b76Part3 } from './b76-data-part3.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-76.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [...b76Part1, ...b76Part2, ...b76Part3];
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
  if (rawH.id === 29) {
    arabic = "عَنْ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا قَالَتْ: لَدَدْنَاهُ فِي مَرَضِهِ فَجَعَلَ يُشِيرُ إِلَيْنَا أَنْ لاَ تَلُدُّونِي، فَقُلْنَا كَرَاهِيَةُ الْمَرِيضِ لِلدَّوَاءِ. فَلَمَّا أَفَاقَ قَالَ: «أَلَمْ أَنْهَكُمْ أَنْ تَلُدُّونِي؟» قُلْنَا كَرَاهِيَةَ الْمَرِيضِ لِلدَّوَاءِ. فَقَالَ: «لاَ يَبْقَى أَحَدٌ فِي الْبَيْتِ إِلاَّ لُدَّ وَأَنَا أَنْظُرُ، إِلاَّ الْعَبَّاسَ فَإِنَّهُ لَمْ يَشْهَدْكُمْ».";
  } else if (rawH.id === 87) {
    arabic = "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ: «لاَ عَدْوَى»، فَقَالَ أَعْرَابِيٌّ: يَا رَسُولَ اللَّهِ، فَمَا بَالُ إِبِلِي تَكُونُ فِي الرَّمْلِ كَأَنَّهَا الظِّبَاءُ فَيَأْتِيهَا الْبَعِيرُ الأَجْرَبُ فَيَدْخُلُ بَيْنَهَا فَيُجْرِبُهَا؟ فَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: «فَمَنْ أَعْدَى الأَوَّلَ؟».";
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
  title: "Medicine (Kitab at-Tibb)",
  arabicTitle: "كتاب الطب",
  hinglishTitle: "Kitab-ut-Tibb - Ilaj Aur Tibb Ke Masail Ka Bayan",
  chapters: b76Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-76.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-76.json with', b76Chapters.length, 'chapters and', finalHadiths.length, 'hadiths.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = indexData.find(b => b.num === 76 || b.bookNum === 76 || b.id === 76);
if (entry) {
  entry.title = finalBook.title;
  entry.arabicTitle = finalBook.arabicTitle;
  entry.hinglishTitle = finalBook.hinglishTitle;
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b76Chapters.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated index.json entry for Book 76.');
} else {
  console.warn('Book 76 not found in index.json');
}

