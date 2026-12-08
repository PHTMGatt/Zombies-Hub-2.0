import React from "react";
import ReviveIcon from "../../src/assets/images/Skull.png";
import LightningCode from "../../src/assets/images/lightning_staff_code.webp";
import ZoomImage from "../../../../shared/ui/ZoomImage";
import LightningSwitches from "../components/LightningSwitches";
import "../Styles/PageStyles/LightningStaff.css";

const LightningStaff = () => {
  return (
    <div className="lightning-staff">
      <div className="staff-grid">
        <div className="left-column">
          <section className="staff-section image-section chart-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="" /> Piano Code Chart
            </h2>
            <ZoomImage width={1600} height={1040} src={LightningCode} alt="Lightning piano code: first chord 1-3-6, second 3-5-7, third 2-4-6" className="lightning-code" />
          </section>

          <section className="staff-section parts-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="" /> Lightning Staff Parts
            </h2>
            <ul>
              <li>Part 1: Tank Church → Gen 2: past Gen 4, jump right onto the wooden platform before the Gen 2 trench</li>
              <li>Part 2: Tank Gen 2 → Church: jump left onto the Excavation Site scaffolding</li>
              <li>Part 3: Tank Gen 2 → Church: jump right onto the snowy walkway just before the Church</li>
              <li>Purple Record: Near Generator 4 (by Jug, or at the bottom of the Wind Tunnel)</li>
              <li>Gramophone: Inside Excavation Site</li>
            </ul>
          </section>
        </div>

        <div className="right-column">
          <aside className="switch-speedrun">
            <LightningSwitches id="switches" />
          </aside>

          <section className="staff-section notes-section">
            <h2>
              <img src={ReviveIcon} className="revive-icon" alt="" /> Puzzle Notes
            </h2>
            <ul>
              <li>Shoot the three chords on the bottom-row triangles</li>
              <li>Set all seven switches</li>
              <li>Turn Excavation rings purple</li>
              <li>Shoot the purple orb</li>
              <li>Place staff on pedestal and get 20 kills</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LightningStaff;
