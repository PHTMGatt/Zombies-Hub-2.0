import React, { useEffect, useRef } from 'react';
import poster from '../../assets/images/speedrun-storm.webp';
import phonePoster from '../../assets/images/speedrun-storm-mobile.webp';

// Both posters are frames from this stage. The scene never extends past the header.
export default function SpeedRunScene() {
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop;
    let generation = 0;

    async function start() {
      const id = ++generation;
      stop?.();
      stop = undefined;
      if (motion.matches) return;
      const { createFootStage } = await import('./footStage');
      if (id !== generation) return;

      const canvas = document.createElement('canvas');
      const page = scene.closest('.speedrun-page');
      const stage = createFootStage(canvas, () => { page.dataset.struck = 'now'; });
      if (!stage) return;
      scene.append(canvas);
      let visible = false;
      let down = false;
      let progress = 0;
      let timer;
      const header = scene.parentElement;
      const rest = () => {
        clearTimeout(timer);
        delete scene.dataset.awake;
        stage.wake(false);
      };
      const wake = () => {
        if (!visible || document.hidden) return;
        clearTimeout(timer);
        scene.dataset.awake = 'true';
        stage.wake(true);
        timer = setTimeout(rest, 4800);
      };
      const resize = () => {
        const width = scene.clientWidth;
        const height = scene.clientHeight;
        if (!width || !height) return;
        const narrow = width <= 600;
        stage.place({
          width, height, floor: height * .97, x: width * (narrow ? .83 : .72),
          left: 0, right: width, unit: height / (narrow ? 9.65 : 7.65), ratio: Math.min(window.devicePixelRatio || 1, 1.35),
        });
      };
      const sync = (initial = false) => {
        const scroll = window.scrollY;
        const next = Math.max(0, Math.min(1, scroll / (scene.clientHeight * .22)));
        const landed = down ? scroll > 8 : next === 1;
        if (!initial && landed === down && (landed || progress === next)) return;
        progress = next;
        down = landed;
        if (!down) delete page.dataset.struck;
        else if (initial) page.dataset.struck = 'rest';
        stage.move(progress, landed, initial);
        wake();
      };
      const onScroll = () => { if (visible) sync(); };
      const onPointer = event => {
        if (!visible || event.pointerType !== 'mouse') return;
        const rect = scene.getBoundingClientRect();
        stage.lean((event.clientX - rect.left) * 2 / rect.width - 1);
        wake();
      };
      const visibility = () => { if (document.hidden) rest(); else wake(); };
      const lost = () => {
        // Leave the matching still as the header if the browser gives the GPU to another app.
        delete canvas.dataset.ready;
        rest();
      };
      const sizes = new ResizeObserver(resize);
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) { sync(); wake(); } else rest();
      });
      resize();
      sync(true);
      sizes.observe(scene);
      observer.observe(scene);
      canvas.addEventListener('webglcontextlost', lost);
      header.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', visibility);
      stop = () => {
        clearTimeout(timer);
        delete page.dataset.struck;
        sizes.disconnect();
        observer.disconnect();
        delete scene.dataset.awake;
        header.removeEventListener('pointermove', onPointer);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', visibility);
        canvas.removeEventListener('webglcontextlost', lost);
        stage.dispose();
        canvas.remove();
      };
    }
    // A failed optional graphics chunk leaves the poster and all guide controls intact.
    const update = () => { start().catch(() => {}); };
    update();
    motion.addEventListener('change', update);
    return () => {
      generation++;
      stop?.();
      motion.removeEventListener('change', update);
    };
  }, []);

  return (
    <div className="speedrun-scene" ref={sceneRef} aria-hidden="true">
      <picture>
        <source media="(max-width: 600px)" srcSet={phonePoster} />
        <img src={poster} width="1536" height="360" alt="" />
      </picture>
    </div>
  );
}
