# A Calendar for Mars: static site

Vue 3 + Vite. The date conversion runs in the browser, so there is no server.

## Commands

Run these in `web/`:

- `npm install`: set up (once)
- `npm run dev`: run locally at http://localhost:5173
- `npm test`: run the tests
- `npm run build`: build the site into `dist/`

`src/lib/marsdate.js` is a port of `app/mars/marsdate.py`. Change both together, along with the matching expected values in their tests.

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `web` |

No environment variables are needed; `.node-version` sets the Node version.

Refreshing a route such as `/history` works because Pages serves `index.html` for unknown paths when the site has no top-level `404.html`. Adding a `404.html` would break that.
