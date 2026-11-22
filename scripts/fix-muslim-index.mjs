import fs from "fs";
import path from "path";

const SUNNAH_CANONICAL_RANGES = [
  { num: 1, start: 8, end: 222 },
  { num: 2, start: 223, end: 292 },
  { num: 3, start: 293, end: 376 },
  { num: 4, start: 377, end: 519 },
  { num: 5, start: 520, end: 684 },
  { num: 6, start: 685, end: 843 },
  { num: 7, start: 844, end: 883 },
  { num: 8, start: 884, end: 893 },
  { num: 9, start: 894, end: 900 },
  { num: 10, start: 901, end: 915 },
  { num: 11, start: 916, end: 978 },
  { num: 12, start: 979, end: 1078 },
  { num: 13, start: 1079, end: 1170 },
  { num: 14, start: 1171, end: 1176 },
  { num: 15, start: 1177, end: 1399 },
  { num: 16, start: 1400, end: 1443 },
  { num: 17, start: 1444, end: 1470 },
  { num: 18, start: 1471, end: 1491 },
  { num: 19, start: 1492, end: 1500 },
  { num: 20, start: 1501, end: 1510 },
  { num: 21, start: 1511, end: 1550 },
  { num: 22, start: 1551, end: 1613 },
  { num: 23, start: 1614, end: 1619 },
  { num: 24, start: 1620, end: 1626 },
  { num: 25, start: 1627, end: 1637 },
  { num: 26, start: 1638, end: 1645 },
  { num: 27, start: 1646, end: 1668 },
  { num: 28, start: 1669, end: 1683 },
  { num: 29, start: 1684, end: 1710 },
  { num: 30, start: 1711, end: 1721 },
  { num: 31, start: 1722, end: 1729 },
  { num: 32, start: 1730, end: 1817 },
  { num: 33, start: 1818, end: 1928 },
  { num: 34, start: 1929, end: 1959 },
  { num: 35, start: 1960, end: 1978 },
  { num: 36, start: 1979, end: 2064 },
  { num: 37, start: 2065, end: 2130 },
  { num: 38, start: 2131, end: 2159 },
  { num: 39, start: 2160, end: 2245 },
  { num: 40, start: 2246, end: 2254 },
  { num: 41, start: 2255, end: 2260 },
  { num: 42, start: 2261, end: 2275 },
  { num: 43, start: 2276, end: 2380 },
  { num: 44, start: 2381, end: 2547 },
  { num: 45, start: 2548, end: 2642 },
  { num: 46, start: 2643, end: 2664 },
  { num: 47, start: 2665, end: 2674 },
  { num: 48, start: 2675, end: 2743 },
  { num: 49, start: 2744, end: 2750 },
  { num: 50, start: 2751, end: 2771 },
  { num: 51, start: 2772, end: 2784 },
  { num: 52, start: 2785, end: 2821 },
  { num: 53, start: 2822, end: 2879 },
  { num: 54, start: 2880, end: 2955 },
  { num: 55, start: 2956, end: 3014 },
  { num: 56, start: 3015, end: 3033 }
];

const indexPath = path.resolve("data/muslim/index.json");
const currentIndex = JSON.parse(fs.readFileSync(indexPath, "utf8"));

// Update Introduction (num: 0)
const intro = currentIndex.find(b => b.num === 0);
if (intro) {
  intro.title = "Introduction";
  intro.arabicTitle = "المقدمة";
  intro.hinglishTitle = "Al-Muqaddimah (Imam Muslim's Methodological Introduction)";
  intro.startHadith = 1;
  intro.endHadith = 7;
  intro.isIntroduction = true;
}

// Update all Books 1 through 56
for (const range of SUNNAH_CANONICAL_RANGES) {
  const b = currentIndex.find(x => x.num === range.num);
  if (b) {
    b.startHadith = range.start;
    b.endHadith = range.end;
  }
}

fs.writeFileSync(indexPath, JSON.stringify(currentIndex, null, 2), "utf8");
console.log("Successfully updated data/muslim/index.json with Sunnah.com canonical hadith ranges (8 to 222, ..., 3015 to 3033)!");
