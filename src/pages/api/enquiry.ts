import type { APIRoute } from 'astro';
import { RESEND_API_KEY, FROM_MAIL, TO_MAIL } from 'astro:env/server';
import { Resend } from 'resend';

// Runs on the server (a Vercel function) so the Resend key never reaches the browser.
export const prerender = false;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
  if (!RESEND_API_KEY || !FROM_MAIL || !TO_MAIL) {
    console.error('Enquiry form: RESEND_API_KEY, FROM_MAIL or TO_MAIL is not set');
    return json({ success: false, message: 'Email is not configured' }, 500);
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ success: false, message: 'Invalid request' }, 400);
  }

  const field = (name: string, max: number) => String(input[name] ?? '').trim().slice(0, max);
  const name = field('name', 200);
  const email = field('email', 320);
  const phone = field('phone', 50);
  const company = field('company', 200);
  const type = field('type', 100) || 'General';
  const message = field('message', 5000);

  // Spam trap ticked: pretend it worked so bots don't retry.
  if (input.botcheck) return json({ success: true });

  if (!name || !message || !EMAIL_RE.test(email)) {
    return json({ success: false, message: 'Please add your name, a valid email and a message' }, 400);
  }

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Phone / WhatsApp', phone || '-'],
    ['Company', company || '-'],
    ['Project type', type],
  ];
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), '', message].join('\n');
  const html = `
    <h2 style="margin:0 0 16px">New enquiry from the Twinflow website</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><strong>${escape(v)}</strong></td></tr>`).join('')}
    </table>
    <p style="white-space:pre-wrap;margin-top:16px">${escape(message)}</p>`;

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: FROM_MAIL,
    to: TO_MAIL.split(',').map((s) => s.trim()).filter(Boolean),
    replyTo: email,
    subject: `New enquiry: ${type} from ${name}`,
    text,
    html,
  });

  if (error) {
    console.error('Enquiry form: Resend error', error);
    return json({ success: false, message: 'Sending failed' }, 502);
  }
  return json({ success: true });
};
