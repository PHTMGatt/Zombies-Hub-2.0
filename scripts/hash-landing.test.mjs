import assert from 'node:assert/strict';
import test from 'node:test';
import { landOn } from '../shared/guide/useHashLanding.js';

test('fonts finishing after departure cannot queue a scroll frame on the next page', async () => {
  let frames = 0;
  globalThis.window = new EventTarget();
  globalThis.document = {
    fonts: { ready: Promise.resolve() }, querySelectorAll: () => [],
    getElementById: () => ({ scrollIntoView() {}, getBoundingClientRect: () => ({ top: 20 }) }),
  };
  globalThis.requestAnimationFrame = () => ++frames;
  try {
    const leave = landOn('saved-step');
    leave();
    await document.fonts.ready;
    assert.equal(frames, 0);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.requestAnimationFrame;
  }
});

test('leaving a missing anchor cancels its pending observer timeout', t => {
  let disconnects = 0;
  t.mock.timers.enable({ apis: ['setTimeout'] });
  globalThis.window = new EventTarget();
  globalThis.document = { getElementById: () => null };
  globalThis.MutationObserver = class {
    observe() {}
    disconnect() { disconnects++; }
  };
  try {
    const leave = landOn('missing-step');
    leave();
    assert.equal(disconnects, 1);
    t.mock.timers.tick(8000);
    assert.equal(disconnects, 1, 'old route still ran its timeout');
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.MutationObserver;
  }
});
