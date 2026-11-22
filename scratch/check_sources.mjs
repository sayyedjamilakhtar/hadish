async function test() {
  const urls = [
    'https://www.iium.edu.my/deed/hadith/muslim/004a_smt.html',
    'https://www.iium.edu.my/deed/hadith/muslim/004b_smt.html',
    'https://www.iium.edu.my/deed/hadith/muslim/004c_smt.html',
    'https://www.iium.edu.my/deed/hadith/muslim/005_smt.html',
    'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/info.json'
  ];
  for (const u of urls) {
    try {
      const res = await fetch(u);
      console.log(u, res.status);
    } catch (e) {
      console.log(u, e.message);
    }
  }
}
test();
