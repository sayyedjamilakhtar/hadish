async function main() {
  const res = await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/info.json');
  const data = await res.json();
  console.log('info.json keys:', Object.keys(data));
  if (data['eng-muslim']) {
    console.log('eng-muslim keys:', Object.keys(data['eng-muslim']));
  }
}
main();
