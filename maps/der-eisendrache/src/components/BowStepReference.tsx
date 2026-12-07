import React from 'react';
import { fireCircles, wolfPaintings } from '../data/bowReferences';
import crypt from '../assets/armory/wrath-of-the-ancients.webp';
import windPanel from '../assets/armory/storm-bow-anti-gravity-panel.webp';
import throne from '../assets/armory/wolf-king-1.webp';
import horse from '../assets/armory/wolf-king-2.webp';
import castle from '../assets/armory/wolf-king-3.webp';
import king from '../assets/armory/wolf-king-4.webp';
import mule from '../assets/armory/void-bow-broken-wall-skull.webp';
import tap from '../assets/armory/void-bow-double-tap-skull.webp';
import chest from '../assets/armory/void-bow-samantha-toy-chest-skull.webp';
import sill from '../assets/armory/void-bow-church-windowsill-skull.webp';
import sink from '../assets/armory/void-bow-teleporter-room-skull.webp';
import truck from '../assets/armory/void-bow-rocket-test-site-skull.webp';

const paintings = [throne, horse, castle, king].map((src, i) => [src, wolfPaintings[i]]);
const skulls = [
  [mule, 'Mule Kick wall'],
  [tap, 'Double Tap wall'],
  [chest, 'Samantha’s toy chest'],
  [sill, 'Upper Courtyard windowsill'],
  [sink, 'Teleporter room sink'],
  [truck, 'Rocket Test truck bed'],
];
const sights = {
  crypt: [crypt, 'The bow rests behind the knight in the Family Crypt.'],
  wind: [windPanel, 'Look for the wind emblem on the Undercroft wall.'],
};

export type BowReference = 'circles' | 'paintings' | 'skulls' | keyof typeof sights;

export default function BowStepReference({ reference }: { reference: BowReference }) {
  if (reference === 'circles') {
    return (
      <table className="de-circle-table">
        <caption>Wundersphere shots and fireplace destinations</caption>
        <thead>
          <tr>
            <th>Circle</th>
            <th>Launch from</th>
            <th>Fireplace</th>
          </tr>
        </thead>
        <tbody>
          {fireCircles.map(({ circle, sphere, fireplace }) => (
            <tr key={circle}>
              <th scope="row">{circle}</th>
              <td>{sphere}</td>
              <td>{fireplace}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (reference === 'paintings' || reference === 'skulls') {
    const sequence = reference === 'paintings';
    return (
      <div className={`de-bow-photos de-bow-photos--${reference}`}>
        {(sequence ? paintings : skulls).map(([src, caption], i) => (
          <figure key={src}>
            <img src={src} alt="" loading="lazy" />
            <figcaption>
              {sequence && `${i + 1}. `}
              {caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }
  const [src, caption] = sights[reference];
  return (
    <figure className="de-bow-shot">
      <img src={src} alt="" loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
