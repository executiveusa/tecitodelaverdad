import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLocalePreference } from '../lib/locale-preference.js';

test('explicit English overrides stored Spanish without reading storage', () => {
  let reads = 0;
  assert.equal(resolveLocalePreference('?lang=en', () => { reads++; return 'es'; }), 'en');
  assert.equal(reads, 0);
});

test('explicit Spanish overrides stored English without reading storage', () => {
  let reads = 0;
  assert.equal(resolveLocalePreference('?lang=es', () => { reads++; return 'en'; }), 'es');
  assert.equal(reads, 0);
});

test('absent query restores saved language', () => {
  assert.equal(resolveLocalePreference('', () => 'en'), 'en');
  assert.equal(resolveLocalePreference('', () => 'es'), 'es');
});

test('unsupported query falls back to saved language', () => {
  assert.equal(resolveLocalePreference('?lang=fr', () => 'en'), 'en');
});

test('unsupported or missing saved language defaults to Spanish', () => {
  assert.equal(resolveLocalePreference('', () => 'fr'), 'es');
  assert.equal(resolveLocalePreference('?lang=fr', () => null), 'es');
});

test('explicit language works with denied storage', () => {
  assert.equal(resolveLocalePreference('?lang=en', () => { throw new Error('denied'); }), 'en');
});

test('denied storage without explicit language defaults safely', () => {
  assert.equal(resolveLocalePreference('', () => { throw new Error('denied'); }), 'es');
});
