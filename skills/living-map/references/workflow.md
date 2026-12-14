# Workflow in detail

Each phase lists what goes in, what comes out, and the check that decides whether you may move on. "Shoot" always means screenshots from fixed, recorded cameras (see `review.md`), so the next round can be compared like for like.

## Contents
0. Scope
1. Data kit
2. Research: what makes each building itself
3. Style lock
4. Pilot block
5. Complete before polished
6. Expand: districts and surroundings
7. Performance budget
8. Publish
9. Working with a long-running builder agent

---

## 0. Scope

**Choose the area.** Start at about 2 to 4 km², roughly a campus. A whole city needs tiled local origins and a streaming design from day one. Don't start there.

**Choose four benchmark spots.** Each one tests a different hard problem:

| Spot | Tests | Tsinghua example |
|---|---|---|
| A signature gate or landmark with a forecourt | Recognisability, ground contact, the step from street to door | Auditorium and its lawn |
| A reflective waterfront | Water, reflections, shoreline, light | Lotus pond pavilion |
| A group of similar buildings | Variation without templates | Dorm blocks |
| A high overview | Whether the map still reads as a map from far away | Main Building axis |

Fix scale and art on these four first. Then scale out to hundreds of buildings.

**Decide the deliverable.** Ours was a static web page with no backend and no keys in the client:
- WebGL2.
- Desktop first; phones get a "copy link to your computer" page.
- Live weather from a keyless public API.

## 1. Data kit

```sh
python scripts/fetch_osm.py    --bbox W,S,E,N --out raw/
python scripts/fetch_canopy.py --bbox W,S,E,N --out raw/chm.tif
python scripts/build_kit.py    --raw raw/ --out kit/ --boundary relation/<id> --margin 80 --check "<landmark names>"
```

- **Bbox.** Make it larger than the boundary object, because a relation is only complete when all of its member ways were downloaded. Find the boundary id by clicking the area on openstreetmap.org and reading the id in the URL.
- **Checks before going further:**
  - The `--check` landmarks sit where you expect. Moving +0.001° in longitude should move a point east by `cos(lat) × 111 m`. If north and south are swapped, the map is mirrored.
  - Read the printed **tag coverage** and show it to the human. It varies a lot from place to place:
    - At Tsinghua, 8 % of buildings had a height and 0 % had a roof shape.
    - Around MIT, 94 % had a height, but only about 20 % had a roof shape and almost none had a date.
    - Even where heights are good, appearance is missing. That gap is why phase 2 exists.
  - Open `boundary.geojson` and `buildings.geojson` in any GeoJSON viewer (geojson.io, QGIS) and look at them once.
- **Second ring.** Later (phase 6), fetch a wider bbox for the surroundings. Use the same `--origin` and margin 0, and mark what the first kit already covers.
- **Keep guesses out of the kit.** When we exported our own guessed heights, the builder anchored on them. Ship only real data, and let the builder's research produce the heights, with a source column.

Hand the builder `kit/` together with the briefs from `briefs.md`.

## 2. Research: what makes each building itself

This step decides whether the map is recognisable. Rendering quality does not.

For every building someone would name, write a short sheet:
- **Five visible features**, each tied to a photo: roof form and how the ridges meet, entrance composition, window rhythm, material and colour, a unique element (dome, tower, arcade, bridge).
- **Two uncertainties**: what no photo shows, such as the back wall or the roof equipment. Model these as simple, plausible inferences and label them as inferred.
- **Four small drawings or notes**: a roof plan, a section through the entrance (street → kerb → platform → steps → plinth → door → eaves), and two opposite silhouettes.
- **The caricature test**: cover the name and say three shapes that only this building has together.

Sources: photos from several angles and years, the institution's own history pages, Wikipedia/Wikidata (often linked in OSM tags), and satellite views for roof plans.

Then group the ordinary buildings by era and type, for example:
- courtyard houses with grey tiles,
- red-brick Western-style buildings from about 1920,
- 1950s Soviet-style blocks,
- tiled 1980s teaching buildings,
- glass-curtain new buildings,
- concrete-panel housing.

Each group gets its own construction kit: storey height, window bays, cornice, roof. No building may be a white box or a "standard building" template.

The level of detail follows the style. A stylised map needs the features, not the exact window count. The more realistic the style, the more the floors and bays must match.

## 3. Style lock

1. **Collect references.** Collect 8 to 12 images with a note on what to look at in each, for example "tree crowns as clumps", "warm light, coloured shadows" or "tiny warm lamps in a deep blue night". Our main reference was a cosy building game with a handcrafted miniature look. For extreme moments (sunset, fog, storm) we used a painterly game where the frame is reduced to silhouettes and one colour.
2. **Write what to borrow and what not to borrow.** Borrow the craft, the light and the miniature feel. Don't borrow the architecture style (keep the real buildings) or any game assets. Keep the handmade irregularity restrained on modern buildings, which should stay crisp.
3. **Translate the words into parameters** (`style.md`): camera angle, tilt-shift strength against zoom, the haze curve, crown clumping, the night lighting schedule, and seasonal colour windows. A spec in numbers survives handoffs between agents. Adjectives do not.
4. **Restart the look on purpose.** When the style is locked after earlier experiments, tell the builder it may rebuild the look layer from scratch. Keep data, research, time and weather logic, interaction and tests, but don't patch old visuals towards a new style.

## 4. Pilot block

Build one landmark block at full quality: the gate or forecourt spot from phase 0, with about 300 m of surroundings.

- Shoot it at three spans (close, middle, far; ours were 52, 108 and 235 m of vertical frame span) and four times of day (day, dusk, night, rain or snow), always from the same camera.
- Run the review loop in `review.md`: grey proofs, blind identification, the critics.
- Only when it passes, and the human agrees, write down which construction pieces generalise. Then expand.

## 5. Complete before polished

The pilot looks great, but nobody can *use* it yet. Before polishing more districts, make the whole thing a usable product at a passing level. This is the checklist we gave at this point, generalised:

1. **Whole area present.** Unfinished districts still show at their current level. There is a zoom range with a near limit (about one landmark fills the screen) and a far limit (about two-thirds of the area). Both limits are tunable parameters.
2. **No visible edge.** The pan range stays inside the model range, so the far view never reaches the model's edge. Beyond the edge is fog and lens blur, as if something in front of the lens hides it. Detail drops only where the fog already covers it.
3. **Camera.**
   - Near-orthographic oblique view with one fixed pitch, which does not change with zoom.
   - Eight headings 45° apart, rotated as a set so that none looks straight down the street grid (at least about 15° off).
   - No free rotation.
   - Rotation turns around the screen centre, so what you look at stays in the middle.
4. **Every camera move is smooth:** zoom, pan, turn and the "back to default" button. Zoom towards the pointer.
5. **Minimal UI** on a plain dark frosted-glass panel. One key hides all UI, for screenshots and wallpaper use. Labels have their own toggle and are never blurred or fogged.
6. **Time and weather as continuous parameters.** The sky, sun, clouds, rain, wetness, snow cover, fog and the season of the plants all vary smoothly:
   - By default everything follows the real local time and live weather.
   - Presets such as "summer afternoon", "sunset", "rain", "rainy night" and "snow" are just parameter sets, reached by a smooth transition.
   - A button returns to live.
   - A time slider and a fast-forward (one day per minute) show transitions.
7. **Detail switches are invisible.** Nothing pops or changes shape, and there is no stall waiting for loads when zooming in.
8. **Quality tiers.** Offer Auto / High / Power-saving, and show the GPU actually in use in small text.
9. **Idle mode for wallpaper use.** After some idle time, drop the frame rate. An optional slow drift keeps the scene from looking frozen. Any input stops it smoothly.
10. **One-key screenshot.** It hides the UI and exports at high resolution, with depth of field, particles and bokeh scaled to the export resolution.
11. **Keyboard:** WASD or arrows to pan, Q/E to turn, +/− to zoom, H to hide the UI. List all shortcuts.
12. **Loading screen** with progress, in the UI's style. No black wait.
13. **Remember state:** heading, position, quality tier, live or preset.
14. **Version stamp** in a corner, hidden together with the UI.
15. **Atmosphere that changes with zoom** (details in `style.md`).
16. **Quiet nights** (details in `style.md`).
17. **Ambient sound**, optional and off by default: birds, cicadas and rain up close; only wind far away.

Phrase it to the builder as "complete, not refined: get all of it to a passing level first, then we polish". Otherwise it polishes item 1 forever.

## 6. Expand: districts and surroundings

- **Priority order.** First the districts people name: the teaching core, the library, the main sports ground, dorms and canteens, the historic core and the scenic water. Then the niche areas: staff housing, schools and workshops.
- **Same bar for every district.** Each one passes the same grey proof and blind test as the pilot, at all three spans.
- **Use recipes.** Write a recipe per district type (forecourt, teaching court, dorm yard, housing lanes, canteen entrance, waterfront, sports field, surroundings). TECHNIQUES §3.4 has eight, with real numbers. Rotate each recipe to the local entrance and walking direction, and scale it to the road widths.
- **Plaster surroundings.** Outside the boundary, render buildings, trees and grass with the same models and the same light, weather and season, but with no albedo: a matte warm off-white, like plaster.
  - The transition band follows the wall, not a straight line, and colour fades out across it.
  - Wayfinding features (metro lines, major roads) stay.
  - At night the surroundings sink into deep blue with sparse street lights, so the main area glows by itself.
- **Overlapping footprints.** OSM often has a whole-building outline plus `building:part` pieces. If a part lies at least about 77 % inside the outline, subtract it from the outline. If less than about 9 % of the outline then remains, drop the outline. Otherwise you get a second roof over courtyards.

## 7. Performance budget

- **Two GPUs.** Measure on a discrete GPU and on an integrated GPU, with the same browser, window size, zoom and DPR. Record the actual WebGL adapter name; the browser may hide it.
- **Routes.** Measure fixed routes: a pan at the landmark, a far pan with repeated turns, and a return to home. Report effective frames per second and P95 frame interval. A `requestAnimationFrame` callback is not a frame unless something was actually drawn.
- **Adaptive resolution.**
  - Every N motion frames, look at the recent frame times.
  - If P60 is above about 20 ms, shrink the internal scale by about 9 %. If P60 and P80 are both under about 17 ms, grow it by about 6.6 %.
  - Ignore changes under 3 %, so buffers are not rebuilt over and over.
- **Separate pixel budgets** for display, motion and still frames. A crisp high-DPI screen does not need 2× supersampling on top.
- **Idle.** Stop scheduling in background tabs. While idle, redraw only every 0.5 s or so, unless rain or snow needs motion.
- **Targets we used:**
  - Discrete GPU at 1080p: at least 60 FPS on every route.
  - Integrated GPU: a median of at least 55 FPS, and at least 40 FPS on any single route.
  - The far-view turn on an integrated GPU is the hardest case; use it to find the floor.

## 8. Publish

See `publish.md`.

## 9. Working with a long-running builder agent

- **Briefs over chat.** Put intent, constraints and pitfalls in files (`briefs.md`). Leave technology, style details, order and tools to the builder: "you decide, don't ask us". Constraints you do not list are deliberately left open.
- **Diary.** The builder keeps an illustrated diary as it works: decisions and why, surprises, failed attempts, before and after shots, with timestamps. Then the human can direct from the diary instead of reading code. It also becomes your best open-source artefact.
- **Critics are sub-agents.** Give each critic one angle:
  - Are the building features right against real photos?
  - Art style and craft.
  - Light and weather plausibility.
  - Map readability and interaction.
  - Measured performance.

  Add a blind tester who gets only screenshots. Each critic returns issues ranked by severity, with reasons.
- **Follow-ups are additions.** When you add requirements mid-run, send only the delta, and say what to put first. Remind the builder to pause the current task at a clean point and note in the diary where it stopped.
- **Time box.** Give an upper bound, such as 14 to 16 hours, plus the condition for stopping early: critics find no obvious issues and the builder itself is satisfied.
- **Secrets.** API keys live in a git-ignored `.env`. They are never printed, committed or shipped to the browser.
