import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// The ScrollCraft engine is vendored unchanged from executiveusa/vibe-engineering
// (skills/scroll-world/vendor/scroll-craft/engine, ScrollCraft 0.3.1). Bespoke
// behaviour belongs in the page, never in these files.
const PINNED = {
  'public/scrollcraft/scrollcraft.js': '4a419b3ede51f64790af7b56c0195ea01c98a84df8e0e768ebf343956b922f39',
  'public/scrollcraft/scrollcraft.css': 'e19eb3aa73b0944626ca56e6e427c76f44753481e04d60f4bac20e8cf1d7758a'
};

for (const [file, hash] of Object.entries(PINNED)) {
  test(`${file} is the untouched vendored engine`, () => {
    const actual = createHash('sha256').update(readFileSync(file)).digest('hex');
    assert.equal(actual, hash);
  });
}

test('the home page carries no scroll cue or section counter text', () => {
  const src = readFileSync('components/experience.js', 'utf8');
  assert.doesNotMatch(src, /desliza|scroll to|scroll down/i);
  assert.doesNotMatch(src, /\d+\s*\/\s*0?\d+\b/);
  assert.doesNotMatch(src, /—/);
});
