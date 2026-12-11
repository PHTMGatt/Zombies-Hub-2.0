import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import postcss from 'postcss';
import { createServer } from 'vite';

// Curated rest faces, including the new Alcatraz feature and five original illustrations.
const featured = [
  ['Mob of the Dead', '/maps/mob-of-the-dead', 'alcatraz-cerberus-cellblock.webp', '28f5f93375ec0c1e4a3c3c2c5fb08cc92748158b27a07347cbda8b9d5038b43b'],
  ['Origins', '/maps/origins', 'Origins.webp', '2990f5764a630d32ff9cd0327e82a2395cd0819756e0ebea4c2ba4031ca70fa6'],
  ['Revelations', '/maps/revelations', 'Rev.webp', 'bbb15d2954714fe5d080ff53f5fd554e8830559494ed28de796a8ba134b064d6'],
  ['Der Eisendrache', '/maps/der-eisendrache', 'DE.webp', 'b18b45d9328c4025a7c884ca7c82108b9671f43f79dbf61ac27d2d43c1c0be6e'],
  ['Gorod Krovi', '/maps/gorod-krovi', 'GK.webp', '440e1958c994471a4a3ac621611d0a1d1299e6f0aed88a1a22767ca21731e7f5'],
  ['Side Easter Eggs', '/side-easter-eggs', 'SideEE.webp', '850cf9101e18720c7d0bee8e8695e5dfba314496b30824cdce339b920aa8eda8'],
];
// Load the router and its consumers in one SSR graph so their contexts match.
const cacheDir = mkdtempSync(join(tmpdir(), 'hub-presentation-'));
const server = await createServer({
  root: resolve(import.meta.dirname, '..'), configFile: false, logLevel: 'error', cacheDir,
  appType: 'custom', server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: {
    noExternal: ['react-router-dom', 'react-router', 'react-icons'],
    resolve: { conditions: ['node', 'module-sync', 'module', 'development'] },
  },
});
let home, catalog;
try {
  const { MemoryRouter } = await server.ssrLoadModule('react-router-dom');
  const render = async (file, route) => {
    const { default: Page } = await server.ssrLoadModule('/apps/hub/src/pages/' + file + '.jsx');
    return renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [route] }, createElement(Page)));
  };
  home = await render('Home', '/');
  catalog = await render('AllMaps', '/allmaps');
} finally {
  await server.close();
  rmSync(cacheDir, { recursive: true, force: true });
}
const links = (html) => [...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].map(([link]) => link);
const hubFile = path => new URL('../apps/hub/src/' + path, import.meta.url);

function checkArt(markup, name, digest) {
  const directory = name === 'alcatraz-cerberus-cellblock.webp'
    ? 'maps/mob-of-the-dead/src/assets/images/'
    : 'apps/hub/src/assets/images/Featured/';
  assert.ok(markup.includes('/' + directory + name + ')'), `Rendered art should be ${name}`);
  const bytes = readFileSync(new URL('../' + directory + name, import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, name + ' was replaced');
}

test('Home keeps search, the original hero, Featured and quick access in that order', () => {
  // A saved-run shortcut is an optional link before search.
  const sections = [...home.matchAll(/<section\b[^>]*\bclass="([^"]+)"/g)].map(([, cls]) => cls);
  assert.deepEqual(sections, ['home', 'home-search', 'home-hero-panel', 'home-featured', 'home-utility-strip']);
  assert.match(home, /<h1[^>]*>Every map\. Every hunt\. One hub\.<\/h1>/);
  assert.match(home, /<h2[^>]*>Pick your next run\.<\/h2>/);
  assert.match(home, /<h2[^>]*>Know what you need\?<\/h2>/);
  assert.doesNotMatch(home, /<h[1-6][^>]*>\s*Main quests\s*<\/h[1-6]>|class="home-quests"/i);
  const hero = home.match(/<section\b[^>]*class="home-hero-panel"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero, 'Hero section is missing');
  checkArt(hero, 'AllMaps.webp', 'c2b1b21036c1d4472d936f8a5b9fdc2f7767e3b363dee7a9c81bbbbfcafb9406');
  assert.deepEqual(links(hero).map(link => link.match(/href="([^"]+)"/)[1]), ['/allmaps', '/easter-eggs']);
});

test('Featured leads with Alcatraz and routes each illustration to its guide', () => {
  const cards = links(home).filter(link => /class="home-card"/.test(link));
  assert.equal(cards.length, featured.length);
  featured.forEach(([name, href, image, digest], index) => {
    const card = cards[index];
    assert.ok(card.includes(`href="${href}"`), name);
    assert.ok(card.includes(`<h3>${name}</h3>`), name);
    assert.ok(card.includes('home-card-overlay') && card.includes('home-card-content'), name);
    checkArt(card, image, digest);
  });
});

test('Featured keeps its responsive grid and lifts the whole card on fine-pointer hover', () => {
  const css = postcss.parse(readFileSync(hubFile('styles/pageStyles/Home.css'), 'utf8'));
  const layouts = [];
  const art = new Map();
  const hoverRules = [];
  css.walkRules(rule => {
    if (rule.selectors.includes('.home-grid')) {
      rule.walkDecls('grid-template-columns', d => layouts.push([rule.parent.params ?? 'default', d.value]));
    }
    if (rule.selectors.includes('.home-card')) rule.walkDecls(d => art.set(d.prop, d.value));
    if (rule.selectors.some(selector => selector.includes('.home-card') && selector.includes(':hover'))) {
      assert.deepEqual(rule.selectors, ['.home-card:hover']);
      assert.match(rule.parent.params, /hover: hover/);
      assert.match(rule.parent.params, /pointer: fine/);
      rule.walkDecls(d => {
        if (d.prop === 'transform') assert.match(rule.parent.params, /prefers-reduced-motion: no-preference/);
        assert.ok(['transform', 'border-color', 'box-shadow', 'z-index'].includes(d.prop));
        hoverRules.push(d.prop);
      });
    }
  });
  assert.ok(hoverRules.includes('z-index') && hoverRules.includes('transform'));
  assert.deepEqual(layouts, [
    ['default', 'repeat(12, minmax(0, 1fr))'],
    ['(max-width: 900px)', 'repeat(2, minmax(0, 1fr))'],
    ['(max-width: 640px)', '1fr'],
  ]);
  assert.equal(art.get('background-size'), 'cover');
  assert.equal(art.get('background-position'), 'center');
});

test('All Maps identifies the edition once and keeps DLC details beneath the illustration', () => {
  const cards = links(catalog).filter(link => /class="map-card\b/.test(link));
  assert.ok(cards.length > 0);
  for (const card of cards) {
    assert.match(card, /class="map-card__art-backdrop"/);
    assert.match(card, /class="bg-main"/);
    assert.match(card, /class="map-card__release"/);
    assert.match(card, /aria-label="[^"]+Black Ops/);
    assert.doesNotMatch(card, /class="map-game-chip"/);
    assert.match(card, /class="map-dlc"[^>]*>[^<]+</);

  }
});

test('All Maps fills compact responsive cards with map artwork', () => {
  assert.match(catalog, /class="maps-grid allmaps-art-grid"/);
  assert.match(catalog, /<input[^>]*aria-label="Search maps, games, or DLC"/);
  const css = postcss.parse(readFileSync(hubFile('styles/pageStyles/AllMaps.css'), 'utf8'));
  const styles = new Map();
  const columns = [];
  css.walkRules(rule => {
    for (const selector of rule.selectors) {
      rule.walkDecls(decl => {
        styles.set(selector + ' / ' + decl.prop, decl.value);
        if (decl.prop === 'grid-template-columns' && /\.(?:maps-grid|allmaps-art-grid)\b/.test(selector)) {
          columns.push([rule.parent.params ?? 'default', decl.value]);
        }
      });
    }
  });
  assert.equal(styles.get('.allmaps-art-grid .map-card .bg-main / background-size'), 'contain');
  assert.match(styles.get('.map-card__art-backdrop / filter') ?? '', /blur\([1-9]/);
  assert.equal(styles.get('.map-card__art-title / text-align'), 'left');
  assert.deepEqual(columns, [
    ['default', 'repeat(auto-fill, minmax(min(100%, 14rem), 1fr))'],
    ['default', 'repeat(auto-fill, minmax(min(100%, 18rem), 1fr))'],
    ['(max-width: 1100px)', 'repeat(3, minmax(0, 1fr))'],
    ['(max-width: 800px)', 'repeat(2, minmax(0, 1fr))'],
    ['(max-width: 560px)', '1fr'],
  ]);
});

test('Der retains the full map-select JPG, including its original nameplate', () => {
  const der = links(catalog).find(link => link.includes('data-map="der-eisendrache"'));
  assert.match(der, /data-nameplate="true"/);
  assert.match(der, /map-select\/der-eisendrache\.jpg/);
  const image = readFileSync(hubFile('assets/images/Catalog/map-select/der-eisendrache.jpg'));
  assert.equal(createHash('sha256').update(image).digest('hex'), 'a2707ccba7c22b3e0f04dd506a2fa3accc6ff5ebff5c098fc4de9fe170894d9f');
});
