import rubyRabbit from '../../assets/images/Featured/Ruby-Rabbit.webp';
import mainframe from '../../assets/images/Maps/The_Giant.webp';
import silverbackTrail from '../../assets/images/Catalog/bo3/doa-ii-trail.webp';
import castle from '../../assets/images/Featured/Griffin-Castle.webp';
import islandLab from '../../../../../maps/zetsubou-no-shima/src/assets/images/Zetsubou.webp';
import dragon from '../../assets/images/Featured/GK.webp';
import fractures from '../../assets/images/Featured/Rev.webp';
import bunker from '../../assets/images/Catalog/bo3/chronicles-nacht-bunker.webp';
import spiralStairs from '../../assets/images/Catalog/bo3/chronicles-nacht-stairs.webp';
import theaterStage from '../../assets/images/Catalog/bo3/chronicles-kino-stage.webp';
import theaterAlley from '../../assets/images/Catalog/bo3/chronicles-kino-alley.webp';
import rocket from '../../assets/images/Catalog/bo3/chronicles-ascension-rocket.webp';
import lander from '../../assets/images/Catalog/bo3/chronicles-ascension-lander.webp';
import templeRuins from '../../assets/images/Catalog/bo3/chronicles-shangri-ruins.webp';
import templeStairs from '../../assets/images/Catalog/bo3/chronicles-shangri-stairs.webp';
import biodome from '../../assets/images/Catalog/bo3/chronicles-moon-dome.webp';
import biodomeInterior from '../../assets/images/Catalog/bo3/chronicles-moon-dome-interior.webp';
import giantRobot from '../../assets/images/Catalog/bo3/chronicles-origins-robot.webp';
import crazyPlace from '../../assets/images/Catalog/bo3/chronicles-origins-crazy-place.webp';
import swampHut from '../../assets/images/Catalog/bo3/chronicles-shi-hut.webp';
import hutInterior from '../../assets/images/Catalog/bo3/chronicles-shi-first-room.webp';
import asylumCourtyard from '../../assets/images/Catalog/bo3/chronicles-verruckt-courtyard.webp';
import operatingChair from '../../assets/images/Catalog/bo3/chronicles-verruckt-chair.webp';

export default {
  'shadows-of-evil': { src: rubyRabbit, focus: '57% 44%' },
  'the-giant': { src: mainframe, focus: '60% 45%' },
  'dead-ops-arcade-ii': { src: silverbackTrail, fit: 'contain' },
  'der-eisendrache': { src: castle, focus: '50% 44%' },
  'zetsubou-no-shima': { src: islandLab, focus: '54% 46%' },
  'gorod-krovi': { src: dragon, focus: '50% 40%' },
  revelations: { src: fractures, focus: '55% 45%' },
  'nacht-der-untoten': { src: bunker, alternate: spiralStairs, focus: '58% 44%' },
  'kino-der-toten': { src: theaterStage, alternate: theaterAlley, focus: '62% 45%' },
  ascension: { src: rocket, alternate: lander, focus: '55% 40%' },
  'shangri-la': { src: templeRuins, alternate: templeStairs, focus: '58% 48%' },
  moon: { src: biodome, alternate: biodomeInterior, focus: '43% 48%' },
  origins: { src: giantRobot, alternate: crazyPlace, focus: '65% 43%' },
  'shi-no-numa': { src: swampHut, alternate: hutInterior, focus: '54% 48%' },
  'verrückt': { src: asylumCourtyard, alternate: operatingChair, focus: '49% 44%' },
};
