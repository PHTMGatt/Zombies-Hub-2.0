import React from "react";
import { FaRegSnowflake } from "react-icons/fa";
import { GiFireTail, GiLightningHelix, GiWhirlwind } from "react-icons/gi";
import SkullIcon from "../../src/assets/images/Skull.png";
import Audio1 from "../../src/assets/audio/origins_robot.mp3";
import Audio2 from "../../src/assets/audio/zombie_intro.mp3";
import "../Styles/PageStyles/MainGuide.css";

const KRONORIUM_URL = "https://kronorium.com/";

const MainGuide = () => {
  return (
    <div className="main-guide">
      <div className="guide-grid">
        <div className="left-column">
          <section className="guide-section">
            <h2>
              <img src={SkullIcon} alt="Icon" className="revive-icon" /> Main Steps
            </h2>
            <ol className="guide-steps" role="list">
              <li id="build-staffs"><strong>Craft All Staffs</strong> (Ice, Fire, Wind, Lightning)</li>
              <li id="upgrade-staffs"><strong>Secure the Keys:</strong> Upgrade all staffs</li>
              <li id="secure-keys"><strong>Ascend from Darkness:</strong> Place staffs inside robots:{" "}
                <span className="step-line staff-line"><GiLightningHelix aria-hidden="true" />Lightning to spawn (Thor),</span>{" "}
                <span className="step-line staff-line"><GiWhirlwind aria-hidden="true" />Wind to Middle (Odin),</span>{" "}
                <span className="step-line staff-line"><FaRegSnowflake aria-hidden="true" />Ice to Church (Freya),</span>{" "}
                <span className="step-line staff-line"><GiFireTail aria-hidden="true" />Fire to the dig site pedestal</span>
              </li>
              <li id="rain-fire"><strong>Rain Fire:</strong>{" "}
                <span className="step-line">Obtain Air Strike Monkeys.</span>{" "}
                <span className="step-line">Enter accessible robot, press red button, then throw air-strike on the seal behind Gen5</span>
              </li>
              <li id="unleash-horde"><strong>Unleash the Horde:</strong>{" "}
                <span className="step-line">Obtain Maxis Drone and throw it into the hole.</span>{" "}
                <span className="step-line">Kill 8 Panzer Soldiers (up to 4 at once)</span>
              </li>
              <li id="winged-beast"><strong>Skewer the Winged Beast:</strong> In Zombie Blood, shoot down the plane, then kill its pilot (clockwise runner)</li>
              <li id="fist-of-iron"><strong>Wield a Fist of Iron:</strong> Punch 20 white-arm zombies under <span className="one-line">Pack-a-Punch</span> until rock drops</li>
              <li id="raise-hell"><strong>Raise Hell:</strong> All 4 upgraded staffs on pedestals, then 100 Crazy Place kills (achievement)</li>
              <li id="freedom"><strong>Freedom:</strong> For the cutscene, throw Maxis into the sky in Agartha, then hold use on the blue rock</li>
            </ol>
          </section>

          <section className="guide-section">
            <h2>
              <img src={SkullIcon} alt="Icon" className="revive-icon" /> Elemental Fist
            </h2>
            <ol className="guide-steps" role="list">
              <li id="thunder-fists">Obtain Thunder Fists (fill all 4 soul boxes, 30 kills each)</li>
              <li id="g-strike">Get stone at tank station, purify it with melee kills in church, bring back without touching mud</li>
              <li>Have all upgraded staffs</li>
              <li>Release 8 Panzers</li>
              <li>Destroy plane in Zombie Blood mode</li>
              <li>Place Staffs in Freya, Odin, Thor</li>
              <li>Punch white-arm zombies under Pack-a-Punch and get stone (everyone must do this)</li>
            </ol>
          </section>
        </div>

        <div className="right-column">
          <section className="guide-section">
            <h2>
              <img src={SkullIcon} alt="Icon" className="revive-icon" /> Tips
            </h2>
            <ul>
              <li>Get Juggernog before round 8</li>
              <li>Get staffs early</li>
              <li>Keep all 6 generators on while building and placing the staffs</li>
              <li>Leave a zombie to get all staffs and upgrade them</li>
              <li>Fill soul boxes early and obtain Thunder Fists before round 18</li>
              <li>Use upgraded staffs to revive teammates with D-Pad</li>
              <li>
                <em>
                  <u>Get These PERKS</u>
                </em>
              </li>
            </ul>
            <p className="credits">
              <em>MrRoflWaffles – Staff Images</em>
              <br />
              <a href={KRONORIUM_URL} target="_blank" rel="noreferrer">
                Kronorium.com
              </a>
            </p>
            <div className="audio-players">
              <audio controls aria-label="Origins robot audio" src={Audio1}></audio>
              <audio controls aria-label="Zombie intro audio" src={Audio2}></audio>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MainGuide;
