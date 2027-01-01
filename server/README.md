# Server

The API of the Smart Wall Paint Visualizer: Express 5, TypeScript, Mongoose. Endpoints are listed in [docs/API.md](../docs/API.md).

## Scripts

| Command                 | Does                                       |
| ----------------------- | ------------------------------------------ |
| `npm run dev`           | Start with reload on change                |
| `npm run build`         | Type check and compile to `dist/`          |
| `npm start`             | Run the compiled server                    |
| `npm run seed:admin`    | Create the admin account from the env      |
| `npm run seed:colours`  | Add the starter colours to an empty table  |
| `npm run seed:patterns` | Add the starter patterns to an empty table |
| `npm run seed:options`  | Add the starter lists to an empty table    |

## Environment

Read from `server/.env` when the file exists, otherwise from the real environment. The server stops at start if a value is missing or wrong.

| Variable                | Required | Default                 | Meaning                                                                            |
| ----------------------- | -------- | ----------------------- | ---------------------------------------------------------------------------------- |
| `NODE_ENV`              | no       | `development`           | `production` sends the cookie over HTTPS only and trusts one proxy for the address |
| `PORT`                  | no       | `5000`                  | Port to listen on                                                                  |
| `CLIENT_ORIGIN`         | no       | `http://localhost:5173` | Origin allowed by CORS                                                             |
| `MONGODB_URI`           | yes      |                         | MongoDB connection string                                                          |
| `JWT_SECRET`            | yes      |                         | Signs the session token, 32+ characters                                            |
| `CLOUDINARY_CLOUD_NAME` | yes      |                         | Cloudinary cloud                                                                   |
| `CLOUDINARY_API_KEY`    | yes      |                         | Cloudinary key                                                                     |
| `CLOUDINARY_API_SECRET` | yes      |                         | Cloudinary secret, never sent to the browser                                       |
| `ADMIN_NAME`            | no       | `Admin`                 | `seed:admin` only                                                                  |
| `ADMIN_EMAIL`           | seed     |                         | `seed:admin` only                                                                  |
| `ADMIN_PASSWORD`        | seed     |                         | `seed:admin` only, 8+ characters                                                   |

## Layout

| Path                  | Holds                                              |
| --------------------- | -------------------------------------------------- |
| `src/index.ts`        | Connects to MongoDB, then listens                  |
| `src/app.ts`          | Middleware and routers                             |
| `src/common/`         | Env and database config, errors, middleware, utils |
| `src/features/<name>` | One folder per feature                             |
| `src/scripts/`        | Seed scripts                                       |

Features: `auth`, `users`, `colours`, `patterns`, `options`, `projects`, `settings`, `activity`.

## Layers

A request goes through these files of its feature:

1. `*.route.ts`: paths and access (`requireAuth`, `requireAdmin`, rate limit).
2. `*.controller.ts`: checks input with a Zod schema from `dto/`, calls the service, sends the response with `sendResponse`.
3. `*.service.ts`: the rules.
4. `*.repository.ts`: database queries.
5. `*.model.ts`: the Mongoose schema.

Services throw `HttpError`; `errorHandler` turns it, and any Zod error, into the common response.

## Collections

| Collection   | Holds                                                                                   |
| ------------ | --------------------------------------------------------------------------------------- |
| `users`      | Name, email, password hash, role, favourite colour and pattern ids                      |
| `patterns`   | Name (unique), description, kind, style, image, status                                  |
| `colours`    | Name, brand code (unique), hex, brand, family, rooms, finishes, status                  |
| `options`    | The admin's lists: brands, colour families (with dot colour), category tags, styles     |
| `projects`   | Owner, photo, walls, trials, preview picture, favourite, saved date (empty until saved) |
| `settings`   | One document: app name, upload limit, allowed file types, default finish                |
| `activities` | Uploads, first saves and new accounts, for the admin overview                           |
| `sessions`   | Start and last seen time of each visit; a 30 minute gap starts a new one; kept 90 days  |
