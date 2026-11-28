# World Money Atlas

Open index.html (double-click, VS Code Live Server, or GitHub Pages). No build step.
commemorative.html is the commemorative page: group by country, currency or denomination, each group in date order.

## Pictures
The site shows illustrations only. The images folder is not used by the website. It holds the picture folders and your earlier photos, and you can delete it or keep it for your own records.

## Illustrations
Drawn in code (js/illustrate.js) with the layout of real money. js/data-design.js lists which currencies use the real colour of each note and the
Polymer notes use a see-through-window layout.
real metal/shape of each coin. Everything else is a generic illustration. None are the real artwork.

## Data files (all in js/)
data.js, data-more.js   current currencies, one line each
data-fix.js             corrections, researched denominations, non-ISO currencies, former-currency denominations
data-extra.js           dates, design tags, former currencies, other/fictional money
data-commem.js          commemorative notes and coins
data-links.js           links out to ABanknote country pages (page addresses only)

## Hosting
Push to GitHub, then Settings > Pages > Deploy from branch > main / (root).

js/data-subjects.js lists who or what is on each note or coin (where known) and the issuing bank. Add more by copying the pattern.

## AI-generated images (optional)

The site draws every coin and note as an SVG illustration. You can replace any of them with an AI-generated picture:

1. `tools/prompts.json` holds a ready-made prompt for each of the ~4,100 faces.
2. Get an OpenAI API key, then in a terminal in this folder: `pip install requests` and set `OPENAI_API_KEY`.
3. Test first: `python tools/generate_images.py --dry-run --currency CAD`, then `python tools/generate_images.py --currency CAD --limit 4`.
4. Generate more (`--currency CAD,USD,EUR` or no filter for everything). It is resumable and rebuilds `images-ai/manifest.js` as it goes.
5. Images you make elsewhere can be placed at `images-ai/<folder>/<Banknotes|Coins>/<value>-<front|back>.png`; run `python tools/build_manifest.py` afterwards.

Faces with no AI image keep their drawn illustration. AI output can contain wrong faces, text or colours, so check it. Providers may refuse banknote prompts (logged in `tools/failed.txt`), and costs add up over thousands of images; check pricing and your local laws on reproducing banknotes. The generator has not been run against a live API from here.

## Wikipedia text (optional)

`python tools/fetch_wikipedia.py` downloads the text of Wikipedia's article for each currency, plus its banknote and coin articles where they exist, into `js/wiki/`. The side panel then shows it under "From Wikipedia" with the required credit (Wikipedia text is CC BY-SA 4.0). Try `--currency CAD` first. It needs internet and takes a few minutes for everything. Currencies without a file simply show no Wikipedia section. This was tested with sample data only, not against live Wikipedia.
