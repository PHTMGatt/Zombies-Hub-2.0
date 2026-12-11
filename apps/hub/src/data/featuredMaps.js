import AllMapsImg        from '../assets/images/Featured/AllMaps.webp';
import OriginsImg        from '../assets/images/Featured/Origins.webp';
import RevelationsImg    from '../assets/images/Featured/Rev.webp';
import MobOfTheDeadImg   from '../../../../maps/mob-of-the-dead/src/assets/images/alcatraz-cerberus-cellblock.webp';
import DerEisendracheImg from '../assets/images/Featured/DE.webp';
import GorodKroviImg     from '../assets/images/Featured/GK.webp';
import SideEEImg         from '../assets/images/Featured/SideEE.webp';
import { getDedicatedGuideRoute } from './dedicatedGuides';

const featuredMaps = [
  { name: 'All Maps', route: '/allmaps', image: AllMapsImg },
  { name: 'Mob of the Dead', route: getDedicatedGuideRoute('mob-of-the-dead'), context: 'Alcatraz', image: MobOfTheDeadImg },
  { name: 'Origins', route: getDedicatedGuideRoute('origins'), context: 'Zombies Chronicles', image: OriginsImg },
  { name: 'Revelations', route: getDedicatedGuideRoute('revelations'), context: 'Salvation', image: RevelationsImg },
  { name: 'Der Eisendrache', route: getDedicatedGuideRoute('der-eisendrache'), context: 'Awakening', image: DerEisendracheImg },
  { name: 'Gorod Krovi', route: getDedicatedGuideRoute('gorod-krovi'), context: 'Descent', image: GorodKroviImg },
  { name: 'Side Easter Eggs', route: '/side-easter-eggs', context: 'Map secrets', image: SideEEImg },
];

export default featuredMaps;
