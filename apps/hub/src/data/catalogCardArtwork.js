import { mapArtwork } from './mapArtwork';
import five from '../assets/images/Maps/Five.jpg';
import arcadeCabinet from '../assets/images/BO1/Dead_Ops_Arcade.webp';
import arcadeGameplay from '../assets/images/Catalog/early/bo1-dead-ops-arcade.webp';
import lighthouse from '../assets/images/Catalog/approved/Call_Of_The_Dead.webp';
import shangriComic from '../assets/images/BO1/Shangri_La.webp';
import moonComic from '../assets/images/BO1/Moon.webp';
import swampComic from '../assets/images/BO1/Shi_No_Numa.webp';
import prison from '../assets/images/Featured/MOTD.webp';
import cavern from '../assets/images/Catalog/approved/Buried.webp';
import originsPainting from '../assets/images/BO2/Origins.webp';
import originsPortraits from '../assets/images/Maps/Origins.webp';
import city from '../assets/images/Maps/Shadows_Of_Evil.webp';
import factory from '../assets/images/Catalog/approved/The_Giant.webp';
import fortress from '../assets/images/Maps/Der_Eisendrache.webp';
import house from '../assets/images/Maps/Revelations.webp';
import chroniclesPainting from '../assets/images/BO3/Origins.webp';

// The catalog has its own approved opening and hover art. Guide banners use mapArtwork.
const catalogChoices = {
  'Black Ops 1': {
    five: { src: five },
    'dead-ops-arcade': { src: arcadeCabinet, alternate: arcadeGameplay, fit: 'contain' },
    'call-of-the-dead': { src: lighthouse },
    'shangri-la': { alternate: shangriComic },
    moon: { alternate: moonComic },
    'shi-no-numa': { alternate: swampComic },
  },
  'Black Ops 2': {
    'mob-of-the-dead': { src: prison },
    buried: { src: cavern },
    origins: { src: originsPainting, alternate: originsPortraits, fit: 'contain' },
  },
  'Black Ops 3': {
    'shadows-of-evil': { src: city },
    'the-giant': { src: factory },
    'der-eisendrache': { src: fortress },
    revelations: { src: house },
    origins: { src: originsPortraits, alternate: chroniclesPainting, fit: 'contain' },
  },
};

export function catalogCardArtwork(map) {
  const art = mapArtwork(map);
  const choice = catalogChoices[map?.game]?.[map?.slug];
  if (!choice) return art;
  return { ...art, ...(choice.src && { focus: '50% 50%' }), ...choice };
}
