import React, { useState } from 'react';
import closed from '../assets/rift-closed.webp';
import opened from '../assets/rift-open.webp';
import { symbols } from '../data/symbols';
import SymbolMark from './SymbolMark';

// Astra painted the wall twice, bricked up and open. The bricks here are pieces cut from the closed painting,
// so nothing shows until they fall. All numbers are shares of the painting.
const arch = { left: .273, top: .289, width: .447, height: .596 };
const ROWS = 10;
const bricks = Array.from({ length: ROWS }, (_, row) => {
  const widths = row % 2 ? [1, 2, 2, 2, 2, 2, 1] : [2, 2, 2, 2, 2, 2];
  return widths.map((units, index) => {
    const x = widths.slice(0, index).reduce((sum, value) => sum + value, 0) / 12;
    const width = units / 12;
    const noise = (row * 37 + index * 61) % 17 / 17;
    const far = Math.hypot(x + width / 2 - .5, (row + .5) / ROWS - .48) / .7;
    const w = width * arch.width, h = arch.height / ROWS;
    return { key: row + '-' + index, style: {
      left: x * 100 + '%', top: row * 100 / ROWS + '%', width: width * 100 + .2 + '%', height: 100 / ROWS + .2 + '%',
      backgroundImage: `url(${closed})`, backgroundSize: `${100 / w}% ${100 / h}%`,
      backgroundPosition: `${(arch.left + x * arch.width) / (1 - w) * 100}% ${(arch.top + row * h) / (1 - h) * 100}%`,
      '--delay': Math.round(far * 520 + noise * 160) + 'ms', '--x': Math.round((x + width / 2 - .5) * 190) + '%', '--turn': Math.round((noise - .5) * 150) + 'deg',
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
        <img src={closed} alt="" width="1354" height="1161" />
        <img className="soe-wall__chamber" src={opened} alt="" width="1354" height="1161" />
        <div className="soe-wall__opening">
          <p aria-hidden={!open}>Take the egg</p>
          <div className="soe-wall__bricks" aria-hidden="true">{bricks.map(({ key, style }) => <i key={key} style={style} />)}</div>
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
