import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareReview, reviewByline} from '../lib/reviews.js';
import {ritualDestination, ritualSource} from '../lib/guest-ritual.js';
import {storyForTea} from '../lib/tea-story.js';
import {teas} from '../lib/tea-library.js';
import {REWARD} from '../lib/reward.js';

test('a review needs a known tea and one to five whole stars', () => {
  assert.equal(prepareReview({tea: 'maui-mango', rating: 0}).ok, false);
  assert.equal(prepareReview({tea: 'maui-mango', rating: 6}).ok, false);
  assert.equal(prepareReview({tea: 'maui-mango', rating: 4.5}).ok, false);
  assert.equal(prepareReview({tea: 'https://example.com', rating: 5}).ok, false);
  assert.equal(prepareReview({tea: 'maui-mango', rating: 5}).ok, true);
});

test('review text is trimmed, capped, and publish consent is only an explicit true', () => {
  const r = prepareReview({tea: 'fireberry', rating: '3', body: '  muy\n\n rico ', name: 'x'.repeat(90), publish: 'yes', locale: 'fr'});
  assert.equal(r.value.p_body, 'muy rico');
  assert.equal(r.value.p_name.length, 40);
  assert.equal(r.value.p_publish, false);
  assert.equal(r.value.p_locale, 'es');
  assert.equal(r.value.p_rating, 3);
  assert.equal(r.value.p_city, null);
  assert.equal(prepareReview({tea: 'fireberry', rating: 5, publish: true}).value.p_publish, true);
});

test('byline shows only what the guest typed', () => {
  assert.equal(reviewByline({display_name: 'Ana', city: 'CDMX'}), 'Ana · CDMX');
  assert.equal(reviewByline({}, 'en'), 'A guest');
});

test('the box QR path is fixed and attributed separately from single-tea codes', () => {
  assert.equal(ritualDestination('caja'), '/ritual?from=caja');
  assert.equal(ritualDestination('maui-mango'), '/ritual?tea=maui-mango');
  assert.equal(ritualDestination('constructor'), '/ritual');
  assert.equal(ritualSource('', 'caja'), 'qr:caja');
  assert.equal(ritualSource('maui-mango', ''), 'qr:maui-mango');
  assert.equal(ritualSource('', ''), 'web');
});

test('every tea gets a three-card story built from its own reference facts', () => {
  for (const tea of teas) {
    for (const lang of ['es', 'en']) {
      const cards = storyForTea(tea, lang);
      assert.equal(cards.length, 3);
      assert.equal(cards[0].title, tea.name);
      assert.equal(cards[1].text, tea.ingredients);
      assert.ok(cards[2].title.includes(String(tea.temp)));
    }
  }
});

test('reward is the same for everyone and no random draw is switched on', () => {
  assert.equal(REWARD.drawEnabled, false);
  assert.equal(REWARD.mode, 'circle');
  assert.ok(REWARD.es.body && REWARD.en.body);
});
