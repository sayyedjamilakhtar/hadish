import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-76.json', 'utf8'));

const hinglishChapterTitles = {
  1: "Allah Ne Koi Aisi Beemari Nahi Utaari Jiski Shifa (Ilaj) Na Utaari Ho",
  2: "Kya Mard Aurat Ka Ya Aurat Mard Ka Ilaj Kar Sakti Hai?",
  3: "Shifa Teen Cheezon Mein Hai",
  4: "Shehad (Honey) Ke Zariye Ilaj Ka Bayan",
  5: "Oontniyon Ke Doodh Se Ilaj Ka Bayan",
  6: "Oont Ke Peshab (Bawl) Se Ilaj Ka Bayan",
  7: "Kalongi (Black Cumin / Nigella Seeds) Se Ilaj Ka Bayan",
  8: "Mareez Ke Liye Talbina (Daliya) Tayyar Karne Ka Bayan",
  9: "Sa'ut (Naak Mein Dawa Daalne) Ka Bayan",
  10: "Hindustani Aur Samundari Qust (Kuth / Oudh) Se Sa'ut Lene Ka Bayan",
  11: "Hijamah (Pachhne Lagwana / Cupping) Kis Waqt Karwaya Jaye",
  12: "Safar Aur Ihram Ki Halat Mein Hijamah Karwana",
  13: "Beemari Ke Ilaj Ke Liye Hijamah Karwana",
  14: "Sar Par Hijamah Karwana",
  15: "Adhe Sar Ke Dard (Migraine) Ya Aam Dard-e-Sar Ke Liye Hijamah Karwana",
  16: "Sar Ki Takleef Ki Wajah Se Baal Mundwana (Halq Karwana)",
  17: "Daghna (Cauterization / Aag Se Daagh Dena) Aur Jo Log Isse Bachein Unki Fazilat",
  18: "Aankhon Ki Beemari (Ashob-e-Chashm) Mein Ismid (Surma) Lagana",
  19: "Juzam (Kodh / Leprosy) Ka Bayan Aur Isse Bachna",
  20: "Kamah (Mushroom / Mann) Ka Paani Aankh Ke Liye Shifa Hai",
  21: "Ladood (Halaq Ke Kinare Se Dawa Pilane) Ka Bayan",
  22: "Shadeed Beemari Mein 7 Mashkizon Ka Paani Dalwana",
  23: "Udhra (Gale Ki Takleef / Tonsillitis) Ka Ilaj",
  24: "Pait Ke Maraz (Diarrhea / Dast) Ka Ilaj",
  25: "Safar Ki Beemari (Pait Ka Keeda) Ki Haqeeqat Ka Bayan",
  26: "Zaat-ul-Janb (Pleurisy / Pasli Ke Dard) Ka Ilaj",
  27: "Khoon Rokne Ke Liye Chatai (Mat) Ki Raakh Lagana",
  28: "Bukhar (Fever) Jahannam Ki Tapish Ka Ek Hissa Hai",
  29: "Jo Shakhs Aab-o-Hawa Raas Na Aane Par Kisi Sarzameen Se Bahar Nikle",
  30: "Ta'oon (Plague / Waba) Ke Mutalliq Bayan",
  31: "Ta'oon Mein Sabr Karne Wale Ka Ajar-o-Sawab",
  32: "Quran Aur Mu'awwidhat (Surah Falaq Aur Surah Nas) Ke Zariye Dam (Ruqya) Karna",
  33: "Surah Al-Fatiha Ke Zariye Dam (Ruqya) Karna",
  34: "Bakriyon Ke Rewad Ki Shart Par Ruqya (Dam) Karna",
  35: "Nazar-e-Bad (Evil Eye) Ke Liye Dam Karna",
  36: "Nazar-e-Bad Ka Lagna Haq Hai",
  37: "Saanp Ya Bichhoo Ke Dase Par Dam (Ruqya) Karna",
  38: "Nabi Kareem (ﷺ) Ka Dam (Ruqya) Farmana",
  39: "Ruqya (Dam) Karte Waqt Phookna (Nafth)",
  40: "Dam Karte Waqt Takleef Ki Jagah Par Dayen Haath Pherna",
  41: "Aurat Ka Mard Par Dam (Ruqya) Karna",
  42: "Jo Shakhs Dam (Jhaad-Phoonk) Na Karwaye Aur Tawakkul Kare",
  43: "Bad-shagooni (At-Tiyara / Evil Omen) Ka Bayan",
  44: "Fa'l (Nek Shagoon / Achhi Baat Se Ummeed) Ka Bayan",
  45: "Haama (Ullu Ki Badshagooni) Ki Koi Haqeeqat Nahi",
  46: "Kahanat (Najumi / Jyotishi / Ghaib Ki Khabrein Dene Wale) Ka Bayan",
  47: "Jadoo (Sihr / Magic) Ka Bayan",
  48: "Shirk Aur Jadoo Halak Karne Wale Gunah (Mubiqat) Hain",
  49: "Kya Jadoo Ka Asar Khatam Karne Ke Liye Use Nikala Ja Sakta Hai?",
  50: "Jadoo Ke Mutalliq Mazid Ahkaam",
  51: "Baaz Bayaan Bhi Jadoo Jaisa Asar Rakhte Hain",
  52: "Ajwa Khajoor Ke Zariye Jadoo Aur Zehar Ka Ilaj",
  53: "Haama Aur Safar Ki Bad-Aiteqadi Ki Nafi",
  54: "La 'Adwa - Koi Beemari Allah Ke Hukum Ke Baghair Khud-ba-Khud Mutaddi Nahi Hoti",
  55: "Nabi Kareem (ﷺ) Ko Zehar Diye Jane Ka Zikr",
  56: "Zehar Peene, Isse Ilaj Karne Aur Khabees Cheezon Se Bachne Ka Bayan",
  57: "Gadhey (She-Ass) Ke Doodh Ka Hukum",
  58: "Agar Kisi Bartan Mein Makkhi (Housefly) Gir Jaye To Uska Hukum"
};

const b76Chapters = rawBook.chapters.map(c => {
  return {
    num: c.num,
    title: c.title,
    arabicTitle: c.arabicTitle,
    hinglishTitle: hinglishChapterTitles[c.num] || c.title,
    hadithNums: c.hadithNums
  };
});

fs.writeFileSync('scripts/b76-chapters-data.mjs', `export const b76Chapters = ${JSON.stringify(b76Chapters, null, 2)};\n`, 'utf8');
console.log('Successfully wrote scripts/b76-chapters-data.mjs with', b76Chapters.length, 'chapters.');

