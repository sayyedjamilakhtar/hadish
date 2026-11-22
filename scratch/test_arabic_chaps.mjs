import fs from 'fs';

const html = fs.readFileSync('scratch/sunnah_muslim_7.html', 'utf8');

const chapterRegex = /<div class=chapter>([\s\S]*?)<\/div>\s*<div class=clear><\/div>/g;
const chapters = [];

let match;
while ((match = chapterRegex.exec(html)) !== null) {
  const content = match[1];
  const eChapNoMatch = content.match(/<div class=echapno>\((\d+)\)<\/div>/);
  const engTitleMatch = content.match(/<div class=englishchapter>([\s\S]*?)<\/div>/);
  const aChapNoMatch = content.match(/<div class=achapno>\((\d+)\)<\/div>/);
  const araTitleMatch = content.match(/<div class="arabicchapter arabic">([\s\S]*?)<\/div>/);

  const num = eChapNoMatch ? parseInt(eChapNoMatch[1], 10) : chapters.length + 1;
  let englishTitle = engTitleMatch ? engTitleMatch[1].replace(/^Chapter:\s*/i, '').replace(/<[^>]+>/g, '').trim() : '';
  let arabicTitle = araTitleMatch ? araTitleMatch[1].replace(/‏/g, '').replace(/<[^>]+>/g, '').trim() : '';

  chapters.push({
    num,
    englishTitle,
    arabicTitle
  });
}

chapters.forEach(ch => {
  console.log(`Ch ${ch.num}: ${ch.englishTitle} | Arabic: ${ch.arabicTitle}`);
});

fs.writeFileSync('scratch/b7_extracted_chapters.json', JSON.stringify(chapters, null, 2), 'utf8');
