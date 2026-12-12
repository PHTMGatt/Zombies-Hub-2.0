// The quest as four playbill acts. Every step belongs to exactly one act, in quest order.
export const acts = [
  { number: 'I', title: 'District rituals', shortTitle: 'Rituals', steps: ['rituals'] },
  { number: 'II', title: 'Sword & Rift', shortTitle: 'Sword & Rift', steps: ['sword', 'pap', 'upgrade'] },
  { number: 'III', title: 'Flag & Shadowman', shortTitle: 'Flag & boss', steps: ['flag', 'shadowman'] },
  { number: 'IV', title: 'Tram finale', shortTitle: 'Tram finale', steps: ['finale'] },
];

// Lookups inside a step keep their own links.
const lookups = { districts: 'rituals', 'district-flags': 'flag' };

// The act a link opens: the first act for a plain visit, null for an anchor that is not part of the quest.
export function actForHash(hash) {
  const id = hash.slice(1);
  if (!id) return 0;
  const step = lookups[id] ?? id;
  const index = acts.findIndex(({ steps }) => steps.includes(step));
  return index < 0 ? null : index;
}
