import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

/*
 * Keyboard travel inside a map guide (Bryen, 2026-12-19). One hook for every guide, found by the labels the guides
 * already carry, so no guide needs its own wiring:
 *   Left / Right  -> the map's own tab row, nav[aria-label$="guide navigation"] (never the site header).
 *   Up / Down     -> the step list, nav[aria-label="Quest steps"], once a step in it was clicked or tabbed to. Picking
 *                    a step moves focus to the step itself (useHashFocus) and Der folds its list away, so the list
 *                    stays "armed" until a click elsewhere or Tab; while not armed, Up / Down scroll the page.
 * Each move clicks the link, so the route, hash and history change exactly as a click does, and the focus ring
 * comes back to the new step in the list once the page has landed.
 * Hands off: typing, held modifiers, open dialogs, widgets that own their arrows (sliders, tab lists, radio groups,
 * listboxes, menus, media), and any page marked data-own-arrows (Shadows' tram, which runs on Left / Right).
 */
const OWN_ARROWS = 'input, select, textarea, [contenteditable=""], [contenteditable="true"], video, audio, iframe, '
  + '[role="slider"], [role="tablist"], [role="tab"], [role="radiogroup"], [role="radio"], [role="listbox"], '
  + '[role="option"], [role="menu"], [role="menuitem"], [role="spinbutton"], [role="grid"], [role="tree"]';

const visible = link => link.offsetParent !== null;
const links = nav => [...nav.querySelectorAll('a[href]')];

// After a move, the landing code focuses the step or the page it lands on (useHashFocus, App's route focus). For a
// moment after each move, focus that lands anywhere else goes back to the link, so the ring stays where the keys are.
let keep = null;
function go(list, from, step, current) {
  const at = list.indexOf(from);
  const next = list[at + step];
  if (at < 0 || !next) return false;
  // The page may rebuild the row; find the link again by what marks it current (aria-current) once it lands.
  const nav = next.closest('nav');
  const label = nav.getAttribute('aria-label');
  // The link itself while it lives; if the page rebuilt the row, the new row's current link (aria-current lags
  // a render behind, so it is only the fallback: preferring it bounced quick repeat presses back a step).
  keep = { find: () => (next.isConnected ? next : document.querySelector(`.map-module nav[aria-label="${label}"] a[aria-current="${current}"]`)),
    until: performance.now() + 1500 };
  next.focus({ preventScroll: true });
  next.click();
  // A rebuilt page can also drop focus to <body>, which fires no focusin: look again as the page settles.
  for (const wait of [250, 600, 1200]) setTimeout(() => holdFocus({ target: document.activeElement }), wait);
  return true;
}
function holdFocus(event) {
  if (!keep || performance.now() > keep.until) { keep = null; return; }
  const link = keep.find();
  if (!link || event.target === link || !visible(link)) return;
  queueMicrotask(() => link.focus({ preventScroll: true }));
}

export function useGuideKeys() {
  useEffect(() => {
    let armed = null;
    const stepList = node => node?.closest?.('.map-module nav[aria-label="Quest steps"]');
    const arm = event => {
      if (event.type === 'pointerdown') keep = null;
      else holdFocus(event);
      armed = stepList(event.target) ?? (event.type === 'pointerdown' ? null : armed);
    };
    const keys = event => {
      if (event.key === 'Tab') { armed = null; keep = null; return; }
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const vertical = event.key === 'ArrowUp' || event.key === 'ArrowDown';
      if (!vertical && event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.target.closest?.(OWN_ARROWS) || document.querySelector('dialog[open]')) return;
      const guide = document.querySelector('.map-module');
      if (!guide) return;
      const step = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;

      if (vertical) {
        const nav = stepList(document.activeElement) ?? (armed?.isConnected ? armed : null);
        if (!nav) return; // Not in the step list: let the page scroll.
        armed = nav;
        const list = links(nav);
        const here = list.find(link => link === document.activeElement) ?? list.find(link => link.getAttribute('aria-current') === 'step');
        if (go(list, here, step, 'step')) event.preventDefault();
        return;
      }
      if (guide.querySelector('[data-own-arrows]')) return;
      const tabs = guide.querySelector('nav[aria-label$="guide navigation"]');
      if (!tabs) return;
      const list = links(tabs).filter(visible);
      const current = list.find(link => link.getAttribute('aria-current') === 'page');
      if (go(list, current, step, 'page')) event.preventDefault();
    };
    window.addEventListener('pointerdown', arm, true);
    window.addEventListener('focusin', arm, true);
    window.addEventListener('keydown', keys);
    return () => {
      window.removeEventListener('pointerdown', arm, true);
      window.removeEventListener('focusin', arm, true);
      window.removeEventListener('keydown', keys);
    };
  }, []);
}

// Wraps the map guide routes, so the keys only ever exist inside a guide.
export default function GuideKeys() {
  useGuideKeys();
  return <Outlet />;
}
