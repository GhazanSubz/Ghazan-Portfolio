import { Link } from 'react-router-dom';
import CountUp from '../components/CountUp';
import HeroCanvas from '../components/HeroCanvas';
import { ArrowRight, ArrowUpRight } from '../components/Icons';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import Typewriter from '../components/Typewriter';
import { posts } from '../data/content';
import { profile, techStack } from '../data/profile';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

function CodeWindow() {
  return (
    <div className="code-window" aria-hidden="true">
      <div className="code-bar">
        <i />
        <i />
        <i />
        <span>engineer.ts</span>
      </div>
      <div className="code-body">
        <span className="tok-k">const</span> <span className="tok-f">engineer</span> = {'{\n'}
        {'  '}<span className="tok-p">name</span>: <span className="tok-s">'{profile.name}'</span>,{'\n'}
        {'  '}<span className="tok-p">role</span>: <span className="tok-s">'{profile.role}'</span>,{'\n'}
        {'  '}<span className="tok-p">focus</span>: <span className="tok-s">'Full stack'</span>,{'\n'}
        {'  '}<span className="tok-p">stack</span>: [<span className="tok-s">'React'</span>, <span className="tok-s">'NestJS'</span>, <span className="tok-s">'Django'</span>],{'\n'}
        {'  '}<span className="tok-f">ship</span>() {'{\n'}
        {'    '}<span className="tok-k">return</span> <span className="tok-s">'end-to-end products'</span>;{'\n'}
        {'  }\n'}
        {'};\n\n'}
        <span className="tok-c">// based in {profile.location}</span>
      </div>
    </div>
  );
}

export default function Home() {
  usePageTitle();
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="hero">
        <HeroCanvas />
        <div className="container hero-grid">
          <div>
            {profile.photo && (
              <div className="hero-avatar">
                <img src={profile.photo} alt="" width={44} height={44} />
                <span>
                  <strong>{profile.name}</strong>
                  {profile.role}
                  <span className="hero-avatar-loc"> · {profile.location}</span>
                </span>
              </div>
            )}
            {profile.available && (
              <span className="badge-live">
                <span className="dot" /> Available for new opportunities
              </span>
            )}
            <h1 className="h1">
              Hi, I'm {profile.firstName}.<br />I build
              <Typewriter words={profile.rotating} />
            </h1>
            <p className="lead">{profile.summary}</p>
            <div className="hero-cta">
              <Link to="/projects" className="btn btn-primary">
                View my work <ArrowRight className="arrow" />
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Let's talk
              </Link>
            </div>
            <div className="hero-socials">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
          <CodeWindow />
        </div>
        <div className="scroll-hint" aria-hidden="true" />
      </section>

      {techStack.length >= 6 && (
        <div className="marquee" aria-label="Technologies I use">
          <div className="marquee-track">
            {[...techStack, ...techStack].map((t, i) => (
              <span key={i} aria-hidden={i >= techStack.length}>
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      <section className="section-sm">
        <div className="container stats" style={{ '--cols': profile.stats.length } as React.CSSProperties}>
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="card stat">
              <div className="stat-value grad-text">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 className="h2">Featured projects</h2>
            </div>
            <Link to="/projects" className="link-arrow">
              All projects <ArrowRight />
            </Link>
          </Reveal>
          <div className="project-grid">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {posts.length > 0 && (
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Writing</span>
              <h2 className="h2">Latest articles</h2>
            </div>
            <Link to="/blog" className="link-arrow">
              All articles <ArrowRight />
            </Link>
          </Reveal>
          <div className="post-list">
            {posts.slice(0, 2).map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link to={`/blog/${p.slug}`} className="card card-spotlight post-card">
                  <time dateTime={p.date}>
                    {new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </time>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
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
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-band">
            <h2 className="h2">Want to work together?</h2>
            <p className="lead">Have an idea, a project or a role in mind? I'd love to hear about it.</p>
            <div className="hero-cta" style={{ justifyContent: 'center', marginTop: 0 }}>
              <Link to="/contact" className="btn btn-primary">
                Start a conversation <ArrowRight className="arrow" />
              </Link>
              <Link to="/about" className="btn btn-ghost">
                More about me
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
