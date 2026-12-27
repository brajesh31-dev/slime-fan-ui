# Integrating Host Supplies

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-host-supplies@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](host-supplies.css) and deferred [classic script](host-supplies.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLSelectElement` |  |
| `#amount` | `HTMLInputElement` | type=number, min=0, max=50 |
| `#update` | `HTMLButtonElement` |  |

Fixed requirements Cups8/Napkins12/Trays4 with initial availability4/8/4. Update sets selected count integer0–50; blank coerces0, invalid silently ignored. Missing per category max(0,required-available), surplus never offsets other shortage. No actual inventory or purchases.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
