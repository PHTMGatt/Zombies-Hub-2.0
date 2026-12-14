import React, { useRef, useState } from 'react';
import { crestNames, glyphNames, readVoidName, saveCrest, saveGlyph, saveGlyphShape } from '../data/bowRun';
import VoidMark from './VoidMark';

type Name = ReturnType<typeof readVoidName>;
type Props = { stage: string; name: Name; onChange: (next: Name) => void };
type Mode = 'word' | 'shape' | 'read';

const legends: Record<string, string> = {
  crawlers: 'Words from the urn', crests: 'Match your knights',
  glyphs: 'Glyphs to collect', name: 'Your firing order',
};

export default function VoidName({ stage, name, onChange }: Props) {
  const wordsOnly = stage === 'crawlers';
  const lookup = stage === 'glyphs' || stage === 'name';
  const firstWord = name.order.indexOf('');
  const firstShape = name.order.findIndex((word: string) => word && !name.shapes[word]);
  const [slot, setSlot] = useState(firstWord >= 0 ? firstWord : Math.max(0, firstShape));
  const [mode, setMode] = useState<Mode>(lookup || (!wordsOnly && firstWord === -1 && firstShape === -1) ? 'read' : wordsOnly || firstWord >= 0 ? 'word' : 'shape');
  const [wordsSaved, setWordsSaved] = useState(wordsOnly && firstWord === -1);
  const [notice, setNotice] = useState('');
  const slots = useRef<(HTMLButtonElement | null)[]>([]);
  const crest = name.order[slot];
  const waitingForWord = mode === 'word' && !crest;

  function unavailable(option: string) {
    return wordsSaved || (waitingForWord && name.order.includes(option));
  }

  function editSlot(index: number) {
    setWordsSaved(false);
    setSlot(index);
    setMode(wordsOnly || !name.order[index] ? 'word' : 'shape');
    setNotice('');
  }

  function chooseWord(word: string) {
    const next = saveCrest(slot, word);
    onChange(next);
    setNotice('Word ' + (slot + 1) + ' saved as ' + word + '.');
    const missing = next.order.indexOf('');
    if (missing >= 0) setSlot(missing);
    else if (wordsOnly) {
      setWordsSaved(true);
      setNotice('Three words saved in order. Visit the knights next.');
    }
    else if (!wordsOnly) {
      setSlot(Math.max(0, next.order.findIndex((value: string) => !next.shapes[value])));
      setMode('shape');
    }
  }

  function chooseShape(shape: string) {
    const next = saveGlyphShape(crest, shape);
    onChange(next);
    setNotice(crest + ' saved as ' + shape + '.');
    const missing = next.order.findIndex((word: string) => word && !next.shapes[word]);
    if (missing >= 0) setSlot(missing);
    else {
      setMode('read');
      setNotice('All three glyphs saved in firing order.');
      slots.current[slot]?.focus({ preventScroll: true });
    }
  }

  return <fieldset className="void-name">
    <legend>{legends[stage]}</legend>
    <ol className="void-sequence" data-readback={lookup && mode === 'read'}>{name.order.map((word: string, i: number) => {
      const shape = name.shapes[word];
      const mark = !wordsOnly && (shape || (stage === 'crests' && word));
      const hint = !wordsOnly && (shape || name.glyphs[word]);
      return <li key={i}>
        <button type="button" aria-label={['Word ' + (i + 1), word || 'choose crest', hint].filter(Boolean).join(', ')}
          aria-pressed={!wordsSaved && mode !== 'read' && slot === i} onClick={() => editSlot(i)}
          ref={button => { slots.current[i] = button; }}>
          <span className="void-sequence__index">{i + 1}</span>
          {mark && <VoidMark mark={mark} />}
          <strong>{lookup && shape ? shape : word || 'Pick word'}</strong>
          {hint && <small>{lookup && shape ? word : hint}</small>}
          {mode === 'read' && word && !hint && <small>Match glyph</small>}
        </button>
      </li>;
    })}</ol>
    {mode === 'read' && firstWord >= 0 && <button className="void-text-action" type="button"
      onClick={() => editSlot(firstWord)}>Record the spoken words</button>}
    {mode !== 'read' && <>
      <div className="void-prompt">
        <strong>{wordsSaved ? 'Words saved. Tap a slot to change it.' : mode === 'word' ? 'Word ' + (slot + 1) + ' from the urn' : 'Glyph on the ' + crest + ' knight'}</strong>
        {mode === 'shape' && <button className="void-text-action" type="button" onClick={() => setMode('word')}>Change word</button>}
      </div>
      <div className="void-palette" data-kind={mode} role="group" aria-label={mode === 'word' ? 'Spoken words' : 'Glowing glyphs'}>
        {(mode === 'word' ? crestNames : glyphNames).map(option => <button key={option} type="button"
          aria-disabled={unavailable(option) || undefined} tabIndex={unavailable(option) ? -1 : undefined}
          aria-pressed={mode === 'word' ? (wordsSaved ? name.order.includes(option) : option === crest) : option === name.shapes[crest]}
          onClick={() => {
            if (unavailable(option)) return;
            if (mode === 'word') chooseWord(option);
            else chooseShape(option);
          }}>
          {mode === 'shape' && <VoidMark mark={option} />}
          {option}
        </button>)}
      </div>
      {mode === 'shape' && name.glyphs[crest] && <details className="void-note">
        <summary>Saved note · {name.glyphs[crest]}</summary>
        <input aria-label={'Saved note for ' + crest} maxLength={40} value={name.glyphs[crest]}
          onChange={event => onChange(saveGlyph(crest, event.target.value))} />
      </details>}
    </>}
    {mode === 'shape' && <a className="void-credit" href="https://www.youtube.com/watch?v=XxslPcDQXv4&t=248s"
      target="_blank" rel="noreferrer">Symbol reference · MrRoflWaffles</a>}
    <span className="void-announcement" role="status">{notice}</span>
  </fieldset>;
}
