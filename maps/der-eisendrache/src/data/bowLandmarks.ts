// In-game landmarks make a partially completed route easier to recognize.
export const bowLandmarks: Record<string, string> = {
  courtyard: 'Courtyard', church: 'Church', pyramid: 'Pyramid', tomb: 'Crypt',
  vane: 'Vane', bonfires: 'Bonfires', 'wall-run': 'Wind panels', urns: 'Urns',
  electrify: 'Charged shots', forge: 'Vane forge', altar: 'Altar',
  clock: 'Clockwork', rock: 'Hot rock', 'airborne-rings': 'Air shots',
  'feed-rings': 'Ring souls', fireplace: 'Fireplace', mounds: 'Fire trail', sun: 'Sun',
  paintings: 'Paintings', 'broken-arrow': 'Arrow', flag: 'Flagpole', summon: 'Skeleton',
  'dig-sites': 'Dig sites', 'tomb-wall': 'Tomb wall',
  gate: 'Gate mark', urn: 'Urn', skulls: 'Skulls', crawlers: 'Crawlers',
  crests: 'Knights', glyphs: 'Glyph drops', name: 'Firing order',
};

export const bowLookups = {
  electric: ['bonfires', 'electrify'],
  fire: ['airborne-rings', 'fireplace'],
  wolf: ['paintings', 'dig-sites'],
  void: ['skulls', 'crests'],
};
