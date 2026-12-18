# Smart Wall Paint Visualizer: Build Plan

Source of truth: DOCUMENT.md. This plan covers Phase 1 of the product.

## Decisions

- Stack: MERN (MongoDB, Express, React, Node), all in TypeScript
- UI: TailwindCSS
- Database: MongoDB Atlas free tier (512 MB), stores users, projects, colours, wall-selection coordinates and image URLs only
- Image storage: Cloudinary free tier
- Deployment: Vercel (free). Uploads go straight to Cloudinary to stay within serverless request limits
- Repository: one monorepo (`client` and `server` folders)
- First version: solid colours only. Patterns and wallpapers come later
- Analytics: simple KPI page in the admin panel
- Git: nothing is pushed to GitHub until the owner says so

## Phase 0: Setup
- Monorepo with `client` (Vite, React, TypeScript, Tailwind) and `server` (Express, TypeScript)
- Linting, formatting, environment config, Vercel config
- Connect MongoDB Atlas and Cloudinary free accounts

## Phase 1: Auth and roles
- Register and login with JWT, password hashing
- User and Admin roles, protected routes
- Login and Register pages

## Phase 2: Colours
- Colour model (name, HEX/RGB, brand, finishes, category tags, swatch)
- Seed data
- Palette browser with search and category filter
- Favourite colours

## Phase 3: Upload and wall selection
- JPG/PNG upload with validation, stored on Cloudinary
- Canvas editor with brush and polygon tools
- Editable wall selections

## Phase 4: Painting engine
- Apply a solid colour to the selected area with opacity and finish
- Dual-tone walls
- Before and after slider
- Client-side rendering for speed

## Phase 5: Projects
- Multiple design trials per image
- Saved Designs page
- Download painted image as PNG

## Phase 6: Admin
- Colour CRUD
- User list and saved-designs view
- System settings
- Simple KPI page: images uploaded, designs saved, session counts

## Phase 7: Polish and release
- Responsive layout for desktop and tablet
- In-app how-to guide and a lighting and screen-colour disclaimer
- README, setup and deployment notes, API documentation
- Live deployment on Vercel

## Pages (minimum 6-7)
Login, Register, Image Upload, Wall Selection, Colour Preview, Saved Designs, Admin Panel (with KPI page)

## Later
- Patterns and wallpapers
- AI wall detection, 3D previews, lighting simulation, retailer integration

## Risks
- Image processing speed depends on image size, so resize large uploads on the client
- Atlas free tier limit of 512 MB, so store only metadata and URLs
- Vercel serverless limits, so keep uploads out of the API
