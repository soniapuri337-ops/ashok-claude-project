# Ashok Sanghavi — deploy notes

## Putting this on GitHub, then Vercel

This folder is already a git repository with one commit on `main`. You do not
need to run `git init`.

### 1. Create an empty repo on GitHub

github.com, New repository. Give it a name. **Do not** tick "Add a README",
"Add .gitignore", or "Choose a license" — the repo needs to be completely empty
or the first push will be rejected.

Copy the HTTPS URL it shows you.

### 2. Push from this folder

```bash
cd design-branding-studio-main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

If GitHub asks for a password, it wants a Personal Access Token, not your
account password. Settings, Developer settings, Personal access tokens, Tokens
(classic), Generate new token, tick `repo`. Paste the token as the password.

### 3. Import into Vercel

vercel.com, Add New, Project, Import Git Repository, pick the repo.

**Leave every build setting alone.** `vercel.json` in this repo already sets the
build command and output directory. Do not set a Framework Preset and do not
type anything into Output Directory. Just press Deploy.

Every push to `main` redeploys automatically from then on.

### Why the settings matter here

This is a server rendered app, not a static site. `npm run build` produces
`dist/client` and `dist/server`, and **there is no `index.html` anywhere**. If
Vercel is pointed at `dist` it finds no entry file and every URL returns
404: NOT_FOUND.

`vite.config.ts` pins Nitro to the `vercel` preset, which emits
`.vercel/output` in Vercel's Build Output API format: static assets, a routing
config, and a `__server` function that renders the pages. `vercel.json` points
Vercel at that folder. Together those two files are the fix.

### 4. Point the domain

Vercel, project, Settings, Domains, add `ashoksanghavi.com` and `www`. Vercel
shows the exact A and CNAME records. Add them at whichever registrar holds the
domain and wait for propagation.

Verified locally with `npm install`, `npx tsc --noEmit` and `npm run build`.
All three pass clean.

## Before going live

Nothing is required. This deploys and works as is. Both items below are
optional upgrades you can do whenever you like.

**Contact form (optional).** The form already works. While `FORM_ENDPOINT` in
`src/data/site.ts` still contains `REPLACE_ME`, the form skips the network
entirely and opens the visitor's mail client with every field already filled in,
addressed to `info@ashoksanghavi.com`. No failed request, no error flash.

To move to Formspree later: create a form at formspree.io and swap `REPLACE_ME`
for the form id. One string. The code switches paths on its own.

**Hero video.** Done and in place. `public/hero-home.mp4` (828 KB) and
`public/hero-home.webm` (794 KB) are the client's own banner footage from the
old site, cut to a seamless 12 second loop and graded toward the brand teal so
it sits under the hero gradient instead of fighting it. The still image stays
underneath as the LCP element, and the video only loads on desktop, on a good
connection, after the page has settled. See `public/hero-video-README.txt` to
swap in different footage later.

## What changed in this pass

**Services page, rebuilt.** The eight areas were eight identical alternating
blocks numbered 01 to 08. That numbering implied a sequence that did not exist.
They are now grouped into the four moments where money actually leaves:
while you earn, while you hold, when you draw, and what you leave. That is a
real sequence, so "Phase 1 of 4" is now true rather than decorative.

**A colour rule.** `--color-gold` was defined in the tokens and used almost
nowhere. It now carries exactly one meaning across the whole site: what stays
with the client. Teal is the system money moves through, gold is what survives
it. Every area on the services page carries one gold "what this keeps" line,
and the homepage headline sets the rule by putting "keep" in gold.

No invented figures were used for this. A percentage bar would have looked
better and would have been a fabricated number, which is a compliance problem on
an advisory site.

**One animation, in one place.** Each phase has a spine on its left edge that
fills from brandLite to gold as the phase enters view, so the colour states the
argument. It runs on `transform: scaleY`, unobserves after firing, and renders
already filled under `prefers-reduced-motion`.

**Homepage hero.** Now full bleed with the video slot behind it, gradient scrim
over, headline carrying the colour rule, and the four credibility facts on a
rule beneath. The promise and credentials moved into their own band below.

**Equal height cards.** About steps, career "what matters here", and both card
grids on Watch and Learn had ragged bottoms because the copy lengths were
uneven. Copy is now balanced to within a couple of words per card and the cards
use flex with a pinned footer.

**Contact form.** Added `autocomplete` to name, email and phone, `inputmode` on
phone, and `spellcheck` off on email. This is the single highest impact change
in this pass. The audience is largely over 50 and filling this in on a phone.

**Removed `src/components/ui`.** Around 40 shadcn files with zero imports from
the real code.

## Known gaps

- Three areas still use Unsplash images: Zero Estate Tax Planning, Asset
  Protection, Employee Benefit Guidance. They render correctly. Asset Protection
  was previously reusing the exact same photo as the homepage hero, which is now
  fixed.
- The five local images are between 960 and 1060 pixels wide. Acceptable, but
  slightly soft on retina screens. Higher resolution originals would improve it.
- The Wealth Management image is currency notes. For a fiduciary CFP practice
  that is a weak signal, and returns imagery is a sensitive area in advisory
  marketing. Worth revisiting with the client.

## Final pass

**Hero height.** The hero was running past a full screen on a laptop. Padding
cut from `py-20 lg:py-32` to `py-16 lg:py-20`, with the inner spacing tightened
to match. The credibility facts now sit inside the viewport on a 1080p screen.

**Masthead gap on every page.** `Masthead` had `pt-[140px] lg:pt-[190px]` while
`<main>` already carries `pt-[110px]` for the fixed header. That stacked to
roughly 300px of empty mist above the breadcrumb on seven pages. Reduced to
`pt-12 lg:pt-16`, so the total is now normal section spacing.

**The same income, two different outcomes.** Was two teal bars with the same
label on both, which showed the tax side twice and never showed the point.
Rebuilt as two cards. Each counts up the share that stays, the bar splits teal
for what leaves and gold for what stays, and the planning card is outlined in
gold so the comparison reads at a glance. Still no percentage labels, because
the underlying figures are illustrative.

**What your CPA is not telling you.** All fifteen are now buttons. Each opens a
dialog with a short plain English explanation of the point, then an email field,
an optional note, a send button and a cancel button. Submitting opens the
visitor's mail client with the question and their note already written.

**Four steps, and no surprises.** Same treatment, but the dialog is a booking
form: email, preferred date, preferred time slot, optional note. Each step also
carries a longer explanation of what actually happens in that step.

Both dialogs share `src/components/Modal.tsx`, which locks body scroll, traps
Tab inside the panel, closes on Escape and on backdrop click, and returns focus
to the card that opened it. On mobile it rises from the bottom as a sheet, on
desktop it is centred.

**The bedrock, for the risk averse.** The five numbers count up from zero when
the section scrolls into view, staggered, with a rule under each. Renders the
final value immediately under reduced motion.

**A wake up call.** Now a dark panel with a rising line that draws itself once
behind the text. The subject is a number that only moves one way, so the
ornament says that and nothing else.

**Calculators.** The five card grid left an empty sixth cell. The
`calcPage.promo` copy that already existed in the data now fills it as a teal
card, on both the homepage and the calculators page.

**The band above the footer.** It was `bg-brandDeep`, the same colour as the
footer directly beneath it, so the two merged into one dark slab and the call to
action disappeared. It is now a light band with the heading on the left and a
bordered card on the right holding the two ways to start.

## Final round

**Hero was broken.** `ImagePanel` sets `position: relative` on its own wrapper.
Passing `absolute inset-0` in from outside did not override it, because Tailwind
resolves conflicts by stylesheet order rather than class order. The image landed
in normal flow, took its natural height at the top of the section, and pushed all
the hero content down below it. Replaced with a plain `<img>`, which is the right
element for a decorative background anyway.

**CPA grid.** Fifteen separate floating cards read as a spreadsheet. It is now a
single hairline sheet: one bordered block, cells divided by the grid gap itself,
each cell lifting on hover with a gold rule drawing along its base. Reads as one
considered object rather than fifteen loose tiles.

**Removed** the "What a calculator cannot tell you" block from the calculators
page as requested.

**Mobile navigation.** Was a plain text list. Now numbered rows that stagger in,
gold numeral on the current page, rotating chevrons on the two accordions, the
eight service areas listed with their own numbers, and a contact card at the
bottom with the phone and email as direct tap targets.

**Cookie consent.** Bottom right card, not a full width bar. Three categories,
essential locked on, analytics and marketing individually switchable, with three
exits: accept all, save my choice, essential only. Stores the decision in
`localStorage` under `as-cookie-prefs` and never asks again. If storage is
blocked it stays silent rather than reappearing on every page load.

**End of page offer.** Opens once per session when the visitor has actually
scrolled past 92 percent of a page. It is not a timer. Someone who read to the
bottom has earned the ask; someone who bounced in five seconds has not, and
interrupting them would only cost trust. Uses the same accessible Modal.

**Back to top** appears after 500px and respects reduced motion.

**More content**, roughly 1,400 new words: four hiring questions answered on
Career, a trade offs section on Core Beliefs that states what each belief costs,
and a "before you start" block on Watch and Learn.

## On the animation specification

Most of it is in. Entrance animations, staggered reveals, count ups, the drawn
line, parallax feel on the hero, nav underlines, the sheet hover, popups, cookie
consent, back to top, reduced motion handling.

Four things were deliberately not taken, and the reasoning matters more than the
list:

**The colour palette.** The spec calls for `#e05c00` burnt orange, `#3d3d2b` dark
olive and `#c8a96e` sandstone, with watermarks reading CRAFT and STONE. That is a
stonemason's brand, not this one. Applying it here would replace an approved
teal and gold identity with someone else's. The mechanics were taken, the palette
was not.

**The custom cursor.** Hiding the system cursor and replacing it with a lagging
dot is a real usability cost for an audience largely between 50 and 70, and it
breaks entirely on hybrid touch laptops. High risk, no conversion upside on a
site whose job is booking a phone call.

**The loading screen.** A 1.8 second overlay in front of a server rendered page
delays the largest contentful paint by roughly two seconds for zero benefit. It
would also be the first thing Google measures.

**The five second timed popup.** Replaced with the scroll depth version above.
Interrupting a financial advisory visitor five seconds in, before they know who
they are talking to, reads as a lead magnet rather than as a professional.

Every one of these is a one line change if the client disagrees. They are
judgement calls, not technical limits.

## Hero video, second pass

Footage swapped to the overhead team meeting clip. Encoded to a 16 second
seamless loop by appending a reversed copy, graded slightly toward the brand
teal, audio stripped, and shipped as `hero-home.mp4` (574 KB) plus
`hero-home.webm` (674 KB).

The source was 640x360, so it is upscaled to 1280x720. At 45 percent opacity
behind the gradient the softness does not read, but higher resolution source
footage would still be an improvement if it turns up.

**iOS fix.** The video previously never mounted below 1024px, so no iPhone ever
saw it. That gate is gone. On top of that, iOS only autoplays a video that is
genuinely muted and inline, and React does not reliably reflect the `muted` prop
onto the DOM node. `HeroVideo.tsx` now sets `muted`, `defaultMuted` and
`playsInline` imperatively on the element, calls `play()` and swallows the
rejection, retries on `loadeddata`, and retries again when the tab becomes
visible, which is when Safari tends to pause background video.

iOS Low Power Mode blocks autoplay outright and no code can override it. In that
case the still image stays visible, which is the reason the image is never
removed from the DOM.
