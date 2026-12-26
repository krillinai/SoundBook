const {data, icons, featured, scenes} = library;
const $ = id => document.getElementById(id);
let playback, timer, frameId;
const theme = getComputedStyle(document.documentElement);
const accent = theme.getPropertyValue('--accent').trim();

function action(button, icon, label, text = '') {
  button.innerHTML = icons[icon] + (text ? '<span>' + text + '</span>' : '');
  button.title = label;
  button.setAttribute('aria-label', label);
}

function download(link, d) {
  link.href = d.file;
  link.download = d.id + '-' + d.label + '.wav';
  link.title = 'Download ' + d.label + ' (WAV)';
  if (location.protocol === 'file:') {
    link.removeAttribute('download');
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = 'Open ' + d.id + '.wav or right-click to save';
    link.onclick = stop;
  }
  link.setAttribute('aria-label', link.title);
}

// Pool adjacent peaks on narrow screens so very short transients stay visible.
function draw(canvas, d, ratio = 0) {
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const scale = window.devicePixelRatio || 1;
  const w = Math.round(width * scale), h = Math.round(height * scale);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  const count = Math.min(d.wave.length, Math.floor(width / 3));
  const interval = w / count;
  ctx.fillStyle = theme.getPropertyValue('--wave').trim();
  for (let i = 0; i < count; i++) {
    const from = Math.floor(i * d.wave.length / count);
    const to = Math.floor((i + 1) * d.wave.length / count);
    let peak = 0;
    for (let j = from; j < to; j++) peak = Math.max(peak, d.wave[j]);
    const bar = Math.max(1.5 * scale, peak * h);
    const x = Math.round(i * interval);
    ctx.fillRect(x, Math.round((h - bar) / 2), Math.max(1, Math.round(interval * .66)), Math.ceil(bar));
  }
  if (ratio > 0) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w * ratio, h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillRect(Math.round(w * ratio), 0, Math.ceil(scale), h);
  }
}

function progress(row, d, ratio) {
  const seek = row.querySelector('.seek');
  seek.value = Math.round(1000 * ratio);
  seek.setAttribute('aria-valuetext', (ratio * d.duration).toFixed(2) + ' of ' + d.duration.toFixed(2) + ' seconds');
  draw(row.querySelector('canvas'), d, ratio);
}

function stop() {
  clearTimeout(timer);
  cancelAnimationFrame(frameId);
  if (playback) {
    const {audio, row, sound, resetButton} = playback;
    playback = null;
    audio.onended = null;
    audio.pause();
    if (resetButton) resetButton();
    else {
      row.classList.remove('active');
      action(row.querySelector('.play'), 'Play', 'Play ' + sound.label);
      progress(row, sound, 0);
    }
  }
  action($('seq'), 'ListMusic', 'Play page', 'Play page');
  $('seq').disabled = !items.length;
}

/*LOCAL*/
function bindComparison(button, sound) {
  const text = sound ? 'With voice' : 'Voice only';
  const label = sound ? sound.label + ' with voice' : 'voice only';
  const resetButton = () => {
    button.classList.remove('playing');
    action(button, 'Play', 'Play ' + label, text);
  };
  resetButton();
  button.onclick = () => {
    const same = playback?.button === button;
    stop();
    if (same) return;
    $('notice').textContent = '';
    const audio = new Audio('preview/' + (sound?.id || 'voice') + '.wav');
    playback = {audio, button, resetButton};
    button.classList.add('playing');
    action(button, 'Square', 'Stop ' + label, text);
    $('seq').disabled = false;
    action($('seq'), 'Square', 'Stop playback', 'Stop');
    audio.onended = stop;
    audio.play().catch(() => {
      if (playback?.audio !== audio) return;
      stop();
      $('notice').textContent = 'Could not play the voice preview. Check the preview folder and try again.';
    });
  };
}

/*ENDLOCAL*/
function play(sound, position = -1, ratio = 0) {
  stop();
  $('notice').textContent = '';
  const row = $(sound.id);
  const audio = new Audio(sound.file);
  playback = {audio, row, sound};
  row.classList.add('active');
  action(row.querySelector('.play'), 'Square', 'Stop ' + sound.label);
  action($('seq'), 'Square', 'Stop playback', 'Stop');
  if (ratio) audio.currentTime = ratio * sound.duration;
  function tick() {
    if (playback?.audio !== audio) return;
    progress(row, sound, Math.min(1, audio.currentTime / sound.duration));
    if (!audio.ended) frameId = requestAnimationFrame(tick);
  }
  tick();
  audio.onended = () => {
    if (position < 0 || position + 1 >= Math.min(items.length, (page + 1) * size)) return stop();
    timer = setTimeout(() => play(items[position + 1], position + 1), 380);
  };
  audio.play().catch(() => {
    if (playback?.audio !== audio) return;
    stop();
    $('notice').textContent = 'Could not play ' + sound.id + '. Check the audio file or your connection and try again.';
  });
}

function bindPlayback(row, sound) {
  const button = row.querySelector('.play');
  action(button, 'Play', 'Play ' + sound.label);
  button.onclick = () => playback?.row === row ? stop() : play(sound);
  const seek = row.querySelector('.seek');
  seek.title = 'Seek in ' + sound.label + ' · Peak at ' + sound.peakMs + ' ms';
  seek.setAttribute('aria-label', 'Playback position for ' + sound.label);
  seek.setAttribute('aria-valuetext', '0 of ' + sound.duration.toFixed(2) + ' seconds');
  seek.oninput = () => {
    const ratio = seek.valueAsNumber / 1000;
    if (playback?.row === row && !playback.audio.ended) {
      playback.audio.currentTime = ratio * sound.duration;
    } else {
      play(sound, -1, ratio);
    }
  };
}
$('seq').onclick = () => playback ? stop() : play(items[page * size], page * size);
