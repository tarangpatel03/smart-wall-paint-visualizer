# Smart Wall Paint Visualizer

**See a paint colour on your own wall before you buy the paint.**

**Try it: https://tonal-paint.vercel.app**

This website lets you take a photo of your room, choose a wall, and "paint" it on screen. You can try as many colours as you like, without opening a single tin.

## Why use it?

Picking a wall colour is hard. A small sample card or a shop display does not show how a colour will look in your room, with your light and your furniture. A wrong choice means spending money and time painting again.

With this website you can:

- see the colour on your own walls, not on a picture of someone else's home
- compare several colours before you decide
- show the result to family, friends or your painter

## Who is it for?

- **Home owners and tenants** planning to repaint
- **Interior designers and painters** showing ideas to a customer
- **Paint shops** helping a customer choose

## How it works

1. **Create an account** and sign in.
2. **Upload a photo** of your room. No photo ready? Use the sample room.
3. **Select your walls.** Tap an area the website found in your photo, or draw around the wall yourself.
4. **Pick colours** and watch the wall change. Slide between "before" and "after" to compare.
5. **Save or download** your design, to come back to later or to share.

## What you can do

- Browse a library of paint colours from Sherwin-Williams, Behr and Benjamin Moore, and keep your favourites
- Give each wall its own colour
- Add a pattern or wallpaper to a wall, then change its size, angle and fit (and the colour of a printed pattern)
- Choose a matte, satin or gloss finish, and make the colour stronger or lighter
- Keep up to 4 versions of the same room side by side
- Rename, copy, delete or mark your saved designs as favourites

The website also has a private area for its administrator, who manages the colours, patterns, settings and the lists of brands, colour families, category tags and pattern styles, and can see users and their saved designs.

## Tips for a good result

- Take the photo in daylight, or with the lights on
- Stand facing the wall and hold your phone level
- Keep the whole wall in the picture

## Good to know

- **The preview is a guide, not a promise.** Lighting, your screen and the wall's texture all change how a colour looks. Test a small sample on the wall before painting the whole room.
- **Your photos:** only upload photos you took or have permission to use. They are stored online with your account's designs.
- The first time the website looks for walls in a photo, it may take a little longer while it gets ready.
- There is no "forgot password" option yet, so keep your password safe.

---

## For developers

The rest of this page is for people who want to run or change the code.

### Stack

| Part      | Used                                                              |
| --------- | ----------------------------------------------------------------- |
| Client    | React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query, axios |
| Server    | Node, Express 5, TypeScript, Mongoose, Zod                        |
| Data      | MongoDB Atlas                                                     |
| Photos    | Cloudinary                                                        |
| Sign in   | JWT in an httpOnly cookie, passwords hashed with bcrypt           |
| Detection | Transformers.js with a SegFormer model, in a web worker           |

### Folders

| Folder    | Holds                                                            |
| --------- | ---------------------------------------------------------------- |
| `client/` | The web app. See [client/README.md](client/README.md)            |
| `server/` | The API. See [server/README.md](server/README.md)                |
| `shared/` | TypeScript types used by both (types only)                       |
| `docs/`   | Requirements, plan, rules, progress, designs, [API](docs/API.md) |

### Local setup

You need Node 22.22 or newer, a MongoDB Atlas database and a Cloudinary account (both have free tiers).

1. Install the packages:

   ```sh
   cd server
   npm install
   cd ../client
   npm install
   ```

2. In both `server/` and `client/`, copy `.env.example` to `.env` and fill in the values. The variables are listed in the two READMEs.

3. In `server/`, add the first admin account, the starter lists (brands, colour families, category tags, pattern styles), the 34 starter colours and the 12 starter patterns. The commands change nothing if the data already exists.

   ```sh
   npm run seed:admin
   npm run seed:options
   npm run seed:colours
   npm run seed:patterns
   ```

4. Start the server and the client, each in its own terminal:

   ```sh
   cd server
   npm run dev
   ```

   ```sh
   cd client
   npm run dev
   ```

5. Open http://localhost:5173.

### Deployment

> The live site is deployed this way from `main`.

The client and server go to one Vercel project with one address. Two separate addresses would stop the sign-in cookie from being sent. The root `vercel.json` sets this up with Vercel Services (beta).

1. In Atlas, allow network access from `0.0.0.0/0`, because Vercel has no fixed address. The database is then protected only by its password, so use a strong one.
2. Make sure `main` has `vercel.json`, then import the repository into Vercel. Keep the repository root as the root directory, choose the `Services` preset and leave the build settings alone. Without `vercel.json` on `main` there is no Deploy button.
3. Set these environment variables for both Production and Preview:

   | Variable                                                               | Value                        |
   | ---------------------------------------------------------------------- | ---------------------------- |
   | `VITE_API_URL`                                                         | `/api`                       |
   | `CLIENT_ORIGIN`                                                        | the address of the live site |
   | `MONGODB_URI`                                                          | your Atlas connection string |
   | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | from Cloudinary              |
   | `JWT_SECRET`                                                           | a new secret, 32+ characters |

   Do not add `NODE_ENV`.

4. Click Deploy. Later, a push to `development` makes a preview and a push to `main` updates the live site.
5. For a new database, run the four seed commands from your machine against it.

### Known limits

- Rate limit counts are kept in memory: they reset on restart, and each server instance counts on its own.
- People behind one network address share the 10 failed sign-in tries.
- There is no password reset.
- Satisfaction feedback from the requirements is not built.
- The admin lists load everything at once, without pages.
- The admin's saved designs filter treats owners with the same name as one.
- A photo that is uploaded but never becomes a project stays in Cloudinary.
- There are no automated tests.
- The first use of area detection downloads a model of about 29 MB.
