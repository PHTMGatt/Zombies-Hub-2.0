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

// Pin the selected clean covers, including the distinct Featured compositions.
const featured = [
  ['Origins', '/maps/origins', 'Catalog/clean/BO3/origins.webp', 'cda1de17c5c2864c33332fc1d01e9595bb0ac15d32cca5cde9cebab3d589543a'],
  ['Revelations', '/maps/revelations', 'Featured/remastered/revelations.webp', '3602392cbe07f4905e52aa5fd74eb27b83f1f546a2202c4e1156210243e35ad2'],
  ['Mob of the Dead', '/maps/mob-of-the-dead', 'Featured/remastered/alcatraz-island.webp', '53738ac6b0d1f26c2000ecb11606b130a4e1dc6be1ccdd90ecd0b27b293cef8c'],
  ['Der Eisendrache', '/maps/der-eisendrache', 'Catalog/clean/BO3/der-eisendrache.webp', '9b8cf4bbca50e64fe9269bba9c18609347ffc638f334d989e2b01e9704abddfd'],
  ['Gorod Krovi', '/maps/gorod-krovi', 'Catalog/clean/BO3/gorod-krovi.webp', 'a7e23c336511e40659e010559aa1fdb249eca3e3ce6bd889694a7714f5c84238'],
  ['Side Easter Eggs', '/side-easter-eggs', 'Featured/remastered/frozen-clocktower.webp', '2f5eaa0e363ffdbb5e4bd6183bfc1fbf7e6ccad5ed6213957fc7e23fa464e01f'],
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
  const directory = 'apps/hub/src/assets/images/';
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
  checkArt(hero, 'Featured/remastered/all-maps.webp', 'da6e4dc2560696f3b386acf497caaa3df54d0012619aae0d7bc38cd3dab4bb22');
  assert.deepEqual(links(hero).map(link => link.match(/href="([^"]+)"/)[1]), ['/allmaps', '/easter-eggs']);
});

test('Featured keeps the original guide order and matching artwork', () => {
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
    if (rule.selectors.includes('.home-card::after')) rule.walkDecls(d => art.set(d.prop, d.value));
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
    ['default', 'repeat(3, minmax(0, 1fr))'],
    ['(max-width: 900px)', 'repeat(2, minmax(0, 1fr))'],
    ['(max-width: 640px)', '1fr'],
  ]);
  assert.match(art.get('background'), /var\(--card-art\).*contain no-repeat/);
});

test('All Maps identifies the edition once and keeps DLC details beneath the illustration', () => {
  const cards = links(catalog).filter(link => /class="map-card\b/.test(link));
  assert.ok(cards.length > 0);
  for (const card of cards) {
    assert.match(card, /class="map-card__art-backdrop"/);
    assert.match(card, /class="bg-main"/);
    assert.match(card, /class="map-card__release"/);
    assert.match(card, /aria-label="[^"]+(?:Black Ops|World at War)/);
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

test('Der uses the clean castle with one live map-select nameplate', () => {
  const der = links(catalog).find(link => link.includes('data-map="der-eisendrache"'));
  assert.match(der, /Catalog\/clean\/BO3\/der-eisendrache\.webp/);
  assert.equal(der.match(/class="map-card__art-title"/g)?.length, 1);
  assert.doesNotMatch(der, /Catalog\/map-select\//);
});
