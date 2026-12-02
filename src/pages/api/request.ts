// Receives an order request from a shop product page and emails it to the owner.
// Multipart form fields: id, name, email, phone?, quantity, personalization?, photo? (image)
//
// • The optional photo is stored in Vercel Blob (needs BLOB_READ_WRITE_TOKEN, added
//   automatically by the connected Blob store) and included as a link.
// • The request is forwarded to Formspree, which emails it to you. Set the form ID in
//   src/data/site.ts (formspreeId) or as the FORMSPREE_FORM_ID environment variable.
//   Until then this returns "not_configured" (plus the photo link) and the page offers
//   to send the request as a text message instead.
import type { APIRoute } from 'astro';
import { put } from '@vercel/blob';
import { shopItem } from '../../data/shop';
import { site } from '../../data/site';

export const prerender = false;

const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // photos are resized in the browser first
const env = (k: string) => process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k];
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max);

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try { form = await request.formData(); } catch { return json(400, { error: 'bad_request', message: 'Please try again.' }); }
  if (clean(form.get('company'), 100)) return json(200, { ok: true }); // honeypot: pretend success to bots

  const item = shopItem(clean(form.get('id'), 100));
  if (!item) return json(404, { error: 'not_found', message: 'That piece is no longer listed.' });

  const name = clean(form.get('name'), 120);
  const email = clean(form.get('email'), 200);
  const phone = clean(form.get('phone'), 40);
  const note = clean(form.get('personalization'), 2000);
  const quantity = Math.min(10, Math.max(1, parseInt(clean(form.get('quantity'), 3), 10) || 1));
  if (!name) return json(400, { error: 'missing_name', message: 'Please add your name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(400, { error: 'bad_email', message: 'Please enter a valid email address so we can send your price.' });

  let photoUrl = '';
  const photo = form.get('photo');
  if (photo instanceof File && photo.size > 0) {
    if (!photo.type.startsWith('image/')) return json(400, { error: 'bad_photo', message: 'Please attach an image file (JPG, PNG or HEIC).' });
    if (photo.size > MAX_PHOTO_BYTES) return json(400, { error: 'bad_photo', message: 'That photo is too large. Please choose one under 4 MB.' });
    try {
      const ext = (photo.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg').replace(/[^a-z0-9]/g, '');
      const blob = await put(`requests/${item.id}-${Date.now()}.${ext}`, photo, { access: 'public', addRandomSuffix: true, contentType: photo.type });
      photoUrl = blob.url;
    } catch (e) {
      console.error('photo upload failed', e);
      return json(500, { error: 'upload_failed', message: 'We couldn’t upload your photo. Try again, or send the request without it and text us the photo.' });
    }
  }

  const formId = env('FORMSPREE_FORM_ID') || site.formspreeId;
  if (!formId) return json(503, { error: 'not_configured', photoUrl });

  try {
    const res = await fetch(`https://formspree.io/f/${formId}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        _subject: `Order request: ${item.title} (${name})`,
        _replyto: email,
        email,
        name,
        phone: phone || '—',
        piece: item.title,
        listed_price: `$${item.price} each (free U.S. shipping)`,
        quantity,
        personalization: note || '—',
        photo: photoUrl || 'No photo attached',
        page: `${site.name} website: /shop/${item.id}/`,
      }),
    });
    if (!res.ok) throw new Error(`Formspree ${res.status}: ${await res.text()}`);
    return json(200, { ok: true });
  } catch (e) {
    console.error('request forwarding failed', e);
    return json(502, { error: 'send_failed', photoUrl, message: 'We couldn’t send your request just now.' });
  }
};

// Direct visits (GET) get a simple answer instead of falling through to the 404 renderer.
export const GET: APIRoute = () => json(405, { error: 'method_not_allowed', message: 'Use the request form on a shop page.' });
