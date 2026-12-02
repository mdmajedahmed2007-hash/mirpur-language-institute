// Restores public/logo.png from the text file public/logo.png.b64.
// The logo is a binary asset; the GitHub push path only carries text files,
// so the base64 text is committed and decoded here before the Next build.
const fs = require('fs');
const path = require('path');

const b64Path = path.join(__dirname, '..', 'public', 'logo.png.b64');
const outPath = path.join(__dirname, '..', 'public', 'logo.png');

if (fs.existsSync(outPath)) {
  console.log('decode-logo: logo.png already present, skipping.');
  process.exit(0);
}

const b64 = fs.readFileSync(b64Path, 'utf8').trim();
fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
console.log('decode-logo: logo.png restored from base64.');
