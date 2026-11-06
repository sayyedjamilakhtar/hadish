import fs from 'fs';
import { b49Part1 } from './b49-data-part1.mjs';
import { b49Part2 } from './b49-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-49.json', 'utf8'));

const chapterTitlesHinglish = {
  1: "Gulaam Azaad Karne Ka Bayan Aur Uski Fazilat",
  2: "Kaunsa Gulaam Azaad Karna Sab Se Afzal Hai?",
  3: "Kusoof (Sooraj Aur Chand Grahan) Ke Waqt Gulaam Azaad Karna",
  4: "Agar Do Shareekon Me Se Ek Apne Hissay Ka Gulaam Azaad Kar De",
  5: "Jo Shakhs Mushtarka Gulaam Me Se Apna Hissa Azaad Kare To Uski Poori Qeemat Lagayi Jaye",
  6: "Bhool Chook Aur Ghalati Se Azaadi Aur Talaaq Ka Hukm",
  7: "Gulaam Azaad Karne Par Gawah Banana",
  8: "Umm-ul-Walad (Aulad Jan'ne Wali Baandi) Ka Bayan",
  9: "Mudabbar (Jise Wafat Ke Baad Azaadi Ka Waada Ho) Ki Farokht Ka Bayan",
  10: "Azaad Karda Gulaam Ki Wiraasat (Wala) Ka Bayan",
  11: "Agar Kisi Ka Bhai Ya Chacha Mushrik Ho Aur Use Fidiya Dena Pade",
  12: "Mushrik Gulaam Ko Azaad Karne Ka Bayan",
  13: "Arabi Gulaamon Ko Qabze Me Rakhne Aur Azaad Karne Ka Bayan",
  14: "Uski Fazilat Jo Apni Laundi Ko Adab Aur Taleem De Aur Azaad Karke Nikah Kare",
  15: "\"Gulaam Tumhare Bhai Hain, Unhe Wahi Khilao Jo Tum Khud Khate Ho\"",
  16: "Wo Gulaam Jo Apne Rabb Ki Ibadat Kare Aur Apne Maalik Ka Khairkhwah Ho",
  17: "Gulaam Ko Mera Banda Ya Bandi Kehna Makrooh Hai Aur 'Mera Jawaan' Kaho",
  18: "Jab Khadim Khana Le Kar Aaye To Use Sath Bithana Ya Ek Do Luqme Dena",
  19: "Gulaam Apne Maalik Ke Maal Ka Nigehban Hai",
  20: "Jab Koi Apne Gulaam Ko Mare To Chehre Par Marne Se Bache"
};

const chapterIntrosHinglish = {
  1: "Aur Allah Ta'ala ka farman: '(Wo ghati kya hai?) Kisi gardan (gulaam) ko azaad karana, ya bhook ke din qareebi yateem ko khana khilana...' (Surah Al-Balad: 13-15)",
  6: "Nabi Kareem ﷺ ne farmaya: 'Har shakhs ke liye wahi badla hai jiski usne niyat ki.' Aur bhool chook ya ghalati se kiye gaye kaam ko qasdan (iraadatan) nahi maana jata.",
  8: "Hazrat Abu Hurairah (رضي الله عنه) se riwayat hai ke Nabi Kareem ﷺ ne farmaya: 'Qayamat ki nishaniyon me se hai ke laundi apne maalik ko janegi.'",
  11: "Hazrat Anas (رضي الله عنه) se riwayat hai ke Hazrat Abbas (رضي الله عنه) ne Nabi ﷺ se arz kiya: 'Main apna aur Aqeel ka fidiya deta hoon.' Aur Hazrat Ali (رضي الله عنه) ko us maal e ghaneemat me se hissa mila jo unke bhai Aqeel aur chacha Abbas ne fidiye me diya tha.",
  13: "Aur Allah Ta'ala ka farman: 'Allah ne ek misaal bayan farmayi ek aise gulaam ki jo doosre ki milkiyat me hai aur kisi cheez par qudrat nahi rakhta, aur ek wo shakhs jise Humne apni taraf se umdah rizq diya aur wo usme se chupke aur khule kharch karta hai. Kya ye dono barabar ho sakte hain? Tamam tareefein Allah ke liye hain, balke unme se aksar nahi jante.' (Surah An-Nahl: 75)",
  15: "Aur Allah Ta'ala ka farman: 'Aur Allah ki ibadat karo aur Uske sath kisi ko shareek na thehrao, aur walidain ke sath husn-e-sulook karo, aur rishtedaron, yateemon, miskeeno, qareebi padosi, ajnabi padosi, paas baithne wale saathi, musafir aur apne zair-e-dast (gulaam aur laundiyon) ke sath bhi bhalayi karo. Beshak Allah takabbur karne wale aur itraane wale ko pasand nahi farmata.' (Surah An-Nisa: 36)",
  17: "Aur Allah Ta'ala ka farman: 'Aur apne gulaamon aur laundiyon me se nek logon ke nikah kar do...' (Surah An-Noor: 32). Aur Allah ne farmaya: 'Ek gulaam jo doosre ki milkiyat me hai' (Surah An-Nahl: 75), aur farmaya: 'Dono ne aurat ke sardar (shohar) ko darwaze par paaya' (Surah Yusuf: 25), aur farmaya: 'Momin laundiyan' (Surah An-Nisa: 25). Aur Nabi ﷺ ne farmaya: 'Apne sayyid (sardar) ke aage khade ho jao.' Aur Allah ne farmaya: 'Apne sardar (baadshah) ke paas mera zikr karna' (Surah Yusuf: 42). Aur Nabi ﷺ ne farmaya: 'Tumhara sardar kaun hai?'",
  19: "Nabi Kareem ﷺ ne maal ki milkiyat ko maalik ki taraf mansoob farmaya hai."
};

const updatedChapters = rawBook.chapters.map(ch => ({
  ...ch,
  titleHinglish: chapterTitlesHinglish[ch.num] || ch.title,
  introHinglish: chapterIntrosHinglish[ch.num] !== undefined ? chapterIntrosHinglish[ch.num] : ch.introHinglish
}));

const allPartHadiths = {
  ...b49Part1,
  ...Object.fromEntries(
    Object.entries(b49Part2).map(([k, v]) => [parseInt(k, 10) + 20, v])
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
  nameHinglish: "Gulaamon Ki Azaadi Ka Bayan",
  chapters: updatedChapters,
  hadiths: updatedHadiths
};

fs.writeFileSync('data/bukhari/book-49.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log(`Successfully updated Book 49! Total chapters: ${updatedChapters.length}, Total hadiths: ${updatedHadiths.length}`);
