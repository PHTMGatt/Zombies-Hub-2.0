import React from 'react';

export default function SymbolMark({ symbol }) {
  return (
    <svg className="soe-symbol" viewBox={'0 0 60 ' + symbol.height} aria-hidden="true">
      {symbol.cross
        ? [0, 90, 180, 270].map(turn => <path key={turn} d={symbol.cross} transform={`rotate(${turn} 30 30)`} />)
        : <path d={symbol.path} />}
    </svg>
  );
}
