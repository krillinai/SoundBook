const assert = require('node:assert/strict');
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const data = require('./catalog.json');
const {featured, scenes} = require('./collections.cjs');
process.chdir(__dirname);
const pages = process.argv.includes('--pages');
const local = !pages && process.argv.includes('--local');
const out = pages ? 'dist/SoundBook/' : '';
assert.equal(data.length,305);
assert.equal(new Set(data.map(d => d.category)).size,17);
assert.equal(featured.length,30);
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
assert(featured.length > 0 && featured.length < data.length);
for (const [name, members] of Object.entries({featured, ...scenes})) {
  assert(members.length && members.length === new Set(members).size, name);
  for (const id of members) assert(ids.has(id), `${name}: unknown sound ${id}`);
  assert(members.some(id => featured.includes(id)), `${name}: no featured sounds`);
}
assert.deepEqual(new Set(Object.values(scenes).flat()), ids, 'Missing scene tags');
const html = fs.readFileSync(out+(local ? 'local.html' : 'index.html'),'utf8');
assert(html.includes(JSON.stringify({featured, scenes}).slice(1,-1)), 'Rebuild the player after editing collections');
assert.doesNotMatch(fs.readFileSync('collections.cjs','utf8'), /\p{Script=Han}/u);
console.log('featured',featured.length,'scenes',Object.keys(scenes).length);
const built=JSON.parse(html.match(/const library = (.+);/)[1]);
const voiceOver = require('./voice-over.cjs');
if (pages) {
  assert.deepEqual(fs.readdirSync(out).sort(), ['.nojekyll','index.html','selected']);
  assert.deepEqual(fs.readdirSync(out+'selected').sort(),files);
  for (const d of data) {
    assert(fs.lstatSync(out+d.file).isFile());
    assert.equal(createHash('sha256').update(fs.readFileSync(out+d.file)).digest('hex'), d.sha256, d.id);
  }
  assert.match(html, /href="https:\/\/github.com\/krillinai\/SoundBook\/blob\/main\/SOURCES.md"/);
  console.log('Pages: 305 verified WAVs, .nojekyll and index.html only');
} else {
  assert.match(html,/href="SOURCES.md"/);
}
assert.deepEqual(built.voiceOver, local ? voiceOver : null, 'Wrong voice-over build');
if (!local) assert.doesNotMatch(html,/id="voice"|id="comparison"|preview\/|Samantha|data:audio\//i);
// Compare the rendered PCM against the original effect, without relying on the renderer.
function pcm(file, bits, channels) {
  const wav = fs.readFileSync(file);
  assert.equal(wav.readUInt16LE(22), channels);
  assert.equal(wav.readUInt32LE(24), 48000);
  assert.equal(wav.readUInt16LE(34), bits);
  for (let i = 12; i + 8 <= wav.length;) {
    const size = wav.readUInt32LE(i + 4);
    if (wav.toString('ascii', i, i + 4) === 'data') return wav.subarray(i + 8, i + 8 + size);
    i += 8 + size + size % 2;
  }
  assert.fail('Missing PCM in ' + file);
}
if (built.voiceOver) verifyMixes();
function verifyMixes() {
const dry = pcm('preview/voice.wav', 16, 1);
assert(dry.length > 48000 && dry.some(x => x), 'Empty voice');
for (const id of Object.keys(voiceOver.cues)) {
  assert(featured.includes(id));
  const {file, channels} = data.find(d => d.id === id);
  const source = pcm(file, 24, channels);
  const mix = pcm('preview/' + id + '.wav', 16, channels);
  const offset = Math.round(48000 * voiceOver.start) * channels;
  assert.equal(mix.length, dry.length * channels);
  assert(offset + source.length / 3 <= mix.length / 2);
  let dot = 0, energy = 0, peak = 0;
  const delta = i => mix.readInt16LE(i*2) - dry.readInt16LE(Math.floor(i/channels)*2);
  for (let i = 0; i < mix.length/2; i++) {
    peak = Math.max(peak, Math.abs(mix.readInt16LE(i*2)));
    const j = (i - offset)*3;
    if (j < 0 || j >= source.length) assert.equal(delta(i), 0, id + ' changed the dry voice');
    else {
      const sample = source.readIntLE(j, 3)/256;
      dot += delta(i)*sample;
      energy += sample*sample;
    }
  }
  const gain = dot/energy;
  assert(gain > 0.05 && peak < 0.67*32768, id + ' missing or too loud');
  for (let i = 0; i < source.length/3; i++) {
    assert(Math.abs(delta(offset+i) - source.readIntLE(i*3, 3)/256*gain) < 1, id + ' residual exceeds one LSB');
  }
  console.log(id, 'mix peak', (20*Math.log10(peak/32768)).toFixed(2), 'dBFS');
}
}
assert.deepEqual(built.data.map(({searchAlias,...entry})=>entry),data,'Rebuild after catalog changes');
assert.match(html, /<html lang="en">/);
assert.doesNotMatch(html.split('<script>')[0], /\p{Script=Han}/u);
assert.doesNotMatch(html, /id="deck"|id="mainplay"/);
for (const file of ['README.md','SOURCES.md','docs/guide.md','docs/catalog.md','docs/generate.cjs','player.html.in','deck.js','catalog.json','music/metadata.json','audio/sfx/index.json']) {
  assert.doesNotMatch(fs.readFileSync(file,'utf8'), /\p{Script=Han}|\u3000|[\uff01-\uff5e]/u, file);
}
