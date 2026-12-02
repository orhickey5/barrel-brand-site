# Vercel: demo, production, domain, publish loop

All of this uses the Vercel MCP tools (load them with ToolSearch, e.g. `select:mcp__Vercel__create_deployment,...`).

## Access
- `list_teams` can return nothing even when a team exists. A 403 "Not authorized: … scope" from another call gives the `teamId`. Call `authorize_team_access(teamId)` and give the owner the single-use link, which expires in 10 minutes. Retry after they approve.

## Project and private demo
1. Make sure the work is committed and pushed (the deployment builds from GitHub, not local files).
2. `create_git_project({ repo: "owner/name", teamId, deploy: false })`. It reuses a project already linked to the repo, and reports that project's production branch (often `main`, which may not exist yet).
3. Preview deploy:
   ```json
   { "name": "<project>", "project": "<prj_id>",
     "gitSource": { "type": "github", "org": "<owner>", "repo": "<repo>", "ref": "<branch>" },
     "projectSettings": { "framework": "astro" } }
   ```
   Pass `skipAutoDetectionConfirmation: "1"`.
4. Poll `get_deployment` until `READY`. To wait without blocking, run a background `sleep 70`. Fetch the result with `web_fetch_vercel_url` (it works through protection via a temporary share link). Note that this proves the build serves, not that the public can reach it.
5. Give the owner the **branch alias** (`<project>-git-<branch>-<team>.vercel.app`). It stays stable, and every push to the branch updates it. Previews require a Vercel login; the Share button creates guest links.

## Production
- `create_deployment` with `"target": "production"` and `gitSource` including `"sha": "<full 40-char SHA>"` (get it with `git rev-parse HEAD`). A guessed or short SHA → `incorrect_git_source_info`.
- Public access: `update_project({ ssoProtection: { deploymentType: "preview" } })` so only previews require login. The default `all_except_custom_domains` also blocks `*.vercel.app` production.
- Production does **not** auto-update from the working branch unless that branch is the production branch. Offer creating `main` for automatic publishing, but only with the owner's OK. Otherwise use the "publish it" loop.
- Point `site` in `astro.config.mjs` and the `robots.txt` sitemap at the live address (vercel.app first, then the custom domain), so the address Google is told and the sitemap are correct.

## Custom domain
1. Get ideas, then `get_bulk_availability` and `get_bulk_price` for up to 50 names. Note that very cheap first-year TLDs (.shop, .store, .co) often renew at much higher prices; show both prices.
2. The owner picks a name. Call `get_purchase_quote({ product: "domain", domain, years: 1, teamId })`, which is valid for 5 minutes.
3. Relay **all** disclosures:
   - price and renewal price
   - charged to the team's default card (link to the billing page)
   - taxes and fees may be added
   - non-refundable
   - auto-renews yearly until turned off (link to the domains page)
   - the terms link
4. Ask for the registrant's details: first and last name, email, phone in E.164, street, city, state, ZIP, country. The owner must supply these. If they reply without them (for example by echoing your example wording), ask again. Don't fill them in from other context.
5. On an explicit yes plus details, get a fresh quote if needed, then call `buy_domain({ confirm: true, idempotencyKey, expectedPrice, years, contact, autoRenew: true })`.
6. `get_domain_order(orderId)`: if it shows `failed` / `payment-failed`, nothing was charged and the domain isn't registered. Send the owner to the billing page to add a card, then retry. They may buy it themselves from the dashboard; check with `get_domain`.
7. `add_project_domain` for the apex, and again for `www` with `redirect: apex, redirectStatusCode: 308`.
8. Check `get_domain_config` (look for `misconfigured: false`, Vercel nameservers and A values) and `web_fetch_vercel_url("https://<domain>/robots.txt")`. A fetch failure right after purchase usually means the security certificate is still being issued; wait about 90 seconds and retry.
9. "Site can't be reached" on the owner's device: usually their device or provider caching the old "doesn't exist" answer from before the purchase. Suggest cellular data with Wi-Fi off, a private window, restarting the browser or device, and checking the exact spelling. Be clear that you checked through Vercel's tools, not the open internet.

## The publish loop (agree on it explicitly)
- Change → commit → push → the demo updates → send screenshots → the owner reviews.
- The owner says "publish it" → production deploy at the exact SHA → poll until READY → confirm the aliases include the custom domain and `www` → spot-check one changed page on the live domain (for example a removed page redirecting).
- Rollback: Vercel keeps every deployment, and any of them can be restored in one click.
