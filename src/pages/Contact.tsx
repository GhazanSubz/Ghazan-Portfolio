import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Briefcase, Check, Code, Mail, Pin } from '../components/Icons';
import Reveal from '../components/Reveal';
import { profile } from '../data/profile';
import { usePageTitle } from '../hooks/usePageTitle';
import { useToast } from '../hooks/useToast';

type Form = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

const empty: Form = { name: '', email: '', topic: 'Job opportunity', message: '' };
const MAX = 600;
const DRAFT_KEY = 'contact-draft';

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = 'Please enter a valid email address.';
  if (!f.message.trim()) e.message = 'Please enter a message.';
  return e;
}

function loadDraft(): Form {
  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    return saved ? { ...empty, ...JSON.parse(saved) } : empty;
  } catch {
    return empty;
  }
}

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'sent' } | { state: 'error'; message: string };

/** Validated form that emails the message straight to the inbox via /api/contact. */
function ContactForm({ to }: { to: string }) {
  const [form, setForm] = useState<Form>(loadDraft);
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const [honeypot, setHoneypot] = useState('');
  const errors = validate(form);

  // Autosave draft so nothing is lost on accidental navigation
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {
      /* ignore */
    }
  }, [form]);

  const set = (k: keyof Form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: k === 'message' ? e.target.value.slice(0, MAX) : e.target.value }));
  const blur = (k: keyof Form) => () => setTouched((t) => ({ ...t, [k]: true }));
  const showErr = (k: keyof Form) => touched[k] && errors[k];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.state === 'sending') return;
    setTouched({ name: true, email: true, message: true });
    const first = (['name', 'email', 'message'] as const).find((k) => errors[k]);
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus({ state: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Your message could not be sent right now.');
      setStatus({ state: 'sent' });
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
    } catch (err) {
      const message =
        err instanceof TypeError ? 'Network error - please check your connection.' : (err as Error).message;
      setStatus({ state: 'error', message });
    }
  };

  if (status.state === 'sent') {
    return (
      <div className="form-success" role="status">
        <div className="check-circle">
          <Check />
        </div>
        <h2 style={{ fontSize: '1.6rem' }}>Message sent!</h2>
        <p className="muted" style={{ margin: '10px 0 24px' }}>
          Thanks {form.name.trim().split(' ')[0]}, it's in my inbox. I'll get back to you at {form.email}.
        </p>
        <button
          className="btn btn-ghost"
          onClick={() => {
            setForm(empty);
            setTouched({});
            setStatus({ state: 'idle' });
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  const sending = status.state === 'sending';

  return (
    <form className="form" onSubmit={submit} noValidate aria-busy={sending}>
      {/* Honeypot: hidden from people and screen readers; bots tend to fill it in */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input
          id="f-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <div className="form-row">
        <div className={`field ${showErr('name') ? 'invalid' : ''}`}>
          <input
            id="f-name"
            placeholder=" "
            value={form.name}
            onChange={set('name')}
            onBlur={blur('name')}
            autoComplete="name"
            aria-invalid={!!showErr('name')}
            aria-describedby="e-name"
          />
          <label htmlFor="f-name">Your name</label>
          {showErr('name') && <p className="field-error" id="e-name">{errors.name}</p>}
        </div>
        <div className={`field ${showErr('email') ? 'invalid' : ''}`}>
          <input
            id="f-email"
            type="email"
            placeholder=" "
            value={form.email}
            onChange={set('email')}
            onBlur={blur('email')}
            autoComplete="email"
            aria-invalid={!!showErr('email')}
            aria-describedby="e-email"
          />
          <label htmlFor="f-email">Email address</label>
          {showErr('email') && <p className="field-error" id="e-email">{errors.email}</p>}
        </div>
      </div>

      <div className="field">
        <select id="f-topic" value={form.topic} onChange={set('topic')}>
          <option>Job opportunity</option>
          <option>Freelance project</option>
          <option>Collaboration</option>
          <option>Just saying hi</option>
        </select>
        <label htmlFor="f-topic">What's it about?</label>
      </div>

      <div className={`field ${showErr('message') ? 'invalid' : ''}`}>
        <textarea
          id="f-message"
          placeholder=" "
          value={form.message}
          onChange={set('message')}
          onBlur={blur('message')}
          aria-invalid={!!showErr('message')}
          aria-describedby="e-message"
        />
        <label htmlFor="f-message">Your message</label>
        <span className="field-count" aria-hidden="true">
          {form.message.length}/{MAX}
        </span>
        {showErr('message') && <p className="field-error" id="e-message">{errors.message}</p>}
      </div>

      {status.state === 'error' && (
        <div className="form-alert" role="alert">
          <strong>{status.message}</strong> Please try again, or email me directly at{' '}
          <a href={`mailto:${to}`}>{to}</a>.
        </div>
      )}

      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? (
          <>
            <span className="spinner" aria-hidden="true" /> Sending...
          </>
        ) : (
          <>
            Send message <Mail />
          </>
        )}
      </button>
      <p className="muted" style={{ fontSize: '0.82rem', textAlign: 'center' }}>
        Your message goes straight to my inbox. Your draft is saved on this device until it's sent.
      </p>
    </form>
  );
}

export default function Contact() {
  usePageTitle('Contact');
  const toast = useToast();

  const copyEmail = () =>
    navigator.clipboard?.writeText(profile.email).then(
      () => toast('Email copied to clipboard'),
      () => toast(profile.email),
    );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Let's build something <span className="grad-text">great.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className={`container ${profile.email ? 'contact-grid' : ''}`}>
          <Reveal>
            <p className="lead">
              Whether it's a job opportunity, a project or just a question about software - I'd love to hear from
              you.
            </p>
            <div className="contact-list" style={profile.email ? undefined : { maxWidth: 560 }}>
              {profile.email && (
                <div className="card contact-item">
                  <div className="value-icon">
                    <Mail />
                  </div>
                  <div>
                    <small>Email</small>
                    <strong>{profile.email}</strong>
                  </div>
                  <button className="copy-btn" onClick={copyEmail}>
                    Copy
                  </button>
                </div>
              )}
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="card card-spotlight contact-item">
                  <div className="value-icon">
                    {s.label === 'LinkedIn' ? <Briefcase /> : <Code />}
                  </div>
                  <div>
                    <small>{s.label}</small>
                    <strong>{s.href.replace(/^https?:\/\/(www\.)?/, '')}</strong>
                  </div>
                  <ArrowUpRight width={18} height={18} style={{ marginLeft: 'auto', color: 'var(--text-faint)' }} />
                </a>
              ))}
              <div className="card contact-item">
                <div className="value-icon">
                  <Pin />
                </div>
                <div>
                  <small>Location</small>
                  <strong>{profile.location}</strong>
                </div>
              </div>
            </div>
          </Reveal>

          {profile.email && (
            <Reveal delay={120} className="card">
              <ContactForm to={profile.email} />
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
