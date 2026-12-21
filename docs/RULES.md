# Project Rules

Rules for the Smart Wall Paint Visualizer (MERN, TypeScript). Everyone follows them, including AI helpers.

## 1. Git and code management
- Work happens on the `development` branch. `main` stays stable.
- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`. Keep commits small.
- Nothing is committed or pushed unless the owner says so.
- Run lint and Prettier before every commit. No `console.log`, unused code or unused imports left behind.
- Remove dead code and unused files in the same change that makes them unused.
- Keep a README per app and a short note for each feature or decision in `docs/`.

## 2. Frontend (React, TypeScript, Tailwind)

### Code style
- Use arrow functions for every function.
- TypeScript strict mode. No `any`.
- Named exports only. The exception is a page's `index.tsx`.
- One file holds one component or one page.
- Reuse code as much as possible. If reuse makes the code too complex, do not reuse it.
- Tailwind only. No inline styles. Shared colours and spacing live in the Tailwind config.
- Components stay small and mostly render UI. Logic goes into hooks.
- API calls happen only in services, never inside components.
- Use the `@/` import alias.
- Use absolute(`@/`) import for all the imports except `./<Folder/File Name>` and `../<Folder/File Name>` imports.
- Icons: use `lucide-react` first. Create a custom icon only when Lucide has no fitting one. Never replace a Lucide icon with a custom one.

### Barrel exports
- Every folder that holds code files has its own `index.ts` that re-exports everything public from it (components, hooks, functions, constants, types) using `export * from "./File";`.
- Import from the folder, never the file: `import { Button } from "@/components/ui"`, not `@/components/ui/Button`.
- A parent folder's `index.ts` may re-export child folders. Do not re-export the same name twice.
- Inside the same folder, import siblings directly by file (`./Button`), not through the folder's own `index.ts`, to avoid circular imports.
- Add the export to `index.ts` in the same change that adds a file; remove it when the file is deleted.
- Exception: a page's `index.tsx` keeps its default export and pages are imported from `@/pages/<PageName>`.
- A page's `components/` folder has its own barrel. The page's `index.tsx` imports from it with `./components`, not `@/pages/<PageName>/components`.

### Shared components
- A component used by more than one page lives in `src/components/` (`ui/` for shared UI, `layout/` for layout), not in a page's `components/` folder.
- A page never imports from another page's `components/` folder. When a second page needs a page component, move it (and any part only it uses) to `src/components/` in the same change.

### Naming
- Components, pages and their files: `PascalCase` (`ColorPalette.tsx`).
- Variables and functions: `camelCase`.
- Interfaces and types: `PascalCase` with a clear suffix such as `Props`, `Response`, `Dto`, `State` (`ColorPaletteProps`). No `I` prefix.
- Hooks: `camelCase` starting with `use` (`useProjects.ts`).
- Constants: `UPPER_SNAKE_CASE`.

### File suffixes
- Types: `.type.ts`
- Constants: `.constant.ts`
- Services: `.service.ts`
- Utilities: `.util.ts`
- Hooks use the `use` prefix and need no suffix.

### Folder structure
```
client/src/
  pages/<PageName>/
    index.tsx            combines the page from its parts
    components/          one file per block (<BlockName>.tsx)
  components/ui/         shared UI (Button, Input, ...)
  hooks/
  services/
  utils/
  types/
  constants/
  context/
```

## 3. Backend (Express, TypeScript)

### Structure
- One folder per feature, for example `server/src/features/projects/`.
- Each feature has: `project.route.ts`, `project.controller.ts`, `project.service.ts`, `project.repository.ts`, `project.type.ts`, and a `dto/` or schema file.
- Shared code lives in `server/src/common/` (middleware, errors, utils, config).

### Layers
- Routes only map URLs to controllers.
- Controllers handle the request and response and call services. They never touch the database.
- Services hold the business logic. They never touch `req` or `res`.
- Repositories are the only layer that touches the data store. This keeps the swap from local storage to MongoDB easy.

### Naming
- Files: kebab-case with a role suffix (`create-project.dto.ts`, `project.service.ts`).
- Classes and types: `PascalCase`. Variables and functions: `camelCase`.

### API
- REST with plural nouns (`/api/projects`).
- Use status codes correctly and one consistent error response shape.
- Validate all input with zod.
- Keep secrets in env only. Never log passwords or tokens.
- Use helmet, CORS limited to the client origin, and rate limiting.
- Handle errors in one central error middleware.

## 4. Cleanup
- Before finishing a task: lint passes, formatting is applied, and no leftover debug code remains.
- Delete unused assets and starter files.
- After each change, list what the owner should check. Do not run or verify the app unless asked.
