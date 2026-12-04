import React from 'react';

/*
 * The bucket water is the island's own colour code: a step that needs a water says which, and the words carry its
 * colour (blue for the Cog 2 plant, rainbow for the Masamune plant, any for the lab power). Text stays plain text.
 */
const WATER = /(blue water|rainbow water|any water)/i;

export default function WaterText({ text }) {
  return text.split(WATER).map((part, index) => {
    if (index % 2 === 0) return part;
    const kind = part.toLowerCase().split(' ')[0];
    return <span className={`zns-water zns-water--${kind}`} key={`${part}-${index}`}>{part}</span>;
  });
}
