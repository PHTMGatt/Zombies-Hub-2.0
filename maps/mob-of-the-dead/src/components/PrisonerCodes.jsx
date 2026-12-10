import React, { useEffect, useRef, useState } from 'react';
import { read, remove, write } from '../../../../shared/storage';
import { prisonerNumbers } from '../data/mobGuide';

// Separate records keep simultaneous checks in different tabs from overwriting each other.
const codeKey = (number) => `zh-mob-accepted-code-${number}`;
const loadCodes = () => prisonerNumbers.filter((number) => read(codeKey(number), false) === true);

export default function PrisonerCodes() {
  const [accepted, setAccepted] = useState(loadCodes);
  const firstInput = useRef(null);
  useEffect(() => {
    const sync = (event) => {
      if (!event.key || prisonerNumbers.some((number) => codeKey(number) === event.key)) setAccepted(loadCodes());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const toggle = (number, checked) => {
    write(codeKey(number), checked);
    setAccepted(loadCodes());
  };
  const clear = () => {
    prisonerNumbers.forEach((number) => remove(codeKey(number)));
    setAccepted(loadCodes());
    firstInput.current?.focus();
  };

  return (
    <fieldset className="mob-codeboard">
      <legend>In Afterlife, enter these in any order. Mark each accepted code.</legend>
      <div className="mob-code-digits">
        {prisonerNumbers.map((number, index) => (
          <label className="mob-code" key={number}>
            <input
              type="checkbox"
              ref={index === 0 ? firstInput : undefined}
              checked={accepted.includes(number)}
              onChange={(event) => toggle(number, event.target.checked)}
              aria-label={`Code ${number} accepted`}
            />
            <span>{number}</span>
          </label>
        ))}
      </div>
      <div className="mob-code-actions"><output aria-live="polite">{accepted.length} / {prisonerNumbers.length} accepted</output>
        <button type="button" className="mob-code-clear" disabled={!accepted.length} onClick={clear}>Clear marks</button></div>
    </fieldset>
  );
}
