// Final presentation peer feedback: the phone page and the live board post here; this forwards to the Supabase edge function,
// which validates the fields and stores them. No keys live in this repo or in the page.
import type { APIRoute } from 'astro';
export const prerender = false;
const FN = 'https://jjckckuvsjomwfrcmfoe.supabase.co/functions/v1/isom839-peer';

export const POST: APIRoute = async ({ request }) => {
  let body = '';
  try { body = await request.text(); } catch { /* empty */ }
  if (body.length > 4000) return new Response(JSON.stringify({ ok: false, error: 'Too long' }), { status: 413, headers: { 'Content-Type': 'application/json' } });
  try {
    const r = await fetch(FN, { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://isom-839.vercel.app' }, body });
    return new Response(await r.text(), { status: r.status, headers: { 'Content-Type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Could not reach the server. Please try again.' }), { status: 502, headers: { 'Content-Type': 'application/json' } });
  }
};
