# yunfei-group-web

Official website for **Yunfei Group**: [https://yunfeigroup.xyz](https://yunfeigroup.xyz).

This repository is a static site published from the root of the `main` branch with the custom domain `yunfeigroup.xyz` (see the `CNAME` file). No build step is required.

## Contents

- `index.html` — homepage: offers & pricing, services, inquiry form
- `404.html` — branded not-found page (noindex)
- `ai-workflow-automation.html` — AI workflow automation service package page (packages, pricing anchors, process, FAQ)
- `styles.css` — styles, no external CDN
- `main.js` — navigation, inquiry form validation + FormSubmit submission, package prefill, copy-email
- `privacy.html` / `terms.html` — privacy policy and terms of service
- `favicon.svg` — YG monogram
- `CNAME` — custom domain
- `robots.txt` — crawler rules
- `sitemap.xml` — sitemap for search engines
- `og.png` — 1200×630 social share image (Open Graph / Twitter card)
- `.nojekyll` — serve files as-is

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.
