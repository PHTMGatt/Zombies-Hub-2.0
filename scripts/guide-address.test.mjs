import assert from 'node:assert/strict';
import { test } from 'node:test';
import { plainGuideAddress } from '../apps/hub/src/app/guideAddress.js';
import { criticalRoutePaths } from './critical-routes.mjs';

const plain = (address) => {
  const { pathname, hash } = new URL(address, 'https://example.test');
  return plainGuideAddress({ pathname, hash });
};

test('a guide address in capitals or percent-encoding has one plain form', () => {
  for (const [odd, pathname, hash] of [
    ['/maps/Origins?game=Black%20Ops%202', '/maps/origins', ''],
    ['/MAPS/origins/FireStaff#%6Dap', '/maps/origins/firestaff', '#map'],
    ['/maps/revelations#%6Beeper', '/maps/revelations', '#keeper'],
    ['/maps/revelations/step-details#step%2D2', '/maps/revelations/step-details', '#step-2'],
    ['/maps/revelations/egg-locations#bone%2Dspots', '/maps/revelations/egg-locations', '#bone-spots'],
    ['/maps/shadows-of-evil/SPEED-RUN?split=3', '/maps/shadows-of-evil/speed-run', ''],
    ['/maps/%6Frigins', '/maps/origins', ''],
    ['/maps/Revelations#%E0%A4%A', '/maps/revelations', '#%E0%A4%A'],
  ]) assert.deepEqual(plain(odd), { pathname, hash }, odd);
});

test('the plain form is its own plain form, so the shell replaces an address at most once', () => {
  for (const address of [...criticalRoutePaths, '/maps/revelations#keeper', '/maps/origins/', '/maps/mob-of-the-dead#tab-Codes']) {
    assert.equal(plain(address), null, address);
  }
  for (const odd of ['/maps/Origins#%6Dap', '/maps/Revelations#%E0%A4%A', '/maps/Origins#100%25', '/maps/Origins#a%20b', '/maps/Origins#%2523map']) {
    const { pathname, hash } = plain(odd);
    assert.equal(plain(pathname + hash), null, odd);
  }
});

test('a fragment that is not an id, and every address outside the guides, stays as typed', () => {
  for (const address of [
    '/maps/origins#100%25', '/maps/origins#a%20b', '/maps/origins#%E0%A4%A', '/maps/origins#%3Cb%3E',
    '/', '/search?q=A', '/#%66eatured-routes-title', '/maps/Ascension', '/info/verr%C3%BCckt-chronicles', '/side-easter-eggs/de#panzer%2Dhelmet',
    '/maps/Origins-Nope', '/maps/%E0%A4%A',
  ]) assert.equal(plain(address), null, address);
});
