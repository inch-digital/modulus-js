# modulus-js

Global JavaScript for Webflow sites built on Inch's Modulus v4 starter.

All code lives in one file, `src/global.js`, structured like the Osmo Barba boilerplate. Vite builds it to `dist/main.js`, and jsDelivr serves that for free from GitHub.

## Starting a new site
This repo is a template, just like Modulus v4 in Webflow.
1. On GitHub, click **Use this template** > **Create a new repository**.
2. Owner `inch-digital`, a name like `clientname-js`, and set it to **Public**.
3. Clone the new repo and open it in VS Code or Cursor.
4. Add the loader (`loader/webflow-footer.html`) to that site's Webflow footer and set `REPO` to `inch-digital/clientname-js`.
5. Improvements you want in every site go into `modulus-js` itself.

## One-time setup
1. Install [Node.js](https://nodejs.org) (LTS version).
2. Install [GitHub Desktop](https://desktop.github.com) if you'd rather not use the terminal.
3. Clone your site's repo and open the folder in VS Code or Cursor.
4. Open the terminal in the editor and run: `npm install`

## Working on the code (live in Webflow)
1. Run `npm run dev` in the terminal. The dev server runs on http://localhost:5173.
2. Open your staging site (`*.webflow.io`) with `?dev` after the URL, for example `https://yoursite.webflow.io/?dev`.
3. The site now loads your local code. Save a file, refresh the page and you see the result.
4. Dev mode stays on in that browser until you open `?dev=0`.

Use Chrome, Arc or Firefox for this. Safari blocks localhost scripts on an https page.

## Releasing a new version
1. Commit your changes.
2. Run `npm run release`. This bumps the version number, builds `dist/main.js`, creates a tag and pushes to GitHub.
3. In Webflow (Site settings > Custom code > Footer), set `VERSION` in the loader to the new number and publish.

Because every version has its own URL, a client site stays on the version it went live with. An update never silently breaks an older site.

## Webflow setup
Paste `loader/webflow-footer.html` into the footer code, after the Lenis and Barba scripts. GSAP is enabled through Webflow's built-in GSAP setting.

## Structure
- `src/global.js`: all code, in the sections of the Osmo boilerplate. Your own functions go under "YOUR FUNCTIONS GO BELOW HERE".
- `loader/webflow-footer.html`: the script for the Webflow footer.
- `CLAUDE.md`: conventions for Claude when you work on this code with AI.
