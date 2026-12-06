# Lessons from the WR Fence redesign

## Getting the old site
- A fetch tool reporting `getaddrinfo ENOTFOUND` and curl reporting
  `CONNECT tunnel failed, response 403` both meant the session's network policy blocked the
  host. Adding the exact host and its `www.` version to the environment fixed it within seconds.
- Joomla/WordPress pages repeat the header and contact block on every page. Slice the text
  between the menu and the footer's contact block to get each page's own copy (the scrape
  script prints the whole text, so skim past the repeats).

## Photos
- Phone uploads often come padded with black bars, so trim rows whose average brightness is under ~12.
- Old sites mix in stock photos. Signs: perfect lighting, a model home, a watermark, or a
  different look from the rest. Leave them out of "our work".

## CSS and layout
- **A visually hidden label (`.sr-only`, `position:absolute`) inside a horizontally scrolling
  table** escapes the scroll box and makes the whole page scroll sideways on phones. Put
  `position: relative` on the scroll container.
- Use `overflow-x: clip` (not `hidden`) on `html` and `body` as a safety net.
- An off-screen mobile menu should also be `visibility: hidden` when closed, both for
  overflow and so its links aren't reachable with Tab.
- Astro scoped styles: a class name used for two things in one file (`.why` for a section
  and for a text line) styles both. Give each its own name.
- Use `scroll-margin-top` on sections so links like `/#contact` land below the sticky header.

## Testing traps (the site was fine)
- Full-page screenshots draw the sticky header partway down the page. Check the header with a
  viewport-only shot.
- Clicking an anchor link and then measuring right away fails because smooth scrolling is
  still running. Wait about 2 seconds.
- Static Astro redirects are `<meta http-equiv="refresh">` pages, so wait for the URL to change
  (`page.waitForURL`) instead of checking right after `goto`.
- An embedded Google Map is blank inside the sandbox, which can't reach Google. It loads in a real browser.

## Vercel
- A repo that already hosts another site needs a new project with `rootDirectory` set to the
  demo folder, or the deploy builds the wrong site.
- The first deploy on a new project may be labelled `production`. With the default protection,
  `*.vercel.app` still requires a login, so it stays private.

## Working with the user
- They asked for it to be smaller ("compact it into just 2–3 pages") after the first build.
  Start with 3 pages next time.
- When they ask for "the link", deploy the private preview and explain Share links. Don't
  remove protection without being asked.
