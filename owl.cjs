// Two pixels per terminal row. The owl moves behind a stationary laptop.
const colors = {
  '.': '0c0d1c', d: '090928', s: '24195f', v: '693ff1', h: '906eff',
  y: 'ffcb27', b: 'ff8515', l: '7684d9', t: '9fa9fb', i: 'fff6d1',
  g: '64e8bd', r: 'ff827e', w: 'f1f1fb', m: 'b0b2cd', q: '3d3f62',
};
const rgb = Object.fromEntries(Object.entries(colors).map(([key, hex]) =>
  [key, hex.match(/../g).map(n => parseInt(n, 16)).join(';')]));
const ink = key => '\x1b[38;2;' + rgb[key] + 'm';
const paper = key => '\x1b[48;2;' + rgb[key] + 'm';
// Terminal.app leaves a hairline below the lower block. Underline just that glyph in its own color.
const lower = process.env.TERM_PROGRAM === 'Apple_Terminal' ? '\x1b[4m▄\x1b[24m' : '▄';

function sprite(mode, frame) {
  const pixels = Array.from({ length: 36 }, () => Array(40).fill('.'));
  function box(x, y, w, h, color) {
    for (let row = y; row < y + h; row++) pixels[row].fill(color, x, x + w);
  }
  function glyph(x, y, lines, color) {
    lines.forEach((line, j) => [...line].forEach((v, i) => {
      if (v === '#') box(x + i, y + j, 1, 1, color);
    }));
  }

  const work = mode === 'work', fail = mode === 'error', wait = mode === 'wait';
  const done = mode === 'done', sleep = mode === 'sleep';
  const k = frame % 48;
  const closed = sleep && frame >= 4;
  let dx = 0, dy = 0;
  if (work) dy = k % 12 < 5 ? 1 : 0;
  if (fail && frame < 6) {
    dx = [0, -1, 1, -1, 1, 0][frame];
    dy = -1;
  }
  if (wait) {
    dx = 1;
    dy = k % 24 < 12 ? -1 : 0;
  }
  if (done) dy = [1, 1, -1, -2, -3, -3, -2, -1, 0, 1][frame] || 0;
  if (sleep) dy = frame < 6 ? Math.floor(frame / 2) : 2 + Math.round(Math.cos((frame - 7) * Math.PI / 12));

  function head(x, y, w, h, c) { box(x + dx, y + dy, w, h, c); }
  function pair(x, y, w, h, c) { head(x, y, w, h, c); head(40 - x - w, y, w, h, c); }
  box(12, 16, 16, 5, 's');
  head(11, 10, 18, 12, 's');
  head(9, 11, 22, 8, 's');
  head(8, 13, 24, 5, 's');
  head(12, 7, 16, 4, 'v');
  head(9, 9, 22, 2, 'v');
  pair(9, 5, 2, 4, 'v');
  pair(10, 6, 3, 3, 'v');
  pair(11, 7, 4, 3, 'v');
  pair(9, 5, 2, 1, 'h');
  pair(8, 10, 2, 4, 'v');
  pair(7, 12, 2, 6, 'v');
  pair(8, 17, 2, 2, 'v');
  pair(10, 18, 1, 1, 'v');
  pair(11, 10, 7, 2, 's');
  head(18, 10, 4, 1, 'v');
  head(19, 11, 2, 1, 'v');

  const glance = work ? [-1, -1, 0, 1, 1, 0][Math.floor(k / 3) % 6] : wait || (done && frame > 16) ? 1 : 0;
  const blinkAt = wait ? 21 : 16;
  const blinking = !done && !fail && Math.abs(k - blinkAt) <= 1;
  const smile = done && ((frame >= 3 && frame <= 15) || (frame >= 26 && frame <= 30));
  for (const x of [10, 21]) {
    if (closed) {
      head(x + 1, 14, 2, 1, 'y');
      head(x + 2, 15, 5, 1, 'y');
      head(x + 6, 14, 2, 1, 'y');
    } else if (smile) {
      head(x + 1, 14, 2, 2, 'y');
      head(x + 2, 13, 5, 2, 'y');
      head(x + 6, 14, 2, 2, 'y');
    } else if (blinking && k === blinkAt) {
      head(x + 1, 15, 7, 1, 'y');
    } else {
      const shut = blinking || (sleep && frame >= 2);
      for (let row = shut ? 2 : 0; row < (shut ? 6 : 8); row++) {
        const pad = [2, 1, 0, 0, 0, 0, 1, 2][row];
        head(x + pad, 11 + row, 9 - 2 * pad, 1, 'y');
      }
      const pupil = x + 3 + glance + (fail ? 0 : x === 10 ? 1 : -1);
      head(pupil, shut ? 14 : fail ? 13 : wait ? 12 : work ? 15 : 14, 3, shut ? 2 : 3, 'd');
      if (fail) {
        head(x + (x === 10 ? 0 : 4), 10, 5, 1, 'h');
        head(x + (x === 10 ? 5 : 2), 9, 2, 1, 'h');
      }
    }
  }
  head(18, closed ? 17 : 18, 4, 1, 'b');
  head(19, closed ? 18 : 19, 2, fail ? 2 : 1, 'b');

  if (wait) glyph(33, frame % 18 < 9 ? 3 : 4, ['.###.', '#...#', '....#', '..##.', '..#..', '.....', '..#..'], 'y');
  if (fail) glyph(34, frame < 4 ? 3 : 4, ['##', '##', '##', '##', '..', '##'], 'r');
  if (done && frame < 36) {
    for (const [x, y, delay] of [[3, 11, 0], [35, 6, 3], [37, 17, 6], [6, 4, 9]]) {
      const size = [0, 1, 2, 1, 0][(frame + 15 - delay) % 16];
      if (size === undefined) continue;
      box(x - size, y, 2 * size + 1, 1, delay % 2 ? 'g' : 'y');
      box(x, y - size, 1, 2 * size + 1, delay % 2 ? 'g' : 'y');
    }
  }
  if (closed) {
    const first = (frame - 4) % 12;
    for (const age of [first, first + 12]) {
      if (frame < 7 && age > frame - 4) continue;
      const z = age < 10 ? ['###', '.#.', '###'] : ['#####', '...#.', '..#..', '.#...', '#####'];
      glyph(33 + Math.floor(age / 12), 12 - Math.floor(age / 2), z, age > 19 ? 'q' : age < 7 ? 'h' : 't');
    }
  }

  const lid = closed ? 'q' : 'l', mark = closed ? 't' : 'i';
  box(6, 21, 28, 11, lid);
  box(7, 32, 26, 1, lid);
  box(7, 21, 26, 1, closed ? 'l' : 't');
  box(7, 33, 26, 1, 's');
  const n = ['##...#', '###..#', '#.#..#', '#..#.#', '#..#.#', '#...##', '#...##'];
  glyph(10, 24, n, mark);
  glyph(24, 24, n, mark);
  glyph(17, 26, ['.####.', '.....#', '.#####', '#....#', '.#####'], mark);
  for (const x of [7, 28]) {
    const tap = (work && (k % 4 < 2) === (x === 7)) || (wait && x === 28 && k % 12 < 3);
    const y = done && frame > 2 && frame < 13 ? 18 : tap ? 19 : 20;
    box(x + 1, y + 2, 3, 2, 's');
    box(x, y + 1, 5, 2, 's');
    box(x + 1, y, 3, 3, 'v');
    box(x, y + 1, 5, 1, 'v');
    box(x + 1, y, 3, 1, 'h');
  }

  const rows = [];
  for (let y = 0; y < pixels.length; y += 2) {
    let line = '', last = '';
    for (let x = 0; x < 40; x++) {
      const top = pixels[y][x], bottom = pixels[y + 1][x];
      if (last !== top + bottom) {
        line += paper(top);
        if (top !== bottom) line += ink(bottom);
        last = top + bottom;
      }
      line += top === bottom ? ' ' : lower;
    }
    rows.push(last[0] === '.' ? line : line + paper('.'));
  }
  return rows;
}

module.exports = { sprite, ink, paper };
