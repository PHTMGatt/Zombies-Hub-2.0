import { useEffect, useRef, useState } from 'react';
import originsSpeedRun, { originsSpeedRunVideo } from '../../../../../../shared/data/originsSpeedRun';
import { originsLightningSwitchRoute } from '../../../../../../shared/data/originsLightning';
import { checkpointPlan, TAGS, UNPINNED_SWITCHES } from '../routePlan';

/*
 * The route, ready for a look to draw: the same facts, in the same order, as SpeedRunRoute.jsx. Every look shows
 * all of it: title, summary, video time and link, needs, steps (cue, tag and the full sentence), switches, what to
 * leave with, and the Lightning Switches link. A look may move or restyle these, never drop or reword them.
 */
const findSwitches = (ids) => originsLightningSwitchRoute.filter((item) => ids.includes(item.id));
const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export const checkpoints = originsSpeedRun.route.map((phase, index) => {
  const plan = checkpointPlan[phase.id];
  const timed = Number.isFinite(phase.timestamp);
  return {
    id: phase.id,
    number: index + 1,
    title: phase.title,
    summary: phase.summary,
    time: timed ? formatTime(phase.timestamp) : null,
    watch: timed ? originsSpeedRunVideo.timestampUrl(phase.timestamp) : null,
    needs: plan?.needs ?? [],
    leave: plan?.leave ?? [],
    steps: phase.details.map((detail, step) => {
      const { cue, tag } = plan?.steps[step] ?? {};
      return { detail, cue, tag, tagLabel: tag ? TAGS[tag] : null };
    }),
    switches: findSwitches(plan?.switches ?? []),
    // The guide doesn't say which checkpoint these belong to, so they are only ever "still to set".
    stillToSet: plan?.unpinned ? findSwitches(UNPINNED_SWITCHES) : [],
    hasLightningPage: phase.id === 'lightning',
  };
});

/*
 * Where the reader is. `go` picks a checkpoint. `walk` is Previous / Next: it also moves focus to the panel, so a
 * screen reader hears the new title and focus isn't lost when a button turns disabled. Both bring the start of
 * the panel back into view if it isn't on screen.
 */
export function useCheckpoint() {
  const [index, setIndex] = useState(0);
  const panelRef = useRef(null);
  const shown = useRef(0);
  const walked = useRef(false);

  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    const panel = panelRef.current;
    if (!panel) return;
    if (walked.current) panel.focus({ preventScroll: true });
    walked.current = false;
    const { top } = panel.getBoundingClientRect();
    const clear = parseFloat(getComputedStyle(panel).scrollMarginTop) || 0;
    if (top < clear || top > window.innerHeight * 0.75) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    }
  }, [index]);

  const go = (to) => setIndex(to);
  const walk = (to) => {
    walked.current = true;
    setIndex(to);
  };

  return { index, go, walk, panelRef, current: checkpoints[index], previous: checkpoints[index - 1], next: checkpoints[index + 1] };
}
