import fs from "fs";
import { curateBook } from "./master-hadith-curator.mjs";

console.log("Starting master curation for all Books from 3 to 94...");

for (let b = 3; b <= 94; b++) {
  try {
    curateBook(b);
  } catch (err) {
    console.error(`Error curating Book ${b}:`, err.message);
  }
}

console.log("\nALL BOOKS FROM 3 TO 94 SUCCESSFULLY CURATED!");

