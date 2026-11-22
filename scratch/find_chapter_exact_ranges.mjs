import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

// Let's define the exact start of each of the 57 chapters based on text analysis:
// 1: 1 (Travelers' prayer)
// 2: 21 (Mina)
// 3: 31 (Rain/dwellings)
// 4: 41 (Mount prayer)
// 5: 52 (Combining in travel)
// 6: 65 (Combining in residence)
// 7: 69 (Leaving right/left)
// 8: 73 (Right side of Imam)
// 9: 75 (Voluntary after Iqamah)
// 10: 82 (Entering masjid)
// 11: 84 (Tahiyyat al-Masjid)
// 12: 86 (Masjid returning from journey)
// 13: 90 (Duha prayer)
// 14: 106 (Fajr sunnah)
// 15: 124 (Sunan Ratibah 12 rak'ahs)
// 16: 130 (Standing/sitting)
// 17: 147 (Night prayers & raka'at)
// 18: 172 (Night prayer missed / illness)
// 19: 175 (Salat al-Awwabin / Virtue of night prayer)
// 20: 177 (Night prayer in pairs & Witr)
// 21: 195 (Fearing not waking, pray Witr early)
// 22: 197 (Best prayer is long standing - Tuwl al-Qunut)
// 23: 199 (Hour of answered prayer in night)
// 24: 201 (End of night descent / Nuzul)
// 25: 207 (Qiyam Ramadan / Tarawih)
// 26: 216 (Supplication of Prophet at night / Ibn Abbas at Maimuna's)
// 27: 234 (Opening night prayer with two brief rak'ahs & Dua)
// 28: 242 (Reciting for a long time in night prayer)
// 29: 245 (Sleeping whole night till morning / Satan)
// 30: 248 (Voluntary prayers in home)
// 31: 256 (Deed done persistently & moderation)
// 32: 263 (Drowsiness during prayer)
// 33: 265 (Refreshing knowledge of Quran & not saying I forgot)
// 34: 273 (Beautiful voice when reciting Quran)
// 35: 281 (Surat al-Fath on conquest of Makkah)
// 36: 284 (Descent of Sakinah)
// 37: 288 (Parable of reciter / Citron Utrujjah)
// 38: 290 (Skilled reciter & struggling reciter)
// 39: 292 (Reciting Quran to people of virtue - Ubayy)
// 40: 295 (Listening to Quran, weeping & pondering - Ibn Mas'ud)
// 41: 300 (Virtue of reciting & learning in masjid - She-camels)
// 42: 302 (Surah Baqarah & Al-Imran Zahrawayn)
// 43: 305 (Fatihah & Concluding verses of Baqarah)
// 44: 311 (Surah Kahf & Ayat al-Kursi)
// 45: 314 (Surah Ikhlas 1/3 of Quran)
// 46: 319 (Al-Mu'awwidhatayn Falaq & Nas)
// 47: 322 (Envy only in two)
// 48: 327 (Seven Ahruf)
// 49: 336 (Tartil & multiple surahs)
// 50: 342 (Various recitations & variant readings)
// 51: 348 (Forbidden prayer times after Fajr & Asr)
// 52: 352 (Do not aim to pray when sun rising/setting)
// 53: 358 (How Amr bin Abasah became Muslim & prayer timings)
// 54: 359 (Two rak'ahs after Asr)
// 55: 366 (Two rak'ahs before Maghrib)
// 56: 368 (Between every two calls a prayer)
// 57: 370 (The Fear prayer - Salat al-Khawf)

const starts = [
  1, 21, 31, 41, 52, 65, 69, 73, 75, 82,
  84, 86, 90, 106, 124, 130, 147, 172, 175, 177,
  195, 197, 199, 201, 207, 216, 234, 242, 245, 248,
  256, 263, 265, 273, 281, 284, 288, 290, 292, 295,
  300, 302, 305, 311, 314, 319, 322, 327, 336, 342,
  348, 352, 358, 359, 366, 368, 370
];

console.log('Starts count:', starts.length);
if (starts.length !== 57) throw new Error('Must have 57 starts');

const ranges = [];
for (let i = 0; i < 57; i++) {
  const start = starts[i];
  const end = i === 56 ? 378 : starts[i + 1] - 1;
  ranges.push([start, end]);
}

ranges.forEach((r, idx) => {
  console.log(`Ch ${idx + 1} [${r[0]}..${r[1]}]: count=${r[1] - r[0] + 1}`);
});
