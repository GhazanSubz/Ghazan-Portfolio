import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { posts } from '../data/content';
import { profile } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import { Close, Menu, Moon, Search, Sun } from './Icons';

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  ...(posts.length ? [{ to: '/blog', label: 'Blog' }] : []),
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  // First placement is instant; later moves animate
  const [pillAnimates, setPillAnimates] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setPillAnimates(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  // Glass background once scrolled; hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 300 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // Sliding active indicator
  const movePillTo = (el: HTMLElement | null) => {
    const wrap = linksRef.current;
    if (!wrap || !el) return setPill((p) => ({ ...p, visible: false }));
    setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  };
  const activeEl = () => linksRef.current?.querySelector<HTMLElement>('a.active') ?? null;

  useLayoutEffect(() => {
    movePillTo(activeEl());
  }, [pathname]);

  useEffect(() => {
    // Re-measure whenever link sizes change (web font swap, window resize, zoom)
    const wrap = linksRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => movePillTo(activeEl()));
    ro.observe(wrap);
    wrap.querySelectorAll('a').forEach((a) => ro.observe(a));
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <header className={`nav ${scrolled || open ? 'scrolled' : ''} ${hidden && !open ? 'hidden' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="logo" aria-label={`${profile.name} - home`}>
            <span className="logo-mark">{profile.initials}</span>
            <span className="logo-full">{profile.name}</span>
            <span className="logo-short" aria-hidden="true">
              {profile.shortName}
            </span>
          </Link>

          <nav aria-label="Primary">
            <div className="nav-links" ref={linksRef} onMouseLeave={() => movePillTo(activeEl())}>
              <span
                className="nav-pill"
                style={{
                  left: pill.left,
                  width: pill.width,
                  opacity: pill.visible ? 1 : 0,
                  transition: pillAnimates ? undefined : 'none',
                }}
                aria-hidden="true"
              />
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onMouseEnter={(e) => movePillTo(e.currentTarget)}
                  onFocus={(e) => movePillTo(e.currentTarget)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="nav-actions">
            <button className="kbd-btn" onClick={onOpenPalette} aria-label="Open command palette">
              <Search width={16} height={16} />
              <span className="label">Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button
              className="icon-btn"
              onClick={toggle}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun /> : <Moon />}
            </button>
            <button
              className="icon-btn menu-btn"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}
