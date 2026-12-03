import React from "react";
import ReviveIcon from "../../src/assets/images/Skull.png";
import LightningCode from "../../src/assets/images/lightning_staff_code.webp";
import LightningSwitches from "../../src/components/LightningSwitches";
import "../Styles/PageStyles/LightningStaff.css";

const LightningStaff = () => {
  return (
    <div className="lightning-staff">
      <div className="staff-grid">
        <div className="left-column">
          <section className="staff-section parts-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Lightning Staff Parts
            </h2>
            <ul>
              <li>Part 1: Tank Church → Gen 2: past Gen 4, jump right onto the wooden platform before the Gen 2 trench</li>
              <li>Part 2: Tank Gen 2 → Church: jump left onto the Excavation Site scaffolding</li>
              <li>Part 3: Tank Gen 2 → Church: jump right onto the snowy walkway just before the Church</li>
              <li>Purple Record: Near Generator 4 (by Jug, or at the bottom of the Wind Tunnel)</li>
              <li>Gramophone: Inside Excavation Site</li>
            </ul>
          </section>

          <section className="staff-section image-section chart-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Piano Code Chart
            </h2>
            <img src={LightningCode} alt="Lightning piano code: first chord 1-3-6, second 3-5-7, third 2-4-6" className="lightning-code" />
          </section>
        </div>

        <div className="right-column">
          <section className="staff-section notes-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="Revive Icon" /> Puzzle Notes
            </h2>
            <ul>
              <li>Place the Gramophone at the Lightning Tunnel (Gen 5) to open the Crazy Place</li>
              <li>In the Crazy Place, shoot the three chords from the chart on the bottom-row triangles, numbered 1–7 from the left</li>
              <li>Rotate the Excavation Site rings until all four are purple</li>
              <li>Shoot the purple orb with the Lightning Staff</li>
              <li>Place the staff on its Crazy Place pedestal and charge it with 20 zombie kills</li>
            </ul>
          </section>

          <aside className="switch-speedrun">
            <LightningSwitches id="switches" />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default LightningStaff;
