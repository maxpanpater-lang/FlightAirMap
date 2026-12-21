# FlightAirMap data flow at 7083d7a

Static reading, 21 December 2026. Arrows show logical dependencies. No receiver or third-party feed was connected.

```mermaid
flowchart TD
  SBS[Synthetic SBS input] --> D[daemon-spotter.php]
  D --> I[SpotterImport]
  I --> L[SpotterLive]
  I --> A[SpotterArchive]
  I --> S[Spotter]
  L --> DB[(SQL via PDO)]
  A --> DB
  S --> DB
  U[Installer and schema updates] --> DB
  C[update_db.php] --> DB
  DB --> P[PHP queries and pages]
  P --> M[Map and playback]
  P --> H[Search and statistics]
```

## Boundaries

- install/index.php loads class.settings.php and class.update_schema.php. require/settings.php carries the installation flag and configuration. See require/class.Connection.php lines 107 and 124 for the PDO connection paths.
- scripts/daemon-spotter.php lines 8-15 load source, SBS, import and connection classes. require/class.SpotterImport.php lines 9-16 connect the importer to live, archive, scheduler and statistics classes. The diagram shows a proposed test input. The fixture test does not run this daemon.
- db/spotter_live.sql stores positions, db/spotter_archive.sql stores history and db/spotter_output.sql supplies flight records used by require/class.Spotter.php. The flightaware_id index is distinct from the row primary key in the live table. Multiple samples can represent one flight.
- index.php, search.php and statistics.php are separate entry points. header.php loads shared assets. Leaflet handles 2D and Cesium is a separate 3D dependency. Map tiles, weather, imagery and route metadata have separate availability constraints.
- scripts/update_db.php documents a cron schedule dependent on METAR and NOTAM settings. Keep it disabled in offline tests. scripts/daemon-acars.php is a separate optional process. No AIS, APRS or ACARS data is required for baseline acceptance.

## Data minimization

Use generated identifiers only. The live schema also permits pilot identifiers and names. Keep these fields empty, record the source time in UTC and discard the test database after each run. Define retention and display filtering before enabling any real feed.
