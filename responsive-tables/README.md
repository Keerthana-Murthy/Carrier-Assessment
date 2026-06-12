# Carrier Assessment Responsive Tables

A responsive React application for viewing carrier assessment and
troubleshooting data from Excel workbooks. Desktop layouts use searchable
tables, while mobile layouts use expandable sections and cards.

The `DISPLAY` column is rendered with the bundled seven-segment font.

## Features

- Responsive desktop and mobile layouts
- Searchable data tables
- Expandable mobile sections
- Excel workbook loading in the browser
- Seven-segment styling for `DISPLAY` values
- Static production build suitable for GitHub Pages

## Technology

- React
- TypeScript
- Vite
- Tailwind CSS
- SheetJS (`xlsx`)

## Repository Layout

The Git repository is `Carrier-Assessment`, and this Vite application is in
the `responsive-tables` subdirectory:

```text
Carrier-Assessment/
├── .github/
│   └── workflows/
│       └── deploy.yml
└── responsive-tables/
    ├── public/
    ├── src/
    ├── package.json
    └── vite.config.ts
```

Important application paths:

```text
public/
├── 7segment.woff
├── component_test_steps.xlsx
├── main_menu.xlsx
├── status_codes.xlsx
└── system_status.xlsx

src/
├── components/
├── data/description.json
├── pages/Home.tsx
└── utils/excelReader.tsx
```

## Prerequisites

- Node.js 20.19 or newer (Node.js 22 LTS is recommended)
- npm
- Git

## Local Development

Run these commands from the `responsive-tables` directory:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Available Commands

```bash
npm run dev       # Start the Vite development server
npm run build     # Type-check and create the production build in dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

The current lint configuration reports existing `no-explicit-any` violations
in the data-loading and table types. These should be resolved before lint is
used as a required deployment check.

## Updating Application Data

The application reads the first worksheet from each workbook in `public/`.
Replace the relevant file while preserving its filename:

| File | Application section |
| --- | --- |
| `status_codes.xlsx` | Status Code Table |
| `system_status.xlsx` | Menu Navigation: System Status |
| `main_menu.xlsx` | Menu Navigation: Main Menu |
| `component_test_steps.xlsx` | Component Test |

Requirements:

- Keep the column headings in the first worksheet.
- Keep the display column heading exactly `DISPLAY` to use the seven-segment
  font.
- Preserve the expected filenames unless the paths in `src/pages/Home.tsx`
  are also updated.
- Empty cells are supported and are read as empty strings.

Section descriptions and footer text are stored in
`src/data/description.json`.

## Production Build

Create and preview a production build:

```bash
npm run build
npm run preview
```

Vite writes the deployable static files to `dist/`. Do not commit `dist/`
when deploying with GitHub Actions.

## GitHub Pages Deployment

The repository is:

```text
https://github.com/Keerthana-Murthy/Carrier-Assessment
```

The expected GitHub Pages URL is:

```text
https://keerthana-murthy.github.io/Carrier-Assessment/
```

### 1. Set the Vite base path

Update `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Carrier-Assessment/",
  plugins: [react()],
});
```

### 2. Make public asset paths base-aware

GitHub Pages hosts this project below `/Carrier-Assessment/`. Workbook URLs
are constructed at runtime, so Vite cannot rewrite their current
root-relative paths automatically.

In `src/pages/Home.tsx`, define:

```ts
const publicAsset = (fileName: string) =>
  `${import.meta.env.BASE_URL}${fileName}`;
```

Use it for every workbook:

```ts
await readExcel(publicAsset("component_test_steps.xlsx"));
await readExcel(publicAsset("main_menu.xlsx"));
await readExcel(publicAsset("status_codes.xlsx"));
await readExcel(publicAsset("system_status.xlsx"));
```

No font-path change is required. After `base` is configured, Vite rewrites
the existing `/7segment.woff` CSS URL to
`/Carrier-Assessment/7segment.woff` during the production build.

### 3. Add the GitHub Actions workflow

Create `.github/workflows/deploy.yml` at the `Carrier-Assessment` repository
root, not inside `responsive-tables`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest

    defaults:
      run:
        working-directory: responsive-tables

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: responsive-tables/package-lock.json

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Configure Pages
        uses: actions/configure-pages@v5

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: responsive-tables/dist

      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

### 4. Commit and push

Run these commands from the `Carrier-Assessment` repository root:

```bash
git add responsive-tables .github
git commit -m "Configure application and GitHub Pages deployment"
git push origin main
```

### 5. Enable Pages

1. Open the repository on GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and confirm that the deployment succeeds.

Every subsequent push to `main` will trigger another deployment. A deployment
can also be started manually from the Actions tab because the workflow
includes `workflow_dispatch`.

## Troubleshooting

### The page loads but tables are empty

Open the browser developer tools and check the Network tab for workbook 404
responses. Confirm that the Vite `base` and workbook paths follow the GitHub
Pages instructions above.

### The `DISPLAY` values do not use the seven-segment font

Confirm that:

- `public/7segment.woff` exists.
- The font request does not return 404.
- The workbook column is named exactly `DISPLAY`.

### GitHub Actions cannot find `package-lock.json`

Confirm that the workflow uses:

```yaml
cache-dependency-path: responsive-tables/package-lock.json
```

and that `defaults.run.working-directory` is `responsive-tables`.

### Changes are not visible after deployment

Confirm that the latest Pages workflow completed successfully, then perform a
hard refresh to clear cached JavaScript and CSS.

## Deployment References

- [Vite static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)
- [GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
