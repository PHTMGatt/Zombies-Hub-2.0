import ascension from '../assets/images/Catalog/original/Ascension.webp';
import buried from '../assets/images/Catalog/approved/Buried.webp';
import callOfTheDead from '../assets/images/Catalog/approved/Call_Of_The_Dead.webp';
import dieRise from '../assets/images/Catalog/original/Die_Rise.webp';
import kinoDerToten from '../assets/images/Catalog/original/Kino_Der_Toten.webp';
import moon from '../assets/images/Catalog/original/Moon.webp';
import nachtDerUntoten from '../assets/images/Catalog/original/Nacht_Der_Untoten.webp';
import shangriLa from '../assets/images/Catalog/original/Shangri_La.webp';
import shiNoNuma from '../assets/images/Catalog/original/Shi_No_Numa.webp';
import theGiant from '../assets/images/Catalog/approved/The_Giant.webp';
import tranzit from '../assets/images/Catalog/original/Tranzit.avif';
import verruckt from '../assets/images/Catalog/original/Verrückt.webp';

// Map-select covers recovered from the pre-curation catalog. Hover uses each edition’s loading screen.
const originalCovers = {
  'ascension': ascension,
  'buried': buried,
  'call-of-the-dead': callOfTheDead,
  'die-rise': dieRise,
  'kino-der-toten': kinoDerToten,
  'moon': moon,
  'nacht-der-untoten': nachtDerUntoten,
  'shangri-la': shangriLa,
  'shi-no-numa': shiNoNuma,
  'the-giant': theGiant,
  'tranzit': tranzit,
  'verrückt': verruckt,
};

export function catalogCardArtwork(map) {
  // The approved BO2 Origins card leads with the illustrated Apocalypse artwork.
  if (map.slug === 'origins' && map.game === 'Black Ops 2') {
    return { src: map.layoutImage, alternate: map.coverImage, fit: 'cover', focus: 'center' };
  }
  const src = originalCovers[map.slug] ?? map.coverImage;
  return { src, alternate: map.layoutImage === src ? null : map.layoutImage, fit: 'cover', focus: 'center' };
}

// These original map-select images include their own illustrated title strip.
const nameplates = import.meta.glob('../assets/images/Catalog/map-select/*.jpg', { eager: true, import: 'default' });

export function mapSelectCover(map) {
  if (map.slug === 'origins' && map.game === 'Black Ops 2') return null;
  return nameplates[`../assets/images/Catalog/map-select/${map.slug}.jpg`] ?? null;
}
