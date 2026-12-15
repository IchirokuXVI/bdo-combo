// Browser helpers to measure skill timings in a local 60 fps recording (research only).
// Used for docs/research/ninja-succession/practice-c1-2026-12-15.md.
//
// How to run:
//   1. python scripts/research/local_video_server.py 8767 "<folder with the video>" <out folder>
//   2. Open http://127.0.0.1:8767/<video>.mp4 in a browser, keep the tab visible (a hidden tab
//      does not deliver every frame), paste this file into the console.
//   3. startScan('scan.json', t0, t1, 0.25) plays t0..t1 at quarter speed and records, for every
//      decoded frame, the mean colour of each key on the key overlay and of each skill tracker
//      icon; the result is PUT to the server as JSON. Check progress with __S.n / __S.done.
//      0.25 delivered every frame for a 3440x1440 video; 0.5 dropped about 3% of frames.
//   4. grid('name.png', [times], {x,y,w,h}, scale, perRow) saves labelled crops for reading.
//   5. Analyse the JSON with scripts/research/video_key_events.py.
//
// The coordinates below are for the user's recording of 2026-12-15 (3440x1440): the key overlay
// and tracker did not move. Change KEYS and ICONS for another recording.

const v = document.querySelector('video');
v.pause(); v.muted = true;

window.seekTo = t => new Promise(r => {
  if (Math.abs(v.currentTime - t) < 1e-4) return r();
  v.addEventListener('seeked', () => r(), { once: true });
  v.currentTime = t;
});

// Key overlay: key name -> centre in source pixels. A held key turns yellow.
window.KEYS = { TAB: [915, 190], Q: [998, 190], W: [1088, 190], E: [1228, 190], A: [1023, 255],
  S: [1088, 255], D: [1153, 255], F: [1228, 255], SHIFT: [900, 330], Z: [1007, 330],
  X: [1073, 330], C: [1138, 330], SPACE: [1250, 330], L: [1365, 220], R: [1432, 220] };

// Skill tracker: grid cells around the character. L<col><row>, R<col><row>.
// An icon goes dark on the frame its skill starts. Labels in the game sit under the icons.
window.ICONS = {};
[1127, 1187, 1280, 1373].forEach((x, ci) => [528, 590, 653, 716, 779, 840]
  .forEach((y, ri) => ICONS['L' + ci + ri] = [x, y]));
[2053, 2147].forEach((x, ci) => [528, 590, 653, 716, 779, 840]
  .forEach((y, ri) => ICONS['R' + ci + ri] = [x, y]));

window.startScan = (name, t0, t1, rate = 0.25) => {
  const c = document.createElement('canvas'); c.width = 3440; c.height = 1440;
  const g = c.getContext('2d', { willReadFrequently: true });
  const kn = Object.keys(KEYS), inn = Object.keys(ICONS); const out = [];
  window.__S = { name, done: false, n: 0, out, kn, inn };
  const stat = (x, y, h) => {
    const d = g.getImageData(x - h, y - h, 2 * h, 2 * h).data; let r = 0, gg = 0, b = 0;
    for (let k = 0; k < d.length; k += 4) { r += d[k]; gg += d[k + 1]; b += d[k + 2]; }
    const n = d.length / 4; return [Math.round(r / n), Math.round(gg / n), Math.round(b / n)];
  };
  const cb = (now, m) => {
    g.drawImage(v, 820, 150, 680, 210, 820, 150, 680, 210);      // key overlay
    g.drawImage(v, 1090, 490, 1100, 400, 1090, 490, 1100, 400);  // tracker
    out.push({ t: +m.mediaTime.toFixed(4), k: kn.map(k => stat(...KEYS[k], 8)),
      i: inn.map(k => stat(...ICONS[k], 10)) });
    __S.n++;
    if (m.mediaTime >= t1) {
      v.pause(); __S.done = true;
      fetch('/' + name, { method: 'PUT', body: JSON.stringify({ kn, inn, KEYS, ICONS, rows: out }) })
        .then(() => __S.saved = true);
      return;
    }
    v.requestVideoFrameCallback(cb);
  };
  seekTo(t0).then(() => { v.playbackRate = rate; v.requestVideoFrameCallback(cb); v.play(); });
  return 'started';
};

window.grid = async (name, times, box, scale = 1, perRow = 4) => {
  const tw = Math.round(box.w * scale), th = Math.round(box.h * scale);
  const rows = Math.ceil(times.length / perRow); const c = document.createElement('canvas');
  c.width = perRow * (tw + 4); c.height = rows * (th + 22); const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < times.length; i++) {
    await seekTo(times[i]);
    const x = (i % perRow) * (tw + 4), y = Math.floor(i / perRow) * (th + 22);
    g.drawImage(v, box.x, box.y, box.w, box.h, x, y + 20, tw, th);
    g.fillStyle = '#ff0'; g.font = '16px monospace'; g.fillText(times[i].toFixed(3), x + 2, y + 15);
  }
  const b = await new Promise(r => c.toBlob(r, 'image/png'));
  await fetch('/' + name, { method: 'PUT', body: b });
  return [name, c.width, c.height];
};
