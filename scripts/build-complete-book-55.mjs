import fs from 'fs';
import { b55Part1 } from './b55-data-part1.mjs';
import { b55Part2 } from './b55-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-55.json', 'utf8'));

const chapterTitlesHinglish = {
  1: "Wasiyat Ka Bayan Aur Uski Farziyat",
  2: "Warisaan Ko Maaldaar Chodh Kar Jana Logon Ke Aage Hath Phailane Se Behtar Hai",
  3: "Ek-Tihaai (One-Third) Maal Ki Wasiyat Karna",
  4: "Wasiyat Karne Wale Ka Wasi Ko Ye Kehna: 'Mere Bete Ki Dekhbhal Karna'",
  5: "Bimaar Ka Sar Ke Ishare Se Gawahi Ya Wasiyat Karna",
  6: "Shar'i Waris Ke Haq Me Wasiyat Karna Jaiz Nahi",
  7: "Maut Ke Waqt Sadqa Karne Aur Sehat Ke Waqt Sadqa Karne Ka Farq",
  8: "Allah Ka Farman: 'Wasiyat Poori Karne Aur Qarz Ada Karne Ke Baad Wirasat Taqseem Hogi'",
  9: "Qarz Ki Adaigi Wasiyat Par Muqaddam Hai",
  10: "Apne Qareebi Rishtedaron Ke Liye Waqf Ya Wasiyat Karna",
  11: "Kya Rishtedaron Ke Zikr Me Auratein Aur Bachay Bhi Shamil Hain?",
  12: "Kya Waqf Karne Wala Apne Waqf Se Dastoor Ke Mutabiq Faida Utha Sakta Hai?",
  13: "Jab Koi Shakhs Waqf Karne Ki Khwahish Ka Ailan Kare",
  14: "Jab Koi Kahe: 'Mera Ghar Allah Ke Liye Sadqa Hai'",
  15: "Maa Ki Taraf Se Zameen Ya Bagh Sadqa Karna",
  16: "Apne Maal Ka Kuch Hissa Sadqa Ya Waqf Karna",
  17: "Jo Shakhs Sadqa Karne Ke Liye Apne Wakeel Ko De Aur Wakeel Use Wapas Lauta De",
  18: "Wirasat Ki Taqseem Ke Waqt Hazir Rishtedaron Aur Yateemon Ko Kuch Dena",
  19: "Achanak Faut Hone Wale Ki Taraf Se Sadqa Karna Aur Mannat Poori Karna",
  20: "Waqf Aur Sadqa Par Gawah Banana",
  21: "Yateem Ladkiyon Ke Sath Nikah Aur Mehar Me Insaaf Baratna",
  22: "Yateem Ke Maal Me Sarparast Ka Insaaf Aur Munasib Khurak Lena",
  23: "Yateem Ka Maal Nahaq Khane Ki Sakht Waeed",
  24: "Yateem Ke Maal Me Diyanat-daari Se Tijarat Karna",
  25: "Yateem Ko Taleem o Tarbiyat Aur Khidmat Me Lagana",
  26: "Waqf Me Zameen Dene Ka Bayan",
  27: "Mushtarka Zameen Ko Waqf Karna",
  28: "Waqf-nama (Endowment Deed) Kaise Likha Jaye?",
  29: "Waqf Ke Mutawalli Ka Dastoor Ke Mutabiq Khana",
  30: "Masjid Ki Tameer Ke Liye Zameen Waqf Karna",
  31: "Janwar, Maal, Sona Aur Chandi Waqf Karna",
  32: "Waqf Ke Mutawalli Ka Munasib Guzara Aur Ujrat",
  33: "Waqf Se Aam Musalmano Ki Tarah Faida Uthana (Be'r-e-Roomah Ka Waqf)",
  34: "Ye Kehna: 'Hum Iski Qeemat Sirf Allah Se Mangte Hain'",
  35: "Safar Me Maut Ke Waqt Wasiyat Aur Gawahon Ka Bayan",
  36: "Mayyat Ke Qarz Ki Adaigi Ka Bayan",
  37: "Qarz Ki Wapsi Aur Sadqe Ka Bayan"
};

const chapterIntrosHinglish = {
  1: "Nabi Kareem ﷺ ka farman: 'Insan ko chahiye ke apni wasiyat likh kar apne paas mehfooz rakhe.' Aur Allah Jal-la Jalaaluhu ka farman: 'Tum par farz kiya gaya ke jab tum me se kisi ki maut ka waqt aa pohnche, agar wo maal chodh raha ho, to walidain aur qareebi rishtedaron ke liye dastoor ke mutabiq wasiyat kare...' (Surah Al-Baqarah: 180-182)",
  3: "Hasan Basri ne farmaya: 'Dhimmi (ghair-muslim shehri) ke liye bhi ek-tihaai se zyada ki wasiyat karna jaiz nahi.' Aur Allah Azza wa Jalla ne farmaya: 'Aur aap unke darmiyan Allah ke nazil karda qanoon ke mutabiq faisla farmayein...' (Surah Al-Ma'idah: 49)",
  8: "Qazi Shuraih, Umar bin Abdul Aziz, Tawus, Ata aur Ibn Udhainah ne bimaar shakhs ke qarz ke iqrar ko jaiz qarar diya. Hasan Basri ne farmaya: 'Sab se behtareen sadqa wo hai jo dunya ke aakhri din aur aakhirat ke pehle din diya jaye.' Ibrahim aur Hakam ne farmaya: 'Agar bimaar shakhs kisi waris ka qarz maaf kar de to wo maaf ho jata hai.' Aur Nabi ﷺ ne farmaya: 'Bad-gumani se bacho, kyunki bad-gumani sab se jhooti baat hai.' Aur Allah ne farmaya: 'Beshak Allah tumhe hukm deta hai ke amanatein unke haq-daron ko ada karo...' (Surah An-Nisa: 58)",
  9: "Nabi Kareem ﷺ ne faisla farmaya ke wasiyat poori karne se pehle mayyat ka qarz ada kiya jaye. Allah Ta'ala ka farman: 'Beshak Allah tumhe hukm deta hai ke amanatein unke haq-daron ko ada karo' (Surah An-Nisa: 58). Lihaza amanat aur qarz wapsi nafl wasiyat par muqaddam hai. Aur Nabi ﷺ ne farmaya: 'Sadqa sirf usi ke liye behtar hai jo ghani ho.'",
  10: "Hazrat Anas (رضي الله عنه) se riwayat hai ke Nabi ﷺ ne Abu Talha se farmaya: 'Apna bagh apne qareebi rishtedaron me taqseem kar do.' Chunanche unhone use Hassan bin Thabit aur Ubayy bin Ka'b me taqseem kiya jo unke qareebi azeez the. A'imma ne farmaya ke rishtedaron ke liye wasiyat ya waqf unhi me hona chahiye jo musalman azeez hon.",
  12: "Hazrat Umar (رضي الله عنه) ne shart lagayi ke waqf ka mutawalli uski aamdani me se dastoor ke mutabiq kha sakta hai. Waqf karne wala khud bhi mutawalli ban sakta hai ya kisi doosre ko bana sakta hai. Isi tarah agar koi qurbani ka janwar Allah ki raah me rawana kare to wo zaroorat ke waqt us par sawari kar sakta hai jaise doosre faida uthate hain.",
  13: "Hazrat Umar (رضي الله عنه) ne waqf qayam kiya aur farmaya ke mutawalli ke liye isme se khane me koi gunah nahi. Aur Nabi ﷺ ne Abu Talha se farmaya: 'Main mashwara deta hoon ke tum ise apne rishtedaron me baant do', to Abu Talha ne apne chacha-zaad aur qareebi rishtedaron me baant diya.",
  14: "Nabi Kareem ﷺ ne Hazrat Abu Talha ke is qaul par unka sadqa jaiz qarar diya jab unhone kaha: 'Mera sab se pyara maal Bairuha hai aur main use Allah ki raah me sadqa karta hoon.' Baaz logon ne kaha ke jab tak sadqa lene wale ko makhsoos na kiya jaye wo jaiz nahi hota, magar pehla qaul hi sahih aur mu'tabar hai.",
  31: "Imam Zuhri se poocha gaya: 'Agar koi shakhs ek hazaar dinar ka waqf kare aur wo raqam apne tijarat-pesha ladke ko sarmaya-kari ke liye de aur ye ailan kare ke iska nafa ghurba aur rishtedaron par sadqa hoga, to kya waqif ko is nafe me se kuch lene ka haq hoga?' Imam Zuhri ne farmaya: 'Use isme se kuch bhi lene ka haq nahi hoga.'",
  33: "Hazrat Anas ne ek ghar waqf kiya aur jab bhi Madinah aate to usi me thehrate the. Hazrat Zubair ne apna ghar sadqa kiya aur apni talaaq-shuda betiyon ko usme rehne ki wasiyat ki bashart-e-ke wo kisi ko takleef na dein aur jab tak wo doosra nikah na karein. Aur Hazrat Ibn Umar ne apne walid ke makaan me se apna hissa aal-e-Abdullah ke mohtaj logon ke rehne ke liye waqf rakha."
};

const updatedChapters = rawBook.chapters.map(ch => ({
  ...ch,
  titleHinglish: chapterTitlesHinglish[ch.num] || ch.title,
  introHinglish: chapterIntrosHinglish[ch.num] !== undefined ? chapterIntrosHinglish[ch.num] : ch.introHinglish
}));

const allPartHadiths = {
  ...b55Part1,
  ...Object.fromEntries(
    Object.entries(b55Part2).map(([k, v]) => [parseInt(k, 10) + 22, v])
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
  title: "Wills and Testaments (Al-Wasaya)",
  arabicTitle: "كتاب الوصايا",
  nameHinglish: "Wasiyat Ka Bayan",
  chapters: updatedChapters,
  hadiths: updatedHadiths
};

fs.writeFileSync('data/bukhari/book-55.json', JSON.stringify(updatedBook, null, 2), 'utf8');

// Also update index.json for Book 55
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const b55Idx = indexData.findIndex(b => b.num === 55);
if (b55Idx !== -1) {
  indexData[b55Idx] = {
    ...indexData[b55Idx],
    title: "Wills and Testaments (Al-Wasaya)",
    arabicTitle: "كتاب الوصايا",
    nameHinglish: "Wasiyat Ka Bayan"
  };
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
}

console.log(`Book 55 built successfully! Chapters: ${updatedChapters.length}, Hadiths: ${updatedHadiths.length}`);

