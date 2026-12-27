# Integrating Market Day

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending and public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/slime-market-day@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract; load [CSS](market-day.css) and deferred [classic script](market-day.js) once after nodes exist. Isolate page/iframe instead of duplicate same-document IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#ad` | `HTMLInputElement` | type=range, min=15, max=60 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#bd` | `HTMLInputElement` | type=range, min=15, max=60 |

Four native sliders define two invented start/duration windows in 180-minute track; overlap max(0,min(end)-max(start)). Touching endpoints zero. Amounts do not correspond to real dates, session scheduling, market bookings or actual coordination.

Host persistence or real commerce/communications outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
