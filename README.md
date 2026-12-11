# RHINO MASTER COMPANY (`rhinomaster.net`)

Official website for **RHINO MASTER COMPANY (ក្រុមហ៊ុន រីណូម៉ាស្ទ័រ)** — Agrochemical & Fertilizer products for Cambodia.

## Structure
- `index.html` — Bilingual (Khmer / English) responsive website
- `styles.css` — Emerald & Harvest Gold theme styling
- `app.js` — Product catalog, search/filter, crop management guide, and i18n
- `assets/images/` — Official brand logo (`rhino-master-logo.png`, `favicon.png`) and product/hero photography
- `CNAME` — Custom domain configuration (`rhinomaster.net`) for GitHub Pages

## GitHub Pages & Custom Domain (`rhinomaster.net`) Setup
1. Push this repository to GitHub (`sirkakratana-ops/rhinomaster.net`) on the `main` branch.
2. In GitHub Repository **Settings → Pages**:
   - **Source**: Deploy from a branch → `main` / `/ (root)`.
   - **Custom domain**: `rhinomaster.net` (automatically read from `CNAME`).
   - Enable **Enforce HTTPS** once DNS propagates.
3. Update DNS records at your domain registrar for `rhinomaster.net`:
   - Four `A` records pointing `@` to GitHub Pages IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Optional `CNAME` record for `www` pointing to `sirkakratana-ops.github.io`.
