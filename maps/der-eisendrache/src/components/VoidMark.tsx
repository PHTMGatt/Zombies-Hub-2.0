import React from 'react';
import chart from '../assets/armory/void-symbol-reference.webp';

// Each window contains one photographed inscription. The chart's two columns
// are independent legends. A knight-to-glyph pairing comes from the current run.
const windows: Record<string, [number, number, number, number]> = {
  Ribbon: [1643, 33, 160, 129], Claw: [1645, 187, 112, 169],
  Spikes: [1641, 379, 145, 148], Arms: [1587, 546, 183, 164],
  Tears: [1593, 726, 207, 153], Moon: [1611, 895, 175, 165],
  Horn: [159, 22, 211, 148], Griffin: [88, 196, 245, 148],
  Stag: [119, 378, 241, 147], Crown: [90, 550, 208, 153],
  Door: [122, 727, 234, 153], Heart: [93, 901, 216, 153],
};

export default function VoidMark({ mark }: { mark: string }) {
  const [x, y, w, h] = windows[mark];
  const scale = Math.min(1 / w, 1 / h);
  return <span className="void-mark" aria-hidden="true">
    <span style={{
      width: (100 * w * scale) + '%', height: (100 * h * scale) + '%',
      backgroundImage: 'url(' + chart + ')',
      backgroundSize: (1919 / w * 100) + '% ' + (1078 / h * 100) + '%',
      backgroundPosition: (x / (1919 - w) * 100) + '% ' + (y / (1078 - h) * 100) + '%',
    }} />
  </span>;
}
