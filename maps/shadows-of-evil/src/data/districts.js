import pen from '../assets/soe-lawyer-s-pen.webp';
import badge from '../assets/soe-detective-badge.webp';
import belt from '../assets/soe-champions-belt.webp';
import wig from '../assets/soe-footlight-wig-box.webp';
import junctionCircle from '../assets/junction-ritual-circle.webp';
import canalsCircle from '../assets/canals-ritual-circle.webp';
import waterfrontCircle from '../assets/waterfront-ritual-circle.webp';
import footlightCircle from '../assets/footlight-ritual-circle.webp';

// District lookup for the ritual, Arch-Ovum and flag landmarks. See docs/sources/shadows-of-evil.md.
export const districts = [
  {
    name: 'Junction', itemPhoto: pen, photo: junctionCircle, photoHeight: 477, character: 'Nero', room: 'Nero’s room', item: 'Lawyer’s Pen',
    pickup: 'Shock the meter to swing in the crane crate outside Easy Street. Take the pen to the room above spawn.',
    circle: 'At the entrance to Easy Street.',
    flag: 'By Stamin-Up at the Footlight entrance, then by Easy Street. Deliver upstairs to Nero’s table.',
  },
  {
    name: 'Canals', itemPhoto: badge, photo: canalsCircle, photoHeight: 476, character: 'Jackie Vincent', room: 'Ruby Rabbit', item: 'Partner’s Badge',
    pickup: 'Smash the crate behind the iron gate and shock the hidden power box to open the grate. Carry the badge to the Ruby Rabbit.',
    circle: 'Between the workbench and the Ruby Rabbit entrance.',
    flag: 'At the bridge entrance, then beside the Civil Protector panel before the Ruby Rabbit bridge. Deliver to the Ruby Rabbit.',
  },
  {
    name: 'Waterfront', itemPhoto: belt, photo: waterfrontCircle, photoHeight: 471, character: 'Floyd', room: 'Anvil Boxing Gym', item: 'Championship Belt',
    pickup: 'Grapple up, knock down the hanging crate and open the gym doors as the Beast. Take the belt to the gym altar.',
    circle: 'In front of the Anvil Boxing Gym.',
    flag: 'By the Mystery Box and GobbleGum machine, then upstairs near the Beast pedestal. Deliver to the gym.',
  },
  {
    name: 'Footlight', itemPhoto: wig, photo: footlightCircle, photoHeight: 459, character: 'Jessica', room: 'Black Lace', item: 'Producer’s Toupee',
    pickup: 'Shock the Black Lace power box, grapple across and knock the crate off the walkway. Carry the toupee to the club.',
    circle: 'In front of the Black Lace entrance.',
    flag: 'At the entrance GobbleGum machine, then out in the street. Deliver to the Black Lace.',
  },
];
