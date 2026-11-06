import fs from 'fs';
import { b52Part1 } from './b52-data-part1.mjs';
import { b52Part2 } from './b52-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-52.json', 'utf8'));

const chapterTitlesHinglish = {
  1: "Daawa Karne Wale Par Gawah Lana Aur Inkar Karne Wale Par Qasam Lazim Hone Ka Bayan",
  2: "Agar Koi Jhoota Gawah Pesh Kare",
  3: "Chup Kar Baat Sunne Wale Ki Gawahi Ka Bayan",
  4: "Jab Gawah Aapas Me Mukhtalif Gawahi Dein",
  5: "Aadil Aur Qabil-e-Aitmad Gawahon Ka Bayan",
  6: "Mayyat Ki Tareef Karne Walon Ki Gawahi",
  7: "Nasab, Raza'at Aur Faut-shuda Logon Ke Mutalliq Gawahi",
  8: "Tohamat Lagane Wale, Chor Aur Zaani Ki Gawahi Ka Hukm",
  9: "Zulm Aur Na-Insafi Par Gawah Banna Jaiz Nahi",
  10: "Jhooti Gawahi Ki Sakht Mumani'at",
  11: "Ek Mard Ki Gawahi Ka Hukm",
  12: "Aurat Ki Gawahi Ka Bayan",
  13: "Doodh Pilane Wali Aurat Ki Gawahi",
  14: "Shadi-Shuda Aurat Ki Raza'at Par Gawahi",
  15: "Tanaza'at Ke Hal Ke Liye Qura' Andazi Karna",
  16: "Andhe Shakhs Ki Gawahi Aur Tareef Me Ehtiyat",
  17: "Apne Musalman Bhai Ki Tareef Karne Me Ehtiyat",
  18: "Baligh Aur Nojawan Ki Gawahi Ka Bayan",
  19: "Maal Dabane Ke Liye Jhooti Qasam Khane Ki Saza",
  20: "Mudda'a Alaih (Inkar Karne Wale) Par Qasam Ka Lazim Hona",
  21: "Shohar Ka Biwi Par Zina Ka Ilzam Lagana Aur Li'aan Karna",
  22: "Asr Ke Baad Jhooti Qasam Khane Ka Gunah",
  23: "Qasam Khane Ki Shar'i Zimmedari",
  24: "Qasam Khane Me Pehal Ke Liye Qura' Andazi",
  25: "Bazaar Me Sauda Bechte Waqt Jhooti Qasam Khane Ki Mumani'at",
  26: "Qasam Kaise Khayi Jaye? (Sirf Allah Ki Qasam Khana)",
  27: "Adalat Me Daleel O Fasaahat Aur Batin Ka Hisab",
  28: "Waada Poora Karne Ki Farziyat Aur Nifaaq Se Bachna",
  29: "Deeni Muamlaat Me Ahle-Kitab Se Sawal Na Karna",
  30: "Qura' Andazi Ke Shar'i Masail Aur Huqooq Ka Faisla"
};

const chapterIntrosHinglish = {
  1: "Allah Ta'ala ka farman: 'Aye iman walo! Jab tum ek tay shuda muddat ke liye aapas me qarz ka lain-dain karo to use likh liya karo...' (Surah Al-Baqarah: 282). Aur Allah Jal-la Jalaaluhu ka farman: 'Aye iman walo! Insaaf par qayam raho, Allah ki raza ke liye gawahi dete hue, chahe wo tumhare apne ya walidain aur rishtedaron ke khilaf hi kyu na ho... Beshak Allah tumhare aamaal se poori tarah ba-khabar hai.' (Surah An-Nisa: 135)",
  3: "Amr bin Huraith ne aisi gawahi ko jaiz qarar diya aur farmaya: 'Ye fasadi shakhs ki haqeeqat maloom karne ka rasta hai.' Ibn Seereen, Ata aur Qatadah ne farmaya: 'Gawahi sirf sunne par bhi mabni ho sakti hai (chahe sunne wale ne mutakallim ko na dekha ho).' Hasan Basri gawahi dete waqt farmate the: 'Unhone mujhe gawah nahi banaya tha magar maine falaan baat suni thi.'",
  4: "Humaidi ne farmaya: 'Ye faisla us waqt apnaya gaya jab Hazrat Bilal ne bataya ke Nabi ﷺ ne Ka'bah ke andar namaz padhi thi jabke Fazl ne kaha ke nahi padhi thi, to logon ne Bilal ki baat tasleem ki (kyunki musbit/ithbat nafyi par muqaddam hota hai). Isi tarah agar do gawah gawahi dein ke kisi par ek hazaar dirham qarz hai aur do doosre gawah dedh hazaar ki gawahi dein, to faisla zyada raqam par hoga.'",
  5: "Aur Allah Ta'ala ka farman: 'Aur apne me se do ba-insaaf mardon ko gawah bana lo...' (Surah At-Talaq: 2). Aur farmaya: 'Jin gawahon ko tum pasand karte ho...' (Surah Al-Baqarah: 282)",
  7: "Nabi Kareem ﷺ ne farmaya: 'Mujhe aur Abu Salama ko Thuwaibah ne doodh pilaya tha.' Aur aise muamlaat me gawahi ki poori tehqeeq aur yaqeen ka hona lazim hai.",
  8: "Allah Azza wa Jalla ka farman: '...Aur unki gawahi kabhi qubool na karo, aur yehi log fasiq hain; siwaye un logon ke jo iske baad tauba kar lein aur apne aamaal ki islaah kar lein...' (Surah An-Noor: 4-5). Hazrat Umar (رضي الله عنه) ne Abu Bakrah, Shibl bin Ma'bad aur Nafi' par tohamat ki hadd lagayi aur farmaya ke jo tauba karega uski aainda gawahi qubool ki jayegi. A'imma ne farmaya ke tauba aur islaah ke baad unki gawahi jaiz ho jati hai.",
  10: "Allah Ta'ala ka farman: 'Aur wo log jo jhooti gawahi nahi dete...' (Surah Al-Furqan: 72). Aur gawahi chupane ke mutalliq Allah ne farmaya: '...Aur gawahi ko na chupao, aur jo use chupata hai to beshak uska dil gunahgar hai, aur Allah tumhare aamaal ko khoob janta hai' (Surah Al-Baqarah: 283). Aur farmaya: 'Aur agar tum zaban ko marod kar baat ghumao...' (Surah An-Nisa: 135)",
  11: "Aur Allah Ta'ala ka farman: 'Aur apne me se do ba-insaaf mardon ko gawah bana lo...' (Surah At-Talaq: 2)",
  12: "Aur Allah Ta'ala ka farman: '...Phir agar do mard mayassar na hon to ek mard aur do auratein jinhe tum gawahon me se pasand karte ho, taake agar ek bhool jaye to doosri use yaad dila de...' (Surah Al-Baqarah: 282)",
  13: "Hazrat Anas (رضي الله عنه) ne farmaya: 'Gulaam ki gawahi jaiz aur qabil-e-aitmad hai bashart-e-ke wo aadil aur nek-naam ho.' Qazi Shuraih aur Zurarah bin Awfa ne ise jaiz qarar diya. Ibn Seereen ne farmaya ke gulaam ki gawahi jaiz hai siwaye apne maalik ke haq me dene ke. Hasan Basri aur Ibrahim Nakha'i ne mamooli muamlaat me jaiz qarar diya. Qazi Shuraih ne farmaya: 'Tum sabhi gulaamon aur laundiyon ki aulad ho.'",
  14: "Aur Allah Ta'ala ka farman: '...Aur do gawah bana lo...' (Surah At-Talaq: 2)",
  16: "Hasan Basri, Hakam aur Ibn Shubrumah ne andhe shakhs ki gawahi ko jaiz qarar diya jabke use aawaz ya ma'amle par poora yaqeen ho. Imam Zuhri ne farmaya: 'Kya tum nahi dekhte ke Hazrat Ibn Abbas na-beena hone ke bawajood apne zamane me shar'i faisle aur fatwe diya karte the?'",
  18: "Allah Ta'ala ka farman: 'Aur jab tumhare bache buloogh (jawani) ko pohnch jayein to wo bhi dakhil hone ke liye ijazat talab karein...' (Surah An-Noor: 59). Mughira ne farmaya: 'Main barah saal ki umar me baligh hua.' Aur aurton ka baligh hona haiz (mahina) aane se hota hai. Hasan bin Salih ne farmaya: 'Maine apni ek padosan ko dekha jo 21 saal ki umar me nani/dadi ban gayi thi.'",
  20: "Nabi Kareem ﷺ ne farmaya: '(Mudda'i ke zimmay hai) do gawah pesh karna, warna (mudda'a alaih par) qasam lazim hai.' Ibn Shubrumah ne farmaya: 'Jab Abu Az-Zinad ne mujh se ek gawah aur mudda'i ki qasam par faisle ke baare me poocha, to maine aayat padhi: \"Apne mardon me se do gawah banao, agar do mard na hon to ek mard aur do auratein...\" Agar ek gawah aur qasam kafi hoti to doosri aurat ke yaad dilane ki zaroorat na rehti.'",
  23: "Marwan ne Hazrat Zaid bin Thabit (رضي الله عنه) ko mimbar par qasam khane ka hukm diya, magar Zaid ne farmaya: 'Main apni jagah par qasam khaon ga' aur mimbar par qasam khane se inkar kiya. Marwan ko hairat hui. Nabi ﷺ ne mudda'i se farmaya: 'Apne do gawah lao warna wo qasam khayega', aur Aap ﷺ ne qasam ke liye koi khaas jagah tay nahi farmayi thi.",
  26: "Allah Ta'ala ka farman: 'Wo Allah ki qasam khate hain...' (Surah At-Tawbah). Aur farmaya: 'Wo aapke paas aakar Allah ki qasamein khate hain ke hamara irada to sirf bhalayi aur sulah ka tha' (Surah An-Nisa: 62). Arbi me qasam ke kalmaat: 'Billahi', 'Tallahi' aur 'Wallahi' hain. Aur Nabi ﷺ ne farmaya: 'Sirf Allah hi ki qasam khayi jaye.'",
  27: "Nabi Kareem ﷺ ne farmaya: 'Mumkin hai ke tum me se baaz apni daleel pesh karne me doosre se zyada zaban-aawar ho.' Tawus, Ibrahim aur Qazi Shuraih ne farmaya: 'Sachha aur wazeh saboot jhooti qasam se kahin zyada mu'tabar aur ba-asar hota hai.'",
  28: "Hasan Basri ne waada wafa karne ko lazim qarar diya. Allah Ta'ala ka farman: 'Aur Kitaab me Isma'il ka zikr karo, beshak wo waade ke sachhe the...' (Surah Maryam: 54). Ibn Al-Ashwa' ne faisla diya ke waada poora karna wajib hai aur bataya ke Samurah bin Jundab ki bhi yehi rai thi. Miswar bin Makhramah (رضي الله عنه) ne farmaya: Maine Nabi ﷺ ko farmate suna (apne damad Abu Al-Aas bin Rabi' ke mutalliq): 'Unhone mujh se jo waada kiya use poora kar dikhaya.'",
  29: "Imam Sha'bi ne farmaya: 'Mukhtalif mazahib ke logon ki ek doosre ke khilaf gawahi qabil-e-qubool nahi', jaisa ke Allah ne farmaya: 'Humne unke darmiyan dushmani aur bughz daal diya...' (Surah Al-Ma'idah: 14). Hazrat Abu Hurairah ne farmaya ke Nabi ﷺ ne farmaya: 'Ahle-Kitab ki na tasdeeq karo aur na takzeeb, balke kaho: Hum Allah par aur jo kuch Usne nazil farmaya us par iman laaye.'",
  30: "Allah Jal-la Jalaaluhu ka farman: '...Jab wo qalam daal kar qura' daal rahe the ke Maryam ki kifaalat kaun kare...' (Surah Aal-e-Imran: 44). Hazrat Ibn Abbas ne farmaya ke unhone nadi me apne qalam daale, sabhi qalam dharay ke sath beh gaye magar Hazrat Zakariyya ka qalam dharay ke mukhalif thehra raha, to Zakariyya ko kifaalat mili. Aur Allah ne farmaya: 'Phir Yoonus ne qura' daala to wo maaghloob hue (unka naam nikla)' (Surah As-Saaffat: 141). Aur Hazrat Abu Hurairah ne farmaya ke Nabi ﷺ ne qasam ke liye qura' andazi ka hukm farmaya."
};

const updatedChapters = rawBook.chapters.map(ch => ({
  ...ch,
  titleHinglish: chapterTitlesHinglish[ch.num] || ch.title,
  introHinglish: chapterIntrosHinglish[ch.num] !== undefined ? chapterIntrosHinglish[ch.num] : ch.introHinglish
}));

const allPartHadiths = {
  ...b52Part1,
  ...Object.fromEntries(
    Object.entries(b52Part2).map(([k, v]) => [parseInt(k, 10) + 25, v])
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
  title: "Witnesses (Ash-Shahadat)",
  arabicTitle: "كتاب الشهادات",
  nameHinglish: "Gawahi (Shahadat) Ka Bayan",
  chapters: updatedChapters,
  hadiths: updatedHadiths
};

fs.writeFileSync('data/bukhari/book-52.json', JSON.stringify(updatedBook, null, 2), 'utf8');

// Also update index.json for Book 52
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const b52Idx = indexData.findIndex(b => b.num === 52);
if (b52Idx !== -1) {
  indexData[b52Idx] = {
    ...indexData[b52Idx],
    title: "Witnesses (Ash-Shahadat)",
    arabicTitle: "كتاب الشهادات",
    nameHinglish: "Gawahi (Shahadat) Ka Bayan"
  };
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
}

console.log(`Book 52 built successfully! Chapters: ${updatedChapters.length}, Hadiths: ${updatedHadiths.length}`);
