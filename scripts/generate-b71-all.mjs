import fs from 'fs';

const hadithsData = [
  {
    id: 1,
    narrator: "Riwayat hai: Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Musa Al-Ash`ari (may Allah be pleased with him):",
    hinglishText: "<p>Mere ghar beta paida hua to main use lekar Nabi Kareem (ﷺ) ki khidmat mein hazir hua:</p><ul><li><strong>Hazrat Abu Musa (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne uska naam Ibrahim rakha, khajoor chaba kar uske talu mein lagayi (tahneek farmayi), aur uske liye barkat ki dua maang kar use mujhe wapas lauta diya; aur yeh Abu Musa ka sabse bada beta tha.\"</li></ul>",
    englishText: "<p>A son was born to me and I brought him to the Prophet (ﷺ):</p><ul><li><strong>Abu Musa (رضي الله عنه) reported:</strong> \"The Prophet (ﷺ) named him Ibrahim, performed Tahnik for him with a softened date, invoked Allah's blessing upon him, and returned him to me; and he was Abu Musa's eldest son.\"</li></ul>",
    summaryMessage: "Nav-zaida bachhe ka nek naam rakhna, nek shakhs se tahneek karana aur barkat ki dua mangwana masnoon hai.",
    summaryMessageEnglish: "Bestowing an honorable name, seeking Tahnik from a righteous mentor, and praying for divine blessing are cherished Sunnah practices."
  },
  {
    id: 2,
    narrator: "Riwayat hai: Ummul Momineen Hazrat Aisha (رضي الله عنها) se:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    hinglishText: "<p>Nabi Kareem (ﷺ) ki khidmat mein ek chhota bachha tahneek ke liye laya gaya, to usne Aap (ﷺ) ke kapde par peshaab kar diya:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne paani mangwaya aur use peshaab ki jagah par baha diya (dhoya nahi balki chhidak diya).\"</li></ul>",
    englishText: "<p>An infant boy was brought to the Prophet (ﷺ) to perform Tahnik for him, but the child urinated upon his garment:</p><ul><li><strong>`Aisha (رضي الله عنها) reported:</strong> \"The Prophet (ﷺ) called for water and poured it directly over the spot of the urine without needing to wash the entire garment.\"</li></ul>",
    summaryMessage: "Doodh-peete bachhe ke peshaab par paani baha dena taharat ke liye kafi hota hai.",
    summaryMessageEnglish: "Sprinkling or pouring water over the urine of an unweaned male infant suffices for ritual purification."
  },
  {
    id: 3,
    narrator: "Riwayat hai: Hazrat Asma bint Abi Bakr (رضي الله عنها) se:",
    narratorEnglish: "Narrated Asma' bint Abu Bakr (may Allah be pleased with both of them):",
    hinglishText: "<p>Makkah mein mere haan Hazrat Abdullah bin Az-Zubair (رضي الله عنه) ka hamal thehra. Jab viladat ka waqt qareeb tha to maine Madina ki taraf hijrat ki aur Quba mein thehri jahan Abdullah paida hue. Phir main bachhe ko lekar Rasoolullah (ﷺ) ki god mein daal aayi:</p><ul><li><strong>Hazrat Asma (رضي الله عنها) ne farmaya:</strong> \"Aap (ﷺ) ne khajoor mangwayi, use chabaya aur apna lu'ab-e-dehan (thook mubarak) bachhe ke munh mein daala; pas sabse pehli cheez jo uske pet mein gayi wo Rasoolullah (ﷺ) ka lu'ab-e-mubarak tha! Phir Aap (ﷺ) ne khajoor se tahneek farmayi aur barkat ki dua ki. Wo hijrat ke baad Islam mein paida hone wala pehla bachha tha, isliye musalmano ne be-panah khushi manayi kyunki yahud kehte the ke humne musalmano par jaadu kar diya hai ke unke ghar aulad nahi hogi!\"</li></ul>",
    englishText: "<p>I conceived `Abdullah bin Az-Zubair in Mecca and set out migrating while near full term. I reached Quba in Medina and gave birth to him there. I brought the infant to Allah's Messenger (ﷺ) and placed him in his lap:</p><ul><li><strong>Asma (رضي الله عنها) narrated:</strong> \"The Prophet asked for a date, chewed it, and placed his saliva in the child's mouth; thus the very first substance entering his stomach was the blessed saliva of Allah's Messenger (ﷺ)! He then rubbed his palate with the chewed date, prayed for blessings, and congratulated us. He was the first newborn in Islam after Migration, bringing immense joy to the Muslims against the malicious claims of Jewish adversaries who asserted they had bewitched the Muslims with infertility!\"</li></ul>",
    summaryMessage: "Hijrat ke baad pehle islami bachhe ki viladat par musalmano ki khushi aur Tahneek-e-Nabawi ki azeem barkat.",
    summaryMessageEnglish: "The birth of the first child after Hijrah dispelled superstitious claims and demonstrated the immense blessings of Tahnik."
  },
  {
    id: 4,
    narrator: "Riwayat hai: Hazrat Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas bin Malik (may Allah be pleased with him):",
    hinglishText: "<p>Hazrat Abu Talha (رضي الله عنه) ka ek beta beemar tha. Jab Abu Talha bahar gaye to us bachhe ka inteqal ho gaya. Jab wo wapas aaye to pucha ke mera beta kaisa hai? Unki biwi Umme Sulaim (رضي الله عنها) ne farmaya: 'Wo pehle se zyada sukoon mein hai.' Phir unhone shauhar ke aage shaam ka khana rakha, unhone khana khaya aur biwi se hambastari ki. Jab wo farigh hue to Umme Sulaim ne farmaya: 'Bachhe ko dafan kar aao.' Subah Abu Talha ne Rasoolullah (ﷺ) ko yeh waqia sunaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne dua farmayi:</strong> \"Kya tumne raat ko aapas mein suhbat ki thi?\" Unhone kaha: \"Haan!\" To Aap (ﷺ) ne farmaya: \"Ae Allah! In dono ki is raat mein barkat ata farma!\" Chunanche unke haan ek beta paida hua jiska naam Abdullah rakha gaya aur uski nasal mein nau (9) bete paida hue aur sab ke sab Quran ke azeem qari aur aalim bane!</li></ul>",
    englishText: "<p>Abu Talha had a sick son who passed away while Abu Talha was away from home. Upon his return, he inquired about the child's condition. His wife Umm Sulaim said: 'He is in greater peace than before.' She served him dinner, and they shared intimate marital relations. When he finished, she said gently: 'Now arrange for your son's burial.' In the morning, Abu Talha informed Allah's Messenger (ﷺ):</p><ul><li><strong>The Prophet (ﷺ) supplicated:</strong> \"Did you enjoy intimacy last night?\" He answered: \"Yes!\" The Prophet said: \"O Allah! Bestow your divine blessing upon them for that night of theirs!\" Later, she gave birth to a boy named `Abdullah, from whose lineage descended nine sons, all of whom became accomplished memorizers and scholars of the Quran!</li></ul>",
    summaryMessage: "Musibat par sabr-e-jameel ka nateeja azeem barkat aur nek aal ki soorat mein milta hai.",
    summaryMessageEnglish: "Exemplary patience and composure in bereavement yield profound divine blessings and righteous progeny."
  },
  {
    id: 5,
    narrator: "Riwayat hai: Hazrat Anas bin Malik (رضي الله عنه) se:",
    narratorEnglish: "Narrated Anas (may Allah be pleased with him):",
    hinglishText: "<p>Hazrat Anas bin Malik ne Hazrat Abu Talha aur Umme Sulaim ke bachhe ki wafat aur uske badle Allah ki taraf se azeem barkat ka waqia bayan farmaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne unke liye barkat ki dua farmayi aur unhe nek aulad ata hui.\"</li></ul>",
    englishText: "<p>Anas bin Malik recounted the identical narration concerning the bereavement of Abu Talha and Umm Sulaim and the subsequent divine compensation:</p><ul><li><strong>The Prophet (ﷺ) supplicated:</strong> \"Allah's Messenger invoked divine blessing upon that night, and Allah granted them a righteous lineage.\"</li></ul>",
    summaryMessage: "Dua-e-Nabawi ke asar se khandano mein nasl dar nasl imaan aur ilm ki barkat jari rehti hai.",
    summaryMessageEnglish: "Prophetic supplications endure through generations, flourishing into widespread faith and scholarship."
  },
  {
    id: 6,
    narrator: "Riwayat hai: Hazrat Salman bin Amir Ad-Dabbi (رضي الله عنه) se:",
    narratorEnglish: "Narrated Salman bin 'Amir Ad-Dabbi (may Allah be pleased with him):",
    hinglishText: "<p>Nabi Kareem (ﷺ) ne aqeeqah ke baare mein irshad farmaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Ladke ki taraf se aqeeqah hai (yani uski pedaish par janwar zibah karna sunnat hai).\"</li></ul>",
    englishText: "<p>The Prophet (ﷺ) declared regarding the ritual of 'Aqiqa:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"An 'Aqiqa is prescribed for every newborn boy.\"</li></ul>",
    summaryMessage: "Bachhe ki pedaish par aqeeqah karna Sunnat-e-Muakkadah aur shukrana-e-nemat hai.",
    summaryMessageEnglish: "Offering 'Aqiqa upon the birth of a child is an established Sunnah expressing profound gratitude to Allah."
  },
  {
    id: 7,
    narrator: "Riwayat hai: Hazrat Salman bin Amir Ad-Dabbi (رضي الله عنه) se:",
    narratorEnglish: "Narrated Salman bin 'Amir Ad-Dabbi (may Allah be pleased with him):",
    hinglishText: "<p>Maine Rasoolullah (ﷺ) ko farmate hue suna:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Ladke ki taraf se aqeeqah hai, pas uski taraf se khoon bahao (janwar zibah karo) aur us se takleef (paidaishi baal mundwa kar) door karo.\"</li></ul>",
    englishText: "<p>I heard Allah's Messenger (ﷺ) proclaim:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"An 'Aqiqa is prescribed for a newborn boy; therefore, spill blood on his behalf (slaughter an animal) and remove the harm from him (by shaving his head).\"</li></ul>",
    summaryMessage: "Aqeeqa mein janwar zibah karna aur sar mundwa kar sadqa karna sunnat-e-Rasool hai.",
    summaryMessageEnglish: "Slaughtering an animal for 'Aqiqa and shaving the infant's birth hair fulfill established prophetic traditions."
  },
  {
    id: 8,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: "<p>Rasoolullah (ﷺ) ne jahiliyat ki mushrikana qurbaniyon ko qatai taur par mansookh farmate hue irshad farmaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Islam mein na 'Fara' hai aur na 'Ateera' hai.\" (Fara' pehle peda hone wale bachhe/oont ko buton ke naam par zibah karne ko kehte the, aur Ateera maah-e-Rajab mein buton ke liye makhsoos qurbani thi).</li></ul>",
    englishText: "<p>Allah's Messenger (ﷺ) explicitly abolished pre-Islamic pagan sacrificial practices:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Neither Fara' nor 'Atira is permissible in Islam.\" (Fara' was the practice of slaughtering the firstborn offspring of a camel for pagan idols, and 'Atira was a specific pagan sacrifice performed in Rajab).</li></ul>",
    summaryMessage: "Islam ne jahiliyat ki shirk-aamez rasoomat ko khatam karke sirf Allah ke naam ki qurbani aur aqeeqah ko jaiz rakha.",
    summaryMessageEnglish: "Islam nullified pagan sacrificial customs (Fara' and 'Atira), establishing monotheistic sacrifice exclusively in Allah's name."
  },
  {
    id: 9,
    narrator: "Riwayat hai: Hazrat Abu Huraira (رضي الله عنه) se:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    hinglishText: "<p>Nabi Kareem (ﷺ) ne jahiliyat ki rasmo-riwaaj ko radd karte hue farmaya:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Islam mein na koi Fara' hai aur na koi Ateera!\"</li></ul>",
    englishText: "<p>The Prophet (ﷺ) reaffirmed the complete abrogation of pagan customs:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"There is neither Fara' nor 'Atira in Islam!\"</li></ul>",
    summaryMessage: "Tamam ibadaat aur qurbaniyan sirf aur sirf Allah Wahdahu La Shareek ke liye makhsoos hain.",
    summaryMessageEnglish: "All devotions and animal sacrifices belong exclusively to Allah alone without association."
  }
];

fs.writeFileSync('scripts/b71-hadiths-data.mjs', 'export const b71HadithsData = ' + JSON.stringify(hadithsData, null, 2) + ';\n');
console.log('Successfully wrote scripts/b71-hadiths-data.mjs with', hadithsData.length, 'hadiths.');

