import { useLocation } from 'react-router-dom';
import { CODENAMES_PATH } from '../codenames/seo';

/**
 * Site header, shared by every page: the brand (a link back to the ranking tool) and
 * links to the site's two pages.
 *
 * The brand is a <p>, not an <h1>: each page renders its own descriptive <h1> in the main
 * content, keeping one top-level heading per route.
 *
 * Links are plain <a>: navigation on this site is full page loads between prerendered
 * pages, with no client-side routing. The active nav link is computed from the current
 * path (the router context supplies it; it is only read, never navigated).
 */
export default function SiteHeader() {
  const { pathname } = useLocation();
  const onCodenames = pathname.startsWith(CODENAMES_PATH);
  const onHome = pathname === '/';

  return (
    <header className='header'>
      <div className='header__inner'>
        <a href='/' className='header__brand'>
          <span className='header__logo' aria-hidden='true' />
          <p className='header__title'>Models Pie</p>
        </a>

        <nav className='header__nav' aria-label='Site'>
          <a href='/' className='header__link' aria-current={onHome ? 'page' : undefined}>
            Compare LLMs by cost, speed &amp; quality
          </a>
          <a
            href={CODENAMES_PATH}
            className='header__link'
            aria-current={onCodenames ? 'page' : undefined}
          >
            AI Codenames Cheatsheet
          </a>
        </nav>
      </div>
    </header>
  );
}
