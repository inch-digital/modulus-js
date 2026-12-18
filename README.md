# modulus-js

De globale JavaScript voor Webflow-sites op de Modulus v4-starter van Inch. Vervangt Slater.

Alle code staat in één bestand, `src/global.js`, met dezelfde opzet als de Osmo-boilerplate in Slater. Vite bouwt het naar `dist/main.js` en jsDelivr serveert dat gratis vanaf GitHub.

## Nieuwe site starten
Deze repo is je sjabloon, net als Modulus v4 in Webflow.
1. Klik op GitHub op **Use this template** > **Create a new repository**.
2. Eigenaar `inch-digital`, naam bijvoorbeeld `klantnaam-js`, en zet hem op **Public**.
3. Clone de nieuwe repo en open hem in VS Code of Cursor.
4. Zet in de Webflow-footer van die site de loader (`loader/webflow-footer.html`) en verander `REPO` naar `inch-digital/klantnaam-js`.
5. Verbeteringen die je in elke site wilt, doe je in `modulus-js` zelf.

## Eenmalig installeren
1. Installeer [Node.js](https://nodejs.org) (LTS-versie).
2. Installeer [GitHub Desktop](https://desktop.github.com) als je liever niet met de terminal werkt.
3. Clone de repo van je site en open de map in VS Code of Cursor.
4. Open de terminal in de editor en draai: `npm install`

## Werken aan de code (live in Webflow)
1. Draai `npm run dev` in de terminal. De dev-server draait op http://localhost:5173.
2. Open je staging-site (`*.webflow.io`) met `?dev` achter de URL, bijvoorbeeld `https://jouwsite.webflow.io/?dev`.
3. De site laadt nu je lokale code. Elke keer dat je een bestand opslaat, ververs je de pagina en zie je het resultaat.
4. Dev-modus blijft aan in die browser tot je `?dev=0` opent.

Gebruik hiervoor Chrome, Arc of Firefox. Safari blokkeert localhost-scripts op een https-pagina.

## Een nieuwe versie live zetten
1. Commit je wijzigingen.
2. Draai `npm run release`. Dit verhoogt het versienummer, bouwt `dist/main.js`, maakt een tag en pusht naar GitHub.
3. Zet in Webflow (Site settings > Custom code > Footer) `VERSION` in de loader op het nieuwe nummer en publiceer.

Omdat elke versie een eigen URL heeft, blijft een klantsite op de versie staan waarmee hij live ging. Een update breekt dus nooit ongemerkt een oude site.

## Webflow-instelling
Plak `loader/webflow-footer.html` in de footer code, ná de Lenis- en Barba-scripts. GSAP staat aan via Webflow's eigen GSAP-instelling.

## Structuur
- `src/global.js`: alle code, in de secties van de Osmo-boilerplate. Eigen functies onder "YOUR FUNCTIONS GO BELOW HERE".
- `loader/webflow-footer.html`: het script voor de Webflow-footer
- `CLAUDE.md`: afspraken voor Claude als je met AI aan deze code werkt
