import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { prefersReducedMotion } from '../hooks/useInView';

/** Real screenshot when a cover is set; otherwise generated, theme-aware "screenshot" art. */
type PreviewProps = { hue: number; cover?: string; coverPosition?: string; title?: string };

export function Preview({ hue, cover, coverPosition, title }: PreviewProps) {
  if (cover) {
    return (
      <div className="preview preview-cover">
        <img
          src={cover}
          alt={title ? `Screenshot of ${title}` : ''}
          loading="lazy"
          decoding="async"
          style={coverPosition ? { objectPosition: coverPosition } : undefined}
        />
      </div>
    );
  }
  return (
    <div className="preview" style={{ '--h': hue } as CSSProperties} aria-hidden="true">
      <div className="preview-window">
        <div className="pw-side">
          <i />
          <i style={{ width: '70%' }} />
          <i style={{ width: '85%' }} />
          <i style={{ width: '55%' }} />
        </div>
        <div className="pw-main">
          <i style={{ width: '45%' }} />
          <div className="chart" />
          <i />
          <i style={{ width: '60%' }} />
        </div>
      </div>
    </div>
  );
}

/** Spotlight + 3D tilt card. Writes CSS vars directly so React never re-renders on pointer move. */
export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (!prefersReducedMotion()) {
      const rx = (y / r.height - 0.5) * -6;
      const ry = (x / r.width - 0.5) * 6;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <Link
      ref={ref}
      to={`/projects/${project.slug}`}
      className="card card-spotlight project-card"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <Preview hue={project.hue} cover={project.cover} coverPosition={project.coverPosition} title={project.title} />
      <div className="body">
        <div className="meta">
          <span>{project.category}</span>
          {project.year && <span>{project.year}</span>}
        </div>
        <h3>{project.title}</h3>
        <p className="muted">{project.summary}</p>
        <div className="chips">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
