# Progress

Goal: build the Smart Wall Paint Visualizer (see DOCUMENT.md and PLAN.md), one small checkpoint at a time.

## Working agreement

- "Plan checkpoint X.Y": list every file (full path, one line each) and manual steps, then wait. Edit nothing.
- "Proceed with checkpoint X.Y": only with an approved plan, only its files. Need another file? Ask.
- After each checkpoint: update this file, reply `Checkpoint X.Y done. Proceed to X.Z (<name>)?` and wait.
- Do not commit, push or run the app unless asked. Reports are one line.
- Client API code lives in `client/src/api/`; endpoints in `constants/endpoint.constant.ts`; query keys from `QUERY_KEYS`.

## Phases (all done)

| Phase | Checkpoints |
|-------|-------------|
| 0 Setup | 0.1 monorepo |
| 1 App shell and pages (mock) | 1.0 to 1.8 shell and user pages, 1.9a to 1.9e admin pages |
| 2 Auth and roles | 2.1 to 2.4 server, 2.5 to 2.7 client and route guards |
| 3 Shared contract | 3.1 shared types, 3.2 response envelope |
| 4 Colours | 4.1 to 4.4 model, seed, API, favourites; 4.5 to 4.7 client wiring |
| 5 Upload and walls | 5.1 to 5.4 types, signed upload, project API; 5.5, 5.6 pages wired |
| 6 Painting | 6.1 to 6.6 paint engine, preview, pan; 6.7 to 6.12 area detection |
| 7 Projects | 7.1 to 7.3 APIs, 7.4, 7.5 save and download, 7.6, 7.7 Dashboard |
| 8 Admin | 8.1 to 8.4 colours, users, designs; 8.5, 8.6 settings; 8.7, 8.8 activity, overview |
| 9 Polish and release | 9.1 to 9.4 fixes, 9.5 docs, 9.6 Vercel, 9.7 live check |

PLAN.md numbering differs: its Phase 6 (Admin) is Phase 8 here, its Phase 7 (Polish) is Phase 9.

## Decisions

- `shared/` is type-only, imported as `@shared`. Every response is `{ requestId, result, message, payload, statusCode }`.
- Auth: JWT in an httpOnly `sameSite: lax` cookie, so client and server share one Vercel project and address.
- Photos upload straight to Cloudinary with a server signature. Walls are stored in percent of the photo.
- Area detection (owner's addition) runs in the browser: SegFormer b2 (q8, ~29 MB) with a guided-filter edge snap.
- One card per project with up to 4 trials; the Dashboard lists saved designs only.
- A colour used by a design is hidden instead of deleted. Admins cannot open another user's project.
- Search, filters and admin lists work in the browser, without paging.
- Not built: satisfaction feedback, patterns and wallpapers, custom domain, automated tests, CI.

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

## Open items

- Live login limit not tested.
