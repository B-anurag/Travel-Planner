# Travel Site

Simple static travel website showcasing several destinations.

## Overview
This is a small static website with destination pages, a map, planner, theme, and weather scripts. It is intended as a practice project.

## Files
- `index.html` — Main landing page
- `destination-kelimutu.html`, `destination-lembongan.html`, `destination-piaynemo.html`, `destination-ulun-danu.html` — Destination pages
- `style.css` — Styles
- `script.js`, `map.js`, `planner.js`, `weather.js`, `theme.js` — JavaScript behavior
- `assets/` — Images and other static assets

## Usage
For quick local testing, open `index.html` in your browser. If features require HTTP (e.g., fetching), run a simple local server:

Python 3:

```bash
python -m http.server 8000
```

Node (serve):

```bash
npx serve .
```

Then open `http://localhost:8000`.

## Development
- Edit HTML/CSS/JS files and refresh the browser.
- No build step or dependencies required for the current codebase.

## Notes
- No license specified.
- Author: you (update as desired).
