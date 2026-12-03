import React from "react";
import ReviveIcon from "../../src/assets/images/Skull2.png";
import WindCode from "../../src/assets/images/wind_staff_code.webp";
import "../Styles/PageStyles/WindStaff.css";

const WindStaff = () => {
  return (
    <div className="wind-staff">
      <div className="staff-grid">
        <div className="left-column">
          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Wind Staff Parts
            </h2>
            <ul>
              <li>Part 1: Inside the robot that steps near spawn</li>
              <li>Part 2: Inside the robot that steps middle (excavation)</li>
              <li>Part 3: Inside the robot that steps near church</li>
              <li>Yellow Record: Near Generator 5 (Stamin-Up or the Lightning Tunnel)</li>
              <li>Gramophone: Inside Excavation Site</li>
            </ul>
          </section>

          <section className="staff-section image-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Wind Puzzle Code
            </h2>
            <img src={WindCode} alt="Wind Code Chart: the four ring symbols, outer to inner" className="wind-code" />
          </section>
        </div>

        <div className="right-column">
          <section className="staff-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Puzzle Notes
            </h2>
            <ul>
              <li>Place the Gramophone at the Wind Tunnel (Gen 4) to open the Crazy Place</li>
              <li>In the Crazy Place, shoot the four rings above the portal with the Wind Staff until they match the code</li>
              <li>
                Shoot all three smoking stone balls with the Wind Staff so the smoke blows toward the Excavation Site
                <ul className="spot-list">
                  <li>Gen 4: between the generator and the Wind Tunnel</li>
                  <li>Gen 5: through the window left of Stamin-Up</li>
                  <li>Church: up the tank path behind the Church, on the right behind the barbed wire</li>
                </ul>
              </li>
              <li>Rotate the Excavation Site rings until all four are yellow</li>
              <li>Shoot the yellow orb with the Wind Staff</li>
              <li>Place the staff on its Crazy Place pedestal and charge it with zombie kills</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default WindStaff;
