# Progress

Goal: build the Smart Wall Paint Visualizer (see DOCUMENT.md and PLAN.md), one small checkpoint at a time.

## Working agreement
- Plan first. "Plan checkpoint X.Y" means plan only: list every file to create or change (full path, one line each) and the manual steps, then wait for approval. Edit nothing.
- "Proceed with checkpoint X.Y" follows the approved plan only. No approved plan, no work.
- Only the files in the approved plan change. Need another file? Stop and ask.
- After each checkpoint: update this file, then reply `Checkpoint X.Y done. Proceed to X.Z (<name>)?` and wait.
- Do not start the next checkpoint without a yes. Do not commit or push unless asked. Do not run the app.
- When a phase is done, mark it done. Create the next phase's table only after we agree on its checkpoints.
- Reports are one short line. Details only when asked.

## Phases

Status values: todo, in progress, done, blocked. Phases follow PLAN.md. Phase 1 is the frontend shell and pages, built local-only and backendless.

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

### Phase 2: Auth and roles

| # | Checkpoint | Status |
|---|------------|--------|
| 2.1 | Server base: env config, `.env.example`, central error middleware with one error shape, helmet, CORS for the client origin, rate limit | done |
| 2.2 | Database: MongoDB Atlas connection (mongoose), User model and repository, seed admin account | done |
| 2.3 | Auth API: zod DTOs, register and login with bcrypt and JWT in an httpOnly cookie, logout clears the cookie, `GET /api/auth/me`, CORS with credentials | done |
| 2.4 | Auth middleware: read and verify the JWT cookie, admin role guard | done |
| 2.5 | Client auth: auth service (requests send cookies), AuthContext loads the user from `/api/auth/me`, `useAuth` hook | todo |
| 2.6 | Auth page wired to the API: real login and register, server errors shown, redirect after login | todo |
| 2.7 | Route guards: protected user pages, admin-only `/admin/*`, logout, headers show the signed-in user, Admin link for admins | todo |

### Phase 3: Colours

### Phase 4: Upload and wall selection

### Phase 5: Painting engine

### Phase 6: Projects

### Phase 7: Admin

### Phase 8: Polish and release

## Progress log
- Phase 0 setup done: client (Vite, React, TypeScript, Tailwind), server (Express, TypeScript), root .gitignore.
- App shell done: theme tokens, layout, Tonal logo, routes and 9 placeholder pages.
- Landing page done (checkpoint 1.1); slider edge fix applied. Not yet reviewed in the browser by the owner.
- Auth page done (checkpoint 1.2): login and register UI with mock submit. Room scenes moved to components/ui/room. Not yet reviewed in the browser by the owner.
- Dashboard page done (checkpoint 1.3): mock saved designs with search, sort, favourites, card menu, rename, delete with undo, empty/loading/no-results states, favourite colours. Added shared Modal, Toast and 9 icons. Not yet reviewed in the browser by the owner.
- Upload page done (checkpoint 1.4): drop zone with drag-over, simulated progress, success preview, type and size errors, sample room, project name, photo tips. Added shared StepProgress. Mock only, photo is not kept for the next page. Not yet reviewed in the browser by the owner.
- WallSelection page done (checkpoint 1.5): polygon, brush, eraser and pan tools, zoom, draggable corners, wall list with show/hide, rename, delete, clear all with undo, bottom sheet on small screens, Continue warning. Mock only, uses the sample room as backdrop, walls are not passed to the next page. Not yet reviewed in the browser by the owner.
- ColourPreview page done (checkpoint 1.6): trial tabs (max 4), before/compare/after, zoom, colour picker with search, brand, favourites and recent, opacity, finish and brightness, dual-tone with wall rows, applied colours, mock save and download toasts, leave warning, bottom sheet with 3 tabs on small screens. Mock only. Walls drawn in WallSelection are passed by router state (visible walls, polygon and brush) and painted on the sample room; without walls the page redirects back. They are lost on reload, and WallSelection starts empty when you come back. No pan and no load-error state yet. Not yet reviewed in the browser by the owner.
- ColourLibrary page done (checkpoint 1.7): 34 mock colours, tabs (all, favourites with count, patterns disabled), search by name, code or HEX, sort, filters (brand, category, finish, colour family) as sidebar on desktop and sheet on small screens, active filter tags, load more, colour detail dialog with HEX, RGB, code, finishes, rooms and Use in a project, favourite toast, loading, no-results and no-favourites states. Mock only, favourites are lost on reload and not shared with the Dashboard or preview. Not yet reviewed in the browser by the owner.
- HowToUse page done (checkpoint 1.8): hero with jump tags, four steps with illustrations, tips, FAQ accordion (several can be open), disclaimer with photo ownership note, closing CTA. Mock and static only. Jump tags use plain anchors without smooth scroll. Not yet reviewed in the browser by the owner.
- Admin shell and Overview done (checkpoint 1.9a): separate AdminLayout with 264px sidebar from 1280px and hamburger menu below, role badge, account menu; Overview with 4 stat cards, line and bar charts, recent activity, loading skeleton. Colours, Users, Saved designs and Settings routes show placeholders until 1.9b to 1.9e. No route guard (Phase 2), no error or empty states (need a backend), no Admin link in the main header yet (open /admin). Mock only. Not yet reviewed in the browser by the owner.
- Admin Colours done (checkpoint 1.9b): 8 mock colours with search, brand and status filters, table that becomes cards on small screens, add and edit dialog (name, HEX with picker and presets, code, Active/Draft, brand, finishes, tags, live swatch preview, validation), remove confirm, toasts, loading, no-colours and no-match states. Added shared AdminSelect and Switch; Modal got a width option. Brands and finishes follow the library (Benjamin Moore, Gloss), not the design (Dulux, Glossy). No error state and no working paging (need a backend). Mock only, lost on reload. Not yet reviewed in the browser by the owner.
- Admin Users done (checkpoint 1.9c): read-only list of 8 mock users with search by name or email, Role filter, table that becomes cards on small screens, role tags, loading and no-match states. Added shared AdminSearchField (Colours toolbar now uses it). No "no users yet" state (nothing removes users), no error state and no working paging (need a backend). Mock only. Not yet reviewed in the browser by the owner.
- Admin Saved designs done (checkpoint 1.9d): read-only grid of 8 mock designs with search, Owner filter and sort (newest, owner A to Z), cards with room picture, owner, date and colour dots, view dialog (picture, owner, colours used, Open design link), loading and no-match states. Card strip uses the owner's avatar tint, not the wall colour. No "no designs yet" state, no error state and no working paging (need a backend). Mock only. Not yet reviewed in the browser by the owner.
- Admin Settings done (checkpoint 1.9e): app name, upload size limit (1 to 25 MB) with validation, allowed file type chips, default finish, Reset, Save with "Settings saved" toast or error banner, loading skeleton. Values live in memory only and do not change the rest of the app yet. No error state (needs a backend). Removed the unused PagePlaceholder. Checkpoint 1.9 (Admin) complete. Not yet reviewed in the browser by the owner.
- Icons: matching custom icons replaced with lucide-react (needs `npm install lucide-react` in client). Kept custom: Polygon, Compare, Brush, Sliders, Layers, Spinner. New icons use Lucide first.
- Server base done (checkpoint 2.1): zod-checked env (NODE_ENV, PORT, CLIENT_ORIGIN) loaded from server/.env via process.loadEnvFile, .env.example, helmet, CORS for the client origin, rate limit on /api (300 per 15 min), 404 and central error middleware with one `{ message }` shape. No trust proxy yet (needed on Vercel, Phase 8). Not yet run by the owner.
- Database done (checkpoint 2.2): Atlas cluster `wall-paint` set up by the owner; mongoose connects at startup (exits on failure); User model (name, email unique, passwordHash hidden by default, role user/admin, timestamps) and repository (findUserByEmail, createUser); `npm run seed:admin` creates the admin from ADMIN_* env with bcryptjs and skips if it exists. Needs `npm install mongoose bcryptjs` in server. Not yet run by the owner.
- Auth API done (checkpoint 2.3): `/api/auth` register (201, 409 if email taken), login (401 "Invalid email or password"), logout (204) and me. JWT (sub = user id, 7 days, HS256) in an httpOnly `token` cookie (sameSite lax, secure in production). zod DTOs, ZodError mapped to 400 in the error middleware, shared HttpError, cookie-parser, CORS with credentials. `requireAuth` middleware built here for `/me` (puts the id in `res.locals.userId`), so 2.4 only adds the admin guard. Needs JWT_SECRET (32+ chars) in server/.env. No stricter rate limit on auth routes yet. Not yet run by the owner.
- Auth middleware done (checkpoint 2.4): cookie check (`requireAuth`) was built in 2.3; added `requireAdmin` (use after requireAuth, reads the role from the DB, 401 if the user is gone, 403 "Admins only"). Unused until the first admin routes in Phase 3 (`router.use(requireAuth, requireAdmin)`). Not yet run by the owner.
