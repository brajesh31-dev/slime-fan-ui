# Integrating Fabric Display

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-fabric-display@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](fabric-display.css) and deferred [classic script](fabric-display.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=5, max=35 |
| `#color` | `HTMLSelectElement` |  |
| `#direction` | `HTMLSelectElement` |  |

Stripe width5–35, actual direction option 0/90/45 and color hex build repeating CSS linear-gradient of equal colored/cream bands. Summary stripe width only. No actual textile production, material/chemical instructions or export.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
