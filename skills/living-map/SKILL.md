---
name: living-map
description: Build a "living" 3D diorama map of a real place (a campus, old town, neighbourhood, park or city district) that runs in a web browser. It has a tilt-shift miniature look and buildings people recognise, and its light, weather and seasons follow the real local time. Covers the whole workflow, from fetching OpenStreetMap and tree-canopy data for any bounding box, through researching what makes each building recognisable, locking an art style as numbers, a pilot block, review loops with blind and greyscale tests, and the performance budget, to publishing a static site. Use this skill whenever someone wants to make an isometric or 3D map of a real place, a campus map like the Tsinghua Living Map, a stylised OSM scene, a map that doubles as a live desktop wallpaper, or wants to brief a long-running coding agent (Codex, Claude Code) to build one, even if they never say "skill" or "diorama".
---

# Living Map

Make a browser map of a real place that people recognise at a glance and want to leave open as a wallpaper. The reference build is the Tsinghua Living Map: live at https://thumap.theogong.com, source at https://github.com/FallmanGone/thu-living-map. It took two days, with one person acting as art director and one long-running coding agent doing the building. This skill packages what worked and the dead ends, so the next place starts from there.

## What "good" means here

Three things, in this order. When they conflict, the earlier one wins.

1. **Recognisable.** Someone who lived there names a building from a screenshot with its label hidden. They do it from the building's shape, not from a sign. Treat each building like a caricature: pull out the three or four features that make it *that* building, such as a dome, three arches or a ribbon window. Simplify everything else.
2. **Alive.** Sun position, sky, weather, air quality, the season of the plants and the window lights all come from the place's real local time and live weather. They are continuous parameters, never a handful of preset moods.
3. **Beautiful and smooth together.** The look is a well-crafted miniature diorama, lit with care: neither photoreal nor "AAA next-gen". Frame rate is measured, not assumed. A mid-range laptop that runs some Steam games must stay fluid, and the page must idle cheaply enough to live all day as a wallpaper.

## The idea that makes it work

**Scene data is the source code; pictures are build output.** Public map data such as OSM gives outlines, not appearance. In our first build, only 48 of 680 campus buildings had a floor count, and almost none had a roof shape or material. Feed footprints to an image model and it fills every gap with a stereotype: every box becomes the same "standard teaching building", and domes appear where there are none. So:

- Positions, footprints, water, roads and trees come from data and are never invented.
- Appearance comes from research on each building (photos, history, satellite views), written down as features *before* modelling.
- The renderer is code you control. It is a real-time engine, not an image model painting tiles. Image models may help make textures or concept sketches, but never decide what a building looks like.

## Roles

- **Human: art director.** They say what feels wrong ("the night is too bright", "the foreground blur has hard edges") and approve each phase.
- **Builder agent.** A long-running coding agent, or you, builds the thing, keeps a diary, and runs its own critics.
- **Critic sub-agents.** Each one sees only screenshots, never the builder's reasoning.

If you are helping the human direct, your main outputs are briefs, data packages and review notes. If you are the builder, follow the phases yourself.

## Workflow

Work in phases. Each phase ends with evidence (screenshots, numbers, a diary entry), not a claim. Full detail for every phase is in `references/workflow.md`.

| # | Phase | Done when |
|---|---|---|
| 0 | **Scope**: pick the area and four benchmark spots: a signature gate, a reflective waterfront, a group of similar buildings, a high overview. | The four spots and the bbox are written down. |
| 1 | **Data kit**: run `scripts/fetch_osm.py`, `scripts/fetch_canopy.py`, `scripts/build_kit.py` for the bbox. | Three known landmarks land at the right local coordinates, not mirrored. |
| 2 | **Research**: for each building that matters, list five visible features and two uncertainties, citing photos. | No building is a white box or a template. |
| 3 | **Style lock**: choose references, then translate them into parameters (`references/style.md`). | A written style spec with numbers, plus a list of what *not* to borrow. |
| 4 | **Pilot**: one landmark block at full quality, by day, at dusk, at night and in rain or snow. | It passes the review loop (`references/review.md`). |
| 5 | **Complete before polished**: the whole area navigable, with camera rules, minimal UI, continuous time and weather, quiet nights, and loading. | A stranger can open it and use it end to end. Unfinished districts still show. |
| 6 | **Expand**: districts by recipe, plus a colourless "plaster" surround so the map has no hard edge. | Every recognisable district passes the same proofs as the pilot. |
| 7 | **Budget**: quality tiers, adaptive resolution, idle mode. | Measured FPS on a discrete GPU *and* an integrated GPU. |
| 8 | **Publish**: static site, phone gate, attribution, unofficial notice (`references/publish.md`). | It cold-loads from the real domain on a desktop browser. |

Phases 4 to 6 loop. Each loop ends with fixed-camera screenshots handed to independent critics. Fix the most severe issues, then shoot again from the *same* cameras.

## Rules that cost us a day each to learn

- **Complete beats polished.** Ask for "everything working at a passing level" first, then refine. An agent polishing one landmark for hours leaves you with nothing to show.
- **Continuous parameters, not moods.** Every effect must hold at any time × weather × season combination. A look tuned for one golden-hour screenshot will break at 14:00 in rain.
- **One environment per frame.** Compute time, sun, weather and season once per frame and let every material read that value. Never let a shader read the system clock.
- **Nights are quiet.** Teaching and office buildings go dark after hours. Dorms fade out after midnight. Lit windows are small, soft, warm-white and sparse, like starlight, never glowing yellow texture sheets.
- **Depth of field must scatter.** If blur only uses each pixel's own depth, foreground trees blur inside but keep cut-paper edges. Out-of-focus foreground has to bleed over the sharp pixels behind it. See `references/style.md` for the method.
- **Zoom changes the mood continuously.** Close in, the scene should feel tiny, with strong tilt-shift and dust in sunbeams. Far out, it should feel like real altitude, with aerial haze tied to live air quality and weaker tilt-shift.
- **Detail switches must not pop.** Swap whole trees at once, chosen by a fixed hash. Never change roads, trees, shadows and resolution in the same frame.
- **Critics see only pictures.** Use grey 320×200 proofs and blind "where is this?" tests. Do not show a critic the change log before it judges.
- **Data honesty.** Use WGS-84 only. Chinese web maps (GCJ-02/BD-09) are offset by about 500 m. Credit OSM (ODbL) and Meta/WRI canopy (CC BY 4.0). In mainland China, show no lat/lon grid or coordinates in the UI.
- **Not official.** Say "unofficial, not affiliated with …". Leave out emblems and official logos. Building names and architecture are fine.

More symptoms, with the useless fix and the fast check for each, are in `references/pitfalls.md`.

## Reference files (read when you reach that phase)

- `references/workflow.md`: each phase in detail, with inputs, outputs and checks.
- `references/briefs.md`: copy-ready briefs for a long-running builder agent: GOAL, BRIEF, AGENTS (boundaries and diary), STYLE, and the second-phase "complete experience" checklist.
- `references/style.md`: the art direction as numbers: camera, tilt-shift, atmosphere, trees, night, seasons, weather timing.
- `references/review.md`: the fixed test sheet, grey proofs, blind tests, the six-axis rubric and its weights, and verbatim critic prompts.
- `references/pitfalls.md`: symptom → wrong fix → fast check.
- `references/publish.md`: hosting, caching, Range and gzip handling, the phone gate, licences and attribution.
- `assets/lesson_stereotypes.webp`: our experiment where an image model "rendered" white boxes. Geometry was kept, identity was lost. Show it to the human and the builder.

The reference implementation's own handbook, `docs/TECHNIQUES.md` in the repo (Chinese), has every real value from the Tsinghua build: projection, building encoding, grass and tree packing, the lens maths, weather tracks and window schedules. Read the relevant chapter when you implement that subsystem. Its section 9 lists exactly which files to replace when forking the code for another place.

## Scripts

All scripts are Python 3.10+. Install the dependencies with `pip install numpy shapely rasterio pillow`. Run any script with `-h` for options.

```sh
python scripts/fetch_osm.py   --bbox 116.296,39.981,116.346,40.023 --out raw/
python scripts/fetch_canopy.py --bbox 116.296,39.981,116.346,40.023 --out raw/chm.tif
python scripts/build_kit.py   --raw raw/ --out kit/ --boundary "relation/7469216" --margin 80 \
                              --check "Auditorium,Second Gate"
python scripts/proof_sheet.py shots/*.png --out review/   # shuffled grey proofs + key for blind review
```

- `--bbox` is in WGS-84, ordered west,south,east,north.
- Start with about 3 km × 3 km. Fetch a second, wider ring later for the plaster surroundings, using the same `--origin` so the coordinates line up.
- `build_kit.py` writes a `kit/README.md` explaining every file, ready to hand to a builder agent together with the briefs.
