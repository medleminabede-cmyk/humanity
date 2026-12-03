import { useEffect, useRef, useState, type ReactNode } from 'react';
import { activeSection, type Page } from '../utils/routing';

const LINKS = [
  ['home', '#/', 'Home'],
  ['museum', '#/museum', 'Museum'],
  ['collection', '#/collection', 'Collection'],
  ['timeline', '#/timeline', 'Timeline'],
  ['tour', '#/tour', 'Guided tour'],
  ['passport', '#/passport', 'Passport'],
  ['quiz', '#/quiz', 'Quiz'],
] as const;

/** Header, main area and footer. Moves focus to the content after each navigation. */
export function Layout({ page, path, children }: { page: Page; path: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(path);

  useEffect(() => {
    setOpen(false);
    document.title = `${page === 'notfound' ? 'Page not found' : page.charAt(0).toUpperCase() + page.slice(1)} · HUMANITY 2046`;
    if (previousPath.current === path) return;
    previousPath.current = path;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [page, path]);

  return (
    <>
      <button type="button" className="btn skip-link" onClick={() => main.current?.focus()}>Skip to content</button>
      <header className="site-header">
        <div className="container">
          <a className="brand" href="#/">HUMANITY 2046</a>
          <button type="button" className="btn btn-ghost nav-toggle" aria-expanded={open} aria-controls="primary-nav"
            onClick={() => setOpen(!open)}>Menu</button>
          <nav className={open ? 'primary-nav open' : 'primary-nav'} id="primary-nav" aria-label="Main">
            <ul className="nav-list">
              {LINKS.map(([key, href, text]) => (
                <li key={key}>
                  <a href={href} aria-current={activeSection(page) === key ? 'page' : undefined}>{text}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main className="container" tabIndex={-1} ref={main}>{children}</main>
      <footer className="site-footer">
        <div className="container">
          <p>HUMANITY 2046 · La Nuit de l&apos;Info 2026 · Fictional scenarios are imagined, not predictions or facts.</p>
          <p>Your passport stays in this browser. No account, no tracking. A quiz score is sent online only if you publish it.</p>
        </div>
      </footer>
    </>
  );
}
