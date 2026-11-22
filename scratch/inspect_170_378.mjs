import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

// Let's inspect the exact topic of hadiths throughout Book 6:
const checkpoints = [
  // Ch 1: Travelers' Prayer and Shortening It -> starts at 1
  // Ch 2: Shortening in Mina -> starts at 21 (Salim from Ibn Umar)
  // Ch 3: Praying in Dwellings in Rain -> starts at 31 (Ibn Umar cold/rainy night)
  // Ch 4: Voluntary Prayer on Mount in Travel -> starts at 41 (Ibn Umar nafl on mount)
  // Ch 5: Combining Two Prayers in Travel -> starts at 52 (Ibn Umar combining in hurry)
  // Ch 6: Joining Two Prayers in Residence -> starts at 65 (Ibn Abbas 7 and 8 in Medina)
  // Ch 7: Leaving to Right or Left -> starts at 69 (Abdullah ibn Mas'ud not giving Satan a share)
  // Ch 8: Standing to Right of Imam -> starts at 73 (Bara' bin Azib right side of Prophet)
  // Ch 9: Disliked Voluntary After Iqamah -> starts at 75 (Abu Huraira no prayer but obligatory)
  // Ch 10: What to Say Entering Masjid -> starts at 82 (Abu Usaid entering mosque)
  // Ch 11: Tahiyyat al-Masjid -> starts at 84 (Abu Qatada 2 rak'ahs before sitting)
  // Ch 12: Two Rak'ahs in Masjid Upon Returning From Journey -> starts at 86 (Jabir debt/camel, Ka'b)
  // Ch 13: Salat-ud-Duha (Forenoon Prayer) -> starts at 90 (Abdullah b. Shaqiq asking Aisha about Duha)
  // Ch 14: Sunnah of Fajr -> starts at 106 (Ibn Umar from Hafsa at dawn)
  // Ch 15: Sunan Ratibah 12 Rak'ahs -> starts at 124 (Umm Habiba 12 rak'ahs house in Paradise)
  // Ch 16: Voluntary Standing or Sitting -> starts at 130 (Aisha voluntary prayer sitting)
  // Ch 17: Night Prayers & Number of Rak'ahs -> starts at 147 (Aisha 11 rak'ahs, 13 rak'ahs, Witr)
  // Ch 18: Missing Night Prayer Due to Sleep/Illness -> starts at 172 (Aisha missing night prayer, Umar 174)
  // Ch 19: Virtue of Night Prayer -> starts at 175? Or 183?
];

// Let's print out hadiths around 170 to 378 with their exact texts
for (let id = 170; id <= 378; id++) {
  const h = src.find(x => x.id === id);
  console.log(`[${id}] ${(h.eng || '').slice(0, 85).replace(/\n/g, ' ')}`);
}
