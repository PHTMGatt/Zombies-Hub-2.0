import nachtDerUntoten from '../../assets/images/Catalog/early/bo1-nacht-der-untoten.webp';
import kinoDerToten from '../../assets/images/Catalog/early/bo1-kino-der-toten.webp';
import five from '../../assets/images/Catalog/early/bo1-five.webp';
import deadOpsArcade from '../../assets/images/Catalog/early/bo1-dead-ops-arcade.webp';
import ascension from '../../assets/images/Catalog/early/bo1-ascension.webp';
import callOfTheDead from '../../assets/images/Catalog/early/bo1-call-of-the-dead.webp';
import shangriLa from '../../assets/images/Catalog/early/bo1-shangri-la.webp';
import shangriLaDetail from '../../assets/images/Catalog/early/bo1-shangri-la-horde.webp';
import moon from '../../assets/images/Catalog/early/bo1-moon.webp';
import moonDetail from '../../assets/images/Catalog/early/bo1-moon-airlock.webp';
import verruckt from '../../assets/images/Catalog/early/bo1-verruckt.webp';
import shiNoNuma from '../../assets/images/Catalog/early/bo1-shi-no-numa.webp';
import shiNoNumaDetail from '../../assets/images/Catalog/early/bo1-shi-no-numa-hut.webp';
import derRiese from '../../assets/images/Catalog/early/bo1-der-riese.webp';
import tranzit from '../../assets/images/Maps/Tranzit.avif';
import nuketownZombies from '../../assets/images/Catalog/early/bo2-nuketown-zombies.webp';
import dieRise from '../../assets/images/Catalog/early/bo2-die-rise.webp';
import mobOfTheDead from '../../assets/images/Catalog/early/bo2-mob-of-the-dead.webp';
import buried from '../../assets/images/Maps/Buried.webp';
import origins from '../../assets/images/Featured/Origins-trenches.webp';

export default {
  'Black Ops 1': {
    'nacht-der-untoten': { src: nachtDerUntoten, focus: '52% 39%' },
    'kino-der-toten': { src: kinoDerToten, focus: '55% 46%' },
    'five': { src: five, focus: '52% 48%' },
    'dead-ops-arcade': { src: deadOpsArcade, focus: '46% 46%' },
    'ascension': { src: ascension, focus: '38% 40%' },
    'call-of-the-dead': { src: callOfTheDead, focus: '53% 43%' },
    'shangri-la': { src: shangriLa, alternate: shangriLaDetail, focus: '55% 49%' },
    'moon': { src: moon, alternate: moonDetail, focus: '46% 40%' },
    'verrückt': { src: verruckt, focus: '68% 43%' },
    'shi-no-numa': { src: shiNoNuma, alternate: shiNoNumaDetail, focus: '50% 45%' },
    'der-riese': { src: derRiese, focus: '51% 42%' },
  },
  'Black Ops 2': {
    'tranzit': { src: tranzit, focus: '57% 42%' },
    'nuketown-zombies': { src: nuketownZombies, focus: '58% 40%' },
    'die-rise': { src: dieRise, focus: '46% 43%' },
    'mob-of-the-dead': { src: mobOfTheDead, focus: '59% 43%' },
    'buried': { src: buried, focus: '55% 40%' },
    'origins': { src: origins, focus: '53% 38%' },
  },
};
