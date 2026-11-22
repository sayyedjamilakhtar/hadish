import fs from "fs";
import path from "path";

// -----------------------------------------------------------------------------
// Polish Books 0 to 10 Narrators and Special Hadiths
// -----------------------------------------------------------------------------
const book1Fixes = {
  17: {
    narrator: "Riwayat hai: Sayyidina Talha bin Ubaidullah (رضي الله عنه) se:",
    hinglishText: `<p>Sayyidina Talha bin Ubaidullah (رضي الله عنه) bayan karte hain:</p>
<ul>
  <li><strong>A'raabi ka qaul:</strong> "Us Zaat ki qasam jisne Aapko haq ke sath bheja hai! Main in farz ahkaam (5 waqt ki namaz, Ramadan ke roze aur zakat) par na kuch badhaoon ga aur na kam karoon ga."</li>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "Rasoolullah (ﷺ) ne farmaya: 'Agar isne sach kaha hai to yeh kamyab ho gaya (ya Jannat mein daakhil ho gaya).'"</li>
  <li><strong>Shar'ee Sabaq:</strong> "Fara'id-e-Islam ki pabandi najaat aur Jannat ka seedha rasta hai."</li>
</ul>`,
    summaryMessage: "Sahih Muslim Hadith 17: Fara'id-e-Islam ki poori pabandi karna najaat aur Jannat mein daakhle ki zamanat hai."
  },
  152: {
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Sayyidina Abu Hurairah (رضي الله عنه) bayan karte hain:</p>
<ul>
  <li><strong>Bande ka aitraaf:</strong> "Maine Apne Rab ke ahad ki khilaf-warzi ki aur aazmaish mein mubtala hua."</li>
  <li><strong>Rehmat-e-Ilahi:</strong> "Allah Ta'ala apne bande ki kamzori par reham farmata hai aur use aakhirat mein aag se najaat ata farmata hai."</li>
  <li><strong>Shar'ee Sabaq:</strong> "Allah ke ahad par qaayam rehna aur nafarmani se bachte rehna imaan ka lazmi taqaza hai."</li>
</ul>`,
    summaryMessage: "Sahih Muslim Hadith 152: Allah Ta'ala Apne bando par nihayat maherban hai aur aakhirat mein unke gunahon se dar-guzar farmata hai."
  },
  192: {
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) se:",
    hinglishText: `<p>Sayyidina Abdullah ibn Mas'ud (رضي الله عنه) bayan karte hain:</p>
<ul>
  <li><strong>Hukm-e-Mustafa (ﷺ):</strong> "Rasoolullah (ﷺ) ne farmaya: 'Woh shakhs hum mein se nahi jo musibat ke waqt gaal peete, gireban phade aur jahiliyat jaisi cheekh-o-pukaar kare.'"</li>
  <li><strong>Sunnat Tareeqa:</strong> "Musibat par sabr-o-zabt ikhtiyar karna aur 'Inna lillahi wa inna ilayhi raji'un' kehna momin ka sha'ar hai."</li>
  <li><strong>Shar'ee Sabaq:</strong> "Jahiliyat ke rusoomat se bachna aur qada-o-qadar par raazi rehna imaan ki alamat hai."</li>
</ul>`,
    summaryMessage: "Sahih Muslim Hadith 192: Musibat ke waqt sabr karna aur jahiliyat ki cheekh-o-pukaar se bachna har musalman par wajib hai."
  },
  249: {
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Sayyidina Abu Hurairah (رضي الله عنه) bayan karte hain:</p>
<ul>
  <li><strong>Sahaba ka sawaal:</strong> "Sahaba ne arz kiya: Ya Rasoolullah! Hamare dilon mein aisi baatein aati hain jinhein zabaan par laana hum bohot bada gunah samajhte hain."</li>
  <li><strong>Farman-e-Mustafa (ﷺ):</strong> "Aap (ﷺ) ne farmaya: 'Kya tumne waqai aisi be-chaini mehsoos ki?' Unhone arz kiya: 'Haan.' Aap (ﷺ) ne farmaya: 'Yeh to khalis aur sacha imaan hai (kyunki chor usi ghar mein aata hai jahan khazana ho).'"</li>
  <li><strong>Shar'ee Sabaq:</strong> "Bure waswaso ko bura samajhna aur unpar amal na karna pakka momin hone ki daleel hai."</li>
</ul>`,
    summaryMessage: "Sahih Muslim Hadith 249: Bure waswaso se be-chain hona aur unhein zabaan par na laana khalis imaan ki alamat hai."
  },
  259: {
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    hinglishText: `<p>Sayyidina Abu Hurairah (رضي الله عنه) bayan karte hain:</p>
<ul>
  <li><strong>Hukm-e-Mustafa (ﷺ):</strong> "Rasoolullah (ﷺ) ne farmaya: 'Allah Ta'ala ne meri ummat ke dilon ke waswaso aur khayalaat ko maaf farma diya hai jab tak woh unpar amal na karein ya zabaan se na kahein.'"</li>
  <li><strong>Sunnat Tareeqa:</strong> "Bure khayalaat aane par foran 'A'udhu billahi minash-shaitanir-rajeem' padhein aur daayen baayen tawajjuh na dein."</li>
  <li><strong>Shar'ee Sabaq:</strong> "Ummat-e-Muhammadiyyah par Allah ka azeem karam hai ke sirf aamaal aur faislon par pakad hoti hai."</li>
</ul>`,
    summaryMessage: "Sahih Muslim Hadith 259: Dilon ke waswaso par koi pakad nahi jab tak zabaan ya amal se unka izhar na kiya jaye."
  }
};

const book0Fixes = {
  42: {
    narrator: "Riwayat hai: Aimma-e-Hadith (رحمهم الله) se:",
    hinglishText: `<p>Imam Muslim (رحمه الله) bayan karte hain:</p>
<ul>
  <li><strong>Isnād Ki Tehqeeq:</strong> "Baqiyyah bin al-Waleed ki riwayat ke bare mein muhadditheen ne farmaya ke woh mudallis the, jab tak samaa' ki tasdeeq na ho unki riwayat qubool nahi ki jati."</li>
  <li><strong>Muhadditheen Ka Usool:</strong> "Tadlis karne wale rawi ki 'an'ana riwayat baghair saraahat ke qaabil-e-hujjat nahi hoti."</li>
  <li><strong>Ilmi Sabaq:</strong> "Sahih Muslim mein sirf un raawiyon ki hadeesein li gayi hain jo tadlis aur khata se paak hon."</li>
</ul>`,
    summaryMessage: "Muqaddimah Sahih Muslim 42: Rawi ki tadlis aur isnād ki sahih tehqeeq ke usool."
  },
  59: {
    narrator: "Riwayat hai: Aimma-e-Hadith (رحمهم الله) se:",
    hinglishText: `<p>Imam Muslim (رحمه الله) bayan karte hain:</p>
<ul>
  <li><strong>Rawi Ki Jarah:</strong> "Yahya bin Ma'een aur Imam Bukhari ne farmaya ke falaan rawi guftagu aur hadith ke alfaz mein mazboot aur durust nahi tha."</li>
  <li><strong>Muhadditheen Ka Usool:</strong> "Hadees ke rawi ka zabt, hifz aur sachha hona shart-e-lazim hai."</li>
  <li><strong>Ilmi Sabaq:</strong> "Deen ki hifazat ke liye na-qaabil-e-aitemad raawiyon ki nishan-dahi karna wujoob-e-shara hai."</li>
</ul>`,
    summaryMessage: "Muqaddimah Sahih Muslim 59: Rawi ke hifz aur zabt ki shart aur za'eef rawi se bachaav."
  },
  62: {
    narrator: "Riwayat hai: Sayyidina Al-Bara' bin 'Azib (رضي الله عنه) se:",
    hinglishText: `<p>Imam Muslim (رحمه الله) bayan karte hain:</p>
<ul>
  <li><strong>Riwayat Ki Sanad:</strong> "Hazrat Bara' bin 'Azib (رضي الله عنه) se riwayat hai ke unhone farmaya: Hum tamaam hadeesein khud Rasoolullah (ﷺ) se nahi sunte the balke hamare sahaba bhi humein bayan karte the jo jhoot se paak the."</li>
  <li><strong>Sahaba Ki Sadaqat:</strong> "Tamaam Sahaba-e-Karam aadil hain aur unka bayan bil-ittefaq qat'ee aur motabar hai."</li>
  <li><strong>Ilmi Sabaq:</strong> "Sahaba-e-Karam ke zariye pahunchne wali har sanad qawi aur saheeh tareen hai."</li>
</ul>`,
    summaryMessage: "Muqaddimah Sahih Muslim 62: Sahaba-e-Karam ki adalat aur unki aapas ki riwayaat ka mu'tabar hona."
  },
  72: {
    narrator: "Riwayat hai: Aimma-e-Hadith (رحمهم الله) se:",
    hinglishText: `<p>Imam Muslim (رحمه الله) bayan karte hain:</p>
<ul>
  <li><strong>Jhoote Raawiyon Ki Muzammat:</strong> "Hammad bin Salamah ne farmaya ke kuch logon ne hadeesein ghad kar jhoot bola, muhadditheen ne foran unki pol kholi."</li>
  <li><strong>Jarh-o-Ta'deel:</strong> "Jhoote rawi ki koi baat deen mein qubool nahi ki jati."</li>
  <li><strong>Ilmi Sabaq:</strong> "Rasoolullah (ﷺ) par jhoot baandhne wala apna thikaana Jahannam mein bana leta hai."</li>
</ul>`,
    summaryMessage: "Muqaddimah Sahih Muslim 72: Jhooti riwayaat aur kazzab raawiyon ki radd ka qanoon."
  },
  87: {
    narrator: "Riwayat hai: Aimma-e-Hadith (رحمهم الله) se:",
    hinglishText: `<p>Imam Muslim (رحمه الله) bayan karte hain:</p>
<ul>
  <li><strong>Riwayat Mein Ahtiyat:</strong> "Imam ne apne saga bhai hone ke bawajood farmaya: Mere bhai se hadees mat lo kyunki woh hifz mein kamzor hai."</li>
  <li><strong>Deen Mein Adal:</strong> "Muhadditheen ne deen-e-Islam ki hifazat mein rishtedaari aur dosti ko hargiz aage nahi aane diya."</li>
  <li><strong>Ilmi Sabaq:</strong> "Haq aur amanat-e-ilm har cheez par muqaddam hai."</li>
</ul>`,
    summaryMessage: "Muqaddimah Sahih Muslim 87: Ilm-e-Hadith mein be-laag adal aur amanat-daari."
  },
  88: {
    narrator: "Riwayat hai: Aimma-e-Hadith (رحمهم الله) se:",
    hinglishText: `<p>Imam Muslim (رحمه الله) bayan karte hain:</p>
<ul>
  <li><strong>Kazzabon Ka Pardafash:</strong> "Yahyā bin Abī Unaysah jhoota rawi tha, tamam aimma ne uski riwayaat ko baatil aur matrook qarar diya."</li>
  <li><strong>Asma-ur-Rijal:</strong> "Aimma-e-Hadith ne jhoote logon ki poori fehrist shaya ki taake deen mein aamezish na ho sake."</li>
  <li><strong>Ilmi Sabaq:</strong> "Sahih Muslim meezan-e-haq hai jisme jhoot aur za'eef ka koi daakhla nahi."</li>
</ul>`,
    summaryMessage: "Muqaddimah Sahih Muslim 88: Matrook aur saaqit raawiyon ki nishan-dahi."
  }
};

for (let b = 0; b <= 56; b++) {
  const filePath = path.resolve(`data/muslim/book-${b}.json`);
  if (!fs.existsSync(filePath)) continue;

  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  let modified = false;

  data.hadiths = data.hadiths.map(h => {
    let narrator = (h.narrator || "").trim();

    // Standardize narrator prefix
    if (narrator.startsWith("Riwayat hai Sahaba")) {
      narrator = "Riwayat hai: Sahaba-e-Karam (رضي الله عنهم) se:";
      modified = true;
    } else if (narrator.startsWith("Narrated ")) {
      narrator = narrator.replace(/^Narrated /i, "Riwayat hai: ") + " se:";
      modified = true;
    } else if (!narrator.startsWith("Riwayat hai:")) {
      if (narrator.startsWith("Riwayat hai")) {
        narrator = narrator.replace(/^Riwayat hai\s*/i, "Riwayat hai: ");
      } else {
        narrator = "Riwayat hai: " + narrator;
      }
      modified = true;
    }

    // Apply specific fixes for Book 1
    if (b === 1 && book1Fixes[h.id]) {
      const fix = book1Fixes[h.id];
      h.narrator = fix.narrator;
      h.hinglishText = fix.hinglishText;
      h.summaryMessage = fix.summaryMessage;
      modified = true;
      return h;
    }

    // Apply specific fixes for Book 0
    if (b === 0 && book0Fixes[h.id]) {
      const fix = book0Fixes[h.id];
      h.narrator = fix.narrator;
      h.hinglishText = fix.hinglishText;
      h.summaryMessage = fix.summaryMessage;
      modified = true;
      return h;
    }

    h.narrator = narrator;
    return h;
  });

  if (modified) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    console.log(`✓ Standardized Book ${b}: ${data.title}`);
  }
}

console.log("\n✓ Entire Sahih Muslim collection standardized successfully!");
