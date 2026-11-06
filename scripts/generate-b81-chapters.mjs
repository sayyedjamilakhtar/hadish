import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-81.json', 'utf8'));

const hinglishTitles = {
  1: "Sehat Aur Fursat Ki Naimat Aur Aakhirat Ki Haqiqi Zindagi Ka Bayan",
  2: "Dunya Ki Haqeeqat Aakhirat Ke Muqable Mein",
  3: "Nabi (ﷺ) Ka Farman: 'Dunya Mein Aise Raho Jaise Pardesi Ya Musafir Ho'",
  4: "Lambi Umeedon Aur Tamannaon Se Parhez Ka Bayan",
  5: "Saatth (60) Saal Ki Umar Ke Baad Uzr Ka Khatam Ho Jana",
  6: "Woh Nek Amal Jo Sirf Allah Ki Raza Ke Liye Kiya Jaye",
  7: "Dunya Ki Zeenat Aur Maal Ke Muqable Se Bachne Ki Nasihat",
  8: "Allah Ka Farman: 'Dunya Ki Zindagi Tumhe Dhoke Mein Na Daale'",
  9: "Nek Aur Saalih Logon Ka Dunya Se Rukhsat Ho Jana",
  10: "Maal Aur Daulat Ke Fitne Se Bachao Ka Bayan",
  11: "Nabi (ﷺ) Ka Farman: 'Yeh Maal Sar-Sabz Aur Meetha Hai'",
  12: "Insaan Ka Asal Maal Wahi Hai Jo Usne Aakhirat Ke Liye Aage Bheja",
  13: "Dunya Mein Zyada Maal Wale Aakhirat Mein Kam Ajar Wale Honge",
  14: "Nabi (ﷺ) Ka Farman: 'Mujhe Yeh Pasand Nahi Ke Mere Paas Uhud Pahad Ke Barabar Sona Ho'",
  15: "Haqiqi Daulat Nafs Ki Be-Niazi (Dil Ka Ghani Hona) Hai",
  16: "Ghareeb Aur Miskeen Momino Ki Azeem Fazeelat",
  17: "Nabi Kareem (ﷺ) Aur Sahaba Ki Sadah Zindagi Ka Bayan",
  18: "Aamaal Mein Aitedaal Aur Hameshgi Ikhtiyar Karna",
  19: "Khauf (Darr) Aur Raja (Umeed) Ka Bahami Imtizaj",
  20: "Allah Ki Haram Karda Cheezon Se Sabr Aur Parhez Karna",
  21: "Allah Ka Farman: 'Aur Jo Allah Par Bharosa Kare To Woh Uske Liye Kaafi Hai'",
  22: "Fuzool Guftagu Aur Qeel-o-Qaal (Sunni-Sunayi Baaton) Ki Karahat",
  23: "Zaban Ki Hifazat Aur Khamooshi Ki Fazeelat",
  24: "Khashiyat-e-Ilahi (Allah Ke Darr) Se Aansoo Bahana",
  25: "Allah Ta'ala Ka Khauf Aur Taqwa Ikhtiyar Karna",
  26: "Gunahon Aur Nafarmaniyon Ko Chhod Dena",
  27: "Nabi (ﷺ) Ka Farman: 'Agar Tum Woh Jante Jo Main Janta Hoon To Kam Hanste Aur Zyada Rote'",
  28: "Jahannam Khwahishaat Se Aur Jannat Takleefon Se Gheri Gayi Hai",
  29: "Jannat Aur Dozakh Jootay Ke Tasme Se Bhi Zyada Qareeb Hain",
  30: "Dunyawi Umoor Mein Apne Se Kamtar Par Nazar Rakhna",
  31: "Neki Ya Badi Ka Irada Karne Par Milne Wala Ajar o Gunah",
  32: "Chhote Gunaahon (Muhaqqarat-udh-Dhunoob) Ko Mamooli Na Samajhna",
  33: "Aamaal Ka Asal Daromadar Unke Khatmay (Anjaam) Par Hai",
  34: "Burey Sathiyon Se Bachne Ke Liye Uzlat (Tanhai) Ikhtiyar Karna",
  35: "Dilon Se Amanat-Daari Ka Uth Jana Aur Nifaq Ka Phailna",
  36: "Riya-Kaari Aur Shohrat-Talabi Ki Mazammat",
  37: "Allah Ki Ita'at Mein Nafs Ke Sath Jihad Karna",
  38: "Tawazo, Inkisari Aur Ajizi Ki Azeem Fazeelat",
  39: "Nabi (ﷺ) Ka Farman: 'Meri Ba'sat Aur Qayamat In Do Ungliyon Ki Tarah Qareeb Hain'",
  40: "Qayamat Ki Badi Nishani: Sooraj Ka Maghrib Se Tulu Hona",
  41: "Jo Allah Se Mulaqat Ko Mehboob Rakhta Hai, Allah Usse Mulaqat Ko Mehboob Rakhta Hai",
  42: "Maut Ki Sakhtiyan Aur Sakraat-e-Maut Ka Bayan",
  43: "Qayamat Ke Din Soor Ka Phoonka Jana",
  44: "Qayamat Ke Roz Zameen Ko Allah Ta'ala Ki Mutthi Mein Liya Jana",
  45: "Maidan-e-Hashr Mein Makhlooq Ka Jama Hona",
  46: "Qayamat Ka Zalzala Ek Azeem Tareen Waqiya Hai",
  47: "Rabb-ul-Aalameen Ke Samne Logon Ka Khade Hona",
  48: "Qayamat Ke Din Badla (Qisas) Aur Huqooq-ul-Ibaad Ka Faisla",
  49: "Jiske Hisaab Mein Chhan-Been Ki Gayi Woh Halak Ho Gaya",
  50: "Sattar Hazaar (70,000) Momineen Ka Bila-Hisaab Jannat Mein Dakhil Hona",
  51: "Jannat Aur Jahannam Ke Aousaf Ka Bayan",
  52: "Pul-Sirat: Jahannam Ke Oopar Ka Baareek Aur Dahshat-Naak Pul",
  53: "Hauz-e-Kausar Aur Nabi Kareem (ﷺ) Ke Mubarak Haathon Se Saqiaai"
};

const updatedChapters = rawBook.chapters.map(c => {
  const hTitle = hinglishTitles[c.num] || c.title;
  return {
    ...c,
    hinglishTitle: hTitle
  };
});

fs.writeFileSync('scripts/b81-chapters-data.mjs', 'export const b81Chapters = ' + JSON.stringify(updatedChapters, null, 2) + ';\n', 'utf8');
console.log('Successfully wrote scripts/b81-chapters-data.mjs with ' + updatedChapters.length + ' chapters.');

