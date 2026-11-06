// scripts/build-complete-book-48.mjs
// Book 48: Mortgaging (كتاب الرهن)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-48.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book48Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Anas bin Malik (رضي الله عنه) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ki saadgi aur gharelu halaat ke silsile me:</p>
<ul>
  <li><strong>Zirah girvi rakhna:</strong> "Rasoolullah (ﷺ) ne jau (anaaj) ke badle apni lohe ki zirah (armor) Madinah ke ek Yahoodi ke paas girvi (rahn) rakhi thi. Ek martaba main jau ki roti aur pighli hui charbi lekar Nabi Kareem (ﷺ) ki khidmat me hazir hua to maine Aap (ﷺ) ko farmate suna: 'Muhammad ke gharane ke paas subah aur shaam ke khane ke liye ek saa' anaaj se zyada kuch nahi hai, halanki Aapke nau (9) ghar (hujray) the!'"</li>
</ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) reported regarding the humble domestic circumstances of the Prophet (ﷺ):</p>
<ul>
  <li><strong>Pledging the coat of armor:</strong> "The Prophet (ﷺ) mortgaged his iron armor to a Jewish merchant in Medina in exchange for barley grain. Once I brought barley bread with melted fat to the Prophet (ﷺ) and heard him remark: 'The family of Muhammad does not possess more than a single Sa' of grain for both morning and evening meals, even though his household comprises nine homes!'"</li>
</ul>`,
    summaryMessage: "Nabi Kareem (ﷺ) ki azeem saadgi aur faqr-o-faqa; aur zaroorat ke waqt zirah ya asasa girvi rakhna bil-ittefaq jaiz hai.",
    summaryMessageEnglish: "The Prophet's profound asceticism and humility; pledging personal weapons or assets as collateral for basic sustenance is legally valid."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Nabi Kareem (ﷺ) ke udhaar khareedne ke silsile me:</p>
<ul>
  <li><strong>Zirah bator-e-girvi:</strong> "Nabi Kareem (ﷺ) ne ek tay shuda muddat tak ke liye udhaar galla (anaaj) khareeda aur apni lohe ki zirah (dhal) uske ewaz girvi rakhwa di thi."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported:</p>
<ul>
  <li><strong>Collateral on credit:</strong> "The Prophet (ﷺ) bought foodstuff on credit for a specified term and pledged his iron armor as collateral for the payment."</li>
</ul>`,
    summaryMessage: "Hazar (muqeem hone ki halat) me bhi udhaar ke badle koi cheez girvi (rahn) rakhna shariat me jaiz aur sunnat hai.",
    summaryMessageEnglish: "Pledging property as security for loans while in residence (not only during travels) is fully authenticated in the Sunnah."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Ka'b bin Al-Ashraf ke fitne aur qatal ke waqiye me:</p>
<ul>
  <li><strong>Hathiyar girvi rakhna:</strong> "Rasoolullah (ﷺ) ne farmaya: 'Ka'b bin Al-Ashraf ka qala-qama kaun karega? Usne Allah aur Uske Rasool ko takleef pohnchai hai.' Hazrat Muhammad bin Maslamah ne arz kiya: 'Main hazir hoon.' Wo Ka'b ke paas gaye aur kaha ke hamein ek ya do wasaq galla udhaar de do. Ka'b ne kaha: 'Apni auraton ko mere paas girvi rakh do!' Unhone kaha: 'Tum Arab ke sabse khubsurat mard ho, hum auraton ko kaise girvi rakhein?' Usne kaha: 'Apne beton ko girvi rakh do!' Unhone kaha: 'Log hamare beton ko taana denge ke do wasaq khajoor ke badle girvi the; albatta hum apne hathiyar (Lawa'ah) tumhare paas girvi rakh sakte hain.' Ka'b ispar razi ho gaya aur isi tadbeer se unhone use qatal kar ke fitna khatam kiya."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported concerning the elimination of the hostile conspirator Ka'b bin Al-Ashraf:</p>
<ul>
  <li><strong>Mortgaging weapons:</strong> "The Prophet (ﷺ) asked: 'Who will deal with Ka'b bin Al-Ashraf, for he has harmed Allah and His Messenger?' Muhammad bin Maslamah volunteered. He approached Ka'b requesting grain on credit. Ka'b demanded: 'Mortgage your women to me!' They replied: 'How can we mortgage our women when you are the most handsome of Arabs?' He demanded: 'Mortgage your sons!' They replied: 'People will taunt our sons that they were pawned for a Wasq of dates; instead we will mortgage our armor and weapons to you!' Ka'b agreed, allowing them to approach armed and eliminate his treason."</li>
</ul>`,
    summaryMessage: "Hathiyar aur difai aalaat ko zaroorat ke tehat girvi rakhna jaiz hai; aur fitna-pardazon ke khilaf hikmat-e-amli ikhtiyar karna durust hai.",
    summaryMessageEnglish: "Pledging weapons and military equipment as commercial collateral is valid; strategic discernment against treason is sanctioned."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Girvi rakhe hue janwar se nafa uthane ke silsile me Nabi Kareem (ﷺ) ne farmaya:</p>
<ul>
  <li><strong>Kharche ke badle sawari aur doodh:</strong> "Girvi rakhe hue janwar par uski khuraak aur dekhbhaal ke kharch ke badle sawari ki ja sakti hai, aur doodh dene wale girvi janwar ka doodh uske chara khilane ke kharch ke badle piya ja sakta hai."</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that the Prophet (ﷺ) said concerning mortgaged livestock:</p>
<ul>
  <li><strong>Riding and milking mortgaged livestock:</strong> "The mortgaged animal may be ridden in return for the expenses of its fodder, and the milk of a milch animal may be consumed in return for the cost of feeding it."</li>
</ul>`,
    summaryMessage: "Murtahin (jiske paas janwar girvi ho) agar janwar ko chara khilata hai to us kharch ke badle munasib sawari aur doodh le sakta hai.",
    summaryMessageEnglish: "A pledgee who maintains and feeds mortgaged livestock may utilize reasonable riding and milk proportional to maintenance expenditures."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne Rahn (girvi) ke mutalliq wazahat farmate hue irshad farmaya:</p>
<ul>
  <li><strong>Kharch aur intifa ka tawazun:</strong> "Girvi rakhe hue janwar par sawari ki ja sakti hai jab use chara khilaya jaye, aur doodh dene wale janwar ka doodh piya ja sakta hai jab use khuraak di jaye; aur jo shakhs sawari kare ya doodh piye usi par us janwar ka kharch lazim hoga!"</li>
</ul>`,
    englishText: `<p>Abu Hurairah (رضي الله عنه) reported that Allah's Messenger (ﷺ) stated:</p>
<ul>
  <li><strong>Balancing maintenance and usufruct:</strong> "The mortgaged beast may be ridden as long as it is fed, and the milk of the mortgaged milch animal may be consumed in accordance with what is spent on it; and upon the one who rides or drinks rests the mandatory obligation of its maintenance!"</li>
</ul>`,
    summaryMessage: "Shariat me nafa kharch ke sath juda hua hai (Al-Kharaju bid-Daman); janwar ka kharch uthane wala hi usse munasib faida le sakta hai.",
    summaryMessageEnglish: "Benefit is balanced against liability (Al-Kharaju bid-Daman); the party funding livestock sustenance is entitled to reasonable reciprocal usufruct."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ke maamlaat ke silsile me:</p>
<ul>
  <li><strong>Yahoodi ke paas girvi:</strong> "Rasoolullah (ﷺ) ne ek Yahoodi tajir se udhaar galla khareeda aur uske paas apni lohe ki zirah (armor) bator-e-girvi rakhwa di."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported:</p>
<ul>
  <li><strong>Mortgaging to non-Muslim merchants:</strong> "Allah's Messenger (ﷺ) purchased food grain on credit from a Jewish trader and deposited his personal iron armor with him as mortgage collateral."</li>
</ul>`,
    summaryMessage: "Ghair-muslim ahl-e-kitab ke sath maali muamlaat, qarz aur rahn (girvi) bil-ittefaq jaiz aur halal hai.",
    summaryMessageEnglish: "Transacting commercial credit and lodging collateral with non-Muslim scriptuaries is entirely legitimate and halal."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Ibn Abi Mulaikah (رحمه الله) se, Hazrat Ibn Abbas (رضي الله عنهما) se:",
    hinglishText: `<p>Adaalati qawaneen aur jhagdon ke silsile me:</p>
<ul>
  <li><strong>Mudda'i aur Mudda'a-Alayh ka qanoon:</strong> "Maine Hazrat Ibn Abbas (رضي الله عنهما) ko khat likha to unhone mujhe jawab diya ke Nabi Kareem (ﷺ) ne yeh adaalati faisla farmaya hai ke: Mudda'a-Alayh (jiske khilaf daawa kiya gaya ho) par qasam aaid hoti hai (jab mudda'i ke paas gawah na hon)."</li>
</ul>`,
    englishText: `<p>Ibn Abi Mulaikah reported: "I wrote a letter to Ibn 'Abbas (رضي الله عنهما) inquiring on judicial procedure, and he replied:"</p>
<ul>
  <li><strong>The defendant's oath:</strong> "The Prophet (ﷺ) decreed that the burden of taking an oath rests upon the defendant (whenever the plaintiff lacks affirmative evidence)."</li>
</ul>`,
    summaryMessage: "Islami adaalat ka qanoon: Saboot pesh karna daawa karne wale (mudda'i) par hai, aur saboot na hone par qasam mudda'a-alayh par aaid hoti hai.",
    summaryMessageEnglish: "Foundational judicial procedure: the burden of proof rests on the claimant, and the solemn oath rests upon the defendant."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Abu Wail (رحمه الله) se, Hazrat Abdullah bin Mas'ud (رضي الله عنه) aur Hazrat Al-Ash'ath bin Qais (رضي الله عنه) se:",
    hinglishText: `<p>Jhooti qasam ke zariye kisi ka maal dabane par Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</p>
<ul>
  <li><strong>Jhooti qasam ki sakht waeed:</strong> "Nabi Kareem (ﷺ) ne farmaya: 'Jo shakhs kisi ka maal haddapne ke liye jhooti qasam khaye, wo Allah se is haal me milega ke Allah uspar ghadhab-naak hoga!' Iski tasdeeq me Surah Aal-e-Imran ki aayat (3:77) nazil hui."</li>
  <li><strong>Hazrat Ash'ath ka waqia:</strong> "Hazrat Al-Ash'ath bin Qais ne farmaya: 'Khuda ki qasam! Yeh aayat mere aur mere shareek ke ek kuyein ke jhagde me nazil hui thi jab hum Rasoolullah (ﷺ) ke paas muqaddama lekar gaye. Nabi (ﷺ) ne farmaya: Ya to apne do gawah pesh karo ya fir wo qasam khaye! Maine arz kiya: Wo to foran jhooti qasam kha lega! Tab Aap (ﷺ) ne yeh waeed sunai.'"</li>
</ul>`,
    englishText: `<p>Abu Wa'il reported that Abdullah bin Mas'ud (رضي الله عنه) stated: "Whoever takes a false oath to confiscate someone's property will meet Allah while He is intensely angry with him," citing Surah Aal-e-Imran (3:77):</p>
<ul>
  <li><strong>Ash'ath bin Qais confirms the revelation:</strong> "Al-Ash'ath bin Qais approached and declared: 'By Allah, this verse was revealed concerning me! I disputed with a claimant regarding ownership of a well before Allah's Messenger (ﷺ). The Prophet instructed: Either produce your two witnesses or his oath settles it! I pleaded: He will swear falsely without hesitating! Thereupon the Prophet warned: Whoever takes a false oath to rob a Muslim's wealth will meet Allah on Judgment Day while He is angry with him!'"</li>
</ul>`,
    summaryMessage: "Adaalati faislon me jhooti qasam kha kar zameen, kuyan ya maal jeetna aakhirat me sakht azaab-e-ilaahi ka sabab banta hai.",
    summaryMessageEnglish: "Perjuring oneself in legal disputes to unlawfully seize wells, land, or property invites terrible divine wrath on Resurrection Day."
  }
];

const hadithMap = new Map(book48Hadiths.map(h => [h.id, h]));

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
    titleHinglish: "Shehar me rehte hue bhi cheez girvi (rahn) rakhna aur Allah ka farman: '...To qabze me girvi rakh li jaye...' (Surah Al-Baqarah 2:283)"
  },
  2: {
    titleHinglish: "Zirah (armor) ko girvi rakhna aur Rasoolullah (ﷺ) ka amal"
  },
  3: {
    titleHinglish: "Hathiyar aur difai aalaat ko girvi rakhna"
  },
  4: {
    titleHinglish: "Sawari ya doodh wale janwar ko girvi rakhna aur uske kharche ka badla",
    introHinglish: "Mughira ne riwayat kiya ke Ibrahim Nakha'i ne farmaya: 'Gumshuda ya girvi janwar par uske khuraak aur chara khilane ke kharch ke mutabiq sawari ki ja sakti hai aur uska doodh piya ja sakta hai.'"
  },
  5: {
    titleHinglish: "Yahoodiyon aur ghair-muslim tajiron ke paas cheez girvi rakhna"
  },
  6: {
    titleHinglish: "Girvi rakhne wale aur rakhne wale ke darmiyan jhagda aur adaalati qasam"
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
console.log('Book 48 updated successfully!');
