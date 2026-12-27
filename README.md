# That Time I Got Reincarnated as a Slime – Unofficial Fan UI

25 independent functional fictional market, hospitality, town planning and civic craft instruments. Inspired by [That Time I Got Reincarnated as a Slime](https://www.ten-sura.com/anime/tensura) Season 4, #11 in both [Anime Corner Spring 2026](https://animecorner.me/spring-2026-anime-of-the-season-rankings/) and [Summer 2026](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

![Existing original turquoise town diary cover](art/diary-cover.webp)

[Live source gallery](https://brajesh31-dev.github.io/slime-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent native controls · 26 existing illustrations · fictional local models · zero runtime dependencies.** Turquoise, honey-wood and parchment panels pair textured illustrations with actual editable native model state. Use invented records only: no actual commerce, bookings, communications, financial or medical advice, navigation or targeting.

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture](#architecture)
- [Strict distribution](#strict-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Run locally

Serve complete authorized source over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. Filter and search the original chapter cards, select Try to load a standalone page in a same-origin preview, or open its independent link. Filtering changes visible cards, not the chapter model; changing preview document or reloading initializes local state. Native runtime requires no account or external service.

The actual gallery categories:

- Market: 7 controls.
- Hospitality: 6 controls.
- Town: 6 controls.
- Crafts: 6 controls.

## Components

All source pages and 26 existing illustration references are preserved. 23 individual original-code GitHub versions and the umbrella have been verified; Market Stalls and Welcome Letter remain source-only due fixed artwork/named runtime or branded filename and source host respectively.

| Group | Chapter and source art | Functional model | Verified GitHub strict v0.1.0 |
|---|---|---|---|
| Market | ![Existing Market Stalls illustration](market-stalls/assets/market-stalls.webp) [Market Stalls](market-stalls/) | Allocate illustrated Tempest vendor portraits to three booths over two market sessions, prevent duplicate simultaneous vendor bookings and undo each allocation. | Source-only (named runtime) |
| Market | ![Existing Market Inventory illustration](market-inventory/assets/market-inventory.webp) [Market Inventory](market-inventory/) | Search and filter fictional market goods, sort by stock quantity and show matching items. | @brajesh31-dev/slime-market-inventory@0.1.0 (GitHub verified) |
| Market | ![Existing Fabric Display illustration](fabric-display/assets/fabric-display.webp) [Fabric Display](fabric-display/) | Build a decorative fictional fabric stall display with adjustable stripe width, color and pattern direction. | @brajesh31-dev/slime-fabric-display@0.1.0 (GitHub verified) |
| Market | ![Existing Market Ledger illustration](market-ledger/assets/market-ledger.webp) [Market Ledger](market-ledger/) | Record fictional market supply purchases against 80 points, prevent overspending and undo entries. | @brajesh31-dev/slime-market-ledger@0.1.0 (GitHub verified) |
| Market | ![Existing Market Day illustration](market-day/assets/market-day.webp) [Market Day](market-day/) | Compare two fictional market activity times, show overlapping minutes on a live timeline. | @brajesh31-dev/slime-market-day@0.1.0 (GitHub verified) |
| Market | ![Existing Basket Share illustration](basket-share/assets/basket-share.webp) [Basket Share](basket-share/) | Divide fictional produce units evenly into baskets, show leftover units and fill each basket visually. | @brajesh31-dev/slime-basket-share@0.1.0 (GitHub verified) |
| Market | ![Existing Crate Stack illustration](crate-stack/assets/crate-stack.webp) [Crate Stack](crate-stack/) | Calculate fictional storage crates needed for a quantity of goods; preview the stack and unused positions. | @brajesh31-dev/slime-crate-stack@0.1.0 (GitHub verified) |
| Hospitality | ![Existing Tea Table illustration](tea-table/assets/tea-table.webp) [Tea Table](tea-table/) | Arrange fictional porcelain cup designs in eight tray positions, count occupied positions and clear. | @brajesh31-dev/slime-tea-table@0.1.0 (GitHub verified) |
| Hospitality | ![Existing Guest Rooms illustration](guest-rooms/assets/guest-rooms.webp) [Guest Rooms](guest-rooms/) | First-fit fictional room selection, count unassigned rooms not beds; no actual booking. | @brajesh31-dev/slime-guest-rooms@0.1.0 (GitHub verified) |
| Hospitality | ![Existing Seating Cards illustration](seating-cards/assets/seating-cards.webp) [Seating Cards](seating-cards/) | Generic host-owned option assignment and duplicate detection; actual source named HTML excluded. | @brajesh31-dev/slime-seating-cards@0.1.0 (GitHub verified) |
| Hospitality | ![Existing Host Supplies illustration](host-supplies/assets/host-supplies.webp) [Host Supplies](host-supplies/) | Compare fictional guesthouse supply quantities with targets and calculate shortfalls. | @brajesh31-dev/slime-host-supplies@0.1.0 (GitHub verified) |
| Hospitality | ![Existing Napkin Pattern illustration](napkin-pattern/assets/napkin-pattern.webp) [Napkin Pattern](napkin-pattern/) | Design a fictional decorative napkin motif with adjustable repeated shapes and colors. | @brajesh31-dev/slime-napkin-pattern@0.1.0 (GitHub verified) |
| Hospitality | ![Existing Welcome Letter illustration](welcome-letter/assets/welcome-letter.webp) [Welcome Letter](welcome-letter/) | Local fictional text preview, branded source held; no actual communication or export. | Source-only (named runtime) |
| Town | ![Existing Town Layout illustration](town-layout/assets/town-layout.webp) [Town Layout](town-layout/) | Place fictional town features on a 3×3 map, choose feature type and count each placed type. | @brajesh31-dev/slime-town-layout@0.1.0 (GitHub verified) |
| Town | ![Existing Garden Paths illustration](garden-paths/assets/garden-paths.webp) [Garden Paths](garden-paths/) | Fixed toy drawing and symbolic length sums labeled fictional paces, no actual geography. | @brajesh31-dev/slime-garden-paths@0.1.0 (GitHub verified) |
| Town | ![Existing Planter Colors illustration](planter-colors/assets/planter-colors.webp) [Planter Colors](planter-colors/) | Arrange fictional decorative flowers in six planters, mix colors and remove individual plants. | @brajesh31-dev/slime-planter-colors@0.1.0 (GitHub verified) |
| Town | ![Existing Civic Board illustration](civic-board/assets/civic-board.webp) [Civic Board](civic-board/) | Advance fictional civic tasks through planned, underway and finished stages, with undo. | @brajesh31-dev/slime-civic-board@0.1.0 (GitHub verified) |
| Town | ![Existing Event Calendar illustration](event-calendar/assets/event-calendar.webp) [Event Calendar](event-calendar/) | Place fictional town events into a seven-day schedule, reject busy dates and remove events. | @brajesh31-dev/slime-event-calendar@0.1.0 (GitHub verified) |
| Town | ![Existing Resource Chart illustration](resource-chart/assets/resource-chart.webp) [Resource Chart](resource-chart/) | Track fictional resource points across garden, craft and public-event goals; calculate the weighted total completion. | @brajesh31-dev/slime-resource-chart@0.1.0 (GitHub verified) |
| Crafts | ![Existing Patchwork Tiles illustration](patchwork-tiles/assets/patchwork-tiles.webp) [Patchwork Tiles](patchwork-tiles/) | Paint decorative textile squares with optional diagonal reflection, count colored tiles and undo strokes. | @brajesh31-dev/slime-patchwork-tiles@0.1.0 (GitHub verified) |
| Crafts | ![Existing Fruit Pairs illustration](fruit-pairs/assets/fruit-pairs.webp) [Fruit Pairs](fruit-pairs/) | Reveal decorative fruit cards to match four pairs, hide unmatched cards and restart. | @brajesh31-dev/slime-fruit-pairs@0.1.0 (GitHub verified) |
| Crafts | ![Existing Paper Strips illustration](paper-strips/assets/paper-strips.webp) [Paper Strips](paper-strips/) | Calculate how many equal decorative paper strips fit into a virtual sheet and view the remainder. | @brajesh31-dev/slime-paper-strips@0.1.0 (GitHub verified) |
| Crafts | ![Existing Garden Maze illustration](garden-maze/assets/garden-maze.webp) [Garden Maze](garden-maze/) | Guide a fictional paper marker through a garden maze, prevent movement into blocked cells and count steps. | @brajesh31-dev/slime-garden-maze@0.1.0 (GitHub verified) |
| Crafts | ![Existing Lantern Ornaments illustration](lantern-ornaments/assets/lantern-ornaments.webp) [Lantern Ornaments](lantern-ornaments/) | Arrange purely decorative paper lantern ornaments with adjustable quantity, color and glow preview. | @brajesh31-dev/slime-lantern-ornaments@0.1.0 (GitHub verified) |
| Crafts | ![Existing Town Story illustration](town-story/assets/town-story.webp) [Town Story](town-story/) | Reorder four fictional market-day story captions, check the sequence and restore the initial puzzle. | @brajesh31-dev/slime-town-story@0.1.0 (GitHub verified) |

## Worked chapter recipes

Expected synthetic native actions from actual source/test logic, not a newly observed browser pass. No actual files exported, communications, bookings, personal record processing or sound generation in this audit.

### Market Stalls

**Try:** Select one fictional vendor via Enter; assign empty first-session booth, attempt same vendor another same-session booth; use second-session empty booth then Undo and release.

**Expected:** 1/6 BOOKED, same-session duplicate warning, 2/6 then 1/6 then 0/6 BOOKED.

**Model boundary:** Same vendor in different sessions permitted; occupied by other selection rejects, same selected vendor releases. Focus follows accepted selection/booth update; atlas/named runtime held. No actual bookings. See [source page](market-stalls/index.html), [runtime](market-stalls/market-stalls.js) and [style](market-stalls/market-stalls.css).

### Market Inventory

**Try:** Filter Craft then sort stock.

**Expected:** 3 MATCHES; Paper flowers first.

**Model boundary:** Fixed fictional list and visible projection, not inventory of real goods or stock. See [source page](market-inventory/index.html), [runtime](market-inventory/market-inventory.js) and [style](market-inventory/market-inventory.css).

### Fabric Display

**Try:** Set stripe width20 and direction45.

**Expected:** 20 PX STRIPES, CSS gradient includes 45deg.

**Model boundary:** Decorative digital CSS style, no actual fabric manufacturing. See [source page](fabric-display/index.html), [runtime](fabric-display/fabric-display.js) and [style](fabric-display/fabric-display.css).

### Market Ledger

**Try:** Add default model points entry, enter75 and Add, then Undo.

**Expected:** 68 points left, insufficient warning, then 80 points left.

**Model boundary:** Toy points budget only, rejected entry leaves model unchanged. No actual finance, purchases or prices. See [source page](market-ledger/index.html), [runtime](market-ledger/market-ledger.js) and [style](market-ledger/market-ledger.css).

### Market Day

**Try:** Set second activity start90 then30.

**Expected:** 0 min overlap then 30 min overlap.

**Model boundary:** Intersection of two model intervals, no actual schedule or booking. See [source page](market-day/index.html), [runtime](market-day/market-day.js) and [style](market-day/market-day.css).

### Basket Share

**Try:** Set 25 paper units and six baskets.

**Expected:** Six baskets and 1 left over.

**Model boundary:** Integer quotient/remainder; no real goods, food or distribution planning. See [source page](basket-share/index.html), [runtime](basket-share/basket-share.js) and [style](basket-share/basket-share.css).

### Crate Stack

**Try:** Set 26 paper tokens and capacity six.

**Expected:** 5 crates · 4 spare; five stack spans.

**Model boundary:** Ceiling division and unused model slots, no physical freight or storage guidance. See [source page](crate-stack/index.html), [runtime](crate-stack/crate-stack.js) and [style](crate-stack/crate-stack.css).

### Tea Table

**Try:** Click empty place1, choose Garden and place2, release occupied place1.

**Expected:** 2/8 PLACED then 1/8 PLACED.

**Model boundary:** Each slot stores selected design; click occupied clears. No actual tea service. See [source page](tea-table/index.html), [runtime](tea-table/tea-table.js) and [style](tea-table/tea-table.css).

### Guest Rooms

**Try:** Enter three synthetic people, Assign twice, Release Garden.

**Expected:** Garden assigned; duplicate warning; 3 AVAILABLE.

**Model boundary:** First-fit unoccupied model room with sufficient capacity. Summary counts unassigned rooms, not beds; no hospitality booking. See [source page](guest-rooms/index.html), [runtime](guest-rooms/guest-rooms.js) and [style](guest-rooms/guest-rooms.css).

### Seating Cards

**Try:** Select neutral host-owned guest, seat1 then seat2, release occupied seat1.

**Expected:** Duplicate warning then 0/6 SEATED.

**Model boundary:** Generic JS reads host name; original named HTML excluded; no actual attendees. See [source page](seating-cards/index.html), [runtime](seating-cards/seating-cards.js) and [style](seating-cards/seating-cards.css).

### Host Supplies

**Try:** Set Cups8 and Update, then Napkins12 and Update.

**Expected:** 4 missing then 0 missing.

**Model boundary:** Per-item max(0,target−value), no negative offset from surpluses. Toy list, no actual procurement. See [source page](host-supplies/index.html), [runtime](host-supplies/host-supplies.js) and [style](host-supplies/host-supplies.css).

### Napkin Pattern

**Try:** Set rows5 then diamond motif.

**Expected:** 20 spans, first diamond.

**Model boundary:** Four motifs per row, decorative colors/shape, no real textile manufacturing. See [source page](napkin-pattern/index.html), [runtime](napkin-pattern/napkin-pattern.js) and [style](napkin-pattern/napkin-pattern.css).

### Welcome Letter

**Try:** Enter fictional guest Friends.

**Expected:** Dear Friends, visible preview.

**Model boundary:** Title, body and host from native fields, fixed branded local filename/source host held. No actual letter sending or export. See [source page](welcome-letter/index.html), [runtime](welcome-letter/welcome-letter.js) and [style](welcome-letter/welcome-letter.css).

### Town Layout

**Try:** Fill plot1 default, select Market and fill plot2, Reset.

**Expected:** Garden: 1 · Market: 1 then 0/9 USED.

**Model boundary:** Nine slot toggle and per-type count, cartoon model only; no real urban layout, navigation or targeting. See [source page](town-layout/index.html), [runtime](town-layout/town-layout.js) and [style](town-layout/town-layout.css).

### Garden Paths

**Try:** Select alternate preset curve then direct in fixed drawing.

**Expected:** Two line segments then one.

**Model boundary:** Sum symbolic line lengths labeled fictional paces, no actual geography, travel or navigation. See [source page](garden-paths/index.html), [runtime](garden-paths/garden-paths.js) and [style](garden-paths/garden-paths.css).

### Planter Colors

**Try:** Fill planter1, choose Pink and planter2, remove first.

**Expected:** 2/6 PLANTED then 1/6 PLANTED.

**Model boundary:** Occupied click clears, decorative color names per slot, no botany or plant care. See [source page](planter-colors/index.html), [runtime](planter-colors/planter-colors.js) and [style](planter-colors/planter-colors.css).

### Civic Board

**Try:** Advance Plant flowers twice then Undo.

**Expected:** 2/4 FINISHED then 1/4 FINISHED.

**Model boundary:** Three local stages and count; snapshot undo, no actual town management. See [source page](civic-board/index.html), [runtime](civic-board/civic-board.js) and [style](civic-board/civic-board.css).

### Event Calendar

**Try:** Add default synthetic day twice, remove Mon.

**Expected:** Duplicate scheduled warning then 0/7 DAYS.

**Model boundary:** One event per day key, no actual calendar booking, messages or real event. See [source page](event-calendar/index.html), [runtime](event-calendar/event-calendar.js) and [style](event-calendar/event-calendar.css).

### Resource Chart

**Try:** Set Garden20, Craft15, Event10.

**Expected:** 100% complete; 45/45 POINTS.

**Model boundary:** Sum of selected toy values divided by sum of distinct targets (20+15+10), not average of percentages or actual resource planning. See [source page](resource-chart/index.html), [runtime](resource-chart/resource-chart.js) and [style](resource-chart/resource-chart.css).

### Patchwork Tiles

**Try:** Paint Tile2 with mirror enabled then Undo.

**Expected:** 2 COLORED then 0 COLORED.

**Model boundary:** Diagonal reflection (row/column transpose) and snapshot; decorative textile only. See [source page](patchwork-tiles/index.html), [runtime](patchwork-tiles/patchwork-tiles.js) and [style](patchwork-tiles/patchwork-tiles.css).

### Fruit Pairs

**Try:** Reveal Fruit card1 and6, Reset.

**Expected:** 1/4 MATCHED then 0/4 MATCHED.

**Model boundary:** Fixed decorative pairs, explicit hide/reset; no gambling, produce handling or food advice. See [source page](fruit-pairs/index.html), [runtime](fruit-pairs/fruit-pairs.js) and [style](fruit-pairs/fruit-pairs.css).

### Paper Strips

**Try:** Set sheet53 and strip10.

**Expected:** 5 strips · 3 left.

**Model boundary:** Integer division and remainder in virtual sheet model, no physical tools or cutting guidance. See [source page](paper-strips/index.html), [runtime](paper-strips/paper-strips.js) and [style](paper-strips/paper-strips.css).

### Garden Maze

**Try:** Move one step in paper puzzle then attempt blocked move.

**Expected:** 1 steps unchanged on blocked input.

**Model boundary:** Fixed 4×4 local paper-marker puzzle; only valid move increments, arrival marker status not terminal lock. No actual navigation/targeting. See [source page](garden-maze/index.html), [runtime](garden-maze/garden-maze.js) and [style](garden-maze/garden-maze.css).

### Lantern Ornaments

**Try:** Set seven ornaments and Honey pattern.

**Expected:** Seven spans, first background rgb(237,193,121).

**Model boundary:** Decorative color and glow preview, no actual lantern/fire/electrical instruction. See [source page](lantern-ornaments/index.html), [runtime](lantern-ornaments/lantern-ornaments.js) and [style](lantern-ornaments/lantern-ornaments.css).

### Town Story

**Try:** Check starting sequence; Up Prepare and Up Welcome guests, Check.

**Expected:** TRY AGAIN then CORRECT.

**Model boundary:** Fixed invented four-caption order, explicit Check, local puzzle only not real event or story copying. See [source page](town-story/index.html), [runtime](town-story/town-story.js) and [style](town-story/town-story.css).

## Architecture

The gallery selects an actual local document, rather than simulating a control. Each standalone chapter owns matching native HTML, JS IIFE, CSS and illustration. Selectors are document-local by design; do not combine multiple components with colliding IDs in one document. Each script receives genuine native input/change/click events and projects closure state into text, SVG or CSS. No shared backend, exported constructor, custom-element registration or documented custom event API.

```mermaid
flowchart TD
  A[Illustrated source gallery] --> B[Search and category]
  B --> C[Independent iframe]
  C --> D[Native labels and input handlers]
  D --> E[Fictional local state]
  E --> F[Text, CSS or decorative SVG]
  E --> G[Optional local file definition]
  H[Strict original-code archive] --> I[Actual installed JS and CSS]
  I --> J[Compatible isolated host document]
  J --> K[Exact response bytes and state evidence]
```

Strict consumers supply their own compatible labels, IDs, cleared visuals and local synthetic values before script executes. Existing authorized source markup/art can be test fixture outside archive, never package bytes. See [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md).

## Strict distribution

Baseline 6c8e60f11a37f761d1608246cb45eb8df7a0686b. At the original baseline no releases or visible packages were observed; original manifest version is not publication. Private source guards are enabled for all 26 illustrated manifests while retaining their names and versions. Source archive verifier expects illustrated HTML/WebP, not strict original-code distribution proof.

Verified GitHub strict v0.1.0: 23 reviewed generic original JS/CSS pairs plus umbrella @brajesh31-dev/slime-fan-ui; Market Stalls and Welcome Letter held source-only because of fixed artwork and named runtime or branded filename/source host respectively. Seating Cards generic JS accepts neutral host-owned values; named source HTML excluded. No rewriting to force eligibility. Three destination/scope forms (organization GitHub, personal npm, organization npm) contain 24 identities each, 72 offline-verified archive variants. Public npm staging deferred.

Strict packages omit HTML, all source or neutral replacement art, examples, new source-side types, named franchise values, media/audio/tools/dependencies. Allow exact original eligible scripts/styles, approved code-focused docs/license/metadata only.

For a verified release archive, install in isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Review actual exports and independent source DOM API, supply compatible labeled neutral host markup and cleared artwork, and verify actual installed browser JS/CSS bytes, not source fallback. [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md).

## Verification and accessibility

Existing suite defines all 25 chapters at 930, 390 and 320 CSS pixels (75 cases), plus three gallery width cases. Image decode, initial horizontal overflow, native interaction assertions, console errors, small reduced-motion context. Original suite includes local file export cases; this documentation audit does not invoke them. In separately authorized test runtime:

    TEST_ONLY=basket-share,host-supplies,patchwork-tiles node tools/test-components.cjs

Source and archive/browser installed proof remain independent. Existing source offline archive verifier covers 26 art-bearing manifests; it is not strict original-code archive verification. Separate hosted verification and actual registry/release evidence are recorded below. See [Testing](docs/TESTING.md).

Native labels and focus-visible styles, text count/validation, keyboard controls and reduced motion require actual review. Rebuilt booth buttons, tray, town board and puzzle cells may replace focused nodes; test after updates. Decorative paper geometry and model points are not measurements, money, real resource or navigation guidance. No certification. See [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Native source and strict host |
| [Packages](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Strict original-code and independent evidence |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native state and remaining limits |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Private reports and synthetic local data |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Rights and design |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful maintenance |

No real market goods, personal records, payments, financial advice, reservations, communications, navigation, targeting, hazardous guidance, music/audio or file export performed by this audit.

## Verified distribution

The [release inventory](docs/STAGING-INVENTORY.md) records 24 public GitHub package versions and named prereleases (23 controls plus umbrella) with 72 matching release attachments; 48 npm scope-specific archives are prepared offline, not submitted.

    npm install @brajesh31-dev/slime-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

### Public versioned downloads

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/v0.1.0/brajesh31-dev-slime-fan-ui-0.1.0.tgz) · [Tea Table v0.1.0 archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/tea-table-v0.1.0/brajesh31-dev-slime-tea-table-0.1.0.tgz). Both downloaded without authentication, matched their recorded SHA-256, and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; use versioned release links rather than Latest for previews.
