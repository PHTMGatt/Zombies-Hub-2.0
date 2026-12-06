import React from 'react';
import TabPage, { Panel } from '../components/TabPage';
import WaterText from '../components/WaterText';
import { zetsGear } from '../data/zetsGear';

// Four builds, three parts each: one row of three parts per build, where first.
const Buildables = () => (
  <TabPage title="Buildables" lead="Four builds, three parts each." className="zns-buildables">
    {zetsGear.map((item) => (
      <Panel id={item.id} title={item.name} note={item.why} key={item.id} className={`zns-gear zns-gear--${item.id}`}>
        <ul className="zns-parts">
          {item.parts.map(({ place, text }) => (
            <li key={place}><strong>{place}</strong> <WaterText text={text} /></li>
          ))}
        </ul>
        {item.water && <p className="zns-panel__text"><WaterText text={item.water} /></p>}
        <p className="zns-build"><strong>Build</strong> {item.build}</p>
      </Panel>
    ))}
  </TabPage>
);

export default Buildables;
