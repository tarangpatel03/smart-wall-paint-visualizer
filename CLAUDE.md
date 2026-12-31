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

## Working rules
- Work happens on the `development` branch. Never commit, push, branch or open a PR.
- Never create, edit, move or delete files with terminal commands. Use the edit tools only, so every change is shown to me to check and approve.
- Do only what is asked. Do not add features, files or setup beyond the request.
- Keep these untouched unless told otherwise: `.claude/`, `docs/`, `.mcp.json`, `.gitignore`.
- Do not run or verify the app. After making changes, say the changes are made and list what the owner should check. Test app only when asked to check.
- Follow `docs/RULES.md` for style: arrow functions, PascalCase components, camelCase variables, `.type.ts` style suffixes, one component per file, pages as `pages/<PageName>/index.tsx` with parts in `components/`.
- Barrels: every code folder has an `index.ts` (`export * from './File'`). Import from the folder (`@/components/ui`), never the file. Siblings in the same folder import by file (`./Button`). A page's `index.tsx` imports its parts from `./components`. Update `index.ts` whenever a file is added or deleted.
- Shared components: a component used by more than one page lives in `src/components/` (`ui/` or `layout/`). Pages never import from another page's `components/`; move the component instead.
- Reuse code where it stays simple. Do not force reuse that makes code complex.
- Remove unused code and files in the same change that makes them unused.
- Never assume anything. If you have any question or a decision is unclear, ask the owner right away.

## Working process (strict)
1. When asked to plan, only plan. Do not edit any file in plan mode.
2. The plan must list every file to create or change with its FULL path, and one line on what changes in each.
3. After the plan, STOP and wait for my explicit approval. Do not start on your own.
4. Never create many files in one go. Do not continue to the next step until I say so.
5. Do not commit or push. Do not run or verify the app.

## Reporting (keep output tiny)
- After finishing a task, reply with ONE short line, e.g. `Landing hero done. Please review.`
- No code blocks, diffs, file lists, recaps or explanations unless I ask ("explain", "details", "why").
- Add ONE extra line only if you changed something outside the request, skipped a check, or found a risk.
- Blocked or need a decision: ask ONE short question. Don't narrate between tool calls.

## Multi-step goals (checkpoints)
- Break the goal into numbered checkpoints (1.1, 1.2, ...) and show the list first. Wait for my OK. Progress is tracked in docs/PROGRESS.md.
- After each checkpoint, stop and reply exactly: `Checkpoint 1.3 done. Proceed to 1.4 (<name>)?`
- Do not start the next checkpoint until I say yes. Do not commit unless I ask.
- Create or change only the files listed in the approved plan.

## Checkpoint workflow
- "Plan checkpoint X.Y": read docs/DOCUMENT.md, docs/PLAN.md, docs/RULES.md and the matching design in docs/design/. Plan only that checkpoint. List every file to create or change with its FULL path and one line on what changes. List manual steps I must do. Show the plan, then STOP and wait for my approval. Edit nothing.
- "Proceed with checkpoint X.Y": follow the plan I approved in this conversation. If there is no approved plan, say so and stop. Do only that checkpoint, update docs/PROGRESS.md, then reply with the checkpoint line.
- Never start building from a request that only says "plan".
