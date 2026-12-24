const assert = require('node:assert/strict');
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const data = require('./catalog.json');
process.chdir(__dirname);
const ids = new Set(), sources = fs.readFileSync('SOURCES.md','utf8');
for (const d of data) {
  const folder = d.review.group === '入选' ? 'selected' : 'reserve';
  assert(/^[A-Z]\d+$/.test(d.id) && !ids.has(d.id), d.id);
  ids.add(d.id);
  assert.equal(d.file, `${folder}/${d.id}.wav`);
  assert.equal(d.license, 'CC0-1.0');
  assert(sources.includes(d.source) && d.review.notes.length && d.wave.length === 144);
  assert.equal(createHash('sha256').update(fs.readFileSync(d.file)).digest('hex'),d.sha256,d.id);
}
for (const dir of ['selected','reserve']) {
  const files=fs.readdirSync(dir).filter(f=>f.endsWith('.wav')).sort();
  assert.deepEqual(files,data.filter(d=>d.file.startsWith(dir+'/')).map(d=>d.id+'.wav').sort());
  console.log(dir,files.length);
}
