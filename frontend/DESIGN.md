# YOGA web: design

**Job of the site:** a visitor types a question about places in Yogyakarta
and gets a short ranked answer they can check on a map. The page has three
parts, all leading to that chat:

1. Hero: an illustration of Merapi, Tugu and the Sumbu Filosofi at dusk, with
   the question box inside it. Asking scrolls to the chat.
2. Chat and map (below).
3. The five regencies: one row each, with its own illustration, the real
   place count from `/api/meta`, and a button that asks YOGA about it.

## Color

| Token | Hex | Role | Why |
| --- | --- | --- | --- |
| kapur | `#f1f3f2` | page | cool lime-wash white; avoids the warm cream every generated site uses |
| nila | `#22357a` | brand, user messages, links | indigo dye, used in Javanese lurik and batik |
| tinta | `#172038` | text | nila darkened, so text and brand belong together |
| andesit | `#5f6676` | secondary text | the grey of candi stone |
| kunyit | `#e2a11b` | answers only | turmeric; the single accent marks "this is your answer", on the map and in the list |
| atlas | `#e6e9f1` | map pane | nila tint that separates the map from the chat without a border |

## Type

- **Young Serif** for the wordmark, place names and the detail title: places
  are the content, so they get the voice.
- **Schibsted Grotesk** for everything else: sturdy at 13 to 16 px on phones.
- Sentence case everywhere. No uppercase labels, no eyebrows.

## Layout

```
desktop (>= 960 px)                     phone
+---------------------+---------------+ +-------------------+
| YOGA  tagline   EN  |               | | YOGA  tagline  EN |
+---------------------+   catalogue   | +-------------------+
| bot text            |   map         | | map band (190 px) |
|            user msg |   (2,559 dots,| +-------------------+
| 1 Place     Rp5.000 |    axis line, | | conversation      |
| 2 Place     Rp0     |    1..6 marks)| |                   |
| [ ask ......... ^ ] |   [sheet]     | | [ ask ....... ^ ] |
+---------------------+---------------+ +-------------------+
```

- Bot text has no bubble; the user's messages do. The two voices differ by
  shape, not by two bubble colors.
- Results are a numbered list because they are ranked, and the numbers match
  the markers on the map.
- The map zooms to the answers and scales its marks with the zoom so they keep
  their size on screen.

## The one memorable thing

The map is the catalogue itself: one dot per place, from real coordinates. The
dashed line is the Sumbu Filosofi (Merapi, Tugu, Kraton, Panggung Krapyak, the
southern sea), the north-south axis the city was laid out on.

## Illustrations

Drawn by hand as SVG in `src/Scenes.jsx`: no image files, no AI images, a few
KB each. Shared pieces (ridge curves, Tugu, candi, joglo roof, pines, Merapi's
plume) keep the six scenes in one style. Each scene has its own sky for a time
of day (Sleman dusk, the city at night, Bantul sunset, Gunungkidul day, Kulon
Progo morning mist). The hero's kunyit appears only on Tugu's finial; inside
the interface, kunyit still means "your answer".

## Motion

- Hero entrance: heading, lead, then the question box, 700 ms, once.
- Hero parallax: layers drift by depth as the hero scrolls away.
- Answer markers land on the map when a reply arrives.

All three follow a page load or the visitor's own action, and all are off
under `prefers-reduced-motion`.

## States

Checking, waking (Render cold start), connected, down, and send failed each
have their own sentence that says what happened and what to do. No fake sample
data when the API is down.
