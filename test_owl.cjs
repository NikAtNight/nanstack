const test = require('node:test');
const assert = require('node:assert/strict');
const { stripVTControlCharacters } = require('node:util');
const { status, screen, target } = require('./nanstack');
const { sprite, paper } = require('./owl.cjs');

const now = Date.now();
const thread = { title: 'Build app', status: 'running', updatedAt: new Date(now).toISOString() };

test('an explicit selection overrides the environment and never requests messages', () => {
  assert.deepEqual(target(['owl']), ['list']);
  assert.deepEqual(target(['owl'], 'current'), ['show', 'current', '--messages', '0']);
  assert.deepEqual(target(['owl', '--thread', 'one'], 'current'), ['show', 'one', '--messages', '0']);
  assert.deepEqual(target(['owl', '--project', './my app'], 'current'), ['list', '--project', './my app']);
  assert.equal(target(['owl', '--thread']), null);
  assert.equal(target(['owl', '--project', '--help']), null);
});

test('project view prioritizes questions and active roots over newer results', () => {
  const child = { ...thread, parentThreadId: 'root', waitingForInput: true };
  const done = { ...thread, status: 'completed' };
  const question = { ...thread, title: 'Review', updatedAt: '2020-01-01', waitingForInput: true };
  assert.equal(status([done, child, thread, question], false, now).title, 'Review');
  assert.equal(status([done, child, thread], false, now).mode, 'work');
  assert.equal(status([done, child], false, now).text, 'Turn complete');
});

test('a pending request needs attention even when the run is active', () => {
  assert.equal(status({ thread: { ...thread, pendingRequestCount: 1 } }, true).mode, 'wait');
  assert.equal(status([{ ...thread, status: 'waiting', blockedOnThreadWait: true }], false).mode, 'work');
  const background = { ...thread, status: 'completed', pendingBackgroundTasks: [{}] };
  assert.equal(status([background], false).mode, 'work');
});

test('sleep follows a minute of inactivity, never a quiet running task', () => {
  const done = { ...thread, status: 'completed' };
  assert.equal(status([done], false, now + 59999).mode, 'done');
  assert.equal(status([done], false, now + 60000).mode, 'sleep');
  assert.equal(status([thread], false, now + 60000).mode, 'work');
  assert.equal(status([], false, now).mode, 'sleep');
});

test('failures, interruptions and bad responses cannot report success', () => {
  assert.equal(status([{ ...thread, status: 'failed' }], false, now).mode, 'error');
  assert.equal(status([{ ...thread, status: 'interrupted' }], false, now).mode, 'idle');
  assert.throws(() => status({}, true));
  assert.throws(() => status([{ ...thread, status: 'unexpected' }], false));
  assert.throws(() => status([{ ...thread, updatedAt: 'invalid' }], false));
});

test('the owl keeps the original half-row detail without styling the caption', () => {
  for (const mode of ['work', 'wait', 'error', 'done', 'idle', 'sleep']) {
    const art = sprite(mode, 28);
    assert.equal(art.length, 18);
    const cells = art.map(stripVTControlCharacters);
    assert.equal(cells[13].trim(), '▄▄    ▄▄▄▄▄   ▄▄');
    assert.equal(cells[16].trim(), '▄'.repeat(26));
    if (process.env.TERM_PROGRAM === 'Apple_Terminal') {
      assert.match(art[13], /\x1b\[4m▄\x1b\[24m/);
    }
    for (const line of art) {
      assert.match(stripVTControlCharacters(line), /^[ ▄]{40}$/);
      assert.equal(line.match(/\x1b\[48;2;[\d;]+m/g).at(-1), paper('.'));
      assert.doesNotMatch(line.replaceAll('\x1b[4m▄\x1b[24m', ''), /\x1b\[(?:4|24)m/);
    }
  }
});

test('a short pane keeps the owl and wraps the title across two lines', () => {
  const title = 'Review settings for the new terminal panel';
  const state = status([{ ...thread, title }], false);
  for (const [cols, rows] of [[80, 24], [80, 12], [42, 16]]) {
    const lines = [...screen(state, 3, false, cols, rows).values()];
    const text = stripVTControlCharacters(lines.map(([, value]) => value).join('\n'));
    assert.ok(lines.some(([, line]) => line.includes(paper('y'))));
    assert.ok(text.replace(/[▄\s]+/g, ' ').includes(title));
    assert.ok(text.includes('Q quit'));
  }
});

test('titles cannot inject terminal instructions or overwrite another row', () => {
  const state = status([{ ...thread, title: '\x1b[2JTest\r\n\x07' + 'x'.repeat(120) }], false);
  assert.doesNotMatch(state.title, /[\x00-\x1f]/);
  for (const [cols, rows] of [[80, 24], [72, 11], [40, 25], [40, 15], [30, 8]]) {
    for (const [row, [left, line]] of screen(state, 4, false, cols, rows)) {
      assert.ok(row < rows);
      assert.ok(left + stripVTControlCharacters(line).length <= cols);
    }
  }
});
