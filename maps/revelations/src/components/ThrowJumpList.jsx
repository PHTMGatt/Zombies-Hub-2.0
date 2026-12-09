import React from 'react';
import { formatRange } from './RevOptionList';
import './ThrowJumpList.css';

const landmarkGlyphs = {
  // Hanging chandelier, clock face, faceted stone, headstone, cell poster, fountain, barrel.
  'throw-kino-chandelier': 'M12 2v8m-2 1h4m-2 0v6m-8-7v3c0 3 4 4 8 4s8-1 8-4v-3M3 10h2m14 0h2M4 6v2m16-2v2m-8 9 1.5 3-1.5 2-1.5-2z',
  'throw-de-clocktower-face': 'M6 21V8l6-5 6 5v13M4 21h16M6 8h12M15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M12 11v2l1.5 1',
  'throw-shangri-la-focusing-stone': 'M3 9l5-5h8l5 5-9 12zM3 9h18M8 4l2 5 2 12 2-12 2-5',
  'throw-origins-mound-tombstone': 'M7 18V9a5 5 0 0 1 10 0v9M5 18h14v3H5zM10 10h4m-4 3h3',
  'throw-mob-cell-poster': 'M3 3v18M7 3v18M10 5h10v13l-3-1-2 2-5-1zM12.5 8h5m-5 3h3',
  'throw-verruckt-mg42-fountain': 'M3 12h18c-.8 3.4-4.5 5-9 5s-8.2-1.6-9-5zm9 5v3m-4 1h8M8 10c0-2 2-3 4-3s4 1 4 3M12 7V4m-2-1h5',
  'throw-nacht-red-barrel': 'M5.5 6c0-3.5 13-3.5 13 0s-13 3.5-13 0zm0 0-.5 11c0 4.5 14 4.5 14 0l-.5-11M5.5 11c2.5 2 10.5 2 13 0M5 16c2.5 2 11.5 2 14 0',
};

export default function ThrowJumpList({ options, activeKey, onSelect }) {
  const selected = options.find(option => option.key === activeKey);
  return (
    <div className="rev-throw-list">
      <h3 className="rev-throw-list__heading">Throw targets</h3>
      <div className="rev-throw-list__rows" role="group" aria-label="Summoning Key throws">
        {options.map(option => (
          <button
            key={option.key}
            className="rev-throw-list__row"
            type="button"
            aria-pressed={option.key === activeKey}
            onClick={() => onSelect(option)}
          >
            <svg className="rev-throw-list__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d={landmarkGlyphs[option.key]} />
            </svg>
            <span className="rev-throw-list__name">{option.title}</span>
            <span className="rev-throw-list__time">{formatRange(option.start, option.end)}</span>
          </button>
        ))}
      </div>
      {selected?.cue && <p className="rev-aim-note">{selected.cue}</p>}
    </div>
  );
}
