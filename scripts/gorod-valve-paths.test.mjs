import assert from 'node:assert/strict';
import test from 'node:test';
import solutions from '../maps/gorod-krovi/src/data/valveSolutions.js';

// Each row lists the in-game destination of dial settings 1, 2 and 3.
// Published airflow chart and worked example:
// https://www.reddit.com/r/CODZombies/comments/1d4d2ga/the_gorod_krovi_valve_step_demystified/
// https://www.reddit.com/r/CODZombies/comments/4sr7rv/all_possible_valve_combinationsgorod_krovi_ee_step/
const outlets = {
  'Armory': ['Supply Depot', 'Tank Factory', 'Department Store'],
  'Department Store': ['Armory', 'Infirmary', 'Dragon Command'],
  'Dragon Command': ['Supply Depot', 'Department Store', 'Infirmary'],
  'Infirmary': ['Department Store', 'Tank Factory', 'Dragon Command'],
  'Supply Depot': ['Dragon Command', 'Armory', 'Tank Factory'],
  'Tank Factory': ['Infirmary', 'Supply Depot', 'Armory'],
};
const stations = Object.keys(outlets);

test('every green light and cylinder pair has one solution that carries air through all six stations', () => {
  assert.equal(solutions.length, stations.length * (stations.length - 1));
  for (const start of stations) {
    for (const end of stations.filter(station => station !== start)) {
      const pair = start + ' → ' + end;
      const entries = solutions.filter(entry => entry.start === start && entry.end === end);
      assert.equal(entries.length, 1, pair + ' must occur exactly once');
      const { valves } = entries[0];
      assert.deepEqual(Object.keys(valves).sort(), stations.filter(station => station !== end).sort(),
        pair + ' must assign every dial except the cylinder');

      let station = start;
      const visited = new Set();
      while (station !== end) {
        assert.ok(!visited.has(station), pair + ' loops at ' + station);
        visited.add(station);
        const dial = valves[station];
        assert.ok([1, 2, 3].includes(dial), pair + ' has an invalid setting at ' + station);
        station = outlets[station][dial - 1];
      }
      assert.equal(visited.size, stations.length - 1, pair + ' reaches the cylinder too early');
    }
  }
});
