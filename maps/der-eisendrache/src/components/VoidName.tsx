import React from 'react';
import { crestNames, readVoidName, saveCrest, saveGlyph } from '../data/bowRun';

type Name = ReturnType<typeof readVoidName>;
type Props = { stage: string; name: Name; onChange: (next: Name) => void };

function NameEditor({ stage, name, onChange }: Props) {
  const wordsOnly = stage === 'crawlers';
  return <ol>{name.order.map((crest: string, i: number) =>
    <li key={i}>
      <span aria-hidden="true">{i + 1}</span>
      <div className="void-name__edit">
        <select aria-label={wordsOnly ? 'Crest ' + (i + 1) : 'Spoken crest ' + (i + 1)} value={crest}
          onChange={event => onChange(saveCrest(i, event.target.value))}>
          <option value="">Choose crest</option>
          {crestNames.map(word => <option key={word}>{word}</option>)}
        </select>
        {!wordsOnly && crest && <input aria-label={'Glyph for ' + crest}
          placeholder="Describe its shape" maxLength={40} value={name.glyphs[crest] || ''}
          onChange={event => onChange(saveGlyph(crest, event.target.value))} />}
      </div>
    </li>)}</ol>;
}

const legends: Record<string, string> = {
  crawlers: 'Words from the urn', crests: 'Glyphs on your statues',
  glyphs: 'Glyphs to collect', name: 'Your firing order',
};

export default function VoidName(props: Props) {
  const { stage, name } = props;
  const lookup = stage === 'glyphs' || stage === 'name';
  const hasWords = name.order.some(Boolean);
  return <fieldset className="void-name">
    <legend>{legends[stage]}</legend>
    {lookup ? <>
      {hasWords && <ol className="void-name__recap">{name.order.map((crest: string, i: number) =>
        <li key={i}>
          <span aria-hidden="true">{i + 1}</span>
          <div><strong>{crest || 'Word missing'}</strong>
            <small>{crest && (name.glyphs[crest] || 'Check the glyph on its knight.')}</small>
          </div>
        </li>)}</ol>}
      <details className="void-name__record">
        <summary>{hasWords ? 'Edit words and glyphs' : 'Record words and glyphs'}</summary>
        <NameEditor {...props} />
      </details>
    </> : <NameEditor {...props} />}
  </fieldset>;
}
