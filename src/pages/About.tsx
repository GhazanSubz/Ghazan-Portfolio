import { Link } from 'react-router-dom';
import { ArrowRight, Bolt, Eye, Layers } from '../components/Icons';
import Reveal from '../components/Reveal';
import { profile, skills, type SkillGroup } from '../data/profile';
import { usePageTitle } from '../hooks/usePageTitle';

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <div className="card card-spotlight skill-card">
      <h3>{group.title}</h3>
      <ul className="skill-tags">
        {group.items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

const values = [
  {
    icon: <Layers />,
    title: 'End-to-end ownership',
    text: 'From data model and APIs to the last pixel of the UI - I like seeing a feature through the whole stack.',
  },
  {
    icon: <Bolt />,
    title: 'Clean, maintainable code',
    text: 'Readable code and sensible structure keep products easy to change long after the first release.',
  },
  {
    icon: <Eye />,
    title: 'Users first',
    text: 'Fast, responsive interfaces that work for everyone are what make the engineering behind them matter.',
  },
];

export default function About() {
  usePageTitle('About');
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">About me</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Full stack, <span className="grad-text">from database to UI.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section-sm">
        <div className="container about-grid">
          <Reveal className="avatar-card">
            <div className={`avatar ${profile.photo ? 'has-photo' : ''}`}>
              {profile.photo ? (
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={1145} height={1374} />
              ) : (
                <span>{profile.initials}</span>
              )}
            </div>
            <div className="avatar-meta">
              <div>
                <span>Based in</span>
                <strong>{profile.location}</strong>
              </div>
              <div>
                <span>Focus</span>
                <strong>{profile.role}</strong>
              </div>
              {profile.available && (
                <div>
                  <span>Status</span>
                  <strong style={{ color: 'var(--success)' }}>Open to work</strong>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={120} className="prose">
            <p>
              I'm {profile.firstName}, an <strong>{profile.role}</strong> based in {profile.location}, with{' '}
              <strong>2 years of experience</strong> building software for the web.
            </p>
            <p>
              I specialise in <strong>full stack software engineering</strong>: working across the frontend, the
              backend and everything in between to ship complete, production-ready products.
            </p>
            <p>
              At ByteCorp Technologies I work across client and internal products, including{' '}
              <Link to="/projects/talentforge">TalentForge</Link>, a career-development platform;{' '}
              <Link to="/projects/nxtstim">NXTSTIM</Link>, a healthcare website;{' '}
              <Link to="/projects/sagility-bill-retrieval">an AI bill-retrieval platform</Link>; and{' '}
              <Link to="/projects/btcms">BTCMS</Link>, our internal management system. Outside work I've built
              my own AI-powered content and video generation platforms.
            </p>
            <p>
              I hold a <strong>Bachelor of Software Engineering</strong> from NUST, Islamabad.
            </p>
            <div className="hero-cta">
              <Link to="/projects" className="btn btn-primary">
                See my work <ArrowRight className="arrow" />
              </Link>
              <Link to="/experience" className="btn btn-ghost">
                Experience
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {skills.length > 0 && (
        <section className="section">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <span className="eyebrow">Toolbox</span>
                <h2 className="h2">Skills & expertise</h2>
              </div>
            </Reveal>
            <div className="skill-groups">
              {skills.map((g, i) => (
                <Reveal key={g.title} delay={i * 100}>
                  <SkillCard group={g} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={skills.length ? { paddingTop: 0 } : undefined}>
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Principles</span>
              <h2 className="h2">How I work</h2>
            </div>
          </Reveal>
          <div className="values">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100} className="card card-spotlight">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
