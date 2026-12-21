# Phase 0 | FlightAirMap community fork

21 December 2026. **Partial baseline. No release or runtime support claim.** See [architecture](ARCHITECTURE.md) and [test record](COMPATIBILITY.md).

## Provenance

Upstream https://github.com/Ysurac/FlightAirMap.git, master at 7083d7a036ba8d66b4c8ba9ce8788686f74fb94f (15 June 2020, merge #456). The repository push timestamp is separate from the branch commit date. This fork copied master only. Work belongs on audit/phase-0. The newest tag and release displayed was v1.0-beta.21. Older visible entries included beta.20 through beta.12. [Tags](https://github.com/Ysurac/FlightAirMap/tags) and [releases](https://github.com/Ysurac/FlightAirMap/releases) remain upstream.

GitHub showed 122 issues and 3 pull requests. Triage [installation #468](https://github.com/Ysurac/FlightAirMap/issues/468), [startup #471](https://github.com/Ysurac/FlightAirMap/issues/471) and [delay #469](https://github.com/Ysurac/FlightAirMap/issues/469) as reports awaiting reproduction. The forks view showed abewartech (January 2026), CaptainRafael and furcalor (2025). Update dates alone do not establish an actively maintained successor. Compare changes before importing patches.

## Decisions in order

1. Establish an isolated PHP and database run before changing architecture. Keep the existing PHP pages and PDO layer for comparison. The README update note points to scripts/settings.php but install/index.php lines 27 and 53 use require/settings.php. Back up the latter and verify config persistence before any upgrade.
2. Test restore before migration. db/spotter_archive.sql starts with DROP TABLE IF EXISTS. Run only on a disposable copy. Verify row counts, timestamps and schema version before and after each migration.
3. Keep the installer private and disable write access after setup. Confirm PHP compatibility, provider availability and JS behavior with small regression tests before dependency upgrades. Avoid changing the renderer until the map and historical queries have a working reference.

## Distribution inventory

| Scope | Evidence and outstanding checks |
|---|---|
| Main project | LICENSE and README identify AGPL-3.0. Preserve notices and corresponding source. CREDITS identifies a separate historical Apache 2.0 revision. |
| Assets and data | CREDITS lists runway.png, aircraft images and countries.sql.gz under CC BY-SA 3.0. Check each model sources.txt and remaining datasets separately. |
| Browser code | CREDITS lists Leaflet and LeafletPlayback as BSD-2, D3 as BSD-3, Bootstrap, sidebar, Marker.Rotate and C3 as MIT. Verify actual bundled versions and notices. header.php references jQuery 3.2.1 and Bootstrap 3.3.7. Leaflet header reports 1.2.0. |
| Submodules | .gitmodules names Ysurac/Cesium-minified under js/Cesium and Ysurac/cloudflare-bypass under require/libs/cloudflare-bypass. Neither initialized. Check pinned licenses and necessity separately. Keep the latter disabled. |
| Providers | OpenStreetMap is configured by default. Mapbox, MapQuest, Yandex, Bing and Google are mentioned upstream. Check tile attribution, quotas and data reuse terms per provider before enabling. |

This review covers selected files. Full dependency and data rights verification, JS interactions, PHP execution and database upgrades remain open.
