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
    object: 'On the red table left of Quick Revive.',
    point: [38.4, 58], photo: quickRevive, width: 540, height: 317,
  },
  {
    id: 'rear-tire', area: 'Spawn → Double Tap', target: 'Back tire',
    object: 'Follow the uphill road from spawn to Double Tap. Check the wrecked car’s rear tire.',
    point: [54, 50], photo: wheel, width: 1837, height: 1080,
  },
  {
    id: 'cabinet', area: 'Above Double Tap', target: 'Cabinet',
    object: 'Beside the workbench in the room directly above Double Tap.',
    point: [51, 44], photo: box, width: 540, height: 316,
  },
  {
    id: 'globe', area: 'Samantha / Richtofen Rooms', target: 'Globe',
    object: 'In the small room next to Samantha’s bedroom.',
    point: [50.4, 49.5], photo: globe, width: 540, height: 318,
  },
  {
    id: 'power-phone', area: 'Power Room', target: 'Phone',
    object: 'On the pillar by the power switch, toward the Death Ray exit.',
    point: [53.6, 50], photo: power, width: 540, height: 317,
  },
  {
    id: 'church-clock', area: 'Mission Control', target: 'Clock',
    object: 'Above the fireplace in the church.',
    point: [52.4, 36.5], photo: clock, width: 640, height: 377,
  },
  {
    id: 'radio', area: 'Lower Mission Control', target: 'Radio',
    object: 'Beside Speed Cola on the lower church floor.',
    point: [53, 49], photo: radio, width: 540, height: 317,
  },
  {
    id: 'bridge-clock', area: 'Courtyard / Clock Tower Route', target: 'Clock',
    object: 'Inside the barracks between the Clock Tower and the church.',
    point: [54, 47], photo: bridge, width: 540, height: 318,
  },
];
