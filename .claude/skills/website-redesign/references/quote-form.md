# The step-by-step quote form

Working version: `wr-fence-demo/src/pages/quote.astro`. Copy it and change the options.

## Shape
1. **What do you need?** Picture cards, one per service, plus "Not sure yet". Picking one
   moves straight on to step 2 after a short pause, so a phone user never has to look for the Next button.
2. **Project details.** Pill buttons, not dropdowns: job type (new / replace / repair),
   purpose (multi-select), rough size in ranges with a "Not sure" option, height, gates,
   timeline, and checkboxes (remove the old one, have a survey, HOA rules). Nothing on this step is required.
   Say "rough answers are fine, we measure on site".
3. **Contact and location.** Name, phone and town are required. Email, address, ZIP and notes
   are optional, plus "best way to reach you" (call / text / email) and a tip to text photos of
   the yard after sending.
4. **Done screen** with a plain-text summary of the request.

Around it: a progress bar, a dark sidebar summary that fills in live on desktop, trust lines,
and a "Rather talk it through?" call button. Hide the sticky mobile quote bar on this page.

## Behaviour
- `?type=<slug>` preselects the service and opens on step 2. `?goal=<key>` preselects a purpose.
  Every service card and finder result links this way.
- The draft is saved to `localStorage` on every change and restored on reload.
- Validation shows one plain message per step and moves focus to the first bad field.

## Sending without a backend
- If `site.formEndpoint` (Formspree) is set: POST `FormData` with a `_subject` and the text summary,
  `Accept: application/json`. On success show "We got it" and clear the draft.
- Otherwise: show **"Send as a text"** (`sms:+1XXXXXXXXXX?&body=<summary>`; the `?&` form
  works on both iOS and Android) and **"Send as an email"** (`mailto:` with subject and body).
  Add a small demo note saying a connected inbox removes the extra tap.
- Never let a demo send to the real business on its own. With the fallback, the customer's own
  app sends it only after they tap send.
