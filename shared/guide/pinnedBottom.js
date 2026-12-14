// Bottom edge of whatever is pinned over the page: the hub bar, a pinned map header, or any element a
// map marks with data-pinned (e.g. a map nav row that stays under the hub bar).
export const pinnedBottom = () => Math.max(0, ...[...document.querySelectorAll('.hub-header, .origins-classic-module .site-header, .map-module header, .map-module [data-pinned]')]
  .filter((element) => ['fixed', 'sticky'].includes(getComputedStyle(element).position))
  .map((element) => element.getBoundingClientRect().bottom));
