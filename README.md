# Xgo Games Hub — v1000.0

A single front door for all of Joel's original games. One app, four games, one tap to play.

## Games

| Game | Genre | Version | Levels | Play link (relative) |
|---|---|---|---|---|
| Ned Kelly: Future Killer | Action | v100.0 | Missions + driving, wanted stars | `../../ai-products-for-sale/fps-game-engine/fps-game.html` |
| Coastal Legends | Adventure | v1.0 | 10 missions, in order | `../../ai-products-for-sale/coastal-legends/game.html` |
| Marlin Cay Rescue | Rescue | v1.0.0 | 6 levels | `../../ai-products-for-sale/indie-game-studio/game.html` |
| Outback Dash | Racing | v101.0 | Endless levels, combos up to ×5 | `../xgo-outback-dash/index.html` |

The hub **links** to the game files — it does **not** copy them. If a game file is moved or deleted, its Play link will stop working; update the `href` in the `GAMES` list in `index.html`.

## Features

- Search games by name, description or genre
- Filter by genre: All / Action / Adventure / Racing / Rescue
- Favourite a game (star) — favourites are saved on the device (localStorage) and shown on the Favourites tab
- Game cards show genre, version, levels/missions, controls and a short description
- "Coming soon" section: Xgo Space Salvage, Xgo Island Rally, Xgo Deep Sea Dive (planned, no links yet)
- Bottom nav: Home / Games / Favourites / About
- Phone-first: 375 px layout, safe-area padding, no horizontal scroll, bottom nav
- No external resources, no network calls, no images — coloured initial tiles only

## Honest limits

- All games are original work — no copied characters, logos or code.
- Coins in the games are in-game only: no real money, no store, no gambling, no ads.
- The hub does not host or copy the games; it only links to the local files.

## Testing

`node test.js` — jsdom, see `test.js` for the count. Run with jsdom on the module path, e.g. `NODE_PATH=~/workspace/test-v130/node_modules node test.js`.

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.


## New specifications (28 Dec 2026) — v1000.0

Local upgrade to the Xgo new specifications; not published/pushed in this run. Separate and single-purpose.

- **Version:** v1000.0, shown in the app and page title.
- **Navigation:** left-hand scrolling icon rail; every rail button works (Top, the main sections, and Help/limits).
- **Phone-first:** responsive layout checked for no horizontal overflow at 390px wide; everything stays in line.
- **Honest demo limits:** A launcher/hub only — each game is a separate original package; no accounts, online play or real money.
- **Local / privacy:** Favourites stay in this browser on this device (localStorage); the hub makes no network calls.
- **How to use:** open `index.html` in a browser, use the left icon rail to jump between sections, and read the Help/limits note at the top. Run `node test.js` for the test suite.
- **Guide/promo:** step-by-step guide (`guide.png`) and promo video (`promo.mp4`) are referenced where they exist in the GitHub package; they are not added locally in this run.
- **Licence / permission rules:** All Rights Reserved © Joel Garland / Xgo (see `LICENSE`). Ask first / open an issue before coding, pull request only, at least 1 approval, and moelzy merges.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

