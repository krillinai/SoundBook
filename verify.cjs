const assert = require('node:assert/strict');
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const data = require('./catalog.json');
process.chdir(__dirname);
const ids = new Set(), sources = fs.readFileSync('SOURCES.md','utf8');
const counts = new Map();
assert(data.length > 0 && sources.startsWith(`# SoundBook · ${data.length} CC0 sound effects\n`));
assert(!fs.existsSync('reserve'), 'Keep unpublished audio outside SoundBook');
for (const d of data) {
  assert(/^[A-Z]\d+$/.test(d.id) && !ids.has(d.id), d.id);
  ids.add(d.id);
  assert.equal(d.file, `selected/${d.id}.wav`);
  assert(!('review' in d), d.id);
  assert.equal(d.license, 'CC0-1.0');
  assert(d.author && d.source && d.wave.length === 144, d.id);
  counts.set(d.source, (counts.get(d.source) || 0) + 1);
  assert.equal(createHash('sha256').update(fs.readFileSync(d.file)).digest('hex'),d.sha256,d.id);
}
const listed = [...sources.matchAll(/^- \[.+?\]\(([^)]+)\) · (\d+) sounds?$/gm)];
assert.equal(listed.length, counts.size);
assert.deepEqual(new Map(listed.map(([,url,n])=>[url,Number(n)])), counts);
const files=fs.readdirSync('selected').filter(f=>/\.wav$/i.test(f)).sort();
assert.deepEqual(files,data.map(d=>d.id+'.wav').sort());
console.log('selected',files.length,'sources',counts.size);
for (const file of ['README.md','SOURCES.md','docs/guide.md','docs/catalog.md','docs/generate.cjs','player.html.in','deck.js','catalog.json','index.html','music/metadata.json','audio/sfx/index.json']) {
  assert.doesNotMatch(fs.readFileSync(file,'utf8'), /\p{Script=Han}|\u3000|[\uff01-\uff5e]/u, file);
}
