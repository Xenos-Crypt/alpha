# LAWGIVER.md — the Lawgiver's decision log

One entry per run: what was decided, why, and what was declined. The owner reviews and merges every change.

## Meshy rebuild list

Replaced so far: nothing. (12-30 to 01-02: the Meshy balance was 2 credits, too little for any piece.)
Next, most-seen first: 1. the player's flat and Cinder Row (bed, stove, table, shack doors); 2. the opening film's stand-ins, in this order (see 2027-01-02): Mike, the headmaster, the bathroom mirror and basin, the school blazer, the phone, the shoes, then the snow beasts; 3. Ashford's high street (benches, bins, lamp posts, shop fronts; keep them instanced); 4. the rest.

## 2027-01-02 (the story, read aloud) — A storyteller reads the opening film

**Why:** the owner asked for it after seeing the acted opening: only the System spoke, the rest was subtitles.

**Change:** `system-voice.js` can speak as two people, the System and the storyteller (`who: 'story'`); `api/system-voice.js` takes `&v=story` for the second voice. `system.js` has the storyteller read every film line that isn't the System's. The next line is fetched while this one is read, so there is no gap. A scene still gets its full time if the voice is quicker, and waits for the voice if it is slower. Skipping stops the voice at once, and a line that arrives late stays quiet (before, a skipped System line could play over the next one). No voice service: the device's own voice. Master volume 0: no voice, reading time as before.

**Cost:** about 33 short lines, each voiced once and then kept by the CDN for a year.

**Tested:** `npm test` 217/217 (5 new). Headless with a stand-in for the voice service: the right voice asked for each line, in order, and skipping. The real voice has not been heard: the sandbox has no sound and can't reach the service.

## 2027-01-02 (the opening, acted) — The Story Mode film is played by actors, not only narrated

**Why:** the owner's own request (2026-12-29): everything the opening describes should happen on screen, as a cutscene inside the game.

**Change:**
- `opening-acts.js` (new) is the staging: for each page of the six film nodes (key + page number), a list of shots: where, who does what, camera, light. Moments are placed by how far through the page's words the reader is, so small edits to the words keep working. 14 pages, 58 shots.
- `opening-sets.js` (new): the school corridor, the headmaster's office, the snow outside the Dome, and the props in the flat. Built when the film starts, far off the map (x -9000), thrown away when it ends.
- `puppet.js` (new): poses one of the game's real people on top of the usual clips (hands and feet reach for a place, back, knees, head, lying down).
- `system.js`: an acted page shows its words a sentence or two at a time (`subtitles()`), so they don't cover the picture. The page lasts about as long as before (the fight page and the office page are a little longer). Click, tap, Space or Enter moves on one subtitle; holding Space runs through.
- The phone's messages and the System window's lines are read from the story page while it plays. No story text is in the repo.
- The bathroom mirror's reflection is cracked (one shader, no second reflection). Mike on the lane now has a fixed face, the same one as in the film (`bully.js` MIKE); he used to look different on every device. He is 1.93 m there now, a little shorter than before.
- `performance-budget.js` `jumped()`: after a cut, nearby things and lamps come back in the same frame.

**Safe by design:** the player is never moved (a stand-in with their looks and clothes plays them), and saves aren't touched. A page nobody staged, a page that fails, or people that don't download: the old camera marks play instead.

**Found while checking the recording:** the Dome is drawn round the camera by `frontier.update`, which doesn't run while the film has the world paused, so it could be missing from the whole film. `glowShield` now places it too.

**Meshy:** 2 credits, so no models and nothing spent. The stand-ins to replace are on the list at the top.

**Tested:** `npm run build`, `npm test` 212/212 (4 new; counted with the bridge landing merged in), no page errors. Headless: the whole film recorded; skipped through with clicks and Space; with the people files blocked (old film plays); with an extra page nobody staged (old marks for it, then acting again); reload in the middle, then Continue; phone-shaped screen.

**Noted, not changed:** reloading before the System page is over continues the game without the System switched on. It was like that before. The mirror only reflects while your own body is drawn, so in first person (where the film leaves you) it is a dark pane, as before; a first-person body in the mirror would be a nice next step.

## 2027-01-02 (bridge landing) — The harbour bridge comes down onto a road, and no street runs into its ramp

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector.) No new resident reports since 12-21.

**Why this one (the streets audit; the blocked lanes at (230, 716) and (210, 720) noted on 01-01):** the Ashford Harbour Bridge's ramp (x 210…230, on the ground at z 730) stands across the Capital's z 720 street. The street was painted straight on into the ramp's concrete side: zebra stripes half under the wall, a signal pole standing up through the deck on each side ((213, 712.6) and (227, 727.4)), and both lanes of the traffic network through the ramp. At its foot the bridge came down into a closed block: a pavement strip painted across the carriageway at z 729 and z 751, and lamp posts on the centre line at (220, 731) and (220, 749), with four more up through the ramp.

**Change:**
- `regional-environment.js`: the z 720 street ends at a T-junction on each side of the ramp (x 200 and x 240): no carriageway, zebra, centre line or signal for the arm that isn't there, a pavement along the ramp's walls, and a chevron board facing each street end, as on a real road that ends at a wall. The block at the foot (x 208…232, z 727…752) is now a 14 m carriageway, as wide as the deck, with a centre line, a 5 m pavement each side and a zebra at its mouth on the z 760 street.
- `main.js`: no lamp posts through the ramp or in that carriageway (those on the pavements at (211, 740) and (229, 740) stay).
- `bridge.js`: the ground around the landing (x 160…280, z 695…795) read 0.2 m, 8 cm under the streets and 20 cm under the pavements you see; it is now the Capital's own levels. The way out is in the streets' asphalt.
No save keys touched. The bridge, its deck and its walls have not moved.

**Tested:** `npm run build`, `npm test` 208/208 (new `bridge-landing.test.mjs`). No page errors, desktop and phone size. In the game (hooks in a copy, never in the repo), before → after:
- lanes of the traffic network through the ramp: 2 → 0; blocked spots in the whole network: 22 → 19, none left at the ramp;
- lamp posts in the ramp or its carriageway: 6 → 0;
- a car driven with the game's own controls down the ramp from z 690 to the z 760 street: arrives, no damage, no step;
- walked the new pavement beside the ramp, z 700 → 752: level all the way;
- routes town → Capital, Capital → town and (190, 718) → (250, 718): found before and after, the last one round by the z 760 street;
- `worldIds.scanNow()`: 0 faults.

**Declined / deferred:** no open issues and no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone. Meshy: 2 credits left, so nothing built.

**Problems noted for later (most serious first):**
- **Bridge traffic drives on the wrong side.** `bridge-traffic.js` keeps its cars on the right (going +z at x - 3.3) on both bridges; the town, the roaming cars and the taxis' routes all keep left (going +z at x + 2.2), so a taxi crossing a bridge meets its cars head-on. From the code; not yet watched in the game.
- The Aegis Prime Generator (260, 702) is 26 m wide on a 24 m block: its plinth covers the pavements and sticks 1…3 m into the streets round it (blocked lane at (258, 715.8)).
- Advertising boards (`world-advertising.js`) stand with one pole at the edge of a carriageway, e.g. (232.6, 750).
- The Capital's visible pavements are 2 m wide, but the ground is at pavement height for 4 m.
- From 01-01, still open: the line's legs in the water are not solid to boats; the line's square corners; the lane by (262, 716) is the generator above. The 23 cm kerb at Riverside Central's forecourt; the airfield "fence" at (-598, 60) crosses the taxiway's line; "Westhaven Local · Crossroads" (370, 522), whose road ends at its blank north wall; the naval base gate (-326.5, 280…291); Cinder Row's lanes at (690, 553) and (704, 503); pavements running over the north road; `isRoadAt` town band 165…180; the port's visitor path and level crossing; `person-stuck:48,-6`, `-2,3`; `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8`.
- Keys the owner can mark fixed (merged PRs): `grass-in-building:*` in the forest, `person-stuck:46…48,-10…-12`, `surface-overlap:47,-19` and `-5,41`, `building-on-road:-6,7`.

## 2027-01-01 (intercity line) — The intercity line no longer runs down Ashford's street and through the beach hotel

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector.) No new resident reports since 12-21.

**Why this one (the streets audit, first on the 12-31 list):** Ashford Outskirts station (120, 140) stood in the town's streets: the foot of its stairs (x 128.4…131.4, z 122…126) and its legs (125.8, 124) and (125.8, 157) were on the carriageway, and the stairs cut into the buildings at x 130.5. Looking at it from above showed worse: just south of it the viaduct and the trains went **straight through the Anthos Bay hotel** (x 68…128, z 189…201, 13 m high). Viaduct legs also stood in the middle of the street at (120, 125) and (120, 165), in the Capital's west street at (120, 705…905), and in the ships' channel under the lift bridge (120, 405), and none of them was solid.

**Change (`intercity-rail.js`, one line in `main.js`):**
- Ashford's end of the line is moved 60 m east, to x 180: over the empty field beside the town's outer street, over the beach, and back to the old line over the river at (180 → 120, 575). Its legs miss the volleyball court, the football pitch, the beach huts and the ships' channel. The town's x 120 street and the hotel are free of it.
- Ashford Outskirts station is at (180, 130), its platform on the town side, with a paved forecourt (x 165…171.6, z 106…146) from the kerb, where the zebra crossing lands (z 113), to the stairs and the lift. Map pin (170, 109). Same name, fare, lift, train and order of stations.
- Where the line runs over a street for too long to step a leg aside (the Capital's west street), the leg is now a portal: a slim leg behind each kerb and a beam across, as on real elevated railways.
- Every leg on land is solid.
- Saves: same format. A train saved standing at a station stands at that station's new place, and a player saved on the old Ashford platform wakes on the new one.

**Tested:** `npm run build`, `npm test` 205/205 (new `intercity-streets.test.mjs`). No page errors, desktop and phone. In the game (temporary hooks in a copy, never in the repo), before → after:
- car-sized circle through Ashford along z 122: stopped at x 127.3 → clear; z 123 and z 158: pushed aside 0.6 m → clear; x 116…124 clear;
- a car driven with the game's own controls down the middle of the Capital's west street: passed through the legs → under the portals, nothing to hit;
- walked over the zebra, up the stairs, onto the platform; boarded, paid 10 gold, rode to Riverside Central and got off on its platform; "Open the lift doors" from the forecourt;
- every lane of the traffic network (1,046 stretches): the same 7 blocked spots before and after, none by the line;
- meshes in the train's path on the new stretch: none but tree tops under the deck; `worldIds.scanNow()`: 0 faults.

**Declined / deferred:** no open issues and no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone. Meshy: 2 credits left, so nothing built.

**Problems noted for later:**
- The line's legs in the river and the bay are still not solid to boats.
- Lanes blocked on the traffic network, not yet looked at: (262, 716), (230, 716) and (210, 720) in the Capital.
- The line turns square corners with no curve (all of them, e.g. (180, 575)); real track needs a bend.
- From 12-31, still open: the 23 cm kerb at Riverside Central's forecourt; the airfield fence at (-598, 60); "Westhaven Local · Crossroads" (370, 522); the naval base gate (-326.5, 280…291); Cinder Row's lanes at (690, 553) and (704, 503); pavements running over the north road; the Capitol (280, 800) on the street strip; `isRoadAt` town band 165…180; the port's visitor path and level crossing; `person-stuck:48,-6`, `-2,3`; `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8`.
- Keys the owner can mark fixed (merged PRs): `grass-in-building:*` in the forest, `person-stuck:46…48,-10…-12`, `surface-overlap:47,-19` and `-5,41`, `building-on-road:-6,7`.

## 2026-12-31 (Riverside Central) — The Capital's south street is no longer blocked by a station staircase

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector.) No new resident reports since 12-21.

**Why this one (the streets audit, first on the 12-30 list):** Riverside Central, the intercity station at the Capital's south-west corner, came down on the wrong side. Its stairs (x 128.4…131.4, z 907…919) stood in the mouth of the south street (z 912…928), so both lanes nearest the kerb were blocked; they also cut 1.5 m into the corner building (130.2, 890…910), which swallowed half of the station's name sign. Two platform legs (125.8, 909) and (125.8, 920) stood in the junction.

**Change:**
- `intercity-rail.js`: the platform is on the open west side of the line (`side:-1`) and 4 m further south (z 929), so its stairs land at the zebra crossing that already crosses to that side (z 910). Its legs stand outside the stairs, off the carriageway, with beams under the platform to the viaduct (`legsOut`), as real stations over a street are built. A paved forecourt and a path lead from the zebra to the stairs and to the lift door. `stationFootprint()` says what a station stands on.
- `main.js`: no grass on that paving.
The line, the train and the other four stations are unchanged. No save keys touched. The map pin follows the stairs, (110, 908).

**Tested:** `npm run build`, `npm test` 200/200 (new `riverside-central.test.mjs`; `regional-transport.test.mjs` had the old platform's coordinates written in, now the new ones). No page errors. In the game (temporary hooks in a copy, never in the repo), before → after:
- a car-sized circle along the south street at z 915 and 917.8, both ways: stopped at x 132.5 / 127.3 → clear from x 114 to 200; the west street's x 124.5 lane: hit a leg at z 908 → clear;
- walked with the game's own movement: over the zebra, up the stairs, onto the platform (6.6 m), "Board the intercity train"; round by the path to the lift, "Open the lift doors"; rode to Capital Central and back, and got off on the platform;
- `worldIds.scanNow()` over the whole world: 0 faults. No grass on the forecourt.

**Declined / deferred:** no open issues and no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone; neither touches these lines. Meshy: 2 credits left, so nothing built.

**Problems noted for later:**
- Ashford Outskirts station (120, 140) has the same fault: the foot of its stairs (x 128.4…131.4, z 122…126) and its legs at (125.8, 124) and (125.8, 157) stand in the town's streets, and the stairs cut into the buildings at (130.5…138.5, 130.5…138.5).
- The viaduct's own legs stand in the middle of the street under it, with no median, at (120, 125), (120, 165) and (120, 705 / 745 / 785 / 825 / 865 / 905), and none of them is solid: cars and people pass through the concrete. They should be portals with a leg at each kerb, and solid.
- The kerb from that forecourt up to the zebra is a 23 cm step; a station with a lift should have a dropped kerb.
- From 12-30, still open: the airfield fence at (-598, 60); "Westhaven Local · Crossroads" (370, 522); the naval base gate (-326.5, 280…291); Cinder Row's lanes at (690, 553) and (704, 503); pavements running over the north road; the Capitol (280, 800) on the street strip; `isRoadAt` town band 165…180; the port's visitor path and level crossing; `person-stuck:48,-6`, `-2,3`; `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8`.
- Keys the owner can mark fixed (merged PRs): `grass-in-building:*` in the forest, `person-stuck:46…48,-10…-12`, `surface-overlap:47,-19` and `-5,41`, `building-on-road:-6,7`.

## 2026-12-30 (guild quarter drive) — The Hunter Association's street is no longer walled off by a shop

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector; the sandbox's shell still gets 403 from Supabase.) No new resident reports since 12-21.

**Why this one (the streets audit):** a sweep of every lane of the traffic network (523 stretches, a car-sized circle every metre) for anything solid. The worst: the Guild Quarter's street (x -204…-196, z -440 to -548), the only road to the Hunter Association HQ (-200, -567), ran straight into the front of the shop "Westhaven Local · Northfield" (-194, -459; x -205…-183, z -468…-450). Behind it, the contract board's obelisk (-200, -478) stood in the middle of the same carriageway. No car or taxi could reach the Association: the route from the town ended at the shop's front, 97 m short.

**Change:**
- `branches.js`: the shop stands 61 m further west along the same frontage, at (-255, -459), still facing the north road, between Aegis Vanguard's hall and the plaza. Same name, door, stock and interior.
- `frontier-world.js`, `main.js`: the contract board (obelisk, panel, sign and its "Read the hunter contract board" spot) stands beside the street at x -188, still on the plaza.
No save keys touched; a save standing where the shop now is gets pushed out of its wall. As in any town: the shop fronts the main road, the civic building's drive is open, and the monument is beside the carriageway.

**Tested:** `npm run build`, `npm test` 198/198 (new `guild-quarter.test.mjs`: no branch shop on any frontier or access road, board clear of the carriageway; both fail on the old code). No page errors. In the game (temporary hooks, not committed), before → after:
- route from (0, -300) to the Association: ends 97 m short → arrives;
- a car driven along it with the game's own collisions: stops dead at (-200, -448) → arrives, health 100; both lanes, in and out, clear;
- "Westhaven Local · Northfield": offered at its door, not at its back or sides; the board is read at (-188, -474) and no longer at the old spot.

**Declined / deferred:** no open issues and no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone; neither touches these lines. Meshy: 2 credits left, so nothing built.

**Problems noted for later (same sweep):**
- Riverside Central station (120, 925): its stairs (x 128…131, z 907…919) and a platform column (126, 920) stand in the Capital's south street (z 918, x 120…158). The stairs should come down on the pavement, or the street should end before them.
- An airfield fence (z 60, x -639…-568) crosses a 15 m wide strip of tarmac at (-598, 60) that the traffic network takes for a road (x -598, z 0…160).
- "Westhaven Local · Crossroads" (370, 522): its access road (x 358.5…365.5, z 534.5…569.5) ends at the blank north wall; the door faces east.
- The naval base gate (-326.5, 280…291): the barrier's posts stand 1 m inside the west road's lane.
- A shack front and a tree stand close against Cinder Row's lanes at (690, 553) and (704, 503).
- The pavements of side streets that join the north road (e.g. x -205 and -195 at z -446…-440) run on over its carriageway to the centre line.
- Barriers at (-461, -430) and (-461, -344) are a road-works closure (`diversions.js`, temporary), not a fault.
- Still open: the Capitol (280, 800) on the Capital's street strip; `isRoadAt` town band 165…180; no paved path from the x -160 kerb to the port's visitor steps; the rail level crossing by the port with no barriers; `person-stuck:48,-6` (1191, -151), `-2,3` (-49, 70); `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8`.

## 2026-12-29 (reach) — Pressing E reaches what is in front of you, never through a wall

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector; the sandbox's shell still gets 403 from Supabase.) No new resident reports since 12-21.

**Why this one (the what-if audit):** what you can use with E (`nearestInteractable`, `main.js`) was a plain circle round each thing, with no wall check, so you could use things through walls. A sweep of all 2,791 interactables in the game, standing at every free spot within reach of each (0.4 m grid, only where you can stand, at the right storey), found 112 that could be used through a wall, from 870 such spots. Examples:
- the mansions at The Reserve (x ≈ 1115, z 237 / 397 / 557 / 717): "Start a film" from the games room, through the cinema's side wall at x 1116;
- "Board the intercity train" (all five stations, e.g. (124.5, 6.6, 140)) from beyond the platform's outer railing;
- "Watch movies on TV" (-7630, 907), the underground weapons dealer (-8024, -2), the Maple Fields Homebuilders desk (170, 1193) from inside the closed office, and people behind kiosks and railings.

**Change:** new `reach.js` (`wallBetween`): the straight line from you to the thing must not cross a wall. What the thing stands in or on (counter, desk, door leaf, kiosk: anything within 0.45 m of it) does not count, nor round posts and trunks, nor walls on another storey (the same height rule as `collide()`). `nearestInteractable` uses it as its last check. Houses keep their own room rule (`usableFromHere`). No save keys touched; nothing moved in the world.

**Tested:** `npm run build`, `npm test` 196/196 (new `reach.test.mjs`, 4 tests). No page errors on load or while walking and pressing E. In the game (temporary hooks, not committed):
- the whole-world sweep: interactables that could no longer be reached from anywhere: 0 of 2,791 (only the slum's Flat 3 doors lost the 3 spots beyond the gallery rail, in mid-air);
- the cinema at (1115.1, 237): from the games room (1116.6, 235.6) before "E: Start a film", after no prompt; in the cinema (1114, 237) still offered;
- the intercity platform: from outside the railing (105.3, 6.6, 142.8) before "E: Board the intercity train", after nothing; on the platform (124.5, 6.6, 141) still offered.

**Declined / deferred:** no open issues and no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone; neither touches these lines.

**Problems noted for later:**
- Re-checked the 12-28 note on "The private quarters (guarded)" (600, 3, 983.8): there is no wall at z 985; that is the foot of the stairs, where the guard's barrier stands. Not a bug.
- Interactions still have no check for closed doors you could open: a door leaf counts as what you reach for only within 0.45 m of the spot.
- Still open: the Capitol (280, 800) on the Capital's street strip; `isRoadAt` town band 165…180; no paved path from the x -160 kerb to the port's visitor steps; the rail level crossing by the port with no barriers; `person-stuck:48,-6` (1191, -151), `-2,3` (-49, 70); `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8`.
- Keys the owner can mark fixed (fixed by merged PRs, not reproduced): `grass-in-building:*` in the forest (12-26), `person-stuck:46…48,-10…-12` (12-25), `surface-overlap:47,-19` and `-5,41` (12-28).

## 2026-12-28 (airport aprons) — The two airports' aprons no longer flicker through the taxiway and the access road

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector; the sandbox's shell still gets 403 from Supabase.) No new resident reports since 12-21.

**Residents' reports this answers (world_bugs):** `petition:surface-overlap:47,-19` (1169, -482) and `petition:surface-overlap:-5,41` (-115, 1036): "Two surfaces (BLK.SHT and BRN.CON) lie at the same height and flicker through each other." IDs `LND-SRF-BLK.SHT-REQ-1N757T` + `LND-SRF-BRN.CON-REQ-8W2MDC` (Northhaven) and `LND-SRF-BLK.SHT-REQ-1FPBVA` + `LND-SRF-BRN.CON-REQ-GTHMQW` (Capital). A whole-world surface scan (`worldIds.scanNow()`) found these two and nothing else.

**Cause (`airports.js`, `AIRPORTS`):** each apron (grey concrete, top 0.055 m) was laid 1–2 m under the asphalt next to it (top 0.06 m): 5 mm apart, so the two fight in the depth buffer and flicker.
- Northhaven: apron x 1168…1230, taxiway x 1156…1170 (2 m × 155 m strip).
- Capital: apron z 988…1036, but the terminal's front, where the access road (x -119…-112) arrives, is z 1035 (a 7 × 1 m patch, and a 1 m lip of airside apron poking out landside past the terminal front).

**Change:** Northhaven's apron starts at x 1170, edge to edge with the taxiway; Capital's ends at z 1035, the terminal's front, as at a real airport, where the apron is airside behind the terminal and the road and car park are landside in front of it. Nothing else moves: stand, plane, terminal, desk, road and ground unchanged. No save keys touched.

**Tested:** `npm run build`, `npm test` 192/192 (new test in `airports.test.mjs`: the apron must not lie under the taxiway or the road; it fails on the old code). No page errors. In the game, `worldIds.scanNow()` over the whole world: surface overlaps 2 → 0. Street-level screenshots at both airports before and after: the apron meets the taxiway with no gap of grass.

**Declined / deferred:** no open issues and no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone; neither touches `airports.js`.

**Problems noted for later (what-if sweep this run, every interaction tried from 24 directions around it, through walls):**
- Interactions use a plain radius with no wall check (`nearestInteractable`, `main.js`). Most hits are harmless (doors work from both sides; counters in closed rooms you cannot stand behind). Worth a look:
  - Mansions at The Reserve (x ≈ 1105–1126, z 237 / 397 / 557 / 717): "Start a film" (r 2.2) reaches through the cinema's side wall at x 1116 from the next room; "Sleep in the guest suite" upstairs through the bedroom walls.
  - "Board the intercity train" is a 22 m circle at platform height (`intercity-rail.js` boardSpot); its comment says it only reaches at the platform edge, but it reaches the whole platform and the outer railing's far side (e.g. (137.7, 140)). Only reachable from outside by flying; the platform itself is fine.
  - "The private quarters (guarded)" (600, 3, 983.8) reaches through the wall at z 985.
- Still open: the Capitol (280, 800) on the Capital's street strip; `isRoadAt` town band 165…180; no paved path from the x -160 kerb to the port's visitor steps; the rail level crossing by the port with no barriers; `person-stuck:48,-6` (1191, -151), `-2,3` (-49, 70); `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8`; `surface-overlap:-1,48`, `-3,48` (not found by today's scan; the owner can mark them fixed).

## 2026-12-27 (port forecourt) — You no longer sink into the slab in front of the port terminal, and its visitor steps reach the door

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector; the sandbox's shell still gets 403 from Supabase.) No new resident reports since 12-21.

**Residents' report this answers:** `petition:building-on-road:-6,7` (-160, 173): "The road runs straight into a building."

**Cause:** the Westhaven port terminal (`harbour.js`, walls x -207…-157, front wall z 169) stands on a 1.2 m base slab, drawn 60 × 72 m from z 165. But the ground the game lets you stand on (`groundAt`) only rose at the front wall (z 169), and only between the side walls. So:
- the 4 m strip in front of the terminal (z 165…169) and the strips beside it (x -210…-207 and -157…-150) were a slab you could not stand on: you walked inside it, sunk to the waist;
- the visitor steps (x -185…-179, z 163…169) were buried in the slab, only the bottom two treads showed;
- the town's x -160 street ran into the slab's front face at z 165, and the residents' audit, which thought the town grid's streets go on to ±178 (their asphalt, `roads` in `main.js`, is 330 m across, so they end at ±165), saw it running 9.5 m into the terminal.

**Change:**
- `harbour.js`: the base slab starts at the front wall (60 × 68 m, z 169…237), and you can stand on all of it (`groundAt` x -210…-150, z 169…237 at 1.2 m). The visitor steps now stand free in front of the door, ground to threshold, as at a real terminal entrance.
- `main.js`: the town grid's street strips in `roadRectList` end at ±165, where the asphalt ends. Roaming traffic skips the town (|x|, |z| < 182) and so is unchanged; road works, recovery and the residents' audits now see the streets that are really there.
No save keys touched; no collider changes.

**Tested:** `npm run build`, `npm test` 191/191 (new `port-forecourt.test.mjs`: both tests fail on the old code). No page errors. In the game (temporary hook, not committed): the residents' building-on-road check over the whole world found 2 → 1 (the port gone; the Capitol remains, below). Street-level screenshots before/after at (-150, 145) and (-190, 150): before, a sliver of two treads under the sign; after, the full flight of six steps rising to the doorway.

**Declined / deferred:** no open issues, no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone; neither touches these files.

**Problems noted for later:**
- The audit still flags the Capitol (280, 800) on the Capital's main crossroads: the Capital's street strip z 791.5…808.5 runs through the closed precinct (guarded-sites.js closes it to traffic; visually a plaza). The audit should skip the precinct, or the strip should stop at the precinct's edge.
- `isRoadAt` still calls the town's 165…180 band road (`Math.abs(x) < 180` rule) though there is no asphalt there, e.g. grass at (-175, 163). Check what uses it before changing.
- There is still no paved path from the x -160 street's kerb across the grass to the visitor steps (about 15 m).
- The intercity rail crosses the x -160 street at ground level by the port (about z 162) on a zebra crossing, with no level-crossing barriers.
- Older keys still open: `building-on-road:9,31` (215, 775) and `10,33` (246, 820) no longer reproduce (the audit finds nothing there now); the owner can mark them fixed. `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8`; `surface-overlap:-1,48`, `-3,48`, `47,-19`, `-5,41`; `person-stuck:48,-6`, `-2,3`.

## 2026-12-26 (back inside) — Coming back in by any way but the gate no longer throws you back out to the snow

**The owner's report (live, in this session):** he kept spawning outside the barrier and could not get back in. With admin powers he flew in, but the moment his feet touched the ground he was back in the outside zone.

**Cause (`story.js` `clampOutside`):** while you are outside, the game holds you between the shield (+40 m) and the river. It knows you are outside by a saved flag, `story.outside`, and only the gate's "Go back in" (and escaping) cleared it. Everything else that brings you back in left the flag set: fainting outside (you wake at home), an admin teleport or flight, a taxi... So the first step on the ground threw you out to 1,390 m from the centre. The flag is saved, so a reload did the same again. Landing at the exact centre was worse: the position became NaN.

**Change:** if you are inside the shield while the flag says outside, you came back another way, so the flag is cleared and you stay where you are. Walking in through the shield from the snow is still impossible: the clamp never lets you get inside it on foot. No save key changes. Saves already stuck are freed on the first step inside.

**Tested:** `npm test` 189/189 (new `outside-return.test.mjs`; 1 of its 2 tests fails on the old code). No page errors. In the game (temporary hook, not committed), going out through a gate and then fainting: before, home at 639 m, then thrown to 1,390 m on the first step, and landing at the town centre gave NaN. After, you stay at home (639 m), the town centre stays put, and walking at the shield from outside still stops you at 1,390 m.

## 2026-12-26 (grass in trunks) — No grass up through the forest's tree trunks, and a tree is no longer called a building

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector; the sandbox's shell still gets 403 from Supabase.)

**Residents' reports this answers (world_bugs):** 86 of the 88 unfixed `petition:grass-in-building:*` keys, all filed from 12-21 on, the day after the woodland was planted (#228). All are in the forest: x 403–1308, z -241…1297 (e.g. `49,-8` (1236, -207), `29,4` (727, 111), `34,18` (860, 448), `50,30` (1254, 757), `18,41` (459, 1022), `30,48` (760, 1206)). The full list is in the PR.

**Cause:** the woodland's ~37,000 trees are not colliders; they have their own `woodland.hits()`. `grassSpot` (`main.js`) only asked the colliders, so tufts were seated inside trunks. The residents' audit (`auditGrass` in `world-ids.js`) uses `blockedAt`, which does count the trees, and so reported each one as "Grass is growing inside a building".

**Change:** `grassSpot` refuses a spot inside a standing tree's trunk (+0.15 m). The audit's building check now asks built things only (`blockedAt(..., trees=false)`), because its words say "building". No save keys touched.

**Tested:** build, `npm test` 187/187, no page errors. In the game (temporary hooks, not committed), tufts regrown at 8 of the reported spots, old code → new: tufts inside a trunk 1,115 of 146,714 → 0 of 144,776; the game's own grass audit raised 1,085 "grass inside a building" reports → 0. No tuft inside anything built either way.

**Declined / deferred:** no open issues and no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone; neither touches these lines.

**Problems noted for later:**
- `petition:grass-in-building:0,7` and `1,7` (12–17, 171), from 12-05, before the woodland: not reproduced today (no tuft there inside anything). Probably fixed by an earlier change; the owner can mark them fixed if he agrees.
- A tuft seated where a tree was felled stays put if that tree grows back over it, until the player walks away and back (tufts are only reseated when left behind). Small; watch for new reports.
- Still open from 12-25: `person-stuck:48,-6` (1191, -151); `surface-overlap:47,-19` and `-5,41` at the two new airports; Northhaven's public buildings have no back door. From 12-20: the Galleria car park; the port's visitor entrance; the prison route; places no route reaches.
- Older keys still unfixed: `building-on-road:-6,7` (-160, 173), `9,31` (215, 775), `10,33` (246, 820); `car-in-building:4,1`, `-6,2`, `5,5`; `grass-on-road:9,4…9,8` (x 214–227, z 88–188); `surface-overlap:-1,48`, `-3,48` (GRY.CON / BLK.WOD at z 1194).

## 2026-12-25 (Northhaven pavements) — Northhaven's public buildings step back from the kerb, and its walkers stop walking into them

**Player reports (world_bugs, `petition:note*`, fixed = false):** none. (Read through the Supabase connector; the sandbox's shell still gets 403 from Supabase.)

**Residents' reports this answers (world_bugs):** `petition:person-stuck:47,-12` (1169, -288), `48,-12` (1191, -288), `47,-11` (1169, -272), `48,-11` (1191, -272), `47,-10` (1169, -250), `48,-10` (1191, -250), `46,-11` (1151, -272): "Someone kept walking into a wall, going nowhere."

**Cause:** Northhaven's walkers go from corner to corner of each block, 11 m from its centre (`cornerPos` in `main.js`), on the 2 m pavement between the buildings (20 m wide) and the kerb (12 m out). The 13 public buildings (`world-expansion.js`: hospital, police, fire station, school, city hall, bank, supermarket, post office, library, community centre, water and power, health centre, market) were 24 × 22 m. Their walls stood on the kerb line, so there was no pavement in front of them, and all 52 of their corners were inside a wall. 41 of the 100 walkers got stuck within two minutes, and the Rule Keepers kept moving them, often to another corner inside a wall.

**Change:** the public buildings are now 20 × 20 m like the other buildings in the block, with the same 6 m doorway under the sign. Real streets work this way: the building stands behind the pavement, not on the kerb. The "Use ..." spot moved 1 m with the front wall (z − 7), so it is still just inside the door. Nothing else moved: same places, signs, receptionists and map pins. No save keys touched.

**Tested:** `npm run build`, `npm test` (187 of 187, including the new `northhaven-pavements.test.mjs` fails on the old code). No page errors. In the game (temporary hooks, not committed), the old build compared with the new one:
- pavement corners inside a wall: 52 → 0
- walkers walking into a wall during 120 s of the game's own walking: 41 of 100 (at 1169, -288; 1129, -272; ... the reported spots) → 0
- Health Centre: "Enter Northhaven HEALTH CENTRE" from the doorway, "Use ..." just inside; nothing from behind it or either side.

**Declined / deferred:** no open issues, no Petitions issue. Open PRs #163 (museum) and #196 (space centre) left alone; neither touches `world-expansion.js`.

**Problems noted for later:**
- `petition:grass-in-building:49,-8`, `49,-9`, `50,-8`, `50,-9`, `49,-10` (x 1223–1242, z -241…-207): grass inside something solid just east of Northhaven, near the Northhaven metro station (1211, -200). Not looked at on the spot yet.
- `petition:person-stuck:48,-6` (1191, -151): not a wall corner (that corner is clear). Probably someone held up by a parked car or a crossing. Watch it.
- `petition:surface-overlap:47,-19` (1169, -482) and `-5,41` (-115, 1036): BLK.SHT on BRN.CON at the two new airports (Northhaven's and the Capital's). The aprons, taxiways and car parks sit within 6 mm of each other (tops 0.055 to 0.06 in `airports.js`).
- Northhaven's public buildings back straight onto the street behind them (z + 10). There is a pavement now, but no back door.
- Still open from 12-20: the Galleria car park; the port's visitor entrance; the prison route; the places no route reaches.

## 2026-12-21 (escort marker) — Number eight is marked, you hear how he is, and a failed quest costs XP

**The owner's report:** the job told him to keep number eight alive but didn't show where number eight was, didn't say how he was doing, didn't say the quest had failed, and failing cost nothing.

**Found:** his number was only chalked on his back. The quest never changed while he was being mauled. The warnings that existed were ordinary messages, which the game sends to the Info Hub instead of the screen when no key has been pressed for a moment (mid-fight with the mouse, that is most of the time). The quest only failed after the last wolf was dead, and its notice came just before a story page that covered it.

**Owner's decision:** a failed quest costs XP, not reputation ("I ain't the instructor").

**Change:**
- `shield-job.js`: a badge over his head (his 8 and a health bar) that shows through everything during the walk, the fight and the way home; the arrow points to him when the wolves come; the quest says how he is; System messages at 60% and 30%; the quest fails the moment he dies, with the reason, after any story page.
- `system.js`: a failed quest takes back the XP it was worth, never below the start of your level, and says so ("Penalty: −80 XP"). The same goes for quests the story director fails.
- `main.js`: `loseXp` for the System.

**Tested:** build, `npm test`, and the job played in the game with the wolves left on him: badge over him, quest text updating, both warnings on screen, "Quest failed: Keep number eight alive. The wolves killed number eight. Penalty: −80 XP" when he died, XP 150 → 70.

## 2026-12-21 (staff AI) — People at their posts talk in their own words too

**The owner's report:** the border guard answered "what are you doing" with "Sorry, I didn't catch that".

**Cause:** #236 gave the AI to residents only. People at a post (guards, receptionists, the road crew, security, the hunter at his cart...) were left on the old fixed lines.

**Change (`npc-conversations.js`):** they get it too. What they are and what they have just told you go to the AI, so they keep to their own message and don't make up new facts. "Say that again" and "Bye" are still the game's. Each post remembers its own conversation (two gate guards are two people). Story conversations are untouched. With the AI down, the old lines, as before.

**Tested:** build, `npm test`, in the game with a stand-in for OpenAI: two gate guards and the estate security answered in their own words; "say that again" gave their real message; with the AI down, the old line.

## 2026-12-20 (airports) — An airport for the Capital and one for Northhaven

**The owner's request:** planes need other places to land; maybe one airport for each city.

**Decided:** two new airports, sited on land checked clear first (they need about 340 by 120 m): **Capital Airport** (-115, 985), south of Riverside station, serving the Capital and Riverside; **Northhaven Airport** (1135, -380 to -672), south of Northhaven beside the admin's estate. The town keeps Ashford Regional. Cinder Row has no room for one.

**Change:** `airports.js` (new): runway with markings, numbers and lights, taxiway, apron with a plane you can fly, a terminal open to its road with a flight desk, a control tower, a windsock, a car park, a road in (`road-links.js`). No trees or grass on airport land. The scheduled flight (`transport.js`) now goes round all three: it lands, taxis to the stand, lets people off, boards and flies on. You can ride it from one to the next. The flight desks say where it is and when it calls. Saves carry on where the flight was.

**Tested:** build, `npm test` (2 new), no page errors. Headless: the flight followed through four rounds, landing at each stand; nothing tall in its path on any leg, and it stays inside the shield; ridden from Ashford Regional to Capital Airport and got off at the stand; cars can drive to both terminals; nothing stands on either runway.

**Problems noted for later:** Northhaven's flight comes in low over the town (the other end of the runway faces the shield). Planes still land on any flat ground; the airports are where the flight goes, not a rule for players.
## 2026-12-20 (ring roads) — A second way round in the west and in the east

**The owner's decision:** yes to one link road on each side, so that closed roads there can have real diversions.

**West:** a ring road (1.4 km) from the north road's west end (-461, -440), behind the airport (z -330, 100 m beyond the end of the runway), down x -905 to the airport road, and on to the prison road at (-998, 266). Anthos State Prison, the three mountain caves and The Narrows had roads that joined nothing; they can be driven to now.
**East:** the second way was already there. The road over Sunset Ridge (x 960, z 565 to 1092) was drawn and could be driven, but the road map didn't know it, so traffic and taxis never used it. It is registered now.

**Result:** the north road, the airport road, the airfield road and the ring itself are now closed with a diversion instead of one lane with lights. Still one lane, because nothing else leads there: the far-east road (946), the west road (-329), the airport's own drive, the raceway's road, the Academy's road.

**Tested:** build, `npm test` (2 new), no page errors. Cars driven along the routes: town to the prison gate, the prison to the north road round the ring, over the ridge, town to the airport; all arrive. Nothing solid and no tree on the new road.
## 2026-12-20 (jams) — Cars no longer jam for good at road works and junctions

**Found:** a test of the diversions (#229) failed once in a while. Behind it were real faults, seen by repeating it hundreds of times:
- At one-lane road works: when the crew arrived while cars from both sides were alongside, or when a car slid over the stop line, two could end up nose to nose in the open lane and stand there until the works were over (hours).
- At any junction, works or not (older than #229): cars near you could each wait for the next and never move again. In a small test world that took minutes to happen.

**Change (`traffic-roam.js`):** a light stays red until the lane is really empty. Cars that are there when the work begins finish in their own lane. A car that can't stop in time drives on and the other side waits for it. At a junction, after 7 seconds, the one that has waited longest edges out past other cars that are standing still; never past you or your car.

**Tested:** build, `npm test` (2 new; they fail on the old code). 500 simulated runs of nearly seven minutes each, half of them begun nose to nose: longest wait 54 s (the lights), none stuck. Before, waits of 10 minutes with no end.
## 2026-12-20 (estate trees) — No forest inside the admin's estate

**Found (after #228 was merged):** the forest is planted when the game loads, but the admin's estate (x 820 to 1060, z -810 to -350) is built after the admin signs in. So for the owner 2,219 trees stood inside his walls: on his lawn, round the house and on his airstrip. Nobody else has the estate, which is why the map of bare land counted it as open.

**Change:** when the estate is built, the woodland inside its wall is cleared for good (`woodland.clearRect`, `main.js`).

**Tested:** build, `npm test`. In the game as the admin: 2,219 trees inside before, none after; from above, the lawn and airstrip are clear and the forest stops at the wall. Checked with the same map: no trees inside any other wall or fence.

## 2026-12-20 (woodland) — Forest on the empty land, and woodcutters who clear it for new buildings

**The owner's request:** places without buildings feel plain; make them forest, and add woodcutters who can cut it down so that buildings can grow.

**Found:** about 3 km² inside the dome was bare grass.

**Change:**
- `woodland.js`, `woodland-land.js` (new): some 37,000 trees on that land (pine, oak, birch), 8.5 m or more from every road, building, wall and map pin. Solid, a car can knock one down, and it grows back. Left open on purpose: the airport and both ends of its runway, the raceway's infield, the parks, the military sites, the space centre, Skyhaven's port.
- The woodcutters (Northwood Sawmills, a map pin) work on the real clock like the builders. The day before builders come to a plot they clear it. Otherwise they fell one of twelve patches, two hours each, about a tree every three to six minutes, and it grows back while they do the others.
- The builders were nearly out of land (two plots left), so there is a new crew, Northwood Homes, with three plots in the forest by the Academy's road: Academy Court from 22 December, then Woodside Parade and Cadet House.
- New wind turbines clear their own ground.

**Cost, measured:** planting takes well under a tenth of a second at load. Only the trees within 58 m are drawn in full; from three forest viewpoints it adds about 55 to 70 draw calls and 2 to 3% more triangles.

**Tested:** build, `npm test` (4 new), no page errors. Headless: no tree on a road or touching anything solid; walked into 300 trees from four sides, never inside a trunk; a car fells one in two or three hits, like the old trees; the routes to all 180 places are the same with and without the forest; one patch followed from first tree to grown back; the talk with the woodcutters in the real game.

**Limits:** the logs don't go into the supply chain yet. Not tried on a real phone.

## 2026-12-20 (academy street) — The Heroes Academy and the Special Force HQ get a road, and a front that faces it

**Player reports (world_bugs):** none unfixed. (Read through the Supabase connector; the shell cannot reach Supabase.)

**Found (streets audit: a route from the town to all 180 places on the map, and every piece of road that joins no other):**
- The Academy (220, -260) and the Special Force HQ (300, -260) stood on a street (z -228 to -212) that joined nothing. A taxi stopped 89 m and 148 m short.
- Both, and the weapons shop (180, -180), were built back to front: a blank wall to the street, the opening and the sign on the field side. The Academy's driveway ended at that wall; the HQ's ended beside the building.

**Decision:**
- Two link roads (`road-links.js`): from the town's north-east corner (160, -164) north, then east along z -221 to the street. The corner's traffic lights already stood either side of that arm.
- `adventure-services.js`: the three buildings open to the street, sign over the opening, paved apron in front. Desks, map pins and the shop's licensing counter moved with them.
- The HQ's driveway moved from x 278 to x 306.5, so it ends at the opening and clear of the parked army cars and the soldiers.

**Tested:** build, `npm test` (2 new in `academy-street.test.mjs`; both fail on the old code), no page errors. Headless, before → after:
- Route from the town and from Cinder Row: 89 and 148 m short → at both doors. A car driven along it arrives, hitting nothing.
- Walking at each building from four sides: let in from the field only → from the street only.
- Played with the keyboard: W from the street, E at the desk, all three work. On the old game the same keys end at the Academy's blank wall.
- No wandering traffic came by in the simulated check, so how it behaves on the new road is not seen yet.

**Rejected / deferred:** no open issues. Open PRs #163 and #196 left alone (#196 also edits `access-roads.js`, other lines).

**`building-on-road` `-6,7` (-160, 173):** not a building on a road. The drawn street ends at the quay (about z 168); the router's strip for the town's streets (`roadRectList`, to z 178) runs on into the port's wall. Shorten the strip there.

**Problems noted for later:**
- The Galleria's car park (592–658, 98–113) joins no road; the x 540 road is 45 m away. That road is on a hill there (`HILLY`), so it needs a level stretch at the junction.
- The port's visitor entrance (-182, 169) has steps but no path or road to it, only grass.
- The Galleria, the supermarket (590, -43) and the police headquarters (410, -45): no route ends at the door (81, 33 and 35 m short).
- Other places no route reaches, not looked at on the spot: driving school (-670, -528), 198 m; The Narrows (-970, -175), 396 m; Skyline Aviation (-650, -166), 283 m; business offices (310, -62), 115 m; Starlight Cinema (523, -680), 95 m; Thunderbolt (452, -644), 115 m.
- From yesterday's list: The Reserve is fine (the route stops on the avenue outside the plot; the rest is its garden), and the prison's route ends on the wrong side of the wall at (-685, 465) instead of at the gate (-878, 682).
- Still open from before: the Capitol (280, 800) on the Capital's main crossroads; `grass-on-road` `9,4`…`9,8` under the bridge deck; the kink at x 178–180 on z 74.5–81.5; `surface-overlap` (-32, 1194), (-74, 1194); `grass-in-building` (12, 171), (17, 171); the learner cars inside each other at (0, 0, 0) until the first tick; the prison's open sally port; the hospital car park's column (-302, -196) and no ramps; the restored blocks by Cinder Row have no pavements; a car off the road for about 3 s between the town and Cinder Row.

## 2026-12-20 (resident AI) — Residents talk in their own words

**The owner's request:** the residents all say the same things; use the API key for them.

**Found:** a resident's first line came from a handful of fixed ones ("Hm? Can I help you?"), and anything typed got a stock answer, so everybody sounded alike. The server already had an AI reply function, but it was written for an older version of the game and was taken off the site in #219 (the 12-function limit).

**Change:**
- `api/resident-talk.js` (new, 10 of the 12 functions): the model writes the resident's next line from what the game knows about them: name, age, job, temperament, mood, what they think of the player, whether they have met, a grudge, what has happened to them lately, the time, the weather and where they are. One or two spoken sentences. It must not make up places, people, prices or events, never says it is an AI, and treats the player's words as data, not instructions.
- `npc-conversations.js`: the first line when you walk up, and the answer to whatever you type or say, come from it. Questions that need the game's facts (your reputation, the government, a coffee, a file you bought), insults, threats and goodbyes are still answered by the game, so the game's rules still decide what happens. The conversation is remembered while it lasts.
- If no answer comes within 2.6 s (first line) or 4.5 s (a reply), because the player is offline, the key is missing or it's busy, the game's own lines are used, as before. Story conversations are never handed over.

**Cost:** every line is a call on the OpenAI account (gpt-4o-mini, at most 120 tokens). The server allows each player 20 calls a minute. It uses the same OPENAI_API_KEY as the other AI functions.

**Tested:** build, `npm test` (2 new), no page errors. In the game, with a stand-in for OpenAI: three residents each greeted with their own details and answered with the conversation remembered; reputation still from the game; with the server down, and with it slow, the game's own lines came back in time. Not tried against the real OpenAI from here.
## 2026-12-20 (voices) — Men speak with men's voices, women with women's

**The owner's request:** a character's voice should match them, male or female.

**Found:** every speaking person got a random voice from the device's English voices, and a random pitch. With the same 20 residents, 10 had the wrong kind of voice, and they shared only 2 different voices between them.

**Change:** `voices.js` (new) picks from the voices the device has (their names say which are men's and which women's: Daniel, Samantha, "Google UK English Female", Microsoft David and Zira...). Where a device doesn't say, the pitch is lower for men and higher for women. Who is speaking: a resident's own body; for a title ("The hunter", a receptionist), the person standing at the desk, or the title's words. Each person keeps one voice.

**Tested:** build, `npm test` (3 new: Mac, Chrome, Windows and Android voice lists). In the game, with a set of voices given to the browser: residents 20 of 20 right and 17 different voices; people with titles 41 of 41 right. Real devices' voices were not heard.
## 2026-12-20 (world music) — The song plays on in the background

**The owner's request:** a background song in the game too, which the player can stop in Settings.

**Change:** `theme-music.js`, `index.html`. The song used to fade out a minute after you came into the world. Now it goes on softly: the song, 45 seconds of quiet, the song again. Settings > Sound has a switch (on by default) and its own volume; both are remembered. Somebody who had already turned the music off on the menu doesn't get it in the world either. It makes way for the radio, the jukebox and films, and gets quieter under a voice.

**Tested:** build, `npm test`, and the real page in a browser: menu, world, the pause, the switch, the volume, the radio, a reload. iPhones ignore a page's volume, so there it goes through the sound mixer; only tried with a pretend iPhone.

## 2026-12-20 (diversions) — Roads being worked on are closed, and the traffic goes round

**The owner's request:** while a road is being built, divert the route so cars don't just drive there until it's finished.

**Found:** the road crew put out cones and a sign, and every car drove straight through them (10 of 10 in a test).

**Change:**
- Where there is another way round, the road is closed: a barrier across both ends, ROAD CLOSED, and a DIVERSION sign pointing the way at the junction. Wandering cars don't turn in, and cars already on it turn round. Taxis, tow trucks and police plan their route round it (`traffic-roam.js`, `roadRouter` in `main.js`, `diversions.js` new).
- Where it is the only road to a place, closing it would cut the place off. One lane stays open, with temporary traffic lights, as in real life. Most country roads are like this.
- A pothole being mended never closes a country road; in the town, cars take another street until the crew has gone. Buses keep their route.
- A new road that is still being built counts as closed or one lane in the same way. None is being built now.

**Also fixed:** 90 m of road were missing at x 410, z 477 to 566, in front of Riverside Business Centre (425, 495) and Bayview Heights (425, 550), which face it. It was also the only missing piece of a loop, so before this hardly any road had a way round.

**Tested:** build, `npm test` (3 new), no page errors. Ten minutes of simulated traffic at each kind. Closed (x 540): the only cars in the works were 2 that were already there, driving out. One lane (x 960): all 10 got through, none in the dug-up lane, never both directions at once, longest wait 53 s. A route that used x 540 (387 m) goes round it (2 km).

**Problems noted for later:** these roads have no other way round, so they can only go down to one lane: the west road (-329, 115 to 505), the airport road (z 257), the airfield road (960, 120 to 565), the far-east road (946, -95 to 125), the north road (z -444) and the raceway's road. A second link in the west and one in the east would give both sides a loop.

## 2026-12-19 (bridge route) — Taxis, tow trucks and police find the way over the harbour bridge

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` at (3, 655) ("this dude ... just staying there"; its picture: a resident standing on the corner by the Riverside gate). Watched again, 5 minutes of game time with the player at the spot: 30 residents passed the corner and none stood there longer than 5 s. Not reproduced since #183 and #190; it can be marked fixed. No new player reports. (Read through the Supabase connector; the shell cannot reach Supabase.)

**Found (streets audit, from the list of 12-18):** no route led from the town to the Capital. A taxi booked from (4, 30) to the Government Offices (300, 888) drove to Riverside, stopped at its wall at (85, 774), 244 m short with the river in between, and said "You've arrived". Two causes in `main.js`:
- `blockedAt` has no heights. The harbour bridge's concrete ramps are solid *under* the deck, and the router took them for a wall across the road.
- The router only looked 350 m around the trip. From Riverside or Cinder Row the way goes further round than that.

**Decision:**
- `blockedAt` can be told how high you are, and then uses the same rule as `collide()`. Used by the router (on the bridge) and by `followRoute`; everybody else calls it as before.
- The router knows the bridge has two levels: on and off at its two ends only, never through the railings, and the Capital's z 680 street passes beneath. (Before, cars on that street scraped through the railings' line for 4 s; now they don't.)
- If there is no way within 350 m it looks as far as 850 m. If that fails too, it doesn't look that far again for that trip for 30 s.

**Tested:** build, `npm test` (4 new tests in `bridge-route.test.mjs`; 3 fail on the old code), no page errors. Headless, before → after:
- The taxi above: 244 m short → 6 m from the address, over the deck (22 m up), no jump in height.
- Town, Cinder Row and Riverside to the Capital, and back: no route → driven to the end.
- 11 places across the country: every pair now has a route, and no route that existed was lost.

**Rejected / deferred:** no open issues. Open PRs #163 and #196 left alone.

**Problems noted for later:**
- No road route reaches The Reserve (ends at (1035, 425), 60 m short of (1090, 400)), Anthos Bay (ends at (160, 180), 59 m short of (180, 235)) or Anthos State Prison (ends at (-685, 465), 196 m short of (-880, 480)). Same before this change. Not looked at on the spot yet: is the road missing, or is something standing in it?
- On the way from the town to Cinder Row a car is off the road for about 3 s. Same before this change.
- Still open from before: the Capitol (280, 800) on the Capital's main crossroads; `grass-on-road` `9,4`…`9,8` under the bridge deck; the kink at x 178–180 on z 74.5–81.5; `surface-overlap` (-32, 1194), (-74, 1194); `grass-in-building` (12, 171), (17, 171); the learner cars inside each other at (0, 0, 0) until the first tick; the prison's open sally port; the hospital car park's column (-302, -196) and no ramps; the restored blocks by Cinder Row have no pavements.

## 2026-12-19 (deploy) — The site could not be updated after #218

**Cause:** Vercel's free plan allows 12 server functions. The game had exactly 12, and the password page from #218 made 13, so the deploy was refused. Players kept the version before it.

**Change:** four functions used only by `game.js` (an old version no page loads) are no longer sent to Vercel. A test now counts them.

## 2026-12-19 (caught alive) — The hunter's bigger job

**The owner's decision:** somebody pays for a monster brought back alive; you see the other cages, then choose: deliver it, let it go, or tell somebody. Who is buying stays a mystery until he decides.

**Change:**
- `live-catch.js` (new): a day after the hunter's second job he offers the bigger one, in free talk. You go out of the South Gate at night, beat a snow stalker down, tie it on a sled and drag it to his cart. No blow can kill it. If it beats you, you wake in the snow and it goes back to its spot: this job never costs a life.
- No menu asks you to choose. Hand it over and you are paid (125 to 200 gold, by the share you talked him into). Untie it or open the cages and they run, with no pay. Tell the soldier on the gate and it turns out he is paid too. After the last two the hunter is finished with you. All of it is saved for later events.
- One cage is empty, with a coat chalked "2": the number of the one who vanished in the escort job. Nobody explains it. What happened to number two is for the owner to decide.
- Reloading or going back inside in the middle keeps your place, and the monster if you had it.

**Also fixed:** outside the dome, "Make camp" always took the E key, even at the gate, so you could not go back in until you had lit a fire. It is now only offered when nothing else is in reach.

**Also, at the owner's wish:** the site password from #218 is switched off. `SITE_PASSWORD` in Vercel is blank, so the door is open. Search engines are still told not to list the game.

**Tested:** build, `npm test` (7 new), and the whole night in a real browser: delivered, freed, told, refused, beaten by it, and back inside halfway.

## 2026-12-20 (fences) — Fences in Create World

**The owner's report:** there is no fence in Create World. There was one iron railing, hidden under Park > Street things.

**Change:** `create-fence.js` (new) and a Fences tab: wire, wood, garden and iron, each with a length, a short piece, a corner and an open gate you can walk and drive through. "Fence an area" does it in two clicks: one corner of the land, then the opposite one. It leaves the way open where a road crosses, and puts a gate in the front when no road does. One Undo takes it all away. The AI builder knows the pieces too. Worlds already built are unchanged.

**Tested:** build, `npm test` (3 new: no gaps, nothing twice, roads left open), and in a real browser.

## 2026-12-19 (address) — A private prototype at its own address

**The owner's decision:** this web game is a prototype for a few invited people, not for the public. It moves to quizmathquestion.online, which he bought and connected to Vercel himself; the name doesn't matter.

**Change:**
- `middleware.js` (new): Vercel asks for a password before it sends anything (pages, code, AI answers), on every address the project has. The password is the `SITE_PASSWORD` setting in Vercel, never in the code. Until that is set the door is open, so merging this locks nobody out. Changing it signs everybody out.
- Search engines are told not to list the game, and the sitemap is gone.
- The help email is now helpcenter@quizmathquestion.online (the owner has to set up the mailbox).

- Moving Story Mode: browsers keep saves per address, so on the old address the menu offers "Move my game". It opens `move.html` at the new one and the two windows hand the saves over inside the player's own browser. Sign-ins and AI keys are never sent. A game already at the new address is only replaced if the player says so, and the old copy is never deleted. Videos filmed with the in-game phone don't move.

**Limits, on purpose written down:** one password is shared by everybody, so it can be passed on. The code repository is public, so the code can still be read there. Someone who already has the game's offline copy keeps that copy.

**Tested:** build, `npm test` (2 new). The door itself only runs on Vercel, so it has to be checked there after the password is set.

## 2026-12-19 (raceway) — A fence, a gate, and racing your friends with a code

**The owner's request:** fence the race area; make it clear how to race; when people come in they choose: watch with the crowd, create a race or join one; friends join with a 4-digit code.

**Change:**
- `race-gate.js` (new): the raceway is fenced, with one gate on the road from the boulevard. Coming in opens a panel: watch, race now (the existing racing game), create a race, join a race, or just look around. The desk inside the gate opens it again.
- Watching sits you in the stand with a crowd while six computer drivers race three laps of the oval, with a commentator. The cars exist only while somebody is watching, so the rest of the game pays nothing for them.
- `race-room.js` (new): whoever creates the race gets the code, picks the track and laps, and starts it. Up to 8 players. The start lights wait until everybody's track has loaded. Afterwards everybody is back in the same room and can race again.
- Races with friends are free and pay nothing, so nobody can farm gold with a second account.
- They use the live channel the create worlds already have, so the database needs no change.

**Limits:** a code is only four digits and each player's game reports its own time, which is fine between friends but not for prizes. Watching a friends' race from the stand is not built: the stand shows the computer drivers.

**Tested:** build, `npm test` (5 new), and two games in a real browser racing each other from code to results, twice, over a stand-in for the live channel. The real channel needs a try with two devices.

## 2026-12-19 (door) — The song was silent again behind the password

**The owner's report:** the song doesn't play again.

**Cause:** the browser of anyone who played before the password opens the game from its offline copy, so the password page never shows; the song, the AI and updates come from the site, which refuses them. Shown in a real browser: the page opens, the song file gets 401.

**Change:** `middleware.js`. When such a copy looks for its update without the password, it is told to clear itself, so the next visit shows the door. Saves are not touched. This also makes changing the password really shut people out.

**Tested:** the real middleware in front of the real files, in Chromium with the offline copy installed: before the password, after it, and after typing it.

## 2026-12-19 (Players FM) — Players put their own song on the radio

**The owner's decision:** players can go to a radio station and put their own song on, with their name shown; one song each, more with a Premium account one day. Keep it simple, it's a prototype.

**Decided:** showing the name doesn't protect anybody from a copyright claim, so a person listens first. At Orbit Media (business district) a signed-in player hands in one song and ticks that they made it. It waits until the admin has listened and said yes, at the same desk. Then it plays on Players FM in cars, phones and the jukebox as "Title, by name". Reporting a song takes it off air until the admin listens again.

**Change:** `players-fm.js` (the desk and the station), `players-fm.sql` (songs, files and rules; closed tables, private files, 8 MB, sound only, a file can't be swapped after approval), `radio.js`. Premium is not built: `song_allowance()` is the one place that says how many.

**Tested:** the SQL on a throwaway database with pretend players (30 attempts to cheat or go round it), the desk and the radio headless with a pretend server, `npm test`. Not yet against the real Supabase: the SQL has to be run there first. Until then the desk says it's closed and nothing else changes.

## 2026-12-19 (radio) — Music in cars, on the phone and on the jukebox

**The owner's request:** listen to songs in cars and other things; he has songs, and asked for their notes (solfa) to be worked out and put in the game.

**Decided:** not the notes of existing songs. Writing a real song's tune into the game is copying it, even played by our own instruments, and it would be in a public repository. Instead:
- `music-maker.js` (new): four stations whose songs the game writes itself (Lane FM, Night Drive, Slow Rain, Dawn), a new one each time, plus the theme. Only numbers, no sound, so it can move to Unity.
- `radio.js` (new): plays them, and **My music**: songs the player picks from their own device. Those stay in that browser, are never uploaded, and nobody else hears them.
- In a car: Y changes station, 📻 on the dashboard opens the list; it stops when you get out and comes back on when you get in. The phone has a Music app. The pub's jukebox really plays now, and fades as you walk away.

**Tested:** build, `npm test` (2 new: every note in its scale, tunes land on their chords). Headless: every station's loudness, adding, playing, keeping and removing a song file, getting in and out of a car in the real game, distance from the jukebox. Checked by measurements, not by ear.

## 2026-12-19 — The hunter who knows, and no more buttons at the gate

**The owner's decision:** the hunter is the one who finds out about the power. What he wants was left to me: you work for him. Players talk in their own words. Also: this web game is the prototype; the main game is being made in Unity (not here).

**Change:**
- `story-talk.js` (new): works out what a typed or spoken line means (agree, refuse, argue, ask who or how, deny, threaten, "you left us out there", swing at him) and what the other person does about it. Plain rules, no AI, nothing drawn, so they can be rebuilt in Unity.
- The pay scene at the gate uses it. The three buttons are gone; the outcomes are the same (half, full if number eight backs you, or a punch and no pay).
- `hunter-knows.js` (new): a day later he waits near your flat. He went back for the wolves. If you used the power out there he saw that no blade did it; if not, he only guesses. Agree and you get half (60% if you talk him up, or remind him he ran). Put it off and he waits a day. Refuse and he comes back with his fists. Beat him: 70%. Lose: 30%, never a life.
- Two jobs for him past the wall, through the South Gate, whose guards he has paid. The wolves drop no gold there: he sells the pelts and pays your share.
- He never says what the power is. He doesn't know, and the player mustn't either yet.

**Tested:** build, `npm test`, headless: the gate, agreeing, winning and losing the fight, refusing, one job paid. Not played live from start to finish.

**Left open for the owner:** what the bigger job after these two is, who he sells to, and his name.

## 2026-12-18 (name) — The game is now called Cedal World

**The owner's decision:** rename the game after his company, Cedal. "Another World" is also the name of a 1991 game still sold today, whose store page says the name is Éric Chahi's registered trademark. A web search found no game called Cedal World (a search, not a legal check).

**Change:** the name everywhere players and search engines see it: sign-in, menu, loading, Create Mode, the TV, adverts in the city, the page title and description, the song's title.

**Kept on purpose:** the web address and email (the owner's to move), everything saved in the browser (renaming those would wipe progress), file names, and the Unity and Unreal projects.

Also: on phones the music button no longer covers the sign-up form.

**Tested:** build, `npm test`, screenshots of the sign-in, menu and loading screens.

## 2026-12-18 (song fix) — The song could not be heard at the start

**The owner's report:** no song played at the start of the game.

**Cause, two mistakes of mine in #214:** it waited for the first click, but for most players that click is "Continue" or "Story Mode", which closes the menu, and the song faded out with it. And if the first click was on "Music on" itself, that switched it off and remembered it.

**Change:** it tries to play straight away (some browsers allow it) and otherwise on the first click or key; it carries on softly for the first minute in the world, quieter under a voice; the button says "Play music" while the browser is holding the sound back, and pressing it then always plays. The accidental "off" is forgotten. "Off" is now instant.

**Tested:** headless with the real file, in a browser that blocks sound before a click and in one that doesn't: loading, menu, pressing Story Mode, 62 seconds in, and the button on and off. Most browsers still stay silent until the first click: no page can change that.

## 2026-12-18 (last) — Instinct: people decide for themselves, and you talk in your own words

**The owner's decision:** players talk for themselves instead of picking options, and the characters punch, forgive, take risks, plan and talk to each other like people. An AI deciding all of that for everyone costs too much, so this first layer uses no AI and costs nothing.

**Change:**
- `instinct.js` (new): when you hit, insult, threaten, dare or rob someone, they weigh anger, fear, what they're like, what they remember, who is watching and who is with them, plus some chance (more in the hot-headed). They hit back, shout, forgive, run, call the police, hand it over, or say nothing and plan.
- `hearts.js` (new): grudges, saved with the city. They fade; saying sorry can help. Someone who planned it finds you another day, sometimes with a friend, unless they think better of it. A story death wipes them.
- Residents grow closer, fall out, fight, make up, and warn friends about you. A fight reaches court only if honest people saw it.
- Talking: you type or speak freely. The list of options is folded behind "Not sure what to say?".
- A dare they accept is a fair fight: no police, no lost reputation. Someone who sees you hit a person may step in.
- Residents' punches can be seen now; before, their arms stayed down.
- Replaces the old coin toss (35% of people were "brave").

**Tested:** build, `npm test` 130/130 (14 new), headless: 40 people of each kind hit once, nine things said to them, a row, a scrap, a payback with a friend, saving. Not played for a long stretch; how often it all happens may need adjusting.

**Left for later:** the AI layers (a plan of life once a day, real words when you are close enough to hear). Ordinary talk still only knows its own subjects.

## 2026-12-18 (late night) — "Could not finish loading" at 35%

**The owner's report:** once in a while the game stops at about 35% with "Cannot read properties of undefined (reading 'id')".

**Cause:** that is where the city is loaded and lives through the hours you were away (up to 720), with a lot of chance in it. One mistake in one hour stopped the whole game. One such mistake is proven: a save made when the town had fewer people leaves the new ones with no family, and the game stops at 35% every time (`reading 'partner'`). The exact `'id'` one was not caught in about 100 simulated and 24 real loads; it fails at the same place, so the same net should catch it.

**Change:**
- Saves are repaired on load: people the save doesn't know get an empty family, ties to people who are gone are let go. Being married to the player is kept.
- An hour that goes wrong is written to the console and the city carries on, both while loading and while playing (where it would have frozen the game).
- An election with nobody standing leaves the government as it is.
- If loading ever fails again, the message ends with the spot in the code, so a screenshot is enough to find it.

**Tested:** build, `npm test` 116/116 (2 new, both fail on the old code). Headless: the same old save stops at 35% on main and loads with this change.

## 2026-12-18 (late) — Create Mode: people you can code and cast, and an AI mode with your own key

**The owner's decision:** code NPCs too, give each a name, a character and a part in a fight (a sniper, say), let them think with an AI key, and an AI mode that works like the Lawgiver but only when the creator asks.

**Change** (built on #204 and #205, which add world code and sharing):
- `create-people.js` (new): who someone is. Character, side, weapon, clothes and a role: fighter, sniper, rusher, guard, medic. Roles are game rules and need no AI.
- Code can tell people what to do: `me.goTo`, `follow`, `say`, `face`, `act`, `work`, with `talk`, `near`, `arrive` and `stuck` events, and `build.person` in world code.
- `create-ai.js` (new): AI mode (Anthropic or OpenAI). It proposes; nothing changes until "Do it"; every change goes through the same placing rules; one press undoes it. Told to refuse what makes no sense.
- People set to think get at most 60 AI calls per Play between them, talks included, and think by themselves only within 45 m of the player. Not for visitors to a shared world.
- The key stays in the browser (this tab, or this device if ticked), goes only to its own company, and is never in a world.
- People show their real bodies while you build.

**Tested:** build, `npm test` 114/114 (7 new). Headless with a mock AI: key check, plan, apply, undo, code, talking, roles in a fight, phone layout. Not tested with a real key.

**Noted for later:** coded and thinking people walk in straight lines and don't find their way round buildings.

## 2026-12-18 (music and film) — The game has a song, and a new video behind the menu

**The owner's decision:** update the video and make a song for the game.

**Change:**
- "Another World", the theme (2:44, no singing), written for the game and made from sine waves and noise in `make-theme.py`: no samples, nothing borrowed. It plays on the sign-in screen, the menu and while loading, and fades out as you enter the world.
- `theme-music.js` (new): it starts with your first click (browsers allow no sound before that), downloads only then (2.7 MB), follows the volume in Settings, and has an on/off button that is remembered.
- A new 38-second film (3.5 MB, was 2.9): Cinder Row, the hero running, driving, the funfair at night, Skyhaven, Deephaven, fire and wind powers, the city at night. The old one showed the game before Cinder Row and the fair.
- `capture-auth-gameplay.cjs` films it again whenever the game changes. The Blood power and the System are left out on purpose: they are the story's to reveal.

**Tested:** build, `npm test`, headless: the music before and after a click, in the game, back at the menu, switched off, on a phone-sized screen. The sound was checked by measurements, not by ear.

## 2026-12-18 (night) — Create Mode's people are no longer drawn twice

**The owner's report:** "NPC looking weird." In Create Mode, pressing Play, each person's real body was added while the blocky stand-in stayed visible inside it: a second head and a slab between the legs.

**Cause:** `dressNpc` (create-play.js) hid a child marked `figure`, but the mark is on the person's own object, so nothing was hidden. Now its parts are hidden when the real body goes on.

**Tested:** build, `npm test` 107/107, screenshots of five people before and after, no page errors.

## 2026-12-18 (evening) — The escort job: the first event after the opening

**The owner's decision:** build it, with the other numbered boy as the one who sees your power.

**Change:** `shield-job.js` (new). After the bully is beaten, an unknown number offers escort work. You sign on at the South Gate (it skips to dawn), walk out with a numbered crew of nine and three hunters, and wolves hit the column 75 m out. What you do decides it: fight the wolves off number eight, use the Blood power where he can see, run, or lose. Then pay: take half, argue, or hit the hunter. The result is kept in the System's save (`system.event('job')`) for later events. Two world days after an ignored offer, it comes back at 60 gold.
- Losing never costs a life: the wolves leave you for dead and take number eight.
- The wolves drop no gold (three of them paid 129, against a 40-gold job).
- The story's own words are not in the repo: they come from `story_nodes` (`ch1.job`, `ch1.job.*`). Until those rows exist, plain stand-in lines show.

**Tested:** build, `npm test` 107/107 (3 new). Headless, the event stepped with the world paused: fight with Blood (he saw, full pay when you argue), run, lose, turn back before the attack, and a continued game on the way home. No page errors. Not played live from start to finish.

**Corrected:** this entry first reported a memory leak once the player takes control. It isn't the game: headless Chromium does the same on an empty page as soon as the mouse is locked. The running world stayed at about 1.6 GB over 3 minutes in six places (3D drawing itself not measured). That starting size, with nearly 4,000 canvases made while loading, is the thing to bring down for phones.

## 2026-12-18 (later) — In Story Mode the Blood power comes with the System

**The owner's decision:** the player is the story's hero, and gets the Blood power the moment the System switches on. The code said the opposite (you were a side character with no power, and the power was someone else's), and took it out of any save that had it.

**Change:** `awakenBlood` (main.js), called by system.js whenever the System comes on, and when a game with the System already on is continued. Blood Whip works at once; the other skills still unlock at levels 3, 4, 6 and 10. Only a player with no power is changed: an old save with another element keeps it. The power no longer changes hair or clothes colour, so the mirror shows the same person.

**Tested:** build, `npm test` 104/104. Headless, hook in a throwaway copy: new game has no power → System on → Blood, and saved; Blood Whip fires and costs 2 health; a continued save with no power gets Blood; a save with Blood keeps it; an old fire save stays fire. No page errors. The browser closed by itself once, right after the opening finished; the checks passed on a second run with the opening skipped (an earlier run noted the running world exhausts memory headless).

## 2026-12-18 — Cinder Row has streets out of it again (they were buried by mistake)

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` at (3, 655) (its picture: a resident standing at a street corner by the Riverside gate, cars waiting beside him). Dealt with by #183 and #190 (both merged) and not reproduced in the runs since; not re-watched this run. It can be marked fixed. No new player reports, no new world_bugs rows since 12-14. (Read through the Supabase connector; the shell cannot reach Supabase.)

**Found (streets audit, starting from the "police cars parked in the carriageway" note):** the third of those stations, Poison Land's (620, 300), stood in an open field. The whole street grid it was built on (x 593–847, z 193–447, and the way west along z 240 to x 420) was gone. When the sea island was buried on 12-11 (8ee8b12), `buildPoisonLand` was moved underground whole, and the mainland streets were drawn inside that same function. The commit doesn't mention them and the file still said they are kept. What that left:
- Cinder Row, where every new player starts, had no road to anywhere: its lanes ended in grass at z 447. The router found no way from it to the town, the hospital or the airfield.
- The x 540 road ended in a field at z 240, and the access road at z 354 in a field at x 593.
- Three car dealers, the tourist office, the police station, the taxi rank and the bus stop stood on grass, and the district's four cars and bus drove round on it.

**Decision:** the mainland streets are their own function (`buildMainlandStreets`, `poison-land.js`) and are built at the surface, in the same places and colour as before. Laid edge to edge instead of on top of each other (no flicker), at the height of the roads they meet. The island itself stays buried. The old grey ground slab is not brought back; the blocks stay grass.
With it, the three regional patrol cars (which would have blocked the restored z 280 street too) wait in a marked bay along the kerb outside their station, facing the way their lane runs, as outside any town police station. They were parked broadside across a live lane. Coming home, they ease into the bay instead of stopping about 3 m short at an angle.

**Tested:** `npm run build`, `git checkout service-worker.js`, `npm test` 104/104, no page errors. Headless with a hook in a throwaway copy (not committed), before → after:
- Route Cinder Row → town, dealer → hospital, airfield → Cinder Row, town → police station: not reached (714, 1084, 257 and 87 m short) → reached.
- A car driven along the route from (680, 470) to the town centre: stopped at the edge of the district → arrives in 106 s, blocked by nothing.
- The district's cars and bus after 60 s of driving: all off the road → all on it.
- Patrol cars sent 70 m away and left to come home: 2.8 and 3.0 m from their spot at an angle, and Poison Land's never got back → all three in the bay (0.00 m), straight.
- Nothing stands in the restored streets (no collider; the overhead railway's legs are clear).

**Rejected / deferred:** no open issues. Open PRs #163, #196, #204, #205 left alone (no shared lines of code).

**Problems noted for later:**
- The road router finds no way from the town or Cinder Row to the Capital (it stops 195 m short at about (85, 760)), nor onto the harbour bridge (5 m short, at (220, 90)), and none from the bridge's south end to the Capital. Same before this change. From Cinder Row it doesn't reach Riverside either, though the town does and Cinder Row reaches the town: look at how the router chooses its start point.
- The restored blocks have no pavements; residents walk round them on the grass verge, 2 m from the kerb. Many blocks are empty.
- The two learner cars of the driving school sit inside each other at (0, 0, 0), the town's central junction, until the world's first tick.
- Still open from before: `grass-on-road` `9,4`…`9,8` under the harbour bridge deck; the 2–3 m kink at x 178–180 where the z 74.5–81.5 access road meets the town street; the Capitol (280, 800) on the Capital's main crossroads; `surface-overlap` (-32, 1194), (-74, 1194); `grass-in-building` (12, 171), (17, 171); Anthos State Prison cell blocks reachable through the open sally port; the hospital car park's column in its driveway (-302, -196) and no ramps; another player's mansion offers no knock.

## 2026-12-17 — The hospital car park is entered at its entrance, not from any side

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` at (3, 655) (the resident standing still by the Riverside gate). Dealt with by #183 and #190 (both merged) and not reproduced since; it can be marked fixed. No new player reports, no new world_bugs rows since 12-15. (Read through the Supabase connector; the shell cannot reach Supabase.)

**Found ("what if I do this?" audit, the last of the any-wall buildings from 12-16):** the St. Mary Hospital car park (centre (-318, -197), 34 × 56 m, four open decks on columns) was registered with `noDoor: true` and nothing else, so `nearestCivicBuilding` measured to the nearest edge of its footprint. Headless, standing at each side: "Enter St. Mary Hospital car park" at the east side, at the west side (-337, -197), north (-318, -227), south (-318, -167), 18 m along the east side (-299, -215), and on the ground deck inside (-305, -197). Nothing at the east side showed where the way in was, though a driveway (`access-roads.js` `[-301.5, -290.5, -201.5, -194.5]`) runs into it there.

**Decision:** the car park gets a point door at the mouth of its driveway (x -301, z -198), which `doorReach` already handles (within 3.5 m, never from inside the footprint), and that entrance is made visible the way real multi-storey car parks mark theirs: a yellow height bar across the lane with a "P ENTRANCE · 2.1 m" sign, and a barrier post just off the lane with its arm raised (so traffic is not blocked). Said matches seen: the prompt appears only under the sign.

**Tested:** `npm run build`, `git checkout service-worker.js`, `npm test` 91/91, no page errors (guest, Story Mode). Headless with a temporary hook (not committed), the prompt before → after:
- East entrance (-299, -198): car park → car park.
- West (-337, -197), north (-318, -227), south (-318, -167), east side away from the lane (-299, -215), ground deck inside (-305, -197): car park → nothing.
- The West Wing's own door (-289.5, -197) still offers the West Wing.
- Screenshots from above and at street level: before, an open deck with no sign of a way in; after, the height bar, sign and raised barrier over the driveway.

**Rejected / deferred:** no open issues. Open PRs #196 (space centre) and #163 (museum) left alone (different lines).

**Problems noted for later:**
- `accessPoints` (main.js, 3 pushes: hospital car park, prison gate, space centre gate) is never read anywhere: dead data. The roads it was meant to make are in the precomputed `ACCESS_ROADS` list.
- The car park's east column at (-302, -196) stands inside the driveway's lane (z -201.5 to -194.5), just inside the deck edge. There are still no ramps to the upper decks, so "Enter" (a jump to a stand-in interior) is the only way up.
- Still open from 12-15/16: `grass-on-road` `9,4`…`9,8` under the harbour bridge deck; the 2–3 m kink at x 178–180 where the z 74.5–81.5 access road meets the town street; the Capitol (280, 800) on the Capital's main crossroads; `surface-overlap` (-32, 1194), (-74, 1194); `grass-in-building` (12, 171), (17, 171); Anthos State Prison cell blocks reachable through the open sally port; regional police cars parked in the carriageway; another player's mansion offers no knock.

## 2026-12-16 — The mansions are entered through their front door, not from any wall (or from inside)

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` at (3, 655) (the resident standing still by the Riverside gate). Dealt with by #183 and #190 (both merged) and not reproduced since; it can be marked fixed. No new player reports and no new petitions since 12-14. (Read through the Supabase connector; the shell cannot reach Supabase.)

**Found ("what if I do this?" audit):** walking round all 207 enterable buildings that are not walk-ins and asking at the middle of each side what E offers: every building with a door is entered only at its door (0 found enterable from a second side). 9 buildings with no door record were enterable from any wall: the four Highcliff Hills mansions, the four Reserve mansions and the St. Mary Hospital car park. The mansions are real houses you walk into (estate.js, hills.js: a double front door that swings open as you come up, a hall, stairs, rooms). But they are also registered in `civicBuildings` (for buying, the map and the indoor camera) with `noDoor: true`, so `nearestCivicBuilding` used the old any-wall rule for them. At The Reserve (x 1100–1136, z 165–765, ground level):
- "E: Enter The Reserve No. 1 · Bel Vista" was offered at the north and south side walls, at the front door, and while standing inside the real hall at the foot of the stairs (all four houses).
- Pressing it at a blank side wall took you away to the stand-in civic hall (to (-5100, 0, 6)), not into the house you were next to.
The Highcliff mansions stand on the hill at y 24, where the prompt is already switched off ("not from a rooftop or mountain"), so they only had the same fault in principle.

**Decision:** the mansions' registrations carry `walkThrough: true`, and `nearestCivicBuilding` skips such buildings as it already skips walk-ins. They are still in `civicBuildings`, so buying, the map, and a save made inside a stand-in hall (`resumeIndoors` finds it by name) are unchanged. In real life you go into a house through its door, and you do not get offered a way into a building you are already standing in.

**Tested:** `npm run build`, `git checkout service-worker.js`, `npm test` 91/91, no page errors. Headless (Story Mode, a temporary hook, not committed), the prompt at each Reserve house, before → after:
- North side wall, south side wall, inside the hall: "Enter The Reserve No. N" → nothing (all four houses).
- Front door: "Enter …" → nothing; the front door's own collider is the only thing on the line from the drive into the hall, and estate.js lifts it as the door swings open (unchanged).
- E at the north side wall of No. 1: took you to (-5100, 0, 6) → no Enter offered.
- Screenshots in the hall at the foot of the stairs, before (prompt shown) and after (no prompt).

**Rejected / deferred:** no open issues. Open PRs #196 (space centre) and #163 (museum, `main.js`, other lines) left alone.

**Problems noted for later:**
- St. Mary Hospital car park (-318, -197, 34 × 56, `noDoor`): "Enter" from any side; it is open-sided with four decks and no ramps, so "Enter" (a jump to a stand-in interior) is the only way to the decks. It should have a ramp from its entrance (`accessPoints` at x -300.5) instead.
- Online: another player's owned mansion no longer offers "knock, or break in" (house-visits.js), because that menu hung on the Enter prompt; the house was always physically open. A real knock at the front door would need a locked front door.
- Still open from 12-15: `grass-on-road` `9,4`…`9,8` under the harbour bridge deck; the 2–3 m kink at x 178–180 where the z 74.5–81.5 access road meets the town street; the Capitol (280, 800) on the Capital's main crossroads; `surface-overlap` (-32, 1194), (-74, 1194); `grass-in-building` (12, 171), (17, 171); Anthos State Prison cell blocks reachable through the open sally port; regional police cars parked in the carriageway.

## 2026-12-15 — The Ashford Harbour Bridge's south end joins a road instead of landing on grass

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` at (3, 655) (the resident standing still by the Riverside gate). Dealt with by #183 and #190 (both merged) and not reproduced in the runs since; not re-watched this run (the headless world doesn't tick without pointer lock). It can be marked fixed. No new player reports. (Read through the Supabase connector; the shell cannot reach Supabase.)

**Found (streets audit, while looking at the `grass-on-road` petitions `9,3`…`9,8`, x ≈ 215, z 85–188):** the harbour bridge's deck (`bridge.js`, carriageway x 213–227) starts at z 90, but the only road nearby (access road x 178.5–241.5, z 74.5–81.5, the continuation of the town's z 80 street) passes 8.5 m short of it. From street level the bridge rose out of a field: no car could reach it on tarmac, and the road router had nothing joining the bridge to the network. `isRoadAt` already called that strip of grass road (the bridge clause runs to `startZ - 14`), so the game said "road" where the player saw grass, and grass grew there (`grass-on-road` `9,3`, (216, 85)).

**Decision:** one access-road stretch, `[213, 227, 81.5, 90]` in `access-roads.js`: the bridge's full carriageway width carried on to a T-junction with the z 74.5–81.5 road, as every real bridge approach does. Edge to edge with the existing stretch (no overlapping surface), clear of the sign gantry's posts (x 208 and 232).

**Tested:** `npm run build`, `git checkout service-worker.js`, `npm test` 91/91, no page errors. Headless with a temporary hook (not committed):
- The stretch is laid (not dropped by the collider check) and enters the road map: `grassSpot(216, 85)` grass → none.
- A car driven north from (220, 78) by the game's own `driveVehicle` + `resolveRoadMovement`: on road the whole way, onto the deck at z 90 with no step (y 0 → 0.25 → 1.6 at z 104).
- Screenshots from above and at street level, before (bridge ending on grass, an 8 m gap) and after (a T-junction).

**Rejected / deferred:** no open issues. Open PRs #196 (space centre, also edits `access-roads.js`, but other lines; no conflict) and #163 (museum, `main.js`) were left alone.

**Problems noted for later:**
- `grass-on-road` `9,4`…`9,8` (x ≈ 215, z 88–188): grass on the ground under the raised deck. `isRoadAt`'s harbour-bridge clause has no height, so it calls the ground under the whole deck road (z 76–736). Grass under a high bridge is normal; the fix is a height-aware check, but cars on the deck rely on that clause, so it needs care.
- The access road at z 74.5–81.5 continues the town street at z 75.5–84.5 with a 2–3 m offset at x 178–180 (a kink where they meet).
- Still open: the Capitol (280, 800) on the Capital's main avenue crossroads; `surface-overlap` (-32, 1194), (-74, 1194); `grass-in-building` (12, 171), (17, 171); Anthos State Prison cell blocks reachable through the open sally port; regional police cars parked in the carriageway; the town's `grass-on-road` `1,1` (13, 28) was filed again on 12-14 after the 12-11 fix (possibly an old cached client; watch).

## 2026-12-14 — Riverside's perimeter wall stands behind its outer streets, not down their middle

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` at (3, 655) (one picture, described in the 12-11 entry: a resident standing still on the pavement corner east of the gate). Dealt with by #183 and #190 (both merged) and not reproduced in the runs since; no new player reports. It can be marked fixed. (Reading world_bugs worked through the Supabase connector; the shell itself cannot reach Supabase.)

**Cause (`main.js`, the Riverside perimeter wall):** the wall stood on `RIVERSIDE_X0/X1/Z0` (x -80, x 80, z 640), which are the centre lines of Riverside's three outer streets, so it ran down the middle of each (logged since 12-10). Riverside's land runs 8 m further out (x -88…88, z 632…). Measured on main, headless:
- 6 wall/railing pieces stood in the carriageway of the outer streets.
- The outer half of the x -80 and x 80 streets lay outside the wall. A car driving south on it left the end of the land at z 788 and sank (y -1.23).
- On the north half of the z 640 street, a car heading east hit the bridge railing at x -9, which ran on to the old gate line across that lane.
- 13 traffic lights (and their zebras) stood on the far side of the outer streets, over the water.

**Decision:** the wall stands at the edge of the land (`RIVERSIDE_WALL`: x ±87.7, z 632.3, south wall unchanged at z 780). This follows real gated estates, whose boundary wall runs behind the perimeter road, never along its middle. The bridge lands 8 m earlier (`BRIDGE_Z1` 636 → 628, ramp 620–632), so its ramp ends at the new gate on the bank, and its railings stop at the gate posts. `regional-environment.js` no longer puts a traffic light or zebra on the far side of an outer street, where there is no land (Riverside and the Capital).

**Tested:** `npm run build`, `git checkout service-worker.js`, `npm test` 91/91, no page errors. Headless, with a temporary hook (not committed), stepping the game's own `driveVehicle` + `resolveRoadMovement`:
- Outer-street lanes blocked by a collider: 6 → 0.
- Car north along x 84 / x -84: before, it left the land and sank at z 789. After, it stops at the south wall (z 776).
- Car east on the z 636 lane: before, it crashed into the bridge railing at x -9. After, it drives to the east wall (x 85).
- Lights off the land: 13 → 0. The gate stays open, and the ramp runs down smoothly: 0.55 at z 620, 0.08 at z 632.
- Screenshots: street level along z 636, and the north-east corner from above, before and after.

**Rejected / deferred:** no open issues. Open PRs #196 (space centre: access-roads.js, space-centre.js) and #163 (museum: main.js, other lines) were left alone.

**Problems noted for later:**
- The 8 m strip inside the south wall (z 768–780) and the corners have no pavement. The outer streets have a kerb on the inner side only, which is normal for a perimeter road.
- Still open: the Capitol (280, 800) stands on the crossroads of the Capital's main avenue. `grass-on-road` `9,3`…`9,8` (x ≈ 215, z 85–188). `surface-overlap` (-32, 1194), (-74, 1194). `grass-in-building` (12, 171), (17, 171). Anthos State Prison cell blocks reachable through the open sally port. Regional police cars parked in the carriageway.
- Headless testing: the world only updates while the pointer is locked, and forcing that in Riverside runs out of memory. Stepping `driveVehicle` + `resolveRoadMovement` directly from a temporary hook works.

## 2026-12-13 (evening) — A car you steal has an owner, who reports it (consequences, part 2)

**Owner's request (live):** part 2 of consequences. A stolen car is reported, and the police either catch you or don't.

**Found:** carjacking (`main.js` `enterVehicle`) already pulled a resident out as the driver and raised the wanted level by 25, but the car belonged to nobody and the theft was forgotten as soon as the chase ended.

**Decision:**
- The driver pulled out of a car, van, lorry, pickup, SUV or motorbike is its owner (`society.js` `carStolen`). They saw your face: opinion −35 and the memory "The newcomer dragged me out of my car and took it". Anyone within 25 m remembers it too. The owner reports it to the police (`S.carReports`, kept in the save) and it is in the news. Taxis (a company's cab) are left out.
- A patrol car within 35 m that can see the reported car recognises its plates and comes after you, even after the first chase is over (`updatePursuit`).
- If the police arrest you, every open report is solved, and the owner remembers "The police caught the newcomer who stole my car".
- If not, after two city days the report is written off, and the owner remembers "The police never found my car".

**Tested:** `npm run build`, `npm test` 91/91, no page errors. In the game (headless, temporary hook not committed): a carjacked car got a report and its owner remembered (opinion −35). With the wanted level back at 0, a patrol car 12 m away recognised the car (wanted 0 → 60). An arrest solved the report, and the owner was told.

**Owner's notes, recorded:**
- Named NPCs who give quests: the owner wants them, to be dealt with later.
- Head count asked by the owner: 604 residents with a full simulated life (job, family, money, memories), all walking the streets; about 2,250 human figures in all (the other ~1,650 are police, staff, guards, prisoners, fair and venue people, etc., without a life of their own); plus children born in the game (no body yet).

**Problems noted for later:**
- The "driver" put out of a carjacked car is a resident taken from at least 60 m away (existing code), so the owner is somebody who just happened to be far off. A car should know its owner from the start (and park at their home).
- A stolen car's plate is reprinted with the owner code STO at once (world-ids.js), so it reads "stolen" before anyone has reported it.

## 2026-12-13 (later) — Residents you kill stay dead (consequences, part 1)

**Owner's request (live):** what the player does should change residents' stories. Kill a father and his family struggles; a stolen car is reported and the police may or may not catch you; a bereaved child may grow up hating you, train, and one day come for revenge. The owner agreed to build it in parts, starting with real deaths.

**Found:** families, children growing up, inheritance and inherited grudges already exist (`community.js`). Residents remember being hit (`society.js` `onHit`). But nobody could die at the player's hand: every resident brought to 0 HP was "K.O." and got up 20 s later somewhere else.

**Decision:**
- `main.js` `applyHit`: a blow is fatal to a resident when it comes from a weapon (sword, gun), from a car you drive at 12 m/s or more (about 43 km/h, where a pedestrian hit is usually fatal), or is strong enough on its own to fell a healthy person (damage ≥ their max HP, i.e. a power). Fists still only knock people out. Police officers and named professionals keep the old knock-out rule for now.
- `society.js` `killed(e)`: the resident dies for good through `community.die()` (inheritance, the house, the partner widowed). Everyone within 25 m who saw it remembers ("Saw the newcomer kill …") and thinks much less of you. The family (partner, children, parents) grieves. Only if there were witnesses do they learn it was the newcomer (opinion −60, "The newcomer killed …"). Otherwise it's "Nobody knows who did it", and the news asks for witnesses. Recorded in the history (a controversy if seen).
- The body never respawns. The ambulance takes it away, and after a reload the resident stays dead and their body stays hidden. Saves: one new optional field per resident (`kd`: seen/unseen). Nothing removed.
- Reputation: new action `killing` (−100).

**Tested:** `npm run build`, `npm test` 91/91, no page errors. In the game (headless, temporary hook not committed):
- 12 small blows (fists): knocked out, still alive in the registry, back in 20 s.
- Sword: dead for good; 3 witnesses remembered it; the family told.
- An unseen killing far from anyone: "unseen"; the partner remembers "was killed. Nobody knows who did it".
- Reload: the dead resident is still dead, and the body stays hidden.

**Owner's further ideas, recorded (not built yet):**
- Part 2: cars belong to residents; a stolen car is reported and investigated (evidence decides).
- Part 3: a bereaved child who knows who did it trains and one day comes for revenge (fair level, earned skills; some choose otherwise).
- How residents treat a feared newcomer: report you, flee or hide from you, follow you out of fear, or push to have you sent away. Built on opinion and fear, never by fiat.
- People noticing you come back from the dead: declined for Story Mode. There, death is final (`system.js`: after 24 h you start again as someone new, and nobody remembers you), so nobody can see you return. It could fit the online world, where everyone respawns; to be decided with the owner.

**Problems noted for later:**
- Residents who die (killed or of old age) leave their body unused for good, and children born in the game get no body, so the streets slowly empty. New residents should move in or grow into those bodies (with a new look).
- A notable resident's death can be written in the history twice (`onDeath` and `killed`).

## 2026-12-13 — Riverside's and the Capital's streets no longer have a 12 cm step at every zebra crossing

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` at (3, 655) (one picture: a resident standing still on the pavement corner east of the Riverside gate). Already dealt with by #183 and #190 (both merged) and not reproduced since, again this run: walkers sampled around (9, 649) kept moving. It can be marked fixed. No new player reports. Vercel production logs: no `[world-report]` lines in the last hour (the plan keeps only one hour).

**Cause (`regional-environment.js`, `groundAt`):** Riverside (x -80…80, z 640…780) and the Capital (x 120…440, z 680…920) get their street heights from this layer. It checked the 8–12 m pavement band before the 16 m carriageway, so the band ran on across every street, although the pavement kerbs it stands for (the 2 × 24 m boxes) run along each block only, never across the road. Where it crossed a street, exactly on the painted zebra crossings at ±10 m from each junction, the flat road read 0.2 m instead of 0.08 (Capital 0.4 instead of 0.28): a 12 cm invisible step, twice per junction, on every street of both districts. Cars rode up onto it, walkers on the zebra floated above the paint. Logged since 12-11 ("0.08 and 0.2 in turn along the x 0 street").

**Decision:** the carriageway is checked first; the pavement band applies only off the road. Real practice: a zebra is painted on the carriageway at road level (a raised table would be a visible hump with ramps, and there is none). Kerb heights where the pavement really is, and the blocks, are unchanged.

**Tested:** `npm run build`, `npm test` 91/91; `regional-streets.test.mjs` now walks every 0.5 m of both districts and asserts that every point `isRoad` calls carriageway has the road height (two of its old asserts, (169, 800) and (-71, 680), had pinned the step itself: both are on zebra crossings in the road). In the game (Story Mode, headless, no page errors):
- Ground along the x 0 street, z 640…780: before, 0.08 and 0.2 in turn (0.2 at z 649–652, 668–671, 689–692, 708–711, 729–732, 748–751, 769–772); after, 0.08 the whole way.
- Moving vehicles sampled in Riverside: before, 28 of 270 samples up at 0.2 on a crossing; after, none.
- Street-level screenshots on the x 0 street and the Capital's x 160 street: flat painted zebras, now at the height you stand at.

**Rejected / deferred:** no open issues. Open PR #163 (National Museum, the owner's to decide) touches other code; left alone.

**Problems noted for later (unchanged from earlier runs):**
- Riverside's perimeter wall (z 640) runs down the middle of the z 640 street.
- The Capitol (280, 800) stands on the crossroads of the Capital's main avenue.
- `grass-on-road` `9,3`…`9,8` (x ≈ 215, z 85–188); `surface-overlap` (-32, 1194), (-74, 1194); `grass-in-building` (12, 171), (17, 171).
- Anthos State Prison cell blocks A–D (-932…-828, 511…546) can be entered by anyone who walks through the open sally port and inner fence gates; a real prison has one controlled entrance.
- Headless testing: the page sometimes crashes (out of memory) after about 10–20 s of sampling in Riverside; keep runs short.

## 2026-12-12 (afternoon) — Every job has real hours, shifts and a rota

**Owner's request (live):** residents commuting by car and bicycle (and train, since not everyone has a car), parking at home and walking in, the same at offices and the supermarket; work hours per sector (some 6 hours, some 5; some places close at midnight, some at 1, some never) with shift planning; and every sector of the economy and of industry present. The owner chose to do it in parts, work hours first.

**Found:** the sectors are already in the game. `organisations.js` has primary, secondary, tertiary, quaternary and quinary, and public, private, charity, co-operative, social enterprise and NGO employers. Nothing to add there. Hours were not: every resident with a paid job worked 08:00–17:00, seven days a week.

**Decision:** new `work-hours.js`. Each of the 42 paid jobs in `society.js` follows the pattern of where it's done: offices and the council Monday to Friday 09:00–17:00; courts sit 10:00–16:00 (judges 09:00–17:00); school 08:00–16:00 (pupils 08:45–15:15); the supermarket open till midnight on earlies and lates; restaurants till 01:00; buses 05:00–01:00 on three shifts; hospitals and the power station round the clock on 12-hour days and nights; police, factories and the army round the clock on three 8-hour shifts; trades, building sites, garages, farms, mines, the zoo, the parks and so on in their own hours. Places open more days than one person works share the days out: each worker keeps one shift and a fixed run of 4 or 5 days, starting on a different day, so somebody is always on.
- `society.js`: residents work only on shift, sleep around their shift (a night nurse sleeps in the day), walk to work for their shift and home after it, and hurry when a shift starts soon. Asked "What do you do?", they say their hours, e.g. "My hours: nights, 19:00 to 07:00, Thursday to Sunday."
- Pay is per hour worked, scaled so a full week on any rota pays what the old 63-hour week did. Weekly pay doesn't drop by a third.

**Tested:** `npm run build`, `npm test` 91/91 (6 new in `work-hours.test.mjs`: every job has hours; every open hour of every workplace is staffed by the rota; round-the-clock places are never empty; a Sunday night shift ends on Monday morning; no shift over 12.5 h, no week over 50 h, nobody asleep on shift, 7–9 h of sleep; residents never name a day their workplace is shut). In the game (Story Mode, headless, no page errors):
- Over one city week (168 ticks), 95% of all money workers gained came inside their own shift. The rest is savings, fees, inheritance and crime. Weekends are quiet: about 1,600 and 1,150 pay events against about 3,600 on weekdays.
- Total paid to workers in a week: before 352,673 / 350,044; after 351k, 371k, 364k, 374k (about +4%).
- Residents' answers checked for 14 jobs; 110 of 600 residents on screen were heading to work at the starting hour.

**Problems noted for later (the next parts of the owner's request):**
- Commuting: residents near the player should leave home for their shift and drive, cycle, take the train or metro, take the bus or walk (a car only for those who can afford one). They should park on their own drive or the workplace car park, walk to the door and go in, and come home the same way. The supermarket is the first errand. Build on `rotaOf`/`atWork` and the road router.
- Opening hours: `PATTERNS.*.open` says when each place is open, but shops in the game don't close yet. Closing the supermarket at midnight etc. is a gameplay change for the player; do it with commuting, not silently.
- At night `society.js` still hides about 70% of residents at random, night-shift workers included. With commuting they should be at work, not hidden.
- The society's hourly clock (`S.tick`) and the sky's clock (`dayTime`) are separate, as before; the rota uses the society's for pay and the sky's hour for walking. Worth joining one day.
- `jobLine` lowercases job names ("an ai researcher").

## 2026-12-12 — The town's pavement blocks are no longer filed as road

**Player reports (world_bugs):** one unfixed, `petition:note:0,26:1796427618476` (3, 655), already dealt with by #183 and #190 (both merged) and not reproducible since; it can be marked fixed. Nothing new from players.

**Cause (`main.js`, `roadRectOf`):** the road scan judged a mesh by `material[0]`. The town's 97 pavement blocks (24 × 24 m boxes at (±20 + 40k, ±20 + 40k), top 0.15) have one material per face: kerb grey on the sides (`0x9a968d`), paving on top. Kerb grey in linear colour has a luminance of 0.306, just under the 0.32 "road grey" limit, so every block, with its lawn, pavement and houses, went into `roadGrid` as road, and `isRoadAt` said yes on all of them. Effects:
- The world audit filed the home lawns' grass as "grass on a road" (the 10 petitions around spawn).
- The road router snapped any trip that started or ended at a home onto the block itself, so routed vehicles were sent 14–22 m over the kerb and across the lawn towards the house (5 of 6 test trips), or found no route and fell back to driving straight.
- Residents never stopped to chat on the town's pavements (`society.js` only lets people chat off the road).

**Decision:** a box with six face materials is judged by its top face (index 2, the one you drive on). The paving is textured and light, so the blocks are no longer road. Nothing else in the world is a multi-material road box (the scan found 97 such rects, all pavement blocks).

**Tested:** `npm run build`, `npm test` 85/85, no page errors. In the game, before → after:
- The 10 reported spots (-17, 11) … (13, 28): `isRoadAt` true → false; grass still grows on the lawns (correct).
- Streets (0, 20), (40, -60), (-80, 100), (20, 0), (120, 40), (0, 0): road before and after.
- Block-sized road rects: 97 → 0.
- Router trips ending at or starting from homes, metres driven inside blocks: (0, -100)→(-20, 20) 22 → 0; (60, 0)→(100, 20) 14 → 0; (-60, 0)→(-140, 60) 14 → 0; (-100, -40)→(20, 60) 18 → 0; (40, 40)→(-60, -60) 14 → 0; (0, 0)→(128, 125) 0 → 0.

**Petitions this answers:** the 10 `grass-on-road` keys `-1,0`, `-1,1`, `-1,2`, `-1,3`, `0,0`, `0,1`, `0,2`, `0,3`, `1,0`, `1,1`. Likely also `car-in-building` `4,1` (100, 20), `5,5` (128, 125) and `-6,2` (-140, 60): all inside town blocks, where routed cars were sent; watch whether they come back before marking them.

**Rejected / deferred:** no open issues. Open PR #163 (National Museum) left alone.

**Problems noted for later:**
- `grass-on-road` `9,3`…`9,8` (x ≈ 215, z 85–188): not a lawn; `isRoadAt` is true there but `grassSpot` returns ground height. A different cause (a road that `grassSpot`'s own checks miss); look next.
- `building-on-road` petitions in Riverside (x -60…60, z 655–746) and (215, 775), (246, 820); `grass-in-building` (12, 171), (17, 171); `surface-overlap` (-32, 1194), (-74, 1194).
- Still open from earlier runs: Riverside's 0.08/0.2 m steps on the x 0 street; its perimeter wall down the middle of the z 640 street.

## 2026-12-11 (later) — The river bridge lands at Riverside's gate instead of 14 m inside the estate

**Player report (world_bugs):** `petition:note:0,26:1796427618476` at (3, 655), still unfixed in the table. Its picture (described in the 12-10 entry) shows a resident standing still on the pavement corner east of the gate (about 9, 649). The walker loop behind it was fixed by #183, merged 2026-12-10; no `person-stuck` or other petition has arrived since (the newest row in world_bugs is from 12-09). In a headless watch at the spot this run, no Riverside walker stood still in `wander` apart from waiting at signals, so the report could not be reproduced after #183. It can be marked fixed. What was still wrong at that exact spot is the problem below, noted by the 12-10 run.

**Cause (`main.js`, the river bridge):** Riverside's land and its perimeter wall begin at z 640, but the bridge (`BRIDGE_Z1 = 654`) ran on into the estate, with its ramp ending at z 658. The bridge's railings and their colliders (x ±6.9) stood across the street along the wall and across the pavement crossing at z 649. So the zebra between the corners (9, 649) and (-9, 649) could never be used: `pavementBlocked` was true, and residents at the corner beside the gate had only two ways to go instead of three. The junction at the gate (0, 640) also sat on the sloping bridge deck. A real bridge lands at its abutment on the bank, and the town's streets start where it ends.

**Decision:**
- `BRIDGE_Z1` is 636: the deck's ramp runs from z 628 down to street level at z 640, the line of the wall and gate.
- The railing colliders on the Riverside ramp run on to the wall (z 639.7), so the ramp has no open side above the water.
- The gate is as wide as the bridge (`gateHalf = BRIDGE_HALF_W`, 7 m, was 6), so the railings end on the gate posts. The bridge walkers at x ±5.9 also no longer brush the posts.

**Tested:** `npm run build`, `npm test` 85/85, page loads with no errors. In the game (Story Mode, headless), before → after:
- The crossing at z 649 from (9, 649) to (-9, 649): blocked by colliders at x ±7 → clear.
- Next corners from (9, 649): 2 → 3 (the crossing is offered).
- A Riverside resident put at (9, 649) and sent to (-9, 649), with the crossing's signal green, crossed in 7.9 s of game time.
- Ground along both lanes (x ±3.3, z 600-690): a smooth ramp from 0.55 m at z 628 to 0.08 m at z 640. The largest step is 0.12 m at z 648, where the street's own surface starts (see below).
- The ramp's sides are walled at z 632-639. The gate is open from x -5 to 5.
- Street-level screenshots from (-12, 659) looking at the gate: before, the dark bridge railing runs past the wall and along the pavement into the estate. After, the zebra at z 649 is clear and the bridge ends at the gate.

**Rejected / deferred:** no open issues. Open PR #163 (National Museum, the owner's to decide) touches other code and was left alone. The other unfixed petitions (`grass-on-road` 16, `building-on-road` 15, `car-in-building` 5) were not looked at this run.

**Problems noted for later:**
- Riverside's x 0 street reads 0.08 m and 0.2 m in turn along z (e.g. 0.08 at z 640-648, 0.2 from z 648.25, 0.08 at 660, 0.2 at 670): 0.12 m steps in the carriageway. Find which ground layer returns 0.2.
- Still open: Riverside's perimeter wall (z 640) runs down the middle of the street at z 640, leaving only half a carriageway beside it.
- Headless testing: the full game runs at about 2.5 frames a second in swiftshader, so a minute of watching is only about 8 s of game time. Rendering the whole scene with a cloned camera (`layers.enableAll()`) runs out of memory. Use Story Mode (World Mode does not start without the Supabase host), and keep test runs short.

## 2026-12-11 — The opening quest: work out, then beat the Cinder Row bully

**Owner's request:** Chapter 1 opens the same way for everyone: work out, then beat the bully. After that the quests follow what the player does. Because the world is open, a step the player has already done must count straight away.

**Decision:**
- `system.js`: a new Story Mode game starts with two quests in order. "Work out" is 20 push-ups. "Beat the bully" sets a waypoint to him. The daily quests begin only after the opening is done.
- If the bully was beaten before the quest asked, the quest completes at once. The progress is kept in the System's save (`opening`, `flags`), which is wiped with a life like the rest.
- The words of both quests can be set privately in the story table (node `ch1.opening`); the engine only has plain defaults.
- Older saves below level 5 get the opening alongside their dailies; saves at level 5 or above skip it.
- `bully.js` (new): the bully stands on Cinder Row's main lane at (716, 497.6), 16 m from the player's tenement. He is calm until the player hits him, or the quest is open and the player comes within 7 m. He is a street fighter with 120 HP whose punches do 0.6 of a normal fighter's.
- He never kills: when a punch would take the player below 20 HP, he shoves them away instead, and leaves them alone until they walk away and come back. A Story Mode death costs a whole life, so the opening must never take one.
- Knocked out, he is beaten for good: he gets up after a minute and only fights again if hit.

**Tested:** `npm test` 85/85, no page errors. Headless, with a stand-in for the opening film:
- In order: the workout quest appears after the film, and 20 push-ups complete it. The bully quest appears with a waypoint, and the bully squares up when the player walks up.
- A fight at 21 HP: he never took the player below 20.
- Knocking him out completes the quest and the opening.
- Beaten before the quest: it completes as soon as it appears, with no waypoint.

## 2026-12-10 — A resident the Rule Keepers move on no longer cuts back across the block

**Player report (world_bugs):** `petition:note:0,26:1796427618476` at (3, 655), just inside the Riverside gate: "glitch: this dude causing same issue in all the times of just staying there", with one picture: the junction at the end of the bridge, looking east along the street by the perimeter wall, a resident standing still on the pavement corner of the block east of the gate (about 9, 649), with the player's System orb in front.

**Cause (`main.js`, the Rule Keepers' `unstick` given to world-watch.js):** when a walker is stuck against a wall for a while, the Rule Keepers set them down on the nearest pavement corner and send them to the next one. But `unstick` kept the corner they were set down on as their `node` (where they are heading) instead of the corner they were sent to. On reaching that next corner, the walker picked the following corner from the wrong one, so about one walk in six (Riverside 93 of 576, the Capital 287 of 2,304, Ashford 441 of 3,072) went in a straight line diagonally across a block, through the buildings. They stuck again, were moved on again, and the loop repeated: the same person standing at the same spot, over and over.

**Decision:** `unstick` now treats the corner they're set down on as where they came from and the next corner as where they're going, as every other walker does (and clears any pause). One line changed.

**Tested:** `npm run build`, `npm test` 83/83, page loads with no errors. Same walks counted after the fix: Riverside 0 of 576 cut through a block; the Capital 30 and Ashford 7 remain, all from corners that are themselves inside a wall (the Capitol and the town corner at 129, 151, already listed below). In the running game, 10 Riverside residents set down against buildings next to the gate and moved on by `unstick`: before the fix two walked into block interiors (one ended among the buildings at -22, 658, by the gate); after it they walked the pavements round the blocks.

**Rejected / deferred:** nothing new from the owner or residents (no open issues). Unfixed petitions are mostly `grass-on-road` (16) and `car-in-building` (5); not looked at this run.

**Problems noted for later:**
- The bridge to Riverside runs 14 m into the estate: its ramp and railings end at z 654-658, but the gate and riverbank are at z 640. The railing colliders (x ±6.9, to z 654) stand across the pavement crossing at z 649, so walkers can never cross there and the street along the wall is cut. The bridge should land at the bank, before the gate.
- Riverside's perimeter wall (z 640) runs down the middle of the street at z 640, leaving only half a carriageway beside it.

## 2026-12-05 (later) — The Riverside and Capital police stations step back off the pavement

**Residents' reports (world_bugs):** `petition:person-stuck:-2,28` (34 sightings, at -49, 712), `petition:person-stuck:-3,28` (27, at -71, 712), `petition:people-piled:-2,28` (5, at -49, 690): "Someone kept walking into a wall, going nowhere."

**Cause (`regional-facilities.js`):** pavement walkers go round each block between its four corners, 11 m from the block's centre in Riverside and the Capital (`cornerPos` in main.js). The three regional police stations were 26 × 22 m, centred on their blocks, so the Riverside station (-60, 700) covered x -73…-47, z 689…711 and the Capital station (380, 900) x 367…393, z 889…911: every corner of both blocks lay inside a wall, and the walk along the front and back ran through the building. Walkers headed for a corner they could never reach. Every other building in these blocks (the Capital's service buildings, Riverside's civic row) is ≤ 20 m and leaves the pavement free.

**Decision:** the stations are 20 × 18 m (as the Capital's service buildings), so a building stands inside its block and the pavement goes round it, as on any real street. The reception spot follows the front wall (2 m inside the door) instead of a fixed z - 9. Door, sign, windows, guards and the police car are unchanged. The Poison Land station (620, 300) uses the same builder and shrinks too; no walkers go there.

**Tested:** `npm test` 77/77, no page errors. Pavement corners inside a wall (all walker districts): 14 → 6, the 8 removed being both stations'; pavement sides crossing a wall around the two stations: 8 → 0. 90 s watching walkers within 16 m of each station: samples pressed against a wall, Riverside 180/450 → 0/270, Capital 90/270 → 0/360. Entry: from the front, "Enter … POLICE STATION" and E takes you inside; from the back and both sides, no Enter and E does nothing (both stations). Top-down renders before/after: the pavement now runs round the station with people on it.

**Rejected / deferred:** the 15 `building-on-road` petitions in Riverside and the Capital (e.g. `petition:building-on-road:1,28` at 26, 706): today's detector finds none of them (only two flaws in the whole world, below); they were most likely sent by an older cached game (the reporters' roads differ from today's), so they can be marked fixed. `car-in-building:5,5` (128, 125, `VEH-CAR-RUB.GLS-RES-1PAYHG`): not looked into this run, kept for later.

**Problems noted for later:**
- The Capitol (280, 800), 26 × 20 m, stands on the crossroads of the Capital's main avenue (strip z 791.5…808.5, x 119.5…440.5): four pavement corners (271/289, 791/809) are inside it and the avenue runs into its walls. A real capitol closes the vista at the end of an avenue or sits in its own square with the road going round it. Needs a proper redesign of that junction.
- Town building at (-182, 201), 51 × 65 m, covers the town street at x -160 (z -178…178).
- Pavement corners (129, 129) and (129, 151) in the town are inside a wall.
- The regional police cars are parked at (x + 6, z - 16), out in the carriageway rather than at the kerb or in a bay.
- Surface overlap at (-32, 1194) and (-74, 1194): concrete and black wood at the same height (`LND-SRF-GRY.CON-REQ-1BJ3V6` / `LND-SRF-BLK.WOD-REQ-16YFQC`).
## 2026-12-05 (morning) — Edit can Exchange: swap a thing for another, or change what it is made of

**Owner's request:** Exchange with two parts: swap a thing for something else (e.g. a door for another thing), and change its material (e.g. wood for glass).

**Decision (`admin-edit.js`):** a new right-click item, "Exchange… (swap it, or what it is made of)":
- *Swap:* copy the thing you want first (Ctrl+C), select what should be replaced, Exchange → "Swap for what I copied". The copy is put where the selected thing stood and the selected thing is taken away, as one edit (one Ctrl+Z undoes it).
- *Material:* Wood, Glass, Brick, Stone, Concrete, Steel, Marble, Plaster, or "As built". Signs and pictures keep their faces. Trees and people can't change material.
- Both are saved and shared like every other edit (op `swap` with its copy, op `mat` by material name).

**Tested:** `npm test` 77/77, no page errors. At the hospital bench (-186, -232.8): glass → the bench turns see-through (opacity 0.35), Ctrl+Z → wood again. Copy a wheelchair, Exchange the bench → the bench is gone and one wheelchair stands in its place; Ctrl+Z → the bench is back and the copy gone; redone and reloaded → still exactly one wheelchair there.

**Not in this change:** a swapped-in copy of a moving thing (an animated door, a ride) is a still copy; it can be given a way of working with Working…. Picking one stretch of street is still to do (streets are one large piece).

## 2026-12-05 — A building owns its own pieces, not the ground it stands on

**Owner's live report:** the walls in the Capital can't be used in Edit, nor the road.

**Cause (`destructible-structures.js`):** buildings registered from plain boxes took every scene mesh whose *centre* lay inside their footprint. The Capital's ground plane (320 × 240 m) and base slab (336 × 256 m) are centred on (280, 800), where a 26 × 20 m building stands, so that building owned them. In Edit, any click in the Capital (on a street, between buildings) selected one "building" spanning the whole Capital. If that building were ever destroyed, the Capital's ground would have gone with it. Ten buildings did this, e.g. Riverside police (-60, 700) owned a 140 m strip, and the military barracks at (477, 108) owned the 80 × 75 m yard.

**Decision:** a mesh belongs to a building only if it also fits the footprint, allowing 3.5 m for signs and canopies.

**Tested:** `npm test` 77/77, no page errors. Auto-registered buildings: 119 before and after; meshes 1811 → 1767; buildings whose parts reach far beyond them 10 → 0. Edit in the Capital (in front of the Capital Clinic, 380, 712): a wall selects the Clinic (20 × 7 × 20) both before and after; a street click selected a 336 × 256 "building" before and nothing after.

**Noted for later (owner's requests):** the town's streets are drawn as one 330 × 330 m piece (and the Capital's as long 320 × 16 strips), so Edit can't pick one stretch of street. An "Exchange" (change what a thing is made of) does not exist yet. Both await the owner's answer on what Exchange should do.

## 2026-12-04 (night) — The admin's edits are the whole world's

**Owner's request:** *"Make sure when admin edits, it affects the whole game for everyone, just the way we merge a PR."*

**Before:** Edit saved to the admin's own browser (`adminEdits:<uid>`), and only the admin's game played the edits back. Every other player saw the world as built.

**Decision:**
- `world-edits.sql`: one row (`world_edits`, id `world`) holds every edit. Everyone can read it; only an admin (`is_admin()`, app_admins) can write it, through `world_edits_save()`.
- `admin-edit.js`: every save by the admin goes to the server (and this device). Every player's game, in every mode, loads the server's edits at start and plays them back. Offline it uses the last copy it saw (`worldEdits:cache`). The first time, the admin's existing local edits are uploaded if the server has none.
- Players who are already in the game see new edits the next time they load it (like a merged change after a redeploy).

**Tested:** `npm test` 77/77, no page errors. Headless, with the server stood in for in the browser: the admin deletes the hospital bench → one save sent (`del o:Group|-1860,4,-2328|18x5x5`); a second, non-admin player on a fresh device loads it and the bench is gone; after the admin's Undo the server holds 0 edits.

**Needs the owner:** run `world-edits.sql` in Supabase (until then every game falls back to the device's own copy, as before).

## 2026-12-04 (evening) — Office staff sit on their chairs

**Owner's live report (screenshot of office staff):** *"Why are they sitting like that rather than actually sitting?"*

**Cause (`interiors.js` `L.worker`):** seated staff were placed with their own height sum (`seatY + 0.1 - 0.88`), not the chair's sit spot that the player and residents use (root = sit height − 0.98). And they were never animated as sitting: only their arms moved, so a realistic body played its standing clip. Measured in an office: four seated workers stood in `Idle_Loop` with their feet 0.23 m below the floor, sunk through the chair (or, in the sitting pose, a quarter of a metre above the seat).

**Decision:** a seated worker takes the sit spot of the chair it is given (the same one marked `taken`) and sits at its height. A seat without a spot uses its top + 0.46 m. Each frame it is posed `sit` (interiors' `animatePerson` now passes a pose), and its task (`type`, `talk`) picks the sitting clip. Arm motions still play on top.

**Tested:** `npm test` 73/73, no page errors. Office interior, before → after: clip `Idle_Loop` → `Sitting_Talking_Loop`; lowest point of the body −0.23 m → 0.52 m (the office chair's seat top); screenshots show them standing in the chairs before and seated at the desks after.

## 2026-12-04 (late afternoon) — Reloading inside a building carries on inside it

**Owner's live report (screenshot of a roofless room floating in white):** at the Presidential Residence, a game update reloaded the page; afterwards the lift and everything except sitting were dead, the upper floors would not hold him, and he flew out of the room into the empty space around it.

**Cause:** interiors are rooms built far from the town (x ≤ -4900); going in moves you there and sets `inCivicInterior`, `currentVenueName`, `civicReturnPos` and the active layout. `saveSolo` kept only the position. After a reload you stood in the room, but the game no longer knew you were indoors: no active layout (so no lift, stairs, desks or way out), no street to return to.

**Decision:** the save now keeps `indoors: { name, back }`, and loading puts you back inside that building where you stood (`goInside`, shared with the door, and `resumeIndoors`). Saves made before this, which only have a position, are recognised by the room they stand in (`interiors.roomAt`) and resumed in a building that has that room, with the way out at its door. Dungeon saves are left alone.

**Tested:** `npm test` 73/73, no page errors. Headless: entered the Presidential Residence, went to the first upper floor (y 3.8), saved, reloaded → still upstairs, standing at y 3.8, layout `gov-up` active, "E: Sit at the desk" offered, way out (500, 840) kept. Same with the `indoors` field removed (an old save) → resumed in the same building.

**Problems noted for later (owner's question):** nothing stops flight indoors. A flier can rise through ceilings (skipping the hotel lift's booking check) and out of the roofless rooms into the void, then over to other rooms. Indoors needs ceilings that block flight (each storey's ceiling, and the top of the building).

## 2026-12-04 (afternoon) — Edit picks the chair, not the whole hospital

**Owner's live report (screenshot at the St. Mary main entrance):** *"Tried using edit on the chairs and it worked, then stopped working… it wouldn't even pick a chair, even grass and ground don't work."*

**Cause:** Edit (`admin-edit.js`) takes every top-level object in the scene as one thing. Many places are built into a single group left at the origin: the hospital forecourt (`civic-upgrades.js`), the port and naval base, Anthos Bay, the leisure park, the Frontier districts, the maple fields, 112 groups in all. Right-clicking a bench, a wheelchair, the lawn or a canopy column at the hospital selected the same 54 × 48 × 55 m object: the whole forecourt. Groups over 60 m wide (about 50 of them, holding about 20,000 pieces) counted as "too big" and could not be picked at all. Elsewhere (a street bench is its own object) Edit worked, which is why it seemed to work and then stop.

**Decision:** a group that only holds a place's pieces (not a mesh, more than one piece, at the origin, unturned and unscaled: `holdsPieces()`) is now looked into, and each piece becomes its own pickable thing. The group keeps its unit and key, so an edit saved on a whole group still replays, but the group itself is never picked. A deleted piece goes back into its own group on undo.

**Tested:** `npm test` 73/73 (new test for `holdsPieces`); no page errors. Headless, Edit on at the hospital entrance, right-click: bench, wheelchair, lawn bed and canopy column each selected the whole 54 × 48 × 55 m forecourt before; after, the bench alone (2 × 1 × 1), the wheelchair (1 × 1 × 1), the lawn bed (22 × 5) and the column. Delete → bench gone; Ctrl+Z → back in its group; delete → reload → replayed (still gone). An old-style saved delete of the whole forecourt group still replays. Cold scan when switching Edit on: 822 ms on main, about 880–940 ms now (33,946 → 41,358 units); normally the index warms in the background after load.

**Noted for later:** the hospital's kit people (sitters, nurses) are separate scene objects that move, but Edit caches their outline where they stood when indexed.

## 2026-12-04 (later) — Ashford School: a door that leads somewhere, and a hall you actually stand in

**Owner's live report:** *"At coordinates -41,62 the school building Ashford: look at the doors, it's behind a wall, and inside is nothing."* Three causes, all on the way from the street into a civic building:
- **Inside was nothing.** Buildings with no room layout of their own (police, hospitals, clinics, schools, fire stations: about 28 buildings) use the shared civic hall at (-5000, 0, 0). Its floor was made with `box()`, which also makes the box a wall collider, so the whole 26 × 20 m floor was a solid block. You arrived at z 8, the collision code found you inside the block and pushed you to its nearest edge, z 10.6, which is outside the hall's front wall. You stood behind a blank wall with sky behind you. The floor is no longer a collider (`main.js`, `buildCivicInterior`).
- **The door was "behind a wall".** `doors.js` mounts each door on the outside of a solid wall. When the school's sliding glass opened, it showed the same orange wall. Every door now has a dim doorway panel just behind it (all 73 mesh doors), so open glass, a door swung open or a shutter rolled up reads as a way in.
- **A lamp post stood in the doorway.** The grid lamp at (-51, 60) fell inside the school, and the "nothing on the street inside a building" pass pushed it to the nearest wall, (-47.3, 60), 0.5 m in front of the door. That pass runs before most doors exist. After `doors.adopt()`, any lamp or traffic light in front of a door now slides along the wall until it is clear.

**Where:** Ashford School (-60, 60), door on the east face at (-48, 60); lamp moved to (-47.3, 57.5). The same lamp fix also cleared 12 other doorways: (-130.3, 60), (109.7, -140), (109.7, 20), Riverside police (-60, 688.3), Government Offices (300, 890.3), and the Capital service buildings (340/380, 730.3 / 770.3 / 850.3 / 888.3).

**Tested:** `npm run build`, `npm test` 69/69, no page errors. Headless, before → after: civic-hall arrivals at the school, the St. Mary hospital wings, Ashford Fire Station and the Downtown police posts: z 10.6 (outside) → z 8 (inside, facing the reception counter and TV); lamps in front of a door: 13 → 0; traffic lights in front of a door: 0 → 0; lamps inside a building: 0 → 0; doors with a doorway: 0/73 → 73/73. Screenshots of the school door and the hall, before and after.

**Problems noted for later:**
- Ashford School's east wall (x -48) stands on the kerb line: the carriageway of the x -40 road comes almost to the door, with no pavement in front of it. The school footprint (x -72…-48) is 24 m wide in a block laid out for 2 × 11 m buildings.
- The Christmas lights string across the road at z 60 starts inside the school wall (x -49.9, y 4.4): `seasons.js` uses the lamp spots from before they were pushed out.
- The civic hall has no ceiling (you see the sky over 6 m walls), and a school, a hospital and a police station all share the same reception-and-TV room. A school deserves its own layout (classrooms) one day.
- Still open from earlier runs: leisure-kit people standing in pairs (500, -1000), (550, -850); the prison's perimeter guards made two per corner; "ASHFORD PARK" and Capital service signs read backwards; no pedestrian gates at the level crossing.

**Input this run:** no open issues; PR #163 (museum) open, touching other parts of `main.js`. Supabase `world_bugs` (fixed = false), `world_events`, `world_entities`: empty.

## 2026-12-04 — Live session with the owner, and a level crossing at the Riverside bridge road

**This change:** the intercity line (z 155, x -220…100) crosses the road to the Riverside bridge (x 0) at grade, with nothing to warn traffic. It now has a level crossing as real ones are built:
- a half-barrier on the left of each approach (south side at z 148.4, north side at 161.6);
- twin red lamps on a post with a St Andrew's cross, flashing alternately;
- the barriers lower while the train is within 60 m of the road, and traffic stops at its stop line (z 149 heading north, z 161 heading south) until they rise.

Before, cars only stopped once the train was physically across the road. Tested: with the train at x -220 the barriers are up and a car at z 147 may drive on; at x -50 they are down and the same car is held at the line (allowance 0, northbound car 0.8 m). Renders show the arms up and down. `npm test` 68/68 pass, no page errors.

**Changes made live with the owner on 2026-12-03/04 (all merged):** #149 sleeping rough on benches; #150 junctions no longer starve cars; #152 nothing parked in the Ashford Park junction, one person per staff chair; #153 the white heavy rocket flies, first-person in the centre and cabin; #154 "You" on the map with coordinates; #155/#156 mobile: Phone, Inventory, Voice tappable, phone apps for the exosuit, System and World IDs, sideways phone layout; #157 chats on the pavement; #158 Christmas lights glow at night; #159 approach ramps at both ends of the lift bridge; #160 trams and trains brake for vehicles on their track.

**Problems noted for later:**
- 162 pairs of leisure-kit people stand at the same spot outdoors (leisure park, 500, -1000 / 550, -850); the prison's 8 perimeter guards are made two per corner.
- The "ASHFORD PARK" sign and the Capital service buildings' signs read backwards from the street.
- The level crossing has no pedestrian gates; people on the pavement still cross freely.

## 2026-12-03 (evening) — Nothing waits in the Ashford Park junction any more; staff chairs hold one person

**Decision (owner's live reports):**
- *"That junction by the park and the charging station is lots of stuff pumped into one place."* Six modules (`funfair.js`, `fair-extras.js`, `university.js`, `supermarket.js`, `resort-beach.js`, `border.js`) make their walkers, riders and the banana boat at (0, 0, 0) and only move them into place in `update()`, which returns early while the player is far away. Until you went there, about 70 people, a red ride car and the yellow banana boat stood piled in the middle of the junction at (0, 0), between Ashford Park (-20, 20) and the charging station (20, 20). Each `update()` now always runs its first pass, wherever you are, so everything starts where it belongs.
- *"In buildings the people are sitting on each other."* Interior staff (`interiors.js` `L.worker`) sit in office chairs that are also sit spots, and `seated-residents.js` sat a resident in the same chair from 9 to 5 (and you could sit there too). A chair a member of staff sits in is now marked `taken`; residents and the player skip it.

**Tested:** headless, sim running: people standing at exactly (0, 0) 70 → 0; street-level screenshot of the junction before (banana boat and red ride car with a rider in the carriageway) and after (clear). Coincident people in staff chairs 24 → 1. `npm test` 68/68, no page errors.

**Also logged (merged earlier today, #149):** sleeping rough on an outdoor bench: free, energy to 60, hungrier and grubbier, no healing. A broke player locked out of his flat otherwise had no way to regain energy. Rejected: free beds or cheaper hotels.

**Problems noted for later:**
- 162 pairs of leisure-kit people (`leisure-kit.js` person) stand in exactly the same spot outdoors, mostly at the leisure park (500, -1000), (550, -850): check their placement.
- The prison's 8 perimeter guards are made two per corner at the same point (-986/-773, 488/671).
- The "ASHFORD PARK" sign at the park corner reads backwards from the junction side.
- One staff chair still doubled (a worker placed before its chair is registered).

## 2026-12-03 (later) — Junctions no longer starve cars while someone waits at the crossing (PR #150, merged)

**Decision:** In `junction-control.js`, a road that has waited 60 s without a proper green (at least 4 s) now gets its full green, then the cross road, before crossing calls are served again. A person standing at a crossing (a resident at the kerb, or the player) kept calling the pedestrian phase and the clear phase handed it straight back, so cars there never got a green and traffic jammed (owner's report).

**Tested:** new check in `junction-control.test.mjs` (pedestrian always waiting, 5 min: before 0 s car green on both roads, after at least 30 s each); the game's 222 junctions run for 5 min of signal logic: 143 starved before, 2 after (both held "occupied" by frozen test vehicles).

**Rejected:** removing pedestrian priority. **Noted for later:** the pedestrian phase can still run 22.5 s while someone merely stands at the kerb; real crossings extend only for people actually crossing. City taxis waiting at their ranks (80, 4), (0, 684), (320, 764), (680, 244), (1080, -196) look stuck but are parked by design.

## 2026-12-03 — The 52 buildings with no door get one, where their entrance really is

**Decision:** `buildDoors` (doors.js) runs once, part-way through building the world, and gave a door only to the buildings registered by then. Every module built after it (venues, Northhaven, the regional police stations, the Presidential Residence, the cinema, the university) left its buildings with no door at all: nothing visible to walk up to, and "E: Enter" offered from any wall, back and sides included. `venues.js` even sets `doorFace` and says "the real door is added by doors.js", but it never was. Now `buildDoors` returns `adopt()`, which `main.js` calls once after the last module is built: every enterable building still without a door gets one, on the side its module names (`doorFace`), using the same door-only entry rule as 2026-11-28. Buildings that already have a door, walk-ins and `noDoor` buildings are left alone; the first 25 doors are unchanged.
- Each module now says where its visible entrance is: Northhaven (`world-expansion.js`) and the regional police stations and Presidential Residence (`regional-facilities.js`) have a gap in their z-min wall under the sign, so `doorFace: -1`; the Aquatics changing rooms face the pool (`doorFace: -1`); the Starlight Cinema already has a glass door on its west face and the Senate House and the two faculty buildings already have drawn doors, so they record those as door points (no second door drawn).
- `capital-services.js`: the seven Capital service buildings (Government Offices (300, 900), Capital Supermarket, Clinic, School, Police Reception, Community Market and Centre, x 340…380, z 740…860) had their door on the solid east wall, while the open entrance is a 6 m gap in the z-9 wall. Their door now goes in the gap (`doorFace: -1`).

**Where:** 48 new door meshes and 4 door points, e.g. Northhaven civic row (x 980…1180, z -300…-220, doors at z-11), Riverside / Capital / Poison Land police stations (-60, 689), (380, 889), (620, 289), Presidential Residence (500, 864), the business district and Entertainment Quarter (x -335…940, z 1068 and 1132, doors facing the boulevard at z 1100), the hotels at z 1200, the community halls at (-60, -180), (-140, 820), (380, 648), Pixel Palace (330, -730), Starlight Cinema (528, -680), University (725, -246), (682, -190), (768, -190).

**Why:** The last item on the 2026-11-28 list, and the same rule the owner reported: you could walk to the back of a casino, a hotel or a police station and go in. It is also "said must match seen": these buildings were enterable with no door to be seen. Fixed at the cause (doors built before the modules that need them), not building by building. No save keys, colliders, interiors or walking heights touched.

**Tested:** `npm run build`, `npm test` (68 pass, one new test in `door-clearance.test.mjs` for `adopt()`). Headless sweep over every enterable building: before, 52 without a door, each enterable from behind and the sides; after, 0 without a door, 199/199 enterable from 2 m in front of the door, 0 from behind, 0 from the sides; mesh doors 25 → 73. In-game prompt checks (Rusty Anchor, Riverside police, Northhaven Hospital, Grand Ashford Hotel, Starlight Cinema, Senate House, Capital Clinic, Government Offices): "E: Enter …" in front of the door, nothing behind or beside. Screenshots before/after show the doorway gap now holding a sliding/revolving/swing door. No page errors.

**Input this run:** no open issues, no Petitions issue, no open PRs. Supabase `world_bugs` (fixed = false), `world_events`, `world_entities`: empty. Vercel production logs: no `[world-report]` lines in the last 50 minutes.

**Problems noted for later:**
- The Capital service buildings' signs read backwards from the street (seen at the Capital Clinic, 380, 731): the sign is drawn facing into the building. Said-vs-seen.
- Buildings finished later by `building-sites.js` without a walk-in (non-walk-in builds) register after `adopt()` runs, so they still have no door; `building-sites.js` could call `doors.adopt()` when a build finishes.
- A tree canopy shows through the Riverside police station's doorway (-60, 700); check whether a tree stands inside the footprint.
- Still open from 2026-11-28: the St. Mary hospital forecourt collider (-200, -210), Frontier buildings 98 (75, -460) and 99 (285, -462); the prison cell blocks A–D (-932…-828, 511…546) offering "Enter" from the street.

## 2026-11-28 — Buildings are entered at their door, not through the back wall

**Decision:** In `main.js` `nearestCivicBuilding()`, "E: Enter <building>" was offered whenever you stood within 6 m of *any* edge of a building's footprint, so you could walk round to a blank back or side wall and go in (the owner found this). Now, when a building has a door, it is entered only at that door: `doors.js` gains `doorReach(b, p)`, which accepts you only in front of the doorway (no more than 0.3 m behind its plane, 3.5 m out, plus 2.7 m for a revolving drum, and within half the door's width + 1.5 m to either side). Buildings whose door is only a point on the wall get a 3.5 m reach from that point. `frontier-world.js` now records the visible front door of every Frontier building and Frontier Lane house as that point, so they are covered too. Buildings without a door record keep the old edge rule for now (see below), so nothing becomes unenterable.

**Where:** all 25 buildings with a `doors.js` door (St. Mary Hospital and its wings, Ashford Fire Station, the three Downtown police posts, Police HQ and canteen, Anthos State Prison intake and cell blocks A–D, Ashford School, Government Offices, Capital Clinic, …) and the 122 Frontier buildings and houses (x ≈ -300…610, z ≈ -570…-450). Example: Ashford School (-60, 60), door on the east face at (-48, 60).

**Why:** A "what if" rule break the owner reported himself, and "said must match seen": the prompt claimed a way in where there is only wall. Fixed at the cause (the range test), not per building. No save keys, colliders or interiors touched; the walk-through-the-door entry (`walkInThroughDoors`) already used the door and is unchanged.

**Tested:** headless sweep over every building with a door: before, 23/25 enterable from behind and 25/25 from the side; after, 0 and 0 across all 147 (the 25 + 122), and every doors.js door still enterable from 2 m in front. New unit test in `door-clearance.test.mjs`.

**Input this run:** no open issues, no Petitions issue, no open PRs. Supabase `world_bugs` (fixed = false), `world_events`, `world_entities`: empty. Vercel production logs: no `[world-report]` lines in the last 50 minutes.

**Problems noted for later:**
- 61 enterable buildings still have no door record and keep the any-wall rule: Northhaven civic row (x 980…1180, z -300…-220; `world-expansion.js` builds a door gap on the z-11 side, so it could pass `door: {x, z: z-11}`), the Riverside, Capital and Poison Land police stations (-60, 700), (380, 900), (620, 300), the Presidential Residence (500, 880), and the venue/arcade/church/mosque/pub buildings added after `buildDoors` runs. Each module should record where its visible door is, as Frontier now does.
- The St. Mary General Hospital door's forecourt point at (-200, -210) is blocked by a collider 2 m out; Frontier Building 98 (75, -460) and 99 (285, -462) likewise. Check that a player can actually walk up to these doors.
- Frontier buildings: standing at the front door, E offers the desk/counter inside (e.g. "Guild hall desk") instead of entering, because those services are placed by the door. Not wrong, but worth a look.
- Anthos State Prison cell blocks A–D (-932…-828, 511…546) offer "Enter" to anyone walking up from the street; a real prison has one controlled entrance (the intake building).

## 2026-11-27 — The last three flickering surfaces: indoor rugs, the lobby doormat, the raceway's start line

**Decision:** Two causes, three overlaps, the world audit goes from 3 to 0.
- `interiors.js`: every indoor rug (`F.rug`) and the lobby doormat were laid at y 0.11, exactly where the tile and marble floor patches lie (both 2 cm thick, top 0.12). Wherever a rug lay on a patch the two shared a plane: the bathroom rug in the furnished flats was simply invisible, and the lobby doormat in front of the exit was torn into stripes. Rugs and the doormat now lie 1.5 cm higher (y 0.125, top 0.135), the same remedy as the bedside rug on 2026-11-14.
- `venues.js`: the Ashford Raceway start/finish line was 5 mm above the main straight's top (0.08 vs 0.075), too thin for depth precision at a distance (the same gap that made Anthos Bay flicker). It now sits 1 cm above (0.085).

**Where:** interiors (far-region rooms): bathroom rug on bathroom tiles at (-5097, -7), `LND-FLR-WHT.CER-REQ-VHQCUM + LND-SRF-BGE.STN-REQ-1MKCC0`; lobby doormat on the marble floor at (-6500, 8), `LND-SRF-BLK.WOD-REQ-19VPH4 + LND-SRF-WHT.PLR-REQ-M59DOM`. Ashford Raceway start/finish at (-320, -808), `LND-SRF-BLK.SHT-REQ-EAHJT1 + LND-SRF-WHT.PLR-REQ-15XDM4`. (The raised surfaces' own IDs change, because the ID seed includes the surface height.)

**Why:** These three have been deferred in every entry since 2026-11-14. With them gone the overlap audit is clean, so any pair it reports from now on is new and worth reading. Three numbers, no collider, walking height, race logic or save key touched (rugs and lines have no colliders; `race.js` times laps by position, not by the line mesh).

**Input this run:** no open issues, no Petitions issue, no open PRs. Supabase `world_bugs` (fixed = false), `world_events`, `world_entities`: empty. Vercel production logs: no `[world-report]` lines in the last 50 minutes.

**Looked at and declined:**
- Deephaven's load-time `[world-grid] … can't go` warnings (about 20): not rule-breaking. `deep-city.js` deliberately offers more building plots than fit and lets the grid refuse the colliding ones. The way the city is laid out is correct; only the console is noisy. Not worth a change.
- The `?audit` solid-clash list (mostly props inside hollow cave shells): still needs a sorting pass before it can be trusted.

## 2026-11-26 — The world's audit no longer buries Cinder Row's mud and potholes

**Decision:** In `world-ids.js`, the surface scan (which runs on its own about 15 s after the world loads, and "fixes" any two flat surfaces at the same height by lifting the smaller one 1.5–2 cm) now skips decals: materials drawn on top by design (`polygonOffset` towards the camera, `depthWrite: false`). Cinder Row's lanes are dark slabs (top 0.04) with a grime decal 5 mm above them (0.045). The scan took each lane and its grime for two flickering floors, lifted the *lane* to 0.06, and so the main lane (z 500) and the back lane (z 550) rose 1.5 cm over their own grime: every pothole, mud patch and puddle vanished and the lanes went bare black. Decals cannot z-fight (the offset and the missing depth write already settle it), so they are simply not counted.

**Where:** Cinder Row (slum), x 596…844, z 447…598. The 16 false world-audit pairs no longer appear (24 → 8 in a full scan), e.g.
`LND-SRF-BLK.WOD-REQ-6D31AJ + LND-SRF-WHT.PLR-REQ-1SLHNZ` (600, 500) … (840, 500), `LND-SRF-BLK.WOD-REQ-6D31AJ + LND-SRF-WHT.PLR-REQ-10JDF7` (720, 500), `LND-SRF-BLK.WOD-REQ-18E93I + LND-SRF-WHT.PLR-REQ-14M971` (720, 550), and the seven north-south lane pairs at (600…840, 523). Other decals that now count as decals too: road wear (`road-wear.js`) and house grime (`home-styles.js`).

**Why:** The Lawgiver's own auditor was breaking the world it audits — a rule-breaking at its cause, seen by every player who walks Cinder Row a few seconds after loading — and it also filled two-thirds of the overlap reports with noise. One condition, no geometry, collider, walking height or save key touched.

**Input this run:** no open issues, no Petitions issue. Open PRs #103–#106 (`main.js`, `npc-conversations.js`, `snack-shop.js`, `space-wing.js`, `building-sites.js`, `walkin.js`, `chores.js`); this change stays out of all of them. Supabase `world_bugs` (fixed = false), `world_events`, `world_entities`: empty. Vercel production logs: no `[world-report]` lines in the last hour (Hobby plan keeps one hour).

**Looked at and deferred:**
- The remaining 8 audit pairs, unchanged from earlier runs: far-region floors at (-5097, -7) and (-6500, 8); glass/plastic at (1157, 545); road paint at (-320, -808), (277, 702), (243, 702); the funfair/karting bounding-box false positives (248, -710), (668, -953).
- The `?audit` solid-clash list (376 entries, mostly cave interiors and the Bone Crypt): largely props inside hollow shells; needs a sorting pass before it can be trusted.

## 2026-11-21 — The Ashford Supermarket's entrance path no longer runs under its car park

**Decision:** In `places.js`, the Ashford Supermarket's car park was centred at z -29 (z -38…-20) while the supermarket's 12 m entrance path runs from the door (z -49) to z -37. Both are slabs with their top at y 0.08, so for 1 m the path and the car park lay in the same plane and flickered through each other. The car park now starts where the path ends (centre z -28, z -37…-19), the same layout as the police HQ car park next door.

**Where:** Ashford Supermarket, east district (590, -66); car park and entrance path at (590, -37). World-audit pair cleared:
`LND-SRF-BLK.SHT-REQ-IOQEG6 + LND-SRF-BRN.CON-REQ-17YDV1` (590, -37) — also reported from production today by `PER-PLR-HUM-PLR-13QVK3` via `/api/world-report`. (The car park's own surface ID changes, because the ID seed includes its extent.) Full scan: 25 → 24 overlaps.

**Why:** It is one of the overlaps a resident reported from the live world today, it sits in front of a shop every resident uses, and the cause is a single coordinate: no collider, walking height, car spawn or save key depends on it (the slab has no collider; nothing else references (590, -29)).

**Input this run:** no open issues, no Petitions issue. One open PR (#97, tenement doors and windows: `slum.js`, `main.js`, `supermarket.js`, `action-menu.js`, `black-market.js`), so this change stays out of those files. Supabase `world_bugs` (fixed = false): empty. Vercel production logs: two `[world-report]` posts (11:08, 11:11 UTC) from one resident: (590, -37), (1157, 545), (-6500, 8), (-5097, -7), and several Cinder Row lane pairs (WHT.PLR + BLK.WOD) at x 720…840, z 500…550.

**Looked at and deferred:**
- Cinder Row lanes (720…840, 500…550): this is `slum.js`, which open PR #97 rewrites; I do not stack a change on it. Earlier finding stands: mostly lane surfaces vs polygon-offset grime decals, better fixed in the audit than by moving lanes.
- Still open: glass/plastic at (1157, 545); far-region floors at (-5097, -7) and (-6500, 8); road paint at (-320, -808), (277, 702), (243, 702); the audit false positives (248, -710), (668, -953); the unused karting kerb texture.

## 2026-11-20 — Anthos Bay: the wet sand, the surf and the towels no longer flicker through each other

**Decision:** In `resort-beach.js` (Anthos Bay, merged today in #64/#65) three flat layers along the shoreline were stacked only 4–6 mm apart: the dry sand (top `SAND` = 0.065), the wet-sand edge (`SAND + 0.004`), and both the surf foam and the beach towels (`SAND + 0.01`). With the camera's 0.1–1000 depth range that is below depth precision from roughly 100 m out, so the strip z-fought with the sand and the towels with the wet edge. The layers are now 1 cm apart: wet sand `SAND + 0.01`, foam `SAND + 0.02`, towels `SAND + 0.03`.

**Where:** Anthos Bay beach, x 60…300, the shoreline at z ≈ 246…252. World-audit pairs cleared (13; 60 → 47 in a full scan):
`LND-SRF-WHT.PLR-REQ-Q6KNJ0 + LND-SRF-BRN.WOD-REQ-14M6A6` (180, 248) dry sand / wet sand,
`LND-SRF-BRN.WOD-REQ-14M6A6 + LND-SRF-WHT.GLS-REQ-1VYE1L` (180, 250) wet sand / foam,
and wet sand + towel at (67, 247), (94, 248), (103, 247), (130, 248), (139, 247), (166, 248), (175, 247), (202, 248), (211, 247), (238, 248), (247, 247).
(The moved surfaces' own IDs change, because the ID seed includes the surface height.)

**Why:** It is the largest group of real overlaps in the newest place in the world, and the fix is at the cause: three heights, no colliders, walking floors, gameplay or save keys touched.

**Input this run:** no open issues, no Petitions issue. One open PR (#58, Grand Park south gate, `grand-park.js`), so this change stays out of that file. Supabase registry (via the connector): `world_bugs`, `world_events`, `world_entities` empty. Vercel production logs: no `[world-report]` lines in the last 50 minutes.

**Looked at and deferred:**
- Cinder Row (x 596…844, z 448…598): 37 audit pairs between each lane's dark surface (top 0.04) and the grime decals (0.045, `polygonOffset`, transparent, no depth write). These are intended decals, not two floors; most are audit noise. Better solved by teaching the audit to skip polygon-offset decals than by moving the lanes. A later run.
- Anthos Bay: some towels and the parasol row reach 1–2 m onto the wet sand at the waterline. Moving the row landward would put a parasol into the lifeguard tower at (262, 241), so it needs a careful re-layout, not a quick shift.
- Still open from earlier runs: road paint at road height (590, -37), (-320, -808), (277, 702), (243, 702); glass/plastic at (1157, 545); far-region floors at (-5097, -7) and (-6500, 8); the funfair/karting bounding-box false positives (248, -710), (668, -953).
## 2026-11-17 — The Grand Park's south gate no longer paves through Ventura's wall

**Decision:** In `grand-park.js`, the gravel apron outside each of the three south gates ran 8 m out of the park (to z -904). At the gate at x 540 that is 7 m from Ventura's north wall (z -905), so the apron passed under the solid wall and 0.85 m into the fun centre, where it z-fought with Ventura's tech floor (tops 0.055 and 0.06). The aprons now stop 6.5 m out (z -905.5), just short of the wall. The other two gates (x 300, 420) have open ground in front and only lose 1.5 m of apron.

**Where:** Westhaven Grand Park south gate at (540, -912) and Ventura fun centre north wall (x 486…576, z -905). World-audit pair cleared:
`LND-FLR-BLK.TCH-REQ-OYEP2I + LND-SRF-BRN.BRK-REQ-1QXZ9Z` (540, -904). (The apron's own surface ID changes, because the ID seed includes its extent.)

**Why:** A path must not run through a building; the cause is the apron length, a one-number change with no collider, gameplay or save-key effect.

**Input this run:** no open issues, no Petitions issue, no open PRs. Supabase registry (via the Supabase connector; direct REST still 403 from the sandbox): `world_bugs`, `world_events`, `world_entities` empty. Vercel production logs: no `[world-report]` lines in the last 50 minutes.

**Looked at and deferred:**
- (248, -710) funfair path vs circus sawdust ring and (668, -953) karting red vs white kerb strips: audit false positives — the audit compares bounding boxes, and the round ring / the two kerbs on opposite sides of the kart track do not actually touch. Worth teaching the audit later, not worth moving scenery.
- Ventura Karting builds a red/white striped kerb texture (`kerbT`) and never uses it; the kerbs are plain red on one side, plain white on the other. Cosmetic, for a later run.
- Still open: road paint at road height (590, -37), (-320, -808), (277, 702), (243, 702); glass/plastic at (1157, 545); far-region floors at (-5097, -7) and (-6500, 8).

## 2026-11-16 — The military base yard no longer swallows its own paths

**Decision:** In `places.js`, the military base yard (`slab(80, 75, 470, 111, 0x7b8066)`) was laid at the default slab height (top y = 0.08), the same plane as the three barracks floors and the concrete entrance paths in front of them and the visitor reception. They z-fought: from most angles the paths in front of the barracks were torn into stripes or vanished into the yard. The yard now sits 2 cm lower (top 0.06), still above the ground plane (y = 0).

**Where:** Military base, east of the city (x 430…510, z 73.5…148.5): barracks at (449, 108), (477, 108), (500, 108), their paths at z 120…132, and the reception path at (430, 79). World-audit pairs cleared (7 of 17):
`LND-SRF-BRN.CON-REQ-1DKW5L + LND-SRF-BLK.SHT-REQ-11VNMA` (431, 79),
`LND-SRF-BLK.SHT-REQ-11VNMA + LND-FLR-BGE.STN-REQ-70GWWN` (449, 108),
`LND-SRF-BLK.SHT-REQ-11VNMA + LND-SRF-BRN.CON-REQ-SE3UI8` (449, 126),
`LND-SRF-BLK.SHT-REQ-11VNMA + LND-FLR-BGE.STN-REQ-EURJMG` (477, 108),
`LND-SRF-BLK.SHT-REQ-11VNMA + LND-SRF-BRN.CON-REQ-19WPUL` (477, 126),
`LND-SRF-BLK.SHT-REQ-11VNMA + LND-FLR-BGE.STN-REQ-1PM1AJ` (500, 108),
`LND-SRF-BLK.SHT-REQ-11VNMA + LND-SRF-BRN.CON-REQ-9IS3JJ` (500, 126).
(The yard's own surface ID changes, because the ID seed includes the surface height.)

**Why:** One surface caused 7 of the 17 remaining overlaps; fixing it at the cause is a one-argument change with no gameplay, collider or save-key effect (the slab has no collider).

**Input this run:** no open issues, no Petitions issue, no open PRs. Supabase registry reachable this time: `world_bugs`, `world_events`, `world_entities` exist but are empty. Vercel production logs: no `[world-report]` lines in the last 50 minutes.

**Still deferred (10 overlaps):** road paint at road height (590, -37), (-320, -808), (277, 702), (243, 702); brick/terracotta pairs at (248, -710), (668, -953), (540, -904); glass/plastic at (1157, 545); far-region floors at (-5097, -7) and (-6500, 8).

## 2026-11-15 — The Westhaven Superstore shelves carry real stock again

**Decision:** In `supermarket.js`, the colour of each product box on the aisle shelves was picked with `stock[(... + Math.floor(z)) % stock.length]`. The aisles stand at z ≈ -230…-210, so the sum is mostly negative, and JS `%` keeps the sign: 765 of the 880 boxes looked up `stock[-n]` = `undefined` and rendered as plain white (Three.js also warned at load). A small `shelfColour()` helper now wraps the index into 0..7, so every box has one of the eight product colours.

**Where:** Westhaven Superstore, North Road (x 36…72, z -242…-198), the five shelving runs between x 50 and 66.

**Why:** Deferred from yesterday's run. It is the store every resident shops in; a supermarket of blank boxes breaks the rule that goods come from somewhere. Cause-level fix, five lines, no save keys touched.

**Input this run:** no open issues, no Petitions issue, no open PRs. Supabase registry still unreachable from the Lawgiver's sandbox (network policy 403). Vercel production logs: no `[world-report]` lines in the last 50 minutes (Hobby keeps 1 h).

**Still deferred:** the 17 remaining surface overlaps listed on 2026-11-14 (road paint at road height, far-region floors, the hover body at (-40, 680)).

## 2026-11-14 — The bedside rug no longer sinks into the bedroom carpet

**Decision:** In every furnished house (`house-rooms.js`), the bedside rug and the bedroom carpet were laid at the same height (top y = 0.035), so the two surfaces z-fought and the rug was in practice invisible. The rug now sits 1.5 cm higher (top 0.05). `floorPatch` takes an optional `top` for this.

**Where:** the five furnished houses around spawn. World audit pairs that disappear (carpet + rug):
`LND-FLR-GRY.CPT-REQ-T7Y0B8 + LND-FLR-BGE.CPT-REQ-DOB6UR` (17, 24),
`LND-FLR-GRY.CPT-REQ-10YUOQ + LND-FLR-BGE.CPT-REQ-LD4EK3` (-28, -17),
`LND-FLR-GRY.CPT-REQ-1HWCFW + LND-FLR-BGE.CPT-REQ-1TRWKB` (-18, -17),
`LND-FLR-GRY.CPT-REQ-13LR9E + LND-FLR-BGE.CPT-REQ-9CDTTV` (12, -17),
`LND-FLR-GRY.CPT-REQ-13YL6S + LND-FLR-BGE.CPT-REQ-GM34WE` (22, -17).
(The rug's own surface ID changes, because the ID seed includes the surface height.)

**Why:** It breaks the rule "surfaces don't overlap", it is the overlap closest to where every newcomer starts, and the fix is at the cause, two lines, no risk to saves.

**Input this run:** no open issues, no Petitions issue, no open PRs. Supabase registry unreachable from the Lawgiver's sandbox (network policy 403), Vercel logs had no `[world-report]` lines in the last hour (Hobby plan keeps 1 h only).

**Found and deferred (for later runs):**
- `supermarket.js:56` shelf stock colour uses `% stock.length` on a sum with `Math.floor(z)` where z is negative, so the index goes negative and some products get `color: undefined` (plain white boxes; Three.js warns at load).
- 17 other surface overlaps remain: road markings and kerbs at road height (e.g. 600–840, 233–407; 430–510, 73–148), hospital/far-region floors at x ≈ -5100 and -6500, the hover body at (-40, 680). Most are road paint at road height; each needs a look before a fix.
