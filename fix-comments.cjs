const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDir(fullPath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Regex to match <!-- comment -->
      const original = content;
      content = content.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Fixed comments in: ${fullPath}`);
      }
    }
  }
}

console.log('Starting comment fix script...');
processDir(path.join(__dirname, 'src'));
console.log('Comment fix script completed.');
