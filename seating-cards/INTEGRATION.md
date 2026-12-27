# Integrating Seating Cards

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-seating-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](seating-cards.css) and deferred [classic script](seating-cards.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLSelectElement` |  |
| `#seats` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Six mock places, click empty uses native selected host-provided sample key if not already present, duplicate rejected. Click occupied clears irrespective selection; reset all. Source HTML named options excluded strict code artifact, runtime generic. No real seating, people/attendance or reservation.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
