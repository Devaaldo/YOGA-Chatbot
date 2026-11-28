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

Choreographed via `motion` (`src/motion.js`, `src/InteractiveMotion.jsx`, and `<MotionConfig reducedMotion="user">` in `App.jsx`) paired with a lazy-loaded Three.js WebGL 3D scene (`src/JogjaRelief3D.jsx`), with GPU-only transforms, pointer-type guards (mouse only), off-screen WebGL pausing (`IntersectionObserver`), and zero endless loops:
- **Interactive 3D & WebGL:** Drag-to-orbit procedural 3D Yogyakarta topographic diorama (`Merapi` to `Parangkusumo`) with glowing Sumbu Filosofi 3D curve and travelling light beacon in `AboutSection`, true CSS `preserve-3d` depth cards (`translateZ` foreground text + cursor tilt + radial glare) in `PopularSection`, angled 3D coverflow stage perspective in `Regions`, 3D `rotateY` card-thumb turns in `HighlightsSection`, and 3D `rotateX` perspective unfold on the oversized `Footer` wordmark.
- **Scroll-linked:** `TopNav` reading progress hairline + glide scroll-spy `layoutId` active indicator, continuous scroll parallax across `Hero`, `AboutSection`, `HighlightsSection`, `SearchSection`, and `Footer` wordmark, plus a scroll-scrubbed `Sumbu Filosofi` progress track inside the 3D relief card.
- **Interactive pointer & gesture physics:** `Magnetic` spring cursor pull on primary CTAs and the floating chat launcher, `SpotlightSurface` cursor radial sheen across dark `Regions` and `Footer` bands, floating `HoverPreview` regency artwork trailing mouse hover in `Footer`, and horizontal drag/swipe (`drag="x"`) across `Regions` and `HighlightsSection`.
- **Section & UI transitions:** Staggered Hero word mask entrance, directional `AnimatePresence` carousel slides + `layoutId` tab indicator in `Regions`, spring `ChatWidget` dock, staggered `ResultList` rows, shared `layoutId` mobile tab underline in `ChatPage`, spring `PlaceSheet`, one-shot footer `CountUp`, and CSS `pinPop` map markers.
