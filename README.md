# modulus-js

De globale JavaScript voor Webflow-sites op de Modulus v4-starter van Inch. Vervangt Slater.

De code staat in `src/`, Vite bundelt alles naar één bestand (`dist/main.js`) en jsDelivr serveert dat gratis vanaf GitHub.

## Eenmalig installeren
1. Installeer [Node.js](https://nodejs.org) (LTS-versie).
2. Installeer [GitHub Desktop](https://desktop.github.com) als je liever niet met de terminal werkt.
3. Clone deze repo en open de map in VS Code of Cursor.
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
- `src/core/`: Barba, Lenis, transities, thema, page reset
- `src/components/`: nav en formulieren
- `src/features/`: losse features zoals split-reveal en anchor-scroll
- `CLAUDE.md`: afspraken voor Claude als je met AI aan deze code werkt
