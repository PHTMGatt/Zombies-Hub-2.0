import React from 'react';

/*
 * Mob's colour code, on the words themselves (one code for the whole guide, matching the tabs):
 *   Afterlife = Afterlife blue (do it in Afterlife), Hell's Retriever = Retriever red (throw it),
 *   bridge = bridge orange (plane trips), 101 / 386 / 872 / 481 = the prisoner numbers in gold.
 * The word stays in the text, so the colour is never the only thing that carries it.
 */
const PATTERN = /(Afterlife|Hell[’']s Retriever|\bbridge\b|\b(?:101|386|872|481)\b)/;
const toneOf = (part) => {
  if (part === 'Afterlife') return 'afterlife';
  if (part.endsWith('Retriever')) return 'retriever';
  if (part === 'bridge') return 'bridge';
  return 'code';
};

export default function Marked({ text }) {
  // split() with one capture group puts every match at an odd index.
  return text.split(PATTERN).map((part, index) => (index % 2
    ? <span key={index} className={`mob-mark mob-mark--${toneOf(part)}`}>{part}</span>
    : part));
}
