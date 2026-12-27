# Integrating Crate Stack

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-crate-stack@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](crate-stack.css) and deferred [classic script](crate-stack.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#goods` | `HTMLInputElement` | type=range, min=1, max=80 |
| `#capacity` | `HTMLInputElement` | type=range, min=2, max=12 |

Native mock goods1–80 capacity2–12; total count ceiling division, spare slots count×capacity−goods. Rendering capped to first20 spans even if count>20; reported total remains exact model count. No real packaging, shipping, load-bearing or food storage.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
