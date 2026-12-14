import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { existsSync } from 'node:fs';
import { cp, mkdir, readFile, readdir, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

// Shared readiness waits for the browser smokes: wait for the page to be done, never for a fixed time.

// Web fonts loaded and two frames painted: late font swaps and the guide's fonts-ready deep-link landing
// (shared/guide/GuideSteps.jsx) have run, so positions read now are final.
export const settled = (page) => page.evaluate(() => document.fonts.ready
  .then(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))));

const root = resolve(import.meta.dirname, '..');

// vite's CLI, from the nearest node_modules up the tree (a clean copy under artifacts/ uses the repo's).
export function viteBin(from = root) {
  for (let dir = from; ; dir = dirname(dir)) {
    const bin = join(dir, 'node_modules', 'vite', 'bin', 'vite.js');
    if (existsSync(bin)) return bin;
    if (dirname(dir) === dir) throw new Error(`vite not found in any node_modules above ${from}`);
  }
}

export const freePort = () => new Promise((done) => {
  const server = createServer().listen(0, '127.0.0.1', () => {
    const { port } = server.address();
    server.close(() => done(port));
  });
});

export async function waitForServer(url, timeoutMs = 60000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok && (await response.text()).includes('id="root"')) return;
    } catch { /* not up yet */ }
    await new Promise((done) => setTimeout(done, 250));
  }
  throw new Error(`preview server did not answer at ${url} within ${timeoutMs / 1000}s`);
}

// `vite preview` of the built app (dist/, or SMOKE_DIST) on a port; resolves once it serves the app.
export const startPreview = (port, outDir = process.env.SMOKE_DIST || 'dist') =>
  startServer(port, [viteBin(), 'preview', '--outDir', outDir, '--host', '127.0.0.1', '--port', String(port), '--strictPort']);

// The same with the server the live site runs, which redirects and caches differently from vite's.
export const startLiveServer = (port, outDir = process.env.SMOKE_DIST || 'dist') =>
  startServer(port, [join(root, 'scripts', 'serve-dist.mjs'), outDir], { PORT: String(port), HOST: '127.0.0.1' });

async function startServer(port, args, env = {}) {
  const child = spawn(process.execPath, args, { cwd: root, env: { ...process.env, ...env }, stdio: ['ignore', 'ignore', 'inherit'] });
  const base = `http://127.0.0.1:${port}`;
  try {
    await waitForServer(`${base}/`);
  } catch (error) {
    child.kill();
    throw error;
  }
  const stop = () => new Promise((done) => {
    if (child.exitCode !== null || child.signalCode !== null) return done();
    child.once('exit', () => done());
    child.kill();
  });
  return { base, stop };
}

// The first published version as a returning visitor has it: this build with every script and stylesheet under another
// name (a deploy renames whatever changed) and the first offline worker. Returns the folder to serve.
export async function olderBuild(newDist = process.env.SMOKE_DIST || 'dist') {
  const folder = join(root, 'artifacts', 'older-build');
  await rm(folder, { recursive: true, force: true });
  await cp(resolve(root, newDist), folder, { recursive: true });
  const assets = join(folder, 'assets');
  const code = (await readdir(assets)).filter((name) => /\.(js|css)$/.test(name));
  const older = new Map(code.map((name) => [name, name.replace(/.{3}(\.\w+)$/, 'old$1')]));
  const rewrite = async (file) => writeFile(file, [...older].reduce((text, [name, old]) => text.replaceAll(name, old), await readFile(file, 'utf8')));
  await Promise.all(code.map(async (name) => {
    await rewrite(join(assets, name));
    await rename(join(assets, name), join(assets, older.get(name)));
  }));
  await Promise.all((await readdir(folder, { recursive: true })).filter((name) => name.endsWith('.html')).map((name) => rewrite(join(folder, name))));
  await cp(join(root, 'scripts', 'fixtures', 'sw-v1.js'), join(folder, 'sw.js'));
  await rm(join(folder, 'offline-files.json'), { force: true });
  return folder;
}

// Use the active Revelations control and wait for both route and content to agree.
export async function selectQuestStep(page, id) {
  const select = page.getByRole('combobox', { name: 'Quest step' });
  if (await select.isVisible()) {
    await select.selectOption(id);
  } else {
    await page.locator(`.rev-quest-index a[href$="#${id}"]`).click();
  }
  await page.locator(`.rev-current-step[id="${id}"]`).waitFor();
}

// Suites run side by side and share artifacts/browser-smoke.json. They take turns, so none reads it half-written
// or drops another's results. A suite replaces only its own earlier results.
export async function saveReport(suite, results) {
  const folder = join(root, 'artifacts');
  const report = join(folder, 'browser-smoke.json');
  const turn = join(folder, 'browser-smoke.lock');
  await mkdir(folder, { recursive: true });
  // Writing takes milliseconds: a turn still held after 10s was left by a killed run.
  for (let wait = 0; wait < 200; wait += 1) {
    if (await mkdir(turn).then(() => true, () => false)) break;
    await new Promise((done) => setTimeout(done, 50));
  }
  try {
    const existing = existsSync(report) ? JSON.parse(await readFile(report, 'utf8')) : [];
    const others = existing.filter((result) => result.suite && result.suite !== suite);
    await writeFile(report, JSON.stringify([...others, ...results.map((result) => ({ suite, ...result }))], null, 2));
  } finally {
    await rmdir(turn).catch(() => {});
  }
}

// Der's guide shows one step at a time, under shorter working titles than its step data.
export const DER_STEPS = [
  ['base-bow', 'Wrath of the Ancients'], ['upgrade-bow', 'Upgrade the bow'], ['gear', 'Prime the Death Ray'],
  ['first-wisps', 'First wisp cycle'], ['past-lab-1', 'Past lab · Groph’s code'], ['death-ray-safe', 'Death Ray · open the safe'],
  ['simon-vril', 'Simon Says terminals'], ['second-wisps', 'Second wisp cycle · Keeper Stone'],
  ['keeper-ritual', 'Charge the Keeper circles'], ['mpd-prep', 'Enter the MPD'],
  ['keeper-boss', 'Break the Keeper’s shield'], ['ending', 'Deliver the Summoning Key'],
];

// Flat main guides: a step's detail lives on the map's Step details tab, one section per step
// (section[data-step=<step id>]). Opens that tab (if needed) and returns the step's section.
export async function stepDetails(page, base, mapRoute, stepId) {
  const url = `${base}${mapRoute}/step-details`;
  if (!page.url().startsWith(url)) await page.goto(url, { waitUntil: 'networkidle' });
  const section = page.locator(`section.step-details__step[data-step="${stepId}"]`);
  await section.waitFor();
  return section;
}

// Flat guide titles start with a screen-reader-only "Step N:"; this is the visible title.
export const visibleTitle = async (locator) => (await locator.innerText()).replace(/^Step \d+:\s*/, '');
