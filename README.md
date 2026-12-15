# Let Us Simulation

An interactive STEM virtual laboratory built with **Astro.js**, **HTML5**, **CSS3**, and **JavaScript**, designed for static hosting on **Cloudflare Pages** at `https://letussimulation.com`.

## Project Structure

```text
letussimulation/
├── astro.config.mjs          # Astro config (static output, trailingSlash: always)
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── thumbnails/           # Preview images/SVGs for simulation cards
│   └── labs/                 # Self-contained simulation folders (iframe targets)
│       ├── precision-protractor/
│       │   └── index.html
│       └── wavelab-shm-pro/
│           └── index.html
├── src/
│   ├── components/           # Navbar, Footer, SimulationCard, SimulationWorkspace
│   ├── data/
│   │   └── simulations.json  # Central simulation registry
│   ├── layouts/
│   │   └── BaseLayout.astro  # SEO, Open Graph, JSON-LD, theme initialization
│   ├── lib/
│   │   └── simulations.ts    # Typed registry helpers
│   ├── pages/
│   │   ├── index.astro       # Homepage
│   │   ├── about.astro       # About & mission
│   │   ├── contact.astro     # Direct contact page
│   │   └── simulations/
│   │       ├── index.astro   # Simulation library (search, filter, sort)
│   │       └── [slug].astro  # Dynamic individual simulation pages
│   └── styles/
│       └── global.css        # Light & dark theme design system
└── tools/                    # Original supplied simulation source files
```

## Running Locally

Install dependencies and start the Astro development server:

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:4321/`.

## Adding a New Simulation

Let Us Simulation is completely data-driven via `src/data/simulations.json`. You do **not** need to edit the homepage, navigation, or library page when adding a new simulation:

1. **Create a simulation folder** inside `public/labs/<slug>/`:
   - Place the simulation's `index.html` and any relative CSS, JS, images, fonts, or 3D models inside that folder.
   - Keep asset paths relative (e.g., `./script.js`, `./assets/model.glb`) so the simulation remains self-contained inside its iframe.
2. **Add a thumbnail** (recommended `16:9` aspect ratio) inside `public/thumbnails/<slug>.svg` (or `.png` / `.webp`).
3. **Register the simulation** by appending an entry to `src/data/simulations.json`:

```json
{
  "id": "my-new-sim",
  "name": "My New Simulation",
  "slug": "my-new-sim",
  "subject": "Physics",
  "category": "Mechanics",
  "shortDescription": "Concise summary shown on library cards.",
  "detailedDescription": "Full educational overview shown on the simulation page.",
  "difficulty": "Intermediate",
  "thumbnail": "/thumbnails/my-new-sim.svg",
  "simulationPath": "/labs/my-new-sim/index.html",
  "status": "available",
  "featured": true,
  "recommendedLandscape": true,
  "workspaceHeight": "780px",
  "tags": ["Mechanics", "Kinematics"],
  "learningObjectives": ["Objective 1", "Objective 2"],
  "instructions": ["Step 1", "Step 2"],
  "concepts": [
    {
      "title": "Core Principle",
      "formula": "F = m * a",
      "explanation": "Brief explanation of the underlying principle."
    }
  ]
}
```

4. **Rebuild & Audit**: Run `npm run build && npm run audit:seo`. Astro will automatically generate `/simulations/my-new-sim/`, update the Simulation Library, update subject filters, and include the new URL in `sitemap.xml` (unless `"indexable": false` is set).

> Note: Only entries with `"status": "available"` (and `"indexable": true`, the default) are published in `sitemap.xml`.

## Building & Auditing for Production

```bash
npm run build
npm run audit:seo
```

This generates the static site in `dist/`, including `sitemap.xml`, and runs the automated technical SEO audit (`scripts/audit-seo.mjs`).

You can preview the production build locally with:

```bash
npm run preview
```

## Deploying to Cloudflare Pages

1. Connect this repository to **Cloudflare Pages**.
2. Set the build configuration:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Deploy. All routes and simulations are static files served directly from Cloudflare's edge network.
