# Briefs for a long-running builder agent

These are the files we gave our builder, a coding agent in persistent mode with sub-agents, running for about 15 hours. They have been generalised. Replace `<PLACE>`, `<CITY TZ>` and so on. Write them in the human's own language, because the builder writes its diary in the language of the brief.

Principles behind them:
- State **intent, priorities and pitfalls**, not implementation. Everything not listed is the builder's call.
- Give **examples of the bar**, not of the style ("these references show the level; you choose the style"), until the human locks a style in STYLE.md.
- Put the expensive lessons in the brief. Data that has outlines but not appearance, and AI image models that fill gaps with stereotypes, cost us days.
- Keep the folder small: `GOAL.md` (the launch prompt), `BRIEF.md`, `AGENTS.md`, `data/` (from `build_kit.py`), `refs/`, an optional `tools/`, and a git-ignored `.env`.
- Copy `assets/lesson_stereotypes.webp` into `refs/`. It is our own experiment and shows the stereotype problem better than words.

---

## GOAL.md (the launch prompt)

```text
First read BRIEF.md, AGENTS.md and data/ in this folder. Then build <PLACE> as a 3D living map that runs in a browser, good enough that people want to screenshot and share it and set it as their wallpaper.

It is a map, not a 3D model viewer: an oblique, near-orthographic view from above, like the 3D mode of Apple Maps. You can zoom, pan and turn to a few fixed directions.

Not photoreal, and not AAA next-gen. We want a refined, designed look: forms can be simplified, the map is rich in detail, and light, materials and weather are carefully judged. The three images in refs/ starting with style_ref show that level. They are not realistic, but they are refined, and their light has been thought through. They only show the level; the style is yours to choose.

Treat buildings the way a cartoonist treats faces: catch the features that make each one recognisable at a glance, and simplify the rest freely. Research what every building really looks like, from photos, history and satellite views. Work out its signature features first, then decide what to keep and what to simplify. For example, for <LANDMARK> the exact number of windows does not matter, but <ITS 2-3 SIGNATURE FEATURES> must be there. How exact the details need to be depends on how realistic your style is. The features themselves must never be vague. From the landmarks down to ordinary buildings, there must be no white boxes and no "standard building" templates.

The map is alive. Light follows the real <CITY> local time, weather is the live weather at <PLACE>, and the season follows the date. Early morning, dusk and night, lights, rain, snow, fog, water and plants all change believably.

We care a lot about performance. Most computers that can run some Steam games should open it in a browser and run it smoothly, while the visuals stay at a very high level. We will not trade one for the other. Treat optimisation as equal to art, and judge it by measured frame rate. It must also idle efficiently enough to stay open all day as a live wallpaper.

Technology, art style, interaction and assets are all your decision. You may use Blender and the image model configured in .env. Make full use of persistent mode and sub-agents: let sub-agents research different districts and building eras. After each round, capture screenshots at different times, weathers, seasons and directions. Let separate sub-agents critique them from these angles, each giving issues ranked by severity with reasons:
- whether the building features are right, compared against real photos;
- art style and overall craft;
- whether the light and weather are plausible;
- map readability and interaction;
- measured performance on an ordinary computer.

Also run a blind test. Give a sub-agent with no background only the screenshots, without saying where they are, and ask it which building or spot of <PLACE> each one shows. If it cannot tell, the features were not caught. Revise from these opinions and iterate, until someone who lived at <PLACE> for years recognises every familiar spot at a glance and does not want to close it.

The upper bound is about <14-16> hours. You do not need to use it all: when the sub-agents find no obvious issues and you are satisfied yourself, wrap up. Deliver a product that opens directly, with start instructions, and an illustrated work diary written as you went (see AGENTS.md). The diary records the key improvement of each round. Its last entry is your own assessment, and what you would do next with more time.
```

## BRIEF.md

```markdown
# <PLACE> living map

## What we want
A 3D map of <PLACE>. The light is refined, the art style is distinctive, and it is "alive": it follows the real <CITY> time, the local weather and the season.

It should look like a map, not a model viewer you can spin freely. Oblique, near-orthographic view from above, like Apple Maps 3D. You can zoom, pan and turn to a few directions.
Feature set, style, interaction, technology and order are all yours to decide; do not ask us. We want something worth screenshotting, with things in it we did not think of.

We also want to use it as a live wallpaper. Existing apps put a web page on the desktop, such as Lively Wallpaper on Windows and Plash on macOS. That means two things:
- It must look good with nobody touching it.
- It runs all day, so it must be power-efficient and not keep the fan spinning.

Embedded browser engines may be older, and on macOS they are Safari's.

## The three things we care about most
1. **Recognisable.** Every building is built on how it really looks. Do not take outlines and simplified blocks straight to effects. Treat each building like a caricature: pull out the features that make it recognisable at a glance, and simplify the rest.
   <Describe the place's architectural eras in one or two sentences, e.g. "Qing-dynasty grey-tile courtyards, 1920s red-brick Western buildings, 1950s Soviet blocks, tiled 1980s teaching buildings, glass-curtain new buildings, concrete-panel housing". Anyone who knows the place tells them apart instantly.>
   Research each building's features yourself; you can browse and look at images.
2. **Alive.** Time is <CITY> time, regardless of the viewer's timezone. Weather is the real current weather at <PLACE>. The season follows the date. This is not just a sky colour: light, shadows, night lights, rain, snow, fog, water and plants all change. It must also be possible to switch manually to other moments.
3. **Beautiful and smooth.** <Same performance paragraph as GOAL.> "Beautiful" means refined and designed, not photoreal: the level of the refs/style_ref images. They are not ours. Never put them in the product.

## Pitfalls we already hit
**Public map data has outlines, not form or appearance.**
- OpenStreetMap gives every building's footprint and name.
- Only <X %> have a floor count (see data/meta.json → building_tag_coverage).
- Roof form, material and era are almost all missing.

Extruding outlines gives a field of white boxes.

**AI fills missing information with stereotypes.** We asked an image model to "render" the white boxes. It kept the geometry exactly, but painted every box as the same standard building, and added domes where there are none (refs/lesson_stereotypes.webp: left column is the input, the other two are outputs). So recognisability comes from real information about each building, not from rendering technique.

## What you have
- `data/`: the real data, explained in data/README.md. Building footprints with all their raw OSM tags, water, grass, roads, the boundary, named points, and <N> trees with position, height and crown radius. Positions are reliable.
- <An image model in .env, and tools/... to call it. Whether and where to use it is your call.>
- <Blender is installed.>

## Boundaries
- Building, water and road positions come from data/. Do not add or remove buildings.
- Third-party images, models and fonts in the product need licences that allow it. Credit the data: "© OpenStreetMap contributors (ODbL)" and "Canopy height: Meta & WRI (CC BY 4.0)".
- <Mainland China: show no lat/lon or coordinate grid in the UI.>
- It is an unofficial work. Do not use <institution>'s emblem or official logos.
```

## AGENTS.md (boundaries and diary)

```markdown
# Conventions
What to build is in BRIEF.md. This file covers only boundaries and the work diary.

## Boundaries
- This is a computer in daily use. Do not touch personal files outside the project, and do not change system settings that affect daily use. You may download and install software you need.
- .env holds keys. Never print or commit them, or put them in front-end code.
- Work may be interrupted (quota, network, reboot). Keep it resumable at any time.
- <Network notes, e.g. "the computer is in mainland China; some foreign sites are slow; domestic mirrors are fine".>

## Work diary
We want to see how you work from start to finish. Keep an illustrated diary in diary/ as you go.
- **Written for people.** Plain language, like telling a friend what you did today. It is not a commit log.
- **Things worth telling.** The decisions you made and why. Surprises, and how you found and fixed them. What failed. What you are happy or unhappy with.
- **Illustrated.** Screenshots, before and after, half-finished states.
- **Written as you go.** One entry per chunk of work or notable event, with the time. Do not backfill at the end.
- **Form is yours.** We just need to double-click and see the pictures and text.
```

## STYLE.md (after the human picks references)

The structure we used:

1. **"The style is now locked. This replaces earlier remarks."** Explicitly permit rebuilding the look layer from scratch, and list what survives: data, research, time and weather logic, interaction, tests and the diary.
2. **"Don't start yet."** Study the references first, work out how the look is achieved, and how to reach it at our scene size. Write the plan in the diary. Build a small pilot (one landmark), and only expand once it matches by day, at dusk and at night.
3. **One sentence.** Ours was "a finely crafted miniature diorama, lit with care", naming one main reference and one for extreme moments.
4. **Numbered references**, each with what to look at (2 to 12 images).
5. **What to borrow.** Numbered:
   - the miniature feel;
   - building craft;
   - vegetation;
   - ground;
   - daylight;
   - night;
   - seasons and times of day;
   - extreme moments, which appear only when the real time and weather get there.
6. **What not to borrow.** The architecture style, uncontrolled irregularity on modern buildings, and any of the references' assets.
7. **Performance note.** The references are native and small-scale. Borrow the look, not the tech. Up close, reach their level; far away, keep the same light and colour.
8. **Acceptance.** Every round, take one shot each by day, at dusk, at night and in rain or snow. Give them, together with the references, to a sub-agent with no background, and ask whether they look like the work of the same art director, and where they fall short.

See `style.md` for the parameter side.

## Second phase: "complete experience" brief

After the pilot passes, send the checklist in `workflow.md` §5 as `REQUIREMENTS.md`, with annotated screenshots for the zoom limits, the fog edge and the extent of the surroundings. End it with an explicit order:

> Do items 1–16 (camera, controls, UI, time and weather, zoom), plus atmosphere and quiet nights, and export a double-clickable preview as soon as possible. Then do the districts and the plaster surroundings, updating the preview after each batch. Each preview goes in its own folder, so later work cannot break it. Write a diary entry per preview: what can be experienced and what is missing.

When adding items mid-run, send only the delta, and add a pace paragraph:

> This round is about completeness, not refinement. By the time I wake up, I want everything present at a passing level. Once that holds, we polish the countless details.

## Open-source export brief (at the end)

> Pause at a clean point and note in the diary where you stopped. Prepare a clean export package outside the project:
> - **Source.** Everything needed to build and run it. No git history, secrets, node_modules, caches or personal paths, and nothing with unclear copyright (game screenshots, references, unknown textures, fonts or audio): if unsure, exclude it.
> - **ASSETS.md** with the source of every asset.
> - **A bilingual README.**
> - **The diary**, scrubbed of keys, usernames, paths, IPs and emails.
> - **TECHNIQUES.md**: concrete methods and real values, ending with "what to replace for another place".
> - **EXCLUDED.md**.
>
> Before going public: on phones and in-app browsers, do not load 3D. Show a light page with a cover, one line of introduction, "open on a computer for the full experience", a copy-link button, and a discreet "try anyway". Add small author and repo links that hide with the UI. Remove emblems and add "unofficial, not affiliated with <institution>".
