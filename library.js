const categories = {
  Interface: ['界面反馈','MousePointer2'], Switches: ['开关','ToggleLeft'],
  Pops: ['气泡弹出','Bubbles'], Whooshes: ['掠过转场','Wind'],
  Impacts: ['撞击','Hammer'], Keyboard: ['键盘','Keyboard'],
  'Sci-Fi': ['科幻','Orbit'], Engines: ['引擎','Gauge'],
  Explosions: ['爆炸','Bomb'], Mechanical: ['机械','Cog'],
  Doors: ['门锁','DoorOpen'], Paper: ['纸张','Files'],
  Devices: ['电子设备','Camera'], Footsteps: ['脚步衣物','Footprints'],
  Objects: ['日常物件','Package'], Ambience: ['环境','Trees'], Weather: ['自然天气','CloudRain']
};
const sceneAliases = {
  'Product demo':'产品演示', 'Text reveal':'文字出现', Transitions:'转场',
  Charts:'图表', Alerts:'提示', Documents:'文档', 'Tech intro':'科技片头',
  Action:'动作', 'Daily life':'日常', Backgrounds:'背景'
};
const aliases = {
  'Page Turn':'翻页 翻书', Camera:'快门 拍照', 'Bamboo Swish':'挥舞 咻',
  'Single Key':'按键 打字', Switch:'点击 咔哒', Confirm:'确认 成功 提示音',
  Coins:'硬币 金币', Thunder:'打雷', 'Road Traffic':'车流 街道'
};
const all = new Map(data.map(d => [d.id,d]));
const highlights = 'W23 C06 P05 I01 K023 H001 U10 M005 B004 S021 F003 D011 Y012 X073 H011 S012 Y035'.split(' ');
const tracks = [...highlights.map(id => all.get(id)).filter(Boolean), ...data.filter(d => !highlights.includes(d.id))];
const picks = featured.map(id => all.get(id));
const {cues = {}, line} = library.voiceOver || {};
const comparisons = Object.keys(cues).map(id => all.get(id));
const size = 30, tabs = ['all','featured','voice','fav'].filter(id => $(id));
const storage = 'auteur-cc0-sfx-favorites';
let mode = 'all', page = 0, items = [], stars = new Set();
if (library.voiceOver) {
  $('line').textContent = line;
  bindComparison($('dry'));
}
try {
  const saved = localStorage.getItem(storage) || localStorage.getItem('cc0-sfx-01') || '[]';
  stars = new Set(JSON.parse(saved).filter(id => all.has(id)));
} catch {}

const selectedScenes = new Set(), sceneButtons = new Map(), categoryButtons = new Map();
const sceneTags = new Map(data.map(d => [d.id, []]));
for (const [name, ids] of Object.entries(scenes)) {
  for (const id of ids) sceneTags.get(id).push(name);
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => {
    if (!selectedScenes.delete(name)) selectedScenes.add(name);
    refresh();
  };
  sceneButtons.set(name, button);
  $('scenes').append(button);
}
const words = new Map(data.map(d => {
  const tags = sceneTags.get(d.id);
  const name = d.label.replace(/ \d+$/, '');
  return [d.id, [d.id,d.searchAlias,d.label,d.tags,d.original,d.author,d.category,categories[d.category][0],
    aliases[name],...tags,...tags.map(tag => sceneAliases[tag])].join(' ').toLowerCase()];
}));

for (const [cat,[,icon]] of Object.entries({'':['','Layers'], ...categories})) {
  const label = cat || 'All categories';
  if (cat) $('category').add(new Option(label,cat));
  const button = document.createElement('button');
  button.innerHTML = icons[icon] + label + '<small></small>';
  button.onclick = () => {
    $('category').value = cat;
    refresh();
    window.scrollTo(0,0);
  };
  categoryButtons.set(cat,button);
  $('categories').append(button);
}
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icons[el.dataset.icon];
$('all').querySelector('small').textContent = tracks.length;
$('featured').querySelector('small').textContent = picks.length;

function starLabel() {
  $('fav').querySelector('small').textContent = stars.size;
}

function bindShare(row, sound) {
  const button = row.querySelector('.share');
  const label = 'Copy link to ' + sound.id + ' · ' + sound.label;
  action(button, 'Link', label);
  const base = location.protocol === 'file:' ? 'https://krillinai.github.io/SoundBook/' : location.href;
  const url = new URL('./', base);
  url.hash = 'sound=' + sound.id;
  let timeout;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.href);
      if (!row.isConnected) return;
      action(button, 'Check', 'Link copied');
      $('copied').textContent = 'Link copied for ' + sound.id;
      clearTimeout(timeout);
      timeout = setTimeout(() => action(button, 'Link', label), 1800);
    } catch {
      if (!row.isConnected) return;
      document.querySelector('.manual-copy')?.remove();
      const input = document.createElement('input');
      input.className = 'manual-copy';
      input.type = 'url';
      input.readOnly = true;
      input.value = url.href;
      input.setAttribute('aria-label', 'Copy link manually for ' + sound.id);
      input.onfocus = input.onclick = () => input.select();
      input.onkeydown = event => { if (event.key === 'Escape') button.focus(); };
      input.onblur = () => input.remove();
      row.append(input);
      input.focus();
    }
  };
}

function createRow(d) {
  const row = document.createElement('div');
  row.className = 'row grid';
  row.id = d.id;
  row.innerHTML = `
    <button class="play"></button>
    <div class="info"><div class="name"></div><div class="sub"></div>
      <a class="credit" target="_blank" rel="noopener noreferrer"><span></span>${icons.ExternalLink}</a>
    </div>
    <span class="cat"></span>
    <div class="wave">
      <canvas aria-hidden="true"></canvas>
      <input class="seek" type="range" min="0" max="1000" value="0">
    </div>
    <span class="time"></span>
    <a class="source" target="_blank" rel="noopener noreferrer"><span></span>${icons.ExternalLink}</a>
    <button class="share"></button>
    <button class="star">${icons.Star}</button>
    <a class="get">${icons.Download}</a>`;
  const el = selector => row.querySelector(selector);
  bindPlayback(row, d);
  bindShare(row, d);
  el('.name').textContent = d.label;
  el('.name').title = d.label + ' · ' + sceneTags.get(d.id).join(', ');
  el('.sub').textContent = d.id;
  el('.cat').textContent = d.category;
  if (mode === 'voice') {
    el('.sub').textContent += ' · ' + cues[d.id];
    const button = document.createElement('button');
    button.className = 'listen';
    el('.cat').replaceWith(button);
    bindComparison(button, d);
  }
  el('.time').textContent = d.duration.toFixed(2) + ' s';
  for (const link of row.querySelectorAll('.source,.credit')) {
    link.href = d.source;
    link.querySelector('span').textContent = link.className === 'credit' ? d.id : d.author;
    link.title = d.author + ' · ' + d.original;
    link.setAttribute('aria-label','Source: ' + d.author);
  }
  download(el('.get'),d);
  const star = el('.star');
  star.title = 'Favorite ' + d.label;
  star.setAttribute('aria-label',star.title);
  star.setAttribute('aria-pressed',stars.has(d.id));
  star.onclick = () => {
    if (!stars.delete(d.id)) stars.add(d.id);
    star.setAttribute('aria-pressed',stars.has(d.id));
    try { localStorage.setItem(storage,JSON.stringify([...stars])); } catch {}
    starLabel();
    if (mode === 'fav') render();
  };
  return row;
}

function render() {
  stop();
  $('notice').textContent = '';
  starLabel();
  for (const tab of tabs) $(tab).setAttribute('aria-pressed',mode === tab);
  const query = $('query').value.toLowerCase().trim().split(/\s+/);
  const category = $('category').value, length = $('length').value;
  $('anyScene').setAttribute('aria-pressed',!selectedScenes.size);
  $('sceneLabel').textContent = 'Scenes';
  $('sceneToggle').setAttribute('aria-label', 'Scenes, ' + selectedScenes.size + ' selected');
  $('sceneToggle').setAttribute('aria-pressed', selectedScenes.size > 0);
  $('sceneToggle').classList.toggle('filtered',!!selectedScenes.size);
  for (const [name,button] of sceneButtons) button.setAttribute('aria-pressed',selectedScenes.has(name));
  if (library.voiceOver) $('comparison').hidden = mode !== 'voice';
  $('column').textContent = mode === 'voice' ? 'Compare' : 'Category';
  const pool = mode === 'voice' ? comparisons : mode === 'featured' ? picks :
    mode === 'fav' ? tracks.filter(d => stars.has(d.id)) : tracks;
  const matches = pool.filter(d =>
    (!selectedScenes.size || sceneTags.get(d.id).some(name => selectedScenes.has(name))) &&
    (!length || length === (d.duration < .5 ? 'short' : d.duration <= 2 ? 'mid' : 'long')) &&
    query.every(q => all.has(q.toUpperCase()) ? d.id === q.toUpperCase() : words.get(d.id).includes(q)));
  for (const [cat,button] of categoryButtons) {
    button.setAttribute('aria-pressed',category === cat);
    button.querySelector('small').textContent = cat ? matches.filter(d => d.category === cat).length : matches.length;
  }
  items = matches.filter(d => !category || d.category === category);
  const pages = Math.max(1,Math.ceil(items.length / size));
  page = Math.min(page,pages - 1);
  $('prev').disabled = page === 0;
  $('next').disabled = page === pages - 1;
  $('seq').disabled = !items.length;
  $('clear').disabled = !(category || length || selectedScenes.size || query[0]);
  $('count').textContent = items.length + (items.length === 1 ? ' sound' : ' sounds');
  $('page').textContent = (page + 1) + ' / ' + pages;
  document.querySelector('footer').hidden = pages === 1;
  const visible = items.slice(page * size, (page + 1) * size);
  $('results').replaceChildren(...visible.map(createRow));
  if (!visible.length) {
    const emptyStars = mode === 'fav' && !stars.size;
    $('results').innerHTML = '<div class="empty">' + icons[emptyStars ? 'Star' : 'SearchX'] +
      (emptyStars ? 'No favorites yet' : 'No matching sounds') +
      '<button>' + (emptyStars ? 'Browse all sounds' : 'Clear filters') + '</button></div>';
    $('results').querySelector('button').onclick = () => {
      if (emptyStars) mode = 'all';
      reset();
    };
  }
  redraw();
}

function redraw() {
  for (const row of $('results').querySelectorAll('.row')) {
    draw(row.querySelector('canvas'),all.get(row.id),row.querySelector('.seek').valueAsNumber / 1000);
  }
}
function refresh() {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  page = 0;
  render();
}
function reset() {
  selectedScenes.clear();
  $('query').value = $('category').value = $('length').value = '';
  refresh();
}
$('clear').onclick = reset;
$('anyScene').onclick = () => { selectedScenes.clear(); refresh(); };
$('sceneToggle').onclick = () => {
  const open = $('scenes').classList.toggle('open');
  $('sceneToggle').setAttribute('aria-expanded',open);
};
for (const tab of tabs) $(tab).onclick = () => { mode = tab; refresh(); };
for (const id of ['query','category','length']) $(id).oninput = refresh;
for (const id of ['prev','next']) $(id).onclick = () => {
  page += id === 'prev' ? -1 : 1;
  render();
  window.scrollTo(0,0);
};
document.addEventListener('keydown',event => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && event.target !== $('query')) {
    event.preventDefault();
    $('query').focus();
  }
  if (event.key === 'Escape' && playback) stop();
});
window.addEventListener('resize',redraw);
function openLink() {
  const hash = location.hash.slice(1);
  const id = new URLSearchParams(hash).get('sound')?.toUpperCase();
  mode = hash === 'voice-over' && library.voiceOver ? 'voice' : 'all';
  selectedScenes.clear();
  $('category').value = $('length').value = '';
  $('query').value = all.has(id) ? id : '';
  page = 0;
  render();
  if (hash && !all.has(id) && mode !== 'voice') {
    $('notice').textContent = hash === 'voice-over' ? 'Voice previews are local only.' : 'Sound not found. Showing all sounds.';
  }
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',openLink);
openLink();
