import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { createFootStage } from './footStage';

/*
 * The battlefield behind the Speed Run pages. A giant iron foot hangs over the page; scroll down and it lands on
 * the panel and cracks it (Bryen 2026-11-29). footStage.js draws it. This file decides where it lands, when it
 * drops, and when the scene sleeps.
 * Decoration only. Scrolling stays normal. With reduced motion the foot is simply standing there, nothing moves,
 * and the panel is already cracked. Without WebGL2 the plain storm colours in SpeedRun.css show, with no crack.
 */
const SLEEP_AFTER = 15000; // no scrolling, mouse, keys or taps for this long: stop drawing (a game may be running)
const WORDS = 'SPEED RUN';
const WORD_SHAPE = 6.1; // roughly how many times wider than tall the words are

// The words, white on clear, cropped to the letters, in the guide's own title face.
async function drawWords() {
  const font = "700 420px Rajdhani, 'Segoe UI', sans-serif";
  try { await document.fonts.load(font, WORDS); } catch { /* the next face in the list is used */ }
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.font = font;
  const size = ctx.measureText(WORDS);
  canvas.width = Math.ceil(size.actualBoundingBoxLeft + size.actualBoundingBoxRight) + 8;
  canvas.height = Math.ceil(size.actualBoundingBoxAscent + size.actualBoundingBoxDescent) + 8;
  ctx.font = font;
  ctx.fillStyle = '#fff';
  const start = size.actualBoundingBoxLeft + 4;
  ctx.fillText(WORDS, start, size.actualBoundingBoxAscent + 4);
  const places = [...WORDS].map((letter, i) => {
    const from = start + ctx.measureText(WORDS.slice(0, i)).width;
    return letter === ' ' ? null : [from / canvas.width, (from + ctx.measureText(letter).width) / canvas.width];
  }).filter(Boolean);
  return [canvas, places];
}

export default function SpeedRunScene() {
  const sceneRef = useRef(null);
  const measureRef = useRef(null);
  const { pathname } = useLocation();
  // Goes up when the graphics card was reset (a game can do that) and the scene has to be built again.
  const [build, setBuild] = useState(0);

  useEffect(() => {
    const scene = sceneRef.current;
    const page = scene.closest('.speedrun-page');
    const head = page.querySelector('.speedrun-head');
    const shell = page.querySelector('.speedrun-shell');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let target = null; // the panel it lands on
    let dropAt = 0; // how far down the page it drops
    let down = false;
    let visible = true;
    let sleep = 0;

    // It hit the panel: crack it, jolt the page, and bounce the record.
    const onLand = () => {
      if (!target) return;
      target.dataset.struck = 'now';
      if (target.getBoundingClientRect().top < 60) return;
      // A heavy first drop, then the ground rings twice and settles.
      const jolt = [0, 14, -6, 4, -2, 1, 0].map((y) => ({ translate: `0 ${y}px` }));
      [shell, scene].forEach((part) => part.animate(jolt, { duration: 560, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' }));
      page.querySelector('.speedrun-disc')?.animate(
        [{ translate: '0 0', rotate: '0deg' }, { translate: '0 -34px', rotate: '14deg', offset: 0.35 }, { translate: '0 0', rotate: '18deg', offset: 0.65 }, { translate: '0 -9px', rotate: '20deg', offset: 0.82 }, { translate: '0 0', rotate: '0deg' }],
        { duration: 720, easing: 'ease-out' },
      );
    };

    // Its own new canvas every time, so cleaning up can hand the graphics memory straight back.
    const canvas = document.createElement('canvas');
    canvas.className = 'speedrun-scene__canvas';
    // The foot's shadow and the hatch's gold light fall on the panel too, so the scene and the page are one place
    // (SpeedRun.css draws them from these two numbers).
    let lit = '';
    const onLight = (shade, glow) => {
      const next = `${shade.toFixed(2)} ${glow.toFixed(2)}`;
      if (!target || next === lit) return;
      lit = next;
      target.style.setProperty('--stomp-shade', shade.toFixed(2));
      target.style.setProperty('--stomp-glow', glow.toFixed(2));
    };
    const stage = createFootStage(canvas, { onLand, onLight });
    if (!stage) return undefined;
    scene.prepend(canvas);
    let gone = false;
    canvas.addEventListener('webglcontextlost', (event) => {
      if (gone) return;
      event.preventDefault();
      delete canvas.dataset.ready;
    });
    canvas.addEventListener('webglcontextrestored', () => { if (!gone) setBuild((n) => n + 1); });

    const follow = (now) => {
      if (!target) return;
      const y = window.scrollY;
      if (still) down = true;
      else if (dropAt > 0) down = down ? y > dropAt * 0.35 : y >= dropAt;
      else down = false;
      if (now && down) target.dataset.struck = 'before';
      stage.move(dropAt > 0 ? Math.min(1, Math.max(0, y / dropAt)) : 0, down, now);
    };

    const measure = () => {
      const found = page.querySelector('.speedrun-route__grid, .speedrun-glance, .speedrun-card');
      const box = scene.getBoundingClientRect();
      const panel = found?.getBoundingClientRect();
      const floor = panel ? panel.top - box.top : 0;
      const tall = floor - head.offsetHeight;
      // A phone held sideways has no room above the panel for any of this.
      const fits = tall > 110 && floor < box.height;
      canvas.hidden = !fits;
      const fresh = fits && found !== target;
      target = fits ? found : null;
      if (fresh) lit = '';
      if (!fits) return;

      const unit = Math.min(tall / 7.2, panel.width / 10.5);
      const across = target.classList.contains('speedrun-locked') ? 0.5 : Math.max(0.29, Math.min(0.5, (unit * 5.4) / panel.width));
      const x = panel.width * across;
      // On a phone the foot would hide most of the words, so they are left out.
      const wordWidth = box.width < 600 ? 0 : Math.min(box.width * 0.93, tall * 0.74 * WORD_SHAPE);
      target.style.setProperty('--stomp-x', `${x.toFixed(1)}px`);
      target.style.setProperty('--stomp-size', `${(unit * 19).toFixed(1)}px`);
      stage.place({
        width: box.width,
        height: box.height,
        floor,
        x: panel.left - box.left + x,
        left: panel.left - box.left,
        right: panel.right - box.left,
        unit,
        wordWidth,
        wordLift: Math.max(tall * 0.1, (tall - wordWidth / WORD_SHAPE) * 0.45),
        ratio: Math.min(window.devicePixelRatio || 1, 1.5),
      });

      // As soon as you start scrolling, so a quick flick still sees it land. A page that cannot scroll never drops it.
      const room = document.documentElement.scrollHeight - window.innerHeight;
      dropAt = room < 40 ? 0 : Math.min(30, room * 0.5);
      if (fresh) down = false;
      follow(fresh || still);
    };
    measureRef.current = measure;

    const rest = () => {
      clearTimeout(sleep);
      stage.wake(false);
      scene.dataset.asleep = 'true';
    };
    const stir = () => {
      if (still || !visible || document.hidden) return;
      clearTimeout(sleep);
      sleep = setTimeout(rest, SLEEP_AFTER);
      stage.wake(true);
      delete scene.dataset.asleep;
    };
    const onScroll = () => { follow(false); stir(); };
    const onPointer = (event) => {
      if (event.pointerType === 'mouse' && visible) stage.lean((event.clientX / window.innerWidth) * 2 - 1);
      stir();
    };
    const onHide = () => (document.hidden ? rest() : stir());

    const sizes = new ResizeObserver(measure);
    sizes.observe(page);
    sizes.observe(shell);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) stir(); else rest();
    });
    seen.observe(scene);
    if (!still) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('pointerdown', stir, { passive: true });
      window.addEventListener('keydown', stir);
      document.addEventListener('visibilitychange', onHide);
    }
    drawWords().then((words) => { if (!gone) stage.setWords(...words); });

    return () => {
      gone = true;
      clearTimeout(sleep);
      measureRef.current = null;
      sizes.disconnect();
      seen.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', stir);
      window.removeEventListener('keydown', stir);
      document.removeEventListener('visibilitychange', onHide);
      stage.dispose();
      canvas.remove();
    };
  }, [build]);

  // Each Speed Run page has its own panel to land on.
  useEffect(() => { measureRef.current?.(); }, [pathname]);

  return (
    <div ref={sceneRef} className="speedrun-scene" aria-hidden="true">
      {/* The 3D canvas goes in first, under the snow (see the effect above). */}
      {/* It is a snow map: snow falls across the battlefield (CSS only, off with reduced motion or asleep). */}
      <div className="speedrun-scene__snow" />
      <div className="speedrun-scene__snow speedrun-scene__snow--near" />
    </div>
  );
}
