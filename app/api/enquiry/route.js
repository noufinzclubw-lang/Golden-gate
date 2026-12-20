// Form endpoint: honeypot + hCaptcha + server-side validation → JSONL store, CRM webhook, email notification + auto-reply.
import { appendFile, mkdir } from 'node:fs/promises';
import { site } from '@/lib/site';
export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v, n = 2000) => (v ?? '').toString().replace(/[<>]/g, '').trim().slice(0, n);
const hits = new Map(); // naive per-IP rate limit (use Upstash/Redis in multi-instance production)

async function verifyCaptcha(token) {
  if (!process.env.HCAPTCHA_SECRET) return true; // disabled until keys are configured
  if (!token) return false;
  const r = await fetch('https://hcaptcha.com/siteverify', { method: 'POST', body: new URLSearchParams({ secret: process.env.HCAPTCHA_SECRET, response: token }) });
  return (await r.json()).success === true;
}
async function sendMail(to, subject, html, attachments) {
  if (!process.env.RESEND_API_KEY) return console.log('[mail:placeholder]', to, subject);
  await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.MAIL_FROM, to, subject, html, attachments }) });
}

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 6e5);
  if (list.length >= 8) return Response.json({ error: 'Too many requests' }, { status: 429 });
  hits.set(ip, [...list, now]);

  let fd; try { fd = await req.formData(); } catch { return Response.json({ error: 'Bad request' }, { status: 400 }); }
  if (fd.get('website')) return Response.json({ ok: true }); // honeypot: silently accept bots
  if (!(await verifyCaptcha(fd.get('h-captcha-response')))) return Response.json({ error: 'Captcha failed' }, { status: 400 });

  const variant = ['enquiry', 'employer', 'candidate'].includes(fd.get('variant')) ? fd.get('variant') : 'enquiry';
  const d = Object.fromEntries(['name', 'company', 'email', 'code', 'phone', 'service', 'staff', 'contact_pref', 'message', 'location', 'category', 'experience', 'job', 'page'].map((k) => [k, clean(fd.get(k))]));
  const errors = {};
  if (d.name.length < 2) errors.name = 'Name is required.';
  if (!EMAIL.test(d.email)) errors.email = 'Valid email required.';
  if (!/^[\d\s-]{6,15}$/.test(d.phone)) errors.phone = 'Valid phone required.';
  if (!fd.get('consent')) errors.consent = 'Consent required.';
  let cv = null;
  if (variant === 'candidate') {
    if (!d.category) errors.category = 'Required.';
    const f = fd.get('cv');
    if (!f || typeof f === 'string' || !f.size) errors.cv = 'CV required.';
    else if (f.size > 5 * 1024 * 1024) errors.cv = 'Max 5 MB.';
    else if (!/\.(pdf|docx?)$/i.test(f.name)) errors.cv = 'PDF or DOC only.';
    else cv = { filename: clean(f.name, 120), content: Buffer.from(await f.arrayBuffer()).toString('base64') };
  } else if (!d.service) errors.service = 'Required.';
  if (Object.keys(errors).length) return Response.json({ error: 'Validation failed', errors }, { status: 422 });

  const rec = { ...d, variant, at: new Date().toISOString(), cv: cv?.filename || null };
  // 1) Store — local JSONL (swap for a database: Postgres/Supabase/Airtable)
  try { await mkdir('data', { recursive: true }); await appendFile('data/submissions.jsonl', JSON.stringify(rec) + '\n'); } catch (e) { console.warn('store failed', e.message); }
  // 2) CRM webhook (HubSpot / Zoho / Zapier / Make)
  if (process.env.CRM_WEBHOOK_URL) fetch(process.env.CRM_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec) }).catch(() => {});
  // 3) Notify team + auto-reply
  const rows = Object.entries(rec).filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${v}</td></tr>`).join('');
  const subject = variant === 'candidate' ? `New application: ${d.category} – ${d.name}` : `New ${variant} enquiry: ${d.service} – ${d.name}`;
  await Promise.allSettled([
    sendMail(process.env.LEADS_TO_EMAIL || site.email, subject, `<table>${rows}</table>`, cv ? [cv] : undefined),
    sendMail(d.email, `Thank you for contacting ${site.short}`, `<p>Dear ${d.name},</p><p>Thank you for contacting ${site.name}. ${variant === 'candidate' ? 'We have received your application and will contact you if your profile matches a suitable opening. We never charge candidates any fee.' : 'A member of our Dubai team will be in touch within one business day.'}</p><p>Regards,<br/>${site.name}<br/>${site.phone}</p>`),
  ]);
  return Response.json({ ok: true });
}
