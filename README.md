# Yuzhou Tian’s [portfolio](https://yuzhoutian.github.io/Portfolio/)

## Add a project

1. Upload a PNG, JPG, WebP or SVG to [images](images). Use a simple filename without spaces. Centre the subject for the wide crop.
2. Copy an object in [projects.json](projects.json), separate entries with commas and edit the fields. Supply `name`, `category`, `description`, `image` (filename only) and `alt` (image description).
3. Add an HTTPS `url` and optional `button` label for a live project. Use `source` for the repository. A prototype can omit both links and set `status` to "Prototype".
4. Commit to main. The [workflow](https://github.com/YuzhouTian/Portfolio/actions) builds and tests the site before publishing it.

Array order controls the list. Set `featured` to true to pin an entry or `hidden` to true to omit it from the page. The repository is public, including hidden entries.

## Preview

With Node 24, run `npm run build` and open `dist/index.html`. Edit template.html and styles.css for layout changes. The build replaces dist. To run browser checks, use `npm ci`, `npx playwright install chromium --no-shell` and `npm test`.

The Trailhead screenshot uses map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) and cartography © [Freemap Slovakia](https://www.freemap.sk/).
