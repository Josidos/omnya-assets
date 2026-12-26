// GET /api/client-file?f=<client>/<file>&e=<end, unix seconds>&s=<signature>: one file made for one client (26/12, Nico).
// Only links signed by api/_lib/client-files.js open. The file is stored encrypted in private/client/ (bundled with this
// function only, vercel.json) and opened here with LEARN_BOX_KEY. See api/file.js for the guides: this is its twin.
import { readFile } from 'node:fs/promises';
import { createDecipheriv } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clientLinkOk, findFile } from './_lib/client-files.js';

const ROOTS = [join(process.cwd(), 'private', 'client'), fileURLToPath(new URL('../private/client', import.meta.url))];
const sorry = (status) => new Response('This link is not valid any more. Write to info@omnyalab.com and we will send you a new one.', { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });

/** The opened file, or null when the file or the key is missing or does not match. */
async function openBox(file) {
  let box = null;
  for (const root of ROOTS) box ||= await readFile(join(root, `${file.disk}.enc`)).catch(() => null);
  if (!box || !/^[0-9a-f]{64}$/.test(process.env.LEARN_BOX_KEY || '')) return null;
  try {
    const d = createDecipheriv('aes-256-gcm', Buffer.from(process.env.LEARN_BOX_KEY, 'hex'), box.subarray(0, 12)).setAuthTag(box.subarray(12, 28));
    return Buffer.concat([d.update(box.subarray(28)), d.final()]); // checked whole before a single byte goes out
  } catch { return null; }
}

export async function GET(request) {
  const q = new URL(request.url).searchParams, f = q.get('f') || '';
  // ?check=<client>/<file>: only says whether the file is there and opens, so a new delivery can be tried after a deploy
  if (q.has('check')) {
    const file = findFile(q.get('check'));
    return Response.json({ ok: !!file && !!(await openBox(file)) }, { headers: { 'Cache-Control': 'public, s-maxage=30', 'X-Robots-Tag': 'noindex, nofollow' } });
  }
  if (!clientLinkOk(f, q.get('e'), q.get('s'))) return sorry(403);
  const file = findFile(f), data = await openBox(file);
  if (!data) {
    console.error('[client-file] missing file or wrong key', f);
    return sorry(404);
  }
  // streamed in pieces: a streamed answer has no 4.5 MB limit on Vercel
  let at = 0;
  const body = new ReadableStream({ pull(c) { if (at >= data.length) return c.close(); c.enqueue(new Uint8Array(data.subarray(at, at += 262_144))); } });
  return new Response(body, { headers: {
    'Content-Type': file.type,
    'Content-Disposition': `${file.type === 'application/pdf' ? 'inline' : 'attachment'}; filename="${file.name}"`,
    'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow',
  } });
}
