import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-65.json', 'utf8'));

// Map of hinglish titles and intros for all 85 chapters
const chaptersData = rawBook.chapters.map((c, i) => {
  let hinglishTitle = "";
  let introHinglish = undefined;
  let title = c.title || "";
  let arabicTitle = c.arabicTitle;

  if (i === 0) {
    hinglishTitle = "Surah Al-Fatiha (Fatihatul Kitab) Ka Bayan Aur Uski Fazilat";
    introHinglish = "Isey 'Umm-ul-Kitaab' (Quran ki Asal/Maan) bhi kaha jata hai, kyunki yeh pehli soorat hai jise Quran ke nuskhon mein likha gaya hai aur yeh pehli soorat hai jise namaz mein padha jata hai.";
  } else if (i === 1) {
    hinglishTitle = "Farman-e-Ilahi: 'Ghayril maghdoobi alayhim walad-daalleen' (Surah Fatiha Aayat 7)";
  } else if (i === 2) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Allah Ne Adam Ko Tamaam Asmaa (Naam) Sikha Diye' (Surah Baqarah Aayat 31)";
  } else if (i === 3) {
    title = "Surah Al-Baqarah (The Cow)";
    hinglishTitle = "Surah Al-Baqarah Ka Bayan";
  } else if (i === 4) {
    hinglishTitle = "Farman-e-Ilahi: 'Pas Tum Jaante-Bujhte Kisi Ko Allah Ka Shareek Na Thehrao' (Surah Baqarah Aayat 22)";
  } else if (i === 5) {
    hinglishTitle = "Farman-e-Ilahi: 'Humne Tum Par Baadlon Ka Saaya Kiya Aur Manna-o-Salwa Utaara' (Surah Baqarah Aayat 57)";
    introHinglish = "Hazrat Mujahid (رحمة الله عليه) ne farmaya: \"Al-Manna ek qism ki meethi gond (taranjabeen) hai, aur As-Salwa ek qism ka parinda (batair) hai.\"";
  } else if (i === 6) {
    hinglishTitle = "Farman-e-Ilahi: 'Is Basti Mein Dakhil Ho Aur Jo Chaho Ba-faraghat Khao' (Surah Baqarah Aayat 58)";
  } else if (i === 7) {
    hinglishTitle = "Farman-e-Ilahi: 'Jo Shakhs Jibreel Ka Dushman Ho...' (Surah Baqarah Aayat 97)";
    introHinglish = "Hazrat Ikrima (رحمة الله عليه) ne farmaya: \"Lafz 'Jabra', 'Mika' aur 'Saraf' mein se har ek ke maani 'Banda/Ghulām' hain; aur lafz 'Il' ke maani 'Allah' hain (yani Jibreel = Abdullah).\"";
  } else if (i === 8) {
    hinglishTitle = "Farman-e-Ilahi: 'Hum Jis Aayat Ko Mansookh Karte Hain Ya Bhula Dete Hain...' (Surah Baqarah Aayat 106)";
  } else if (i === 9) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Woh Kehte Hain Ke Allah Ne Aulaad Bana Rakhi Hai, Paak Hai Woh Zaat' (Surah Baqarah Aayat 116)";
  } else if (i === 10) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Maqam-e-Ibrahim Ko Namaz Ki Jagah Banao' (Surah Baqarah Aayat 125)";
  } else if (i === 11) {
    hinglishTitle = "Farman-e-Ilahi: 'Ibrahim Aur Ismail Baitullah Ki Bunyaadein Utha Rahe The' (Surah Baqarah Aayat 127)";
  } else if (i === 12) {
    hinglishTitle = "Farman-e-Ilahi: 'Kaho: Hum Allah Par Aur Jo Hum Par Naazil Hua Us Par Imaan Laaye' (Surah Baqarah Aayat 136)";
  } else if (i === 13) {
    hinglishTitle = "Farman-e-Ilahi: 'Qarib Hai Ke Be-waqoof Log Kahenge Ke Inhein Qiblah Se Kisne Phera?' (Surah Baqarah Aayat 142)";
  } else if (i === 14) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Isi Tarah Humne Tumhein Ummat-e-Wast (Miyanarow Ummat) Banaya' (Surah Baqarah Aayat 143)";
  } else if (i === 15) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Humne Us Qiblah Ko Sirf Isliye Banaya Taake Rasool Ki Pairwi Karne Walon Ko Aazmayein' (Surah Baqarah Aayat 143)";
  } else if (i === 16) {
    hinglishTitle = "Farman-e-Ilahi: 'Beshak Hum Aapke Chehre Ka Baar Baar Aasmaan Ki Taraf Uthna Dekh Rahe Hain' (Surah Baqarah Aayat 144)";
  } else if (i === 17) {
    hinglishTitle = "Farman-e-Ilahi: 'Agar Aap Ahle-Kitaab Ke Paas Tamaam Nishaniyan Bhi Le Aayein Toh Bhi Woh Aapke Qiblah Ki Pairwi Nahi Karenge' (Surah Baqarah Aayat 145)";
  } else if (i === 18) {
    hinglishTitle = "Farman-e-Ilahi: 'Jinhein Humne Kitaab Di Woh Aapko Aise Pehchante Hain Jaise Apne Beton Ko Pehchante Hain' (Surah Baqarah Aayat 146)";
  } else if (i === 19) {
    hinglishTitle = "Farman-e-Ilahi: 'Har Ummat Ke Liye Ek Simt Hai Jiski Taraf Woh Rukh Karte Hain' (Surah Baqarah Aayat 148)";
  } else if (i === 20) {
    hinglishTitle = "Farman-e-Ilahi: 'Aap Jahan Se Bhi Niklein Apna Rukh Masjid-e-Haram Ki Taraf Pherein' (Surah Baqarah Aayat 149)";
  } else if (i === 21) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Tum Jahan Bhi Ho Apna Munh Usi Masjid-e-Haram Ki Taraf Pherein' (Surah Baqarah Aayat 150)";
  } else if (i === 22) {
    hinglishTitle = "Farman-e-Ilahi: 'Beshak Safa Aur Marwa Allah Ki Nishaniyon (Sha'air) Mein Se Hain' (Surah Baqarah Aayat 158)";
  } else if (i === 23) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Kuch Log Aise Hain Jo Allah Ke Siwa Doosron Ko Shareek Banate Hain' (Surah Baqarah Aayat 165)";
    introHinglish = "\"Andaad\" lafz \"Nidd\" ki jama hai, jiske maani shareek, mukhalif ya ham-sar ke hain.";
  } else if (i === 24) {
    hinglishTitle = "Farman-e-Ilahi: 'Aye Imaan Walo! Tum Par Maqtoolon Ka Qisas Farz Kiya Gaya Hai' (Surah Baqarah Aayat 178)";
  } else if (i === 25) {
    hinglishTitle = "Farman-e-Ilahi: 'Aye Imaan Walo! Tum Par Roze Farz Kiye Gaye Hain Jaise Tumse Pehlon Par Farz Kiye Gaye The' (Surah Baqarah Aayat 183)";
  } else if (i === 26) {
    hinglishTitle = "Farman-e-Ilahi: 'Ginti Ke Chand Din Roza Rakhna Hai, Pas Jo Bimaar Ya Musafir Ho...' (Surah Baqarah Aayat 184)";
    introHinglish = "Hazrat Ata ne farmaya: \"Har qism ki bimaari mein roza chhodne ki ijazat hai, jaisa ke Allah Ta'ala ne bayaan farmaya.\" Hasan Basri aur Ibrahim Nakh'i ne farmaya: \"Doodh pilane wali ya hamla aurat agar apni jaan ya bache ke nuqsaan se darein toh roza chhod sakti hain aur baad mein qaza karein. Agar boodha shakhs roza rakhne ki taqat na rakhta ho toh rozana ek miskeen ko khana khilaye. Hazrat Anas bin Malik (رضي الله عنه) jab nihayat zaeef ho gaye toh apni zindagi ke aakhri ek ya do saal roza chhod kar rozana ek miskeen ko roti aur gosht khilaya karte the.\"";
  } else if (i === 27) {
    hinglishTitle = "Farman-e-Ilahi: 'Pas Tum Mein Se Jo Is Mahine Ko Paaye Woh Iske Roze Rakhe' (Surah Baqarah Aayat 185)";
  } else if (i === 28) {
    hinglishTitle = "Farman-e-Ilahi: 'Rozon Ki Raaton Mein Apni Biwiyon Ke Paas Jana Halal Kar Diya Gaya' (Surah Baqarah Aayat 187)";
  } else if (i === 29) {
    hinglishTitle = "Farman-e-Ilahi: 'Khao Aur Piyo Yahan Tak Ke Subah Ka Safaid Dora Siyaah Dore Se Numayan Ho Jaye' (Surah Baqarah Aayat 187)";
  } else if (i === 30) {
    hinglishTitle = "Farman-e-Ilahi: 'Yeh Neki Nahi Ke Tum Gharon Mein Peeche Ki Taraf Se Dakhil Ho' (Surah Baqarah Aayat 189)";
  } else if (i === 31) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Unse Lado Yahan Tak Ke Fitnah Baaqi Na Rahe Aur Deen Allah Ke Liye Ho Jaye' (Surah Baqarah Aayat 193)";
  } else if (i === 32) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Allah Ki Raah Mein Kharch Karo Aur Apne Haathon Halakat Mein Na Pado' (Surah Baqarah Aayat 195)";
  } else if (i === 33) {
    hinglishTitle = "Farman-e-Ilahi: 'Pas Tum Mein Se Jo Bimaar Ho Ya Uske Sar Mein Takleef Ho Toh Fidyah De' (Surah Baqarah Aayat 196)";
  } else if (i === 34) {
    hinglishTitle = "Farman-e-Ilahi: 'Pas Jo Hajj Ke Mahinon Mein Hajj Se Pehle Umrah Ka Faida Uthaye' (Surah Baqarah Aayat 196)";
  } else if (i === 35) {
    hinglishTitle = "Farman-e-Ilahi: 'Ismein Koi Gunaah Nahi Ke Tum Hajj Ke Dino Mein Apne Rab Ka Fazl (Tijarat) Talaash Karo' (Surah Baqarah Aayat 198)";
  } else if (i === 36) {
    hinglishTitle = "Farman-e-Ilahi: 'Phir Wahin Se Laut Kar Aao Jahan Se Sab Log Laut Kar Aate Hain' (Surah Baqarah Aayat 199)";
  } else if (i === 37) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Baaz Kehte Hain: Aye Rab! Hamein Dunya Mein Bhi Bhalai De Aur Aakhirat Mein Bhi Bhalai De' (Surah Baqarah Aayat 201)";
  } else if (i === 38) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Woh Dushmanon Mein Sabse Zyada Jhagdaloo Hai' (Surah Baqarah Aayat 204)";
  } else if (i === 39) {
    hinglishTitle = "Farman-e-Ilahi: 'Kya Tumne Yeh Gumaan Kar Liya Hai Ke Tum Jannat Mein Dakhil Ho Jaoge Baghair Aazmaish Ke?' (Surah Baqarah Aayat 214)";
  } else if (i === 40) {
    hinglishTitle = "Farman-e-Ilahi: 'Tumhari Auratein Tumhari Khetiyan Hain, Apni Kheti Mein Jaise Chaho Aao' (Surah Baqarah Aayat 223)";
  } else if (i === 41) {
    hinglishTitle = "Farman-e-Ilahi: 'Jab Auraton Ko Talaq Do Aur Unki Iddat Poori Ho Jaye Toh Unhein Nikah Se Na Roko' (Surah Baqarah Aayat 232)";
  } else if (i === 42) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Tum Mein Se Jo Wafat Pa Jayein Aur Biwiyan Chhod Jayein...' (Surah Baqarah Aayat 234)";
  } else if (i === 43) {
    hinglishTitle = "Farman-e-Ilahi: 'Namazo Ki Pabandi Karo, Khas Tor Par Darmiyani Namaz (Salat-ul-Wusta - Asr) Ki' (Surah Baqarah Aayat 238)";
  } else if (i === 44) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Allah Ke Huzoor Ba-adab Aur Khamoshi Se Khade Raho' (Surah Baqarah Aayat 238)";
  } else if (i === 45) {
    hinglishTitle = "Farman-e-Ilahi: 'Pas Agar Tumhein Khauf Ho Toh Piyadah Ya Sawaar Ho Kar Namaz Padh Lo' (Surah Baqarah Aayat 239)";
  } else if (i === 46) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Jo Log Wafat Pa Jayein Aur Biwiyan Chhod Jayein Woh Salana Kharch Ki Wasiyyat Karein' (Surah Baqarah Aayat 240)";
  } else if (i === 47) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Jab Ibrahim Ne Kaha: Aye Rab! Mujhe Dikha De Ke Tu Murdon Ko Kaise Zinda Karta Hai' (Surah Baqarah Aayat 260)";
  } else if (i === 48) {
    hinglishTitle = "Farman-e-Ilahi: 'Kya Tum Mein Se Koi Yeh Pasad Karega Ke Uska Khajoor Aur Angoor Ka Baagh Ho...' (Surah Baqarah Aayat 266)";
  } else if (i === 49) {
    hinglishTitle = "Farman-e-Ilahi: 'Woh Logon Se Chimat Kar Sawaal Nahi Karte' (Surah Baqarah Aayat 273)";
  } else if (i === 50) {
    hinglishTitle = "Farman-e-Ilahi: 'Halanke Allah Ne Tijarat Ko Halal Aur Sood (Riba) Ko Haram Kiya Hai' (Surah Baqarah Aayat 275)";
  } else if (i === 51) {
    hinglishTitle = "Farman-e-Ilahi: 'Allah Sood Ko Mitata Hai Aur Sadqaat Ko Badhata Hai' (Surah Baqarah Aayat 276)";
  } else if (i === 52) {
    hinglishTitle = "Farman-e-Ilahi: 'Pas Agar Tumne Sood Na Chhoda Toh Allah Aur Uske Rasool Ki Taraf Se Elaan-e-Jang Sun Lo' (Surah Baqarah Aayat 279)";
  } else if (i === 53) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Agar Maqrooz Tangdast Ho Toh Usey Asaani Tak Mohlat Do' (Surah Baqarah Aayat 280)";
  } else if (i === 54) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Us Din Se Daro Jis Din Tum Sab Allah Ki Taraf Lautaye Jaoge' (Surah Baqarah Aayat 281)";
  } else if (i === 55) {
    hinglishTitle = "Farman-e-Ilahi: 'Khwah Tum Apne Dil Ki Baat Zaahir Karo Ya Chupao Allah Tumse Hisaab Lega' (Surah Baqarah Aayat 284)";
  } else if (i === 56) {
    hinglishTitle = "Farman-e-Ilahi: 'Rasool Imaan Laye Us Par Jo Unke Rab Ki Taraf Se Naazil Hua Aur Momineen Bhi' (Surah Baqarah Aayat 285)";
  } else if (i === 57) {
    hinglishTitle = "Surah Aal-e-Imran: 'Usi Ne Kitaab Naazil Ki Jismein Mohkamaat Aayaat Hain Jo Asal Kitaab Hain' (Surah Aal-e-Imran Aayat 7)";
  } else if (i === 58) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Main Is Bachhi Aur Iski Aulaad Ko Shaitan Mardood Se Teri Panah Mein Deti Hoon' (Surah Aal-e-Imran Aayat 36)";
  } else if (i === 59) {
    hinglishTitle = "Farman-e-Ilahi: 'Beshak Jo Log Allah Ke Ahed Aur Apni Qasamon Ke Badle Thodi Qeemat Lete Hain...' (Surah Aal-e-Imran Aayat 77)";
  } else if (i === 60) {
    hinglishTitle = "Farman-e-Ilahi: 'Kaho: Aye Ahle-Kitaab! Aao Ek Aisi Baat Ki Taraf Jo Hamare Aur Tumhare Darmiyan Barabar Hai' (Surah Aal-e-Imran Aayat 64)";
  } else if (i === 61) {
    hinglishTitle = "Farman-e-Ilahi: 'Tum Hargiz Neki Ko Nahi Paa Sakte Jab Tak Apni Mehboob Cheezon Mein Se Kharch Na Karo' (Surah Aal-e-Imran Aayat 92)";
  } else if (i === 62) {
    hinglishTitle = "Farman-e-Ilahi: 'Kaho: Taurat Le Aao Aur Usey Padh Kar Sunao Agar Tum Sachhe Ho' (Surah Aal-e-Imran Aayat 93)";
  } else if (i === 63) {
    hinglishTitle = "Farman-e-Ilahi: 'Tum Behtareen Ummat Ho Jo Logon Ke Liye Paida Ki Gayi Ho' (Surah Aal-e-Imran Aayat 110)";
  } else if (i === 64) {
    hinglishTitle = "Farman-e-Ilahi: 'Jab Tumhare Do Girohon Ne Buzdili Dikhane Ka Irada Kiya Halanke Allah Unka Madadgar Tha' (Surah Aal-e-Imran Aayat 122)";
  } else if (i === 65) {
    hinglishTitle = "Farman-e-Ilahi: 'Aye Nabi! Is Faisle Mein Aapka Koi Ikhtiyar Nahi Balke Sab Allah Ke Haath Mein Hai' (Surah Aal-e-Imran Aayat 128)";
  } else if (i === 66) {
    hinglishTitle = "Farman-e-Ilahi: 'Jab Rasool Tumhare Peeche Khade Hokar Tumhein Pukaar Rahe The' (Surah Aal-e-Imran Aayat 153)";
  } else if (i === 67) {
    hinglishTitle = "Farman-e-Ilahi: 'Phir Gham Ke Baad Allah Ne Tum Par Sukoon Aur Oongh Naazil Farma Di' (Surah Aal-e-Imran Aayat 154)";
  } else if (i === 68) {
    hinglishTitle = "Farman-e-Ilahi: 'Jinhone Zakham Khane Ke Baad Bhi Allah Aur Uske Rasool Ki Pukaar Par Labbaik Kaha' (Surah Aal-e-Imran Aayat 172)";
  } else if (i === 69) {
    hinglishTitle = "Farman-e-Ilahi: 'Woh Log Jinse Logon Ne Kaha Ke Dushman Lashkar Jama Ho Gaya Hai Unse Daro...' (Surah Aal-e-Imran Aayat 173)";
  } else if (i === 70) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Jo Log Allah Ke Diye Hue Fazl Mein Bukhl Karte Hain Woh Usey Apne Liye Behtar Na Samjhein' (Surah Aal-e-Imran Aayat 180)";
  } else if (i === 71) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Tum Ahle-Kitaab Aur Mushrikeen Se Bohat Si Takleef-deh Baatein Sunoge' (Surah Aal-e-Imran Aayat 186)";
  } else if (i === 72) {
    hinglishTitle = "Farman-e-Ilahi: 'Tum Un Logon Ko Hargiz Najaat Paane Wala Na Samjho Jo Apne Kiye Par Itraate Hain' (Surah Aal-e-Imran Aayat 188)";
  } else if (i === 73) {
    hinglishTitle = "Farman-e-Ilahi: 'Beshak Aasmanon Aur Zameen Ki Paidaish Aur Raat-Din Ke Ulat Pher Mein Aqal-Mandon Ke Liye Nishaniyan Hain' (Surah Aal-e-Imran Aayat 190)";
  } else if (i === 74) {
    hinglishTitle = "Farman-e-Ilahi: 'Woh Log Jo Khade, Baithe Aur Karwaton Par Allah Ka Zikr Karte Hain' (Surah Aal-e-Imran Aayat 191)";
  } else if (i === 75) {
    hinglishTitle = "Farman-e-Ilahi: 'Aye Hamare Rab! Jise Tune Aag Mein Daala Usey Ruswa Kar Diya' (Surah Aal-e-Imran Aayat 192)";
  } else if (i === 76) {
    hinglishTitle = "Farman-e-Ilahi: 'Aye Hamare Rab! Humne Ek Pukarne Wale Ko Suna Jo Imaan Ki Pukaar Laga Raha Tha' (Surah Aal-e-Imran Aayat 193)";
  } else if (i === 77) {
    hinglishTitle = "Surah An-Nisa: 'Aur Agar Tumhein Andeshah Ho Ke Yateem Ladkiyon Mein Insaaf Na Kar Sakoge Toh Do Do, Teen Teen Nikah Karo' (Surah An-Nisa Aayat 3)";
  } else if (i === 78) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Jo Sarparast Mohtaaj Ho Woh Dastoor Ke Mutabiq (Ujrat) Kha Le' (Surah An-Nisa Aayat 6)";
  } else if (i === 79) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Jab Meeras Ki Taqseem Ke Waqt Qareebi Rishtedaar, Yateem Aur Ghareeb Haazir Hon Toh Unhein Bhi Kuch De Do' (Surah An-Nisa Aayat 8)";
  } else if (i === 80) {
    hinglishTitle = "Farman-e-Ilahi: 'Allah Tumhein Tumhari Aulaad Ke Meeras Ke Baare Mein Hukum Deta Hai' (Surah An-Nisa Aayat 11)";
  } else if (i === 81) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Tumhari Biwiyan Jo Chhod Jayein Usmein Se Tumhara Aadha Hissa Hai' (Surah An-Nisa Aayat 12)";
  } else if (i === 82) {
    hinglishTitle = "Farman-e-Ilahi: 'Aye Imaan Walo! Tumhare Liye Halal Nahi Ke Auraton Ke Zabardasti Waris Ban Baitho' (Surah An-Nisa Aayat 19)";
  } else if (i === 83) {
    hinglishTitle = "Farman-e-Ilahi: 'Aur Har Shakhs Ke Chhode Hue Maal Ke Humne Waris Muqarrar Kiye Hain' (Surah An-Nisa Aayat 33)";
  } else if (i === 84) {
    hinglishTitle = "Farman-e-Ilahi: 'Beshak Allah Zarra Barabar Bhi Kisi Par Zulm Nahi Farmata' (Surah An-Nisa Aayat 40)";
  }

  return {
    title,
    arabicTitle,
    hinglishTitle,
    introEnglish: c.introEnglish,
    introArabic: c.introArabic,
    introHinglish
  };
});

const content = `// Chapters Data for Book 65: Prophetic Commentary on the Quran (Kitab at-Tafseer)
export const b65Chapters = ${JSON.stringify(chaptersData, null, 2)};
`;

fs.writeFileSync('scripts/b65-chapters-data.mjs', content);
console.log(`Generated scripts/b65-chapters-data.mjs with ${chaptersData.length} chapters.`);

