import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

function getH(id) {
  const found = src.find(x => x.id === id);
  if (!found) throw new Error(`Hadith ${id} not found in b6_all_src`);
  return found;
}

const part3Data = {
  131: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq (رحمة الله عليه) se:",
    bullets: [
      { label: "Faris Mein Beemari", text: "Main sarzameen-e-Faris (Iran) mein beemar ho gaya to maine baith kar namaz padhi. Phir maine Madinah aakar Sayyidatuna Aisha (رضي الله عنها) se daryaft kiya." },
      { label: "Aisha (رضي الله عنها) Ka Bayan", text: "Unhone farmaya: 'Rasoolullah (ﷺ) raat ko lambi namaz khade hokar bhi padhte the aur lambi namaz baith kar bhi padhte the. Jab khade hokar tilawat farmate to ruku khade hokar karte, aur jab baith kar tilawat farmate to ruku bhi baith kar hi farmate the.'" }
    ],
    summaryMessage: "Uzr ya beemari ke waqt baith kar namaz padhna shariat mein jaiz hai, aur nafl namaz bila uzr bhi baith kar padhi ja sakti hai.",
    summaryMessageEnglish: "Praying seated due to illness is fully permissible, and offering voluntary prayers seated is valid even without physical incapacitation."
  },
  132: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq al-Uqaili (رحمة الله عليه) se doosri sanad se:",
    bullets: [
      { label: "Tahajjud Mein Baithne Ka Bayan", text: "Maine Sayyidatuna Aisha se Rasoolullah (ﷺ) ki raat ki namaz ke bare mein poocha to unhone farmaya ke Aap khade hokar aur baith kar dono tarah ada farmate the." }
    ],
    summaryMessage: "Tahajjud ki namaz mein thakawat ke waqt baith kar tilawat karna sunnat-e-nabawi se sabit hai.",
    summaryMessageEnglish: "Transitioning to a seated posture during prolonged nocturnal recitation is well attested in the prophetic tradition."
  },
  133: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq se teesri sanad se:",
    bullets: [
      { label: "Ruku Ka Qiyam Se Mutabaqat", text: "Sayyidatuna Aisha (رضي الله عنها) ne wazeh farmaya ke Huzoor (ﷺ) jaisa qiyam farmate waisa hi ruku farmate the; baithne ki halat mein baith kar ruku karte the." }
    ],
    summaryMessage: "Namaz ki har kaifiyat mein nizam aur husn-e-tarteeb ka lihaaz rakhna chahiye.",
    summaryMessageEnglish: "Maintaining structural alignment between recitation posture and subsequent bowing preserves internal liturgical elegance."
  },
  134: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Umar-e-Mubarak Ka Aakhri Daur", text: "Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko raat ki namaz mein baith kar tilawat karte nahi dekha yahan tak ke Aapki umar-e-sharif dhal gayi; phir Aap baith kar tilawat farmate, aur jab tees (30) ya chalees (40) aayatein baqi rehtein to khade ho jate, unhe khade hokar padhte aur phir ruku farmate the.'" }
    ],
    summaryMessage: "Umar ke aakhri hisse mein jism ki kamzori ke bawajood Nabi Kareem (ﷺ) ne shab-bedari aur lambi qira'at ka silsila barkaraar rakha.",
    summaryMessageEnglish: "Even in advanced age and declining stamina, the Prophet (ﷺ) preserved his night vigil through thoughtful postural accommodations."
  },
  135: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Baith Kar Tilawat Aur Qiyam", text: "Unhone farmaya: 'Nabi Kareem (ﷺ) baith kar namaz padhte the aur baith kar hi tilawat farmate; jab tilawat mein se tees ya chalees aayaton ke barabar hissa reh jata to khade hote, use khade hokar padhte, phir ruku aur sajda farmate. Doosri rakat mein bhi isi tarah ada farmate the.'" }
    ],
    summaryMessage: "Rakat ke shuru hisse ko baith kar aur aakhri hisse ko khade hokar ada karna bilkul jaiz aur masnoon tareeqa hai.",
    summaryMessageEnglish: "Commencing a unit seated and rising to conclude the recitation standing before bowing is an established prophetic option."
  },
  136: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se teesri sanad se:",
    bullets: [
      { label: "Tahajjud Ka Tareeqa", text: "Unhone farmaya ke Huzoor (ﷺ) baith kar tilawat karte, phir jab ruku ka irada hota to khade hokar 30-40 aayatein padhte aur phir ruku farmate the." }
    ],
    summaryMessage: "Ibadat mein mushaqqat ko door karne ke liye shariat ke diye hue ikhtiyarat par amal karna pasandida hai.",
    summaryMessageEnglish: "Utilizing legitimate juridical easements to sustain prolonged devotional concentration embodies practical wisdom."
  },
  137: {
    hinglishNarrator: "Riwayat hai: Sayyidina Alqama bin Waqqas (رحمة الله عليه) se:",
    bullets: [
      { label: "Baith Kar Do Rakat Ka Sawal", text: "Maine Sayyidatuna Aisha se poocha ke Rasoolullah (ﷺ) baith kar do rakat kis tarah padhte the? Unhone farmaya ke Aap baith kar tilawat farmate, phir ruku ke waqt thoda qiyam farmate the." }
    ],
    summaryMessage: "Sahaba aur Tabieen ibadat ki juzzwi tafseelaat ko bhi nihayat ehtimam se sikhate aur yaad rakhte the.",
    summaryMessageEnglish: "The early community meticulously examined every minute nuance of the Prophet's prayer postures to preserve precise models."
  },
  138: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq (رحمة الله عليه) se:",
    bullets: [
      { label: "Logon Ka Bojh", text: "Maine Sayyidatuna Aisha se poocha: 'Kya Rasoolullah (ﷺ) baith kar nafl padhte the?' Unhone farmaya: 'Haan! Jab logon ne (apne masail aur fikron se) Aapko boodha aur kamzor kar diya tha.'" }
    ],
    summaryMessage: "Ummat ki gham-khwari aur deen ki azeem zimmedariyon ne Rasoolullah (ﷺ) ke mubarak jism par azeem asar daala tha.",
    summaryMessageEnglish: "The immense burdens of pastoral care and communal leadership physically weighed upon the Prophet's blessed body in later years."
  },
  139: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Shaqiq se doosri sanad se:",
    bullets: [
      { label: "Misl Bayan", text: "Is sanad mein bhi Sayyidatuna Aisha ka wahi irshad naqal hua hai ke umar-e-mubarak ke aakhri daur mein Aap baith kar nafl ada farmate the." }
    ],
    summaryMessage: "Budhape aur kamzori mein bhi ibadat se dil nahi chhurana chahiye balke hasb-e-isteta'at amal jaari rakhna chahiye.",
    summaryMessageEnglish: "Physical decline must never diminish devotional fervor; worship should persist vigorously within one's actual physical capacity."
  },
  140: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Wisaal Tak Ka Ma'mool", text: "Unhone bayan kiya ke Rasoolullah (ﷺ) ka wisaal isi haalat par hua ke Aap apni aksar (nafl) namazein baith kar ada farmate the." }
    ],
    summaryMessage: "Zindagi ki aakhri saans tak ibadat-e-ilahi se rabta qayam rakhna mard-e-momin ka asal tareeq hai.",
    summaryMessageEnglish: "Enduring devotion until the final breath of earthly life reflects the apex of spiritual commitment and sincere servitude."
  },
  141: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Jism-e-Athar Ka Bojh", text: "Jab Nabi Kareem (ﷺ) ka jism-e-mubarak bhari ho gaya aur kamzori aane lagi to Aap aksar nafl namazein baith kar ada farmate the." }
    ],
    summaryMessage: "Jism ke taqazon ka lihaaz rakhna khud shariat ka hissa hai; nafs par be-ja bojh daalna mamnoo' hai.",
    summaryMessageEnglish: "Honoring physical limitations adheres to divine legislation; imposing reckless physical strain upon oneself is spiritually discouraged."
  },
  142: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Hafsa (رضي الله عنها) se:",
    bullets: [
      { label: "Wisaal Se Ek Saal Pehle Ka Ma'mool", text: "Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko nafl namaz baith kar padhte kabhi nahi dekha yahan tak ke Aapke wisaal se ek saal pehle; Aap baith kar namaz padhte aur surah ko itni thehar thehar kar (tartil se) tilawat farmate ke woh apni asal lambai se bhi zyada lambi maloom hoti thi.'" }
    ],
    summaryMessage: "Tilawat-e-Quran mein tezi ke bajaye tartil, tajweed aur ghaur-o-fikr ke sath thehar thehar kar padhna sunnat-e-aala hai.",
    summaryMessageEnglish: "Measured, deliberate recitation (Tartil) with reflective cadence embodies the highest aesthetic and spiritual excellence in prayer."
  },
  143: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Hafsa (رضي الله عنها) se Zuhri ke zariye:",
    bullets: [
      { label: "Ek Ya Do Saal", text: "Zuhri ne bayan kiya ke unhone ek saal ya do saal qabl-e-wisaal ka zikr farmaya." }
    ],
    summaryMessage: "Riwayat ki hifazat aur alfaz ki sehat mein sahaba o muhaddiseen ki azeem ehtiyat zahir hoti hai.",
    summaryMessageEnglish: "Meticulous scholarly preservation of alternate chronological wordings confirms the supreme precision of Hadith literature."
  },
  144: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Samurah (رضي الله عنه) se:",
    bullets: [
      { label: "Aakhri Ayyam Mein Baith Kar Padhna", text: "Unhone bayan kiya ke Rasoolullah (ﷺ) ne apne wisaal se pehle nafl namaz baith kar ada farmai." }
    ],
    summaryMessage: "Sahaba-e-kiram nabi-e-paak ke aakhri daur ke har amal ko deen ki rukhsaat samajh kar mehfooz farmate the.",
    summaryMessageEnglish: "The Companions observed the Prophet's concluding actions closely, discerning perpetual dispensations for posterity."
  },
  145: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Amr (رضي الله عنهما) se:",
    bullets: [
      { label: "Baith Kar Padhne Wale Ka Ajar", text: "Mujhe khabar mili ke Rasoolullah (ﷺ) ne farmaya: 'Baith kar namaz padhne wale ka ajar khade hokar padhne wale se aadha (half) hota hai.' Phir main Aapki khidmat mein hazir hua to dekha ke Aap khud baith kar namaz padh rahe the!" },
      { label: "Nabi (ﷺ) Ka Khas Martaba", text: "Maine Aapke sar-e-mubarak par dast-e-adab rakha to Aapne farmaya: 'Kya baat hai, Abdullah?' Maine arz kiya: 'Mujhe bataya gaya ke Aapne farmaya baithne wale ka ajar aadha hai, jabke Aap khud baith kar padh rahe hain!' Huzoor (ﷺ) ne farmaya: 'Haan! Lekin main tumhare jaisa nahi hoon (mere liye poora ajar hai)!'" }
    ],
    summaryMessage: "Aam logon ke liye bila uzr baith kar nafl padhne par aadha ajar hai, jabke Nabi Kareem (ﷺ) ke khas martabe ke ba'is Aapko kamil ajar milta hai.",
    summaryMessageEnglish: "While ordinary believers praying voluntary units seated without excuse receive half reward, the Prophet (ﷺ) exclusively enjoys complete recompense."
  },
  146: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Amr se Abu Yahya al-A'raj ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi wahi bayan marwi hai ke Nabi (ﷺ) ne farmaya ke baith kar padhne ka ajar aadha hai magar Aapka muamla aam logon jaisa nahi." }
    ],
    summaryMessage: "Khusoosiyat-e-Nabawi ka ahtraam imaan ka laazmi juzz hai; Aapki azeem zaat tamam bani nau-e-insaan se bartar hai.",
    summaryMessageEnglish: "Recognizing prophetic uniqueness is an essential tenet of theology; divine gifts reserved for the Prophet (ﷺ) exceed ordinary bounds."
  },
  147: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Gyarah (11) Rakat Tahajjud", text: "Rasoolullah (ﷺ) raat ko gyarah rakat namaz ada farmate the; aakhir mein ek rakat ke sath witr padhte the. Jab namaz se farigh hote to dayein karwat par let jate yahan tak ke mu'adhdhin aakar azaan ki ittela deta, phir khade hokar do halki rakat (fajr ki sunnatein) padhte the." }
    ],
    summaryMessage: "Tahajjud ki aksar aur mashhoor tadad 11 rakat (8 nafl aur 3 witr ya 10 aur 1 witr) hai, aur salam ke baad dayein pehlu par aaram karna masnoon hai.",
    summaryMessageEnglish: "The Prophet's primary nocturnal vigil numbered eleven rak'ahs, traditionally concluded with Witr and a brief rest upon his right flank."
  },
  148: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Isha Se Subah Tak Ka Ma'mool", text: "Rasoolullah (ﷺ) Isha ki namaz (jise log Atamah kehte the) se lekar Fajr tulu hone tak 11 rakat ada farmate the; har do rakat par salam pherte the aur ek rakat ke sath witr banate the." },
      { label: "Lamba Sajda", text: "'Aapka ek sajda itna lamba hota tha ke sar uthane se pehle koi shakhs 50 aayatein padh sakta tha. Phir subah ki azaan ke baad do halki rakat padhte aur dayein karwat par let jate the.'" }
    ],
    summaryMessage: "Tahajjud mein do do rakat par salam pherna, tawil khushoo-bhara sajda karna aur dayein karwat par aaram karna sunnat-e-nabawi ka husn hai.",
    summaryMessageEnglish: "Saluting every two rak'ahs, prolonging prostrations to the length of reciting fifty verses, and reposing on the right flank represent exemplary devotions."
  },
  149: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Terah (13) Rakat Tahajjud", text: "Rasoolullah (ﷺ) raat ko terah rakat namaz ada farmate the; jin mein se panch (5) rakat witr hoti theen, aur Aap unke aakhir ke siwa darmiyan mein kahi nahi baithte the (ek salam se 5 padhte the)." }
    ],
    summaryMessage: "Witr ko paanch rakat padhna aur darmiyan mein baghair qaidah ke aakhri rakat mein baith kar salam pherna bhi jaiz aur masnoon hai.",
    summaryMessageEnglish: "Performing five consecutive units of Witr without sitting for Tashahhud except in the final unit is an authentic prophetic method."
  },
  150: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se Hisham ke zariye:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi 13 rakat aur 5 rakat witr ka zikr riwayat hua hai." }
    ],
    summaryMessage: "Raat ki ibadat mein raka'at ki tadaad mein tanawwu momin ke liye aasani aur roohani shadaabi ka sabab hai.",
    summaryMessageEnglish: "Legitimate variance in unit counts during the night vigil accommodates the believer's energy and spiritual capacity."
  },
  151: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se teesri sanad se:",
    bullets: [
      { label: "Fajr Ki Do Sunnaton ਸਮੇਤ 13 Rakat", text: "Nabi Kareem (ﷺ) raat ko 13 rakat padhte the jinme subah ki do halki rakat (fajr ki sunnatein) bhi shamil theen." }
    ],
    summaryMessage: "Baaz rawiyon ne raat ki kul 11 rakaton ke sath subah ki 2 sunnaton ko mila kar 13 rakat shumar kiya hai.",
    summaryMessageEnglish: "Certain narrators aggregated the eleven night units with the two dawn Sunnahs to account for the thirteen-rak'ah total."
  },
  152: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Salama bin Abdur Rahman (رحمة الله عليه) se:",
    bullets: [
      { label: "Ramadan Mein Qiyam Ka Sawal", text: "Maine Ummul Momineen Sayyidatuna Aisha se poocha: 'Rasoolullah (ﷺ) ki Ramadan mein namaz kaisi hoti thi?' Unhone farmaya: 'Rasoolullah (ﷺ) na to Ramadan mein aur na hi ghair-Ramadan mein gyarah (11) rakat se zyada padhte the.'" },
      { label: "Husn O Toul Ka Bayan", text: "'Aap char (4) rakat padhte the, unke husn aur unki lambai ke bare mein na poocho! Phir char rakat padhte, unke husn aur lambai ke bare mein na poocho! Phir teen (3) rakat witr padhte the.'" },
      { label: "Dil Ka Jagna", text: "Maine arz kiya: 'Ya Rasoolallah! Kya Aap witr se pehle so jate hain?' Aapne farmaya: 'Meri aankhein soti hain lekin mera dil nahi sota!'" }
    ],
    summaryMessage: "Namaz ki tadaad se zyada uska husn, khushoo aur toul ahem hai; aur Anbiya-e-kiram ke quloob neend mein bhi zikr-e-ilahi se aagah rehte hain.",
    summaryMessageEnglish: "Exquisite devotional quality and serene contemplation transcend mere unit counts; prophets' hearts remain awake in constant communion even during physical sleep."
  },
  153: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Salama se doosri sanad se:",
    bullets: [
      { label: "13 Rakat Ka Tafseeli Bayan", text: "Sayyidatuna Aisha ne farmaya ke Huzoor (ﷺ) 13 rakat padhte the: 8 rakat tahajjud, phir witr, aur phir baith kar do rakat nafl ada farmate the." }
    ],
    summaryMessage: "Witr ke baad baith kar do rakat padhna nabi ki sunnat se sabit hai jisme azeem roohani raaz posheedah hain.",
    summaryMessageEnglish: "Offering two light voluntary units seated following Witr prayer is an attested practice holding distinct spiritual significance."
  },
  154: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Salama se teesri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad se bhi Nabi Kareem (ﷺ) ke shabana ma'moolat ka wahi zikr marwi hua hai." }
    ],
    summaryMessage: "Sahaba aur Tabieen ne Rasoolullah (ﷺ) ke shab-o-roz ko aisi sanadon se naqal kiya ke deen ka har pehlu roshan ho gaya.",
    summaryMessageEnglish: "Rigorous transmission chains preserved the most private nocturnal devotions of the Prophet (ﷺ) for the perpetual guidance of the Ummah."
  },
  155: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Salama se chauthi sanad se:",
    bullets: [
      { label: "Ummi Aisha Se Khitab", text: "Maine arz kiya: 'Ae meri maa! Mujhe Rasoolullah (ﷺ) ki namaz ki khabar dein.' Unhone farmaya ke Aapki namaz 11 rakat par mushtamil hoti thi." }
    ],
    summaryMessage: "Ummahat-ul-Momineen Sahaba ke liye roohani maaen theen jinse deen ke gharelu aur khalwat ke masail seekhe jate the.",
    summaryMessageEnglish: "The Mothers of the Believers served as affectionate maternal educators, illuminating the domestic and intimate devotional practices of Islam."
  },
  156: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Dus Rakat Aur Witr", text: "Unhone farmaya: 'Rasoolullah (ﷺ) raat ko dus (10) rakat padhte, phir ek rakat ke sath witr banate, aur phir subah ki do rakat (fajr sunnat) ada farmate; pas yeh kul 13 rakat banteen.'" }
    ],
    summaryMessage: "Witr ko ek rakat ke sath aakhri hisse mein jodh kar taaq (odd) banana sunnat-e-wazeh hai.",
    summaryMessageEnglish: "Concluding the evening vigil with a solitary odd unit to seal the paired devotions is an explicitly defined Sunnah."
  },
  157: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Shuru Raat Mein Sona Aur Aakhir Mein Uthna", text: "Unhone farmaya: 'Rasoolullah (ﷺ) raat ke ibtedai hisse mein aaram farmate the, aur raat ke aakhri hisse mein qiyam ke liye bedar hote the; agar haajat hoti to apni ahl-e-khana ke pas tashreef le jate, phir wisaal ke mutabiq ghusl farmate ya wudu karke ibadat mein mashghool ho jate the.'" }
    ],
    summaryMessage: "Raat ke ibtedai hisse mein sona aur aakhri hisse mein tahajjud ke liye uthna anbiya ka behtareen aur sehat-mand tareeqa hai.",
    summaryMessageEnglish: "Resting during early night hours and rising during the final third reflects the optimal prophetic balance between bodily renewal and vigil."
  },
  158: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Raat Ka Aakhri Amal Witr", text: "Unhone bayan kiya ke Rasoolullah (ﷺ) raat ko namaz padhte the aur Aapki raat ki aakhri namaz hamesha witr hoti thi." }
    ],
    summaryMessage: "Raat ki tamam nafl namazon ka ikhtitam witr par karna mustahab aur masnoon tareeqa hai.",
    summaryMessageEnglish: "Capping all voluntary nocturnal worship by placing Witr as the ultimate prayer is an established prophetic mandate."
  },
  159: {
    hinglishNarrator: "Riwayat hai: Sayyidina Masruq (رحمة الله عليه) se:",
    bullets: [
      { label: "Mehboob Amal", text: "Maine Sayyidatuna Aisha se poocha: 'Rasoolullah (ﷺ) ko kaun sa amal sabse zyada pasand tha?' Unhone farmaya: 'Woh amal jis par hamesha mudawamat (isteqamat) ki jaye.' Maine poocha: 'Aap raat ko kab bedar hote the?' Farmaya: 'Jab murgh ki aawaz sunte the.'" }
    ],
    summaryMessage: "Allah ke nazdeek sabse mehboob amal woh hai jo hamesha kiya jaye khwah miqdar mein thoda hi kyun na ho.",
    summaryMessageEnglish: "The deeds most beloved to Allah are those sustained consistently over time, even if modest in quantitative measure."
  },
  160: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Subah Ka Aalam", text: "Unhone farmaya ke subah ka ibtedai waqt Rasoolullah (ﷺ) ko hamesha mere ghar mein aaram farmate ya zikr karte hi pata tha." }
    ],
    summaryMessage: "Nabi Kareem (ﷺ) ka mubarak basera aur shab-bedari Sayyidatuna Aisha ke hujjra-e-muqaddasa mein azeem barkaton ka markaz thi.",
    summaryMessageEnglish: "The sanctity of Aisha's domestic residence was blessed by the quiet nightly devotions and intimate prophetic presence."
  },
  161: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Fajr Ki Sunnaton Ke Baad Guftagu Ya Letna", text: "Jab Rasoolullah (ﷺ) subah ki do rakat sunnat ada farma chukte, to agar main jaag rahi hoti to mujh se guftagu farmate, warna farz jamat khadi hone tak dayein karwat par aaram farmate the." }
    ],
    summaryMessage: "Nabi (ﷺ) ka apni ahiliya ke sath husn-e-muasharat aur naram-mizaji: subah ki sunnat ke baad unka haal poochna aur baat-cheet karna masnoon adab hai.",
    summaryMessageEnglish: "Prophetic tenderness shone through engaging in gentle morning conversation with his spouse after Fajr Sunnahs, or resting peacefully until prayer."
  },
  162: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Misl Riwayat", text: "Is sanad mein bhi wahi bayan hai ke Fajr ki sunnat ke baad guftagu farmate ya dayein pehlu par lette the." }
    ],
    summaryMessage: "Gharwalon ke huqooq aur deen ki ibadat mein azeem tawazun qayam rakhna sunnat-e-nabawi ka ahem sabaq hai.",
    summaryMessageEnglish: "Harmonizing marital compassion with strict devotion provides an enduring model for every balanced Muslim household."
  },
  163: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Ahl-e-Khana Ko Witr Ke Liye Bedar Karna", text: "Rasoolullah (ﷺ) raat ko namaz padhte the aur jab witr ada karne lagte to farmate: 'Utho, ae Aisha! Aur witr ada kar lo.'" }
    ],
    summaryMessage: "Shohar par lazim hai ke woh apni biwi aur ahl-e-khana ko bhi raat ki ibadat aur witr ke liye muhabbat se bedar kare.",
    summaryMessageEnglish: "A righteous spouse lovingly awakens family members to partake in nocturnal communion and safeguard their Witr prayer."
  },
  164: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Samne Leti Hui Biwi Aur Namaz", text: "Rasoolullah (ﷺ) raat ko namaz padhte jabke main Aapke samne bistar par leti hoti thi; jab witr baqi rehta to Aap mujhe bedar farmate aur main witr padhti thi." }
    ],
    summaryMessage: "Bistar par biwi ke samne lete hone ki halat mein nafl namaz padhna jaiz hai, aur yeh namaz ke batil hone ka sabab nahi.",
    summaryMessageEnglish: "Praying voluntary night units while one's spouse rests in front across the bed is completely valid and permissible."
  },
  165: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Witr Ka Waqt Sahar Tak", text: "Rasoolullah (ﷺ) ne raat ke har hisse mein witr padha: raat ke shuru mein bhi, darmiyan mein bhi, aur aakhir mein bhi; aur aakhri daur mein Aapka witr hamesha sahar (subah sadiq se pehle) par pohach kar mukammal hota tha." }
    ],
    summaryMessage: "Witr ka waqt Isha ke baad se fajar tak hai, lekin aakhri hissa (sahar ka waqt) sabse afzal waqt hai.",
    summaryMessageEnglish: "The span for Witr extends from Isha until true dawn, with the final pre-dawn moments (Sahar) holding paramount virtue."
  },
  166: {
    hinglishNarrator: "Riwayat hai: Sayyidina Masruq se Sayyidatuna Aisha ke hawale se:",
    bullets: [
      { label: "Mukhtalif Auqaat Mein Witr", text: "Unhone farmaya ke Huzoor (ﷺ) ne awwal, awsat aur aakhir har waqt witr padha, phir aakhri umar mein sahar ke waqt par mustaqil qayam raha." }
    ],
    summaryMessage: "Sahar ka waqt istighfar aur duaon ki qabooliyat ka azeem tareen lamha hai.",
    summaryMessageEnglish: "The pre-dawn hour represents the golden moment for accepted repentance, quiet petition, and profound spiritual elevation."
  },
  167: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se teesri sanad se:",
    bullets: [
      { label: "Misl Bayan", text: "Unhone wahi bayan kiya ke Rasoolullah (ﷺ) ka witr aakhir mein sahar ke waqt par muntahi hota tha." }
    ],
    summaryMessage: "Sahar ke waqt ka qiyam azeem nemat hai jise quran mein mominon ki khas sifat qarar diya gaya hai.",
    summaryMessageEnglish: "Nightly devotions at the threshold of dawn reflect the signature virtue praised by the Quran in devoted servants."
  },
  168: {
    hinglishNarrator: "Riwayat hai: Sayyidina Sa'd bin Hisham bin Aamir (رحمة الله عليه) se:",
    bullets: [
      { label: "Jihad Aur Tark-e-Dunya Ka Irada", text: "Unhone apni biwi ko talaq de kar jaidad bechne aur jihad ke liye nikalne ka faisla kiya. Sayyidina Ibn Abbas ne unhe dunya chhodne (rahbaniyat) se roka aur farmaya ke Sayyidatuna Aisha se Rasoolullah (ﷺ) ke ma'moolat seekho." },
      { label: "Nabi (ﷺ) Ka Akhlaq", text: "Maine Sayyidatuna Aisha se poocha: 'Nabi (ﷺ) ka akhlaq kaisa tha?' Unhone farmaya: 'Kya tum Quran nahi padhte? Rasoolullah (ﷺ) ka akhlaq poora ka poora Quran hi tha!'" },
      { label: "Tahajjud Aur Witr Ki Tafseel", text: "'Aap Surah Muzzammil ke mutabiq raat ko qiyam farmate; 9 rakat padhte, 8ween ke baad tashahhud mein baithte, phir uth kar 9ween padhte aur salam pherte, phir baith kar do rakat padhte. Jab umar zyada hui to 7 rakat witr aur do rakat baith kar padhte the.'" }
    ],
    summaryMessage: "Rasoolullah (ﷺ) ki zaat Quran-e-Kareem ki amli tasweer thi; deen mein rahbaniyat nahi balke sunnat ke mutabiq shariyat par amal karna asal maqsood hai.",
    summaryMessageEnglish: "The Prophet's living character was the embodiment of the Quran; true righteousness rejects monastic isolation in favor of balanced Sunnah."
  },
  169: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zurara bin Aufa (رحمة الله عليه) se:",
    bullets: [
      { label: "Sa'd bin Hisham Ka Waqia", text: "Unhone Sa'd bin Hisham ke Sayyidatuna Aisha se sawal aur nabi ke akhlaq o tahajjud ke bare mein wahi mufassal riwayat bayan farmai." }
    ],
    summaryMessage: "Sunnat-e-nabawi ka ilm azeem roohani beemariyon aur intaha-pasandi ka behtareen ilaaj hai.",
    summaryMessageEnglish: "Immersion in prophetic wisdom acts as the ultimate antidote against religious extremism and misguided monasticism."
  },
  170: {
    hinglishNarrator: "Riwayat hai: Sayyidina Sa'd bin Hisham se doosri sanad se:",
    bullets: [
      { label: "Ibn Abbas (رضي الله عنهما) Ki Rehnumai", text: "Ibn Abbas ne unhe Aisha (رضي الله عنها) ke pas bheja aur unhone Nabi (ﷺ) ke akhlaq-e-hasana aur 9 rakat qiyam ka bayan farmaya." }
    ],
    summaryMessage: "Bade ahl-e-ilm ka masail mein mustanad ahl-e-ilm ki taraf rehnumai karna unki tawazo aur ikhlas ki daleel hai.",
    summaryMessageEnglish: "Accomplished scholars humbly directing inquirers to even more authoritative witnesses exemplifies professional integrity."
  },
  171: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zurara bin Aufa se teesri sanad se:",
    bullets: [
      { label: "Misl Hadith", text: "Is sanad mein bhi Sa'd bin Hisham ka padosi hone aur unke Sayyidatuna Aisha se daryaft karne ka mukammal waqia riwayat kiya gaya hai." }
    ],
    summaryMessage: "Quran ko apni amli zindagi mein dhalna hi asal ittiba-e-rasool hai.",
    summaryMessageEnglish: "Translating Quranic virtues into living reality represents the authentic essence of following the Messenger (ﷺ)."
  },
  172: {
    hinglishNarrator: "Riwayat hai: Ummul Momineen Sayyidatuna Aisha (رضي الله عنها) se:",
    bullets: [
      { label: "Beemari Ya Neend Ki Qaza", text: "Rasoolullah (ﷺ) jab dard, takleef ya kisi aur uzr ki wajah se raat ka qiyam (tahajjud) na kar paate, to din ke waqt baara (12) rakat ada farmate the." }
    ],
    summaryMessage: "Tahajjud ka ma'mool agar choot jaye to din mein Zohar se pehle 12 rakat padh kar uski qaza kar lena sunnat-e-nabawi hai.",
    summaryMessageEnglish: "If illness or slumber causes one to miss the nightly vigil, compensating with twelve rak'ahs during daytime preserves the blessing."
  },
  173: {
    hinglishNarrator: "Riwayat hai: Sayyidatuna Aisha (رضي الله عنها) se doosri sanad se:",
    bullets: [
      { label: "Amal Par Dawam", text: "Nabi Kareem (ﷺ) jab koi nek amal shuru farmate to use hamesha barqarar rakhte; agar raat ko neend ya maraz ghalib aa jata to din mein 12 rakat ada farmate the." }
    ],
    summaryMessage: "Nek a'maal mein isteqamat ikhtiyar karna chahiye; choot jane par unhe poora karna nabi ka azeem ma'mool tha.",
    summaryMessageEnglish: "Perseverance in righteous deeds is deeply praiseworthy; making up for accidentally omitted devotions sustains spiritual momentum."
  },
  174: {
    hinglishNarrator: "Riwayat hai: Ameerul Momineen Sayyidina Umar bin al-Khattab (رضي الله عنه) se:",
    bullets: [
      { label: "Hizb (Wazifa) Ki Qaza Ka Ajar", text: "Rasoolullah (ﷺ) ne farmaya: 'Jo shakhs apne raat ke wazife (hizb/tilawat ya namaz) ko padhe baghair so gaya, phir usne Fajr aur Zohar ke darmiyan use ada kar liya, to uske liye aise hi likh diya jata hai jaise usne use raat hi ko ada kiya ho!'" }
    ],
    summaryMessage: "Raat ka choota hua hizb agar subah se zohar ke darmiyan padh liya jaye to Allah Ta'ala raat ke qiyam ka poora ajar ata farmata hai.",
    summaryMessageEnglish: "Whoever sleeps past their customary night recitation and completes it between dawn and noon receives the full reward as if read at night."
  },
  175: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zaid bin Arqam (رضي الله عنه) se:",
    bullets: [
      { label: "Chasht Ka Afzal Waqt", text: "Unhone kuch logon ko chasht ke ibtedai waqt mein namaz padhte dekha to farmaya: 'Yeh log khoob jante hain ke is waqt ke alawah doosre waqt mein namaz padhna zyada afzal hai; kyunke Rasoolullah (ﷺ) ne farmaya: {صَلاَةُ الأَوَّابِينَ حِينَ تَرْمَضُ الْفِصَالُ} (Awwabeen yaani tauba karne walon ki namaz us waqt hoti hai jab oont ke bachhon ke paon dhoop se jalne lagte hain).'" }
    ],
    summaryMessage: "Salat-ud-Duha (Salat al-Awwabin) ka sabse behtareen waqt dhoop tez hone ke waqt (zawal se pehle chasht ke aakhri hisse) mein hai.",
    summaryMessageEnglish: "The superior time for the Forenoon Prayer of the Penitent (Salat al-Awwabin) occurs late morning when the sun's intense heat warms the sands."
  },
  176: {
    hinglishNarrator: "Riwayat hai: Sayyidina Zaid bin Arqam (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Ahle Quba Par Guzar", text: "Rasoolullah (ﷺ) Quba ke logon ke pas tashreef le gaye jabke woh Chasht ki namaz padh rahe the. Aapne farmaya: 'Salat al-Awwabin us waqt hoti hai jab oont ke bachhon ke khur garam reyt se tapne lagte hain.'" }
    ],
    summaryMessage: "Ghaflat ke auqaat mein jab dunya apne karobar mein mashghool ho, us waqt Allah ki taraf ruju karna azeem fazilat rakhta hai.",
    summaryMessageEnglish: "Turning toward Allah when the worldly marketplace reaches peak bustle distinguishes the devoted penitent souls."
  },
  177: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Raat Ki Namaz Do Do Rakat", text: "Ek shakhs ne Rasoolullah (ﷺ) se raat ki namaz ke bare mein poocha. Rasoolullah (ﷺ) ne farmaya: '{صَلاَةُ اللَّيْلِ مَثْنَى مَثْنَى} (Raat ki namaz do do rakat karke hai). Phir jab tum mein se kisi ko subah hone ka andesha ho to woh ek rakat padh le, jo uski pichli namaz ko taaq (witr) bana degi.'" }
    ],
    summaryMessage: "Tahajjud aur shabina nawafil do do rakat karke padhna sunnat hai, aur aakhir mein ek rakat padh kar witr banana chahiye.",
    summaryMessageEnglish: "Night prayers are structured in pairs of two units; when one fears dawn, a single concluding unit seals the prayer as odd (Witr)."
  },
  178: {
    hinglishNarrator: "Riwayat hai: Sayyidina Salim apne walid Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Do Do Rakat Ka Hukm", text: "Nabi Kareem (ﷺ) se raat ki namaz ke bare mein poocha gaya to Aapne farmaya ke do do rakat hai, aur subah ka darr ho to ek rakat se witr bana lo." }
    ],
    summaryMessage: "Witr ka lafzi matlab 'taaq' (odd) hai jo pichli juft (even) rakaton ko taaq bana kar din ki ibadat se alag imtiyaz deta hai.",
    summaryMessageEnglish: "The term Witr signifies the odd unit that crowns the even pairs of the nocturnal vigil before the arrival of morning."
  },
  179: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se teesri sanad se:",
    bullets: [
      { label: "Masjid Mein Sawal", text: "Ek shakhs ne khade hokar arz kiya: 'Ya Rasoolallah! Raat ki namaz kaise padhi jaye?' Aapne farmaya: 'Do do rakat, aur subah ka khauf ho to ek rakat witr.'" }
    ],
    summaryMessage: "Deen ke masail mein suwal karna ilm ka darwaza kholta hai aur ummat ke liye rehmat banta hai.",
    summaryMessageEnglish: "Courteous scholarly questioning uncovers essential legal rulings, becoming a source of widespread communal illumination."
  },
  180: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se chauthi sanad se:",
    bullets: [
      { label: "Ibn Umar Ka Mushahida", text: "Main Rasoolullah (ﷺ) aur suwal karne wale ke darmiyan khada tha jab Aapne farmaya ke raat ki namaz do do rakat hai." }
    ],
    summaryMessage: "Sahaba-e-kiram ne majlis-e-nabawi ke har manzar aur alfaaz ko amanat ke sath aage pahunchaya.",
    summaryMessageEnglish: "The Companions transmitted every visual circumstance and exact spoken word from the prophetic gatherings with absolute fidelity."
  },
  181: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar se paanchween sanad se:",
    bullets: [
      { label: "Sanad Ki Riwayat", text: "Is sanad se bhi wahi irshad naqal hua ke raat ki namaz do do rakat hai." }
    ],
    summaryMessage: "Mutaddid sanadon se ek hi mas'ale ka bayan hona uske qat'i aur yaqeeni hone ki daleel hai.",
    summaryMessageEnglish: "Multiple corroborating chains affirming identical legal instructions establish conclusive religious certainty."
  },
  182: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Subah Se Pehle Witr Ki Jaldi", text: "Rasoolullah (ﷺ) ne farmaya: '{بَادِرُوا الصُّبْحَ بِالْوِتْرِ} (Subah sadiq hone se pehle pehle jaldi se witr ada kar lo).'" }
    ],
    summaryMessage: "Subah ka waqt dakhil hone se pehle witr ada kar lena zaroori hai taake namaz qaza na ho.",
    summaryMessageEnglish: "Hasten to conclude the Witr prayer before dawn breaks, ensuring the vigil is sealed within its designated temporal sphere."
  },
  183: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Aakhri Namaz Witr", text: "Unhone farmaya: 'Jo shakhs raat ko namaz padhe woh apni aakhri namaz witr ko banaye, kyunke Rasoolullah (ﷺ) ne isi ka hukm farmaya hai.'" }
    ],
    summaryMessage: "Shariat mein nabi ka hukm itaat ke liye wajib o lazim darja rakhta hai.",
    summaryMessageEnglish: "A prophetic command obliges sincere compliance, directing believers to crown nocturnal prayers with the odd-numbered Witr."
  },
  184: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se doosri sanad se:",
    bullets: [
      { label: "Nabi (ﷺ) Ka Farman", text: "Rasoolullah (ﷺ) ne farmaya: '{اجْعَلُوا آخِرَ صَلاَتِكُمْ بِاللَّيْلِ وِتْرًا} (Apni raat ki aakhri namaz ko witr banao).'" }
    ],
    summaryMessage: "Raat ki ibadat ka husn-e-ikhtitam witr par hona chahiye.",
    summaryMessageEnglish: "Structuring the final prayer of the night as an odd-numbered unit brings harmonious liturgical closure to nocturnal devotion."
  },
  185: {
    hinglishNarrator: "Riwayat hai: Sayyidina Nafi' se Sayyidina Ibn Umar ke hawale se:",
    bullets: [
      { label: "Subah Se Pehle Witr", text: "Ibn Umar farmate the ke jo raat ko namaz padhe woh subah hone se pehle witr par khatam kare, kyunke Rasoolullah (ﷺ) isi ka hukm diya karte the." }
    ],
    summaryMessage: "Sunnat par pabandi se amal karna hi sahaba ka sabse bada imtiyaz tha.",
    summaryMessageEnglish: "Uncompromising adherence to prophetic directives was the distinguished badge of the Companions' generation."
  },
  186: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Ek Rakat Witr", text: "Rasoolullah (ﷺ) ne farmaya: '{الْوِتْرُ رَكْعَةٌ مِنْ آخِرِ اللَّيْلِ} (Witr raat ke aakhri hisse mein ek rakat hai).'" }
    ],
    summaryMessage: "Raat ke aakhir mein ek rakat padhna jaiz aur masnoon hai jo kul namaz ko taaq bana deti hai.",
    summaryMessageEnglish: "Offering a single concluding unit at the end of the night vigil fulfills the Sunnah and renders the entire sequence odd."
  },
  187: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar se doosri sanad se:",
    bullets: [
      { label: "Misl Irshad", text: "Nabi Kareem (ﷺ) ne farmaya ke witr aakhri raat ki ek rakat hai." }
    ],
    summaryMessage: "Aakhri raat ki ibadat farishton ki haziri aur barkat ka lamha hoti hai.",
    summaryMessageEnglish: "Devotions conducted in the deepest pre-dawn hours are attended by celestial witnesses and enveloped in mercy."
  },
  188: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Mijlaz (رحمة الله عليه) se:",
    bullets: [
      { label: "Ibn Abbas (رضي الله عنهما) Se Daryaft", text: "Maine Sayyidina Abdullah bin Abbas se witr ke bare mein daryaft kiya. Unhone farmaya: 'Maine Rasoolullah (ﷺ) ko farmate suna: Witr raat ke aakhri hisse ki ek rakat hai.'" }
    ],
    summaryMessage: "Sahaba-e-kiram nabi-e-paak ke qawl ko har mas'ale mein asal hujjat maante the.",
    summaryMessageEnglish: "The Companions consistently pointed to the authentic spoken testimony of the Prophet (ﷺ) as the decisive authority."
  },
  189: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:",
    bullets: [
      { label: "Masjid Mein Pukaar", text: "Ek shakhs ne masjid mein Rasoolullah (ﷺ) ko pukara aur arz kiya: 'Ya Rasoolallah! Main raat ki namaz ko taaq kaise banaon?' Aapne farmaya: 'Do do karke padhte raho, aur jab subah ka andesha ho to ek rakat padh lo jo sab ko witr bana degi.'" }
    ],
    summaryMessage: "Namaz ki adayegi mein asani aur sahulat ka lihaaz rakha gaya hai taake koi shakhs shubhe mein na rahe.",
    summaryMessageEnglish: "Simplicity and accessibility characterize prophetic instructions, empowering every believer to pray with confidence."
  },
  190: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Sirin (رحمة الله عليه) se:",
    bullets: [
      { label: "Fajr Ki Do Rakat Ka Sawal", text: "Maine Sayyidina Ibn Umar se poocha ke Fajr se pehle do sunnatein lambi padhoon? Unhone farmaya: 'Rasoolullah (ﷺ) raat ko do do rakat karke padhte the aur aakhir mein ek rakat witr ada farmate the; aur Fajr se pehle do aisi halki rakat padhte the ke goya azaan ke foran baad khade ho gaye hon.'" }
    ],
    summaryMessage: "Tahajjud mein toul (lambai) aur Fajr ki sunnaton mein takhfeef (ikhtisar) sunnat-e-nabawi ka tawazun hai.",
    summaryMessageEnglish: "Prolonging the Tahajjud prayer while keeping the Fajr Sunnah brief reflects the exquisite symmetry of prophetic practice."
  },
  191: {
    hinglishNarrator: "Riwayat hai: Sayyidina Anas bin Sirin se doosri sanad se:",
    bullets: [
      { label: "Ibn Umar Ka Qawl", text: "Unhone farmaya ke Huzoor (ﷺ) raat ki namaz ka ikhtitam witr par farmate the aur Fajr ki do sunnatein mukhtasar padhte the." }
    ],
    summaryMessage: "Ibadat ke har hisse ka apna maqam aur apna makhsoos tariqa hai jise badalna nahi chahiye.",
    summaryMessageEnglish: "Each liturgical segment possesses its designated spirit and prescribed length that must be carefully respected."
  },
  192: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abdullah bin Umar se Shu'bah ke zariye:",
    bullets: [
      { label: "Mathna Mathna", text: "Rasoolullah (ﷺ) ne farmaya: 'Raat ki namaz do do rakat hai, aur jab subah qareeb dekho to ek rakat se taaq bana lo.'" }
    ],
    summaryMessage: "Raat ki namazon mein do do rakat par salam pherna jumhoor ahl-e-ilm ke nazdeek afzal hai.",
    summaryMessageEnglish: "Pronouncing salutations every two units during nocturnal worship represents the predominant sunnah favored by scholars."
  },
  193: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:",
    bullets: [
      { label: "Subah Se Pehle Witr Padhna", text: "Rasoolullah (ﷺ) ne farmaya: '{أَوْتِرُوا قَبْلَ أَنْ تُصْبِحُوا} (Subah hone se pehle pehle witr padh lo).' Sahaba ne Aap se witr ke bare mein poocha to Aapne yahi hidayat farmai." }
    ],
    summaryMessage: "Waqt ki hifazat ibadat ki rooh hai; subah sadiq se pehle witr mukammal kar lena ta'keedi sunnat hai.",
    summaryMessageEnglish: "Vigilance over temporal limits is the soul of devotion; completing Witr prior to the dawn call is firmly enjoined."
  },
  194: {
    hinglishNarrator: "Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se doosri sanad se:",
    bullets: [
      { label: "Misl Irshad", text: "Unhone Nabi Kareem (ﷺ) se riwayat kiya ke Aapne farmaya: 'Subah hone se pehle witr ada karo.'" }
    ],
    summaryMessage: "Nabi (ﷺ) ne baarha mukhtalif sahaba ko subah se pehle witr padhne ki ta'keed farmai.",
    summaryMessageEnglish: "Repeated emphatic warnings to finalize Witr before daybreak emphasize its critical temporal boundary."
  },
  195: {
    hinglishNarrator: "Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنهما) se:",
    bullets: [
      { label: "Shuru Aur Aakhir Raat Ka Farq", text: "Rasoolullah (ﷺ) ne farmaya: 'Tum mein se jise andesha ho ke woh raat ke aakhri hisse mein bedar na ho sakega, to woh raat ke shuru hisse hi mein witr padh le. Aur jo shakhs aakhri hisse mein uthne ka azam aur shouq rakhta ho, to woh aakhri hisse mein witr padhe; kyunke raat ke aakhri hisse ki namaz mashhoodah (farishton ki haziri wali) hoti hai, aur yeh zyada afzal hai!'" }
    ],
    summaryMessage: "Kamzor aur neend ke ghalbe wale shakhs ke liye shuru raat mein witr padhna behtar hai, jabke shab-bedar ke liye aakhri raat ka witr afzal tareen hai kyunke wahan farishte gawah bante hain.",
    summaryMessageEnglish: "Whoever anticipates difficulty awakening should offer Witr before sleep, whereas the late-night Witr is superior, witnessed directly by angels."
  }
};

const curatedPart3 = [];

for (let id = 131; id <= 195; id++) {
  const h = getH(id);
  const c = part3Data[id];
  if (!c) throw new Error(`Missing curation for Hadith ${id}`);

  let hinglishHtml = `<p><strong>${c.hinglishNarrator}</strong></p><ul>`;
  for (const b of c.bullets) {
    hinglishHtml += `<li><strong>${b.label}:</strong> "${b.text}"</li>`;
  }
  hinglishHtml += `</ul>`;

  curatedPart3.push({
    id: h.id,
    chapterNum: h.chapterNum,
    globalNum: h.globalNum,
    arabicText: h.ara,
    englishText: h.eng,
    hinglishText: hinglishHtml,
    summaryMessage: c.summaryMessage,
    summaryMessageEnglish: c.summaryMessageEnglish,
    reference: { book: 6, hadith: h.id },
    inBookRef: { book: 6, hadith: h.id }
  });
}

const fileContent = `// Curated Hadiths 131 to 195 for Sahih Muslim Book 6
export const curatedPart3 = ${JSON.stringify(curatedPart3, null, 2)};
`;

fs.writeFileSync('scripts/curated-b6-part3.mjs', fileContent, 'utf8');
console.log('Successfully generated scripts/curated-b6-part3.mjs with', curatedPart3.length, 'hadiths!');
