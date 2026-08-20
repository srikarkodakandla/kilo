# Kilo — free, private, in-browser file tools

Kilo is a static website: a hub plus 20 tools for compressing, converting and editing
**PDFs, images, documents and spreadsheets**. Every tool runs **100% in the visitor's
browser** — nothing is ever uploaded. That's the product's whole pitch, and it means the
site costs nothing to host and scales to unlimited traffic on free static hosting.

## What's inside

```
kilo/
├── index.html            ← the hub (search + all tool tiles)
├── 404.html
├── robots.txt, sitemap.xml, netlify.toml
├── assets/
│   ├── styles.css        ← the shared design system
│   └── shell.js          ← shared header/footer, theme, toasts, downloads, drag-drop
└── tools/                ← one HTML page per tool (each ranks on Google on its own)
    ├── compress-image.html  convert-image.html  resize-image.html  crop-image.html
    ├── merge-pdf.html  split-pdf.html  compress-pdf.html  rotate-pdf.html
    ├── organize-pdf.html  jpg-to-pdf.html  pdf-to-jpg.html  pdf-editor.html
    ├── pdf-to-word.html  word-to-pdf.html  ocr-pdf.html
    ├── doc-editor.html
    └── excel-to-csv.html  csv-to-excel.html  json-to-csv.html
```

The heavy libraries (pdf-lib, pdf.js, SheetJS, mammoth, docx, html2pdf, Tesseract, JSZip)
load **on demand from public CDNs** the first time a tool needs them, then run locally.

## Run it locally

Any static server works. From inside the `kilo/` folder:

```bash
python -m http.server 8099
```

Then open http://localhost:8099. (Open the pages through the server, not with `file://`,
so the shared `assets/` load correctly.)

## Deploy — Netlify (easiest, free)

**Option A — drag & drop:** go to https://app.netlify.com/drop and drag the whole
`kilo` folder onto the page. Live in ~10 seconds.

**Option B — from GitHub (auto-deploys on every push):**
1. Create a new GitHub repo and push the contents of `kilo/` to it.
2. In Netlify: *Add new site → Import an existing project → pick the repo.*
3. Leave build command empty, publish directory `.`, and deploy.

## Deploy — GitHub Pages (free)

1. Push `kilo/` contents to a repo.
2. Repo *Settings → Pages → Deploy from a branch → main → / (root)*.
3. Your site appears at `https://<user>.github.io/<repo>/`.
   (Links are all relative, so it works from a subfolder too.)

## Custom domain

Buy a domain (Namecheap, Cloudflare, Porkbun, ~$10/yr). In Netlify: *Domain settings →
Add a domain* and follow the DNS steps. Then:
- Replace `YOURDOMAIN.com` in `sitemap.xml` and `robots.txt` with your real domain.
- Submit your sitemap in [Google Search Console](https://search.google.com/search-console)
  so Google indexes every tool page.

## Analytics (optional)

Add one line before `</body>` on each page (or just `index.html` to start).
Privacy-friendly option — [Plausible](https://plausible.io):

```html
<script defer data-domain="YOURDOMAIN.com" src="https://plausible.io/js/script.js"></script>
```

Or Google Analytics 4 if you prefer.

## Going fully offline (optional)

If you want zero CDN dependency (and true offline use), download each library listed at
the top of the tool files into `assets/vendor/` and change the CDN URLs in the tool
`<script>` blocks (and in `shell.js`'s `Kilo.lib` calls) to the local paths.

## Honest notes on the "beta" tools

- **PDF → Word** extracts the text into an editable `.docx`. Exact page layout, columns
  and fonts are **not** reproduced (that needs a server-side engine like LibreOffice).
- **Word → PDF** renders the document faithfully for text, headings, lists, tables and
  images; very intricate Word layouts may shift slightly.
- **OCR PDF** downloads the recognition engine + language data from a CDN once, then runs
  locally; large scans can take a while.
- **Compress PDF** rasterizes pages (great for scans/image-heavy PDFs); selectable text
  becomes part of the image.

Everything else (image tools, merge/split/rotate/organize PDF, images↔PDF, spreadsheets,
the PDF editor, the document editor) is full quality.

## Getting traffic (the part hosting can't do)

1. Pick a **wedge** to rank on — e.g. "compress image to exact KB", "PDF to WebP" — where
   the big sites (Smallpdf, iLovePDF) are weak, rather than the generic head terms.
2. Get indexed: real domain + Search Console + the sitemap above.
3. Write one short how-to article per popular tool (great for SEO).
4. Add analytics so you can see what's working and double down.

Built to be lighter, faster and more private than the alternatives. 🪶
