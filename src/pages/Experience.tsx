import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '../components/Icons';
import Reveal from '../components/Reveal';
import { education, experience, testimonials } from '../data/content';
import { prefersReducedMotion } from '../hooks/useInView';
import { usePageTitle } from '../hooks/usePageTitle';

function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const t = testimonials[i];
  return (
    <div
      className="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <div className="testimonial-quote" aria-live={paused ? 'polite' : 'off'}>
        <p key={i}>"{t.quote}"</p>
      </div>
      <div className="testimonial-who" key={`who-${i}`}>
        <strong>{t.name}</strong>
        <span>{t.title}</span>
      </div>
      <div className="dots">
        {testimonials.map((x, n) => (
          <button
            key={x.name}
            aria-label={`Show testimonial from ${x.name}`}
            aria-current={n === i}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  usePageTitle('Experience');
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Career</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Where I've <span className="grad-text">made an impact.</span>
            </h1>
            <p className="lead" style={{ marginTop: 18 }}>
              From IT support to full stack engineering - here's where I've been and what I've built along the way.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-sm">
        <div className="container" style={{ maxWidth: 900 }}>
          <ol className="timeline" style={{ listStyle: 'none', margin: 0 }}>
            {experience.map((job, i) => (
              <Reveal as="li" key={job.company} delay={i * 60} className="tl-item">
                <div className="card card-spotlight">
                  <div className="tl-head">
                    <h3>{job.role}</h3>
                    <span className="tl-period">{job.period}</span>
                  </div>
                  <p className="tl-company">{[job.company, job.location].filter(Boolean).join(' · ')}</p>
                  {job.points && job.points.length > 0 && (
                    <ul>
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                  {job.highlights?.map((h) => (
                    <div className="tl-project" key={h.project}>
                      <h4>
                        {h.slug ? (
                          <Link to={`/projects/${h.slug}`}>
                            {h.project} <ArrowUpRight />
                          </Link>
                        ) : (
                          h.project
                        )}
                      </h4>
                      <ul>
                        {h.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="chips">
                    {job.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {education.length > 0 && (
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Learning</span>
              <h2 className="h2">Education</h2>
            </div>
          </Reveal>
          <div className="edu-grid">
            {education.map((e, i) => (
              <Reveal key={e.title} delay={i * 80} className="card">
                <span className="tl-period">{e.period}</span>
                <h3 style={{ marginTop: 8 }}>{e.title}</h3>
                <p className="muted">{e.place}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {testimonials.length > 0 && (
      <section className="section" style={{ paddingTop: education.length ? 0 : undefined }}>
        <div className="container">
          <Reveal className="section-head">
            <div style={{ width: '100%', textAlign: 'center' }}>
              <span className="eyebrow">Kind words</span>
              <h2 className="h2">What people say</h2>
            </div>
          </Reveal>
          <Reveal>
            <Testimonials />
          </Reveal>
        </div>
      </section>
      )}
    </>
  );
}
