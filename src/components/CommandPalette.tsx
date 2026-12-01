import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { posts } from '../data/content';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { Search } from './Icons';
import { navItems } from './Navbar';

type Cmd = { id: string; group: string; label: string; hint?: string; run: () => void };

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const { toggle } = useTheme();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const commands = useMemo<Cmd[]>(
    () => [
      ...navItems.map((n) => ({ id: `nav-${n.to}`, group: 'Pages', label: n.label, hint: n.to, run: () => navigate(n.to) })),
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: 'Projects',
        label: p.title,
        hint: p.category,
        run: () => navigate(`/projects/${p.slug}`),
      })),
      ...posts.map((p) => ({
        id: `b-${p.slug}`,
        group: 'Articles',
        label: p.title,
        hint: `${p.minutes} min`,
        run: () => navigate(`/blog/${p.slug}`),
      })),
      { id: 'theme', group: 'Actions', label: 'Toggle theme', hint: 'Light / Dark', run: toggle },
      ...profile.socials.map((s) => ({
        id: `s-${s.label}`,
        group: 'Actions',
        label: `Open ${s.label}`,
        hint: s.href.replace(/^https?:\/\//, ''),
        run: () => window.open(s.href, '_blank', 'noopener'),
      })),
      ...(profile.email
        ? [
            {
              id: 'email',
              group: 'Actions',
              label: 'Copy email address',
              hint: profile.email,
              run: () => {
                navigator.clipboard?.writeText(profile.email).then(
                  () => toast('Email copied to clipboard'),
                  () => toast(profile.email),
                );
              },
            },
          ]
        : []),
    ],
    [navigate, toggle, toast],
  );

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return commands;
    return commands.filter((c) => `${c.label} ${c.group} ${c.hint ?? ''}`.toLowerCase().includes(s));
  }, [q, commands]);

  useEffect(() => {
    if (open) {
      restoreFocus.current = document.activeElement as HTMLElement;
      setQ('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      restoreFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const exec = (c: Cmd | undefined) => {
    if (!c) return;
    onClose();
    c.run();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(filtered.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      exec(filtered[active]);
    } else if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'Tab') {
      e.preventDefault(); // keep focus trapped in the dialog
    }
  };

  let lastGroup = '';
  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKey}
      >
        <div className="palette-input">
          <Search />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={posts.length ? 'Search pages, projects, articles...' : 'Search pages and projects...'}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette-list" id="palette-list" role="listbox" ref={listRef}>
          {filtered.length === 0 && <li className="palette-group">No results for "{q}"</li>}
          {filtered.map((c, i) => {
            const header = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <li key={c.id} role="presentation">
                {header && <div className="palette-group">{header}</div>}
                <div
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={i === active}
                  className="palette-item"
                  onMouseMove={() => setActive(i)}
                  onClick={() => exec(c)}
                >
                  <span>{c.label}</span>
                  {c.hint && <small>{c.hint}</small>}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="palette-foot">
          <span><kbd>↑</kbd> <kbd>↓</kbd> navigate</span>
          <span><kbd>Enter</kbd> select</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
