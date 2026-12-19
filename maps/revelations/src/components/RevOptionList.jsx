import React from 'react';

export function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '';
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

export function formatRange(start, end) {
  return Number.isFinite(end) && end > start ? `${formatTime(start)} – ${formatTime(end)}` : formatTime(start);
}

export function RevRegionPicker({ regions, current, onSelect }) {
  return (
    <div>
      <h3 className="rev-panel-heading">Region</h3>
      <div className="rev-regions" role="group" aria-label="Region">
        {regions.map((region) => (
          <button key={region} type="button" aria-pressed={current === region} onClick={() => onSelect(region)}>
            {String(region).split(' / ').map((part, i) => (
              <React.Fragment key={part}>{i > 0 && ' / '}<span className="rev-regions__part">{part}</span></React.Fragment>
            ))}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function RevOptionList({ label, heading, options, activeKey, onSelect }) {
  const selected = options.find(option => option.key === activeKey);
  return (
    <div>
      <h3 className="rev-panel-heading">{heading}</h3>
      <div className="rev-options" role="group" aria-label={label}>
        {options.map((option, index) => {
          const active = option.key === activeKey;
          return (
            <button
              key={option.key}
              type="button"
              className={`rev-option${active ? ' is-active' : ''}`}
              aria-pressed={active}
              onClick={() => onSelect(option)}
            >
              <span className="rev-option__shot" aria-hidden="true">
                {option.photo && <img src={option.photo} alt="" loading="lazy" decoding="async" />}
                <span className="rev-option__index">{String(index + 1).padStart(2, '0')}</span>
              </span>
              <span className="rev-option__title">{option.title}</span>
              <span className="rev-option__meta">{formatRange(option.start, option.end)}</span>
            </button>
          );
        })}
      </div>
      {selected?.cue && <p className="rev-aim-note">{selected.cue}</p>}
    </div>
  );
}
