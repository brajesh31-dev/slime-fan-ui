# Integrating Guest Rooms

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-guest-rooms@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](guest-rooms.css) and deferred [classic script](guest-rooms.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLInputElement` | maxlength=40 |
| `#people` | `HTMLInputElement` | type=number, min=1, max=6 |
| `#assign` | `HTMLButtonElement` |  |
| `#rooms` | `HTMLDivElement` |  |

Three invented rooms capacities2/4/6. Assign trimmed nonempty unique exact-case group and integer size>=1 to first available fitting room in fixed order; no room chosen manually. Duplicate same exact name across occupied rooms rejected, empty/unavailable rejected. Release clears group/count. Fictional token UI only, no real accommodation, bookings, personal records or commerce.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
