import { FaRegSnowflake } from 'react-icons/fa';
import { GiCrownedSkull, GiFireTail, GiLightningHelix, GiWhirlwind } from 'react-icons/gi';

export const elementTabs = [
  { id: 'guide', path: '', label: 'Main', suffix: 'Guide', Icon: GiCrownedSkull },
  { id: 'ice', path: 'ice-staff', label: 'Ice', suffix: 'Staff', Icon: FaRegSnowflake },
  { id: 'fire', path: 'fire-staff', label: 'Fire', suffix: 'Staff', Icon: GiFireTail },
  { id: 'wind', path: 'wind-staff', label: 'Wind', suffix: 'Staff', Icon: GiWhirlwind },
  { id: 'lightning', path: 'lightning-staff', label: 'Lightning', suffix: 'Staff', Icon: GiLightningHelix },
];
