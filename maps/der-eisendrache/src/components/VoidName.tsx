import React from 'react';
import { crestNames, readVoidName, saveCrest, saveGlyph } from '../data/bowRun';

type Name = ReturnType<typeof readVoidName>;
type Props = { stage: string; name: Name; onChange: (next: Name) => void };

export default function VoidName({ stage, name, onChange }: Props) {
  const listen = stage === 'crawlers', translate = stage === 'crests';
  return <fieldset className="void-name">
    <legend>{listen ? 'Words from the urn' : translate ? 'Glyphs on your statues' : 'Your firing order'}</legend>
    <ol>{name.order.map((crest: string, i: number) =>
      <li key={i}>
        <span aria-hidden="true">{i + 1}</span>
        {listen ? <select aria-label={'Crest ' + (i + 1)} value={crest}
          onChange={event => onChange(saveCrest(i, event.target.value))}>
          <option value="">Choose crest</option>
          {crestNames.map(word => <option key={word}>{word}</option>)}
        </select> : translate && crest ? <label>{crest}
          <input aria-label={'Glyph for ' + crest} placeholder="Describe its shape" maxLength={40}
            value={name.glyphs[crest] || ''} onChange={event => onChange(saveGlyph(crest, event.target.value))} />
        </label> : <div><strong>{crest || 'Crest unknown'}</strong>
          <small>{crest ? name.glyphs[crest] || 'Check its knight for the glyph.' : 'Record the word at the crawler step.'}</small>
        </div>}
      </li>)}</ol>
  </fieldset>;
}
