// scripts/generate-b66-part2.mjs
// Book 66: Virtues of the Quran (Kitab Fada'il al-Quran)
// Part 2: Hadiths 46-87

import fs from 'fs';

const part2Hadiths = [
  // 46
  {
    id: 46,
    chapterId: 19,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Buland aur khush-aawaz se tilawat farmane par Allah Ta'ala ki rehmat ka bayaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Allah Ta'ala kisi cheez ko itni tawajjoh se nahi sunta jitni tawajjoh se woh kisi nabi ko us waqt sunta hai jab woh buland aawaz aur taran-num ke saath Quran Majeed ki tilawat karta hai!\"</li></ul>",
    englishText: "<p>Divine attention to a prophet reciting the Quran audibly and melodiously:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Allah does not listen to anything as attentively as He listens to a prophet reciting the Qur'an in a resonant, loud, and melodious voice!\"</li></ul>",
    summaryMessage: "Khush-aawazi aur taran-num se tilawat karna dil par gehra asar chhodta hai aur bargah-e-ilahi mein qabooliyat ka sabab banta hai.",
    summaryMessageEnglish: "Reciting the Quran with melodic resonance touches hearts deeply and attracts divine acceptance."
  },
  // 47
  {
    id: 47,
    chapterId: 20,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them):",
    urduText: "<p>Ghibtah (jaiz rashk) ke do mustahiq afrad ka zikr:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Rashk (hasad/ghibtah) sirf do shakhson par jaiz hai: Ek woh shakhs jise Allah ne Quran Majeed ka ilm diya aur woh raat ke auqaat mein uski tilawat (aur namaz) karta hai, aur doosra woh shakhs jise Allah ne maal ata kiya aur woh usey raat aur din ke auqaat mein Allah ki raah mein kharch karta hai!\"</li></ul>",
    englishText: "<p>The two praiseworthy qualities worthy of holy emulation (Ghibtah):</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"There is no envy (holy emulation) permissible except regarding two individuals: A man whom Allah has endowed with knowledge of the Quran and who recites it during the hours of the night, and a man whom Allah has granted wealth and who expends it in charity day and night!\"</li></ul>",
    summaryMessage: "Quran Majeed ka ilm aur Allah ki raah mein sakhavat dunya ki sab se qabil-e-rashk nematein hain.",
    summaryMessageEnglish: "Quranic knowledge and selfless philanthropic charity are the two supreme bounties worthy of holy emulation."
  },
  // 48
  {
    id: 48,
    chapterId: 20,
    narrator: "Hazrat Abu Huraira (رضI الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Quran ki tilawat sun kar padosi ke rashk karne ki fazeelat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Rashk sirf do afrad par jaiz hai: Ek woh shakhs jise Allah ne Quran sikhaya aur woh raat aur din ke auqaat mein uski tilawat karta hai, aur uska padosi uski tilawat sun kar kehta hai: 'Kaash! Mujhe bhi waisa hi ilm milta jaisa falaan shakhs ko mila hai taake main bhi waisa hi amal karta!' Aur doosra woh shakhs jise Allah ne daulat di aur woh usey haq ke raaste mein lutaata hai, aur koi shakhs dekh kar kahe: 'Kaash! Mujhe bhi aisi daulat milti taake main bhi isi tarah kharch karta!'\"</li></ul>",
    englishText: "<p>The neighborly emulation inspired by sincere recitation and generous spending:</p><ul><li><strong>Allah's Messenger (ﷺ) stated:</strong> \"Emulation is lawful only regarding two people: A person whom Allah has taught the Quran and who recites it through the hours of the night and day, so that his neighbor hears him and wishes: 'Would that I were granted the like of what has been given to him so that I could act as he acts!' And a person whom Allah has gifted wealth and who spends it upon righteous causes, prompting another to wish: 'Would that I were granted the like so that I could expend it likewise!'\"</li></ul>",
    summaryMessage: "Nek aamaal dekh kar un jaisi neki karne ki tamanna karna azeem sawaab aur barkat ka bais hai.",
    summaryMessageEnglish: "Wishing to emulate righteous deeds in scripture and charity earns high spiritual standing in Islam."
  },
  // 49
  {
    id: 49,
    chapterId: 21,
    narrator: "Hazrat Uthman Ghani (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Uthman bin `Affan (may Allah be pleased with him):",
    urduText: "<p>Ummat-e-Muslima ke behtareen shakhs ka nabawi meyaar:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Tum mein sab se behtar aur aala shakhs woh hai jo Quran Majeed seekhe aur doosron ko sikhaye!\"</li></ul>",
    englishText: "<p>The golden standard for the best member of the Muslim Ummah:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"The best and most noble among you are those who learn the Quran and teach it to others!\"</li></ul>",
    summaryMessage: "Quran seekhna aur sikhana insani zindagi ka sab se azeem, ba-barkat aur muqaddas shiaar hai.",
    summaryMessageEnglish: "Learning and teaching the Holy Quran constitutes the highest spiritual excellence and noble vocation in Islam."
  },
  // 50
  {
    id: 50,
    chapterId: 21,
    narrator: "Hazrat Uthman bin Affan (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Uthman bin `Affan (may Allah be pleased with him):",
    urduText: "<p>Talim-o-ta'allum-e-Quran ki afzaliyat ka doosra tareeq:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Beshak tum mein sab se afzal tareen shakhs woh hai jo Quran Majeed seekhta hai aur usey aage sikhata hai!\"</li></ul>",
    englishText: "<p>Alternative transmission reaffirming the pinnacle status of Quranic instructors and pupils:</p><ul><li><strong>The Prophet (ﷺ) affirmed:</strong> \"Verily, the most superior among you are those who learn the Quran and teach it!\"</li></ul>",
    summaryMessage: "Uloom-e-Quran ki khidmat karne wala har ustaad aur shagird Allah ke nazdeek azeem martabay ka hamil hai.",
    summaryMessageEnglish: "Every student and teacher dedicating effort to Quranic education holds an elevated station before God."
  },
  // 51
  {
    id: 51,
    chapterId: 22,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Quran Majeed ki sooraton ko Mahr (haq-e-mahr) qaraar dekar nikah karne ka waqia:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Ek aurat Nabi Kareem (ﷺ) ki khidmat mein aayi aur arz kiya ke usne apni zaat Allah aur Uske Rasool ke liye heba (pesh) kar di hai. Rasoolullah (ﷺ) ne farmaya: 'Mujhe auraton ki hajat nahi.' Tab ek Sahabi ne arz kiya: 'Ya Rasoolullah! Iska nikah mujh se farma dijiye!' Aap (ﷺ) ne pucha: 'Mahr mein dene ke liye tere paas kya hai?' Usne kaha: 'Mere paas toh kuch nahi hai!' Aap ne farmaya: 'Jaao talaash karo chahe lohe ki angoothi hi kyu na ho!' Usne dhoonda lekin kuch na mila. Aap (ﷺ) ne pucha: 'Tujhe Quran Majeed ka kitna hissa yaad hai?' Usne arz kiya: 'Mujhe falaan falaan soorat yaad hai.' Rasoolullah (ﷺ) ne farmaya: 'Maine is aurat ka nikah tere saath us Quran ke badle kar diya jo tujhe yaad hai (yaani tu ise Quran sikhayega)!'\"</li></ul>",
    englishText: "<p>Sanctioning marriage using Quranic instruction as dowry (Mahr):</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) narrated:</strong> \"A woman presented herself to Allah's Messenger (ﷺ) offering herself in marriage. The Prophet (ﷺ) remarked: 'I have no need for women at present.' A companion stood and pleaded: 'Marry her to me, O Messenger of Allah!' The Prophet asked: 'What dowry do you possess to give her?' He replied: 'Nothing.' The Prophet instructed: 'Go search, even if only an iron ring!' He searched and found nothing. The Prophet (ﷺ) then inquired: 'How much of the Quran have you memorized by heart?' He named specific Surahs. The Prophet (ﷺ) declared: 'I have given her to you in marriage for the portion of the Quran that you possess (to teach her)!'\"</li></ul>",
    summaryMessage: "Quran ka ilm itni azeem qeemati daulat hai ke usey nikah mein haq-e-mahr ki haisiyat di gayi.",
    summaryMessageEnglish: "Knowledge of the Quran is a priceless treasure capable of serving as a sacred marital endowment."
  },
  // 52
  {
    id: 52,
    chapterId: 22,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Mahr ke taur par Quran ki taleem ki tafseelat ka doosra riwayati tareeq:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Aurat ne aakar kaha: 'Ya Rasoolullah! Main apne aap ko aapke sapurd karne aayi hoon.' Nabi Kareem (ﷺ) ne usey dekha aur sar jhuka liya. Jab aurat ne dekha ke koi faisla nahi hua toh baith gayi. Ek Sahabi ne uth kar arz kiya: 'Agar aapko hajat nahi toh iska nikah mujh se farma dein!' Aap ne pucha: 'Tere paas kya hai?' Usne kaha: 'Meri yeh tehband ke siwa kuch nahi!' Nabi (ﷺ) ne farmaya: 'Agar tu tehband de dega toh khud nanga baithega; jaao kuch dhoondo!' Usne kaha kuch nahi milta. Nabi (ﷺ) ne farmaya: 'Quran ki jo sooratein tujhe hifz hain unki taleem ke badle maine iska nikah tere saath kar diya!'\"</li></ul>",
    englishText: "<p>Extended narration detailing the marriage consummated through Quranic instruction:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) reported:</strong> \"The woman stood before Allah's Messenger (ﷺ) saying: 'O Messenger of Allah, I offer myself to you.' He looked up, observed her, and bowed his head in silence. A man among the companions rose saying: 'If you have no need for her, marry her to me!' The Prophet asked: 'What have you?' He replied: 'Only my lower garment (waist-sheet).' The Prophet replied: 'If you give it, you will sit without clothing; search for something!' Finding nothing, the Prophet (ﷺ) asked what Surahs he knew by heart and proclaimed: 'I marry her to you for what you memorize of the Quran!'\"</li></ul>",
    summaryMessage: "Shariat-e-Islami mein nikah ko aasan banana aur Quran ke hifz ko azeem qadr-o-qeemat dena be-misaal rehmat hai.",
    summaryMessageEnglish: "Facilitating marriage and valuing Quranic education as dowry demonstrates divine leniency and practical wisdom."
  },
  // 53
  {
    id: 53,
    chapterId: 23,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Hafiz-e-Quran ki misal baandhe hue oont ke malik jaisi hone ka bayaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Quran Majeed yaad rakhne wale ki misal baandhe hue oont ke malik jaisi hai: Agar woh uski nigraani rakhe aur baandh kar rakhe toh usey apne qabu mein rakhta hai, aur agar usey chhod de toh woh bhaag jata hai!\"</li></ul>",
    englishText: "<p>The memorizer of the Quran likened to the keeper of tethered camels:</p><ul><li><strong>Allah's Messenger (ﷺ) said:</strong> \"The example of the person who memorizes the Quran by heart is like the owner of hobbled camels: If he tends to them attentively while tied, he keeps them under control; but if he unties and neglects them, they bolt away!\"</li></ul>",
    summaryMessage: "Hifz-e-Quran ko bar-qarar rakhne ke liye rozana mudawamat (musalsal daur) behad zaroori hai.",
    summaryMessageEnglish: "Retaining the memorized Quran requires diligent, continuous daily repetition to prevent it from slipping away."
  },
  // 54
  {
    id: 54,
    chapterId: 23,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>'Main Quran bhool gaya' kehne ki mumaana'at aur seene se Quran ke bhaag jaane ki chetawani:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Tum mein se kisi shakhs ka yeh kehna nihayat bura hai ke: 'Main falaan falaan aayat bhool gaya!' Balke haqeeqat yeh hai ke usey bhula diya gaya hai (uski ghaflat ki wajah se). Pas Quran ki tilawat musalsal dohraya karo; kyunki qasam hai us Zaat ki jis ke hath mein meri jaan hai, Quran insano ke seeno se rassi khulne wale oonton se bhi zyada tezi se nikal jata hai!\"</li></ul>",
    englishText: "<p>Admonition against saying 'I forgot' and urgency of regular Quranic review:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"It is a wretched thing for any of you to say: 'I forgot such-and-such a verse!' Rather, he has been caused to forget it (through neglect). Therefore, maintain constant recitation of the Quran, for by Him in Whose Hand is my soul, it escapes from the hearts of men faster than untethered camels bolt away!\"</li></ul>",
    summaryMessage: "Quran ko yaad karke bhula dena azeem kotahi hai; musalsal dhohrana hi iski hifazat ka zariya hai.",
    summaryMessageEnglish: "Neglecting memorized verses is heavily discouraged; frequent repetition ensures it remains rooted in the soul."
  },
  // 55
  {
    id: 55,
    chapterId: 23,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Oonton ke bhaagne se zyada tezi se Quran ke nikalne ki tasdeeq:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Maine Nabi Kareem (ﷺ) ko farmate hue suna: 'Quran seene se us oont se bhi zyada tezi se nikal jata hai jo apni rassi tod kar bhaag jaye!'\"</li></ul>",
    englishText: "<p>Corroboration regarding the rapid escape of neglected scripture:</p><ul><li><strong>`Abdullah (may Allah be pleased with him) reported:</strong> \"I heard the Prophet (ﷺ) state: 'The Quran escapes from hearts more swiftly than a camel that has slipped its tether!'\"</li></ul>",
    summaryMessage: "Quran-e-Kareem ki tilawat mein waqfa na aane dena huffaz ke liye farz-e-ain jaisi ahmiyat rakhta hai.",
    summaryMessageEnglish: "Avoiding long gaps in recitation is paramount for those who have committed the Quran to memory."
  },
  // 56
  {
    id: 56,
    chapterId: 23,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Musa (may Allah be pleased with him):",
    urduText: "<p>Quran Majeed ke saath hamesha wabasta rehne ki taakeed-e-nabawi:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Quran Majeed ki nigraani aur dhohraai karte raha karo! Qasam hai us Zaat ki jis ke qabza-e-qudrat mein meri jaan hai, yeh rassi se bandhe hue oonton ke bhaagne se bhi zyada tezi se bhaagta hai!\"</li></ul>",
    englishText: "<p>The Prophet's earnest injunction to review the Quran persistently:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Commit yourselves constantly to the Quran! For by Him in Whose Hand is my soul, it escapes faster than hobbled camels slip their ropes!\"</li></ul>",
    summaryMessage: "Rozana daur-e-Quran ki aadat hi hifz ko chattan ki tarah mazboot rakhti hai.",
    summaryMessageEnglish: "Consistent daily revision is the irreplaceable key to maintaining unshakeable Quranic retention."
  },
  // 57
  {
    id: 57,
    chapterId: 24,
    narrator: "Hazrat Abdullah bin Mughaffal (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Mughaffal (may Allah be pleased with him):",
    urduText: "<p>Fatah-e-Makkah ke din oontni par sawaar hokar Surah Al-Fath ki tilawat karna:</p><ul><li><strong>Hazrat Abdullah bin Mughaffal (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ko Fatah-e-Makkah ke roze apni oontni par sawaar haalat mein dekha ke Aap Surah Al-Fath tilawat farma rahe the aur taran-num wa tarjee' (khush-aawazi se aawaz ko dohraye hue) padh rahe the!\"</li></ul>",
    englishText: "<p>Reciting Surat Al-Fath while riding a she-camel on the Day of the Conquest of Mecca:</p><ul><li><strong>`Abdullah bin Mughaffal (may Allah be pleased with him) reported:</strong> \"I saw Allah's Messenger (ﷺ) riding his she-camel on the Day of the Conquest of Mecca reciting Surat Al-Fath with Tarji` (rhythmic vocal vibrato and melodious repetition)!\"</li></ul>",
    summaryMessage: "Sawaari par chalte hue bhi Quran Majeed ki tilawat karna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Reciting scripture while riding or traveling exemplifies the noble, continuous devotion of the Prophet (ﷺ)."
  },
  // 58
  {
    id: 58,
    chapterId: 25,
    narrator: "Hazrat Sa'eed bin Jubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Sa`id bin Jubair (may Allah be pleased with him):",
    urduText: "<p>Bachpan mein Quran seekhna aur Hazrat Ibn Abbas ka Muhkam (Mufassal) sooratein hifz karna:</p><ul><li><strong>Hazrat Sa'eed bin Jubair ne farmaya:</strong> \"Jin sooraton ko tum 'Mufassal' kehte ho wahi 'Muhkam' hain. Aur Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya: 'Jab Rasoolullah (ﷺ) ka wisaal hua toh meri umr das (10) saal thi aur maine Muhkam (Mufassal sooraton ka poora hissa) hifz kar liya tha!'\"</li></ul>",
    englishText: "<p>Youthful memorization of the Quran by Ibn Abbas:</p><ul><li><strong>Sa`id bin Jubair reported:</strong> \"Those Surahs that you call 'Al-Mufassal' are indeed the 'Muhkam'. Ibn `Abbas (may Allah be pleased with them) stated: 'Allah's Messenger (ﷺ) passed away when I was a boy of ten years, and by that age I had already memorized the entire Muhkam section!'\"</li></ul>",
    summaryMessage: "Bachon ko choti umr hi mein Quran Majeed ki taleem aur hifz se aarasta karna azeem sa'adat hai.",
    summaryMessageEnglish: "Educating young children in Quranic memorization lays an unshakeable moral and intellectual foundation."
  },
  // 59
  {
    id: 59,
    chapterId: 25,
    narrator: "Hazrat Sa'eed bin Jubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Sa`id bin Jubair (may Allah be pleased with him):",
    urduText: "<p>Muhkam se murad Mufassal sooratein hone ki wazahat:</p><ul><li><strong>Hazrat Sa'eed bin Jubair ne farmaya:</strong> \"Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya: 'Maine Rasoolullah (ﷺ) ke mubarak daur mein tamaam Muhkam sooratein hifz kar li theen.' Maine un se pucha: 'Muhkam se kya murad hai?' Unhone farmaya: 'Al-Mufassal (Surah Hujurat ya Qaaf se aakhir tak ki sooratein)!'\"</li></ul>",
    englishText: "<p>Explaining that 'Muhkam' refers to the comprehensive Mufassal chapters:</p><ul><li><strong>Sa`id bin Jubair related:</strong> \"Ibn `Abbas (may Allah be pleased with them) stated: 'I mastered all the Muhkam Surahs during the lifetime of Allah's Messenger (ﷺ).' I asked him: 'What is meant by the Muhkam?' He answered: 'The Mufassal chapters!'\"</li></ul>",
    summaryMessage: "Mufassal sooratein aqaid aur azeem roohani sabaq par mushtamil hain jinhein pehle seekhna baais-e-barkat hai.",
    summaryMessageEnglish: "The shorter Mufassal chapters contain vital creedal lessons ideal for early instruction."
  },
  // 60
  {
    id: 60,
    chapterId: 26,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    urduText: "<p>Masjid mein raat ko kisi Sahabi ki tilawat sun kar aayat yaad aane par dua-e-maghfirat:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne raat ke waqt masjid mein ek shakhs ko Quran padhte suna toh farmaya: 'Allah us par reham farmaye! Usne mujhe falaan falaan soorat ki aisi aayat yaad dila di jo mere zehn se utar gayi thi!'\"</li></ul>",
    englishText: "<p>The Prophet praying for mercy upon hearing a reciter in the mosque at night:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"The Prophet (ﷺ) heard a man reciting the Quran in the mosque at night and exclaimed: 'May Allah bestow His mercy upon him! He reminded me of such-and-such a verse from a Surah that had slipped from my immediate recollection!'\"</li></ul>",
    summaryMessage: "Bando ko Quran sun kar aayat yaad aana bashari sifat hai aur tilawat sunne wale ke liye dua karna sunnat hai.",
    summaryMessageEnglish: "Recalling verses through another's recitation is a human experience, and supplicating for the reciter is prophetic practice."
  },
  // 61
  {
    id: 61,
    chapterId: 26,
    narrator: "Hazrat Hisham bin Urwah apne walid se riwayat karte hain:",
    narratorEnglish: "Narrated Hisham from his father (may Allah be pleased with them):",
    urduText: "<p>Ummul Momineen Hazrat Aisha ki riwayat mein aayat ke saaqit hone ki wazahat:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne farmaya: 'Allah us par reham kare, usne mujhe aisi aayat yaad dila di jo main falaan soorat mein saaqit kar baitha tha (zehn se utar gayi thi).'\"</li></ul>",
    englishText: "<p>Supplementary phrasing regarding a momentarily omitted verse:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"The Prophet (ﷺ) said: 'May Allah have mercy on him, for he reminded me of a verse from such-and-such Surah that had slipped my mind.'\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ka bashari taqazay ke mutabiq aayat bhoolna deen mein sahoolat aur ummat ke liye taleem ka bais bana.",
    summaryMessageEnglish: "Momentary human lapse in recollection provided a pedagogical model for the Ummah without compromising revelation."
  },
  // 62
  {
    id: 62,
    chapterId: 26,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated Aisha (may Allah be pleased with her):",
    urduText: "<p>Nabi Kareem (ﷺ) ka Tahajjud ke waqt qari ki tilawat sun kar dua dena:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rasoolullah (ﷺ) raat ko namaz-e-tahajjud padh rahe the ke pados mein masjid mein tilawat karne wale ki aawaz suni toh farmaya: 'Allah Ta'ala is par reham farmaye, usne mujhe aisi aayat yaad dila di jo falaan soorat se reh gayi thi!'\"</li></ul>",
    englishText: "<p>Invoking mercy upon a worshipper while standing in nocturnal Tahajjud prayer:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Allah's Messenger (ﷺ) was performing Tahajjud at night when he heard someone reciting in the mosque; he prayed: 'May Allah have mercy on him, for he reminded me of an ayah from such-and-such chapter that had escaped my memory!'\"</li></ul>",
    summaryMessage: "Raat ke sannate mein quran padhne walo ki aawaz roohani sukoon aur duao ka sabab banti hai.",
    summaryMessageEnglish: "Nighttime reciters whose voices echo in mosques earn celestial prayers and divine blessings."
  },
  // 63
  {
    id: 63,
    chapterId: 26,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Aayat bhoolne ki nisbat ke baare mein adab sikhana:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Kisi ke liye yeh kehna kitna bura hai ke: 'Main falaan falaan aayat bhool gaya!' Balke kaho ke: 'Mujhe bhula diya gaya.' Aur Quran ki mudawamat karo kyunki yeh seene se oonton se bhi zyada tezi se nikal jata hai!\"</li></ul>",
    englishText: "<p>Proper etiquette in attributing the loss of memorized verses:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"How wretched it is for anyone to proclaim: 'I have forgotten such-and-such verses!' Rather, say: 'I was caused to forget them.' And maintain review of the Quran, for it flees from breasts faster than camels!\"</li></ul>",
    summaryMessage: "Ilfaz ke chunaav mein adab-o-ehtiram ka khayal rakhna aur daur-e-quran mein susti na karna lazim hai.",
    summaryMessageEnglish: "Employing respectful wording regarding holy text and preventing lethargy in revision is an obligation."
  },
  // 64
  {
    id: 64,
    chapterId: 27,
    narrator: "Hazrat Abu Mas'ud Al-Badri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Mas`ud al-Ansari (may Allah be pleased with him):",
    urduText: "<p>'Surah Al-Baqarah' kehne ke jawaz aur uski aakhri aayaton ki kifayat ka bayaan:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Jis shakhs ne raat ke waqt Surah Al-Baqarah ki aakhri do aayatein padh leen, woh uske liye (har aafat se) kaafi ho jayengi!\"</li></ul>",
    englishText: "<p>Validity of naming 'Surat Al-Baqarah' and its protective conclusion:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"If anyone recites the final two verses of Surat Al-Baqarah at night, they are sufficient for him (against all harm)!\"</li></ul>",
    summaryMessage: "Sooraton ke naam jaise 'Surah Al-Baqarah' lena bilkul jaiz aur mustahab hai.",
    summaryMessageEnglish: "Referring to chapters by their established titles such as 'Surat Al-Baqarah' is fully endorsed and virtuous."
  },
  // 65
  {
    id: 65,
    chapterId: 27,
    narrator: "Hazrat Umar bin Al-Khattab (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Umar bin Khattab (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Furqan ki mukhtalif qira'aton par Nabi (ﷺ) ka faisla:</p><ul><li><strong>Hazrat Umar (رضي الله عنه) ne farmaya:</strong> \"Maine Hisham bin Hakeem ko Surah Al-Furqan padhte suna, unki qira'at mere tareeqe se mukhtalif thi. Nabi (ﷺ) ne dono qira'aton ko sun kar farmaya: 'Dono theek hain, beshak Quran saat lehjon par nazil kiya gaya hai, pas jo aasan ho padho!'\"</li></ul>",
    englishText: "<p>Reaffirming multi-dialectical legitimacy regarding Surat Al-Furqan:</p><ul><li><strong>`Umar bin Al-Khattab (may Allah be pleased with him) reported:</strong> \"I heard Hisham bin Hakim reciting Surat Al-Furqan in different variants. The Prophet (ﷺ) listened to both of us and ratified: 'Both are correct; verily this Quran was revealed in seven dialectical modes, so recite whatever is accessible!'\"</li></ul>",
    summaryMessage: "Ikhtilaf-e-qira'at mein narmi aur sahoolat ummat ke aapas mein ittihad ka bais hai.",
    summaryMessageEnglish: "Embracing authentic canonical recitations nurtures communal unity and avoids divisive rigidity."
  },
  // 66
  {
    id: 66,
    chapterId: 27,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Raat ke waqt masjid mein qari ki tilawat sun kar Rasoolullah (ﷺ) ka dua-e-maghfirat farmana:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne raat ko masjid mein kisi ki tilawat sun kar farmaya: 'Allah Ta'ala is shakhs par reham farmaye, isne mujhe aisi aayat yaad dila di jo falaan soorat se main chhod baitha tha!'\"</li></ul>",
    englishText: "<p>Another chain on supplicating for the nighttime reciter who triggered recall of a verse:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"The Prophet (ﷺ) heard a reciter in the mosque at night and prayed: 'May Allah bestow His mercy upon him, for he reminded me of a verse from such-and-such chapter that I had omitted!'\"</li></ul>",
    summaryMessage: "Quran sun kar roohani taazgi hasil karna aur qari ke liye dua karna aala sunnat hai.",
    summaryMessageEnglish: "Listening attentively to Quranic recitation and supplicating for the reader reflects the highest prophetic grace."
  },
  // 67
  {
    id: 67,
    chapterId: 28,
    narrator: "Hazrat Abu Wa'il Shaqeeq bin Salama (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Wail (may Allah be pleased with him):",
    urduText: "<p>Quran ko tezi se sheri andaz mein padhne ki mumaana'at aur tarteel se padhne ki taakeed:</p><ul><li><strong>Hazrat Abu Wa'il ne farmaya:</strong> \"Hum subah ke waqt Hazrat Abdullah bin Mas'ud ke paas gaye. Ek shakhs ne aakar kaha: 'Maine kal raat poora Mufassal hissa ek hi rakat mein padh liya!' Abdullah bin Mas'ud ne farmaya: 'Yeh toh sheri sher padhne jaisi tezi (hazzan ka-hazzish-shi'r) hai! Beshak aisi qaumein aayengi jo Quran padhengi lekin woh unke gale se neeche nahi utrega! Lekin Quran jab dil mein utar jaye aur wahan rasekh ho jaye toh wahi faida deta hai!'\"</li><li><strong>Phir Ibn Mas'ud ne farmaya:</strong> \"Nabi Kareem (ﷺ) har rakat mein Mufassal ki do-do ham-palla (Naza'ir) sooratein jod kar padha karte the!\"</li></ul>",
    englishText: "<p>Admonishing against rapid poetry-like recitation and enjoining measured Tartil:</p><ul><li><strong>Abu Wa'il reported:</strong> \"We visited `Abdullah bin Mas`ud in the morning. A man declared: 'Last night I recited the entire Mufassal portion in a single Rak`ah!' `Abdullah remarked: 'That is hasty reciting like the rattling of poetry! Surely some people will recite the Quran while it never penetrates past their collarbones! But when it settles into the heart and takes deep root, then it brings true benefit!'\"</li><li><strong>`Abdullah added:</strong> \"The Prophet (ﷺ) used to recite pairs of matching Surahs (An-Naza'ir) in every unit of prayer!\"</li></ul>",
    summaryMessage: "Quran Majeed ko thehar thehar kar samajh kar padhna hi dil ki zindagi aur roohani shifa hai.",
    summaryMessageEnglish: "Reciting the Quran with calm deliberation and deep comprehension revives the heart with divine insight."
  },
  // 68
  {
    id: 68,
    chapterId: 28,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Wahi ke waqt zabaan ko tezi se hilane ki mumaana'at aur seene mein jama karne ka wada:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Surah Al-Qiyamah ki aayat nazil hui: <em>'La tuharrik bihee lisanaka li-ta'jala bih' (Aap wahi ko jaldi yaad karne ke liye apni zabaan ko harkat na dein)</em> (Surah Al-Qiyamah: 16). Rasoolullah (ﷺ) nuzool-e-wahi ke waqt is darr se zabaan aur honton ko tezi se hilate the ke kahin koi lafz chhoot na jaye. Allah Ta'ala ne tasalli di: <em>'Inna alayna jam'ahu wa qur'anah' (Ise aapke seene mein jama karna aur padhwana hamare zimme hai)</em>! Iske baad jab Jibril aate toh Aap khamoshi se sunte, aur jab Jibril chale jaate toh Nabi (ﷺ) bilkul usi tarah tilawat farma lete the!\"</li></ul>",
    englishText: "<p>The divine guarantee to collect and safeguard the Quran in the Prophet's heart:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) explained:</strong> \"Regarding the verse: <em>'Do not move your tongue concerning the Quran to make haste therewith'</em> (Quran 75:16): The Prophet (ﷺ) used to move his tongue and lips rapidly during revelation fearing he might forget a portion. Allah consoled him: <em>'It is for Us to collect it in your breast and make you recite it'</em>! Thenceforth, whenever Gabriel descended, the Prophet listened silently, and when Gabriel departed, the Prophet recited it flawlessly just as delivered!\"</li></ul>",
    summaryMessage: "Quran Majeed ki hifazat aur dahan-e-nabawi se bila-kam-o-kaast adaigi ka zamma khud Rab-ul-Aalameen ne liya.",
    summaryMessageEnglish: "The ultimate preservation and impeccable transmission of the Quran was divinely undertaken by the Lord of the Universe."
  },
  // 69
  {
    id: 69,
    chapterId: 29,
    narrator: "Hazrat Qatada (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Qatada (may Allah be pleased with him):",
    urduText: "<p>Nabi Kareem (ﷺ) ki qira'at mein madd (huroof ko kheench kar padhne) ka bayaan:</p><ul><li><strong>Hazrat Qatada ne farmaya:</strong> \"Maine Hazrat Anas bin Malik (رضي الله عنه) se pucha: 'Nabi Kareem (ﷺ) ki qira'at kaisi thi?' Unhone farmaya: 'Aap (ﷺ) ki qira'at madd (kheench kar thehar kar) padhne wali thi!'\"</li></ul>",
    englishText: "<p>The characteristic elongation of sounds (Madd) in the Prophet's recitation:</p><ul><li><strong>Qatada narrated:</strong> \"I asked Anas bin Malik (may Allah be pleased with him): 'How was the recitation of the Prophet (ﷺ)?' He answered: 'It was characterized by the deliberate elongation of vowels (Madd)!'\"</li></ul>",
    summaryMessage: "Qira'at-e-Quran mein madd aur tajweed ke usoolon ki riaayat karna sunnat-e-nabawi hai.",
    summaryMessageEnglish: "Adhering to proper elongation and phonetic Tajweed rules conforms precisely to prophetic practice."
  },
  // 70
  {
    id: 70,
    chapterId: 29,
    narrator: "Hazrat Qatada (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Qatada (may Allah be pleased with him):",
    urduText: "<p>Hazrat Anas bin Malik ka Bismillah padh kar madd ki amali misal pesh karna:</p><ul><li><strong>Hazrat Qatada ne farmaya:</strong> \"Hazrat Anas se pucha gaya ke Nabi Kareem (ﷺ) ki tilawat kaisi thi? Toh unhone farmaya: 'Aap huroof ko kheench kar (madd ke saath) padhte the.' Phir Hazrat Anas ne misal dete hue <em>'Bismillaahir-Rahmaanir-Raheem'</em> padha: Bismillah ko kheench kar padha, phir Ar-Rahman ko kheench kar padha, aur phir Ar-Raheem ko kheench kar padha!\"</li></ul>",
    englishText: "<p>Practical demonstration by Anas of vowel prolongation in the Basmalah:</p><ul><li><strong>Qatada reported:</strong> \"Anas was asked how the Prophet (ﷺ) recited. He replied: 'He used to prolong the vowels.' He then demonstrated by reciting <em>'Bismillahir-Rahmanir-Raheem'</em>: prolonging 'Bismillah', prolonging 'Ar-Rahman', and prolonging 'Ar-Raheem'!\"</li></ul>",
    summaryMessage: "Bismillah aur aayaton ko tajweed ke saath thehar thehar kar ada karna qira'at ka husn hai.",
    summaryMessageEnglish: "Demonstrating melodic phonetic cadence in the Basmalah highlights the sublime beauty of Quranic recitation."
  },
  // 71
  {
    id: 71,
    chapterId: 30,
    narrator: "Hazrat Abdullah bin Mughaffal (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Mughaffal (may Allah be pleased with him):",
    urduText: "<p>Sawaari par Tarjee' (gardan aur aawaz ko taran-num se dohrate hue) tilawat farmana:</p><ul><li><strong>Hazrat Abdullah bin Mughaffal (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ko Fatah-e-Makkah ke din apni oontni par sawaar haalat mein dekha ke Aap Surah Al-Fath tilawat farma rahe the aur Tarjee' kar rahe the (yaani aawaz ko taran-num ke sath 'aa-aa-aa' dohraye ja rahe the). Agar mujhe logon ke hujoom ka darr na hota toh main bhi unhi ki tarah aawaz nikaal kar tumhein dikhata!\"</li></ul>",
    englishText: "<p>The melodic vocal vibration (Tarji`) practiced by the Prophet on camelback:</p><ul><li><strong>`Abdullah bin Mughaffal (may Allah be pleased with him) reported:</strong> \"I saw the Prophet (ﷺ) reciting while riding on his camel on the Day of the Conquest of Mecca. He recited Surat Al-Fath with Tarji` (echoing chanting notes: 'aa-aa-aa'). Were I not afraid that people would crowd around me, I would demonstrate the exact vocal rhythm to you!\"</li></ul>",
    summaryMessage: "Khushi aur fatah ke lamhaat mein shukr ke saath taran-num mein tilawat karna jaiz aur mustahab hai.",
    summaryMessageEnglish: "Chanting melodiously in grateful remembrance during moments of triumph is a praiseworthy prophetic practice."
  },
  // 72
  {
    id: 72,
    chapterId: 31,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Musa (may Allah be pleased with him):",
    urduText: "<p>Hazrat Abu Musa ki khush-ilhaani par Nabi Kareem (ﷺ) ki madah-sarayi:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Aye Abu Musa! Tumhein Aal-e-Dawood ki bansuri (khoobsurat aawaz) mein se ek bansuri bakhshi gayi hai!\"</li></ul>",
    englishText: "<p>Prophetic praise for Abu Musa's melodious psalm-like Quranic voice:</p><ul><li><strong>The Prophet (ﷺ) said to him:</strong> \"O Abu Musa! You have indeed been gifted one of the musical reed-pipes (melodious sweet voices) of the family of David!\"</li></ul>",
    summaryMessage: "Khoobsurat aawaz se Quran Majeed padhna Allah ki azeem naimat aur qabil-e-tareef sifat hai.",
    summaryMessageEnglish: "A gifted, sweet melodious voice employed in the recitation of scripture is a blessed divine bestowal."
  },
  // 73
  {
    id: 73,
    chapterId: 32,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Doosron se Quran sunne ki nabawi khwahish aur rone ka waqia:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne mujh se farmaya: 'Mujhe Quran padh kar sunao!' Maine arz kiya: 'Ya Rasoolullah! Main aapko padh kar sunao halanke Quran toh aap par nazil hua hai?' Aap (ﷺ) ne farmaya: 'Mera dil chahta hai ke main ise kisi doosre se sunun!' Chunanche maine Surah An-Nisa padhni shuru ki, yahan tak ke jab main is aayat par pohancha: <em>'Fa-kayfa idha ji'na min kulli ummatim bi-shaheedin wa ji'na bika ala ha'ulaa'i shaheeda' (Bhalay us waqt kya haal hoga jab hum har ummat se ek gawah layenge aur aapko in sab par gawah banakar pesh karenge!)</em> (Surah An-Nisa: 41), toh Aap (ﷺ) ne farmaya: 'Bas karo!' Maine dekha toh Aap (ﷺ) ki chashm-e-mubarak se aansoo beh rahe the!\"</li></ul>",
    englishText: "<p>The Prophet's desire to hear the Quran recited by others and his tearful reaction:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) narrated:</strong> \"The Prophet (ﷺ) said to me: 'Recite the Quran to me.' I asked: 'Shall I recite to you while it was revealed to you?' He replied: 'I love to hear it from someone else.' I began reciting Surat An-Nisa until I reached the verse: <em>'How then will it be when We bring from each nation a witness and bring you as a witness over these people?'</em> (Quran 4:41). He said: 'Stop now!' I turned and observed tears streaming copiously from his eyes!\"</li></ul>",
    summaryMessage: "Doosron se Quran sunna sunnat hai aur aayat-e-shafa'at wa hisab par aansoo bahana kamil imaan ki nishani hai.",
    summaryMessageEnglish: "Listening to recitation from others is prophetic tradition; shedding tears over accountability reflects profound faith."
  },
  // 74
  {
    id: 74,
    chapterId: 32,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Mas`ud (may Allah be pleased with him):",
    urduText: "<p>Surah An-Nisa ki aayat-e-shahadat par Nabi Kareem (ﷺ) ki chashm-e-tar ka doosra tareeq:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne farmaya: 'Mujhe Quran padh kar sunao.' Maine kaha: 'Kya main padhun halanke Aap par nazil hua hai?' Aap ne farmaya: 'Main ise doosron se sunna pasand karta hoon.' Maine Surah An-Nisa padhi, jab aayat 41 par pohancha toh Aap ne farmaya: 'Bas karo,' aur Aap ki aankhein ashkbar theen!\"</li></ul>",
    englishText: "<p>Corroborating transmission regarding the Prophet's weeping at Surat An-Nisa:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) asked: 'Recite to me.' I responded: 'Shall I recite to you when to you it was revealed?' He said: 'I like to hear it from another.' I recited Surat An-Nisa until reaching verse 41; he bade me pause as his eyes overflowed with tears!\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) apni ummat ke hisab-o-kitab aur zimmedari ke ehsaas se ghamgeen hokar ro pade.",
    summaryMessageEnglish: "The Prophet wept out of profound compassion and awe regarding the weighty accountability of witnessing over humanity."
  },
  // 75
  {
    id: 75,
    chapterId: 33,
    narrator: "Hazrat Sufyan Thawri (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Sufyan (may Allah be pleased with him):",
    urduText: "<p>Namaz mein qira'at ki miqdar aur choti sooraton ka jaiza:</p><ul><li><strong>Hazrat Sufyan ne farmaya:</strong> \"Hazrat Ibn Shubruma ne farmaya: 'Maine ghor kiya ke namaz ke liye Quran ka kam se kam koun sa hissa kaafi hota hai, toh maine teen (3) aayaton se choti koi soorat nahi paayi (jaise Surah Al-Kausar ya Surah Al-Asr); is liye kisi rakat mein teen aayaton se kam nahi padhna chahiye!'\"</li></ul>",
    englishText: "<p>Reflections of the early jurists regarding the minimal Quranic portion in prayer:</p><ul><li><strong>Sufyan reported:</strong> \"Ibn Shubruma remarked: 'I investigated what constitutes the minimal sufficient recitation in prayer and found no chapter containing fewer than three verses; hence, one should not recite less than three verses in a Rak`ah!'\"</li></ul>",
    summaryMessage: "Namaz ki har rakat mein kam az kam teen choti aayatein ya ek mukammal soorat padhna fiqhi adab hai.",
    summaryMessageEnglish: "Reciting at least three verses or a complete brief chapter in each unit of prayer maintains liturgical completeness."
  },
  // 76
  {
    id: 76,
    chapterId: 33,
    narrator: "Hazrat Abu Mas'ud Al-Badri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Mas'ud (may Allah be pleased with him):",
    urduText: "<p>Surah Al-Baqarah ki aakhri do aayaton ki kifayat ka dohrana:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Jo shakhs raat ke waqt Surah Al-Baqarah ki aakhri do aayatein tilawat kar le, woh uske liye tamaam shar se bachne ke liye kaafi ho jayengi!\"</li></ul>",
    englishText: "<p>Reaffirming the protective sufficiency of Al-Baqarah's concluding verses:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Whoever recites the last two verses of Surat Al-Baqarah at night, it will be sufficient for him (against all tribulations)!\"</li></ul>",
    summaryMessage: "Sone se pehle Surah Baqarah ki aakhri do aayaton ki pabandi har bala aur museebat ka taryaaq hai.",
    summaryMessageEnglish: "Nightly observance of the concluding verses of Al-Baqarah serves as an antidote to all forms of distress."
  },
  // 77
  {
    id: 77,
    chapterId: 34,
    narrator: "Hazrat Abdullah bin Amr bin Al-Aas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Amr bin Al `As (may Allah be pleased with them):",
    urduText: "<p>Hazrat Abdullah bin Amr ka kasrat-e-ibadat aur Nabi Kareem (ﷺ) ka e'tidaal ki talqeen farmana:</p><ul><li><strong>Hazrat Abdullah bin Amr (رضي الله عنهما) ne farmaya:</strong> \"Mere walid ne mera nikah ek shareef aurat se karwaya aur aksar meri biwi se mera haal puchte. Biwi kehti: 'Bohot nek shakhs hain, na mera bistar aabad karte hain aur na kapda utaar kar dekhte hain (raat bhar namaz aur din mein roza rakhte hain)!' Walid ne Nabi Kareem (ﷺ) se shikayat ki. Nabi (ﷺ) ne mujhe bulaya aur pucha: 'Tum kis tarah roza rakhte ho?' Maine kaha: 'Rozana.' Pucha: 'Quran kab khatam karte ho?' Maine kaha: 'Har raat.' Aap (ﷺ) ne farmaya: 'Har maheene mein teen roze rakho aur Quran ko ek maheene mein ek baar khatam karo!' Maine kaha: 'Main is se zyada ki taaqat rakhta hoon!' Yahan tak ke Aap ne farmaya: 'Har saat (7) din mein ek baar khatam karo aur is se zyada mat badho!'\"</li></ul>",
    englishText: "<p>Prophetic guidance to Abdullah bin Amr regarding balance in devotional recitation:</p><ul><li><strong>`Abdullah bin `Amr (may Allah be pleased with them) related:</strong> \"My father married me to a noble lady and inquired of her concerning me; she replied: 'He is an exceptional man who never touches my bed nor approaches me (fasting all day and praying all night)!' My father complained to the Prophet (ﷺ). The Prophet summoned me and asked how often I completed the Quran; I replied: 'Every night.' He advised: 'Fast three days each month and complete the Quran once a month.' I insisted I had strength for more, until he decreed: 'Complete it once every seven days and do not exceed that!'\"</li></ul>",
    summaryMessage: "Ibadat mein ghulu se bachna aur ahl-o-ayaal ke huqooq ada karte hue e'tidaal ikhtiyar karna shariat ka ahem usool hai.",
    summaryMessageEnglish: "Balancing intense personal worship with family obligations embodies the equilibrium of the prophetic way."
  },
  // 78
  {
    id: 78,
    chapterId: 34,
    narrator: "Hazrat Abdullah bin Amr bin Al-Aas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Amr (may Allah be pleased with him):",
    urduText: "<p>Khatam-e-Quran ki muddat ke baare mein sawaal-o-jawab:</p><ul><li><strong>Hazrat Abdullah bin Amr ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne mujh se pucha: 'Tum kitne dinon mein Quran khatam karte ho?' Maine arz kiya ke main jaldi karta hoon. Aap (ﷺ) ne farmaya: 'Kam az kam ek maheene mein khatam kiya karo!' Maine kaha ke main mazeed kar sakta hoon, toh Aap ne das (10) din aur aakhir mein saat (7) din ki hadd muqarrar farmayi!\"</li></ul>",
    englishText: "<p>Determining the duration for completing the Quranic recitation:</p><ul><li><strong>`Abdullah bin `Amr (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) asked me: 'In how many days do you complete the whole Quran?' I replied that I finished it rapidly. He said: 'Finish it once a month.' I persisted that I could do more, until he capped it at seven days!\"</li></ul>",
    summaryMessage: "Quran Majeed ko saat dinon se kam mein khatam na karna behtar hai taake tadabbur aur ghor-o-fikr ka haq ada ho sake.",
    summaryMessageEnglish: "Reciting the Quran over at least seven days ensures sufficient contemplation and spiritual digestion."
  },
  // 79
  {
    id: 79,
    chapterId: 34,
    narrator: "Hazrat Abdullah bin Amr bin Al-Aas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Amr (may Allah be pleased with him):",
    urduText: "<p>Maheene se lekar saat din tak khatam-e-Quran ki tadreeji naseehat:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Poora Quran ek maheene mein padha karo! Maine arz kiya: 'Mujh mein is se zyada ki quwwat hai.' Aap (ﷺ) ne farmaya: 'Toh bees (20) din mein khatam karo.' Maine kaha: 'Main mazeed taaqat rakhta hoon.' Aap (ﷺ) ne farmaya: 'Toh das (10) din mein padho.' Maine arz kiya: 'Main is se bhi zyada kar sakta hoon.' Aap (ﷺ) ne farmaya: 'Toh saat (7) din mein khatam karo aur is se kam mat karo!'\"</li></ul>",
    englishText: "<p>Graduated instructions on reciting the entire Quran:</p><ul><li><strong>Allah's Messenger (ﷺ) advised:</strong> \"Complete the recitation of the Quran in one month.' I said: 'I have the strength to do more.' He said: 'Then in twenty days.' I said: 'I can do more.' He said: 'Then in ten days.' I said: 'I can do more.' He said: 'Then recite it in seven days, and do not make it less than that!'\"</li></ul>",
    summaryMessage: "Khatam-e-Quran ke liye hafte (7 din) ki muddat sab se aala aur masnoon tareeqa hai.",
    summaryMessageEnglish: "Completing the entire Quran within a seven-day cycle represents the optimal prophetic model."
  },
  // 80
  {
    id: 80,
    chapterId: 35,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (bin Mas`ud) (may Allah be pleased with him):",
    urduText: "<p>Rasoolullah (ﷺ) ka qira'at sun kar girya farmana aur rone ka waqia:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne mujh se farmaya: 'Mujhe Quran padh kar sunao.' Maine arz kiya: 'Kya main aapko sunao halanke yeh aap par nazil hua hai?' Aap (ﷺ) ne farmaya: 'Main kisi doosre se ise sunna pasand karta hoon.' Maine Surah An-Nisa padhi, yahan tak ke aayat 41 par pohancha toh Aap (ﷺ) ne farmaya: 'Bas karo.' Maine dekha toh Aap (ﷺ) ki dono aankhon se aansoo jari the!\"</li></ul>",
    englishText: "<p>The weeping of Allah's Messenger upon hearing the witness verse:</p><ul><li><strong>`Abdullah (bin Mas`ud) narrated:</strong> \"Allah's Messenger (ﷺ) bade me: 'Recite the Quran to me.' I said: 'Shall I recite to you while it has been revealed to you?' He said: 'I love to hear it from someone else.' I recited Surat An-Nisa until verse 41, whereupon he said: 'Enough.' I looked at him and saw both of his eyes welling with tears!\"</li></ul>",
    summaryMessage: "Quran Majeed ki aayaton par rona ambiya-e-kiram aur ahl-e-dil ka azeem shiaar hai.",
    summaryMessageEnglish: "Shedding tears while engaging with the divine verses is the timeless hallmark of prophets and pious souls."
  },
  // 81
  {
    id: 81,
    chapterId: 35,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin Masud (may Allah be pleased with him):",
    urduText: "<p>Ashkbaar aankhon ke saath qira'at ko rokne ka farmaan:</p><ul><li><strong>Hazrat Ibn Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne mujh se farmaya: 'Mujhe Quran padh kar sunao.' Maine arz kiya: 'Main aapko sunao halanke yeh aap par nazil hua hai?' Aap (ﷺ) ne farmaya: 'Main kisi doosre shakhs se ise sunna pasand karta hoon.' Jab maine aayat-e-shahadat padhi toh Aap (ﷺ) ne ishara farmaya ke bas karo, aur Aap ro rahe the!\"</li></ul>",
    englishText: "<p>Prophetic emotion overflowing during Quranic audition:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) reported:</strong> \"The Prophet (ﷺ) said to me: 'Recite the Quran to me.' I responded: 'Shall I recite to you while it has been revealed to you?' He answered: 'I love to hear it from another person.' When I recited the verse of witnessing, he signaled me to stop while tears flowed from his eyes!\"</li></ul>",
    summaryMessage: "Aakhirat ke hisab aur ummat ki sifarish ka khauf-o-shauq aansoo bahaane par majboor karta hai.",
    summaryMessageEnglish: "Contemplating the solemnity of the Last Judgment and the role of witnessing naturally prompts heartfelt weeping."
  },
  // 82
  {
    id: 82,
    chapterId: 36,
    narrator: "Ameerul Momineen Hazrat Ali bin Abi Talib (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Ali (may Allah be pleased with him):",
    urduText: "<p>Aakhri zamane mein kam-aqal fitna-parwaron (Khawarij) ke zahoor ki peshangoi:</p><ul><li><strong>Hazrat Ali (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ko farmate hue suna: 'Aakhri zamane mein aise nojawan zaahir honge jo kam-aqal aur be-waqoof khayalat ke honge. Woh baat bohot achhi karenge aur behtareen guftagu karenge, lekin woh Islam se yun nikal jayenge jaise teer shikaar ke paar nikal jata hai! Unka imaan unke gale (halk) se neeche nahi utrega! Pas tum jahan kahin unhein paao qatal kar dalo, kyunki unhein qatal karne wale ke liye Qiyamat ke din Allah ke haan azeem ajar hai!'\"</li></ul>",
    englishText: "<p>Prophecy regarding foolish extremists (Khawarij) reciting without understanding:</p><ul><li><strong>`Ali (may Allah be pleased with him) reported:</strong> \"I heard the Prophet (ﷺ) declare: 'In the end times there will appear young people with foolish ideas. They will speak eloquent rhetoric, yet they will depart from Islam as cleanly as an arrow passes through game! Their faith will never exceed their throats! Wherever you encounter them, fight them, for killing them brings a glorious reward from Allah on the Day of Resurrection!'\"</li></ul>",
    summaryMessage: "Bila faham-o-baseerat sirf zabaani qira'at aur deen mein ghulu insaan ko gumrahi aur khurooj mein daal deta hai.",
    summaryMessageEnglish: "Reciting without inward understanding coupled with fanatical extremism leads to dangerous religious deviation."
  },
  // 83
  {
    id: 83,
    chapterId: 36,
    narrator: "Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Sa`id Al-Khudri (may Allah be pleased with him):",
    urduText: "<p>Zahiri namaz aur rozon ke fareb mein mubtala gumrah giroh ki pehchan:</p><ul><li><strong>Hazrat Abu Sa'id Al-Khudri (رضي الله عنه) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ko farmate hue suna: 'Tumhare darmiyan aise log nikalenge jin ki namazon ke muqable mein tum apni namazon ko haqeer samajhoge, aur unke rozon ke muqable mein apne rozon ko kamtar jaano ge! Woh Quran Majeed padhenge lekin Quran unke gale se neeche nahi utrega; woh deen se is tarah nikal jayenge jaise teer shikaar se nikal jata hai!'\"</li></ul>",
    englishText: "<p>Warning against pious facade lacking inward sincerity:</p><ul><li><strong>Abu Sa`id Al-Khudri (may Allah be pleased with him) reported:</strong> \"I heard Allah's Messenger (ﷺ) say: 'There will emerge among you people whose prayers will cause you to deem your own prayers insignificant, and whose fasting will make you look down upon yours! They will recite the Quran, yet it will not pass beyond their throats; they will pass through the religion just as an arrow passes through game!'\"</li></ul>",
    summaryMessage: "Asal imaan dil ki narmi, shariat ki sachhi samajh aur sunnat ki pairwi hai, mehaz zahiri dikhava nahi.",
    summaryMessageEnglish: "True faith resides in humility and genuine comprehension of scripture, not merely ostentatious outward rituals."
  },
  // 84
  {
    id: 84,
    chapterId: 36,
    narrator: "Hazrat Abu Musa Al-Ash'ari (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Musa (may Allah be pleased with him):",
    urduText: "<p>Quran par amal karne wale aur na karne wale momin wa munafiq ki misal:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Us momin ki misal jo Quran padhta hai aur us par amal karta hai Utrujjah (turanj) jaisi hai jiska zaiqa bhi achha hai aur khushboo bhi lazeez hai. Aur us momin ki misal jo Quran nahi padhta magar amal karta hai khajoor jaisi hai jiska zaiqa meetha hai magar khushboo nahi hoti. Aur us munafiq ki misal jo Quran padhta hai Rayhana jaisi hai jiski khushboo achhi hai magar zaiqa kadwa hai. Aur us munafiq ki misal jo Quran nahi padhta Hanzal jaisi hai jiska zaiqa kadwa hai aur koi khushboo nahi hoti!\"</li></ul>",
    englishText: "<p>The parables of recitation accompanied by action versus hypocrisy:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"The example of a believer who recites the Quran and acts upon it is like a citron—its taste is pleasant and its scent is sweet. The example of a believer who does not recite but acts upon it is like a date—its taste is sweet but it has no fragrance. The example of a hypocrite who recites the Quran is like basil—its fragrance is fragrant but its taste is bitter. And the example of a hypocrite who neither recites nor acts is like a colocynth—its taste is bitter and it has no fragrance!\"</li></ul>",
    summaryMessage: "Quran Majeed ki tilawat ke saath uske ahkaam par amal karna hi momin ka asli johar aur imtiyaz hai.",
    summaryMessageEnglish: "Harmonizing Quranic recitation with ethical action represents the authentic hallmark of a faithful believer."
  },
  // 85
  {
    id: 85,
    chapterId: 37,
    narrator: "Hazrat Jundub bin Abdullah (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Quran Majeed par dilon ke muttahid rehne tak tilawat karne aur ikhtilaf par rukne ka hukm:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Quran Majeed ko us waqt tak padha karo jab tak tumhare dil us par muttahid aur juray rahein; lekin jab tumhare darmiyan kisi aayat ya ma'ani par ikhtilaf aur jhagda paida ho jaye, toh foran uth kar alag ho jao (taake kashidagi aur firqa-bandi na phelay)!\"</li></ul>",
    englishText: "<p>Command to recite together while hearts are united and disperse when contention arises:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Recite (and study) the Quran as long as your hearts remain in harmony and concord over it; but whenever disagreement or disputes arise among you concerning it, then stand up and disperse (to avoid friction)!\"</li></ul>",
    summaryMessage: "Kitabullah ko jhagde aur jidal ka zariya banana haraam hai; ittihad aur yakjehti hi iska azeem maqsad hai.",
    summaryMessageEnglish: "Turning scripture into a tool for rancor is strictly prohibited; maintaining unity is its foremost purpose."
  },
  // 86
  {
    id: 86,
    chapterId: 37,
    narrator: "Hazrat Jundub bin Abdullah (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Jundub (may Allah be pleased with him):",
    urduText: "<p>Ikhtilaf aur behes-o-mubaahisa se bachne ki doosri riwayat:</p><ul><li><strong>Nabi Kareem (ﷺ) ne farmaya:</strong> \"Quran Majeed ki tilawat aur dars us waqt tak jaari rakho jab tak tumhare dilon mein ulfat aur ittefaq ho; lekin jab aapas mein ikhtilaf paida hone lage toh tilawat rok kar mun-tashir ho jaya karo!\"</li></ul>",
    englishText: "<p>Reiterating avoidance of polemical dispute over Quranic verses:</p><ul><li><strong>The Prophet (ﷺ) said:</strong> \"Recite the Quran as long as your hearts are united upon it, but whenever you fall into dissension regarding it, stop and disperse!\"</li></ul>",
    summaryMessage: "Deeni guftagu mein jab jhagda aur ana shamil ho jaye toh khamosh ho jana hi hikmat aur sunnat hai.",
    summaryMessageEnglish: "Withdrawing when religious discussion veers into argumentative egoism is the prescribed prophetic wisdom."
  },
  // 87
  {
    id: 87,
    chapterId: 37,
    narrator: "Hazrat Abdullah bin Mas'ud (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah (may Allah be pleased with him):",
    urduText: "<p>Mukhtalif qira'aton par jhagadne ki sakht mumaana'at aur pichli qaumon ki halakat ka sabab:</p><ul><li><strong>Hazrat Abdullah bin Mas'ud (رضي الله عنه) ne farmaya:</strong> \"Maine ek shakhs ko aisi aayat padhte suna jo maine Rasoolullah (ﷺ) se mukhtalif andaaz mein suni thi. Main uska hath pakad kar Nabi Kareem (ﷺ) ki khidmat mein le gaya. Aap (ﷺ) ne dono ki qira'at suni toh farmaya: 'Tum dono theek padh rahe ho!' Phir Aap (ﷺ) ne farmaya: 'Aapas mein ikhtilaf aur jhagda mat karo! Kyunki tum se pehle jo log the unhone aapas mein ikhtilaf kiya jiski wajah se woh halak aur barbad ho gaye!'\"</li></ul>",
    englishText: "<p>Prohibition of sectarian bickering over recitations and warning from ancient destruction:</p><ul><li><strong>`Abdullah bin Mas`ud (may Allah be pleased with him) narrated:</strong> \"I heard a man reciting a Quranic verse in a way different from how I heard the Prophet (ﷺ) recite it. I took him by the hand to Allah's Messenger (ﷺ). The Prophet listened and stated: 'Both of you are reciting correctly!' He then admonished: 'Do not differ among yourselves! For those who came before you differed among themselves and were consequently destroyed!'\"</li></ul>",
    summaryMessage: "Ummat-e-Muslima ko ikhtilaf aur firqa-bandi se bachna chahiye kyunki nifaq hi qaumon ki barbadi ka sabab banta hai.",
    summaryMessageEnglish: "Avoiding factional discord over religious matters protects the Ummah from the historical ruin that befell ancient nations."
  }
];

// Write out to scripts/b66-data-part2.mjs
const fileContent = `// Book 66 Part 2 Data (Hadiths 46-87)
export const b66Part2Hadiths = ${JSON.stringify(part2Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b66-data-part2.mjs', fileContent, 'utf8');
console.log('Successfully written b66-data-part2.mjs with', part2Hadiths.length, 'hadiths');

