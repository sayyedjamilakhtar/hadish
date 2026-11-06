import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-80.json', 'utf8'));

const hinglishTitles = {
  1: "Har Nabi Ke Liye Ek Khaas Dua Hai Jo Qubool Hoti Hai",
  2: "Sayyidul Istighfar (Bakhshish Maangne Ki Afzal Dua)",
  3: "Nabi (ﷺ) Ka Din Aur Raat Mein Kasrat Se Istighfar Karna",
  4: "Toba Aur Ruju Ilallah Ki Fazeelat",
  5: "Dayen Karwat Par Letna Aur Sonay Ke Aadaab",
  6: "Ba-Wuzu Hokar Sonay Ki Fazeelat",
  7: "Sonay Ke Waqt Padhne Ki Masnoon Duayein",
  8: "Sonay Ke Waqt Daya Hath Dayen Gaal Ke Neeche Rakhna",
  9: "Dayen Karwat Par Sona",
  10: "Raat Ko Aankh Khulne Par Padhne Ki Dua",
  11: "Sonay Ke Waqt Takbeer Aur Tasbeeh (Tasbeeh-e-Fatimi) Padhna",
  12: "Sonay Ke Waqt Allah Ki Panah Maangna Aur Surah Falaq o Naas Padhna",
  13: "Raat Ki Ibadat Aur Tahajjud Ki Dua Ka Bayan",
  14: "Aadhi Raat Ke Waqt Dua Ki Qubooliyat",
  15: "Bait-ul-Khala (Washroom) Mein Jane Ki Dua",
  16: "Subah Ke Waqt Padhne Ke Masnoon Azkaar",
  17: "Namaz Ke Andar Dua Maangna",
  18: "Farz Namaz Ke Baad Padhne Ke Masnoon Azkaar Aur Duayein",
  19: "Allah Ka Farman: 'Aur Unke Liye Dua Kijiye'",
  20: "Duaon Mein Qafia-Bandi (Saja) Ki Karahat",
  21: "Dua Pukhta Azam Aur Yaqeen Ke Sath Maangna",
  22: "Dua Mein Jaldi Na Ki Jaye To Qubool Hoti Hai",
  23: "Dua Mein Dono Hath Uthana",
  24: "Qibla Ke Ilawa Kisi Aur Rukh Dua Karna",
  25: "Qibla-Rukh Hokar Dua Maangna",
  26: "Nabi (ﷺ) Ki Apne Khadim (Hazrat Anas) Ke Maal, Aulaad Aur Umar Ke Liye Dua",
  27: "Ranj, Gham Aur Museebat Ke Waqt Ki Dua (Dua-e-Karb)",
  28: "Sakht Aazmaish Aur Mushkil Tareen Haalaat Se Panah Maangna",
  29: "Nabi Kareem (ﷺ) Ki Aakhri Dua: 'Aye Allah! Rafeeq-e-A'la Ki Rifaqat!'",
  30: "Maut Ya Zindagi Ki Dua Maangne Ka Shar'i Hukum",
  31: "Bacchon Ke Sar Par Hath Pherna Aur Barkat Ki Dua Karna",
  32: "Nabi Kareem (ﷺ) Par Durood Padhne Ki Fazeelat Aur Tareeqa",
  33: "Kya Nabi (ﷺ) Ke Siwa Kisi Aur Par Salat (Dua) Bheji Ja Sakti Hai?",
  34: "Nabi (ﷺ) Ka Farman: 'Jise Maine Dant Diya Ho Use Uske Liye Rehmat Bana De'",
  35: "Fitno Aur Aazmaisho Se Allah Ki Panah Talab Karna",
  36: "Qarz Ke Bojh Aur Dushmanon Ke Ghalbe Se Panah Maangna",
  37: "Azaab-e-Qabr Se Panah Maangna",
  38: "Zindagi Aur Maut Ke Fitno Se Panah Maangna",
  39: "Gunahon Aur Qarz-Daari Se Panah Maangna",
  40: "Buzdili Aur Susti Se Panah Maangna",
  41: "Bukhl (Kanjusi) Se Panah Maangna",
  42: "Na-twaan Boodhape (Arzal-ul-Umur) Se Panah Maangna",
  43: "Waba, Bemari Aur Dard Door Karne Ki Dua",
  44: "Arzal-ul-Umur, Dunya Ke Fitne Aur Azaab-e-Jahannam Se Panah",
  45: "Maaldari Ke Fitne Aur Ghuroor Se Panah",
  46: "Mohtaji Aur Ghurbat Ke Fitne Se Panah",
  47: "Maal, Aulaad Aur Barkat Ke Liye Dua Karna",
  48: "Salaat-ul-Istikhara Aur Iski Masnoon Dua",
  49: "Wuzu Ke Waqt Ki Duayein",
  50: "Bulandi Par Chadte Waqt Takbeer Kehna",
  51: "Pahar Ya Wadi Mein Utarte Waqt Tasbeeh Kehna",
  52: "Safar Par Rawana Hote Aur Wapas Aate Waqt Ki Masnoon Dua",
  53: "Dulha Aur Dulhan Ke Liye Barkat Ki Dua",
  54: "Ahlia Ke Paas Jane (Sohbat) Se Pehle Ki Masnoon Dua",
  55: "Nabi (ﷺ) Ka Farman: 'Rabbana Aatina Fid-Dunya Hasanatan...'",
  56: "Dunya Ke Fitan Aur Dhoke Se Panah",
  57: "Dua Ko Baar Baar Dohrana (Girgida Kar Maangna)",
  58: "Zalim Mushrikeen Ke Khilaf Bad-Dua Karna",
  59: "Mushrikeen Ki Hidayat Ke Liye Dua Karna",
  60: "Nabi (ﷺ) Ka Farman: 'Aye Allah! Mere Agle Pichle Sab Gunah Bakhsh De'",
  61: "Juma Ke Roz Dua Ki Qubooliyat Ki Khaas Ghadi",
  62: "Yahoodiyon Ke Khilaf Hamari Dua Qubool Hogi, Unki Hamare Khilaf Nahi",
  63: "Dua Ke Aakhir Mein 'Aameen' Kehna",
  64: "Kalma-e-Tauheed (La Ilaha Illallah) Ki Fazeelat",
  65: "Tasbeeh (SubhanAllah) Padhne Ki Azeem Fazeelat",
  66: "Allah Ta'ala Ke Zikr Ki Fazeelat Aur Barakaat",
  67: "'La Hawla Wa La Quwwata Illa Billah' Jannat Ke Khazano Mein Se Hai",
  68: "Allah Ta'ala Ke Ninnanwe (99) Mubarak Naam",
  69: "Naseehat Aur Wa'az Mein Waqfa Rakhna Taake Log Tang Na Hon",
  70: "Zikr-e-Ilahi Ki Majalis Aur Farishton Ka Gher Lena"
};

const updatedChapters = rawBook.chapters.map(c => {
  const hTitle = hinglishTitles[c.num] || c.title;
  return {
    ...c,
    hinglishTitle: hTitle
  };
});

fs.writeFileSync('scripts/b80-chapters-data.mjs', 'export const b80Chapters = ' + JSON.stringify(updatedChapters, null, 2) + ';\n', 'utf8');
console.log('Successfully wrote scripts/b80-chapters-data.mjs with ' + updatedChapters.length + ' chapters.');

