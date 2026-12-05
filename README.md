<p align="center">
  <img src="client/assets/logo.svg" alt="pg-fluent logo" width="96">
</p>

# pg-fluent Website

Static marketing and documentation site for [pg-fluent](https://github.com/gerald-mathew/pg-fluent) — a type-safe, PostgREST-style query builder for PostgreSQL.

**Live site:** [pg-fluent.gerald-mathew.me](https://pg-fluent.gerald-mathew.me)

## About

This repository contains the source for the pg-fluent website, including the landing page and documentation pages. The site is built with plain HTML, CSS, and JavaScript, with no framework or build step.

## Project Structure

```text
client/
├── index.html          # Landing page
├── 404.html            # Not found page
├── doc/                # Documentation pages
│   ├── index.html
│   ├── guide.html
│   ├── api.html
│   ├── security.html
│   ├── errors.html
│   ├── migration.html
│   └── changelog.html
├── assets/             # Styles, scripts, and brand assets
│   ├── style.css
│   ├── site.js
│   ├── logo.svg
│   ├── logo-white.svg
│   └── favicon.svg
├── en/docs/            # Redirect to /doc/
├── CNAME               # Custom domain configuration
├── robots.txt
├── sitemap.xml
└── site.webmanifest
```

## Local Development

Serve the `client/` directory with any static file server:

```bash
npx serve client
```

Then open the printed local URL in your browser.

## Deployment

Deploy the contents of `client/` as a static site.

- **Domain:** https://pg-fluent.gerald-mathew.me
- **Custom domain config:** `client/CNAME`

## Notes

- Brand assets (logo, favicons, and web manifest icons) are included in `client/assets/` and the `client/` root.
- Documentation content is based on the [pg-fluent repository](https://github.com/gerald-mathew/pg-fluent) (`README.md`, `docs/*`, `CHANGELOG.md`, and source types).
- The displayed package version is fetched at runtime from the npm registry (`https://registry.npmjs.org/pg-fluent/latest`) with a hardcoded fallback in the HTML.
- pg-fluent is an independent project and is not affiliated with or endorsed by Supabase.

## Related

- [pg-fluent](https://github.com/gerald-mathew/pg-fluent) — the library this site documents
- [pg-fluent on npm](https://www.npmjs.com/package/pg-fluent)

## License

This project is licensed under the [MIT License](LICENSE).
