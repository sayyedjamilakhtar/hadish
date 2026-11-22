import fs from 'fs';

const allHadiths = JSON.parse(fs.readFileSync('scratch/b3_all_src.json', 'utf8'));
const h = (id) => allHadiths.find(x => x.id === id);

const p3Definitions = [
  {
    id: 81,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Umm Habiba Ka Fatwa Talab Karna", text: "Umm Habiba ne Rasoolullah (ﷺ) se istihadah ke bare mein fatwa poocha, toh Aap (ﷺ) ne farmaya: 'Yeh haiz nahi balki rag ka khoon hai; aadi dino ke baad ghusl kar ke namaz padho.'" }
    ],
    englishBullets: [
      { label: "Inquiry on Istihadah", text: "Umm Habiba inquired about continuous bleeding; the Prophet (ﷺ) clarified: 'This is only a vein and not menstruation; bathe after your regular cycle ends and resume prayer.'" }
    ],
    summaryHinglish: "Istihadah ki halat mein aadi ayyam guzarne ke baad har namaz ada karna momina par wajib hai.",
    summaryEnglish: "A woman experiencing irregular bleeding must fulfill her obligatory prayers once her typical menstrual period concludes."
  },
  {
    id: 82,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Har Namaz Ka Ghusl", text: "Umm Habiba bint Jahsh ko Nabi (ﷺ) ne irshad farmaya ke aadi dino tak thehro, phir unhone taqwa ke taur par har namaz ke liye ghusl kiya." }
    ],
    englishBullets: [
      { label: "Voluntary Bathing", text: "Guided by the Prophet (ﷺ) to count her regular menstrual days, Umm Habiba voluntarily chose to bathe before every individual prayer." }
    ],
    summaryHinglish: "Deeni ehkaam mein mustahab aamaal ka ahtimam momin ke azeem jazba-e-taqwa ko zahir karta hai.",
    summaryEnglish: "Embracing supererogatory cleansing highlights profound personal devotion within the boundaries of Divine law."
  },
  {
    id: 83,
    narrator: "Riwayat hai: Mu'adhah Al-Adawiyyah se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Mu'adhah Al-Adawiyyah, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Roze Aur Namaz Ki Qaza Ka Masla", text: "Ek aurat ne Sayyidatuna Aisha se daryaft kiya: 'Kya haiz wali aurat ko chhooti hui namazein lautani hongi?'" },
      { label: "Haruriyyah (Khariji) Ka Khatra", text: "Sayyidatuna Aisha ne farmaya: 'Kya tu Haruriyyah (Khariji) hai?! Hum Rasoolullah (ﷺ) ke zamane mein haiza hoti theen toh humein roze ki qaza ka hukm diya jata tha, magar namaz ki qaza ka hukm nahi diya jata tha.'" }
    ],
    englishBullets: [
      { label: "Fasting vs Prayer Qada", text: "A woman asked Aisha: 'Should a menstruating woman make up her missed prayers?'" },
      { label: "Aisha's Sharp Rebuke", text: "Aisha retorted: 'Are you a Haruriyyah (Kharijite)? During the Prophet's lifetime, we experienced menses and were commanded to make up missed fasts, but were never ordered to make up prayers.'" }
    ],
    summaryHinglish: "Haiz ke dauran chhoote hue rozo ki qaza farz hai, lekin namazo ki qaza nahi hai taake aurat par be-ja haraj aur mashaqqat na ho.",
    summaryEnglish: "A woman must make up missed Ramadan fasts after menses, but is mercifully excused from making up missed prayers to avert hardship."
  },
  {
    id: 84,
    narrator: "Riwayat hai: Mu'adhah se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Mu'adhah, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Namaz Ki Qaza Se Nafi", text: "Mu'adhah ne pucha kya aurat haiz ki namazein ada kare? Sayyidatuna Aisha ne wazeh farmaya ke Sunnat-e-Rasool (ﷺ) mein namaz ki qaza bilkul nahi hai." }
    ],
    englishBullets: [
      { label: "No Prayer Make-up", text: "Mu'adhah inquired if a menstruating woman makes up prayers. Aisha reaffirmed that according to the Sunnah, prayers are completely exempted." }
    ],
    summaryHinglish: "Shariat ke muqarrar kardah ahkaam mein apni taraf se zyadati ya ghulu karna gumrahi ka rasta hai.",
    summaryEnglish: "Adding burdensome religious requirements beyond divine decree is a trait of extremism firmly rejected by the Sunnah."
  },
  {
    id: 85,
    narrator: "Riwayat hai: Mu'adhah se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Mu'adhah, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Hikmat Aur Daleel", text: "Maine pucha: Roze ki qaza kyun hai aur namaz ki kyun nahi? Sayyidatuna Aisha ne farmaya: 'Kya tu Haroori hai?' Maine kaha: 'Main Haroori nahi, sirf seekhne ke liye pooch rahi hoon.' Unhone farmaya: 'Humein Rasoolullah (ﷺ) ke ahad mein aisa pesh aata tha, toh humein roze ki qaza ka hukm milta aur namaz ki qaza ka nahi milta tha.'" }
    ],
    englishBullets: [
      { label: "Seeking the Wisdom", text: "I asked: 'Why does a menstruating woman make up fasts but not prayers?' Aisha asked: 'Are you a Haruriyyah?' I replied: 'I am not, I merely seek to understand.' She explained: 'This happened to us under the Messenger of Allah (ﷺ); we were ordered to make up fasts, but not prayers.'" }
    ],
    summaryHinglish: "Ibadat mein Allah aur Uske Rasool (ﷺ) ka farman hi sabse badi daleel hai; namaz rozana baar baar aati hai isliye usme aasaani ataa ki gayi hai.",
    summaryEnglish: "Divine commands are rooted in divine mercy: prayer is repeated daily and its make-up would cause severe hardship, whereas annual fasting is easily completed."
  },
  {
    id: 86,
    narrator: "Riwayat hai: Umm Hani bint Abi Talib (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm Hani bint Abi Talib (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Fath-e-Makkah Ka Din", text: "Fath-e-Makkah ke azeem roz main Rasoolullah (ﷺ) ke paas aayi toh dekha ke Aap (ﷺ) ghusl farma rahe the aur Sayyidatuna Fatima (رضي الله عنها) ne kapde ka parda thaam rakha tha." },
      { label: "Aath Rakat Namaz", text: "Ghusl ke baad Aap (ﷺ) ne ek hi kapda lapet kar aath rakat (Salat-ul-Fath / Chasht) namaz ada farmai." }
    ],
    englishBullets: [
      { label: "Day of Conquest of Mecca", text: "On the day of the Conquest of Mecca, Umm Hani visited the Prophet (ﷺ) and found him bathing while his daughter Fatima held a garment to screen him." },
      { label: "Eight Rak'ahs of Victory", text: "After bathing, he wrapped himself in a single cloak and performed eight rak'ahs of prayer (Salat al-Fath / Duha)." }
    ],
    summaryHinglish: "Ghusl ke waqt ahl-e-khana ke zariye parda qayam karna haya ki aala misaal hai; aur ahem fatah par shukrane ki namaz sunnat hai.",
    summaryEnglish: "Screening oneself during bathing reflects supreme modesty, and performing victory/gratitude prayers honors Divine triumph."
  },
  {
    id: 87,
    narrator: "Riwayat hai: Umm Hani bint Abi Talib (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm Hani bint Abi Talib (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Pahra Aur Salam", text: "Main aayi aur salam kiya, Aap (ﷺ) ne farmaya: 'Kaun hai?' Maine arz kiya: 'Umm Hani.' Aap (ﷺ) ne marhaba farmaya aur Fatima parda kiye hue theen." }
    ],
    englishBullets: [
      { label: "Warm Welcome Behind Curtain", text: "When I greeted him, he asked: 'Who is it?' I said: 'Umm Hani.' He welcomed me warmly while Fatima maintained the curtain." }
    ],
    summaryHinglish: "Parde ke peeche se mehmaan ka aisteqbaal aur marhaba kehna aadaab-e-nabawi ka hissa hai.",
    summaryEnglish: "Welcoming kin and guests warmly while preserving personal privacy is a gracious Prophetic etiquette."
  },
  {
    id: 88,
    narrator: "Riwayat hai: Sa'id ibn Abi Hind se, Umm Hani (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated from Sa'id ibn Abi Hind, via Umm Hani (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Fath-e-Makkah Ka Manzar", text: "Is riwayat mein bhi Sayyidatuna Fatima ka parda thaamna aur Rasoolullah (ﷺ) ka ghusl farmana marwi hai." }
    ],
    englishBullets: [
      { label: "Corroborated Bathing Detail", text: "Recorded with another sound chain confirming Fatima's screening of the Prophet during his post-conquest bath." }
    ],
    summaryHinglish: "Makkah mein dakhil hone ke baad Nabi (ﷺ) ne sabse pehle jismaani o roohani pakeezgi ikhtiyar farmai.",
    summaryEnglish: "Upon triumphant entry into Mecca, the Prophet (ﷺ) immediately prioritized ritual and physical purification."
  },
  {
    id: 89,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Maimuna (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Maimuna (رضي الله عنها) Ka Parda Karna", text: "Maine Rasoolullah (ﷺ) ke liye ghusl ka paani rakha aur Aap (ﷺ) ke liye kapde se parda kiya taake koi Aapko na dekh sake." }
    ],
    englishBullets: [
      { label: "Maimuna Screening the Prophet", text: "Maimuna stated: 'I prepared bathwater for the Messenger of Allah (ﷺ) and held up a screen so no eye could gaze upon him.'" }
    ],
    summaryHinglish: "Ghusl mein sharmgah aur jism ka parda qayam rakhna har musalman par lazim hai.",
    summaryEnglish: "Securing full physical modesty and concealment while bathing is an imperative Islamic duty."
  },
  {
    id: 90,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Mard Aur Aurat Ka Satr (Awrah)", text: "Rasoolullah (ﷺ) ne farmaya: 'Koi mard kisi doosre mard ke satr (private parts) ko na dekhe, aur na koi aurat kisi doosri aurat ke satr ko dekhe.'" },
      { label: "Ek Hi Kapde Mein Letne Ki Mumanat", text: "Aap (ﷺ) ne mazeed farmaya: 'Na koi mard kisi mard ke sath ek kapde ke neeche baghair parde ke lete, aur na koi aurat kisi aurat ke sath ek kapde ke neeche nangi lete.'" }
    ],
    englishBullets: [
      { label: "Looking at Nakedness Forbidden", text: "The Messenger of Allah (ﷺ) said: 'No man should look at the awrah (nakedness) of another man, and no woman should look at the awrah of another woman.'" },
      { label: "Sleeping Under One Sheet Forbidden", text: "He added: 'Nor should a man lie with another man under a single garment without a partition, nor a woman with another woman under a single garment.'" }
    ],
    summaryHinglish: "Apne satr ki hifazat karna aur doosron ke satr ko dekhne se bachna Imaan aur haya ka buniyadi rukan hai; hum-jins ke sath bhi be-pardagi haram hai.",
    summaryEnglish: "Safeguarding one's nakedness and guarding the gaze from others' private parts is an essential pillar of Islamic chastity, even among the same gender."
  },
  {
    id: 91,
    narrator: "Riwayat hai: Ibn Abi Fudaik aur Dabbak ibn Uthman se, Abu Sa'id Al-Khudri (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Ibn Abi Fudaik and Dabbak ibn Uthman, from Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Satr Ki Hifazat Ka Farman", text: "Is sanad se bhi wahi mukammal hadith marwi hai jisme mard o aurat ke satr ki hifazat aur ek bistar par nange letne ki qata'ee mumanat hai." }
    ],
    englishBullets: [
      { label: "Prohibition of Exposure", text: "Reaffirms the strict ban against exposing awrah and sharing bedding without protective garments." }
    ],
    summaryHinglish: "Islam fitrat ka deen hai jo fahashi aur behayai ke har darwaze ko band karta hai.",
    summaryEnglish: "Islam establishes rigorous ethical boundaries to block every avenue leading to shamelessness and moral corruption."
  },
  {
    id: 92,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bani Israel Ka Ilzam", text: "Bani Israel ek doosre ke samne nange nahaate the, magar Sayyidatuna Musa (علیہ السلام) hamesha akele mein parde ke sath nahaate the. Logo ne tohmat lagayi ke Musa ko koi jismaani aib ya fota-phoolne ki bimari hai." },
      { label: "Pathar Ka Kapde Le Kar Bhaagna", text: "Ek din Sayyidina Musa ne akele mein nahane ke liye kapde utar kar pathar par rakhe, toh Allah ke hukm se woh pathar kapde le kar bhaaga. Musa (علیہ السلام) lathi le kar pukaarte hue peeche bhaage: 'Mera kapda aye pathar! Mera kapda!'" },
      { label: "Bani Israel Ka Dekhna Aur Barat", text: "Yahan tak ke Bani Israel ke sardaron ne Aapko dekha aur pukaar uthe: 'Allah ki qasam! Musa ke jism mein koi aib nahi hai.' Yun Allah ne apne Nabi ko be-gunaah sabit farmaya." }
    ],
    englishBullets: [
      { label: "False Allegations of Israelites", text: "The Children of Israel used to bathe naked together, while Prophet Musa (peace be upon him) bathed strictly alone in complete modesty. They falsely claimed he concealed a scrotal hernia or physical defect." },
      { label: "The Miraculous Stone", text: "Musa once placed his clothes upon a rock while bathing in secluded privacy; by Divine command, the stone rolled away carrying his clothes. Musa pursued it calling: 'My clothes, O stone!'" },
      { label: "Vindication of Musa", text: "The Israelites saw him and exclaimed: 'By Allah, Musa has no defect!' Thus Allah miraculously exonerated His noble Messenger." }
    ],
    summaryHinglish: "Tanhai mein akele nahaana jaiz hai; aur Allah Ta'ala apne naik bandon aur anbiya par lagaye gaye jhoote ilzamat ko azeem nishaniyon se dho daalta hai.",
    summaryEnglish: "Bathing naked in complete solitude is legally permissible, and Allah miraculously clears the honor and integrity of His righteous prophets."
  },
  {
    id: 93,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ka'bah Ki Tameer Ka Waqt", text: "Jab Quraish Ka'bah ki tameer-e-nau kar rahe the, toh Rasoolullah (ﷺ) (aalam-e-shabab mein) aur Sayyidina Abbas pathar utha kar laa rahe the." },
      { label: "Chadar Kandhe Par Rakhna", text: "Abbas ne farmaya: 'Aye bhateeje! Apni chadar khol kar kandhe par rakh lo taake pathar se chot na lage.' Aap (ﷺ) ne aisa kiya toh satr khulne ka andesha hua aur Aap foran behosh ho kar zameen par gir pade." },
      { label: "Hosh Aane Par Pehla Kalma", text: "Aap (ﷺ) ki aankhein aasmaan ki taraf theen; hosh aate hi farmaya: 'Mera tehband! Mera tehband!' Chunaanche Aapko foran chadar baandhi gayi, aur uske baad Aapka satr kabhi kisi ne nahi dekha." }
    ],
    englishBullets: [
      { label: "Rebuilding the Ka'bah", text: "During the pre-prophetic reconstruction of the Ka'bah, the Messenger of Allah (ﷺ) and his uncle Al-Abbas were carrying heavy stones." },
      { label: "Shouldering the Garment", text: "Al-Abbas advised: 'Place your lower garment on your shoulder to cushion against the rough stones.' When he did so, his awrah momentarily exposed, and he collapsed unconscious to the ground." },
      { label: "Crying for His Wrapper", text: "Fixing his gaze toward the heavens, upon regaining consciousness he cried: 'My izar! My izar!' He was immediately wrapped, and his nakedness was never exposed again." }
    ],
    summaryHinglish: "Nabi Kareem (ﷺ) ko Allah Ta'ala ne elan-e-nubuwwat se pehle hi sharm o haya ke aala tareen muqaam par faiz farmaya tha taake be-pardagi se mehfooz rahein.",
    summaryEnglish: "Allah divinely shielded Prophet Muhammad (ﷺ) in his youth prior to prophethood, cementing inviolable modesty as his hallmark."
  },
  {
    id: 94,
    narrator: "Riwayat hai: Sayyidina Jabir ibn Abdullah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Jabir ibn Abdullah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Ta'eed", text: "Is riwayat mein bhi Ka'bah ke pathar uthane aur Abbas (رضي الله عنه) ke mashware ke baad Nabi (ﷺ) ke behosh hone ka zikr hai." }
    ],
    englishBullets: [
      { label: "Historic Confirmation", text: "Corroborated by another narration detailing the divine intervention preserving the Prophet's modesty during Ka'bah construction." }
    ],
    summaryHinglish: "Satr ka khulna Nabi (ﷺ) ke qalb-e-mubarak par itna shadeed tha ke Aap ghash kha kar gir pade.",
    summaryEnglish: "The inadvertent exposure of nakedness was so abhorrent to the Prophet's pristine nature that it induced an immediate physical swoon."
  },
  {
    id: 95,
    narrator: "Riwayat hai: Sayyidina Miswar ibn Makhramah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Miswar ibn Makhramah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bhari Pathar Aur Izaar Ka Girna", text: "Main ek bhaari pathar uthaye hue tha ke achanak mera tehband khul kar gir gaya, aur mere dono haath pathar se dabay hue the isliye main kapda na utha saka aur usi halat mein chalta raha." },
      { label: "Nabi (ﷺ) Ka Sakht Hukm", text: "Rasoolullah (ﷺ) ne mujhe dekh kar farmaya: 'Apne kapde par wapas jao aur use baandho, aur nange hargiz mat chalo!'" }
    ],
    englishBullets: [
      { label: "Heavy Stone and Dropped Garment", text: "Miswar carried a heavy stone when his waist-wrapper loosened and dropped. Burdened by the weight, he could not retrieve it and kept walking." },
      { label: "Prophetic Admonition", text: "The Messenger of Allah (ﷺ) observed him and commanded: 'Return to your garment, wrap yourself, and do not walk about unclothed!'" }
    ],
    summaryHinglish: "Kissi bhi uzr ya mashaqqat ke bawajood satr ko khula chhod kar chalna jaiz nahi, pehle libaas ka ahtimam zaroori hai.",
    summaryEnglish: "No burden excuses walking exposed; prioritizing one's clothing and modesty over physical exertion is obligatory."
  },
  {
    id: 96,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Ja'far (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Ja'far (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sawari Par Peeche Bithana", text: "Rasoolullah (ﷺ) ne mujhe ek din apni sawari par apne peeche bithaya aur kaan mein ek ahem raaz ki baat irshad farmai." },
      { label: "Qazaye Hajat Ke Parde Ka Intikhab", text: "Aap (ﷺ) qazaye hajat ke waqt parde ke liye kisi unchi zameen (hadef) ya khajooron ke ghane jhund (ha'il) ke peeche chhupna sabse zyada pasand farmate the." }
    ],
    englishBullets: [
      { label: "Riding Behind the Prophet", text: "The Messenger of Allah (ﷺ) seated me behind him on his mount one day and confided a private secret to me." },
      { label: "Concealment While Relieving Himself", text: "He favored seeking shelter behind an elevated mound or a thick cluster of date-palms when relieving himself." }
    ],
    summaryHinglish: "Qazaye hajat ke waqt logon ki nazron se poori tarah ojhal hona aur door nikal jaana sunnat-e-nabawi ka azeem adab hai.",
    summaryEnglish: "Seeking secluded screening behind topography or trees when attending to biological needs is a timeless Islamic etiquette."
  },
  {
    id: 97,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Quba Ki Taraf Rawangi", text: "Main Rasoolullah (ﷺ) ke sath Quba ki taraf nikla. Aap (ﷺ) ek Ansari sahabi ke ghar pohanche aur aawaz di." },
      { label: "Jaldi Se Sar Se Paani Tapakte Hue Aana", text: "Sahabi apne sar se paani tapkate hue bahar aaye. Nabi (ﷺ) ne farmaya: 'Shayad humne tumhe jaldi mein daal diya?' Unhone arz kiya: 'Jee haan, ya Rasoolullah!'" },
      { label: "Ibtidayi Hukm (Al-Maa'u minal-Maa')", text: "Aap (ﷺ) ne farmaya: 'Jab tumhein jaldi ki wajah se (inzal na ho) toh tum par ghusl nahi balki sirf wudu hai (paani se paani farz hota hai).'" }
    ],
    englishBullets: [
      { label: "Journey to Quba", text: "Abu Sa'id set out with the Prophet (ﷺ) to Quba. The Prophet called upon an Ansari companion." },
      { label: "Emerging with Dripping Hair", text: "The companion came out with wet hair. The Prophet asked: 'Perhaps we made you rush?' He replied: 'Yes, O Messenger of Allah!'" },
      { label: "Early Ruling on Water from Water", text: "The Prophet (ﷺ) stated: 'When you are interrupted before ejaculation, ghusl is not upon you, only wudu (water/bath is required only from fluid/semen).'" }
    ],
    summaryHinglish: "Yeh hadith Islam ke ibtidayi daur ka hukm bayan karti hai jisme ghusl sirf inzal-e-mani (ejaculation) par wajib hota tha.",
    summaryEnglish: "This hadith documents the early Islamic phase where ritual bathing was conditioned solely upon physical ejaculation."
  },
  {
    id: 98,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Al-Maa'u minal-Maa' Ka Qa'idah", text: "Rasoolullah (ﷺ) ne farmaya: 'Ghusl (paani ka bahaana) sirf paani (mani nikalne) se lazim hota hai.'" }
    ],
    englishBullets: [
      { label: "Maxim of Bathing from Water", text: "The Messenger of Allah (ﷺ) stated: 'Bathing (water) is obligatory only from water (ejaculatory emission).'" }
    ],
    summaryHinglish: "Yeh mukhtasar jumla ibtidayi fiqh ka ahem qaidah tha jo baad mein doosre hukm se mansookh ho gaya.",
    summaryEnglish: "A concise legal maxim of early Islam that was subsequently abrogated by the definitive ruling on penetration."
  },
  {
    id: 99,
    narrator: "Riwayat hai: Abu Al-Ala ibn Ash-Shikh-kheer se:",
    narratorEnglish: "Narrated by Abu Al-Ala ibn Ash-Shikh-kheer:",
    hinglishBullets: [
      { label: "Nasikh Aur Mansookh Ki Daleel", text: "Rasoolullah (ﷺ) ke baaz ehkaam doosre ehkaam ko mansookh (khatam) karte the, jaise Quran ki baaz aayaat doosri aayaat ko mansookh karti hain." }
    ],
    englishBullets: [
      { label: "Principle of Abrogation (Naskh)", text: "The Messenger of Allah's later instructions abrogated his earlier commands, mirroring how later Qur'anic verses abrogated earlier ones." }
    ],
    summaryHinglish: "Shariat mein tadreej (step-by-step guidance) Allah ki hikmat hai; baad ka mustanad hukm pehle hukm par ghalib aata hai.",
    summaryEnglish: "Gradual revelation and legal abrogation reflect Divine pedagogy, where later rulings establish enduring norms."
  },
  {
    id: 100,
    narrator: "Riwayat hai: Sayyidina Abu Sa'id Al-Khudri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Sa'id Al-Khudri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ansari Sahabi Ka Waqia", text: "Is riwayat mein bhi Nabi (ﷺ) ka Ansari sahabi ko aawaz dena aur 'Al-Maa'u minal-Maa' farmana bayan hua hai." }
    ],
    englishBullets: [
      { label: "Ansari Encounter", text: "Reiterates the historical occurrence with the Ansari companion illustrating the initial standard of purification." }
    ],
    summaryHinglish: "Sahaba-e-Kiram Nabi (ﷺ) ki aawaz sunte hi foran hazir ho jaate the.",
    summaryEnglish: "The Companions demonstrated immediate obedience, dropping whatever they were doing at the Prophet's call."
  },
  {
    id: 101,
    narrator: "Riwayat hai: Sayyidina Ubayy ibn Ka'b (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ubayy ibn Ka'b (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ubayy Ka Sawaal", text: "Maine Rasoolullah (ﷺ) se poocha ke agar koi aadmi apni biwi se sohbat kare magar inzal na ho toh kya kare? Aap (ﷺ) ne farmaya: 'Apni sharmgah ko dho le aur wudu kar ke namaz padhe.'" }
    ],
    englishBullets: [
      { label: "Intercourse Without Discharge", text: "Ubayy asked the Prophet (ﷺ) about a man having relations with his wife without climaxing. He said: 'Wash the private parts, perform wudu, and pray.'" }
    ],
    summaryHinglish: "Yeh hukm shuruat ka tha jab tak shariat ne mukammal ghusl ka hukm aam nahi farmaya tha.",
    summaryEnglish: "Reflects the early transitional stage before the universal obligation of ghusl upon penetration was revealed."
  },
  {
    id: 102,
    narrator: "Riwayat hai: Sayyidina Ubayy ibn Ka'b (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Ubayy ibn Ka'b (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Wudu Ka Farman", text: "Ubayy ibn Ka'b ne Nabi (ﷺ) se naqal kiya ke agar inzal na ho toh wudu karke namaz ada kare." }
    ],
    englishBullets: [
      { label: "Early Wudu Command", text: "Ubayy transmitted from the Prophet (ﷺ) that ablution sufficed when intercourse concluded without ejaculation." }
    ],
    summaryHinglish: "Sahaba ne deen ke har daur ke ahkaam ko amanatdari se naqal kiya taake nasikh o mansookh ka ilm qayam rahe.",
    summaryEnglish: "Companions meticulously preserved evolutionary stages of jurisprudence, establishing legal chronology."
  },
  {
    id: 103,
    narrator: "Riwayat hai: Zaid ibn Khalid Al-Juhani se, Sayyidina Uthman ibn Affan (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Zaid ibn Khalid Al-Juhani, from Sayyidina Uthman ibn Affan (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sayyidina Uthman Ka Fatwa", text: "Maine Sayyidina Uthman se poocha ke agar mard sohbat kare magar inzal na ho toh? Unhone farmaya: 'Woh namaz jaisa wudu kare aur sharmgah ko dho le; maine yeh Rasoolullah (ﷺ) se suna hai.'" }
    ],
    englishBullets: [
      { label: "Uthman's Early Ruling", text: "Zaid asked Uthman about intercourse without discharge. Uthman said: 'Perform ablution as for prayer and wash the organ; I heard this from the Prophet (ﷺ).'" }
    ],
    summaryHinglish: "Sayyidina Uthman ne ibtidayi sunnat ko bayan kiya jisse baad mein ijma ke zariye aage badhaya gaya.",
    summaryEnglish: "Sayyidina Uthman related the historical ruling he received directly prior to the final universal consensus."
  },
  {
    id: 104,
    narrator: "Riwayat hai: Sayyidina Abu Ayyub Al-Ansari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Ayyub Al-Ansari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Abu Ayyub Ki Riwayat", text: "Sayyidina Abu Ayyub ne farmaya ke unhone bhi Rasoolullah (ﷺ) se yahi hukm suna tha." }
    ],
    englishBullets: [
      { label: "Abu Ayyub's Concurrence", text: "Abu Ayyub affirmed that he likewise heard this early instruction from the Messenger of Allah (ﷺ)." }
    ],
    summaryHinglish: "Kayi kibaar sahaba ne is ibtidayi fatway ki gawaahi di, jiske baad aakhri qata'ee hukm nazil hua.",
    summaryEnglish: "Multiple prominent Companions witnessed this early stage before the final abrogation was announced."
  },
  {
    id: 105,
    narrator: "Riwayat hai: Sayyidina Abu Hurairah (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Ghusl Ka Qata'ee Hukm", text: "Rasoolullah (ﷺ) ne farmaya: 'Jab mard aurat ke chaaron hisson (haath paon) ke darmiyan baith jaye aur mehnat kare (yani sohbat kare), toh ghusl farz ho gaya chahe inzal ho ya na ho.'" }
    ],
    englishBullets: [
      { label: "Definitive Mandate for Ghusl", text: "The Messenger of Allah (ﷺ) declared: 'When a man sits between the four limbs of a woman and exerts himself (penetration occurs), ghusl becomes mandatory, whether ejaculation takes place or not.'" }
    ],
    summaryHinglish: "Yeh Islam ka aakhri aur qata'ee hukm hai: sohbat mein jaise hi milap hota hai, ghusl farz ho jata hai chahe inzal ho ya na ho; pehla hukm mansookh ho gaya.",
    summaryEnglish: "The definitive abrogating law: penetration alone obligates a full ritual bath on both partners regardless of whether climax occurs."
  },
  {
    id: 106,
    narrator: "Riwayat hai: Qatadah se, Al-Hasan aur Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Qatadah, from Al-Hasan, via Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Inzal Na Hone Par Bhi Farz", text: "Is riwayat mein saaf alfaz hain: 'Chahe us se inzal (mani ka khurooj) na bhi hua ho, ghusl lazim hai.'" }
    ],
    englishBullets: [
      { label: "Even Without Climax", text: "Explicitly recorded with the concluding words: 'Even if no semen has been emitted, ghusl is obligatory.'" }
    ],
    summaryHinglish: "Ghusl ka ta'alluq mehaz inzal se nahi balki sohbat ke amal se wabasta ho chuka hai.",
    summaryEnglish: "The requirement for ghusl is anchored directly to sexual union rather than solely upon fluid release."
  },
  {
    id: 107,
    narrator: "Riwayat hai: Sayyidina Abu Musa Al-Ash'ari (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Musa Al-Ash'ari (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Muhajireen Aur Ansar Ka Ikhtilaf", text: "Muhajireen kehte the ke dukhool par ghusl farz ho jata hai chahe inzal na ho, jabke Ansar kehte the ke sirf inzal par ghusl farz hota hai." },
      { label: "Aisha (رضي الله عنها) Ki Khidmat Mein Haziri", text: "Abu Musa ne farmaya: 'Main tumhare is masle ka faisla lata hoon.' Unhone Sayyidatuna Aisha se ijazat li aur adab ke sath poocha." },
      { label: "Aisha (رضي الله عنها) Ka Qata'ee Faisla", text: "Aisha ne farmaya: 'Jab sharmgah doosri sharmgah se mil jaye aur dukhool ho jaye toh ghusl farz ho jata hai; maine aur Rasoolullah (ﷺ) ne aisa kiya aur phir ghusl kiya!'" }
    ],
    englishBullets: [
      { label: "Dispute Between Emigrants and Helpers", text: "The Muhajirun maintained that penetration mandates ghusl, while the Ansar held that only ejaculation requires it." },
      { label: "Consulting Mother of the Believers", text: "Abu Musa sought an audience with Aisha, asking respectfully to settle this intimate jurisprudential question." },
      { label: "Aisha's Decisive Verdict", text: "Aisha resolved: 'When the circumcised parts meet and penetrate, ghusl is obligatory; the Messenger of Allah (ﷺ) and I did that and took a bath!'" }
    ],
    summaryHinglish: "Ummat-e-Muslima ka ikhtilaf khatam karne ke liye Sayyidatuna Aisha ka fatwa rehnuma bana aur tamam sahaba ne is par ittefaq kar liya.",
    summaryEnglish: "Aisha's authoritative insight definitively resolved the Companions' debate, cementing permanent consensus on the obligation of ghusl."
  },
  {
    id: 108,
    narrator: "Riwayat hai: Umm-ul-Momineen Sayyidatuna Aisha Siddiqa (رضي الله عنها) se:",
    narratorEnglish: "Narrated by Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Nabi (ﷺ) Ka Samne Jawab Dena", text: "Ek shakhs ne Rasoolullah (ﷺ) se us aadmi ka poocha jo sohbat kare magar inzal na ho, jabke Sayyidatuna Aisha paas baithi theen." },
      { label: "Huzoor (ﷺ) Ka Irshad", text: "Aap (ﷺ) ne farmaya: 'Main aur yeh (Aisha) aisa karte hain aur phir hum dono ghusl karte hain!'" }
    ],
    englishBullets: [
      { label: "Direct Inquirer Before the Prophet", text: "A man questioned the Prophet (ﷺ) about relations without ejaculation while Aisha was present in the room." },
      { label: "Prophetic Personal Testimony", text: "He said: 'I and this woman (Aisha) do that, and then we perform ghusl!'" }
    ],
    summaryHinglish: "Haq baat samjhane ke liye Nabi (ﷺ) ne apna amali uswah pesh farma kar shubaat ka khatma kar diya.",
    summaryEnglish: "The Prophet (ﷺ) invoked his own blessed personal conduct to eliminate all ambiguity regarding matrimonial purity."
  },
  {
    id: 109,
    narrator: "Riwayat hai: Sayyidina Zaid ibn Thabit (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Zaid ibn Thabit (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Aag Ki Paki Hui Cheezon Se Wudu", text: "Maine Rasoolullah (ﷺ) ko farmate hue suna: 'Aag ki paki hui har cheez (gosht, roti waghera) khane se wudu karo.'" }
    ],
    englishBullets: [
      { label: "Ablution for Fire-Cooked Food", text: "I heard the Messenger of Allah (ﷺ) say: 'Perform ablution (wudu) after eating that which has been touched by fire.'" }
    ],
    summaryHinglish: "Yeh hukm Islam ke ibtidayi adwaar mein tha taake safai aur aadaab ki aadat dali ja sake.",
    summaryEnglish: "An early Islamic command instituting wudu after cooked meals to cultivate hygienic awareness."
  },
  {
    id: 110,
    narrator: "Riwayat hai: Abdullah ibn Ibrahim ibn Qariz se, Sayyidina Abu Hurairah (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated by Abdullah ibn Ibrahim ibn Qariz, from Sayyidina Abu Hurairah (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Paneer (Cheese) Kha Kar Wudu", text: "Maine Abu Hurairah ko masjid ki chhat par wudu karte dekha. Unhone farmaya: 'Maine sukhi hui paneer (aqit) ka tukda khaya tha, aur Nabi (ﷺ) ne farmaya tha ke aag se lagi cheez par wudu karo.'" }
    ],
    englishBullets: [
      { label: "Wudu After Eating Cheese", text: "I saw Abu Hurairah performing wudu on the roof of the mosque. He explained: 'I ate dried cheese (aqit), and the Prophet (ﷺ) said to perform wudu from what touches fire.'" }
    ],
    summaryHinglish: "Abu Hurairah (رضي الله عنه) ne us waqt tak is hukm par amal kiya jab tak unhein rukhksat ka mukammal ilm na pahuche.",
    summaryEnglish: "Abu Hurairah dutifully practiced the early ruling until the later abrogation became universally promulgated."
  },
  {
    id: 111,
    narrator: "Riwayat hai: Urwah ibn Az-Zubair se, Umm-ul-Momineen Aisha (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Urwah ibn Az-Zubair, from Umm-ul-Momineen Aisha (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Aisha (رضي الله عنها) Ka Farman", text: "Nabi Kareem (ﷺ) ne aag se paki hui cheezon ke istemal par wudu karne ka irshad farmaya tha." }
    ],
    englishBullets: [
      { label: "Aisha's Narration", text: "Aisha related the early Prophetic injunction commanding ablution for what had been touched by fire." }
    ],
    summaryHinglish: "Ibtidayi ehkaam ka recording azeem fiqhi tarikh ka hissa hai.",
    summaryEnglish: "Documenting early legal stages forms an indispensable foundation for the science of Islamic legal history."
  },
  {
    id: 112,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bakri Ka Dast Kha Kar Namaz", text: "Rasoolullah (ﷺ) ne bhuni hui bakri ke dast (shoulder) ka gosht tanawul farmaya, phir uth kar namaz ada farmai aur naya wudu nahi kiya." }
    ],
    englishBullets: [
      { label: "Eating Goat Shoulder and Praying", text: "The Messenger of Allah (ﷺ) ate meat from the shoulder of a goat, then stood up and prayed without renewing his ablution." }
    ],
    summaryHinglish: "Aag par paki hui cheezon se wudu ka hukm mansookh ho gaya; paka hua gosht khane ke baad namaz ke liye naya wudu farz nahi hai.",
    summaryEnglish: "Abrogation established: consuming cooked meat does not break ablution, allowing believers to pray on their existing wudu."
  },
  {
    id: 113,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Haddi Ka Gosht Khana", text: "Nabi (ﷺ) ne haddi se paka hua gosht nocha, phir namaz padhi aur sirf kulli par iktifa kiya, naya wudu nahi farmaya." }
    ],
    englishBullets: [
      { label: "Meat from the Bone", text: "The Prophet (ﷺ) stripped cooked meat from a bone, then prayed without performing fresh ablution." }
    ],
    summaryHinglish: "Khaane ke baad bas munh saaf kar lena mustahab hai, wudu tootta nahi hai.",
    summaryEnglish: "Rinsing the mouth after eating is commendable, while one's ritual purity remains intact."
  },
  {
    id: 114,
    narrator: "Riwayat hai: Ja'far ibn Amr ibn Umayyah Ad-Damri se, unke walid ke hawale se:",
    narratorEnglish: "Narrated by Ja'far ibn Amr ibn Umayyah Ad-Damri, from his father:",
    hinglishBullets: [
      { label: "Chhuri Se Gosht Kaat Kar Khana", text: "Maine Rasoolullah (ﷺ) ko dekha ke Aap chhuri se bhuni hui bakri ke dast ka gosht kaat kar kha rahe the. Namaz ki azaan hui toh chhuri rakh di aur bila wudu namaz padhai." }
    ],
    englishBullets: [
      { label: "Cutting Meat with a Knife", text: "I saw the Messenger of Allah (ﷺ) slicing meat from a roasted goat shoulder with a knife. When called to prayer, he laid down the knife and prayed without ablution." }
    ],
    summaryHinglish: "Chhuri se gosht kaat kar khana jaiz hai aur aag par paki cheezon se wudu na karna Nabi (ﷺ) ka aakhri sunnat tareeqa hai.",
    summaryEnglish: "Using cutlery to carve cooked food is permissible, and praying without renewing wudu reflects the Prophet's final Sunnah."
  },
  {
    id: 115,
    narrator: "Riwayat hai: Amr ibn Umayyah Ad-Damri (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Amr ibn Umayyah Ad-Damri (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bila Wudu Namaz Ki Ta'eed", text: "Amr ibn Umayyah ne gawaahi di ke Nabi (ﷺ) ne chhuri se gosht khaaya aur azaan ke baad seedhe namaz ke liye tashreef le gaye." }
    ],
    englishBullets: [
      { label: "Proceeding Directly to Prayer", text: "Amr witnessed the Prophet (ﷺ) transition directly from eating cooked shoulder meat to leading the prayer without performing ablution." }
    ],
    summaryHinglish: "Sahaba ne Nabi (ﷺ) ke aakhri amal ko ghaur se dekha taake purane ehkaam ke mansookh hone ka yaqeen ho jaye.",
    summaryEnglish: "Companions closely observed the Prophet's final habits to distinguish enduring laws from abrogated initial orders."
  },
  {
    id: 116,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se, Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him), from Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Maimuna (رضي الله عنها) Ke Ghar Gosht Khana", text: "Nabi Kareem (ﷺ) ne Sayyidatuna Maimuna ke yahan bakri ke dast ka gosht tanawul farmaya, phir wudu kiye baghair namaz ada farmai." }
    ],
    englishBullets: [
      { label: "Dining at Maimuna's House", text: "The Prophet (ﷺ) ate meat of a goat shoulder at the home of Maimuna, then stood and prayed without making ablution." }
    ],
    summaryHinglish: "Azwaaj-e-mutahharat ke gharon mein Nabi (ﷺ) ka yeh aam ma'mool tha jo ummat ke liye aasaani ka baes bana.",
    summaryEnglish: "The Prophet's regular domestic practice established widespread convenience and clarity across the Muslim nation."
  },
  {
    id: 117,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se, Umm-ul-Momineen Maimuna (رضي الله عنها) ke hawale se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him), from Umm-ul-Momineen Maimuna (may Allah be pleased with her):",
    hinglishBullets: [
      { label: "Sanad Ki Mazbooti", text: "Yeh riwayat bhi Maimuna (رضي الله عنها) se sabit karti hai ke paka hua gosht wudu ko nahi todta." }
    ],
    englishBullets: [
      { label: "Strengthening the Chain", text: "Reinforces through Maimuna that ingesting cooked meat does not compromise one's state of ritual purity." }
    ],
    summaryHinglish: "Deen-e-Islam mominon ke liye har muamle mein aasaani aur yusur ka talabgar hai.",
    summaryEnglish: "Islam consistently seeks ease and relief for believers across daily dietary and devotional activities."
  },
  {
    id: 118,
    narrator: "Riwayat hai: Sayyidina Abu Rafi' (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abu Rafi' (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Bakar Ki Kaleji Bhunna", text: "Abu Rafi' ne farmaya: 'Main gawaahi deta hoon ke main Rasoolullah (ﷺ) ke liye bakri ki kaleji aag par bhunta tha, Aap (ﷺ) use tanawul farmate aur phir wudu kiye baghair namaz padhte the.'" }
    ],
    englishBullets: [
      { label: "Roasting Liver for the Prophet", text: "Abu Rafi' testified: 'I used to roast sheep liver over the fire for the Messenger of Allah (ﷺ); he ate it and then prayed without performing ablution.'" }
    ],
    summaryHinglish: "Khadim-e-Khas ki yeh gawaahi aag par paki har cheez (gosht, kaleji waghera) ke wudu na todne ki qata'ee daleel hai.",
    summaryEnglish: "The testimony of the Prophet's personal attendant provides an indisputable confirmation that fire-roasted meat does not break wudu."
  },
  {
    id: 119,
    narrator: "Riwayat hai: Sayyidina Abdullah ibn Abbas (رضي الله عنه) se:",
    narratorEnglish: "Narrated by Sayyidina Abdullah ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Doodh Pee Kar Kulli Karna", text: "Rasoolullah (ﷺ) ne doodh piya, phir paani mangwa kar kulli farmai aur irshad farmaya: 'Isme chiknaai (charbi) hoti hai.'" }
    ],
    englishBullets: [
      { label: "Rinsing Mouth After Milk", text: "The Messenger of Allah (ﷺ) drank milk, called for water, rinsed his mouth, and remarked: 'It contains fatness (grease).'" }
    ],
    summaryHinglish: "Chikni cheezein (doodh waghera) peene ke baad sirf kulli karna mustahab hai taake namaz mein kulfat na ho, mukammal wudu zaroori nahi.",
    summaryEnglish: "Rinsing the mouth after drinking fatty liquids like milk is an encouraged Sunnah to refresh breath without requiring new ablution."
  },
  {
    id: 120,
    narrator: "Riwayat hai: Zuhri se, Ubaidullah ibn Abdullah aur Ibn Abbas (رضي الله عنه) ke hawale se:",
    narratorEnglish: "Narrated through Az-Zuhri, from Ubaidullah ibn Abdullah, via Ibn Abbas (may Allah be pleased with him):",
    hinglishBullets: [
      { label: "Sanad Ki Riwayat", text: "Is sanad mein bhi Rasoolullah (ﷺ) ka doodh nosh farmana, kulli karna aur chiknaai ka uzr bayan karna marwi hai." }
    ],
    englishBullets: [
      { label: "Alternate Transmission", text: "Corroborated by Az-Zuhri, emphasizing the Prophetic etiquette of rinsing following greasy or milky refreshments." }
    ],
    summaryHinglish: "Namaz se qabl munh ki safai aur taazgi aadaab-e-ibadat ka ahem juzz hai.",
    summaryEnglish: "Maintaining oral cleanliness and freshness before worship is a refined etiquette of Prophetic devotion."
  }
];

let out = `// Sahih Muslim Book 3: Part 3 (Hadiths 81 to 120)\n// Curated authentic Hinglish & English with structured bullets and unique summaries\n\nexport const b3Part3Curated = {\n`;

for (const d of p3Definitions) {
  const hBulletsHtml = `<ul>\n${d.hinglishBullets.map(b => `  <li><strong>${b.label}:</strong> "${b.text}"</li>`).join('\n')}\n</ul>`;
  const eBulletsHtml = `<ul>\n${d.englishBullets.map(b => `  <li><strong>${b.label}:</strong> "${b.text}"</li>`).join('\n')}\n</ul>`;
  
  const hinglishText = `<p>${d.narrator.replace('Riwayat hai: ', '').replace(' se:', '')} bayan karte hain:</p>\n${hBulletsHtml}`;
  const englishText = `<p>${d.narratorEnglish.replace('Narrated by ', '').replace(':', '')} reported:</p>\n${eBulletsHtml}`;

  out += `  ${d.id}: {\n`;
  out += `    narrator: ${JSON.stringify(d.narrator)},\n`;
  out += `    narratorEnglish: ${JSON.stringify(d.narratorEnglish)},\n`;
  out += `    hinglishText: ${JSON.stringify(hinglishText)},\n`;
  out += `    englishText: ${JSON.stringify(englishText)},\n`;
  out += `    summaryMessage: ${JSON.stringify(d.summaryHinglish)},\n`;
  out += `    summaryMessageEnglish: ${JSON.stringify(d.summaryEnglish)}\n`;
  out += `  },\n`;
}

out += `};\n`;

fs.writeFileSync('scripts/curated-b3-part3.mjs', out, 'utf8');
console.log('Successfully wrote scripts/curated-b3-part3.mjs for 40 hadiths!');
