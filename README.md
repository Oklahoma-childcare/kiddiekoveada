# Kiddie Kove Daycare — Website

## Architecture (NO DEPENDENCIES)
This is an intentionally **dependency-free static website**: HTML, CSS, and vanilla JS. There is **no `package.json`, Vite, npm install, TypeScript, React plugin or build command**. It cannot encounter npm peer dependency errors. The design remains responsive and editable.

## Deploy to Vercel
1. Upload the **contents** of this folder to a GitHub repository (the repository root should contain `index.html` and `vercel.json`).
2. In Vercel, import the GitHub repository.
3. Choose framework preset **Other**.
4. **Leave Build Command empty/disabled**. Do not enter `npm run build`.
5. **Leave Output Directory empty/default** (or `.` if Vercel requires a value).
6. Leave Install Command empty/disabled.
7. Deploy. Vercel serves `index.html` directly.

The included `vercel.json` handles simple static hosting and clean URLs. If your existing Vercel project has Vite overrides, clear those settings before deployment.

## Editing
- `index.html`: all visible text, FAQ responses, metadata, and initial business data. This is also the SEO/crawler fallback.
- `content/site.json`: editable business details, read at runtime by `assets/app.js` for certain contact links. **Keep any repeated values in `index.html` synchronized** with the JSON when editing.
- `assets/style.css`: colors, typography, spacing, responsiveness.
- `assets/app.js`: mobile menu, dynamic year, small contact-data hydration.
- `assets/favicon.svg`: original non-official illustration mark.
- `audit/UNVERIFIED-ITEMS-AUDIT.md`: verification and publication restrictions.

**Facebook:** The URL provided in the spreadsheet is wired to a Facebook SVG icon. The page identity was not independently confirmed, so the label and tooltip explicitly indicate that.

## QA
The package was structurally validated without npm. Inspect at desktop and mobile widths in your browser before publication and verify Facebook business ownership. There are no dependencies to resolve, but external links and business facts can change.


## Design refresh (December 2026)

Updated visual concept: playful storybook seaside / lighthouse identity, colorful age-group cards, bold editorial headings, and custom SVG illustrations. All business facts, links, content/site.json editing, and dependency-free static deployment are preserved. No build/install command is required. The illustrations are conceptual, not images of the actual center.


## Official supplied logo (December 11, 2026)
The supplied `assets/kiddie-kove-official-logo.webp` is used in the navigation and footer. Keep that file when uploading to GitHub or Vercel. This package is a revision of the previously generated Kiddie Kove website. It preserves the same page layout, contents and functionality; the live Vercel URL could not be independently loaded during the update.
