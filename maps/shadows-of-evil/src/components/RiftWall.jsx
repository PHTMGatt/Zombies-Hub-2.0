import React, { useState } from 'react';
import { symbols } from '../data/symbols';
import SymbolMark from './SymbolMark';

// The bricked-up arch. Each brick gets its own shade, delay and tumble from its place, so it never changes between renders.
const ROWS = 9;
const bricks = Array.from({ length: ROWS }, (_, row) => {
  const widths = row % 2 ? [12, 25, 25, 25, 13] : [25, 25, 25, 25];
  return widths.map((width, index) => {
    const x = widths.slice(0, index).reduce((sum, value) => sum + value, 0);
    const noise = (row * 37 + index * 61) % 17 / 17;
    const centre = Math.hypot(x + width / 2 - 50, (row + .5) * 100 / ROWS - 48) / 70;
    return { key: row + '-' + index, style: {
      left: x + '%', top: row * 100 / ROWS + '%', width: width + '%', height: 100 / ROWS + '%',
      '--shade': Math.round(noise * 26) + '%', '--delay': Math.round(centre * 520 + noise * 160) + 'ms',
      '--x': Math.round((x + width / 2 - 50) * 2.4) + '%', '--turn': Math.round((noise - .5) * 150) + 'deg',
    } };
  });
}).flat();

export default function RiftWall({ picked }) {
  const open = picked.every(Boolean);
  // Coming back to a finished set shows the open doorway; the bricks only fall when the third symbol goes in.
  const [still, setStill] = useState(open);
  if (still && !open) setStill(false);
  return (
    <figure className="soe-wall" data-open={open ? still ? 'still' : 'fall' : undefined}>
      <div className="soe-wall__room">
        <div className="soe-wall__opening">
          <p aria-hidden={!open}>Take the egg</p>
          {bricks.map(({ key, style }) => <i key={key} style={style} aria-hidden="true" />)}
        </div>
        {symbols.map(symbol => (
          <span className="soe-wall__symbol" key={symbol.id} data-lit={picked.includes(symbol.id) || undefined}
            style={{ left: symbol.x + '%', top: symbol.y + '%' }}><SymbolMark symbol={symbol} /></span>
        ))}
      </div>
      <figcaption>The Rift wall, by the Mystery Box</figcaption>
    </figure>
  );
}
