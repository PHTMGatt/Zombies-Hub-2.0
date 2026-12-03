import React from "react";
import ReviveIcon from "../../src/assets/images/Skull2.png";
import FireCode from "../../src/assets/images/fire_staff_code.webp";
import "../Styles/PageStyles/FireStaff.css";

const FireStaff = () => {
  return (
    <div className="fire-staff">
      <div className="staff-grid">
        <div className="left-column">
          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Fire Staff Parts
            </h2>
            <ul>
              <li>Part 1: Dropped by the first Panzer (round 8)</li>
              <li>Part 2: Reward chest beside Generator 6 — power Gen 6 to open it</li>
              <li>Part 3: Shoot down the flaming plane over the Excavation Site (once the Church path is open); the part lands by the scaffolding</li>
              <li>Red Record: Church — downstairs by the tank, upstairs on the benches, or on a box at Gen 6</li>
              <li>Gramophone: Inside Excavation Site</li>
            </ul>
          </section>

          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Cauldrons & Torch Code
            </h2>
            <ul>
              <li>Place the Gramophone at the Fire Tunnel (between Gen 1 and Gen 3) to open the Crazy Place</li>
              <li>In the Crazy Place, kill 32 zombies with the Fire Staff on each of the 4 metal grates until all four cauldrons are lit</li>
              <li>Upstairs in the Church, read the four lit symbols; downstairs by the tank, shoot the 4 matching torches with the Fire Staff, all within 15 seconds</li>
            </ul>
            <img src={FireCode} alt="Fire Staff code: church symbols and their torch numbers 11, 5, 9, 7, 6, 3 and the blood-marked torch (4)" className="fire-code" />
          </section>
        </div>

        <div className="right-column">
          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Fire Staff Upgrade
            </h2>
            <ul>
              <li>Rotate the Excavation Site rings until all four are red</li>
              <li>Shoot the red orb with the Fire Staff</li>
              <li>Place the staff on its Crazy Place pedestal and charge it with 20 zombie kills</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FireStaff;
