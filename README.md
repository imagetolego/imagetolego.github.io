# imagetolego.com

Static GitHub Pages site comparing online tools that turn an image into a buildable 3D brick model.

- `index.html`: page content (summary, method, related and excluded tools, footer disclaimer)
- `assets/tools.js`: tool data and ratings. Edit this file to add or update a tool.
- `assets/app.js`: renders the cards and handles sorting (random by default; `#sort=price` and similar in the URL also work) and click tracking
- `CNAME`: custom domain

## Setup

1. **Pages:** Repo Settings → Pages → Deploy from branch → choose the branch and `/ (root)`. Set the custom domain to `imagetolego.com` and turn on "Enforce HTTPS".
2. **DNS:** at your registrar, add `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus a `CNAME` for `www` pointing to `imagetolego.github.io`.
3. **Analytics (GoatCounter, free, no cookies):** sign up at https://www.goatcounter.com/signup with the code `imagetolego`. If you pick a different code, update the `data-goatcounter` URL in `index.html`. Page views are counted automatically. Outbound clicks show as events named `outbound-<tool>`, and sort changes as `sort-<mode>`.
