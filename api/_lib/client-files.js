// Files made for ONE client, delivered by email right after they pay (26/12, Nico). Separate from the guides
// (learn-files.js) on purpose: no offers, no community card, and nothing here can touch what the guides deliver.
// How it starts: the Stripe payment link carries metadata.client_file = one of the ids below and, if the files must also
// reach somebody who is not paying, metadata.deliver_to = their email. That address lives in Stripe, never in this
// repository, which is public. For the same reason the files are kept only encrypted, as private/client/<disk>.enc
// (AES-256-GCM: 12 bytes iv, 16 bytes tag, then the data), and opened by api/client-file.js with LEARN_BOX_KEY.
import { createHmac, timingSafeEqual } from 'node:crypto';

const DAY = 86_400;
export const TTL = 365 * DAY;

export const CLIENT_FILES = {
  'solarya-website': {
    title: 'Your SOLARYA website is ready',
    lines: ['Thank you, your payment has arrived. The ZIP holds the whole website, and the tutorial shows you how to put it online and change it with your Claude.', 'The two links work for one year, but download everything today and keep a copy.'],
    files: [
      { id: 'site', label: 'Download the website', disk: 'solarya-website.zip', name: 'SOLARYA website.zip', type: 'application/zip' },
      { id: 'tutorial', label: 'Open the tutorial', disk: 'solarya-tutorial.pdf', name: 'SOLARYA website - Full tutorial.pdf', type: 'application/pdf' },
    ],
  },
};

const secret = () => {
  const base = process.env.FILES_SECRET || process.env.STRIPE_WEBHOOK_SECRET || '';
  return base ? createHmac('sha256', base).update('omnya-client-files').digest() : null;
};
const sign = (f, exp) => createHmac('sha256', secret()).update(`${f}|${exp}`).digest('base64url');

/** "solarya-website/site" → the file, or null */
export function findFile(f) {
  const [k, id, more] = String(f || '').split('/');
  if (more !== undefined || !Object.hasOwn(CLIENT_FILES, k)) return null;
  return CLIENT_FILES[k].files.find((x) => x.id === id) || null;
}

export function clientHref(f, ttl = TTL) {
  if (!secret()) throw new Error('no key to sign the file links');
  const exp = Math.floor(Date.now() / 1000) + ttl;
  return `https://www.omnyalab.com/api/client-file?f=${encodeURIComponent(f)}&e=${exp}&s=${sign(f, exp)}`;
}

export function clientLinkOk(f, exp, sig) {
  if (!secret() || !findFile(f) || !/^\d{9,11}$/.test(String(exp)) || Number(exp) * 1000 < Date.now()) return false;
  const a = Buffer.from(sign(f, exp)), b = Buffer.from(String(sig || ''));
  return a.length === b.length && timingSafeEqual(a, b);
}

const isMail = (s) => /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(String(s || ''));
const h = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The email for one paid checkout session. null = this session has no client files. Throws if the id is unknown. */
export function clientMail(session, { copyTo } = {}) {
  const k = session?.metadata?.client_file;
  if (!k) return null;
  if (!Object.hasOwn(CLIENT_FILES, k)) throw new Error(`unknown client_file: ${k}`);
  const c = CLIENT_FILES[k];
  const to = [...new Set([session.metadata.deliver_to, session.customer_details?.email].filter(isMail).map((x) => x.trim().toLowerCase()))];
  if (!to.length) throw new Error(`no email to deliver ${k}`);
  const links = c.files.map((f) => ({ ...f, href: clientHref(`${k}/${f.id}`) }));
  const btn = (l, i) => `<a href="${h(l.href)}" style="display:inline-block;background:${i ? '#edeae4;color:#111;border:1px solid #11111140' : '#111;color:#fff;border:1px solid #111'};text-decoration:none;padding:13px 22px;border-radius:999px;margin:4px 8px 4px 0">${h(l.label)}</a>`;
  return {
    to, bcc: copyTo, replyTo: copyTo, subject: c.title,
    html: `<!doctype html><html><body style="margin:0;background:#edeae4;font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#111">
<div style="max-width:520px;margin:0 auto;padding:40px 24px">
<p style="margin:0 0 28px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6b6761">Omnya Lab</p>
<h1 style="margin:0 0 20px;font-size:28px;line-height:1.1;letter-spacing:-.03em;font-weight:600">${h(c.title)}</h1>
${c.lines.map((l) => `<p style="margin:0 0 14px">${h(l)}</p>`).join('\n')}
<p style="margin:26px 0">${links.map(btn).join('')}</p>
<p style="margin:0">If anything doesn’t work, just reply to this email.</p>
<p style="margin:22px 0 0">Nicola<br>Omnya Lab</p>
</div></body></html>`,
    text: [c.title, '', ...c.lines.flatMap((l) => [l, '']), ...links.flatMap((l) => [`${l.label}: ${l.href}`, '']), 'If anything doesn’t work, just reply to this email.', '', 'Nicola', 'Omnya Lab'].join('\n'),
  };
}
