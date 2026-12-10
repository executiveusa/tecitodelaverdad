import test from 'node:test';
import assert from 'node:assert/strict';
import {teas} from '../lib/tea-library.js';
import {truthForTea,ritualDestination,knownTea} from '../lib/guest-ritual.js';
test('all 20 tea references have unique stable slugs',()=>{assert.equal(teas.length,20);assert.equal(new Set(teas.map(t=>t.slug)).size,20);for(const t of teas)assert.equal(knownTea(t.slug),t.slug)});
test('stable packaging redirect never accepts external destinations',()=>{assert.equal(ritualDestination('maui-mango'),'/ritual?tea=maui-mango');for(const x of [undefined,null,'https://example.com','//example.com','../control','bad?tea=maui-mango'])assert.equal(ritualDestination(x),'/ritual')});
test('eight discovery teas reveal distinct bilingual truths',()=>{const found=teas.slice(0,8).map(t=>truthForTea(t.slug));assert.equal(new Set(found.map(x=>x.number)).size,8);for(const t of found){assert.ok(t.es);assert.ok(t.en)}});
