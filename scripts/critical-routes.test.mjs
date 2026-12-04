import test from 'node:test';
import assert from 'node:assert/strict';
import { criticalRoutes } from './critical-routes.mjs';
import { mapRoutes } from './prerender-meta.mjs';

// The content smoke reads criticalRoutes; text that moved to a new tab only counts as kept if that tab is read.
test('the content smoke reads every page each dedicated map routes, new tabs included', () => {
  const read = new Set(criticalRoutes.map(([, route]) => route));
  for (const route of mapRoutes()) assert(read.has(route), `${route} is not read by the content smoke`);
});

test('critical route names are unique and file-safe (they name the rendered baselines)', () => {
  const names = criticalRoutes.map(([name]) => name);
  assert.equal(new Set(names).size, names.length, 'duplicate route name');
  for (const name of names) assert.match(name, /^[a-z0-9-]+$/, `"${name}" is not a safe baseline file name`);
});

test('a redirect (Origins and Revelations Step details) is not listed as a page of its own', () => {
  const read = criticalRoutes.map(([, route]) => route);
  for (const route of ['/maps/origins/step-details', '/maps/revelations/step-details']) assert(!read.includes(route), `${route} redirects to the main guide`);
});
