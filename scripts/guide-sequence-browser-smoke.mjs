import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
/*
 * Every guide exposes its complete sequence in order, with a distinct anchor for every step.
 * Revelations shows the selected step. The guides retain their facts without the old progress tracker.
 */
import assert from 'node:assert/strict';
import { mainSteps } from './smoke-contract.mjs';
import { settled, selectQuestStep } from './smoke-helpers.mjs';
import { chromium } from 'playwright';
import { loadGuides } from './guide-content.mjs';
import { VIEWPORTS } from './smoke-viewports.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const guides = await loadGuides();
const MACHINERY_SELECTORS = '.guide-mode, .guide-progress, .guide-actions, .guide-rail, .guide-tasks button, .guide-menu, .guide-finish, .guide-quickrefs';
const MACHINERY_TEXT = ['Mark step done', 'Walkthrough', 'Quick refs', 'Track it', 'Progress options', 'SWIPE', 'Swipe', '???'];
const results = [];


const browser = await chromium.launch({ headless: true });
try {
  for (const { name, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    // Read each map's own presentation in quest order. Mob shows one bridge trip at a time.
    const readSteps = () => page.locator('li.guide-seq__step:visible, li.flat-guide__step:visible').evaluateAll(items => items
      .filter(item => !item.closest('[aria-hidden="true"]')).map(item => {
        const heading = item.querySelector('h2, h3').cloneNode(true);
        heading.querySelector('.flat-guide__sr')?.remove();
        return { id: item.id, title: heading.textContent.trim() };
      }));
    const readText = async () => (await page.getByRole('main').innerText()).replace(/\s+/g, ' ');
    for (const { guide, route, steps } of guides.filter((entry) => entry.guide !== 'origins')) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      const picks = page.locator('[data-step-tabs] [role="tab"]');
      const rendered = [];
      let expectedTitles = steps.map(step => step.title);
      let guideText = '';
      if (guide === 'revelations') {
        for (const [index, step] of steps.entries()) {
          await selectQuestStep(page, step.id);
          const current = page.locator('.rev-current-step');
          const heading = current.getByRole('heading', { name: `Step ${index + 1}: ${step.title}`, exact: true });
          assert(await heading.isVisible(), `step ${index + 1} names its place in the quest`);
          rendered.push({ id: await current.getAttribute('id'), title: step.title });
          const text = (await current.innerText()).replace(/\s+/g, ' ');
          const expected = [step.goal, ...step.actions, step.cue].filter(Boolean);
          assert.deepEqual(expected.filter(fact => !text.includes(fact)), [],
            `#${step.id}: goal, actions and warnings are readable in the Main Guide`);
          guideText += ' ' + text;
        }
      } else if (guide === 'der-eisendrache') {
        // Der's working titles and mid-round instructions are shorter than its step-detail titles.
        const stages = [
          ['base-bow', 'Wrath of the Ancients', /three dragons.*Family Crypt/i],
          ['upgrade-bow', 'Upgrade the bow', /ranked games.*one upgraded bow per player.*unranked games.*all four/i],
          ['gear', 'Prime the Death Ray', /activate the Death Ray once.*Ragnarok DG-4 for each player/i],
          ['first-wisps', 'First wisp cycle', /four active wisps with an upgraded bow this round.*prime all six teleporter prongs with uncharged base-bow shots.*purple teleporter together/i],
          ['past-lab-1', 'Past lab · Groph’s code', /safe symbols from top to bottom.*blue canister and small fuses/i],
          ['death-ray-safe', 'Death Ray · open the safe', /Protect.*enter the code at Clock Tower.*key card.*both coils.*Destroy/i],
          ['simon-vril', 'Simon Says terminals', /Death Ray to Destroy.*top symbol.*lower screen.*console shuts down/i],
          ['second-wisps', 'Second wisp cycle · Keeper Stone', /next-round growl.*four active wisps with an upgraded bow.*key card.*stone/i],
          ['keeper-ritual', 'Charge the Keeper circles', /Vril beneath the crypt knight.*bow matching the screen tint.*stone at Double Tap/i],
          ['mpd-prep', 'Enter the MPD', /canister.*empty MPD corner.*solo, plant on one blue pyramid tile.*co-op, plant together on separate tiles/i],
          ['keeper-boss', 'Break the Keeper’s shield', /Ragnarok in the ground orb.*open chest.*recharge on Panzers.*three damage phases/i],
          ['ending', 'Deliver the Summoning Key', /blue MPD interface twice.*key to the Clock Tower terminal/i],
        ];
        expectedTitles = stages.map(([, title]) => title);
        // The step list sits behind its button. One shortcut to the safe, for a crew back from the lab, comes first.
        const indexButton = page.getByRole('button', { name: 'Quest steps', exact: true });
        const destinations = page.getByRole('navigation', { name: 'Quest steps', exact: true }).getByRole('link');
        await indexButton.click();
        assert.deepEqual(await destinations.evaluateAll(links => links.map(link => [link.hash.slice(1), link.textContent.trim()])),
          [['death-ray-safe', 'Returned with Groph’s fuses → Open the safe'],
            ...stages.map(([id, title], i) => [id, String(i + 1).padStart(2, '0') + title])],
          'Der offers all twelve named destinations in quest order');
        await indexButton.click();
        await page.goto(base + route + '#' + stages[0][0]);
        for (const [i, [id, title, instruction]] of stages.entries()) {
          if (i) {
            await indexButton.click();
            await destinations.nth(i + 1).click();
          }
          await page.waitForURL(url => url.hash === '#' + id);
          const step = page.locator('main article#' + id);
          const heading = step.getByRole('heading', { name: 'Step ' + (i + 1) + ': ' + title, exact: true });
          await heading.waitFor({ state: 'visible' });
          for (const line of ['.dq-action', '.dq-goal']) assert(await step.locator(line).isVisible(), id + ' shows its task');
          for (const line of await step.locator('.dq-follow').all()) assert(await line.isVisible(), id + ' shows the rest of its task');
          const task = (await step.locator('.dq-action, .dq-follow, .dq-goal').allInnerTexts()).join(' ');
          assert.match(task, instruction, id + ' includes its gameplay instruction');
          assert(await step.getByRole('checkbox', { name: 'Step ' + (i + 1) + ' complete', exact: true }).isVisible());
          const count = String(i + 1).padStart(2, '0') + ' / 12Step ' + (i + 1) + ': ';
          const named = await heading.textContent();
          assert(named.startsWith(count), id + ' counts its place in the quest');
          rendered.push({ id: await step.getAttribute('id'), title: named.slice(count.length) });
          guideText += ' ' + (await step.innerText()).replace(/\s+/g, ' ');
          if (id.endsWith('-wisps')) {
            // Logging the fourth hit sends the crew to the teleporter, on both trips.
            const hits = step.getByRole('button', { name: /^Log hit: / });
            for (let hit = 0; hit < 4; hit += 1) await hits.first().click();
            assert.equal(await step.locator('.dq-action').innerText(), 'Take the purple teleporter together.', id + ' ends at the teleporter');
            await step.getByRole('button', { name: 'Retry hunt', exact: true }).click();
          }
        }
      } else if (guide === 'kino-side') {
        for (const step of steps) {
          const section = page.locator('main #' + step.id);
          assert(await section.getByRole('heading', { name: step.title, exact: true }).isVisible());
          rendered.push({ id: await section.getAttribute('id'), title: step.title });
        }
        guideText = await readText();
        const reelButtons = page.getByRole('group', { name: 'Collected reels' }).getByRole('button');
        assert.equal(await reelButtons.count(), 3);
        await reelButtons.first().click();
        assert.equal(await reelButtons.first().getAttribute('aria-pressed'), 'true');
        await page.reload();
        assert.equal(await reelButtons.first().getAttribute('aria-pressed'), 'true');
      } else if (guide === 'shadows-of-evil') {
        // The playbill shows one act of the quest at a time. Read every act in order.
        const acts = page.getByRole('navigation', { name: 'Quest acts', exact: true }).getByRole('link');
        assert.equal(await acts.count(), 4);
        for (const act of await acts.all()) {
          await act.click();
          await act.and(page.locator('[aria-current="step"]')).waitFor();
          rendered.push(...await readSteps());
          guideText += ` ${await readText()}`;
        }
      } else if (await picks.count()) {
        for (let index = 0; index < await picks.count(); index += 1) {
          await picks.nth(index).click();
          await page.locator(`[role="tabpanel"][aria-labelledby="${await picks.nth(index).getAttribute('id')}"]`).waitFor();
          rendered.push(...await readSteps());
          guideText += ` ${await readText()}`;
        }
      } else {
        rendered.push(...await readSteps());
        guideText = await readText();
      }
      assert.deepEqual(rendered.map((item) => item.id), steps.map((step) => step.id), `${route}: every step renders in data order with its anchor`);
      assert.deepEqual(rendered.map((item) => item.title), expectedTitles, `${route}: step titles match the guide's sequence`);

      // A flat guide shows only number, title and one line; its tasks moved to the tabs (content smoke checks them).
      const flat = await page.locator('.flat-guide').count() > 0;
      const missingTasks = flat ? [] : steps.flatMap((step) => (step.tasks ?? []).flatMap((task) => [task.label, task.hint]))
        .filter(Boolean)
        .filter((text) => !guideText.includes(text.replace(/\s+/g, ' ')));
      assert.deepEqual(missingTasks, [], `${route}: every task label and hint is on the page`);

      assert.equal(await page.locator(MACHINERY_SELECTORS).count(), 0, `${route}: no guide machinery remains`);
      const leftover = MACHINERY_TEXT.filter((text) => guideText.includes(text));
      assert.deepEqual(leftover, [], `${route}: no guide machinery text remains`);

      const duplicateIds = await page.evaluate((ids) => ids.filter((id) => document.querySelectorAll(`[id="${id}"]`).length > 1), steps.map((step) => step.id));
      assert.deepEqual(duplicateIds, [], `${route}: no element id collides with a step id`);
      results.push(`${name}: ${guide} — ${steps.length} steps in order, tasks as text, no machinery`);
    }

    // Links the old Quick refs sheet carried that no map nav covers: each map's Side Easter Egg video.
    for (const [route, href] of [['/maps/gorod-krovi', '/side-easter-eggs/gk'], ['/maps/der-eisendrache', '/side-easter-eggs/de'], ['/maps/shadows-of-evil#finale', '/side-easter-eggs/soe']]) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      assert.equal(await page.locator(`main a[href="${href}"]`).count(), 1, `${route}: guide links to its Side Easter Egg video (${href})`);
    }
    results.push(`${name}: Gorod, DE and Shadows guides link to their Side Easter Egg videos`);

    await page.goto(`${base}/maps/origins`, { waitUntil: 'networkidle' });
    assert.equal(await mainSteps(page).count(), 11, 'All Origins quest steps are immediately visible');
    // Reading the quest never requires leaving the Main Guide: each step says what to do right there. The only links
    // are the four staff puzzles inside the upgrade step, and each carries the way back to it.
    const originsSteps = guides.find(entry => entry.guide === 'origins').steps;
    const quest = await page.locator('.quest-sequence > li').evaluateAll(items => items.map(item => [item.id,
      item.innerText.replace(/\s+/g, ' '), [...item.querySelectorAll('a')].map(link => link.getAttribute('href'))]));
    assert.deepEqual(quest.map(([id]) => id), originsSteps.map(step => step.id), 'Origins steps stay in quest order');
    assert.deepEqual(originsSteps.filter((step, i) => !quest[i][1].includes(step.goal)).map(step => step.id), [], 'Every Origins step shows its task');
    assert.deepEqual(quest.filter(([, , links]) => links.length).map(([id, , links]) => [id, links]),
      [['upgrade-staffs', ['ice', 'fire', 'wind', 'lightning'].map(staff => `/maps/origins/${staff}-staff?from=upgrade-staffs#puzzle`)]],
      'Only the staff upgrade step links out, to its four puzzles');
    results.push(`${name}: complete Origins quest sequence`);
    assert.deepEqual(errors, [], `${name}: page errors: ${errors.join('; ')}`);
    await context.close();

    // A cold deep link lands on the step, below the fixed hub header, even though the map chunk loads lazily.
    const cold = await browser.newContext({ viewport: { width, height } });
    const coldPage = await cold.newPage();
    await coldPage.goto(`${base}/maps/origins#upgrade-staffs`, { waitUntil: 'networkidle' });
    await settled(coldPage);
    // Every pinned bar counts: the hub bar and the map's own header (Origins pins one under the hub bar).
    const position = await coldPage.evaluate(() => {
      const target = document.getElementById('upgrade-staffs').getBoundingClientRect();
      const headerBottom = Math.max(0, ...[...document.querySelectorAll('.hub-header, .map-module header, .map-module [data-pinned]')]
        .filter((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position))
        .map((el) => el.getBoundingClientRect().bottom));
      return { top: target.top, headerBottom, viewport: window.innerHeight };
    });
    assert(position.top >= position.headerBottom - 1, `${name}: deep-linked step sits below every pinned header (${Math.round(position.top)} < ${Math.round(position.headerBottom)})`);
    assert(position.top < position.viewport * 0.4, `${name}: deep-linked step is near the top (${Math.round(position.top)}px of ${position.viewport}px)`);
    results.push(`${name}: cold #upgrade-staffs link lands on the step`);

    // A mistyped or truncated link (#100%) must not take the guide down.
    const brokenErrors = [];
    coldPage.on('pageerror', (error) => brokenErrors.push(error.message));
    await coldPage.goto(`${base}/maps/origins#100%`, { waitUntil: 'networkidle' });
    assert.equal(await mainSteps(coldPage).count(), 11, `${name}: guide still renders with a malformed #fragment`);
    assert.deepEqual(brokenErrors, [], `${name}: malformed #fragment errors: ${brokenErrors.join('; ')}`);
    results.push(`${name}: malformed #fragment is harmless`);
    await cold.close();
  }
} finally {
  await browser.close();
}

console.log(`${results.length} guide sequence checks passed:`);
results.forEach((line) => console.log(`- ${line}`));
