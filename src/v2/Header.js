import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useScrolled } from '../hooks';
import { Button } from '../redesign/ui';
// Animated logo paused for now: uncomment this import and <LivingLogo /> below to bring it back
// import LivingLogo from '../components/LivingLogo';
import { NAV } from './content';

export default function Header() {
  const scrolled = useScrolled(8);
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname, hash]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`rd-header v2-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="rd-header__bar">
        <Link to="/" className="rd-logo" aria-label="InnoMission — home">
          {/* <LivingLogo /> */}
          <img src="/logo.png" alt="InnoMission" />
        </Link>

        <nav className="rd-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.path}>
                <NavLink to={n.path} className={({ isActive }) => `rd-nav__link ${isActive ? 'is-active' : ''}`}>{n.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rd-header__actions">
          <Button to="/contact" className="v2-header__cta">Partner With Us</Button>
          <button type="button" className="rd-menubtn" aria-expanded={open} aria-controls="v2-mobile" onClick={() => setOpen((v) => !v)}>
            <span className={`rd-menubtn__dots ${open ? 'is-open' : ''}`} aria-hidden="true" />
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <div id="v2-mobile" className="rd-mobile" role="dialog" aria-modal="true" aria-label="Menu">
          <ul>
            {[...NAV, { label: 'Partner With Us', path: '/contact' }].map((n) => (
              <li key={n.path}><Link to={n.path} className="rd-mobile__row" onClick={() => setOpen(false)}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
