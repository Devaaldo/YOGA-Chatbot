# YOGA web: design

**Job of the site:** combine an editorial Yogyakarta showcase (ZUBOX 5-section atmospheric rhythm + Pomaii quick-search & destination strip) with live access to **YOGA Chatbot** through **both** a floating bottom-right widget and a dedicated full-screen Chat + 2,559-point Map workspace (`#/chat`).

## Page Flow & Mood Shifts

1. **Hero (`#hero`):** Full-viewport twilight Sumbu Filosofi panorama (`hero-jogja.webp`) with scroll parallax, centered `Plus Jakarta Sans` light display headline in the open sky, split lead + CTA, and a floating white horizontal pill search bar at the bottom (`Wilayah`, `Jenis`, `Anggaran`) submitting directly into `#/chat`.
2. **Popular Destinations & Categories (`#populer`):** Crisp light `#F7F9FC` section rendering 4 diverse top-reviewed real Yogyakarta places from `/api/places?limit=160&sort=rating` in `3:4` portrait cards (clicking a card opens `#/chat` with `PlaceSheet` and the map focused there) plus 6 real category quick-filter chips opening the floating chat widget.
3. **About / Philosophical Axis (`#about`):** Atmospheric misty Menoreh backdrop (`kulon-progo.webp`), asymmetric 2-column split linking directly to the 2,559-point catalogue map.
4. **Five Regencies (`#kabupaten`):** Deep forest matte (`#121A0E`) 3-slot interactive strip (`01` Sleman through `05` Kulon Progo). The active card expands in ocean teal (`#0B5872`) with an overlapping circular vignette, real `/api/meta` count, and ask action.
5. **Destination Highlights (`#sorotan`):** Sunlit coastal cliff backdrop (`gunungkidul.webp`) with a floating white editorial card and overlapping square artwork thumbnail breaking the top-left corner across all five DIY regencies.
6. **Trip Builder Search & Stats Footer (`#search`, `<footer>`):** High-key `#F7F9FC` section anchored by `search-jogja.webp` on the right and a four-row query builder on the left, followed by a real 4-column catalogue stats bar (`2.559` places, `5` regencies, `12` NLU intents, `2` languages).

## Dual Chatbot Surfaces (Shared State)

- **Floating Bottom-Right Widget (`src/ChatWidget.jsx`):** Always reachable on the landing page with live server indicator, ranked `kunyit` results, inline place details, and a one-click jump to `Peta & Layar Penuh`.
- **Dedicated Map + Chat Page (`src/ChatPage.jsx`, `#/chat`):** Full-height split workspace (conversation left, 2,559-dot `DiyMap` + Sumbu Filosofi dashed line right, 190 px map band on mobile) with `PlaceSheet` detail drawer.

## Color & Typography

| Token | Hex | Role |
| --- | --- | --- |
| kapur | `#f1f3f2` | chat panel surface |
| ice | `#f7f9fc` | popular, search & footer ground |
| forest-dark | `#121a0e` | regency showcase background |
| teal-active | `#0b5872` | elevated active regency card |
| navy-cta | `#1b2432` | search submits and chat launcher |
| nila | `#22357a` | brand, user bubbles, map dots & links |
| tinta | `#172038` | primary dark text |
| andesit | `#5f6676` | secondary text |
| kunyit | `#e2a11b` | strictly reserved for ranked answers and map markers |
| atlas | `#e6e9f1` | map pane |

- **Plus Jakarta Sans** (`300;400;500;600;700`) for display headlines, navigation, and editorial copy.
- **Young Serif** for destination card names, ranked list titles, and detail headings.
- Sentence case everywhere. No uppercase eyebrows, no emojis, no fake metrics or testimonials.

## Illustrations

Seven custom painterly digital landscape illustrations stored as optimized WebP assets in `public/art/` (< 105 KB each):
`hero-jogja.webp` (1920x1072), `sleman.webp`, `kota-yogyakarta.webp`, `bantul.webp`, `gunungkidul.webp`, `kulon-progo.webp`, and `search-jogja.webp` (all 1200x670).

## States

Checking, waking (Render cold start), connected, down, and send failed each carry clear status messaging with zero fake sample data.
