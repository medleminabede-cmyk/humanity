/** Hash-based routing (works on any static host). */
export const PAGES = Object.freeze(['home', 'museum', 'room', 'collection', 'invention', 'timeline', 'tour', 'passport', 'quiz']);

const SAFE_PARAM = /^[a-z0-9-]{1,40}$/;

/** Turns a URL hash into `{ page, param }`. Anything unexpected becomes `notfound`. */
export function parseRoute(hash) {
  const [page = '', param = null, ...extra] = String(hash ?? '').replace(/^#\/?/, '').split('/');
  if (page === '') return { page: 'home', param: null };
  const valid = PAGES.includes(page) && extra.length === 0 && (param === null || SAFE_PARAM.test(param));
  return valid ? { page, param } : { page: 'notfound', param: null };
}

/** The navigation entry that should be highlighted for a route. */
export function activeSection(page) {
  if (page === 'room') return 'museum';
  if (page === 'invention') return 'collection';
  return page;
}
