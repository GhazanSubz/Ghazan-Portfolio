import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from '../components/Icons';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Projects() {
  usePageTitle('Projects');
  // Filter state lives in the URL so filtered views are shareable and survive refresh
  const [params, setParams] = useSearchParams();
  const cat = params.get('category') ?? 'All';
  const q = params.get('q') ?? '';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (cat === 'All' || p.category === cat) &&
        (!s || `${p.title} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(s)),
    );
  }, [cat, q]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Portfolio</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Things I've <span className="grad-text">built.</span>
            </h1>
            <p className="lead" style={{ marginTop: 18 }}>
              Live products I've worked on. Open one to see what it does, its key features and the stack behind it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="filters" role="toolbar" aria-label="Filter projects">
            {categories.map((c) => {
              const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
              return (
                <button key={c} className="filter-btn" aria-pressed={cat === c} onClick={() => update('category', c)}>
                  {c}
                  <span className="count">{count}</span>
                </button>
              );
            })}
            <label className="search">
              <span className="sr-only">Search projects</span>
              <Search />
              <input
                type="search"
                placeholder="Search by name or tech..."
                value={q}
                onChange={(e) => update('q', e.target.value)}
              />
            </label>
          </div>

          <p className="sr-only" aria-live="polite">
            {list.length} projects shown
          </p>

          {list.length ? (
            <div className="project-grid">
              {list.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 80}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty">
              No projects match "{q}".{' '}
              <button className="link-arrow" style={{ background: 'none', border: 0 }} onClick={() => setParams({})}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
