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
- Client API code lives in `client/src/api/` (axios instance, interceptors, query client, API calls, query hooks, `QUERY_KEYS`, key factory). Endpoints live in `constants/endpoint.constant.ts`. Every TanStack key comes from `QUERY_KEYS`.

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

Agreed:
- Root `shared/` folder, type-only (unions and interfaces, no TS `enum`), imported as `@shared` via tsconfig paths and a Vite alias; server rootDir moves up and the start path is updated.
- One response envelope for success and errors: `{ requestId, result, message, payload: P, statusCode }`. Errors have `result: false` and `payload: null`. `requestId` is `crypto.randomUUID()` per request, also sent as `X-Request-Id`. HTTP status equals `statusCode`. Logout returns 200 with `payload: null`.
- Move `AuthUser`/`UserRole` (client) and `PublicUser`/`UserRole` (server) into `shared/`; the client interceptor reads `payload`.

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

Agreed:
- Search, filter, sort and load-more stay client-side over all Active colours from `GET /api/colours`.
- Wired now: Colour Library and Dashboard favourites. ColourPreview picker stays mock until Phase 6, Admin Colours until Phase 8.
- Colour model has `status` (Active, Draft, Hidden); seed sets Active; API returns Active only. Client colour ids become Mongo string ids.
- Categories use the library values; Admin tags ("Accent") are aligned in Phase 8.
- Favourites are `favouriteColourIds` on the user and part of `PublicUser`; toggling updates the `auth.me` cache.

### Phase 5: Upload and wall selection (done)

| # | Checkpoint | Status |
|---|------------|--------|
| 5.1 | Shared project types | done |
| 5.2 | Upload signature API | done |
| 5.3 | Project model and API | done |
| 5.4 | Client project API layer | done |
| 5.5 | Upload page wired | done |
| 5.6 | Wall selection wired | done |

Agreed:
- A Project record now (owner, name, Cloudinary photo URL and size, walls): `POST /api/projects`, `GET /api/projects/:id`, `PUT /api/projects/:id/walls`, owner only. Trials and the Saved Designs list stay in Phase 7.
- Signed direct upload: the server signs with `node:crypto` (no new package), the browser posts to Cloudinary with progress and cancel. Signed params: folder `wall-paint/rooms`, `allowed_formats` jpg,png, `transformation` c_limit,w_2000,h_2000.
- The project is created on "Continue to wall selection", so the name typed after the upload is kept.
- "Use a sample room" uploads a real JPG from `client/public/sample-room.jpg` through the same path.
- Walls save once, on Continue. Points stay in percent of the photo; the canvas takes the photo's aspect ratio.
- Route becomes `/wall-selection/:projectId`; ColourPreview router state gains `projectId`. ColourPreview keeps the SVG sample room until Phase 6.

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

Agreed:
- Canvas pixel engine on the user's photo: only wall pixels are recoloured, keeping the photo's shadows and texture (shade from luminance against the wall's mean); brightness mixes in white or black, finish adds sheen on highlights, opacity and soft mask edges blend into the photo. Working size capped at 1600 px on the long side.
- Route becomes `/colour-preview/:projectId`; the page loads the project with `useProject` (reload-safe), router state and `ColourPreviewState` are removed. Dashboard and Admin Designs mock links stay until Phase 7.
- Brush `brushSize` is stored as percent of the photo width; the slider still shows px and converts when a stroke is drawn. Server cap becomes positive, max 100. Brush walls saved earlier in px must be redrawn.
- Picker uses API colours (`useColours`), favourites on the user (`useToggleFavouriteColour`), string ids; recent stays local. Colour load error shows the design's "We couldn't load the colours" alert with Try again.
- Pan added to the preview; zoom and pan move into a shared `useCanvasView` hook used by WallSelection and ColourPreview.
- Save, Download and saving trials stay mock until Phase 7.
- AI room segmentation added by the owner (6.7 to 6.10; PLAN.md lists AI wall detection under Later and stays unchanged): SegFormer ADE20K (`Xenova/segformer-b0-finetuned-ade-512-512`) through `@huggingface/transformers` in a Web Worker (WebGPU, else WASM); the photo stays in the browser, the model downloads once and is cached. Result cached per photo with TanStack Query (`QUERY_KEYS.segments`).
- Walls store only a class: new kind `segment` (a whole detected area such as Wall or Ceiling) and `Wall.label` as a clip on polygon and brush walls ("Wall pixels only" = shape ∩ detected wall). Old walls load with `label: null`. Manual tools stay; if the model fails, painting falls back to today's behaviour with a notice.
- No design exists for the detected-areas panel and overlay; existing chip, switch and panel styles are reused unless the owner provides one.
- Sharper areas (6.11, 6.12, owner's choice): switch to `Xenova/segformer-b2-finetuned-ade-512-512` quantized (q8, ~29 MB once, cached) on GPU and CPU, and snap each class mask to the photo's own edges with an edge-aware (guided) filter in the worker; the 1 px blur is dropped. Analysis is about 2 to 3 times slower on CPU.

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

Agreed:
- Built on `development`; nothing is taken from the `imageProcessTest` experiment branch.
- One Dashboard card per project, with up to 4 trials inside; the card shows the trial that was open on Save.
- Save uploads the painted picture (JPG) to Cloudinary; it is used for the card and the card's Download.
- The Dashboard lists saved designs only.
- Download is PNG. Delete with Undo sends the server delete when the toast closes. Admin Saved designs stays mock until Phase 8.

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

Agreed:
- This is Phase 6 (Admin) of PLAN.md.
- Remove hides a colour that a saved design uses and deletes an unused one. `GET /api/colours` returns Active colours plus the non-active ones the user's own designs use; the library, picker and favourites show Active only.
- The colour form gets colour family chips; brand code and at least one finish are required; tags are the library categories.
- "Open design" becomes "Open picture" (new tab). Admins cannot open another user's project.
- Uploads: JPG, PNG and WebP, 1 to 10 MB. Default finish starts as Matte.
- Sessions are measured on the server from signed-in requests; a gap over 30 minutes starts a new one.
- KPIs come from an activity log that starts empty. "Designs saved" counts the first save of each design.
- Admin lists load in full and filter in the browser; no paging.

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

Agreed:
- This is Phase 7 (Polish and release) of PLAN.md.
- Claude checked the public and user pages in the browser (changed from the owner checking them); the owner checks the 5 admin pages.
- One Vercel project with two services (client and server) on one address, because the sign-in cookie is `sameSite: lax`. Vercel Services is in beta, so a preview deployment comes first.
- Not included: user satisfaction feedback, patterns and wallpapers, a custom domain, automated tests and CI.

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
- Auth middleware done (checkpoint 2.4): cookie check (`requireAuth`) was built in 2.3; added `requireAdmin` (use after requireAuth, reads the role from the DB, 401 if the user is gone, 403 "Admins only"). Unused until the first admin routes in Phase 4 (`router.use(requireAuth, requireAdmin)`). Not yet run by the owner.
- Client auth done (checkpoint 2.5): new `src/api` folder with axios instance (`VITE_API_URL`, sends cookies), error interceptor (server `{ message }` to `Error`), one QueryClient (provider in main.tsx), `QUERY_KEYS` built with the moved query key factory, auth calls (getMe, login, register, logout) using `API_ENDPOINTS` from constants, and `useAuth` (user from `/me` in the query cache, login/register/logout mutations update it). No AuthContext. Not used by any page yet (2.6, 2.7). Added Phase 3 (Shared contract) and shifted later phases by one. Needs `npm install axios @tanstack/react-query` in client and `client/.env` with `VITE_API_URL`. Not yet run by the owner.
- Auth page wired (checkpoint 2.6): login and register forms call the real API through `useAuth` (client validation first), loading from the mutation, server message shown in an error Alert (login and register), typing clears it. Login sends admins to /admin and others to /dashboard; register keeps the success view (user is already signed in). Removed MOCK_FAILING_EMAIL and MOCK_SUBMIT_DELAY_MS. No guards and no redirect for signed-in users on /auth yet (2.7). Owner tested login (error and admin redirect).
- Route guards done (checkpoint 2.7): `ProtectedRoute` (layout) wraps the app pages and, with `adminOnly`, the admin pages; spinner while `/me` loads, signed-out users go to /auth (with `from`, login returns there), non-admins on /admin go to /dashboard. App and admin headers and the Dashboard greeting show the real user (initials via getInitials); Logout calls the API and lands on /auth; "Admin panel" link in the app account menu for admins. How to Use picks its header from the signed-in user. Removed MOCK_IS_SIGNED_IN and MOCK_USER. Signed-in users can still open /auth and the Landing page shows the public header. Phase 2 complete. Not yet run by the owner.
- Shared folder done (checkpoint 3.1): root `shared/` with `UserRole` and `PublicUser` (type-only, barrel `shared/index.ts`), imported as `@shared` (tsconfig paths in client and server, Vite alias). Server rootDir is now the repo root, so the build writes to `dist/server/src/` and `start`/`main` point there. Client `AuthUser` renamed to `PublicUser`; server `auth.type.ts` removed. `shared/` has no package.json (treated as CommonJS by the server, fine while type-only). Not yet run by the owner.
- Response envelope done (checkpoint 3.2): `ApiResponse<P>` in `shared/`; every server response (auth, health, 404, errors, rate limit) goes through `sendResponse` with `{ requestId, result, message, payload, statusCode }`, HTTP status equal to `statusCode`. `requestId` middleware runs first, sets `res.locals.requestId` (randomUUID) and the `X-Request-Id` header (not in CORS exposedHeaders). Auth payload is the `PublicUser`; logout now 200 with `payload: null`. Client API calls return `.data.payload`; the error interceptor reads the envelope message. Phase 3 complete. Not yet run by the owner.
- Shared colour types done (checkpoint 4.1): `shared/colour.type.ts` with `ColourBrand`, `ColourFamily`, `ColourCategory`, `ColourFinish`, `ColourStatus` and `Colour` (string id, `categories` instead of `rooms`), exported from `shared/index.ts`. Not used yet. `favouriteColourIds` on `PublicUser` moved to 4.4 so the server keeps compiling.
- Colour model and seed done (checkpoint 4.2): `server/src/features/colours/` with `ColourData` type, `ColourModel` (code unique, hex uppercased, enums for brand, family, categories, finishes, status default Active, timestamps) and repository (`countColours`, `insertColours`). `npm run seed:colours` inserts the 34 library colours (`scripts/colour-seed.data.ts`) only when the collection is empty. The client copy of the rows stays until 4.6. Not yet run by the owner.
- Colours API done (checkpoint 4.3): `GET /api/colours` (requireAuth) returns all Active colours sorted by name as `Colour[]` (`id` from `_id`, no timestamps) through `findActiveColours` → `listActiveColours` (service) → `listColoursHandler`; mounted in app.ts. Not yet run by the owner.
- Favourites API done (checkpoint 4.4): `PublicUser.favouriteColourIds` (shared) and `User.favouriteColourIds` (ObjectId refs to Colour, default []). `PUT` and `DELETE /api/colours/:id/favourite` (requireAuth) use `$addToSet`/`$pull` and return the updated `PublicUser`. Bad id format 400 "Invalid colour id" (zod `colourIdDto`), unknown or non-Active colour on PUT 404, DELETE skips the colour check so stale ids can be cleared. `toPublicUser` moved to `users/user.service.ts`; `createUser` takes the user without favourites. Not yet run by the owner.
- Client colour API layer done (checkpoint 4.5): `API_ENDPOINTS.colours` (list, favourite(id)), `QUERY_KEYS.colours` from the key factory, `getColours`, `addFavouriteColour`, `removeFavouriteColour` in `apiCalls/colour.service.ts`, and `useColours` (key `colours.lists()`) plus `useToggleFavouriteColour` (writes the returned user into `auth.me`, no optimistic update) in `queries/colour.query.ts`. Not used by any page yet (4.6). Not yet run by the owner.
- Colour Library wired (checkpoint 4.6): `useColourLibrary` reads colours from `useColours` and favourites from `useAuth().user.favouriteColourIds`; the heart calls `useToggleFavouriteColour` (toast on success, "Couldn't update favourites. Try again." on failure), so favourites survive reload. New error state with "Try again" (refetch). Load more is instant (no fake timer). Ids are strings, `rooms` is now `categories`. Removed the 34 mock rows, `LIBRARY_LOAD_MS`, `LIBRARY_MORE_MS`, `LibraryBrand`/`LibraryCategory`/`LibraryFamily`/`LibraryColour` (shared types used instead, Admin Colours type too). Not yet run by the owner.
- Dashboard favourite colours wired (checkpoint 4.7): `useDashboard` returns `favouriteColours` (all API colours in the user's `favouriteColourIds`, no limit, grid wraps; null while colours load or fail, so the section is hidden). `FavouriteColours` takes them as a prop and shows "No favourite colours yet…" when empty. Removed `MOCK_FAVOURITE_COLOURS`. Saved designs stay mock (Phase 7). Phase 4 complete. Not yet run by the owner.
- Shared project types done (checkpoint 5.1): `shared/project.type.ts` with `Point`, `WallKind`, `Wall` (moved from client `wall.type.ts`), `Project`, `CreateProjectRequest` and `UploadSignature` (signed Cloudinary fields as a `params` record), exported from `shared/index.ts`. 13 client files now import `Point`/`Wall` from `@shared`. Client type check passes. Not yet run by the owner.
- Upload signature API done (checkpoint 5.2): required `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` in env (`.env.example` updated by the owner). New `server/src/features/projects/` with `createUploadSignature` (SHA-1 with `node:crypto`, no package; signed params `allowed_formats=jpg,png`, `folder=wall-paint/rooms`, `timestamp`, `transformation=c_limit,w_2000,h_2000`; `UPLOAD_FOLDER` exported for 5.3), `uploadSignatureHandler` and `POST /api/projects/upload-signature` (requireAuth), mounted in app.ts. Server type check passes. Signature only proven by a real upload in 5.5. Not yet run by the owner.
- Project model and API done (checkpoint 5.3): `ProjectModel` (owner ref User with index, name, imageUrl, imagePublicId, imageWidth, imageHeight, walls as one Mixed JSON path, timestamps) and repository (`insertProject`, `findOwnedProject`, `updateOwnedProjectWalls`, all filtered by owner). `POST /api/projects` (201, empty name becomes "Untitled room", imageUrl must be our Cloudinary cloud, publicId under `wall-paint/rooms/` and inside the URL), `GET /api/projects/:id` and `PUT /api/projects/:id/walls` (zod caps: 30 walls, 200 points, 100 strokes of 2000 points, coordinates 0 to 100, name max 30), all requireAuth. Missing or someone else's project 404 "Project not found", bad id 400 "Invalid project id". Payload `Project` has no owner or publicId. JSON body limit raised to 1 MB. Server type check passes. Not yet run by the owner.
- Client project API layer done (checkpoint 5.4): `API_ENDPOINTS.projects` (create, detail, walls, uploadSignature) and `cloudinaryUpload(cloudName)`, `QUERY_KEYS.projects`, `UploadedPhoto` type. `apiCalls/project.service.ts`: `getUploadSignature`, `uploadRoomPhoto(file, onProgress, signal)` (signature, then plain axios FormData post to Cloudinary with percent progress; the signal aborts both requests), `createProject`, `getProject`, `saveProjectWalls`. `queries/project.query.ts`: `useProject(id)` (default retries), `useCreateProject` and `useSaveProjectWalls` (both write the returned project into `projects.detail(id)`). Not used by any page yet (5.5, 5.6). Client type check passes.
- Upload page wired (checkpoint 5.5): `useImageUpload` uploads to Cloudinary through `uploadRoomPhoto` with real progress; one AbortController per upload (Cancel, a new file, "Choose a different photo" and leaving the page abort it silently). Failure shows the design's "The upload did not finish" with "Try again" (re-sends the same file) and "Choose another photo". "Use a sample room" fetches `/sample-room.jpg` and uploads it like a picked file. "Continue to wall selection" creates the project (`useCreateProject`, trimmed name, empty → "Untitled room") and opens `/wall-selection/<id>`; spinner while pending, error Alert on failure. RoomScene fallbacks removed from progress and success; success always shows the size. `ROUTE_PATHS.wallSelection` is now `/wall-selection/:projectId`. Removed `UPLOAD_PROGRESS_STEP`, `UPLOAD_TICK_MS`. Needs `client/public/sample-room.jpg` from the owner. Until 5.6 the wall page ignores the id and ColourPreview "Back"/"Edit walls" open the literal `/wall-selection/:projectId`. Client type check passes; no ESLint config in the repo, so lint not run. Not yet run by the owner.
- Wall selection wired (checkpoint 5.6): `/wall-selection/:projectId` loads the project with `useProject`; saved walls are put into state once per project id (refetches never overwrite edits). The canvas draws on the user's photo (`object-fill`), with the frame at the photo's aspect ratio and at most 70vh tall, so percent points line up. Continue keeps the warning check, saves all walls (hidden too) with `useSaveProjectWalls` (disabled with spinner while saving, error Alert "We couldn't save your walls" on failure), then opens ColourPreview with `{ projectId, walls }` (visible only). Loading skeleton, and an error state "Couldn't open this project" with Try again and Upload a new photo. ColourPreview Back, Leave, redirect and "Edit walls" go to that project's wall page, or Upload without router state. Removed `tryContinue`. Phase 5 complete. Still: ColourPreview paints the SVG sample room and brush width is in screen pixels (Phase 6). Client type check passes. Not yet run by the owner.
- Brush size in percent done (checkpoint 6.1): `Wall.brushSize` is now percent of the photo width (shared comment; server zod `positive().max(100)`). The slider still shows px; on pointer-down `WallCanvas` turns it into percent of the frame width and `onStroke(stroke, sizePercent)` passes it to `addStroke`, which sets it on a new brush wall (strokes added to an existing brush wall keep that wall's size). Brush strokes (saved and live) draw in their own SVG with a viewBox of the photo's shape, so widths scale with the photo and zoom; polygons, draft line, tags and handles are unchanged; eraser stays screen-sized. Brush walls saved before this hold px values and draw very thick, so redraw them. ColourPreview still draws brush walls as px on the sample room (thin) until 6.5. Client and server type checks pass. Not yet run by the owner.
- Preview route and project load done (checkpoint 6.2): `ROUTE_PATHS.colourPreview` is `/colour-preview/:projectId`. `usePaintPreview(projectId)` loads the project with `useProject` and returns `project`, `walls` (visible only), `isProjectLoading`, `isProjectError`, `retryProject`; trials without a wall start on the first wall once walls arrive. ColourPreview shows a skeleton while loading, the "Couldn't open this project" state with Try again and Upload a new photo on error, and redirects to the wall page when no wall is visible; Back, Leave and Edit walls always go to that project's wall page. WallSelection Continue navigates by id with no router state (`saveAndContinue` callback takes no argument); `ColourPreviewState` removed. Reload keeps the page. The preview still paints the SVG sample room with mock colours until 6.5. Dashboard and Admin Designs mock links still point at the literal `/colour-preview/:projectId` and show the error state until Phase 7. Client type check passes. Not yet run by the owner.
- Colour picker wired (checkpoint 6.3): `usePaintPreview` reads colours from `useColours` and favourites from `useAuth().user.favouriteColourIds`; the heart calls `useToggleFavouriteColour` and a failure shows the toast "Couldn't update favourites. Try again." (shown instead of the save/download toast). Ids are strings (`PaintTrial.colourId`, `wallColourIds`, recent); trials start with an empty colour and take the first API colour once colours load. `ColourPicker` shows skeleton swatches while loading and the design's error alert "We couldn't load the colours" with Try again; the canvas stays usable. Utils (`getWallColour`, `filterColours`, `getAppliedColours`, `getTrialDots`) take the colours list and skip colours not loaded; `SelectedColourInfo` hides and finishes fall back to all three until a colour is known. Removed `PAINT_COLOURS`, `PaintColour` and the mock brand prefixes; `PAINT_BRANDS` now uses `LIBRARY_BRANDS` (adds Benjamin Moore). Preview still paints the SVG sample room (until 6.5). Client type check passes. Not yet run by the owner.
- Paint engine utils done (checkpoint 6.4): `utils/paintEngine.util.ts` with `getLuminance`, `getWallMask` (offscreen canvas; polygon fill or round-cap strokes at `brushSize` percent of the width; antialiased alpha as the mask), `getMeanLuminance` and `paintWall` (colour scaled by pixel light against the wall's mean, clamped 0.4 to 1.6; brightness mixes toward white or black; finish adds a highlight above the mean; blended by opacity and mask coverage into the working copy). `PaintSettings` type and `PAINT_MAX_SIDE` (1600) added; the shade limits are private to the util so it can be checked in Node. Not used by any page yet (6.5). Client type check passes. No test runner in the repo, so a throwaway Node check (8 asserts: opacity 0, unmasked pixels, flat colour, shadows, brightness, gloss, half mask) was run outside the repo and passed; `getWallMask` (canvas) is untested until 6.5.
- Canvas preview done (checkpoint 6.5): new `usePaintRender` loads the photo (`crossOrigin="anonymous"`), draws it at up to 1600 px on the long side, keeps its pixels, luminance and each wall's mask and mean, and on every trial, colour or wall change repaints one `requestAnimationFrame` later with `paintWall` (per-wall colour for dual-tone, sheen from the finish). `PaintCanvas` now takes the project photo (`imageUrl`, size), uses the photo's frame (`getPhotoFrameStyle`, shared with WallCanvas), always keeps the painted canvas and lays the original `<img>` over it for Before and Compare; "Mixing your colours…" while the photo loads and an error overlay "We couldn't load your photo" with Try again (also used if the browser blocks reading the pixels). Dual-tone polygon outline kept. WallSelection's photo `<img>` got `crossOrigin="anonymous"` so the cached copy allows canvas reads. Removed the SVG sample-room paint code, the mock preview load timer (`PREVIEW_LOAD_MS`, `isLoading` in `usePaintPreview`) and `getBrightnessOverlay`. Save and Download are still mock (Phase 7). Client type check passes. Not yet run by the owner; if the canvas shows the photo error, check the browser console for a CORS message.
- Pan in preview done (checkpoint 6.6): zoom and pan moved into a shared `useCanvasView` hook (`view` with zoom, panX, panY in percent of the frame; zoomIn, zoomOut, fitView, panBy) used by `useWallSelection` (same behaviour) and `usePaintPreview`, which also gets `isPanning` and `togglePan`. `CompareToggle` has a Pan button (hand icon, pressed state, disabled at 100%). `PaintCanvas` takes `view`, `isPanning` and `onPan`: the zoom layer uses translate and scale, dragging the frame pans while Pan is on, and the compare slider ignores the pointer during panning. Phase 6 complete. Save, Download and saved trials stay mock until Phase 7. Client type check passes. Not yet run by the owner.
- Wall data done (checkpoint 6.7): `WallKind` adds `segment`; `Wall.label: string | null` (class a segment wall paints, or the clip of a polygon/brush wall; null = no clip). Server zod accepts `segment` and `label` (trimmed, max 40, nullable, default null); `toProject` returns `label: null` for walls saved earlier. New walls in `useWallSelection` start with `label: null`. No UI or paint change yet (6.9, 6.10). Client and server type checks pass. Not yet run by the owner.
- Segmentation worker done (checkpoint 6.8): `workers/segment.worker.ts` loads SegFormer (`SEGMENT_MODEL_ID`) once with `@huggingface/transformers` (WebGPU when available, else WASM q8), segments the photo URL, drops classes under 1% of the photo (`SEGMENT_MIN_AREA`) and posts `Segment { label, width, height, mask }` with transferred buffers, plus model download progress. `createSegmentWorker` (Vite module worker; the worker file stays out of the barrel), `segmentPhoto(imageUrl, onProgress)` (one shared worker, request ids, a crashed worker is replaced) and `useSegmentation(imageUrl)` (`QUERY_KEYS.segments`, never stale, retry 1, returns `progress`). Vite: `worker.format: "es"` and `@huggingface/transformers` excluded from pre-bundling. Friendly class names moved to 6.10. Nothing calls the hook yet. Type check passes except for the missing `@huggingface/transformers` package (owner installs). Not yet run by the owner.
- Masks from segments done (checkpoint 6.9): `getWallMask(wall, width, height, segments)` draws a `segment` wall's class mask stretched to the paint size (canvas `drawImage`, 1px blur for soft edges) and clips polygon/brush walls with a `label` to that class (`destination-in`); a class the model did not find paints nothing for a segment wall and leaves other walls unclipped. `usePaintRender` runs `useSegmentation` only when a wall has a label, waits for it before building masks and returns `isSegmenting` and `progress`; `PaintCanvas` shows "Finding your walls…" / "Analysing your room (N%)" meanwhile. Walls with `label: null` paint as before. Node check from the plan dropped (the maths is canvas compositing). Type check passes except for the missing `@huggingface/transformers` package. Not yet run by the owner.
- Wall page segmentation done (checkpoint 6.10): `useWallSelection` runs `useSegmentation` on the photo and adds `toggleSegmentWall(label)` (adds the class as a `segment` wall named by `getSegmentName`, or removes it with Undo), `setWallClip`, `showAreas`; new polygon and brush walls start with `label: "wall"` when a wall was found. New `DetectedAreas` panel above the wall list (aside and mobile sheet): "Analysing your room…" with download percent, chips per class (colour dot, pressed when added), "Show detected areas" switch, error alert "Couldn't analyse this photo" with Try again. `WallCanvas` has an overlay canvas (`drawSegmentOverlay`, at most 800 px) showing the classes when on and the real area of segment and clipped walls (brand when selected, clay otherwise); clipped polygons keep only their outline, clipped brush walls are drawn by the overlay; segment wall tags sit at the class centre. `WallRow` has a "Wall pixels only" switch for drawn walls when a wall was found; segment walls read "Detected area". New `segment.util.ts`; `SEGMENT_NAMES`, `SEGMENT_AREA_COLOURS`, `SEGMENT_OVERLAY_MAX_SIDE`, `WALL_CLIP_LABEL` constants. Phase 6 complete. Fix after the owner's run: the worker crashed on load ("Couldn't analyse this photo") because importing the `@/constants` barrel pulled React components (Vite's refresh preamble needs `window`); the model id and minimum area now live in `segment.worker.ts`. Second fix: on machines where `navigator.gpu` exists but has no adapter ("No available adapters"), WebGPU failed at inference; the worker now asks for an adapter first and uses WASM (q8) without one, and logs the real error to the console.
- Bigger model done (checkpoint 6.11): the worker uses `Xenova/segformer-b2-finetuned-ade-512-512` with `dtype: "q8"` on both WebGPU and WASM (~29 MB once). Checked in the browser on a sample photo: WebGPU path about 22 s including the first download, WASM inference about 6 s. Client type check passes.
- Edge snap done (checkpoint 6.12): new `workers/maskRefine.util.ts` (`getGuide`, `refineMask`: guided filter with the photo as guide, radius 1% of the long side, eps 1e-3, then a 2x contrast step; O(pixels) box filter). The worker loads the photo once with `RawImage.fromURL`, segments it and refines each kept class mask; `drawSegment` no longer blurs. Throwaway Node check (step edge, mask 8 px off on a 2000 px row): border lands on the true edge, the wrong band fades instead of staying solid, flat full masks stay unchanged. Worker checked in the browser on two sample photos (about 10 s each including model load). Errors larger than the radius are only softened, not removed. Phase 6 complete. Client type check passes. Worker checked in the browser on a sample photo (6 classes in about 17 s on first load). Client type check passes.
- Save design API (checkpoint 7.1): shared `PaintTrial`, `SaveDesignRequest`, `ProjectSummary`; `Project` gains `trials` and `activeTrialId`. Project documents gain trials, preview picture, `isFavourite` and `savedAt` (defaults, so old projects load). `PUT /api/projects/:id/design` (requireAuth, owner only, zod: 1 to 4 trials, picture from our folder). Server and client type checks pass. Not yet run by the owner.
- List and manage API (checkpoint 7.2): `GET /api/projects` (saved designs, newest save first, `ProjectSummary[]`), `PATCH /api/projects/:id` (name, isFavourite), `POST /api/projects/:id/duplicate` (201, shares pictures), `DELETE /api/projects/:id`; all requireAuth and owner only. Delete and re-save remove Cloudinary pictures no project uses any more (signed destroy with built-in fetch, failures only logged). Server and client type checks pass. Not yet run by the owner.
- Client API layer (checkpoint 7.3): `getProjects`, `saveDesign`, `updateProject`, `duplicateProject`, `deleteProject` and hooks `useProjects`, `useSaveDesign` (uploads the painted picture, then saves), `useUpdateProject`, `useDuplicateProject`, `useDeleteProject`; shared `UpdateProjectRequest`. No screen uses them yet. Client and server type checks pass.
- Preview paint fix: overlapping walls get one coat (the later wall wins), and every wall is shaded against the average light of all walls, so polygon and brush areas match detected ones. Client type check passes. Not yet run by the owner.
- Pixel eraser: an eraser drag rubs out just that area from every visible wall under it (detected, polygon, brush), with Undo. Walls keep the drags in `erased` (saved with the project); brushing again on a brush wall paints back. Client and server type checks pass. Not yet run by the owner.
- Preview save (checkpoint 7.4): Save uploads the painted canvas as JPG and stores the trials; a project reopens with its saved trials (`restoreTrials` repairs them after wall edits). Save, Download and "Save and leave" wait until the photo is painted; a failed save shows an error. Download stays mock until 7.5. Client type check passes. Not yet run by the owner.
- Preview download (checkpoint 7.5): "Download image" saves the painted picture of the open trial as `<project>-<trial>.png`; a failure shows an error. Client type check passes. Not yet run by the owner.
- Dashboard real designs (checkpoint 7.6): cards list saved projects with their painted picture, saved date and colour dots, and open the preview; search, filter and sort work on them; favourite and rename are saved. Error state added. Duplicate, download and delete are disabled until 7.7. Client type check passes. Not yet run by the owner.
- Dashboard actions (checkpoint 7.7): duplicate, delete with Undo (sent when the message closes or the page is left) and PNG download of the saved picture work. Phase 7 complete. Client type check passes. Not yet run by the owner.
- Admin colours API (checkpoint 8.1): `GET /api/colours/all`, `POST /api/colours`, `PUT /api/colours/:id`, `DELETE /api/colours/:id` (admin only; zod-checked, a taken brand code gives 409). Delete returns the hidden colour when a saved design uses it, or null when it was deleted. Library, picker and favourites filter to Active. `requireAuth`/`requireAdmin` import the user repository by file to avoid a circular import. Client and server type checks pass. Not yet run by the owner.
- Admin Colours page (checkpoint 8.2): the page lists every colour from the API and adds, edits and removes them (`useAllColours`, `useSaveColour`, `useDeleteColour`; writes refresh the library and picker too). The form gained colour family chips, requires brand code, family and a finish, uses the library categories as tags, stays open while saving and shows the server's message when refused. Remove says whether the colour was removed or hidden. New shared `AdminLoadError` (load error with Try again) for the admin pages. Mock colours removed; the Saved designs mock keeps its own colour names until 8.4. Client type check passes. Not yet run by the owner.
- Admin users (checkpoint 8.3): `GET /api/users` (admin only) returns every account, newest first, with the number of projects it owns (unsaved ones too; one grouped count). The Users page reads it through `useUsers`: real role, joined date and total, and the "We couldn't load the users" alert with Try again. No "No users yet" state, because the admin is always in the list. The mock owners moved to `ADMIN_DESIGN_OWNERS` until 8.4. Client and server type checks pass. Not yet run by the owner.
- Admin saved designs (checkpoint 8.4): `GET /api/projects/all` (admin only, declared before `/:id`) returns every saved design, newest first, with the owner's id, name and email; a design whose owner is gone is left out. The page reads it through `useAllDesigns`, with colour names from `useAllColours`: real picture, date and dots, owner options from the list, search also by owner email, load error and "No saved designs yet". "Open picture" opens the saved picture in a new tab. `EmptyState` can go without a button and the open `AdminSelect` list scrolls. All mock designs, owners and colours removed. Client and server type checks pass. Not yet run by the owner.
- Settings API and page (checkpoint 8.5): one `Settings` document (fixed id) with app name (1 to 40 characters), upload limit (whole number, 1 to 10 MB), allowed types (JPG, PNG, WebP; at least one) and default finish. `GET /api/settings` is public and returns the defaults (Tonal, 10 MB, JPG and PNG, Matte) until the first save; `PUT` is admin only. The page loads and saves through `useSettings` and `useSaveSettings`, with field errors, server error, spinner and load error; Reset fills in the defaults, stored on Save. The app does not follow the settings yet (8.6). The defaults exist on both sides (`shared/` is type-only). Client and server type checks pass. Not yet run by the owner.
- Settings applied (checkpoint 8.6): the logo and footer show the app name (`useAppName`: blank while loading, "Tonal" if it cannot load, long names cut). The Upload page takes its picker types, checks, messages and file rules from the settings; the sample room skips the size limit and hides when JPG is off. A design without saved trials starts with the default finish. The upload signature allows JPG, PNG and WebP; `createProject` answers 400 for a type that is switched off, read from the Cloudinary URL. The size is checked in the browser only. Settings are cached for 5 minutes. How to Use and Landing texts no longer name types or sizes. Client and server type checks pass. Not yet run by the owner.
- Activity and sessions recorded (checkpoint 8.7): new server `activity` feature. The `activities` collection logs "upload" (project created), "save" (first save of a design) and "join" (register) with the user, the project name at that moment and the time; duplicates and later saves add nothing. `requireAuth` updates the user's open session or starts a new one after a 30-minute gap; the session id is user plus 30-minute slot, so requests sent together cannot start two. Sessions are removed 90 days after they were last seen. Failures are logged and never fail the request. Known limits: painting sends no requests, so session times read a little low; the sample room counts as an upload. Nothing shows on screen until 8.8. Server type check passes. Not yet run by the owner.
- Overview done (checkpoint 8.8): `GET /api/overview` (admin only) returns uploads, first saves, active users and average session time for the last 30 days and the 30 before them, saves per day (30), uploads per 7 days (10) and the 6 newest events; MongoDB does the counting and empty days are 0. The page shows them with trends ("Nothing to compare yet" when the previous period is empty), a chart scale that follows the data, load error and "No activity yet". Mock numbers removed. Known limits: days are UTC days, a visit with one request counts as a 0-second session, no live updating. Client and server type checks pass; periods, empty days, trends, chart scale and time texts were checked with a throwaway script, the database queries were not. Phase 8 (Admin) complete. Not yet run by the owner.
- Cleanup and guide text (checkpoint 9.1): How to Use now mentions the detected areas and the eraser (step 2, a tip and an answer). Removed the unused `icons.svg` and fixed the line endings of the 17 files that failed the Prettier check (CRLF to LF, no code change). The 3 lint warnings stay (deliberate code). Not yet reviewed in the browser by the owner.
- Signed-in visitors and logout (checkpoint 9.2): Landing shows the app header when signed in. Opening `/auth` while already signed in goes to the Dashboard (`/admin` for admins) through the new `useAuthRedirect`; signing in or registering on the page, and a running logout (`isLoggingOut` from `useAuth`), do not trigger it. Logout also removes the cached projects, colours, users and overview, so the next person on the same browser does not see them. Client type check, lint and Prettier pass. Not yet run by the owner.
- Server ready for production (checkpoint 9.3): both rate limits live in `common/middleware/rate-limit.middleware.ts`: `apiLimiter` (300 requests per 15 minutes, as before) and the new `loginLimiter` on `POST /api/auth/login` (10 failed sign-ins per 15 minutes per address; successful ones do not count). In production `trust proxy` is 1, so each visitor is counted by their own address behind Vercel. Known limits: counts are in memory (reset on restart, separate per Vercel instance), and people behind one address share the 10 tries. Server type check and Prettier pass; a throwaway script confirmed the 11th failed login gets 429, other routes still answer, and production counts addresses separately. Not yet run by the owner.
- Responsive fixes (checkpoint 9.4): the 8 public and user pages were checked in the browser at 1440, 1024, 768 and 390 px and compared with the designs. Fixed: tight line height of large headings on Landing and Auth, the misplaced colour strip on their colour card, the cut-off logo in the signed-out header on phones, squeezed search on the Dashboard and Colour Library, full-width "New project", "Continue" and an icon-only Download on phones, stretched help cards on Upload at tablet size, and the Landing text "on the right" (now "in the preview"). The changed pages were checked again in the browser, phone fixes also at 360 px. The admin pages were not checked. Client type check, lint and Prettier pass. Not yet reviewed by the owner.
- README and API docs (checkpoint 9.5): new root README (features, stack, setup, deployment steps not yet tried, known limits), `server/README.md` and `docs/API.md`; the Vite template in `client/README.md` is replaced. Written from the code; the 26 routes match the 26 rows of the API tables. Prettier passes. Not yet reviewed by the owner.
- Vercel config (checkpoint 9.6): new root `vercel.json` (Vercel Services: `client` and `server` on one address, `/api` to the server, entrypoint `src/index.ts`); README deployment steps updated. Not deployed yet: the owner runs the preview.
- Save step removed (owner request, after deployment): the progress bar has 3 steps (Upload, Select, Paint). Saving works as before; Landing and How to Use still describe it.
- Live check (checkpoint 9.7): https://tonal-paint.vercel.app is deployed from `main` with Vercel Services. Passed in the browser: public pages and reloads, `/api/health`, settings, sign-in by the owner, reload on the Dashboard, sample room upload, area detection (9 areas), painting, save, download, delete, logout, and a `token` cookie with `HttpOnly`, `Secure` and `SameSite=Lax`. The test design was deleted. Found: `CLIENT_ORIGIN` in Vercel is `http://tonal.netlify.app`; the site works because the client and API share one address, but the owner should correct it. Not checked: admin pages and the login rate limit.
