## 2 Jan 2027 — front screen like Ned Kelly

- PlayStation-style front screen (realistic title picture, Start Play / Options / Settings / How to Play) with separate pages, full-screen phone layout, left rail removed so nothing is cut off or overlapped, and richer graphics detail (light, depth, sheen). Stripe unchanged.

- 1 Jan 2027 (meta description snippet standard): the search-engine snippet description was trimmed to 160 characters or under (from the package's own shorter summary wording where it had one), because search engines truncate around 160 characters or ignore an over-long description and invent their own snippet. The full detail, honest limits, behaviour, Stripe link and prices on the page are unchanged.

- 1 Jan 2027 (404 favicon standard): the page-not-found page now links the package's real icon file, so a mistyped deep link shows the Xgo mark in the browser tab instead of a blank default icon, and its deep-path script repoints that real icon instead of a missing icon.svg. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (copyright year rollover standard): copyright notices now read © 2026–2027 (first published 2026, still updated 2027) instead of a bare © 2026, in the page footer, 404 page, README, LICENSE and support/privacy docs. All Rights Reserved wording, behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (404 deep-path root standard): the not-found page now finds the package's real home folder even when it is served at a deep mistyped address (for example /package/some/wrong/path), by checking each folder above it until it finds this package's own manifest. The home link and the offline shell now point at that real folder instead of resolving under the wrong path and hitting another not-found page. If no folder matches (local preview or offline) it keeps the previous plain relative behaviour. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (apple-touch-icon PNG standard): the iPhone/iPad home-screen icon now points at the package's true 192x192 PNG install icon (icon-192.png) instead of an embedded WebP picture. iOS does not read WebP for apple-touch-icon, so Add to Home Screen previously ignored the declared icon and fell back to a page screenshot; the home-screen icon is now the package artwork on iPhone and iPad too. No price, Stripe link, or honest-limits change.

- 1 Jan 2027 (service-worker cache-write lifetime standard): each page is now cached under its own address, so visiting the 404 page or a companion page can no longer overwrite the cached home page that an installed copy opens offline; offline, the package serves that page's own cached copy first and only falls back to the home page when the page was never cached. Cache writes are also tied to the fetch event (waitUntil) so the browser cannot shut the service worker down before an upgraded copy is stored, without slowing the page down. Cache name, offline shell contents, behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (service-worker update-check standard): the offline service worker now registers with updateViaCache "none", so update checks always ask the server for the latest worker instead of trusting a cached copy, and the package re-checks for an update (at most once every 15 minutes) when an installed copy is brought back to the front — a resumed app no longer sits on an old version for days. The check only fetches the service-worker file; nothing typed is sent or stored, and offline opening is unchanged. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (404 offline-shell standard): the package's not-found page now registers the same offline service worker as the home page, like the newest Xgo Ready planners, so a buyer whose first visit is a mistyped package link still installs the offline shell and the package opens later with no reception. Registration is guarded to http(s) and fails silently where it cannot apply. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (icon precache standard): the install-only PNG icons (192/512/maskable) are no longer precached by the service worker, so a first visit on a phone no longer downloads them for nothing — no page displays them (the home-screen touch icon is embedded). The browser still fetches them from the manifest when installing, the page, cover and manifest stay cached for offline opening, and the cache version bumped so old caches holding the icons are cleared. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (Ned Kelly live link): the Ned Kelly card now opens the live web game (https://xgo-australia.github.io/ned-kelly/) instead of a local workspace file path that only worked inside the build folder, and its description now matches the current game (Outback Town / Beach / Bush-Forest maps, enterable buildings, old-country pub, ute, Outback Ranger police, 1st/3rd person switch) instead of the old robot-enemies build. Google Play A$3 is stated as not live on Play yet with no store link. Other games, honest limits, Stripe link and prices unchanged. Prepared locally/staging only — not yet live until moelzy merges.

- 1 Jan 2027 (content security policy standard): every page in this package now carries a Content-Security-Policy that only allows its own files (plus on-device data/blob previews for photos, downloads and camera), blocks plugins/objects, stops forms posting typed details to another site, and pins the base URL — so injected or compromised markup cannot load third-party scripts or send data elsewhere. Inline single-file code, Stripe checkout links and official-advice links work exactly as before. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (maskable icon standard): this package now carries a dedicated 512x512 maskable install icon (`icon-maskable-512.png`, its own artwork inset inside the Android safe zone on the manifest background colour), so Android adaptive-icon circle/squircle masks do not crop the logo on installed home screens. Prepared locally/staging only — not yet live until moelzy merges. Behaviour, honest limits, Stripe link and prices unchanged.

# Changelog — Xgo Games Hub — v1000.0

- 1 Jan 2027 (offline app shell): this package now carries a small service worker (`sw.js`) caching only its own pages and static files, so after a first visit on the live HTTPS link it still opens with no reception. Navigation stays network-first so updates land when online, and each page falls back to its own saved copy offline; nothing typed into the package is stored, and Stripe/checkout and other cross-origin requests are never cached. Live data and external links still need internet, and offline copies can be out of date. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (aria-live polite status regions (1 Jan 2027)): the small status/result lines that change as you use this package now carry aria-live polite (short status lines also aria-atomic), so screen readers announce results, scores and saved/copied messages instead of changing silently. Large plan/table areas were left out so nothing re-reads on every keystroke. Visible layout and text, behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (install presentation standard): this package's web app manifest now declares a standalone-to-minimal-ui display fallback, single-window launch (reopening focuses the window already open instead of duplicating it), and where its cover picture is large enough, that picture as the install screenshot. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (manifest shortcuts standard): this package now carries long-press app-icon shortcuts in its web app manifest, like the Defence Bot flagship, each jumping straight to a real named section of its own page. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (app identity standard): this package page now names Xgo Australia as its site and itself as the application (og:site_name / application-name), and its install manifest declares left-to-right text direction (dir ltr) alongside en-AU, so shares, installs and home-screen saves identify the app properly instead of falling back to a generic browser label. Behaviour, honest limits, Stripe link and prices unchanged.


- 1 Jan 2027 (install icons standard): this package now carries the standard 192x192 PNG install icon (plus a 512x512 PNG where its artwork is large enough), generated from its own existing square artwork, so Android/Chrome install dialogs and phone home screens show a crisp icon instead of scaling a single large or small image. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (manifest categories standard): this package now carries W3C install categories in its web app manifest, like the Defence Bot flagship, so install dialogs and catalogues group it with apps of its kind instead of leaving it uncategorised. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (webpage-only support chat): removed the Xgo Help support-chat panel from this package page. Customer-support chat lives only on the Xgo webpage (xgo-australia.github.io), as moelzy directed; this package's own help, honest-limits and privacy section stays. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo field focus standard): the question being answered now gets a clear outline while its field is focused, so long phone forms are easier to track. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo typography marker standard): body text now uses proper kerning, optical sizing and antialiased smoothing, and list bullets/numbers carry the catalogue accent. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo native field button standard): the browser search clear cross, number step arrows and date/time picker icon are now clearer, larger tap targets on this package fields instead of small faint defaults. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo autofill field standard): a field filled by the browser or a password manager now keeps this package field colours and font size instead of the browser pale autofill paint, so filled text stays readable. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo code tab-size standard): a tab in code, plan output or a typed note now renders two spaces wide instead of the browser default eight, so indented lines stay readable on a phone instead of scrolling sideways. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo picture drag standard): pictures now behave like app pictures on phone -- a long press no longer pops the save/share callout, dragging no longer starts a ghost image, and pictures do not take a selection highlight, while links, labels and fields stay selectable. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo readable text standard): fine print now keeps a readable 12px floor on phone instead of shrinking inside small footer text, and a long dropdown choice ends with an ellipsis instead of clipping hard. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo safari prefix standard): hyphenation, glass-panel blur, form-control styling and picture masks now carry the -webkit- prefix Safari needs, so they work on iPhone as designed. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo responsive image standard): pictures and video now fit their card, keep their aspect ratio and sit without a baseline gap underneath on phone. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo hyphenation standard): long words in body text now hyphenate properly in narrow phone columns instead of breaking mid-word with no hyphen, matching the Defence Bot page. Behaviour, honest limits, Stripe link and prices unchanged.

- 1 Jan 2027 (xgo invalid field standard): a field filled in wrongly (out-of-range number, bad email, missing required value) now gets a clear red outline once you have interacted with it, so the field to fix is easy to spot. Untouched fields stay unmarked. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo readable navigation label standard): bottom-wheel/rail navigation category labels that were set at 8-9.5px are now a readable 10px (smaller-but-clearer on a phone), with safe wrapping so longer labels wrap inside their button instead of overflowing it. Game HUD labels, brand/version badges and body text unchanged. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo home-screen status bar standard): when this package is added to an iPhone home screen, the status bar is now black to match the dark page instead of the default white bar. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo hidden panel standard): panels marked hidden now stay hidden until opened, even when their layout class sets a display style, matching the rest of the catalogue. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo scroll-padding standard): section links and keyboard focus now land clear of the fixed bottom navigation bar instead of underneath it, matching the rest of the catalogue. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo figure margin standard): pictures and diagrams now use the full card width on a phone instead of the browser default side margins, while any deliberate picture margin still applies. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo media fit standard): pictures, diagrams, videos and embedded frames now never grow wider than their container, so nothing pushes past the phone screen or forces sideways scrolling. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo checkbox radio size standard): checkboxes and radio dots now have a clear 22px size, so they are easy to see and tap on a phone. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo range slider height standard): sliders now have a full 44px drag height, so adjusting a slider on a phone is as easy as tapping any other control. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo link underline standard): link underlines now sit clear of descenders (g, y, p) and skip ink where they would cross letterforms, so underlined links stay easy to read. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo scrollbar-gutter standard): the scrollbar gutter is now reserved up front, so content no longer jumps sideways on desktop when a page grows past one screen. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo print page-break standard): printed plans now keep cards, checklist items, table rows and pictures whole, headings stay with their text, and no single line is stranded at a page edge. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo colour-scheme standard): native controls (date pickers, select menus, check boxes, scrollbars) now match the page's declared colour scheme instead of rendering bright on a dark screen. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo print colour standard): printed plans now keep their badge, highlight and check-box colours instead of the browser dropping them when printing; page backgrounds still print white. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo heading wrap standard): headings now balance their lines instead of leaving one orphan word, and paragraphs and list items avoid a short ragged last line; older browsers simply ignore it. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo tabular numbers standard): digits now keep a steady width, so timers, scores, counts and prices no longer jitter sideways as values change; a deliberate package number style would still win. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo interactive cursor standard): dropdowns, check boxes, sliders, file/colour pickers, summaries and their labels now show a pointer cursor on a computer, like buttons already did, instead of looking non-clickable; a deliberate package cursor style would still win and disabled controls still show not-allowed. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo disabled control standard): disabled buttons and fields now look disabled (dimmed, not-allowed cursor) instead of looking tappable; a deliberate package disabled style would still win. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo control font standard): buttons, fields, selects and text areas now use the page font instead of the browser's default UI font, so controls match the professional page around them; any deliberate control font still wins, and font sizes and weights are unchanged. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo control tap-selection standard): buttons, summary toggles and button-role controls no longer select their label or pop the phone long-press callout on repeated or long taps; links, labels, fields and page text stay selectable for copying. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo placeholder readability standard): hint text inside fields and note boxes now uses the field text colour at reduced opacity, so examples stay readable on phone screens instead of browser-default grey. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo structured-data standard): index.html now embeds honest schema.org JSON-LD (WebApplication name/description/language/author from the page's own title and meta description, no price, offer or rating claimed) so search engines can tell what the app is. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo manifest standard): added manifest.webmanifest and linked it from index.html, so Add to Home Screen on a phone saves this package with its proper name, icon, theme colour and start page instead of a generic browser shortcut. No service worker, so no offline claim. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo field-font standard): text fields (input/select/textarea) now render at least 16px, so iOS Safari no longer auto-zooms the page when a field is tapped on a phone; larger field text is unchanged. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (signing-key ignore standard): `.gitignore` now also ignores Android signing keys (`*.keystore`, `*.jks`, `key.properties`), `local.properties`, built `*.aab`/`*.apk` files, `.gradle/` and Python `__pycache__/`/`*.pyc`, so a signing key or local machine file dropped in this folder can never be committed by accident. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (home-screen icon standard): the realistic cover picture is now also the phone home-screen icon (`apple-touch-icon`), so adding this package to a phone home screen shows its picture instead of a page screenshot. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026: Selected-state accessibility pass: filter chips, tabs, section rail, favourite/selected cards and show/hide toggles now announce their on/off or current state to screen readers (aria-pressed / aria-current / aria-expanded) instead of showing it by colour only. Behaviour, honest demo limits, Stripe link and prices unchanged.

- 31 Dec 2026: README Files list now includes `GOOGLE-PLAY.md` (entry count corrected); GOOGLE-PLAY.md account status updated — developer account created and paid 30 Dec 2026, Google identity verification pending, nothing submitted.

All notable changes to this package are recorded here, newest first. Version numbers are release labels; the features and tests in each release are what matter.

## v1000.0 — 30 December 2026

- Share-card pass (31 Dec 2026): the realistic v4 cover picture now also ships as `hero.jpg` with a complete share-card set (og:image/twitter:image, summary_large_image), so sharing the page shows the picture instead of a blank card. Image is AI-generated, not a photograph. Stripe links and prices unchanged.

- Selected-state pass (31 Dec 2026): the chosen navigation section/filter is now announced to screen readers with `aria-current`/`aria-pressed` and kept in sync when you move, instead of being shown by colour alone. Stripe links and prices unchanged.

- Keyboard-field pass (31 Dec 2026): the Xgo Help command box and search/filter fields now carry autocapitalize/autocorrect/spellcheck off so phones do not rewrite typed /commands or search terms, and date-time fields match the other date/time fields (autocomplete off). Stripe links and prices unchanged.

- Contrast/selection pass (30 Dec 2026): native controls now match the dark design (`color-scheme: dark`, light theme kept where the package really has one), selected text is readable gold, `prefers-contrast: more` underlines links and thickens the focus outline, and file-based pictures hide cleanly instead of showing a broken-image icon if the picture file is missing. Stripe links and prices unchanged.

- Current release of Xgo Games Hub — v1000.0: realistic, professional, phone-first interface with honest demo/starter limits stated in the app and README — no fake claims about live data, real money, real tracking or beating large platforms on catalogue or scale.
- Accessibility and Australian English pass: `lang="en-AU"`, one clear heading order, labelled controls and images, keyboard focus visible, reduced-motion and pinch-zoom respected, numeric keypads on phones.
- Print-friendly stylesheet, support and licence sections in the README, and permission-only project protection (ask first, pull request only, at least one approval, only moelzy merges).
- Stripe subscribe link included where shown in the app; payment is handled by Stripe, and this package never asks for card details, passwords or one-time codes.
- Tested with the package test suite before release; see the README for how to open and use it.
