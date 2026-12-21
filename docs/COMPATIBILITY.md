# Compatibility and test record

Target: Ysurac/FlightAirMap at 7083d7a036ba8d66b4c8ba9ce8788686f74fb94f. Status on 2026-12-21.

## Local results

| Check | Result | Scope |
|---|---|---|
| Source retrieval | Partial | GitHub file reads succeeded. Local git ls-remote failed with Could not resolve host: github.com |
| JS parse | 5 passed | V8 Function constructor, no execution. js/leaflet.js, js/Marker.Rotate.js, js/d3.min.js, js/jquery-3.2.1.min.js and js/bootstrap-3.3.7-dist/js/bootstrap.min.js |
| Schema projection | 3 passed | Node 26.14.0, in-memory SQLite, two generated positions for one fictional flight per projection |
| Installer and schema upgrade | Blocked | No PHP, Docker, MySQL or psql CLI on PATH. WSL reported it was not installed |
| Home, map, search, statistics | Untested | No PHP server, page logs or application screenshots |
| 3D, external sources, cron | Optional, untested | Disabled in this exercise |

## Repeat the offline check

From the audit branch root, use Node 26.14.0 and run:

```sh
node docs/baseline.cjs
```

The initial run used node docs/baseline.cjs fixture with the three SQL files fetched separately at the pinned revision. The script checks six shared column names and uses an in-memory projection. It verifies latest altitude and distinct flight count. It does not execute upstream DDL, PHP, constraints or migrations.

```text
spotter_live PASS (six-column projection only)
spotter_output PASS (six-column projection only)
spotter_archive PASS (six-column projection only)
```

## Runtime matrix to verify

README lists PHP 5.4+, MySQL 5.6.1+, MariaDB or PostgreSQL/PostGIS. Treat these as historical statements. Start with PHP 8.3 and MariaDB 10.11 as test candidates. Test PostgreSQL/PostGIS separately before claiming parity. Apache with rewrite is the first target. Nginx needs the supplied include.

Installer lines 79-113 check PDO, JSON, sockets and cURL, warn about ZIP and XML and leave several checks commented out. Preflight the actual PDO driver, DOM, SimpleXML, XMLReader, ZIP and rewrite support. Verify cache permissions and settings writes separately. Do not rely on the install screen alone.

Use a disposable isolated network, no host mounts containing credentials, no public listeners, no outgoing feeds and a fresh database. Lint PHP first. Run the installer, restart, check the installed flag and fetch the home page. Load synthetic rows through the supported importer, verify map coordinates, search DEMO01 and check statistics against a single flight. Compare a clean schema with an upgraded copy and test restoring the snapshot. Record exact image digests, logs and screenshots before marking this matrix complete.
