// scripts/build-complete-book-36.mjs
// Book 36: Pre-emption / Shuf'ah (كتاب الشفعة)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.join(__dirname, '../data/bukhari/book-36.json');
const rawData = fs.readFileSync(jsonPath, 'utf8');
const bookData = JSON.parse(rawData);

const book36Hadiths = [
  {
    id: 1,
    narrator: "Riwayat hai: Jabir bin 'Abdullah (رضي الله عنهما) se:",
    hinglishText: `<p>Rasoolullah (ﷺ) ne har aisi jaedad me Shuf'ah ka faisla farmaya jo aapas me mushtarak aur ghair-munqasim ho.</p>
<ul>
  <li><strong>Hadd-bandi par ikhtitam:</strong> "Lekin jab hadd-bandi ho jaye aur raaste alag alag muqarrar ho jayein, to phir koi Shuf'ah baaqi nahi rehta."</li>
</ul>`,
    englishText: `<p>Jabir bin 'Abdullah (رضي الله عنهما) reported:</p>
<ul>
  <li><strong>The ruling on pre-emption:</strong> "Allah's Messenger (ﷺ) decreed pre-emption (Shuf'ah) in every undivided joint property. But once boundaries are demarcated and pathways differentiated, no pre-emption remains."</li>
</ul>`,
    summaryMessage: "Mushtarak aur ghair-taqseem shuda jaedad me shareek ko pehle khareedne ka haq (Shuf'ah) haasil hota hai taake naye ghair shakhs ke aane se takleef na ho.",
    summaryMessageEnglish: "Preemption safeguards co-owners in undivided real estate from undesirable encroachment; once lots are partitioned and roadways fixed, preemption dissolves."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Amr bin Ash-Shareed (رحمه الله) se:",
    hinglishText: `<p>Main Sa'd bin Abi Waqqas (رضي الله عنه) ke paas khada tha ke Miswar bin Makhramah aaye aur unhone apna haath mere kandhe par rakh diya. Itne me Nabi Kareem (ﷺ) ke azaad karda ghulam Abu Rafi' (رضي الله عنه) aaye aur Sa'd se kaha ke wo unke ghar ke do kamre (makaan) khareed lein.</p>
<ul>
  <li><strong>Sa'd ne kaha:</strong> "Khuda ki qasam! Main inhe nahi khareedunga." Miswar ne kaha: "Khuda ki qasam! Aapko inhe zaroor khareedna chahiye." Sa'd ne farmaya: "Khuda ki qasam! Main char hazaar (4,000) dirham se zyada nahi dunga wo bhi qiston me."</li>
  <li><strong>Abu Rafi' (رضي الله عنه) ne farmaya:</strong> "Mujhe inke badle paanch sau (500) dinaar (yani 5,000 dirham) naqd diye ja rahe the; agar maine Rasoolullah (ﷺ) ko ye farmate na suna hota ke: 'Padosi apne qurb aur pados ki wajah se zyada haqdaar hai', to main tumhe char hazaar dirham qiston me hargiz na deta jabki mujhe paanch sau dinaar naqd mil rahe the!" Chunanche unhone wo kamre Sa'd ke haath hi farokht kar diye.</li>
</ul>`,
    englishText: `<p>'Amr bin Ash-Sharid narrated: "While standing with Sa'd bin Abi Waqqas, Al-Miswar bin Makhramah arrived and placed his hand on my shoulder. Meanwhile Abu Rafi' (the freed slave of the Prophet) arrived and asked Sa'd to purchase two rooms belonging to his house."</p>
<ul>
  <li><strong>The negotiation:</strong> "Sa'd said: 'By Allah, I will not buy them.' Miswar urged: 'By Allah, you certainly should buy them.' Sa'd conceded: 'By Allah, I will offer no more than four thousand dirhams, paid in installments.'"</li>
  <li><strong>Abu Rafi's testimony:</strong> "Abu Rafi' stated: 'I was offered five hundred gold dinars (equivalent to five thousand dirhams cash); had I not heard Allah's Messenger (ﷺ) saying: 'The neighbor has greater right to purchase by virtue of his proximity', I would never have sold them to you for four thousand dirhams on installments while offered five hundred dinars cash!' Thereupon he sold them to Sa'd."</li>
</ul>`,
    summaryMessage: "Padosi ko qareeb hone ki wajah se pehle khareedne ki peshkash karna aala Islami akhlaq aur sunnat ka ahtaram hai.",
    summaryMessageEnglish: "Offering real estate to an adjacent neighbor prior to outside buyers exemplifies supreme Islamic commercial courtesy and honors the Sunnah."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Ummul Momineen Aisha (رضي الله عنها) se:",
    hinglishText: `<p>Maine arz kiya: "Ya Rasoolullah! Mere do padosi hain, to main unme se kisko pehle tohfa bhejun?"</p>
<ul>
  <li><strong>Aap (ﷺ) ne farmaya:</strong> "Us padosi ko jiska darwaza tumhare darwaze se zyada qareeb ho."</li>
</ul>`,
    englishText: `<p>Ummul Momineen 'Aisha (رضي الله عنها) reported that she asked: "O Messenger of Allah! I have two neighbors; to which of them should I direct my gift first?"</p>
<ul>
  <li><strong>He (ﷺ) replied:</strong> "To the one whose entrance is nearer to yours."</li>
</ul>`,
    summaryMessage: "Padosi ke huqooq me darwaze ki qurbat ka lihaaz rakha jata hai; qareebi padosi husn-e-sulook aur tohfe ka pehla mustahiq hai.",
    summaryMessageEnglish: "In neighboring rights, proximity of the doorway establishes priority; the closest neighbor merits precedence in gifts and kindness."
  }
];

const hadithMap = new Map(book36Hadiths.map(h => [h.id, h]));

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
  1: { titleHinglish: "Ghair-munqasim mushtarak jaedad me Shuf'ah ka qanoon" },
  2: {
    titleHinglish: "Farokht karne se pehle apne shareek ya padosi ko khabar karna",
    introHinglish: "Al-Hakam ne farmaya: 'Agar Shuf'ah ka haqdaar bechne se pehle ijazat de de to uska Shuf'ah khatam ho jata hai.' Sha'bi ne farmaya: 'Agar Shuf'ah ka haqdaar saude ke waqt moujood ho aur koi aitraz na kare to wo Shuf'ah ka haq kho deta hai.'"
  },
  3: { titleHinglish: "Qareebi darwaze wala padosi zyada haqdaar hai" }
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

console.log(`Successfully updated Book 36:
- Updated ${bookData.hadiths.length} of ${bookData.hadiths.length} hadiths.
- Updated ${bookData.chapters.length} chapters.`);
