const fs = require('node:fs');
const path = require('node:path');
const lucide = require('lucide');
process.chdir(__dirname);
const data = require('./catalog.json');
const collections = require('./collections.cjs');
const pages = process.argv.includes('--pages');
const local = !pages && process.argv.includes('--local');
const voiceOver = local ? require('./voice-over.cjs') : null;
if (local && !['voice', ...Object.keys(voiceOver.cues)].every(id => fs.existsSync('preview/'+id+'.wav'))) {
  throw Error('Run npm run render:voice before building the local demo');
}
const icons = {};
for (const name of [
  'Play','Square','Download','Star','ListMusic','Search','ExternalLink','ChevronLeft','ChevronRight',
  'RotateCcw','Sparkles','ChevronDown','ShieldCheck','Link','Check',
  'Layers','MousePointer2','ToggleLeft','Bubbles','Wind','Hammer','Keyboard','Orbit','Gauge','Bomb',
  'Cog','DoorOpen','Files','Camera','Footprints','Package','Trees','CloudRain','SearchX','SlidersHorizontal'
]) {
  const shapes = lucide[name].map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k,v])=>`${k}="${v}"`).join(' ')}/>`).join('');
  icons[name] = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes}</svg>`;
}
// The released WAVs carry their original Chinese names in LIST/INFO.
// Keep the English catalog and the audio itself unchanged.
function infoTitle(wav) {
  for (let p=12; p+8<=wav.length;) {
    const length=wav.readUInt32LE(p+4), end=p+8+length;
    if (wav.toString('ascii',p,p+4)==='LIST' && wav.toString('ascii',p+8,p+12)==='INFO') {
      for (let q=p+12; q+8<=end;) {
        const n=wav.readUInt32LE(q+4);
        if (wav.toString('ascii',q,q+4)==='INAM') {
          return wav.toString('utf8',q+8,q+8+n).replaceAll('\0','').trim()
            .replace(/\s*(\d+)$/, (_,num)=>' '+num.padStart(2,'0'));
        }
        q+=8+n+(n%2);
      }
    }
    p=end+(length%2);
  }
}
for (const d of data) d.searchAlias=infoTitle(fs.readFileSync(d.file));
const license=fs.readFileSync(path.resolve(path.dirname(require.resolve('lucide')),'../../LICENSE'),'utf8');
const template=fs.readFileSync('player.html.in','utf8');
if (!template.includes('/*DATA*/') || !data.length) throw new Error('Missing SoundBook template marker or samples');
const brand=fs.readFileSync('docs/brand/soundbook.svg','utf8').replace('#151517','#f6f5f4');
const html=template.replace(/<!--LOCAL-->([\s\S]*?)<!--ENDLOCAL-->/g, voiceOver ? '$1' : '')
  .replace(/^[ \t]+$/gm, '')
  .replace('/*BRAND*/',Buffer.from(brand).toString('base64'))
  .replace('/*SOURCES*/',pages ? 'https://github.com/krillinai/SoundBook/blob/main/SOURCES.md' : 'SOURCES.md')
  .replace('/*LIBRARY_STYLE*/',()=>fs.readFileSync('deck.css','utf8'))
  .replace('/*LIBRARY_SCRIPT*/',()=>fs.readFileSync('library.js','utf8'))
  .replace('/*PLAYBACK_SCRIPT*/',()=>fs.readFileSync('deck.js','utf8').replace(/\/\*LOCAL\*\/([\s\S]*?)\/\*ENDLOCAL\*\//g, voiceOver ? '$1' : ''))
  .replace('/*DATA*/',()=>JSON.stringify({data,icons,...collections,voiceOver}).replaceAll('<','\\u003c'));
const output = pages ? 'dist/SoundBook' : '.';
if (pages) {
  if (fs.existsSync('dist') && fs.lstatSync('dist').isSymbolicLink()) throw Error('Unexpected symlink: dist');
  fs.rmSync(output, {recursive: true, force: true});
  fs.mkdirSync(output + '/selected', {recursive: true});
  fs.writeFileSync(output + '/.nojekyll', '\n');
  for (const d of data) {
    if (!/^[A-Z]\d+$/.test(d.id) || d.file !== 'selected/'+d.id+'.wav') throw Error('Invalid sound path');
    fs.copyFileSync(d.file, path.join(output, d.file));
  }
}
fs.writeFileSync(path.join(output,local ? 'local.html' : 'index.html'),html+`\n<!-- Lucide\n${license} -->`);
