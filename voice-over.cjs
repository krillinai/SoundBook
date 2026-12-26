const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const catalog = require('./catalog.json');

const line = 'One small change brings it all into focus.';
const cues = {W05: 'Transition', K023: 'Text reveal', X001: 'Milestone'};
const start = 0.76;
module.exports = {line, cues, start};

// Render once on the local Mac. Only preview files are written, never selected/.
if (require.main === module) {
  process.chdir(__dirname);
  fs.mkdirSync('preview', {recursive: true});
  const take = 'preview/narration.aiff';
  execFileSync('say', ['-v', 'Samantha', '-r', '164', '-o', take, line]);
  try {
    const voice = decode(take);
    const gain = 0.5 / peak(voice);
    const dry = Int16Array.from(voice, sample => Math.round(sample * gain * 32768));
    write('voice', dry);
    for (const id of Object.keys(cues)) {
      const {file, channels} = catalog.find(sound => sound.id === id);
      const fx = decode(file);
      const offset = Math.round(start * 48000) * channels;
      const mix = Int16Array.from({length: dry.length * channels}, (_, i) => dry[Math.floor(i / channels)]);
      if (offset + fx.length > mix.length) throw Error(id + ' would truncate the tail');
      // Hottest 50 ms block at -28 dBFS RMS, limited to 16% of full scale.
      const block = 2400 * channels;
      let loudest = 0;
      for (let i = 0; i < fx.length; i += block) {
        const power = fx.subarray(i, i + block).reduce((sum, x) => sum + x*x, 0);
        loudest = Math.max(loudest, Math.sqrt(power / block));
      }
      const level = Math.min(0.16 / peak(fx), 10 ** (-28/20) / loudest);
      for (let i = 0; i < fx.length; i++) mix[offset+i] += Math.round(fx[i] * level * 32768);
      write(id, mix, channels);
      console.log(id, (20 * Math.log10(level)).toFixed(2), 'dB gain');
    }
  } finally {
    fs.unlinkSync(take);
  }
}

function peak(samples) {
  return samples.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
}
function decode(file) {
  const bytes = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ar', '48000', '-f', 'f32le', '-']);
  return new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
}
function write(id, samples, channels = 1) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', '48000', '-ac', String(channels),
    '-i', '-', 'preview/' + id + '.wav'], {input: samples});
}
