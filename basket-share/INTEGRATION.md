# Integrating Basket Share

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-basket-share@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](basket-share.css) and deferred [classic script](basket-share.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#units` | `HTMLInputElement` | type=range, min=1, max=60 |
| `#count` | `HTMLInputElement` | type=range, min=2, max=8 |

Native mock units1–60 and baskets2–8; each gets floor(units/baskets) decorative tokens, remainder modulo. One card per basket, zero share valid. No actual food distribution, dietary or storage guidance.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
