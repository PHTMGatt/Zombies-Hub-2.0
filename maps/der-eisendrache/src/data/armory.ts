import base from '../assets/armory/base-bow.webp';
import storm from '../assets/armory/storm-bow.webp';
import fire from '../assets/armory/fire-bow.webp';
import wolf from '../assets/armory/wolf-bow.webp';
import voidBow from '../assets/armory/void-bow.webp';
import { bowGuides } from './bowGuides';

export const armory = {
  base: { path: 'base', art: base, guide: bowGuides.base },
  storm: { path: 'electric', art: storm, guide: bowGuides.storm },
  fire: { path: 'fire', art: fire, guide: bowGuides.fire },
  wolf: { path: 'wolf', art: wolf, guide: bowGuides.wolf },
  void: { path: 'void', art: voidBow, guide: bowGuides.void },
};

export const upgrades = [armory.storm, armory.fire, armory.wolf, armory.void];
