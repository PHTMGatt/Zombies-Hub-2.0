/*
 * What the main guide's pop-ups show: only what a player needs in that moment. The step itself is already on screen behind
 * the pop-up, and every other detail stays on the Step details page (stepDetails.js), which is where these facts come from.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import stepDetails from './stepDetails';

const rows = items => ({ type: 'facts', items: items.map(([k, v]) => ({ k, v })) });
const tool = (id, key) => stepDetails.find(step => step.id === id).refs.find(ref => ref.key === key);

const quickCards = {
  rituals: {
    title: 'Train symbols',
    refs: [
      rows([
        ['Ride Waterfront to Footlight', 'Two symbols. Look out the side opposite the Bootlegger wall-buy.'],
        ['Ride Footlight to Canals', 'The third one. Bootlegger side, near the Canals station.'],
      ]),
      { type: 'custom', key: 'pick', render: () => <Link className="quest-reference__go" to="/maps/shadows-of-evil/sword">Pick your three symbols</Link> },
    ],
  },
  sword: {
    title: 'Egg statues',
    refs: [rows([
      ['Footlight', 'In the alley, under the perk spawn.'],
      ['Waterfront', 'In the destroyed building past the perk.'],
      ['Canals', 'Behind the Ruby Rabbit front stairs.'],
      ['Rift', 'Across from the egg statue.'],
      ['Souls', '12 at each statue. The egg glows white when one is full, blue when all four are done.'],
    ])],
  },
  pap: {
    title: 'Gateworm pedestals',
    refs: [{ type: 'list', items: ['Place the four Gateworms on the pedestals.', 'Put the Summoning Key on the table.', 'Survive about 30 seconds.'] },
      rows([['When it ends', 'A Margwa spawns and Pack-a-Punch opens.']])],
  },
  upgrade: {
    title: 'Margwa circles',
    refs: [tool('upgrade', 'keeper')],
  },
  flag: {
    title: 'Flag help',
    refs: [rows([
      ['Where the flag drops', 'In the Rift, next to Widow’s Wine.'],
      ['At each spot', 'Defend it for about 30 seconds. It sparks red when you can lift it.'],
      ['Stay out of', 'The dark purple circles.'],
      ['If it breaks', 'It respawns underground. Try again straight away.'],
    ])],
  },
  shadowman: {
    title: 'Shadowman fight',
    refs: [rows([
      ['Best weapons', 'Death Machine, or an upgraded Dingo or Ray Gun.'],
      ['Before you touch the table', 'Put the Death Machine away.'],
      ['Each shield break', 'A Margwa spawns.'],
      ['Too slow', 'His shield returns. Use the Keepers again.'],
    ])],
  },
  finale: {
    title: 'Tram finale help',
    refs: [rows([
      ['Keepers', 'Don’t shock them while the worm is still there.'],
      ['Beast Mode', 'Unlimited, but the purple circles drain it.'],
      ['Beast pedestal off', 'Kill a purple Margwa to relight a random one.'],
      ['Magenta screen edge', 'You’re infected. Walk through the white wisps.'],
    ])],
  },
};

export default quickCards;
