import quickRevive from '../assets/armory/quick-revive-phone-wisp.webp';
import wheel from '../assets/armory/double-tap-car-wisp.webp';
import box from '../assets/armory/double-tap-box-wisp.webp';
import globe from '../assets/armory/globe-wisp.webp';
import power from '../assets/armory/power-switch-phone-wisp.webp';
import clock from '../assets/armory/church-clock-wisp.webp';
import radio from '../assets/armory/church-radio-wisp.webp';
import bridge from '../assets/armory/bridge-clock-wisp.webp';

export const wispLocations = [
  {
    id: 'quick-revive-phone', area: 'Spawn / Quick Revive', target: 'Phone',
    object: 'Look on the red table to the left of Quick Revive. The green ring marks the phone.',
    photo: quickRevive, focus: [38.7, 58, 1.8], width: 540, height: 317,
  },
  {
    id: 'rear-tire', area: 'Spawn → Double Tap', target: 'Back tire',
    object: 'The back tire of the wrecked car on the way to Double Tap.',
    photo: wheel, focus: [54.1, 50, 1.65], width: 1837, height: 1080,
  },
  {
    id: 'cabinet', area: 'Above Double Tap', target: 'Cabinet',
    object: 'Cabinet / box in the room above Double Tap.',
    photo: box, focus: [51.2, 44.3, 1.65], width: 540, height: 316,
  },
  {
    id: 'globe', area: 'Samantha / Richtofen Rooms', target: 'Globe',
    object: 'Globe in the bedroom / study area past Samantha’s room.',
    photo: globe, focus: [50.4, 49.4, 1.75], width: 540, height: 318,
  },
  {
    id: 'power-phone', area: 'Power Room', target: 'Phone',
    object: 'Phone in the Power Switch room.',
    photo: power, focus: [53.7, 50, 1.75], width: 540, height: 317,
  },
  {
    id: 'church-clock', area: 'Mission Control', target: 'Clock',
    object: 'Clock above / near the dragon in Mission Control.',
    photo: clock, focus: [52.5, 36.5, 1.6], width: 640, height: 377,
  },
  {
    id: 'radio', area: 'Lower Mission Control', target: 'Radio',
    object: 'Radio / machinery object on the lower floor of Mission Control.',
    photo: radio, focus: [53, 49, 1.75], width: 540, height: 317,
  },
  {
    id: 'bridge-clock', area: 'Courtyard / Clock Tower Route', target: 'Clock',
    object: 'Clock on the upstairs route out of the courtyard toward the Clock Tower.',
    photo: bridge, focus: [53.9, 46.8, 1.65], width: 540, height: 318,
  },
];
