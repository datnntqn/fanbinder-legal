---
name: 推冊 (Fanbinder) website
description: The fan's binder, opened on the web. Violet cover, clear PVC sheets, cards in pockets, loose-leaf documents.
colors:
  cover-violet: "#6B5CFF"
  cover-violet-night: "#231E52"
  pvc-sheet: "rgba(255,255,255,.18)"
  pvc-rim: "rgba(255,255,255,.6)"
  paper: "#FFFFFF"
  ink: "#1C1A2E"
  text2: "#4A4760"
  text3: "#6B6880"
  stock: "#ECE8F7"
  link-violet: "#4F3FD9"
  ticket-yellow: "#FFD23F"
  sticky-note: "#FFF3B8"
  stamp-red: "#C62828"
  oshi-pink: "#FF5C8A"
  oshi-mint: "#2EC4B6"
  oshi-orange: "#FFB02E"
  oshi-red: "#E5484D"
  tab-pink: "#FF8FB0"
  tab-mint: "#8FE3D8"
  tab-apricot: "#FFC46B"
  tab-lilac: "#C9C1FF"
typography:
  display:
    fontFamily: "Archivo, Huninn, PingFang TC, system-ui, sans-serif"
    fontSize: "clamp(46px, 13vw, 96px)"
    fontWeight: 900
    lineHeight: 0.92
    fontVariation: "'wdth' 66"
  display-zh:
    fontFamily: "Huninn, PingFang TC, sans-serif"
    fontSize: "clamp(40px, 11vw, 80px)"
    fontWeight: 400
    lineHeight: 1.05
  headline:
    fontFamily: "Archivo, Huninn, PingFang TC, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 900
    lineHeight: 1
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    lineHeight: 1
  print-line:
    fontFamily: "Archivo, Huninn, PingFang TC, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.1em"
  price:
    fontFamily: "Archivo, Huninn, PingFang TC, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 900
    lineHeight: 1
    fontVariation: "'wdth' 70"
rounded:
  label: "3px"
  note: "4px"
  card: "6px"
  pocket: "8px"
  doc: "10px"
  key: "12px"
  plan: "14px"
  sheet: "18px"
  pill: "22px"
spacing:
  pocket-pad: "7px"
  pocket-gap: "10px"
  gutter: "14px"
  sheet-gap: "22px"
  binder-max: "960px"
  doc-max: "800px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.key}"
    padding: "10px 18px"
    height: "48px"
  button-get:
    backgroundColor: "{colors.ticket-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "8px 15px"
    height: "44px"
  button-lang:
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 13px"
    height: "44px"
  sheet:
    backgroundColor: "{colors.pvc-sheet}"
    rounded: "{rounded.sheet}"
    padding: "16px 16px 16px 50px"
  pocket:
    rounded: "{rounded.pocket}"
    padding: "{spacing.pocket-pad}"
  banner:
    backgroundColor: "{colors.oshi-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pocket}"
    padding: "22px 18px 34px"
  download-ticket:
    backgroundColor: "{colors.ticket-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "12px 11px 11px"
  paper-label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.label}"
    padding: "6px 8px"
  plan-ticket:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plan}"
    padding: "16px 18px"
  plan-ticket-best-stub:
    backgroundColor: "{colors.ticket-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    width: "112px"
  sticky-note:
    backgroundColor: "{colors.sticky-note}"
    textColor: "{colors.ink}"
    rounded: "{rounded.note}"
    padding: "12px 14px"
  doc-page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.doc}"
    padding: "44px 56px 56px 76px"
    width: "{spacing.doc-max}"
  index-tab:
    textColor: "{colors.ink}"
    rounded: "8px 8px 0 0"
    padding: "9px 12px"
  ink-pot:
    rounded: "50%"
    size: "44px"
---

# Design System: 推冊 (Fanbinder) website

## Overview

**Creative North Star: "The Fan's Binder"**

The website is the binder the fan already keeps. The page ground is its violet cover; content sits on clear PVC sheets punched along the left edge; the slogan banner fills the long top pocket and the app's features are objects filed in 55:85 card pockets. Documents (privacy, support, terms) are white loose-leaf pages punched for the same rings, with coloured index tabs. Everything a visitor touches is a thing a fan handles: a ticket, a paper label, a sticky note, an ink pot.

This is the web sibling of the app's system (`/Users/datnnt/App/fanbinder/DESIGN.md`, "應援手幅 · Slogan & Ticket"). It keeps the app's slogan banner, yellow ticket, ink pots, ink key with a bottom edge, and the Archivo + Huninn pairing. The one deliberate change is the ground: the app sits on cream paper, the site sits on the violet cover, because on the web the binder is seen closed-then-opened. Density is low and the voice is bilingual (zh-Hant first, English toggle), mobile first for iPhone readers arriving from social links.

**Key Characteristics:**
- Violet cover ground, translucent PVC sheets, white paper for anything that must be read at length.
- 推し色 is a live variable: the banner, sample card, card backs and pocket fronts all follow the chosen ink pot.
- Objects instead of feature cards: binder grid, toploader, ticket stub, receipt, trade flyer, widget.
- Paper labels and notes sit slightly off-angle; sheets and pockets sit square.
- No cream ground, no emoji, no invented ratings.

## Colors

A saturated violet cover holding white paper, one changeable bias colour and one fixed yellow.

### Primary
- **Cover Violet** (cover-violet): the page ground, header and footer on every page, the theme-color, and the colour seen through punched holes. Deepens to **Cover Violet Night** (cover-violet-night) in dark mode. White text on it is limited to header, footer and short hints (about 4.6:1).
- **推し色 / Bias Colour** (oshi-pink default; oshi-mint, oshi-orange, oshi-red and ink as the other pots): one CSS variable (`--oshi`) driving the banner, sample card, card backs, pocket fronts (16% tint over paper) and the card's tinted shadow. Text on it is ink or #FFF7EC, picked by luminance (> 0.6 gets ink), matching the app's `Color.on(hex)`.

### Secondary
- **Ticket Yellow** (ticket-yellow): the download ticket, the header Get key, the best-value price stub, era chips, ×n pills, text selection and the focus ring. It always means "take this" or "this one".

### Tertiary
- **Stamp Red** (stamp-red): rubber stamps (不收集, 出). Never body text.
- **Index Tabs** (tab-pink, ticket-yellow, tab-mint, tab-apricot, tab-lilac): document section tabs, cycling in that order.

### Neutral
- **Paper** (paper): loose-leaf documents, labels, plan tickets, the privacy promise list. #2A2740 in dark mode.
- **Ink** (ink): text on paper, on yellow and on light bias colours; the primary key. #FFF7EC as paper text in dark mode.
- **Text 2 / Text 3** (text2, text3): body copy on paper / dates and meta.
- **Stock** (stock): duller card stock for the non-best price stub and filler pockets.
- **Sticky Note** (sticky-note): summaries and the free-tier note.
- **Link Violet** (link-violet): links on paper; #B4ABFF in dark mode.
- **PVC Sheet / Rim** (pvc-sheet, pvc-rim): the clear sheet fill and its 1.5px inset rim (pockets use 30% white).

### Named Rules
**The One Bias Rule.** Only one 推し色 is live at a time and every bias-coloured surface reads the same variable. Never hard-code a second bias colour into a component.

**The Yellow Means Take Rule.** Ticket yellow marks the download, the recommended plan and focus. It is not a decorative accent.

## Typography

**Display Font:** Archivo variable, width 62–80, weight 800–900 (Google Fonts)
**Chinese Display Font:** 粉圓 Huninn 400 (with PingFang TC)
**Body Font:** system stack (-apple-system, PingFang TC, Noto Sans TC)

**Character:** Condensed, heavy, uppercase Archivo is the printed goods voice (banners, ticket lines, prices); round Huninn carries the same lines in Chinese with a friendlier hand. Body stays system so long legal text reads natively on iPhone.

### Hierarchy
- **Display** (Archivo 900, width 66, clamp(46px, 13vw, 96px), 0.92, uppercase): the slogan in the banner. Chinese at clamp(40px, 11vw, 80px) in Huninn 400, never uppercased. Document titles use clamp(44px, 11vw, 72px).
- **Headline** (Archivo 900, width 72, 30px, uppercase): document section heads; Chinese heads switch to Huninn 400. Paper inserts on the home sheet use clamp(30px, 7vw, 46px).
- **Title** (system 700, 17px, 1.35): plan names, promise items.
- **Body** (system 400, 16px, 1.6; 15px for secondary paragraphs on paper): notes run to 72ch.
- **Label** (system 800, 13px): paper labels, flags, hints.
- **Print line** (Archivo 900, 11px, 0.08–0.1em tracking, uppercase): ticket and era lines printed on objects.
- **Price** (Archivo 900, width 70, 32px): numbers on ticket stubs.

### Named Rules
**The Two Hands Rule.** Every display line exists twice: Archivo uppercase for English, Huninn upright for Chinese. Never uppercase or condense the Chinese.

## Layout

One centred binder column (max 960px) on the cover, with safe-area-aware gutters (min 14px) and 22px between sheets. Inside the first sheet: the banner pocket spans the full width, then a pocket grid at a 55:85 ratio, 10px gaps, 2 across on phones and 3 from 720px (a real 9-pocket page; the 9th pocket holds the free-tier note, full width on phones). From 720px a sheet gains a 50px left margin with a column of punched holes. Documents are a single loose-leaf page (max 800px) with 44px of left margin for its holes on phones and 76px from 860px. The header is sticky from 860px; below that the nav wraps to its own scrollable row. Index tabs run horizontally under the title on phones and stick to the right edge as a vertical stack from 1220px.

## Elevation & Depth

Depth is physical layering, not UI elevation: clear plastic over the cover, paper over plastic, objects in pockets. Sheets and pockets use inset rims for the plastic edge; paper sitting on them casts a soft, downward-biased shadow tinted toward the cover.

### Shadow Vocabulary
- **Sheet drop** (`box-shadow: inset 0 0 0 1.5px var(--rim), 0 22px 40px -26px rgba(20,8,90,.6)`): PVC sheets and document pages.
- **Pocket rim** (`box-shadow: inset 0 0 0 1.5px var(--rim)`): pockets and the banner (55% white rim).
- **Paper lift** (`box-shadow: 0 8px 16px -10px rgba(0,0,0,.35)`): inserts, notes, promise list.
- **Label stick** (`box-shadow: 0 2px 4px rgba(0,0,0,.18)`): paper labels.
- **Ticket drop** (`filter: drop-shadow(0 8px 14px rgba(28,26,46,.18))`): plan tickets, so the notched shape casts one shadow.
- **Bias glow** (`0 20px 30px -16px color-mix(in srgb, var(--oshi) 70%, #000)`): the sample card only.
- **Key lift** (`box-shadow: 0 6px 12px -6px rgba(0,0,0,.55)`): the ink key and the header ticket; pressing moves the key down 2px and tightens the shadow. No zero-blur edges.

### Named Rules
**The Plastic Then Paper Rule.** Clear things get inset rims; paper gets a drop shadow. Never put a drop shadow on a sheet's rim or an inset rim on paper.

## Shapes

Small, object-true radii: 3px labels, 4px notes and inserts, 6px cards and tickets, 8px pockets and banner, 10px document pages, 12px keys, 14px plan tickets, 18px sheets, pill for the language toggle, circles for ink pots and stamps. Tickets are split by a 2px dashed perforation (ink at 50–55%). Punched holes are radial gradients showing the cover through the page. Paper labels sit at -3deg, inserts at -1deg, notes at about 0.3deg, stamps at -8 to -12deg; sheets, pockets and keys are never rotated.

## Components

### Buttons
- **Ink key (primary):** ink on white text, 12px radius, min 48px tall, system 800 16px, with the key lift. Press moves it down 2px. Disabled ("Coming soon") is text2-coloured and flat. The header ticket, when disabled, turns into a white-outlined transparent pill reading "Coming soon / 即將上架".
- **Get key:** the same key in ticket yellow with ink text and a 45% black edge; stays yellow when disabled.
- **Language toggle:** 1.5px white outline pill, 44px tall, on the cover.
- **Focus:** 3px ticket-yellow outline, 3px offset, everywhere.

### Sheet and Pocket (signature)
The PVC sheet holds pockets; a feature pocket shows the object on a 16% bias-tinted front with a paper label, and flips (0.55s, cubic-bezier(.16,1,.3,1)) to a halftone card back in the bias colour with an Archivo/Huninn title and a white paper note. The whole pocket is one toggle button with `aria-pressed`. Under Reduce Motion the flip becomes a 0.2s cross-fade.

### Sample Card in Toploader
A bias-colour card with halftone dots, a "SAMPLE" stamp, condensed name, yellow era chip and a colour-dodge holo layer that follows the pointer (up to 12deg tilt). No tilt under Reduce Motion.

### Download Ticket
Yellow pocket-sized ticket: print line, big Archivo/Huninn "Get 推冊", meta line, barcode, then a dashed perforation and the ink key. The only download object in the first viewport besides the header Get key.

### Plan Tickets
White main part with name and line, dashed perforation, price stub on stock; the best plan's stub is ticket yellow (no flag: position and yellow carry it). Both tickets are filed in one long pocket; two across from 720px.

### Ink Pots
44px circles in each bias colour with a blurred inner bottom shade and a top-left highlight; the pressed pot lifts 3px inside a white then ink ring. Changing pots recolours every bias surface over 0.5s.

### Documents
Loose-leaf page with punched holes, sticky-note summary with a round red stamp, index tabs generated per section, and `details` accordions ruled with 1.5px ink lines.

### Navigation
Header on the cover: logo (Huninn 24px with app icon), white bold links (current page underlined 2px at 6px offset), language pill, Get key. Footer on the cover with legal links and contact.

## Do's and Don'ts

### Do:
- **Do** keep the violet cover as the page ground and put long reading on white paper.
- **Do** drive every bias-coloured surface from the single `--oshi` variable and pick text on it by luminance.
- **Do** show a feature as the object it makes (a binder grid, a receipt, a ticket stub), filed in a 55:85 pocket.
- **Do** set every display line in both Archivo (English, uppercase) and Huninn (Chinese).
- **Do** give every flip, tilt and recolour a Reduce Motion fallback.

### Don't:
- **Don't** use a cream or off-white page ground; that is the app's ground, not the site's.
- **Don't** use emoji or invented ratings and testimonials.
- **Don't** use ticket yellow as decoration; it marks the download, the recommended plan and focus.
- **Don't** rotate sheets, pockets or keys; only stuck-on paper (labels, inserts, notes, stamps) sits off-angle.
- **Don't** replace the pocket grid with equal feature cards or a split hero.
