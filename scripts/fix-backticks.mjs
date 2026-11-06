import fs from 'fs';

const filePath = process.argv[2];
if (!filePath) {
  console.error('Provide file path');
  process.exit(1);
}

let content = fs.readFileSync(filePath, 'utf8');
content = content.replace(/`([A-Za-z])/g, "'$1");
fs.writeFileSync(filePath, content, 'utf8');
console.log('Sanitized', filePath);
