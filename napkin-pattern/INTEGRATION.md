# Integrating Napkin Pattern

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-napkin-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](napkin-pattern.css) and deferred [classic script](napkin-pattern.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rows` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#cols` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#motif` | `HTMLSelectElement` |  |

Rows and columns each2–6, selected motif repeats in CSS grid; alternating text color by flat index. Summary rows×columns, not separate types. No actual manufacturing, product design guarantee or export.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
