import { useState } from 'react';
import { NAV, PROFILE } from '../data';
import { ThemeToggle } from './ThemeToggle';

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand-mini" href="#home" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">{PROFILE.initials}</span>
          <span className="brand-name">{PROFILE.name}</span>
        </a>
        <nav className={`top-nav${open ? ' is-open' : ''}`} aria-label="Primary">
          <ul>
            {NAV.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="nav-resume" href={PROFILE.resume} target="_blank" rel="noreferrer">
            Resume
            <iconify-icon icon="ph:arrow-up-right-bold" aria-hidden="true"></iconify-icon>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <iconify-icon icon={open ? 'ph:x-bold' : 'ph:list-bold'}></iconify-icon>
          </button>
        </div>
      </div>
    </header>
  );
};
