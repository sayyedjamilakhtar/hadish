// scripts/curated-b8.mjs
// Curated Hadiths 1 to 24 for Sahih Muslim Book 8 (The Book of Prayer - Two Eids / كتاب صلاة العيدين)
import fs from 'fs';

const rawHadiths = JSON.parse(fs.readFileSync('scratch/sunnah_b8_hadiths.json', 'utf8'));

export const curatedB8Hadiths = [
  {
    id: 1,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:</p><ul><li><strong>Khutba Se Pehle Namaz:</strong> "Maine Rasoolullah (ﷺ), Sayyidina Abu Bakr, Umar aur Uthman (رضي الله عنهم) ke sath Eid-ul-Fitr ki namaz ada ki; yeh sabhi buzurg khutbah se pehle namaz padhte the, phir khutbah irshad farmate the."</li><li><strong>Khawateen Ki Taraf Tashreef-Aawari:</strong> "Phir Nabi Kareem (ﷺ) mimbar se neeche tashreef laye aur mardon ko haath ke ishare se baithne ka hukm farmate hue logon ki safon ko cheerte hue khawateen ke paas pohche; Sayyidina Bilal (رضي الله عنه) Aapke humrah the."</li><li><strong>Bai'at Aur Sadqah Ki Targheeb:</strong> "Aapne Surah Al-Mumtahanah ki aayat {يَا أَيُّهَا النَّبِيُّ إِذَا جَاءَكَ الْمُؤْمِنَاتُ...} tilawat farmai aur khawateen se farmaya: 'Kya tum is ahad par qayem ho?' Ek aurat ne arz kiya: 'Haan, ya Rasoolullah!' Phir Aapne farmaya: 'Sadqah do!' Chunanche Sayyidina Bilal ne apna kapda phela diya aur aurtein apni baaliyan, angoothiyan aur chhallay Bilal ke kapde mein daalne lageen."</li></ul>`,
    summaryMessage: "Eidain ki namaz khutbah se pehle ada ki jaati hai, aur imam ko chahiye ke wo khawateen ko deeni naseehat aur sadqah ki targheeb de.",
    summaryMessageEnglish: "Eid prayer strictly precedes the sermon, and the Imam should deliver spiritual counsel and encourage charity directly to women."
  },
  {
    id: 2,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se doosri sanad se:</p><ul><li><strong>Imam Par Khawateen Ko Wa'z Karne Ki Zimmedari:</strong> "Ibn Juraij ne Ata se daryaft kiya: 'Kya aaj bhi imam par yeh haq banta hai ke wo khawateen ke paas jakar unhe naseehat kare jaisa ke Nabi (ﷺ) ne farmaya?' Ata ne farmaya: 'Beshak yeh imam par lazim hai, bhala wo aisa kyun na karein?!'\"</li></ul>`,
    summaryMessage: "Khawateen ki taleem-o-tarbiyat aur deeni naseehat imam ki ahem tareen shar'i zimmedariyon mein shamil hai.",
    summaryMessageEnglish: "Imparting spiritual guidance and reminders to women remains a vital communal responsibility incumbent upon religious leaders."
  },
  {
    id: 3,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se:</p><ul><li><strong>Bila Azaan Wa Iqamat Namaz:</strong> "Main Eid ke din Rasoolullah (ﷺ) ke sath namaz mein hazir hua; Aapne khutbah se pehle bila azaan aur bila iqamat namaz shuru farmai."</li><li><strong>Taqwa Aur Nasihat:</strong> "Phir Aap Sayyidina Bilal par sahara lete hue khade hue, Allah ke taqwa aur ita'at ki takeed farmai aur logon ko aakhirat ki yaad dilayi."</li><li><strong>Khawateen Ko Sadqah Ka Hukm:</strong> "Phir Aap khawateen ki taraf tashreef le gaye aur farmaya: 'Aye aurton ki jama'at! Sadqah kiya karo, kyunke maine dekha hai ke tum jahannam ka aksar indhan (fuel) bano gi!' Ek siyah rukhsaar wali aurat ne daryaft kiya: 'Kyun, ya Rasoolullah?' Aapne farmaya: 'Kyunke tum shikwa-shikayat zyada karti ho aur shohar ki na-shukri karti ho.' Yeh sun kar khawateen ne foran apne zewraat Bilal ki chaadar mein daalna shuru kar diye."</li></ul>`,
    summaryMessage: "Sadqah azaab-e-jahannam se bachne ka behtareen dhaal hai, aur shohar ki na-shukri se bachna aurat ke imaan ki salamti hai.",
    summaryMessageEnglish: "Charity shields believers from punitive hellfire, while gratitude toward one's spouse preserves spiritual righteousness."
  },
  {
    id: 4,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Jabir bin Abdullah (رضي الله عنه) se doosri sanad se:</p><ul><li><strong>Misl Riwayat (Bila Azaan Wa Iqamat):</strong> "Jabir (رضي الله عنه) ne bayan kiya ke Nabi Kareem (ﷺ) ne Eid ki namaz bina kisi azaan ya iqamat ke shuru farmai aur baad mein khawateen ko dars-o-naseehat farma kar sadqa lene ka ahtemam farmaya."</li></ul>`,
    summaryMessage: "Eidain mein na azaan hoti hai aur na iqamat; namaz ka aaghaz seedhe takbeer-e-tehreema se hota hai.",
    summaryMessageEnglish: "Eid prayers are divinely instituted without either call to prayer or iqamah, commencing directly with takbir."
  },
  {
    id: 5,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Abdullah bin Abbas aur Sayyidina Jabir bin Abdullah al-Ansari (رضي الله عنهم) se:</p><ul><li><strong>Azaan Ki Nafi:</strong> "Unhone bayan kiya ke na to Eid-ul-Fitr ke din azaan di jaati thi aur na hi Eid-ul-Adha ke din koi azaan pukaari jaati thi."</li></ul>`,
    summaryMessage: "Dono Eidon mein azaan na hona sunnat-e-mutawatirah se saabit hai; isme kisi qism ki nayi azaan ijaad karna mana hai.",
    summaryMessageEnglish: "The total absence of azan during both Fitr and Adha celebrations is solidly substantiated by authentic consensus."
  },
  {
    id: 6,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Ata (رحمة الله عليه) se:</p><ul><li><strong>Ibn az-Zubair (رضي الله عنه) Ko Naseehat:</strong> "Ata ne bayan kiya ke jab Sayyidina Abdullah bin az-Zubair ne khilafat sambhali to Sayyidina Ibn Abbas ne unhe paigham bheja: 'Eid ke din azaan nahi di jaati, aur azaan dena biddat hai.' Chunanche Ibn az-Zubair ne us din azaan nahi karwayi."</li></ul>`,
    summaryMessage: "Deen ke ma'moolat mein Sahaba sunnat-e-nabawi par sakhti se qayam rahe aur biddat ko foran rok diya.",
    summaryMessageEnglish: "The Companions vigilantly guarded ritual purity against novelties, ensuring no unauthorized call was added to Eid."
  },
  {
    id: 7,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Jabir bin Samurah (رضي الله عنه) se:</p><ul><li><strong>Baar-Baar Namaz Padhne Ka Tajruba:</strong> "Maine Rasoolullah (ﷺ) ke sath Eid ki namaz ek ya do martaba nahi balki muta'addid baar padhi; na usme azaan hoti thi aur na hi koi iqamat."</li></ul>`,
    summaryMessage: "Rasoolullah (ﷺ) ke mudawamat (lagatar ma'mool) se saabit hai ke Eid ki namaz hamesha azaan o iqamat ke baghair hui.",
    summaryMessageEnglish: "Repeated first-hand observation confirms that the Prophet's Eid services consistently lacked both azan and iqamah."
  },
  {
    id: 8,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:</p><ul><li><strong>Khulafa-e-Rashideen Ka Ma'mool:</strong> "Rasoolullah (ﷺ), Sayyidina Abu Bakr Siddiq aur Sayyidina Umar Farooq (رضي الله عنهم) hamesha dono Eidon ki namaz khutbah se pehle ada farmate the."</li></ul>`,
    summaryMessage: "Eid ki namaz ko khutba se pehle rakhna sunnat-e-nabawi aur aasaar-e-sahaba se qat'i taur par saabit hai.",
    summaryMessageEnglish: "Executing the two units of prayer prior to the sermon stands as the immutable precedent of the Prophet and his Caliphs."
  },
  {
    id: 9,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidina Abu Sa'id al-Khudri (رضي الله عنه) se:</p><ul><li><strong>Musalla (Eidgah) Ki Taraf Rawangi:</strong> "Rasoolullah (ﷺ) Eid-ul-Fitr aur Eid-ul-Adha ke din eidgah (khule maidan) tashreef le jaate the. Sab se pehli cheez jo Aap shuru farmate wo namaz thi; phir Aap namaz se farigh hokar logon ke samne rukh karke khade hote the jabke log apni safon par baithe rehte the."</li><li><strong>Marwan Ki Tabdeeli Par Radd:</strong> "Tariq bin Shihab bayan karte hain ke Marwan ne mimbar nikalwaya aur namaz se pehle khutbah dena chaha, to Sayyidina Abu Sa'id al-Khudri ne uska haath pakad kar kheencha aur farmaya: 'Khuda ki qasam tumne sunnat badal daali hai!'\"</li></ul>`,
    summaryMessage: "Eid ki namaz khule maidan (eidgah) mein ada karna sunnat hai, aur khutbah ko namaz se pehle karna sunnat ke khilaf hai.",
    summaryMessageEnglish: "Praying in an open outdoor musalla is prophetic sunnah, and transposing the sermon ahead of prayer violates authentic tradition."
  },
  {
    id: 10,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidah Umm Atiyyah (رضي الله عنها) se:</p><ul><li><strong>Khawateen Ki Haziri Ka Hukm:</strong> "Hamein Rasoolullah (ﷺ) ne hukm farmaya ke hum dono Eidon mein parda-nasheen kunwari ladkiyon aur haaiza (mahwaari wali) khawateen ko bhi eidgah lekar jayein taake wo musalmanon ki dua aur bhalai mein shareek hon."</li><li><strong>Haaiza Khawateen Ka Alag Rehna:</strong> "Albata haaiza auratein namaz ki jagah (musalla) se thoda alag rehti theen."</li><li><strong>Jilbab (Chadar) Na Hone Ka Mas'ala:</strong> "Ek aurat ne arz kiya: 'Aye Allah ke Rasool! Agar hum mein se kisi ke paas chadar (jilbab) na ho to?' Aapne farmaya: 'Uski behen use apni chadar pehana de (ya aariatan de de).'\"</li></ul>`,
    summaryMessage: "Eid ke din khawateen ka eidgah aakar musalmanon ke ijtema aur dua mein shareek hona nihayat pasandeeda aur ba-barkat hai.",
    summaryMessageEnglish: "Women, including those excused from prayer due to menses, are warmly invited to attend the Eid gathering to witness the supplications."
  },
  {
    id: 11,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidah Umm Atiyyah (رضي الله عنها) se doosri sanad se:</p><ul><li><strong>Khawateen Ki Barkat-e-Eid:</strong> "Umm Atiyyah se marwi hai ke Rasoolullah (ﷺ) ne farmaya ke khawateen eidgah hazir hon taake wo is azeem din ki barkaat aur maghfirat ki duaon se hissa paayein."</li></ul>`,
    summaryMessage: "Eid ka din aam maghfirat aur rehmat ka din hai jisme mard aur khawateen sabhi ko roohani fayda haasil karna chahiye.",
    summaryMessageEnglish: "The day of Eid manifests universal forgiveness and mercy, encouraging all community members to partake in divine favor."
  },
  {
    id: 12,
    chapterNum: 1,
    hinglishText: `<p>Riwayat hai: Sayyidah Umm Atiyyah (رضي الله عنها) se Hafsah bint Sirin ke zariye:</p><ul><li><strong>Hafsah Ka Sawal:</strong> "Hafsah bint Sirin ne kaha: 'Hum parda-nasheen ladkiyon ko bahar nikalne se rokte the, yahan tak ke ek khatoon aayi aur unhone bataya ke unke behnoi ne Rasoolullah (ﷺ) ke sath 12 ghazwaat kiye the.'\"</li><li><strong>Nabi (ﷺ) Ka Wurood:</strong> \"Rasoolullah (ﷺ) se poocha gaya to Aapne farmaya: 'Haaiza aur kunwari auratein sabhi bahar niklein, bhalai aur duaon mein shareek hon, magar haaiza khawateen namaz ki jagah se faasle par rahein.'\"</li></ul>`,
    summaryMessage: "Shar'i hudood mein rehte hue khawateen ka deeni ijtema'at mein hissa lena nabi-e-kareem ki ba-qaeda hidayaat ka hissa hai.",
    summaryMessageEnglish: "Within proper bounds of modesty, female participation in communal religious festivals is fully authorized by prophetic teachings."
  },
  {
    id: 13,
    chapterNum: 2,
    hinglishText: `<p>Riwayat hai: Sayyidina Abdullah bin Abbas (رضي الله عنهما) se:</p><ul><li><strong>Eidgah Mein Sirf Do Rakat:</strong> "Nabi Kareem (ﷺ) Eid-ul-Fitr ya Eid-ul-Adha ke din eidgah tashreef le gaye aur sirf do (2) rakat namaz ada farmai; Aapne na is se pehle koi nafl padhi aur na iske baad koi namaz ada farmai."</li><li><strong>Khawateen Ko Sadqah Ki Nasihat:</strong> "Phir Aap Sayyidina Bilal ke sath khawateen ke paas tashreef le gaye aur unhe sadqah ka hukm diya, chunanche aurtein apne haar aur baaliyan sadqa karne lageen."</li></ul>`,
    summaryMessage: "Eidgah ke khule maidan mein Eid ki namaz se pehle ya baad mein koi nafl ya sunnat namaz mashroo' nahi hai.",
    summaryMessageEnglish: "No supererogatory prayer is prescribed at the Eid outdoor prayer site either before or after the obligatory two units."
  },
  {
    id: 14,
    chapterNum: 3,
    hinglishText: `<p>Riwayat hai: Sayyidina Abdullah bin Umar (رضي الله عنهما) se:</p><ul><li><strong>Umar (رضي الله عنه) Ka Sawal:</strong> "Sayyidina Umar bin al-Khattab (رضي الله عنه) ne Sayyidina Abu Waqid al-Laythi (رضي الله عنه) se daryaft farmaya: 'Rasoolullah (ﷺ) Eid-ul-Adha aur Eid-ul-Fitr ki namaz mein kaun si suraten tilawat farmaya karte the?'\"</li><li><strong>Surah Qaf Aur Al-Qamar:</strong> \"Abu Waqid al-Laythi ne jawab diya: 'Aap (ﷺ) pehli rakat mein {ق وَالْقُرْآنِ الْمَجِيدِ} (Surah Qaf) aur doosri rakat mein {اقْتَرَبَتِ السَّاعَةُ وَانْشَقَّ الْقَمَرُ} (Surah Al-Qamar) padha karte the.'\"</li></ul>`,
    summaryMessage: "Eidain ki namaz mein Surah Qaf aur Surah Al-Qamar ki tilawat karna masnoon aur nihayat azeem fazilat ka sabab hai.",
    summaryMessageEnglish: "Reciting Surah Qaf and Surah al-Qamar during the two Eid prayers constitutes an authentic and cherished prophetic sunnah."
  },
  {
    id: 15,
    chapterNum: 3,
    hinglishText: `<p>Riwayat hai: Sayyidina Abu Waqid al-Laythi (رضي الله عنه) se doosri sanad se:</p><ul><li><strong>Misl Riwayat (Tilawat-e-Eid):</strong> \"Ubaidullah se marwi hai ke Abu Waqid al-Laythi ne Sayyidina Umar ko aagah farmaya ke Nabi Kareem (ﷺ) Eidain ki namaz mein Surah Qaf aur Surah Al-Qamar padha karte the.\"</li></ul>`,
    summaryMessage: "In dono suraton mein qiyamat, hisab-o-kitab aur qudrat-e-ilahia ke azeem dalael hain jo Eid ke aalmi ijtema ke mutabiq hain.",
    summaryMessageEnglish: "Surah Qaf and Surah al-Qamar detail the resurrection and divine omnipotence, perfectly aligning with large communal assemblies."
  },
  {
    id: 16,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضي الله عنها) se:</p><ul><li><strong>Sayyidina Abu Bakr (رضي الله عنه) Ki Aamad:</strong> \"Sayyidina Abu Bakr Siddiq mere ghar tashreef laye jabke mere paas Ansar ki do bachiyan un giton ko gaa rahi theen jo Ansar ne Youm-e-Bu'ath (jung-e-bu'ath) ke din gaaye the; aur wo peshawar ganewaliyan nahi theen.\"</li><li><strong>Mizmar-ush-Shaitan Ka Radd:</strong> \"Abu Bakr (رضي الله عنه) ne farmaya: 'Kya Rasoolullah (ﷺ) ke ghar mein shaitan ki bansuri (mizmar)?!' Yeh Eid ka din tha.\"</li><li><strong>Farman-e-Mustafa (ﷺ):</strong> \"Rasoolullah (ﷺ) ne farmaya: 'Aye Abu Bakr! Har qawm ki ek eid hoti hai, aur yeh aaj hamari Eid hai (lihaza inhe mat roko).'\"</li></ul>`,
    summaryMessage: "Eid ke din shar'i hudood mein rehte hue bachi-on ka geet gana ya khushi manana jaiz aur nabi-e-kareem ki taraf se manzoor shuda rukhsaat hai.",
    summaryMessageEnglish: "Innocent celebratory singing by young girls on Eid is a sanctioned concession embodying festive relief and joy in Islam."
  },
  {
    id: 17,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضI الله عنها) se Hisham ke zariye:</p><ul><li><strong>Misl Riwayat (Youm-e-Bu'ath Ke Geet):</strong> \"Do bachiyan daf (tambourine) baja kar bu'ath ke roz ke bahaduri ke ash'ar gaa rahi theen jab Abu Bakr ne danta to Huzoor (ﷺ) ne unhe ijazat ata farmai.\"</li></ul>`,
    summaryMessage: "Jang-o-shuja'at ke ash'ar baghair fahash alfaz ke Eid par gana shar'an jaiz hai.",
    summaryMessageEnglish: "Vocalizing non-vulgar poems commemorating courage on Eid days falls within approved lawful merriment."
  },
  {
    id: 18,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضي الله عنها) se doosri sanad se:</p><ul><li><strong>Nabi (ﷺ) Ka Chehra-e-Anwar Kholna:</strong> \"Jab Abu Bakr ne bachiyon ko danta to Rasoolullah (ﷺ) ne apne chehre se chaadar hata kar farmaya: 'Inhe chhod do Abu Bakr, kyunke yeh khushi ke din (ayyam-e-eid) hain.'\"</li></ul>`,
    summaryMessage: "Islam deen-e-fitrat hai jo ehtejaaj aur khushi ke mawaqe par dil-joee aur tawazun sikhata hai.",
    summaryMessageEnglish: "Islam embraces human nature, balancing solemn devotion with legitimate communal recreation during festivals."
  },
  {
    id: 19,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضي الله عنها) se:</p><ul><li><strong>Habshiyon Ka Kartab Dekhna:</strong> \"Rasoolullah (ﷺ) ne mujhe apni chadar ke parde mein chhupaya jabke main masjid ke sehan mein Habshiyon ke nezon (harbah) ke jangi khel aur kartab dekh rahi thi, yahan tak ke main khud dekh kar sair ho gayi.\"</li><li><strong>Jawani Ki Khwahish Ka Lehaaz:</strong> \"Sayyidah Aisha farmati hain: 'Khel-kood ki shauqeen no-umar ladki ki khwahish ka andaza karo (ke Huzoor ne kitna sabr aur shafaqat se intezar farmaya).'\"</li></ul>`,
    summaryMessage: "Nabi Kareem (ﷺ) ka apni ahliah ke sath nihayat shafaqat, muhabbat aur narmi ka sulook dunya ke liye behtareen namoona hai.",
    summaryMessageEnglish: "The Prophet's profound patience and affection in accommodating his young wife's harmless enjoyment models sublime domestic compassion."
  },
  {
    id: 20,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضي الله عنها) se doosri sanad se:</p><ul><li><strong>Kandhe Par Sar Rakh Kar Dekhna:</strong> \"Allah ki qasam! Maine Rasoolullah (ﷺ) ko apne kamre ke darwaze par khade dekha jabke Habshi apne nezon se masjid mein kartab dikha rahe the; Aapne apni chadar se mujhe chhuppa rakha tha aur main Aapke kandhe-mubarak ke upar se unka khel dekh rahi thi.\"</li></ul>`,
    summaryMessage: "Masjid ke sehan mein jangi maharat aur shuja'at ke aslahay ka mashq karna jaiz hai.",
    summaryMessageEnglish: "Practicing martial drills with spears in the mosque courtyard on festive occasions is legally permissible."
  },
  {
    id: 21,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضي الله عنها) se:</p><ul><li><strong>Eid Ke Din Aslaha Ka Khel:</strong> \"Eid ke din kuch Habshi aaye aur unhone masjid mein aslahay aur nezon ka muzaahira kiya. Nabi (ﷺ) ne mujhe pukara aur mera sar apne kandhe par rakha taake main aasaani se dekh sakoon, jab tak ke main khud wapas na ho gayi.\"</li></ul>`,
    summaryMessage: "Eid ki khushiyan baantna aur ahl-e-khanah ko mubah kudo-khalaf ki suhoolat dena sunnat-e-hasana hai.",
    summaryMessageEnglish: "Facilitating innocent enjoyment and martial displays for one's family on Eid reflects the beauty of the sunnah."
  },
  {
    id: 22,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضي الله عنها) se Hisham ke zariye:</p><ul><li><strong>Misl Riwayat (Habshi Khel):</strong> \"Hisham se bhi isi tarah Habshiyon ke masjid mein aslahay se khelne aur Sayyidah Aisha ke unhe dekhne ki riwayat saabit hai.\"</li></ul>`,
    summaryMessage: "Is riwayat se saabit hota hai ke shariat mein sakhti aur be-ja pabandiyan nahi balki wasee zaraf rukhsaatein mojood hain.",
    summaryMessageEnglish: "Islamic jurisprudence is broad and forgiving, sanctioning uplifting cultural expressions that refrain from sinful excess."
  },
  {
    id: 23,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Umm-ul-Momineen Sayyidah Aisha (رضي الله عنها) se ta'yidi sanad ke sath:</p><ul><li><strong>Paigham Bhejna:</strong> \"Sayyidah Aisha ne un khelne walon ki taraf paigham bheja ke main unka khel dekhna chahti hoon; to Rasoolullah (ﷺ) khade ho gaye aur mujhe apni rida-e-mubarak se dhaank liya.\"</li></ul>`,
    summaryMessage: "Shauhar ko apni zaujah ke jazbaat aur mubah khwahishaat ka poora ahtiraam karna chahiye.",
    summaryMessageEnglish: "Spouses should honor each other's innocent preferences with kindness and generous patience."
  },
  {
    id: 24,
    chapterNum: 4,
    hinglishText: `<p>Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:</p><ul><li><strong>Sayyidina Umar (رضي الله عنه) Ki Ghairat:</strong> \"Habshi log Rasoolullah (ﷺ) ke huzoor apne nezon se kartab dikha rahe the ke Sayyidina Umar bin al-Khattab dakhil hue. Unhone kankariyan utha kar un par phenkna chahein taake unhe bhaga dein.\"</li><li><strong>Huzoor (ﷺ) Ka Rokna:</strong> \"Rasoolullah (ﷺ) ne Umar se farmaya: 'Aye Umar! Inhe chhod do (khelne do, kyunke yeh Eid ka din hai)!'\"</li></ul>`,
    summaryMessage: "Rasoolullah (ﷺ) ne deen mein narmi aur Eid ke din jaiz khushi ki hifazat farmai aur sakhti karne se roka.",
    summaryMessageEnglish: "The Messenger of Allah (ﷺ) protected lawful festive relaxation, restraining overly severe inclinations on the day of Eid."
  }
];
