/**
 * POST /api/contact - emails a contact-form message to the site owner via Resend.
 *
 * Runs as a Vercel Function in production and through the Vite dev server locally
 * (see vite.config.ts). Required env var: RESEND_API_KEY.
 * Optional: CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
 */

const TOPICS = ['Job opportunity', 'Freelance project', 'Collaboration', 'Just saying hi'] as const;
const LIMITS = { name: 100, email: 254, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = { name: string; email: string; topic: string; message: string; website?: string };

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Returns an error message, or null when the payload is valid. */
function validate(p: Partial<Payload>): string | null {
  if (typeof p.name !== 'string' || !p.name.trim() || p.name.length > LIMITS.name) return 'Please enter your name.';
  if (typeof p.email !== 'string' || !EMAIL_RE.test(p.email) || p.email.length > LIMITS.email)
    return 'Please enter a valid email address.';
  if (typeof p.message !== 'string' || !p.message.trim() || p.message.length > LIMITS.message)
    return 'Please enter a message.';
  if (typeof p.topic !== 'string' || !(TOPICS as readonly string[]).includes(p.topic)) return 'Please pick a topic.';
  return null;
}

export async function POST(request: Request): Promise<Response> {
  let payload: Partial<Payload>;
  try {
    payload = await request.json();
  } catch {
    return json(400, { error: 'Invalid request.' });
  }

  // Honeypot: real visitors never see or fill the "website" field; bots usually do.
  // Pretend success so bots don't learn they were filtered.
  if (payload.website) return json(200, { ok: true });

  const problem = validate(payload);
  if (problem) return json(400, { error: problem });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set');
    return json(500, { error: 'The message service is not configured yet.' });
  }

  const { name, email, topic, message } = payload as Payload;
  const to = process.env.CONTACT_TO_EMAIL || 'gsubzwari@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
  const cleanName = name.trim().replace(/[\r\n]+/g, ' ');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `[Portfolio] ${topic} - from ${cleanName}`,
      text: `${message}\n\n---\nFrom: ${cleanName} <${email}>\nTopic: ${topic}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:560px">
          <p style="color:#64748b;margin:0 0 4px">New message from your portfolio</p>
          <h2 style="margin:0 0 16px">${escapeHtml(topic)}</h2>
          <p style="white-space:pre-wrap;font-size:15px;line-height:1.6">${escapeHtml(message)}</p>
          <hr style="border:0;border-top:1px solid #e2e8f0;margin:24px 0" />
          <p style="margin:0"><strong>${escapeHtml(cleanName)}</strong></p>
          <p style="margin:0"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p style="color:#94a3b8;font-size:13px">Reply to this email to answer them directly.</p>
        </div>`,
    }),
  });

  if (!res.ok) {
    console.error('[contact] Resend error', res.status, await res.text().catch(() => ''));
    return json(502, { error: 'Your message could not be sent right now.' });
  }
  return json(200, { ok: true });
}
