# Map it

Clickable demo of a travel social app where every profile is a map and every post lives at the place it happened.

Plain HTML, CSS and JavaScript, with no build step. The map is drawn with MapLibre GL JS from data files in this repo.

## Run it

The page loads its map data with `fetch`, so open it through a local server rather than double-clicking `index.html`:

    python3 -m http.server 8000

Then go to http://localhost:8000.

## Files

- `index.html`, `style.css`, `app.js`: the app
- `data.js`: people, posts, regions and listed places
- `*-water.json`, `*-roads.json`, `land.json`, `borders.json`, `places.json`, `r-*.webp`: map data and relief images
- `p-*.jpg`, `t-*.jpg`: photos and their thumbnails
- `maplibre-gl.js`, `maplibre-gl.css`: MapLibre GL JS v5.24.1 (BSD 3-Clause)

Micah's spots, notes and photos are real. The friends, their posts and all dates are samples.
