const fs = require('fs');
const s = fs.readFileSync('README.md', 'utf8');
const re = /### Day\s+([0-9]{1,3})(?:[^\n]*)\n([\s\S]*?)(?=\n### Day\s+[0-9]{1,3}|$)/g;
let m;
const map = {};
while ((m = re.exec(s)) !== null) {
  const day = m[1];
  const content = m[2];
  map[day] = (map[day] || '') + '\n' + content;
}
let count = 0;
for (const day of Object.keys(map)) {
  const dir = `day-${day}`;
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  const lines = map[day].split(/\r?\n/);
  const probs = lines.filter(l => /^\s*\d+\.\s+/.test(l)).map(l => l.trim()).join('\n');
  const txt = `# Day ${day} — Problems\n\n${probs}\n`;
  fs.writeFileSync(dir + '/README.md', txt);
  count++;
}
console.log('Wrote', count, 'day READMEs');
