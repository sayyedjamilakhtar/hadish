import fs from 'fs';

const path = 'data/bukhari/book-63.json';
const book = JSON.parse(fs.readFileSync(path, 'utf8'));

const fixes = {
  33: {
    hinglishText: `<p>Hazrat Abdullah bin Amr (رضي الله عنهما) ke saamne Hazrat Abdullah bin Mas'ud ka zikr hua to unhone farmaya:</p><ul><li><strong>Hazrat Abdullah bin Amr ne farmaya:</strong> "Main unse hamesha mohabbat karta hoon kyonke Nabi (ﷺ) ne farmaya tha: 'Quran ko chaar afraad se seekho: Abdullah bin Mas'ud, Salim Maula Abi Huzaifah, Mu'az bin Jabal aur Ubayy bin Ka'b se.'"</li></ul>`,
    englishText: `<p>Abdullah bin Mas'ud was mentioned before Abdullah bin Amr, who declared his profound regard for him:</p><ul><li><strong>Abdullah bin Amr said:</strong> "I perpetually love him, for I heard the Prophet (ﷺ) say: 'Learn the Quran from four: Abdullah bin Mas'ud, Salim the freed slave of Abu Hudhaifah, Mu'adh bin Jabal, and Ubayy bin Ka'b.'"</li></ul>`
  },
  58: {
    hinglishText: `<p>Zamana-e-jahiliyat ke halaat ke muta'alliq marwi hai:</p><ul><li><strong>Riwayat mein aaya hai:</strong> "Zamana-e-jahiliyat me ek azeem sailab aaya jisne Ka'ba ke ird-gird ki do pahadiyon ke darmiyan ki wadi ko poori tarah bhar diya tha."</li></ul>`,
    englishText: `<p>Regarding the occurrences of the pre-Islamic era:</p><ul><li><strong>The narration states:</strong> "In the pre-Islamic era of ignorance, a massive torrent flooded and filled the valley between the two mountains enclosing the Ka'ba."</li></ul>`
  },
  71: {
    hinglishText: `<p>Ummul Momineen Hazrat Aisha (رضي الله عنها) farmati hain:</p><ul><li><strong>Unhone farmaya:</strong> "Allah Ta'ala ne Jung-e-Bu'as ko Rasoolullah (ﷺ) ki ba'sat se pehle pesh farma diya taake jab aap Madinah tashreef laye to wahan ke log aapas ke fasad se nijaat paane ke liye muttahid hone ko tayyar hon."</li></ul>`,
    englishText: `<p>Ummul Momineen Aisha (رضي الله عنها) narrated:</p><ul><li><strong>She said:</strong> "Allah caused the Day of Bu'ath to occur before the advent of Allah's Messenger (ﷺ) so that when he reached Medina, the tribes were weary of conflict and receptive to unity under Islam."</li></ul>`
  },
  72: {
    hinglishText: `<p>Hazrat Ibn Abbas (رضي الله عنهما) ne Safa aur Marwah ke darmiyan sa'ee ke muta'alliq farmaya:</p><ul><li><strong>Unhone farmaya:</strong> "Safa aur Marwah ke darmiyan wadi ke nichle hissay me daud kar chalna (Raml) shuru me sunnat na tha, balki jahiliyat ke log kehte the ke hum is sailabi wadi ko daud kar hi paar karenge; baad me Rasoolullah (ﷺ) ne ise mushrikeen ke saamne musalmanon ki taqat dikhane ke liye barqarar rakha."</li></ul>`,
    englishText: `<p>Ibn Abbas (رضي الله عنهما) explained the pacing between Safa and Marwa:</p><ul><li><strong>He said:</strong> "Pacing swiftly between the green markers of Safa and Marwa was not originally an ancient rite, but the pre-Islamic people ran across that depression; later the Prophet (ﷺ) affirmed it to demonstrate strength before the onlookers."</li></ul>`
  },
  95: {
    hinglishText: `<p>Mo'jiza-e-Shaqq-ul-Qamar ke muta'alliq Hazrat Abdullah bin Mas'ud (رضي الله عنه) farmate hain:</p><ul><li><strong>Unhone farmaya:</strong> "Nabi Kareem (ﷺ) ke mubarak daur me chaand do tukde ho gaya tha."</li></ul>`,
    englishText: `<p>Regarding the miraculous splitting of the moon, Abdullah bin Mas'ud (رضي الله عنه) narrated:</p><ul><li><strong>He said:</strong> "During the lifetime of Allah's Messenger (ﷺ), the moon was cleft into two distinct parts."</li></ul>`
  },
  96: {
    hinglishText: `<p>Hazrat Anas bin Malik (رضي الله عنه) se marwi hai:</p><ul><li><strong>Unhone farmaya:</strong> "Nabi Kareem (ﷺ) ke mubarak zamane me ahl-e-Makkah ke mutalbay par chaand do hisson me phat gaya tha."</li></ul>`,
    englishText: `<p>Anas bin Malik (رضي الله عنه) narrated:</p><ul><li><strong>He said:</strong> "The moon was split into two pieces during the lifetime of the Prophet (ﷺ) upon the demand of the people of Mecca."</li></ul>`
  },
  103: {
    hinglishText: `<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) farmate hain:</p><ul><li><strong>Unhone farmaya:</strong> "Rasoolullah (ﷺ) ne Badshah Najjashi par Namaz-e-Janaza (Ghaibana) padhai aur sahaba ki safein banwayeen; aur main doosri ya teesri saf me khada tha."</li></ul>`,
    englishText: `<p>Jabir bin Abdullah (رضي الله عنهما) narrated:</p><ul><li><strong>He said:</strong> "Allah's Messenger (ﷺ) led the funeral prayer in absentia for the Negus, arranging the companions in ranks; and I stood in the second or third row."</li></ul>`
  },
  104: {
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:</p><ul><li><strong>Unhone farmaya:</strong> "Nabi Kareem (ﷺ) ne Badshah Najjashi As-hamah ki namaz-e-janaza me chaar takbeerein kaheen."</li></ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) narrated:</p><ul><li><strong>He said:</strong> "The Prophet (ﷺ) offered the funeral prayer for Ashama the Negus, reciting four Takbirs."</li></ul>`
  },
  106: {
    hinglishText: `<p>Hazrat Abu Huraira (رضي الله عنه) se marwi hai:</p><ul><li><strong>Unhone farmaya:</strong> "Nabi Kareem (ﷺ) sahaba ko Eidgah (musalla) lekar gaye, safein seedhi karwayeen aur chaar takbeerein keh kar Najjashi ki namaz-e-janaza ada farmai."</li></ul>`,
    englishText: `<p>Abu Huraira (رضي الله عنه) narrated:</p><ul><li><strong>He said:</strong> "The Prophet (ﷺ) led the companions out to the open prayer grounds, aligned the rows, and offered the funeral prayer for the Negus with four Takbirs."</li></ul>`
  },
  116: {
    hinglishText: `<p>Hazrat Jabir bin Abdullah (رضي الله عنهما) ne farmaya:</p><ul><li><strong>Unhone farmaya:</strong> "Main, mere walid aur mere do mamoon un logon me shareek the jinhone Shab-e-Aqaba me Rasoolullah (ﷺ) se bai'at ki thi."</li></ul>`,
    englishText: `<p>Jabir bin Abdullah (رضي الله عنهما) stated:</p><ul><li><strong>He said:</strong> "My father, my two maternal uncles, and I were among those who took part in the blessed Pledge of Aqaba with the Prophet (ﷺ)."</li></ul>`
  },
  121: {
    hinglishText: `<p>Hazrat Urwah bin Zubair (رحمة الله عليه) se marwi hai:</p><ul><li><strong>Unhone farmaya:</strong> "Hazrat Khadijah (رضي الله عنها) ka wisaal Nabi Kareem (ﷺ) ke Madinah hijrat karne se teen saal pehle hua. Aap do saal taqreeban thehre aur phir Hazrat Aisha se nikah farmaya aur Madinah aakar unki rukhsati hui."</li></ul>`,
    englishText: `<p>Urwah bin Zubair narrated concerning the prophetic marriages:</p><ul><li><strong>He said:</strong> "Khadija passed away three years prior to the Prophet's migration to Medina. The Prophet remained for approximately two years, then contracted marriage with Aisha, and the marriage was consummated in Medina."</li></ul>`
  },
  127: {
    hinglishText: `<p>Hazrat Ibn Abbas (رضي الله عنهما) se riwayat hai:</p><ul><li><strong>Unhone farmaya:</strong> "Nabi Kareem (ﷺ) par chalees saal ki umar me wahi shuru hui, terah saal Makkah me rahe, das saal Madinah me hijrat ke doran rahe aur tresath (63) saal ki umar me wisaal farmaya."</li></ul>`,
    englishText: `<p>Ibn Abbas (رضي الله عنهما) narrated:</p><ul><li><strong>He said:</strong> "Allah's Messenger (ﷺ) received revelation at forty, preached thirteen years in Mecca, lived ten years in Medina as an emigrant, and passed away at sixty-three."</li></ul>`
  },
  128: {
    hinglishText: `<p>Hazrat Ibn Abbas (رضي الله عنهما) se riwayat hai:</p><ul><li><strong>Unhone farmaya:</strong> "Rasoolullah (ﷺ) wahi ke baad terah saal Makkah me muqeem rahe aur tresath saal ki umar me aap ka wisaal hua."</li></ul>`,
    englishText: `<p>Ibn Abbas (رضI الله عنهما) narrated:</p><ul><li><strong>He said:</strong> "Allah's Messenger (ﷺ) resided in Mecca for thirteen years following revelation and departed this life at the age of sixty-three."</li></ul>`
  }
};

for (const [id, f] of Object.entries(fixes)) {
  const h = book.hadiths.find(x => x.id === parseInt(id));
  if (h) {
    h.hinglishText = f.hinglishText;
    h.englishText = f.englishText;
  }
}

fs.writeFileSync(path, JSON.stringify(book, null, 2), 'utf8');
console.log('Fixed all 13 hadiths with li tags.');

