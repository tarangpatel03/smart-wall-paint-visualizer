# Design Brief: Smart Wall Paint Visualizer

Paste this into Claude Design. Source of truth for features: DOCUMENT.md.

## Product
A responsive web app where users upload a room photo, select wall areas with brush or polygon tools, apply a paint colour with opacity and finish, compare before and after, and save or download the result. Admin users manage colours and see simple usage numbers.

## Audience
Home owners, interior designers, painters and paint retailers. Mostly non-technical. The app must feel simple and friendly.

## Visual direction: "Calm Gallery meets Fresh Home"
- Warm off-white backgrounds, soft greys, one deep teal accent, and a few soft pastel highlights.
- The interface stays neutral so paint colours are the stars. Never let UI colours compete with the swatches.
- Rounded cards, generous spacing, friendly but clean typography, light illustrations on empty states and the landing page.
- Light mode only for now. Design with colour tokens so dark mode can be added later.
- TailwindCSS implementation. Keep components simple and reusable.

## Devices
- Mobile, tablet (portrait and landscape) and desktop must all work.
- Large touch targets, especially for polygon points and sliders.
- Editor layout: desktop has a large canvas with a side panel for colours and controls. Tablet landscape is similar with a collapsible panel. Tablet portrait and mobile use the canvas on top with a bottom sheet or tab bar for tools and colours.

## Pages
1. **Landing:** headline, "Try it" button, how-it-works in 3 to 4 steps, before/after samples, short feature list, footer.
2. **Login and Register:** simple forms with clear errors.
3. **Dashboard / Saved Designs:** grid of project cards (thumbnail, name, date), New Project button, favourites, empty state.
4. **Upload (step 1):** drag-and-drop for JPG/PNG, tips for a clear photo, ownership notice.
5. **Wall Selection (step 2):** canvas with brush and polygon tools, undo, redo, clear, edit points.
6. **Colour Preview (step 3, main editor):** canvas, colour palette with search and category tags, opacity and finish controls, dual-tone, before/after slider, save and download.
7. **Colour Library:** browse by brand, category and finish, with favourites.
8. **Admin Panel:** colour management (add, edit, remove), user list, saved designs, settings, and a simple KPI page (images uploaded, designs saved, sessions).
9. **How to Use and Disclaimer:** short guide and a note that results vary with lighting, screen and wall texture.

Pages 4 to 6 form one editor flow with a persistent step bar: Upload, Select, Paint, Save.

## Key UI rules
- Show colour swatch, name and code wherever a colour appears.
- Show a short lighting disclaimer near the preview.
- Clear loading, empty and error states on every page.
- Version 1 has solid colours only. Patterns and wallpapers come later, so leave room in the palette UI for a Patterns tab, but do not design it now.
- Out of scope: AI wall detection, AR camera, payments, native mobile app.
- No brand name or logo yet. Use a simple placeholder wordmark.

## What to produce
1. Colour tokens, typography and component styles.
2. Desktop, tablet (both orientations) and mobile screens for the pages above.
3. The editor layouts in particular.
