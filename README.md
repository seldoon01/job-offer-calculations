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

## Display settings

The **Display settings** button in the header opens a panel where visitors can choose:

- **Background:** light or dark. The default follows the device's own light/dark setting.
- **Background shade:** makes the page background lighter or darker.
- **Text size:** 90%–130%. Only text gets bigger or smaller; spacing and box sizes stay the same, so the layout holds on a 320px-wide phone. The smallest text never goes below 12px.
- **High contrast:** stronger text, borders and focus outlines.
- **More line spacing:** more space between lines.

Settings are saved in the browser (`localStorage`) and applied by a small script in `<head>` before the page first draws, so it never flashes the wrong theme. `display-settings.js` runs the panel. The themes work by redefining the Tailwind color tokens in `src/styles.css`, so new markup that uses the existing `slate`, `brand`, `teal` and `white` classes adapts to every mode automatically.
