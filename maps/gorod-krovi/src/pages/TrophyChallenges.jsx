import React from 'react';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { gorodChallenges, gorodTrophies } from '../data/gorodRun';
import '../styles/TrophyChallenges.css';

/*
 * Trophies + S.O.P.H.I.A. challenges: the two location-heavy parts of Love and War, both on screen (no
 * toggle). #trophy-list and #challenge-list are where the main guide's steps 7 and 8 land.
 * Accuracy guard (scripts/gorod-guide-health.test.mjs): the Group 935 keycard lockdown is always last.
 */
export default function TrophyChallenges() {
  useHashFocus();
  return (
    <div className="gk-page gk-trophies gorod-trophies-page">
      <header className="gk-page__head">
        <h2>Trophies + S.O.P.H.I.A. Challenges</h2>
      </header>

      <section className="gk-trophies__part" id="trophy-list" aria-labelledby="gk-trophies-title">
        <h3 id="gk-trophies-title">Six silver trophies</h3>
        <p className="gk-trophies__lead">After KRONOS, gather the full set and place the trophies into the Dragon Command challenge board.</p>
        <ol className="gk-trophy-list">
          {gorodTrophies.map((trophy) => (
            <li key={trophy.location}>
              <h4>{trophy.location}</h4>
              <p>{trophy.method}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="gk-trophies__part" id="challenge-list" aria-labelledby="gk-challenges-title">
        <h3 id="gk-challenges-title">S.O.P.H.I.A. challenges</h3>
        <p className="gk-trophies__lead is-rule">The first five challenge types can appear in a different order. The Group 935 keycard lockdown always comes last after those five are complete.</p>
        <ul className="gk-challenge-list">
          {gorodChallenges.map((challenge) => (
            <li key={challenge.title}>
              <h4>{challenge.title}</h4>
              <p>{challenge.objective}</p>
              {challenge.rules?.map((rule) => <p className="gk-challenge__rule" key={rule}>{rule}</p>)}
              {!/always comes last/i.test(challenge.tip) && <p className="gk-challenge__tip">{challenge.tip}</p>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
