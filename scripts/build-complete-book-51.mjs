import fs from 'fs';
import { b51Part1 } from './b51-data-part1.mjs';
import { b51Part2 } from './b51-data-part2.mjs';
import { b51Part3 } from './b51-data-part3.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-51.json', 'utf8'));

const chapterTitlesHinglish = {
  1: "Hadiyah (Tohfa) Dene Ki Fazilat Aur Uski Targheeb",
  2: "Thode Aur Ma'mooli Hadiye Ko Bhi Qubool Karna",
  3: "Apne Saathiyon Se Koi Cheez Hadiyah Mangna",
  4: "Doosron Se Paani Mang Kar Peena",
  5: "Shikar Ka Gosht Hadiyah Karna",
  6: "Hadiyah Qubool Karna",
  7: "Nabi Kareem ﷺ Ka Hadiyah Qubool Farmana",
  8: "Hadiyah Bhejne Ke Liye Khaas Waqt Ya Din Ka Intekhab",
  9: "Khushboo (Itr) Ka Hadiyah Radd Na Karna",
  10: "Jo Cheez Maujood Na Ho Uska Hadiyah Karna",
  11: "Hadiye Ke Badle Me Hadiyah Dena",
  12: "Apne Beton Ko Hadiyah Dena Aur Adl Baratna",
  13: "Hadiye Par Gawah Banana",
  14: "Shohar Ka Biwi Ko Aur Biwi Ka Shohar Ko Hadiyah Dena",
  15: "Aurat Ka Apne Shohar Ke Ilawa Doosron Ko Hadiyah Dena",
  16: "Sab Se Pehle Kis Padosi Ko Hadiyah Diya Jaye",
  17: "Hadiyah Qubool Karne Se Inkar Karna (Ghair-Shar'i Wajah Par)",
  18: "Hadiyah Pohnchne Se Pehle Dene Ya Lene Wale Ka Inteqal Ho Jana",
  19: "Gulaam Ya Maal Par Qabza Karna Jo Hadiyah Kiya Gaya Ho",
  20: "Hadiyah Lene Wale Ka Us Cheez Par Qabza Karna",
  21: "Qarz-khwah Ka Apna Qarz Maaf Karke Hadiyah Kar Dena",
  22: "Ek Shakhs Ka Jama'at Ko Hadiyah Dena",
  23: "Wusool Shuda Aur Ghair-Wusool Shuda Hadiyat Ka Bayan",
  24: "Agar Logon Ki Ek Jama'at Doosron Ko Hadiyah De",
  25: "Jise Majlis Me Hadiyah Diya Jaye Wo Usi Ka Haq Hai",
  26: "Sawar Ko Wahi Sawari Hadiyah Kar Dena",
  27: "Aise Kapde Ka Hadiyah Karna Jiska Pehanna Mard Ke Liye Makrooh Ho",
  28: "Mushrikeen Se Hadiyah Qubool Karna",
  29: "Mushrikeen Ko Hadiyah Dena Aur Sila-Rehmi Karna",
  30: "Diya Hua Hadiyah Ya Sadqa Wapas Lene Ki Sakht Mumani'at",
  31: "Ghair-Muslim Rishtedaron Ko Hadiyah Dena",
  32: "'Umra' Aur 'Ruqba' (Ta-Hayaat Hadiyah) Ka Shar'i Hukm",
  33: "Logon Se Ghoda Aariatan (Maang Kar) Lena",
  34: "Dulhan Ke Liye Kapde Aariatan Mangna",
  35: "'Maniha' (Doodh Ke Liye Janwar Ya Kheti Ke Liye Zameen Dena) Ki Fazilat",
  36: "Khidmat Ke Liye Baandi Ya Khadim Dena",
  37: "Allah Ki Raah Me Ghoda Dena Aur Use Wapas Khareedne Ki Mumani'at"
};

const chapterIntrosHinglish = {
  3: "Hazrat Abu Sa'eed Khudri (رضي الله عنه) se riwayat hai ke Nabi Kareem ﷺ ne (shikar ke gosht ke silsile me) farmaya: 'Mere liye bhi apne sath ek hissa muqarrar kar lo.'",
  5: "Nabi Kareem ﷺ ne Hazrat Abu Qatadah (رضي الله عنه) se shikar ki hui gorkhar ke bazu (dast) ka gosht qubool farmaya.",
  12: "Agar koi shakhs apne baaz beton ko koi cheez hadiyah kare to ye us waqt tak jaiz nahi jab tak wo sabhi beton ke darmiyan barabari se adl o insaf na kare, aur kisi ko aisi na-barabari par gawah banne ka haq nahi. Nabi ﷺ ne farmaya: 'Apni aulad ko ataa karte waqt adl karo.' Aur kya baap ke liye apne diye hue hadiye ko wapas lena jaiz hai? Aur baap bete ke maal me se kitna kha sakta hai? Wo dastoori taur par bila fuzool-kharchi kha sakta hai. Aur Nabi ﷺ ne Hazrat Umar se oont khareed kar Ibn Umar ko tohfe me de diya aur farmaya: 'Ise jaise chaho istemal karo.'",
  14: "Ibrahim Nakha'i ne farmaya: 'Ye jaiz hai.' Hazrat Umar bin Abdul Aziz ne farmaya: 'Shohar ya biwi me se koi bhi apna diya hua hadiyah wapas nahi le sakta.' Aur Nabi Kareem ﷺ ne apni shadeed bimaari me apni deegar azwaj se ijazat talab farmayi ke Aap ﷺ Aisha ke ghar qiyam farmayein. Aur Nabi ﷺ ne farmaya: 'Apna hadiyah wapas lene wala us kutte ki tarah hai jo apni qai ko wapas chaat leta hai.' Aur Imam Zuhri ne farmaya: 'Agar shohar apni biwi se haq-mehar maaf karwaye aur phir fauran use talaaq de de, aur aurat apna mehar wapas maange, to agar shohar ne dhoka diya ho to use wapas karna hoga; lekin agar aurat ne khushi se maaf kiya ho to ye hadiyah jaiz hai, kyunki Allah Ta'ala ka farman hai: \"Agar wo apni khushi se tumhe kuch chodh dein to use khushi o lazzat se khao\" (Surah An-Nisa: 4).'",
  15: "Allah Ta'ala ka farman: 'Aur be-samajh logon ko apna wo maal na do jise Allah ne tumhare liye qiyam-e-ma'eeshat ka zariya banaya hai...' (Surah An-Nisa: 5)",
  17: "Hazrat Umar bin Abdul Aziz ne farmaya: 'Rasoolullah ﷺ ke zamane me hadiyah waqayi hadiyah tha, magar aaj kal ye rishwat ban chuka hai.'",
  18: "Ubaidah ne farmaya: 'Agar hadiyah dene wala aur lene wala dono faut ho jayein, lekin agar hadiyah lene wale ki zindagi me alag kar diya gaya tha to wo uske warisaan ko milega, aur agar alag nahi kiya gaya tha to dene wale ke warisaan ko lautega.' Aur Hasan Basri ne farmaya: 'Hadiyah lene wale ke warisaan ko milega chahe pehle koi bhi faut ho, agar hadiyah qasid ke haath rawana kar diya gaya tha.'",
  19: "Hazrat Ibn Umar (رضي الله عنهما) se riwayat hai: Main ek sar-kash oont par sawar tha, to Nabi Kareem ﷺ ne use khareed liya aur farmaya: 'Aye Abdullah! Ye oont tumhara hai.'",
  21: "Imam Hakam ke nazdeek ye jaiz hai. Hazrat Hasan bin Ali (رضي الله عنهما) ne ek shakhs par apna qarz use hadiyah (maaf) kar diya. Aur Nabi Kareem ﷺ ne farmaya: 'Jiske zimmay kisi ka haq ho to wo ya to use ada kare ya us se maaf karwaye.' Hazrat Jabir ne farmaya: 'Jab mere walid shaheed hue to unpar qarz tha, to Nabi ﷺ ne qarz-khwahan se darkhwast ki ke wo bagh ke phal le lein aur mere walid ka qarz maaf kar dein.'",
  22: "Hazrat Asma bint Abi Bakr (رضي الله عنها) ne Qasim bin Muhammad aur Ibn Abi Ateeq se farmaya: 'Mujhe apni behen Aisha (رضي الله عنها) ki taraf se Ghabah me zameen wirasat me mili thi, aur Hazrat Muawiyah ne mujhe uski qeemat ek lakh dirham pesh ki, lekin main wo zameen tum dono ko tohfe me deti hoon.'",
  23: "Nabi Kareem ﷺ aur Sahaba-e-Kiram ne jung-e-Hawazin ke qaidiyon aur maal me se jo kuch paaya tha, use Hawazin ke wafd ko tohfe ke taur par wapas lauta diya halanke wo abhi taqseem bhi nahi hua tha.",
  25: "Hazrat Ibn Abbas (رضي الله عنهما) se riwayat ki gayi ke jo log majlis me baithe hon wo hadiye me shareek hote hain, lekin ye asar sanad ke aitbaar se sabit nahi hai.",
  28: "Hazrat Abu Hurairah (رضي الله عنه) se riwayat hai ke Nabi ﷺ ne farmaya: Jab Hazrat Ibrahim (عليه السلام) ne Hazrat Sarah ke sath hijrat ki to wo ek zalim baadshah ke shehar pohnche, us zalim ne Hazrat Sarah ko Hazrat Hajirah khidmat ke liye hadiyah ki. Aur Nabi ﷺ ko zahar mili hui paki bakri hadiyah pesh ki gayi.\n\nHazrat Abu Humaid (رضي الله عنه) se riwayat hai: Aila ke baadshah ne Nabi ﷺ ko ek safed khachhar hadiyah bheja, to Nabi ﷺ ne use ek chaadar tohfe me bheji aur uske mulk ke liye aman ka parwana likh kar diya.",
  29: "Aur Allah Ta'ala ka farman: 'Allah tumhe un logon ke sath ehsaan aur adl o insaf karne se nahi rokta jinhone deen ke mamle me tumse jung nahi ki aur na tumhe tumhare gharon se nikala; beshak Allah insaf karne walon ko pasand farmata hai.' (Surah Al-Mumtahanah: 8)",
  32: "Agar koi shakhs kahe ke 'Maine tumhe ye ghar Umra ke taur par diya', to iska matlab hota hai ke jab tak tum zinda ho isme raho (aur shariat me ye daaymi hadiyah ban jata hai).",
  36: "Baaz logon ne kaha: 'Ye aariyat (temporary lending) samjhi jayegi, lekin agar koi kahe ke \"Maine ye kapda tumhe pehanne ke liye diya\" to wo hadiyah hota hai.'",
  37: "Baaz logon ne kaha ke hadiyah dene wale ko use wapas lene ka haq rehta hai (magar Sahih hadith iske khilaf hai)."
};

const updatedChapters = rawBook.chapters.map(ch => ({
  ...ch,
  titleHinglish: chapterTitlesHinglish[ch.num] || ch.title,
  introHinglish: chapterIntrosHinglish[ch.num] !== undefined ? chapterIntrosHinglish[ch.num] : ch.introHinglish
}));

const allPartHadiths = {
  ...b51Part1,
  ...Object.fromEntries(
    Object.entries(b51Part2).map(([k, v]) => [parseInt(k, 10) + 23, v])
  ),
  ...Object.fromEntries(
    Object.entries(b51Part3).map(([k, v]) => [parseInt(k, 10) + 46, v])
  )
};

const updatedHadiths = rawBook.hadiths.map((h, idx) => {
  const trans = allPartHadiths[idx];
  if (!trans) {
    console.warn(`Missing translation for hadith index ${idx}`);
    return h;
  }
  return {
    ...h,
    narrator: trans.narrator || h.narrator,
    narratorEnglish: trans.narratorEnglish || h.narratorEnglish,
    hinglishText: trans.hinglishText || h.hinglishText,
    englishText: trans.englishText || h.englishText,
    summaryMessage: trans.summaryMessage || h.summaryMessage,
    summaryMessageEnglish: trans.summaryMessageEnglish || h.summaryMessageEnglish
  };
});

const updatedBook = {
  ...rawBook,
  title: "Gifts and the Superiority of Giving (Al-Hiba)",
  arabicTitle: "كتاب الهبة وفضلها والتحريض عليها",
  nameHinglish: "Hiba (Tohfa Aur Hadiyah Dene Ka Bayan)",
  chapters: updatedChapters,
  hadiths: updatedHadiths
};

fs.writeFileSync('data/bukhari/book-51.json', JSON.stringify(updatedBook, null, 2), 'utf8');

// Also update index.json for Book 51
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const b51Idx = indexData.findIndex(b => b.num === 51);
if (b51Idx !== -1) {
  indexData[b51Idx] = {
    ...indexData[b51Idx],
    title: "Gifts and the Superiority of Giving (Al-Hiba)",
    arabicTitle: "كتاب الهبة وفضلها والتحريض عليها",
    nameHinglish: "Hiba (Tohfa Aur Hadiyah Dene Ka Bayan)"
  };
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
}

console.log(`Book 51 built successfully! Chapters: ${updatedChapters.length}, Hadiths: ${updatedHadiths.length}`);
