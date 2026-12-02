# Interactive touches: engaging, never confusing

Rules for every effect:
- It serves the product or brand (no random motion).
- It's subtle on first load and finishes in about a second.
- It has a `prefers-reduced-motion: reduce` fallback where everything is shown in its final state, with no pinning.
- Cursor effects run only with `(pointer: fine)`.
- Scroll handlers run through `requestAnimationFrame` and are passive.

## Split hero (portrait product photo)
A portrait photo stretched full-width gets cropped badly and turns soft. Use a split layout instead:
- Navy gradient background with a faint stave or texture pattern.
- Left column: eyebrow, headline, text, two buttons, and a scroll cue (a thin line with a sweeping highlight).
- Right column: the photo in a tall arched frame (`border-radius: 999px 999px 8px 8px`), an offset outline in the accent color, and a deep shadow.
- **Entrance:** a staggered fade-and-rise (`--d` delay per element) and a photo "settle" (scale 1.08 → 1).
- **Rotating word:** "Reimagined for your *living room / backyard bar / front curb / wedding day*". Stack all the words in one grid cell so the widest reserves the space. Swap every ~2.8s, pause on hover, and give screen readers static text in `.sr-only`.
- **Cursor tilt:** set `--rx`/`--ry` CSS variables on the frame (±8–10°) with a soft sheen that follows the cursor. Reset on pointer leave.
- **Parallax:** on scroll, move the frame `translateY(scrollY * 0.12)`.
- **Spinning seal:** an SVG `textPath` ring ("BUSINESS · EST. YEAR · AREA ·") around the mini logo, rotating over 22s, overlapping the photo's corner.
- **Drifting wave:** a periodic SVG path at twice the width, animated with `translateX(-period)` over 26s.
- Phones: the photo goes above the text with a shorter crop, the seal gets smaller, and the scroll cue is hidden.

## Marquee band
Duplicate the list twice in a `width: max-content` track and animate `translateX(-50%)` over 55s with linear timing. Pause on hover, and mask the edges with a horizontal gradient. Use italic display type with small brand glyphs (anchors, leaves) as separators. For reduced motion, show a single wrapped static list.

## Scroll story: an "exploded product" illustration
This worked well for a barrel-making business: the product comes apart into its parts and is rebuilt with the brand. It adapts to other products (a cake's layers, a guitar's parts, a lamp's components).

**Structure**
- A section about 240vh tall (220vh on phones) containing a `position: sticky; top: 0; height: 100svh` inner wrapper. Longer felt sluggish; about 2.4 screens is right.
- Left side: four story steps stacked in one grid cell (the active one fades in), plus clickable progress bars that jump to each step.
- Right side: one inline SVG (for example a 900×900 viewBox) generated at build time in the component frontmatter.

**Geometry (generated in TypeScript at build time)**
- Model the object as a profile (for example a barrel half-width `hw(y)` with a parabolic bulge) and project circles with `ry = 0.19·hw` for a slight top-down view. `pt(deg, y)` → `[cx + hw·sin θ, y + ry·cos θ]`.
- Each part is a `<g class="part" data-dx data-dy data-rot data-cx data-cy>`. Parts fly outward in proportion to `sin θ`, alternate up and down, and rotate slightly.
- **Realism matters** (the owner asked for "much more realistic"):
  - Lighting continuous across parts: a per-part horizontal gradient from light(edge a) to light(edge b), with the key light front-left.
  - End shading (darker top and bottom) and a soft highlight in the middle.
  - Dense, wavy grain lines with a fixed pseudo-random seed.
  - Correct real-world proportions and part counts (for a wine barrel: 14 visible staves, 6 galvanized hoops in chime/quarter/bilge positions, a recessed head in an end-grain rim, a bung hole, red-wine stains with gradient fades).
  - Riveted seams placed on the front-facing side (keep the angles within ±60°, or they render off the part).
- **Brand reveal:** shared `<g>` stamps defined once in `<defs>` and `<use>`d inside each part with `clip-path` set to that part's outline, so the stamp splits apart with the parts. Crossfade the "before" mark (an original maker's stamp) to the brand mark once the parts are apart.
- Keep text clear of moving parts: check the vertical bands between parts at the center, where curvature adds about +ry.

**Motion**
- `apart(p)`: 0 until 0.08, ease in-out cubic to 1 by 0.40, hold until 0.56, back to 0 by 0.90.
- **Smoothing:** don't draw scroll progress directly. Each frame, set `shown += (target - shown) * 0.14` and stop when within 0.0004. This made it "glide" and fixed jumpiness on phones.
- Apply `transform` attributes (`translate(dx·e dy·e) rotate(rot·e cx cy)`). Widen the floor shadow as it comes apart, fade out static rim or interior pieces quickly, and show dashed callout labels ("Barrel head", "Steel hoops", "Oak staves") only near full separation. Hide the labels on phones, where they're too small.
- Placement: wherever the owner wants it. One owner moved it to just above the closing call to action, so the craft story flows into "Have a piece in mind?".

**Verify** at progress 0.02, 0.3, 0.5, 0.75 and 0.97 on desktop and phone, plus close-ups of the assembled start and end states (`scripts/screenshots.js --scroll-story`).
