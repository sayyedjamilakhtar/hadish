// scripts/generate-b68-part1.mjs
// Book 68: Divorce (Kitab at-Talaq)
// Part 1: Hadiths 1-32

import fs from 'fs';

const part1Hadiths = [
  // 1
  {
    id: 1,
    chapterId: 1,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated `Abdullah bin `Umar (may Allah be pleased with them):",
    urduText: "<p>Haiz ki haalat mein biwi ko talaq dena aur Nabi Kareem (ﷺ) ka ruju karne ka hukm farmana:</p><ul><li><strong>Hazrat Abdullah bin Umar (رضي الله عنهما) ne farmaya:</strong> \"Maine Rasoolullah (ﷺ) ke mubarak zamane mein apni biwi ko us waqt talaq de di jab woh haiz (mahawari) ki haalat mein thi. Mere walid Hazrat Umar bin Al-Khattab (رضي الله عنه) ne Rasoolullah (ﷺ) se iska zikr kiya. Rasoolullah (ﷺ) ne (sakht narazgi ka izhar farmate hue) farmaya: 'Umar! Apne bete ko hukm do ke woh apni biwi se ruju kare (usey wapas lauta le) aur usey apne paas rakhe yahan tak ke woh is haiz se paak ho jaye, phir usey doosra haiz aaye aur woh us se bhi paak ho jaye; phir agar woh chahe toh usey apne nikah mein rakhe, aur agar chahe toh hambastari karne se pehle usey talaq de! Aur yahi woh Iddat hai jiska Allah Ta'ala ne hukm farmaya hai ke auraton ko unki Iddat ke mutabiq talaq di jaye!'\"</li></ul>",
    englishText: "<p>Divorcing during menses and the prophetic directive to revoke and retain until purity:</p><ul><li><strong>`Abdullah bin `Umar (may Allah be pleased with them) reported:</strong> \"He divorced his wife while she was menstruating during the lifetime of Allah's Messenger (ﷺ). `Umar bin Al-Khattab informed Allah's Messenger (ﷺ) of the matter. Allah's Messenger (ﷺ) commanded sternly: 'Order your son to take her back and retain her until she becomes clean, then menstruates again and becomes clean; thereafter, if he wishes, he may retain her, or if he wishes, he may divorce her prior to intimacy! For that is the prescribed period (`Iddah) in accordance with which Allah commanded women to be divorced!'\"</li></ul>",
    summaryMessage: "Haiz ki haalat mein talaq dena bid'at aur gunaah hai; talaq sirf paaki (tuhr) ki aisi haalat mein di jaye jismein sohbat na hui ho.",
    summaryMessageEnglish: "Divorcing during menstruation is an unlawful innovation; talaq must be pronounced exclusively during a period of purity prior to intimacy."
  },
  // 2
  {
    id: 2,
    chapterId: 2,
    narrator: "Hazrat Anas bin Seereen (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Anas bin Seereen (may Allah be pleased with him):",
    urduText: "<p>Haiz ki haalat mein di gayi talaq ka shar'an waqe aur shumaar hona:</p><ul><li><strong>Hazrat Anas bin Seereen ne farmaya:</strong> \"Hazrat Ibn Umar ne bayaan kiya ke maine haiz ki haalat mein talaq di toh Nabi (ﷺ) ne mere walid se farmaya ke usey kaho ke ruju kare. Maine Hazrat Ibn Umar se pucha: 'Kya woh talaq shumaar ki gayi thi?' Unhone farmaya: 'Aur kya! Kya main aajiz ya pagal ho gaya tha (ke talaq waqe na hoti)?'\"</li></ul>",
    englishText: "<p>Confirmation that a divorce pronounced during menses is legally counted:</p><ul><li><strong>Anas bin Seereen reported:</strong> \"Ibn `Umar stated: 'I divorced my wife during her menses, so the Prophet told my father to instruct me to revoke it.' I asked Ibn `Umar: 'Was that divorce counted against you?' He replied: 'Of course! Was I utterly helpless or deranged (that it would not count)?'\"</li></ul>",
    summaryMessage: "Ghair-masnoon haalat mein di gayi talaq ke bawajood shar'an talaq waqe ho jaati hai aur hisab mein aati hai.",
    summaryMessageEnglish: "A divorce uttered during menstruation is sinful yet legally executed and counted against the marital tally."
  },
  // 3
  {
    id: 3,
    chapterId: 2,
    narrator: "Hazrat Abdullah bin Umar (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Umar (may Allah be pleased with them):",
    urduText: "<p>Haiz ki talaq ka ek sharai talaq shumaar hone ki tasdeeq:</p><ul><li><strong>Hazrat Ibn Umar (رضي الله عنهما) ne farmaya:</strong> \"Haiz ki haalat mein di gayi meri woh talaq ba-qaida ek sharai talaq shumaar ki gayi thi!\"</li></ul>",
    englishText: "<p>Corroboration regarding the legal validity of the divorce:</p><ul><li><strong>Ibn `Umar (may Allah be pleased with them) affirmed:</strong> \"That divorce pronounced during menses was legally reckoned as one valid divorce!\"</li></ul>",
    summaryMessage: "Ghalat waqt par talaq dene se insaan apna sharai haq zaya kar baithta hai, is liye qawaneen-e-shariat ka lihaz zaroori hai.",
    summaryMessageEnglish: "Misjudged divorces deplete one's legal marital rights, demanding strict adherence to divine limits."
  },
  // 4
  {
    id: 4,
    chapterId: 3,
    narrator: "Imam Al-Awza'i (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Awza'i (may Allah be pleased with him):",
    urduText: "<p>Bint Al-Jawn ka panah maangna aur Nabi Kareem (ﷺ) ka usey azadana wapas bhej dena:</p><ul><li><strong>Imam Awza'i ne farmaya:</strong> \"Maine Imam Zuhri se pucha ke Nabi Kareem (ﷺ) ki azwaaj mein se kisne Aap se panah maangi thi? Unhone bataya ke Urwah ne Hazrat Aisha se riwayat ki ke: 'Jab Bint Al-Jawn (Amrah/Umaimah) ko dulhan bana kar Rasoolullah (ﷺ) ke paas laya gaya aur Aap uske qareeb tashreef le gaye, toh usne (na-samjhi mein) kaha: <em>A'oodhu billahi minka</em> (Main aap se Allah ki panah maangti hoon)! Aap (ﷺ) ne nihayat sharafat se farmaya: 'Tune bohot badi Azeem Zaat ki panah maangi hai; jaao apne ghar walo ke paas wapas laut jaao!'\"</li></ul>",
    englishText: "<p>The daughter of Al-Jawn seeking refuge and the Prophet graciously releasing her:</p><ul><li><strong>Al-Awza'i reported:</strong> \"I asked Az-Zuhri which wife sought refuge from the Prophet. He related from `Aisha: 'When the daughter of Al-Jawn was brought as a bride before Allah's Messenger (ﷺ) and he approached her, she exclaimed: <em>I seek refuge in Allah from you!</em> The Prophet (ﷺ) responded with utmost dignity: 'You have sought refuge with the Almighty; return to your family!'\"</li></ul>",
    summaryMessage: "Allah ka naam lene wale ka azeem ehtiram karna aur na-pasand karne wali aurat ko khush-asloobi se rukhsat karna aala akhlaaq hai.",
    summaryMessageEnglish: "Venerating the divine sanctuary invoked by a bride and releasing her with gracious courtesy reflects prophetic nobility."
  },
  // 5
  {
    id: 5,
    chapterId: 3,
    narrator: "Hazrat Abu Usaid As-Sa'idi (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Usaid (may Allah be pleased with him):",
    urduText: "<p>Bagh-e-Shaut mein Al-Jauniyyah ka qissa aur usey do safeed jodon ke sath rukhsat karna:</p><ul><li><strong>Hazrat Abu Usaid (رضي الله عنه) ne farmaya:</strong> \"Hum Nabi Kareem (ﷺ) ke sath 'Shaut' naam ke bagh mein gaye. Nabi (ﷺ) ne farmaya: 'Tum log yahan baitho.' Aur Aap (ﷺ) us aurat (Jauniyyah) ke paas dakhil hue. Usne takabbur se kaha: 'Kya koi shehzadi kisi aam aadmi ko apna nafs heba karti hai?' Nabi (ﷺ) ne usey taskeen dene ke liye hath aage badhaya toh boli: 'Main aap se Allah ki panah maangti hoon!' Nabi (ﷺ) ne farmaya: 'Tune Azeem Zaat ki panah li hai.' Phir Aap ne mujh se farmaya: 'Abu Usaid! Isey iske khandan ke paas pohancha do aur do safeed raziqi kapde ise pehna do!'\"</li></ul>",
    englishText: "<p>The Jauniyyah bride in the Shawt garden and the gift of two white garments upon release:</p><ul><li><strong>Abu Usaid (may Allah be pleased with him) reported:</strong> \"We accompanied the Prophet (ﷺ) to the Shawt orchard. The Prophet entered upon the bride who haughtily remarked: 'Does a royal princess wed a commoner?' As he extended his hand soothingly, she cried: 'I seek refuge in Allah from you!' He stated: 'You have sought refuge with the Supreme.' Turning to me, he commanded: 'O Abu Usaid, clothe her in two white Razifi linen garments and escort her back to her kin!'\"</li></ul>",
    summaryMessage: "Na-pasandeeda talluq ko zabardasti thopne ke bajaye lutf-o-karam aur hadye ke sath alag kar dena Sunnat-e-Nabawi hai.",
    summaryMessageEnglish: "Dissolving an incompatible union with gracious parting gifts and dignified respect is the noble prophetic tradition."
  },
  // 6
  {
    id: 6,
    chapterId: 3,
    narrator: "Hazrat Sahl bin Sa'd aur Hazrat Abu Usaid (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Sahl and Abu Usaid (may Allah be pleased with them):",
    urduText: "<p>Umaima bint Sharahil ko do kapdon ke sath wapas bhej dene ka doosra tareeq:</p><ul><li><strong>Dono Sahaba ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Umaima bint Sharahil se nikah farmaya. Jab woh Aap ke paas aayin aur Aap ne unki taraf dast-e-mubarak badhaya toh unhone na-gawari mehsoos ki. Nabi Kareem (ﷺ) ne foran Abu Usaid ko hukm diya ke unhein tayyar karke do safeed kapde dekar unke ghar walo tak ba-hifazat pohancha dein!\"</li></ul>",
    englishText: "<p>Corroboration of releasing Umaima bint Sharahil with honorific garments:</p><ul><li><strong>Both Companions reported:</strong> \"The Prophet (ﷺ) wed Umaima bint Sharahil. When he approached her and extended his hand, she exhibited reluctance. The Prophet (ﷺ) immediately instructed Abu Usaid to furnish her with two white linen garments and escort her respectfully home!\"</li></ul>",
    summaryMessage: "Aurat ki dili na-pasandagi ko qubool karke usey aazad karna aur zillat ke bajaye izzat bakhshna Islam ka azeem adab hai.",
    summaryMessageEnglish: "Respecting a woman's reluctance without coercion and parting with generosity highlights Islamic chivalry."
  },
  // 7
  {
    id: 7,
    chapterId: 3,
    narrator: "Hazrat Sahl bin Sa'd (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d (may Allah be pleased with him):",
    urduText: "<p>Al-Jauniyyah ke qissay ki tasdeeq-e-mubarak:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne us aurat ko kisi dabao ya jabar ke baghair ba-izzat do kapde ata karke uske qabeelay ko lauta diya!\"</li></ul>",
    englishText: "<p>Supplementary transmission of the graceful dissolution:</p><ul><li><strong>Sahl bin Sa`d (may Allah be pleased with him) narrated:</strong> \"The Prophet (ﷺ) honored her dignity, bestowed garments upon her, and returned her to her people without any grievance!\"</li></ul>",
    summaryMessage: "Sharai talluqaat mein kisi qisam ka jabar ya zabardasti nahi hoti.",
    summaryMessageEnglish: "Coercion has no place in Islamic marital relations; benevolence governs every parting."
  },
  // 8
  {
    id: 8,
    chapterId: 2,
    narrator: "Hazrat Yunus bin Jubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Abi Ghallab Yunus bin Jubair (may Allah be pleased with him):",
    urduText: "<p>Ibn Umar se haiz ki talaq ke baare mein sawaal aur Nabawi ruju ka hukum:</p><ul><li><strong>Hazrat Yunus bin Jubair ne farmaya:</strong> \"Maine Hazrat Ibn Umar se pucha: 'Us shakhs ka kya hukm hai jo apni biwi ko haiz mein talaq de de?' Unhone farmaya: 'Kya tum Ibn Umar ko jaante ho? Ibn Umar ne khud haiz mein talaq de di thi, toh Hazrat Umar ne Nabi (ﷺ) se pucha. Nabi Kareem (ﷺ) ne farmaya: Usey hukm do ke woh ruju kare aur paak hone ke baad faisla kare!' Maine pucha: 'Kya woh talaq shumaar hui thi?' Unhone farmaya: 'Beshak woh talaq shumaar hui thi!'\"</li></ul>",
    englishText: "<p>Ibn `Umar recounting his own case to Yunus bin Jubair regarding divorce during menses:</p><ul><li><strong>Yunus bin Jubair reported:</strong> \"I asked Ibn `Umar about divorcing during menses. He replied: 'Do you know Ibn `Umar? He divorced his wife while menstruating, and `Umar consulted the Prophet. The Prophet ordered him to revoke it until she purified.' I asked: 'Was that divorce counted?' He replied: 'Undoubtedly it was counted!'\"</li></ul>",
    summaryMessage: "Sunnat ke khilaf di gayi talaq bhi waqe ho jaati hai, is liye shariat ke qawaneen seekhna har musalman par lazim hai.",
    summaryMessageEnglish: "An irregular divorce is executed nonetheless, underscoring the urgent necessity of learning religious laws."
  },
  // 9
  {
    id: 9,
    chapterId: 4,
    narrator: "Hazrat Sahl bin Sa'd As-Sa'idi (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Sahl bin Sa`d As-Sa`idi (may Allah be pleased with him):",
    urduText: "<p>Hazrat Uwaimir Al-Ajlani ka Li'an ka masla daryaft karna aur Li'an ke baad teen talaq dena:</p><ul><li><strong>Hazrat Sahl bin Sa'd (رضي الله عنه) ne farmaya:</strong> \"Uwaimir Al-Ajlani ne Asim bin Adi se pucha: 'Agar koi shakhs apni biwi ke sath kisi ghair mard ko paaye toh kya woh usey qatal kar de jiske badle tum usey qisas mein qatal kar do, ya usey kya karna chahiye? Rasoolullah (ﷺ) se pucho!' Asim ne pucha toh Nabi (ﷺ) ne is tarah ke sawalaat ko na-pasand farmaya. Uwaimir khud haazir hue aur arz kiya: 'Ya Rasoolullah! Mera masla hai.' Usi waqt Allah ne <em>Aayat-e-Li'an</em> nazil farmayi! Nabi (ﷺ) ne dono ko bulaya aur masjid mein Li'an karwaya. Jab Li'an mukammal ho gaya toh Uwaimir ne kaha: 'Ya Rasoolullah! Agar main ise apne paas rakhun toh main jhoota thehrunga!' Chunanche unhone Nabi (ﷺ) ke hukm se pehle hi usey teen (3) talaq de kar alag kar diya!\"</li></ul>",
    englishText: "<p>Uwaimir Al-`Ajlani initiating the inquiry leading to the revelation of Li`an and pronouncing triple divorce:</p><ul><li><strong>Sahl bin Sa`d As-Sa`idi (may Allah be pleased with him) narrated:</strong> \"Uwaimir asked `Asim to inquire of the Prophet what a husband should do if finding another man with his wife. The Prophet disliked such inquiries. Uwaimir came personally and presented his grief. Allah then revealed the verses of Li`an! The Prophet summoned the couple to the mosque and administered the mutual oath of condemnation (Li`an). Concluding the oath, Uwaimir said: 'If I retain her, I am a liar!' and pronounced three divorces before the Prophet ordered separation!\"</li></ul>",
    summaryMessage: "Li'an ke zariye jhoote ilzamaat aur qatal-o-gharat se bacha kar shariat ne khandani iffat ko kanooni tahaffuz diya.",
    summaryMessageEnglish: "The legal process of Li`an provides a dignified judicial remedy against slander while terminating failed marriages irrevocably."
  },
  // 10
  {
    id: 10,
    chapterId: 5,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Nabi Kareem (ﷺ) ka apni azwaaj ko ikhtiyar dena (Takhyeer) aur Hazrat Aisha ka Allah aur Rasool ko chun-na:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne humein dunya aur aakhirat ke darmiyan ikhtiyar diya jab <em>Aayat-e-Takhyeer</em> nazil hui: <em>'Ya ayyuhan-nabiyyu qul li-azwajika in kuntunna turidnal-hayatad-dunya...'</em>. Hum sab ne bila-jhijhak Allah aur Uske Rasool (ﷺ) ko chuna; aur hamare is faisle ko talaq shumaar nahi kiya gaya!\"</li></ul>",
    englishText: "<p>The Prophet giving the option of separation (Takhyeer) and the wives unanimously choosing Allah and His Messenger:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"Allah's Messenger (ﷺ) offered us the choice when the Verse of Option was revealed: <em>'O Prophet! Say to your wives: If you desire the life of this world...'</em> (Quran 33:28). Every one of us unequivocally chose Allah and His Messenger (ﷺ); and offering that option was never counted as a divorce!\"</li></ul>",
    summaryMessage: "Azwaaj-e-Mutahharat ne dunya ki aasayishon ke muqable mein fuzoorat aur deen-e-haq ko tarjeeh di.",
    summaryMessageEnglish: "The Mothers of the Believers preferred divine reward and companionship with the Prophet above all worldly luxury."
  },
  // 11
  {
    id: 11,
    chapterId: 5,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Aisha ko walidain se mashware ki naseehat aur foran faisla farmana:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne jab ikhtiyar diya toh mujh se farmaya: 'Aisha! Main tumhare samne ek baat pesh karta hoon, jaldi na karna jab tak apne walidain se mashwara na kar lo.' Maine arz kiya: 'Kya main aapke baare mein apne walidain se mashwara karungi? Main toh Allah, Uske Rasool aur Daare-Aakhirat ko chunti hoon!' Phir tamaam azwaaj ne wahi kiya jo maine kiya!\"</li></ul>",
    englishText: "<p>The Prophet advising `Aisha to consult her parents and her immediate steadfast choice:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"When the Prophet (ﷺ) presented the option, he said: 'I present a matter to you, do not rush until you consult your parents.' I replied: 'Shall I consult my parents concerning you? I choose Allah, His Messenger, and the Abode of the Hereafter!' All other wives followed my decision!\"</li></ul>",
    summaryMessage: "Rasoolullah (ﷺ) ki mohabbat aur qurbat har dunyawi daulat aur aish se badh kar hai.",
    summaryMessageEnglish: "Love for Allah's Messenger transcends all worldly attachments and material considerations."
  },
  // 12
  {
    id: 12,
    chapterId: 5,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Ikhtiyar dene se talaq waqe na hone ki wazahat:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rasoolullah (ﷺ) ne humein ikhtiyar diya aur humne Allah aur Uske Rasool ko chuna; pas yeh ikhtiyar dena koi talaq na tha!\"</li></ul>",
    englishText: "<p>Clarifying that offering the option (Takhyeer) did not constitute divorce:</p><ul><li><strong>`Aisha (may Allah be pleased with her) affirmed:</strong> \"Allah's Messenger (ﷺ) gave us the option and we chose Allah and His Messenger; hence offering that choice was not deemed a divorce!\"</li></ul>",
    summaryMessage: "Shohar ka biwi ko ikhtiyar dena us waqt tak talaq nahi banta jab tak biwi alahdagi ka intekhab na kare.",
    summaryMessageEnglish: "Granting a spouse the option of departure does not effect divorce unless she actively elects separation."
  },
  // 13
  {
    id: 13,
    chapterId: 5,
    narrator: "Hazrat Masrooq (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Masruq (may Allah be pleased with him):",
    urduText: "<p>Hazrat Masrooq ka Hazrat Aisha se Takhyeer ke baare mein sawaal karna:</p><ul><li><strong>Hazrat Masrooq ne farmaya:</strong> \"Maine Hazrat Aisha se pucha ke agar koi shakhs apni biwi ko ikhtiyar de de toh kya hukum hai? Unhone farmaya: 'Nabi Kareem (ﷺ) ne humein ikhtiyar diya tha, kya tumhara khayal hai ke woh talaq thi? Hargiz nahi!'\"</li></ul>",
    englishText: "<p>Masruq asking `Aisha regarding the legal status of spousal options:</p><ul><li><strong>Masruq reported:</strong> \"I asked `Aisha regarding the option; she said: 'The Prophet (ﷺ) gave us the option; do you imagine that it was reckoned as a divorce? Never!'\"</li></ul>",
    summaryMessage: "Fiqhi masail mein Sahaba-e-Kiram ki roshan tafseer ummat ke liye noor-e-hidayat hai.",
    summaryMessageEnglish: "Juristic clarifications from the noble Companions provide unambiguous legal benchmarks."
  },
  // 14
  {
    id: 14,
    chapterId: 4,
    narrator: "Hazrat Nafi' (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Nafi` (may Allah be pleased with him):",
    urduText: "<p>Ek sath teen talaq dene wale par Hazrat Ibn Umar ka sakht tabsera:</p><ul><li><strong>Hazrat Nafi' ne farmaya:</strong> \"Jab Hazrat Ibn Umar (رضي الله عنهما) se us shakhs ke baare mein pucha jata jisne apni biwi ko ek sath teen talaqein de deen, toh woh farmate: 'Kaash tumne ek ya do talaqein di hoteen kyunki Nabi (ﷺ) ne mujhe isi ka hukm diya tha! Lekin agar tumne teen talaqein de deen toh woh aurat ab tumhare liye us waqt tak halal nahi ho sakti jab tak ke woh kisi doosre shohar se ba-qaida nikah na kare!'\"</li></ul>",
    englishText: "<p>Ibn `Umar's stern rebuke against uttering three divorces simultaneously:</p><ul><li><strong>Nafi` reported:</strong> \"Whenever Ibn `Umar was questioned regarding a man who pronounced three divorces at once, he would remark: 'Would that you had given one or two, for the Prophet commanded me to do so! But if you pronounced three, she is permanently unlawful for you until she weds another husband!'\"</li></ul>",
    summaryMessage: "Ek sath teen talaq dena sakht gunaah aur sunnat ke khilaf hai jiske nateejay mein aurat haraam ho jaati hai.",
    summaryMessageEnglish: "Pronouncing three divorces simultaneously is a sinful transgression that irrevocably dissolves marriage."
  },
  // 15
  {
    id: 15,
    chapterId: 4,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>'Hatta tadhooqee usaylatahu' (Mithaas chakhna): Rifa'ah ki mutallaqa aur halala ki sharai shart:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Rifa'ah Al-Qurazi ne apni biwi ko teen qatai talaqein de deen. Usne doosre mard (Abdur Rahman bin Az-Zubair) se nikah kar liya. Phir woh Nabi Kareem (ﷺ) ke paas aayi aur boli: 'Ya Rasoolullah! Uske paas toh kapde ke pallo (chotay phudne) jaisi kamzor shai hai (woh na-mard hai aur sohbat nahi kar sakta)!' Hazrat Abu Bakr aur Khalid bin Sa'eed wahan maujood the. Nabi Kareem (ﷺ) muskuraye aur farmaya: 'Kya tum Rifa'ah ke paas wapas lautna chahti ho? Hargiz nahi! Yahan tak ke doosra shohar tumhari mithaas (lazzat-e-sohbat) chakhe aur tum uski mithaas chakho!'\"</li></ul>",
    englishText: "<p>'Until you taste his sweetness': The essential consummation requirement before remarrying a first husband:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"Rifa`ah al-Qurazi irrevocably divorced his wife thrice. She wed `Abdur-Rahman bin Az-Zubair, then came complaining to the Prophet: 'He possesses nothing more than the fringe of a garment (impotent)!' The Prophet (ﷺ) smiled and declared: 'Do you desire to return to Rifa`ah? No, not until he tastes your sweetness and you taste his sweetness (actual physical consummation occurs)!'\"</li></ul>",
    summaryMessage: "Teen talaq ke baad pehle shohar se nikah usi waqt mumkin hai jab doosre shohar se haqeeqi aur mukammal sohbat ho chuki ho; heela aur masnooi halala laanat ka sabab hai.",
    summaryMessageEnglish: "Remarrying a first husband after three divorces strictly requires genuine, unfeigned consummation with a second spouse."
  },
  // 16
  {
    id: 16,
    chapterId: 7,
    narrator: "Hazrat Sa'eed bin Jubair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated Sa`id bin Jubair (may Allah be pleased with him):",
    urduText: "<p>Biwi ko apne par haraam kehne par kaffara-e-qasam laazim aana:</p><ul><li><strong>Hazrat Sa'eed bin Jubair ne farmaya:</strong> \"Hazrat Abdullah bin Abbas (رضي الله عنهما) ne farmaya: 'Jab koi shakhs apni biwi se kahe ke tu mujh par haraam hai, toh yeh talaq nahi hoti balke ek qasam hoti hai jiska kaffara dena laazim hai!' Phir unhone aayat padhi: <em>'Laqad kaana lakum fee rasoolillahi uswatun hasanah' (Albatta tumhare liye Rasoolullah ki zaat mein behtareen namoona hai)</em>!\"</li></ul>",
    englishText: "<p>Declaring one's wife unlawful deemed an oath requiring expiation rather than divorce:</p><ul><li><strong>Sa`id bin Jubair reported:</strong> \"I heard Ibn `Abbas (may Allah be pleased with them) state: 'If a man declares his wife unlawful for him, it is not a divorce, but an oath requiring expiation (Kaffarah)!' He then cited: <em>'Indeed in the Messenger of Allah you have an excellent example'</em> (Quran 33:21)!\"</li></ul>",
    summaryMessage: "Biwi ko haraam thehrane se nikah nahi toot-ta balke qasam ka kaffara (das miskeeno ko khana) dena padta hai.",
    summaryMessageEnglish: "Pronouncing one's wife unlawful functions as an oath requiring expiation rather than dissolving the marriage."
  },
  // 17
  {
    id: 17,
    chapterId: 8,
    narrator: "Hazrat Ubaid bin Umair (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated `Ubaid bin `Umar (may Allah be pleased with him):",
    urduText: "<p>Hazrat Zainab ke paas shehad peene aur Maghafeer ka shor machane ka waqia:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) Hazrat Zainab ke paas shehad nosh farmate the. Maine aur Hafsa ne aapas mein tawafoq kiya ke jab Aap aayenge toh hum kaheinge ke aap ke munh se Maghafeer ki boo aati hai. Nabi (ﷺ) ne farmaya: 'Maine shehad piya tha aur ab qasam khata hoon ke kabhi nahi piyunga; lekin tum yeh baat kisi ko na batana!' Tab Surah At-Tahreem nazil hui!\"</li></ul>",
    englishText: "<p>The honey incident prompting the oath and subsequent divine revelation of Surat At-Tahrim:</p><ul><li><strong>`Aisha (may Allah be pleased with her) related:</strong> \"The Prophet enjoyed honey at Zainab's dwelling. Hafsa and I conspired to mention the odor of Maghafir. He pledged never to drink honey again and bade us keep it secret, whereupon Surat At-Tahrim descended!\"</li></ul>",
    summaryMessage: "Halal cheezon ko apne par haraam karne ki mumaana'at shariat ki aasanion ka azeem aaina-dar hai.",
    summaryMessageEnglish: "Prohibiting lawful bounties upon oneself is censured under divine law to preserve ease."
  },
  // 18
  {
    id: 18,
    chapterId: 8,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Meethi cheezon aur shehad se Nabi (ﷺ) ki raghbat ka bayaan:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Nabi Kareem (ﷺ) meethi cheezon (halwa) aur shehad ko behad pasand farmate the aur Asr ke baad azwaaj ke paas tashreef le jaate the!\"</li></ul>",
    englishText: "<p>The Prophet's fondness for honey and sweet delicacies:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"Allah's Messenger (ﷺ) was extremely fond of sweets and honey, and would visit his wives after the `Asr prayer!\"</li></ul>",
    summaryMessage: "Meethi aur paakeeza naimaton ko shauq se khana aur ahl-o-khana ki dil-johi karna sunnat-e-mubarak hai.",
    summaryMessageEnglish: "Partaking of wholesome sweets and cultivating domestic joy reflect noble prophetic customs."
  },
  // 19
  {
    id: 19,
    chapterId: 11,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Dil ke waswason aur khayalat ka muaaf hona jab tak zabaan ya amal mein na laye jayein:</p><ul><li><strong>Rasoolullah (ﷺ) ne farmaya:</strong> \"Beshak Allah Ta'ala ne meri ummat ke dilon mein aane wale waswason aur khayalat ko us waqt tak muaaf farma diya hai jab tak ke woh unhein zabaan par na le aayein ya un par amal na kar lein!\"</li></ul>",
    englishText: "<p>Divine forgiveness for unuttered and unacted mental whisperings and thoughts:</p><ul><li><strong>The Prophet (ﷺ) declared:</strong> \"Verily, Allah has forgiven my followers the transient thoughts and whisperings occurring within their minds, as long as they do not utter them aloud or put them into action!\"</li></ul>",
    summaryMessage: "Dil mein talaq ka mehez khayal aane se talaq waqe nahi hoti jab tak ke sareeh alfaaz zabaan se na niklein.",
    summaryMessageEnglish: "Mere passing thoughts of divorce carry no legal weight unless verbally articulated or formally executed."
  },
  // 20
  {
    id: 20,
    chapterId: 11,
    narrator: "Hazrat Jabir bin Abdullah (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Jabir (may Allah be pleased with him):",
    urduText: "<p>Hazrat Ma'iz bin Malik ka iqrar-e-zina aur aqli haalat ki tasdeeq:</p><ul><li><strong>Hazrat Jabir (رضي الله عنهما) ne farmaya:</strong> \"Banu Aslam ke ek shakhs (Ma'iz bin Malik) ne aakar Nabi Kareem (ﷺ) ke samne zina ka iqrar kiya. Nabi (ﷺ) ne un se rukh pher liya. Unhone chaar martaba iqrar kiya toh Aap (ﷺ) ne pucha: 'Kya tu pagal ya majnoon hai?' Unhone kaha: 'Nahi.' Pucha: 'Kya tu shadi-shuda hai?' Kaha: 'Haan.' Chunanche Aap (ﷺ) ne un par rajam ki hadd qayam farmaayi!\"</li></ul>",
    englishText: "<p>Ma`iz confessing adultery and the Prophet investigating mental sanity:</p><ul><li><strong>Jabir (may Allah be pleased with him) reported:</strong> \"A man from Banu Aslam came to the mosque confessing adultery. The Prophet turned away repeatedly until the man confessed four times. The Prophet asked: 'Are you afflicted with insanity?' He answered: 'No.' He asked: 'Are you married?' He said: 'Yes.' Thereupon the Prophet ordered the prescribed sentence of stoning executed!\"</li></ul>",
    summaryMessage: "Hadd ya talaq ke nafiz hone ke liye aqal-o-hawaas ka sahih hona bunyadi shart hai; pagal-pan mein koi hukm laagu nahi hota.",
    summaryMessageEnglish: "Mental sanity and conscious capacity are indispensable prerequisites for the execution of legal sentences and divorces."
  },
  // 21
  {
    id: 21,
    chapterId: 11,
    narrator: "Hazrat Abu Huraira (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Abu Huraira (may Allah be pleased with him):",
    urduText: "<p>Ma'iz bin Malik ke iqrar aur aqli sehat ki tehqeeq ka doosra tareeq:</p><ul><li><strong>Hazrat Abu Huraira (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne chaar martaba iqrar sunne ke baad pucha: 'Kya is shakhs ko junoon (deewangi) hai?' Logon ne arz kiya: 'Nahi ya Rasoolullah! Iski aqal bilkul theek hai.' Chunanche shariat ke mutabiq un par faisla nafiz hua!\"</li></ul>",
    englishText: "<p>Corroboration regarding the verification of sound mind prior to legal sanction:</p><ul><li><strong>Abu Huraira (may Allah be pleased with him) narrated:</strong> \"Upon hearing the fourfold confession, the Prophet inquired if the man suffered from insanity; his community affirmed he was fully rational. The legal sentence was consequently carried out!\"</li></ul>",
    summaryMessage: "Bina hosh-o-hawaas ya junoon ki haalat mein diya gaya iqrar ya talaq shar'an motabar nahi hota.",
    summaryMessageEnglish: "Statements uttered during episodes of mental impairment or insanity carry zero legal validity in Islam."
  },
  // 22
  {
    id: 22,
    chapterId: 12,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Islam ka pehla Khula: Hazrat Thabit bin Qais ki biwi ka bagh wapas karke alahdagi lena:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Hazrat Thabit bin Qais ki biwi (Jamila bint Salool) Rasoolullah (ﷺ) ki khidmat mein aayin aur arz kiya: 'Ya Rasoolullah! Main Thabit ke akhlaaq ya unke deen par koi aib nahi lagati, lekin main Musalman hote hue (un se na-pasandagi ki wajah se) na-shukri aur kufraan-e-nemat mein mubtala hone se darti hoon!' Rasoolullah (ﷺ) ne farmaya: 'Kya tu uska bagh (jo usne mahr mein diya tha) usey wapas lauta sakti hai?' Unhone arz kiya: 'Jee haan!' Nabi Kareem (ﷺ) ne Hazrat Thabit se farmaya: 'Bagh qubool kar lo aur usey ek talaq de do!'\"</li></ul>",
    englishText: "<p>The first Khul` in Islam: The wife of Thabit bin Qais returning his orchard for dissolution:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) reported:</strong> \"The wife of Thabit bin Qais came to Allah's Messenger (ﷺ) saying: 'O Messenger of Allah! I do not reproach Thabit for any flaw in his character or religion, but as a Muslim woman I fear committing ungrateful conduct (by disliking to live with him)!' Allah's Messenger (ﷺ) asked: 'Will you return his garden that he gave you as Mahr?' She answered: 'Yes!' The Prophet (ﷺ) instructed Thabit: 'Accept the garden and grant her a single divorce!'\"</li></ul>",
    summaryMessage: "Aurat ko agar shohar ke sath nibah na ho sake toh woh mahr wapas karke Khula lene ka poora sharai haq rakhti hai.",
    summaryMessageEnglish: "Islam grants women the definitive legal right to seek Khul` (judicial divorce) by returning the bridal endowment."
  },
  // 23
  {
    id: 23,
    chapterId: 12,
    narrator: "Hazrat Ikrimah (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated `Ikrima (may Allah be pleased with him):",
    urduText: "<p>Bagh wapas lene ki shart par Khula ka doosra tareeq:</p><ul><li><strong>Hazrat Ikrimah ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne Thabit bin Qais ki biwi se farmaya: 'Kya tu uska bagh wapas karegi?' Unhone kaha: 'Haan.' Chunanche Aap (ﷺ) ne unke darmiyan fasakh-e-nikah farmaya!\"</li></ul>",
    englishText: "<p>Alternative transmission regarding the return of the orchard during Khul`:</p><ul><li><strong>`Ikrima reported:</strong> \"The Prophet (ﷺ) asked Thabit's wife: 'Will you return his orchard?' She agreed, whereupon the marital dissolution was formalized!\"</li></ul>",
    summaryMessage: "Khula mein mahr ki wapsi par shohar ko bila-waja inkaar nahi karna chahiye.",
    summaryMessageEnglish: "Upon the return of the agreed dowry, a husband must not stubbornly obstruct an amicable Khul`."
  },
  // 24
  {
    id: 24,
    chapterId: 12,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Aurat ka shohar ke sath rehne ki taaqat na rakhne par Khula talab karna:</p><ul><li><strong>Hazrat Ibn Abbas ne farmaya:</strong> \"Thabit ki biwi ne arz kiya: 'Main uske sath zindagi guzaarne ki taaqat nahi rakhti.' Nabi (ﷺ) ne farmaya: 'Uska bagh wapas kar do.' Unhone wapas kar diya aur alahdagi anjam paayi!\"</li></ul>",
    englishText: "<p>Dissolving marriage due to emotional incompatibility through Khul`:</p><ul><li><strong>Ibn `Abbas reported:</strong> \"Thabit's wife stated: 'I cannot endure living with him.' The Prophet (ﷺ) said: 'Return his garden.' She returned it and the separation was effected!\"</li></ul>",
    summaryMessage: "Zabardasti rishte ko qayam rakhne ke bajaye azaadi ke sath alahdagi behtar hai.",
    summaryMessageEnglish: "Dissolving an unsustainable union honorably is far superior to forced domestic misery."
  },
  // 25
  {
    id: 25,
    chapterId: 12,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Thabit bin Qais bin Shammas ke bagh ko lauta kar Khula ka anjaam:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Jamila ne arz kiya ke main Islam mein kufr (shohar ki na-farmani) se darti hoon. Nabi (ﷺ) ne bagh wapas karwake unka nikah khatam farmaya!\"</li></ul>",
    englishText: "<p>Reaffirming the noble motivation to avoid ingratitude leading to Khul`:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) related:</strong> \"Jamila pleaded that she feared falling into sinful disobedience within Islam. The Prophet (ﷺ) ordered the orchard returned and dissolved the marriage!\"</li></ul>",
    summaryMessage: "Deeni taqwa aur gunaah se bachne ki niyat se Khula talab karna shariat mein bilkul jaiz hai.",
    summaryMessageEnglish: "Seeking Khul` to preserve religious piety and avoid sinful discord is completely legitimate."
  },
  // 26
  {
    id: 26,
    chapterId: 12,
    narrator: "Hazrat Ikrimah (رحمة الله عليه) se riwayat hai:",
    narratorEnglish: "Narrated `Ikrima (may Allah be pleased with him):",
    urduText: "<p>Hazrat Jamila ke waqia-e-Khula ka mukammal hawalat:</p><ul><li><strong>Hazrat Ikrimah ne farmaya:</strong> \"Hazrat Jamila bint Salool ne Rasoolullah (ﷺ) ke faisle ke mutabiq apna bagh wapas diya aur ba-waqar tareeqe se alahdagi haasil ki!\"</li></ul>",
    englishText: "<p>Comprehensive reference to Jamila's landmark case of Khul`:</p><ul><li><strong>`Ikrima narrated:</strong> \"Jamila surrendered the orchard in compliance with the prophetic ruling, securing an honorable dissolution!\"</li></ul>",
    summaryMessage: "Islami qanoon ne aurat ko ghulami ke bandhanon se nikaal kar insaaf bakhsha.",
    summaryMessageEnglish: "Islamic jurisprudence emancipated women by granting them clear legal exit from unbearable marriages."
  },
  // 27
  {
    id: 27,
    chapterId: 13,
    narrator: "Hazrat Miswar bin Makhrama (رضي الله عنه) se riwayat hai:",
    narratorEnglish: "Narrated Al-Miswar bin Makhrama Az-Zuhri (may Allah be pleased with him):",
    urduText: "<p>Banu Al-Mugheera ki darkhwast par Nabi Kareem (ﷺ) ka minbar par khutba:</p><ul><li><strong>Hazrat Miswar bin Makhrama (رضي الله عنه) ne farmaya:</strong> \"Nabi Kareem (ﷺ) ne minbar par farmaya: 'Banu Al-Mugheera ne Ali bin Abi Talib se apni beti ke nikah ki ijazat maangi, main hargiz ijazat nahi deta! Fatima meri jaan ka tukda hai, jo usey dukh deta hai woh mujhe dukh deta hai!'\"</li></ul>",
    englishText: "<p>The Prophet protecting Fatima's domestic peace from the pulpit:</p><ul><li><strong>Al-Miswar bin Makhrama reported:</strong> \"The Prophet (ﷺ) proclaimed from the pulpit: 'Banu Al-Mughira sought leave to marry their daughter to `Ali; I grant no permission! Fatima is a piece of me: whatever grieves her grieves me!'\"</li></ul>",
    summaryMessage: "Syeda Fatima ki shaan aur unke dukh-dard ka lihaz rakhna Nabi (ﷺ) ke azeem tareen ahkaam mein se hai.",
    summaryMessageEnglish: "Safeguarding Fatima's emotional serenity was an essential facet of honoring the Prophet's household."
  },
  // 28
  {
    id: 28,
    chapterId: 15,
    narrator: "Ummul Momineen Hazrat Aisha (رضي الله عنها) se riwayat hai:",
    narratorEnglish: "Narrated `Aisha (may Allah be pleased with her):",
    urduText: "<p>Hazrat Bareera ko aazadi ke baad ghulaam shohar se alahdagi ka ikhtiyar milna:</p><ul><li><strong>Hazrat Aisha (رضي الله عنها) ne farmaya:</strong> \"Jab Bareera ko aazad kiya gaya toh unka shohar (Mugheeth) abhi ghulaam tha. Rasoolullah (ﷺ) ne unhein ikhtiyar diya ke woh chahein toh unke nikah mein rahein ya alag ho jayein; unhone alahdagi chun li!\"</li></ul>",
    englishText: "<p>Barira exercising her legal right to dissolve marriage with her enslaved husband upon freedom:</p><ul><li><strong>`Aisha (may Allah be pleased with her) reported:</strong> \"When Barira was manumitted, her husband Mughith was still enslaved. The Prophet (ﷺ) granted her the choice to remain married or annul the union, and she opted for separation!\"</li></ul>",
    summaryMessage: "Ghulami se aazadi milte hi aurat ko apne sabqa nikah ke baare mein sharai ikhtiyar mil jata hai.",
    summaryMessageEnglish: "Emancipation endows a former bondwoman with full autonomy over her prior marital commitments."
  },
  // 29
  {
    id: 29,
    chapterId: 15,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Mugheeth ke ghulaam hone ki shahadat:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Maine Bareera ke shohar (Mugheeth) ko dekha ke woh ek ghulaam the!\"</li></ul>",
    englishText: "<p>Ibn `Abbas attesting to Mughith's status as an enslaved man:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) stated:</strong> \"I saw him (Barira's husband Mughith) and he was indeed an enslaved man!\"</li></ul>",
    summaryMessage: "Aazad aur ghulaam ke darmiyan kufu (barabari) na hone ki wajah se aazad aurat ko sharai ikhtiyar milta hai.",
    summaryMessageEnglish: "Social disparity between free and enslaved statuses warrants the legal option of dissolution."
  },
  // 30
  {
    id: 30,
    chapterId: 15,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Mugheeth ka Madinah ki galiyon mein Bareera ke peeche rote hue ghoomna:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Mugheeth falaan khandan ke ghulaam the. Main goya ab bhi unhein dekh raha hoon ke woh Madinah ki galiyon mein Bareera ke peeche peeche rote hue chal rahe the!\"</li></ul>",
    englishText: "<p>Mughith weeping behind Barira through the thoroughfares of Medina:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) related:</strong> \"Mughith was a slave of such-and-such clan; it is as though I still see him weeping behind Barira through the streets of Medina!\"</li></ul>",
    summaryMessage: "Mohabbat ki shiddat ke bawajood shariat ne aurat ki razamandi aur ikhtiyar ko bar-tar rakha.",
    summaryMessageEnglish: "Notwithstanding deep affection, Islamic law upholds a woman's free will without emotional coercion."
  },
  // 31
  {
    id: 31,
    chapterId: 16,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Mugheeth ki daadhi par aansoo behna aur unka haal-e-zaar:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Bareera ke shohar sia-faam ghulaam Mugheeth the. Main ab bhi unhein dekh raha hoon ke unki daadhi par aansoo beh rahe the aur woh Bareera ke peeche chal rahe the!\"</li></ul>",
    englishText: "<p>Tears streaming down Mughith's beard in desperate yearning:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) reported:</strong> \"Barira's husband was a black slave named Mughith; I can still visualize tears flowing copiously down his beard as he followed her!\"</li></ul>",
    summaryMessage: "Insani jazbaat ki kashmakash mein bhi shariat ke qanoon aur adl ka qayam laazmi rehta hai.",
    summaryMessageEnglish: "Divine justice and legal rights remain sovereign above personal emotional turmoil."
  },
  // 32
  {
    id: 32,
    chapterId: 16,
    narrator: "Hazrat Abdullah bin Abbas (رضي الله عنهما) se riwayat hai:",
    narratorEnglish: "Narrated Ibn `Abbas (may Allah be pleased with them):",
    urduText: "<p>Nabi Kareem (ﷺ) ka Mugheeth ke liye sifarish farmana aur Bareera ka adab ke sath inkaar karna:</p><ul><li><strong>Hazrat Ibn Abbas (رضي الله عنهما) ne farmaya:</strong> \"Mugheeth Bareera ke peeche rote hue jaa rahe the aur unki daadhi aansuon se tar thi. Nabi Kareem (ﷺ) ne apne chacha Hazrat Abbas se farmaya: 'Aye Abbas! Kya tumhein Mugheeth ki Bareera se be-panah mohabbat aur Bareera ki Mugheeth se na-pasandagi par tajjub nahi hota?' Phir Nabi Kareem (ﷺ) ne Bareera se (sifarish ke taur par) farmaya: 'Kaash tum uske paas wapas laut jaateen (kyunki woh tumhara shohar tha aur tumhare bache ka baap hai)!' Bareera ne arz kiya: 'Ya Rasoolullah! Kya aap mujhe hukm de rahe hain?' Aap (ﷺ) ne farmaya: 'Nahi, main toh sirf sifarish kar raha hoon!' Bareera ne arz kiya: 'Toh mujhe uski koi zaroorat nahi hai!'\"</li></ul>",
    englishText: "<p>The Prophet interceding on Mughith's behalf and Barira respectfully declining:</p><ul><li><strong>Ibn `Abbas (may Allah be pleased with them) narrated:</strong> \"Mughith trailed behind Barira weeping with tears drenching his beard. The Prophet (ﷺ) remarked to his uncle `Abbas: 'O `Abbas! Are you not astonished at Mughith's intense love for Barira and Barira's aversion to Mughith?' The Prophet (ﷺ) then interceded gently with Barira: 'Would that you returned to him!' Barira inquired: 'O Messenger of Allah! Are you commanding me?' He answered: 'No, I am merely interceding.' She responded: 'Then I have no need for him!'\"</li></ul>",
    summaryMessage: "Nabi Kareem (ﷺ) ne sifarish farmayi magar aurat par koi jabr na kiya; deen-e-Islam mein aurat ki aazad marzi ka kamil ehtiram hai.",
    summaryMessageEnglish: "The Prophet interceded compassionately without coercion, honoring a woman's ultimate freedom of choice."
  }
];

// Write out to scripts/b68-data-part1.mjs
const fileContent = `// Book 68 Part 1 Data (Hadiths 1-32)
export const b68Part1Hadiths = ${JSON.stringify(part1Hadiths, null, 2)};
`;

fs.writeFileSync('scripts/b68-data-part1.mjs', fileContent, 'utf8');
console.log('Successfully written b68-data-part1.mjs with', part1Hadiths.length, 'hadiths');

