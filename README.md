# That Time I Got Reincarnated as a Slime – Unofficial Fan UI

25 independent functional fictional market, hospitality, town planning and civic craft instruments. Inspired by [That Time I Got Reincarnated as a Slime](https://www.ten-sura.com/anime/tensura) Season 4, #11 in both [Anime Corner Spring 2026](https://animecorner.me/spring-2026-anime-of-the-season-rankings/) and [Summer 2026](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Market Stalls](market-stalls/): Allocate illustrated Tempest vendor portraits to three booths over two market sessions, prevent duplicate simultaneous vendor bookings and undo each allocation.
- [Market Inventory](market-inventory/): Search and filter fictional market goods, sort by stock quantity and show matching items.
- [Fabric Display](fabric-display/): Build a decorative fictional fabric stall display with adjustable stripe width, color and pattern direction.
- [Market Ledger](market-ledger/): Record fictional market supply purchases against 80 points, prevent overspending and undo entries.
- [Market Day](market-day/): Compare two fictional market activity times, show overlapping minutes on a live timeline.
- [Basket Share](basket-share/): Divide fictional produce units evenly into baskets, show leftover units and fill each basket visually.
- [Crate Stack](crate-stack/): Calculate fictional storage crates needed for a quantity of goods; preview the stack and unused positions.
- [Tea Table](tea-table/): Arrange fictional porcelain cup designs in eight tray positions, count occupied positions and clear.
- [Guest Rooms](guest-rooms/): Allocate fictional guest-room requests to rooms and show the number of available spaces.
- [Seating Cards](seating-cards/): Assign fictional guests to six numbered seats, prevent duplicate bookings and release each seat.
- [Host Supplies](host-supplies/): Compare fictional guesthouse supply quantities with targets and calculate shortfalls.
- [Napkin Pattern](napkin-pattern/): Design a fictional decorative napkin motif with adjustable repeated shapes and colors.
- [Welcome Letter](welcome-letter/): Compose a fictional welcome letter with live preview and download a local text copy.
- [Town Layout](town-layout/): Place fictional town features on a 3×3 map, choose feature type and count each placed type.
- [Garden Paths](garden-paths/): Compare fictional garden paths by a chosen stop and calculate their decorative map distances.
- [Planter Colors](planter-colors/): Arrange fictional decorative flowers in six planters, mix colors and remove individual plants.
- [Civic Board](civic-board/): Advance fictional civic tasks through planned, underway and finished stages, with undo.
- [Event Calendar](event-calendar/): Place fictional town events into a seven-day schedule, reject busy dates and remove events.
- [Resource Chart](resource-chart/): Track fictional resource points across garden, craft and public-event goals; calculate the weighted total completion.
- [Patchwork Tiles](patchwork-tiles/): Paint decorative textile squares with optional diagonal reflection, count colored tiles and undo strokes.
- [Fruit Pairs](fruit-pairs/): Reveal decorative fruit cards to match four pairs, hide unmatched cards and restart.
- [Paper Strips](paper-strips/): Calculate how many equal decorative paper strips fit into a virtual sheet and view the remainder.
- [Garden Maze](garden-maze/): Guide a fictional paper marker through a garden maze, prevent movement into blocked cells and count steps.
- [Lantern Ornaments](lantern-ornaments/): Arrange purely decorative paper lantern ornaments with adjustable quantity, color and glow preview.
- [Town Story](town-story/): Reorder four fictional market-day story captions, check the sequence and restore the initial puzzle.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
