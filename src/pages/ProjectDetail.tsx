import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from '../components/Icons';
import { Preview } from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = projects[idx];
  usePageTitle(project?.title ?? 'Not found');
  if (!project) return <NotFound />;

  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  // Only sections that have content are rendered; numbering follows what's shown.
  type Section = { title: string; text?: string; list?: string[] };
  const sections = (
    [
      { title: 'Overview', text: project.description },
      { title: 'What I built', list: project.contributions },
      { title: 'Key features', list: project.features },
      { title: 'The challenge', text: project.challenge },
      { title: 'Key decision', text: project.decision },
      { title: 'Trade-off', text: project.tradeoff },
      { title: 'Outcome', text: project.outcome },
    ] as Section[]
  ).filter((s) => s.text || s.list?.length);

  return (
    <section className="page-hero">
      <div className="container">
        <Link to="/projects" className="back-link">
          <ArrowLeft /> All projects
        </Link>
        <Reveal>
          <span className="eyebrow">
            {project.category}
            {project.year ? ` · ${project.year}` : ''}
          </span>
          <h1 className="h1" style={{ marginTop: 16 }}>
            {project.title}
          </h1>
          <p className="lead" style={{ marginTop: 16 }}>
            {project.summary}
          </p>
        </Reveal>

        <Reveal className="detail-preview" delay={100}>
          <Preview
            hue={project.hue}
            cover={project.cover}
            coverPosition={project.coverPosition}
            title={project.title}
          />
        </Reveal>

        <div className="detail-grid">
          <div>
            {project.metrics && project.metrics.length > 0 && (
              <div className="metric-row">
                {project.metrics.map((m, i) => (
                  <Reveal key={m.label} delay={i * 80} className="card metric">
                    <strong className="grad-text">{m.value}</strong>
                    <span>{m.label}</span>
                  </Reveal>
                ))}
              </div>
            )}

            {sections.map((s, i) => (
              <Reveal key={s.title} className="case-block" as="section">
                <h3>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h3>
                {s.text && <p>{s.text}</p>}
                {s.list && (
                  <ul className="feature-list">
                    {s.list.map((f) => (
                      <li key={f}>
                        <Check />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>

          <aside className="detail-aside">
            <div className="card">
              <dl>
                {project.role && (
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                )}
                <div>
                  <dt>Type</dt>
                  <dd>{project.category}</dd>
                </div>
                {project.year && (
                  <div>
                    <dt>Year</dt>
                    <dd>{project.year}</dd>
                  </div>
                )}
                <div>
                  <dt>Stack</dt>
                  <dd className="chips" style={{ marginTop: 8 }}>
                    {project.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            {project.links.live && (
              <a href={project.links.live} className="btn btn-primary" target="_blank" rel="noreferrer">
                Visit live site <ArrowUpRight />
              </a>
            )}
            {project.links.code && (
              <a href={project.links.code} className="btn btn-ghost" target="_blank" rel="noreferrer">
                Source code <ArrowUpRight />
              </a>
            )}
            {project.note && <p className="muted" style={{ fontSize: '0.85rem', textAlign: 'center' }}>{project.note}</p>}
          </aside>
        </div>

        {projects.length > 1 && (
          <nav className="pager" aria-label="More projects">
            <Link to={`/projects/${prev.slug}`} className="card card-spotlight">
              <small>← Previous</small>
              <strong>{prev.title}</strong>
            </Link>
            <Link to={`/projects/${next.slug}`} className="card card-spotlight next">
              <small>Next →</small>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        )}
      </div>
    </section>
  );
}
