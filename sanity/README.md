# WordOptique — Sanity CMS Setup (Dynamic Catalog & HD Images)

Your `/catalogue-pro` page automatically reads live products and high-resolution images from **Sanity CMS** via Sanity's global CDN (`apicdn.sanity.io`) and falls back to `src/lib/catalog-data.ts` until connected.

## 1. Create a free Sanity Studio project
Run in a separate folder (e.g. `wordoptique-studio`):
```bash
npm create sanity@latest -- --dataset production --template clean
```

## 2. Register the WordOptique product schema
Copy `sanity/schemaTypes/catalogProduct.ts` into your Studio's `schemaTypes/` folder and add `catalogProductType` to `schemaTypes/index.ts`.

## 3. Import all 32 existing products in one command
From your Sanity Studio folder:
```bash
npx sanity dataset import /path/to/sanity/seed/catalog-products.ndjson production --replace
```
Now open Sanity Studio (`npm run dev` or deploy with `npx sanity deploy`), open each product, and drag-and-drop your high-resolution packshot photos into **Photo produit HD**. Sanity automatically converts and serves them as crisp WebP/AVIF via its CDN.

## 4. Enable CORS & connect the website
1. In [sanity.io/manage](https://www.sanity.io/manage) → **API → CORS origins**, add your site domain(s) (and `http://localhost:5173` for local dev) — no credentials needed for public published catalog reads.
2. Add these public environment variables (in `.env.local` locally and in Lovable / hosting environment settings):
```env
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
```
Once set, every photo or product update published in Sanity Studio appears live on `/catalogue-pro` with zero code changes or redeploys.
