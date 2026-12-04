export const PAGES = ['home', 'museum', 'room', 'collection', 'invention', 'timeline', 'tour', 'passport', 'quiz', 'credits'] as const;

export type Page = (typeof PAGES)[number] | 'notfound';

export interface Route {
  page: Page;
  param: string | null;
}

const SAFE_PARAM = /^[a-z0-9-]{1,40}$/;
const isPage = (value: string): value is (typeof PAGES)[number] => (PAGES as readonly string[]).includes(value);

/** Turns a URL hash into a route. Anything unexpected becomes `notfound`. */
export function parseRoute(hash: string): Route {
  const [page = '', param = null, ...extra] = hash.replace(/^#\/?/, '').split('/');
  if (page === '') return { page: 'home', param: null };
  if (!isPage(page) || extra.length > 0 || (param !== null && !SAFE_PARAM.test(param))) {
    return { page: 'notfound', param: null };
  }
  return { page, param };
}

export function activeSection(page: Page): Page {
  if (page === 'room') return 'museum';
  if (page === 'invention') return 'collection';
  return page;
}
