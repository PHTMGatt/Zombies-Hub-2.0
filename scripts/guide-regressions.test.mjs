import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false, envFile: false, appType: 'custom', server: { middlewareMode: true, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['node', 'module-sync', 'module', 'development'] } },
});
after(() => server.close());
const { MemoryRouter } = await server.ssrLoadModule('react-router-dom');
async function render(file, entry) {
  const { default: Page } = await server.ssrLoadModule(file);
  return renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [entry] }, createElement(Page)));
}

test('tombstone order names an accessible group', async () => {
  const html = await render('/maps/revelations/src/pages/MainGuide.jsx', '/maps/revelations#engines');
  const group = html.match(/<[^>]*role="group"[^>]*>/g) ?? [];
  assert.ok(group.some(tag => tag.includes('aria-label="Tombstone order 2, 3, 1, 4"')), 'missing named tombstone group');
});

function controls(node, type) {
  if (Array.isArray(node)) return node.flatMap(child => controls(child, type));
  if (!node?.props) return [];
  return node.type === type ? [node.props] : controls(node.props.children, type);
}

test('loadout edits preserve checks from another tab', async () => {
  const { default: Prep } = await server.ssrLoadModule('/maps/origins/src/Pages/SpeedRun/SpeedRunPrep.jsx');
  const { remove } = await server.ssrLoadModule('/shared/storage.js');
  function openTab() {
    let boxes;
    renderToStaticMarkup(createElement(() => {
      boxes = controls(Prep(), 'input');
      return null;
    }));
    return boxes;
  }

  try {
    const first = openTab();
    const second = openTab();
    first[0].onChange({ target: { checked: true } });
    second[1].onChange({ target: { checked: true } });
    assert.deepEqual(openTab().slice(0, 2).map(box => box.checked), [true, true]);
    first[0].onChange({ target: { checked: false } });
    assert.deepEqual(openTab().slice(0, 2).map(box => box.checked), [false, true]);
  } finally {
    remove('zh-origins-speedrun-loadout');
  }
});

test('printing from Gear includes the twelve quest instructions in order', async () => {
  const home = '/maps/der-eisendrache/src/pages/Home.tsx';
  const base = '/maps/der-eisendrache#';
  const { default: steps } = await server.ssrLoadModule('/maps/der-eisendrache/src/data/deGuideSteps.jsx');
  const html = await render(home, base + 'gear');
  const print = html.match(/<ol class="dq-print-guide">([\s\S]*?)<\/ol>/)?.[1] ?? '';
  const articles = [...print.matchAll(/<li>([\s\S]*?)<\/li>/g)];
  assert.equal(articles.length, steps.length, 'printable quest step count');
  for (const [i, step] of steps.entries()) {
    const screen = await render(home, base + step.id);
    for (const field of ['dq-action', 'dq-goal']) {
      const line = screen.match(new RegExp('<p class="' + field + '">([^<]+)</p>'))[1];
      assert.ok(articles[i][1].includes(line), step.id + ' ' + field);
    }
  }
});
