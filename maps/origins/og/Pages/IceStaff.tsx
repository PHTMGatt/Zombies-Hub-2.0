import React from "react";
import ReviveIcon from "../../src/assets/images/Skull2.png";
import IceIcon from "../../src/assets/images/ice_staff_code.webp";
import "../Styles/PageStyles/IceStaff.css";

const IceStaff = () => {
  return (
    <div className="ice-staff">
      <div className="staff-grid">
        <div className="left-column">
          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Ice Staff Parts
            </h2>
            <ul>
              <li>1st Part: Random dig spot while it’s snowing (Starting Room)</li>
              <li>2nd Part: Random dig spot while it’s snowing (Middle Area)</li>
              <li>3rd Part: Random dig spot while it’s snowing (Church Area)</li>
              <li>Gramophone: Inside the middle excavation site</li>
              <li>Blue Record: Inside the Tank Station building (Gen 2)</li>
            </ul>
          </section>

          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Crazy Place & Code
            </h2>
            <ul>
              <li>Place the Gramophone at the Ice Tunnel (Right of Church, Gen 6) to open the Crazy Place</li>
              <li>With the Ice Staff, shoot the ceiling stone that matches the symbol on the wall; repeat until solved</li>
            </ul>
            <img src={IceIcon} alt="Ice Code: each wall symbol and its matching ceiling stone" className="ice-icon" />
          </section>
        </div>

        <div className="right-column">
          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Ice Staff Upgrade
            </h2>
            <ul>
              <li>
                Shoot all three tombstones with the Ice Staff, then destroy them with a bullet-based weapon
                <ul className="spot-list">
                  <li>Gen 4: mud pit beside the generator, outside the map</li>
                  <li>Gen 4: next mud pit over, at the base of the Excavation Site</li>
                  <li>Gen 2: mud behind the Tank Station, by the giant robot arm</li>
                </ul>
              </li>
              <li>Rotate the Excavation Site rings until all four are blue</li>
              <li>Shoot the blue orb with the Ice Staff</li>
              <li>Place the staff on its Crazy Place pedestal and charge it with 20 zombie kills</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default IceStaff;
