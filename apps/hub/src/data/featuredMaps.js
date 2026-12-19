import AllMapsImg        from '../assets/images/Featured/remastered/all-maps.webp';
import OriginsImg        from '../assets/images/Catalog/clean/BO3/origins.webp';
import RevelationsImg    from '../assets/images/Featured/remastered/revelations.webp';
import MobOfTheDeadImg   from '../assets/images/Featured/remastered/alcatraz-island.webp';
import DerEisendracheImg from '../assets/images/Catalog/clean/BO3/der-eisendrache.webp';
import GorodKroviImg     from '../assets/images/Catalog/clean/BO3/gorod-krovi.webp';
import SideEEImg         from '../assets/images/Featured/remastered/frozen-clocktower.webp';
import { getDedicatedGuideRoute } from './dedicatedGuides';

const featuredMaps = [
  { name: 'All Maps', route: '/allmaps', image: AllMapsImg },
  { name: 'Origins', route: getDedicatedGuideRoute('origins'), game: 'Black Ops 3', context: 'Zombies Chronicles', image: OriginsImg },
  { name: 'Revelations', route: getDedicatedGuideRoute('revelations'), game: 'Black Ops 3', context: 'Salvation', image: RevelationsImg },
  { name: 'Mob of the Dead', route: getDedicatedGuideRoute('mob-of-the-dead'), game: 'Black Ops 2', context: 'Alcatraz', image: MobOfTheDeadImg },
  { name: 'Der Eisendrache', route: getDedicatedGuideRoute('der-eisendrache'), game: 'Black Ops 3', context: 'Awakening', image: DerEisendracheImg },
  { name: 'Gorod Krovi', route: getDedicatedGuideRoute('gorod-krovi'), game: 'Black Ops 3', context: 'Descent', image: GorodKroviImg },
  { name: 'Side Easter Eggs', route: '/side-easter-eggs', game: 'Black Ops 1–3', context: 'Map secrets', image: SideEEImg },
];

export default featuredMaps;
