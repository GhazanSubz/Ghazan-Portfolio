import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '../components/Icons';
import Reveal from '../components/Reveal';
import { posts } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';

const tags = ['All', ...Array.from(new Set(posts.flatMap((p) => p.tags)))];

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function Blog() {
  usePageTitle('Blog');
  const [tag, setTag] = useState('All');
  const list = tag === 'All' ? posts : posts.filter((p) => p.tags.includes(tag));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Writing</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Notes on <span className="grad-text">frontend craft.</span>
            </h1>
            <p className="lead" style={{ marginTop: 18 }}>
              Deep dives on performance, design systems, accessibility and the little details that make interfaces
              feel great.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="filters" role="toolbar" aria-label="Filter articles by tag">
            {tags.map((t) => (
              <button key={t} className="filter-btn" aria-pressed={tag === t} onClick={() => setTag(t)}>
                {t}
              </button>
            ))}
          </div>
          <div className="post-list">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <Link to={`/blog/${p.slug}`} className="card card-spotlight post-card">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <div className="chips">
                      {p.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                      <span className="chip">{p.minutes} min read</span>
                    </div>
                  </div>
                  <span className="arrow-circle">
                    <ArrowUpRight />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
