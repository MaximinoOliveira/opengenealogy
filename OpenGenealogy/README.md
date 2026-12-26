# OpenGenealogy

**Your family tree, your data.** A lightweight, local-first web application for building, exploring and documenting family trees.

OpenGenealogy is designed for family historians who need an interactive tree, a place to record evidence, and a way to exchange genealogy files without putting their relatives' information on a public server.

> Early release (v0.1.0). The included sample family is entirely fictional. No private research data is distributed with this project.

## Features

- Create an empty, customizable tree or explore the fictional sample family.
- Add, edit and delete people. Record birth, baptism, death, occupation, residence, events, sources and research notes.
- Add and edit parent–child and partner relationships, with dates, places, notes and evidence status.
- See parents, partners, children and siblings on each person's profile.
- Explore ancestors or descendants in a traditional tree, a circular view, or a unique-person view that collapses repeated ancestors.
- Search for a person, change the root, adjust generations (including all), pan, zoom and fit the tree.
- Distinguish documented evidence, family accounts, hypotheses and unknown evidence.
- Import and export a supported subset of GEDCOM 5.5.1; import and export full application data as JSON.
- Export a privacy-filtered JSON copy for manual review.
- Use without a backend, registration, analytics, external fonts, or third-party scripts.

## Quick start

**No installation required.** Download **dist/OpenGenealogy.html** and open it in a modern browser. This is the self-contained build. Select **New tree** to start with a blank workspace, or **Import** to load an existing GEDCOM or OpenGenealogy JSON file.

Alternatively, clone/download the repository and open **index.html**. The source files are in **src/**.

For local development, run:

    python3 -m http.server 8000

Open http://localhost:8000 in your browser. The application is also compatible with static hosting such as GitHub Pages; no backend configuration is required.

## Your first tree

1. Choose **New tree**, enter a name, and confirm.
2. Click **Add first person** (or the **+** button in People).
3. Fill in the person's details and choose their evidence status. Save.
4. Add another person using **+**.
5. Select the first person, open **Relationships → Manage**, choose the relationship type and the second person, then add it.
6. Use **Set as root**, **Ancestors / Descendants**, and the three tree views to explore the connected family.
7. Use **Export → OpenGenealogy JSON** regularly to make a backup.

A relationship can be edited or removed without deleting a person. Deleting a person also removes their relationships. Cyclic parent links and duplicate relationships are rejected.

## Privacy and storage

All editing happens inside the browser. The default sample tree contains invented names, dates, places and example references only. The repository must never contain real genealogical data, backups, archival images, personal records or credentials.

The application uses local storage for one workspace. Browser storage is not encrypted by the app, can be cleared, and is tied to the browser/origin. Local file storage behavior also varies between browsers. Export JSON backups regularly. Replacing the workspace through New tree or Import overwrites the saved tree.

Privacy-filtered export removes identifying fields for persons marked living or with no recorded death, regenerates person IDs, removes free-text notes and sources, and clears relationship dates, places and notes. It does **not** guarantee anonymity: relationships and remaining deceased-person facts can reveal identities. Review the export manually before sharing. Regular JSON and GEDCOM exports contain private information.

External source links open only when clicked. The application does not fetch them automatically.

## Data exchange and limitations

- OpenGenealogy JSON schema v1 is the full-fidelity application backup. See [DATA_FORMAT.md](DATA_FORMAT.md).
- GEDCOM support includes common individual/family records, dates and places, name, sex, birth, baptism, death, occupation, residence, notes, person-level sources, and basic custom life events. Calendar/date strings are carried through as entered; use GEDCOM-compatible date formats when exchanging data.
- GEDCOM exchange is intentionally partial: evidence status, living flags, arbitrary custom tags, media, adoption/pedigree types, detailed citations, multiple partners in one record, complex family structures and other vendor-specific fields may not round-trip. A GEDCOM family with two parents may be interpreted as a partner relationship. Validate imported/exported files before relying on them.
- No direct archive scraping, online tree synchronization, multimedia uploads or collaborative editing are implemented yet.
- The all-generation view is constrained by a 2,500-occurrence render limit to avoid locking the browser. Dense circular layouts can overlap; switch to Tree or Unique, or reduce depth.
- The UI is currently English. A Portuguese quick-start guide is available in [GUIA_PT.md](GUIA_PT.md).

## Development

No runtime dependencies or build framework are required.

    npm test
    npm run build

Node.js 20+ runs the data-model tests and builds the standalone HTML. Tests use Node's built-in test runner. See [TESTING.md](TESTING.md) for browser verification scenarios.

    index.html                Application shell
    src/core.js               Data model, validation, traversal, GEDCOM
    src/app.js                Browser UI, persistence and editing
    src/style.css             Responsive styling
    scripts/build.cjs         Standalone HTML builder
    tests/core.test.cjs       Data-model tests
    dist/OpenGenealogy.html   Self-contained release

## Roadmap

Issues and contributions are welcome. Planned improvements:

- Improve circular and very large tree layouts.
- Add Portuguese and other interface translations.
- Expand GEDCOM compatibility and add more independent sample fixtures.
- Add source-level evidence citations, research tasks and timelines.
- Implement safer backups and multi-tree workspace management.
- Add end-to-end browser tests and stronger accessibility checks.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [PRIVACY.md](PRIVACY.md) before sharing examples or bug reports.

## License

MIT. See [LICENSE](LICENSE).
