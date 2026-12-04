import React from 'react';
import { GiCowled, GiDragonHead, GiFlame, GiHourglass, GiLightningBranches, GiVortex, GiWolfHowl } from 'react-icons/gi';
import type { BowId } from '../data/bowGuides';

/*
 * One sigil per bow, so the code never rests on colour alone: Storm's bolt and Wolf's howl tell the two
 * blue-family bows apart even for a colour-blind player. The dragon head marks the Main Guide (Der Eisendrache,
 * "the iron dragon", and the three dragon heads that start the egg). The hourglass and the hooded Keeper open the
 * egg's two later acts on the Main Guide (time travel, the Keeper).
 */
const SIGILS = {
  main: GiDragonHead,
  storm: GiLightningBranches,
  fire: GiFlame,
  wolf: GiWolfHowl,
  void: GiVortex,
  time: GiHourglass,
  keeper: GiCowled,
} as const;

export type SigilId = BowId | 'main' | 'time' | 'keeper';

const BowSigil: React.FC<{ bow: SigilId; className?: string }> = ({ bow, className = 'de-sigil' }) => {
  const Icon = SIGILS[bow];
  return <Icon className={className} aria-hidden="true" focusable="false" />;
};

export default BowSigil;
