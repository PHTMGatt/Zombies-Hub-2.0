import base from '../assets/armory/base-bow.webp';
import storm from '../assets/armory/storm-bow.webp';
import fire from '../assets/armory/fire-bow.webp';
import wolf from '../assets/armory/wolf-bow.webp';
import voidBow from '../assets/armory/void-bow.webp';
import { bowGuides } from './bowGuides';

export const armory = {
  base: { path: 'base', ritual: 'Three dragons', art: base, guide: bowGuides.base },
  storm: { path: 'electric', ritual: 'Bonfire sightlines', art: storm, guide: bowGuides.storm },
  fire: { path: 'fire', ritual: 'Wundersphere circles', art: fire, guide: bowGuides.fire },
  wolf: { path: 'wolf', ritual: 'The king’s paintings', art: wolf, guide: bowGuides.wolf },
  void: { path: 'void', ritual: 'Six lost skulls', art: voidBow, guide: bowGuides.void },
} as const;

export const upgrades = [armory.storm, armory.fire, armory.wolf, armory.void];
