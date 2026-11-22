import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const h148 = src.find(x => x.id === 148);
if (h148) {
  h148.eng = "'A'isha, the wife of the Messenger of Allah (ﷺ), said that between the time when the Messenger of Allah (ﷺ) finished the 'Isha' prayer which is called 'Atama by the people until dawn, he used to pray eleven rak'ahs, uttering the salutation at the end of every two rak'ahs, and observing the Witr with a single one. And when the Mu'adhdhin had finished the call for the dawn prayer and he saw the dawn clearly and the Mu'adhdhin had come to him, he stood up and prayed two short rak'ahs. Then he lay down on his right side till the Mu'adhdhin came to him for Iqamah.";
  fs.writeFileSync('scratch/b6_all_src.json', JSON.stringify(src, null, 2), 'utf8');
  console.log('Fixed Hadith 148 english in scratch/b6_all_src.json');
}
