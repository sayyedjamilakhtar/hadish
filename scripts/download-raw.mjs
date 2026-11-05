import fs from "fs";
import path from "path";

async function downloadDataset() {
  const dataDir = path.join(process.cwd(), "data", "raw");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const files = [
    {
      name: "eng-bukhari.json",
      url: "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-bukhari.min.json",
    },
    {
      name: "ara-bukhari.json",
      url: "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari.min.json",
    },
    {
      name: "sections.json",
      url: "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-bukhari/sections.min.json",
    },
  ];

  for (const f of files) {
    const dest = path.join(dataDir, f.name);
    if (fs.existsSync(dest)) {
      console.log(`Already exists: ${f.name}`);
      continue;
    }
    console.log(`Downloading ${f.name}...`);
    const res = await fetch(f.url);
    if (!res.ok) {
      throw new Error(`Failed to fetch ${f.url}: ${res.statusText}`);
    }
    const json = await res.json();
    fs.writeFileSync(dest, JSON.stringify(json));
    console.log(`Saved ${f.name}`);
  }

  console.log("Download complete!");
}

downloadDataset().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});

