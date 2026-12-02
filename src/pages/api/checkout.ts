// Creates a Stripe Checkout session for one shop item.
// Receives multipart form data from a product page:
//   id, quantity, personalization (optional text), photo (optional image file)
// The price ALWAYS comes from src/data/shop.ts on the server; nothing price-related
// is trusted from the browser.
//
// Needs these environment variables on Vercel:
//   STRIPE_SECRET_KEY      (sk_live_… or rk_live_… for real payments; sk_test_… for testing)
//   BLOB_READ_WRITE_TOKEN  (added automatically by the connected Vercel Blob store)
//   STRIPE_AUTOMATIC_TAX   optional: set to "true" once Stripe Tax is set up, to add sales tax at checkout
import type { APIRoute } from 'astro';
import Stripe from 'stripe';
import { put } from '@vercel/blob';
import { shopItem, LEAD_TIME } from '../../data/shop';
import { site } from '../../data/site';

export const prerender = false;

const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // Vercel functions accept ~4.5 MB bodies; photos are resized in the browser first
const MAX_NOTE = 1000;
const env = (k: string) => process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k];
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  const key = env('STRIPE_SECRET_KEY');
  if (!key) return json(503, { error: 'not_configured', message: 'Online checkout isn’t switched on yet.' });

  let form: FormData;
  try { form = await request.formData(); } catch { return json(400, { error: 'bad_request', message: 'Please try again.' }); }
  if (String(form.get('company') || '')) return json(400, { error: 'bad_request', message: 'Please try again.' }); // honeypot

  const item = shopItem(String(form.get('id') || ''));
  if (!item || item.soldOut) return json(404, { error: 'not_found', message: 'That piece is no longer available.' });

  const quantity = Math.min(5, Math.max(1, parseInt(String(form.get('quantity') || '1'), 10) || 1));
  const note = String(form.get('personalization') || '').trim().slice(0, MAX_NOTE);

  // Optional inspiration photo → Vercel Blob (unguessable URL), linked on the Stripe order.
  let photoUrl = '';
  const photo = form.get('photo');
  if (photo instanceof File && photo.size > 0) {
    if (!photo.type.startsWith('image/')) return json(400, { error: 'bad_photo', message: 'Please attach an image file (JPG, PNG or HEIC).' });
    if (photo.size > MAX_PHOTO_BYTES) return json(400, { error: 'bad_photo', message: 'That photo is too large. Please choose one under 4 MB.' });
    try {
      const ext = (photo.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg').replace(/[^a-z0-9]/g, '');
      const blob = await put(`orders/${item.id}-${Date.now()}.${ext}`, photo, { access: 'public', addRandomSuffix: true, contentType: photo.type });
      photoUrl = blob.url;
    } catch (e) {
      console.error('photo upload failed', e);
      return json(500, { error: 'upload_failed', message: 'We couldn’t upload your photo. Try again, or check out without it and text it to us.' });
    }
  }

  const origin = new URL(request.url).origin;
  const stripe = new Stripe(key);
  // Stripe metadata values are limited to 500 characters each, so long notes are split.
  const noteParts = note ? { personalization: note.slice(0, 500), ...(note.length > 500 ? { personalization_2: note.slice(500, 1000) } : {}) } : {};
  const metadata: Record<string, string> = { product_id: item.id, ...noteParts, ...(photoUrl ? { photo_url: photoUrl } : {}) };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        quantity,
        price_data: {
          currency: 'usd',
          unit_amount: Math.round(item.price * 100),
          product_data: {
            name: item.title,
            description: note ? `Personalization: ${note.slice(0, 280)}` : 'Handcrafted from a reclaimed wine barrel',
            images: [new URL(item.thumb, origin).href],
          },
        },
      }],
      shipping_address_collection: { allowed_countries: ['US'] },
      shipping_options: [{
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: 'Free shipping',
          fixed_amount: { amount: 0, currency: 'usd' },
          delivery_estimate: { minimum: { unit: 'business_day', value: 7 }, maximum: { unit: 'business_day', value: 15 } },
        },
      }],
      phone_number_collection: { enabled: true },
      ...(env('STRIPE_AUTOMATIC_TAX') === 'true' ? { automatic_tax: { enabled: true } } : {}),
      custom_text: { submit: { message: `${LEAD_TIME} Questions? Call or text ${site.phone}.` } },
      metadata,
      payment_intent_data: {
        description: `${item.title}${note ? ` — ${note.slice(0, 200)}` : ''}`,
        metadata,
      },
      success_url: `${origin}/order/thanks/?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop/${item.id}/`,
    });
    return json(200, { url: session.url });
  } catch (e) {
    console.error('stripe checkout failed', e);
    return json(502, { error: 'stripe_error', message: 'Checkout is temporarily unavailable. Please try again in a moment.' });
  }
};
