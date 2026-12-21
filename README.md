# Ashlar

Security and privacy readiness consultancy website, built with Next.js (App Router, static export), TypeScript, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Static production build

```bash
npm run build
```

The static output is generated in `out/`.

## Configuration

- `NEXT_PUBLIC_SITE_URL`: Optional production domain (e.g. `https://example.com`) used for `metadataBase`, `sitemap.xml`, and `robots.txt`. A public domain is not hardcoded because it has not been confirmed.
- Contact form: Currently validates fields locally in the browser and provides an optional `mailto:` draft action without claiming email delivery or inventing a recipient address.
