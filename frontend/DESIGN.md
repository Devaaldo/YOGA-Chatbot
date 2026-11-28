# YOGA web: design

**Job of the site:** showcase Yogyakarta's 2,559-place tourism catalogue across five atmospheric full-bleed sections modeled after the ZUBOX editorial flow, while giving visitors instant access to YOGA Chatbot through **both** a floating bottom-right widget and a dedicated full-screen Chat + Catalogue Map workspace (`#/chat`).

## Page Flow & Mood Shifts

1. **Hero (`#hero`):** Full-viewport twilight Sumbu Filosofi panorama (`hero-jogja.webp`) with subtle scroll parallax. Centered light geometric display heading in the open upper sky, split lead + action link directly below, leaving Merapi and Tugu Pal Putih unobscured.
2. **About / Philosophical Axis (`#about`):** Atmospheric misty Menoreh backdrop (`kulon-progo.webp`), asymmetric 2-column split linking directly to the 2,559-point catalogue map.
3. **Five Regencies (`#kabupaten`):** Deep forest matte (`#121A0E`) 3-slot interactive strip (`01` Sleman through `05` Kulon Progo). The active card expands in ocean teal (`#0B5872`) with an overlapping circular landscape vignette, real `/api/meta` place count, and direct ask action.
4. **Destination Highlights (`#sorotan`):** Sunlit coastal cliff backdrop (`gunungkidul.webp`) with a floating white editorial card and an overlapping square artwork thumbnail breaking the top-left corner, stepping honestly through all five DIY regencies.
5. **Trip Builder Search (`#search`):** High-key pale-ice section (`#F7F9FC`) anchored by a minimalist coral-red modern joglo illustration (`search-jogja.webp`) on the right and a four-row query builder on the left that opens live results on `#/chat`.

## Dual Chatbot Surfaces (Shared State)

- **Floating Bottom-Right Widget (`src/ChatWidget.jsx`):** Always reachable on the landing page without leaving your scroll position. Shows live server state, ranked `kunyit` results, inline place details, and a one-click jump to `Peta & Layar Penuh`.
- **Dedicated Map + Chat Page (`src/ChatPage.jsx`, `#/chat`):** Full-height split workspace (conversation left, 2,559-dot `DiyMap` + Sumbu Filosofi dashed line right, 190 px map band on mobile) with `PlaceSheet` detail drawer.

## Color & Typography

| Token | Hex | Role |
| --- | --- | --- |
| kapur | `#f1f3f2` | chat panel surface |
| ice | `#f7f9fc` | search & footer ground |
| forest-dark | `#121a0e` | regency showcase background |
| teal-active | `#0b5872` | elevated active regency card |
| navy-cta | `#1b2432` | search submit and chat launcher |
| nila | `#22357a` | brand, user bubbles, map dots & links |
| tinta | `#172038` | primary dark text |
| andesit | `#5f6676` | secondary text |
| kunyit | `#e2a11b` | strictly reserved for ranked answers and map markers |
| atlas | `#e6e9f1` | map pane |

- **Plus Jakarta Sans** (`300;400;500;600;700`) for display headlines, navigation, and editorial sections.
- **Young Serif** for ranked place names and detail headings inside the chat and map.
- Sentence case everywhere. No uppercase eyebrows, no emojis, no fake testimonials.

## Illustrations

Seven custom painterly digital landscape illustrations stored as optimized WebP assets in `public/art/` (< 105 KB each):
`hero-jogja.webp` (1920x1072), `sleman.webp`, `kota-yogyakarta.webp`, `bantul.webp`, `gunungkidul.webp`, `kulon-progo.webp`, and `search-jogja.webp` (all 1200x670).

## States

Checking, waking (Render cold start), connected, down, and send failed each carry clear status messaging with zero fake sample data.
