# Job Offer Evaluation Tool – CareerPath Solutions

Compare two job offers side by side: salary, total compensation, estimated take-home pay, benefits, work-life balance, career growth, and a five-year raise projection.

## Run locally

It's a static site, so no build is needed to view it:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Styling

The page uses Tailwind CSS classes, compiled ahead of time into `styles.css`, which is committed. If you add or change Tailwind classes in `index.html` or edit `src/styles.css`, rebuild the stylesheet:

```
npm install
npm run build:css
```

Use `npm run watch:css` to rebuild automatically while you work. Don't add the Tailwind CDN script back: it slows the page and fails Lighthouse's performance and best-practices checks.
