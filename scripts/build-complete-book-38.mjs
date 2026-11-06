// scripts/build-complete-book-38.mjs
// Book 38: Transferance of a Debt (كتاب الحوالات)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-38.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book38Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne qarz ki adaigi me taal-matol karne ke mutalliq farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Maaldaar (taaqat rakhne wale) shakhs ka qarz ki adaigi me taal-matol (delay) karna zulm hai. Aur jab tum me se kisi ka qarz kisi maaldaar aur ba-haisiyat shakhs par muntaqil (Hawalah) kar diya jaye, to use chahiye ke wo use khushi se qabool kar le."</li>
</ul>`,
    englishText: `<p>Allah's Messenger (ﷺ) stated concerning the procrastination of debt repayments:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Procrastination in repaying debts by a solvent (wealthy) person is an act of injustice. And whenever your debt is transferred to a solvent individual, you should willingly accept the transfer (Hawalah)."</li>
</ul>`,
    summaryMessage: "Maal hone ke bawajood qarz ki adaigi me der karna zulm hai; agar maaldaar zamin mil jaye to Hawalah qabool karna chahiye.",
    summaryMessageEnglish: "Delaying debt clearance while possessing means is unjust; accepting debt transfers to a solvent guarantor promotes commercial ease."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ne farman farmaya:</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Ghani aur maaldaar shakhs ka qarz chukane me taal-matol karna sakht zulm hai. Aur jab tumhara qarz kisi maaldaar aadmi par muntaqil kiya jaye, to qarz-khwah ko yeh muntaqili qabool kar leni chahiye."</li>
</ul>`,
    englishText: `<p>The Prophet (ﷺ) declared:</p>
<ul>
  <li><strong>He (ﷺ) said:</strong> "Delaying repayment of debts by an affluent debtor constitutes oppression. Thus, when the obligation of your debt is transferred to a creditworthy party, you should accept the transfer."</li>
</ul>`,
    summaryMessage: "Qarz-khwah ke sath husn-e-muamlat karna aur maaldaar kafil par bharosa karna Islami muamlaat ki aasaani hai.",
    summaryMessageEnglish: "Prompt debt settlement and accommodating transfer to solvent third parties exemplifies Islamic commercial harmony."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Salamah bin Al-Akwa' (رضي الله عنه) se:",
    hinglishText: `<p>Hum Nabi Kareem (ﷺ) ki majlis me hazir the ke ek janazah laya gaya aur logon ne arz kiya ke Aap iski namaz-e-janazah padhayein.</p>
<ul>
  <li><strong>Pehla Janazah:</strong> "Aap (ﷺ) ne daryaft farmaya: 'Kya ispar koi qarz hai?' Sahaba ne kaha: 'Nahi.' Farmaya: 'Kya isne koi maal chhoda hai?' Kaha: 'Nahi.' Chunanche Aap (ﷺ) ne uski janazah padha di."</li>
  <li><strong>Doosra Janazah:</strong> "Phir ek doosra janazah laya gaya. Logon ne kaha: 'Ya Rasoolullah! Iski namaz padhayein.' Aap (ﷺ) ne farmaya: 'Kya ispar koi qarz hai?' Kaha gaya: 'Haan.' Farmaya: 'Kya isne kuch maal chhoda hai?' Sahaba ne arz kiya: 'Teen dinaar.' Chunanche Aap (ﷺ) ne uski bhi janazah padhai."</li>
  <li><strong>Teesra Janazah (Hawalah aur Kafalah):</strong> "Phir teesra janazah laya gaya aur namaz ke liye kaha gaya. Aap (ﷺ) ne daryaft farmaya: 'Kya isne kuch maal chhoda hai?' Kaha: 'Nahi.' Farmaya: 'Kya ispar koi qarz hai?' Kaha: 'Teen dinaar.' Aap (ﷺ) ne farmaya: 'Tum apne saathi ki janazah khud padh lo.' Is par Hazrat Abu Qatadah (رضي الله عنه) ne arz kiya: 'Ya Rasoolullah! Aap iski janazah padhayein, iska qarz mere zimme raha (main iski adaigi ka zamin banta hoon).' Chunanche Aap (ﷺ) ne uski janazah padha di."</li>
</ul>`,
    englishText: `<p>Salamah bin Al-Akwa' (رضي الله عنه) narrated: "While we were seated in the company of the Prophet (ﷺ), a deceased person was brought and the people requested him to lead the funeral prayer."</p>
<ul>
  <li><strong>The first funeral:</strong> "He (ﷺ) inquired: 'Is he in debt?' They replied: 'No.' He asked: 'Did he leave any wealth?' They replied: 'No.' So he led the funeral prayer."</li>
  <li><strong>The second funeral:</strong> "Then a second funeral was brought and they asked him to pray. He asked: 'Is he in debt?' They said: 'Yes.' He asked: 'Did he leave any wealth?' They said: 'Three dinars.' Thereupon he led his prayer as well."</li>
  <li><strong>The third funeral (Debt guarantee & transfer):</strong> "Then a third funeral was presented and they requested prayer. He inquired: 'Did he leave any property?' They said: 'No.' He asked: 'Is he in debt?' They answered: 'Three dinars.' He said: 'Perform the funeral prayer over your companion yourselves.' Whereupon Abu Qatadah (رضي الله عنه) appealed: 'Lead the prayer over him, O Messenger of Allah, and I assume full responsibility for his debt.' Thereupon the Prophet (ﷺ) led the funeral prayer."</li>
</ul>`,
    summaryMessage: "Mayyat ke qarz ko apne sar lena (Hawalah/Kafalah) azeem sadqah aur mayyat ko azaab se nijaat dilane ka baais banta hai.",
    summaryMessageEnglish: "Assuming a deceased person's outstanding liability (Hawalah/Kafalah) is a profound act of charity that delivers them from spiritual hindrance."
  }
];

const hadithMap = new Map(book38Hadiths.map(h => [h.id, h]));

bookData.hadiths = bookData.hadiths.map(h => {
  const match = hadithMap.get(h.id);
  if (match) {
    return {
      ...h,
      narrator: match.narrator,
      hinglishText: match.hinglishText,
      englishText: match.englishText,
      summaryMessage: match.summaryMessage,
      summaryMessageEnglish: match.summaryMessageEnglish
    };
  }
  return h;
});

const chapterUpdates = {
  1: {
    titleHinglish: "Hawalah (qarz kisi doosre shakhs ke zimme muntaqil karna) ka bayan aur kya qabool karne ke baad ise radd kiya ja sakta hai?",
    introHinglish: "Hasan Basri aur Qatadah ne farmaya: 'Agar qarz muntaqil hone ke waqt zamin ya naya maqrooz maaldaar tha, to yeh maahida qatai hai aur qarz-khwah (creditor) isse radd nahi kar sakta.' Ibn Abbas ne farmaya: 'Jab do shareek alag hon aur ek naqad ya asasa le aur doosra qarz le, to agar qarz wasool na ho sake to wo apne shareek se koi mutalba nahi kar sakta.' Yeh wiraasat ke faislon par bhi laagu hota hai."
  },
  2: {
    titleHinglish: "Agar kisi ka qarz kisi maaldaar shakhs par muntaqil kiya jaye to use qabool karna chahiye"
  },
  3: {
    titleHinglish: "Mayyat ka qarz agar koi doosra shakhs apne zimme le le to yeh Hawalah bilkul jaiz hai"
  }
};

bookData.chapters = bookData.chapters.map(ch => {
  const trans = chapterUpdates[ch.num];
  if (trans) {
    return {
      ...ch,
      titleHinglish: trans.titleHinglish || ch.titleHinglish || ch.title,
      introHinglish: trans.introHinglish || ch.introHinglish || undefined
    };
  }
  return ch;
});

fs.writeFileSync(jsonPath, JSON.stringify(bookData, null, 2), 'utf8');
console.log('Book 38 updated successfully!');
