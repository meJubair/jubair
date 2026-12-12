# jubair.me

Bilingual (EN/FI) sales site for Jubair H. — website development for small
businesses in Finland. Static HTML/CSS/JS, no build step, no external
dependencies, system fonts only.

## Structure

- `index.html` — language chooser linking to `/EN/` and `/FI/`
- `EN/index.html` — English page
- `FI/index.html` — Finnish page (same sections, natural Finnish copy)
- `assets/styles.css` — shared styles, mobile-first, sticky mobile CTA
- `assets/app.js` — mobile nav + quote-form message composer
- `404.html`, `sitemap.xml`, `robots.txt`
- No `CNAME` file for now — custom domain to be added later, so the
  GitHub Pages preview at `mejubair.github.io/jubair/` does not redirect.

## Before going live — TODOs for Jubair

1. **Contact details** (not invented, left as placeholders):
   - In `assets/app.js`, set `CONTACT_EMAIL` and/or `WHATSAPP_NUMBER`
     (international format, digits only). Until then the quote form composes
     a message for the visitor to copy, and contact points to GitHub.
   - Add phone/WhatsApp/email in the contact section of both language
     pages (marked with `TODO` comments).
2. **Y-tunnus**: add it in the trust section of both pages (`TODO` comment).
3. **Photo**: consider adding a real photo to the hero for trust.
4. **Prices**: packages are starting prices excl. VAT (alv 0%) —
   landing from €490, business site from €990, site + tool from €1,490,
   care plan €29/month. Edit in both `EN/index.html` and `FI/index.html`
   (keep them in sync).

## Deployment (GitHub Pages, custom domain later)

1. Repo Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
   Preview: `https://mejubair.github.io/jubair/`
2. Custom domain to be added later: add a `CNAME` file containing
   `jubair.me`, set the custom domain in Pages settings and tick
   **Enforce HTTPS** once the certificate is ready.
3. DNS at the domain registrar:
   - Apex `jubair.me`: A records to GitHub Pages
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (verify current values in GitHub Pages docs before changing).
   - `www`: CNAME to `mejubair.github.io`.
4. Remove/retire the old hosting that served the invalid certificate and
   firewall block, once DNS points to Pages and HTTPS works.
5. Submit `https://jubair.me/sitemap.xml` in Google Search Console.

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000/ , /EN/ , /FI/
```
