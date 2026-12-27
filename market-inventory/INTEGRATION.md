# Integrating Market Inventory

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-market-inventory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](market-inventory.css) and deferred [classic script](market-inventory.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#category` | `HTMLSelectElement` |  |
| `#sort` | `HTMLSelectElement` |  |

Five fixed invented goods, category filter and lowercase untrimmed title search combine; sort name locale or ascending stock. No editing, purchasing or actual inventory. Fixed list includes decorative food-label names only, no dietary guidance.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
