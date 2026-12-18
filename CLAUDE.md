# Smart Wall Paint Visualizer

A web app where users upload a room photo, select wall areas, and preview paint colours on them before painting. MERN stack in TypeScript, in one monorepo.

## Project documents (read when needed)
- `docs/DOCUMENT.md`: product requirements and source of truth. Read it before any decision about features, scope, data or pages. If a request conflicts with it, ask the owner.
- `docs/PLAN.md`: phased build plan. Read it to see which phase we are in and what comes next. Do not build work from a later phase unless asked.
- `docs/RULES.md`: coding, naming, folder and git rules. Read it before writing or changing any code, and follow it.
- `docs/design/`: ui designs. Generate UI according to given here.

## Stack and layout
- `client/`: React, TypeScript, Vite, TailwindCSS
- `server/`: Express, TypeScript
- Planned later, not set up yet: MongoDB Atlas free tier, Cloudinary free tier, Vercel deploy
- First versions are local-only and backendless. Do not add APIs, env files, a database or cloud services unless asked.

## Working rules
- Work happens on the `development` branch. Never commit, push, branch or open a PR.
- Do only what is asked. Do not add features, files or setup beyond the request.
- Keep these untouched unless told otherwise: `.claude/`, `docs/`, `.mcp.json`, `.gitignore`, and backend setup.
- Do not run or verify the app. After making changes, say the changes are made and list what the owner should check.
- Follow `docs/RULES.md` for style: arrow functions, PascalCase components, camelCase variables, `.type.ts` style suffixes, one component per file, pages as `pages/<PageName>/index.tsx` with parts in `components/`.
- Reuse code where it stays simple. Do not force reuse that makes code complex.
- Remove unused code and files in the same change that makes them unused.
- Ask the owner when a decision is unclear. Prefer a short question over a guess.
