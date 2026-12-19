# LUXORA — International Luxury Watch Store

A responsive, multi-page luxury watch storefront concept built with plain HTML, CSS and JavaScript.

## Pages

- `index.html` — brand landing page and featured watches
- `collection.html` — eight watches with category filters and price sorting
- `product.html` — individual watch details and quantity selection
- `cart.html` — shopping bag and demo checkout form
- `journal.html` — brand journal and care information

## Project structure

```text
luxora_final/
├── index.html
├── collection.html
├── product.html
├── cart.html
├── journal.html
├── README.md
└── assets/
    ├── app.js
    ├── styles.css
    └── images/
        └── luxora-hero-watch.png
```

## Run locally

For the most reliable result, serve the folder over HTTP instead of opening the HTML files directly.

```bash
cd luxora_final
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Notes

- The shopping bag is stored in the browser using `localStorage`.
- Product photography in the catalogue uses remote image URLs; an internet connection is required for those images.
- The homepage hero photograph is bundled locally in `assets/images/`.
- Checkout is a front-end demonstration only. It does not process payments or create real orders.
- Product names, specifications, reviews and prices are illustrative brand-concept content, not verified retail listings.
