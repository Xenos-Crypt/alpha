# Website-to-Unity migration

Location inventory baseline: `Xenos-Crypt/alpha` commit `55e872f7c2416d424e5150ee804dcedaefdf9711` (27 November 2026). The current browser application remains separate. The user's Unity transport models and designs are retained.

## Location coverage

`Assets/Resources/World/website-locations.json` contains 710 location records: 709 map/building records captured from the actual browser world and the separately registered Yabatan Church. It includes repeated residential and commercial addresses; 710 does not mean 710 distinct landmark types. The exporter records the exact source revision and preserves source coordinates. These coordinates require review against Unity terrain and roads before use.

Regenerate from a locally served browser checkout:

```powershell
node unity/Tools/export-website-locations.cjs C:\Users\WINDOWS11\Documents\anotherworld-website
```

In Unity Play Mode choose **Another World > Audit website location migration (Play Mode)**. The report at `Logs/website-location-audit.json` compares source records with actual registered Unity facilities. Exact normalized names are candidates only, not proof of matching layout, appearance or gameplay. The initial audit found 130 Unity facilities and 49 name candidates; 661 records did not have a matching facility name.

## Current playable additions

- Reputation from -1000 Demon to +1000 Saint; 0 Neutral. Separate from XP.
- Opposing citizen and Yabatan public standing, resident dialogue and paid kindness with cooldown.
- Player-caused assault, knockout, monster defeat, vehicle theft and military supply theft change reputation. Training targets and non-player damage do not.
- Local prototype persistence under `AnotherWorld.Unity.Reputation.v1`; no shared cloud account or browser-save migration is claimed.
- Yabatan compound at the source location: courtyard, cathedral, pews, altar, window openings, spires, lights and eight believers. A clear central passage connects the gate to the interior. The cathedral provides shelter from exterior cold.

The compound is the first location pass, not a claim of complete website parity. Its doors are held open; animated doors, the website's side cells/lab, full ritual activity and monster population are still outstanding. No new leaders, history or quest outcomes were invented.

## Advancement criteria for each location

Preserve its identity and gameplay purpose; fit roads/terrain and existing Unity transport; provide accessible interior/exterior routes with collision clearance; use consistent material scale and appropriate lighting; implement the source interactions; check reputation/ownership restrictions; render and inspect the location; validate the actual Web player. Name-only, map-marker-only and generic-box placeholders do not count as finished locations.

Remaining work includes homes and house building, civic/commercial buildings, leisure venues, guild and military areas, regional/cave/island destinations, underwater/sky/space locations and their connected gameplay. Track exact records in the audit rather than assuming a whole category is complete.

## Verification

```powershell
dotnet run --project unity/Checks/TrafficChecks.csproj
powershell -NoProfile -ExecutionPolicy Bypass -File unity/Tools/verify-editor.ps1 -Method AnotherWorld.Editor.ReputationReview.Run
```

Visual review uses `AnotherWorld.Editor.LandscapeTransportReview.Run` with graphics enabled. It includes `Logs/reference-yabatan-exterior.png` and `Logs/reference-yabatan-interior.png`. After building Web, run `node unity/Tools/verify-reputation-web.cjs` for the actual instanced player.

Private design documents stay outside the repository. Player-facing dialogue does not expose their hidden history. This port does not yet implement the full Story Mode, authenticated persistence, cloud death-lockout enforcement or all website locations.

Browser verification exposed an integration issue: the existing dome cloak disables the entire warm-city scenery and traffic roots. Exterior locations must live outside those roots. The Yabatan compound and its believers now have separate exterior roots; the runtime and Web checks assert that both remain active after leaving the dome. A map marker alone is not evidence that the location renders.

## Verified milestone — 28 November 2026

C# logic/syntax checks and the actual Unity scene review pass. The scene review covers neutrality, faction thresholds, paid kindness and cooldown, persistence, combat attribution, exterior visibility while the city is cloaked, entrance/aisle collision clearance and cathedral shelter bounds. Reference renders were inspected and revised to close roof-end gaps and improve interior lighting.

The corrected Unity Web build succeeds. Chromium loads the real instanced player with no recorded browser errors; reputation starts at 0 Neutral, the compound and believers remain visible outside the dome, and the player walks through the gate. The arrival and courtyard screenshots were inspected after fixing the cloak-parenting bug. Reports and images are in `Logs/`. These are local software-rendered checks, not a mobile frame-rate guarantee. The complete website location migration, richer compound detailing/side rooms and authenticated Story Mode persistence remain unfinished.

## Source refresh ? 28 November 2026

Fetched website main at `373277fe` and merged it into the Unity source branch. The Unity Web loading video and poster now exactly match that revision (replacement video introduced by `783a697a`). The 710-record inventory remains from `55e872f7`; it has not been regenerated for the newer world. New website entrance roads, door-entry restrictions, terrain and other gameplay changes are present as website source, but are not yet ported into the Unity runtime. Do not treat a Git merge as runtime feature parity.
