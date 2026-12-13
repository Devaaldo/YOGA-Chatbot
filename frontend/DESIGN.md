# YOGA web: design

**Job of the site:** an editorial Yogyakarta showcase with live access to **YOGA Chatbot** through a floating bottom-right widget and the `#/chat` map workspace.

**Direction: "Jawa modern" (A) with the chat patterns of "chat-first minimal" (B).** Warm and light, showcase first. Dial: ENERGY 2 / RHYTHM 3 / MOTION 2.

## Page flow

1. **Hero (`#hero`):** copy left (eyebrow, `Jelajahi` / italic `Jogja`, lead), a large ask box (free text, plus region / type / budget pickers that feed `buildTripQuery`), and `Mulai bertanya`. Right: the hero painting inside a 3D *gapura* (arched gate) with two receding rings, turned a few degrees by the pointer.
2. **Popular (`#populer`):** a kawung band opens the section. 3D coverflow of the 4 most-reviewed places; the front card (or `Lihat di peta`) opens the place on the map, side cards come to the front. Category chips below.
3. **Sumbu Filosofi (`#about`):** copy left, the Three.js relief right in a krem card, recoloured to terraced earth tones with an indigo axis and kunyit pins. Drag to orbit, scroll-scrubbed axis bar.
4. **Five regencies (`#kabupaten`):** the one dark section (sogan-dark). Tabs `01..05`, an arched painting with a 3D turn, about text, real count from `/api/meta`, ask button.
5. **Highlights (`#sorotan`):** a stacked 3D card deck (current painting in front, next two behind), story copy, tabs and prev/next.
6. **Trip builder (`#search`):** a ticket with a perforated stub; the stub previews the exact question `buildTripQuery` will send.
7. **Footer:** kawung band, CTA, catalogue stats, sitemap, WIB clock, server status, italic `Yogyakarta` wordmark.

## Chat surfaces

- **Widget:** sogan header with the kawung mark, ranked results as one bordered list (rank 1 in kunyit, selected in nila), inline detail.
- **`#/chat`:** sogan top bar, gading conversation pane, Leaflet map with sepia-warmed tiles, rounded-square kunyit pins (selected: nila), place sheet with an arched banner. Below 960px, a segmented `Obrolan | Peta` switch.

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| gading | `#faf4e8` | page ground |
| kertas | `#fffdf7` | raised surfaces |
| krem | `#f1e4cc` | relief card, footer, secondary surface |
| sogan | `#5a3214` | primary: brand, headings, main buttons |
| sogan-dark | `#3b2210` | the regencies section |
| tinta | `#2a1a0c` | text |
| tanah | `#6e5a48` | secondary text (5.9:1 on gading) |
| nila | `#26336e` | italic accents, user bubbles, map axis, selected state |
| kunyit | `#d9961a` | the "ask YOGA" action colour and rank 1 |
| galat | `#8e2a1c` | errors only |

Why: sogan, nila and kunyit are the classic batik dye family of Yogyakarta, so the palette belongs to the place rather than to a template.

## Type

- **Fraunces** (display, 400 to 700, italic for place emphasis): a soft, high-contrast serif that reads like hand-set print.
- **Manrope** (UI and body, 400 to 800): open apertures that stay legible at 13px in Indonesian text.

## Identity motif

The kawung (four-petal batik) pattern: the brand mark (`KawungMark` in `src/Scenes.jsx`, a proposed mark until a real logo exists) and the bands above Popular and the footer. Arches (gapura) frame every painting.

## Illustrations

Seven painterly WebP landscapes in `public/art/`, unchanged.

## Motion

`motion` with `<MotionConfig reducedMotion="user">`: hero word reveal, pointer-turned gapura, coverflow and deck transitions, drag to swipe (regions, highlights, coverflow), relief orbit, footer wordmark rotateX, adaptive chat typing reveal. Everything is skipped under `prefers-reduced-motion`. No endless loops apart from the typing dots while a reply is pending.
