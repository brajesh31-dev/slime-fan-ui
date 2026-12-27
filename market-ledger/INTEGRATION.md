# Integrating Market Ledger

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-market-ledger@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](market-ledger.css) and deferred [classic script](market-ledger.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLInputElement` | maxlength=40 |
| `#points` | `HTMLInputElement` | type=number, min=1, max=80 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Fixed invented 80-point budget, Add trims nonempty supply and integer points1–remaining, duplicate names allowed. Rejection leaves entries unchanged; previous status can remain after valid action. Undo pops latest entry. No currency, real purchasing or payments.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
