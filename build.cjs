const fs = require('node:fs');
const path = require('node:path');
const lucide = require('lucide');
process.chdir(__dirname);
const data = require('./catalog.json');
const icons = {};
for (const name of ['Play','Square','Download','Star','AudioLines','ListMusic','Search','ExternalLink','ChevronLeft','ChevronRight','RotateCcw','Library','Layers','FileAudio','SkipBack','SkipForward','Volume2','VolumeX','Info','ChevronDown','CircleCheck','BookOpen']) {
  const shapes = lucide[name].map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k,v])=>`${k}="${v}"`).join(' ')}/>`).join('');
  icons[name] = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes}</svg>`;
}
for (const d of data) if (!fs.existsSync(d.file)) throw Error(d.id);
const license=fs.readFileSync(path.resolve(path.dirname(require.resolve('lucide')),'../../LICENSE'),'utf8');
const template=fs.readFileSync('player.html.in','utf8');
if (!template.includes('/*DATA*/') || !data.length) throw new Error('Missing Sound Lab template marker or samples');
const html=template.replace('/*DECK_STYLE*/',()=>fs.readFileSync('deck.css','utf8'))
  .replace('/*DECK_SCRIPT*/',()=>fs.readFileSync('deck.js','utf8'))
  .replace('/*DATA*/',()=>JSON.stringify({data,icons}).replaceAll('<','\\u003c'));
fs.writeFileSync('index.html',html+`\n<!-- Lucide\n${license} -->`);
