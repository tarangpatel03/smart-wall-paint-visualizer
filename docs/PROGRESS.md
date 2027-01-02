# Progress

Goal: build the Smart Wall Paint Visualizer (see DOCUMENT.md and PLAN.md), one small checkpoint at a time.

## Working agreement

- "Plan checkpoint X.Y": list every file (full path, one line each) and manual steps, then wait. Edit nothing.
- "Proceed with checkpoint X.Y": only with an approved plan, only its files. Need another file? Ask.
- After each checkpoint: update this file, reply `Checkpoint X.Y done. Proceed to X.Z (<name>)?` and wait.
- Do not commit, push or run the app unless asked. Reports are one line.
- Client API code lives in `client/src/api/`; endpoints in `constants/endpoint.constant.ts`; query keys from `QUERY_KEYS`.

## Phases

### Phase 0: Setup (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 0.1 | Monorepo setup (client, server, Tailwind, Express, .gitignore) | done |

### Phase 1: App shell and pages (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 1.0 | App shell: layout, theme tokens, routing, 9 placeholder pages | done |
| 1.1 | Landing page | done |
| 1.2 | Auth page (login and register UI, mock only) | done |
| 1.3 | Dashboard page | done |
| 1.4 | Upload page | done |
| 1.5 | WallSelection page | done |
| 1.6 | ColourPreview page | done |
| 1.7 | ColourLibrary page | done |
| 1.8 | HowToUse page | done |
| 1.9a | Admin shell and Overview | done |
| 1.9b | Admin Colours | done |
| 1.9c | Admin Users | done |
| 1.9d | Admin Saved designs | done |
| 1.9e | Admin Settings | done |

### Phase 2: Auth and roles (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 2.1 | Server base: env config, `.env.example`, central error middleware with one error shape, helmet, CORS for the client origin, rate limit | done |
| 2.2 | Database: MongoDB Atlas connection (mongoose), User model and repository, seed admin account | done |
| 2.3 | Auth API: zod DTOs, register and login with bcrypt and JWT in an httpOnly cookie, logout clears the cookie, `GET /api/auth/me`, CORS with credentials | done |
| 2.4 | Auth middleware: read and verify the JWT cookie, admin role guard | done |
| 2.5 | Client auth: `src/api` layer (axios instance with cookies, interceptor, query client, query keys), auth API calls, `useAuth` loading the user from `/api/auth/me` | done |
| 2.6 | Auth page wired to the API: real login and register, server errors shown, redirect after login | done |
| 2.7 | Route guards: protected user pages, admin-only `/admin/*`, logout, headers show the signed-in user, Admin link for admins | done |

### Phase 3: Shared contract (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 3.1 | Shared folder and user types: root `shared/` (type-only), `@shared` alias in client and server, `PublicUser`/`UserRole` moved there | done |
| 3.2 | Response envelope on server and client, request id per request, logout returns 200 | done |

### Phase 4: Colours (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 4.1 | Shared colour types | done |
| 4.2 | Colour model and seed | done |
| 4.3 | Colours API | done |
| 4.4 | Favourites API | done |
| 4.5 | Client colour API layer | done |
| 4.6 | Colour Library wired | done |
| 4.7 | Dashboard favourite colours wired | done |

### Phase 5: Upload and wall selection (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 5.1 | Shared project types | done |
| 5.2 | Upload signature API | done |
| 5.3 | Project model and API | done |
| 5.4 | Client project API layer | done |
| 5.5 | Upload page wired | done |
| 5.6 | Wall selection wired | done |

### Phase 6: Painting engine (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 6.1 | Brush size in percent | done |
| 6.2 | Preview route and project load | done |
| 6.3 | Colour picker wired to the API | done |
| 6.4 | Paint engine utils | done |
| 6.5 | Canvas preview on the photo | done |
| 6.6 | Pan in preview | done |
| 6.7 | Wall data: `segment` kind and class clip, shared and server | done |
| 6.8 | Segmentation worker and `useSegmentation` hook | done |
| 6.9 | Masks from segments in the paint engine and preview | done |
| 6.10 | Wall page: detected areas panel, overlay, "Wall pixels only" | done |
| 6.11 | Bigger model: SegFormer b2 (q8) | done |
| 6.12 | Edge snap: guided filter on masks in the worker | done |

### Phase 7: Projects

| # | Checkpoint | Status |
|---|------------|--------|
| 7.1 | Save design API | done |
| 7.2 | List and manage API | done |
| 7.3 | Client API layer | done |
| 7.4 | Preview: save and reopen trials | done |
| 7.5 | Download PNG from the preview | done |
| 7.6 | Dashboard: real designs | done |
| 7.7 | Dashboard: duplicate, delete, download | done |

### Phase 8: Admin

| # | Checkpoint | Status |
|---|------------|--------|
| 8.1 | Admin colours API | done |
| 8.2 | Admin Colours page | done |
| 8.3 | Users | done |
| 8.4 | Saved designs | done |
| 8.5 | Settings API and page | done |
| 8.6 | Settings applied in the app | done |
| 8.7 | Record activity and sessions | done |
| 8.8 | Overview | done |

### Phase 9: Polish and release (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 9.1 | Cleanup and guide text | done |
| 9.2 | Signed-in visitors and logout | done |
| 9.3 | Server ready for production | done |
| 9.4 | Responsive fixes | done |
| 9.5 | README and API docs | done |
| 9.6 | Vercel config and deployment | done |
| 9.7 | Live check and close | done |

### Phase 10: Tester feedback (before patterned walls)

Suggestions from friends who tested the app. Discuss and agree each one before planning it.

| # | Checkpoint | Status |
|---|------------|--------|
| 10.1 | How to Use: rename "Questions, answered" to "FAQ", only one popup open at a time | done |
| 10.2 | Home page: real photos instead of 2D art in previews | done |
| 10.3 | Colour Library: loading state when the heart is pressed | done |
| 10.4 | Wall selection: do not select the same wall more than once (and remove "Wall pixels only") | done |
| 10.5 | Wall painting: completely redesign the right panel | done |
| 10.6 | Wall selection: separate opacity, finish and brightness for each selected item | done |
| 10.7 | Wall painting: loader while saving | done |
| 10.8 | Toast: disappears after 3 seconds | done |
| 10.9 | Footer: remove Log in and Sign up buttons | done |
| 10.10 | Wall painting: remove the recently used section | done |
| 10.11 | Wall selection: name areas "Section 1" instead of "Wall 1" | done |
| 10.12 | Dashboard: each project must have a unique name | done |
| 10.13 | Wall selection: merge two areas into one, with Undo | done |

### Phase 11: Pattern data and API

| # | Checkpoint | Status |
|---|------------|--------|
| 11.1 | Shared types: `Pattern` (motif or wallpaper, style, image, status), `WallPattern`, optional `wallPatterns` on a trial | done |
| 11.2 | Pattern model, about 12 starter SVG tiles and `seed:patterns` | done |
| 11.3 | Patterns API: active patterns, plus hidden ones the user's designs still use | done |
| 11.4 | Save design accepts patterns; motif colours count as used, so they are hidden and not deleted | done |
| 11.5 | Favourite patterns API: `favouritePatternIds` on the user, add and remove | done |
| 11.6 | Client pattern API layer: endpoints, query keys, `usePatterns`, favourite toggle | done |

### Phase 12: Pattern engine

| # | Checkpoint | Status |
|---|------------|--------|
| 12.1 | Pattern utils: load a tile, map it through 4 corners, smooth sampling for small or far tiles | done |
| 12.2 | Paint engine: motif over the paint, wallpaper instead of the paint, both keep light and shadow | done |
| 12.3 | `usePaintRender` draws patterns: tiles kept in memory, loading and error states, smooth while adjusting | done |

### Phase 13: Patterns on the wall painting page

| # | Checkpoint | Status |
|---|------------|--------|
| 13.1 | Pattern picker in the section card: style filter, favourites, apply and remove, kept in new trials and saved designs | done |
| 13.2 | Pattern controls: motif colour, size and rotation | done |
| 13.3 | 4 corner handles on the photo: drag, arrow keys, reset | done |

### Phase 14: Pattern library, admin and release

| # | Checkpoint | Status |
|---|------------|--------|
| 14.1 | Colour Library: Patterns tab with search, style filter and favourites | done |
| 14.2 | Admin patterns API: add, edit, hide or delete, image upload to its own Cloudinary folder | done |
| 14.3 | Admin Patterns page: sidebar link, list, search and filters | done |
| 14.4 | Admin Patterns: add and edit form with image upload and repeat preview, delete | done |
| 14.5 | Docs, the "preview shows flat colour" guide sentence, live seed and live check | done |

### Phase 15: Admin-managed lists

Pattern types (motif, wallpaper) stay fixed. An option that is still in use cannot be deleted.

| # | Checkpoint | Status |
|---|------------|--------|
| 15.1 | Data and API: brands, colour families, category tags and pattern styles stored; seed current ones; add, rename, delete (rename updates items using it) | done |
| 15.2 | "Manage options" popup on Admin Colours and Admin Patterns; a colour family has a dot colour | done |
| 15.3 | Admin colour and pattern forms and filters use the stored options | done |
| 15.4 | User side: Library filters and paint page style filter use the stored options | done |
| 15.5 | Docs, live seed steps and owner check list | done |

### Phases 16 to 20: Production readiness

### Phase 16: Launch blockers

| # | Checkpoint | Status |
|---|------------|--------|
| 16.1 | Pages scroll to the top on navigation | done |
| 16.2 | Analysis: cache the result (no rerun on reopen), show progress next to the photo | done |
| 16.3 | Missing photo: Paint and Select say it may be gone and offer a new upload; block "Continue to painting" when it fails to load | done |
| 16.4 | Dashboard and admin designs: fallback image for broken thumbnails | done |
| 16.5 | Paint: "Leave without saving?" also on header links, browser Back, refresh and tab close | done |
| 16.6 | Terms and Privacy page, signup text and footer link to it (no contact link, owner's choice) | done |

### Phase 17: Selection and painting editor

| # | Checkpoint | Status |
|---|------------|--------|
| 17.1 | Sections start unpainted until a colour is picked | done |
| 17.2 | Select: disable "Continue to painting" with no sections; drop a section once fully erased | done |
| 17.3 | Select: consistent default section names; mention the eraser for detected areas | done |
| 17.4 | Patterns: corners of a detected area match the wall; no handle hidden under the "After" label | done |
| 17.5 | Paint: after saving show "All changes saved" | done |

### Phase 18: Pages and dashboard UX

| # | Checkpoint | Status |
|---|------------|--------|
| 18.1 | 404 page for unknown URLs | done |
| 18.2 | Paint and Select: compact heading and stepper so the canvas shows without scrolling | done |
| 18.3 | Paint: no nested scroll in the side panel, Save and Download always visible | done |
| 18.4 | Upload: "Project name" above the Continue button; file types text does not change on load | done |
| 18.5 | Dashboard: colour dot tooltips, swatches or a button in empty "Favourite colours", one disclaimer only | done |
| 18.6 | Library: collapsible filter groups, active filter chips with "Clear all", fewer finish tags on cards | done |
| 18.7 | Guest header shows "Colour Library" like the footer | done |
| 18.8 | Empty name messages: admin "Manage options" Add and Dashboard rename | done |
| 18.9 | Admin Settings: "Reset" keeps WebP (defaults include it, or return to saved settings) | done |

### Phase 19: Mobile

| # | Checkpoint | Status |
|---|------------|--------|
| 19.1 | Select: labels on tool buttons; section labels on the photo at least 44px tap area | done |
| 19.2 | Library: tabs fit "Patterns", no grey scrollbar | done |
| 19.3 | Paint: less space above the photo (heading, trials, toolbar) | done |

### Phase 20: Landing, SEO and cleanup

| # | Checkpoint | Status |
|---|------------|--------|
| 20.1 | Landing: demo higher, shorter page, 44px filter chips | done |
| 20.2 | Landing: remove "Try it" buttons, real library colours instead of sample ones | done |
| 20.3 | Meta description, `robots.txt`, sitemap (Open Graph and share image dropped by the owner) | done |
| 20.4 | Preload the font; no 401 console error for logged-out visitors | done |
| 20.5 | Remove the "forgot password" line from `README.md` | done |

### Phases 21 to 23: UI animations

### Phase 21: Basics (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 21.1 | Button press | done |
| 21.2 | Card hover lift and tilt | done |
| 21.3 | Modal, sheet and dropdown entrance | done |
| 21.4 | Toast slide-up | done |
| 21.5 | Skeleton shimmer and paint-drop loader | done |

### Phase 22: Feedback (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 22.1 | Favourite heart pop | done |
| 22.2 | Step bar fill | done |
| 22.3 | Upload drop zone on drag-over | done |
| 22.4 | Field shake on error | done |
| 22.5 | FAQ slide open | done |

### Phase 23: Delight (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 23.1 | Landing sections fade up on scroll | done |
| 23.2 | Before/After slider sweep on load | done |
| 23.3 | Admin stats count up and charts grow in | done |

PLAN.md numbering differs: its Phase 6 (Admin) is Phase 8 here, its Phase 7 (Polish) is Phase 9.

## Decisions

- `shared/` is type-only, imported as `@shared`. Every response is `{ requestId, result, message, payload, statusCode }`.
- Auth: JWT in an httpOnly `sameSite: lax` cookie, so client and server share one Vercel project and address.
- Photos upload straight to Cloudinary with a server signature. Walls are stored in percent of the photo.
- Area detection (owner's addition) runs in the browser: SegFormer b2 (q8, ~29 MB) with a guided-filter edge snap.
- One card per project with up to 4 trials; the Dashboard lists saved designs only.
- A colour used by a design is hidden instead of deleted. Admins cannot open another user's project.
- Search, filters and admin lists work in the browser, without paging.
- Patterns: a motif is printed over the paint in any library colour; a wallpaper replaces the paint. Chosen per section and
  per trial, placed by 4 corners. A pattern used by a design is hidden instead of deleted.
- Not built: satisfaction feedback, custom domain, automated tests, CI.

## Progress log

- **0, 1:** client, server, theme, routes and all pages built with mock data. Icons use lucide-react first.
- **2, 3:** env check, helmet, CORS, rate limit, MongoDB, register/login/logout, admin guard, route guards,
  shared types and the response envelope.
- **4, 5:** colours and favourites from the database, `seed:colours` and `seed:admin`, photo upload to Cloudinary,
  projects and wall selection saved.
- **6:** canvas painting keeps light and shadow; polygon, brush, pixel eraser, pan, zoom and detected areas.
  Overlapping walls get one coat.
- **7:** trials save and reopen, PNG download, Dashboard search, favourite, rename, duplicate, delete with Undo.
- **8:** admin colours, users, saved designs, settings and overview on real data. Activity is logged from 8.7;
  days are UTC, and painting sends no requests, so session times read low.
- **9.1 to 9.4:** guide text, signed-in redirects and clean logout, login limit (10 failed per 15 min, counted
  in memory), responsive fixes on public and user pages.
- **9.5 to 9.7:** READMEs, `docs/API.md`, `vercel.json`; live at https://tonal-paint.vercel.app from `main`.
  Live check passed (sign-in, upload, detect, paint, save, download, delete, logout, secure cookie).
- **After release:** progress bar has 3 steps (Save step removed), Tonal tab icon, tab titles follow the page.
  Landing and How to Use now show 3 steps too, and the footer hides Log in / Sign up when signed in.
  Admin pages checked on the live site at 390, 768, 1024 and 1440 px: no layout problems.

- **10 to 14:** tester feedback fixes; patterns and wallpapers (data, API, paint engine, wall painting page, library
  tab, admin page) and READMEs.

- **15:** admin-managed brands, colour families, category tags and pattern styles (`seed:options`), used by the admin
  forms, filters, Library and paint page.

## Open items

- Options: live seed (`seed:options`) before the merge to `main`, then the owner's live check.

- Patterns: live seed (`seed:patterns`) and live check by the owner, after the merge to `main`.

- Live login limit not tested.
