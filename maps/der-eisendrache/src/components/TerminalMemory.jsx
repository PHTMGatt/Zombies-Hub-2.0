import React from 'react';
import { Mark, symbols } from '../data/terminalMarks';
import { terminalSites } from '../data/questRun';
import '../styles/components/TerminalMemory.css';

export default function TerminalMemory({ run, selectTerminal, changeLayout }) {
  const site = run.terminalSite;
  const recorded = run.terminalLayouts[site];
  const complete = recorded.length === 3;
  // Each station displays a permutation of the four marks. The safe code can repeat marks.
  const positions = complete ? [...recorded, symbols.find(mark => !recorded.includes(mark.id)).id] : recorded;
  const prompts = [
    'Tap the first three symbols from left to right.',
    'Tap the second symbol from the left.',
    'Tap the third symbol. The last fills itself.',
    'Match the top symbol to its screen number.',
  ];
  return <section className="de-memory" aria-label="Terminal memory">
    <div className="de-memory__sites" role="group" aria-label="Terminal station">
      {Object.entries(terminalSites).map(([id, label]) =>
        <button key={id} type="button" aria-pressed={site === id}
          onClick={() => selectTerminal(id)}>{label}</button>
      )}
    </div>
    <p className="de-memory__prompt" role="status">{prompts[recorded.length]}</p>
    <div className="de-memory__marks" role="group" aria-label={terminalSites[site] + ' lower screens, numbered from left'}>
      {symbols.map(symbol => {
        const screen = positions.indexOf(symbol.id) + 1;
        return <button type="button" key={symbol.id} data-recorded={screen > 0}
          aria-disabled={screen > 0} aria-label={screen ? symbol.name + ', screen ' + screen : 'Record ' + symbol.name}
          onClick={() => { if (!screen) changeLayout(site, 'record', symbol.id); }}>
          <Mark symbol={symbol} />
          <span>{symbol.name}</span>
          <strong>{screen ? 'Screen ' + screen : '—'}</strong>
        </button>;
      })}
    </div>
    <div className="de-memory__edits">
      <button type="button" disabled={!recorded.length} onClick={() => changeLayout(site, 'undo')}>Undo last</button>
      <button type="button" disabled={!recorded.length} onClick={() => changeLayout(site, 'clear')}>Clear layout</button>
    </div>
  </section>;
}
