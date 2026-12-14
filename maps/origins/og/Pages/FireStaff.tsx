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
              <li>Get 32 Fire Staff kills on each of the four grates</li>
              <li>Shoot the four torches that match the lit Church symbols within 15 seconds</li>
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
              <li>Turn Excavation rings red</li>
              <li>Shoot the red orb</li>
              <li>Place staff on pedestal and get 20 kills</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FireStaff;
