# Random Quote Generator (Day 26)

A minimal, elegant random quote generator. Fetches quotes from the Quotable API with a graceful local fallback. Includes copy and share actions.

## Features
- New random quote on demand
- Copy quote to clipboard
- Share to X (Twitter)
- API fetch with local fallback for offline reliability
- Responsive, accessible UI

## Run locally
Just open `index.html` in your browser.

If you prefer a local server:
```bash
python3 -m http.server 5500
# visit http://localhost:5500/random-quote-generator/
```

## Files
- `index.html` – structure
- `styles.css` – styling
- `script.js` – logic (API + fallback, copy/share)

## API
- Uses `https://api.quotable.io/quotes?limit=150` (no key required)
