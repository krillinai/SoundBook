// Build the Markdown directory and README artwork from the offline player's catalog.
const fs = require('node:fs');
const data = require('../catalog.json');
process.chdir(__dirname);
for (const dir of ['brand','previews']) fs.mkdirSync(dir, {recursive:true});

const categories = [...new Set(data.map(d => d.category))];
const nav = categories.map(c => `[${c}](#${c.toLowerCase().replaceAll(' ', '-')})`).join(' · ');
const lines = ['# SoundBook Index', '', '[Home](../README.md) · [Guide](guide.md) · [What does CC0 mean?](../README.md#what-does-cc0-mean) · [Sources](../SOURCES.md)', '',
  `${data.length} WAV files in ${categories.length} categories, shortest first within each category. Select a name to open the file, or search for its ID in the offline player.`, '', nav, ''];
for (const category of categories) {
  const clips = data.filter(d => d.category === category).sort((a,b) => a.duration - b.duration);
  lines.push(`## ${category}`, '', `${clips.length} sounds · [Back to top](#soundbook-index)`, '',
    '| Sound | ID | Seconds | Creator and source |', '| --- | --- | ---: | --- |');
  for (const d of clips) lines.push(`| [${d.label}](../${d.file}) | \`${d.id}\` | ${d.duration.toFixed(2)} | [${d.author}](${d.source}) |`);
  lines.push('');
}
fs.writeFileSync('catalog.md', lines.join('\n'));

for (const [name,value,unit,width] of [['sounds',data.length,'Sounds',96],['categories',categories.length,'Categories',118],['format','WAV','48 kHz · 24 bit',138]]) {
  fs.writeFileSync(`brand/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="24" viewBox="0 0 ${width} 24">
  <rect width="${width}" height="24" rx="5" fill="#252528"/>
  <path fill="#ff7869" d="M5 0h35v24H5q-5 0-5-5V5q0-5 5-5Z"/>
  <g font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle">
    <text x="20" y="16.5" fill="#211415">${value}</text>
    <text x="${(width+40)/2}" y="16.5" fill="#f6f5f4">${unit}</text>
  </g>
</svg>\n`);
}

const colors = ['#ff7869','#83d8ed','#f1cb80','#c2aff8'];
const groups = [['C18','P05','U10'],['K023','K006','H001'],['W05','B004','F003'],['Y035','Y040','Y093']];
for (const [i,group] of groups.entries()) {
  for (const id of group) {
    const d = data.find(t => t.id === id);
    const bars = d.wave.map((v,j) => {
      const h = Math.max(1,Math.round(v*36));
      return `M${17+j*2} ${82-h}v${h*2}`;
    }).join('');
    fs.writeFileSync(`previews/${id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="132" viewBox="0 0 320 132">
  <rect width="320" height="132" rx="8" fill="#191b1c"/>
  <g font-family="ui-monospace,Menlo,monospace" font-size="18">
    <text x="16" y="30" font-weight="bold" fill="${colors[i]}">${id}</text>
    <text x="304" y="30" text-anchor="end" fill="#e2e6e4">${d.duration.toFixed(2)} s</text>
  </g>
  <path stroke="${colors[i]}" stroke-width="1.35" d="${bars}"/>
</svg>\n`);
  }
}
