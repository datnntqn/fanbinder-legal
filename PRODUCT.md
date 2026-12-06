# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS on GitHub Pages, no build step. Four pages: `index.html` (homepage / Marketing URL), `privacy.html`, `support.html`, `terms.html` (the URLs filled into App Store Connect). Every page carries zh-Hant and English; `assets/site.js` picks the language and wires the App Store link.

## Users

Two audiences, weighted equally (confirmed 2026-12-05):
1. K-pop / J-pop / anime fans in Taiwan, mostly women ~15–30, who open a link from Threads, Instagram or Dcard on their iPhone and decide whether to download 推冊.
2. People who need the documents: Apple App Review, and existing users looking for help (sync, new phone, restore purchase, cancel monthly), privacy or terms.

## Product Purpose

The site sells and supports the iOS app 推冊: a personal, offline 追星 notebook for photocards (小卡), goods (周邊), event dates and fan spending. Success: a fan understands in seconds what the app is and taps Download; a reviewer or user finds the policy or answer they came for without hunting.

Product truth lives in the app repo: `../fanbinder/PRODUCT.md` (capabilities, pricing, free tier) and `../fanbinder/DESIGN.md` (the app's visual language). Keep this site in step with them.

## Positioning

- Fully offline, no ads, no tracking, no account; data on the phone and the user's own iCloud.
- Lifetime US$39.99 shown first, yearly US$19.99 and monthly US$3.99; the free tier never shrinks (1 bias, 40 owned/trade cards, wishlist unlimited, 20 goods).
- Native Traditional Chinese with Taiwan fandom vocabulary.
- Physical card → digital card capture with toploader decoration and holographic tilt.

## Operating Context

Fans read on iPhone, often mid-scroll from social media. Fan rituals the site can show: unboxing, sleeving cards in toploaders, binders, ticket lotteries (抽選 → 當落 → 匯款), 換卡 trade flyers, fanclub fees, 推し貯金. App not yet live: download buttons show "Coming soon" until `APP_STORE_URL` is set.

## Capabilities and Constraints

- Mobile first; iPhone is the main reader. Dark mode follows the system.
- No real idol photos or trademarked group names anywhere on the site; demonstration content is synthetic and labeled 示範 / SAMPLE.
- App screenshots may be used when they show synthetic data only (approved 2026-12-05). The owner's simulator holds personal data with real idol photos: never capture from it; use a clean simulator with sample data.
- Contact: one email address; one developer in Vietnam answers.

## Brand Commitments

- Name 推冊. The app's direction 應援手幅 · Slogan & Ticket (idol = slogan banner in 推し色, events = ticket stubs) is the spirit the site keeps; details such as ground colour, typefaces and secondary colours may change for the web when there is a good reason (decided 2026-12-05).

## Evidence on Hand

App icon (`assets/icon-512.png`). No testimonials, ratings, press or user counts: never invent them. Prices and free-tier limits are real (see Positioning).

## Product Principles

1. The collection is the hero: show cards and fan objects, not feature lists.
2. Honest by default: real prices, real limits, no fake social proof.
3. Fan vocabulary, not app vocabulary.
4. Documents are for reading: help and policy pages favour clarity over decoration.

## Accessibility & Inclusion

WCAG AA contrast in light and dark; Reduce Motion gives a static card instead of the holo tilt; tap targets ≥ 44 px; both languages readable without JS.
