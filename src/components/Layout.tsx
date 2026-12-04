import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocale } from '../hooks/useLocale';
import { activeSection, type Page } from '../utils/routing';
import { HeaderControls } from './HeaderControls';
import { Icon } from './Icon';

const TITLE_KEYS: Record<Page, string> = {
  home: 'nav.home', museum: 'nav.museum', collection: 'nav.collection', timeline: 'nav.timeline',
  tour: 'nav.tour', passport: 'nav.passport', quiz: 'nav.quiz', room: 'page.room', invention: 'page.invention',
  credits: 'credits.title', notfound: 'notFound.title',
};

const LINKS = [
  ['home', '#/', 'nav.home'],
  ['museum', '#/museum', 'nav.museum'],
  ['collection', '#/collection', 'nav.collection'],
  ['timeline', '#/timeline', 'nav.timeline'],
  ['tour', '#/tour', 'nav.tour'],
  ['passport', '#/passport', 'nav.passport'],
  ['quiz', '#/quiz', 'nav.quiz'],
] as const;

/** Header, main area and footer. Moves focus to the content after each navigation. */
export function Layout({ page, path, children }: { page: Page; path: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(path);
  const { t, locale } = useLocale();

  useEffect(() => {
    setOpen(false);
    document.title = `${t(TITLE_KEYS[page])} · HUMANITY 2046`;
    if (previousPath.current === path) return;
    previousPath.current = path;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [page, path, t, locale]);

  return (
    <>
      <button type="button" className="btn skip-link" onClick={() => main.current?.focus()}>{t('nav.skipToContent')}</button>
      <header className="site-header">
        <div className="container">
          <a className="brand" href="#/"><Icon name="museum" size={22} className="brand-mark" />HUMANITY 2046</a>
          <div className="header-actions">
            <HeaderControls />
            <button type="button" className="btn btn-ghost nav-toggle" aria-expanded={open} aria-controls="primary-nav"
              onClick={() => setOpen(!open)}>{t('nav.menu')}</button>
          </div>
          <nav className={open ? 'primary-nav open' : 'primary-nav'} id="primary-nav" aria-label={t('nav.main')}>
            <ul className="nav-list">
              {LINKS.map(([key, href, labelKey]) => (
                <li key={key}>
                  <a href={href} aria-current={activeSection(page) === key ? 'page' : undefined}>{t(labelKey)}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main className="container" tabIndex={-1} ref={main}>{children}</main>
      <footer className="site-footer">
        <div className="container">
          <p>{t('footer.tagline')}</p>
          <p>{t('footer.privacy')}</p>
          <p><a href="#/credits">{t('credits.title')}</a></p>
        </div>
      </footer>
    </>
  );
}
