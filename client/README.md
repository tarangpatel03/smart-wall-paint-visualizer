# Client

The web app of the Smart Wall Paint Visualizer: React 19, TypeScript, Vite, Tailwind CSS 4.

## Scripts

| Command           | Does                            |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start on http://localhost:5173  |
| `npm run build`   | Type check and build to `dist/` |
| `npm run preview` | Serve the built app             |
| `npm run lint`    | Run Oxlint                      |

## Environment

In `client/.env`:

| Variable       | Example                     | Meaning         |
| -------------- | --------------------------- | --------------- |
| `VITE_API_URL` | `http://localhost:5000/api` | Base of the API |

## Layout

| Path                     | Holds                                                 |
| ------------------------ | ----------------------------------------------------- |
| `src/pages/<Page>/`      | One page, with its own parts in `components/`         |
| `src/components/ui/`     | Shared pieces                                         |
| `src/components/layout/` | Headers, sidebar, footer, route guard                 |
| `src/api/`               | axios instance, API calls, query hooks, query keys    |
| `src/hooks/`             | Page logic                                            |
| `src/constants/`         | Texts, routes, endpoints, limits                      |
| `src/utils/`             | Plain functions, including the paint engine           |
| `src/workers/`           | Wall area detection                                   |
| `src/types/`             | Client types; API types are in [`shared/`](../shared) |

Brands, colour families, category tags and pattern styles come from the server (`useOptionLists`), not from constants.

Every folder has an `index.ts`; import from the folder. `@` means `src/`. Theme tokens are in `src/index.css`.

## Area detection

A web worker (`src/workers/segment.worker.ts`) runs the `Xenova/segformer-b2-finetuned-ade-512-512` model with Transformers.js, on WebGPU when the browser has it and on WebAssembly otherwise. The model, about 29 MB, is downloaded on first use. Areas smaller than 1% of the photo are dropped, and each mask's border is moved onto the edges in the photo with a guided filter. The photo is not sent to a server for this.

## Painting

Walls are stored as shapes in percent of the photo: a detected area, a polygon or brush strokes, with erased spots. `src/utils/paintEngine.util.ts` turns them into masks on a canvas, at most 1600 px on the longest side. Where walls overlap, the last one added gets the pixel. Each painted pixel is scaled by how light it is compared with the average of all walls, so shadows and highlights stay.

A wall can also have a pattern, placed by 4 corners in percent of the photo so it follows the wall's perspective. A motif is printed over the paint in a chosen colour, using the image's transparency. A wallpaper replaces the paint. Both keep the same light and shadow.
