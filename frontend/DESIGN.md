# YOGA web: design

**Job of the site:** combine an editorial Yogyakarta showcase (ZUBOX 5-section atmospheric rhythm + Pomaii quick-search & destination strip) with live access to **YOGA Chatbot** through **both** a floating bottom-right widget and an interactive `#/chat` cartographic workspace.

## Page Flow & Mood Shifts

1. **Hero (`#hero`):** Full-viewport twilight Sumbu Filosofi panorama (`hero-jogja.webp`) with scroll parallax, centered `Plus Jakarta Sans` light display headline, split lead + CTA, and a floating white horizontal pill search bar submitting directly into `#/chat`.
2. **Popular Destinations & Categories (`#populer`):** Crisp light `#F7F9FC` section rendering 4 diverse top-reviewed DIY places from `/api/places?limit=160&sort=rating` in `3:4` portrait cards (clicking a card opens `#/chat` with `PlaceSheet` and the map focused there) plus 6 real category quick-filter chips opening the floating chat widget.
3. **About / Philosophical Axis (`#about`):** Atmospheric misty Menoreh backdrop (`kulon-progo.webp`), asymmetric 2-column split linking directly to the 2,559-point map.
4. **Five Regencies (`#kabupaten`):** Deep forest matte (`#121A0E`) 3-slot interactive strip (`01` Sleman through `05` Kulon Progo). Active card expands in ocean teal (`#0B5872`) with circular vignette, real `/api/meta` count, and ask action.
5. **Destination Highlights (`#sorotan`):** Sunlit coastal backdrop (`gunungkidul.webp`) with floating white editorial card and overlapping square thumbnail across all five DIY regencies.
6. **Trip Builder Search & Editorial Slate Footer (`#search`, `<footer>`):** High-key `#F7F9FC` section anchored by `search-jogja.webp` on the right and a 4-row query builder on the left, transitioning into a 4-zone dark-slate (`#131b26`) editorial footer (`src/Footer.jsx`): split destination CTA + 2x2 real catalogue metrics grid (`2.559` places, `5` regencies, `12` NLU intents, `2` languages), 4-column interactive sitemap with live Yogyakarta WIB clock and backend health indicator, oversized architectural `Yogyakarta` serif wordmark, and attributed utility bar clear of the bottom-right launcher.

## Dual Chatbot Surfaces (Shared State)

- **Floating Bottom-Right Widget (`src/ChatWidget.jsx`):** Always reachable on the landing page with live server indicator, ranked `kunyit` results, inline place details, and one-click jump to `Peta & Layar Penuh`.
- **Dedicated Map + Chat Workspace (`src/ChatPage.jsx`, `#/chat`):**
  - Dark `#1B2432` top bar with `<- Beranda`, live server badge, `Obrolan baru`, and language switch.
  - Pale-ice `#F7F9FC` conversation pane with an editorial welcome card (4 prompt cards + 5 regency pills) and elevated white ranked result cards with regency artwork thumbnails.
  - **Interactive Leaflet Map (`src/DiyMap.jsx`):** OpenStreetMap standard tiles (muted cool tone), 2,559-point Canvas layer, dashed Sumbu Filosofi polyline (`Merapi -> Tugu -> Kraton -> Panggung Krapyak -> Parangkusumo`), numbered `--kunyit` `1..6` markers with smooth camera framing, top floating status pill + reset button, and an editorial `PlaceSheet` card with a painterly artwork banner.
  - On mobile (`< 960px`), an `Obrolan | Peta` switcher switches cleanly between full-height conversation and full-height interactive Leaflet map.

## Color & Typography

| Token | Hex | Role |
| --- | --- | --- |
| kapur | `#f1f3f2` | chat widget surface |
| ice | `#f7f9fc` | popular, search, chatpage & footer ground |
| forest-dark | `#121a0e` | regency showcase background |
| teal-active | `#0b5872` | elevated active regency card |
| navy-cta | `#1b2432` | search submits, chatpage header & chat launcher |
| nila | `#22357a` | brand, user bubbles, map dots & links |
| tinta | `#172038` | primary dark text |
| andesit | `#5f6676` | secondary text |
| kunyit | `#e2a11b` | strictly reserved for ranked answers and map markers |
| atlas | `#e6e9f1` | map fallback surface |

- **Plus Jakarta Sans** (`300;400;500;600;700`) for display headlines, navigation, and editorial copy.
- **Young Serif** for destination card names, ranked list titles, and `PlaceSheet` headers.
- Sentence case everywhere. No uppercase eyebrows, no emojis, no fake metrics or testimonials.

## Illustrations

Seven custom painterly digital landscape illustrations stored as optimized WebP assets in `public/art/` (< 105 KB each):
`hero-jogja.webp` (1920x1072), `sleman.webp`, `kota-yogyakarta.webp`, `bantul.webp`, `gunungkidul.webp`, `kulon-progo.webp`, and `search-jogja.webp` (all 1200x670).

## Motion

Choreographed via `motion` (`src/motion.js`, `src/InteractiveMotion.jsx`, and `<MotionConfig reducedMotion="user">` in `App.jsx`) paired with a lazy-loaded Three.js WebGL 3D scene (`src/JogjaRelief3D.jsx`), with GPU-only transforms, pointer-type guards (mouse only), off-screen WebGL pausing (`IntersectionObserver`), and zero unprompted endless loops:
- **Interactive 3D & WebGL:** Drag-to-orbit + scroll-driven matte cartographic 3D Yogyakarta topographic diorama (`Merapi` to `Parangkusumo`) with warm volcanic-forest vertex colors and an ivory Sumbu Filosofi 3D line in `AboutSection`, true CSS `preserve-3d` depth cards (`translateZ` foreground text + cursor tilt + subtle glare) in `PopularSection`, angled 3D coverflow stage perspective in `Regions`, 3D `rotateY` card-thumb turns in `HighlightsSection`, and 3D `rotateX` perspective unfold on the oversized matte `Footer` wordmark.
- **Chatbot Typing & Reveal:** Adaptive `360 ms` minimum response beat (`0 ms` added if API latency >= `360 ms`), transient 3-dot typing wave while pending, fast word-by-word reply reveal (`~18 ms/word`, max `380 ms`), and staggered destination cards (`ResultList`). Skipped automatically under `prefers-reduced-motion`.
- **Scroll-linked & Gestures:** `TopNav` reading progress hairline + glide scroll-spy `layoutId`, scroll parallax across `Hero`, `AboutSection`, `HighlightsSection`, `SearchSection`, and `Footer`, scroll-scrubbed `Sumbu Filosofi` progress bar inside the relief card, `Magnetic` spring CTAs (arrows reserved for carousel directions, back-to-top, and `Buka Peta & Chat` primary CTA), floating `HoverPreview` regency artwork in `Footer`, horizontal `drag="x"` in `Regions` and `HighlightsSection`, spring `ChatWidget` dock & `PlaceSheet`, `layoutId` mobile tabs, footer `CountUp`, and CSS `pinPop` map markers.
